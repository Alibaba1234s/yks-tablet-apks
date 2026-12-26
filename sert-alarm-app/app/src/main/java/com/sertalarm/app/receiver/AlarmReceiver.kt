package com.sertalarm.app.receiver

import android.app.NotificationManager
import android.content.BroadcastReceiver
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import androidx.core.content.ContextCompat
import com.sertalarm.app.SertAlarmApp
import com.sertalarm.app.scheduler.AlarmContract

class AlarmReceiver : BroadcastReceiver() {

    override fun onReceive(context: Context, intent: Intent) {
        val action = intent.action ?: return
        val alarmId = intent.getIntExtra(AlarmContract.EXTRA_ALARM_ID, -1)
        if (alarmId == -1) return

        val app = SertAlarmApp.from(context)

        if (action == AlarmContract.ACTION_CANCEL_SNOOZE) {
            app.alarmScheduler.cancelSnooze(alarmId)
            app.alarmRepository.clearSnooze(alarmId)
            val nm = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
            nm.cancel(AlarmContract.NOTIF_ID_SNOOZE_BASE + alarmId)
            return
        }

        val serviceIntent = Intent().apply {
            component = ComponentName(context.packageName, AlarmContract.ALARM_SERVICE_CLASS)
            this.action = AlarmContract.ACTION_START_ALARM
            putExtra(AlarmContract.EXTRA_ALARM_ID, alarmId)
            putExtra(
                AlarmContract.EXTRA_IS_SNOOZE,
                action == AlarmContract.ACTION_SNOOZE_TRIGGER ||
                    intent.getBooleanExtra(AlarmContract.EXTRA_IS_SNOOZE, false)
            )
            putExtra(
                AlarmContract.EXTRA_IS_RESURRECT,
                action == AlarmContract.ACTION_RESURRECT_TRIGGER ||
                    intent.getBooleanExtra(AlarmContract.EXTRA_IS_RESURRECT, false)
            )
            putExtra(
                AlarmContract.EXTRA_TRIGGER_MILLIS,
                intent.getLongExtra(AlarmContract.EXTRA_TRIGGER_MILLIS, System.currentTimeMillis())
            )
        }
        ContextCompat.startForegroundService(context, serviceIntent)
    }
}
