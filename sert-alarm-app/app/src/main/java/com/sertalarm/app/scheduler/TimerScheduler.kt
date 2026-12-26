package com.sertalarm.app.scheduler

import android.app.AlarmManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.os.Build
import com.sertalarm.app.model.TimerItem
import com.sertalarm.app.receiver.TimerReceiver

class TimerScheduler(private val context: Context) {

    companion object {
        private const val TIMER_CODE_OFFSET = 300_000
    }

    private val alarmManager: AlarmManager
        get() = context.getSystemService(Context.ALARM_SERVICE) as AlarmManager

    fun scheduleTimer(timer: TimerItem) {
        val triggerAt = timer.endWallMillis ?: return
        if (!timer.running) {
            cancelTimer(timer.id)
            return
        }
        val pi = timerPendingIntent(timer.id)
        val canExact = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            alarmManager.canScheduleExactAlarms()
        } else true

        runCatching {
            if (canExact) {
                alarmManager.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAt, pi)
            } else {
                alarmManager.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAt, pi)
            }
        }.onFailure {
            alarmManager.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAt, pi)
        }
    }

    fun cancelTimer(timerId: Int) {
        alarmManager.cancel(timerPendingIntent(timerId))
    }

    fun rescheduleAll(timers: List<TimerItem>) {
        val now = System.currentTimeMillis()
        for (timer in timers) {
            val endWall = timer.endWallMillis
            if (timer.running && endWall != null && endWall > now) {
                scheduleTimer(timer)
            } else {
                cancelTimer(timer.id)
            }
        }
    }

    private fun timerPendingIntent(timerId: Int): PendingIntent {
        val intent = Intent(context, TimerReceiver::class.java).apply {
            action = AlarmContract.ACTION_TIMER_TRIGGER
            putExtra(AlarmContract.EXTRA_TIMER_ID, timerId)
        }
        return PendingIntent.getBroadcast(
            context,
            TIMER_CODE_OFFSET + timerId,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
    }
}
