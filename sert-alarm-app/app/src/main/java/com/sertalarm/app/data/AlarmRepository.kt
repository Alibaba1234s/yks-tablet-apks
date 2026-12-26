package com.sertalarm.app.data

import com.sertalarm.app.model.ActiveRingingSession
import com.sertalarm.app.model.AlarmItem
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

class AlarmRepository(private val store: DeviceProtectedStore) {

    companion object {
        private const val ALARMS_FILE = "alarms.json"
        private const val SESSION_FILE = "active_session.json"
    }

    private val lock = Any()

    private val _alarms = MutableStateFlow(loadAlarms())
    val alarms: StateFlow<List<AlarmItem>> = _alarms.asStateFlow()

    private val _activeSession = MutableStateFlow(loadSession())
    val activeSession: StateFlow<ActiveRingingSession?> = _activeSession.asStateFlow()

    private fun loadAlarms(): List<AlarmItem> {
        val raw = store.readText(ALARMS_FILE) ?: return emptyList()
        return sortAlarms(JsonCodec.decodeAlarms(raw))
    }

    private fun loadSession(): ActiveRingingSession? {
        val raw = store.readText(SESSION_FILE) ?: return null
        return JsonCodec.decodeSession(raw)
    }

    private fun sortAlarms(list: List<AlarmItem>): List<AlarmItem> =
        list.sortedWith(compareBy<AlarmItem> { it.hour }.thenBy { it.minute }.thenBy { it.id })

    private val idCounter = java.util.concurrent.atomic.AtomicInteger(
        _alarms.value.maxOfOrNull { it.id } ?: 0
    )

    fun nextId(): Int = idCounter.incrementAndGet()

    fun findById(id: Int): AlarmItem? = _alarms.value.firstOrNull { it.id == id }

    fun upsertAlarm(alarm: AlarmItem) = synchronized(lock) {
        val updated = _alarms.value.filterNot { it.id == alarm.id } + alarm
        val sorted = sortAlarms(updated)
        _alarms.value = sorted
        store.writeTextAtomic(ALARMS_FILE, JsonCodec.encodeAlarms(sorted))
    }

    fun deleteAlarm(id: Int) = synchronized(lock) {
        val updated = _alarms.value.filterNot { it.id == id }
        _alarms.value = updated
        store.writeTextAtomic(ALARMS_FILE, JsonCodec.encodeAlarms(updated))
    }

    fun toggleAlarm(id: Int, enabled: Boolean) = synchronized(lock) {
        val updated = _alarms.value.map {
            if (it.id == id) {
                it.copy(enabled = enabled, snoozedUntilMillis = if (enabled) it.snoozedUntilMillis else null)
            } else it
        }
        _alarms.value = updated
        store.writeTextAtomic(ALARMS_FILE, JsonCodec.encodeAlarms(updated))
    }

    fun setSnooze(id: Int, untilMillis: Long) = synchronized(lock) {
        val updated = _alarms.value.map {
            if (it.id == id) it.copy(snoozedUntilMillis = untilMillis) else it
        }
        _alarms.value = updated
        store.writeTextAtomic(ALARMS_FILE, JsonCodec.encodeAlarms(updated))
    }

    fun clearSnooze(id: Int) = synchronized(lock) {
        val updated = _alarms.value.map {
            if (it.id == id) it.copy(snoozedUntilMillis = null) else it
        }
        _alarms.value = updated
        store.writeTextAtomic(ALARMS_FILE, JsonCodec.encodeAlarms(updated))
    }

    fun saveActiveSession(session: ActiveRingingSession) = synchronized(lock) {
        _activeSession.value = session
        store.writeTextAtomic(SESSION_FILE, JsonCodec.encodeSession(session))
    }

    fun clearActiveSession() = synchronized(lock) {
        _activeSession.value = null
        store.deleteFile(SESSION_FILE)
    }
}
