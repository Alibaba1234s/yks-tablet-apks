# YKS Tablet Uygulamaları — Tasarım ve Uygulama Planı

## Hedef Cihaz ve Genel Kısıtlar
- **Hedef cihaz:** Huawei MatePad 11.5 (HarmonyOS / Android tablet, Google Play Servisleri yok)
- **Min SDK:** 24 (Android 7.0+) · **Compile/Target SDK:** 35 · **GMS bağımlılığı:** Yok
- **İmzalama:** v1 + v2 imzalı release APK (`apksigner verify` ile doğrulanacak)
- **Dağıtım:** GitHub Release üzerinden iki ayrı `.apk` dosyası

---

## Uygulama 1: YKS Programım (`com.yksprogramim.app`)
- **Kaynak site:** `https://yksprogramim.ali-kenar2008.workers.dev` (v1, içinde `1` olmayan)
- **Mimari:** Tam yetkili yerel Android WebView kabuğu (Kotlin + AndroidX)
- **Kritik web özellikleri ve Android köprüleri:**
  1. **Oturum & Senkronizasyon:** Firebase E-posta/Şifre + `CookieManager` (1. & 3. parti çerezler + `flush()`), `domStorageEnabled`, `databaseEnabled`, IndexedDB.
  2. **Dosya & Görsel Yükleme:** `onShowFileChooser` — soru fotoğrafı (`/api/question-images`), profil görseli (`/api/profile-image`) ve yedek JSON içe aktarma için kamera + galeri + dosya seçici (çoklu seçim ve `accept` MIME desteği).
  3. **Dosya & Blob İndirme:** `DownloadListener` + JS köprüsü (`AndroidBridge.saveBlob`) ile `blob:` / `data:` export ve yedek dosyalarını doğrudan tabletin `Downloads` klasörüne kaydetme.
  4. **Bildirimler & Ses:** `window.Notification` polyfill'i -> yerel Android bildirim kanalı; `mediaPlaybackRequiresUserGesture = false` ile zamanlayıcı sesleri (`AudioContext`).
  5. **Paylaşım & Pano:** `navigator.share` polyfill'i -> Android paylaşım menüsü; pano desteği.
  6. **Tam Ekran & Harici Linkler:** `onShowCustomView` / `onHideCustomView` (YouTube & canvas tam ekran); YouTube ve harici çalışma linkleri için güvenli harici açma (`Intent.ACTION_VIEW`), site içi ve Firebase/Cloudflare istekleri WebView içinde kalır.
  7. **Tablet & Kalem (M-Pencil) Deneyimi:** Yatay/dikey dinamik ekran, donanım hızlandırma, `viewport-fit=cover`, geri tuşu geçmişi yönetimi, çevrimdışı durum ekranı ve tek tıkla yeniden dene.
  8. **Görsel Kimlik:** Sitenin `/icon-512.svg` mor hedef ikonu Android Adaptive Icon olarak işlenir.

---

## Uygulama 2: YKS Özetler — TYT + AYT (`com.yksozet.app`)
- **Mimari:** %100 çevrimdışı, kompakt Android Kotlin + yüksek kaliteli yerleşik web motoru (`WebViewAssetLoader`, `https://appassets.androidplatform.net/assets/`) — tablet (MatePad 11.5) için sol kenar çubuğu + sağ okuma paneli, mobilde çekmece menü.
- **Kapsam (Tüm YKS Dersleri):**
  - **TYT:** Türkçe, Matematik, Geometri, Fizik, Kimya, Biyoloji, Tarih, Coğrafya, Felsefe, Din Kültürü
  - **AYT:** Matematik, Geometri, Fizik, Kimya, Biyoloji, Türk Dili ve Edebiyatı, Tarih-1/2, Coğrafya-1/2, Felsefe Grubu (Felsefe, Psikoloji, Sosyoloji, Mantık)
- **Biyoloji & Şema Standartı:**
  - Anatomi netliğinde ama MEB lise müfredatı dilinde, yakınlaştırılabilir (pinch/modal zoom) yüksek detaylı renkli SVG diyagramlar:
    - Ökaryot Hücre & Organeller, DNA Replikasyonu & Protein Sentezi (Transkripsiyon/Translasyon), Mitoz & Mayoz Bölünme
    - Nöron Yapısı & Sinaps İletimi, İnsan Beyni & Merkezi Sinir Sistemi, Göz & Kulak Anatomisi, Endokrin Bezler & Geri Bildirim
    - Kalp Anatomisi & Büyük/Küçük Dolaşım, Nefron & İdrar Oluşumu (Süzülme/Geri Emilim/Salgılama), Sindirim Kanalı & Enzim Haritası, Alveol & Gaz Değişimi
    - Kloroplast & Fotosentez (Işığa Bağımlı / Calvin), Mitokondri & Hücresel Solunum, Bitki Dokuları & Madde Taşınımı
  - Fizik (kuvvet/atışlar/elektrik-manyetizma/optik/dalgalar), Kimya (atom-periyodik/tepkime-denge/elektrokimya pil/organik), Geometri (üçgen/çember/katı cisimler/analitik) ve Coğrafya (harita-iklim-yer şekilleri) için net SVG şemalar.
- **Özellikler:** Anlık konu/anahtar kelime arama, okundu işaretleme, favoriler, yazı boyutu ayarı, koyu/açık/sepya okuma temaları, sıfır internet gereksinimi.
