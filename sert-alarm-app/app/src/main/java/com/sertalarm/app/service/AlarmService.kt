package com.sertalarm.app.service

import android.app.Notification
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.pm.ServiceInfo
import android.database.ContentObserver
import android.media.AudioAttributes
import android.media.AudioManager
import android.media.MediaPlayer
import android.media.audiofx.LoudnessEnhancer
import android.net.Uri
import android.os.Build
import android.os.Handler
import android.os.IBinder
import android.os.Looper
import android.os.PowerManager
import android.os.UserManager
import android.os.VibrationEffect
import android.os.Vibrator
import android.os.VibratorManager
import android.provider.Settings
import androidx.core.app.NotificationCompat
import androidx.core.content.ContextCompat
import com.sertalarm.app.SertAlarmApp
import com.sertalarm.app.audio.AlarmSoundCatalog
import com.sertalarm.app.audio.ResolvedAudioTarget
import com.sertalarm.app.domain.AlarmQueuePolicy
import com.sertalarm.app.domain.AlarmScheduleTransition
import com.sertalarm.app.domain.AlarmSessionStateMachine
import com.sertalarm.app.domain.ServiceRecoveryPolicy
import com.sertalarm.app.domain.VolumeRampCalculator
import com.sertalarm.app.model.ActiveRingingSession
import com.sertalarm.app.model.AlarmItem
import com.sertalarm.app.model.RingingStage
import com.sertalarm.app.model.VibrationPattern
import com.sertalarm.app.receiver.AlarmReceiver
import com.sertalarm.app.scheduler.AlarmContract
import com.sertalarm.app.ui.ringing.AlarmRingingActivity
import java.time.Instant
import java.time.ZoneId
import java.time.format.DateTimeFormatter

class AlarmService : Service() {

    companion object {
        const val ACTION_START_ALARM = AlarmContract.ACTION_START_ALARM
        const val ACTION_SNOOZE = AlarmContract.ACTION_SNOOZE
        const val ACTION_ENTER_SOLVING = AlarmContract.ACTION_ENTER_SOLVING
        const val ACTION_SOLVED = AlarmContract.ACTION_SOLVED
        const val ACTION_ABORT_TEST = AlarmContract.ACTION_ABORT_TEST
        const val ACTION_USER_TYPING_HEARTBEAT = AlarmContract.ACTION_USER_TYPING_HEARTBEAT

        @Volatile
        var isRingingActive: Boolean = false
            private set

        fun startTestAlarm(context: Context, alarmId: Int) {
            val intent = Intent(context, AlarmService::class.java).apply {
                action = ACTION_START_ALARM
                putExtra(AlarmContract.EXTRA_ALARM_ID, alarmId)
                putExtra(AlarmContract.EXTRA_IS_TEST_MODE, true)
                putExtra(AlarmContract.EXTRA_TRIGGER_MILLIS, System.currentTimeMillis())
            }
            ContextCompat.startForegroundService(context, intent)
        }

        fun resurrectActiveAlarm(context: Context, alarmId: Int) {
            val intent = Intent(context, AlarmService::class.java).apply {
                action = ACTION_START_ALARM
                putExtra(AlarmContract.EXTRA_ALARM_ID, alarmId)
                putExtra(AlarmContract.EXTRA_IS_RESURRECT, true)
                putExtra(AlarmContract.EXTRA_TRIGGER_MILLIS, System.currentTimeMillis())
            }
            ContextCompat.startForegroundService(context, intent)
        }
    }

    private val handler = Handler(Looper.getMainLooper())
    private var mediaPlayer: MediaPlayer? = null
    private var loudnessEnhancer: LoudnessEnhancer? = null
    private var wakeLock: PowerManager.WakeLock? = null
    private var volumeObserver: ContentObserver? = null
    private var screenOffReceiver: BroadcastReceiver? = null

    private var savedAlarmVolume: Int = -1
    private var targetVolumeIndex: Int = -1
    private var rampStartMillis: Long = 0L
    private var rampDurationMs: Long = 0L
    private var safetyDeadlineMillis: Long = Long.MAX_VALUE
    private var currentAlarm: AlarmItem? = null

