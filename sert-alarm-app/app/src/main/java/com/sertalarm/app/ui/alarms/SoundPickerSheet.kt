package com.sertalarm.app.ui.alarms

import android.content.Intent
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.AudioFile
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.PlayArrow
import androidx.compose.material.icons.rounded.Shuffle
import androidx.compose.material.icons.rounded.Stop
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.sertalarm.app.audio.AlarmSoundCatalog
import com.sertalarm.app.audio.AlarmSoundOption
import com.sertalarm.app.audio.SoundPreviewPlayer
import com.sertalarm.app.ui.theme.AmberAccent
import com.sertalarm.app.ui.theme.LocalSertColors
import com.sertalarm.app.ui.theme.SnoozeRed
import com.sertalarm.app.ui.theme.SolveGreen

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun SoundPickerSheet(
    selectedSoundId: String,
    customSoundUri: String?,
    loudnessBoostDb: Int,
    includeTimerGentleOption: Boolean = false,
    allowRandomAndCustom: Boolean = true,
    onSelect: (soundId: String, customUri: String?) -> Unit,
    onDismiss: () -> Unit
) {
    val context = LocalContext.current
    val extra = LocalSertColors.current
    val sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true)
    val previewPlayer = remember(context) { SoundPreviewPlayer(context) }
    var playingId by remember { mutableStateOf<String?>(null) }

    DisposableEffect(Unit) {
        onDispose { previewPlayer.stop() }
    }

    val documentPicker = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.OpenDocument()
    ) { uri ->
        if (uri != null) {
            runCatching {
                context.contentResolver.takePersistableUriPermission(
                    uri,
                    Intent.FLAG_GRANT_READ_URI_PERMISSION
                )
            }
            previewPlayer.stop()
            playingId = null
            onSelect(AlarmSoundCatalog.CUSTOM_ID, uri.toString())
            onDismiss()
        }
    }

    fun togglePreview(soundId: String, uri: String? = null) {
        if (playingId == soundId) {
            previewPlayer.stop()
            playingId = null
        } else {
            playingId = soundId
            previewPlayer.playPreview(soundId, uri, loudnessBoostDb) {
                playingId = null
            }
        }
    }

    ModalBottomSheet(
        onDismissRequest = {
            previewPlayer.stop()
            onDismiss()
        },
        sheetState = sheetState,
        containerColor = MaterialTheme.colorScheme.background
    ) {
        Column(modifier = Modifier.fillMaxWidth()) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 20.dp, vertical = 6.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Column {
                    Text(
                        text = "Şiddetli Alarm Sesleri",
                        style = MaterialTheme.typography.headlineMedium,
                        color = MaterialTheme.colorScheme.onBackground
                    )
                    Text(
                        text = "Dinlemek için ▶ butonuna dokun · 11 çevrimdışı ekstrem ses",
                        style = MaterialTheme.typography.bodyMedium,
                        color = extra.textSecondary
                    )
                }
                IconButton(onClick = {
                    previewPlayer.stop()
                    onDismiss()
                }) {
                    Icon(Icons.Rounded.Close, contentDescription = "Kapat")
                }
            }

            LazyColumn(
                contentPadding = PaddingValues(horizontal = 16.dp, vertical = 12.dp),
                verticalArrangement = Arrangement.spacedBy(10.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                if (includeTimerGentleOption) {
                    item(key = "timer_chime") {
                        SoundOptionRow(
                            option = AlarmSoundCatalog.timerDefaultSound,
                            isSelected = selectedSoundId == AlarmSoundCatalog.DEFAULT_TIMER_SOUND_ID,
                            isPlaying = playingId == AlarmSoundCatalog.DEFAULT_TIMER_SOUND_ID,
                            onSelectClick = {
                                previewPlayer.stop()
                                onSelect(AlarmSoundCatalog.DEFAULT_TIMER_SOUND_ID, null)
                                onDismiss()
                            },
                            onPreviewClick = { togglePreview(AlarmSoundCatalog.DEFAULT_TIMER_SOUND_ID) }
                        )
                    }
                }

                if (allowRandomAndCustom) {
                    item(key = "random_extreme") {
                        SpecialSoundCard(
                            icon = {
                                Icon(
                                    Icons.Rounded.Shuffle,
                                    contentDescription = null,
                                    tint = AmberAccent,
                                    modifier = Modifier.size(24.dp)
                                )
                            },
                            title = "Rastgele Şiddetli Ses",
                            subtitle = "Her alarmda farklı bir ekstrem ses çalar — beyin alışmaz",
                            isSelected = selectedSoundId == AlarmSoundCatalog.RANDOM_ID,
                            onClick = {
                                previewPlayer.stop()
                                onSelect(AlarmSoundCatalog.RANDOM_ID, null)
                                onDismiss()
                            }
                        )
                    }

                    item(key = "custom_audio") {
                        SpecialSoundCard(
                            icon = {
                                Icon(
                                    Icons.Rounded.AudioFile,
                                    contentDescription = null,
                                    tint = MaterialTheme.colorScheme.secondary,
                                    modifier = Modifier.size(24.dp)
                                )
                            },
                            title = "Cihazdan MP3 / Ses Seç",
                            subtitle = if (selectedSoundId == AlarmSoundCatalog.CUSTOM_ID && !customSoundUri.isNullOrBlank()) {
                                "Özel ses seçili · Değiştirmek için dokun"
                            } else {
                                "Telefondaki herhangi bir müzik veya ses dosyasını seç"
                            },
                            isSelected = selectedSoundId == AlarmSoundCatalog.CUSTOM_ID,
                            onClick = {
                                documentPicker.launch(arrayOf("audio/*"))
                            }
                        )
                    }
                }

                items(AlarmSoundCatalog.extremeSounds, key = { it.id }) { sound ->
                    SoundOptionRow(
                        option = sound,
                        isSelected = selectedSoundId == sound.id,
                        isPlaying = playingId == sound.id,
                        onSelectClick = {
                            previewPlayer.stop()
                            onSelect(sound.id, null)
                            onDismiss()
                        },
                        onPreviewClick = { togglePreview(sound.id) }
                    )
                }

                item { Spacer(modifier = Modifier.height(24.dp)) }
            }
        }
    }
}

