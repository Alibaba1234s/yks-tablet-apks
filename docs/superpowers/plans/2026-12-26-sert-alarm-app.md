# Sert Alarm Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build **Sert Alarm** (`com.sertalarm.app`), a full-featured native Android Clock & Heavy-Sleeper Math Alarm APK with 11 synthesized extreme offline sounds, a two-stage lock-screen math dismiss flow, multi-layer anti-escape enforcement, and 4 AMOLED Material 3 tabs (Alarmlar, Dünya Saati, Zamanlayıcı, Kronometre), packaged and published in `yks-tablet-apks`.

**Architecture:** Single-module Android Kotlin + Jetpack Compose (`Material 3`) project in `sert-alarm-app/` with zero GMS dependencies. All state persists via atomic JSON writes in Device-Encrypted storage (`createDeviceProtectedStorageContext().filesDir`) for Direct Boot survival. Exact alarms use `AlarmManager.setAlarmClock()` firing `AlarmService` (foreground `mediaPlayback`, forced `STREAM_ALARM` volume lock, `LoudnessEnhancer`, continuous vibration, `SYSTEM_ALERT_WINDOW` return watchdog, and `onTaskRemoved()` resurrection) and a locked `AlarmRingingActivity` isolated in its own task.

**Tech Stack:** Kotlin 1.9.25, AGP 8.5.2, Gradle 8.8, Jetpack Compose BOM 2024.09.03 (Compiler 1.5.15), Material 3 + Material Icons Extended, AndroidX Activity/Core/Lifecycle, Python 3 + `ffmpeg` (offline OGG DSP sound synthesis), JUnit 4 + `org.json:json:20240303` (JVM unit tests).

**Spec:** [`docs/superpowers/specs/2026-12-26-math-alarm-app-design.md`](../specs/2026-12-26-math-alarm-app-design.md)

## Global Constraints

- `minSdk = 24`, `compileSdk = 35`, `targetSdk = 35`, JDK 17, zero Google Play Services (GMS) dependencies (must run on Huawei MatePad 11.5 HarmonyOS and Tecno Spark 10 Pro Android 13).
- Gradle repositories MUST prioritize `google()` and `https://maven-central.storage-download.googleapis.com/maven2/` (avoid `repo1.maven.org` HTTP 429 rate limits).
- Application ID and namespace: `com.sertalarm.app`, launcher name: `Sert Alarm`, directory: `sert-alarm-app/`.
- All user-facing copy is in clear Turkish; all clock/countdown/timer/stopwatch digits use `fontFeatureSettings = "tnum"`.
- Stage 1 ringing screen has exactly 2 primary action buttons: **Left RED (`#DC2626`) `"5 Dakika Ertele"`** (or `"X Dakika Ertele"`, math-free) and **Right GREEN (`#16A34A`) `"İşlemi Çöz"`**.
- Stage 2 math screen hides snooze and blocks all keys/navigation until all questions (default `2`) are solved; math questions MUST ONLY use `+` and `-` (NEVER `×` or `÷`), `2` or `3` digits, strictly positive integer subtraction results (`a - b >= 10`).
- Snooze and early snooze cancellation NEVER ask math; tapping `MainActivity` while actively ringing MUST redirect straight to `AlarmRingingActivity` preserving Stage 2.
- Release APK uses v2 + v3 signing (`keystore/yks-release.jks`), R8 code & resource shrinking, verified by `apksigner verify`, published to `apk/Sert-Alarm-v1.0.apk`, `docs/apk/Sert-Alarm-v1.0.apk`, `docs/index.html`, and `README.md`.

## Review Focus

1. **Subtraction sign & triviality edge cases:** `a - b` in 2-digit, 3-digit, or mixed modes must never produce negative numbers, `0`, or `< 10` (keypad has no minus key), and must never generate `×` or `÷` across 1,000+ randomized iterations. *(Pinned in Task 1: `MathProblemGeneratorTest`)*
2. **Midnight & same-minute weekly repeat rollover:** Scheduling an alarm at `23:59` for `00:01` or toggling a repeating alarm whose time today just passed by 1 second must schedule the exact next valid day without firing in the past or skipping a day. *(Pinned in Task 1: `AlarmTimeCalculatorTest`)*
3. **Direct Boot custom audio fallback:** When the phone reboots overnight into locked FBE mode (`isUserUnlocked == false`) and an alarm uses a user-selected `content://` SAF URI, audio resolution must automatically fall back to bundled `sound_ambulance` without throwing `SecurityException`. *(Pinned in Task 2: `AlarmSoundCatalogTest`)*
4. **Stage-2 anti-bypass across process kill / activity recreate:** If `AlarmService` or `AlarmRingingActivity` is killed from Recents after tapping `"İşlemi Çöz"` (and solving 1 of 2 questions), resurrecting the session from `active_session.json` must restore `SOLVING` stage with the remaining question count and MUST NOT revert to `RINGING` (which would expose `"5 Dakika Ertele"`). *(Pinned in Task 4: `AlarmSessionStateMachineTest`)*
5. **Corrupt/truncated JSON resilience:** A power loss mid-write leaving a truncated JSON file on disk must never crash `BootReceiver` or lose previously committed alarms (atomic temp-file + `renameTo` write and safe parse fallback). *(Pinned in Task 3: `DeviceProtectedStoreTest`)*

---

## File Structure Map

```text
sert-alarm-app/
├── settings.gradle.kts
├── build.gradle.kts
├── gradle.properties
├── scripts/generate_sounds.py
└── app/
    ├── build.gradle.kts
    ├── proguard-rules.pro
    └── src/
        ├── main/
        │   ├── AndroidManifest.xml
        │   ├── res/
        │   │   ├── raw/sound_*.ogg (12 files)
        │   │   ├── drawable/ic_launcher_foreground.xml, ic_launcher_background.xml
        │   │   ├── mipmap-anydpi-v26/ic_launcher.xml, ic_launcher_round.xml
        │   │   └── values/strings.xml, themes.xml
        │   └── java/com/sertalarm/app/
        │       ├── SertAlarmApp.kt
        │       ├── MainActivity.kt
        │       ├── model/{AlarmModels.kt, ClockModels.kt}
        │       ├── domain/{MathProblemGenerator.kt, AlarmTimeCalculator.kt, AlarmQueuePolicy.kt, AlarmSessionStateMachine.kt}
        │       ├── audio/{AlarmSoundCatalog.kt, SoundPreviewPlayer.kt}
        │       ├── data/{JsonCodec.kt, DeviceProtectedStore.kt, AlarmRepository.kt, WorldCityCatalog.kt, WorldClockRepository.kt, TimerRepository.kt, SettingsRepository.kt}
        │       ├── scheduler/{AlarmScheduler.kt, TimerScheduler.kt}
        │       ├── receiver/{AlarmReceiver.kt, BootReceiver.kt, TimerReceiver.kt}
        │       ├── service/{AlarmService.kt, TimerService.kt}
        │       ├── util/PermissionHelper.kt
        │       └── ui/
        │           ├── theme/{Color.kt, Type.kt, Theme.kt}
        │           ├── navigation/MainShell.kt
        │           ├── alarms/{AlarmsTab.kt, AlarmEditorSheet.kt, SoundPickerSheet.kt}
        │           ├── worldclock/WorldClockTab.kt
        │           ├── timer/TimerTab.kt
        │           ├── stopwatch/StopwatchTab.kt
        │           ├── settings/SettingsSheet.kt
        │           └── ringing/{AlarmRingingActivity.kt, AlarmRingingScreen.kt, TimerRingingActivity.kt}
        └── test/java/com/sertalarm/app/
            ├── domain/{MathProblemGeneratorTest.kt, AlarmTimeCalculatorTest.kt, AlarmQueuePolicyTest.kt, AlarmSessionStateMachineTest.kt}
            ├── audio/AlarmSoundCatalogTest.kt
            ├── data/{JsonCodecTest.kt, DeviceProtectedStoreTest.kt, AlarmRepositoryTest.kt}
            └── ui/ClockFormattingTest.kt
```

