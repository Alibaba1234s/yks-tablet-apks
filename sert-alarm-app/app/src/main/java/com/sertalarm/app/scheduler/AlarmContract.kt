package com.sertalarm.app.scheduler

object AlarmContract {
    const val ACTION_ALARM_TRIGGER = "com.sertalarm.app.ACTION_ALARM_TRIGGER"
    const val ACTION_SNOOZE_TRIGGER = "com.sertalarm.app.ACTION_SNOOZE_TRIGGER"
    const val ACTION_RESURRECT_TRIGGER = "com.sertalarm.app.ACTION_RESURRECT_TRIGGER"
    const val ACTION_CANCEL_SNOOZE = "com.sertalarm.app.ACTION_CANCEL_SNOOZE"

    const val ACTION_START_ALARM = "com.sertalarm.app.service.ACTION_START_ALARM"
    const val ACTION_SNOOZE = "com.sertalarm.app.service.ACTION_SNOOZE"
    const val ACTION_ENTER_SOLVING = "com.sertalarm.app.service.ACTION_ENTER_SOLVING"
    const val ACTION_SOLVED = "com.sertalarm.app.service.ACTION_SOLVED"
    const val ACTION_ABORT_TEST = "com.sertalarm.app.service.ACTION_ABORT_TEST"
    const val ACTION_USER_TYPING_HEARTBEAT = "com.sertalarm.app.service.ACTION_USER_TYPING_HEARTBEAT"

    const val ACTION_TIMER_TRIGGER = "com.sertalarm.app.ACTION_TIMER_TRIGGER"
    const val ACTION_TIMER_EXPIRED = "com.sertalarm.app.service.ACTION_TIMER_EXPIRED"
    const val ACTION_STOP_TIMERS = "com.sertalarm.app.service.ACTION_STOP_TIMERS"
    const val ACTION_ADD_ONE_MINUTE = "com.sertalarm.app.service.ACTION_ADD_ONE_MINUTE"

    const val EXTRA_ALARM_ID = "extra_alarm_id"
    const val EXTRA_IS_SNOOZE = "extra_is_snooze"
    const val EXTRA_IS_TEST_MODE = "extra_is_test_mode"
    const val EXTRA_IS_RESURRECT = "extra_is_resurrect"
    const val EXTRA_TRIGGER_MILLIS = "extra_trigger_millis"
    const val EXTRA_TIMER_ID = "extra_timer_id"

    const val CHANNEL_ALARM_CRITICAL = "sert_alarm_critical_v1"
    const val CHANNEL_ALARM_INFO = "sert_alarm_info_v1"
    const val CHANNEL_TIMER_RINGING = "sert_timer_ringing_v1"

    const val NOTIF_ID_ALARM_RINGING = 1001
    const val NOTIF_ID_TIMER_RINGING = 1002
    const val NOTIF_ID_SNOOZE_BASE = 2000
    const val NOTIF_ID_INFO_BASE = 3000

    const val ALARM_SERVICE_CLASS = "com.sertalarm.app.service.AlarmService"
    const val TIMER_SERVICE_CLASS = "com.sertalarm.app.service.TimerService"
    const val MAIN_ACTIVITY_CLASS = "com.sertalarm.app.MainActivity"
}
