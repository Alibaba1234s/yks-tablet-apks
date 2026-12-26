package com.sertalarm.app.ui.timer

import android.os.SystemClock
import androidx.compose.foundation.Canvas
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
import androidx.compose.material.icons.rounded.DeleteOutline
import androidx.compose.material.icons.rounded.HourglassBottom
import androidx.compose.material.icons.rounded.Pause
import androidx.compose.material.icons.rounded.PlayArrow
import androidx.compose.material.icons.rounded.Refresh
import androidx.compose.material.icons.rounded.Remove
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FloatingActionButton
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableLongStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.sertalarm.app.SertAlarmApp
import com.sertalarm.app.model.TimerItem
import com.sertalarm.app.ui.ClockFormatters
import com.sertalarm.app.ui.theme.AmberAccent
import com.sertalarm.app.ui.theme.CyanAccent
import com.sertalarm.app.ui.theme.LocalSertColors
import com.sertalarm.app.ui.theme.SolveGreen
import com.sertalarm.app.ui.theme.TabularTimerStyle
import kotlinx.coroutines.delay

@OptIn(ExperimentalLayoutApi::class, ExperimentalMaterial3Api::class)
@Composable
fun TimerTab() {
    val context = LocalContext.current
    val app = remember(context) { SertAlarmApp.from(context) }
    val extra = LocalSertColors.current
    val timers by app.timerRepository.timers.collectAsState()

    var nowWall by remember { mutableLongStateOf(System.currentTimeMillis()) }
    LaunchedEffect(Unit) {
        while (true) {
            nowWall = System.currentTimeMillis()
            delay(100L)
        }
    }

    var showCreateSheet by remember { mutableStateOf(false) }

    fun startTimer(item: TimerItem) {
        val rem = if (item.remainingMillis <= 0L) item.totalMillis else item.remainingMillis
        val nowW = System.currentTimeMillis()
        val nowE = SystemClock.elapsedRealtime()
        val updated = item.copy(
            remainingMillis = rem,
            running = true,
            endElapsedMillis = nowE + rem,
            endWallMillis = nowW + rem
        )
        app.timerRepository.updateTimer(updated)
        app.timerScheduler.scheduleTimer(updated)
    }

    fun pauseTimer(item: TimerItem) {
        val rem = computeRemainingMillis(item, System.currentTimeMillis())
        val updated = item.copy(
            remainingMillis = rem,
            running = false,
            endElapsedMillis = null,
            endWallMillis = null
        )
        app.timerRepository.updateTimer(updated)
        app.timerScheduler.cancelTimer(item.id)
    }

    fun addOneMinute(item: TimerItem) {
        val nowW = System.currentTimeMillis()
        val currentRem = computeRemainingMillis(item, nowW)
        val newRem = currentRem + 60_000L
        val newTotal = maxOf(item.totalMillis, newRem)
        val updated = if (item.running) {
            item.copy(
                totalMillis = newTotal,
                remainingMillis = newRem,
                endElapsedMillis = SystemClock.elapsedRealtime() + newRem,
                endWallMillis = nowW + newRem
            )
        } else {
            item.copy(totalMillis = newTotal, remainingMillis = newRem)
        }
        app.timerRepository.updateTimer(updated)
        if (updated.running) app.timerScheduler.scheduleTimer(updated)
    }

    fun resetTimer(item: TimerItem) {
        app.timerScheduler.cancelTimer(item.id)
        app.timerRepository.updateTimer(
            item.copy(
                remainingMillis = item.totalMillis,
                running = false,
                endElapsedMillis = null,
                endWallMillis = null
            )
        )
    }

    fun createAndStart(label: String, totalMillis: Long) {
        val created = app.timerRepository.addTimer(label, totalMillis)
        startTimer(created)
    }

    Scaffold(
        containerColor = MaterialTheme.colorScheme.background,
        floatingActionButton = {
            FloatingActionButton(
                onClick = { showCreateSheet = true },
                containerColor = CyanAccent,
                contentColor = Color(0xFF031926),
                shape = CircleShape
            ) {
                Icon(Icons.Rounded.Add, contentDescription = "Özel Zamanlayıcı", modifier = Modifier.size(28.dp))
            }
        }
    ) { innerPadding ->
        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding),
            contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 14.dp, bottom = 96.dp),
            verticalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            item(key = "header") {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Box(
                        modifier = Modifier
                            .size(38.dp)
                            .clip(RoundedCornerShape(12.dp))
                            .background(extra.cyanSoft),
                        contentAlignment = Alignment.Center
                    ) {
                        Icon(Icons.Rounded.HourglassBottom, null, tint = CyanAccent, modifier = Modifier.size(22.dp))
                    }
                    Spacer(modifier = Modifier.width(10.dp))
                    Column {
                        Text("Zamanlayıcı", style = MaterialTheme.typography.headlineMedium)
                        Text("Çoklu eşzamanlı sayaç · Ekran kapalıyken bile çalar", fontSize = 11.5.sp, color = extra.textSecondary)
                    }
                }
            }

            // Quick Presets (1 / 5 / 10 / 25 / 45 / 135 dk)
            item(key = "presets") {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(22.dp))
                        .background(MaterialTheme.colorScheme.surface)
                        .border(1.dp, extra.cardBorder, RoundedCornerShape(22.dp))
                        .padding(16.dp)
                ) {
                    Text("Hızlı Başlat", style = MaterialTheme.typography.titleMedium)
                    Spacer(modifier = Modifier.height(10.dp))
                    FlowRow(
                        horizontalArrangement = Arrangement.spacedBy(8.dp),
                        verticalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        val presets = listOf(
                            Triple(1, "1 dk", "Hızlı 1 dk"),
                            Triple(5, "5 dk", "Mola 5 dk"),
                            Triple(10, "10 dk", "Mola 10 dk"),
                            Triple(25, "25 dk", "Pomodoro 25 dk"),
                            Triple(45, "45 dk", "Ders 45 dk"),
                            Triple(135, "135 dk", "TYT Deneme 135 dk")
                        )
                        for ((mins, chip, label) in presets) {
                            Surface(
                                onClick = { createAndStart(label, mins * 60_000L) },
                                shape = RoundedCornerShape(12.dp),
                                color = extra.elevatedSurface,
                                modifier = Modifier.border(1.dp, extra.cardBorder, RoundedCornerShape(12.dp))
                            ) {
                                Text(
                                    text = "+ $chip",
                                    fontSize = 13.sp,
                                    fontWeight = FontWeight.ExtraBold,
                                    color = CyanAccent,
                                    modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp)
                                )
                            }
                        }
                    }
                }
            }

            if (timers.isEmpty()) {
                item(key = "empty_timers") {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(22.dp))
                            .background(MaterialTheme.colorScheme.surface)
                            .border(1.dp, extra.cardBorder, RoundedCornerShape(22.dp))
                            .padding(28.dp),
                        horizontalAlignment = Alignment.CenterHorizontally
                    ) {
                        Text("Aktif Zamanlayıcı Yok", style = MaterialTheme.typography.titleLarge)
                        Spacer(modifier = Modifier.height(6.dp))
                        Text(
                            "Yukarıdaki hazır sürelerden birine dokun veya + ile özel süre oluştur.",
                            style = MaterialTheme.typography.bodyMedium,
                            color = extra.textSecondary
                        )
                    }
                }
            } else {
                items(timers, key = { it.id }) { timer ->
                    val remaining = computeRemainingMillis(timer, nowWall)
                    val progress = if (timer.totalMillis > 0L) {
                        (remaining.toFloat() / timer.totalMillis.toFloat()).coerceIn(0f, 1f)
                    } else 0f

                    TimerCard(
                        timer = timer,
                        remainingMillis = remaining,
                        progress = progress,
                        onPlayPause = { if (timer.running) pauseTimer(timer) else startTimer(timer) },
                        onAddOneMin = { addOneMinute(timer) },
                        onReset = { resetTimer(timer) },
                        onDelete = {
                            app.timerScheduler.cancelTimer(timer.id)
                            app.timerRepository.deleteTimer(timer.id)
                        }
                    )
                }
            }
        }
    }

    if (showCreateSheet) {
        CreateTimerSheet(
            onCreate = { label, millis ->
                createAndStart(label, millis)
                showCreateSheet = false
            },
            onDismiss = { showCreateSheet = false }
        )
    }
}

