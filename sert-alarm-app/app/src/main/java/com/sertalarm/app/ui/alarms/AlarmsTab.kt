package com.sertalarm.app.ui.alarms

import android.Manifest
import android.app.NotificationManager
import android.content.Context
import android.os.Build
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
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
import androidx.compose.material.icons.rounded.Add
import androidx.compose.material.icons.rounded.Alarm
import androidx.compose.material.icons.rounded.AlarmAdd
import androidx.compose.material.icons.rounded.Calculate
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.DeleteOutline
import androidx.compose.material.icons.rounded.ExpandLess
import androidx.compose.material.icons.rounded.ExpandMore
import androidx.compose.material.icons.rounded.PlayArrow
import androidx.compose.material.icons.rounded.Settings
import androidx.compose.material.icons.rounded.Shield
import androidx.compose.material.icons.rounded.Snooze
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.FloatingActionButton
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.SnackbarDuration
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.SnackbarResult
import androidx.compose.material3.Surface
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalLifecycleOwner
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import com.sertalarm.app.SertAlarmApp
import com.sertalarm.app.audio.AlarmSoundCatalog
import com.sertalarm.app.domain.AlarmTimeCalculator
import com.sertalarm.app.model.AlarmItem
import com.sertalarm.app.model.MathDigitMode
import com.sertalarm.app.model.MathOperationMode
import com.sertalarm.app.scheduler.AlarmContract
import com.sertalarm.app.service.AlarmService
import com.sertalarm.app.ui.theme.AmberAccent
import com.sertalarm.app.ui.theme.LocalSertColors
import com.sertalarm.app.ui.theme.SnoozeRed
import com.sertalarm.app.ui.theme.SolveGreen
import com.sertalarm.app.ui.theme.TabularAlarmCardStyle
import com.sertalarm.app.ui.theme.TabularHeroClockStyle
import com.sertalarm.app.util.PermissionHealth
import com.sertalarm.app.util.PermissionHelper
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import java.time.Instant
import java.time.ZoneId
import java.time.ZonedDateTime
import java.time.format.DateTimeFormatter
import java.util.Locale

