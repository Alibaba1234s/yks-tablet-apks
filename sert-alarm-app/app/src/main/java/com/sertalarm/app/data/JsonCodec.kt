package com.sertalarm.app.data

import com.sertalarm.app.model.ActiveRingingSession
import com.sertalarm.app.model.AlarmItem
import com.sertalarm.app.model.AppSettings
import com.sertalarm.app.model.MathDigitMode
import com.sertalarm.app.model.MathOperationMode
import com.sertalarm.app.model.MathProblem
import com.sertalarm.app.model.RingingStage
import com.sertalarm.app.model.TimerItem
import com.sertalarm.app.model.VibrationPattern
import org.json.JSONArray
import org.json.JSONObject

object JsonCodec {

    fun encodeAlarms(alarms: List<AlarmItem>): String {
        val arr = JSONArray()
        for (a in alarms) {
            val obj = JSONObject()
            obj.put("id", a.id)
            obj.put("hour", a.hour)
            obj.put("minute", a.minute)
            obj.put("enabled", a.enabled)
            obj.put("repeatDays", JSONArray(a.repeatDays.sorted()))
            obj.put("label", a.label)
            obj.put("soundId", a.soundId)
            if (a.customSoundUri != null) obj.put("customSoundUri", a.customSoundUri)
            obj.put("volumePercent", a.volumePercent)
            obj.put("loudnessBoostDb", a.loudnessBoostDb)
            obj.put("gradualRampSeconds", a.gradualRampSeconds)
            obj.put("vibrate", a.vibrate)
            obj.put("vibrationPattern", a.vibrationPattern.name)
            obj.put("mathQuestionCount", a.mathQuestionCount)
            obj.put("mathOperationMode", a.mathOperationMode.name)
            obj.put("mathDigitMode", a.mathDigitMode.name)
            obj.put("snoozeMinutes", a.snoozeMinutes)
            if (a.snoozedUntilMillis != null) obj.put("snoozedUntilMillis", a.snoozedUntilMillis)
            arr.put(obj)
        }
        return arr.toString()
    }

    fun decodeAlarms(json: String): List<AlarmItem> = runCatching {
        val arr = JSONArray(json)
        buildList(arr.length()) {
            for (i in 0 until arr.length()) {
                val obj = arr.getJSONObject(i)
                val daysArr = obj.optJSONArray("repeatDays")
                val days = buildSet {
                    if (daysArr != null) {
                        for (j in 0 until daysArr.length()) {
                            val d = daysArr.optInt(j, -1)
                            if (d in 1..7) add(d)
                        }
                    }
                }
                add(
                    AlarmItem(
                        id = obj.getInt("id"),
                        hour = obj.getInt("hour").coerceIn(0, 23),
                        minute = obj.getInt("minute").coerceIn(0, 59),
                        enabled = obj.optBoolean("enabled", true),
                        repeatDays = days,
                        label = obj.optString("label", ""),
                        soundId = obj.optString("soundId", "ambulance"),
                        customSoundUri = obj.optNullableString("customSoundUri"),
                        volumePercent = obj.optInt("volumePercent", 100).coerceIn(50, 100),
                        loudnessBoostDb = obj.optInt("loudnessBoostDb", 10).coerceIn(0, 15),
                        gradualRampSeconds = obj.optInt("gradualRampSeconds", 0).coerceAtLeast(0),
                        vibrate = obj.optBoolean("vibrate", true),
                        vibrationPattern = enumOrDefault(obj.optString("vibrationPattern"), VibrationPattern.CONTINUOUS_HEAVY),
                        mathQuestionCount = obj.optInt("mathQuestionCount", 2).coerceIn(1, 5),
                        mathOperationMode = enumOrDefault(obj.optString("mathOperationMode"), MathOperationMode.MIXED),
                        mathDigitMode = enumOrDefault(obj.optString("mathDigitMode"), MathDigitMode.MIXED_2_3),
                        snoozeMinutes = obj.optInt("snoozeMinutes", 5).coerceIn(1, 60),
                        snoozedUntilMillis = if (obj.has("snoozedUntilMillis") && !obj.isNull("snoozedUntilMillis")) {
                            obj.getLong("snoozedUntilMillis")
                        } else null
                    )
                )
            }
        }
    }.getOrDefault(emptyList())

    fun encodeSession(session: ActiveRingingSession): String {
        val obj = JSONObject()
        obj.put("alarmId", session.alarmId)
        obj.put("triggerMillis", session.triggerMillis)
        obj.put("resolvedSoundId", session.resolvedSoundId)
        obj.put("stage", session.stage.name)
        obj.put("totalQuestions", session.totalQuestions)
        obj.put("solvedQuestions", session.solvedQuestions)
        session.currentProblem?.let { p ->
            val pObj = JSONObject()
            pObj.put("left", p.left)
            pObj.put("right", p.right)
            pObj.put("isAddition", p.isAddition)
            pObj.put("answer", p.answer)
            pObj.put("expression", p.expression)
            obj.put("currentProblem", pObj)
        }
        obj.put("isTestMode", session.isTestMode)
        obj.put("isSnoozeTrigger", session.isSnoozeTrigger)
        obj.put("queuedAlarmIds", JSONArray(session.queuedAlarmIds))
        obj.put("coalescedAlarmIds", JSONArray(session.coalescedAlarmIds))
        return obj.toString()
    }