---

### Task 1: Project Scaffolding, Domain Models & Core Pure-Kotlin Engines

**Files:**
- Create: `sert-alarm-app/settings.gradle.kts`, `sert-alarm-app/build.gradle.kts`, `sert-alarm-app/gradle.properties`
- Create: `sert-alarm-app/app/build.gradle.kts`, `sert-alarm-app/app/proguard-rules.pro`
- Create: `sert-alarm-app/app/src/main/AndroidManifest.xml` (minimal base manifest, expanded in Tasks 3–5)
- Create: `sert-alarm-app/app/src/main/res/values/strings.xml`, `sert-alarm-app/app/src/main/res/values/themes.xml`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/model/AlarmModels.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/model/ClockModels.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/domain/MathProblemGenerator.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/domain/AlarmTimeCalculator.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/domain/AlarmQueuePolicy.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/data/JsonCodec.kt`
- Test: `sert-alarm-app/app/src/test/java/com/sertalarm/app/domain/MathProblemGeneratorTest.kt`
- Test: `sert-alarm-app/app/src/test/java/com/sertalarm/app/domain/AlarmTimeCalculatorTest.kt`
- Test: `sert-alarm-app/app/src/test/java/com/sertalarm/app/domain/AlarmQueuePolicyTest.kt`
- Test: `sert-alarm-app/app/src/test/java/com/sertalarm/app/data/JsonCodecTest.kt`

**Interfaces:**
- Consumes: JDK 17, `java.time.*`, `org.json.*`.
- Produces:
  - `enum class MathOperationMode { MIXED, ADD_ONLY, SUB_ONLY }`
  - `enum class MathDigitMode { MIXED_2_3, TWO_DIGIT, THREE_DIGIT }`
  - `enum class VibrationPattern { CONTINUOUS_HEAVY, PULSE, SOS }`
  - `enum class RingingStage { RINGING, SOLVING }`
  - `data class MathProblem(val left: Int, val right: Int, val isAddition: Boolean, val answer: Int, val expression: String)`
  - `data class AlarmItem(val id: Int, val hour: Int, val minute: Int, val enabled: Boolean, val repeatDays: Set<Int>, val label: String, val soundId: String, val customSoundUri: String?, val volumePercent: Int, val loudnessBoostDb: Int, val gradualRampSeconds: Int, val vibrate: Boolean, val vibrationPattern: VibrationPattern, val mathQuestionCount: Int, val mathOperationMode: MathOperationMode, val mathDigitMode: MathDigitMode, val snoozeMinutes: Int, val snoozedUntilMillis: Long?)` (ISO weekday ints `1..7`, Mon=1..Sun=7; defaults: `volumePercent = 100`, `loudnessBoostDb = 10`, `gradualRampSeconds = 0`, `vibrate = true`, `mathQuestionCount = 2`, `mathOperationMode = MIXED`, `mathDigitMode = MIXED_2_3`, `snoozeMinutes = 5`, `soundId = "ambulance"`).
  - `data class ActiveRingingSession(val alarmId: Int, val triggerMillis: Long, val resolvedSoundId: String, val stage: RingingStage, val totalQuestions: Int, val solvedQuestions: Int, val currentProblem: MathProblem?, val isTestMode: Boolean, val isSnoozeTrigger: Boolean, val queuedAlarmIds: List<Int>)`
  - `data class AppSettings(val darkTheme: Boolean, val defaultSoundId: String, val defaultLoudnessBoostDb: Int, val timerSoundId: String, val autoSilenceMinutes: Int, val lastRandomSoundId: String?)`
  - `data class TimerItem(val id: Int, val label: String, val totalMillis: Long, val remainingMillis: Long, val running: Boolean, val endElapsedMillis: Long?, val endWallMillis: Long?)`
  - `data class WorldClockCity(val zoneId: String, val turkishName: String, val country: String)`
  - `object MathProblemGenerator { fun generateBatch(count: Int, opMode: MathOperationMode, digitMode: MathDigitMode, random: Random = Random.Default): List<MathProblem> }`
  - `object AlarmTimeCalculator { fun nextTriggerMillis(alarm: AlarmItem, now: ZonedDateTime): Long; fun formatCountdownTurkish(triggerMillis: Long, nowMillis: Long): String }`
  - `object AlarmQueuePolicy { fun onIncomingAlarm(active: ActiveRingingSession, incomingAlarmId: Int, incomingTriggerMillis: Long): ActiveRingingSession; fun onActiveSolved(active: ActiveRingingSession): List<Int>; fun onActiveSnoozed(active: ActiveRingingSession): Pair<Int?, List<Int>> }`
  - `object JsonCodec` with `encodeAlarms`/`decodeAlarms`, `encodeSession`/`decodeSession`, `encodeTimers`/`decodeTimers`, `encodeSettings`/`decodeSettings`, `encodeZoneIds`/`decodeZoneIds`.

- [ ] **Step 1: Scaffold Gradle project and minimal Android module**

Create `sert-alarm-app/settings.gradle.kts`, `build.gradle.kts`, `gradle.properties`, `app/build.gradle.kts`, `app/proguard-rules.pro`, `app/src/main/AndroidManifest.xml`, `strings.xml`, `themes.xml`.
Configure `app/build.gradle.kts` with AGP 8.5.2, Kotlin 1.9.25, `compileSdk = 35`, `minSdk = 24`, `targetSdk = 35`, `compose = true`, `kotlinCompilerExtensionVersion = "1.5.15"`, `compose-bom:2024.09.03`, `material3`, `material-icons-extended`, `activity-compose:1.9.2`, `core-ktx:1.13.1`, `lifecycle-runtime-ktx:2.8.6`, `testImplementation("junit:junit:4.13.2")`, `testImplementation("org.json:json:20240303")`, and the release signing config (`../../keystore/yks-release.jks`, v2+v3 signing, R8 shrinking). Add `local.properties` pointing to `sdk.dir=/opt/android-sdk` (gitignored).

- [ ] **Step 2: Create `AlarmModels.kt` and `ClockModels.kt`**

Define the exact data classes and enums listed in `Interfaces` above with spec defaults (`mathQuestionCount = 2`, `snoozeMinutes = 5`, `volumePercent = 100`, `loudnessBoostDb = 10`, `autoSilenceMinutes = 30`).

- [ ] **Step 3: Write failing unit tests for Math Generator, Time Calculator, Queue Policy, and JSON Codec**

Create `MathProblemGeneratorTest.kt`, `AlarmTimeCalculatorTest.kt`, `AlarmQueuePolicyTest.kt`, `JsonCodecTest.kt`:
- `MathProblemGeneratorTest`:
  - `neverGeneratesMultiplicationOrDivisionAcross1000Problems`: loops all `(opMode, digitMode)` pairs × 150 problems; asserts `expression` contains only `+` or `-`, never `*`, `×`, `/`, `÷`.
  - `subtractionAlwaysPositiveAtLeast10`: asserts `left > right`, `answer == left - right`, `answer >= 10`.
  - `digitBoundsStrictlyRespected`: `TWO_DIGIT` operands in `10..99`, `THREE_DIGIT` operands in `100..999`, `MIXED_2_3` operands in `10..999` with mix occurring.
  - `consecutiveQuestionsInBatchAreDistinct`: `generateBatch(5, MIXED, MIXED_2_3)` yields no identical adjacent expressions.
- `AlarmTimeCalculatorTest`:
  - `oneShotFutureTodaySchedulesToday` and `oneShotPastTodaySchedulesTomorrow` (including `23:59` -> `00:01` midnight rollover).
  - `weeklyRepeatPassedByOneSecondSchedulesNextMatchingDay` (e.g., Mon `07:00:01` with repeat `{Mon, Wed}` -> Wed `07:00:00`).
  - `weeklyRepeatSingleDayPassedTodaySchedulesNextWeek`.
  - `formatCountdownTurkishFormatsDaysHoursMinutes`.
- `AlarmQueuePolicyTest`:
  - `incomingDistinctAlarmIsQueuedWithoutDuplication` and `sameMinuteCoalescingDoesNotDuplicateSameAlarm`.
  - `onActiveSolvedAutoSkipsAllQueuedAlarms` (returns skipped IDs for `"uyanık olduğunuz için atlandı"` notification).
  - `onActiveSnoozedDequeuesNextBackupAlarm` (returns next alarm ID + remaining queue).
- `JsonCodecTest`:
  - Round-trip tests for `AlarmItem` list, `ActiveRingingSession` (with `SOLVING` stage & `MathProblem`), `TimerItem` list, `AppSettings`, and world clock zone IDs; plus malformed JSON returns empty/default without throwing.

- [ ] **Step 4: Run tests to confirm they fail before implementation**

Run: `gradle -p /home/antigravity/Alibaba1234s/yks-tablet-apks/sert-alarm-app :app:testDebugUnitTest`
Expected: Compilation FAIL (missing `MathProblemGenerator`, `AlarmTimeCalculator`, `AlarmQueuePolicy`, `JsonCodec`).

- [ ] **Step 5: Implement `MathProblemGenerator`, `AlarmTimeCalculator`, `AlarmQueuePolicy`, and `JsonCodec`**

Implement each focused file cleanly:
- `MathProblemGenerator`: for `SUB_ONLY` (or `-` branch in `MIXED`), pick bounds from `digitMode` and guarantee `left - right >= 10` (for `TWO_DIGIT`: `right in 10..89`, `left in (right + 10)..99`; for `THREE_DIGIT`: `right in 100..989`, `left in (right + 10)..999`; for `MIXED_2_3`: pick two numbers in `12..99` or `100..999`, swap if needed, re-roll if `left - right < 10`).
- `AlarmTimeCalculator`: uses `ZonedDateTime.withSecond(0).withNano(0)` and checks `candidate.isAfter(now)`; loops up to 8 days for `repeatDays`.
- `AlarmQueuePolicy`: pure deterministic functions over `ActiveRingingSession`.
- `JsonCodec`: pure `org.json.JSONObject`/`JSONArray` codec with safe `runCatching` decoding fallback.

- [ ] **Step 6: Run unit tests to verify all pass**

Run: `gradle -p /home/antigravity/Alibaba1234s/yks-tablet-apks/sert-alarm-app :app:testDebugUnitTest`
Expected: `BUILD SUCCESSFUL` with all tests passing.

- [ ] **Step 7: Commit Task 1**

```bash
git add sert-alarm-app/
git commit -m "feat(sert-alarm): scaffold Compose app and core math/scheduling/codec engines"
```

---

### Task 2: Extreme Offline Sound Pack Generator & Audio Resource Catalog

**Files:**
- Create: `sert-alarm-app/scripts/generate_sounds.py`
- Create: `sert-alarm-app/app/src/main/res/raw/sound_ambulance.ogg` (+ 10 extreme sounds + `sound_timer_chime.ogg`, 12 total)
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/audio/AlarmSoundCatalog.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/audio/SoundPreviewPlayer.kt`
- Test: `sert-alarm-app/app/src/test/java/com/sertalarm/app/audio/AlarmSoundCatalogTest.kt`

