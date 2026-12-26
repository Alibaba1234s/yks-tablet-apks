package com.sertalarm.app.service

import android.app.KeyguardManager
import android.app.Notification
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.media.AudioAttributes
import android.media.MediaPlayer
import android.os.Build
import android.os.IBinder
import android.os.PowerManager
import android.os.SystemClock
import android.os.VibrationEffect
import android.os.Vibrator
import android.os.VibratorManager
import androidx.core.app.NotificationCompat
import com.sertalarm.app.SertAlarmApp
import com.sertalarm.app.audio.AlarmSoundCatalog
import com.sertalarm.app.model.TimerItem
import com.sertalarm.app.scheduler.AlarmContract
import com.sertalarm.app.ui.ringing.TimerRingingActivity
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

class TimerService : Service() {

    companion object {
        const val ACTION_TIMER_EXPIRED = AlarmContract.ACTION_TIMER_EXPIRED
        const val ACTION_STOP_TIMERS = AlarmContract.ACTION_STOP_TIMERS
        const val ACTION_ADD_ONE_MINUTE = AlarmContract.ACTION_ADD_ONE_MINUTE

        private val _expiredTimers = MutableStateFlow<List<TimerItem>>(emptyList())
        val expiredTimers: StateFlow<List<TimerItem>> = _expiredTimers.asStateFlow()
    }

    private var mediaPlayer: MediaPlayer? = null

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        val action = intent?.action ?: return START_NOT_STICKY
        val app = SertAlarmApp.from(this)

