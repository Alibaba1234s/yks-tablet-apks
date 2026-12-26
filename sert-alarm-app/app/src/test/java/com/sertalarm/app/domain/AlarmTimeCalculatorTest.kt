package com.sertalarm.app.domain

import com.sertalarm.app.model.AlarmItem
import org.junit.Assert.assertEquals
import org.junit.Test
import java.time.ZoneId
import java.time.ZonedDateTime

class AlarmTimeCalculatorTest {

    private val istanbul = ZoneId.of("Europe/Istanbul")

    @Test
    fun oneShotFutureTodaySchedulesToday() {
        val now = ZonedDateTime.of(2026, 12, 26, 6, 30, 0, 0, istanbul)
        val alarm = AlarmItem(id = 1, hour = 7, minute = 0, repeatDays = emptySet())
        val trigger = AlarmTimeCalculator.nextTriggerMillis(alarm, now)
        val expected = ZonedDateTime.of(2026, 12, 26, 7, 0, 0, 0, istanbul).toInstant().toEpochMilli()
        assertEquals(expected, trigger)
    }

    @Test
    fun oneShotPastTodaySchedulesTomorrowIncludingMidnightRollover() {
        val now = ZonedDateTime.of(2026, 12, 26, 23, 59, 10, 0, istanbul)
        val alarm = AlarmItem(id = 2, hour = 0, minute = 1, repeatDays = emptySet())
        val trigger = AlarmTimeCalculator.nextTriggerMillis(alarm, now)
        val expected = ZonedDateTime.of(2026, 12, 27, 0, 1, 0, 0, istanbul).toInstant().toEpochMilli()
        assertEquals(expected, trigger)
    }

    @Test
    fun weeklyRepeatPassedByOneSecondSchedulesNextMatchingDay() {
        // 2026-12-28 is Monday (dayOfWeek=1), Wednesday is 2026-12-30 (dayOfWeek=3)
        val now = ZonedDateTime.of(2026, 12, 28, 7, 0, 1, 0, istanbul)
        val alarm = AlarmItem(id = 3, hour = 7, minute = 0, repeatDays = setOf(1, 3))
        val trigger = AlarmTimeCalculator.nextTriggerMillis(alarm, now)
        val expected = ZonedDateTime.of(2026, 12, 30, 7, 0, 0, 0, istanbul).toInstant().toEpochMilli()
        assertEquals(expected, trigger)
    }

    @Test
    fun weeklyRepeatSingleDayPassedTodaySchedulesNextWeek() {
        // 2026-12-28 is Monday (1)
        val now = ZonedDateTime.of(2026, 12, 28, 7, 0, 0, 0, istanbul)
        val alarm = AlarmItem(id = 4, hour = 7, minute = 0, repeatDays = setOf(1))
        val trigger = AlarmTimeCalculator.nextTriggerMillis(alarm, now)
        val expected = ZonedDateTime.of(2027, 1, 4, 7, 0, 0, 0, istanbul).toInstant().toEpochMilli()
        assertEquals(expected, trigger)
    }

    @Test
    fun formatCountdownTurkishFormatsDaysHoursMinutes() {
        val base = 1_700_000_000_000L
        assertEquals("1 dk'dan az", AlarmTimeCalculator.formatCountdownTurkish(base + 30_000L, base))
        assertEquals("45 dk sonra", AlarmTimeCalculator.formatCountdownTurkish(base + 45 * 60_000L, base))
        assertEquals("6 sa 42 dk sonra", AlarmTimeCalculator.formatCountdownTurkish(base + (6 * 60 + 42) * 60_000L, base))
        assertEquals("2 gün 3 sa sonra", AlarmTimeCalculator.formatCountdownTurkish(base + (51 * 60 + 15) * 60_000L, base))
    }
}
