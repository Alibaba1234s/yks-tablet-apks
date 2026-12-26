package com.sertalarm.app.audio

import android.content.Context
import android.media.AudioAttributes
import android.media.MediaPlayer
import android.media.audiofx.LoudnessEnhancer
import android.net.Uri
import android.os.Handler
import android.os.Looper

class SoundPreviewPlayer(private val context: Context) {

    private var mediaPlayer: MediaPlayer? = null
    private var loudnessEnhancer: LoudnessEnhancer? = null
    private val handler = Handler(Looper.getMainLooper())
    private var stopRunnable: Runnable? = null

    fun playPreview(
        soundId: String,
        customUri: String?,
        loudnessBoostDb: Int,
        onStopped: () -> Unit
    ) {
        stop()
        val target = AlarmSoundCatalog.resolvePlaybackTarget(
            soundId = soundId,
            customUri = customUri,
            isUserUnlocked = true,
            lastRandomId = null
        )

        val player = MediaPlayer()
        val attrs = AudioAttributes.Builder()
            .setUsage(AudioAttributes.USAGE_ALARM)
            .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
            .build()
        player.setAudioAttributes(attrs)
        player.isLooping = true

        val prepared = runCatching {
            when (target) {
                is ResolvedAudioTarget.RawSound -> {
                    val afd = context.resources.openRawResourceFd(AlarmSoundCatalog.rawResId(target.option))
                    afd.use {
                        player.setDataSource(it.fileDescriptor, it.startOffset, it.length)
                    }
                }
                is ResolvedAudioTarget.CustomUri -> {
                    try {
                        player.setDataSource(context, Uri.parse(target.uriString))
                    } catch (_: Exception) {
                        val afd = context.resources.openRawResourceFd(AlarmSoundCatalog.rawResId(target.fallback))
                        afd.use {
                            player.setDataSource(it.fileDescriptor, it.startOffset, it.length)
                        }
                    }
                }
            }
            player.prepare()
            true
        }.getOrDefault(false)

        if (!prepared) {
            runCatching { player.release() }
            onStopped()
            return
        }

        if (loudnessBoostDb > 0) {
            runCatching {
                val enhancer = LoudnessEnhancer(player.audioSessionId)
                enhancer.setTargetGain(loudnessBoostDb * 100) // mB (100 mB = 1 dB)
                enhancer.enabled = true
                loudnessEnhancer = enhancer
            }
        }

        mediaPlayer = player
        player.start()

        val autoStop = Runnable {
            stop()
            onStopped()
        }
        stopRunnable = autoStop
        handler.postDelayed(autoStop, 8_000L)
    }

    fun stop() {
        stopRunnable?.let { handler.removeCallbacks(it) }
        stopRunnable = null
        runCatching {
            loudnessEnhancer?.enabled = false
            loudnessEnhancer?.release()
        }
        loudnessEnhancer = null
        runCatching {
            mediaPlayer?.stop()
            mediaPlayer?.release()
        }
        mediaPlayer = null
    }
}
