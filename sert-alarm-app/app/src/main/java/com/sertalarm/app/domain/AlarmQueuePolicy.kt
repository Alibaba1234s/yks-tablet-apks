package com.sertalarm.app.domain

import com.sertalarm.app.model.ActiveRingingSession

object AlarmQueuePolicy {

    fun onIncomingAlarm(
        active: ActiveRingingSession,
        incomingAlarmId: Int,
        incomingTriggerMillis: Long
    ): ActiveRingingSession {
        if (incomingAlarmId == active.alarmId) return active
        if (incomingAlarmId in active.queuedAlarmIds) return active
        return active.copy(queuedAlarmIds = active.queuedAlarmIds + incomingAlarmId)
    }

    fun onActiveSolved(active: ActiveRingingSession): List<Int> {
        return active.queuedAlarmIds
    }

    fun onActiveSnoozed(active: ActiveRingingSession): Pair<Int?, List<Int>> {
        val next = active.queuedAlarmIds.firstOrNull() ?: return null to emptyList()
        return next to active.queuedAlarmIds.drop(1)
    }
}
