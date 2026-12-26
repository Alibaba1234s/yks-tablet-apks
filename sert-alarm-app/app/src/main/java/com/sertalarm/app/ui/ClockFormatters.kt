package com.sertalarm.app.ui

import java.time.Instant
import java.time.ZoneId
import java.time.temporal.ChronoUnit

object ClockFormatters {

    fun formatStopwatch(elapsedMillis: Long): String {
        val safe = elapsedMillis.coerceAtLeast(0L)
        val centis = (safe / 10L) % 100L
        val totalSeconds = safe / 1000L
        val seconds = totalSeconds % 60L
        val minutes = (totalSeconds / 60L) % 60L
        val hours = totalSeconds / 3600L
        return if (hours > 0L) {
            "%02d:%02d:%02d.%02d".format(hours, minutes, seconds, centis)
        } else {
            "%02d:%02d.%02d".format(minutes, seconds, centis)
        }
    }

    fun formatTimerRemaining(remainingMillis: Long): String {
        val safe = remainingMillis.coerceAtLeast(0L)
        // Round up partial second so 00:01 displays until truly 0
        val totalSeconds = if (safe == 0L) 0L else (safe + 999L) / 1000L
        val seconds = totalSeconds % 60L
        val minutes = (totalSeconds / 60L) % 60L
        val hours = totalSeconds / 3600L
        return if (hours > 0L) {
            "%02d:%02d:%02d".format(hours, minutes, seconds)
        } else {
            "%02d:%02d".format(minutes, seconds)
        }
    }

    fun formatWorldClockDeltaTurkish(
        localZone: ZoneId,
        targetZone: ZoneId,
        instant: Instant
    ): String {
        val localZdt = instant.atZone(localZone)
        val targetZdt = instant.atZone(targetZone)

        val dayDiff = ChronoUnit.DAYS.between(localZdt.toLocalDate(), targetZdt.toLocalDate())
        val dayLabel = when {
            dayDiff > 0L -> "Yarın"
            dayDiff < 0L -> "Dün"
            else -> "Bugün"
        }

        val offsetDiffSec = targetZdt.offset.totalSeconds - localZdt.offset.totalSeconds
        val diffHours = offsetDiffSec / 3600
        val diffRemMin = kotlin.math.abs((offsetDiffSec % 3600) / 60)
        val offsetStr = when {
            offsetDiffSec == 0 -> "Aynı saat"
            diffRemMin == 0 -> {
                val sign = if (diffHours > 0) "+" else ""
                "$sign$diffHours sa"
            }
            else -> {
                val sign = if (offsetDiffSec > 0) "+" else "-"
                "$sign${kotlin.math.abs(diffHours)} sa $diffRemMin dk"
            }
        }
        return "$dayLabel · $offsetStr"
    }

    fun findFastestAndSlowestLapIndices(lapSplitsMillis: List<Long>): Pair<Int?, Int?> {
        if (lapSplitsMillis.size < 2) return null to null
        var minIdx = 0
        var maxIdx = 0
        for (i in 1 until lapSplitsMillis.size) {
            if (lapSplitsMillis[i] < lapSplitsMillis[minIdx]) minIdx = i
            if (lapSplitsMillis[i] > lapSplitsMillis[maxIdx]) maxIdx = i
        }
        return minIdx to maxIdx
    }
}
