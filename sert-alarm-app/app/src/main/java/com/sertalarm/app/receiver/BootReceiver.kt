package com.sertalarm.app.receiver

import android.content.BroadcastReceiver
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import androidx.core.content.ContextCompat
import com.sertalarm.app.SertAlarmApp
import com.sertalarm.app.scheduler.AlarmContract

class BootReceiver : BroadcastReceiver() {

    override fun onReceive(context: Context, intent: Intent) {
        val action = intent.action ?: return
        val supported = setOf(
            Intent.ACTION_LOCKED_BOOT_COMPLETED,
            Intent.ACTION_BOOT_COMPLETED,
            Intent.ACTION_TIME_CHANGED,
            Intent.ACTION_TIMEZONE_CHANGED,
            Intent.ACTION_MY_PACKAGE_REPLACED
        )
        if (action !in supported) return

        val app = SertAlarmApp.from(context)
        app.alarmScheduler.rescheduleAll(app.alarmRepository.alarms.value)
        app.timerScheduler.rescheduleAll(app.timerRepository.timers.value)

        // If device rebooted mid-alarm before user solved math, resurrect active session
        val activeSession = app.alarmRepository.activeSession.value
        if (activeSession != null && !activeSession.isTestMode) {
            val serviceIntent = Intent().apply {
                component = ComponentName(context.packageName, AlarmContract.ALARM_SERVICE_CLASS)
                this.action = AlarmContract.ACTION_START_ALARM
                putExtra(AlarmContract.EXTRA_ALARM_ID, activeSession.alarmId)
                putExtra(AlarmContract.EXTRA_IS_RESURRECT, true)
                putExtra(AlarmContract.EXTRA_TRIGGER_MILLIS, activeSession.triggerMillis)
            }
            ContextCompat.startForegroundService(context, serviceIntent)
        }
    }
}