    private val volumeAndOverlayWatchdog = object : Runnable {
        override fun run() {
            if (!isRingingActive) return
            val now = System.currentTimeMillis()
            if (now >= safetyDeadlineMillis) {
                handleSafetyTimeout()
                return
            }
            enforceAlarmVolume(allowLowering = false)
            applyMediaPlayerRampGain(now)
            if (!AlarmRingingActivity.isForegroundVisible) {
                bringRingingUiToFront()
            }
            handler.postDelayed(this, 800L)
        }
    }

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        val app = SertAlarmApp.from(this)
        if (intent == null) {
            // START_STICKY process-kill recovery: resume unresolved real alarm session immediately
            val recoverId = ServiceRecoveryPolicy.alarmIdToResurrectOnNullIntent(
                app.alarmRepository.activeSession.value
            )
            if (recoverId != null) {
                val synthetic = Intent(this, AlarmService::class.java).apply {
                    action = ACTION_START_ALARM
                    putExtra(AlarmContract.EXTRA_ALARM_ID, recoverId)
                    putExtra(AlarmContract.EXTRA_IS_RESURRECT, true)
                    putExtra(
                        AlarmContract.EXTRA_TRIGGER_MILLIS,
                        app.alarmRepository.activeSession.value?.triggerMillis ?: System.currentTimeMillis()
                    )
                }
                handleStartAlarm(app, synthetic)
                return START_STICKY
            }
            stopSelf()
            return START_NOT_STICKY
        }

