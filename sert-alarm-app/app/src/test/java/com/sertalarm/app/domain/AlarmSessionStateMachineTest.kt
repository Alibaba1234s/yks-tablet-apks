package com.sertalarm.app.domain

import com.sertalarm.app.data.JsonCodec
import com.sertalarm.app.model.AlarmItem
import com.sertalarm.app.model.MathDigitMode
import com.sertalarm.app.model.MathOperationMode
import com.sertalarm.app.model.RingingStage
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertTrue
import org.junit.Test
import kotlin.random.Random

class AlarmSessionStateMachineTest {

    private fun sampleAlarm(questions: Int = 2) = AlarmItem(
        id = 1,
        hour = 7,
        minute = 0,
        mathQuestionCount = questions,
        mathOperationMode = MathOperationMode.MIXED,
        mathDigitMode = MathDigitMode.MIXED_2_3
    )

    @Test
    fun stage1AllowsSnoozeAndTransitionsToStage2WithFirstMathProblem() {
        val alarm = sampleAlarm(questions = 2)
        val s1 = AlarmSessionStateMachine.startSession(
            alarm = alarm,
            triggerMillis = 1_700_000_000_000L,
            resolvedSoundId = "ambulance",
            isTestMode = false,
            isSnoozeTrigger = false
        )
        assertEquals(RingingStage.RINGING, s1.stage)
        assertTrue(AlarmSessionStateMachine.canSnooze(s1))

        val s2 = AlarmSessionStateMachine.enterSolvingStage(s1, alarm, Random(7))
        assertEquals(RingingStage.SOLVING, s2.stage)
        assertFalse(AlarmSessionStateMachine.canSnooze(s2))
        assertNotNull(s2.currentProblem)
        assertEquals(0, s2.solvedQuestions)
        assertEquals(2, s2.totalQuestions)
    }

    @Test
    fun stage2ForbidsSnoozeAndPreservesProgressAfterReload() {
        val alarm = sampleAlarm(questions = 2)
        val s1 = AlarmSessionStateMachine.startSession(alarm, 1_700_000_000_000L, "alien", false, false)
        val s2 = AlarmSessionStateMachine.enterSolvingStage(s1, alarm, Random(42))
        val firstAnswer = s2.currentProblem!!.answer.toString()

        val result = AlarmSessionStateMachine.submitAnswer(s2, alarm, firstAnswer, Random(42))
        assertTrue(result is AnswerResult.NextQuestion)
        val nextSession = (result as AnswerResult.NextQuestion).session

        // Simulate process kill & reload from disk
        val reloaded = JsonCodec.decodeSession(JsonCodec.encodeSession(nextSession))!!
        assertEquals(RingingStage.SOLVING, reloaded.stage)
        assertEquals(1, reloaded.solvedQuestions)
        assertFalse("Reloaded Stage 2 session must never re-enable snooze", AlarmSessionStateMachine.canSnooze(reloaded))
        assertNotNull(reloaded.currentProblem)
    }

    @Test
    fun wrongAnswerKeepsCurrentProblemAndDoesNotComplete() {
        val alarm = sampleAlarm(questions = 2)
        val s1 = AlarmSessionStateMachine.startSession(alarm, 1_700_000_000_000L, "ambulance", false, false)
        val s2 = AlarmSessionStateMachine.enterSolvingStage(s1, alarm, Random(11))
        val wrong = (s2.currentProblem!!.answer + 1).toString()

        val result = AlarmSessionStateMachine.submitAnswer(s2, alarm, wrong, Random(11))
        assertTrue(result is AnswerResult.Wrong)
        val stayed = (result as AnswerResult.Wrong).session
        assertEquals(s2.currentProblem, stayed.currentProblem)
        assertEquals(0, stayed.solvedQuestions)
    }

    @Test
    fun solvingFinalQuestionCompletesAndReturnsSkippedQueuedIds() {
        val alarm = sampleAlarm(questions = 2)
        val s1 = AlarmSessionStateMachine.startSession(alarm, 1_700_000_000_000L, "ambulance", false, false)
            .copy(queuedAlarmIds = listOf(2, 3))
        val s2 = AlarmSessionStateMachine.enterSolvingStage(s1, alarm, Random(5))

        val r1 = AlarmSessionStateMachine.submitAnswer(s2, alarm, s2.currentProblem!!.answer.toString(), Random(5))
        assertTrue(r1 is AnswerResult.NextQuestion)
        val afterQ1 = (r1 as AnswerResult.NextQuestion).session

        val r2 = AlarmSessionStateMachine.submitAnswer(afterQ1, alarm, afterQ1.currentProblem!!.answer.toString(), Random(5))
        assertTrue(r2 is AnswerResult.Completed)
        assertEquals(listOf(2, 3), (r2 as AnswerResult.Completed).skippedQueuedAlarmIds)
    }

    @Test
    fun abortWithoutMathAllowedOnlyInTestMode() {
        val alarm = sampleAlarm()
        val realSession = AlarmSessionStateMachine.startSession(alarm, 1_700_000_000_000L, "ambulance", isTestMode = false, isSnoozeTrigger = false)
        val testSession = AlarmSessionStateMachine.startSession(alarm, 1_700_000_000_000L, "ambulance", isTestMode = true, isSnoozeTrigger = false)

        assertFalse(AlarmSessionStateMachine.canAbortWithoutMath(realSession))
        assertTrue(AlarmSessionStateMachine.canAbortWithoutMath(testSession))
    }

    @Test
    fun typingHeartbeatExtendsSafetyTimeoutBy5Minutes() {
        val now = 1_700_000_000_000L
        val nearDeadline = now + 60_000L // 1 minute left
        val extended = AlarmSessionStateMachine.computeExtendedDeadlineMillis(now, nearDeadline)
        assertEquals(now + 5 * 60_000L, extended)

        val farDeadline = now + 20 * 60_000L
        val kept = AlarmSessionStateMachine.computeExtendedDeadlineMillis(now, farDeadline)
        assertEquals(farDeadline, kept)
    }
}
