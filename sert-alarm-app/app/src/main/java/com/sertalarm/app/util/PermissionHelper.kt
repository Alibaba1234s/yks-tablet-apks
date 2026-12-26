package com.sertalarm.app.util

import android.Manifest
import android.app.AlarmManager
import android.app.NotificationManager
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.os.PowerManager
import android.provider.Settings
import androidx.core.content.ContextCompat

data class PermissionHealth(
    val notificationsGranted: Boolean,
    val fullScreenIntentGranted: Boolean,
    val exactAlarmGranted: Boolean,
    val overlayGranted: Boolean,
    val batteryOptimizationIgnored: Boolean
) {
    val allGranted: Boolean
        get() = notificationsGranted &&
            fullScreenIntentGranted &&
            exactAlarmGranted &&
            overlayGranted &&
            batteryOptimizationIgnored

    val missingCount: Int
        get() = listOf(
            notificationsGranted,
            fullScreenIntentGranted,
            exactAlarmGranted,
            overlayGranted,
            batteryOptimizationIgnored
        ).count { !it }
}

object PermissionHelper {

    fun checkHealth(context: Context): PermissionHealth {
        val notificationsGranted = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            ContextCompat.checkSelfPermission(
                context,
                Manifest.permission.POST_NOTIFICATIONS
            ) == PackageManager.PERMISSION_GRANTED
        } else true

        val nm = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        val fullScreenIntentGranted = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.UPSIDE_DOWN_CAKE) {
            nm.canUseFullScreenIntent()
        } else true

        val am = context.getSystemService(Context.ALARM_SERVICE) as AlarmManager
        val exactAlarmGranted = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            am.canScheduleExactAlarms()
        } else true

        val overlayGranted = Settings.canDrawOverlays(context)

        val pm = context.getSystemService(Context.POWER_SERVICE) as PowerManager
        val batteryIgnored = pm.isIgnoringBatteryOptimizations(context.packageName)

        return PermissionHealth(
            notificationsGranted = notificationsGranted,
            fullScreenIntentGranted = fullScreenIntentGranted,
            exactAlarmGranted = exactAlarmGranted,
            overlayGranted = overlayGranted,
            batteryOptimizationIgnored = batteryIgnored
        )
    }

    fun exactAlarmSettingsIntent(context: Context): Intent {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM).apply {
                data = Uri.parse("package:${context.packageName}")
            }
        } else {
            appDetailsIntent(context)
        }
    }

    fun fullScreenIntentSettingsIntent(context: Context): Intent {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.UPSIDE_DOWN_CAKE) {
            Intent(Settings.ACTION_MANAGE_APP_USE_FULL_SCREEN_INTENT).apply {
                data = Uri.parse("package:${context.packageName}")
            }
        } else {
            notificationSettingsIntent(context)
        }
    }

    fun overlaySettingsIntent(context: Context): Intent {
        return Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION).apply {
            data = Uri.parse("package:${context.packageName}")
        }
    }

    fun batteryOptimizationIntent(context: Context): Intent {
        return Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS).apply {
            data = Uri.parse("package:${context.packageName}")
        }
    }

    fun notificationSettingsIntent(context: Context): Intent {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).apply {
                putExtra(Settings.EXTRA_APP_PACKAGE, context.packageName)
            }
        } else {
            appDetailsIntent(context)
        }
    }

    fun appDetailsIntent(context: Context): Intent {
        return Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS).apply {
            data = Uri.parse("package:${context.packageName}")
        }
    }

    fun safeLaunchSettings(context: Context, primaryIntent: Intent) {
        runCatching {
            context.startActivity(primaryIntent)
        }.onFailure {
            runCatching {
                context.startActivity(appDetailsIntent(context))
            }
        }
    }
}