private val TR_LOCALE = Locale("tr", "TR")

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun AlarmsTab(
    onOpenSettings: () -> Unit
) {
    val context = LocalContext.current
    val app = remember(context) { SertAlarmApp.from(context) }
    val extra = LocalSertColors.current
    val scope = rememberCoroutineScope()
    val snackbarHostState = remember { SnackbarHostState() }

    val alarms by app.alarmRepository.alarms.collectAsState()
    val settings by app.settingsRepository.settings.collectAsState()

    var now by remember { mutableStateOf(ZonedDateTime.now()) }
    LaunchedEffect(Unit) {
        while (true) {
            now = ZonedDateTime.now()
            delay(1_000L)
        }
    }

    var health by remember { mutableStateOf(PermissionHelper.checkHealth(context)) }
    val lifecycleOwner = LocalLifecycleOwner.current
    DisposableEffect(lifecycleOwner) {
        val observer = LifecycleEventObserver { _, event ->
            if (event == Lifecycle.Event.ON_RESUME) {
                health = PermissionHelper.checkHealth(context)
            }
        }
        lifecycleOwner.lifecycle.addObserver(observer)
        onDispose { lifecycleOwner.lifecycle.removeObserver(observer) }
    }

    val notifPermLauncher = rememberLauncherForActivityResult(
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

    var editingAlarm by remember { mutableStateOf<AlarmItem?>(null) }
    var isEditingExisting by remember { mutableStateOf(false) }

    val nextTriggerMillis = remember(alarms, now.minute) {
        val nowMillis = now.toInstant().toEpochMilli()
        alarms.mapNotNull { alarm ->
            val snooze = alarm.snoozedUntilMillis?.takeIf { it > nowMillis }
            val regular = if (alarm.enabled) AlarmTimeCalculator.nextTriggerMillis(alarm, now) else null
            listOfNotNull(snooze, regular).minOrNull()
        }.minOrNull()
    }

    fun createQuickNap(minutes: Int) {
        val target = ZonedDateTime.now().plusMinutes(minutes.toLong())
        val nap = AlarmItem(
            id = app.alarmRepository.nextId(),
            hour = target.hour,
            minute = target.minute,
            enabled = true,
            repeatDays = emptySet(),
            label = "Şekerleme ($minutes dk)",
            soundId = settings.defaultSoundId,
            loudnessBoostDb = settings.defaultLoudnessBoostDb
        )
        app.alarmRepository.upsertAlarm(nap)
        app.alarmScheduler.scheduleAlarm(nap)
        scope.launch {
            snackbarHostState.showSnackbar("$minutes dk sonraya alarm kuruldu (${"%02d:%02d".format(nap.hour, nap.minute)})")
        }
    }

    Scaffold(
        containerColor = MaterialTheme.colorScheme.background,
        snackbarHost = { SnackbarHost(snackbarHostState) },
        floatingActionButton = {
            FloatingActionButton(
                onClick = {
                    val suggested = ZonedDateTime.now().plusHours(7)
                    editingAlarm = AlarmItem(
                        id = app.alarmRepository.nextId(),
                        hour = suggested.hour,
                        minute = 0,
                        soundId = settings.defaultSoundId,
                        loudnessBoostDb = settings.defaultLoudnessBoostDb
                    )
                    isEditingExisting = false
                },
                containerColor = AmberAccent,
                contentColor = Color(0xFF1A0F00),
                shape = CircleShape
            ) {
                Icon(Icons.Rounded.Add, contentDescription = "Yeni Alarm", modifier = Modifier.size(30.dp))
            }
        }
    ) { innerPadding ->
        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding),
            contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 12.dp, bottom = 96.dp),
            verticalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            // Top bar
            item(key = "topbar") {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Box(
                            modifier = Modifier
                                .size(38.dp)
                                .clip(RoundedCornerShape(12.dp))
                                .background(extra.amberSoft),
                            contentAlignment = Alignment.Center
                        ) {
                            Icon(Icons.Rounded.Alarm, null, tint = AmberAccent, modifier = Modifier.size(22.dp))
                        }
                        Spacer(modifier = Modifier.width(10.dp))
                        Column {
                            Text(
                                text = "Sert Alarm",
                                style = MaterialTheme.typography.titleLarge,
                                color = MaterialTheme.colorScheme.onBackground
                            )
                            Text(
                                text = "Matematik Kilitli · Şiddetli Sesli",
                                fontSize = 11.5.sp,
                                color = extra.textSecondary
                            )
                        }
                    }
                    IconButton(onClick = onOpenSettings) {
                        Icon(
                            Icons.Rounded.Settings,
                            contentDescription = "Ayarlar",
                            tint = MaterialTheme.colorScheme.onBackground
                        )
                    }
                }
            }

            // Hero live clock + countdown + quick nap chips
            item(key = "hero") {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(26.dp))
                        .background(
                            Brush.linearGradient(
                                colors = listOf(
                                    MaterialTheme.colorScheme.surface,
                                    extra.elevatedSurface
                                )
                            )
                        )
                        .border(1.dp, extra.cardBorder, RoundedCornerShape(26.dp))
                        .padding(20.dp)
                ) {
                    Text(
                        text = now.format(DateTimeFormatter.ofPattern("HH:mm:ss")),
                        style = TabularHeroClockStyle,
                        color = MaterialTheme.colorScheme.onSurface
                    )
                    Text(
                        text = now.format(DateTimeFormatter.ofPattern("d MMMM EEEE", TR_LOCALE)),
                        style = MaterialTheme.typography.bodyLarge,
                        color = extra.textSecondary
                    )

                    Spacer(modifier = Modifier.height(14.dp))

                    Surface(
                        shape = RoundedCornerShape(12.dp),
                        color = if (nextTriggerMillis != null) extra.amberSoft else extra.elevatedSurface
                    ) {
                        val countdown = if (nextTriggerMillis != null) {
                            "⏰ Sıradaki alarm: ${AlarmTimeCalculator.formatCountdownTurkish(nextTriggerMillis, now.toInstant().toEpochMilli())}"
                        } else {
                            "Aktif alarm yok · + ile hemen kur"
                        }
                        Text(
                            text = countdown,
                            color = if (nextTriggerMillis != null) AmberAccent else extra.textSecondary,
                            fontSize = 13.5.sp,
                            fontWeight = FontWeight.Bold,
                            modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp)
                        )
                    }

                    Spacer(modifier = Modifier.height(14.dp))

                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Icon(Icons.Rounded.AlarmAdd, null, tint = extra.textSecondary, modifier = Modifier.size(16.dp))
                        Text("Hızlı Şekerleme:", fontSize = 12.sp, color = extra.textSecondary, fontWeight = FontWeight.SemiBold)
                        for (min in listOf(15, 30, 45)) {
                            Surface(
                                onClick = { createQuickNap(min) },
                                shape = RoundedCornerShape(999.dp),
                                color = extra.elevatedSurface,
                                modifier = Modifier.border(1.dp, extra.cardBorder, RoundedCornerShape(999.dp))
                            ) {
                                Text(
                                    text = "+$min dk",
                                    fontSize = 12.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = MaterialTheme.colorScheme.onSurface,
                                    modifier = Modifier.padding(horizontal = 10.dp, vertical = 5.dp)
                                )
                            }
                        }
                    }
                }
            }

            // 5-Item Permission & Battery Optimization Health Banner
            if (!health.allGranted) {
                item(key = "perm_banner") {
                    PermissionHealthBanner(
                        health = health,
                        onRequestNotifications = {
                            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                                notifPermLauncher.launch(Manifest.permission.POST_NOTIFICATIONS)
                            } else {
                                PermissionHelper.safeLaunchSettings(context, PermissionHelper.notificationSettingsIntent(context))
                            }
                        },
                        onRequestFullScreen = {
                            PermissionHelper.safeLaunchSettings(context, PermissionHelper.fullScreenIntentSettingsIntent(context))
                        },
                        onRequestExactAlarm = {
                            PermissionHelper.safeLaunchSettings(context, PermissionHelper.exactAlarmSettingsIntent(context))
                        },
                        onRequestOverlay = {
                            PermissionHelper.safeLaunchSettings(context, PermissionHelper.overlaySettingsIntent(context))
                        },
                        onRequestBattery = {
                            PermissionHelper.safeLaunchSettings(context, PermissionHelper.batteryOptimizationIntent(context))
                        }
                    )
                }
            }

            if (alarms.isEmpty()) {
                item(key = "empty") {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(22.dp))
                            .background(MaterialTheme.colorScheme.surface)
                            .border(1.dp, extra.cardBorder, RoundedCornerShape(22.dp))
                            .padding(32.dp),
                        horizontalAlignment = Alignment.CenterHorizontally
                    ) {
                        Icon(
                            Icons.Rounded.Alarm,
                            contentDescription = null,
                            tint = AmberAccent.copy(alpha = 0.65f),
                            modifier = Modifier.size(56.dp)
                        )
                        Spacer(modifier = Modifier.height(12.dp))
                        Text(
                            text = "Henüz Alarm Kurulmadı",
                            style = MaterialTheme.typography.titleLarge,
                            color = MaterialTheme.colorScheme.onSurface
                        )
                        Spacer(modifier = Modifier.height(6.dp))
                        Text(
                            text = "Sağ alttaki + butonuna basarak matematik kilitli ve şiddetli sesli ilk alarmını oluştur.",
                            style = MaterialTheme.typography.bodyMedium,
                            color = extra.textSecondary
                        )
                    }
                }
            } else {
                items(alarms, key = { it.id }) { alarm ->
                    AlarmCard(
                        alarm = alarm,
                        nowMillis = now.toInstant().toEpochMilli(),
                        onClick = {
                            editingAlarm = alarm
                            isEditingExisting = true
                        },
                        onToggle = { enabled ->
                            app.alarmRepository.toggleAlarm(alarm.id, enabled)
                            val updated = alarm.copy(enabled = enabled, snoozedUntilMillis = if (enabled) alarm.snoozedUntilMillis else null)
                            if (enabled) {
                                val trigger = app.alarmScheduler.scheduleAlarm(updated)
                                if (trigger > 0) {
                                    scope.launch {
                                        snackbarHostState.showSnackbar(
                                            "Alarm kuruldu · ${AlarmTimeCalculator.formatCountdownTurkish(trigger, System.currentTimeMillis())}"
                                        )
                                    }
                                }
                            } else {
                                app.alarmScheduler.cancelAlarm(alarm.id)
                                app.clearSnoozeTriggerAndNotification(alarm.id)
                            }
                        },
                        onTest = {
                            AlarmService.startTestAlarm(context, alarm.id)
                        },
                        onCancelSnooze = {
                            app.cancelSnoozeEarly(alarm.id)
                            scope.launch { snackbarHostState.showSnackbar("Erteleme iptal edildi") }
                        },
                        onDelete = {
                            app.alarmScheduler.cancelAlarm(alarm.id)
                            app.clearSnoozeTriggerAndNotification(alarm.id)
                            app.alarmRepository.deleteAlarm(alarm.id)
                            scope.launch {
                                val res = snackbarHostState.showSnackbar(
                                    message = "${"%02d:%02d".format(alarm.hour, alarm.minute)} alarmı silindi",
                                    actionLabel = "Geri Al",
                                    duration = SnackbarDuration.Short
                                )
                                if (res == SnackbarResult.ActionPerformed) {
                                    app.alarmRepository.upsertAlarm(alarm.copy(snoozedUntilMillis = null))
                                    if (alarm.enabled) app.alarmScheduler.scheduleAlarm(alarm.copy(snoozedUntilMillis = null))
                                }
                            }
                        }
                    )
                }
            }
        }
    }

    editingAlarm?.let { target ->
        AlarmEditorSheet(
            initialAlarm = target,
            isEditing = isEditingExisting,
            onSave = { saved ->
                app.clearSnoozeTriggerAndNotification(saved.id)
                app.alarmRepository.upsertAlarm(saved)
                val trigger = app.alarmScheduler.scheduleAlarm(saved)
                editingAlarm = null
                if (trigger > 0) {
                    scope.launch {
                        snackbarHostState.showSnackbar(
                            "Kaydedildi · ${AlarmTimeCalculator.formatCountdownTurkish(trigger, System.currentTimeMillis())}"
                        )
                    }
                }
            },
            onDismiss = { editingAlarm = null }
        )
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun AlarmCard(
    alarm: AlarmItem,
    nowMillis: Long,
    onClick: () -> Unit,
    onToggle: (Boolean) -> Unit,
    onTest: () -> Unit,
    onCancelSnooze: () -> Unit,
    onDelete: () -> Unit
) {
    val extra = LocalSertColors.current
    val activeBorder = if (alarm.enabled) AmberAccent.copy(alpha = 0.55f) else extra.cardBorder
    val snoozeActive = alarm.snoozedUntilMillis != null && alarm.snoozedUntilMillis > nowMillis

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(22.dp))
            .background(MaterialTheme.colorScheme.surface)
            .border(width = if (alarm.enabled) 1.5.dp else 1.dp, color = activeBorder, shape = RoundedCornerShape(22.dp))
            .clickable(onClick = onClick)
            .padding(16.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = "%02d:%02d".format(alarm.hour, alarm.minute),
                    style = TabularAlarmCardStyle,
                    color = if (alarm.enabled) MaterialTheme.colorScheme.onSurface else extra.textSecondary
                )
                if (alarm.label.isNotBlank()) {
                    Text(
                        text = alarm.label,
                        style = MaterialTheme.typography.titleMedium,
                        color = if (alarm.enabled) AmberAccent else extra.textSecondary
                    )
                }
            }
            Switch(
                checked = alarm.enabled,
                onCheckedChange = onToggle,
                colors = SwitchDefaults.colors(
                    checkedThumbColor = Color(0xFF1A0F00),
                    checkedTrackColor = AmberAccent
                )
            )
        }

        Spacer(modifier = Modifier.height(10.dp))

        FlowRow(
            horizontalArrangement = Arrangement.spacedBy(6.dp),
            verticalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            InfoPill(
                text = formatRepeatDaysTurkish(alarm.repeatDays),
                container = extra.elevatedSurface,
                content = MaterialTheme.colorScheme.onSurface
            )
            InfoPill(
                text = AlarmSoundCatalog.displayTitle(alarm.soundId),
                container = extra.amberSoft,
                content = AmberAccent
            )
            val opLabel = when (alarm.mathOperationMode) {
                MathOperationMode.MIXED -> "+/-"
                MathOperationMode.ADD_ONLY -> "+"
                MathOperationMode.SUB_ONLY -> "-"
            }
            val digLabel = when (alarm.mathDigitMode) {
                MathDigitMode.MIXED_2_3 -> "2-3 Bas."
                MathDigitMode.TWO_DIGIT -> "2 Bas."
                MathDigitMode.THREE_DIGIT -> "3 Bas."
            }
            InfoPill(
                text = "🧮 ${alarm.mathQuestionCount} Soru · $opLabel · $digLabel",
                container = extra.greenSoft,
                content = SolveGreen
            )
            if (alarm.loudnessBoostDb > 0) {
                InfoPill(
                    text = "+${alarm.loudnessBoostDb} dB",
                    container = extra.redSoft,
                    content = Color(0xFFF87171)
                )
            }
        }

        if (snoozeActive) {
            Spacer(modifier = Modifier.height(10.dp))
            val targetStr = Instant.ofEpochMilli(alarm.snoozedUntilMillis!!)
                .atZone(ZoneId.systemDefault())
                .format(DateTimeFormatter.ofPattern("HH:mm"))
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(12.dp))
                    .background(extra.redSoft)
                    .padding(horizontal = 12.dp, vertical = 8.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(Icons.Rounded.Snooze, null, tint = SnoozeRed, modifier = Modifier.size(16.dp))
                    Spacer(modifier = Modifier.width(6.dp))
                    Text(
                        text = "Ertelendi · $targetStr",
                        color = Color(0xFFFCA5A5),
                        fontSize = 13.sp,
                        fontWeight = FontWeight.Bold
                    )
                }
                Surface(
                    onClick = onCancelSnooze,
                    shape = RoundedCornerShape(8.dp),
                    color = SnoozeRed
                ) {
                    Text(
                        text = "İptal Et",
                        color = Color.White,
                        fontSize = 12.sp,
                        fontWeight = FontWeight.ExtraBold,
                        modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp)
                    )
                }
            }
        }

        Spacer(modifier = Modifier.height(10.dp))

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.End,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Surface(
                onClick = onTest,
                shape = RoundedCornerShape(10.dp),
                color = extra.elevatedSurface
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp)
                ) {
                    Icon(Icons.Rounded.PlayArrow, null, tint = AmberAccent, modifier = Modifier.size(16.dp))
                    Spacer(modifier = Modifier.width(4.dp))
                    Text("Test Et", fontSize = 12.sp, fontWeight = FontWeight.Bold, color = AmberAccent)
                }
            }
            Spacer(modifier = Modifier.width(8.dp))
            IconButton(onClick = onDelete, modifier = Modifier.size(34.dp)) {
                Icon(Icons.Rounded.DeleteOutline, contentDescription = "Sil", tint = extra.textSecondary)
            }
        }
    }
}

