package com.sertalarm.app.ui.worldclock

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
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
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Add
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.DeleteOutline
import androidx.compose.material.icons.rounded.Public
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FloatingActionButton
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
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
import com.sertalarm.app.data.WorldCityCatalog
import com.sertalarm.app.ui.ClockFormatters
import com.sertalarm.app.ui.theme.AmberAccent
import com.sertalarm.app.ui.theme.CyanAccent
import com.sertalarm.app.ui.theme.LocalSertColors
import com.sertalarm.app.ui.theme.TabularHeroClockStyle
import kotlinx.coroutines.delay
import java.time.Instant
import java.time.ZoneId
import java.time.format.DateTimeFormatter
import java.util.Locale

private val TR_LOCALE = Locale("tr", "TR")

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun WorldClockTab() {
    val context = LocalContext.current
    val app = remember(context) { SertAlarmApp.from(context) }
    val extra = LocalSertColors.current
    val selectedZoneIds by app.worldClockRepository.selectedZoneIds.collectAsState()

    var nowInstant by remember { mutableStateOf(Instant.now()) }
    LaunchedEffect(Unit) {
        while (true) {
            nowInstant = Instant.now()
            delay(1_000L)
        }
    }

    val localZone = remember { ZoneId.systemDefault() }
    val localZdt = remember(nowInstant) { nowInstant.atZone(localZone) }
    var showCityPicker by remember { mutableStateOf(false) }

    Scaffold(
        containerColor = MaterialTheme.colorScheme.background,
        floatingActionButton = {
            FloatingActionButton(
                onClick = { showCityPicker = true },
                containerColor = CyanAccent,
                contentColor = Color(0xFF031926),
                shape = CircleShape
            ) {
                Icon(Icons.Rounded.Add, contentDescription = "Şehir Ekle", modifier = Modifier.size(28.dp))
            }
        }
    ) { innerPadding ->
        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding),
            contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 14.dp, bottom = 96.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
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
                        Icon(Icons.Rounded.Public, null, tint = CyanAccent, modifier = Modifier.size(22.dp))
                    }
                    Spacer(modifier = Modifier.width(10.dp))
                    Text("Dünya Saati", style = MaterialTheme.typography.headlineMedium)
                }
            }

            item(key = "local_hero") {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(24.dp))
                        .background(MaterialTheme.colorScheme.surface)
                        .border(1.dp, extra.cardBorder, RoundedCornerShape(24.dp))
                        .padding(20.dp)
                ) {
                    Text(
                        text = "YEREL SAAT · ${localZone.id}",
                        fontSize = 11.5.sp,
                        fontWeight = FontWeight.ExtraBold,
                        color = CyanAccent,
                        letterSpacing = 0.8.sp
                    )
                    Spacer(modifier = Modifier.height(6.dp))
                    Text(
                        text = localZdt.format(DateTimeFormatter.ofPattern("HH:mm:ss")),
                        style = TabularHeroClockStyle,
                        color = MaterialTheme.colorScheme.onSurface
                    )
                    Text(
                        text = localZdt.format(DateTimeFormatter.ofPattern("d MMMM yyyy, EEEE", TR_LOCALE)),
                        style = MaterialTheme.typography.bodyLarge,
                        color = extra.textSecondary
                    )
                }
            }

            if (selectedZoneIds.isEmpty()) {
                item(key = "empty_cities") {
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(20.dp))
                            .background(MaterialTheme.colorScheme.surface)
                            .border(1.dp, extra.cardBorder, RoundedCornerShape(20.dp))
                            .padding(28.dp),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = "Farklı ülkelerin saatini takip etmek için + ile şehir ekle.",
                            color = extra.textSecondary
                        )
                    }
                }
            } else {
                items(selectedZoneIds, key = { it }) { zoneIdStr ->
                    val city = WorldCityCatalog.findByZoneId(zoneIdStr)
                    val targetZone = remember(zoneIdStr) { runCatching { ZoneId.of(zoneIdStr) }.getOrDefault(localZone) }
                    val targetZdt = nowInstant.atZone(targetZone)
                    val deltaText = ClockFormatters.formatWorldClockDeltaTurkish(localZone, targetZone, nowInstant)

                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(20.dp))
                            .background(MaterialTheme.colorScheme.surface)
                            .border(1.dp, extra.cardBorder, RoundedCornerShape(20.dp))
                            .padding(horizontal = 16.dp, vertical = 14.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                text = city?.turkishName ?: zoneIdStr.substringAfterLast('/').replace('_', ' '),
                                style = MaterialTheme.typography.titleLarge,
                                color = MaterialTheme.colorScheme.onSurface
                            )
                            Text(
                                text = "${city?.country ?: ""} · $deltaText".trimStart(' ', '·'),
                                style = MaterialTheme.typography.bodyMedium,
                                color = extra.textSecondary
                            )
                        }
                        Text(
                            text = targetZdt.format(DateTimeFormatter.ofPattern("HH:mm")),
                            style = TextStyle(
                                fontSize = 32.sp,
                                fontWeight = FontWeight.ExtraBold,
                                color = AmberAccent,
                                fontFeatureSettings = "tnum"
                            )
                        )
                        Spacer(modifier = Modifier.width(6.dp))
                        IconButton(onClick = { app.worldClockRepository.removeZone(zoneIdStr) }) {
                            Icon(Icons.Rounded.DeleteOutline, contentDescription = "Kaldır", tint = extra.textSecondary)
                        }
                    }
                }
            }
        }
    }

    if (showCityPicker) {
        var query by remember { mutableStateOf("") }
        val sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true)
        val filtered = remember(query, selectedZoneIds) {
            val q = query.trim().lowercase(TR_LOCALE)
            WorldCityCatalog.cities.filter { city ->
                city.zoneId !in selectedZoneIds && (
                    q.isEmpty() ||
                        city.turkishName.lowercase(TR_LOCALE).contains(q) ||
                        city.country.lowercase(TR_LOCALE).contains(q)
                    )
            }
        }

        ModalBottomSheet(
            onDismissRequest = { showCityPicker = false },
            sheetState = sheetState,
            containerColor = MaterialTheme.colorScheme.background
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp)
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text("Şehir Ekle", style = MaterialTheme.typography.headlineMedium)
                    IconButton(onClick = { showCityPicker = false }) {
                        Icon(Icons.Rounded.Close, contentDescription = "Kapat")
                    }
                }
                Spacer(modifier = Modifier.height(8.dp))
                OutlinedTextField(
                    value = query,
                    onValueChange = { query = it },
                    placeholder = { Text("Şehir veya ülke ara...") },
                    leadingIcon = { Icon(Icons.Rounded.Search, contentDescription = null) },
                    singleLine = true,
                    shape = RoundedCornerShape(16.dp),
                    modifier = Modifier.fillMaxWidth()
                )
                Spacer(modifier = Modifier.height(10.dp))
                LazyColumn(
                    contentPadding = PaddingValues(bottom = 28.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp),
                    modifier = Modifier.height(420.dp)
                ) {
                    items(filtered, key = { it.zoneId }) { city ->
                        val tz = remember(city.zoneId) { ZoneId.of(city.zoneId) }
                        val timeStr = nowInstant.atZone(tz).format(DateTimeFormatter.ofPattern("HH:mm"))
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clip(RoundedCornerShape(16.dp))
                                .background(MaterialTheme.colorScheme.surface)
                                .clickable {
                                    app.worldClockRepository.addZone(city.zoneId)
                                    showCityPicker = false
                                }
                                .padding(horizontal = 14.dp, vertical = 12.dp),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Column {
                                Text(city.turkishName, style = MaterialTheme.typography.titleMedium)
                                Text(city.country, fontSize = 12.5.sp, color = extra.textSecondary)
                            }
                            Text(
                                text = timeStr,
                                style = TextStyle(
                                    fontSize = 20.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = CyanAccent,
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
