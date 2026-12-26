package com.sertalarm.app.ui.alarms

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Add
import androidx.compose.material.icons.rounded.Calculate
import androidx.compose.material.icons.rounded.ChevronRight
import androidx.compose.material.icons.rounded.MusicNote
import androidx.compose.material.icons.rounded.Remove
import androidx.compose.material.icons.rounded.Snooze
import androidx.compose.material.icons.rounded.VolumeUp
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Slider
import androidx.compose.material3.SliderDefaults
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.sertalarm.app.audio.AlarmSoundCatalog
import com.sertalarm.app.model.AlarmItem
import com.sertalarm.app.model.MathDigitMode
import com.sertalarm.app.model.MathOperationMode
import com.sertalarm.app.model.VibrationPattern
import com.sertalarm.app.ui.theme.AmberAccent
import com.sertalarm.app.ui.theme.LocalSertColors
import com.sertalarm.app.ui.theme.SolveGreen
import kotlin.math.roundToInt

private val DAY_LABELS = listOf(
    1 to "Pzt",
    2 to "Sal",
    3 to "Çar",
    4 to "Per",
    5 to "Cum",
    6 to "Cmt",
    7 to "Paz"
)

@OptIn(ExperimentalMaterial3Api::class, ExperimentalLayoutApi::class)
@Composable
fun AlarmEditorSheet(
    initialAlarm: AlarmItem,
    isEditing: Boolean,
    onSave: (AlarmItem) -> Unit,
    onDismiss: () -> Unit
) {
    val extra = LocalSertColors.current
    val sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true)

    var hour by remember { mutableIntStateOf(initialAlarm.hour) }
    var minute by remember { mutableIntStateOf(initialAlarm.minute) }
    var repeatDays by remember { mutableStateOf(initialAlarm.repeatDays) }
    var label by remember { mutableStateOf(initialAlarm.label) }
    var soundId by remember { mutableStateOf(initialAlarm.soundId) }
    var customSoundUri by remember { mutableStateOf(initialAlarm.customSoundUri) }
    var volumePercent by remember { mutableIntStateOf(initialAlarm.volumePercent) }
    var loudnessBoostDb by remember { mutableIntStateOf(initialAlarm.loudnessBoostDb) }
    var gradualRampSeconds by remember { mutableIntStateOf(initialAlarm.gradualRampSeconds) }
    var vibrate by remember { mutableStateOf(initialAlarm.vibrate) }
    var vibrationPattern by remember { mutableStateOf(initialAlarm.vibrationPattern) }
    var mathCount by remember { mutableIntStateOf(initialAlarm.mathQuestionCount) }
    var mathOpMode by remember { mutableStateOf(initialAlarm.mathOperationMode) }
    var mathDigitMode by remember { mutableStateOf(initialAlarm.mathDigitMode) }
    var snoozeMinutes by remember { mutableIntStateOf(initialAlarm.snoozeMinutes) }

    var showSoundPicker by remember { mutableStateOf(false) }

    ModalBottomSheet(
        onDismissRequest = onDismiss,
        sheetState = sheetState,
        containerColor = MaterialTheme.colorScheme.background
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 20.dp, vertical = 4.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                TextButton(onClick = onDismiss) {
                    Text("İptal", color = extra.textSecondary)
                }
                Text(
                    text = if (isEditing) "Alarmı Düzenle" else "Yeni Alarm",
                    style = MaterialTheme.typography.titleLarge,
                    color = MaterialTheme.colorScheme.onBackground
                )
                Button(
                    onClick = {
                        onSave(
                            initialAlarm.copy(
                                hour = hour,
                                minute = minute,
                                enabled = true,
                                repeatDays = repeatDays,
                                label = label.trim(),
                                soundId = soundId,
                                customSoundUri = customSoundUri,
                                volumePercent = volumePercent,
                                loudnessBoostDb = loudnessBoostDb,
                                gradualRampSeconds = gradualRampSeconds,
                                vibrate = vibrate,
                                vibrationPattern = vibrationPattern,
                                mathQuestionCount = mathCount,
                                mathOperationMode = mathOpMode,
                                mathDigitMode = mathDigitMode,
                                snoozeMinutes = snoozeMinutes,
                                snoozedUntilMillis = null
                            )
                        )
                    },
                    colors = ButtonDefaults.buttonColors(containerColor = AmberAccent, contentColor = Color(0xFF1A0F00)),
                    shape = RoundedCornerShape(12.dp)
                ) {
                    Text("Kaydet", fontWeight = FontWeight.ExtraBold)
                }
            }

            // 24-hour tactile time selector
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(22.dp))
                    .background(MaterialTheme.colorScheme.surface)
                    .border(1.dp, extra.cardBorder, RoundedCornerShape(22.dp))
                    .padding(vertical = 18.dp, horizontal = 16.dp),
                horizontalArrangement = Arrangement.Center,
                verticalAlignment = Alignment.CenterVertically
            ) {
                TimeStepperColumn(
                    value = hour,
                    label = "Saat",
                    onIncrement = { hour = (hour + 1) % 24 },
                    onDecrement = { hour = (hour + 23) % 24 }
                )
                Text(
                    text = ":",
                    style = TextStyle(
                        fontSize = 54.sp,
                        fontWeight = FontWeight.Black,
                        color = AmberAccent
                    ),
                    modifier = Modifier.padding(horizontal = 16.dp, vertical = 4.dp)
                )
                TimeStepperColumn(
                    value = minute,
                    label = "Dakika",
                    onIncrement = { minute = (minute + 1) % 60 },
                    onDecrement = { minute = (minute + 59) % 60 },
                    onQuickAdd5 = { minute = (minute + 5) % 60 }
                )
            }

            // Repeat presets + individual days
            EditorSectionCard(title = "Tekrar Günleri") {
                FlowRow(
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    verticalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    val presets = listOf(
                        "Tek Sefer" to emptySet(),
                        "Her Gün" to setOf(1, 2, 3, 4, 5, 6, 7),
                        "Hafta İçi" to setOf(1, 2, 3, 4, 5),
                        "Hafta Sonu" to setOf(6, 7)
                    )
                    for ((title, days) in presets) {
                        FilterChip(
                            selected = repeatDays == days,
                            onClick = { repeatDays = days },
                            label = { Text(title, fontSize = 12.sp, fontWeight = FontWeight.Bold) },
                            colors = FilterChipDefaults.filterChipColors(
                                selectedContainerColor = extra.amberSoft,
                                selectedLabelColor = AmberAccent
                            )
                        )
                    }
                }
                Spacer(modifier = Modifier.height(10.dp))
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    for ((dayNum, shortName) in DAY_LABELS) {
                        val selected = dayNum in repeatDays
                        Box(
                            modifier = Modifier
                                .size(40.dp)
                                .clip(CircleShape)
                                .background(if (selected) AmberAccent else extra.elevatedSurface)
                                .clickable {
                                    repeatDays = if (selected) repeatDays - dayNum else repeatDays + dayNum
                                },
                            contentAlignment = Alignment.Center
                        ) {
                            Text(
                                text = shortName,
                                fontSize = 11.5.sp,
                                fontWeight = FontWeight.ExtraBold,
                                color = if (selected) Color(0xFF1A0F00) else extra.textSecondary
                            )
                        }
                    }
                }
            }

            // Label
            OutlinedTextField(
                value = label,
                onValueChange = { if (it.length <= 40) label = it },
                label = { Text("Alarm Etiketi") },
                placeholder = { Text("Örn: Sabah Kalk, YKS Deneme...") },
                singleLine = true,
                shape = RoundedCornerShape(16.dp),
                modifier = Modifier.fillMaxWidth()
            )

            // Sound picker button
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(18.dp))
                    .background(MaterialTheme.colorScheme.surface)
                    .border(1.dp, extra.cardBorder, RoundedCornerShape(18.dp))
                    .clickable { showSoundPicker = true }
                    .padding(16.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Icon(Icons.Rounded.MusicNote, contentDescription = null, tint = AmberAccent)
                Spacer(modifier = Modifier.width(12.dp))
                Column(modifier = Modifier.weight(1f)) {
                    Text("Alarm Sesi", style = MaterialTheme.typography.labelLarge, color = extra.textSecondary)
                    Text(
                        text = AlarmSoundCatalog.displayTitle(soundId),
                        style = MaterialTheme.typography.titleMedium,
                        color = MaterialTheme.colorScheme.onSurface
                    )
                }
                Icon(Icons.Rounded.ChevronRight, contentDescription = null, tint = extra.textSecondary)
            }

            // Volume, Loudness Boost, Ramp, Vibration
            EditorSectionCard(title = "Ses Şiddeti & Titreşim", icon = { Icon(Icons.Rounded.VolumeUp, null, tint = AmberAccent, modifier = Modifier.size(18.dp)) }) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Text("Alarm Ses Seviyesi (Kilitli)", style = MaterialTheme.typography.bodyMedium)
                    Text("%$volumePercent", fontWeight = FontWeight.ExtraBold, color = AmberAccent)
                }
                Slider(
                    value = volumePercent.toFloat(),
                    onValueChange = { volumePercent = it.roundToInt().coerceIn(50, 100) },
                    valueRange = 50f..100f,
                    colors = SliderDefaults.colors(thumbColor = AmberAccent, activeTrackColor = AmberAccent)
                )

                Text("Ses Güçlendirici (Ekstra +dB)", style = MaterialTheme.typography.bodyMedium, color = extra.textSecondary)
                Spacer(modifier = Modifier.height(6.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    for (db in listOf(0, 5, 10, 15)) {
                        FilterChip(
                            selected = loudnessBoostDb == db,
                            onClick = { loudnessBoostDb = db },
                            label = { Text(if (db == 0) "Kapalı" else "+$db dB", fontSize = 12.sp) }
                        )
                    }
                }

                Spacer(modifier = Modifier.height(8.dp))
                Text("Kademeli Ses Yükseltme", style = MaterialTheme.typography.bodyMedium, color = extra.textSecondary)
                Spacer(modifier = Modifier.height(6.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    for ((sec, title) in listOf(0 to "Anında Tam Ses", 15 to "15 sn", 30 to "30 sn")) {
                        FilterChip(
                            selected = gradualRampSeconds == sec,
                            onClick = { gradualRampSeconds = sec },
                            label = { Text(title, fontSize = 12.sp) }
                        )
                    }
                }

                Spacer(modifier = Modifier.height(10.dp))
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text("Şiddetli Titreşim", style = MaterialTheme.typography.titleMedium)
                    Switch(checked = vibrate, onCheckedChange = { vibrate = it })
                }
                if (vibrate) {
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        val patterns = listOf(
                            VibrationPattern.CONTINUOUS_HEAVY to "Sürekli Sert",
                            VibrationPattern.PULSE to "Nabız",
                            VibrationPattern.SOS to "SOS"
                        )
                        for ((pat, name) in patterns) {
                            FilterChip(
                                selected = vibrationPattern == pat,
                                onClick = { vibrationPattern = pat },
                                label = { Text(name, fontSize = 12.sp) }
                            )
                        }
                    }
                }
            }

            // Math Challenge settings (Strictly ONLY + and -, 2 or 3 digits)
            EditorSectionCard(title = "Matematik Kapatma Kilidi", icon = { Icon(Icons.Rounded.Calculate, null, tint = SolveGreen, modifier = Modifier.size(18.dp)) }) {
                Text("Soru Sayısı (Varsayılan: 2)", style = MaterialTheme.typography.bodyMedium, color = extra.textSecondary)
                Spacer(modifier = Modifier.height(6.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    for (q in 1..5) {
                        FilterChip(
                            selected = mathCount == q,
                            onClick = { mathCount = q },
                            label = { Text("$q Soru", fontSize = 12.sp, fontWeight = FontWeight.Bold) },
                            colors = FilterChipDefaults.filterChipColors(
                                selectedContainerColor = extra.greenSoft,
                                selectedLabelColor = SolveGreen
                            )
                        )
                    }
                }

                Spacer(modifier = Modifier.height(8.dp))
                Text("İşlem Türü (Çarpma / Bölme Yok)", style = MaterialTheme.typography.bodyMedium, color = extra.textSecondary)
                Spacer(modifier = Modifier.height(6.dp))
                FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    val ops = listOf(
                        MathOperationMode.MIXED to "Karışık (+ ve -)",
                        MathOperationMode.ADD_ONLY to "Sadece Toplama (+)",
                        MathOperationMode.SUB_ONLY to "Sadece Çıkarma (-)"
                    )
                    for ((mode, name) in ops) {
                        FilterChip(
                            selected = mathOpMode == mode,
                            onClick = { mathOpMode = mode },
                            label = { Text(name, fontSize = 12.sp) },
                            colors = FilterChipDefaults.filterChipColors(
                                selectedContainerColor = extra.greenSoft,
                                selectedLabelColor = SolveGreen
                            )
                        )
                    }
                }

                Spacer(modifier = Modifier.height(8.dp))
                Text("Basamak Sayısı", style = MaterialTheme.typography.bodyMedium, color = extra.textSecondary)
                Spacer(modifier = Modifier.height(6.dp))
                FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    val digits = listOf(
                        MathDigitMode.MIXED_2_3 to "2-3 Bas. Karışık",
                        MathDigitMode.TWO_DIGIT to "2 Basamaklı",
                        MathDigitMode.THREE_DIGIT to "3 Basamaklı"
                    )
                    for ((dMode, name) in digits) {
                        FilterChip(
                            selected = mathDigitMode == dMode,
                            onClick = { mathDigitMode = dMode },
                            label = { Text(name, fontSize = 12.sp) },
                            colors = FilterChipDefaults.filterChipColors(
                                selectedContainerColor = extra.greenSoft,
                                selectedLabelColor = SolveGreen
                            )
                        )
                    }
                }
            }

            // Snooze duration (math-free red button)
            EditorSectionCard(title = "Erteleme Süresi (Kırmızı Düğme)", icon = { Icon(Icons.Rounded.Snooze, null, tint = Color(0xFFF87171), modifier = Modifier.size(18.dp)) }) {
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    for (mins in listOf(3, 5, 10, 15)) {
                        FilterChip(
                            selected = snoozeMinutes == mins,
                            onClick = { snoozeMinutes = mins },
                            label = { Text("$mins dk", fontSize = 12.5.sp, fontWeight = FontWeight.Bold) }
                        )
                    }
                }
            }

            Spacer(modifier = Modifier.height(28.dp))
        }
    }

    if (showSoundPicker) {
        SoundPickerSheet(
            selectedSoundId = soundId,
            customSoundUri = customSoundUri,
            loudnessBoostDb = loudnessBoostDb,
            onSelect = { id, uri ->
                soundId = id
                customSoundUri = uri
            },
            onDismiss = { showSoundPicker = false }
        )
    }
}

