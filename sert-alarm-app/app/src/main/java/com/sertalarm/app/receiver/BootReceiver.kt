package com.sertalarm.app.receiver

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import com.sertalarm.app.SertAlarmApp
import com.sertalarm.app.domain.BootResurrectionPolicy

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

        // Schedule via setAlarmClock() (exempt from Android 12-15 background FGS start bans)
        val activeSession = app.alarmRepository.activeSession.value
        if (BootResurrectionPolicy.shouldScheduleAlarmClockResurrection(activeSession) && activeSession != null) {
            app.alarmScheduler.scheduleResurrection(activeSession.alarmId, delayMillis = 1_000L)
        }
    }
}