@Composable
private fun InfoPill(text: String, container: Color, content: Color) {
    Surface(shape = RoundedCornerShape(8.dp), color = container) {
        Text(
            text = text,
            color = content,
            fontSize = 11.5.sp,
            fontWeight = FontWeight.Bold,
            modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp)
        )
    }
}

@Composable
private fun PermissionHealthBanner(
    health: PermissionHealth,
    onRequestNotifications: () -> Unit,
    onRequestFullScreen: () -> Unit,
    onRequestExactAlarm: () -> Unit,
    onRequestOverlay: () -> Unit,
    onRequestBattery: () -> Unit
) {
    val extra = LocalSertColors.current
    var expanded by remember { mutableStateOf(true) }

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(20.dp))
            .background(extra.redSoft)
            .border(1.dp, SnoozeRed.copy(alpha = 0.5f), RoundedCornerShape(20.dp))
            .padding(14.dp)
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .clickable { expanded = !expanded },
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.weight(1f)) {
                Icon(Icons.Rounded.Shield, null, tint = Color(0xFFFCA5A5), modifier = Modifier.size(20.dp))
                Spacer(modifier = Modifier.width(8.dp))
                Text(
                    text = "Kesintisiz Alarm İçin ${health.missingCount} İzin Gerekli",
                    fontWeight = FontWeight.ExtraBold,
                    fontSize = 13.5.sp,
                    color = MaterialTheme.colorScheme.onBackground
                )
            }
            Icon(
                imageVector = if (expanded) Icons.Rounded.ExpandLess else Icons.Rounded.ExpandMore,
                contentDescription = null,
                tint = extra.textSecondary
            )
        }

        AnimatedVisibility(visible = expanded) {
            Column(
                modifier = Modifier.padding(top = 10.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                PermissionRow("Bildirim İzni", health.notificationsGranted, onRequestNotifications)
                PermissionRow("Kilit Ekranında Tam Ekran", health.fullScreenIntentGranted, onRequestFullScreen)
                PermissionRow("Kesin Alarm Zamanlama", health.exactAlarmGranted, onRequestExactAlarm)
                PermissionRow("Üzerinde Göster (Home Kilidi)", health.overlayGranted, onRequestOverlay)
                PermissionRow("Pil Kısıtlamasını Kaldır", health.batteryOptimizationIgnored, onRequestBattery)
                Text(
                    text = "💡 Tecno Spark / Huawei MatePad: Pil ayarlarında Sert Alarm'ı 'Kısıtlanmamış / Manuel Yönet' yaparsan gece hiç kapanmaz.",
                    fontSize = 11.5.sp,
                    color = extra.textSecondary
                )
            }
        }
    }
}

