package com.sertalarm.app

import android.app.Application
import android.app.NotificationChannel
import android.app.NotificationManager
import android.content.Context
import android.os.Build
import com.sertalarm.app.data.AlarmRepository
import com.sertalarm.app.data.DeviceProtectedStore
import com.sertalarm.app.data.SettingsRepository
import com.sertalarm.app.data.TimerRepository
import com.sertalarm.app.data.WorldClockRepository
import com.sertalarm.app.scheduler.AlarmContract
import com.sertalarm.app.scheduler.AlarmScheduler
import com.sertalarm.app.scheduler.TimerScheduler

class SertAlarmApp : Application() {

    lateinit var deviceProtectedContext: Context
        private set
    lateinit var store: DeviceProtectedStore
        private set
    lateinit var alarmRepository: AlarmRepository
        private set
    lateinit var worldClockRepository: WorldClockRepository
        private set
    lateinit var timerRepository: TimerRepository
        private set
    lateinit var settingsRepository: SettingsRepository
        private set
    lateinit var alarmScheduler: AlarmScheduler
        private set
    lateinit var timerScheduler: TimerScheduler
        private set
    val stopwatchStateHolder: com.sertalarm.app.data.StopwatchStateHolder =
        com.sertalarm.app.data.StopwatchStateHolder()

    override fun onCreate() {
        super.onCreate()
        // Strictly use Device-Encrypted storage so Direct Boot never crashes before unlock
        deviceProtectedContext = createDeviceProtectedStorageContext()
        store = DeviceProtectedStore(deviceProtectedContext.filesDir)
        alarmRepository = AlarmRepository(store)
        worldClockRepository = WorldClockRepository(store)
        timerRepository = TimerRepository(store)
        settingsRepository = SettingsRepository(store)
        alarmScheduler = AlarmScheduler(deviceProtectedContext)
        timerScheduler = TimerScheduler(deviceProtectedContext)
        ensureNotificationChannels()
    }

    fun clearSnoozeTriggerAndNotification(alarmId: Int) {
        alarmScheduler.cancelSnooze(alarmId)
        val nm = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        nm.cancel(AlarmContract.NOTIF_ID_SNOOZE_BASE + alarmId)
    }

    fun cancelSnoozeEarly(alarmId: Int) {
        clearSnoozeTriggerAndNotification(alarmId)
        val alarm = alarmRepository.findById(alarmId) ?: return
        val transition = com.sertalarm.app.domain.AlarmScheduleTransition.onSnoozeCancelledEarly(alarm)
        alarmRepository.upsertAlarm(transition.updatedAlarm)
        if (transition.rescheduleRegular) {
            alarmScheduler.scheduleAlarm(transition.updatedAlarm)
        } else if (transition.cancelRegular) {
            alarmScheduler.cancelAlarm(alarmId)
        }
    }

    private fun ensureNotificationChannels() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return
        val nm = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager

        val alarmCritical = NotificationChannel(
            AlarmContract.CHANNEL_ALARM_CRITICAL,
            "Çalan Alarmlar (Kritik)",
            NotificationManager.IMPORTANCE_HIGH
        ).apply {
            description = "Kilit ekranında tam ekran açılan yüksek öncelikli alarm bildirimleri"
            setSound(null, null) // Sound played directly by AlarmService MediaPlayer
            enableVibration(false)
            setBypassDnd(true)
            lockscreenVisibility = android.app.Notification.VISIBILITY_PUBLIC
        }

        val alarmInfo = NotificationChannel(
            AlarmContract.CHANNEL_ALARM_INFO,
            "Erteleme ve Alarm Bilgileri",
            NotificationManager.IMPORTANCE_DEFAULT
        ).apply {
            description = "Ertelenen, atlanan veya kaçırılan alarmlar için bilgi bildirimleri"
            setSound(null, null)
        }

        val timerChannel = NotificationChannel(
            AlarmContract.CHANNEL_TIMER_RINGING,
            "Zamanlayıcılar",
            NotificationManager.IMPORTANCE_HIGH
        ).apply {
            description = "Süresi dolan zamanlayıcı uyarıları"
            setSound(null, null)
            lockscreenVisibility = android.app.Notification.VISIBILITY_PUBLIC
        }

        nm.createNotificationChannel(alarmCritical)
        nm.createNotificationChannel(alarmInfo)
        nm.createNotificationChannel(timerChannel)
    }

    companion object {
        fun from(context: Context): SertAlarmApp =
            context.applicationContext as SertAlarmApp
    }
}
