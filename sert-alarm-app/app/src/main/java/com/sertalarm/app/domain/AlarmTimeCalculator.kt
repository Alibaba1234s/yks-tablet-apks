package com.sertalarm.app.domain

import com.sertalarm.app.model.AlarmItem
import java.time.ZonedDateTime

object AlarmTimeCalculator {

    fun nextTriggerMillis(alarm: AlarmItem, now: ZonedDateTime): Long {
        val baseToday = now
            .withHour(alarm.hour.coerceIn(0, 23))
            .withMinute(alarm.minute.coerceIn(0, 59))
            .withSecond(0)
            .withNano(0)

        if (alarm.repeatDays.isEmpty()) {
            val target = if (baseToday.isAfter(now)) baseToday else baseToday.plusDays(1)
            return target.toInstant().toEpochMilli()
        }

        val validDays = alarm.repeatDays.filter { it in 1..7 }.toSet()
        if (validDays.isEmpty()) {
            val target = if (baseToday.isAfter(now)) baseToday else baseToday.plusDays(1)
            return target.toInstant().toEpochMilli()
        }

        for (dayOffset in 0L..7L) {
            val candidate = baseToday.plusDays(dayOffset)
            if (candidate.dayOfWeek.value in validDays && candidate.isAfter(now)) {
                return candidate.toInstant().toEpochMilli()
            }
        }
        return baseToday.plusDays(1).toInstant().toEpochMilli()
    }

    fun formatCountdownTurkish(triggerMillis: Long, nowMillis: Long): String {
        val diffMillis = (triggerMillis - nowMillis).coerceAtLeast(0L)
        val totalMinutes = diffMillis / 60_000L
        if (totalMinutes < 1L) return "1 dk'dan az"

        val days = totalMinutes / (24L * 60L)
        val hours = (totalMinutes % (24L * 60L)) / 60L
        val minutes = totalMinutes % 60L

        return when {
            days > 0L && hours > 0L -> "$days gün $hours sa sonra"
            days > 0L -> "$days gün sonra"
            hours > 0L && minutes > 0L -> "$hours sa $minutes dk sonra"
            hours > 0L -> "$hours sa sonra"
            else -> "$minutes dk sonra"
        }
    }
}
