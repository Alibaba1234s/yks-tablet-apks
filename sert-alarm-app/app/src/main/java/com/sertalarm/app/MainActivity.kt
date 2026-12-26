package com.sertalarm.app

import android.content.Intent
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import com.sertalarm.app.service.AlarmService
import com.sertalarm.app.ui.navigation.MainShell
import com.sertalarm.app.ui.ringing.AlarmRingingActivity
import com.sertalarm.app.ui.theme.SertAlarmTheme

class MainActivity : ComponentActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        val app = SertAlarmApp.from(this)
        setContent {
            val settings by app.settingsRepository.settings.collectAsState()
            SertAlarmTheme(darkTheme = settings.darkTheme) {
                MainShell()
            }
        }
        redirectIfAlarmRinging()
    }

    override fun onResume() {
        super.onResume()
        redirectIfAlarmRinging()
    }

    private fun redirectIfAlarmRinging(): Boolean {
        val app = SertAlarmApp.from(this)
        val hasActive = AlarmService.isRingingActive || app.alarmRepository.activeSession.value != null
        if (hasActive) {
            val intent = Intent(this, AlarmRingingActivity::class.java).apply {
                flags = Intent.FLAG_ACTIVITY_NEW_TASK or
                    Intent.FLAG_ACTIVITY_CLEAR_TOP or
                    Intent.FLAG_ACTIVITY_SINGLE_TOP
            }
            startActivity(intent)
            return true
        }
        return false
    }
}
