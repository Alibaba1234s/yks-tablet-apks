package com.sertalarm.app.ui.navigation

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawingPadding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Alarm
import androidx.compose.material.icons.rounded.HourglassBottom
import androidx.compose.material.icons.rounded.Public
import androidx.compose.material.icons.rounded.Timer
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemDefaults
import androidx.compose.material3.NavigationRail
import androidx.compose.material3.NavigationRailItem
import androidx.compose.material3.NavigationRailItemDefaults
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.unit.dp
import com.sertalarm.app.ui.alarms.AlarmsTab
import com.sertalarm.app.ui.settings.SettingsSheet
import com.sertalarm.app.ui.stopwatch.StopwatchTab
import com.sertalarm.app.ui.theme.AmberAccent
import com.sertalarm.app.ui.theme.LocalSertColors
import com.sertalarm.app.ui.timer.TimerTab
import com.sertalarm.app.ui.worldclock.WorldClockTab

enum class ClockTab(val title: String, val icon: ImageVector) {
    ALARMS("Alarmlar", Icons.Rounded.Alarm),
    WORLD_CLOCK("Dünya Saati", Icons.Rounded.Public),
    TIMER("Zamanlayıcı", Icons.Rounded.HourglassBottom),
    STOPWATCH("Kronometre", Icons.Rounded.Timer)
}

@Composable
fun MainShell(
    worldClockContent: @Composable () -> Unit = { WorldClockTab() },
    timerContent: @Composable () -> Unit = { TimerTab() },
    stopwatchContent: @Composable () -> Unit = { StopwatchTab() }
) {
    var selectedTab by rememberSaveable { mutableStateOf(ClockTab.ALARMS) }
    var showSettings by remember { mutableStateOf(false) }
    val extra = LocalSertColors.current

    BoxWithConstraints(modifier = Modifier.fillMaxSize()) {
        val isWide = maxWidth >= 600.dp

        if (isWide) {
            Row(
                modifier = Modifier
                    .fillMaxSize()
                    .background(MaterialTheme.colorScheme.background)
                    .safeDrawingPadding()
            ) {
                NavigationRail(
                    containerColor = MaterialTheme.colorScheme.surface,
                    modifier = Modifier.fillMaxHeight()
                ) {
                    ClockTab.entries.forEach { tab ->
                        NavigationRailItem(
                            selected = selectedTab == tab,
                            onClick = { selectedTab = tab },
                            icon = { Icon(tab.icon, contentDescription = tab.title) },
                            label = { Text(tab.title) },
                            colors = NavigationRailItemDefaults.colors(
                                selectedIconColor = AmberAccent,
                                selectedTextColor = AmberAccent,
                                indicatorColor = extra.amberSoft,
                                unselectedIconColor = extra.textSecondary,
                                unselectedTextColor = extra.textSecondary
                            )
                        )
                    }
                }
                Box(modifier = Modifier.weight(1f).fillMaxHeight()) {
                    TabBody(
                        tab = selectedTab,
                        onOpenSettings = { showSettings = true },
                        worldClockContent = worldClockContent,
                        timerContent = timerContent,
                        stopwatchContent = stopwatchContent
                    )
                }
            }
        } else {
            Scaffold(
                containerColor = MaterialTheme.colorScheme.background,
                bottomBar = {
                    NavigationBar(containerColor = MaterialTheme.colorScheme.surface) {
                        ClockTab.entries.forEach { tab ->
                            NavigationBarItem(
                                selected = selectedTab == tab,
                                onClick = { selectedTab = tab },
                                icon = { Icon(tab.icon, contentDescription = tab.title) },
                                label = { Text(tab.title, maxLines = 1) },
                                colors = NavigationBarItemDefaults.colors(
                                    selectedIconColor = AmberAccent,
                                    selectedTextColor = AmberAccent,
                                    indicatorColor = extra.amberSoft,
                                    unselectedIconColor = extra.textSecondary,
                                    unselectedTextColor = extra.textSecondary
                                )
                            )
                        }
                    }
                }
            ) { innerPadding ->
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(innerPadding)
                ) {
                    TabBody(
                        tab = selectedTab,
                        onOpenSettings = { showSettings = true },
                        worldClockContent = worldClockContent,
                        timerContent = timerContent,
                        stopwatchContent = stopwatchContent
                    )
                }
            }
        }
    }

    if (showSettings) {
        SettingsSheet(onDismiss = { showSettings = false })
    }
}

@Composable
private fun TabBody(
    tab: ClockTab,
    onOpenSettings: () -> Unit,
    worldClockContent: @Composable () -> Unit,
    timerContent: @Composable () -> Unit,
    stopwatchContent: @Composable () -> Unit
) {
    when (tab) {
        ClockTab.ALARMS -> AlarmsTab(onOpenSettings = onOpenSettings)
        ClockTab.WORLD_CLOCK -> worldClockContent()
        ClockTab.TIMER -> timerContent()
        ClockTab.STOPWATCH -> stopwatchContent()
    }
}

@Composable
private fun PlaceholderTab(name: String) {
    Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
        Text(text = name, style = MaterialTheme.typography.titleLarge)
    }
}
