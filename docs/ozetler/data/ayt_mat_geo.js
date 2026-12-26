window.YKS_DATA = window.YKS_DATA || [];

window.YKS_DATA.push(
  // ==================== AYT MATEMATİK ====================
  {
    id: "ayt-matematik",
    exam: "AYT",
    category: "Matematik & Geometri",
    name: "Matematik",
    icon: "∫",
    color: "#8b5cf6",
    topics: [
      {
        id: "ayt-mat-1",
        title: "Polinomlar, 2. Derece Denklemler, Karmaşık Sayılar, Parabol ve Eşitsizlik",
        tag: "Görselli · 2020–2026: 4-5 Soru/Yıl",
        diagrams: ["math_parabola_inequality"],
        summary: "Polinom bölme ve kalan teoremi, Vieta kök-katsayı bağıntıları, karmaşık sayı eşleniği, parabol tepe noktası / teğet ilişkisi ve çift katlı köklü eşitsizlik tablolarının eksiksiz AYT rehberi.",
        sections: [
          {
            heading: "1. Polinomlar — Kalan, Derece ve Çarpanlara Ayırma",
            bullets: [
              "<strong>Polinom Olma Şartı:</strong> Değişkenin tüm üsleri <strong>doğal sayı (0, 1, 2, ...)</strong> olmalıdır! x⁻¹, √x, 1/x içeren ifadeler polinom DEĞİLDİR (ÖSYM neredeyse her yıl üslerin doğal sayı olma şartından katsayı buldurur!).",
              "<strong>Derece Kuralları:</strong> der[P(x)] = m, der[Q(x)] = n (m > n) ise: der[P·Q] = m + n · der[P/Q] = m − n · der[P ± Q] = m (büyük olan!) · der[P(xᵏ)] = k·m · der[P(Q(x))] = m·n.",
              "<strong>Kalan Teoremi & Katsayılar:</strong> P(x)'in (x − a) ile bölümünden kalan <strong>P(a)</strong>'dır (böleni 0'a eşitle, yerine yaz!). Katsayılar toplamı → değişkene 1 yaz (P(x+2) için <strong>P(3)</strong>!); sabit terim → değişkene 0 yaz (P(x+2) için <strong>P(2)</strong>!). Çift dereceli katsayılar toplamı = [P(1)+P(−1)]/2; tek dereceli = [P(1)−P(−1)]/2.",
              "<strong>ÖSYM Kalıbı — Başkatsayılı Polinom Kurma:</strong> P(1) = P(2) = P(3) = 5 verilen 3. derece polinom: <strong>P(x) = a·(x−1)(x−2)(x−3) + 5</strong> şeklinde tek satırda yazılır! Çift katlı (teğet) kök varsa (x−r)² çarpanı konur."
            ]
          },
          {
            heading: "2. İkinci Derece Denklemler & Karmaşık Sayılar",
            bullets: [
              "<strong>Diskriminant Analizi (ax² + bx + c = 0):</strong> <strong>Δ = b² − 4ac</strong> · Δ > 0 ise 2 farklı reel kök · Δ = 0 ise çakışık/eşit/tek reel kök (tam kare!) · Δ < 0 ise reel kök YOK, birbirinin eşleniği 2 karmaşık kök vardır: x₁,₂ = (−b ± √Δ) / (2a).",
              "<strong>Vieta Kök–Katsayı Bağıntıları (Banko!):</strong> <strong>x₁ + x₂ = −b/a</strong> · <strong>x₁ · x₂ = c/a</strong> · <strong>|x₁ − x₂| = √Δ / |a|</strong> · Kök kareleri toplamı: x₁² + x₂² = (x₁+x₂)² − 2x₁x₂ · Tersler toplamı: 1/x₁ + 1/x₂ = (x₁+x₂)/(x₁x₂) = −b/c.",
              "<strong>Karmaşık Sayılar (ℂ):</strong> i = √(−1) ⇒ <strong>i¹ = i, i² = −1, i³ = −i, i⁴ = 1</strong> (kuvveti 4'e böl, kalana bak; ardışık 4 kuvvetin toplamı daima 0!). z = a + bi'nin eşleniği z̄ = a − bi'dir. <strong>z · z̄ = a² + b²</strong> (paydayı reel yapmak için eşlenikle çarp!). (1+i)² = 2i · (1−i)² = −2i kısayollarını ezbere bil!"
            ]
          },
          {
            heading: "3. Parabol ve 2. Derece Eşitsizlikler",
            bullets: [
              "<strong>Parabol Tepe Noktası T(r, k):</strong> Simetri ekseni <strong>x = r = −b/(2a) = (x₁+x₂)/2</strong>, ordinat <strong>k = f(r)</strong>. a > 0 ise kollar yukarı ve k <strong>en küçük</strong> değer; a < 0 ise kollar aşağı ve k <strong>en büyük</strong> değerdir. Tepe noktası bilinen denklem: <strong>y = a(x − r)² + k</strong>; ekseni kesen kökler biliniyorsa: <strong>y = a(x − x₁)(x − x₂)</strong>.",
              "<strong>Parabol ile Doğrunun Durumu:</strong> İki denklemi eşitleyip ortak denklem kur: Δ_ortak > 0 (2 noktada keser), <strong>Δ_ortak = 0 (TEĞETTİR!)</strong>, Δ_ortak < 0 (kesişmez). Parabol x-eksenine teğetse Δ = 0'dır!",
              "<strong>Eşitsizlik İşaret Tablosu:</strong> Kökleri küçükten büyüğe diz; en sağdan başkatsayıların çarpımının işaretiyle başla. <strong>Çift kuvvetli (çift katlı) köklerde işaret DEĞİŞMEZ!</strong> ≥ / ≤ olsa bile <strong>paydayı sıfır yapan kök ASLA çözüm kümesine alınmaz</strong> (içi boş halka!).",
              "<strong>Daima Pozitif / Negatif Şartı:</strong> ax² + bx + c > 0 her x ∈ ℝ için doğruysa <strong>a > 0 ve Δ < 0</strong>; daima < 0 ise <strong>a < 0 ve Δ < 0</strong> olmalıdır!"
            ]
          }
        ],
        callout: {
          type: "warn",
          title: "ÖSYM'nin En Sık Kurduğu 2 Tuzak",
          text: "1) Eşitsizlikte x'li terimle sadeleştirme YAPMA (kök kaybedersin ve işaretini bilmediğin x eşitsizliği ters çevirebilir!). Tüm terimleri tek tarafa toplayıp ortak paranteze al. 2) P(x−1) polinomunun sabit terimi sorulunca x=0 yazıp P(−1) bulunur, P(0) değil!"
        }
      },
      {
        id: "ayt-mat-2",
        title: "Trigonometri (Birim Çember, Toplam-Fark, Yarım Açı, Denklemler)",
        tag: "Görselli · 2020–2026: 4-5 Banko Soru!",
        diagrams: ["math_unit_circle_trig"],
        summary: "Esas ölçü, birim çember işaret ve sıralama, indirgeme, sinüs-kosinüs teoremleri, toplam-fark, iki kat açı, ters trigonometri ve trigonometrik denklemler.",
        sections: [
          {
            heading: "1. Birim Çember, Özdeşlikler ve İndirgeme Kuralları",
            bullets: [
              "<strong>Esas Ölçü & Aralık:</strong> Açının 360° (2π) ile bölümünden kalan pozitif açı esas ölçüdür. Tüm reel açılar için <strong>−1 ≤ sinx ≤ 1</strong> ve <strong>−1 ≤ cosx ≤ 1</strong>! a·sinx + b·cosx ifadesinin alabileceği maks/min değer <strong>±√(a² + b²)</strong>'dir.",
              "<strong>Temel Özdeşlikler:</strong> <strong>sin²x + cos²x = 1</strong> · tanx = sinx/cosx · cotx = cosx/sinx · <strong>tanx · cotx = 1</strong> · <strong>secx = 1/cosx</strong> · cscx = 1/sinx · 1 + tan²x = sec²x · 1 + cot²x = csc²x.",
              "<strong>İşaretler (Bütün Sınıf Kara Tahtada Coşar):</strong> I. Bölge (+,+,+), II. Bölge (sin +), III. Bölge (tan, cot +), IV. Bölge (cos +). <strong>Tek/Çift Kuralı:</strong> cos(−x) = cosx (çift — eksiyi yutar!); sin(−x) = −sinx, tan(−x) = −tanx, cot(−x) = −cotx (eksiyi dışarı atar!).",
              "<strong>İndirgeme 2 Adımı:</strong> Önce verilen açının bölgesine göre <strong>ESKİ fonksiyonun işaretini</strong> yaz! Sonra: <strong>180° (π) ve 360° (2π)</strong>'de isim DEĞİŞMEZ; <strong>90° (π/2) ve 270° (3π/2)</strong>'de isim DEĞİŞİR (sin↔cos, tan↔cot)! Ör: cos(90°+α) = −sinα (II. bölgede cos eksi!).",
              "<strong>Sıralama Kısayolu:</strong> Tüm değerleri I. bölgeye taşı ve yalnız sin ile tan'a çevir. I. bölgede açı büyüdükçe sin ve tan ARTAR; ayrıca aynı dar açıda <strong>tanα > sinα</strong> ve 45°'den sonra <strong>tanα > 1</strong> olduğu için tüm sin/cos değerlerinden büyüktür!"
            ]
          },
          {
            heading: "2. Toplam–Fark ve İki Kat (Yarım Açı) Formülleri",
            bullets: [
              "<strong>Toplam–Fark (AYT'de Her Yıl 1-2 Soru):</strong> <strong>sin(a ± b) = sin(a)·cos(b) ± cos(a)·sin(b)</strong> · <strong>cos(a ± b) = cos(a)·cos(b) ∓ sin(a)·sin(b)</strong> (dikkat: kosinüste işaret TERS!) · <strong>tan(a ± b) = (tana ± tanb) / (1 ∓ tana·tanb)</strong>. Dikdörtgen/kare içi açı sorularında α = β − θ yazıp tan(β − θ) al!",
              "<strong>Yarım Açı (Banko!):</strong> <strong>sin(2x) = 2·sinx·cosx</strong> (soruda sinx·cosx görürsen hemen ½·sin(2x) yaz!) · <strong>cos(2x) = cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x</strong> (1'i yok etmek için hangi formül işine yarıyorsa onu seç!) · <strong>tan(2x) = 2tanx / (1 − tan²x)</strong>.",
              "<strong>Kosinüs & Sinüs Teoremleri:</strong> <strong>a² = b² + c² − 2bc·cosA</strong> (3 kenar biliniyor veya 2 kenar + aradaki açı varsa!) · <strong>a/sinA = b/sinB = c/sinC = 2R</strong> (R: çevrel çember yarıçapı)."
            ]
          },
          {
            heading: "3. Periyot, Ters Trigonometri ve Denklemler",
            bullets: [
              "<strong>Periyot:</strong> f(x) = a·sinⁿ(bx+c) için: n <strong>TEK</strong> ise T = <strong>2π / |b|</strong>; n <strong>ÇİFT</strong> ise T = <strong>π / |b|</strong>. tan ve cot için kuvvet ne olursa olsun her zaman <strong>T = π / |b|</strong>!",
              "<strong>Ters Fonksiyon Değer Kümeleri:</strong> arcsin & arctan → <strong>[−π/2, π/2]</strong> (I ve IV. bölge); arccos & arccot → <strong>[0, π]</strong> (I ve II. bölge). Ör: arccos(−½) = 120° (2π/3), arcsin(−½) = −30° (−π/6)!",
              "<strong>Trigonometrik Denklemler:</strong> sinx = sinα ⇒ x = α + 360k <strong>veya</strong> x = (180−α) + 360k · cosx = cosα ⇒ x = ±α + 360k · tanx = tanα ⇒ x = α + 180k! Denklemi sadeleştirirken sinx veya cosx'e BÖLME (kök kaybedersin; ortak paranteze al!)."
            ]
          }
        ],
        callout: {
          type: "tip",
          title: "AYT Trigonometri Şekilli Soru Taktiği",
          text: "Birim çemberde taralı alan veya uzunluk sorulunca: Yatay bileşen cosα, düşey bileşen sinα, x=1 teğeti tanα, y=1 teğeti cotα, hipotenüs teğet eksenine uzanıyorsa secα = 1/cosα ve cscα = 1/sinα'dır. Çapı gören çevre açı 90°'yi unutma!"
        }
      },
      {
        id: "ayt-mat-3",
        title: "Logaritma, Üstel Fonksiyonlar ve Diziler",
        tag: "Görselli · 2020–2026: 3-5 Banko Soru!",
        diagrams: ["math_log_exp_graphs"],
        summary: "Üstel fonksiyon, logaritma tanım şartları, taban değiştirme, logaritmik denklem-eşitsizlikler ve aritmetik/geometrik/özel dizilerin eksiksiz formül kartı.",
        sections: [
          {
            heading: "1. Üstel Fonksiyon ve Logaritma Temel Kuralları",
            bullets: [
              "<strong>Üstel Fonksiyon (f(x) = aˣ):</strong> a > 0 ve a ≠ 1 olmalıdır. Her zaman pozitiftir (x-eksenini kesmez!). a > 1 ise artan, 0 < a < 1 ise azalandır. Üstel fonksiyonun tersi logaritmadır: <strong>y = aˣ ⇔ x = logₐ(y)</strong>.",
              "<strong>Tanım Kümesi (Her Yıl Çıkar!):</strong> logₐ(b) ifadesinin reel sayı olabilmesi için 3 şart aynı anda sağlanmalıdır: <strong>1) a > 0 · 2) a ≠ 1 · 3) b > 0</strong>. Özellikle log_(x−2)(8−x) sorularında 3 eşitsizliğin kesişimini al!",
              "<strong>Altın Logaritma Özdeşlikleri:</strong> logₐ(1) = 0 · logₐ(a) = 1 · <strong>logₐ(x·y) = logₐx + logₐy</strong> · <strong>logₐ(x/y) = logₐx − logₐy</strong> · <strong>log_(aᵐ)(bⁿ) = (n/m)·logₐb</strong> · <strong>a^(logₐ b) = b</strong> · <strong>a^(log_c b) = b^(log_c a)</strong> (taban ile üs içi yer değiştirebilir!).",
              "<strong>Taban Değiştirme & Zincir Çarpım:</strong> <strong>logₐb = log_c(b) / log_c(a) = 1 / log_b(a)</strong> · Zincir kuralı: logₐb · log_b c · log_c d = <strong>logₐd</strong>! Doğal logaritma ln(x) = logₑ(x), tabansız log(x) = log₁₀(x).",
              "<strong>Logaritmik Eşitsizlikler:</strong> Taban <strong>a > 1</strong> ise logaritma kaldırılırken yön KORUNUR (log₂x < 3 ⇒ 0 < x < 2³). Taban <strong>0 < a < 1</strong> ise yön <strong>TERS DÖNER</strong>! Bulduğun çözüm kümesini mutlaka tanım şartıyla (b > 0) kesiştir!"
            ]
          },
          {
            heading: "2. Gerçek Sayı Dizileri (Aritmetik, Geometrik & Özel Diziler)",
            bullets: [
              "<strong>Dizi Tanımı (ÖSYM Tuzağı!):</strong> Dizi, tanım kümesi yalnızca <strong>pozitif doğal sayılar (ℤ⁺ = {1, 2, 3, ...})</strong> olan fonksiyondur! Genel terimde paydayı 0 yapan veya kökü negatif yapan bir n ∈ ℤ⁺ varsa o ifade dizi BELİRTMEZ! <strong>Sabit dizi:</strong> (an+b)/(cn+d) ⇒ a/c = b/d.",
              "<strong>Aritmetik Dizi (Ortak Fark d):</strong> Ardışık terimler farkı sabittir: d = aₙ₊₁ − aₙ · Genel terim: <strong>aₙ = a₁ + (n−1)d = aₚ + (n−p)d</strong> · Eşit uzaklıktaki terimler: aₘ + aₙ = aₚ + aᵣ (m+n = p+r ise!) · Orta terim: <strong>aₖ = (aₖ₋ₚ + aₖ₊ₚ)/2</strong> · İlk n terim toplamı: <strong>Sₙ = (n/2)·(a₁ + aₙ) = (n/2)·[2a₁ + (n−1)d]</strong>.",
              "<strong>Geometrik Dizi (Ortak Çarpan r):</strong> Ardışık terimler oranı sabittir: r = aₙ₊₁ / aₙ · Genel terim: <strong>aₙ = a₁·rⁿ⁻¹ = aₚ·rⁿ⁻ᵖ</strong> · Eşit uzaklık: aₘ·aₙ = aₚ·aᵣ (m+n = p+r) · Orta terim: <strong>aₖ² = aₖ₋ₚ · aₖ₊ₚ</strong> · İlk n terim toplamı: <strong>Sₙ = a₁·(1 − rⁿ)/(1 − r)</strong>.",
              "<strong>Özel Diziler & Genel Toplam Kuralı:</strong> Tüm dizilerde <strong>aₙ = Sₙ − Sₙ₋₁</strong> (Sₙ verilip a₅ sorulunca S₅ − S₄ hesapla!). Hem aritmetik hem geometrik dizi <strong>SABİT DİZİDİR</strong> (d = 0, r = 1). Üçgensel dizi: n(n+1)/2 · Fibonacci: 1, 1, 2, 3, 5, 8, 13, 21..."
            ]
          }
        ],
        callout: {
          type: "info",
          title: "Logaritma Basamak Sayısı & Yaklaşık Değer Kısayolu",
          text: "log₁₀(N) = 4,37 ise N sayısının tam kısmı 4 + 1 = 5 basamaklıdır! Ayrıca log₂(20) değeri hangi iki tam sayı arasında? 2⁴ = 16 < 20 < 32 = 2⁵ olduğundan 4 < log₂(20) < 5 olur (cetvel ve boy sorularında çok çıkar!)."
        }
      },
      {
        id: "ayt-mat-4",
        title: "Limit ve Süreklilik",
        tag: "Görselli · 2020–2026: 2 Banko Soru",
        diagrams: ["math_limit_derivative"],
        summary: "Sağdan ve soldan limit, grafikten bileşke limit okuma, 0/0 belirsizlik teknikleri, trigonometrik limitler ve süreklilik analizi.",
        sections: [
          {
            heading: "1. Limit Tanımı, Grafik Okuma ve Özellikler",
            bullets: [
              "<strong>Limitin Var Olma Şartı:</strong> Bir x = a noktasında limitin var olması için <strong>lim(x→a⁻) f(x) = lim(x→a⁺) f(x) = L</strong> olmalıdır. <strong>Kritik nokta:</strong> f(a)'nın tanımlı olması ya da L'ye eşit olması limit için ŞART DEĞİLDİR (grafikte içi boş halka limitin varlığını bozmaz, sıçrama bozar!).",
              "<strong>Bileşke Fonksiyon Limiti f(g(x)) (ÖSYM Favorisi!):</strong> x → a⁺ iken önce g(x)'in değeri L'ye <strong>üstten mi (L⁺) alttan mı (L⁻)</strong> yaklaşıyor grafikten bak! Eğer g(x) grafiği L'ye yukarıdan geliyorsa f(L⁺), aşağıdan geliyorsa f(L⁻) okunur; g(x) o aralıkta sabitse doğrudan f(L) alınır!",
              "<strong>Limit İşlemleri:</strong> Limit varsa toplam, fark, çarpım, bölüm (payda ≠ 0), kök ve logaritma içine dağılır. Polinom fonksiyonların her reel noktada limiti doğrudan yerine koyma değeridir."
            ]
          },
          {
            heading: "2. Belirsizlikler (0/0) ve Süreklilik Analizi",
            bullets: [
              "<strong>0/0 Belirsizliği 4 Çözüm Yolu:</strong> 1) <strong>Çarpanlara ayır</strong> ve (x−a) sadeleştir · 2) <strong>Köklü ifadede eşlenik</strong> ile pay-paydayı çarp · 3) <strong>Trigonometrik kısayol:</strong> lim(x→0) sin(ax)/(bx) = <strong>a/b</strong>, tan(ax)/(bx) = <strong>a/b</strong> (1−cosx varsa 2sin²(x/2) veya eşlenik 1+cosx yaz!) · 4) <strong>L'Hôpital Hızlı Kontrol:</strong> Payın türevi / Paydanın türevi (sınavda hız kazandırır!).",
              "<strong>Mutlak Değer Limiti:</strong> lim(x→a⁺) |x−a|/(x−a) = +1, lim(x→a⁻) = −1 ⇒ sağ ≠ sol olduğu için kritik noktada limit YOKTUR (ama (x−a)·|x−a|/(x−a) sadeleşip 0'a gider, dikkat!).",
              "<strong>Süreklilik Şartı:</strong> f'nin x = a'da sürekli olması için <strong>lim(x→a⁻) f(x) = lim(x→a⁺) f(x) = f(a)</strong> eşitliği sağlanmalıdır! Rasyonel bir fonksiyonun tüm ℝ'de sürekli olması için paydasının reel kökü olmamalıdır (<strong>Δ_payda < 0</strong>!)."
            ]
          }
        ],
        callout: {
          type: "warn",
          title: "Sık Yapılan Limit Tuzağı",
          text: "f(x) ve g(x)'in bir noktada ayrı ayrı limitleri YOKKEN toplamlarının (f+g) veya çarpımlarının (f·g) limiti VAR OLABİLİR! (Ör: f'nin sıçraması +2, g'nin sıçraması −2 ise f+g sürekli bile çıkabilir!)"
        }
      },
      {
        id: "ayt-mat-5",
        title: "Türev (Kurallar, Geometrik Yorum, Ekstremum ve Maks-Min)",
        tag: "Görselli · 2020–2026: 3-4 Banko Soru!",
        diagrams: ["math_limit_derivative"],
        summary: "Türev tanımı, tüm türev alma kuralları, süreklilik-türev ilişkisi, teğet ve normal, artan-azalanlık, f'(x) grafiği yorumu ve maksimum-minimum problemleri.",
        sections: [
          {
            heading: "1. Türev Tanımı ve Türev Alma Kuralları",
            bullets: [
              "<strong>Limit Tanımı (ÖSYM Çok Sorar!):</strong> <strong>f'(a) = lim(x→a) [f(x)−f(a)]/(x−a) = lim(h→0) [f(a+h)−f(a)]/h</strong>. Kalıp görürsen hemen türev yaz: lim(h→0) [f(a+kh)−f(a+mh)]/(ph) = <strong>[(k−m)/p]·f'(a)</strong>!",
              "<strong>Temel Kurallar:</strong> (c)' = 0 · (xⁿ)' = n·xⁿ⁻¹ · (√u)' = u'/(2√u) · (1/x)' = −1/x² · <strong>Çarpım:</strong> (u·v)' = u'v + uv' · <strong>Bölüm:</strong> (u/v)' = (u'v − uv')/v² · <strong>Kuvvet:</strong> (uⁿ)' = n·uⁿ⁻¹·u' · <strong>Zincir/Bileşke:</strong> [f(g(x))]' = <strong>f'(g(x))·g'(x)</strong>!",
              "<strong>Türevlenebilirlik Kuralı:</strong> Türevli ⇒ KESİN Sürekli! Sürekli olması türevli olmaya YETMEZ: <strong>kırılma / sivri uç (|x−a| gibi tek katlı mutlak kökler)</strong> ve dikey teğet noktalarında türev YOKTUR! Ancak (x−a)² veya (x−a)·|x−a| gibi <strong>çift katlı</strong> köklerde sağ türev = sol türev = 0 olduğu için türev VARDIR!"
            ]
          },
          {
            heading: "2. Geometrik Yorum, Artan-Azalan, Ekstremum ve Maks-Min",
            bullets: [
              "<strong>Teğet & Normal:</strong> x₀ apsisli noktadan çizilen teğetin eğimi <strong>m_T = f'(x₀) = tanα</strong>; normal eğimi m_N = −1/m_T. Teğet denklemi: <strong>y − f(x₀) = f'(x₀)·(x − x₀)</strong>. Bir doğru eğriye teğetse hem ortak noktada <strong>f(x₀) = g(x₀)</strong> hem de eğimler eşit <strong>f'(x₀) = g'(x₀)</strong>!",
              "<strong>Artan–Azalan & Ekstremum:</strong> f'(x) > 0 ⇒ f artan; f'(x) < 0 ⇒ f azalan. f'nin daima artan olması için 3. derece polinomda <strong>f'(x) ≥ 0 ⇒ a > 0 ve Δ(f') ≤ 0</strong>! f'(x)'in <strong>işaret değiştirdiği</strong> (+→− yerel maks; −→+ yerel min) noktalar ekstremumdur. <strong>Çift katlı kökte işaret değişmez → ekstremum DEĞİLDİR!</strong>",
              "<strong>f'(x) Grafiğini Okuma Altın Kuralları:</strong> Soruda verilen grafiğin <strong>f(x) mi yoksa f'(x) mi</strong> olduğuna MUTLAKA bak! f'(x) grafiğinde: x-ekseninin üstü ⇒ f artan, altı ⇒ f azalan; x-eksenini delip geçtiği kökler ⇒ ekstremum; f'(x)'in kendi tepe/çukur noktaları ⇒ f''(x)=0 (dönüm noktası)!",
              "<strong>Maksimum–Minimum Problemleri:</strong> İstenen alanı/hacmi/kârı tek bir x değişkenine indir → türevini alıp 0'a eşitle (f'(x) = 0) → kökü bul! Dikdörtgenin çevresi sabitse alanı <strong>KARE</strong> iken maksimum olur!"
            ]
          }
        ],
        callout: {
          type: "tip",
          title: "Polinomun Ekstremumu & Kök Bağlantısı",
          text: "f(x) = a(x−r)ⁿ·g(x) biçiminde bir polinomun x = r noktasında x-eksenine teğet olabilmesi için n ≥ 2 (hem f(r) = 0 hem f'(r) = 0) olmalıdır!"
        }
      },
      {
        id: "ayt-mat-6",
        title: "İntegral (Belirsiz, Değişken Değiştirme, Belirli İntegral ve Alan)",
        tag: "Görselli · 2020–2026: 3-4 Banko Soru!",
        diagrams: ["math_integral_area"],
        summary: "Belirsiz integral ve diferansiyel, u-dönüşümü, Newton-Leibniz, parçalı/mutlak değer integrali, simetrik aralık, iki eğri arası alan ve S–2S parabol kısayolu.",
        sections: [
          {
            heading: "1. Belirsiz İntegral ve Değişken Değiştirme",
            bullets: [
              "<strong>Temel Kurallar:</strong> <strong>∫ xⁿ dx = xⁿ⁺¹/(n+1) + C</strong> (n ≠ −1) · ∫ k dx = kx + C · d/dx [∫ f(x) dx] = f(x) (türev integrali götürür, C kalmaz!) · ∫ d[f(x)] = f(x) + C (en dışta integral varsa +C eklenir!).",
              "<strong>Değişken Değiştirme (u Dönüşümü):</strong> İntegralin içinde bir ifade ve onun türevi çarpım hâlindeyse o ifadeye <strong>u</strong> de (du = u'·dx). Belirli integralde u dönüşümü yaparken <strong>alt ve üst sınırları da u değerine çevir</strong>, geri x'e dönmene gerek kalmaz!",
              "<strong>Çarpım Türevi Tersine Görme (ÖSYM Favorisi!):</strong> ∫ [f'(x)·g(x) + f(x)·g'(x)] dx = <strong>f(x)·g(x) + C</strong> · Bölüm kalıbı: ∫ [f'(x)·g(x) − f(x)·g'(x)] / g²(x) dx = <strong>f(x)/g(x) + C</strong>!"
            ]
          },
          {
            heading: "2. Belirli İntegral, Simetrik Aralık ve Alan Hesabı",
            bullets: [
              "<strong>Newton–Leibniz & Özellikler:</strong> <strong>∫ₐᵇ f(x) dx = F(b) − F(a)</strong> · ∫ₐᵇ f'(x) dx = f(b) − f(a) · ∫ₐᵃ f(x) dx = 0 · Sınırlar yer değişirse işaret değişir: ∫ₐᵇ = −∫_b^a · Parçalama: ∫ₐᶜ = ∫ₐᵇ + ∫_b^c (mutlak değer ve parçalı fonksiyonu kritik noktadan parçala!).",
              "<strong>Simetrik Aralık [−a, a] Kısayolu:</strong> f(x) <strong>TEK</strong> (x, x³, x⁵, sinx) ise <strong>∫₋ₐᵃ f(x) dx = 0</strong>! f(x) <strong>ÇİFT</strong> (sabit, x², x⁴, |x|, cosx) ise <strong>2·∫₀ᵃ f(x) dx</strong>!",
              "<strong>İki Eğri Arası Alan & Parabol S–2S Kuralı:</strong> <strong>Alan = ∫ₐᵇ (Üst Eğri − Alt Eğri) dx</strong>. x-ekseninin altında kalan bölgenin integrali negatiftir (alan = −integral!). y = ax² parabolü (tepe eksende) a×b dikdörtgenini <strong>S = ab/3</strong> (alt) ve <strong>2S = 2ab/3</strong> (üst) böler! Genel kural: y = axⁿ için <strong>S = ab/(n+1)</strong> ve <strong>nS</strong>!",
              "<strong>Ters Fonksiyon Alanı:</strong> f(a)=c ve f(b)=d olan artan fonksiyonda <strong>∫ₐᵇ f(x) dx + ∫_c^d f⁻¹(y) dy = b·d − a·c</strong> (büyük dikdörtgen − küçük dikdörtgen — 5 saniyede çözüm!)."
            ]
          }
        ],
        callout: {
          type: "warn",
          title: "Leibniz Türev Kuralı (Sürpriz Soru Kurtarıcı!)",
          text: "Sınırlarında x bulunan belirli integralin türevi: d/dx [∫_(h(x))^(g(x)) f(t) dt] = f(g(x))·g'(x) − f(h(x))·h'(x). Sınırlar sabit sayıysa belirli integralin sonucu sabit bir sayıdır ve türevi SIFIRDIR!"
        }
      }
    ]
  },

  // ==================== AYT GEOMETRİ ====================
  {
    id: "ayt-geometri",
    exam: "AYT",
    category: "Matematik & Geometri",
    name: "Geometri",
    icon: "🧭",
    color: "#06b6d4",
    topics: [
      {
        id: "ayt-geo-1",
        title: "Üçgenler, Benzerlik ve Özel Dörtgenler (AYT Temel & Katlama)",
        tag: "Görselli · 3 Formül Atlası · 1-3 Soru",
        diagrams: ["geo_triangles_angles", "geo_bisector_median", "geo_similarity_area"],
        summary: "AYT Geometrinin omurgasını oluşturan özel üçgenler, Öklid, DAKİ, iç/dış açıortay, ağırlık merkezi, Tales/Kelebek benzerliği, katlama kuralları ve üçgende alan formülleri.",
        sections: [
          {
            heading: "1. Dik Üçgen, Öklid, Açıortay ve Kenarortay",
            bullets: [
              "<strong>Öklid 4'lüsü (Dikten Dik İnerse):</strong> <strong>h² = p·k</strong> · <strong>c² = p·(p+k)</strong> · <strong>b² = k·(p+k)</strong> · <strong>b·c = a·h</strong>. İkizkenar üçgende tepe noktasından inen dikme aynı anda Açıortay ve Kenarortaydır (<strong>DAKİ</strong> — ikisi varsa diğer ikisi otomatik vardır!).",
              "<strong>İç & Dış Açıortay:</strong> İç açıortayda <strong>c/m = b/n</strong> ve uzunluk <strong>nₐ² = b·c − m·n</strong>. Açıortay üzerindeki herhangi bir noktadan açının kollarına inilen dikmeler ve ayırdığı parçalar EŞİTTİR! Dış açıortayda yakın/tamamı: <strong>x/(x+a) = b/c</strong>.",
              "<strong>Ağırlık Merkezi (G) & Muhteşem Üçlü:</strong> G kenarortayı köşeye <strong>2k</strong>, tabana <strong>k</strong> böler ve üçgeni <strong>6 eşit alan (6S)</strong> parçasına ayırır. Orta taban kenarortayı tepeden tabana <strong>3k : k : 2k</strong> böler! Dik üçgende hipotenüse inen kenarortay = <strong>a/2</strong> (Muhteşem Üçlü!)."
            ]
          },
          {
            heading: "2. Benzerlik, Alan ve Yeni Nesil Katlama Kuralları",
            bullets: [
              "<strong>Benzerlik (A.A. / Tales / Kelebek):</strong> İki açısı eşit iki üçgen kesin benzerdir. Benzerlik oranı k ise çevreler, yükseklikler, açıortaylar oranı k; <strong>alanlar oranı k²</strong>'dir! Eşit aralıklı paralel kesenlerde alanlar tepeden tabana <strong>S, 3S, 5S, 7S...</strong> gider.",
              "<strong>Üçgende 6 Alan Formülü:</strong> (a·hₐ)/2 = <strong>½·b·c·sinA</strong> = √[u(u−a)(u−b)(u−c)] (Heron, u=çevre/2) = u·r (iç teğet) = abc/(4R) (çevrel). Eşkenar üçgen alanı <strong>a²√3/4</strong>, yüksekliği a√3/2.",
              "<strong>Katlama Sorusu Altın Kuralı (ÖSYM Banko!):</strong> Kâğıt katlandığında <strong>kat izi her zaman AÇIORTAYDIR</strong>; katlanan üçgenle eski konumu birebir <strong>EŞ</strong> olduğundan kenarlar ve açılar üst üste aynen taşınır!"
            ]
          }
        ],
        callout: {
          type: "tip",
          title: "AYT Geometri Çizim Stratejisi",
          text: "30°, 45°, 60°, 120°, 135°, 150° açılarından birini gördüğünde karşıdan (veya uzantısından) DİK İNEREK özel üçgen oluştur; kenar ortasını gördüğünde ORTA TABAN (tabanın yarısı ve paralel!) çek!"
        }
      },
      {
        id: "ayt-geo-2",
        title: "Çemberde Açı, Uzunluk, Kuvvet ve Dairede Alan",
        tag: "Görselli · 2020–2026: 2-3 Banko Soru!",
        diagrams: ["geo_circle_angles"],
        summary: "Merkez/çevre/teğet-kiriş/iç/dış açılar, kirişler ve teğetler dörtgeni, merkezden kirişe ve teğete dikmeler, çemberde kuvvet, daire dilimi, kesmesi ve halka alanı.",
        sections: [
          {
            heading: "1. Çemberde Tüm Açı Bağıntıları",
            bullets: [
              "<strong>Merkez & Çevre & Teğet-Kiriş Açı:</strong> Merkez açı gördüğü yaya EŞİT (2α); çevre açı ve teğet-kiriş açı gördüğü yayın YARISINA (α) eşittir. <strong>Çapı gören çevre açı DAİMA 90°'dir!</strong>",
              "<strong>İç Açı & Dış Açı:</strong> Kesişen iki kiriş arası iç açı = <strong>(Yay₁ + Yay₂)/2</strong>. Dış noktadan kesen/teğet açısı = <strong>(Büyük Yay − Küçük Yay)/2</strong>. İki teğet arasında kalan dış açı ile yakınındaki yayın toplamı <strong>180°</strong>'dir!",
              "<strong>Kirişler Dörtgeni:</strong> 4 köşesi çember üzerinde olan dörtgende karşılıklı açıların toplamı <strong>180°</strong>'dir (A+C = B+D = 180°). Paralel iki kiriş arasında kalan yayların ölçüleri EŞİTTİR!"
            ]
          },
          {
            heading: "2. Çemberde Uzunluk, Kuvvet ve Dairede Alan",
            bullets: [
              "<strong>3 Altın Çizim Hamlesi:</strong> 1) <strong>Merkezden teğete inilen yarıçap 90°'dir!</strong> · 2) <strong>Merkezden kirişe inilen dikme kirişi 2 eşit parçaya böler</strong> (r² = d² + a²)! · 3) Dış bir P noktasından çembere çizilen iki teğet parçası eşittir (<strong>|PT₁| = |PT₂|</strong>). Teğetler dörtgeninde karşılıklı kenar toplamları eşittir (a + c = b + d).",
              "<strong>İki Çemberin Durumu:</strong> Dıştan teğet ise merkezler arası uzaklık <strong>|O₁O₂| = R + r</strong>; içten teğet ise <strong>|O₁O₂| = R − r</strong> (merkezleri birleştirip teğet noktasından geçir!).",
              "<strong>Çemberde Kuvvet:</strong> İçten kesişen kirişler: <strong>a·b = c·d</strong> · Dış noktadan kesen ve teğet: <strong>PA·PB = PC·PD = PT²</strong>.",
              "<strong>Daire Çevre, Yay, Dilim, Kesme & Halka:</strong> Çevre = 2πr · Yay ℓ = 2πr·(α/360°) · Alan = πr² · <strong>Dilim = πr²·(α/360°) = (r·ℓ)/2</strong> · <strong>Kesme Alanı = Dilim − Üçgen (½r²sinα)</strong> · <strong>Daire Halkası = π(R²−r²) = π·x²</strong> (x: iç çembere teğet kirişin yarısı!)."
            ]
          }
        ],
        callout: {
          type: "warn",
          title: "AYT Çemberde En Çok Net Getiren Hamle",
          text: "Çember sorusunda yarıçap (r) çizmekten korkma! Merkezden çember üzerindeki HER köşeye çekilen doğru yarıçaptır ve anında İKİZKENAR ÜÇGEN (hatta tepe 60° ise eşkenar!) oluşturur."
        }
      },
      {
        id: "ayt-geo-3",
        title: "Analitik Geometri — Nokta ve Doğrunun Analitiği",
        tag: "Görselli · 2020–2026: 2-3 Banko Soru!",
        diagrams: ["geo_analytic_line"],
        summary: "Koordinat sistemi, iki nokta uzaklığı, oranlı bölen nokta, ağırlık merkezi, eğim, paralel ve dik doğrular, eksen kesim denklemi ve noktanın doğruya uzaklığı.",
        sections: [
          {
            heading: "1. Noktanın Analitiği — Uzaklık, Orta Nokta ve Oranlı Bölme",
            bullets: [
              "<strong>İki Nokta Uzaklığı:</strong> <strong>|AB| = √[(x₂−x₁)² + (y₂−y₁)²]</strong>. Orta nokta M = ((x₁+x₂)/2, (y₁+y₂)/2). Üçgenin ağırlık merkezi <strong>G = ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3)</strong>.",
              "<strong>İçten/Dıştan Oranlı Bölme:</strong> A(x₁,y₁) ve B(x₂,y₂) arasında |AC|/|CB| = m/n ise her koordinat ayrı ayrı adım adım değişir (Δx toplamını m+n parçaya böl, m kadar ilerle!).",
              "<strong>Paralelkenar Kuralı (Çok Hızlı!):</strong> ABCD paralelkenarında karşılıklı köşelerin koordinat toplamları eşittir: <strong>x_A + x_C = x_B + x_D</strong> ve <strong>y_A + y_C = y_B + y_D</strong>!"
            ]
          },
          {
            heading: "2. Doğrunun Analitiği — Eğim, Denklem ve Uzaklık",
            bullets: [
              "<strong>Eğim (m):</strong> Doğrunun x-ekseniyle yaptığı pozitif yönlü açının tanjantı <strong>m = tanα = (y₂−y₁)/(x₂−x₁)</strong>. Kapalı denklem ax + by + c = 0 ⇒ <strong>m = −a/b</strong>. Sağa yatık (dar açı) ⇒ m > 0; sola yatık (geniş açı) ⇒ m < 0; x-eksenine paralel ⇒ m = 0; y-eksenine paralel ⇒ tanımsız!",
              "<strong>Doğru Denklemi Yazma:</strong> 1 nokta ve eğim: <strong>y − y₁ = m(x − x₁)</strong> · Eksenleri (a,0) ve (0,b)'de kesen doğru: <strong>x/a + y/b = 1</strong> (eksenlerle oluşturduğu dik üçgenin alanı = <strong>|a·b|/2</strong>!).",
              "<strong>İki Doğrunun Durumu:</strong> Paralel ⇒ <strong>m₁ = m₂</strong> (a₁/a₂ = b₁/b₂ ≠ c₁/c₂) · Çakışık ⇒ a₁/a₂ = b₁/b₂ = c₁/c₂ · <strong>Dik doğrular ⇒ m₁ · m₂ = −1</strong>! Kesişim noktası iki denklemin ortak çözümüyle bulunur.",
              "<strong>Uzaklık Formülleri (Banko!):</strong> P(x₀,y₀) noktasının ax+by+c=0 doğrusuna uzaklığı: <strong>d = |a·x₀ + b·y₀ + c| / √(a² + b²)</strong>. Paralel iki doğru arası uzaklık (a ve b katsayıları EŞİTLENMELİ!): <strong>d = |c₁ − c₂| / √(a² + b²)</strong>."
            ]
          }
        ],
        callout: {
          type: "tip",
          title: "Kare & Eşkenar Analitik Kısayolu (Eşlik!)",
          text: "Koordinat düzleminde eğik duran bir kare veya dik üçgen görünce köşelerden eksenlere dikmeler in — etrafında her zaman hipotenüsü karenin kenarı olan EŞ DİK ÜÇGENLER (α-β-90°) oluşur!"
        }
      },
      {
        id: "ayt-geo-4",
        title: "Çemberin Analitiği, Dönüşüm Geometrisi ve Katı Cisimler",
        tag: "Görselli · 2020–2026: 3-4 Banko Soru!",
        diagrams: ["geo_analytic_circle_transform", "geo_solids"],
        summary: "Standart ve genel çember denklemi, eksenlere ve doğruya teğet çemberler, öteleme-simetri-döndürme kuralları ve uzay geometride prizma/silindir/koni/küre.",
        sections: [
          {
            heading: "1. Çemberin Analitik İncelenmesi",
            bullets: [
              "<strong>Standart & Genel Denklem:</strong> Merkez M(a,b), yarıçap r ⇒ <strong>(x − a)² + (y − b)² = r²</strong>. Genel denklem <strong>x² + y² + Dx + Ey + F = 0</strong> (x² ve y² katsayıları eşit olmalı ve <strong>x·y terimi ASLA olmamalıdır!</strong>): Merkez <strong>M(−D/2, −E/2)</strong> ve yarıçap <strong>r = ½·√(D² + E² − 4F)</strong>.",
              "<strong>Eksenlere & Doğruya Teğetlik:</strong> x-eksenine teğet ⇒ <strong>r = |b|</strong> · y-eksenine teğet ⇒ <strong>r = |a|</strong> · Her iki eksene teğet ⇒ <strong>|a| = |b| = r</strong> (bölge işaretine dikkat!). Doğruya teğet ⇒ merkezin doğruya uzaklığı <strong>d(M, doğru) = r</strong>; kiriş kesiyorsa <strong>r² = d² + (kiriş/2)²</strong>!"
            ]
          },
          {
            heading: "2. Analitik Düzlemde Dönüşümler (Her Yıl 1 Banko Soru!)",
            bullets: [
              "<strong>Öteleme:</strong> P(x, y) noktası h birim sağa (+x), k birim yukarı (+y) ötelenirse <strong>P'(x + h, y + k)</strong> olur.",
              "<strong>Simetri (Yansıma) Tablosu:</strong> x-eksenine göre <strong>(x, −y)</strong> · y-eksenine göre <strong>(−x, y)</strong> · Orijine göre <strong>(−x, −y)</strong> · y = x'e göre <strong>(y, x)</strong> · y = −x'e göre <strong>(−y, −x)</strong> · x = k doğrusuna göre <strong>(2k − x, y)</strong> · y = m doğrusuna göre <strong>(x, 2m − y)</strong> · A(a,b) noktasına göre <strong>(2a − x, 2b − y)</strong>!",
              "<strong>Döndürme (Orijin Etrafında):</strong> Pozitif yön (+, saat tersi) <strong>90° → (−y, x)</strong> · <strong>180° → (−x, −y)</strong> · <strong>270° (−90°, saat yönü) → (y, −x)</strong>! Genel α açısı: x' = x·cosα − y·sinα, y' = x·sinα + y·cosα."
            ]
          },
          {
            heading: "3. Katı Cisimler (Silindir, Koni, Küre, Piramit)",
            bullets: [
              "<strong>Hacim Altın Kuralı:</strong> Tepesi tabanla aynı (Prizma, Küp, Silindir) ⇒ <strong>V = Taban Alanı × h</strong>. Tepesi sivri (Piramit, Koni) ⇒ <strong>V = (Taban Alanı × h) / 3</strong>. Küre ⇒ <strong>V = (4/3)πr³</strong>, Yüzey Alanı = <strong>4πr²</strong>.",
              "<strong>Koni Açınım Formülü (AYT Banko!):</strong> Dik koni açıldığında oluşan daire diliminin merkez açısı α, ana doğrunun uzunluğu ℓ = √(h²+r²) ise: <strong>r / ℓ = α / 360°</strong> ve Yanal Alan = <strong>π·r·ℓ</strong>!",
              "<strong>Benzerlik & Karınca En Kısa Yol:</strong> Benzer katı cisimlerde alanlar oranı <strong>k²</strong>, hacimler oranı <strong>k³</strong>'tür (eşit yükseklikli koni dilimleri hacmi V, 7V, 19V...). Yüzeyden yürüyen karınca sorularında cismi <strong>düzleme açıp</strong> başlangıç–bitiş arasında Pisagor kur!"
            ]
          }
        ],
        callout: {
          type: "info",
          title: "Çember Analitiği & Dönüşüm Birleşik Soruları",
          text: "Bir çemberi ötelediğinde, yansıttığında veya döndürdüğünde YARIÇAPI (r) ASLA DEĞİŞMEZ! Sadece Merkez M(a,b) noktasına o dönüşümü uygulaman yeterlidir."
        }
      }
    ]
  }
);