**Interfaces:**
- Consumes: `R.raw.sound_*` resources.
- Produces:
  - `data class AlarmSoundOption(val id: String, val titleTr: String, val subtitleTr: String, val intensityLevel: Int, val emoji: String, val rawResName: String)`
  - `object AlarmSoundCatalog`:
    - `const val RANDOM_ID = "random_extreme"`
    - `const val CUSTOM_ID = "custom_uri"`
    - `const val DEFAULT_ALARM_SOUND_ID = "ambulance"`
    - `const val DEFAULT_TIMER_SOUND_ID = "timer_chime"`
    - `val extremeSounds: List<AlarmSoundOption>` (11 items)
    - `val timerDefaultSound: AlarmSoundOption`
    - `fun findById(id: String): AlarmSoundOption?`
    - `fun pickRandomExtreme(lastId: String?, random: Random = Random.Default): AlarmSoundOption`
    - `fun resolvePlaybackTarget(soundId: String, customUri: String?, isUserUnlocked: Boolean, lastRandomId: String?, random: Random = Random.Default): ResolvedAudioTarget`
  - `sealed class ResolvedAudioTarget { data class RawSound(val option: AlarmSoundOption) : ResolvedAudioTarget(); data class CustomUri(val uriString: String, val fallback: AlarmSoundOption) : ResolvedAudioTarget() }`
  - `class SoundPreviewPlayer(context: Context)` with `fun playPreview(soundId: String, customUri: String?, loudnessBoostDb: Int, onStopped: () -> Unit)` and `fun stop()`.

