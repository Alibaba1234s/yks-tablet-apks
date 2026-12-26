package com.sertalarm.app.data

import com.sertalarm.app.model.AppSettings
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

class SettingsRepository(private val store: DeviceProtectedStore) {

    companion object {
        private const val FILE_NAME = "settings.json"
    }

    private val lock = Any()
    private val _settings = MutableStateFlow(loadSettings())
    val settings: StateFlow<AppSettings> = _settings.asStateFlow()

    private fun loadSettings(): AppSettings {
        val raw = store.readText(FILE_NAME) ?: return AppSettings()
        return JsonCodec.decodeSettings(raw)
    }

    fun update(transform: (AppSettings) -> AppSettings) = synchronized(lock) {
        val updated = transform(_settings.value)
        _settings.value = updated
        store.writeTextAtomic(FILE_NAME, JsonCodec.encodeSettings(updated))
    }
}
