package com.sertalarm.app.data

import com.sertalarm.app.model.TimerItem
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

class TimerRepository(private val store: DeviceProtectedStore) {

    companion object {
        private const val FILE_NAME = "timers.json"
    }

    private val lock = Any()
    private val _timers = MutableStateFlow(loadTimers())
    val timers: StateFlow<List<TimerItem>> = _timers.asStateFlow()

    private fun loadTimers(): List<TimerItem> {
        val raw = store.readText(FILE_NAME) ?: return emptyList()
        return JsonCodec.decodeTimers(raw)
    }

    private val idCounter = java.util.concurrent.atomic.AtomicInteger(
        _timers.value.maxOfOrNull { it.id } ?: 0
    )

    fun nextId(): Int = idCounter.incrementAndGet()

    fun findById(id: Int): TimerItem? = _timers.value.firstOrNull { it.id == id }

    fun addTimer(label: String, totalMillis: Long): TimerItem = synchronized(lock) {
        val safeTotal = totalMillis.coerceAtLeast(1_000L)
        val item = TimerItem(
            id = nextId(),
            label = label,
            totalMillis = safeTotal,
            remainingMillis = safeTotal,
            running = false
        )
        val updated = _timers.value + item
        _timers.value = updated
        store.writeTextAtomic(FILE_NAME, JsonCodec.encodeTimers(updated))
        item
    }

    fun updateTimer(timer: TimerItem) = synchronized(lock) {
        val updated = _timers.value.map { if (it.id == timer.id) timer else it }
        _timers.value = updated
        store.writeTextAtomic(FILE_NAME, JsonCodec.encodeTimers(updated))
    }

    fun deleteTimer(id: Int) = synchronized(lock) {
        val updated = _timers.value.filterNot { it.id == id }
        _timers.value = updated
        store.writeTextAtomic(FILE_NAME, JsonCodec.encodeTimers(updated))
    }
}