- [ ] **Step 1: Write failing unit tests in `AlarmSoundCatalogTest.kt`**

Test assertions:
- `containsAll11ExtremeSoundsWithUniqueIdsAndRawNames`: checks size == 11, includes `"ambulance"`, `"alien"`, `"air_raid"`, `"fire_alarm"`, `"police"`, `"submarine"`, `"eas_alert"`, `"airhorn"`, `"twin_bell"`, `"sonic_pulse"`, `"factory_klaxon"`.
- `pickRandomExtremeNeverRepeatsLastSound`: runs 100 trials passing previous picked ID, asserts `picked.id != lastId`.
- `directBootFallsBackFromCustomUriToAmbulance`: `resolvePlaybackTarget(CUSTOM_ID, "content://...", isUserUnlocked = false, ...)` returns `ResolvedAudioTarget.RawSound(ambulance)`.
- `unlockedCustomUriResolvesWithAmbulanceFallback`: `isUserUnlocked = true` returns `ResolvedAudioTarget.CustomUri("content://...", ambulance)`.
- `unknownSoundIdFallsBackToAmbulance`.

- [ ] **Step 2: Run test to confirm failure**

Run: `gradle -p /home/antigravity/Alibaba1234s/yks-tablet-apks/sert-alarm-app :app:testDebugUnitTest --tests "*AlarmSoundCatalogTest"`
Expected: Compilation FAIL (`AlarmSoundCatalog` not defined).

- [ ] **Step 3: Install `ffmpeg` (if missing) and write `sert-alarm-app/scripts/generate_sounds.py`**

Synthesize all 12 distinct, seamless-looping 44.1 kHz mono waveforms in pure Python (`math`, `wave`, `array`, `subprocess` calling `ffmpeg -y -i ... -c:a libvorbis -q:a 3` for ~80–96 kbps OGG) with psychoacoustic layering (harmonics in 1–4 kHz human sensitivity peak, tanh soft saturation + brickwall limiter at `-0.3 dBFS`, crossfaded loop boundaries so looping never clicks):
1. `sound_ambulance.ogg` (4.0s): Sharp TR/EU two-tone Hi-Lo (`660 Hz / 880 Hz` rich odd-harmonic brassy siren) alternating with urgent rising Wail sweep.
2. `sound_alien.ogg` (4.8s): Menacing War-of-the-Worlds sub-brass warhorn (`85–115 Hz` sawtooth growl) layered with eerie FM sci-fi alien laser/UFO sweep (`1400–3600 Hz`).
3. `sound_air_raid.ogg` (6.0s): Rising/falling nuclear bunker siren (`380 Hz <-> 1250 Hz` dual detuned sawtooth turbine).
4. `sound_fire_alarm.ogg` (3.2s): Rapid metallic struck fire-bell (`2400/3100/4300 Hz` inharmonic partials) + piercing `3150 Hz` smoke-detector T3 pulse.
5. `sound_police.ogg` (4.0s): Fast Yelp (`600–1600 Hz` at 3.5 Hz) + rapid Phaser bursts.
6. `sound_submarine.ogg` (3.6s): Aggressive metallic "AHOOGA" dive klaxon (`260 -> 580 -> 240 Hz` harsh square/saw resonance).
7. `sound_eas_alert.ogg` (4.0s): Authentic-style Emergency Alert System dual-tone shock (`853 Hz + 960 Hz` full-amplitude dissonance bursts).
8. `sound_airhorn.ogg` (3.2s): Triple stadium airhorn blasts (`380/480/585 Hz` detuned brassy chord with punchy attack).
9. `sound_twin_bell.ogg` (3.0s): Ultra-loud mechanical twin-bell alarm clock hammer hits (`22 Hz` clapper strikes exciting high metallic bell harmonics).
10. `sound_sonic_pulse.ogg` (3.0s): Sharp alternating high-sensitivity `2800 Hz / 3650 Hz` staccato wake pulses.
11. `sound_factory_klaxon.ogg` (3.6s): Industrial evacuation horn (`310 Hz` + `620 Hz` + `930 Hz` gritty distorted buzzer pulses).
12. `sound_timer_chime.ogg` (3.0s): Clean, bright harmonic bell arpeggio (`C6-E6-G6`) for study/Pomodoro timers.

Run the script and verify all 12 `.ogg` files exist, total size `< 3.0 MB`, and `ffprobe` confirms valid Vorbis streams.

- [ ] **Step 4: Implement `AlarmSoundCatalog.kt` and `SoundPreviewPlayer.kt`**

`AlarmSoundCatalog` maps IDs to raw resource names (and provides a `rawResId(context, option)` lookup or `when` table so R8 resource shrinking keeps all 12 `R.raw.sound_*` files — CRITICAL: use an explicit `when (option.id)` returning `R.raw.sound_*` instead of reflection `getIdentifier()` so `isShrinkResources = true` never strips them!).
`SoundPreviewPlayer` plays preview audio on `AudioAttributes.USAGE_ALARM` with optional `LoudnessEnhancer` and clean release.

- [ ] **Step 5: Run unit tests & verify all 12 OGG files**

Run: `gradle -p /home/antigravity/Alibaba1234s/yks-tablet-apks/sert-alarm-app :app:testDebugUnitTest --tests "*AlarmSoundCatalogTest"` and `ls -lh sert-alarm-app/app/src/main/res/raw/`
Expected: PASS and 12 non-empty `.ogg` files.

- [ ] **Step 6: Commit Task 2**

```bash
git add sert-alarm-app/scripts/generate_sounds.py sert-alarm-app/app/src/main/res/raw/ sert-alarm-app/app/src/main/java/com/sertalarm/app/audio/ sert-alarm-app/app/src/test/java/com/sertalarm/app/audio/
git commit -m "feat(sert-alarm): generate 11 extreme offline alarm sounds + timer chime and audio catalog"
```

---

### Task 3: Direct-Boot Persistence Store, Repositories, Exact Schedulers & System Receivers