private fun computeRemainingMillis(timer: TimerItem, nowWall: Long): Long {
    if (!timer.running) return timer.remainingMillis.coerceAtLeast(0L)
    val endWall = timer.endWallMillis ?: return timer.remainingMillis.coerceAtLeast(0L)
    return (endWall - nowWall).coerceAtLeast(0L)
}

@Composable
private fun TimerCard(
    timer: TimerItem,
    remainingMillis: Long,
    progress: Float,
    onPlayPause: () -> Unit,
    onAddOneMin: () -> Unit,
    onReset: () -> Unit,
    onDelete: () -> Unit
) {
    val extra = LocalSertColors.current
    val ringColor = if (timer.running) CyanAccent else AmberAccent
    val trackColor = extra.elevatedSurface

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(22.dp))
            .background(MaterialTheme.colorScheme.surface)
            .border(
                width = if (timer.running) 1.5.dp else 1.dp,
                color = if (timer.running) CyanAccent.copy(alpha = 0.55f) else extra.cardBorder,
                shape = RoundedCornerShape(22.dp)
            )
            .padding(16.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = timer.label.ifBlank { "Zamanlayıcı" },
                style = MaterialTheme.typography.titleMedium,
                color = MaterialTheme.colorScheme.onSurface
            )
            IconButton(onClick = onDelete, modifier = Modifier.size(32.dp)) {
                Icon(Icons.Rounded.DeleteOutline, contentDescription = "Sil", tint = extra.textSecondary)
            }
        }

        Spacer(modifier = Modifier.height(8.dp))

        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Box(
                contentAlignment = Alignment.Center,
                modifier = Modifier.size(124.dp)
            ) {
                Canvas(modifier = Modifier.fillMaxSize().padding(6.dp)) {
                    drawArc(
                        color = trackColor,
                        startAngle = -90f,
                        sweepAngle = 360f,
                        useCenter = false,
                        style = Stroke(width = 10.dp.toPx(), cap = StrokeCap.Round)
                    )
                    drawArc(
                        color = ringColor,
                        startAngle = -90f,
                        sweepAngle = 360f * progress,
                        useCenter = false,
                        style = Stroke(width = 10.dp.toPx(), cap = StrokeCap.Round)
                    )
                }
                Text(
                    text = ClockFormatters.formatTimerRemaining(remainingMillis),
                    style = TabularTimerStyle.copy(fontSize = 22.sp),
                    color = MaterialTheme.colorScheme.onSurface
                )
            }

            Column(
                verticalArrangement = Arrangement.spacedBy(10.dp),
                horizontalAlignment = Alignment.End
            ) {
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    Surface(
                        onClick = onAddOneMin,
                        shape = RoundedCornerShape(12.dp),
                        color = extra.elevatedSurface
                    ) {
                        Text(
                            text = "+1 dk",
                            fontWeight = FontWeight.ExtraBold,
                            color = CyanAccent,
                            fontSize = 13.sp,
                            modifier = Modifier.padding(horizontal = 12.dp, vertical = 10.dp)
                        )
                    }
                    IconButton(
                        onClick = onReset,
                        modifier = Modifier
                            .clip(RoundedCornerShape(12.dp))
                            .background(extra.elevatedSurface)
                    ) {
                        Icon(Icons.Rounded.Refresh, contentDescription = "Sıfırla", tint = extra.textSecondary)
                    }
                }

                Button(
                    onClick = onPlayPause,
                    colors = ButtonDefaults.buttonColors(
                        containerColor = if (timer.running) AmberAccent else SolveGreen,
                        contentColor = if (timer.running) Color(0xFF1A0F00) else Color.White
                    ),
                    shape = RoundedCornerShape(14.dp),
                    modifier = Modifier.width(140.dp)
                ) {
                    Icon(
                        imageVector = if (timer.running) Icons.Rounded.Pause else Icons.Rounded.PlayArrow,
                        contentDescription = null,
                        modifier = Modifier.size(20.dp)
                    )
                    Spacer(modifier = Modifier.width(6.dp))
                    Text(
                        text = if (timer.running) "Duraklat" else "Başlat",
                        fontWeight = FontWeight.ExtraBold
                    )
                }
            }
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun CreateTimerSheet(
    onCreate: (label: String, totalMillis: Long) -> Unit,
    onDismiss: () -> Unit
) {
    val extra = LocalSertColors.current
    val sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true)
    var hours by remember { mutableIntStateOf(0) }
    var minutes by remember { mutableIntStateOf(15) }
    var seconds by remember { mutableIntStateOf(0) }
    var label by remember { mutableStateOf("") }

    ModalBottomSheet(
        onDismissRequest = onDismiss,
        sheetState = sheetState,
        containerColor = MaterialTheme.colorScheme.background
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 20.dp, vertical = 8.dp),
            verticalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            Text("Özel Zamanlayıcı", style = MaterialTheme.typography.headlineMedium)

            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(20.dp))
                    .background(MaterialTheme.colorScheme.surface)
                    .border(1.dp, extra.cardBorder, RoundedCornerShape(20.dp))
                    .padding(14.dp),
                horizontalArrangement = Arrangement.SpaceEvenly,
                verticalAlignment = Alignment.CenterVertically
            ) {
                HmsStepper("Saat", hours, { hours = (hours + 1) % 24 }, { hours = (hours + 23) % 24 })
                HmsStepper("Dakika", minutes, { minutes = (minutes + 1) % 60 }, { minutes = (minutes + 59) % 60 })
                HmsStepper("Saniye", seconds, { seconds = (seconds + 5) % 60 }, { seconds = (seconds + 55) % 60 })
            }

            OutlinedTextField(
                value = label,
                onValueChange = { if (it.length <= 36) label = it },
                label = { Text("Etiket (isteğe bağlı)") },
                placeholder = { Text("Örn: YKS Deneme, Yemek...") },
                singleLine = true,
                shape = RoundedCornerShape(16.dp),
                modifier = Modifier.fillMaxWidth()
            )

            val totalMs = ((hours * 3600L) + (minutes * 60L) + seconds) * 1_000L
            Button(
                onClick = {
                    val safeMs = if (totalMs > 0L) totalMs else 60_000L
                    onCreate(label.trim().ifBlank { "Zamanlayıcı" }, safeMs)
                },
                colors = ButtonDefaults.buttonColors(containerColor = CyanAccent, contentColor = Color(0xFF031926)),
                shape = RoundedCornerShape(16.dp),
                modifier = Modifier
                    .fillMaxWidth()
                    .height(54.dp)
            ) {
                Text("Başlat", fontSize = 16.sp, fontWeight = FontWeight.ExtraBold)
            }

            Spacer(modifier = Modifier.height(20.dp))
        }
    }
}

@Composable
private fun HmsStepper(label: String, value: Int, onInc: () -> Unit, onDec: () -> Unit) {
    val extra = LocalSertColors.current
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Text(label, fontSize = 11.5.sp, color = extra.textSecondary)
        IconButton(onClick = onInc) { Icon(Icons.Rounded.Add, null, tint = CyanAccent) }
        Text(
            text = "%02d".format(value),
            style = TextStyle(fontSize = 36.sp, fontWeight = FontWeight.Black, fontFeatureSettings = "tnum")
        )
        IconButton(onClick = onDec) { Icon(Icons.Rounded.Remove, null, tint = CyanAccent) }
    }
}
