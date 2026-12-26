package com.sertalarm.app.scheduler

import android.app.AlarmManager
import android.app.PendingIntent
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.os.Build
import com.sertalarm.app.domain.AlarmTimeCalculator
import com.sertalarm.app.model.AlarmItem
import com.sertalarm.app.receiver.AlarmReceiver
import java.time.ZonedDateTime

class AlarmScheduler(private val context: Context) {

    companion object {
        const val SNOOZE_CODE_OFFSET = 100_000
        const val RESURRECT_CODE_OFFSET = 200_000
    }

    private val alarmManager: AlarmManager
        get() = context.getSystemService(Context.ALARM_SERVICE) as AlarmManager

    fun scheduleAlarm(alarm: AlarmItem, now: ZonedDateTime = ZonedDateTime.now()): Long {
        if (!alarm.enabled) {
            cancelAlarm(alarm.id)
            return -1L
        }
        val triggerMillis = AlarmTimeCalculator.nextTriggerMillis(alarm, now)
        val pending = triggerPendingIntent(
            alarmId = alarm.id,
            action = AlarmContract.ACTION_ALARM_TRIGGER,
            requestCode = alarm.id,
            isSnooze = false,
            isResurrect = false,
            triggerMillis = triggerMillis
        )
        scheduleExactClock(triggerMillis, pending)
        return triggerMillis
    }

    fun scheduleSnooze(alarm: AlarmItem, snoozeUntilMillis: Long) {
        val pending = triggerPendingIntent(
            alarmId = alarm.id,
            action = AlarmContract.ACTION_SNOOZE_TRIGGER,
            requestCode = SNOOZE_CODE_OFFSET + alarm.id,
            isSnooze = true,
            isResurrect = false,
            triggerMillis = snoozeUntilMillis
        )
        scheduleExactClock(snoozeUntilMillis, pending)
    }

    fun scheduleResurrection(alarmId: Int, delayMillis: Long = 2_000L) {
        val triggerAt = System.currentTimeMillis() + delayMillis
        val pending = triggerPendingIntent(
            alarmId = alarmId,
            action = AlarmContract.ACTION_RESURRECT_TRIGGER,
            requestCode = RESURRECT_CODE_OFFSET + alarmId,
            isSnooze = false,
            isResurrect = true,
            triggerMillis = triggerAt
        )
        scheduleExactClock(triggerAt, pending)
    }

    fun cancelAlarm(alarmId: Int) {
        alarmManager.cancel(
            triggerPendingIntent(alarmId, AlarmContract.ACTION_ALARM_TRIGGER, alarmId, false, false, 0L)
        )
    }

    fun cancelSnooze(alarmId: Int) {
        alarmManager.cancel(
            triggerPendingIntent(
                alarmId,
                AlarmContract.ACTION_SNOOZE_TRIGGER,
                SNOOZE_CODE_OFFSET + alarmId,
                true,
                false,
                0L
            )
        )
    }

    fun cancelResurrection(alarmId: Int) {
        alarmManager.cancel(
            triggerPendingIntent(
                alarmId,
                AlarmContract.ACTION_RESURRECT_TRIGGER,
                RESURRECT_CODE_OFFSET + alarmId,
                false,
                true,
                0L
            )
        )
    }

    fun rescheduleAll(alarms: List<AlarmItem>, now: ZonedDateTime = ZonedDateTime.now()) {
        val nowMillis = now.toInstant().toEpochMilli()
        for (alarm in alarms) {
            if (alarm.enabled) {
                scheduleAlarm(alarm, now)
            } else {
                cancelAlarm(alarm.id)
            }
            val snoozeUntil = alarm.snoozedUntilMillis
            if (snoozeUntil != null && snoozeUntil > nowMillis) {
                scheduleSnooze(alarm, snoozeUntil)
            }
        }
    }

    private fun scheduleExactClock(triggerMillis: Long, operation: PendingIntent) {
        val showIntent = Intent().apply {
            component = ComponentName(context.packageName, AlarmContract.MAIN_ACTIVITY_CLASS)
            flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
        }
        val showPending = PendingIntent.getActivity(
            context,
            0,
            showIntent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        runCatching {
            alarmManager.setAlarmClock(
                AlarmManager.AlarmClockInfo(triggerMillis, showPending),
                operation
            )
        }.onFailure {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                alarmManager.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerMillis, operation)
            } else {
                alarmManager.set(AlarmManager.RTC_WAKEUP, triggerMillis, operation)
            }
        }
    }

    private fun triggerPendingIntent(
        alarmId: Int,
        action: String,
        requestCode: Int,
        isSnooze: Boolean,
        isResurrect: Boolean,
        triggerMillis: Long
    ): PendingIntent {
        val intent = Intent(context, AlarmReceiver::class.java).apply {
            this.action = action
            putExtra(AlarmContract.EXTRA_ALARM_ID, alarmId)
            putExtra(AlarmContract.EXTRA_IS_SNOOZE, isSnooze)
            putExtra(AlarmContract.EXTRA_IS_RESURRECT, isResurrect)
            putExtra(AlarmContract.EXTRA_TRIGGER_MILLIS, triggerMillis)
        }
        return PendingIntent.getBroadcast(
            context,
            requestCode,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
    }
}