**Files:**
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/data/DeviceProtectedStore.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/data/AlarmRepository.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/data/WorldClockRepository.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/data/TimerRepository.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/data/SettingsRepository.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/scheduler/AlarmScheduler.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/scheduler/TimerScheduler.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/receiver/AlarmReceiver.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/receiver/BootReceiver.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/receiver/TimerReceiver.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/util/PermissionHelper.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/SertAlarmApp.kt`
- Modify: `sert-alarm-app/app/src/main/AndroidManifest.xml` (declare permissions, `SertAlarmApp`, Direct Boot receivers)
- Test: `sert-alarm-app/app/src/test/java/com/sertalarm/app/data/DeviceProtectedStoreTest.kt`
- Test: `sert-alarm-app/app/src/test/java/com/sertalarm/app/data/AlarmRepositoryTest.kt`

**Interfaces:**
- Consumes: Task 1 models & `JsonCodec` & `AlarmTimeCalculator`, Task 2 `AlarmSoundCatalog`.
- Produces:
  - `class DeviceProtectedStore(private val baseDir: File)` with `fun readText(name: String): String?` and `fun writeTextAtomic(name: String, content: String)` (writes to `<name>.tmp`, fsyncs, renames to `<name>`).
  - `class AlarmRepository(store: DeviceProtectedStore)` exposing `val alarms: StateFlow<List<AlarmItem>>`, `val activeSession: StateFlow<ActiveRingingSession?>`, plus `upsertAlarm(...)`, `deleteAlarm(id)`, `toggleAlarm(id, enabled)`, `setSnooze(id, untilMillis)`, `clearSnooze(id)`, `saveActiveSession(session)`, `clearActiveSession()`, `nextId(): Int`.
  - `class WorldClockRepository(store: DeviceProtectedStore)` exposing `val selectedZoneIds: StateFlow<List<String>>`, `addZone(zoneId)`, `removeZone(zoneId)`.
  - `class TimerRepository(store: DeviceProtectedStore)` exposing `val timers: StateFlow<List<TimerItem>>`, `addTimer(label, totalMillis)`, `updateTimer(timer)`, `deleteTimer(id)`.
  - `class SettingsRepository(store: DeviceProtectedStore)` exposing `val settings: StateFlow<AppSettings>`, `update(transform: (AppSettings) -> AppSettings)`.
  - `class AlarmScheduler(context: Context)` with `scheduleAlarm(alarm, now)`, `scheduleSnooze(alarm, snoozeUntilMillis)`, `scheduleResurrection(alarmId, delayMillis = 2000L)`, `cancelAlarm(alarmId)`, `cancelSnooze(alarmId)`, `rescheduleAll(alarms)`.
  - `class TimerScheduler(context: Context)` with `scheduleTimer(timer)`, `cancelTimer(timerId)`, `rescheduleAll(timers)`.
  - `object PermissionHelper` with `data class PermissionHealth(val notificationsGranted: Boolean, val fullScreenIntentGranted: Boolean, val exactAlarmGranted: Boolean, val overlayGranted: Boolean, val batteryOptimizationIgnored: Boolean)` and intent-launcher helpers for all 5 permissions.
  - `class SertAlarmApp : Application()` holding singleton repositories (strictly initialized on `createDeviceProtectedStorageContext()` — never touching CE storage during Direct Boot!).

- [ ] **Step 1: Write failing unit tests in `DeviceProtectedStoreTest.kt` and `AlarmRepositoryTest.kt`**

Tests:
- `DeviceProtectedStoreTest`:
  - `atomicWriteReplacesTargetAndLeavesNoStaleTempFile`
  - `corruptedJsonFileDoesNotThrowAndRepositoryRecoversCleanly` (Review Focus #5)
- `AlarmRepositoryTest`:
  - `upsertToggleDeletePersistAcrossReload`
  - `earlyCancelSnoozeClearsSnoozeWithoutAffectingRepeatSchedule`
  - `activeSessionPersistsStage2SolvingAcrossReload` (verifies `SOLVING`, `solvedQuestions = 1`, `currentProblem` survive reload).

- [ ] **Step 2: Run tests to verify failure**

Run: `gradle -p /home/antigravity/Alibaba1234s/yks-tablet-apks/sert-alarm-app :app:testDebugUnitTest --tests "*DeviceProtectedStoreTest" --tests "*AlarmRepositoryTest"`
Expected: Compilation FAIL.

- [ ] **Step 3: Implement `DeviceProtectedStore`, all 4 Repositories, `AlarmScheduler`, `TimerScheduler`, `PermissionHelper`, `SertAlarmApp`, and Receivers**

Key implementation details pinned by spec:
- `AlarmScheduler` uses `AlarmManager.setAlarmClock(AlarmClockInfo(triggerMillis, showIntent), triggerPendingIntent)` with distinct request codes: `alarm.id` (regular), `100_000 + alarm.id` (snooze), `200_000 + alarm.id` (resurrection watchdog).
- `AlarmReceiver` handles regular trigger, snooze trigger, resurrection trigger, and math-free `ACTION_CANCEL_SNOOZE` (from snooze notification).
- `BootReceiver` (`android:directBootAware="true"`) handles `LOCKED_BOOT_COMPLETED`, `BOOT_COMPLETED`, `TIME_SET`, `TIMEZONE_CHANGED`, `MY_PACKAGE_REPLACED` — reschedules all enabled alarms, pending snoozes, running timers, AND restarts `AlarmService` if an unresolved `active_session.json` exists!
- `AndroidManifest.xml` declares: `SCHEDULE_EXACT_ALARM`, `USE_EXACT_ALARM`, `USE_FULL_SCREEN_INTENT`, `SYSTEM_ALERT_WINDOW`, `POST_NOTIFICATIONS`, `FOREGROUND_SERVICE`, `FOREGROUND_SERVICE_MEDIA_PLAYBACK`, `WAKE_LOCK`, `VIBRATE`, `RECEIVE_BOOT_COMPLETED`, `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS`, `DISABLE_KEYGUARD`.

- [ ] **Step 4: Run unit tests to verify all pass**

Run: `gradle -p /home/antigravity/Alibaba1234s/yks-tablet-apks/sert-alarm-app :app:testDebugUnitTest`
Expected: `BUILD SUCCESSFUL`.

- [ ] **Step 5: Commit Task 3**

```bash
git add sert-alarm-app/app/src/
git commit -m "feat(sert-alarm): add Direct-Boot persistence, exact alarm/timer schedulers, and receivers"
```

---

### Task 4: Unstoppable Foreground Audio Services & Two-Stage Locked Ringing Activities

**Files:**
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/domain/AlarmSessionStateMachine.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/service/AlarmService.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/service/TimerService.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/ui/ringing/AlarmRingingActivity.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/ui/ringing/AlarmRingingScreen.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/ui/ringing/TimerRingingActivity.kt`
- Modify: `sert-alarm-app/app/src/main/AndroidManifest.xml` (register `AlarmService`, `TimerService`, `AlarmRingingActivity`, `TimerRingingActivity` with `directBootAware="true"`, `excludeFromRecents="true"`, separate `taskAffinity`)
- Test: `sert-alarm-app/app/src/test/java/com/sertalarm/app/domain/AlarmSessionStateMachineTest.kt`