@Composable
private fun SpecialSoundCard(
    icon: @Composable () -> Unit,
    title: String,
    subtitle: String,
    isSelected: Boolean,
    onClick: () -> Unit
) {
    val extra = LocalSertColors.current
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(18.dp))
            .background(if (isSelected) extra.amberSoft else MaterialTheme.colorScheme.surface)
            .border(
                width = if (isSelected) 1.5.dp else 1.dp,
                color = if (isSelected) AmberAccent else extra.cardBorder,
                shape = RoundedCornerShape(18.dp)
            )
            .clickable(onClick = onClick)
            .padding(14.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Box(
            modifier = Modifier
                .size(44.dp)
                .clip(CircleShape)
                .background(extra.elevatedSurface),
            contentAlignment = Alignment.Center
        ) {
            icon()
        }
        Spacer(modifier = Modifier.width(12.dp))
        Column(modifier = Modifier.weight(1f)) {
            Text(
                text = title,
                style = MaterialTheme.typography.titleMedium,
                color = MaterialTheme.colorScheme.onSurface
            )
            Text(
                text = subtitle,
                style = MaterialTheme.typography.bodyMedium,
                color = extra.textSecondary
            )
        }
        if (isSelected) {
            Icon(
                imageVector = Icons.Rounded.CheckCircle,
                contentDescription = "Seçili",
                tint = AmberAccent,
                modifier = Modifier.size(24.dp)
            )
        }
    }
}

