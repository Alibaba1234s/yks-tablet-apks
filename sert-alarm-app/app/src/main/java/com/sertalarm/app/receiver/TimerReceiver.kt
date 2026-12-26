package com.sertalarm.app.receiver

import android.app.NotificationManager
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import androidx.core.app.NotificationCompat
import androidx.core.content.ContextCompat
import com.sertalarm.app.SertAlarmApp
import com.sertalarm.app.domain.TimerExpiryPolicy
import com.sertalarm.app.scheduler.AlarmContract
import com.sertalarm.app.service.AlarmService
import com.sertalarm.app.service.TimerService

class TimerReceiver : BroadcastReceiver() {

    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action != AlarmContract.ACTION_TIMER_TRIGGER) return
        val timerId = intent.getIntExtra(AlarmContract.EXTRA_TIMER_ID, -1)
        if (timerId == -1) return

        val app = SertAlarmApp.from(context)

        // Never start a foreground TimerService while a Math Alarm is active (prevents FGS crash and audio conflict)
        if (!TimerExpiryPolicy.shouldLaunchForegroundService(AlarmService.isRingingActive)) {
            val timer = app.timerRepository.findById(timerId)
            if (timer != null) {
                app.timerRepository.updateTimer(
                    timer.copy(running = false, remainingMillis = 0L, endElapsedMillis = null, endWallMillis = null)
                )
            }
            val nm = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
            val silent = NotificationCompat.Builder(context, AlarmContract.CHANNEL_ALARM_INFO)
                .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
                .setContentTitle("Zamanlayıcı Bitti")
                .setContentText(timer?.label?.ifBlank { "Süre doldu" } ?: "Süre doldu")
                .setAutoCancel(true)
                .build()
            nm.notify(AlarmContract.NOTIF_ID_INFO_BASE + 800 + timerId, silent)
            return
        }

        val serviceIntent = Intent(context, TimerService::class.java).apply {
            action = TimerService.ACTION_TIMER_EXPIRED
            putExtra(AlarmContract.EXTRA_TIMER_ID, timerId)
        }
        ContextCompat.startForegroundService(context, serviceIntent)
    }
}