**Interfaces:**
- Consumes: Task 1–3 models, `MathProblemGenerator`, `AlarmQueuePolicy`, `AlarmSoundCatalog`, `AlarmRepository`, `AlarmScheduler`, `TimerRepository`, `TimerScheduler`, `SettingsRepository`.
- Produces:
  - `object AlarmSessionStateMachine`:
    - `fun startSession(alarm: AlarmItem, triggerMillis: Long, resolvedSoundId: String, isTestMode: Boolean, isSnoozeTrigger: Boolean): ActiveRingingSession`
    - `fun enterSolvingStage(session: ActiveRingingSession, alarm: AlarmItem, random: Random = Random.Default): ActiveRingingSession`
    - `sealed class AnswerResult { data class Wrong(val session: ActiveRingingSession) : AnswerResult(); data class NextQuestion(val session: ActiveRingingSession) : AnswerResult(); data class Completed(val skippedQueuedAlarmIds: List<Int>) : AnswerResult() }`
    - `fun submitAnswer(session: ActiveRingingSession, alarm: AlarmItem, userInput: String, random: Random = Random.Default): AnswerResult`
    - `fun canSnooze(session: ActiveRingingSession): Boolean` (`session.stage == RingingStage.RINGING`)
    - `fun canAbortWithoutMath(session: ActiveRingingSession): Boolean` (`session.isTestMode`)
    - `fun computeExtendedDeadlineMillis(nowMillis: Long, currentDeadlineMillis: Long, extensionMillis: Long = 5 * 60_000L): Long`
  - `AlarmService` companion intent actions: `ACTION_START_ALARM`, `ACTION_SNOOZE`, `ACTION_ENTER_SOLVING`, `ACTION_SOLVED`, `ACTION_ABORT_TEST`, `ACTION_USER_TYPING_HEARTBEAT`, plus `AlarmService.isRingingActive: Boolean` and `AlarmRingingActivity.isForegroundVisible: Boolean`.
  - `TimerService` companion intent actions: `ACTION_TIMER_EXPIRED`, `ACTION_STOP_TIMERS`, `ACTION_ADD_ONE_MINUTE`.

- [ ] **Step 1: Write failing unit tests in `AlarmSessionStateMachineTest.kt`**

