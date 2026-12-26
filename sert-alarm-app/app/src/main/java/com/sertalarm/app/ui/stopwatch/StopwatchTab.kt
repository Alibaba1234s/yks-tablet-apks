package com.sertalarm.app.ui.stopwatch

import android.os.SystemClock
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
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
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Flag
import androidx.compose.material.icons.rounded.Pause
import androidx.compose.material.icons.rounded.PlayArrow
import androidx.compose.material.icons.rounded.Refresh
import androidx.compose.material.icons.rounded.Timer
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableLongStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.sertalarm.app.SertAlarmApp
import com.sertalarm.app.ui.ClockFormatters
import com.sertalarm.app.ui.theme.AmberAccent
import com.sertalarm.app.ui.theme.CyanAccent
import com.sertalarm.app.ui.theme.LocalSertColors
import com.sertalarm.app.ui.theme.SnoozeRed
import com.sertalarm.app.ui.theme.SolveGreen
import kotlinx.coroutines.delay

@Composable
fun StopwatchTab() {
    val context = LocalContext.current
    val holder = remember(context) { SertAlarmApp.from(context).stopwatchStateHolder }
    val state by holder.state.collectAsState()
    val extra = LocalSertColors.current

    var displayMillis by remember { mutableLongStateOf(holder.currentElapsedMillis(SystemClock.elapsedRealtime())) }

    LaunchedEffect(state.running, state.accumulatedMillis, state.startedElapsedMillis) {
        if (state.running) {
            while (true) {
                displayMillis = holder.currentElapsedMillis(SystemClock.elapsedRealtime())
                delay(25L)
            }
        } else {
            displayMillis = state.accumulatedMillis
        }
    }

    val (fastestIdx, slowestIdx) = remember(state.laps) {
        ClockFormatters.findFastestAndSlowestLapIndices(state.laps.map { it.splitMillis })
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
            .padding(horizontal = 16.dp, vertical = 14.dp)
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Box(
                modifier = Modifier
                    .size(38.dp)
                    .clip(RoundedCornerShape(12.dp))
                    .background(extra.cyanSoft),
                contentAlignment = Alignment.Center
            ) {
                Icon(Icons.Rounded.Timer, null, tint = CyanAccent, modifier = Modifier.size(22.dp))
            }
            Spacer(modifier = Modifier.width(10.dp))
            Text("Kronometre", style = MaterialTheme.typography.headlineMedium)
        }

        Spacer(modifier = Modifier.height(20.dp))

        Box(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(28.dp))
                .background(MaterialTheme.colorScheme.surface)
                .border(
                    width = 1.5.dp,
                    color = if (state.running) CyanAccent.copy(alpha = 0.65f) else extra.cardBorder,
                    shape = RoundedCornerShape(28.dp)
                )
                .padding(vertical = 34.dp, horizontal = 16.dp),
            contentAlignment = Alignment.Center
        ) {
            Text(
                text = ClockFormatters.formatStopwatch(displayMillis),
                style = TextStyle(
                    fontSize = 54.sp,
                    fontWeight = FontWeight.Black,
                    color = MaterialTheme.colorScheme.onSurface,
                    fontFeatureSettings = "tnum",
                    letterSpacing = (-1).sp
                )
            )
        }

        Spacer(modifier = Modifier.height(18.dp))

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Button(
                onClick = {
                    if (state.running) {
                        holder.recordLap(SystemClock.elapsedRealtime())
                    } else {
                        holder.reset()
                        displayMillis = 0L
                    }
                },
                enabled = state.running || state.accumulatedMillis > 0L || state.laps.isNotEmpty(),
                colors = ButtonDefaults.buttonColors(
                    containerColor = extra.elevatedSurface,
                    contentColor = MaterialTheme.colorScheme.onSurface
                ),
                shape = RoundedCornerShape(18.dp),
                modifier = Modifier
                    .weight(1f)
                    .height(60.dp)
            ) {
                Icon(
                    imageVector = if (state.running) Icons.Rounded.Flag else Icons.Rounded.Refresh,
                    contentDescription = null
                )
                Spacer(modifier = Modifier.width(8.dp))
                Text(
                    text = if (state.running) "Tur" else "Sıfırla",
                    fontSize = 16.sp,
                    fontWeight = FontWeight.Bold
                )
            }

            Button(
                onClick = {
                    if (state.running) {
                        holder.pause(SystemClock.elapsedRealtime())
                    } else {
                        holder.start(SystemClock.elapsedRealtime())
                    }
                },
                colors = ButtonDefaults.buttonColors(
                    containerColor = if (state.running) AmberAccent else SolveGreen,
                    contentColor = if (state.running) Color(0xFF1A0F00) else Color.White
                ),
                shape = RoundedCornerShape(18.dp),
                modifier = Modifier
                    .weight(1f)
                    .height(60.dp)
            ) {
                Icon(
                    imageVector = if (state.running) Icons.Rounded.Pause else Icons.Rounded.PlayArrow,
                    contentDescription = null
                )
                Spacer(modifier = Modifier.width(8.dp))
                Text(
                    text = if (state.running) "Duraklat" else "Başlat",
                    fontSize = 16.sp,
                    fontWeight = FontWeight.ExtraBold
                )
            }
        }

        Spacer(modifier = Modifier.height(16.dp))

        if (state.laps.isNotEmpty()) {
            LazyColumn(
                contentPadding = PaddingValues(bottom = 24.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp),
                modifier = Modifier.weight(1f)
            ) {
                val reversedLaps = state.laps.asReversed()
                itemsIndexed(reversedLaps, key = { _, item -> item.number }) { _, lap ->
                    val origIndex = lap.number - 1
                    val isFastest = fastestIdx == origIndex
                    val isSlowest = slowestIdx == origIndex

                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(16.dp))
                            .background(MaterialTheme.colorScheme.surface)
                            .border(
                                width = 1.dp,
                                color = when {
                                    isFastest -> SolveGreen.copy(alpha = 0.6f)
                                    isSlowest -> SnoozeRed.copy(alpha = 0.6f)
                                    else -> extra.cardBorder
                                },
                                shape = RoundedCornerShape(16.dp)
                            )
                            .padding(horizontal = 14.dp, vertical = 12.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Box(
                                modifier = Modifier
                                    .size(28.dp)
                                    .clip(CircleShape)
                                    .background(extra.elevatedSurface),
                                contentAlignment = Alignment.Center
                            ) {
                                Text("${lap.number}", fontSize = 12.sp, fontWeight = FontWeight.ExtraBold)
                            }
                            Spacer(modifier = Modifier.width(10.dp))
                            if (isFastest) {
                                Surface(shape = RoundedCornerShape(6.dp), color = extra.greenSoft) {
                                    Text(
                                        "En Hızlı",
                                        color = SolveGreen,
                                        fontSize = 11.sp,
                                        fontWeight = FontWeight.ExtraBold,
                                        modifier = Modifier.padding(horizontal = 7.dp, vertical = 2.dp)
                                    )
                                }
                            } else if (isSlowest) {
                                Surface(shape = RoundedCornerShape(6.dp), color = extra.redSoft) {
                                    Text(
                                        "En Yavaş",
                                        color = SnoozeRed,
                                        fontSize = 11.sp,
                                        fontWeight = FontWeight.ExtraBold,
                                        modifier = Modifier.padding(horizontal = 7.dp, vertical = 2.dp)
                                    )
                                }
                            }
                        }

                        Row(horizontalArrangement = Arrangement.spacedBy(16.dp)) {
                            Text(
                                text = "+${ClockFormatters.formatStopwatch(lap.splitMillis)}",
                                style = TextStyle(
                                    fontSize = 15.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = when {
                                        isFastest -> SolveGreen
                                        isSlowest -> Color(0xFFF87171)
                                        else -> CyanAccent
                                    },
                                    fontFeatureSettings = "tnum"
                                )
                            )
                            Text(
                                text = ClockFormatters.formatStopwatch(lap.totalMillis),
                                style = TextStyle(
                                    fontSize = 15.sp,
                                    fontWeight = FontWeight.SemiBold,
                                    color = extra.textSecondary,
                                    fontFeatureSettings = "tnum"
                                )
                            )
                        }
                    }
                }
            }
        }
    }
}
