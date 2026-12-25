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
        tag: "AYT Temel · 4-5 Soru",
        summary: "Polinom kalan teoremi, Vieta kök-katsayı bağıntıları, i kuvvetleri, parabol tepe noktası ve eşitsizlik tablosu.",
        sections: [
          {
            heading: "Altın Formüller",
            bullets: [
              "<strong>Polinomlar:</strong> P(x)'in (x−a) ile bölümünden kalan <strong>P(a)</strong>'dır. Katsayılar toplamı → <strong>P(1)</strong>; sabit terim → <strong>P(0)</strong>. Çift dereceli terim katsayıları toplamı: [P(1)+P(−1)]/2.",
              "<strong>ax² + bx + c = 0:</strong> Δ = b² − 4ac · Δ &gt; 0 (2 farklı reel kök), Δ = 0 (çakışık/teğet), Δ &lt; 0 (reel kök yok, eşlenik karmaşık kökler!). <strong>x₁ + x₂ = −b/a</strong> · <strong>x₁ · x₂ = c/a</strong>.",
              "<strong>Karmaşık Sayılar:</strong> i² = −1, i³ = −i, i⁴ = 1 (kuvveti 4'e böl, kalana bak!). Eşlenik çarpımı: (a+bi)(a−bi) = a² + b².",
              "<strong>Parabol Tepe Noktası T(r, k):</strong> <strong>r = −b / (2a)</strong>, <strong>k = f(r)</strong> (a &gt; 0 ise kollar yukarı ve k MİNİMUM değerdir). Denklem: y = a(x−r)² + k.",
              "<strong>Eşitsizlik Tablosu:</strong> Çift katlı köklerde işaret DEĞİŞMEZ! Paydayı sıfır yapan kökler (≥ / ≤ olsa bile) ASLA çözüm kümesine alınmaz!"
            ]
          }
        ]
      },
      {
        id: "ayt-mat-2",
        title: "Trigonometri (Özdeşlikler, Toplam-Fark, Yarım Açı, Denklemler)",
        tag: "4-5 Banko Soru!",
        summary: "Birim çember işaretleri, indirgeme formülleri, kosinüs/sinüs teoremleri, toplam-fark, yarım açı ve trigonometrik denklemler.",
        sections: [
          {
            heading: "Mutlaka Bilinmesi Gereken Trigonometri Kartı",
            bullets: [
              "<strong>Temel Özdeşlikler:</strong> sin²x + cos²x = 1 · tanx · cotx = 1 · 1 + tan²x = sec²x = 1/cos²x.",
              "<strong>İşaretler (Bütün Sınıf Kara Tahtada Coşar):</strong> I (+,+,+), II (sin +), III (tan/cot +), IV (cos +). 90° ve 270°'de isim DEĞİŞİR (sin↔cos, tan↔cot); 180° ve 360°'de değişmez!",
              "<strong>Toplam–Fark:</strong> sin(a±b) = sin(a)cos(b) ± cos(a)sin(b) · cos(a±b) = cos(a)cos(b) ∓ sin(a)sin(b) · tan(a±b) = (tana ± tanb) / (1 ∓ tana·tanb).",
              "<strong>Yarım Açı (Banko!):</strong> <strong>sin(2x) = 2·sinx·cosx</strong> · <strong>cos(2x) = cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x</strong> · tan(2x) = 2tanx / (1 − tan²x).",
              "<strong>Kosinüs & Sinüs Teoremi:</strong> a² = b² + c² − 2bc·cosA · a/sinA = b/sinB = c/sinC = 2R."
            ]
          }
        ]
      },
      {
        id: "ayt-mat-3",
        title: "Logaritma, Üstel Fonksiyonlar ve Diziler",
        tag: "4-5 Banko Soru!",
        summary: "Logaritma tanım şartları, taban değiştirme, aritmetik ve geometrik dizilerin genel terim ve ilk n terim toplamı formülleri.",
        sections: [
          {
            heading: "Logaritma Kuralları",
            bullets: [
              "<strong>Tanım Şartı (ÖSYM Tuzağı!):</strong> logₐ(b) tanımlıysa <strong>a &gt; 0, a ≠ 1 ve b &gt; 0</strong> olmak zorundadır!",
              "<strong>Temel Özellikler:</strong> logₐ(x·y) = logₐx + logₐy · logₐ(x/y) = logₐx − logₐy · log_(aᵐ)(bⁿ) = (n/m)·logₐb · <strong>Taban Değiştirme:</strong> logₐb = log_c(b)/log_c(a) = 1/log_b(a) · a^(log_a b) = b · a^(log_c b) = b^(log_c a).",
              "<strong>Eşitsizlik:</strong> Taban a &gt; 1 ise yön korunur; <strong>0 &lt; a &lt; 1 ise eşitsizlik YÖN DEĞİŞTİRİR!</strong>"
            ]
          },
          {
            heading: "Aritmetik & Geometrik Diziler",
            bullets: [
              "<strong>Aritmetik Dizi (Ortak Fark d):</strong> aₙ = a₁ + (n−1)d = aₚ + (n−p)d · Orta terim: aₖ = (aₖ₋ₚ + aₖ₊ₚ)/2 · İlk n terim toplamı: <strong>Sₙ = (n/2)·(a₁ + aₙ)</strong>.",
              "<strong>Geometrik Dizi (Ortak Çarpan r):</strong> aₙ = a₁·rⁿ⁻¹ = aₚ·rⁿ⁻ᵖ · Orta terim: aₖ² = aₖ₋ₚ · aₖ₊ₚ · İlk n terim toplamı: <strong>Sₙ = a₁ · (1 − rⁿ) / (1 − r)</strong>."
            ]
          }
        ]
      },
      {
        id: "ayt-mat-4",
        title: "Limit ve Süreklilik",
        tag: "12. Sınıf · 2-3 Soru",
        summary: "Sağdan-soldan limit, süreklilik şartı, 0/0 belirsizliği (çarpanlara ayırma / eşlenik / L'Hôpital kısayolu) ve grafikten limit okuma.",
        sections: [
          {
            heading: "Limit & Süreklilik Kilit Kuralları",
            bullets: [
              "<strong>Limit Şartı:</strong> lim(x→a⁻) f(x) = lim(x→a⁺) f(x) = L olmalıdır (f(a)'nın tanımlı olması ŞART DEĞİL!).",
              "<strong>Süreklilik Şartı:</strong> Limitin var olması YETMEZ; <strong>lim(x→a⁻) f(x) = lim(x→a⁺) f(x) = f(a)</strong> eşitliği sağlanmalıdır! (Parçalı fonksiyonda kritik noktada sağ=sol=değer kontrol et!)",
              "<strong>0/0 Belirsizliği:</strong> Çarpanlara ayır sadeleştir, köklüde eşlenikle çarp veya hızlı kontrol için payın türevi / paydanın türevi (L'Hôpital) uygula. Ayrıca <strong>lim(x→0) sin(ax)/(bx) = a/b</strong> ve <strong>tan(ax)/(bx) = a/b</strong>!"
            ]
          }
        ]
      },
      {
        id: "ayt-mat-5",
        title: "Türev (Kurallar, Geometrik Yorum, Artan-Azalan, Ekstremum, Maks-Min)",
        tag: "12. Sınıf · 4-5 Banko Soru!",
        summary: "Türev alma kuralları, zincir kuralı, teğet eğimi, yerel ekstremum, türev grafiği okuma ve maksimum-minimum optimizasyon problemleri.",
        sections: [
          {
            heading: "Türev Kuralları & Geometrik Yorum",
            bullets: [
              "<strong>Temel Kurallar:</strong> (xⁿ)' = n·xⁿ⁻¹ · (√x)' = 1/(2√x) · Çarpım: (u·v)' = u'v + uv' · Bölüm: (u/v)' = (u'v − uv')/v² · Zincir: [f(g(x))]' = f'(g(x))·g'(x).",
              "<strong>Türevlenebilirlik:</strong> Türevli her fonksiyon KESİNLİKLE süreklidir; ama sürekli her fonksiyon (ör. kırılma / sivri uç |x−a|) türevli değildir!",
              "<strong>Geometrik Yorum:</strong> f'(x₀) = x₀ apsisli noktadan çizilen <strong>teğetin eğimi (m_T)</strong>! Normal eğimi m_N = −1/m_T.",
              "<strong>Artan–Azalan & Ekstremum:</strong> f'(x) &gt; 0 ⇒ f artan; f'(x) &lt; 0 ⇒ f azalan. f'(x)'in <strong>işaret değiştirdiği</strong> (+ → − yerel maks; − → + yerel min) noktalar ekstremumdur! (Çift katlı kökte işaret değişmez → ekstremum DEĞİL!)"
            ]
          }
        ]
      },
      {
        id: "ayt-mat-6",
        title: "İntegral (Belirsiz, Değişken Değiştirme, Belirli İntegral ve Alan)",
        tag: "12. Sınıf · 4-5 Banko Soru!",
        summary: "Ters türev, değişken değiştirme (u dönüşümü), Newton-Leibniz teoremi, simetrik aralıkta tek/çift fonksiyon ve eğri altında kalan alan.",
        sections: [
          {
            heading: "İntegral Altın Kuralları",
            bullets: [
              "<strong>Temel:</strong> ∫xⁿ dx = xⁿ⁺¹/(n+1) + C (n ≠ −1) · d/dx [∫f(x)dx] = f(x) · Belirli integral: <strong>∫ₐᵇ f(x)dx = F(b) − F(a)</strong>.",
              "<strong>Simetrik Aralık [−a, a]:</strong> f(x) <strong>TEK</strong> fonksiyon ise ∫₋ₐᵃ f(x)dx = <strong>0</strong>! f(x) <strong>ÇİFT</strong> fonksiyon ise = <strong>2·∫₀ᵃ f(x)dx</strong>!",
              "<strong>Alan Hesabı:</strong> İki eğri arası alan = <strong>∫ₐᵇ (Üst Eğri − Alt Eğri) dx</strong>. x-ekseninin ALTINDA kalan bölgenin integrali negatiftir, alan için mutlak değer (eksiyle çarp) alınır! Parabol kesiti (y = ax²) dikdörtgeni <strong>1/3 ve 2/3</strong> (S ve 2S) oranında böler!"
            ]
          }
        ]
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
        title: "Analitik Geometri, Çemberin Analitiği ve Dönüşümler",
        tag: "Görselli · AYT Banko",
        summary: "Nokta-doğru analitiği, eğim, noktanın doğruya uzaklığı, çember denklemi (standart ve genel) ile öteleme-simetri-döndürme.",
        sections: [
          {
            heading: "Analitik Geometri Formül Kartı",
            bullets: [
              "<strong>İki Nokta Uzaklığı:</strong> |AB| = √[(x₂−x₁)² + (y₂−y₁)²] · Orta nokta: ((x₁+x₂)/2, (y₁+y₂)/2).",
              "<strong>Eğim & Doğru:</strong> m = (y₂−y₁)/(x₂−x₁) = tanα. Paralel doğrular: m₁ = m₂ · <strong>Dik doğrular: m₁ · m₂ = −1</strong>.",
              "<strong>Noktanın Doğruya Uzaklığı:</strong> d = |a·x₀ + b·y₀ + c| / √(a² + b²). İki paralel doğru arası: |c₁ − c₂| / √(a² + b²).",
              "<strong>Çember Analitiği:</strong> Merkezi M(a,b), yarıçapı r → <strong>(x − a)² + (y − b)² = r²</strong>. Genel denklem x² + y² + Dx + Ey + F = 0 ⇒ Merkez (−D/2, −E/2), r = ½·√(D² + E² − 4F). Çemberde x·y terimi ASLA bulunmaz!",
              "<strong>Dönüşüm & Simetri:</strong> x-eksenine göre (x, −y) · y-eksenine göre (−x, y) · Orijine göre (−x, −y) · y=x doğrusuna göre (y, x) · Orijin etrafında +90° (saat tersi): (−y, x)!"
            ]
          }
        ]
      }
    ]
  }
);
