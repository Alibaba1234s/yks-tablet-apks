package com.sertalarm.app.ui

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test
import java.time.Instant
import java.time.ZoneId
import java.time.ZonedDateTime

class ClockFormattingTest {

    @Test
    fun formatStopwatchFormatsCentisecondsAndHours() {
        assertEquals("00:00.00", ClockFormatters.formatStopwatch(0L))
        assertEquals("01:23.45", ClockFormatters.formatStopwatch(83_450L))
        assertEquals("01:02:03.09", ClockFormatters.formatStopwatch((3600 + 123) * 1000L + 90L))
    }

    @Test
    fun formatTimerRemainingFormatsMinutesAndHours() {
        assertEquals("00:00", ClockFormatters.formatTimerRemaining(0L))
        assertEquals("00:05", ClockFormatters.formatTimerRemaining(4_200L))
        assertEquals("25:00", ClockFormatters.formatTimerRemaining(25 * 60_000L))
        assertEquals("02:15:00", ClockFormatters.formatTimerRemaining(135 * 60_000L))
    }

    @Test
    fun formatWorldClockDeltaShowsDayAndHourOffset() {
        val istanbul = ZoneId.of("Europe/Istanbul") // UTC+3
        val tokyo = ZoneId.of("Asia/Tokyo") // UTC+9 (+6h)
        val newYork = ZoneId.of("America/New_York") // UTC-5 in December (-8h)

        val instant: Instant = ZonedDateTime.of(2026, 12, 26, 20, 0, 0, 0, istanbul).toInstant()
        assertEquals("Yarın · +6 sa", ClockFormatters.formatWorldClockDeltaTurkish(istanbul, tokyo, instant))
        assertEquals("Bugün · -8 sa", ClockFormatters.formatWorldClockDeltaTurkish(istanbul, newYork, instant))
    }

    @Test
    fun fastestAndSlowestLapIndicesIdentifiedOnlyWith2OrMoreLaps() {
        val empty = ClockFormatters.findFastestAndSlowestLapIndices(emptyList())
        assertNull(empty.first)
        assertNull(empty.second)

        val single = ClockFormatters.findFastestAndSlowestLapIndices(listOf(12_000L))
        assertNull(single.first)
        assertNull(single.second)

        val multi = ClockFormatters.findFastestAndSlowestLapIndices(listOf(15_000L, 11_200L, 18_500L, 13_000L))
        assertEquals(1, multi.first)  // fastest: 11_200L
        assertEquals(2, multi.second) // slowest: 18_500L
    }
}
