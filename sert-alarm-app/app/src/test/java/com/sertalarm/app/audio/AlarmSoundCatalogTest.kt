package com.sertalarm.app.audio

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotEquals
import org.junit.Assert.assertTrue
import org.junit.Test
import kotlin.random.Random

class AlarmSoundCatalogTest {

    @Test
    fun containsAll11ExtremeSoundsWithUniqueIdsAndRawNames() {
        val sounds = AlarmSoundCatalog.extremeSounds
        assertEquals(11, sounds.size)
        val expectedIds = setOf(
            "ambulance",
            "alien",
            "air_raid",
            "fire_alarm",
            "police",
            "submarine",
            "eas_alert",
            "airhorn",
            "twin_bell",
            "sonic_pulse",
            "factory_klaxon"
        )
        assertEquals(expectedIds, sounds.map { it.id }.toSet())
        assertEquals(11, sounds.map { it.rawResName }.toSet().size)
        assertEquals("timer_chime", AlarmSoundCatalog.timerDefaultSound.id)
    }

    @Test
    fun pickRandomExtremeNeverRepeatsLastSound() {
        val random = Random(123)
        var lastId: String? = "ambulance"
        repeat(100) {
            val picked = AlarmSoundCatalog.pickRandomExtreme(lastId, random)
            assertNotEquals("Should not repeat previous random sound", lastId, picked.id)
            lastId = picked.id
        }
    }

    @Test
    fun directBootFallsBackFromCustomUriToAmbulance() {
        val target = AlarmSoundCatalog.resolvePlaybackTarget(
            soundId = AlarmSoundCatalog.CUSTOM_ID,
            customUri = "content://com.android.providers.media.documents/document/audio:99",
            isUserUnlocked = false,
            lastRandomId = null
        )
        assertTrue(target is ResolvedAudioTarget.RawSound)
        assertEquals("ambulance", (target as ResolvedAudioTarget.RawSound).option.id)
    }

    @Test
    fun unlockedCustomUriResolvesWithAmbulanceFallback() {
        val uri = "content://com.android.providers.media.documents/document/audio:99"
        val target = AlarmSoundCatalog.resolvePlaybackTarget(
            soundId = AlarmSoundCatalog.CUSTOM_ID,
            customUri = uri,
            isUserUnlocked = true,
            lastRandomId = null
        )
        assertTrue(target is ResolvedAudioTarget.CustomUri)
        val custom = target as ResolvedAudioTarget.CustomUri
        assertEquals(uri, custom.uriString)
        assertEquals("ambulance", custom.fallback.id)
    }

    @Test
    fun unknownSoundIdFallsBackToAmbulance() {
        val target = AlarmSoundCatalog.resolvePlaybackTarget(
            soundId = "nonexistent_sound",
            customUri = null,
            isUserUnlocked = true,
            lastRandomId = null
        )
        assertTrue(target is ResolvedAudioTarget.RawSound)
        assertEquals("ambulance", (target as ResolvedAudioTarget.RawSound).option.id)
    }
}