@Composable
fun PermissionRow(title: String, granted: Boolean, onGrant: () -> Unit) {
    val extra = LocalSertColors.current
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(12.dp))
            .background(MaterialTheme.colorScheme.surface)
            .padding(horizontal = 12.dp, vertical = 8.dp),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ) {
        Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.weight(1f)) {
            Icon(
                imageVector = Icons.Rounded.CheckCircle,
                contentDescription = null,
                tint = if (granted) SolveGreen else extra.textSecondary.copy(alpha = 0.45f),
                modifier = Modifier.size(18.dp)
            )
            Spacer(modifier = Modifier.width(8.dp))
            Text(
                text = title,
                fontSize = 13.sp,
                fontWeight = FontWeight.SemiBold,
                color = MaterialTheme.colorScheme.onSurface
            )
        }
        if (granted) {
            Text("Hazır", fontSize = 12.sp, fontWeight = FontWeight.Bold, color = SolveGreen)
        } else {
            Button(
                onClick = onGrant,
                colors = ButtonDefaults.buttonColors(containerColor = AmberAccent, contentColor = Color(0xFF1A0F00)),
                contentPadding = PaddingValues(horizontal = 12.dp, vertical = 4.dp),
                shape = RoundedCornerShape(10.dp),
                modifier = Modifier.height(30.dp)
            ) {
                Text("İzin Ver", fontSize = 11.5.sp, fontWeight = FontWeight.ExtraBold)
            }
        }
    }
}

private fun formatRepeatDaysTurkish(days: Set<Int>): String {
    if (days.isEmpty()) return "Tek Sefer"
    if (days.size == 7) return "Her Gün"
    if (days == setOf(1, 2, 3, 4, 5)) return "Hafta İçi"
    if (days == setOf(6, 7)) return "Hafta Sonu"
    val map = mapOf(1 to "Pzt", 2 to "Sal", 3 to "Çar", 4 to "Per", 5 to "Cum", 6 to "Cmt", 7 to "Paz")
    return days.sorted().mapNotNull { map[it] }.joinToString(" ")
}