        when (action) {
            ACTION_TIMER_EXPIRED -> handleTimerExpired(app, intent.getIntExtra(AlarmContract.EXTRA_TIMER_ID, -1))
            ACTION_STOP_TIMERS -> stopAllTimers()
            ACTION_ADD_ONE_MINUTE -> handleAddOneMinute(app)
        }
        return START_NOT_STICKY
    }

    private fun handleTimerExpired(app: SertAlarmApp, timerId: Int) {
        val timer = app.timerRepository.findById(timerId)
        if (timer != null) {
            app.timerRepository.updateTimer(
                timer.copy(running = false, remainingMillis = 0L, endElapsedMillis = null, endWallMillis = null)
            )
        }
        val expiredItem = timer ?: TimerItem(timerId, "Zamanlayıcı", 60_000L, 0L, false)

        // Math Alarm always takes priority: fulfill foreground contract cleanly before stopping
        if (AlarmService.isRingingActive) {
            val transientNotif = NotificationCompat.Builder(this, AlarmContract.CHANNEL_ALARM_INFO)
                .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
                .setContentTitle("Zamanlayıcı Bitti")
                .setContentText(expiredItem.label.ifBlank { "Süre doldu" })
                .build()
            if (_expiredTimers.value.isEmpty()) {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    startForeground(
                        AlarmContract.NOTIF_ID_TIMER_RINGING,
                        transientNotif,
                        ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK
                    )
                } else {
                    startForeground(AlarmContract.NOTIF_ID_TIMER_RINGING, transientNotif)
                }
                stopForeground(STOP_FOREGROUND_REMOVE)
                stopSelf()
            }
            val nm = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
            nm.notify(AlarmContract.NOTIF_ID_INFO_BASE + 800 + timerId, transientNotif)
            return
        }

        val current = _expiredTimers.value.filterNot { it.id == expiredItem.id } + expiredItem
        _expiredTimers.value = current

        val notification = buildTimerNotification(current)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            startForeground(
                AlarmContract.NOTIF_ID_TIMER_RINGING,
                notification,
                ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK
            )
        } else {
            startForeground(AlarmContract.NOTIF_ID_TIMER_RINGING, notification)
        }

        startTimerAudio(app.settingsRepository.settings.value.timerSoundId)
        startGentleVibration()

        if (isScreenLockedOrOff()) {
            val uiIntent = Intent(this, TimerRingingActivity::class.java).apply {
                flags = Intent.FLAG_ACTIVITY_NEW_TASK or
                    Intent.FLAG_ACTIVITY_CLEAR_TOP or
                    Intent.FLAG_ACTIVITY_SINGLE_TOP
            }
            runCatching { startActivity(uiIntent) }
        }
    }

    private fun handleAddOneMinute(app: SertAlarmApp) {
        val expired = _expiredTimers.value
        val nowWall = System.currentTimeMillis()
        val nowElapsed = SystemClock.elapsedRealtime()
        for (item in expired) {
            val existing = app.timerRepository.findById(item.id)
            if (existing != null) {
                val restarted = existing.copy(
                    remainingMillis = 60_000L,
                    totalMillis = maxOf(existing.totalMillis, 60_000L),
                    running = true,
                    endElapsedMillis = nowElapsed + 60_000L,
                    endWallMillis = nowWall + 60_000L
                )
                app.timerRepository.updateTimer(restarted)
                app.timerScheduler.scheduleTimer(restarted)
            }
        }
        stopAllTimers()
    }

    private fun stopAllTimers() {
        _expiredTimers.value = emptyList()
        stopAudioAndVibration()
        stopForeground(STOP_FOREGROUND_REMOVE)
        stopSelf()
    }

    private fun startTimerAudio(soundId: String) {
        if (mediaPlayer?.isPlaying == true) return
        val option = AlarmSoundCatalog.findById(soundId) ?: AlarmSoundCatalog.timerDefaultSound
        val player = MediaPlayer()
        val attrs = AudioAttributes.Builder()
            .setUsage(AudioAttributes.USAGE_ALARM)
            .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
            .build()
        player.setAudioAttributes(attrs)
        player.isLooping = true
        runCatching {
            val afd = resources.openRawResourceFd(AlarmSoundCatalog.rawResId(option))
            afd.use { player.setDataSource(it.fileDescriptor, it.startOffset, it.length) }
            player.prepare()
            player.start()
            mediaPlayer = player
        }.onFailure {
            runCatching { player.release() }
        }
    }

    private fun startGentleVibration() {
        val vibrator = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            (getSystemService(Context.VIBRATOR_MANAGER_SERVICE) as? VibratorManager)?.defaultVibrator
        } else {
            @Suppress("DEPRECATION")
            getSystemService(Context.VIBRATOR_SERVICE) as? Vibrator
        } ?: return
        val timings = longArrayOf(0, 350, 450, 350, 800)
        runCatching {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                vibrator.vibrate(VibrationEffect.createWaveform(timings, 0))
            } else {
                @Suppress("DEPRECATION")
                vibrator.vibrate(timings, 0)
            }
        }
    }

    private fun stopAudioAndVibration() {
        runCatching {
            mediaPlayer?.stop()
            mediaPlayer?.release()
        }
        mediaPlayer = null
        val vibrator = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            (getSystemService(Context.VIBRATOR_MANAGER_SERVICE) as? VibratorManager)?.defaultVibrator
        } else {
            @Suppress("DEPRECATION")
            getSystemService(Context.VIBRATOR_SERVICE) as? Vibrator
        }
        runCatching { vibrator?.cancel() }
    }

    private fun isScreenLockedOrOff(): Boolean {
        val pm = getSystemService(Context.POWER_SERVICE) as PowerManager
        val km = getSystemService(Context.KEYGUARD_SERVICE) as KeyguardManager
        return !pm.isInteractive || km.isKeyguardLocked
    }

    private fun buildTimerNotification(items: List<TimerItem>): Notification {
        val stopPending = PendingIntent.getService(
            this,
            9101,
            Intent(this, TimerService::class.java).apply { action = ACTION_STOP_TIMERS },
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        val addOnePending = PendingIntent.getService(
            this,
            9102,
            Intent(this, TimerService::class.java).apply { action = ACTION_ADD_ONE_MINUTE },
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        val openPending = PendingIntent.getActivity(
            this,
            9103,
            Intent(this, TimerRingingActivity::class.java).apply {
                flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP
            },
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        val label = if (items.size == 1) {
            items.first().label.ifBlank { "Zamanlayıcı süresi doldu" }
        } else {
            "${items.size} zamanlayıcı süresi doldu"
        }

        val builder = NotificationCompat.Builder(this, AlarmContract.CHANNEL_TIMER_RINGING)
            .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
            .setContentTitle("⏱️ Zamanlayıcı Bitti")
            .setContentText(label)
            .setCategory(NotificationCompat.CATEGORY_ALARM)
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setOngoing(true)
            .setContentIntent(openPending)
            .addAction(0, "Durdur", stopPending)
            .addAction(0, "+1 dk", addOnePending)

        if (isScreenLockedOrOff()) {
            builder.setFullScreenIntent(openPending, true)
        }
        return builder.build()
    }

    override fun onDestroy() {
        stopAudioAndVibration()
        super.onDestroy()
    }
}
