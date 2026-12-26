package com.sertalarm.app.audio

import androidx.annotation.RawRes
import com.sertalarm.app.R
import kotlin.random.Random

data class AlarmSoundOption(
    val id: String,
    val titleTr: String,
    val subtitleTr: String,
    val intensityLevel: Int, // 1..3 (3 = MAKSİMUM)
    val emoji: String,
    val rawResName: String
)

sealed class ResolvedAudioTarget {
    data class RawSound(val option: AlarmSoundOption) : ResolvedAudioTarget()
    data class CustomUri(val uriString: String, val fallback: AlarmSoundOption) : ResolvedAudioTarget()
}

object AlarmSoundCatalog {
    const val RANDOM_ID = "random_extreme"
    const val CUSTOM_ID = "custom_uri"
    const val DEFAULT_ALARM_SOUND_ID = "ambulance"
    const val DEFAULT_TIMER_SOUND_ID = "timer_chime"

    val extremeSounds: List<AlarmSoundOption> = listOf(
        AlarmSoundOption(
            id = "ambulance",
            titleTr = "Ambulans Sireni",
            subtitleTr = "Keskin çift tonlu + yükselen acil siren",
            intensityLevel = 3,
            emoji = "🚑",
            rawResName = "sound_ambulance"
        ),
        AlarmSoundOption(
            id = "alien",
            titleTr = "Uzaylı İstilası",
            subtitleTr = "Derin Warhorn + tiz uzaylı lazer taraması",
            intensityLevel = 3,
            emoji = "👽",
            rawResName = "sound_alien"
        ),
        AlarmSoundOption(
            id = "air_raid",
            titleTr = "Hava Saldırısı / Nükleer Siren",
            subtitleTr = "Yükselip alçalan yüksek desibelli sığınak sireni",
            intensityLevel = 3,
            emoji = "☢️",
            rawResName = "sound_air_raid"
        ),
        AlarmSoundOption(
            id = "fire_alarm",
            titleTr = "Yangın Alarmı",
            subtitleTr = "Metalik bina zili + keskin duman dedektörü",
            intensityLevel = 3,
            emoji = "🔥",
            rawResName = "sound_fire_alarm"
        ),
        AlarmSoundOption(
            id = "police",
            titleTr = "Polis Takip Sireni",
            subtitleTr = "Hızlı Yelp + Phaser takip sireni",
            intensityLevel = 3,
            emoji = "🚨",
            rawResName = "sound_police"
        ),
        AlarmSoundOption(
            id = "submarine",
            titleTr = "Denizaltı Klaksonu",
            subtitleTr = "Sert metalik AHOOGA dalış alarmı",
            intensityLevel = 3,
            emoji = "🚢",
            rawResName = "sound_submarine"
        ),
        AlarmSoundOption(
            id = "eas_alert",
            titleTr = "Acil Durum (EAS) Şok Tonu",
            subtitleTr = "853 + 960 Hz ikili acil yayın şok tonu",
            intensityLevel = 3,
            emoji = "🌪️",
            rawResName = "sound_eas_alert"
        ),
        AlarmSoundOption(
            id = "airhorn",
            titleTr = "Üçlü Stadyum Kornası",
            subtitleTr = "Arka arkaya patlayan çoklu havalı korna",
            intensityLevel = 3,
            emoji = "📢",
            rawResName = "sound_airhorn"
        ),
        AlarmSoundOption(
            id = "twin_bell",
            titleTr = "Mega Çift Çanlı Saat",
            subtitleTr = "Aşırı yüksek mekanik dev çalar saat",
            intensityLevel = 2,
            emoji = "🔔",
            rawResName = "sound_twin_bell"
        ),
        AlarmSoundOption(
            id = "sonic_pulse",
            titleTr = "Sonik Şok Darbesi",
            subtitleTr = "2.6–3.6 kHz kulak hassasiyet bandında darbe",
            intensityLevel = 3,
            emoji = "⚡",
            rawResName = "sound_sonic_pulse"
        ),
        AlarmSoundOption(
            id = "factory_klaxon",
            titleTr = "Endüstriyel Fabrika Alarmı",
            subtitleTr = "Sert testere dalgalı tahliye klaksonu",
            intensityLevel = 3,
            emoji = "🏭",
            rawResName = "sound_factory_klaxon"
        )
    )

    val timerDefaultSound: AlarmSoundOption = AlarmSoundOption(
        id = DEFAULT_TIMER_SOUND_ID,
        titleTr = "Temiz Zamanlayıcı Melodisi",
        subtitleTr = "Ders ve Pomodoro için net çan melodisi",
        intensityLevel = 1,
        emoji = "⏱️",
        rawResName = "sound_timer_chime"
    )

    val defaultAlarmSound: AlarmSoundOption
        get() = extremeSounds.first()

    fun findById(id: String): AlarmSoundOption? {
        if (id == DEFAULT_TIMER_SOUND_ID) return timerDefaultSound
        return extremeSounds.firstOrNull { it.id == id }
    }

    fun displayTitle(soundId: String): String = when (soundId) {
        RANDOM_ID -> "🎲 Rastgele Şiddetli Ses"
        CUSTOM_ID -> "🎵 Cihazdan Özel Ses"
        else -> findById(soundId)?.let { "${it.emoji} ${it.titleTr}" } ?: "🚑 Ambulans Sireni"
    }

    fun pickRandomExtreme(lastId: String?, random: Random = Random.Default): AlarmSoundOption {
        val candidates = extremeSounds.filter { it.id != lastId }
        val pool = candidates.ifEmpty { extremeSounds }
        return pool[random.nextInt(pool.size)]
    }

    fun resolvePlaybackTarget(
        soundId: String,
        customUri: String?,
        isUserUnlocked: Boolean,
        lastRandomId: String?,
        random: Random = Random.Default
    ): ResolvedAudioTarget {
        return when (soundId) {
            RANDOM_ID -> ResolvedAudioTarget.RawSound(pickRandomExtreme(lastRandomId, random))
            CUSTOM_ID -> {
                if (isUserUnlocked && !customUri.isNullOrBlank()) {
                    ResolvedAudioTarget.CustomUri(customUri, defaultAlarmSound)
                } else {
                    ResolvedAudioTarget.RawSound(defaultAlarmSound)
                }
            }
            else -> ResolvedAudioTarget.RawSound(findById(soundId) ?: defaultAlarmSound)
        }
    }

    /**
     * Explicit static R.raw lookup guarantees R8 resource shrinking keeps all 12 OGG assets.
     */
    @RawRes
    fun rawResId(option: AlarmSoundOption): Int = when (option.id) {
        "ambulance" -> R.raw.sound_ambulance
        "alien" -> R.raw.sound_alien
        "air_raid" -> R.raw.sound_air_raid
        "fire_alarm" -> R.raw.sound_fire_alarm
        "police" -> R.raw.sound_police
        "submarine" -> R.raw.sound_submarine
        "eas_alert" -> R.raw.sound_eas_alert
        "airhorn" -> R.raw.sound_airhorn
        "twin_bell" -> R.raw.sound_twin_bell
        "sonic_pulse" -> R.raw.sound_sonic_pulse
        "factory_klaxon" -> R.raw.sound_factory_klaxon
        "timer_chime" -> R.raw.sound_timer_chime
        else -> R.raw.sound_ambulance
    }
}