        val action = intent.action ?: return START_NOT_STICKY
        when (action) {
            ACTION_START_ALARM -> handleStartAlarm(app, intent)
            ACTION_ENTER_SOLVING -> handleEnterSolving(app)
            ACTION_SNOOZE -> handleSnooze(app)
            ACTION_SOLVED -> handleSolved(app)
            ACTION_ABORT_TEST -> handleAbortTest(app)
            ACTION_USER_TYPING_HEARTBEAT -> {
                if (safetyDeadlineMillis != Long.MAX_VALUE) {
                    safetyDeadlineMillis = AlarmSessionStateMachine.computeExtendedDeadlineMillis(
                        nowMillis = System.currentTimeMillis(),
                        currentDeadlineMillis = safetyDeadlineMillis
                    )
                }
            }
        }
        return START_STICKY
    }

    private fun handleStartAlarm(app: SertAlarmApp, intent: Intent) {
        val alarmId = intent.getIntExtra(AlarmContract.EXTRA_ALARM_ID, -1)
        val isTestMode = intent.getBooleanExtra(AlarmContract.EXTRA_IS_TEST_MODE, false)
        val isSnoozeTrigger = intent.getBooleanExtra(AlarmContract.EXTRA_IS_SNOOZE, false)
        val isResurrect = intent.getBooleanExtra(AlarmContract.EXTRA_IS_RESURRECT, false)
        val triggerMillis = intent.getLongExtra(AlarmContract.EXTRA_TRIGGER_MILLIS, System.currentTimeMillis())

        val alarm = app.alarmRepository.findById(alarmId)
        if (alarm == null) {
            // Fulfill Android 12-15 startForegroundService() contract even if alarm was deleted just before trigger
            if (!isRingingActive) {
                startForegroundWithType(buildMinimalFallbackNotification())
            }
            stopSelfSafely()
            return
        }

        val existing = app.alarmRepository.activeSession.value
        if (isRingingActive && existing != null && !isResurrect) {
            if (AlarmQueuePolicy.shouldPreemptActiveSession(existing, incomingIsTestMode = isTestMode)) {
                // Real incoming alarm preempts active Test Et session immediately
                stopAudioVibrationAndGuards()
                app.alarmRepository.clearActiveSession()
                isRingingActive = false
            } else if (!isTestMode) {
                val updated = AlarmQueuePolicy.onIncomingAlarm(existing, alarmId, triggerMillis)
                app.alarmRepository.saveActiveSession(updated)
                return
            }
        }

        app.clearSnoozeTriggerAndNotification(alarmId)
        app.alarmRepository.clearSnooze(alarmId)
        app.alarmScheduler.cancelResurrection(alarmId)

        val settings = app.settingsRepository.settings.value
        val isUserUnlocked = isUserUnlockedSafe()

        val session: ActiveRingingSession = if (isResurrect && existing != null && existing.alarmId == alarmId) {
            existing
        } else {
            val resolved = AlarmSoundCatalog.resolvePlaybackTarget(
                soundId = alarm.soundId,
                customUri = alarm.customSoundUri,
                isUserUnlocked = isUserUnlocked,
                lastRandomId = settings.lastRandomSoundId
            )
            val resolvedId = when (resolved) {
                is ResolvedAudioTarget.RawSound -> resolved.option.id
                is ResolvedAudioTarget.CustomUri -> AlarmSoundCatalog.CUSTOM_ID
            }
            if (alarm.soundId == AlarmSoundCatalog.RANDOM_ID) {
                app.settingsRepository.update { it.copy(lastRandomSoundId = resolvedId) }
            }
            AlarmSessionStateMachine.startSession(
                alarm = alarm,
                triggerMillis = triggerMillis,
                resolvedSoundId = resolvedId,
                isTestMode = isTestMode,
                isSnoozeTrigger = isSnoozeTrigger
            )
        }

        currentAlarm = alarm
        app.alarmRepository.saveActiveSession(session)

        val notif = buildRingingNotification(alarm, session)
        startForegroundWithType(notif)
        isRingingActive = true

        val autoSilenceMin = settings.autoSilenceMinutes
        safetyDeadlineMillis = if (autoSilenceMin > 0) {
            System.currentTimeMillis() + autoSilenceMin * 60_000L
        } else {
            Long.MAX_VALUE
        }

        acquireWakeLock()
        registerScreenOffGuard()
        startAlarmAudioAndVolumeLock(alarm, session, isUserUnlocked)
        if (alarm.vibrate) startVibration(alarm.vibrationPattern)

        handler.removeCallbacks(volumeAndOverlayWatchdog)
        handler.postDelayed(volumeAndOverlayWatchdog, 500L)

        launchRingingActivityDirect()
    }

    private fun handleEnterSolving(app: SertAlarmApp) {
        val session = app.alarmRepository.activeSession.value ?: return
        val alarm = currentAlarm ?: app.alarmRepository.findById(session.alarmId) ?: return
        val stage2 = AlarmSessionStateMachine.enterSolvingStage(session, alarm)
        app.alarmRepository.saveActiveSession(stage2)
        val nm = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        nm.notify(AlarmContract.NOTIF_ID_ALARM_RINGING, buildRingingNotification(alarm, stage2))
    }

    private fun handleSnooze(app: SertAlarmApp) {
        val session = app.alarmRepository.activeSession.value ?: return
        if (!AlarmSessionStateMachine.canSnooze(session)) return
        val alarm = currentAlarm ?: app.alarmRepository.findById(session.alarmId)

        val (nextQueuedId, remainingQueue) = AlarmQueuePolicy.onActiveSnoozed(session)
        val coalescedIds = session.coalescedAlarmIds
        stopAudioVibrationAndGuards()

        if (alarm != null && !session.isTestMode) {
            val snoozeUntil = System.currentTimeMillis() + alarm.snoozeMinutes * 60_000L
            val transition = AlarmScheduleTransition.onAlarmSnoozed(alarm, snoozeUntil)
            if (transition.cancelResurrection) {
                app.alarmScheduler.cancelResurrection(alarm.id)
            }
            app.alarmRepository.upsertAlarm(transition.updatedAlarm)
            app.alarmScheduler.scheduleSnooze(transition.updatedAlarm, snoozeUntil)
            if (transition.scheduleNextRegularOccurrence) {
                app.alarmScheduler.scheduleAlarm(transition.updatedAlarm)
            }
            postSnoozeNotification(transition.updatedAlarm, snoozeUntil)
        } else if (alarm != null) {
            app.alarmScheduler.cancelResurrection(alarm.id)
        }

        // Coalesced same-minute backup alarms don't re-ring now, but repeating ones stay scheduled for next occurrence
        for (coalescedId in coalescedIds) {
            val backup = app.alarmRepository.findById(coalescedId) ?: continue
            finalizeAlarmScheduleAfterDismiss(app, backup)
        }

        app.alarmRepository.clearActiveSession()
        isRingingActive = false

        if (nextQueuedId != null) {
            val nextAlarm = app.alarmRepository.findById(nextQueuedId)
            if (nextAlarm != null) {
                val nextIntent = Intent(this, AlarmService::class.java).apply {
                    action = ACTION_START_ALARM
                    putExtra(AlarmContract.EXTRA_ALARM_ID, nextQueuedId)
                    putExtra(AlarmContract.EXTRA_TRIGGER_MILLIS, System.currentTimeMillis())
                }
                handleStartAlarm(app, nextIntent)
                app.alarmRepository.activeSession.value?.let { newSession ->
                    app.alarmRepository.saveActiveSession(newSession.copy(queuedAlarmIds = remainingQueue))
                }
                return
            }
        }
        stopSelfSafely()
    }

    private fun handleSolved(app: SertAlarmApp) {
        val session = app.alarmRepository.activeSession.value
        val alarm = currentAlarm ?: session?.let { app.alarmRepository.findById(it.alarmId) }
        val skippedIds = session?.let { AlarmQueuePolicy.onActiveSolved(it) } ?: emptyList()

        stopAudioVibrationAndGuards()
        app.alarmRepository.clearActiveSession()
        isRingingActive = false

        if (alarm != null && session != null && !session.isTestMode) {
            finalizeAlarmScheduleAfterDismiss(app, alarm)
        }
        for (skippedId in skippedIds) {
            val skippedAlarm = app.alarmRepository.findById(skippedId) ?: continue
            finalizeAlarmScheduleAfterDismiss(app, skippedAlarm)
            postInfoNotification(
                id = AlarmContract.NOTIF_ID_INFO_BASE + skippedId,
                title = "Yedek alarm atlandı",
                body = "${formatTime(skippedAlarm.hour, skippedAlarm.minute)} alarmı uyanık olduğunuz için atlandı."
            )
        }
        stopSelfSafely()
    }

    private fun handleAbortTest(app: SertAlarmApp) {
        val session = app.alarmRepository.activeSession.value ?: return
        if (!AlarmSessionStateMachine.canAbortWithoutMath(session)) return
        stopAudioVibrationAndGuards()
        app.alarmRepository.clearActiveSession()
        isRingingActive = false
        stopSelfSafely()
    }

    private fun handleSafetyTimeout() {
        val app = SertAlarmApp.from(this)
        val session = app.alarmRepository.activeSession.value
        val alarm = currentAlarm ?: session?.let { app.alarmRepository.findById(it.alarmId) }
        val secondaryIds = session?.let { AlarmQueuePolicy.allSecondaryAlarmIds(it) } ?: emptyList()

        stopAudioVibrationAndGuards()
        app.alarmRepository.clearActiveSession()
        isRingingActive = false

        if (alarm != null && session != null && !session.isTestMode) {
            finalizeAlarmScheduleAfterDismiss(app, alarm)
            postInfoNotification(
                id = AlarmContract.NOTIF_ID_INFO_BASE + 500 + alarm.id,
                title = "Kaçırılan Alarm",
                body = "${formatTime(alarm.hour, alarm.minute)} ${alarm.label.ifBlank { "alarmı" }} zaman aşımına uğradı."
            )
        }
        for (secId in secondaryIds) {
            val secAlarm = app.alarmRepository.findById(secId) ?: continue
            finalizeAlarmScheduleAfterDismiss(app, secAlarm)
        }
        stopSelfSafely()
    }

    private fun finalizeAlarmScheduleAfterDismiss(app: SertAlarmApp, alarm: AlarmItem) {
        app.alarmScheduler.cancelResurrection(alarm.id)
        app.clearSnoozeTriggerAndNotification(alarm.id)
        app.alarmRepository.clearSnooze(alarm.id)
        if (alarm.repeatDays.isEmpty()) {
            app.alarmRepository.toggleAlarm(alarm.id, false)
            app.alarmScheduler.cancelAlarm(alarm.id)
        } else {
            app.alarmScheduler.scheduleAlarm(alarm)
        }
    }

    private fun startAlarmAudioAndVolumeLock(
        alarm: AlarmItem,
        session: ActiveRingingSession,
        isUserUnlocked: Boolean
    ) {
        stopAudioOnly()
        val am = getSystemService(Context.AUDIO_SERVICE) as AudioManager
        if (savedAlarmVolume == -1) {
            savedAlarmVolume = am.getStreamVolume(AudioManager.STREAM_ALARM)
        }
        val maxVol = am.getStreamMaxVolume(AudioManager.STREAM_ALARM).coerceAtLeast(1)
        targetVolumeIndex = ((maxVol * alarm.volumePercent) / 100f).toInt().coerceIn(1, maxVol)
        rampStartMillis = System.currentTimeMillis()
        rampDurationMs = alarm.gradualRampSeconds * 1_000L
        // Set exact configured target volume (supports sub-100% slider; restored on dismiss)
        enforceAlarmVolume(allowLowering = true)

        if (volumeObserver == null) {
            val observer = object : ContentObserver(handler) {
                override fun onChange(selfChange: Boolean) {
                    if (isRingingActive) enforceAlarmVolume(allowLowering = false)
                }
            }
            runCatching {
                contentResolver.registerContentObserver(Settings.System.CONTENT_URI, true, observer)
                volumeObserver = observer
            }
        }

        val player = MediaPlayer()
        val attrs = AudioAttributes.Builder()
            .setUsage(AudioAttributes.USAGE_ALARM)
            .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
            .build()
        player.setAudioAttributes(attrs)
        player.isLooping = true

        val prepared = runCatching {
            if (session.resolvedSoundId == AlarmSoundCatalog.CUSTOM_ID &&
                isUserUnlocked &&
                !alarm.customSoundUri.isNullOrBlank()
            ) {
                try {
                    player.setDataSource(this, Uri.parse(alarm.customSoundUri))
                } catch (_: Exception) {
                    setRawDataSource(player, AlarmSoundCatalog.defaultAlarmSound.id)
                }
            } else {
                setRawDataSource(player, session.resolvedSoundId)
            }
            player.prepare()
            true
        }.getOrDefault(false)

        if (!prepared) {
            runCatching {
                player.reset()
                player.setAudioAttributes(attrs)
                player.isLooping = true
                setRawDataSource(player, AlarmSoundCatalog.defaultAlarmSound.id)
                player.prepare()
            }
        }

        if (alarm.loudnessBoostDb > 0) {
            runCatching {
                val enhancer = LoudnessEnhancer(player.audioSessionId)
                enhancer.setTargetGain(alarm.loudnessBoostDb * 100)
                enhancer.enabled = true
                loudnessEnhancer = enhancer
            }
        }

        mediaPlayer = player
        applyMediaPlayerRampGain(System.currentTimeMillis())
        runCatching { player.start() }
    }

    private fun setRawDataSource(player: MediaPlayer, soundId: String) {
        val option = AlarmSoundCatalog.findById(soundId) ?: AlarmSoundCatalog.defaultAlarmSound
        val afd = resources.openRawResourceFd(AlarmSoundCatalog.rawResId(option))
        afd.use { player.setDataSource(it.fileDescriptor, it.startOffset, it.length) }
    }

    private fun enforceAlarmVolume(allowLowering: Boolean) {
        if (targetVolumeIndex <= 0) return
        val am = getSystemService(Context.AUDIO_SERVICE) as AudioManager
        val current = am.getStreamVolume(AudioManager.STREAM_ALARM)
        val shouldSet = if (allowLowering) current != targetVolumeIndex else current < targetVolumeIndex
        if (shouldSet) {
            runCatching {
                am.setStreamVolume(AudioManager.STREAM_ALARM, targetVolumeIndex, 0)
            }
        }
    }

    private fun applyMediaPlayerRampGain(nowMillis: Long) {
        val gain = VolumeRampCalculator.computePlayerGain(
            elapsedMs = nowMillis - rampStartMillis,
            rampDurationMs = rampDurationMs
        )
        runCatching { mediaPlayer?.setVolume(gain, gain) }
    }

    private fun restoreAlarmVolume() {
        if (savedAlarmVolume >= 0) {
            val am = getSystemService(Context.AUDIO_SERVICE) as AudioManager
            runCatching { am.setStreamVolume(AudioManager.STREAM_ALARM, savedAlarmVolume, 0) }
            savedAlarmVolume = -1
        }
    }

    private fun startVibration(pattern: VibrationPattern) {
        val timings = when (pattern) {
            VibrationPattern.CONTINUOUS_HEAVY -> longArrayOf(0, 900, 150, 900, 150)
            VibrationPattern.PULSE -> longArrayOf(0, 400, 200, 400, 200, 800, 300)
            VibrationPattern.SOS -> longArrayOf(0, 180, 120, 180, 120, 180, 240, 500, 160, 500, 160, 500, 400)
        }
        val vibrator = getVibrator() ?: return
        runCatching {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                val effect = VibrationEffect.createWaveform(timings, 0)
                val attrs = AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_ALARM)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                    .build()
                @Suppress("DEPRECATION")
                vibrator.vibrate(effect, attrs)
            } else {
                @Suppress("DEPRECATION")
                vibrator.vibrate(timings, 0)
            }
        }
    }

    private fun stopVibration() {
        runCatching { getVibrator()?.cancel() }
    }

    private fun getVibrator(): Vibrator? {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            (getSystemService(Context.VIBRATOR_MANAGER_SERVICE) as? VibratorManager)?.defaultVibrator
        } else {
            @Suppress("DEPRECATION")
            getSystemService(Context.VIBRATOR_SERVICE) as? Vibrator
        }
    }

    private fun acquireWakeLock() {
        if (wakeLock?.isHeld == true) return
        val pm = getSystemService(Context.POWER_SERVICE) as PowerManager
        wakeLock = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "sertalarm:ringing").apply {
            setReferenceCounted(false)
            acquire(35 * 60_000L)
        }
    }

    private fun registerScreenOffGuard() {
        if (screenOffReceiver != null) return
        val receiver = object : BroadcastReceiver() {
            override fun onReceive(context: Context?, intent: Intent?) {
                if (intent?.action == Intent.ACTION_SCREEN_OFF && isRingingActive) {
                    val pm = getSystemService(Context.POWER_SERVICE) as PowerManager
                    @Suppress("DEPRECATION")
                    val screenLock = pm.newWakeLock(
                        PowerManager.SCREEN_BRIGHT_WAKE_LOCK or PowerManager.ACQUIRE_CAUSES_WAKEUP,
                        "sertalarm:rewake"
                    )
                    runCatching {
                        screenLock.acquire(4_000L)
                        bringRingingUiToFront()
                    }
                }
            }
        }
        ContextCompat.registerReceiver(
            this,
            receiver,
            IntentFilter(Intent.ACTION_SCREEN_OFF),
            ContextCompat.RECEIVER_NOT_EXPORTED
        )
        screenOffReceiver = receiver
    }

    private fun bringRingingUiToFront() {
        val alarm = currentAlarm ?: return
        val session = SertAlarmApp.from(this).alarmRepository.activeSession.value ?: return
        val nm = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        nm.notify(AlarmContract.NOTIF_ID_ALARM_RINGING, buildRingingNotification(alarm, session))
        if (Settings.canDrawOverlays(this)) {
            launchRingingActivityDirect()
        }
    }

    private fun launchRingingActivityDirect() {
        val intent = Intent(this, AlarmRingingActivity::class.java).apply {
            flags = Intent.FLAG_ACTIVITY_NEW_TASK or
                Intent.FLAG_ACTIVITY_CLEAR_TOP or
                Intent.FLAG_ACTIVITY_SINGLE_TOP
        }
        runCatching { startActivity(intent) }
    }

    private fun buildMinimalFallbackNotification(): Notification {
        return NotificationCompat.Builder(this, AlarmContract.CHANNEL_ALARM_CRITICAL)
            .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
            .setContentTitle("Sert Alarm")
            .setContentText("Alarm kapatılıyor...")
            .setCategory(NotificationCompat.CATEGORY_ALARM)
            .build()
    }

    private fun buildRingingNotification(alarm: AlarmItem, session: ActiveRingingSession): Notification {
        val fullScreenIntent = Intent(this, AlarmRingingActivity::class.java).apply {
            flags = Intent.FLAG_ACTIVITY_NEW_TASK or
                Intent.FLAG_ACTIVITY_CLEAR_TOP or
                Intent.FLAG_ACTIVITY_SINGLE_TOP
        }
        val fullScreenPending = PendingIntent.getActivity(
            this,
            9001,
            fullScreenIntent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        val timeText = formatTime(alarm.hour, alarm.minute)
        val title = if (alarm.label.isNotBlank()) "$timeText · ${alarm.label}" else "$timeText · Sert Alarm"
        val body = if (session.stage == RingingStage.SOLVING) {
            "Matematik sorusunu çöz (${session.solvedQuestions + 1}/${session.totalQuestions})"
        } else {
            "Kapatmak için işlemi çözün veya ${alarm.snoozeMinutes} dk erteleyin"
        }

        return NotificationCompat.Builder(this, AlarmContract.CHANNEL_ALARM_CRITICAL)
            .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
            .setContentTitle(title)
            .setContentText(body)
            .setCategory(NotificationCompat.CATEGORY_ALARM)
            .setPriority(NotificationCompat.PRIORITY_MAX)
            .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
            .setOngoing(true)
            .setAutoCancel(false)
            .setContentIntent(fullScreenPending)
            .setFullScreenIntent(fullScreenPending, true)
            .build()
    }

    private fun postSnoozeNotification(alarm: AlarmItem, snoozeUntilMillis: Long) {
        val cancelIntent = Intent(this, AlarmReceiver::class.java).apply {
            action = AlarmContract.ACTION_CANCEL_SNOOZE
            putExtra(AlarmContract.EXTRA_ALARM_ID, alarm.id)
        }
        val cancelPending = PendingIntent.getBroadcast(
            this,
            AlarmContract.NOTIF_ID_SNOOZE_BASE + alarm.id,
            cancelIntent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        val targetTime = Instant.ofEpochMilli(snoozeUntilMillis)
            .atZone(ZoneId.systemDefault())
            .format(DateTimeFormatter.ofPattern("HH:mm"))

        val notif = NotificationCompat.Builder(this, AlarmContract.CHANNEL_ALARM_INFO)
            .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
            .setContentTitle("Alarm Ertelendi · $targetTime")
            .setContentText(alarm.label.ifBlank { "${alarm.snoozeMinutes} dakika sonra tekrar çalacak" })
            .setOngoing(true)
            .addAction(0, "İptal Et", cancelPending)
            .build()

        val nm = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        nm.notify(AlarmContract.NOTIF_ID_SNOOZE_BASE + alarm.id, notif)
    }

    private fun postInfoNotification(id: Int, title: String, body: String) {
        val notif = NotificationCompat.Builder(this, AlarmContract.CHANNEL_ALARM_INFO)
            .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
            .setContentTitle(title)
            .setContentText(body)
            .setAutoCancel(true)
            .build()
        val nm = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        nm.notify(id, notif)
    }

    private fun startForegroundWithType(notification: Notification) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            startForeground(
                AlarmContract.NOTIF_ID_ALARM_RINGING,
                notification,
                ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK
            )
        } else {
            startForeground(AlarmContract.NOTIF_ID_ALARM_RINGING, notification)
        }
    }

    private fun stopAudioOnly() {
        runCatching { loudnessEnhancer?.enabled = false }
        runCatching { loudnessEnhancer?.release() }
        loudnessEnhancer = null
        runCatching { mediaPlayer?.stop() }
        runCatching { mediaPlayer?.release() }
        mediaPlayer = null
    }

    private fun stopAudioVibrationAndGuards() {
        handler.removeCallbacks(volumeAndOverlayWatchdog)
        volumeObserver?.let {
            runCatching { contentResolver.unregisterContentObserver(it) }
        }
        volumeObserver = null
        screenOffReceiver?.let {
            runCatching { unregisterReceiver(it) }
        }
        screenOffReceiver = null
        stopAudioOnly()
        stopVibration()
        restoreAlarmVolume()
        runCatching {
            if (wakeLock?.isHeld == true) wakeLock?.release()
        }
        wakeLock = null
    }

    private fun stopSelfSafely() {
        isRingingActive = false
        stopForeground(STOP_FOREGROUND_REMOVE)
        stopSelf()
    }

    override fun onTaskRemoved(rootIntent: Intent?) {
        super.onTaskRemoved(rootIntent)
        val app = SertAlarmApp.from(this)
        val active = app.alarmRepository.activeSession.value
        if (isRingingActive && active != null && !active.isTestMode) {
            app.alarmScheduler.scheduleResurrection(active.alarmId, delayMillis = 2_000L)
        }
    }

    override fun onDestroy() {
        val app = SertAlarmApp.from(this)
        val active = app.alarmRepository.activeSession.value
        if (isRingingActive && active != null && !active.isTestMode) {
            app.alarmScheduler.scheduleResurrection(active.alarmId, delayMillis = 2_000L)
        }
        stopAudioVibrationAndGuards()
        super.onDestroy()
    }

    private fun isUserUnlockedSafe(): Boolean {
        val um = getSystemService(Context.USER_SERVICE) as? UserManager ?: return true
        return um.isUserUnlocked
    }

    private fun formatTime(h: Int, m: Int): String = "%02d:%02d".format(h, m)
}