    fun decodeSession(json: String): ActiveRingingSession? = runCatching {
        val obj = JSONObject(json)
        val problemObj = obj.optJSONObject("currentProblem")
        val problem = problemObj?.let {
            MathProblem(
                left = it.getInt("left"),
                right = it.getInt("right"),
                isAddition = it.getBoolean("isAddition"),
                answer = it.getInt("answer"),
                expression = it.getString("expression")
            )
        }
        val qArr = obj.optJSONArray("queuedAlarmIds")
        val queued = buildList {
            if (qArr != null) {
                for (i in 0 until qArr.length()) {
                    add(qArr.getInt(i))
                }
            }
        }
        val cArr = obj.optJSONArray("coalescedAlarmIds")
        val coalesced = buildList {
            if (cArr != null) {
                for (i in 0 until cArr.length()) {
                    add(cArr.getInt(i))
                }
            }
        }
        ActiveRingingSession(
            alarmId = obj.getInt("alarmId"),
            triggerMillis = obj.getLong("triggerMillis"),
            resolvedSoundId = obj.optString("resolvedSoundId", "ambulance"),
            stage = enumOrDefault(obj.optString("stage"), RingingStage.RINGING),
            totalQuestions = obj.optInt("totalQuestions", 2).coerceIn(1, 5),
            solvedQuestions = obj.optInt("solvedQuestions", 0).coerceAtLeast(0),
            currentProblem = problem,
            isTestMode = obj.optBoolean("isTestMode", false),
            isSnoozeTrigger = obj.optBoolean("isSnoozeTrigger", false),
            queuedAlarmIds = queued,
            coalescedAlarmIds = coalesced
        )
    }.getOrNull()

    fun encodeTimers(timers: List<TimerItem>): String {
        val arr = JSONArray()
        for (t in timers) {
            val obj = JSONObject()
            obj.put("id", t.id)
            obj.put("label", t.label)
            obj.put("totalMillis", t.totalMillis)
            obj.put("remainingMillis", t.remainingMillis)
            obj.put("running", t.running)
            if (t.endElapsedMillis != null) obj.put("endElapsedMillis", t.endElapsedMillis)
            if (t.endWallMillis != null) obj.put("endWallMillis", t.endWallMillis)
            arr.put(obj)
        }
        return arr.toString()
    }

    fun decodeTimers(json: String): List<TimerItem> = runCatching {
        val arr = JSONArray(json)
        buildList(arr.length()) {
            for (i in 0 until arr.length()) {
                val obj = arr.getJSONObject(i)
                add(
                    TimerItem(
                        id = obj.getInt("id"),
                        label = obj.optString("label", ""),
                        totalMillis = obj.getLong("totalMillis").coerceAtLeast(1000L),
                        remainingMillis = obj.getLong("remainingMillis").coerceAtLeast(0L),
                        running = obj.optBoolean("running", false),
                        endElapsedMillis = if (obj.has("endElapsedMillis") && !obj.isNull("endElapsedMillis")) {
                            obj.getLong("endElapsedMillis")
                        } else null,
                        endWallMillis = if (obj.has("endWallMillis") && !obj.isNull("endWallMillis")) {
                            obj.getLong("endWallMillis")
                        } else null
                    )
                )
            }
        }
    }.getOrDefault(emptyList())

    fun encodeSettings(settings: AppSettings): String {
        val obj = JSONObject()
        obj.put("darkTheme", settings.darkTheme)
        obj.put("defaultSoundId", settings.defaultSoundId)
        obj.put("defaultLoudnessBoostDb", settings.defaultLoudnessBoostDb)
        obj.put("timerSoundId", settings.timerSoundId)
        obj.put("autoSilenceMinutes", settings.autoSilenceMinutes)
        if (settings.lastRandomSoundId != null) obj.put("lastRandomSoundId", settings.lastRandomSoundId)
        return obj.toString()
    }

    fun decodeSettings(json: String): AppSettings = runCatching {
        val obj = JSONObject(json)
        AppSettings(
            darkTheme = obj.optBoolean("darkTheme", true),
            defaultSoundId = obj.optString("defaultSoundId", "ambulance"),
            defaultLoudnessBoostDb = obj.optInt("defaultLoudnessBoostDb", 10).coerceIn(0, 15),
            timerSoundId = obj.optString("timerSoundId", "timer_chime"),
            autoSilenceMinutes = obj.optInt("autoSilenceMinutes", 30).coerceAtLeast(0),
            lastRandomSoundId = obj.optNullableString("lastRandomSoundId")
        )
    }.getOrDefault(AppSettings())

    fun encodeZoneIds(zoneIds: List<String>): String = JSONArray(zoneIds).toString()

    fun decodeZoneIds(json: String): List<String> = runCatching {
        val arr = JSONArray(json)
        buildList(arr.length()) {
            for (i in 0 until arr.length()) {
                val z = arr.optString(i, "")
                if (z.isNotBlank()) add(z)
            }
        }
    }.getOrDefault(emptyList())

    private fun JSONObject.optNullableString(key: String): String? {
        if (!has(key) || isNull(key)) return null
        val s = optString(key, "")
        return s.ifEmpty { null }
    }

    private inline fun <reified T : Enum<T>> enumOrDefault(name: String?, default: T): T {
        if (name.isNullOrBlank()) return default
        return runCatching { enumValueOf<T>(name) }.getOrDefault(default)
    }
}