Tests:
- `stage1AllowsSnoozeAndTransitionsToStage2WithFirstMathProblem`
- `stage2ForbidsSnoozeAndPreservesProgressAfterReload` (Review Focus #4: entering `SOLVING`, answering Q1 correctly -> `solvedQuestions == 1`, `canSnooze == false`, never reverts to `RINGING`).
- `wrongAnswerKeepsCurrentProblemAndDoesNotComplete`
- `solvingFinalQuestionCompletesAndReturnsSkippedQueuedIds`
- `abortWithoutMathAllowedOnlyInTestMode` (asserts `false` for real alarms, `true` for `isTestMode = true`).
- `typingHeartbeatExtendsSafetyTimeoutBy5Minutes`.

- [ ] **Step 2: Run test to verify failure**

Run: `gradle -p /home/antigravity/Alibaba1234s/yks-tablet-apks/sert-alarm-app :app:testDebugUnitTest --tests "*AlarmSessionStateMachineTest"`
Expected: Compilation FAIL.

- [ ] **Step 3: Implement `AlarmSessionStateMachine`, `AlarmService`, `TimerService`, `AlarmRingingActivity`, `AlarmRingingScreen`, and `TimerRingingActivity`**

Critical behavior pinned by spec:
- `AlarmService`:
  - Foreground notification channel `sert_alarm_critical` (`IMPORTANCE_HIGH`, `CATEGORY_ALARM`, `setFullScreenIntent`, `setOngoing(true)`).
  - Saves pre-alarm `STREAM_ALARM` volume, forces target percentage (default 100%) immediately (or ramps linearly if `gradualRampSeconds > 0`), attaches `ContentObserver` on `Settings.System.CONTENT_URI` + 500ms coroutine watchdog to snap volume back up on any volume-down attempt, attaches `LoudnessEnhancer` (+0/+5/+10/+15 dB wrapped in `runCatching`).
  - Continuous `Vibrator` waveform (`CONTINUOUS_HEAVY`, `PULSE`, `SOS`) using `AudioAttributes.USAGE_ALARM`.
  - Dynamic `ACTION_SCREEN_OFF` receiver wakes screen via `WakeLock` (`ACQUIRE_CAUSES_WAKEUP`) and brings `AlarmRingingActivity` back.
  - 1-second visibility watchdog: while `isRingingActive && !AlarmRingingActivity.isForegroundVisible`, if `Settings.canDrawOverlays(this)` launches `AlarmRingingActivity` directly AND refreshes full-screen notification.
  - `onTaskRemoved()`: if `isRingingActive`, schedules 2-second resurrection via `AlarmScheduler.scheduleResurrection(...)`.
  - Auto-silence safety timeout (`settings.autoSilenceMinutes`, extended by +5 min on `ACTION_USER_TYPING_HEARTBEAT`): on expiry, posts `"Kaçırılan Alarm"` notification, restores volume, reschedules repeating alarm (disables one-shot), stops service.
  - On `ACTION_SNOOZE`: stops audio/vibration, restores volume, schedules exact snooze alarm, posts ongoing snooze notification with math-free `"İptal Et"` action (`AlarmReceiver.ACTION_CANCEL_SNOOZE`), handles queued backup alarm per `AlarmQueuePolicy`.
- `AlarmRingingActivity` & `AlarmRingingScreen`:
  - `setShowWhenLocked(true)`, `setTurnScreenOn(true)`, `FLAG_KEEP_SCREEN_ON`, immersive sticky hiding status + nav bars.
  - `OnBackPressedCallback(true)` swallows Back; `dispatchKeyEvent` swallows `KEYCODE_BACK`, `KEYCODE_VOLUME_UP`, `KEYCODE_VOLUME_DOWN`, `KEYCODE_VOLUME_MUTE`, `KEYCODE_CAMERA`, `KEYCODE_HEADSETHOOK`, `KEYCODE_MEDIA_*`, `KEYCODE_MENU`, `KEYCODE_SEARCH`.
  - **Stage 1 UI:** Pulsing red/amber concentric glow rings, huge tabular clock, alarm label, playing sound pill, and at bottom two bold side-by-side buttons: **Left RED (`#DC2626`) `"${snoozeMinutes} Dakika Ertele"`** and **Right GREEN (`#16A34A`) `"İşlemi Çöz"`**.
  - **Stage 2 UI:** Snooze button completely removed; animated step dots (`Soru X / Y`), high-contrast equation card (`342 - 178 = ?`), entered answer display with shake-on-wrong animation & `"Yanlış! Tekrar dene"`, big tactile `3×4` keypad (`1–9`, `Sil`, `0`, `Onayla` green). Every tap sends `ACTION_USER_TYPING_HEARTBEAT`. On final correct answer, displays brief green `"Günaydın! Alarm Kapatıldı"` banner then finishes cleanly.
  - Only when `session.isTestMode == true`, show subtle top-right `"Testi Bitir"` chip.
- `TimerService` & `TimerRingingActivity`:
  - Plays `settings.timerSoundId` (default `sound_timer_chime.ogg`) at device's current alarm volume (no volume lock, no `LoudnessEnhancer` forcing).
  - If a Math Alarm is currently ringing (`AlarmService.isRingingActive`), posts a silent `"Zamanlayıcı Bitti"` notification without interrupting the math alarm.
  - Otherwise, if screen is locked/off, opens `TimerRingingActivity` aggregating all expired timers with big `"Durdur"` and `"+1 Dakika"` buttons; if unlocked, posts heads-up notification with `"Durdur"` / `"+1 dk"` actions.

- [ ] **Step 4: Run unit tests & verify debug compilation**

Run: `gradle -p /home/antigravity/Alibaba1234s/yks-tablet-apks/sert-alarm-app :app:testDebugUnitTest :app:compileDebugKotlin`
Expected: `BUILD SUCCESSFUL`.

- [ ] **Step 5: Commit Task 4**

```bash
git add sert-alarm-app/app/src/
git commit -m "feat(sert-alarm): implement unstoppable foreground services and 2-stage locked math ringing UI"
```

---

### Task 5: AMOLED Material 3 Theme, Adaptive Navigation Shell, Alarms Tab, Editor, Sound Picker & Settings

**Files:**
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/ui/theme/Color.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/ui/theme/Type.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/ui/theme/Theme.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/MainActivity.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/ui/navigation/MainShell.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/ui/alarms/AlarmsTab.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/ui/alarms/AlarmEditorSheet.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/ui/alarms/SoundPickerSheet.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/ui/settings/SettingsSheet.kt`
- Modify: `sert-alarm-app/app/src/main/AndroidManifest.xml` (register `MainActivity` as `MAIN/LAUNCHER`)

**Interfaces:**
- Consumes: Task 1–4 repositories, `AlarmScheduler`, `AlarmSoundCatalog`, `SoundPreviewPlayer`, `PermissionHelper`, `AlarmService`.
- Produces:
  - `SertAlarmTheme(darkTheme: Boolean, content: @Composable () -> Unit)` and semantic color tokens (`ObsidianBg`, `CardSurface`, `AmberAccent`, `SnoozeRed`, `SolveGreen`, `CyanAccent`, `TabularClockStyle`).
  - `MainShell` with slot callbacks / tabs for `AlarmsTab`, `WorldClockTab`, `TimerTab`, `StopwatchTab` (Tasks 6 fills the last 3 tabs; temporary clean placeholder composables replaced in Task 6).
  - `MainActivity`: checks `AlarmService.isRingingActive` (and unresolved `activeSession`) in `onCreate` & `onResume` and immediately launches `AlarmRingingActivity` so tapping the launcher icon can never bypass an active alarm.

- [ ] **Step 1: Implement Theme (`Color.kt`, `Type.kt`, `Theme.kt`)**

Exact spec palette (`#07090F`, `#111622`, `#1A2233`, `#263147`, `#FF9F1C`, `#DC2626`, `#16A34A`, `#38BDF8`) + clean Light theme alternative + tabular numeric typography styles.

- [ ] **Step 2: Implement `SoundPickerSheet.kt` and `AlarmEditorSheet.kt`**

- `SoundPickerSheet`: lists `Rastgele Şiddetli Ses` hero option, all 11 built-in extreme sounds with emoji, Turkish name, intensity pills (`⚡⚡⚡ MAKSİMUM`), live animated Play/Stop preview via `SoundPreviewPlayer`, and `"Cihazdan Ses / MP3 Seç"` button launching `ActivityResultContracts.OpenDocument()` (`audio/*`) with `takePersistableUriPermission`.
- `AlarmEditorSheet`: 24h smooth scrollable hour/minute selector, quick repeat chips (`Tek Sefer`, `Her Gün`, `Hafta İçi`, `Hafta Sonu` + `Pzt..Paz`), label input, sound selector row, volume slider (50–100%, default 100%), Loudness Boost chips (`Kapalı / +5 dB / +10 dB / +15 dB`), gradual ramp (`Kapalı / 15 sn / 30 sn`), vibration switch + pattern chips, Math card (`Soru Sayısı 1–5 [2]`, `Karışık (+/-) / Sadece + / Sadece -`, `2-3 Bas. Karışık / 2 Basamaklı / 3 Basamaklı` — zero multiplication/division options!), Snooze duration chips (`3 / 5 / 10 / 15 dk`).

- [ ] **Step 3: Implement `AlarmsTab.kt`, `SettingsSheet.kt`, `MainShell.kt`, and `MainActivity.kt`**

- `AlarmsTab`: Hero live digital clock + `"Sıradaki alarm: ..."` countdown + quick-nap chips (`+15 dk`, `+30 dk`, `+45 dk`) + collapsible 5-item Permission & Battery Health banner (with Tecno HiOS / Huawei HarmonyOS tip) + glowing tactile alarm cards (toggle, edit, `"Test Et"` triggering real `AlarmService` with `isTestMode = true`, math-free `"Ertelemeyi İptal Et"` badge when snoozed, delete with Undo snackbar) + Floating Action Button `+`.
- `SettingsSheet`: Theme toggle, default extreme alarm sound & default `+dB` boost, timer default sound (`Temiz Melodi` or any extreme sound), auto-silence safety limit (`15 / 30 / 60 dk / Süresiz`), 5-item permission diagnostics panel with direct settings launch buttons.
- `MainShell`: `BoxWithConstraints` switching between `NavigationBar` (`< 600dp`, Tecno Spark 10 Pro) and `NavigationRail` (`>= 600dp`, MatePad 11.5), full edge-to-edge display-cutout insets.
- `MainActivity`: `enableEdgeToEdge()`, active-ringing redirect guard in `onCreate`/`onResume`.

- [ ] **Step 4: Compile and run unit tests**

Run: `gradle -p /home/antigravity/Alibaba1234s/yks-tablet-apks/sert-alarm-app :app:compileDebugKotlin :app:testDebugUnitTest`
Expected: `BUILD SUCCESSFUL`.

- [ ] **Step 5: Commit Task 5**

```bash
git add sert-alarm-app/app/src/
git commit -m "feat(sert-alarm): build AMOLED Material 3 UI, alarms tab, sound picker, and settings"
```

---

### Task 6: World Clock, Multi-Timer, Precision Stopwatch Tabs & Adaptive App Icon

**Files:**
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/data/WorldCityCatalog.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/ui/worldclock/WorldClockTab.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/ui/timer/TimerTab.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/ui/stopwatch/StopwatchTab.kt`
- Create: `sert-alarm-app/app/src/main/java/com/sertalarm/app/ui/ClockFormatters.kt`
- Modify: `sert-alarm-app/app/src/main/java/com/sertalarm/app/ui/navigation/MainShell.kt` (wire all 4 real tabs)
- Create: `sert-alarm-app/app/src/main/res/drawable/ic_launcher_background.xml`
- Create: `sert-alarm-app/app/src/main/res/drawable/ic_launcher_foreground.xml`
- Create: `sert-alarm-app/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml`
- Create: `sert-alarm-app/app/src/main/res/mipmap-anydpi-v26/ic_launcher_round.xml`
- Test: `sert-alarm-app/app/src/test/java/com/sertalarm/app/ui/ClockFormattingTest.kt`

**Interfaces:**
- Consumes: Task 3 `WorldClockRepository`, `TimerRepository`, `TimerScheduler`; Task 5 theme & `MainShell`.
- Produces:
  - `object WorldCityCatalog { val cities: List<WorldClockCity> }` (45+ offline cities with Turkish names & IANA `ZoneId`s).
  - `object ClockFormatters`:
    - `fun formatStopwatch(elapsedMillis: Long): String` (`MM:SS.cc` or `HH:MM:SS.cc`)
    - `fun formatTimerRemaining(remainingMillis: Long): String` (`MM:SS` or `HH:MM:SS`)
    - `fun formatWorldClockDeltaTurkish(localZone: ZoneId, targetZone: ZoneId, instant: Instant): String` (e.g., `"Bugün · +6 sa"`, `"Dün · -7 sa"`, `"Yarın · +8 sa"`).
    - `fun findFastestAndSlowestLapIndices(lapSplitsMillis: List<Long>): Pair<Int?, Int?>` (returns `null, null` when `< 2` laps).

- [ ] **Step 1: Write failing unit tests in `ClockFormattingTest.kt`**

Tests:
- `formatStopwatchFormatsCentisecondsAndHours`
- `formatTimerRemainingFormatsMinutesAndHours`
- `formatWorldClockDeltaShowsDayAndHourOffset` (checks `Europe/Istanbul` vs `Asia/Tokyo` and `America/New_York`)
- `fastestAndSlowestLapIndicesIdentifiedOnlyWith2OrMoreLaps`.

- [ ] **Step 2: Run test to confirm failure**

Run: `gradle -p /home/antigravity/Alibaba1234s/yks-tablet-apks/sert-alarm-app :app:testDebugUnitTest --tests "*ClockFormattingTest"`
Expected: Compilation FAIL.

- [ ] **Step 3: Implement `ClockFormatters`, `WorldCityCatalog`, `WorldClockTab`, `TimerTab`, `StopwatchTab`, wire `MainShell`, and create Adaptive Launcher Icon**

- `WorldClockTab`: Live local time hero card (`Türkiye`), add-city searchable bottom sheet over 45+ offline cities, clean city cards showing live tabular time, day/hour offset, and remove button.
- `TimerTab`: Quick preset chips (`1 dk`, `5 dk`, `10 dk`, `25 dk`, `45 dk`, `135 dk`), custom `Saat / Dakika / Saniye` + label creator, list/grid of concurrent timers with animated Compose `Canvas` circular progress rings, Start / Pause / `+1 dk` / Reset / Delete backed by `TimerRepository` + `TimerScheduler`.
- `StopwatchTab`: `SystemClock.elapsedRealtime()` drift-free engine surviving background/recomposition, large tabular readout (`00:00.00`), Start / Pause / Tur / Sıfırla buttons, scrollable lap table with green badge on fastest lap and red badge on slowest lap.
- Adaptive icon: Deep `#07090F` obsidian background with sharp vector glowing amber/crimson shock alarm bell + subtle lightning accent.

- [ ] **Step 4: Run unit tests & verify debug APK compiles**

Run: `gradle -p /home/antigravity/Alibaba1234s/yks-tablet-apks/sert-alarm-app :app:testDebugUnitTest :app:assembleDebug`
Expected: `BUILD SUCCESSFUL`.

- [ ] **Step 5: Commit Task 6**

```bash
git add sert-alarm-app/app/src/
git commit -m "feat(sert-alarm): add world clock, multi-timer, stopwatch tabs and adaptive app icon"
```

---

### Task 7: Signed Release APK Build, Verification & Repository Distribution Update

**Files:**
- Modify: `docs/index.html` (add Sert Alarm v1.0 download card + Tecno/Huawei permission tip)
- Modify: `README.md` (document App #3: Sert Alarm v1.0)
- Create: `apk/Sert-Alarm-v1.0.apk` (signed release APK)
- Create: `docs/apk/Sert-Alarm-v1.0.apk` (copy for GitHub Pages direct download)

**Interfaces:**
- Consumes: Completed `sert-alarm-app/` from Tasks 1–6 and `/opt/android-sdk/build-tools/35.0.0/apksigner` + `aapt2`.
- Produces: Verified v2+v3 signed R8-shrunk release APK distributed in `apk/` and `docs/apk/`.

- [ ] **Step 1: Ensure local signing keystore exists (gitignored)**

Check `keystore/yks-release.jks`; if absent (since `keystore/` is in `.gitignore`), generate it with `keytool` matching `yks-ozetler-app/app/build.gradle.kts` (`alias=yksrelease`, `RSA 2048`, `validity=10000`, `storepass=yksrelease2026`). Verify `git status` confirms `keystore/` remains ignored.

- [ ] **Step 2: Run full unit test suite and build release APK**

Run: `gradle -p /home/antigravity/Alibaba1234s/yks-tablet-apks/sert-alarm-app :app:testDebugUnitTest :app:assembleRelease`
Expected: `BUILD SUCCESSFUL`, output at `sert-alarm-app/app/build/outputs/apk/release/app-release.apk`.

- [ ] **Step 3: Verify release APK signature, contents, permissions & zero GMS**

Run:
1. `/opt/android-sdk/build-tools/35.0.0/apksigner verify --verbose --print-certs sert-alarm-app/app/build/outputs/apk/release/app-release.apk` → Expected: `Verified using v2 scheme (APK Signature Scheme v2): true` and `v3: true`.
2. `/opt/android-sdk/build-tools/35.0.0/aapt2 dump permissions sert-alarm-app/app/build/outputs/apk/release/app-release.apk` → Expected: all required alarm/overlay/boot/notification permissions present; zero `com.google.android.gms` references.
3. `unzip -l sert-alarm-app/app/build/outputs/apk/release/app-release.apk | grep 'res/raw'` → Expected: all 12 `sound_*.ogg` files preserved despite `isShrinkResources = true`!
4. Check final APK size (`ls -lh`).

- [ ] **Step 4: Publish APK to `apk/` and `docs/apk/`, update `docs/index.html` and `README.md`**

Copy signed APK to `apk/Sert-Alarm-v1.0.apk` and `docs/apk/Sert-Alarm-v1.0.apk`. Add a sleek amber/crimson `⏰ Sert Alarm v1.0` download card at the top of `docs/index.html` showing the exact APK size and summary of features, and add Section 3 (`Sert Alarm v1.0`) to `README.md`.

- [ ] **Step 5: Final verification & commit**

Run `git status`, verify no keystore or build artifacts are staged, and commit:
```bash
git add apk/Sert-Alarm-v1.0.apk docs/apk/Sert-Alarm-v1.0.apk docs/index.html README.md
git commit -m "release(sert-alarm v1.0): publish signed release APK and update download hub"
```
