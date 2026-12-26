package com.sertalarm.app.domain

import com.sertalarm.app.model.ActiveRingingSession
import com.sertalarm.app.model.AlarmItem

data class SnoozeTransition(
    val updatedAlarm: AlarmItem,
    val scheduleNextRegularOccurrence: Boolean,
    val cancelResurrection: Boolean
)

data class CancelSnoozeTransition(
    val updatedAlarm: AlarmItem,
    val rescheduleRegular: Boolean,
    val cancelRegular: Boolean
)

object AlarmScheduleTransition {

    fun onAlarmSnoozed(alarm: AlarmItem, snoozeUntilMillis: Long): SnoozeTransition {
        return SnoozeTransition(
            updatedAlarm = alarm.copy(snoozedUntilMillis = snoozeUntilMillis),
            scheduleNextRegularOccurrence = alarm.repeatDays.isNotEmpty(),
            cancelResurrection = true
        )
    }

    fun onSnoozeCancelledEarly(alarm: AlarmItem): CancelSnoozeTransition {
        val isRepeating = alarm.repeatDays.isNotEmpty()
        return CancelSnoozeTransition(
            updatedAlarm = alarm.copy(
                enabled = isRepeating,
                snoozedUntilMillis = null
            ),
            rescheduleRegular = isRepeating,
            cancelRegular = !isRepeating
        )
    }
}

object TimerExpiryPolicy {
    fun shouldLaunchForegroundService(isMathAlarmActive: Boolean): Boolean = !isMathAlarmActive
}

object BootResurrectionPolicy {
    fun shouldScheduleAlarmClockResurrection(activeSession: ActiveRingingSession?): Boolean =
        activeSession != null && !activeSession.isTestMode
}

object ServiceRecoveryPolicy {
    fun alarmIdToResurrectOnNullIntent(activeSession: ActiveRingingSession?): Int? {
        if (activeSession == null || activeSession.isTestMode) return null
        return activeSession.alarmId
    }

    fun alarmIdToRestartForUi(activeSession: ActiveRingingSession?, isServiceRunning: Boolean): Int? {
        if (isServiceRunning || activeSession == null) return null
        return activeSession.alarmId
    }
}

object VolumeRampCalculator {
    private const val MIN_RAMP_GAIN = 0.15f

    fun computePlayerGain(elapsedMs: Long, rampDurationMs: Long): Float {
        if (rampDurationMs <= 0L) return 1.0f
        val progress = (elapsedMs.coerceAtLeast(0L).toFloat() / rampDurationMs.toFloat()).coerceIn(0f, 1f)
        return MIN_RAMP_GAIN + (1.0f - MIN_RAMP_GAIN) * progress
    }
}
