package com.sertalarm.app.data

import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

class WorldClockRepository(private val store: DeviceProtectedStore) {

    companion object {
        private const val FILE_NAME = "world_clocks.json"
        private val DEFAULT_ZONES = listOf(
            "Europe/London",
            "America/New_York",
            "Asia/Tokyo"
        )
    }

    private val lock = Any()
    private val _selectedZoneIds = MutableStateFlow(loadZones())
    val selectedZoneIds: StateFlow<List<String>> = _selectedZoneIds.asStateFlow()

    private fun loadZones(): List<String> {
        val raw = store.readText(FILE_NAME) ?: return DEFAULT_ZONES
        val decoded = JsonCodec.decodeZoneIds(raw)
        return decoded
    }

    fun addZone(zoneId: String) = synchronized(lock) {
        if (zoneId in _selectedZoneIds.value) return
        val updated = _selectedZoneIds.value + zoneId
        _selectedZoneIds.value = updated
        store.writeTextAtomic(FILE_NAME, JsonCodec.encodeZoneIds(updated))
    }

    fun removeZone(zoneId: String) = synchronized(lock) {
        val updated = _selectedZoneIds.value.filterNot { it == zoneId }
        _selectedZoneIds.value = updated
        store.writeTextAtomic(FILE_NAME, JsonCodec.encodeZoneIds(updated))
    }
}
