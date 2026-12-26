package com.sertalarm.app.data

import com.sertalarm.app.model.ActiveRingingSession
import com.sertalarm.app.model.AlarmItem
import com.sertalarm.app.model.MathProblem
import com.sertalarm.app.model.RingingStage
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Rule
import org.junit.Test
import org.junit.rules.TemporaryFolder

class AlarmRepositoryTest {

    @get:Rule
    val tempFolder = TemporaryFolder()

    @Test
    fun upsertToggleDeletePersistAcrossReload() {
        val dir = tempFolder.newFolder("alarm_repo")
        val store = DeviceProtectedStore(dir)
        val repo = AlarmRepository(store)

        val a1 = AlarmItem(id = repo.nextId(), hour = 6, minute = 30, label = "Sabah")
        val a2 = AlarmItem(id = repo.nextId(), hour = 8, minute = 0, label = "Yedek")
        repo.upsertAlarm(a1)
        repo.upsertAlarm(a2)
        repo.toggleAlarm(a1.id, false)

        val reloaded = AlarmRepository(store)
        assertEquals(2, reloaded.alarms.value.size)
        assertFalse(reloaded.findById(a1.id)!!.enabled)
        assertTrue(reloaded.findById(a2.id)!!.enabled)

        reloaded.deleteAlarm(a1.id)
        val afterDelete = AlarmRepository(store)
        assertEquals(1, afterDelete.alarms.value.size)
        assertNull(afterDelete.findById(a1.id))
    }

    @Test
    fun earlyCancelSnoozeClearsSnoozeWithoutAffectingRepeatSchedule() {
        val dir = tempFolder.newFolder("snooze_repo")
        val store = DeviceProtectedStore(dir)
        val repo = AlarmRepository(store)

        val repeating = AlarmItem(
            id = 1,
            hour = 7,
            minute = 0,
            enabled = true,
            repeatDays = setOf(1, 2, 3, 4, 5),
            label = "Hafta İçi"
        )
        repo.upsertAlarm(repeating)
        repo.setSnooze(1, 1_700_000_300_000L)
        assertEquals(1_700_000_300_000L, repo.findById(1)?.snoozedUntilMillis)

        repo.clearSnooze(1)
        val reloaded = AlarmRepository(store)
        val updated = reloaded.findById(1)!!
        assertNull(updated.snoozedUntilMillis)
        assertTrue("Repeating alarm stays enabled after cancelling snooze", updated.enabled)
        assertEquals(setOf(1, 2, 3, 4, 5), updated.repeatDays)
    }

    @Test
    fun activeSessionPersistsStage2SolvingAcrossReload() {
        val dir = tempFolder.newFolder("session_repo")
        val store = DeviceProtectedStore(dir)
        val repo = AlarmRepository(store)

        val session = ActiveRingingSession(
            alarmId = 5,
            triggerMillis = 1_700_000_000_000L,
            resolvedSoundId = "alien",
            stage = RingingStage.SOLVING,
            totalQuestions = 2,
            solvedQuestions = 1,
            currentProblem = MathProblem(215, 89, false, 126, "215 - 89"),
            isTestMode = false,
            isSnoozeTrigger = false,
            queuedAlarmIds = listOf(6)
        )
        repo.saveActiveSession(session)

        val reloaded = AlarmRepository(store)
        assertEquals(session, reloaded.activeSession.value)

        reloaded.clearActiveSession()
        val cleared = AlarmRepository(store)
        assertNull(cleared.activeSession.value)
    }
}
