package com.sertalarm.app.data

import com.sertalarm.app.model.ActiveRingingSession
import com.sertalarm.app.model.AlarmItem
import com.sertalarm.app.model.AppSettings
import com.sertalarm.app.model.MathDigitMode
import com.sertalarm.app.model.MathOperationMode
import com.sertalarm.app.model.MathProblem
import com.sertalarm.app.model.RingingStage
import com.sertalarm.app.model.TimerItem
import com.sertalarm.app.model.VibrationPattern
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class JsonCodecTest {

    @Test
    fun alarmsRoundTrip() {
        val alarms = listOf(
            AlarmItem(
                id = 1,
                hour = 6,
                minute = 45,
                enabled = true,
                repeatDays = setOf(1, 2, 3, 4, 5),
                label = "Sabah YKS",
                soundId = "alien",
                customSoundUri = "content://media/audio/42",
                volumePercent = 100,
                loudnessBoostDb = 15,
                gradualRampSeconds = 15,
                vibrate = true,
                vibrationPattern = VibrationPattern.SOS,
                mathQuestionCount = 3,
                mathOperationMode = MathOperationMode.SUB_ONLY,
                mathDigitMode = MathDigitMode.THREE_DIGIT,
                snoozeMinutes = 5,
                snoozedUntilMillis = 1_700_000_500_000L
            )
        )
        val decoded = JsonCodec.decodeAlarms(JsonCodec.encodeAlarms(alarms))
        assertEquals(alarms, decoded)
    }

    @Test
    fun activeSessionStage2RoundTrip() {
        val session = ActiveRingingSession(
            alarmId = 7,
            triggerMillis = 1_700_000_000_000L,
            resolvedSoundId = "air_raid",
            stage = RingingStage.SOLVING,
            totalQuestions = 2,
            solvedQuestions = 1,
            currentProblem = MathProblem(342, 178, false, 164, "342 - 178"),
            isTestMode = false,
            isSnoozeTrigger = true,
            queuedAlarmIds = listOf(8, 9)
        )
        val decoded = JsonCodec.decodeSession(JsonCodec.encodeSession(session))
        assertEquals(session, decoded)
    }

    @Test
    fun timersSettingsAndZoneIdsRoundTrip() {
        val timers = listOf(
            TimerItem(1, "Pomodoro", 1_500_000L, 900_000L, true, 50_000L, 1_700_000_900_000L)
        )
        assertEquals(timers, JsonCodec.decodeTimers(JsonCodec.encodeTimers(timers)))

        val settings = AppSettings(
            darkTheme = false,
            defaultSoundId = "police",
            defaultLoudnessBoostDb = 15,
            timerSoundId = "timer_chime",
            autoSilenceMinutes = 60,
            lastRandomSoundId = "alien"
        )
        assertEquals(settings, JsonCodec.decodeSettings(JsonCodec.encodeSettings(settings)))

        val zones = listOf("Europe/London", "Asia/Tokyo", "America/New_York")
        assertEquals(zones, JsonCodec.decodeZoneIds(JsonCodec.encodeZoneIds(zones)))
    }

    @Test
    fun malformedJsonFallsBackGracefullyWithoutThrowing() {
        assertEquals(emptyList<AlarmItem>(), JsonCodec.decodeAlarms("{corrupted["))
        assertNull(JsonCodec.decodeSession("not json"))
        assertEquals(emptyList<TimerItem>(), JsonCodec.decodeTimers("}{"))
        assertEquals(AppSettings(), JsonCodec.decodeSettings("truncated"))
        assertEquals(emptyList<String>(), JsonCodec.decodeZoneIds("<<<"))
    }
}
