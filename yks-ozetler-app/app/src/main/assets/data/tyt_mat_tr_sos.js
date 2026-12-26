window.YKS_DATA = window.YKS_DATA || [];

window.YKS_DATA.push(
  // ==================== TYT MATEMATİK ====================
  {
    id: "tyt-matematik",
    exam: "TYT",
    category: "Matematik & Geometri",
    name: "Matematik",
    icon: "📐",
    color: "#8b5cf6",
    topics: [
      {
        id: "tyt-mat-1",
        title: "Temel Kavramlar, Sayı Basamakları, Bölünebilme ve EBOB-EKOK",
        tag: "2020–2026: 7-8 Banko Soru!",
        summary: "Sayı kümeleri, tek-çift analizi, ardışık sayılar, faktöriyel, çözümleme, bölünebilme kuralları (2-3-4-5-8-9-10-11), asal bölen formülleri ve EBOB-EKOK problemleri.",
        sections: [
          {
            heading: "1. Sayı Kümeleri, Tek-Çift ve Ardışık Sayılar",
            bullets: [
              "<strong>Rakamlar & Kümeler:</strong> Rakamlar {0,1,2,3,4,5,6,7,8,9} · Doğal Sayılar ℕ = {0,1,2...} · Pozitif Tam ℤ⁺ = {1,2...}. <strong>Çarpım–Toplam Kuralı:</strong> Toplamı sabit iki doğal sayının çarpımı <strong>birbirine en yakın</strong> iken MAKSİMUM; çarpımı sabitken toplamı <strong>en uzak</strong> iken MAKSİMUM olur!",
              "<strong>Tek–Çift Analizi:</strong> T ± T = Ç, Ç ± Ç = Ç, T ± Ç = T · Çarpımın tek olması için <strong>tüm çarpanlar TEK</strong> olmalıdır! 0! = 1, 1! = 1 (n ≥ 2 için n! daima ÇİFTTİR!). <strong>Üs tuzağı:</strong> n pozitif tam sayı değilse 2ⁿ kesin çift diyemezsin (n=0 ⇒ 1, n=−1 ⇒ ½!).",
              "<strong>Ardışık Sayılar & Gauss Toplamı:</strong> <strong>Terim Sayısı = (Son − İlk) / Artış + 1</strong> · <strong>Toplam = Terim Sayısı × (İlk + Son) / 2</strong> · 1+2+...+n = <strong>n(n+1)/2</strong> · 2+4+...+2n = n(n+1) · 1+3+...+(2n−1) = <strong>n²</strong>!",
              "<strong>Sayı Basamakları & Faktöriyel:</strong> ab + ba = 11(a+b) · ab − ba = 9(a−b) · abc − cba = 99(a−c). n! içinde kaç tane p asal çarpanı olduğunu bulmak için n'yi sürekli p'ye bölüp bölümleri topla (sondan kaç basamak 0 = kaç tane 5 çarpanı var!)."
            ]
          },
          {
            heading: "2. Bölünebilme Kuralları, Bölen Sayısı ve EBOB–EKOK",
            bullets: [
              "<strong>Bölünebilme Kısayolları:</strong> <strong>2:</strong> son rakam çift · <strong>3 &amp; 9:</strong> rakamlar toplamı · <strong>4:</strong> son 2 basamak · <strong>8:</strong> son 3 basamak · <strong>5:</strong> son 0/5 · <strong>11:</strong> sağdan sola (+ − + − ...) toplamı 11k! <strong>Aralarında asal çarpanlar:</strong> 6 (2 ve 3), 12 (3 ve 4), 15 (3 ve 5), 36 (4 ve 9), 45 (5 ve 9) — daima aralarında asal iki sayıya ayır!",
              "<strong>Pozitif Bölen Sayısı (PBS):</strong> N = aˣ · bʸ · cᶻ (a, b, c asal) ise <strong>PBS = (x+1)(y+1)(z+1)</strong> · Tam bölen sayısı = 2·PBS · Tam bölenler toplamı daima <strong>0</strong>'dır! Asal olmayan tam bölen = 2·PBS − (asal çeşit sayısı).",
              "<strong>EBOB – EKOK Altın Kuralları:</strong> <strong>a · b = EBOB(a,b) · EKOK(a,b)</strong> · Aralarında asal iki sayının EBOB'u = 1, EKOK'u = a·b · <strong>Ne Zaman Hangisi?</strong> Küçük parçalardan büyük şekil / ortak buluşma (nöbet, zil, fayansla kare) → <strong>EKOK</strong>; büyük bütünü eş parçalara bölme (çuval, fidan dikme, eş küp) → <strong>EBOB</strong>!"
            ]
          }
        ]
      },
      {
        id: "tyt-mat-2",
        title: "Rasyonel Sayılar, Basit Eşitsizlik, Mutlak Değer, Üslü-Köklü ve Çarpanlara Ayırma",
        tag: "2020–2026: 4-6 Banko Soru!",
        summary: "Devirli ondalık, eşitsizlikte kare alma ve çarpma kuralları, mutlak değerin geometrik uzaklık yorumu, üslü-köklü işlemler ve tam kare / küp özdeşlikleri.",
        sections: [
          {
            heading: "1. Basit Eşitsizlikler ve Mutlak Değer",
            bullets: [
              "<strong>Basit Eşitsizlik Tuzakları:</strong> Negatif sayıyla çarp/böl ⇒ <strong>yön değişir</strong>! <strong>0 &lt; x &lt; 1 ise x² &lt; x</strong> (basit kesrin karesi küçülür!). <strong>Kare Alma Kuralı:</strong> −3 &lt; x &lt; 5 gibi 0'ı içeren aralıkta kare alırken alt sınır daima <strong>0 ≤ x² &lt; 25</strong> olur! 'x tam sayı' diyorsa değer seç; 'x reel sayı' diyorsa eşitsizliği genişlet!",
              "<strong>Mutlak Değer (Sayı Doğrusunda Uzaklık!):</strong> |x − a| = x'in a'ya uzaklığıdır! <strong>|x| ≤ a ⇔ −a ≤ x ≤ a</strong> · <strong>|x| ≥ a ⇔ x ≥ a veya x ≤ −a</strong> · <strong>√(x²) = |x|</strong> (çift dereceli kökten MUTLAKA mutlak değerle çıkar, tek dereceden aynen!). |x−a| + |x−b| toplamının <strong>en küçük</strong> değeri x ∈ [a, b] aralığında ve <strong>|a − b|</strong>'ye eşittir!"
            ]
          },
          {
            heading: "2. Üslü–Köklü Sayılar ve Çarpanlara Ayırma",
            bullets: [
              "<strong>Üslü Kurallar:</strong> aᵐ·aⁿ = aᵐ⁺ⁿ · (aᵐ)ⁿ = aᵐ·ⁿ · a⁻ⁿ = 1/aⁿ · Negatif sayının çift kuvveti (+), tek kuvveti (−) ama parantez yoksa −2⁴ = −16! Eşitlik aˣ = aʸ (a≠0,±1) ⇒ x = y; üsler eşit aⁿ = bⁿ ⇒ n tekse a=b, <strong>n çiftse |a|=|b| (a=±b!)</strong>.",
              "<strong>Köklü Kurallar:</strong> Çift dereceli kökün içi ≥ 0 olmalıdır! Paydayı rasyonel yapmak için eşlenikle çarp: (√a − √b)(√a + √b) = a − b. <strong>Özel Kök Kuralı:</strong> <strong>√[(a+b) ± 2√(a·b)] = √a ± √b</strong> (a > b iken, içeride mutlaka 2 katsayısı olmalı!).",
              "<strong>Sınav Kurtarıcı Özdeşlikler:</strong> <strong>a² − b² = (a−b)(a+b)</strong> · (a ± b)² = a² ± 2ab + b² · <strong>a² + b² = (a+b)² − 2ab</strong> · <strong>a³ − b³ = (a−b)(a²+ab+b²)</strong> · <strong>a³ + b³ = (a+b)(a²−ab+b²)</strong> · (a+b)³ = a³ + 3a²b + 3ab² + b³."
            ]
          }
        ]
      },
      {
        id: "tyt-mat-3",
        title: "Oran-Orantı ve Tüm Problem Türleri (TYT'nin Kalbi!)",
        tag: "2020–2026: 11-13 Banko Soru!",
        summary: "Doğru/ters/bileşik orantı, sayı-kesir, yaş, yüzde-kâr-zarar, hareket/hız, karışım, işçi ve rutin olmayan grafik/tablo problemlerinin eksiksiz çözüm kalıpları.",
        sections: [
          {
            heading: "1. Oran–Orantı ve Ortalamalar",
            bullets: [
              "<strong>Doğru vs Ters Orantı:</strong> x ile y <strong>doğru</strong> orantılıysa <strong>x / y = k</strong> (bölüm sabit); <strong>ters</strong> orantılıysa <strong>x · y = k</strong> (çarpım sabit!). Ör: 2, 3, 4 ile ters orantılı paylaşım → EKOK(2,3,4)=12 ⇒ 6k, 4k, 3k ver, kesirle uğraşma!",
              "<strong>Bileşik Orantı (İşçi-İş Formülü):</strong> <strong>Yapılan 1. İş / (Diğer tüm verilerin çarpımı) = Yapılan 2. İş / (Diğer tüm verilerin çarpımı)</strong> — her zaman tek denklemde çözer!",
              "<strong>Ortalamalar:</strong> Aritmetik Ort. = (a+b)/2 · Geometrik Ort. = √(a·b) · Daima <strong>AO ≥ GO</strong> (eşitlik sadece sayılar eşitse!)."
            ]
          },
          {
            heading: "2. Tüm Problem Türleri — Hızlı Çözüm Tablosu",
            table: {
              headers: ["Problem Türü", "Altın Denklem & ÖSYM Stratejisi"],
              rows: [
                ["Sayı & Kesir", "Kesirlerin paydalarının EKOK'unu bütüne ver! Ör: 1/3'ü ve 2/5'i diyorsa bütüne <strong>15x</strong> de — kesirsiz tek hamlede çöz!"],
                ["Yaş Problemleri", "İki kişi arası <strong>yaş farkı ASLA değişmez</strong>! n kişinin t yıl sonra yaş toplamı n·t artar (doğmamış kişi varsa doğum yılına dikkat!)."],
                ["Yüzde & Kâr–Zarar", "Maliyete <strong>100x</strong> (veya 100 TL) al! Önce %20 zam (120x), sonra %20 indirim → 120x·0,8 = <strong>96x (%4 zarar!)</strong>. Kâr/zarar aksi söylenmedikçe MALİYET üzerinden hesaplanır!"],
                ["Hareket / Hız", "<strong>Yol = Hız × Zaman</strong> · Zıt yön karşılaşma: Δx = (V₁+V₂)·t · Aynı yön yetişme: Δx = (V₁−V₂)·t · <strong>Ortalama Hız = Toplam Yol / Toplam Zaman</strong> (eşit yolda 2V₁V₂/(V₁+V₂)!). Tünel sorusunda: L_tren + L_tünel = V·t!"],
                ["Karışım", "<strong>m₁·%₁ + m₂·%₂ = (m₁+m₂)·%son</strong>. Saf su = %0, saf tuz/şeker = %100! Su buharlaşırsa (eksi yaz: −m_su·0); karışımdan dökülünce % DEĞİŞMEZ!"],
                ["İşçi Problemleri", "<strong>1/t₁ + 1/t₂ = 1/t_birlikte</strong> (veya işin tamamına EKOK verip saatlik hız topla!). İşçi kapasitesi 2 katına çıkarsa süre yarıya iner."]
              ]
            }
          }
        ],
        callout: {
          type: "tip",
          title: "TYT Yeni Nesil Problem Taktikleri",
          text: "Uzun hikâyeli problemlerde cümleyi sonuna kadar okuyup geri dönme: Okurken verilen her sayıyı tablo veya şekil hâlinde kenara not et. Şıklardan küçük tam sayı denemek bazen 30 saniye kazandırır!"
        }
      },
      {
        id: "tyt-mat-4",
        title: "Mantık, Kümeler ve Fonksiyonlar",
        tag: "2020–2026: 3-4 Banko Soru (TYT + AYT)",
        summary: "Bileşik önermeler (ise, ancak ve ancak, De Morgan, niceleyiciler), küme işlemleri ve Venn şeması problemleri, fonksiyon çeşitleri, grafik okuma, bileşke ve ters fonksiyon.",
        sections: [
          {
            heading: "1. Mantık ve Kümeler",
            bullets: [
              "<strong>Mantık Bağlaçları:</strong> p ∧ q (ikisi 1 ise 1) · p ∨ q (ikisi 0 ise 0) · <strong>p ⇒ q</strong> (sadece <strong>1 ⇒ 0 ≡ 0</strong>, '100 kuralı'!; dönüşüm: <strong>p ⇒ q ≡ p' ∨ q</strong>!) · <strong>p ⇔ q</strong> (ikisi aynıysa 1) · p ⊻ q (ya da: farklıysa 1). <strong>De Morgan:</strong> (p ∧ q)' ≡ p' ∨ q' · (∀x, P(x))' ≡ ∃x, P'(x). <strong>Karşıt Tersi:</strong> p ⇒ q ≡ q' ⇒ p'!",
              "<strong>Kümeler:</strong> n elemanlı kümenin <strong>alt küme sayısı = 2ⁿ</strong>, öz alt küme = 2ⁿ − 1. <strong>s(A ∪ B) = s(A) + s(B) − s(A ∩ B)</strong> · s(A × B) = s(A)·s(B). 3 dilli/gazeteli problemlerde Venn şemasını daima <strong>en içteki kesişimden</strong> doldurmaya başla!"
            ]
          },
          {
            heading: "2. Fonksiyonlar (TYT & AYT Ortak Temel!)",
            bullets: [
              "<strong>Fonksiyon, Bire Bir & Örten:</strong> Tanım kümesinde boşta eleman kalmaz ve her eleman yalnız 1 görüntüye gider (<strong>Dikey Doğru Testi</strong> grafiği tek noktada keser!). <strong>Yatay Doğru Testi</strong> grafiği en fazla 1 noktada kesiyorsa <strong>Bire Bir</strong>dir! Hem bire bir hem örtense <strong>tersi (f⁻¹)</strong> vardır.",
              "<strong>Ters & Bileşke Kuralları:</strong> f(a) = b ⇔ <strong>f⁻¹(b) = a</strong> · f(x) = ax + b ⇒ f⁻¹(x) = (x−b)/a · <strong>f(x) = (ax+b)/(cx+d) ⇒ f⁻¹(x) = (−dx+b)/(cx−a)</strong> (a ile d hem yer hem işaret değiştirir!). Bileşke: (f ∘ g)(x) = f(g(x)) ve <strong>(f ∘ g)⁻¹ = g⁻¹ ∘ f⁻¹</strong> (sıra ters döner!).",
              "<strong>Tek/Çift Fonksiyon & Öteleme:</strong> Çift: f(−x) = f(x) (y-eksenine göre simetrik!) · Tek: f(−x) = −f(x) (orijine göre simetrik!). f(x−a) grafiği <strong>a birim SAĞA</strong>, f(x)+b grafiği <strong>b birim YUKARI</strong> öteler!"
            ]
          }
        ]
      },
      {
        id: "tyt-mat-5",
        title: "Permütasyon, Kombinasyon, Binom, Olasılık ve Veri-İstatistik",
        tag: "2020–2026: 4 Banko Soru (TYT + AYT)",
        summary: "Sayma kuralları, tekrarlı/dairesel permütasyon, seçme (kombinasyon) ve geometri kesişimleri, Binom açılımı, koşullu olasılık ve medyan-mod-standart sapma.",
        sections: [
          {
            heading: "1. Sayma, Permütasyon, Kombinasyon, Binom ve Olasılık",
            bullets: [
              "<strong>Sıralama (Permütasyon) vs Seçme (Kombinasyon):</strong> Sıra önemliyse (fotoğraf dizilimi, şifre, yarış derecesi) <strong>P(n,r) = n!/(n−r)!</strong> · Tekrarlı permütasyon (ör. KEKİK, ızgara yol sorusu): <strong>n! / (a!·b!·c!)</strong>. Sıra önemsizse (ekip seçme, alt küme, doğru/üçgen oluşturma) <strong>C(n,r) = n! / [r!(n−r)!]</strong>! C(n,r) = C(n, n−r) ve C(n,0)+C(n,1)+...+C(n,n) = 2ⁿ.",
              "<strong>Binom Açılımı (AYT Her Yıl 1 Soru!):</strong> (a + b)ⁿ açılımında (n+1) terim vardır. Baştan (r+1). terim: <strong>C(n, r) · aⁿ⁻ʳ · bʳ</strong>! Katsayılar toplamı → değişkenlere 1 yaz; sabit terim → x'in üssünü 0 yapan r'yi bul!",
              "<strong>Olasılık & Koşullu Olasılık:</strong> P(A) = İstenen / Tüm · 0 ≤ P(A) ≤ 1 · P(A) + P(A') = 1 · <strong>'En az biri' sorusunda: 1 − P(Hiçbiri)!</strong> · Bağımsız olaylar: P(A∩B) = P(A)·P(B) · <strong>Koşullu Olasılık: P(A|B) = P(A∩B) / P(B)</strong> (örnek uzayı verilen B şartına daralt!)."
            ]
          },
          {
            heading: "2. Veri – İstatistik (Her Yıl 2 Banko Soru!)",
            bullets: [
              "<strong>Merkezi Eğilim Ölçüleri:</strong> <strong>Aritmetik Ortalama:</strong> Toplam / Adet · <strong>Medyan (Ortanca):</strong> Veriler küçükten büyüğe dizilince tam ortadaki (çift adette ortadaki ikisinin ortalaması!) · <strong>Mod (Tepe Değer):</strong> En çok tekrar eden sayı (tüm frekanslar eşitse mod YOK; eşit en çok tekrar varsa birden fazla mod olabilir!).",
              "<strong>Yayılım Ölçüleri:</strong> <strong>Açıklık (Ranj) = En Büyük − En Küçük</strong>. <strong>Standart Sapma (SS):</strong> Veriler ortalamadan ne kadar uzaklaşırsa SS o kadar BÜYÜR (en homojen/istikrarlı grup = SS'si EN KÜÇÜK grup; tüm veriler eşitse SS = 0!)."
            ]
          }
        ]
      }
    ]
  },

  // ==================== TYT GEOMETRİ ====================
  {
    id: "tyt-geometri",
    exam: "TYT",
    category: "Matematik & Geometri",
    name: "Geometri",
    icon: "📏",
    color: "#06b6d4",
    topics: [
      {
        id: "tyt-geo-1",
        title: "Doğruda ve Üçgende Açılar, Özel Dik Üçgenler ve Öklid",
        tag: "Görselli · Formüllü Atlas · 2-4 Soru!",
        diagrams: ["geo_triangles_angles"],
        summary: "Paralel doğrular (Z-U-M-kalem ucu), üçgende iç-dış açı ve açı-kenar bağıntıları, Pisagor üçlüleri, 30-60-90 / 45-45-90 / 15-75-90 özel üçgenleri ve 4 Öklid formülü.",
        sections: [
          {
            heading: "1. Doğruda & Üçgende Açılar ve Açı–Kenar Bağıntıları",
            bullets: [
              "<strong>Paralel Doğru Kuralları (d₁ ∥ d₂):</strong> <strong>Z (İç Ters):</strong> Açılar eşit · <strong>U (Karşı Durumlu):</strong> a + b = 180° · <strong>M (Zikzak):</strong> Sola bakanların toplamı = Sağa bakanların toplamı · <strong>Kalem Ucu:</strong> 3 iç açının toplamı = 360°!",
              "<strong>Üçgende Açılar:</strong> İç açılar = 180°, dış açılar = 360°. <strong>En kullanışlı kural:</strong> Bir dış açı, kendisine komşu olmayan <strong>iki iç açının toplamına eşittir!</strong> Bumerang (roket): İçteki 3 açının toplamı dış bükey açıya eşittir.",
              "<strong>Üçgen Eşitsizliği & Açı–Kenar:</strong> Her kenar diğer iki kenarın farkından büyük, toplamından küçüktür: <strong>|b − c| &lt; a &lt; b + c</strong>. Büyük açı karşısında büyük kenar! <strong>Dar açı (A &lt; 90°) ⇒ a² &lt; b² + c²</strong> · <strong>Geniş açı (A &gt; 90°) ⇒ a² &gt; b² + c²</strong>!"
            ]
          },
          {
            heading: "2. Özel Dik Üçgenler ve Öklid Bağıntıları",
            bullets: [
              "<strong>Özel Kenarlı Dik Üçgenler (Katlarıyla Bil!):</strong> <strong>3–4–5</strong> (6-8-10, 9-12-15, 12-16-20) · <strong>5–12–13</strong> · <strong>8–15–17</strong> · <strong>7–24–25</strong> · Dik kenarlar k ve 2k ise hipotenüs <strong>k√5</strong>; k ve 3k ise <strong>k√10</strong>!",
              "<strong>Özel Açılı Üçgenler:</strong> <strong>30°-60°-90°</strong> → a, a√3, 2a · <strong>45°-45°-90°</strong> → a, a, a√2 · <strong>30°-30°-120°</strong> → a, a, a√3 · <strong>15°-75°-90°</strong> → Hipotenüs yüksekliğin <strong>4 katıdır (a = 4h)</strong>!",
              "<strong>Öklid Bağıntıları (Dikten Dik İnince):</strong> <strong>h² = p · k</strong> · <strong>c² = p · (p+k)</strong> · <strong>b² = k · (p+k)</strong> · <strong>b · c = a · h</strong> · 1/h² = 1/b² + 1/c²!"
            ]
          }
        ]
      },
      {
        id: "tyt-geo-2",
        title: "Açıortay, Kenarortay, Eşlik, Benzerlik ve Üçgende Alan",
        tag: "Görselli · 2 Formüllü Atlas · 2-3 Soru!",
        diagrams: ["geo_bisector_median", "geo_similarity_area"],
        summary: "İç ve dış açıortay teoremleri, ağırlık merkezi (G), Muhteşem Üçlü, DAKİ, Tales ve Kelebek benzerliği ile üçgende 6 temel alan formülü.",
        sections: [
          {
            heading: "1. Açıortay, Kenarortay ve Muhteşem Üçlü",
            bullets: [
              "<strong>İç & Dış Açıortay:</strong> İç açıortayda <strong>c/m = b/n</strong> (kenarlar oranı = taban parçaları oranı!) ve uzunluk <strong>nₐ² = b·c − m·n</strong>. Açıortay üstündeki noktadan kollara inilen dikmeler eşittir! Dış açıortayda <strong>x/(x+a) = b/c</strong>.",
              "<strong>Kenarortay & Ağırlık Merkezi (G):</strong> G kenarortayı <strong>2k : k</strong> oranında böler ve üçgeni <strong>6 eşit alana (6S)</strong> ayırır. <strong>Muhteşem Üçlü:</strong> Dik üçgende 90°'den hipotenüse inen kenarortay hipotenüsün yarısıdır (|AD| = |BD| = |DC| = a/2)!",
              "<strong>DAKİ (İkizkenar Sihri):</strong> <strong>D</strong>ik + <strong>A</strong>çıortay + <strong>K</strong>enarortay + <strong>İ</strong>kizkenar — herhangi 2'si varsa diğer 2'si KESİN vardır!"
            ]
          },
          {
            heading: "2. Benzerlik (Tales · Kelebek) ve Üçgende Alan",
            bullets: [
              "<strong>Benzerlik Kuralları:</strong> İki açısı eşit üçgenler benzerdir (A.A.). Tales (paralel kesen) ve Kelebek (papyon) benzerliğinde benzerlik oranı <strong>k</strong> ise çevreler oranı <strong>k</strong>, <strong>alanlar oranı k²</strong>'dir! Eşit aralıklı paralel kesenlerde alanlar <strong>S, 3S, 5S, 7S...</strong> artar.",
              "<strong>Alan Formülleri:</strong> <strong>A = (a·hₐ)/2</strong> · <strong>Sinüslü: ½·b·c·sinA</strong> · <strong>Eşkenar: a²√3/4</strong> · <strong>Heron: √[u(u−a)(u−b)(u−c)]</strong> · Tepe noktası ortak üçgenlerin alanları tabanlarıyla orantılıdır; paralel iki doğru arasında tepe kayarsa ALAN DEĞİŞMEZ!"
            ]
          }
        ]
      },
      {
        id: "tyt-geo-3",
        title: "Çokgenler ve Özel Dörtgenler (Yamuk, Paralelkenar, Kare, Deltoid)",
        tag: "Görselli · Formüllü Atlas · 3-4 Banko Soru!",
        diagrams: ["geo_quadrilaterals"],
        summary: "Düzgün çokgen iç/dış açıları (beşgen, altıgen, sekizgen) ve yamuk, paralelkenar, eşkenar dörtgen, dikdörtgen, kare, deltoidin açı-uzunluk-alan formülleri.",
        sections: [
          {
            heading: "1. Düzgün Çokgenler (Her Yıl 1-2 Soru!)",
            bullets: [
              "<strong>n-gen Formülleri:</strong> İç açılar toplamı = <strong>(n−2)·180°</strong> · Dış açılar toplamı HER ZAMAN <strong>360°</strong>! Düzgün n-gende <strong>1 Dış Açı = 360°/n</strong> (önce dış açıyı bul, 180°'den çıkar!). Köşegen sayısı = n(n−3)/2.",
              "<strong>Düzgün Beşgen & Altıgen:</strong> Beşgen: Dış 72°, İç <strong>108°</strong> (tüm köşegenler eşit uzunlukta!). <strong>Düzgün Altıgen:</strong> Dış 60°, İç <strong>120°</strong>; 6 eşkenar üçgenden oluşur! Kısa köşegen = <strong>a√3</strong>, uzun köşegen = <strong>2a</strong>, Alan = <strong>6·(a²√3/4)</strong>!"
            ]
          },
          {
            heading: "2. Özel Dörtgenler Karşılaştırma & Alan Tablosu",
            table: {
              headers: ["Dörtgen", "Köşegen & Açı Özellikleri", "Alan & Kritik Formüller"],
              rows: [
                ["Yamuk (a ∥ c)", "Yan açılar toplamı 180°. İkizkenar yamukta iki dik inince yanlarda eşit (a−c)/2 parçalar!", "<strong>Orta taban = (a+c)/2</strong> · <strong>Alan = [(a+c)/2] · h</strong> · Köşegenler arası parça = (a−c)/2 · S₁·S₃ = S₂²"],
                ["Paralelkenar", "Karşılıklı kenar/açılar eşit; köşegenler birbirini ortalar ve 4 eşit alan (4S) oluşturur!", "<strong>Alan = a·hₐ = b·h_b = a·b·sinα</strong> · İçten kenar üzerine çizilen üçgenin alanı = Alan / 2!"],
                ["Eşkenar Dörtgen", "Tüm kenarlar eşit, köşegenler <strong>DİK kesişir ve AÇIORTAYDIR!</strong>", "<strong>Alan = (e · f) / 2 = a · h</strong> · Yükseklikler eşittir!"],
                ["Dikdörtgen & Kare", "Dikdörtgende köşegenler eşit ve ortalar. Karede köşegenler <strong>eşit, dik ve 45°-45° açıortay!</strong>", "Dikdörtgen: <strong>a·b</strong> · Kare: <strong>a² = e²/2</strong> (köşegen e = a√2)."],
                ["Deltoid", "İki ikizkenar üçgenin taban tabana birleşimi; köşegenler <strong>DİK</strong> kesişir, uzun köşegen simetri ekseni!", "<strong>Alan = (e · f) / 2</strong>"]
              ]
            }
          }
        ]
      },
      {
        id: "tyt-geo-4",
        title: "Katı Cisimler (Prizmalar, Küp, Silindir, Piramit, Koni, Küre)",
        tag: "Görselli · Formüllü Atlas · 2 Banko Soru!",
        diagrams: ["geo_solids"],
        summary: "Dik prizma, küp, dik silindir, piramit, dik koni ve kürenin hacim, yüzey alanı, cisim köşegeni, sıvı dökme ve açınım (karınca) formülleri.",
        sections: [
          {
            heading: "Katı Cisimler Hacim, Alan ve Açınım Formül Tablosu",
            table: {
              headers: ["Cisim", "Hacim (V)", "Yüzey Alanı (A) & Kritik Detay"],
              rows: [
                ["Dikdörtgenler Prizması", "<strong>V = a · b · c</strong>", "A = 2(ab + ac + bc) · <strong>Cismin Köşegeni: e = √(a² + b² + c²)</strong>"],
                ["Küp", "<strong>V = a³</strong>", "A = 6a² · Yüzey köşegeni = a√2 · <strong>Cismin köşegeni = a√3</strong>"],
                ["Dik Silindir", "<strong>V = π · r² · h</strong>", "Yanal = 2πrh · Tüm = 2πr² + 2πrh · Yanal açınımı 2πr × h dikdörtgeni!"],
                ["Dik Piramit", "<strong>V = (T_A · h) / 3</strong>", "A = T_A + Yanal Üçgenler · Kare piramitte yan yüz yüksekliği h_y² = h² + (a/2)²"],
                ["Dik Koni", "<strong>V = (π · r² · h) / 3</strong>", "Yanal = <strong>π·r·ℓ</strong> · <strong>Açınım: r/ℓ = α/360°</strong> (ℓ² = h² + r²)"],
                ["Küre", "<strong>V = (4/3)·π·r³</strong>", "<strong>Yüzey Alanı = 4·π·r²</strong> · Merkezden d uzaklıkta kesit: r_kesit² = R² − d²"]
              ]
            }
          }
        ],
        callout: {
          type: "tip",
          title: "TYT Katı Cisim Yeni Nesil İpuçları",
          text: "1) Birim küp çıkarma/ekleme sorularında köşeden çıkarılan 1 küp yüzey alanını DEĞİŞTİRMEZ; yüzey ortasından çıkarılan +4 birim kare artırır! 2) Eğilen silindirde su yüzeyi daima yere paraleldir → V_su = πr²·[(h₁+h₂)/2]!"
        }
      }
    ]
  },

  // ==================== TYT TÜRKÇE ====================
  {
    id: "tyt-turkce",
    exam: "TYT",
    category: "Türkçe & Sosyal",
    name: "Türkçe",
    icon: "📖",
    color: "#ec4899",
    topics: [
      {
        id: "tyt-tr-1",
        title: "Ses Bilgisi, Yazım Kuralları ve Noktalama İşaretleri",
        tag: "2020–2026: 4-5 Banko Soru!",
        summary: "Tüm ses olayları (ünlü düşmesi/daralması, yumuşama, benzeşme, türeme), birleşik kelime yazımı, de/ki/mi, büyük harfler ve virgül-noktalı virgül-iki nokta ayrımları.",
        sections: [
          {
            heading: "1. Ses Olayları (ÖSYM'nin Sevdiği Gizli Örnekler)",
            bullets: [
              "<strong>Ünlü Düşmesi:</strong> İkinci hecede dar ünlü (ağız→ağzı, beyin→beyni, alın→alnı); türetilirken düşenler (ÖSYM bayılır!): <strong>oyun-a → oyna-, ayır-ıl → ayrıl-, kavuş-ak → kavşak, çevre (çevir-e), uyku (uyu-ku), yanlış (yanıl-ış), yalnız (yalın-ız), ilerle- (ileri-le), sarar- (sarı-ar)</strong>!",
              "<strong>Ünlü Daralması:</strong> a/e ile biten fiile '-yor' gelince (bekle-yor → bekliyor, anla-yor → anlıyor, git-me-yor → gitmiyor!) + <strong>de-, ye-, ne</strong> (diyen, yiyecek, niye!). Dikkat: 'geliyor, bakıyor' daralma DEĞİLDİR (yardımcı ünlüdür!).",
              "<strong>Ünsüz Benzeşmesi (Fıstıkçı Şahap: f,s,t,k,ç,ş,h,p):</strong> Sert ünsüzle biten sözcüğe c,d,g ile başlayan ek gelirse ç,t,k'ye sertleşir (dolap-ta, 1923'te, unut-kan, aş-çı, bit-ki, seç-kin).",
              "<strong>Ünsüz Yumuşaması (p,ç,t,k → b,c,d,g,ğ):</strong> kitap→kitabı, ağaç→ağacı, çok→çoğu, <strong>adım (at-ım), giden (git-en), ak-ar→ağar-</strong>! Yabancı/tek heceli bazı sözcüklerde yumuşama olmaz (hukuku, ahlakı, milleti, topu, sütü).",
              "<strong>Ünsüz Türemesi & Düşmesi:</strong> Türeme: his+etmek→hissetmek, af+etmek→affetmek, hak+ı→hakkı, şık+ı→şıkkı. Düşme: küçük+cük→küçücük, yüksek+l→yüksel-, alçak+l→alçal-, kaldır- (kalk-dır), ast+teğmen→asteğmen!"
            ]
          },
          {
            heading: "2. Yazım Kuralları (Her Yıl 2 Banko Soru!)",
            bullets: [
              "<strong>Birleşik Kelime Altın Kuralı:</strong> Kelimelerden biri/ikisi <strong>anlam değişmesine uğrarsa</strong> (aslanağzı, kuşburnu, hanımeli, bülbülyuvası) VEYA <strong>ses olayı varsa</strong> (hissetmek, kaybolmak, affetmek, emretmek) BİTİŞİK! İkinci kelime anlamını koruyorsa <strong>AYRI</strong>: <strong>köpek balığı, çalı kuşu, hafta sonu, hafta içi, art arda, yan yana, peş peşe, her şey, hiçbir, birkaç, biraz, pek çok, sağ ol, hoş geldin, fark etmek, terk etmek, arz etmek!</strong>",
              "<strong>İstisnalar (Daima Bitişik!):</strong> <strong>vazgeçmek, varsaymak, öngörmek, elvermek, başvurmak, başbakan/başöğretmen, olağanüstü, ayaküstü, bilinçaltı, akşamüstü</strong> (somut yer bildirmeyen alt/üst/üzeri bitişik; 'yer altı suyu, böbrek üstü bezi' somut olduğu için AYRI!).",
              "<strong>Büyük Harf Kuralları:</strong> Belirli tarih varsa ay/gün büyük (15 Mayıs Salı), yoksa küçük! <strong>İl, ilçe, köy, belde, semt</strong> küçük (Ankara ili, Çankaya ilçesi); <strong>mahalle, meydan, bulvar, cadde, sokak</strong> BÜYÜK! <strong>Gazete, dergi, tablo</strong> sözcükleri küçük (Hürriyet gazetesi — Resmî Gazete hariç!). Yön adları isimden önce büyük (Doğu Anadolu), sonra küçük (Anadolu'nun doğusu). Kurum/kuruluş adlarına gelen ekler kesmeyle <strong>AYRILMAZ</strong> (Türk Dil Kurumuna — Avrupa Birliği'ne hariç!).",
              "<strong>En Sık Sorulan Yazım Sözcükleri:</strong> <strong>yalnız, yanlış, şoför, egzersiz, sürpriz, orijinal, entelektüel, laboratuvar, doküman, dinozor, unvan, herkes, kravat, tıraş, koleksiyon, inisiyatif, rastlantı, makine, dinozor, şarj, espri, meyve, stajyer, kirpik, kibrit, elektrik!</strong>"
            ]
          },
          {
            heading: "3. Noktalama İşaretleri (Her Yıl 2 Banko Soru!)",
            bullets: [
              "<strong>Noktalı Virgül (;):</strong> Virgülün yetmediği yerde kullanılır — <strong>cümlede hiç virgül yoksa noktalı virgül KULLANILMAZ!</strong> 3 görevi: 1) Tür/takım ayırma (Elma, armut; pırasa, ıspanak), 2) İçinde virgül olan sıralı cümleleri ayırma, 3) Özneden sonra eş görevli sözcükler virgülle ayrılmışsa özneyi belirginleştirme!",
              "<strong>İki Nokta (:):</strong> Kendisinden sonra <strong>tam cümle</strong> geliyorsa büyük harf, yalnız <strong>örnekler</strong> sıralanıyorsa küçük harf başlar!",
              "<strong>Virgülün ASLA Konulmadığı 5 Yer:</strong> 1) Bağlaçlardan (ve, veya, ya da, hem...hem, ne...ne, de/da) önce/sonra · 2) Tek zarf-fiilden (-ıp, -ınca, -arak) sonra (art arda 2 zarf-fiil varsa araya konur!) · 3) Şart eki (-sa/-se)'den sonra · 4) İsim/sıfat tamlamalarının arasına · 5) 'mı/mi' zarf-fiil göreviyle (-ınca anlamında) kullanıldıysa ('Hava karardı mı eve döneriz')!"
            ]
          }
        ]
      },
      {
        id: "tyt-tr-2",
        title: "Sözcük Yapısı, Sözcük Türleri, Fiilimsiler ve Cümle Ögeleri",
        tag: "2020–2026: 3-4 Soru",
        summary: "Kök-ek (yapım/çekim), isim-sıfat-zamir-zarf-edat-bağlaç ayrımları, 3 fiilimsi türü, fiilde çatı ve cümle ögeleri / cümle türleri.",
        sections: [
          {
            heading: "1. Sözcük Yapısı & Sözcük Türleri",
            bullets: [
              "<strong>Yapım vs Çekim Eki:</strong> Yapım eki sözcüğün anlamını veya türünü değiştirir (türemiş sözcük!). Tüm <strong>fiilimsi ekleri yapım ekidir!</strong> <strong>ÖSYM Tuzağı (İyelik vs Belirtme '-ı/-i'):</strong> Başına 'onun' getirebiliyorsan <strong>İyelik</strong> ('Evi çok büyük'); 'neyi/kimi' sorusuna yanıt veriyorsa <strong>Belirtme hâl eki</strong> ('Evi temizledi')!",
              "<strong>Sıfat – Zamir – Zarf Ayrımı:</strong> İsmi niteler/belirtirse <strong>Sıfat</strong> ('Güzel ev', 'Bu kitap'); ismin yerini tutarsa <strong>Zamir</strong> ('Bu çok güzel', 'Biri geldi'); fiili, fiilimsiyi, sıfatı veya başka zarfı nitelerse <strong>Zarf</strong> ('Güzel konuştu', 'Çok hızlı koştu')!",
              "<strong>Edat vs Bağlaç ('ile' & 'yalnız/ancak'):</strong> 'ile' yerine <strong>'ve'</strong> geliyorsa <strong>Bağlaç</strong>, gelmiyorsa <strong>Edat</strong>! 'yalnız/ancak' yerine <strong>'sadece'</strong> geliyorsa <strong>Edat</strong>, <strong>'ama/fakat'</strong> geliyorsa <strong>Bağlaç</strong>!"
            ]
          },
          {
            heading: "2. Fiilimsiler, Fiilde Çatı ve Cümle Ögeleri",
            bullets: [
              "<strong>3 Fiilimsi Kodu:</strong> <strong>İsim-Fiil:</strong> ma-ış-mak (kalıcı ad: dolma, ekmek, çakmak, dondurma fiilimsi DEĞİL!) · <strong>Sıfat-Fiil:</strong> an-ası-mez-ar-dik-ecek-miş (yüklemdeki zaman ekiyle karıştırma!) · <strong>Zarf-Fiil:</strong> Ken-yalı-asiye-emadan-ince-ip-arak-dıkça-e...e-r...mez-maksızın-casına!",
              "<strong>Cümle Ögeleri (YÖN Sırası — Her Yıl 1 Soru!):</strong> Daima 1) <strong>Yüklem</strong> → 2) <strong>Özne</strong> (Kim/Ne?) → 3) <strong>Nesne</strong> (Neyi/Kimi: Belirtili; Ne: Belirtisiz) → 4) <strong>Dolaylı Tümleç</strong> (-e/-de/-den) → 5) <strong>Zarf Tümleci</strong> (Nasıl, Ne zaman, Niçin, Ne kadar). <strong>Tamlamalar, deyimler, birleşik fiiller ve fiilimsi grupları ASLA bölünmez!</strong>",
              "<strong>Vurgu & Ara Söz:</strong> Fiil cümlesinde vurgu yüklemden hemen önceki ögededir; isim cümlesinde vurgu yüklemin kendisindedir!"
            ]
          }
        ]
      },
      {
        id: "tyt-tr-3",
        title: "Sözcük/Cümlede Anlam ve Paragraf Taktikleri",
        tag: "2020–2026: 31-33 Soru! (TYT'nin %80'i)",
        summary: "Anlam ilişkileri, düşünceyi geliştirme yolları, paragrafta ana/yardımcı düşünce, yapı (ikiye bölme, akış bozan, yer değiştirme) ve hız/isabet stratejileri.",
        sections: [
          {
            heading: "1. Paragrafta 5 Altın Çözüm Tekniği",
            bullets: [
              "<strong>Soru Kökü Önceliği:</strong> Önce soru kökünü oku (olumlu/olumsuz çiz!). <strong>Değinilmemiştir / Ulaşılamaz</strong> sorularında şıklardan 2-3 anahtar kelime seçip metinde hızlı tarama yap; en soyut veya abartılı ('yalnızca, her zaman, hiç') şıktan şüphelen!",
              "<strong>Ana Düşünce Nerede Saklı?</strong> Yazar asıl mesajı genellikle <strong>'ancak, fakat, oysa, ne var ki, kısacası, bu nedenle, dolayısıyla'</strong> bağlaçlarından hemen sonra veya son 2 cümlede verir! Metnin tamamını kapsayan en kapsamlı yargı ana düşüncedir.",
              "<strong>Akışı Bozan Cümle & İkiye Bölme:</strong> Konunun farklı bir yönüne/bakış açısına geçilen ve bir önceki cümleyle bağlantı zamiri ('bu, o, ayrıca, çünkü') taşımayan cümle <strong>yeni paragrafın başıdır</strong>! Akışı bozan cümleyi çıkarınca (n−1). ve (n+1). cümleler birbirine kusursuz bağlanır.",
              "<strong>Düşünceyi Geliştirme Yolları:</strong> Tanımlama ('...nedir?' yanıtı), Karşılaştırma ('en, daha, oysa, ise'), Örnekleme, Tanık Gösterme (ünlü kişinin <strong>sözüyle birlikte</strong> verilmesi — sadece adı geçiyorsa örneklemedir!), Sayısal Veriler, Benzetme."
            ]
          },
          {
            heading: "2. Cümlede Anlam Kalıpları (Her Yıl 3-4 Soru!)",
            bullets: [
              "<strong>Üslup (Biçem) vs İçerik (Konu):</strong> 'Ne anlatıyor?' → <strong>İçerik</strong>; 'Nasıl anlatıyor (sade dil, devrik cümle, akıcı anlatım)?' → <strong>Üslup</strong>!",
              "<strong>Kinaye · Dolaylama · Ad Aktarması:</strong> Kinaye (hem gerçek hem mecaz ama asıl kastedilen mecaz: 'Taş attı da kolu mu yoruldu?') · Dolaylama (tek kelimeyi birden çok sözle: 'yavru vatan', 'file bekçisi', 'beyaz altın') · Ad Aktarması (benzetme amacı olmadan parça-bütün/yazar-eser: 'Orhan Kemal'i okudum', 'Soba yanıyor').",
              "<strong>Neden–Sonuç vs Amaç–Sonuç vs Koşul:</strong> '…için' yerine <strong>'…amacıyla'</strong> geliyorsa Amaç–Sonuç (henüz gerçekleşmemiş!); <strong>'…nedeniyle'</strong> geliyorsa Neden–Sonuç (gerçekleşmiş!)."
            ]
          }
        ]
      }
    ]
  },

  // ==================== TYT TARİH ====================
  {
    id: "tyt-tarih",
    exam: "TYT",
    category: "Türkçe & Sosyal",
    name: "Tarih",
    icon: "🏛️",
    color: "#d97706",
    topics: [
      {
        id: "tyt-tar-1",
        title: "İlk/Orta Çağ, İslamiyet Öncesi ve Türk-İslam Tarihi",
        tag: "2020–2026: 2 Banko Soru",
        summary: "Tarih bilimi, Anadolu & Mezopotamya uygarlıkları, İslamiyet öncesi Türk devlet teşkilatı (Kut, Kurultay, Töre, Orhun, Uygurlar) ve Türk-İslam devletleri (Karahanlı, Gazneli, Selçuklu).",
        sections: [
          {
            heading: "1. İlk Çağ Uygarlıkları ve İslamiyet Öncesi Türkler",
            bullets: [
              "<strong>Tarih Bilimi:</strong> Olay (kısa, somut, yeri/zamanı belli: Malazgirt) vs Olgu (uzun süreç: Anadolu'nun Türkleşmesi). Tarihte deney ve gözlem YOKTUR; olaylar yaşandığı dönemin şartlarına göre değerlendirilir!",
              "<strong>Anadolu Uygarlıkları:</strong> <strong>Hititler</strong> (Pankuş Meclisi, Tavananna kraliçe, Anal yıllıklar → objektif tarih!, Kadeş ilk yazılı antlaşma) · <strong>Frigler</strong> (tarım yasaları — saban kıran idam!, Fibula çengelli iğne, Tapates halı) · <strong>Lidyalılar</strong> (parayı buldu, Kral Yolu) · <strong>İyonlar</strong> (şehir devletleri, özgür düşünce, Thales/Pisagor/Hipokrat) · <strong>Urartular</strong> (sulama kanalları, taş işçiliği, ahiret inancı oda mezarlar!).",
              "<strong>İslamiyet Öncesi Türk Devlet Geleneği:</strong> <strong>Kut</strong> (yönetme yetkisinin Gök Tanrı'dan kan yoluyla hanedana verilmesi → <strong>taht kavgalarına ve devletlerin kısa ömürlü olmasına</strong> yol açtı!) · <strong>İkili Teşkilat</strong> (Doğu merkez Kağan, Batı Yabgu — federal yapı!) · <strong>Kurultay/Toy</strong> (danışma meclisi, Hatun da katılır!) · <strong>Töre</strong> (yazısız hukuk — Kağan bile töreye uymak zorundadır!).",
              "<strong>Devletler:</strong> Asya Hun (Mete Han — Onlu Ordu Sistemi!) · Kavimler Göçü (375 — Avrupa'da feodalite ve bugünkü milletler oluştu, İlk Çağ bitti!) · I. Köktürk (Türk adıyla ilk) · II. Köktürk (<strong>Orhun Yazıtları</strong> — ilk Türkçe yazılı siyasetname!) · <strong>Uygurlar</strong> (yerleşik hayata geçen ilk Türk devleti, Manihaizm, hareketli harf matbaa, fresko/minyatür, tarım!)."
            ]
          },
          {
            heading: "2. Türk-İslam Tarihi & Türkiye Selçuklu",
            bullets: [
              "<strong>Talas Savaşı (751):</strong> Karlukların Abbasilere destek vermesiyle Türk-Arap yakınlaşması ve İslamiyet'e toplu geçiş hızlandı; kâğıt Çin dışına yayıldı!",
              "<strong>İlk Türk-İslam Devletleri:</strong> <strong>Karahanlılar</strong> (Orta Asya'da ilk, resmî dil Türkçe, ilk kervansaray/ribat & bimarhane) · <strong>Gazneliler</strong> (Sultan unvanını ilk kullanan Gazneli Mahmut, Hindistan'a 17 sefer) · <strong>Büyük Selçuklu</strong> (1040 Dandanakan kuruluş, <strong>1071 Malazgirt</strong> Anadolu'nun kapısı açıldı; Nizamülmülk → <strong>İkta Sistemi</strong> & Nizamiye Medreseleri; Atabeylik!).",
              "<strong>Anadolu Selçuklu & Beylikler:</strong> 1. Beylikler (Saltuklu, Mengücek-Divriği Ulu Cami, Danişment-Yağıbasan ilk medrese, Artuklu-El Cezeri, Çaka ilk denizci!). 1176 Miryokefalon (Anadolu kesin Türk yurdu!), 1243 Kösedağ (Moğol yenilgisi → 2. Beylikler!)."
            ]
          }
        ]
      },
      {
        id: "tyt-tar-2",
        title: "Osmanlı Devleti, Millî Mücadele ve Atatürk İlkeleri",
        tag: "2020–2026: 3 Banko Soru!",
        summary: "Osmanlı kuruluş-yükselme teşkilatı (Tımar, Devşirme, İstimalet, Millet), Tanzimat-Meşrutiyet, Millî Mücadele genelge-kongre-cepheleri, Lozan ve 6 Atatürk İlkesi.",
        sections: [
          {
            heading: "1. Osmanlı Devlet Teşkilatı & Demokratikleşme",
            bullets: [
              "<strong>Temel Politikalar:</strong> <strong>İstimalet</strong> (Balkanlarda hoşgörü ve inanç özgürlüğü) · <strong>İskân</strong> (fethedilen Rumeli topraklarına Türkmen yerleştirme → kalıcılık!) · <strong>Tımar Sistemi</strong> (toprağın mülkiyeti devlette, işletme köylüde; vergi toplanır, hazineden para çıkmadan <strong>Tımarlı Sipahi</strong> beslenir, üretim sürekli kalır!) · <strong>Devşirme</strong> (Kapıkulu/Yeniçeri + Enderun devlet adamı → merkezi otorite!) · <strong>Millet Sistemi</strong> (ırk değil din/mezhep temelli!).",
              "<strong>Demokratikleşme Adımları:</strong> <strong>1808 Sened-i İttifak</strong> (Padişahın yetkisi ilk kez ayanlar karşısında sınırlandı) · <strong>1839 Tanzimat Fermanı</strong> (herkes kanun önünde eşit, hukuk üstünlüğü!) · <strong>1856 Islahat Fermanı</strong> (gayrimüslimlere geniş haklar) · <strong>1876 I. Meşrutiyet</strong> (Kanun-i Esasi — ilk anayasa & Meclis-i Mebusan!) · <strong>1908 II. Meşrutiyet</strong> (çok partili hayata geçiş)."
            ]
          },
          {
            heading: "2. Millî Mücadele Kronolojisi ve 6 Atatürk İlkesi",
            bullets: [
              "<strong>Hazırlık Dönemi (Her Yıl Sorulur!):</strong> 19 Mayıs 1919 Samsun → <strong>Havza Genelgesi</strong> (ilk miting ve protesto çağrısı) → <strong>Amasya Genelgesi</strong> (Kurtuluş Savaşı'nın <strong>amaç, gerekçe ve yöntemi</strong>: 'Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır!' — ilk kez ulusal egemenlik vurgusu!) → <strong>Erzurum Kongresi</strong> (Toplanış bölgesel, kararlar ulusal; ilk kez <strong>millî sınırlar</strong> & manda-himaye reddi!) → <strong>Sivas Kongresi</strong> (Tam ulusal; tüm cemiyetler tek çatıda, İrade-i Milliye gazetesi, Temsil Heyeti tüm yurdu temsil eder!) → <strong>Amasya Görüşmeleri</strong> (İstanbul Hükûmeti Temsil Heyeti'ni resmen tanıdı!) → <strong>Misakımillî</strong> → <strong>23 Nisan 1920 TBMM</strong>.",
              "<strong>Cepheler & Lozan:</strong> Doğu (Gümrü Ant. — ilk askerî/siyasi zafer) · Güney (1921 Ankara Ant.) · Batı: I. İnönü (Teşkilat-ı Esasiye, İstiklal Marşı, Londra, Moskova) → II. İnönü → Kütahya-Eskişehir (Başkomutanlık + Tekâlif-i Milliye) → <strong>Sakarya</strong> (son savunma) → <strong>Büyük Taarruz</strong> → Mudanya → <strong>Lozan (24 Temmuz 1923)</strong> (kapitülasyonlar kalktı, bağımsız Türkiye tanındı!).",
              "<strong>6 Atatürk İlkesi Anahtarları:</strong> <strong>Cumhuriyetçilik</strong> (egemenlik, seçim, TBMM, kadınlara seçme-seçilme) · <strong>Milliyetçilik</strong> (bağımsızlık, TTK, TDK, Kabotaj, İstiklal Marşı) · <strong>Halkçılık</strong> (eşitlik, Soyadı Kanunu, Aşar vergisi kaldırılması, sosyal devlet) · <strong>Devletçilik</strong> (ekonomide devlet yatırımı: Sümerbank, Etibank, 1. Beş Yıllık Sanayi Planı) · <strong>Laiklik</strong> (Saltanat/Halifelik/Şeriye kaldırılması, Medeni Kanun, Tevhid-i Tedrisat) · <strong>İnkılapçılık</strong> (çağdaşlaşma, yenilik, dinamizm)."
            ]
          }
        ]
      }
    ]
  },

  // ==================== TYT COĞRAFYA ====================
  {
    id: "tyt-cografya",
    exam: "TYT",
    category: "Türkçe & Sosyal",
    name: "Coğrafya",
    icon: "🌍",
    color: "#14b8a6",
    topics: [
      {
        id: "tyt-cog-1",
        title: "Harita, Dünya Hareketleri, İklim, Basınç-Rüzgâr ve Yer Şekilleri",
        tag: "Görselli · 2 Atlas · 2020–2026: 2-3 Soru!",
        diagrams: ["cog_earth", "cog_isohips_rain_pyramids"],
        summary: "Coğrafi konum, günlük/yıllık hareket, izohips okuma, sıcaklık-basınç-rüzgâr-yağış türleri, büyük iklim tipleri ile iç ve dış kuvvetler.",
        sections: [
          {
            heading: "1. Coğrafi Konum, Hareketler ve Harita / İzohips",
            bullets: [
              "<strong>Türkiye'nin Matematik Konumu (36°–42° K · 26°–45° D):</strong> Orta kuşakta (4 mevsim belirgin, Akdeniz iklimi, Batı rüzgârları, cephe yağışı — ABCD!), Kuzey Yarım Küre'de (güneye bakan yamaç sıcak = Bakı, kuzeyden soğuk rüzgâr, gölge daima kuzeye düşer!), doğu-batı arası 19 meridyen × 4 dk = 76 dk yerel saat farkı!",
              "<strong>Günlük vs Yıllık Hareket:</strong> Günlük (eksen) hareket: gece-gündüz ardalanması, yerel saat farkı, meltem rüzgârı, sürekli rüzgâr sapması (Coriolis). Yıllık + Eksen Eğikliği (23°27'): mevsimler, gece-gündüz süresi değişimi, muson rüzgârları, dönenceler!",
              "<strong>İzohipsler:</strong> Çizgiler sıklaşırsa <strong>eğim ARTAR</strong> (falez, şelale, çentik vadi). Akarsuyun geçtiği yerde ters V (yükseltiye doğru) = <strong>Vadi</strong>; alçağa doğru V = <strong>Sırt</strong>. İç içe oklar = <strong>Çukur/Krater</strong>. İki tepe arası = Boyun."
            ]
          },
          {
            heading: "2. İklim Elemanları, Büyük İklimler ve İç–Dış Kuvvetler",
            bullets: [
              "<strong>Basınç & Rüzgârlar:</strong> 0° Termik AB (yağışlı), 30° Dinamik YB (alçalıcı hava → <strong>büyük çöller!</strong>), 60° Dinamik AB (cephe yağışı), 90° Termik YB. Rüzgâr daima <strong>YB → AB</strong> eser; KYK'da sağa sapar! <strong>Föhn rüzgârı</strong> dağdan aşağı inerken her 100 m'de 1°C ısınır, kurutucu etki yapar.",
              "<strong>3 Yağış Türü & İklimler:</strong> Yamaç (Karadeniz/Toros), Konveksiyonel (İç Anadolu Kırkikindi / Ekvator), Cephe (Akdeniz kış yağışı / 60°). <strong>Akdeniz İklimi:</strong> Yazlar sıcak-kurak, kışlar ılık-yağışlı, bitki örtüsü <strong>Maki</strong> (zeytin, defne, zakkum), toprak <strong>Terra Rossa</strong>!",
              "<strong>İç & Dış Kuvvetler:</strong> Orojenez (kıvrım: Toros/Kuzey Anadolu; kırık <strong>Horst–Graben: Ege!</strong>) · Epirojenez (kıta yükselme/alçalma) · <strong>Karstik Şekiller (Kalker → Akdeniz!):</strong> Aşınım: Lapya, Dolin, Uvala, Polye, Obruk, Mağara; Birikim: Sarkıt, Dikit, Traverten (Pamukkale!). Akarsu birikimi: <strong>Delta Ovası</strong> (Çukurova, Bafra, Çarşamba — kıta sahanlığı geniş, gelgit az!)."
            ]
          }
        ]
      },
      {
        id: "tyt-cog-2",
        title: "Nüfus Piramitleri, Göçler, Bölge Türleri ve Doğal Afetler",
        tag: "Görselli · 2020–2026: 3 Banko Soru!",
        diagrams: ["cog_isohips_rain_pyramids"],
        summary: "Nüfus piramidi okuma, göç nedenleri, şekilsel/işlevsel bölgeler ve doğal afetlerin dünya/Türkiye dağılışı (her yıl kesin soru!).",
        sections: [
          {
            heading: "1. Nüfus Piramitleri ve Bölgeler",
            bullets: [
              "<strong>5 Piramit Yorumu:</strong> Kenarları içe çökük (doğum ↑ ölüm ↑ → az gelişmiş) · Düzgün üçgen (doğum ↑ ölüm ↓ → gelişmekte) · Asimetrik/tabanı daralan (doğum hızla düşüyor!) · <strong>Arı kovanı</strong> (doğum ↓ yaşlı ↑ → gelişmiş Avrupa) · <strong>Çan</strong> (doğum yeniden artmış → ABD/Kanada).",
              "<strong>Bölge Sınırları (ÖSYM Banko!):</strong> <strong>Şekilsel Doğal Bölgeler</strong> (dağ, iklim, bitki) sınırları ÇOK YAVAŞ değişir ve genellikle net çizgiyle ayrılmaz (geçişlidir). <strong>Beşerî / Siyasi / İşlevsel Bölgeler</strong> (AB, NATO, sanayi, tarım, kalkınma projeleri) sınırları KISA SÜREDE değişebilir veya ortadan kalkabilir!"
            ]
          },
          {
            heading: "2. Doğal Afetler (2020–2026 Her Yıl 1 Banko Soru!)",
            bullets: [
              "<strong>Jeolojik (Aniden Oluşanlar):</strong> <strong>Deprem, Volkanizma ve Tsunami</strong> levha sınırlarıyla birebir örtüşür: Pasifik Ateş Çemberi (Japonya, Şili, Endonezya) ve Alp–Himalaya Kuşağı (Türkiye, İtalya, İran!). Depremlerin iklimle İLGİSİ YOKTUR!",
              "<strong>Klimatik / Hidrolojik & Jeomorfolojik:</strong> <strong>Heyelan (Toprak Kayması):</strong> Eğim + Bol Yağış + Killi/Tabakalı Toprak (Türkiye'de en çok Doğu Karadeniz, <strong>ilkbaharda</strong> kar erimesiyle! Ağaçlandırma heyelanı TEK BAŞINA önleyemez!). <strong>Erozyon:</strong> Kurak iklim + cılız bitki örtüsü (İç ve Güneydoğu Anadolu — ağaçlandırma ve taraçalama ile önlenir!). <strong>Çığ:</strong> Doğu Anadolu yüksek eğimli karlı yamaçlar. <strong>Tropikal Siklon (Kasırga):</strong> Okyanus kıyıları & dönenceler arası (Türkiye'de okyanusa kıyısı olmadığı için görülmez!)."
            ]
          }
        ]
      }
    ]
  },

  // ==================== TYT FELSEFE & DİN ====================
  {
    id: "tyt-felsefe",
    exam: "TYT",
    category: "Türkçe & Sosyal",
    name: "Felsefe",
    icon: "🧠",
    color: "#a855f7",
    topics: [
      {
        id: "tyt-fel-1",
        title: "Felsefenin Temel Disiplinleri ve Çağlar Boyu Filozoflar",
        tag: "2020–2026: 5 Banko Soru",
        summary: "Felsefi düşüncenin özellikleri, Bilgi (Epistemoloji), Varlık (Ontoloji), Ahlak (Etik), Siyaset, Sanat, Bilim, Din felsefesi ve MÖ 6. yy'dan 20. yy'a filozoflar.",
        sections: [
          {
            heading: "1. Felsefi Düşüncenin Özellikleri ve Temel Akımlar",
            bullets: [
              "<strong>Felsefenin 6 Temel Özelliği:</strong> <strong>Öznel</strong> (filozofa göre değişir) · <strong>Refleksif</strong> (düşünme üzerine yeniden düşünme) · <strong>Yığılımlı / Kümülatif</strong> (bilim gibi ilerlemez, yeni görüş eskiyi çürütmez, birikerek çoğalır!) · <strong>Eleştirel ve Sorgulayıcı</strong> (dogmatik değil!) · <strong>Tutarlı ve Sistemli</strong> · <strong>Evrensel</strong> (tüm insanlığı ilgilendiren sorular!)."
            ],
            table: {
              headers: ["Akım", "Temel Görüş (Tek Satır Anahtar)", "Önemli Temsilciler"],
              rows: [
                ["Rasyonalizm (Akılcılık)", "Doğru bilginin kaynağı AKILDIR; doğuştan (a priori) bilgiler vardır.", "Sokrates, Platon, Aristoteles, Descartes, Hegel"],
                ["Empirizm (Deneycilik)", "Zihin doğuşta boş levhadır (Tabula Rasa); bilgi DENEY ve DUYU ile gelir.", "John Locke, David Hume"],
                ["Kritisizm (Eleştiricilik)", "Bilgi deneyle başlar ama aklın kategorileriyle işlenir (Akıl + Deney sentezi!).", "Immanuel Kant"],
                ["Pozitivizm (Olguculuk)", "Yalnızca bilimsel/deneysel olgular bilinebilir; metafizik reddedilir.", "Auguste Comte"],
                ["Entüisyonizm (Sezgicilik)", "Hakikate akıl/deney değil SEZGİ (kalp gözü) ile doğrudan ulaşılır.", "Gazali, Henri Bergson"],
                ["Pragmatizm (Faydacılık)", "Doğru bilgi, yaşamda İŞE YARAYAN (pratik fayda sağlayan) bilgidir.", "William James, John Dewey"],
                ["Fenomenoloji (Öz Bilimi)", "Ön yargıları paranteze alarak (paranteze alma) varlığın ÖZÜNE ulaşılır.", "Edmund Husserl"],
                ["Egzistansiyalizm", "Varoluş özden önce gelir; insan kendi özgür seçimleriyle kendini yaratır.", "Jean-Paul Sartre"]
              ]
            }
          },
          {
            heading: "2. Dönemlere Göre Filozoflar & Ahlak/Siyaset/Din Kavramları",
            bullets: [
              "<strong>İlk Çağ (MÖ 6. yy – MS 2. yy):</strong> Doğa filozofları <strong>Arkhe (ilk neden)</strong> aradı: Thales (su), Herakleitos (ateş — <em>'Aynı nehirde iki kez yıkanılmaz'</em>: sürekli değişim!), Parmenides (değişim yanılsama, varlık birdir), Demokritos (atom!). <strong>Sofistler</strong> (Protagoras: <em>'İnsan her şeyin ölçüsüdür'</em> — görecelik/rölativizm!). <strong>Sokrates</strong> (ironi + maiotik doğurtma), <strong>Platon</strong> (İdealar dünyası vs Gölgeler/Mağara), <strong>Aristoteles</strong> (Altın Orta — ölçülülük ahlakı!).",
              "<strong>MS 2.–15. yy (Orta Çağ):</strong> Hristiyan felsefesi (Patristik/Skolastik — inanç merkezli, dogmatik: Augustinus, Anselmus, Aquinas). <strong>İslam Felsefesi:</strong> Farabi (El-Medinetü'l Fazıla), İbn Sina (El-Kanun fi't-Tıb), Gazali (sezgi/kalp gözü), İbn Rüşd (akıl ile din çelişmez — çift hakikat!), İbn Haldun (Mukaddime — devletler canlı gibi doğar-büyür-ölür!).",
              "<strong>15–19. yy (Rönesans & Aydınlanma):</strong> <strong>Descartes</strong> (<em>'Düşünüyorum o hâlde varım'</em> — metodik şüphe, düalizm: ruh+madde), <strong>Bacon</strong> (tümevarım, 'Bilgi güçtür', idollerden arınma), <strong>Hobbes/Locke/Rousseau</strong> (Toplumsal Sözleşme!), <strong>Kant</strong> (Ödev Ahlakı — niyet önemli, çıkar değil!), <strong>Hegel</strong> (Diyalektik İdealizm: Tez–Antitez–Sentez), <strong>Marx</strong> (Diyalektik Materyalizm), <strong>Nietzsche</strong> (Üstinsan, değerleri yeniden yaratma).",
              "<strong>Din Felsefesi Kavramları:</strong> Teizm (yaratıcı ve müdahil Tanrı) · <strong>Deizm</strong> (Tanrı evreni yarattı ama müdahale etmez, vahiy/mucize yok) · <strong>Panteizm</strong> (Tanrı = Evren, Spinoza) · <strong>Agnostisizm</strong> (bilinemezcilik) · <strong>Ateizm</strong> (Tanrı yoktur)."
            ]
          }
        ]
      }
    ]
  },

  {
    id: "tyt-din",
    exam: "TYT",
    category: "Türkçe & Sosyal",
    name: "Din Kültürü",
    icon: "☪️",
    color: "#22c55e",
    topics: [
      {
        id: "tyt-din-1",
        title: "İnanç, İbadet, Ahlak, İslam Düşüncesi ve Yorumlar",
        tag: "2020–2026: 5 Banko Soru",
        summary: "İslam'da bilgi kaynakları, Allah'ın zati ve subuti sıfatları, ibadet/ahlak kavramları, itikadi/fıkhi/tasavvufi yorumlar ve yaşayan dinler.",
        sections: [
          {
            heading: "1. İslam'da Bilgi Kaynakları, İnanç ve Allah'ın Sıfatları",
            bullets: [
              "<strong>3 Bilgi Kaynağı (Her Yıl Sorulabilir!):</strong> <strong>1) Salim Duyular</strong> (sağlıklı işleyen 5 duyu) · <strong>2) Selim Akıl</strong> (ön yargı ve nefsin etkisinden uzak doğru akıl) · <strong>3) Sadık Haber</strong> (Vahiy/Kur'an + yalan üzere birleşmesi imkânsız Mütevatir haber).",
              "<strong>İmanın Mahiyeti:</strong> <strong>Tahkiki İman</strong> (araştırarak, delil ve akılla bilinçli iman) vs <strong>Taklidi İman</strong> (çevreden görerek sorgulamadan). İman: Kalp ile tasdik, dil ile ikrar!",
              "<strong>Allah'ın Zati Sıfatları (Sadece Allah'a Mahsus — 6):</strong> <strong>Vücut</strong> (var olma), <strong>Kıdem</strong> (başlangıcı olmama), <strong>Beka</strong> (sonu olmama), <strong>Vahdaniyet</strong> (tek olma), <strong>Muhalefetün lil-havadis</strong> (sonradan olanlara benzememe), <strong>Kıyam bi-nefsihi</strong> (varlığı kendinden olma).",
              "<strong>Subuti Sıfatlar (8):</strong> Hayat, İlim (her şeyi bilme), Semi (işitme), Basar (görme), İrade (dileme), Kudret (güç yetirme), Kelam (konuşma), Tekvin (yaratma). <strong>Esmâ-i Hüsnâ örnekleri:</strong> Rezzak (rızık veren), Rahman/Rahim (merhametli), Alim (bilen), Kadir (güçlü), Adl (adaletli)."
            ]
          },
          {
            heading: "2. Ahlak Kavramları, Mezhepler ve Tasavvuf",
            bullets: [
              "<strong>Temel Ahlak & İbadet Kavramları:</strong> <strong>İhlas</strong> (yalnız Allah rızası için samimiyet — zıddı <em>Riya</em>: gösteriş!) · <strong>Takva</strong> (sorumluluk ve sakınma bilinci) · <strong>Tevekkül</strong> (önce tüm tedbir ve çabayı gösterip sonra Allah'a güvenmek!) · <strong>Sırat-ı Müstakim</strong> (dosdoğru yol, ifrat ve tefritten uzak orta yol) · <strong>İnfak / Sadaka-i Cariye</strong> (öldükten sonra da sevabı devam eden kalıcı hayır: okul, hastane, çeşme, faydalı ilim!) · <strong>Nisap</strong> (zekât zenginlik ölçüsü: 85 g altın).",
              "<strong>Dinî Yorumlar:</strong> <strong>İtikadi (İnanç):</strong> Maturidilik (Ebu Mansur el-Maturidi — akla önem verir, Türkler arasında yaygın!) ve Eşarilik · <strong>Fıkhi (Amel/İbadet):</strong> Hanefilik (Ebu Hanife — akıl ve kıyas), Şafiilik, Malikilik, Hanbelilik, Caferilik · <strong>Tasavvuf:</strong> Yesevilik (Hoca Ahmet Yesevi), Mevlevilik (Mevlana), Bektaşilik (Hacı Bektaş-ı Veli), Kadirilik, Nakşibendilik."
            ]
          }
        ]
      }
    ]
  }
);
