package com.sertalarm.app.domain

import com.sertalarm.app.model.ActiveRingingSession
import com.sertalarm.app.model.AlarmItem
import com.sertalarm.app.model.RingingStage
import kotlin.random.Random

sealed class AnswerResult {
    data class Wrong(val session: ActiveRingingSession) : AnswerResult()
    data class NextQuestion(val session: ActiveRingingSession) : AnswerResult()
    data class Completed(val skippedQueuedAlarmIds: List<Int>) : AnswerResult()
}

object AlarmSessionStateMachine {

    fun startSession(
        alarm: AlarmItem,
        triggerMillis: Long,
        resolvedSoundId: String,
        isTestMode: Boolean,
        isSnoozeTrigger: Boolean
    ): ActiveRingingSession = ActiveRingingSession(
        alarmId = alarm.id,
        triggerMillis = triggerMillis,
        resolvedSoundId = resolvedSoundId,
        stage = RingingStage.RINGING,
        totalQuestions = alarm.mathQuestionCount.coerceIn(1, 5),
        solvedQuestions = 0,
        currentProblem = null,
        isTestMode = isTestMode,
        isSnoozeTrigger = isSnoozeTrigger,
        queuedAlarmIds = emptyList()
    )

    fun enterSolvingStage(
        session: ActiveRingingSession,
        alarm: AlarmItem,
        random: Random = Random.Default
    ): ActiveRingingSession {
        if (session.stage == RingingStage.SOLVING && session.currentProblem != null) {
            return session
        }
        val firstProblem = MathProblemGenerator.generateOne(
            opMode = alarm.mathOperationMode,
            digitMode = alarm.mathDigitMode,
            random = random
        )
        return session.copy(
            stage = RingingStage.SOLVING,
            currentProblem = firstProblem
        )
    }

    fun submitAnswer(
        session: ActiveRingingSession,
        alarm: AlarmItem,
        userInput: String,
        random: Random = Random.Default
    ): AnswerResult {
        val current = session.currentProblem ?: return AnswerResult.Wrong(session)
        val parsed = userInput.trim().toIntOrNull() ?: return AnswerResult.Wrong(session)
        if (parsed != current.answer) {
            return AnswerResult.Wrong(session)
        }
        val newSolved = session.solvedQuestions + 1
        if (newSolved >= session.totalQuestions) {
            val skipped = AlarmQueuePolicy.onActiveSolved(session)
            return AnswerResult.Completed(skippedQueuedAlarmIds = skipped)
        }
        var nextProblem = MathProblemGenerator.generateOne(
            opMode = alarm.mathOperationMode,
            digitMode = alarm.mathDigitMode,
            random = random
        )
        var attempts = 0
        while (nextProblem.expression == current.expression && attempts < 20) {
            nextProblem = MathProblemGenerator.generateOne(
                opMode = alarm.mathOperationMode,
                digitMode = alarm.mathDigitMode,
                random = random
            )
            attempts++
        }
        return AnswerResult.NextQuestion(
            session.copy(
                stage = RingingStage.SOLVING,
                solvedQuestions = newSolved,
                currentProblem = nextProblem
            )
        )
    }

    fun canSnooze(session: ActiveRingingSession): Boolean =
        session.stage == RingingStage.RINGING

    fun canAbortWithoutMath(session: ActiveRingingSession): Boolean =
        session.isTestMode

    fun computeExtendedDeadlineMillis(
        nowMillis: Long,
        currentDeadlineMillis: Long,
        extensionMillis: Long = 5 * 60_000L
    ): Long = maxOf(currentDeadlineMillis, nowMillis + extensionMillis)
}