@Composable
private fun SoundOptionRow(
    option: AlarmSoundOption,
    isSelected: Boolean,
    isPlaying: Boolean,
    onSelectClick: () -> Unit,
    onPreviewClick: () -> Unit
) {
    val extra = LocalSertColors.current
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(18.dp))
            .background(if (isSelected) extra.amberSoft else MaterialTheme.colorScheme.surface)
            .border(
                width = if (isSelected) 1.5.dp else 1.dp,
                color = if (isSelected) AmberAccent else extra.cardBorder,
                shape = RoundedCornerShape(18.dp)
            )
            .clickable(onClick = onSelectClick)
            .padding(horizontal = 14.dp, vertical = 12.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Box(
            modifier = Modifier
                .size(44.dp)
                .clip(CircleShape)
                .background(extra.elevatedSurface),
            contentAlignment = Alignment.Center
        ) {
            Text(text = option.emoji, fontSize = 22.sp)
        }
        Spacer(modifier = Modifier.width(12.dp))
        Column(modifier = Modifier.weight(1f)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(
                    text = option.titleTr,
                    style = MaterialTheme.typography.titleMedium,
                    color = MaterialTheme.colorScheme.onSurface
                )
                if (isSelected) {
                    Spacer(modifier = Modifier.width(6.dp))
                    Icon(
                        imageVector = Icons.Rounded.CheckCircle,
                        contentDescription = null,
                        tint = AmberAccent,
                        modifier = Modifier.size(16.dp)
                    )
                }
            }
            Text(
                text = option.subtitleTr,
                style = MaterialTheme.typography.bodyMedium,
                color = extra.textSecondary,
                fontSize = 12.5.sp
            )
            Spacer(modifier = Modifier.height(4.dp))
            val (badgeText, badgeColor) = when (option.intensityLevel) {
                3 -> "⚡⚡⚡ MAKSİMUM ŞİDDET" to SnoozeRed
                2 -> "🔊 ÇOK YÜKSEK" to AmberAccent
                else -> "🎵 TEMİZ TON" to SolveGreen
            }
            Surface(
                shape = RoundedCornerShape(6.dp),
                color = badgeColor.copy(alpha = 0.16f)
            ) {
                Text(
                    text = badgeText,
                    color = badgeColor,
                    fontSize = 10.sp,
                    fontWeight = FontWeight.ExtraBold,
                    modifier = Modifier.padding(horizontal = 7.dp, vertical = 2.dp)
                )
            }
        }
        Spacer(modifier = Modifier.width(8.dp))
        Box(
            modifier = Modifier
                .size(44.dp)
                .clip(CircleShape)
                .background(if (isPlaying) SnoozeRed else extra.elevatedSurface)
                .clickable(onClick = onPreviewClick),
            contentAlignment = Alignment.Center
        ) {
            if (isPlaying) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(2.dp)
                ) {
                    AnimatedEqBar(delayMs = 0)
                    AnimatedEqBar(delayMs = 120)
                    Icon(
                        imageVector = Icons.Rounded.Stop,
                        contentDescription = "Durdur",
                        tint = Color.White,
                        modifier = Modifier.size(18.dp)
                    )
                }
            } else {
                Icon(
                    imageVector = Icons.Rounded.PlayArrow,
                    contentDescription = "Dinle",
                    tint = AmberAccent,
                    modifier = Modifier.size(24.dp)
                )
            }
        }
    }
}

@Composable
private fun AnimatedEqBar(delayMs: Int) {
    val transition = rememberInfiniteTransition(label = "eq")
    val height by transition.animateFloat(
        initialValue = 5f,
        targetValue = 16f,
        animationSpec = infiniteRepeatable(
            animation = tween(280, delayMillis = delayMs),
            repeatMode = RepeatMode.Reverse
        ),
        label = "eq_bar"
    )
    Box(
        modifier = Modifier
            .width(3.dp)
            .height(height.dp)
            .clip(RoundedCornerShape(2.dp))
            .background(Color.White)
    )
}
