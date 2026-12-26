package com.sertalarm.app.domain

import com.sertalarm.app.data.StopwatchStateHolder
import com.sertalarm.app.model.ActiveRingingSession
import com.sertalarm.app.model.AlarmItem
import com.sertalarm.app.model.RingingStage
import com.sertalarm.app.ui.ringing.RingingLayoutMode
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class FinalReviewFixesTest {

    // Fix #1 & #8: Snooze scheduling & early snooze cancellation
    @Test
    fun snoozeOnRepeatingAlarmKeepsNextRegularOccurrenceAndCancelsResurrection() {
        val repeating = AlarmItem(id = 1, hour = 7, minute = 0, enabled = true, repeatDays = setOf(1, 2, 3, 4, 5))
        val transition = AlarmScheduleTransition.onAlarmSnoozed(repeating, snoozeUntilMillis = 1_700_000_300_000L)
        assertTrue(transition.scheduleNextRegularOccurrence)
        assertTrue(transition.cancelResurrection)
        assertEquals(1_700_000_300_000L, transition.updatedAlarm.snoozedUntilMillis)
    }

    @Test
    fun earlyCancelSnoozeOnRepeatingAlarmReschedulesNextDayAndOneShotDisables() {
        val repeating = AlarmItem(
            id = 1, hour = 7, minute = 0, enabled = true,
            repeatDays = setOf(1, 2, 3, 4, 5), snoozedUntilMillis = 1_700_000_300_000L
        )
        val repCancel = AlarmScheduleTransition.onSnoozeCancelledEarly(repeating)
        assertTrue(repCancel.updatedAlarm.enabled)
        assertNull(repCancel.updatedAlarm.snoozedUntilMillis)
        assertTrue(repCancel.rescheduleRegular)
        assertFalse(repCancel.cancelRegular)

        val oneShot = AlarmItem(
            id = 2, hour = 7, minute = 0, enabled = true,
            repeatDays = emptySet(), snoozedUntilMillis = 1_700_000_300_000L
        )
        val oneShotCancel = AlarmScheduleTransition.onSnoozeCancelledEarly(oneShot)
        assertFalse(oneShotCancel.updatedAlarm.enabled)
        assertNull(oneShotCancel.updatedAlarm.snoozedUntilMillis)
        assertFalse(oneShotCancel.rescheduleRegular)
        assertTrue(oneShotCancel.cancelRegular)
    }

    // Fix #2: Timer expiry must NOT start TimerService FGS while Math Alarm is active
    @Test
    fun timerExpirySkipsForegroundServiceWhileMathAlarmActive() {
        assertFalse(TimerExpiryPolicy.shouldLaunchForegroundService(isMathAlarmActive = true))
        assertTrue(TimerExpiryPolicy.shouldLaunchForegroundService(isMathAlarmActive = false))
    }

    // Fix #3: BootReceiver uses AlarmManager resurrection instead of direct API-35-restricted FGS
    @Test
    fun bootResurrectionUsesAlarmManagerForRealSessionOnly() {
        val real = ActiveRingingSession(alarmId = 5, triggerMillis = 1000L, resolvedSoundId = "ambulance", isTestMode = false)
        val test = real.copy(isTestMode = true)
        assertTrue(BootResurrectionPolicy.shouldScheduleAlarmClockResurrection(real))
        assertFalse(BootResurrectionPolicy.shouldScheduleAlarmClockResurrection(test))
        assertFalse(BootResurrectionPolicy.shouldScheduleAlarmClockResurrection(null))
    }

    // Fix #4: Landscape & compact height selects split layout so Onayla / Snooze buttons never clip
    @Test
    fun ringingLayoutUsesSplitInLandscapeOrCompactHeight() {
        assertEquals(RingingLayoutMode.LANDSCAPE_SPLIT, RingingLayoutMode.choose(widthDp = 800f, heightDp = 360f, isStage2 = true))
        assertEquals(RingingLayoutMode.LANDSCAPE_SPLIT, RingingLayoutMode.choose(widthDp = 1200f, heightDp = 720f, isStage2 = true))
        assertEquals(RingingLayoutMode.PORTRAIT_STACK, RingingLayoutMode.choose(widthDp = 411f, heightDp = 860f, isStage2 = true))
        assertEquals(RingingLayoutMode.LANDSCAPE_SPLIT, RingingLayoutMode.choose(widthDp = 800f, heightDp = 360f, isStage2 = false))
    }

    // Fix #5: START_STICKY null intent & UI resume restart dead AlarmService
    @Test
    fun serviceRecoveryResurrectsNullStickyIntentAndDeadUiService() {
        val solving = ActiveRingingSession(
            alarmId = 9, triggerMillis = 1000L, resolvedSoundId = "alien",
            stage = RingingStage.SOLVING, isTestMode = false
        )
        assertEquals(9, ServiceRecoveryPolicy.alarmIdToResurrectOnNullIntent(solving))
        assertNull(ServiceRecoveryPolicy.alarmIdToResurrectOnNullIntent(solving.copy(isTestMode = true)))
        assertNull(ServiceRecoveryPolicy.alarmIdToResurrectOnNullIntent(null))

        assertEquals(9, ServiceRecoveryPolicy.alarmIdToRestartForUi(solving, isServiceRunning = false))
        assertNull(ServiceRecoveryPolicy.alarmIdToRestartForUi(solving, isServiceRunning = true))
    }

    // Fix #6: Hoisted StopwatchStateHolder preserves running time & laps across tab switches
    @Test
    fun stopwatchStateHolderPreservesRunningTimeAndLaps() {
        val holder = StopwatchStateHolder()
        holder.start(nowElapsedMs = 1_000L)
        assertTrue(holder.state.value.running)
        assertEquals(5_500L, holder.currentElapsedMillis(nowElapsedMs = 6_500L))

        holder.recordLap(nowElapsedMs = 6_500L)
        holder.recordLap(nowElapsedMs = 10_000L)
        assertEquals(2, holder.state.value.laps.size)
        assertEquals(5_500L, holder.state.value.laps[0].splitMillis)
        assertEquals(3_500L, holder.state.value.laps[1].splitMillis)

        holder.pause(nowElapsedMs = 11_000L)
        assertFalse(holder.state.value.running)
        assertEquals(10_000L, holder.currentElapsedMillis(nowElapsedMs = 50_000L))
    }

    // Fix #7: Volume ramp smoothly scales MediaPlayer gain from low to 1.0f
    @Test
    fun volumeRampCalculatorScalesGraduallyAndInstantIsFull() {
        assertEquals(1.0f, VolumeRampCalculator.computePlayerGain(elapsedMs = 0L, rampDurationMs = 0L), 0.001f)
        val startGain = VolumeRampCalculator.computePlayerGain(elapsedMs = 0L, rampDurationMs = 15_000L)
        val midGain = VolumeRampCalculator.computePlayerGain(elapsedMs = 7_500L, rampDurationMs = 15_000L)
        val endGain = VolumeRampCalculator.computePlayerGain(elapsedMs = 15_000L, rampDurationMs = 15_000L)
        assertTrue("Start gain should be low (<0.25), got $startGain", startGain in 0.1f..0.25f)
        assertTrue("Mid gain should exceed start", midGain > startGain && midGain < endGain)
        assertEquals(1.0f, endGain, 0.001f)
    }

    // Fix #9 & #11: Test preemption, same-minute snooze+backup coalescing, and timeout finalization
    @Test
    fun realAlarmPreemptsTestSessionAndCoalescesSameMinuteBackupOnSnooze() {
        val testSession = ActiveRingingSession(alarmId = 1, triggerMillis = 1_700_000_000_000L, resolvedSoundId = "ambulance", isTestMode = true)
        assertTrue(AlarmQueuePolicy.shouldPreemptActiveSession(testSession, incomingIsTestMode = false))
        assertFalse(AlarmQueuePolicy.shouldPreemptActiveSession(testSession.copy(isTestMode = false), incomingIsTestMode = false))

        val snoozeSession = ActiveRingingSession(
            alarmId = 10,
            triggerMillis = 1_700_000_300_000L,
            resolvedSoundId = "ambulance",
            isSnoozeTrigger = true
        )
        // Backup alarm firing within same minute (15s later) coalesces instead of queuing for re-ring
        val coalesced = AlarmQueuePolicy.onIncomingAlarm(
            active = snoozeSession,
            incomingAlarmId = 11,
            incomingTriggerMillis = snoozeSession.triggerMillis + 15_000L
        )
        assertEquals(emptyList<Int>(), coalesced.queuedAlarmIds)
        assertEquals(listOf(11), coalesced.coalescedAlarmIds)

        // Snoozing active session does NOT immediately ring the coalesced same-minute backup
        val (nextOnSnooze, _) = AlarmQueuePolicy.onActiveSnoozed(coalesced)
        assertNull(nextOnSnooze)

        // Both queued & coalesced alarms are returned for schedule finalization on solve/timeout
        val allToFinalize = AlarmQueuePolicy.allSecondaryAlarmIds(coalesced.copy(queuedAlarmIds = listOf(12)))
        assertEquals(listOf(12, 11), allToFinalize)
    }
}
