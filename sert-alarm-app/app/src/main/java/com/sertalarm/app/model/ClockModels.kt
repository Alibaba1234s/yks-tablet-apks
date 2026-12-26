package com.sertalarm.app.model

data class TimerItem(
    val id: Int,
    val label: String,
    val totalMillis: Long,
    val remainingMillis: Long,
    val running: Boolean = false,
    val endElapsedMillis: Long? = null,
    val endWallMillis: Long? = null
)

data class WorldClockCity(
    val zoneId: String,
    val turkishName: String,
    val country: String
)
