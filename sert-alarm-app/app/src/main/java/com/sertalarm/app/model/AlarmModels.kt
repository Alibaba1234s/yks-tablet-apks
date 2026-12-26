package com.sertalarm.app.model

enum class MathOperationMode {
    MIXED,
    ADD_ONLY,
    SUB_ONLY
}

enum class MathDigitMode {
    MIXED_2_3,
    TWO_DIGIT,
    THREE_DIGIT
}

enum class VibrationPattern {
    CONTINUOUS_HEAVY,
    PULSE,
    SOS
}

enum class RingingStage {
    RINGING,
    SOLVING
}

data class MathProblem(
    val left: Int,
    val right: Int,
    val isAddition: Boolean,
    val answer: Int,
    val expression: String
)

data class AlarmItem(
    val id: Int,
    val hour: Int,
    val minute: Int,
    val enabled: Boolean = true,
    val repeatDays: Set<Int> = emptySet(), // ISO weekday 1 (Mon) .. 7 (Sun)
    val label: String = "",
    val soundId: String = "ambulance",
    val customSoundUri: String? = null,
    val volumePercent: Int = 100,
    val loudnessBoostDb: Int = 10,
    val gradualRampSeconds: Int = 0,
    val vibrate: Boolean = true,
    val vibrationPattern: VibrationPattern = VibrationPattern.CONTINUOUS_HEAVY,
    val mathQuestionCount: Int = 2,
    val mathOperationMode: MathOperationMode = MathOperationMode.MIXED,
    val mathDigitMode: MathDigitMode = MathDigitMode.MIXED_2_3,
    val snoozeMinutes: Int = 5,
    val snoozedUntilMillis: Long? = null
)

data class ActiveRingingSession(
    val alarmId: Int,
    val triggerMillis: Long,
    val resolvedSoundId: String,
    val stage: RingingStage = RingingStage.RINGING,
    val totalQuestions: Int = 2,
    val solvedQuestions: Int = 0,
    val currentProblem: MathProblem? = null,
    val isTestMode: Boolean = false,
    val isSnoozeTrigger: Boolean = false,
    val queuedAlarmIds: List<Int> = emptyList(),
    val coalescedAlarmIds: List<Int> = emptyList()
)

data class AppSettings(
    val darkTheme: Boolean = true,
    val defaultSoundId: String = "ambulance",
    val defaultLoudnessBoostDb: Int = 10,
    val timerSoundId: String = "timer_chime",
    val autoSilenceMinutes: Int = 30,
    val lastRandomSoundId: String? = null
)
