# Sert Alarm — Tasarım Belgesi

**Tarih:** 2026-12-26  
**Depo:** `Alibaba1234s/yks-tablet-apks` (`sert-alarm-app/`)  
**Hedef Cihazlar:** Tecno Spark 10 Pro (Android 13, 6.8" FHD+ delikli ekran) & Huawei MatePad 11.5 (HarmonyOS, GMS'siz tablet)  
**Durum:** İnceleme tamamlandı — Kullanıcı onayı bekleniyor

---

## 1. Amaç ve Neden

Kullanıcı uykusundan kolay uyanamadığı için standart telefon alarm uygulamalarından verim alamıyor. Hem günlük saat uygulamasının yerini tamamen alacak tüm standart özelliklere sahip, hem de sabah alarm çaldığında uyku sersemliğiyle kapatılmasını engelleyen **iki aşamalı matematik kilitli** ve **çok şiddetli çevrimdışı ses kütüphaneli** şık bir yerel Android alarm uygulaması gerekiyor.

---

## 2. Hedefler, Kapsam Dışı ve Başarısızlık Kriterleri

### Hedefler
- **Tam Saat Uygulaması:** 4 sekmeli eksiksiz deneyim — **Alarmlar**, **Dünya Saati**, **Zamanlayıcı**, **Kronometre**.
- **İki Aşamalı Kilitli Alarm Ekranı (Kullanıcı Kararı):**
  1. Alarm çaldığında kilit ekranının üzerinde anında açılır ve iki büyük düğme gösterir:
     - **Sol düğme (KIRMIZI):** `"5 Dakika Ertele"` — matematik sormadan 5 dakika (veya seçilen erteleme süresi) erteler.
     - **Sağ düğme (YEŞİL):** `"İşlemi Çöz"`.
  2. `"İşlemi Çöz"`e basıldığında erteleme ve diğer tüm butonlar kaybolur; **2 adet** (varsayılan) **toplama (`+`), çıkarma (`-`) veya karışık** (çarpma ve bölme kesinlikle yok) **2 veya 3 basamaklı** matematik sorusu çıkar. Tüm sorular doğru çözülmeden alarm susmaz ve hiçbir tuş aktif olmaz.
- **Ana Ekran'a Basılsa Bile Kendini Öne Getirme (Kullanıcı Kararı):** `SYSTEM_ALERT_WINDOW` ("Diğer uygulamaların üzerinde göster") izni ile kullanıcı alarm çalarken veya soru çözerken Ana Ekran'a (Home) ya da Son Uygulamalar'a bassa bile alarm ekranı 1–2 saniye içinde otomatik olarak tekrar öne gelir.
- **Şiddetli Çevrimdışı Ses Kütüphanesi (Kullanıcı Kararı):** Uzaylı istilası, ambulans sireni, hava saldırısı/nükleer siren, yangın alarmı, polis sireni, denizaltı klaksonu, acil durum EAS şok tonu, üçlü havalı korna, mega çift çan, yüksek frekanslı sonik darbe, endüstriyel fabrika alarmı + **Rastgele Şiddetli Ses** + cihazdan özel MP3/zil sesi seçimi + `LoudnessEnhancer` ses güçlendirici.
- **Güzel ve Modern UI (Kullanıcı Kararı):** AMOLED obsidian karanlık tema varsayılan, parlak kontrast vurgular, tabular rakamlar, akıcı animasyonlar, hem telefon hem tablet ekranlarına uyumlu düzen.
- **Kesintisiz Güvenilirlik:** Sessiz/titreşim/Rahatsız Etme modunu aşan `USAGE_ALARM` ses çıkışı, zorla yüksek ses kilidi, `AlarmManager.setAlarmClock()`, Direct Boot (telefon yeniden başlayıp PIN açılmadan bile çalma) + `BOOT_COMPLETED`, GMS bağımlılığı olmadan Huawei & Tecno uyumu.

### Kapsam Dışı (Non-Goals)
- Bulut senkronizasyonu, hesap/giriş sistemi, reklam, analitik veya Google Play Services (GMS) kullanımı.
- Çarpma (`×`), bölme (`÷`) veya denklemli matematik modları (kullanıcı açıkça hariç tuttu).
- Root veya Device Owner gerektiren sistem düzeyi kiosk kilitleri.
- Web/PWA sürümü (kilit ekranı ve arka plan alarm güvenilirliği nedeniyle yalnızca yerel APK).

### Başarısızlık Kriterleri (Anti-Goals)
- Kilitli ekranda, Doze modunda veya telefon yeniden başlatıldıktan sonra (kilit açılmasa bile) alarmın çalmaması.
- Alarm çalarken veya soru ekranında Geri tuşu ya da Ses Kısma tuşuyla alarmın susturulabilmesi/kapatılabilmesi.
- Matematik sorularında çarpma/bölme çıkması veya çıkarma işleminde negatif sonuç çıkması.
- Seslerin cılız/sessiz kalması veya arayüzün dağınık/amatör görünmesi.

---

## 3. Kısıtlar

- **Platform:** Android `minSdk = 24`, `compileSdk = 35`, `targetSdk = 35`, Kotlin + JDK 17.
- **GMS Yok:** Huawei MatePad 11.5 nedeniyle Google Play Services kullanılamaz.
- **Android İşletim Sistemi Güvenlik Sınırı:** Root yetkisi olmayan Android uygulamaları fiziksel **Güç (Power)** veya sistem **Ana Ekran (Home)** tuşunu donanım düzeyinde devre dışı bırakamaz; bu nedenle uygulama şu çok katmanlı korumayı uygular:
  1. Geri tuşu, ses açma/kısma/sessize alma ve tüm medya/yan tuşları yakalayıp etkisizleştirir.
  2. Tam ekran (immersive sticky) modda sistem gezinme çubuğunu gizler.
  3. Ses seviyesini `ContentObserver` + 500 ms gözetici ile sürekli hedef yüksekliğe geri çeker.
  4. `SYSTEM_ALERT_WINDOW` izniyle (Background Activity Launch muafiyeti) kullanıcı Home/Recents'e bassa dahi `AlarmService` içindeki gözetici 1 sn içinde `AlarmRingingActivity`'yi otomatik olarak öne fırlatır; Güç tuşuyla ekran kapatılırsa `ACTION_SCREEN_OFF` alıcısı ekranı tekrar uyandırır. İzin henüz verilmemişse yüksek öncelikli kesintisiz bildirim + `MainActivity` yönlendirmesi devrede kalır.
- **Pil Optimizasyonu (Tecno HiOS / Huawei HarmonyOS):** Agresif arka plan kapatıcıları aşmak için uygulama içinde eksik izinleri (Bildirim, Tam Ekran Alarm, Kesin Alarm, Diğer Uygulamaların Üzerinde Göster, Pil Optimizasyonu Muafiyeti) gösteren tek dokunuşlu yönlendirme şeridi bulunur.
- **İmzalama ve Dağıtım:** v2 + v3 imzalı, R8 ile küçültülmüş release APK (`apk/Sert-Alarm-v1.0.apk` ve `docs/apk/Sert-Alarm-v1.0.apk`), [`docs/index.html`](file:///home/antigravity/Alibaba1234s/yks-tablet-apks/docs/index.html) ve [`README.md`](file:///home/antigravity/Alibaba1234s/yks-tablet-apks/README.md) güncellenir.
- **Bağımlılık Erişimi:** VM ortamında `repo1.maven.org` hız sınırına (HTTP 429) takılabildiği için Gradle depolarında Google'ın resmi Maven Central aynası (`https://maven-central.storage-download.googleapis.com/maven2/`) ve `google()` öncelikli kullanılır.

---

## 4. Değerlendirilen Yaklaşımlar ve Seçim

1. **Saf Yerel Kotlin + Jetpack Compose + Material 3 (SEÇİLEN):**
   - Tüm 4 sekme ve kilit ekranı alarm/matematik ekranı Compose + Material 3 ile geliştirilir; arka planda yerel `AlarmManager`, `ForegroundService`, `MediaPlayer`, `LoudnessEnhancer`, `Vibrator` çalışır.
   - **Artıları:** En yüksek UI kalitesi ve animasyon akıcılığı, kilit ekranında milisaniyede açılış, telefon/tablet uyumu (`BottomBar` / `NavigationRail`), tek teknoloji yığını.
   - **Eksisi:** Klasik XML'e kıyasla ~2–3 MB daha büyük APK (~6–9 MB sesler dahil).
2. **Saf Yerel Kotlin + Klasik XML Views:** Daha küçük APK (~4–6 MB), ancak modern animasyonlu arayüz, dairesel zamanlayıcı ve dokunsal matematik tuş takımı daha zahmetli ve daha az rafine olur.
3. **Hibrit (Yerel Alarm Motoru + WebView Ana Arayüz):** Mevcut depodaki `yks-ozetler-app` kalıbına benzer, fakat kilit ekranı yine yerel olmak zorunda olduğundan iki ayrı UI sistemi oluşur ve tutarlılık/akıcılık düşer.

Kullanıcı **Yaklaşım 1 (Jetpack Compose)** seçimini onayladı.

---

## 5. Detaylı Tasarım

### 5.1 Uygulama Kimliği, Depolama ve Direct Boot *(Mühendislik Kararı)*
- **Uygulama Adı:** `Sert Alarm` *(Önerim — kullanıcı isterse değiştirebilir)*
- **Application ID / Namespace:** `com.sertalarm.app`
- **Dizin:** `sert-alarm-app/` (mevcut `yks-ozetler-app/` ve `yks-programim-app/` ile yan yana)
- **Direct Boot & Kalıcılık *(Mühendislik Kararı)*:**
  - Telefon gece kendiliğinden yeniden başlayıp PIN ekranında kalsa bile alarmların aksamadan çalması için tüm uygulama verileri (`alarms.json`, `active_session.json`, `world_clocks.json`, `timers.json`, `settings.json`) **Device-Encrypted depolamada** (`createDeviceProtectedStorageContext().filesDir`) atomik dosya yazımıyla saklanır.
  - `AlarmReceiver`, `BootReceiver`, `AlarmService`, `TimerService`, `AlarmRingingActivity` ve `TimerRingingActivity` bileşenleri `android:directBootAware="true"` olarak işaretlenir; `LOCKED_BOOT_COMPLETED`, `BOOT_COMPLETED`, `TIME_SET`, `TIMEZONE_CHANGED` ve `MY_PACKAGE_REPLACED` olaylarında tüm aktif alarmlar ve zamanlayıcılar yeniden kurulur.
  - Cihaz henüz PIN ile açılmadıysa ve alarmda özel cihaz MP3 URI'si seçiliyse (SAF erişilemez), servis otomatik olarak gömülü `sound_ambulance` yedeğini çalar.

### 5.2 Görsel Sistem ve Duyarlı Düzen
- **Renk Paleti (AMOLED Koyu — Varsayılan):**
  - Arka Plan: `#07090F` · Kart Yüzeyi: `#111622` · İkincil Yüzey: `#1A2233` · Kenarlık: `#263147`
  - Birincil Vurgu (Alarm): `#FF9F1C` (Parlak Kehribar)
  - Erteleme / Kırmızı: `#DC2626` (Basılı: `#B91C1C`)
  - İşlemi Çöz / Yeşil: `#16A34A` (Basılı: `#15803D`)
  - Zamanlayıcı / Kronometre Vurgusu: `#38BDF8` (Elektrik Camgöbeği)
  - Açık Tema seçeneği Ayarlar içinde isteğe bağlı sunulur *(Mühendislik Kararı)*.
- **Tipografi:** Tüm saat, geri sayım ve kronometre metinlerinde `fontFeatureSettings = "tnum"`.
- **Ekran Uyumu:**
  - `< 600dp` (Tecno Spark 10 Pro): Alt gezinme çubuğu (`NavigationBar`), `enableEdgeToEdge()`, delikli ekran (`displayCutout`) güvenli boşlukları.
  - `>= 600dp` (Huawei MatePad 11.5): Sol `NavigationRail` + dengeli çok sütunlu/ortalanmış düzen.

### 5.3 Sekme 1: Alarmlar
- **Üst Özet Alanı:** Büyük canlı saat, sıradaki aktif alarma kalan süre (`"Sıradaki alarm: 6 sa 42 dk sonra"`), tek tıkla hızlı şekerleme çipleri (`+15 dk`, `+30 dk`, `+45 dk`) ve Ayarlar ikonu.
- **İzin & Pil Sağlık Şeridi (5 Kontrol):** Eksik olan herhangi bir izin varsa şerit görünür ve tek tıkla ilgili Android ayarını açar:
  1. Bildirim izni (`POST_NOTIFICATIONS`, Android 13+)
  2. Tam ekran alarm izni (`USE_FULL_SCREEN_INTENT`, Android 14+)
  3. Kesin alarm izni (`SCHEDULE_EXACT_ALARM`)
  4. **Diğer uygulamaların üzerinde göster (`SYSTEM_ALERT_WINDOW` / `ACTION_MANAGE_OVERLAY_PERMISSION`)** — Home'a basılsa bile matematik ekranının otomatik geri açılması için
  5. Pil optimizasyonu muafiyeti (`ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS`) + Tecno/Huawei arka plan kilidi ipucu.
- **Alarm Kartları:** Saat (`07:00`), etiket, tekrar günleri rozetleri, matematik özeti (`2 Soru · +/- · 2-3 Bas.`), seçili şiddetli ses rozeti, ertelenmişse `"Ertelendi · 07:05"` etiketi + tek tıkla iptal, aç/kapa anahtarı, dokunarak düzenleme, **"Test Et"** ve silme (Geri Al destekli).
- **Alarm Ekleme / Düzenleme Ekranı:**
  - 24 saatlik akıcı saat/dakika seçici (`HH:MM`).
  - Tekrar seçimi: `Tek Sefer`, `Her Gün`, `Hafta İçi`, `Hafta Sonu` kısayolları + `Pzt..Paz` tekil seçim.
  - Etiket metin kutusu.
  - **Şiddetli Ses Seçici:** 11 yerleşik ekstrem ses + **Rastgele Şiddetli Ses** + **Cihazdan Ses / MP3 Seç** (`ACTION_OPEN_DOCUMENT` + `takePersistableUriPermission`). Her sesin yanında canlı **Çal / Durdur** önizleme butonu ve şiddet rozeti bulunur.
  - **Ses & Titreşim:**
    - Hedef ses seviyesi (%50–%100, varsayılan **%100**).
    - **Ses Güçlendirici (`LoudnessEnhancer`):** Kapalı / +5 dB / +10 dB *(varsayılan)* / +15 dB.
    - Kademeli yükseltme: Kapalı *(varsayılan — anında tam ses)* / 15 sn / 30 sn.
    - Titreşim: Açık *(varsayılan)* + desen (`Şiddetli Sürekli` / `Nabız` / `SOS`).
  - **Matematik Ayarları (Kullanıcı Kararı + Opsiyonel Özelleştirme):**
    - Soru sayısı: **2** *(varsayılan)*, isteğe bağlı `1–5`.
    - İşlem türü: **Karışık (`+` ve `-`)** *(varsayılan)*, **Sadece Toplama (`+`)**, **Sadece Çıkarma (`-`)**. *(Çarpma ve bölme yok.)*
    - Basamak sayısı: **2 ve 3 Basamaklı Karışık** *(varsayılan)*, **Sadece 2 Basamaklı (`10–99`)**, **Sadece 3 Basamaklı (`100–999`)**.
  - **Erteleme (Snooze) Ayarları (Kullanıcı Kararı):**
    - Erteleme süresi: **5 Dakika** *(varsayılan)*, isteğe bağlı `3 / 5 / 10 / 15 dk`.
    - Erteleme **matematik sormadan** çalışır; erteleme bildirimi veya ana ekran kartından erken iptal etmek de matematik sormaz.

### 5.4 İki Aşamalı Kilitli Alarm Ekranı (`AlarmRingingActivity`) ve Ses Servisi (`AlarmService`)
- **Tetiklenme Zinciri:**
  `AlarmManager.setAlarmClock()` → `AlarmReceiver` → `ContextCompat.startForegroundService(AlarmService)` → `AlarmService`:
  1. Aktif çalma oturumunu (`alarmId`, `stage = RINGING`, `remainingQuestions`, `snoozeUntil`, `isTestMode`) `active_session.json` dosyasına yazar.
  2. `PARTIAL_WAKE_LOCK` alır ve `NotificationCompat.CATEGORY_ALARM` + `PRIORITY_MAX` + `setFullScreenIntent(ringingPendingIntent, true)` + `setOngoing(true)` bildirimiyle `foregroundServiceType="mediaPlayback"` servisini başlatır.
  3. Mevcut `STREAM_ALARM` ses seviyesini kaydeder, hedef yüzdeye (varsayılan %100) çıkarır; `ContentObserver` + 500 ms gözetici ile ses kısma girişimlerini anında geri %100'e çeker.
  4. `MediaPlayer` (`USAGE_ALARM`, `isLooping = true`) + `LoudnessEnhancer` ile seçili sesi çalar ve `Vibrator` ile seçili desende titreştirir.
  5. `AlarmRingingActivity`'yi (`android:excludeFromRecents="true"`, ayrı `taskAffinity="com.sertalarm.app.ringing"`, `launchMode="singleInstance"`) başlatır.
- **Aşama 1 — Alarm Çalıyor Ekranı:**
  - Kilit ekranının üzerinde (`setShowWhenLocked(true)`, `setTurnScreenOn(true)`, `FLAG_KEEP_SCREEN_ON`) tam ekran immersive modda açılır.
  - Nabız gibi atan kırmızı/kehribar görsel efekt, büyük saat, alarm etiketi ve çalan ses adı gösterilir.
  - Altta yan yana **iki büyük düğme**:
    - **Sol — KIRMIZI (`#DC2626`):** `"5 Dakika Ertele"` (erteleme süresi değiştiyse `"X Dakika Ertele"`). Matematik sormadan servisi durdurur, eski ses seviyesini geri yükler, tam X dakika sonraya tek seferlik kesin erteleme alarmı kurar ve devam eden `"Ertelendi — İptal Et"` bildirimi bırakır.
    - **Sağ — YEŞİL (`#16A34A`):** `"İşlemi Çöz"`. Oturum durumunu `stage = SOLVING` olarak diske kaydeder ve anında Aşama 2'ye geçer; ses ve titreşim hiç kesilmeden devam eder.
  - Aşama 1 boyunca Geri tuşu, ses tuşları ve tüm yan donanım tuşları engellidir.
- **Aşama 2 — Kilitli Matematik Ekranı:**
  - Erteleme düğmesi **gizlenir**; ekranda yalnızca soru sayacı (`Soru 1 / 2`), işlem kartı, girilen sayı alanı ve büyük dokunsal sayısal tuş takımı (`0–9`, `Sil`, `Onayla`) aktiftir.
  - **Soru Üretim Kuralları:**
    - Yalnızca `+` ve `-` (kesinlikle `×` veya `÷` üretilmez).
    - `2 Basamaklı`: `10..99`; `3 Basamaklı`: `100..999`; `Karışık`: her iki sayı bağımsız olarak 2 veya 3 basamaklı (`12..99` veya `100..999`).
    - Çıkarma (`a - b`) için her zaman `a > b` ve `a - b >= 10` sağlanır (sonuç daima pozitif tam sayıdır).
    - Aynı oturumda ardışık sorular birbirinden farklıdır.
  - **Doğrulama Akışı:**
    - Yanlış cevapta kısa kırmızı sallanma animasyonu + `"Yanlış! Tekrar dene"` uyarısı, giriş temizlenir, siren devam eder.
    - Doğru cevapta sonraki soruya geçer; son soru doğru çözüldüğünde `"Günaydın! Alarm Kapatıldı"` onayı gösterilir, `active_session.json` temizlenir, `AlarmService` durur, eski ses seviyesi geri yüklenir, tekrarlı alarm bir sonraki güne kurulur (tek seferlikse pasif olur) ve ekran kapanır.
- **Çok Katmanlı Kaçış Koruması *(Kullanıcı Kararı + Mühendislik Kararı)*:**
  - **Tuş kilidi:** `OnBackPressedCallback` geri tuşunu yutar; `dispatchKeyEvent` / `onKeyDown` / `onKeyUp` ses açma/kısma/sessiz, geri, kamera, medya, menü ve arama tuşlarını yutar.
  - **Ana Ekran'dan (Home/Recents) otomatik geri getirme:** `AlarmService` içindeki 1 saniyelik görünürlük gözetici `AlarmRingingActivity.isVisible == false` algıladığında (`Settings.canDrawOverlays(context)` veriliyse doğrudan `startActivity`, ayrıca her durumda yüksek öncelikli `fullScreenIntent` bildirimi tazeleyerek) ekranı mevcut aşamayı (`RINGING` veya `SOLVING`) koruyarak tekrar öne fırlatır.
  - **Güç tuşuyla ekran kapatılırsa:** `AlarmService` içindeki dinamik `ACTION_SCREEN_OFF` alıcısı ekranı tekrar uyandırıp alarm ekranını öne getirir.
  - **`MainActivity` yönlendirmesi:** Alarm çalarken kullanıcı uygulama simgesine dokunursa `MainActivity` ana listeyi açmak yerine anında `AlarmRingingActivity`'ye yönlendirir (aktif alarmı listeden kapatma hilesini engeller).
  - **Son Uygulamalar'dan kaydırıp kapatma koruması (HiOS/HarmonyOS):** `AlarmService.onTaskRemoved()` tetiklenirse ve aktif oturum hâlâ çözülmemişse 2 saniye sonraya `AlarmManager` yeniden diriltme tetiği kurulur; yeniden açıldığında `active_session.json`'daki Aşama-2 durumu korunur.
  - **Güvenlik Zaman Aşımı *(Mühendislik Kararı)*:** Ayarlanan otomatik susturma süresi (`15 / 30 [varsayılan] / 60 dk`) hiçbir etkileşim olmadan dolarsa alarm durur, eski ses seviyesi geri yüklenir, `"Kaçırılan Alarm"` bildirimi bırakılır ve tekrarlı alarm bir sonraki güne kurulur. Kullanıcı Aşama 2'de sayı tuşlarken her dokunuş süreyi +5 dk uzatır (çözerken yarıda kesilmez).
  - **Test Modu Güvenliği *(Mühendislik Kararı)*:** Alarm listesinden `"Test Et"` ile açıldığında gerçek 2 aşamalı ekran çalışır, ancak yalnızca bu test oturumunda üst köşede küçük `"Testi Bitir"` butonu bulunur (gerçek çalan alarmlarda asla bulunmaz).

### 5.5 Şiddetli Çevrimdışı Ses Paketi (`res/raw/`)
Python DSP betiği (`sert-alarm-app/scripts/generate_sounds.py`) + `ffmpeg` (OGG Vorbis 44.1 kHz, mono, 80–96 kbps, RMS maksimize + `-0.3 dBFS` brickwall limiter, kusursuz döngü / seamless loop) ile üretilen **11 ekstrem alarm sesi** + **1 temiz zamanlayıcı sesi** (~2 MB toplam):

| # | Dosya | Türkçe Adı | Karakteristik |
|---|-------|-----------|---------------|
| 1 | `sound_ambulance.ogg` | Ambulans Sireni | Keskin Avrupa/TR Hi-Lo + yükselen Wail harmonikleri |
| 2 | `sound_alien.ogg` | Uzaylı İstilası | Derin titreyen Warhorn + tiz FM uzaylı lazer/UFO taraması |
| 3 | `sound_air_raid.ogg` | Hava Saldırısı / Nükleer Siren | Yükselip alçalan çok harmonikli sığınak sireni |
| 4 | `sound_fire_alarm.ogg` | Yangın Alarmı | Metalik okul/bina zili + 3.1 kHz duman dedektörü darbesi |
| 5 | `sound_police.ogg` | Polis Takip Sireni | Hızlı Yelp + Phaser takip sireni |
| 6 | `sound_submarine.ogg` | Denizaltı Klaksonu | Sert metalik "AHOOGA" dalış klaksonu |
| 7 | `sound_eas_alert.ogg` | Acil Durum (EAS) Şok Tonu | 853 Hz + 960 Hz ikili acil yayın şok tonu |
| 8 | `sound_airhorn.ogg` | Üçlü Stadyum Kornası | Arka arkaya patlayan çoklu havalı korna |
| 9 | `sound_twin_bell.ogg` | Mega Çift Çanlı Saat | Yüksek frekanslı mekanik dev çalar saat |
| 10 | `sound_sonic_pulse.ogg` | Sonik Şok Darbesi | 2.6–3.8 kHz insan kulağının en hassas bandında ritmik darbe |
| 11 | `sound_factory_klaxon.ogg` | Endüstriyel Fabrika Alarmı | Sert testere dalgalı tahliye klaksonu |
| 12 | `sound_timer_chime.ogg` | Temiz Zamanlayıcı Melodisi | Zamanlayıcılar için varsayılan net, rahatsız etmeyen çan melodisi |

Ayrıca:
- **`RANDOM_EXTREME` ("Rastgele Şiddetli Ses"):** Her çalmada 11 ekstrem ses arasından bir öncekinden farklı rastgele bir ses seçer.
- **`CUSTOM_URI` ("Cihazdan Ses / MP3 Seç"):** Kullanıcının kendi ses dosyasını seçmesini sağlar; dosya silinirse veya Direct Boot'ta erişilemezse otomatik `sound_ambulance` yedeğine geçer.

### 5.6 Sekme 2, 3, 4 (Saat Paketi)
- **Dünya Saati:** Canlı yerel saat + 40+ hazır çevrimdışı şehir kataloğundan arama ile şehir ekleme/çıkarma (`java.time.ZoneId`), gün farkı (`Bugün`/`Yarın`/`Dün`) ve saat farkı (`+6 sa`, `-7 sa`) gösterimi.
- **Zamanlayıcı *(Mühendislik Kararı)*:**
  - Çoklu eşzamanlı zamanlayıcı, hızlı ön ayarlar (`1 / 5 / 10 / 25 / 45 / 135 dk`), dairesel ilerleme halkası, Başlat/Duraklat/+1 dk/Sıfırla/Sil.
  - Arka planda `AlarmManager` + `TimerService` (ayrı hafif ön plan servisi) ile ekran kapalıyken bile kesin zamanında çalar.
  - Varsayılan olarak `sound_timer_chime.ogg` sesini cihazın mevcut alarm ses seviyesinde çalar (ses tuşu kilidi ve `LoudnessEnhancer` zorlaması yok; kullanıcı isterse Ayarlar'dan zamanlayıcı için şiddetli seslerden birini seçebilir).
  - Ekran kilitli/kapalıyken biten tüm zamanlayıcıları tek ekranda toplayan tam ekran `TimerRingingActivity` (`"Durdur"` ve `"+1 Dakika"` butonlu, matematiksiz); ekran açıkken `"Durdur"` / `"+1 dk"` aksiyonlu heads-up bildirim gösterir.
- **Kronometre:** `SystemClock.elapsedRealtime()` tabanlı saliseli (`00:00.00`) hassas sayaç, Başlat/Duraklat/Tur/Sıfırla, kaydırılabilir tur listesinde En Hızlı Tur (yeşil) ve En Yavaş Tur (kırmızı) vurgusu.

### 5.7 Ayarlar Ekranı
- Tema (`AMOLED Koyu` / `Açık Tema`)
- Yeni alarmlar için varsayılan şiddetli ses ve varsayılan ses güçlendirme (+dB)
- Zamanlayıcı varsayılan sesi (`Temiz Melodi` veya ekstrem seslerden biri)
- Güvenlik otomatik susturma süresi (`15 dk` / `30 dk` [varsayılan] / `60 dk` / `Süresiz`)
- 5 maddelik izin & pil optimizasyonu teşhis paneli (Tecno Spark 10 Pro / Huawei MatePad 11.5 hızlı rehberi dahil).

### 5.8 Çakışan Alarmlar ve Yedek Alarm Birleştirme *(Mühendislik Kararı)*
- Aktif bir alarm çalarken başka bir alarm tetiklenirse `AlarmService` içindeki FIFO kuyruğuna eklenir.
- Aktif alarm matematikle **çözülerek kapatıldığında** (kullanıcı uyanık olduğunu kanıtladı): aynı çalma penceresinde kuyrukta bekleyen çakışmış alarmlar otomatik olarak atlanır, tekrarlı olanlar bir sonraki güne planlanır ve `"07:05 alarmı uyanık olduğunuz için atlandı"` bilgi bildirimi gösterilir.
- Aktif alarm **ertelendiyse**: kuyrukta farklı bir yedek alarm varsa devreye girer; eğer erteleme alarmı ile yedek alarm aynı dakikada çakışırsa tek bir çalma oturumunda birleştirilir.
- Matematik alarmı çalarken bir zamanlayıcı biterse matematik alarmını bölmez; sessiz `"Zamanlayıcı Bitti"` bildirimi gösterir.

---

## 6. Uygulayıcıya (Builder) Bırakılan Ayrıntılar

- Paket içi dosya/sınıf ayrımı ve Compose bileşen hiyerarşisi.
- Adaptive launcher icon vektör tasarımı (AMOLED koyu zemin üzerinde parlak kehribar/kırmızı şok alarm çanı ikonu).
- Python DSP ses sentez parametrelerinin ince ayarı (her sesin birbirinden açıkça ayırt edilebilir, keskin ve yüksek algılanan ses şiddetine sahip olması koşuluyla).
- Birim testlerinin yapısı (matematik üreteci, alarm zamanlama hesaplayıcısı, çakışma/kuyruk mantığı ve JSON serileştirme testleri zorunludur).
- İmza anahtarı (`keystore/yks-release.jks`) yerel ortamda yoksa mevcut `yks-ozetler-app` yapılandırmasına uygun şekilde oluşturulması ve APK'nın `apksigner verify` ile doğrulanması.
