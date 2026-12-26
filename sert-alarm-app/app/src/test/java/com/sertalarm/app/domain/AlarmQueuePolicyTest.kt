package com.sertalarm.app.domain

import com.sertalarm.app.model.ActiveRingingSession
import com.sertalarm.app.model.RingingStage
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class AlarmQueuePolicyTest {

    private fun baseSession(queued: List<Int> = emptyList()) = ActiveRingingSession(
        alarmId = 10,
        triggerMillis = 1_700_000_000_000L,
        resolvedSoundId = "ambulance",
        stage = RingingStage.RINGING,
        queuedAlarmIds = queued
    )

    @Test
    fun incomingDistinctAlarmIsQueuedWithoutDuplication() {
        val s1 = AlarmQueuePolicy.onIncomingAlarm(baseSession(), incomingAlarmId = 20, incomingTriggerMillis = 1_700_000_300_000L)
        assertEquals(listOf(20), s1.queuedAlarmIds)

        val s2 = AlarmQueuePolicy.onIncomingAlarm(s1, incomingAlarmId = 20, incomingTriggerMillis = 1_700_000_300_000L)
        assertEquals(listOf(20), s2.queuedAlarmIds)
    }

    @Test
    fun sameMinuteCoalescingDoesNotDuplicateSameAlarm() {
        val active = baseSession()
        val updated = AlarmQueuePolicy.onIncomingAlarm(active, incomingAlarmId = 10, incomingTriggerMillis = active.triggerMillis + 5_000L)
        assertEquals(emptyList<Int>(), updated.queuedAlarmIds)
    }

    @Test
    fun onActiveSolvedAutoSkipsAllQueuedAlarms() {
        val session = baseSession(queued = listOf(20, 30))
        val skipped = AlarmQueuePolicy.onActiveSolved(session)
        assertEquals(listOf(20, 30), skipped)
    }

    @Test
    fun onActiveSnoozedDequeuesNextBackupAlarm() {
        val session = baseSession(queued = listOf(20, 30))
        val (nextId, remaining) = AlarmQueuePolicy.onActiveSnoozed(session)
        assertEquals(20, nextId)
        assertEquals(listOf(30), remaining)

        val (emptyNext, emptyRem) = AlarmQueuePolicy.onActiveSnoozed(baseSession())
        assertNull(emptyNext)
        assertEquals(emptyList<Int>(), emptyRem)
    }
}
