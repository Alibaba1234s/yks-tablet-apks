# YKS Tablet & Telefon Uygulamaları (Huawei MatePad 11.5 & Tecno Spark 10 Pro)

Hem **Huawei MatePad 11.5** (HarmonyOS / GMS'siz tablet) hem de **Tecno Spark 10 Pro** (6.8" 1080×2460 FHD+ delikli ekranlı Android telefon) için uyumlu **2 ayrı imzalı Android APK**:

## 1. YKS Programım v1.1 (`YKS-Programim-v1.1.apk` · `com.yksprogramim.app`)
- Canlı [`yksprogramim.ali-kenar2008.workers.dev`](https://yksprogramim.ali-kenar2008.workers.dev) (1. versiyon) sitesini tam yetkili yerel Android uygulaması olarak çalıştırır.
- E-posta/şifre ile kalıcı Firebase oturumu ve mevcut ders programınla bulut senkronizasyonu.
- Kamera/galeri soru & profil fotoğrafı yükleme, yedek dışa aktarma, bildirimler, ses, tam ekran video.
- **v1.1 Yeniliği:** Tecno Spark 10 Pro delikli ekran (`displayCutout`) koruması, sabit `textZoom=100` ve hem telefon hem tablet ekran yoğunluklarına tam uyum.

## 2. YKS Özetler — TYT + AYT v3.0 (`YKS-Ozetler-TYT-AYT-v3.0.apk` · `com.yksozet.app`)
- **29 Gerçek Tıbbi & Üniversite Kaynak Görseli (%100 Türkçe Etiketli):** Blausen Medical 3D Atlas, OpenStax Anatomy & Physiology, Campbell Biology ve Wikimedia Tıp Atlası görsellerinin tamamındaki İngilizce yazılar Türkçeye çevrildi + %350'ye kadar yakınlaştırma.
- **Büyük & Belirgin Başlıklar + Özelleştirilebilir Ayarlar (`⚙️`):**
  - **Tema Seçimi:** Tam Siyah (`#000000`) veya Saf Beyaz (`#FFFFFF`) — Android durum & gezinme çubuğu da canlı güncellenir.
  - **Başlık Rengi:** 8 hazır renk paleti + özel renk seçici (`<input type="color">`).
  - **Yazı Boyutu:** `13px – 24px` aralığında ayarlanabilir.
- **Kategorili Ağaç Menü & Çift Cihaz Uyumu:** MatePad 11.5'te sol ağaç menü + ferah okuma ekranı; Tecno Spark 10 Pro'da çekmece menü + tek sütun dokunmatik mobil düzen.
- **19 Ders (10 TYT + 9 AYT), 64 Kapsamlı Konu** · %100 çevrimdışı.
- **v3.1:** APK İmza Şeması v2 + v3 (0 uyarı), R8 kod küçültme ile çok daha hızlı kurulum.

## Kurulum Notları (Tecno Spark 10 Pro & Huawei MatePad 11.5)
- **Huawei MatePad 11.5:** Google Play Protect olmadığı için doğrudan dokunup kurabilirsin.
- **Tecno Spark 10 Pro (Android 13):** Uygulama kişisel imzalı (Play Store dışı) olduğu için Google Play Protect kurulumda `"Yükleniyor..."` aşamasında bekletebilir veya güvenlik uyarısı gösterebilir:
  1. Kurulum sırasında açık olan **VPN**'i geçici olarak kapat.
  2. Uyarı çıkarsa **"Diğer ayrıntılar → Yine de yükle"** seçeneğine dokun.
  3. `"Yükleniyor..."` çubuğu %30-35'te takılı kalırsa **Play Store → Profil → Play Protect → ⚙️ → Uygulamaları Play Protect ile tara** seçeneğini geçici kapatıp kur, kurulum bitince tekrar aç.
