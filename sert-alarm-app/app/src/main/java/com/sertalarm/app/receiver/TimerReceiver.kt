package com.sertalarm.app.receiver

import android.content.BroadcastReceiver
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import androidx.core.content.ContextCompat
import com.sertalarm.app.scheduler.AlarmContract

class TimerReceiver : BroadcastReceiver() {

    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action != AlarmContract.ACTION_TIMER_TRIGGER) return
        val timerId = intent.getIntExtra(AlarmContract.EXTRA_TIMER_ID, -1)
        if (timerId == -1) return

        val serviceIntent = Intent().apply {
            component = ComponentName(context.packageName, AlarmContract.TIMER_SERVICE_CLASS)
            action = AlarmContract.ACTION_TIMER_EXPIRED
            putExtra(AlarmContract.EXTRA_TIMER_ID, timerId)
        }
        ContextCompat.startForegroundService(context, serviceIntent)
    }
}
