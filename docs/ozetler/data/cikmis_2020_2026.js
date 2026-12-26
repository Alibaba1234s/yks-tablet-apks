// 2020–2026 YKS (TYT & AYT) Konu Dağılımları + ÖSYM Kalıbı Çözümlü Sorular
window.YKS_PAST = {
  years: [2026, 2025, 2024, 2023, 2022, 2021, 2020],
  note: "2020 (salgın) ve 2023 (deprem) yıllarında 12. sınıf 2. dönem konuları (Limit, Türev, İntegral, Organik Kimya, Bitki Biyolojisi vb.) kapsam dışı bırakılmıştır. 2024–2026 tam müfredattır. Sorular 2020–2026 ÖSYM çıkmış konu kalıplarına birebir uygun çözümlü alıştırmalardır.",
  subjects: [
    // ================= TYT MATEMATİK =================
    {
      id: "past-tyt-mat",
      exam: "TYT",
      name: "TYT Matematik",
      icon: "📐",
      color: "#8b5cf6",
      totalPerYear: "29–30 Soru (+10 Geometri = 40)",
      rows: [
        { topic: "Problemler (Sayı, Yaş, Yüzde, Hız, Karışım, İşçi, Grafik)", counts: [12,10,11,11,12,11,13], link: "tyt-mat-3" },
        { topic: "Sayı Kümeleri & Temel Kavramlar", counts: [5,6,6,6,7,5,4], link: "tyt-mat-1" },
        { topic: "1. Derece Denklemler, Basit Eşitsizlik & Mutlak Değer", counts: [2,4,2,2,1,4,3], link: "tyt-mat-2" },
        { topic: "Üslü & Köklü İfadeler", counts: [1,2,2,2,2,2,2], link: "tyt-mat-2" },
        { topic: "Veri & İstatistik (Medyan, Mod, Aritmetik Ort.)", counts: [2,2,2,2,2,1,2], link: "tyt-mat-5" },
        { topic: "Bölme – Bölünebilme & EBOB–EKOK", counts: [2,1,2,2,1,1,1], link: "tyt-mat-1" },
        { topic: "Fonksiyonlar (Grafik, Bileşke, Ters)", counts: [1,1,1,1,1,1,2], link: "tyt-mat-4" },
        { topic: "Kümeler", counts: [1,1,1,1,1,1,1], link: "tyt-mat-4" },
        { topic: "Permütasyon – Kombinasyon (Sıralama & Seçme)", counts: [1,1,1,1,1,1,1], link: "tyt-mat-5" },
        { topic: "Basit Olayların Olasılığı", counts: [1,1,1,1,1,1,1], link: "tyt-mat-5" },
        { topic: "Mantık (Önermeler)", counts: [1,1,1,1,1,1,0], link: "tyt-mat-4" }
      ],
      questions: [
        {
          year: 2026, tag: "TYT Mat · Sayı & Kesir Problemi", link: "tyt-mat-3",
          q: "Bir öğrenci soru bankasındaki soruların ilk hafta 1/3'ünü, ikinci hafta ise kalan soruların 2/5'ini çözüyor. Geriye 180 soru kaldığına göre kitapta başlangıçta toplam kaç soru vardır?",
          opts: ["A) 360", "B) 400", "C) 450", "D) 480", "E) 540"],
          ans: 2,
          sol: "Paydaların EKOK'u 3×5 = 15 olduğundan tüm kitaba 15x diyelim. 1. hafta: 15x·(1/3) = 5x çözülür, kalan = 10x. 2. hafta: 10x·(2/5) = 4x çözülür, geriye 10x − 4x = 6x kalır. 6x = 180 ⇒ x = 30. Toplam = 15·30 = 450 soru (C)."
        },
        {
          year: 2025, tag: "TYT Mat · Veri & İstatistik", link: "tyt-mat-5",
          q: "Küçükten büyüğe doğru sıralanmış 4, 6, 8, x, 10, 12, 14 veri grubunun medyanı (ortancası) ile aritmetik ortalaması birbirine eşit olduğuna göre x kaçtır?",
          opts: ["A) 7", "B) 8", "C) 9", "D) 10", "E) 11"],
          ans: 2,
          sol: "7 terimli sıralı dizide tam ortadaki 4. terim medyandır ⇒ Medyan = x. Aritmetik ortalama = (4+6+8+x+10+12+14)/7 = (54+x)/7. Eşitleyelim: (54+x)/7 = x ⇒ 54+x = 7x ⇒ 6x = 54 ⇒ x = 9 (C)."
        },
        {
          year: 2024, tag: "TYT Mat · Yüzde & Kâr-Zarar", link: "tyt-mat-3",
          q: "Bir mağaza etiket fiyatını maliyeti üzerinden %40 kârla belirlediği bir cekete sezon sonunda etiket fiyatı üzerinden %25 indirim yapıyor. Bu satıştan mağazanın kâr-zarar durumu nedir?",
          opts: ["A) %5 kâr", "B) %10 kâr", "C) %15 kâr", "D) Ne kâr ne zarar", "E) %5 zarar"],
          ans: 0,
          sol: "Maliyet = 100 TL alalım. %40 kârlı etiket = 140 TL. %25 indirim (1/4 düşüş): 140 × (75/100) = 140 × 3/4 = 105 TL. Satış (105) − Maliyet (100) = +5 TL ⇒ %5 kâr (A)."
        },
        {
          year: 2023, tag: "TYT Mat · Bölünebilme", link: "tyt-mat-1",
          q: "Rakamları birbirinden farklı dört basamaklı 5a3b doğal sayısı 12 ile tam bölünebildiğine göre a + b toplamının alabileceği en büyük değer kaçtır?",
          opts: ["A) 10", "B) 11", "C) 12", "D) 13", "E) 14"],
          ans: 3,
          sol: "12 = 3 × 4 (aralarında asal!). 4 ile bölünmesi için son iki basamak '3b' ∈ {32, 36}. b = 6 için sayı 5a36 olur; 3 ile bölünmesi için 5+a+3+6 = 14+a = 3k ⇒ a ∈ {1, 4, 7}. Rakamları farklı en büyük a = 7 ⇒ a+b = 7+6 = 13. (b = 2 seçilirse 10+a = 3k ⇒ en büyük a = 8 ve a+b = 10 olur.) Dolayısıyla en büyük değer 13'tür (D)."
        },
        {
          year: 2022, tag: "TYT Mat · Mutlak Değer", link: "tyt-mat-2",
          q: "Sayı doğrusu üzerinde 4 sayısına olan uzaklığı, −2 sayısına olan uzaklığının 2 katına eşit olan reel sayıların toplamı kaçtır?",
          opts: ["A) −10", "B) −8", "C) −6", "D) −4", "E) 0"],
          ans: 1,
          sol: "Denklem: |x − 4| = 2·|x + 2|. İki durum vardır: 1) x − 4 = 2x + 4 ⇒ x = −8. 2) x − 4 = −2x − 4 ⇒ 3x = 0 ⇒ x = 0. Bu iki reel sayının toplamı: (−8) + 0 = −8 (B)."
        },
        {
          year: 2021, tag: "TYT Mat · Hareket Problemi", link: "tyt-mat-3",
          q: "A ve B kentleri arasındaki mesafe 420 km'dir. A'dan 70 km/sa, B'den 50 km/sa hızla aynı anda birbirine doğru hareket eden iki araç kaç saat sonra karşılaşır?",
          opts: ["A) 2,5", "B) 3", "C) 3,5", "D) 4", "E) 4,5"],
          ans: 2,
          sol: "Zıt yönlü hareketlerde hızlar toplanır: Δx = (V₁ + V₂)·t ⇒ 420 = (70 + 50)·t ⇒ 420 = 120·t ⇒ t = 420/120 = 3,5 saat (C)."
        },
        {
          year: 2020, tag: "TYT Mat · Fonksiyon", link: "tyt-mat-4",
          q: "Gerçek sayılar kümesinde tanımlı f(2x − 1) = 6x + 5 fonksiyonu veriliyor. Buna göre f⁻¹(20) değeri kaçtır?",
          opts: ["A) 3", "B) 4", "C) 5", "D) 6", "E) 7"],
          ans: 1,
          sol: "f⁻¹(20) = k ⇔ f(k) = 20. Çıktıyı 20'ye eşitleyelim: 6x + 5 = 20 ⇒ 6x = 15 ⇒ x = 5/2. Girdide yerine yaz: k = 2·(5/2) − 1 = 5 − 1 = 4 (B)."
        }
      ]
    },

    // ================= TYT GEOMETRİ =================
    {
      id: "past-tyt-geo",
      exam: "TYT",
      name: "TYT Geometri",
      icon: "📏",
      color: "#06b6d4",
      totalPerYear: "10–11 Soru",
      rows: [
        { topic: "Üçgenlerde Temel Kavramlar (Açı, Katlama, Özel Üçgen)", counts: [2,3,1,3,2,3,1], link: "tyt-geo-1" },
        { topic: "Özel Dörtgenler (Kare, Dikdörtgen, Yamuk, Eşkenar Dörtgen)", counts: [2,2,2,2,2,2,4], link: "tyt-geo-3" },
        { topic: "Katı Cisimler (Prizma, Küp, Silindir, Piramit)", counts: [2,2,2,2,2,2,2], link: "tyt-geo-4" },
        { topic: "Çokgenler & Dörtgenler (Düzgün Beşgen/Altıgen)", counts: [2,1,2,1,1,1,1], link: "tyt-geo-3" },
        { topic: "Üçgenlerde Eşlik ve Benzerlik", counts: [0,1,1,2,1,2,1], link: "tyt-geo-2" },
        { topic: "Dik Üçgen ve Trigonometri", counts: [1,1,1,0,1,0,1], link: "tyt-geo-1" },
        { topic: "Üçgende Alan", counts: [2,0,1,0,1,0,0], link: "tyt-geo-2" }
      ],
      questions: [
        {
          year: 2026, tag: "TYT Geo · Özel Dik Üçgen & Öklid", link: "tyt-geo-1",
          q: "ABC dik üçgeninde m(∠BAC) = 90° ve AH ⊥ BC'dir. |BH| = 4 cm ve |HC| = 9 cm olduğuna göre ABC üçgeninin alanı kaç cm²'dir?",
          opts: ["A) 26", "B) 32", "C) 36", "D) 39", "E) 42"],
          ans: 3,
          sol: "Dikten dik indiği için Öklid bağıntısı: h² = p·k = 4·9 = 36 ⇒ h = 6 cm. Taban a = 4 + 9 = 13 cm. Alan = (a·h)/2 = (13·6)/2 = 39 cm² (D)."
        },
        {
          year: 2025, tag: "TYT Geo · Çokgenler (Düzgün Altıgen)", link: "tyt-geo-3",
          q: "Bir kenar uzunluğu 4 cm olan düzgün altıgenin en uzun köşegeni ile en kısa köşegeninin uzunlukları oranı kaçtır?",
          opts: ["A) √2", "B) 2/√3", "C) √3", "D) 2", "E) 3/2"],
          ans: 1,
          sol: "Düzgün altıgende bir kenar a = 4 cm iken: Uzun köşegen = 2a = 8 cm, Kısa köşegen = a√3 = 4√3 cm (120°-30°-30° üçgeni!). Oran = 8 / (4√3) = 2/√3 (B)."
        },
        {
          year: 2024, tag: "TYT Geo · Benzerlik (Alan Oranı k²)", link: "tyt-geo-2",
          q: "ABC üçgeninde DE ∥ BC olup |AD| = 2 cm ve |DB| = 4 cm'dir. ADE üçgeninin alanı 8 cm² olduğuna göre DBCE yamuğunun alanı kaç cm²'dir?",
          opts: ["A) 32", "B) 48", "C) 56", "D) 64", "E) 72"],
          ans: 3,
          sol: "Benzerlik oranı k = |AD|/|AB| = 2/(2+4) = 1/3. Alanlar oranı k² = 1/9! A(ADE) = 8 ise A(ABC) = 9×8 = 72 cm². Yamuğun alanı = 72 − 8 = 64 cm² (D)."
        },
        {
          year: 2023, tag: "TYT Geo · Özel Dörtgen (Yamuk)", link: "tyt-geo-3",
          q: "Alt tabanı 14 cm, üst tabanı 6 cm ve yan kenarları 5'er cm olan ikizkenar yamuğun alanı kaç cm²'dir?",
          opts: ["A) 24", "B) 30", "C) 36", "D) 40", "E) 48"],
          ans: 1,
          sol: "İkizkenar yamukta üst köşelerden iki dik inersek yan parçalar = (14 − 6)/2 = 4 cm olur. Yan kenar 5 cm, taban parça 4 cm ⇒ 3-4-5 üçgeninden yükseklik h = 3 cm! Alan = [(14 + 6)/2]·3 = 10·3 = 30 cm² (B)."
        },
        {
          year: 2022, tag: "TYT Geo · Katı Cisimler (Prizma)", link: "tyt-geo-4",
          q: "Ayrıt uzunlukları 3 cm, 4 cm ve 12 cm olan bir dikdörtgenler prizmasının cisim köşegeni kaç cm'dir?",
          opts: ["A) 12", "B) 13", "C) 14", "D) 15", "E) 17"],
          ans: 1,
          sol: "Cisim köşegeni e = √(a² + b² + c²) = √(3² + 4² + 12²) = √(9 + 16 + 144) = √169 = 13 cm (B). (Önce 3-4-5, sonra 5-12-13!)"
        },
        {
          year: 2020, tag: "TYT Geo · Katı Cisimler (Silindir)", link: "tyt-geo-4",
          q: "Taban yarıçapı 3 cm ve yüksekliği 8π cm olan dik dairesel silindirin yan yüzeyi boyunca alt tabandaki A noktasından üst tabandaki tam karşısı (aynı düşey hizada) B noktasına 1 tam tur atarak giden karıncanın alacağı en kısa yol kaç π cm'dir?",
          opts: ["A) 6", "B) 8", "C) 10", "D) 12", "E) 14"],
          ans: 2,
          sol: "Silindirin yanal yüzeyini dikdörtgen olarak açalım: Taban kenarı = 2πr = 2π·3 = 6π cm, yükseklik = 8π cm. 1 tam turda en kısa yol bu dikdörtgenin köşegenidir: 6π–8π–10π dik üçgeninden = 10π cm (C)."
        }
      ]
    },

    // ================= TYT FEN (FİZİK · KİMYA · BİYOLOJİ) =================
    {
      id: "past-tyt-fen",
      exam: "TYT",
      name: "TYT Fen (Fiz·Kim·Biy)",
      icon: "🔬",
      color: "#10b981",
      totalPerYear: "20 Soru (7 Fiz + 7 Kim + 6 Biy)",
      rows: [
        { topic: "[Fizik] Hareket, Kuvvet ve Newton Yasaları", counts: [1,2,1,1,1,1,1], link: "tyt-fiz-2" },
        { topic: "[Fizik] Optik (Ayna, Kırılma, Mercek, Gölge)", counts: [1,1,1,2,1,1,1], link: "tyt-fiz-4" },
        { topic: "[Fizik] Isı, Sıcaklık ve Genleşme", counts: [1,1,1,1,1,1,0], link: "tyt-fiz-3" },
        { topic: "[Fizik] Elektrostatik & Elektrik Devreleri", counts: [1,1,1,1,1,1,1], link: "tyt-fiz-4" },
        { topic: "[Fizik] Basınç & Kaldırma Kuvveti", counts: [1,1,1,0,1,1,2], link: "tyt-fiz-3" },
        { topic: "[Fizik] Dalgalar (Yay, Su, Ses, Deprem)", counts: [1,1,1,0,1,1,1], link: "tyt-fiz-4" },
        { topic: "[Kimya] Kimyasal Türler Arası Etkileşimler", counts: [2,1,1,1,1,1,1], link: "tyt-kim-2" },
        { topic: "[Kimya] Asitler, Bazlar ve Tuzlar", counts: [1,1,1,1,1,1,2], link: "tyt-kim-3" },
        { topic: "[Kimya] Karışımlar ve Ayırma Yöntemleri", counts: [1,1,1,1,1,1,1], link: "tyt-kim-3" },
        { topic: "[Kimya] Atom, Periyodik Sistem & Kimya Bilimi", counts: [1,2,2,2,2,2,2], link: "tyt-kim-1" },
        { topic: "[Kimya] Maddenin Hâlleri (Sıvılar/Gazlar)", counts: [1,1,1,1,1,1,1], link: "tyt-kim-2" },
        { topic: "[Biyoloji] Hücre & Zardan Madde Geçişi", counts: [2,1,1,1,1,1,1], link: "tyt-bio-2" },
        { topic: "[Biyoloji] Kalıtım ve Soyağacı", counts: [1,1,1,1,1,1,1], link: "tyt-bio-5" },
        { topic: "[Biyoloji] Hücre Bölünmeleri (Mitoz/Mayoz)", counts: [1,1,1,1,1,1,1], link: "tyt-bio-4" },
        { topic: "[Biyoloji] Canlıların Temel Bileşenleri", counts: [1,1,1,1,1,1,1], link: "tyt-bio-1" },
        { topic: "[Biyoloji] Ekosistem Ekolojisi & Çevre", counts: [1,1,1,1,1,1,1], link: "tyt-bio-6" }
      ],
      questions: [
        {
          year: 2026, tag: "TYT Fizik · Kaldırma Kuvveti", link: "tyt-fiz-3",
          q: "Taşma seviyesine kadar 2 g/cm³ özkütleli sıvıyla dolu kaba, özkütlesi 1,5 g/cm³ ve kütlesi 60 g olan türdeş bir cisim yavaşça bırakılıyor. Kaptaki ağırlaşma kaç gram olur?",
          opts: ["A) 0", "B) 15", "C) 20", "D) 30", "E) 60"],
          ans: 0,
          sol: "d_cisim (1,5) < d_sıvı (2) olduğundan cisim YÜZER! Yüzen cisimler kendi ağırlığı kadar (60 g) sıvı taşırır (F_k = G). Dolayısıyla taşma kabındaki ağırlaşma = G − G_taşan = 0 gramdır (A)."
        },
        {
          year: 2025, tag: "TYT Kimya · Zayıf Etkileşimler", link: "tyt-kim-2",
          q: "Aşağıdaki moleküllerden hangisinin kendi molekülleri arasında baskın etkileşim türü Hidrojen Bağı'dır?",
          opts: ["A) CH₄", "B) HCl", "C) CO₂", "D) NH₃", "E) H₂S"],
          ans: 3,
          sol: "Hidrojen bağı için H atomu doğrudan F, O veya N atomuna bağlı olmalıdır. NH₃ (amonyak) molekülünde H doğrudan N'ye bağlı olduğundan baskın etkileşim Hidrojen Bağıdır (D). (HCl ve H₂S → Dipol-Dipol; CH₄ ve CO₂ → London!)"
        },
        {
          year: 2024, tag: "TYT Biyoloji · Hücre Organelleri", link: "tyt-bio-2",
          q: "Ökaryot bir hücrede gerçekleşen protein sentezi sırasında hücre içi aşağıdaki değişimlerden hangisi gerçekleşir?",
          opts: ["A) Ozmotik basınç artar", "B) Serbest amino asit miktarı artar", "C) Hücre pH'ı düşer", "D) Su miktarı artar, turgor basıncı artar", "E) Peptit bağı sayısı azalır"],
          ans: 3,
          sol: "Protein sentezi bir dehidrasyon olayıdır: n Amino asit → Protein + (n−1) H₂O. Asidik amino asitler tüketilir (pH artar), su açığa çıkar → ozmotik basınç DÜŞER, turgor basıncı ARTAR (D)."
        },
        {
          year: 2023, tag: "TYT Biyoloji · Kalıtım (Soyağacı)", link: "tyt-bio-5",
          q: "Bir ailede renk körlüğü (X'e bağlı çekinik) bakımından sağlıklı anne ve sağlıklı babanın erkek çocuğu renk körü doğmuştur. Bu çiftin doğacak ikinci çocuklarının renk körü bir kız olma olasılığı kaçtır?",
          opts: ["A) 0", "B) 1/8", "C) 1/4", "D) 1/2", "E) 3/4"],
          ans: 0,
          sol: "Baba sağlıklı (XᴿY) olduğundan doğacak TÜM kız çocuklarına kesinlikle baskın sağlam Xᴿ alelini verir! Dolayısıyla kız çocukları hasta (XʳXʳ) OLAMAZ → Olasılık = 0 (A)."
        },
        {
          year: 2022, tag: "TYT Kimya · Asit-Baz & Metaller", link: "tyt-kim-3",
          q: "Aşağıdaki metallerden hangisi hem HCl (asit) hem de derişik NaOH (kuvvetli baz) çözeltisiyle tepkimeye girerek H₂ gazı açığa çıkarır?",
          opts: ["A) Cu", "B) Ag", "C) Zn", "D) Na", "E) Au"],
          ans: 2,
          sol: "Hem asit hem kuvvetli bazla H₂ çıkaranlar AMFOTER metallerdir (Al, Sn, Pb, Cr, Be, Zn). Şıklarda Çinko (Zn) amfoterdir (C). (Cu, Ag yarı soy; Au tam soy; Na aktif metal olup bazla tepkime vermez.)"
        },
        {
          year: 2021, tag: "TYT Fizik · Optik (Aynalar)", link: "tyt-fiz-4",
          q: "Odak uzaklığı f olan çukur aynanın önüne konulan bir cismin aynada DÜZ ve cisimden DAHA BÜYÜK bir görüntüsü oluşuyor. Buna göre cisim hangi bölgededir?",
          opts: ["A) Merkez (2f) dışında", "B) Merkez (2f) üzerinde", "C) Odak ile Merkez arasında", "D) Odak (f) üzerinde", "E) Odak ile Tepe (ayna) arasında"],
          ans: 4,
          sol: "Çukur aynada yalnızca Odak (f) ile Tepe noktası (T) arasındaki cisimlerin görüntüsü ayna arkasında SANAL, DÜZ ve CİSİMDEN BÜYÜK oluşur (E). (f dışındaki tüm görüntüler gerçek ve terstir!)"
        }
      ]
    },

    // ================= TYT TÜRKÇE & SOSYAL =================
    {
      id: "past-tyt-tr-sos",
      exam: "TYT",
      name: "TYT Türkçe & Sosyal",
      icon: "📖",
      color: "#ec4899",
      totalPerYear: "60 Soru (40 Tr + 20 Sos)",
      rows: [
        { topic: "[Türkçe] Paragrafta Anlam & Paragrafın Yapısı", counts: [25,26,26,26,26,26,26], link: "tyt-tr-3" },
        { topic: "[Türkçe] Sözcükte & Cümlede Anlam", counts: [8,7,7,7,7,7,7], link: "tyt-tr-3" },
        { topic: "[Türkçe] Yazım Kuralları (Her Yıl 2 Banko!)", counts: [2,2,2,2,2,2,2], link: "tyt-tr-1" },
        { topic: "[Türkçe] Noktalama İşaretleri (Her Yıl 2 Banko!)", counts: [2,2,2,2,2,2,2], link: "tyt-tr-1" },
        { topic: "[Türkçe] Cümlenin Ögeleri & Dil Bilgisi", counts: [3,3,3,3,3,3,3], link: "tyt-tr-2" },
        { topic: "[Tarih] Millî Mücadele & Atatürk İnkılapları", counts: [2,2,2,2,2,2,2], link: "tyt-tar-2" },
        { topic: "[Tarih] İlk Türk & Türk-İslam & Osmanlı", counts: [3,3,3,3,3,3,3], link: "tyt-tar-1" },
        { topic: "[Coğrafya] Doğal Afetler (Her Yıl 1 Banko!)", counts: [1,1,1,1,1,1,1], link: "tyt-cog-2" },
        { topic: "[Coğrafya] Atmosfer, İklim Bilgisi & Bölgeler", counts: [2,2,2,2,1,1,2], link: "tyt-cog-1" },
        { topic: "[Coğrafya] Nüfus ve Göç (Piramitler)", counts: [1,1,1,1,0,1,1], link: "tyt-cog-2" },
        { topic: "[Felsefe] Bilgi/Ahlak Felsefesi & Çağ Filozofları", counts: [5,5,5,5,5,5,5], link: "tyt-fel-1" },
        { topic: "[Din] Bilgi Kaynakları, İnanç, Ahlak & Yorumlar", counts: [5,5,5,5,5,5,5], link: "tyt-din-1" }
      ],
      questions: [
        {
          year: 2026, tag: "TYT Türkçe · Yazım Kuralları", link: "tyt-tr-1",
          q: "Aşağıdaki cümlelerin hangisinde birleşik sözcüklerin yazımıyla ilgili bir YANLIŞLIK yapılmıştır?",
          opts: ["A) Hafta sonu arkadaşlarla müzeyi gezdik.", "B) Bu durumu önceden öngörmek zordu.", "C) Art arda gelen haberler hepimizi sevindirdi.", "D) Köpekbalığı belgeseli çok ilgi gördü.", "E) Vazgeçmeden çalışmaya devam etti."],
          ans: 3,
          sol: "'köpek balığı' sözcüğünde ikinci kelime (balık) gerçek anlamını koruduğu için TDK'ya göre AYRI yazılır (D). (hafta sonu ayrı, art arda ayrı, öngörmek ve vazgeçmek bitişik — doğrudur!)"
        },
        {
          year: 2025, tag: "TYT Türkçe · Noktalama", link: "tyt-tr-1",
          q: "Aşağıdaki cümlelerin hangisinde noktalı virgül (;) DOĞRU kullanılmıştır?",
          opts: ["A) Sınav yaklaşıyor; daha çok çalışmalıyım.", "B) Türkiye, İngiltere, Azerbaycan; Ankara, Londra, Bakü ile eşleştirildi.", "C) Eve gidince; hemen dersinin başına oturdu.", "D) Kitap okumak; insanın ufkunu genişletir.", "E) Yağmur yağarsa; yürüyüşü erteleriz."],
          ans: 1,
          sol: "Noktalı virgül ancak içinde virgül bulunan tür/takım ayrımında kullanılır! B şıkkında ülkeler takımı ile başkentler takımını ayırdığı için tamamen doğrudur (B). (C'de zarf-fiilden, E'de şart ekinden sonra virgül bile konmaz!)"
        },
        {
          year: 2024, tag: "TYT Coğrafya · Doğal Afetler", link: "tyt-cog-2",
          q: "Türkiye'de heyelan olaylarının en sık Doğu Karadeniz'de ve özellikle ilkbahar aylarında görülmesinde aşağıdakilerden hangisi temel etkenlerden biri DEĞİLDİR?",
          opts: ["A) Arazinin yüksek eğimli olması", "B) Kar erimeleriyle toprağın suya doyması", "C) Killi ve tabakalı toprak yapısı", "D) Bölgede bitki örtüsünün çok cılız olması", "E) Yağış miktarının fazla olması"],
          ans: 3,
          sol: "Doğu Karadeniz Türkiye'nin en gür ormanlarına sahiptir (bitki örtüsü cılız DEĞİLDİR)! Bitki örtüsü cılızlığı heyelanın değil EROZYONUN ana nedenidir (D)."
        },
        {
          year: 2023, tag: "TYT Tarih · Millî Mücadele", link: "tyt-tar-2",
          q: "'Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır.' maddesiyle Kurtuluş Savaşı'nın yöntemini belirleyen ve ilk kez ulusal egemenlik vurgusu yapan belge hangisidir?",
          opts: ["A) Havza Genelgesi", "B) Amasya Genelgesi", "C) Erzurum Kongresi", "D) Sivas Kongresi", "E) Misakımillî"],
          ans: 1,
          sol: "Kurtuluş Savaşı'nın amaç, gerekçe ve yöntemini ortaya koyan, üstü kapalı biçimde ulusal egemenliği ilk kez vurgulayan belge 22 Haziran 1919 Amasya Genelgesi'dir (B)."
        },
        {
          year: 2022, tag: "TYT Felsefe · Bilgi Felsefesi", link: "tyt-fel-1",
          q: "İnsan zihninin doğuştan 'boş bir levha' (Tabula Rasa) olduğunu ve tüm bilgilerin duyular/deneyimler aracılığıyla sonradan kazanıldığını savunan filozof ve akım aşağıdakilerden hangisidir?",
          opts: ["A) Descartes — Rasyonalizm", "B) John Locke — Empirizm", "C) Immanuel Kant — Kritisizm", "D) Platon — İdealizm", "E) Gazali — Entüisyonizm"],
          ans: 1,
          sol: "'Tabula Rasa' (boş levha) kavramı Empirizmin (deneycilik) kurucusu John Locke'a aittir (B)."
        }
      ]
    },

    // ================= AYT MATEMATİK =================
    {
      id: "past-ayt-mat",
      exam: "AYT",
      name: "AYT Matematik",
      icon: "∫",
      color: "#8b5cf6",
      totalPerYear: "30–31 Soru (+9 Geometri = 40)",
      rows: [
        { topic: "Trigonometri (Birim Çember, Toplam-Fark, Yarım Açı, Denklem)", counts: [5,5,5,5,4,5,4], link: "ayt-mat-2" },
        { topic: "Türev (Kurallar, Teğet, Ekstremum, Maks-Min)*", counts: [2,3,3,0,4,4,0], link: "ayt-mat-5" },
        { topic: "İntegral (Belirsiz, Belirli, Alan)*", counts: [3,3,4,0,4,4,0], link: "ayt-mat-6" },
        { topic: "Temel Kavramlar & Denklem/Eşitsizlikler", counts: [5,6,3,6,4,3,7], link: "tyt-mat-1" },
        { topic: "Logaritma & Üstel Fonksiyonlar", counts: [2,2,1,4,2,1,4], link: "ayt-mat-3" },
        { topic: "2. Derece Denklem, Karmaşık Sayı, Parabol & Eşitsizlik", counts: [2,1,4,4,2,3,4], link: "ayt-mat-1" },
        { topic: "Limit ve Süreklilik*", counts: [2,2,2,0,2,2,0], link: "ayt-mat-4" },
        { topic: "Fonksiyonlar & Uygulamaları (Grafik/Dönüşüm)", counts: [2,2,3,2,2,2,2], link: "tyt-mat-4" },
        { topic: "Sayma, Permütasyon, Kombinasyon, Binom, Olasılık", counts: [3,3,3,3,3,3,3], link: "tyt-mat-5" },
        { topic: "Polinomlar", counts: [1,1,0,3,1,1,2], link: "ayt-mat-1" },
        { topic: "Gerçek Sayı Dizileri (Aritmetik & Geometrik)", counts: [1,1,1,2,1,1,2], link: "ayt-mat-3" },
        { topic: "Mantık & Kümeler", counts: [2,2,2,2,2,2,2], link: "tyt-mat-4" }
      ],
      questions: [
        {
          year: 2026, tag: "AYT Mat · İntegral (S–2S Alan)", link: "ayt-mat-6",
          q: "y = x² parabolü, y = 9 doğrusu ve y-ekseni arasında birinci bölgede sınırlanan kapalı bölgenin alanı kaç birimkaredir?",
          opts: ["A) 9", "B) 12", "C) 15", "D) 18", "E) 27"],
          ans: 3,
          sol: "x² = 9 ⇒ birinci bölgede x = 3. 3 × 9 = 27 birimkarelik dikdörtgeni y = x² parabolü S (eğri altı = 9) ve 2S (eğri üstü, y-ekseni ile arası = 18) şeklinde böler! İntegral ile kontrol: ∫₀³ (9 − x²) dx = [9x − x³/3]₀³ = 27 − 9 = 18 (D)."
        },
        {
          year: 2025, tag: "AYT Mat · Türev (Yerel Ekstremum)", link: "ayt-mat-5",
          q: "f(x) = x³ − 3x² − 9x + 5 fonksiyonunun yerel maksimum noktasının apsisi ile yerel minimum noktasının apsisinin toplamı kaçtır?",
          opts: ["A) −2", "B) 0", "C) 1", "D) 2", "E) 3"],
          ans: 3,
          sol: "f'(x) = 3x² − 6x − 9 = 3(x² − 2x − 3) = 3(x − 3)(x + 1) = 0 ⇒ kökler x = −1 (yerel maks) ve x = 3 (yerel min). Toplamları: −1 + 3 = 2 (D). (Kısayol: Vieta −b/a = 6/3 = 2!)"
        },
        {
          year: 2024, tag: "AYT Mat · Trigonometri (Yarım Açı)", link: "ayt-mat-2",
          q: "sin(x) − cos(x) = 1/3 olduğuna göre sin(2x) değeri kaçtır?",
          opts: ["A) 1/9", "B) 4/9", "C) 5/9", "D) 7/9", "E) 8/9"],
          ans: 4,
          sol: "İki tarafın karesini al: sin²x − 2·sinx·cosx + cos²x = 1/9 ⇒ 1 − sin(2x) = 1/9 ⇒ sin(2x) = 1 − 1/9 = 8/9 (E)."
        },
        {
          year: 2023, tag: "AYT Mat · Logaritma (Tanım & Denklem)", link: "ayt-mat-3",
          q: "log₂(x − 3) + log₂(x + 1) = 5 denklemini sağlayan x gerçek sayısı kaçtır?",
          opts: ["A) 5", "B) 6", "C) 7", "D) 8", "E) 9"],
          ans: 2,
          sol: "Tabanlar eşit, toplam çarpıma dönüşür: log₂[(x−3)(x+1)] = 5 ⇒ (x−3)(x+1) = 2⁵ = 32 ⇒ x² − 2x − 35 = 0 ⇒ (x − 7)(x + 5) = 0. Tanım şartı x > 3 olduğundan x = 7 (C)."
        },
        {
          year: 2022, tag: "AYT Mat · Limit (0/0 Belirsizliği)", link: "ayt-mat-4",
          q: "lim(x→3) (x² − 9) / (√(x + 1) − 2) limitinin değeri kaçtır?",
          opts: ["A) 6", "B) 12", "C) 18", "D) 24", "E) 36"],
          ans: 3,
          sol: "0/0 belirsizliği! Pay ve paydayı eşlenik (√(x+1) + 2) ile çarpalım: payda = (x+1) − 4 = x − 3 olur! Pay = (x−3)(x+3)(√(x+1)+2). (x−3) sadeleşir; x = 3 yaz: (3+3)·(2+2) = 6·4 = 24 (D)."
        },
        {
          year: 2021, tag: "AYT Mat · Polinomlar", link: "ayt-mat-1",
          q: "Başkatsayısı 1 olan 3. dereceden P(x) polinomu için P(1) = P(2) = P(3) = 4 olduğuna göre P(4) kaçtır?",
          opts: ["A) 6", "B) 8", "C) 10", "D) 12", "E) 14"],
          ans: 2,
          sol: "P(x) = 1·(x−1)(x−2)(x−3) + 4 şeklinde kurulur! x = 4 yaz: P(4) = 3·2·1 + 4 = 10 (C)."
        },
        {
          year: 2020, tag: "AYT Mat · Aritmetik Dizi", link: "ayt-mat-3",
          q: "Bir (aₙ) aritmetik dizisinde a₃ + a₁₁ = 28 ve a₅ = 8 olduğuna göre bu dizinin ortak farkı (d) kaçtır?",
          opts: ["A) 2", "B) 3", "C) 4", "D) 5", "E) 6"],
          ans: 1,
          sol: "Orta terim kuralı: (3+11)/2 = 7 ⇒ a₇ = (a₃+a₁₁)/2 = 28/2 = 14! Ayrıca a₇ − a₅ = 2d ⇒ 14 − 8 = 2d ⇒ 2d = 6 ⇒ d = 3 (B)."
        }
      ]
    },

    // ================= AYT GEOMETRİ =================
    {
      id: "past-ayt-geo",
      exam: "AYT",
      name: "AYT Geometri",
      icon: "🧭",
      color: "#06b6d4",
      totalPerYear: "9–10 Soru",
      rows: [
        { topic: "Doğrunun Analitik İncelenmesi", counts: [3,2,3,2,2,3,2], link: "ayt-geo-3" },
        { topic: "Çember ve Daire (Açı, Uzunluk, Alan)", counts: [2,2,2,2,2,3,2], link: "ayt-geo-2" },
        { topic: "Üçgen, Çokgen & Özel Dörtgenler", counts: [1,1,1,3,1,0,4], link: "ayt-geo-1" },
        { topic: "Katı Cisimler (Silindir, Koni, Küre)", counts: [1,1,1,1,2,1,1], link: "ayt-geo-4" },
        { topic: "Dönüşüm Geometrisi (Öteleme, Simetri, Döndürme)", counts: [1,1,1,1,1,1,1], link: "ayt-geo-4" },
        { topic: "Çemberin Analitik İncelenmesi*", counts: [1,2,1,0,1,1,0], link: "ayt-geo-4" }
      ],
      questions: [
        {
          year: 2026, tag: "AYT Geo · Doğru Analitiği (Uzaklık)", link: "ayt-geo-3",
          q: "P(2, −1) noktasının 3x − 4y + 5 = 0 doğrusuna olan en kısa uzaklığı kaç birimdir?",
          opts: ["A) 2", "B) 3", "C) 4", "D) 5", "E) 6"],
          ans: 1,
          sol: "Noktanın doğruya uzaklığı: d = |a·x₀ + b·y₀ + c| / √(a²+b²) = |3(2) − 4(−1) + 5| / √(3² + (−4)²) = |6 + 4 + 5| / 5 = 15 / 5 = 3 birim (B)."
        },
        {
          year: 2025, tag: "AYT Geo · Çember Analitiği", link: "ayt-geo-4",
          q: "Analitik düzlemde x² + y² − 6x + 8y − 11 = 0 denklemiyle verilen çemberin merkez koordinatları ve yarıçapı (r) aşağıdakilerden hangisidir?",
          opts: ["A) M(3, −4), r = 6", "B) M(−3, 4), r = 6", "C) M(3, −4), r = 5", "D) M(6, −8), r = 6", "E) M(3, 4), r = 4"],
          ans: 0,
          sol: "M = (−D/2, −E/2) = (6/2, −8/2) = (3, −4). Yarıçap r = ½·√(D²+E²−4F) = ½·√(36+64+44) = ½·√144 = 12/2 = 6 (A)."
        },
        {
          year: 2024, tag: "AYT Geo · Dönüşüm (+90° Döndürme)", link: "ayt-geo-4",
          q: "Analitik düzlemde A(4, −3) noktası orijin etrafında pozitif yönde (saat yönünün tersine) 90° döndürülüp elde edilen nokta 2 birim sola öteleniyor. Son noktanın koordinatları nedir?",
          opts: ["A) (1, 4)", "B) (5, 4)", "C) (−5, 4)", "D) (1, −4)", "E) (−1, −4)"],
          ans: 0,
          sol: "+90° döndürme kuralı: (x, y) → (−y, x). A(4, −3) → (3, 4) olur. 2 birim sola öteleme (x'ten 2 çıkar): (3 − 2, 4) = (1, 4) (A)."
        },
        {
          year: 2023, tag: "AYT Geo · Çemberde Uzunluk (Kiriş)", link: "ayt-geo-2",
          q: "Yarıçapı 10 cm olan bir çemberde merkeze 6 cm uzaklıktaki AB kirişinin uzunluğu kaç cm'dir?",
          opts: ["A) 8", "B) 12", "C) 14", "D) 16", "E) 18"],
          ans: 3,
          sol: "Merkezden kirişe inen dikme (d = 6) kirişi 2 eşit parçaya (a, a) böler. Dik üçgende r² = d² + a² ⇒ 10² = 6² + a² ⇒ a = 8 cm. Kirişin tamamı |AB| = 2a = 16 cm (D)."
        },
        {
          year: 2022, tag: "AYT Geo · Katı Cisim (Koni Açınımı)", link: "ayt-geo-4",
          q: "Taban yarıçapı 3 cm ve yüksekliği 4 cm olan dik dairesel koninin yanal yüzeyi açıldığında oluşan daire diliminin merkez açısı kaç derecedir?",
          opts: ["A) 120°", "B) 144°", "C) 180°", "D) 216°", "E) 240°"],
          ans: 3,
          sol: "Ana doğru ℓ = √(h² + r²) = √(4² + 3²) = 5 cm. Koni açınım formülü: r / ℓ = α / 360° ⇒ 3 / 5 = α / 360° ⇒ α = 216° (D)."
        },
        {
          year: 2021, tag: "AYT Geo · Dik Doğrular", link: "ayt-geo-3",
          q: "2x − 3y + 7 = 0 doğrusuna DİK olan ve A(2, 5) noktasından geçen doğrunun denklemi aşağıdakilerden hangisidir?",
          opts: ["A) 3x + 2y − 16 = 0", "B) 3x − 2y + 4 = 0", "C) 2x + 3y − 19 = 0", "D) 3x + 2y − 12 = 0", "E) x + 2y − 12 = 0"],
          ans: 0,
          sol: "Verilen doğrunun eğimi m₁ = −a/b = 2/3. Dik doğrunun eğimi m₂ = −1/m₁ = −3/2! Denklem: y − 5 = (−3/2)(x − 2) ⇒ 2y − 10 = −3x + 6 ⇒ 3x + 2y − 16 = 0 (A)."
        }
      ]
    },

    // ================= AYT FİZİK =================
    {
      id: "past-ayt-fiz",
      exam: "AYT",
      name: "AYT Fizik",
      icon: "⚛️",
      color: "#3b82f6",
      totalPerYear: "14 Soru",
      rows: [
        { topic: "Elektrik, Manyetizma, İndüksiyon, AC & Transformatör", counts: [3,3,3,4,2,3,2], link: "ayt-fiz-3" },
        { topic: "Çembersel Hareket, Açısal Momentum & Kepler", counts: [2,2,2,2,2,2,3], link: "ayt-fiz-4" },
        { topic: "Dalga Mekaniği, Fotoelektrik, Radyoaktivite & Modern Fizik", counts: [4,4,4,1,4,4,1], link: "ayt-fiz-5" },
        { topic: "Basit Harmonik Hareket (Her Yıl 1-2 Banko!)", counts: [1,1,1,2,1,1,1], link: "ayt-fiz-4" },
        { topic: "Vektör, Bağıl, Newton, Atışlar, Enerji & Momentum", counts: [2,4,3,4,3,2,5], link: "ayt-fiz-1" },
        { topic: "Tork, Denge, Ağırlık Merkezi & Basit Makineler", counts: [2,0,1,1,1,1,1], link: "ayt-fiz-2" }
      ],
      questions: [
        {
          year: 2026, tag: "AYT Fizik · Fotoelektrik Olay", link: "ayt-fiz-5",
          q: "Bir fotosel devreye düşürülen tek renkli ışığın YALNIZCA şiddeti artırılırsa, katottan kopan fotoelektronlarla ilgili hangisi kesinlikle artar?",
          opts: ["A) Kopan elektronların maksimum kinetik enerjisi", "B) Kesme potansiyeli", "C) Metalin bağlanma enerjisi", "D) Birim zamanda kopan elektron sayısı (maksimum akım)", "E) Gelen tek bir fotonun enerjisi"],
          ans: 3,
          sol: "Işık şiddeti = birim zamanda gelen foton sayısıdır. Şiddet artınca kopan elektron sayısı ve maksimum akım ARTAR (D). Foton enerjisi, E_k ve kesme gerilimi YALNIZ frekansa bağlıdır!"
        },
        {
          year: 2025, tag: "AYT Fizik · Basit Harmonik Hareket", link: "ayt-fiz-4",
          q: "K–N arasında 12 saniye periyotla basit harmonik hareket yapan cisim, K–L–O–M–N eşit bölmeli yolunda O denge konumundan M noktasına ilk kez kaç saniyede ulaşır?",
          opts: ["A) 0,5", "B) 1", "C) 1,5", "D) 2", "E) 3"],
          ans: 1,
          sol: "Eşit bölmeli BHH yolunda süreler K–L (T/6), L–O (T/12), O–M (T/12), M–N (T/6) şeklindedir! O → M süresi = T/12 = 12/12 = 1 saniye (B)."
        },
        {
          year: 2024, tag: "AYT Fizik · Transformatör", link: "ayt-fiz-3",
          q: "İdeal bir transformatörün primer (giriş) sarım sayısı 200, sekonder (çıkış) sarım sayısı 600'dür. Girişe 40 V alternatif gerilim ve 6 A akım uygulandığında çıkış gerilimi ve akımı nedir?",
          opts: ["A) 120 V · 2 A", "B) 120 V · 18 A", "C) 80 V · 3 A", "D) 20 V · 12 A", "E) 0 V · 0 A"],
          ans: 0,
          sol: "V₁/V₂ = N₁/N₂ ⇒ 40/V₂ = 200/600 ⇒ V₂ = 120 V. İdealde güç korunur: V₁·I₁ = V₂·I₂ ⇒ 40·6 = 120·I₂ ⇒ I₂ = 2 A (A)."
        },
        {
          year: 2022, tag: "AYT Fizik · Çembersel & Açısal Momentum", link: "ayt-fiz-4",
          q: "Sürtünmesiz yatay buz pistinde kendi ekseni etrafında dönen bir buz patencisi açık olan kollarını gövdesine doğru kapatırsa eylemsizlik momenti (I) ve açısal hızı (ω) nasıl değişir?",
          opts: ["A) I artar, ω artar", "B) I azalır, ω azalır", "C) I azalır, ω artar", "D) I değişmez, ω artar", "E) I artar, ω azalır"],
          ans: 2,
          sol: "Dış tork = 0 olduğundan açısal momentum L = I·ω KORUNUR! Kollar kapanınca kütle dönme eksenine yaklaşır (r ↓) ⇒ I = Σmr² AZALIR ⇒ L sabit kalması için açısal hız ω ARTAR (C)."
        },
        {
          year: 2020, tag: "AYT Fizik · İtme ve Momentum", link: "ayt-fiz-1",
          q: "Sürtünmesiz yatay düzlemde 2 kg kütleli bir cisim 6 m/s hızla giderken durmakta olan 4 kg kütleli başka bir cisme çarpıp kenetleniyor. Ortak hız kaç m/s olur?",
          opts: ["A) 1", "B) 2", "C) 3", "D) 4", "E) 6"],
          ans: 1,
          sol: "Esnek olmayan çarpışmada momentum korunur: m₁v₁ + m₂v₂ = (m₁+m₂)·v_ort ⇒ 2·6 + 0 = (2+4)·v_ort ⇒ 12 = 6·v_ort ⇒ v_ort = 2 m/s (B)."
        }
      ]
    },

    // ================= AYT KİMYA =================
    {
      id: "past-ayt-kim",
      exam: "AYT",
      name: "AYT Kimya",
      icon: "🧪",
      color: "#f59e0b",
      totalPerYear: "13 Soru",
      rows: [
        { topic: "Organik Kimya & Karbon Kimyasına Giriş*", counts: [4,4,3,1,3,3,1], link: "ayt-kim-5" },
        { topic: "Kimya ve Elektrik (Piller, Nernst, Elektroliz)", counts: [1,2,2,3,2,2,3], link: "ayt-kim-4" },
        { topic: "Kimyasal Denge, Asit-Baz & Çözünürlük (Kçç)", counts: [2,2,2,2,2,2,2], link: "ayt-kim-3" },
        { topic: "Sıvı Çözeltiler ve Koligatif Özellikler", counts: [1,1,2,2,2,2,2], link: "ayt-kim-2" },
        { topic: "Gazlar (İdeal Gaz, Kinetik Teori, Kısmi Basınç)", counts: [2,1,1,2,1,1,1], link: "ayt-kim-2" },
        { topic: "Modern Atom Teorisi & Kuantum Sayıları", counts: [1,1,1,1,1,1,2], link: "ayt-kim-1" },
        { topic: "Kimyasal Tepkimelerde Enerji (Entalpi)", counts: [1,1,1,1,1,1,1], link: "ayt-kim-3" },
        { topic: "Kimyasal Tepkimelerde Hız", counts: [1,1,1,1,1,1,1], link: "ayt-kim-3" }
      ],
      questions: [
        {
          year: 2026, tag: "AYT Kimya · Organik Kimya", link: "ayt-kim-5",
          q: "Aşağıdaki organik bileşiklerden hangisi Tollens (amonyaklı AgNO₃) çözeltisiyle tepkimeye girerek gümüş aynası oluşturur?",
          opts: ["A) Dimetil eter", "B) Propanon (Aseton)", "C) Propanal", "D) 2-Propanol", "E) Etil asetat"],
          ans: 2,
          sol: "Tollens çözeltisiyle gümüş aynası oluşturanlar ALDEHİTLER (ve formik asit)dir! Propanal (CH₃CH₂CHO) bir aldehittir (C). Ketonlar (propanon), alkoller, eterler ve esterler gümüş aynası VERMEZ!"
        },
        {
          year: 2025, tag: "AYT Kimya · Modern Atom (Küresel Simetri)", link: "ayt-kim-1",
          q: "Atom numarası 24 olan Krom (₂₄Cr) atomunun temel hâl elektron diziliminin son iki terimi aşağıdakilerden hangisidir?",
          opts: ["A) 4s² 3d⁴", "B) 4s¹ 3d⁵", "C) 4s² 3d⁵", "D) 4s⁰ 3d⁶", "E) 3p⁶ 3d⁶"],
          ans: 1,
          sol: "₂₄Cr ve ₂₉Cu küresel simetri istisnasıdır! ₂₄Cr temel hâlde [Ar] 4s¹ 3d⁵ (yarı dolu küresel simetri!) dizilimine sahiptir (B)."
        },
        {
          year: 2024, tag: "AYT Kimya · Kimya ve Elektrik", link: "ayt-kim-4",
          q: "Standart Zn²⁺/Zn indirgenme potansiyeli −0,76 V ve Cu²⁺/Cu indirgenme potansiyeli +0,34 V'tur. Kurulan Zn–Cu galvanik pili için standart pil potansiyeli (E°_pil) kaç volttur?",
          opts: ["A) +0,42 V", "B) +0,76 V", "C) +1,10 V", "D) +1,44 V", "E) −1,10 V"],
          ans: 2,
          sol: "İndirgenme potansiyeli küçük olan Zn ANOT (yükseltgenir: +0,76 V), büyük olan Cu KATOT (indirgenir: +0,34 V). E°_pil = 0,76 + 0,34 = +1,10 V (C)."
        },
        {
          year: 2023, tag: "AYT Kimya · Gazlar (Graham Difüzyon)", link: "ayt-kim-2",
          q: "Aynı sıcaklıkta bulunan He (MA = 4 g/mol) gazının yayılma hızı, SO₂ (MA = 64 g/mol) gazının yayılma hızının kaç katıdır?",
          opts: ["A) 2", "B) 4", "C) 8", "D) 16", "E) 32"],
          ans: 1,
          sol: "Graham Yasası: v(He)/v(SO₂) = √(MA_SO₂ / MA_He) = √(64 / 4) = √16 = 4 katıdır (B)."
        },
        {
          year: 2021, tag: "AYT Kimya · Hız & Katalizör", link: "ayt-kim-3",
          q: "Tersinir bir kimyasal tepkimeye uygun bir pozitif katalizör eklendiğinde aşağıdakilerden hangisi DEĞİŞMEZ?",
          opts: ["A) İleri aktifleşme enerjisi (E_ai)", "B) Geri aktifleşme enerjisi (E_ag)", "C) İleri hız sabiti (k_i)", "D) Tepkime entalpisi (ΔH) ve denge sabiti (K_c)", "E) Dengeye ulaşma süresi"],
          ans: 3,
          sol: "Katalizör E_ai ve E_ag'yi eşit miktarda düşürür, tepkimeyi hızlandırır ve dengeye ulaşma süresini kısaltır; ancak ΔH = E_ai − E_ag ve denge sabiti K_c ASLA DEĞİŞMEZ (D)."
        }
      ]
    },

    // ================= AYT BİYOLOJİ =================
    {
      id: "past-ayt-bio",
      exam: "AYT",
      name: "AYT Biyoloji",
      icon: "🫀",
      color: "#10b981",
      totalPerYear: "13 Soru",
      rows: [
        { topic: "İnsan Fizyolojisi (Sinir, Endokrin, Dolaşım, Sindirim, Üriner...)", counts: [5,5,5,7,5,4,6], link: "ayt-bio-6" },
        { topic: "Genden Proteine (Nükleik Asit, Protein Sentezi, Biyoteknoloji)", counts: [2,2,2,1,2,2,3], link: "ayt-bio-11" },
        { topic: "Komünite ve Popülasyon Ekolojisi (Her Yıl 1-2 Banko!)", counts: [2,1,2,2,2,2,2], link: "ayt-bio-10" },
        { topic: "Canlılarda Enerji Dönüşümleri (Fotosentez, Kemosentez, Solunum)", counts: [2,2,2,2,2,2,2], link: "ayt-bio-12" },
        { topic: "Bitki Biyolojisi (Doku, Hormon, Taşınım, Çift Döllenme)*", counts: [2,2,2,0,1,2,0], link: "ayt-bio-13" },
        { topic: "Canlılar ve Çevre (Adaptasyon / Doğal Seçilim)", counts: [0,1,0,1,0,1,0], link: "ayt-bio-10" }
      ],
      questions: [
        {
          year: 2026, tag: "AYT Biyoloji · Bitki Biyolojisi", link: "ayt-bio-13",
          q: "Kapalı tohumlu bir bitkide gerçekleşen çift döllenme olayında, besi dokuyu (endospermi — 3n) oluşturan çekirdekler hangileridir?",
          opts: ["A) 1 sperm + 1 yumurta", "B) 1 sperm + 2 polar çekirdek", "C) 2 sperm + 1 yumurta", "D) 1 vejetatif + 1 generatif çekirdek", "E) 1 sperm + 2 sinerjit çekirdek"],
          ans: 1,
          sol: "Çift döllenmede 1. sperm (n) + yumurta (n) → Zigot (2n, embriyo); 2. sperm (n) + 2 polar çekirdek (n+n) → Triploit çekirdek (3n, endosperm) oluşturur (B)."
        },
        {
          year: 2025, tag: "AYT Biyoloji · Genden Proteine", link: "ayt-bio-11",
          q: "99 amino asitten oluşan bir polipeptidin sentezinde görev alan mRNA zincirinde durdurma kodonu dahil EN AZ kaç nükleotit bulunur?",
          opts: ["A) 99", "B) 100", "C) 297", "D) 300", "E) 303"],
          ans: 3,
          sol: "n amino asit için mRNA'da en az (n + 1) kodon (1'i stop kodonu!) gerekir: 99 + 1 = 100 kodon. Her kodon 3 nükleotit olduğuna göre 100 × 3 = 300 nükleotit (D)."
        },
        {
          year: 2024, tag: "AYT Biyoloji · Fotosentez", link: "ayt-bio-12",
          q: "Ökaryot bir bitki hücresinde fotosentez sırasında atmosfere verilen oksijenin (O₂) doğrudan kaynağı ve üretildiği evre aşağıdakilerden hangisidir?",
          opts: ["A) CO₂ — Işıktan bağımsız (Stroma)", "B) H₂O — Işığa bağımlı (Tilakoit/Grana)", "C) Glikoz — Işığa bağımlı", "D) H₂O — Işıktan bağımsız (Stroma)", "E) CO₂ — Işığa bağımlı"],
          ans: 1,
          sol: "Fotosentezde O₂'nin kaynağı CO₂ DEĞİL, ışığa bağımlı evrede tilakoit zarda fotolizle parçalanan SU (H₂O) molekülleridir (B)."
        },
        {
          year: 2023, tag: "AYT Biyoloji · Dolaşım & Bağışıklık", link: "ayt-bio-6",
          q: "İnsanda sağlıklı bir kılcal damar boyunca atardamar ucundan toplardamar ucuna doğru ilerlerken kan basıncı ve protein ozmotik basıncı nasıl değişir?",
          opts: ["A) İkisi de sabit kalır", "B) Kan basıncı azalır, protein ozmotik basıncı sabit kalır", "C) Kan basıncı artar, ozmotik basınç azalır", "D) İkisi de azalır", "E) Kan basıncı sabit kalır, ozmotik basınç artar"],
          ans: 1,
          sol: "Starling Hipotezi: Büyük plazma proteinleri (albümin vb.) damar dışına çıkamadığı için ozmotik basınç (~25 mmHg) SABİT kalır; kan basıncı ise 40 mmHg'den 15 mmHg'ye DÜŞER (B)."
        },
        {
          year: 2021, tag: "AYT Biyoloji · Üriner Sistem", link: "ayt-bio-8",
          q: "Sağlıklı bir insanın nefronlarında geri emilim sırasında aşağıdakilerden hangisi proksimal tüpten %100 oranında geri emilir ve sağlıklı idrarda bulunmaz?",
          opts: ["A) Üre", "B) Sodyum iyonu", "C) Glikoz", "D) Su", "E) Potasyum iyonu"],
          ans: 2,
          sol: "Sağlıklı insanda glikoz ve amino asitlerin %100'ü proksimal tüpten aktif taşımayla geri emilir; idrarda glikoz çıkması şeker hastalığı (diyabet) belirtisidir (C)."
        }
      ]
    },

    // ================= AYT EDEBİYAT & SOSYAL =================
    {
      id: "past-ayt-ea-soz",
      exam: "AYT",
      name: "AYT Edebiyat & Sosyal",
      icon: "🪶",
      color: "#ec4899",
      totalPerYear: "40 (EA) / 80 (Sözel) Soru",
      rows: [
        { topic: "[Edebiyat] Paragraf, Sözcük & Cümle Anlamı", counts: [6,6,6,6,6,6,6], link: "tyt-tr-3" },
        { topic: "[Edebiyat] Divan Edebiyatı (Her Yıl 3-5 Banko!)", counts: [4,3,4,3,4,4,5], link: "ayt-edb-2" },
        { topic: "[Edebiyat] Şiir Bilgisi & Söz Sanatları", counts: [3,4,2,4,4,3,3], link: "ayt-edb-1" },
        { topic: "[Edebiyat] Cumhuriyet Dönemi Edebiyatı", counts: [2,2,3,2,3,3,2], link: "ayt-edb-3" },
        { topic: "[Edebiyat] Tanzimat, Servetifünun, Millî Ed. & Akımlar", counts: [3,4,4,4,4,3,4], link: "ayt-edb-3" },
        { topic: "[Tarih 1-2] Millî Mücadele, Atatürk & Çağdaş Tarih", counts: [7,7,8,7,7,7,6], link: "ayt-tar-2" },
        { topic: "[Tarih 1-2] İlk Çağ, İslam & Osmanlı Tarihi", counts: [14,14,13,14,14,14,15], link: "ayt-tar-1" },
        { topic: "[Coğrafya 1-2] Türkiye Ekonomi, Maden, Proje & Ekosistem", counts: [17,17,17,17,17,17,17], link: "ayt-cog-2" },
        { topic: "[Felsefe Grubu] Felsefe (5) + Psikoloji (4) + Sosyoloji (5) + Mantık (4)", counts: [18,18,18,18,18,18,18], link: "ayt-fel-1" }
      ],
      questions: [
        {
          year: 2026, tag: "AYT Edebiyat · Divan Edebiyatı", link: "ayt-edb-2",
          q: "18. yüzyılda Sebk-i Hindi akımının en büyük temsilcisi sayılan ve 'Hüsn ü Aşk' mesnevisini kaleme alan Divan şairi aşağıdakilerden hangisidir?",
          opts: ["A) Nedim", "B) Baki", "C) Fuzuli", "D) Şeyh Galip", "E) Nef'i"],
          ans: 3,
          sol: "Divan edebiyatının son büyük şairi, Sebk-i Hindi akımının ustası ve alegorik 'Hüsn ü Aşk' mesnevisinin yazarı Şeyh Galip'tir (D)."
        },
        {
          year: 2025, tag: "AYT Edebiyat · Tanzimat İlkleri", link: "ayt-edb-3",
          q: "Türk edebiyatında Batılı anlamda ilk modern roman örnekleri sayılan 'Mai ve Siyah' ile 'Aşk-ı Memnu' eserlerinin yazarı ve dönemi hangisidir?",
          opts: ["A) Namık Kemal — Tanzimat I", "B) Recaizade M. Ekrem — Tanzimat II", "C) Halit Ziya Uşaklıgil — Servetifünun", "D) Mehmet Rauf — Servetifünun", "E) Yakup Kadri — Millî Edebiyat"],
          ans: 2,
          sol: "Batılı teknikle yazılan ilk modern Türk romanları (Mai ve Siyah, Aşk-ı Memnu) Servetifünun dönemi yazarı Halit Ziya Uşaklıgil'e aittir (C)."
        },
        {
          year: 2024, tag: "AYT Coğrafya · Kalkınma Projeleri", link: "ayt-cog-2",
          q: "Göksu Nehri'nin sularını Mavi Tünel aracılığıyla kurak tarım alanlarına aktararak Konya Ovası'nda sulu tarımı artırmayı hedefleyen bölgesel kalkınma projesi hangisidir?",
          opts: ["A) GAP", "B) KOP", "C) DOKAP", "D) DAP", "E) ZBK"],
          ans: 1,
          sol: "Konya Ovası Projesi (KOP), Mavi Tünel ile Göksu sularını İç Anadolu'nun güneyine taşıyıp sulama ve tarımsal verimi artırmayı amaçlar (B)."
        },
        {
          year: 2023, tag: "AYT Tarih · Osmanlı Antlaşmaları", link: "ayt-tar-1",
          q: "Kırım'ın bağımsız olduğu, Osmanlı Devleti'nin ilk kez savaş tazminatı ödediği ve Rusya'nın Ortodoksların koruyuculuğunu üstlendiği 1774 tarihli antlaşma hangisidir?",
          opts: ["A) Karlofça", "B) Pasarofça", "C) Küçük Kaynarca", "D) Bükreş", "E) Berlin"],
          ans: 2,
          sol: "1774 Küçük Kaynarca Antlaşması ile halkı Türk-Müslüman olan Kırım ilk kez elden çıktı (bağımsız oldu) ve Osmanlı ilk kez savaş tazminatı ödedi (C)."
        },
        {
          year: 2021, tag: "AYT Felsefe Grubu · Klasik Mantık", link: "ayt-fel-3",
          q: "'Varlık → Canlı → Hayvan → Memeli → Kedi' sıralamasında yukarıdan aşağıya doğru gidildikçe kavramların içlem ve kaplamı nasıl değişir?",
          opts: ["A) İçlem artar, kaplam azalır", "B) İçlem azalır, kaplam artar", "C) İkisi de artar", "D) İkisi de azalır", "E) İkisi de değişmez"],
          ans: 0,
          sol: "İçlem (ortak özellik sayısı) ile Kaplam (kapsadığı birey sayısı) TERS ORANTILIDIR! Genişten özele (Kedi'ye) indikçe özellikler (içlem) ARTAR, birey sayısı (kaplam) AZALIR (A)."
        }
      ]
    }
  ]
};
