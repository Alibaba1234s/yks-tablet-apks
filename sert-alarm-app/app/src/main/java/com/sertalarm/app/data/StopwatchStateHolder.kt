package com.sertalarm.app.data

import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

data class StopwatchLap(
    val number: Int,
    val splitMillis: Long,
    val totalMillis: Long
)

data class StopwatchState(
    val running: Boolean = false,
    val accumulatedMillis: Long = 0L,
    val startedElapsedMillis: Long = 0L,
    val laps: List<StopwatchLap> = emptyList()
)

class StopwatchStateHolder {

    private val lock = Any()
    private val _state = MutableStateFlow(StopwatchState())
    val state: StateFlow<StopwatchState> = _state.asStateFlow()

    fun currentElapsedMillis(nowElapsedMs: Long): Long {
        val s = _state.value
        return if (s.running) {
            s.accumulatedMillis + (nowElapsedMs - s.startedElapsedMillis).coerceAtLeast(0L)
        } else {
            s.accumulatedMillis
        }
    }

    fun start(nowElapsedMs: Long) = synchronized(lock) {
        val s = _state.value
        if (s.running) return
        _state.value = s.copy(running = true, startedElapsedMillis = nowElapsedMs)
    }

    fun pause(nowElapsedMs: Long) = synchronized(lock) {
        val s = _state.value
        if (!s.running) return
        val total = s.accumulatedMillis + (nowElapsedMs - s.startedElapsedMillis).coerceAtLeast(0L)
        _state.value = s.copy(running = false, accumulatedMillis = total)
    }

    fun recordLap(nowElapsedMs: Long) = synchronized(lock) {
        val s = _state.value
        if (!s.running) return
        val currentTotal = s.accumulatedMillis + (nowElapsedMs - s.startedElapsedMillis).coerceAtLeast(0L)
        val prevTotal = s.laps.lastOrNull()?.totalMillis ?: 0L
        val lap = StopwatchLap(
            number = s.laps.size + 1,
            splitMillis = (currentTotal - prevTotal).coerceAtLeast(0L),
            totalMillis = currentTotal
        )
        _state.value = s.copy(laps = s.laps + lap)
    }

    fun reset() = synchronized(lock) {
        _state.value = StopwatchState()
    }
}