@Composable
private fun TimeStepperColumn(
    value: Int,
    label: String,
    onIncrement: () -> Unit,
    onDecrement: () -> Unit,
    onQuickAdd5: (() -> Unit)? = null
) {
    val extra = LocalSertColors.current
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Text(label, fontSize = 12.sp, color = extra.textSecondary, fontWeight = FontWeight.SemiBold)
        IconButton(onClick = onIncrement) {
            Icon(Icons.Rounded.Add, contentDescription = "Artır", tint = AmberAccent)
        }
        Box(
            modifier = Modifier
                .clip(RoundedCornerShape(16.dp))
                .background(extra.elevatedSurface)
                .clickable(enabled = onQuickAdd5 != null) { onQuickAdd5?.invoke() }
                .padding(horizontal = 20.dp, vertical = 8.dp),
            contentAlignment = Alignment.Center
        ) {
            Text(
                text = "%02d".format(value),
                style = TextStyle(
                    fontSize = 52.sp,
                    fontWeight = FontWeight.Black,
                    color = MaterialTheme.colorScheme.onSurface,
                    fontFeatureSettings = "tnum"
                )
            )
        }
        IconButton(onClick = onDecrement) {
            Icon(Icons.Rounded.Remove, contentDescription = "Azalt", tint = AmberAccent)
        }
        if (onQuickAdd5 != null) {
            Text("+5 dk dokun", fontSize = 10.sp, color = extra.textSecondary)
        } else {
            Spacer(modifier = Modifier.height(14.dp))
        }
    }
}

@Composable
private fun EditorSectionCard(
    title: String,
    icon: (@Composable () -> Unit)? = null,
    content: @Composable () -> Unit
) {
    val extra = LocalSertColors.current
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(20.dp))
            .background(MaterialTheme.colorScheme.surface)
            .border(1.dp, extra.cardBorder, RoundedCornerShape(20.dp))
            .padding(16.dp)
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            if (icon != null) {
                icon()
                Spacer(modifier = Modifier.width(8.dp))
            }
            Text(
                text = title,
                style = MaterialTheme.typography.titleMedium,
                color = MaterialTheme.colorScheme.onSurface
            )
        }
        Spacer(modifier = Modifier.height(10.dp))
        content()
    }
}
