package com.sertalarm.app.ui.settings

import android.Manifest
import android.os.Build
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.ChevronRight
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.sertalarm.app.SertAlarmApp
import com.sertalarm.app.audio.AlarmSoundCatalog
import com.sertalarm.app.ui.alarms.PermissionRow
import com.sertalarm.app.ui.alarms.SoundPickerSheet
import com.sertalarm.app.ui.theme.LocalSertColors
import com.sertalarm.app.util.PermissionHelper

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun SettingsSheet(onDismiss: () -> Unit) {
    val context = LocalContext.current
    val app = remember(context) { SertAlarmApp.from(context) }
    val extra = LocalSertColors.current
    val settings by app.settingsRepository.settings.collectAsState()
    val sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true)

    var health by remember { mutableStateOf(PermissionHelper.checkHealth(context)) }
    val lifecycleOwner = androidx.compose.ui.platform.LocalLifecycleOwner.current
    androidx.compose.runtime.DisposableEffect(lifecycleOwner) {
        val observer = androidx.lifecycle.LifecycleEventObserver { _, event ->
            if (event == androidx.lifecycle.Lifecycle.Event.ON_RESUME) {
                health = PermissionHelper.checkHealth(context)
            }
        }
        lifecycleOwner.lifecycle.addObserver(observer)
        onDispose { lifecycleOwner.lifecycle.removeObserver(observer) }
    }
    var pickingAlarmDefault by remember { mutableStateOf(false) }
    var pickingTimerSound by remember { mutableStateOf(false) }

    val notifLauncher = rememberLauncherForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { granted ->
        health = PermissionHelper.checkHealth(context)
        if (!granted && Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            val activity = context as? android.app.Activity
            val showRationale = activity?.let {
                androidx.core.app.ActivityCompat.shouldShowRequestPermissionRationale(
                    it,
                    Manifest.permission.POST_NOTIFICATIONS
                )
            } ?: false
            if (!showRationale) {
                PermissionHelper.safeLaunchSettings(context, PermissionHelper.notificationSettingsIntent(context))
            }
        }
    }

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
            verticalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text("Ayarlar", style = MaterialTheme.typography.headlineMedium)
                IconButton(onClick = onDismiss) {
                    Icon(Icons.Rounded.Close, contentDescription = "Kapat")
                }
            }

            // Theme toggle
            SettingsCard {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column {
                        Text("AMOLED Koyu Tema", style = MaterialTheme.typography.titleMedium)
                        Text("Geceleri göz yormayan derin siyah arayüz", fontSize = 12.sp, color = extra.textSecondary)
                    }
                    Switch(
                        checked = settings.darkTheme,
                        onCheckedChange = { dark -> app.settingsRepository.update { it.copy(darkTheme = dark) } }
                    )
                }
            }

            // Default alarm sound & boost
            SettingsCard {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable { pickingAlarmDefault = true }
                        .padding(vertical = 4.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text("Varsayılan Alarm Sesi", style = MaterialTheme.typography.labelLarge, color = extra.textSecondary)
                        Text(AlarmSoundCatalog.displayTitle(settings.defaultSoundId), style = MaterialTheme.typography.titleMedium)
                    }
                    Icon(Icons.Rounded.ChevronRight, contentDescription = null, tint = extra.textSecondary)
                }
                Spacer(modifier = Modifier.height(10.dp))
                Text("Varsayılan Ses Güçlendirme (+dB)", fontSize = 12.5.sp, color = extra.textSecondary)
                Spacer(modifier = Modifier.height(6.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    for (db in listOf(0, 5, 10, 15)) {
                        FilterChip(
                            selected = settings.defaultLoudnessBoostDb == db,
                            onClick = { app.settingsRepository.update { it.copy(defaultLoudnessBoostDb = db) } },
                            label = { Text(if (db == 0) "Kapalı" else "+$db dB", fontSize = 12.sp) }
                        )
                    }
                }
            }

            // Timer default sound
            SettingsCard {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable { pickingTimerSound = true }
                        .padding(vertical = 4.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text("Zamanlayıcı Sesi", style = MaterialTheme.typography.labelLarge, color = extra.textSecondary)
                        Text(AlarmSoundCatalog.displayTitle(settings.timerSoundId), style = MaterialTheme.typography.titleMedium)
                    }
                    Icon(Icons.Rounded.ChevronRight, contentDescription = null, tint = extra.textSecondary)
                }
            }

            // Auto-silence safety timeout
            SettingsCard {
                Text("Güvenlik Otomatik Susturma Süresi", style = MaterialTheme.typography.titleMedium)
                Text(
                    "Etkileşim olmazsa alarm belirtilen süre sonunda durur (soru çözerken +5 dk uzar)",
                    fontSize = 12.sp,
                    color = extra.textSecondary
                )
                Spacer(modifier = Modifier.height(8.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    for ((mins, label) in listOf(15 to "15 dk", 30 to "30 dk", 60 to "60 dk", 0 to "Süresiz")) {
                        FilterChip(
                            selected = settings.autoSilenceMinutes == mins,
                            onClick = { app.settingsRepository.update { it.copy(autoSilenceMinutes = mins) } },
                            label = { Text(label, fontSize = 12.sp, fontWeight = FontWeight.Bold) }
                        )
                    }
                }
            }

            // 5-item Permission & Battery Diagnostics
            SettingsCard {
                Text("İzin & Pil Optimizasyonu Teşhisi", style = MaterialTheme.typography.titleMedium)
                Spacer(modifier = Modifier.height(8.dp))
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    PermissionRow("Bildirim İzni", health.notificationsGranted) {
                        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                            notifLauncher.launch(Manifest.permission.POST_NOTIFICATIONS)
                        } else {
                            PermissionHelper.safeLaunchSettings(context, PermissionHelper.notificationSettingsIntent(context))
                        }
                    }
                    PermissionRow("Kilit Ekranında Tam Ekran", health.fullScreenIntentGranted) {
                        PermissionHelper.safeLaunchSettings(context, PermissionHelper.fullScreenIntentSettingsIntent(context))
                    }
                    PermissionRow("Kesin Alarm Zamanlama", health.exactAlarmGranted) {
                        PermissionHelper.safeLaunchSettings(context, PermissionHelper.exactAlarmSettingsIntent(context))
                    }
                    PermissionRow("Üzerinde Göster (Home Kilidi)", health.overlayGranted) {
                        PermissionHelper.safeLaunchSettings(context, PermissionHelper.overlaySettingsIntent(context))
                    }
                    PermissionRow("Pil Kısıtlamasını Kaldır", health.batteryOptimizationIgnored) {
                        PermissionHelper.safeLaunchSettings(context, PermissionHelper.batteryOptimizationIntent(context))
                    }
                }
                Spacer(modifier = Modifier.height(8.dp))
                Text(
                    text = "Tecno Spark 10 Pro (HiOS) & Huawei MatePad 11.5: Pil → Uygulama Başlatma bölümünde Sert Alarm'ı 'Manuel Yönet' / 'Arka Planda Çalıştır' olarak bırakın.",
                    fontSize = 11.5.sp,
                    color = extra.textSecondary
                )
            }

            Spacer(modifier = Modifier.height(24.dp))
        }
    }

    if (pickingAlarmDefault) {
        SoundPickerSheet(
            selectedSoundId = settings.defaultSoundId,
            customSoundUri = null,
            loudnessBoostDb = settings.defaultLoudnessBoostDb,
            includeTimerGentleOption = false,
            allowRandomAndCustom = false,
            onSelect = { id, _ -> app.settingsRepository.update { it.copy(defaultSoundId = id) } },
            onDismiss = { pickingAlarmDefault = false }
        )
    }

    if (pickingTimerSound) {
        SoundPickerSheet(
            selectedSoundId = settings.timerSoundId,
            customSoundUri = null,
            loudnessBoostDb = 0,
            includeTimerGentleOption = true,
            allowRandomAndCustom = false,
            onSelect = { id, _ -> app.settingsRepository.update { it.copy(timerSoundId = id) } },
            onDismiss = { pickingTimerSound = false }
        )
    }
}

@Composable
private fun SettingsCard(content: @Composable () -> Unit) {
    val extra = LocalSertColors.current
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(20.dp))
            .background(MaterialTheme.colorScheme.surface)
            .border(1.dp, extra.cardBorder, RoundedCornerShape(20.dp))
            .padding(16.dp)
    ) {
        content()
    }
}
