# YKS Tablet & Telefon Uygulamaları (Huawei MatePad 11.5 & Tecno Spark 10 Pro)

Hem **Huawei MatePad 11.5** (HarmonyOS / GMS'siz tablet) hem de **Tecno Spark 10 Pro** (6.8" 1080×2460 FHD+ delikli ekranlı Android telefon) için uyumlu **3 ayrı imzalı Android APK**:

## 1. YKS Programım v1.1 (`YKS-Programim-v1.1.apk` · `com.yksprogramim.app`)
- Canlı [`yksprogramim.ali-kenar2008.workers.dev`](https://yksprogramim.ali-kenar2008.workers.dev) (1. versiyon) sitesini tam yetkili yerel Android uygulaması olarak çalıştırır.
- E-posta/şifre ile kalıcı Firebase oturumu ve mevcut ders programınla bulut senkronizasyonu.
- Kamera/galeri soru & profil fotoğrafı yükleme, yedek dışa aktarma, bildirimler, ses, tam ekran video.
- **v1.1 Yeniliği:** Tecno Spark 10 Pro delikli ekran (`displayCutout`) koruması, sabit `textZoom=100` ve hem telefon hem tablet ekran yoğunluklarına tam uyum.

## 2. YKS Özetler — TYT + AYT v4.2 (`YKS-Ozetler-TYT-AYT-v4.2.apk` · `com.yksozet.app2`)
- **v4.2 Yenilikleri:** Çevrimdışı Inter / Literata yazı tipleri, sade renkler, telefona sığan çıkmış konular tablosu, bölüm kısayolları ve okuma çizgisi.
- **Eski sürümle birlikte kurulur:** v4.2 yeni bir anahtarla imzalandı. "YKS Özetler Yeni" adıyla v4.1'in (`com.yksozet.app`) yanına kurulur; eski uygulamadaki okundu işaretleri ve favoriler silinmez, yeni uygulamaya otomatik taşınmaz.
- **56 Türkçe Görsel & Formül Atlası (%100 Çevrimdışı, %350 Yakınlaştırma):**
  - **8 Şekilli Geometri Formül Levhası:** Üçgenler/Öklid, Açıortay/Kenarortay/Muhteşem Üçlü, Benzerlik/Alan, Çokgenler/Özel Dörtgenler, Çember/Daire, Katı Cisimler, Doğru Analitiği, Çember Analitiği & Dönüşümler — her birinde şeklin yanında **📐 Formül Kartı**.
  - **19 Çok-Dersli Grafik & Şema Atlası:** Matematik (Parabol, Birim Çember/Trigonometri, Logaritma/Diziler, Limit/Türev, İntegral), Fizik (Hareket Grafikleri, Basınç/Kaldırma, Devre/Aynalar, Tork/Makineler, EM/Çembersel/BHH, Dalga/Modern Fizik), Kimya (Bağlar/Hâl Değişimi, VSEPR/Hibritleşme, Entalpi/Hız/Denge, Organik Harita), Coğrafya (İzohips/Yağış/Piramitler, Türkiye Projeleri & Madenler) ve Biyoloji (Menstrual Döngü, Besin Piramidi & Azot Döngüsü).
  - **29 Gerçek Tıbbi & Üniversite Kaynak Görseli (%100 Türkçe):** Blausen Medical 3D Atlas, OpenStax Anatomy & Physiology, Campbell Biology ve Wikimedia Tıp Atlası.
- **🏆 Çıkmış Konular & Sorular (2020–2026) Bölümü:**
  - 10 ders grubunda (4 TYT + 6 AYT) **93 konunun 7 yıllık (2020–2026) ÖSYM soru dağılım tablosu** + her satırdan doğrudan konu özetine tek tıkla geçiş.
  - **57 adet 2020–2026 ÖSYM kalıbında etkileşimli 5 şıklı çözümlü soru** (yıl filtresi, anlık doğru/yanlış takibi ve adım adım çözüm kutusu).
- **Derinleştirilmiş 74 Kapsamlı Konu (19 Ders: 10 TYT + 9 AYT):** Kısa özetler genişletildi; karşılaştırma tabloları, ÖSYM tuzakları ve sınav kısayolları eklendi.
- **Daha Kalın & Net Yazı Tipi + Özelleştirilebilir Ayarlar (`⚙️`):**
  - Varsayılan daha kalın gövde yazısı (**Orta 500**) + ayarlardan **Normal / Orta / Kalın** seçimi.
  - **Tema:** Tam Siyah (`#000000`) veya Saf Beyaz (`#FFFFFF`).
  - **Başlık Rengi:** 8 hazır palet + özel renk seçici (`<input type="color">`).
  - **Yazı Boyutu:** `13px – 24px`.
- **Çift Cihaz Uyumu & Hızlı Kurulum:** MatePad 11.5 (sol menü) ve Tecno Spark 10 Pro (çekmece menü + sabit ilk sütunlu kaydırılabilir tablolar), APK v2 + v3 imza (0 uyarı) ve R8 küçültme.

## 3. Sert Alarm v1.0 (`Sert-Alarm-v1.0.apk` · `com.sertalarm.app` · 1.8 MB)
- **Ağır Uyuyanlar İçin Tam Saat Uygulaması (Jetpack Compose + AMOLED Koyu Tema):** 4 sekme — **Alarmlar**, **Dünya Saati** (48 çevrimdışı şehir), **Çoklu Zamanlayıcı** (`1/5/10/25/45/135 dk` ön ayarlar + dairesel ilerleme) ve **Saliseli Kronometre** (en hızlı/yavaş tur vurgulu).
- **İki Aşamalı Kilitli Alarm Ekranı:**
  - **Aşama 1:** Kilit ekranında sol kırmızı **"5 Dakika Ertele"** (matematiksiz) ve sağ yeşil **"İşlemi Çöz"** düğmeleri.
  - **Aşama 2:** Erteleme gizlenir; varsayılan **2 adet 2–3 basamaklı toplama/çıkarma** sorusu (çarpma/bölme yok, pozitif sonuçlu) çözülmeden hiçbir tuş (Geri, Ses Kısma/Açma, yan tuşlar) aktif olmaz; *"Diğer uygulamaların üzerinde göster"* izniyle Ana Ekran'a basılsa bile ekran 1 sn içinde kendini öne getirir.
- **11 Şiddetli Çevrimdışı Alarm Sesi + Ses Güçlendirici (`+15 dB`):** Ambulans Sireni, Uzaylı İstilası (Warhorn + Lazer), Hava Saldırısı / Nükleer Siren, Yangın Alarmı, Polis Takip Sireni, Denizaltı Klaksonu, Acil Durum EAS Şok Tonu, Üçlü Stadyum Kornası, Mega Çift Çan, Sonik Şok Darbesi, Endüstriyel Fabrika Alarmı + **Rastgele Şiddetli Ses** + cihazdan MP3 seçimi.
- **Direct Boot & Güvenilirlik:** Telefon gece yeniden başlayıp PIN ekranında kalsa bile alarmlar çalar; sessiz/titreşim modunu aşan zorla %100 alarm sesi kilidi ve uygulama içi 5 maddelik izin & pil optimizasyonu teşhis paneli.

## Kurulum Notları (Tecno Spark 10 Pro & Huawei MatePad 11.5)
- **Huawei MatePad 11.5:** Google Play Protect olmadığı için doğrudan dokunup kurabilirsin.
- **Tecno Spark 10 Pro (Android 13):** Uygulama kişisel imzalı (Play Store dışı) olduğu için Google Play Protect kurulumda `"Yükleniyor..."` aşamasında bekletebilir veya güvenlik uyarısı gösterebilir:
  1. Kurulum sırasında açık olan **VPN**'i geçici olarak kapat.
  2. Uyarı çıkarsa **"Diğer ayrıntılar → Yine de yükle"** seçeneğine dokun.
  3. `"Yükleniyor..."` çubuğu %30-35'te takılı kalırsa **Play Store → Profil → Play Protect → ⚙️ → Uygulamaları Play Protect ile tara** seçeneğini geçici kapatıp kur, kurulum bitince tekrar aç.
  4. **Sert Alarm ilk açılışta:** Üstteki kırmızı izin şeridinden 5 izni (özellikle **Üzerinde Göster** ve **Pil Kısıtlamasını Kaldır**) onaylarsan alarm gece hiç kapanmaz ve Ana Ekran'a basılsa bile kendini öne getirir.
