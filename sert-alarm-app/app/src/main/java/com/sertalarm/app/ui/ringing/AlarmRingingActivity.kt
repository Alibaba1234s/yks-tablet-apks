package com.sertalarm.app.ui.ringing

import android.content.Intent
import android.os.Build
import android.os.Bundle
import android.view.KeyEvent
import android.view.WindowManager
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.activity.compose.setContent
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import com.sertalarm.app.SertAlarmApp
import com.sertalarm.app.domain.AlarmSessionStateMachine
import com.sertalarm.app.domain.AnswerResult
import com.sertalarm.app.model.AlarmItem
import com.sertalarm.app.service.AlarmService
import kotlinx.coroutines.delay

class AlarmRingingActivity : ComponentActivity() {

    companion object {
        @Volatile
        var isForegroundVisible: Boolean = false
            private set

        private val BLOCKED_KEYS = setOf(
            KeyEvent.KEYCODE_BACK,
            KeyEvent.KEYCODE_VOLUME_UP,
            KeyEvent.KEYCODE_VOLUME_DOWN,
            KeyEvent.KEYCODE_VOLUME_MUTE,
            KeyEvent.KEYCODE_CAMERA,
            KeyEvent.KEYCODE_HEADSETHOOK,
            KeyEvent.KEYCODE_MEDIA_PLAY,
            KeyEvent.KEYCODE_MEDIA_PAUSE,
            KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE,
            KeyEvent.KEYCODE_MEDIA_STOP,
            KeyEvent.KEYCODE_MEDIA_NEXT,
            KeyEvent.KEYCODE_MEDIA_PREVIOUS,
            KeyEvent.KEYCODE_MENU,
            KeyEvent.KEYCODE_SEARCH,
            KeyEvent.KEYCODE_ASSIST
        )
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        configureLockScreenAndImmersive()

        // Completely block hardware & gesture Back navigation until solved/snoozed
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                // Intentionally swallowed: alarm cannot be dismissed with Back
            }
        })

        val app = SertAlarmApp.from(this)

        setContent {
            val session by app.alarmRepository.activeSession.collectAsState()
            val alarms by app.alarmRepository.alarms.collectAsState()

            var userInput by remember { mutableStateOf("") }
            var errorMessage by remember { mutableStateOf<String?>(null) }
            var solvedBannerVisible by remember { mutableStateOf(false) }
            var lastSession by remember { mutableStateOf(session) }
            if (session != null) lastSession = session

            val activeSession = session
            val renderSession = activeSession ?: lastSession
            val alarm = remember(renderSession?.alarmId, alarms) {
                renderSession?.let { s -> alarms.firstOrNull { it.id == s.alarmId } }
                    ?: AlarmItem(id = renderSession?.alarmId ?: 0, hour = 7, minute = 0)
            }

            // Close activity automatically once service clears session (unless celebration is showing)
            LaunchedEffect(activeSession, solvedBannerVisible) {
                if (activeSession == null && !solvedBannerVisible) {
                    finish()
                }
            }

            if (renderSession != null && (activeSession != null || solvedBannerVisible)) {
                AlarmRingingScreen(
                    alarm = alarm,
                    session = renderSession,
                    solvedBannerVisible = solvedBannerVisible,
                    errorMessage = errorMessage,
                    userInput = userInput,
                    onSnoozeClick = {
                        val s = activeSession ?: return@AlarmRingingScreen
                        if (AlarmSessionStateMachine.canSnooze(s)) {
                            sendServiceAction(AlarmService.ACTION_SNOOZE)
                            Toast.makeText(
                                this@AlarmRingingActivity,
                                "${alarm.snoozeMinutes} dakika ertelendi",
                                Toast.LENGTH_SHORT
                            ).show()
                            finish()
                        }
                    },
                    onStartSolvingClick = {
                        userInput = ""
                        errorMessage = null
                        sendServiceAction(AlarmService.ACTION_ENTER_SOLVING)
                    },
                    onDigitClick = { digit ->
                        sendServiceAction(AlarmService.ACTION_USER_TYPING_HEARTBEAT)
                        errorMessage = null
                        if (userInput.length < 5) {
                            userInput += digit
                        }
                    },
                    onBackspaceClick = {
                        sendServiceAction(AlarmService.ACTION_USER_TYPING_HEARTBEAT)
                        errorMessage = null
                        if (userInput.isNotEmpty()) {
                            userInput = userInput.dropLast(1)
                        }
                    },
                    onSubmitClick = {
                        val s = activeSession ?: return@AlarmRingingScreen
                        sendServiceAction(AlarmService.ACTION_USER_TYPING_HEARTBEAT)
                        when (val result = AlarmSessionStateMachine.submitAnswer(s, alarm, userInput)) {
                            is AnswerResult.Wrong -> {
                                errorMessage = "Yanlış! Tekrar dene"
                                userInput = ""
                            }
                            is AnswerResult.NextQuestion -> {
                                app.alarmRepository.saveActiveSession(result.session)
                                userInput = ""
                                errorMessage = null
                            }
                            is AnswerResult.Completed -> {
                                solvedBannerVisible = true
                                sendServiceAction(AlarmService.ACTION_SOLVED)
                            }
                        }
                    },
                    onAbortTestClick = {
                        val s = activeSession ?: return@AlarmRingingScreen
                        if (AlarmSessionStateMachine.canAbortWithoutMath(s)) {
                            sendServiceAction(AlarmService.ACTION_ABORT_TEST)
                            finish()
                        }
                    }
                )
            }

            LaunchedEffect(solvedBannerVisible) {
                if (solvedBannerVisible) {
                    delay(1_300L)
                    finish()
                }
            }
        }
    }

    private fun configureLockScreenAndImmersive() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O_MR1) {
            setShowWhenLocked(true)
            setTurnScreenOn(true)
        }
        @Suppress("DEPRECATION")
        window.addFlags(
            WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON or
                WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED or
                WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON or
                WindowManager.LayoutParams.FLAG_ALLOW_LOCK_WHILE_SCREEN_ON
        )
        WindowCompat.setDecorFitsSystemWindows(window, false)
        hideSystemBars()
    }

    private fun hideSystemBars() {
        val controller = WindowCompat.getInsetsController(window, window.decorView)
        controller.systemBarsBehavior =
            WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
        controller.hide(WindowInsetsCompat.Type.systemBars())
    }

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (hasFocus) hideSystemBars()
    }

    override fun onResume() {
        super.onResume()
        isForegroundVisible = true
        hideSystemBars()
        val app = SertAlarmApp.from(this)
        val restartId = com.sertalarm.app.domain.ServiceRecoveryPolicy.alarmIdToRestartForUi(
            activeSession = app.alarmRepository.activeSession.value,
            isServiceRunning = AlarmService.isRingingActive
        )
        if (restartId != null) {
            AlarmService.resurrectActiveAlarm(this, restartId)
        }
    }

    override fun onPause() {
        super.onPause()
        isForegroundVisible = false
    }

    override fun dispatchKeyEvent(event: KeyEvent): Boolean {
        if (event.keyCode in BLOCKED_KEYS) {
            return true
        }
        return super.dispatchKeyEvent(event)
    }

    override fun onKeyDown(keyCode: Int, event: KeyEvent?): Boolean {
        if (keyCode in BLOCKED_KEYS) return true
        return super.onKeyDown(keyCode, event)
    }

    override fun onKeyUp(keyCode: Int, event: KeyEvent?): Boolean {
        if (keyCode in BLOCKED_KEYS) return true
        return super.onKeyUp(keyCode, event)
    }

    private fun sendServiceAction(action: String) {
        val intent = Intent(this, AlarmService::class.java).apply {
            this.action = action
        }
        runCatching { startService(intent) }
    }
}
