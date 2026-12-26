package com.sertalarm.app.domain

import com.sertalarm.app.model.ActiveRingingSession
import kotlin.math.abs

object AlarmQueuePolicy {

    private const val SAME_MINUTE_WINDOW_MS = 60_000L

    fun shouldPreemptActiveSession(
        active: ActiveRingingSession,
        incomingIsTestMode: Boolean
    ): Boolean = active.isTestMode && !incomingIsTestMode

    fun onIncomingAlarm(
        active: ActiveRingingSession,
        incomingAlarmId: Int,
        incomingTriggerMillis: Long
    ): ActiveRingingSession {
        if (incomingAlarmId == active.alarmId) return active
        if (incomingAlarmId in active.queuedAlarmIds || incomingAlarmId in active.coalescedAlarmIds) {
            return active
        }
        val withinSameMinute = abs(incomingTriggerMillis - active.triggerMillis) < SAME_MINUTE_WINDOW_MS
        return if (active.isSnoozeTrigger && withinSameMinute) {
            active.copy(coalescedAlarmIds = active.coalescedAlarmIds + incomingAlarmId)
        } else {
            active.copy(queuedAlarmIds = active.queuedAlarmIds + incomingAlarmId)
        }
    }

    fun onActiveSolved(active: ActiveRingingSession): List<Int> {
        return allSecondaryAlarmIds(active)
    }

    fun allSecondaryAlarmIds(active: ActiveRingingSession): List<Int> {
        return (active.queuedAlarmIds + active.coalescedAlarmIds).distinct()
    }

    fun onActiveSnoozed(active: ActiveRingingSession): Pair<Int?, List<Int>> {
        val next = active.queuedAlarmIds.firstOrNull() ?: return null to emptyList()
        return next to active.queuedAlarmIds.drop(1)
    }
}
