window.YKS_DATA = window.YKS_DATA || [];

window.YKS_DATA.push(
  // ==================== AYT FİZİK ====================
  {
    id: "ayt-fizik",
    exam: "AYT",
    category: "Fen Bilimleri",
    name: "Fizik",
    icon: "⚛️",
    color: "#3b82f6",
    topics: [
      {
        id: "ayt-fiz-1",
        title: "Vektörler, Bağıl Hareket, Newton, Atışlar ve İtme-Momentum",
        tag: "Görselli · 11. Sınıf · 3-4 Soru",
        diagrams: ["phy_motion_graphs", "phy_projectile"],
        summary: "Vektör bileşenleri, bağıl hız ve nehir problemleri, eylemsizlik & asansör dinamiği, 1B/2B atış hareketleri ve esnek/esnek olmayan çarpışmalarda momentum korunumu.",
        sections: [
          {
            heading: "1. Vektörler, Bağıl Hareket ve Nehir Problemleri",
            bullets: [
              "<strong>Özel Vektör Açıları (Eşit İki Vektör F):</strong> Aralarındaki açı <strong>0° → 2F</strong> · <strong>60° → F√3</strong> · <strong>90° → F√2</strong> · <strong>120° → F</strong> · <strong>180° → 0</strong>. Bileşke her zaman büyük kuvvete daha yakındır!",
              "<strong>Bağıl Hız:</strong> <strong>V_bağıl = V_gözlenen − V_gözlemci</strong> ('Bakan göz çıkar!' — gözlemcinin hızını ters çevirip gözlenenin ucuna ekle!).",
              "<strong>Nehir Problemleri Altın Kuralı:</strong> Karşı kıyıya geçme süresi <strong>t = d / V_düşey</strong> — akıntı hızı (V_a) geçiş süresini <strong>ASLA DEĞİŞTİRMEZ</strong>! Akıntı yalnızca yatay sürüklenme mesafesini belirler: <strong>x = (V_yatay ± V_a)·t</strong>. En kısa sürede geçmek için nehre <strong>dik</strong> girilir; en kısa yoldan (tam karşıya) çıkmak için V_yatay akıntıya zıt ve eşit olmalıdır!"
            ]
          },
          {
            heading: "2. Newton Dinamiği ve Atış Hareketleri",
            bullets: [
              "<strong>Newton & Asansör / Üst Üste Cisimler:</strong> <strong>F_net = m_toplam · a</strong> (önce tüm sisteme tek kütle gibi bakıp ivmeyi bul, sonra tek cisme odaklanıp ip gerilmesini / etki-tepkiyi bul!). Asansör yukarı hızlanır veya aşağı yavaşlarsa (a yukarı) hissedilen ağırlık <strong>m(g+a)</strong>; aşağı hızlanır veya yukarı yavaşlarsa <strong>m(g−a)</strong> olur.",
              "<strong>Serbest Düşme (g = 10 m/s²):</strong> v = g·t · <strong>h = ½·g·t²</strong> (ardışık saniyelerde <strong>5 – 15 – 25 – 35 – 45 m</strong> kuralı!) · Zamansız hız: <strong>v² = v₀² ± 2gh</strong>. Hava direnci varsa net kuvvet 0 olduğunda (kAv² = mg) cisim <strong>limit hıza</strong> ulaşır ve sabit hızla düşer.",
              "<strong>Yatay & Eğik Atış:</strong> Yatay hız (v_x = v₀·cosα) hareket boyunca <strong>SABİTTİR</strong> (hava direnci yok)! Düşey hız (v_y = v₀·sinα) g ivmesiyle azalır, tepe noktasında 0 olur: <strong>t_çıkış = v_y / g</strong>, <strong>t_uçuş = 2·t_çıkış</strong>, <strong>h_maks = v_y² / (2g)</strong>, <strong>X_menzil = v_x · t_uçuş</strong>. Aynı hızla tümler açılarla (ör. 30° ve 60°) atılan cisimlerin <strong>menzilleri EŞİTTİR</strong>; α = 45° iken menzil MAKSİMUM olur!"
            ]
          },
          {
            heading: "3. İtme ve Çizgisel Momentum",
            bullets: [
              "<strong>İtme–Momentum Teoremi:</strong> <strong>I = F·Δt = ΔP = P_son − P_ilk = m·(v_son − v_ilk)</strong> (vektörel çıkarma yap, duvar sorularında yön değişimine dikkat!). <strong>F–t grafiği altındaki alan İTMEYİ (ΔP)</strong>; P–t grafiği eğimi NET KUVVETİ (F) verir!",
              "<strong>Momentumun Korunumu & Çarpışmalar:</strong> Dış net kuvvet 0 ise (patlama, çarpışma, geri tepme) <strong>ΣP_ilk = ΣP_son</strong> DAİMA korunur! <strong>Esnek çarpışmada</strong> hem momentum hem <strong>kinetik enerji</strong> korunur (eşit kütleli cisimler hızlarını değiş-tokuş yapar; eşit büyüklükte zıt momentumlular geldikleri hızla geri döner!). <strong>Esnek olmayan (kenetlenen) çarpışmada</strong> sadece momentum korunur, kinetik enerjinin bir kısmı ısı/sese dönüşür!"
            ]
          }
        ],
        callout: {
          type: "warn",
          title: "ÖSYM Momentum & Enerji Bağlantısı",
          text: "Kinetik enerji ile momentum arasında E_k = P² / (2m) ilişkisi vardır! Durgun hâlde patlayıp iki parçaya ayrılan cismin parçalarının momentum büyüklükleri EŞİT (P₁ = P₂) olduğundan, küçük kütleli parça DAHA BÜYÜK hız ve DAHA BÜYÜK kinetik enerji alır!"
        }
      },
      {
        id: "ayt-fiz-2",
        title: "Tork, Denge, Ağırlık Merkezi ve Basit Makineler",
        tag: "Görselli · 11. Sınıf · 1-2 Banko Soru",
        diagrams: ["phy_torque_machines"],
        summary: "Tork yönü (sağ el kuralı), paralel ve kesişen kuvvetlerin dengesi (Lami), kütle/ağırlık merkezi, parça ekleme-çıkarma ve tüm basit makinelerde kuvvet kazancı & verim.",
        sections: [
          {
            heading: "1. Tork, Denge ve Kütle Merkezi",
            bullets: [
              "<strong>Tork (Kuvvetin Döndürme Etkisi):</strong> <strong>τ = F · d_dik = F · d · sinα</strong>. Uzantısı dönme noktasından geçen kuvvetin torku <strong>SIFIRDIR</strong>! Yönü sağ el kuralıyla bulunur: 4 parmak dönme yönünü gösterince başparmak tork yönüdür (sayfa düzleminden dışa ⊙ veya içe ⊗).",
              "<strong>Denge 2 Şartı & Lami Teoremi:</strong> Bir cismin dengede kalması için hem <strong>ΣF = 0</strong> (sağ=sol, yukarı=aşağı) hem de herhangi bir noktaya göre <strong>Στ = 0</strong> olmalıdır! Kesişen 3 kuvvet dengedeyse <strong>Lami: F₁/sinα₁ = F₂/sinα₂ = F₃/sinα₃</strong> (küçük açı karşısında BÜYÜK kuvvet vardır!).",
              "<strong>Kütle & Ağırlık Merkezi:</strong> Türdeş çubukta orta nokta, levhada köşegen kesimi, üçgen levhada <strong>tabandan 1, tepeden 2 birim (G)</strong>! Telde <strong>uzunluk (L)</strong>, levhada <strong>alan (A)</strong>, 3B cisimde <strong>hacim (V)</strong> ağırlık yerine alınır. Çıkarılan parçanın ağırlık vektörü <strong>YUKARI doğru</strong> çizilir!"
            ]
          },
          {
            heading: "2. Basit Makineler (Kaldıraç, Makara, Dişli, Çıkrık, Vida)",
            bullets: [
              "<strong>Temel İlke:</strong> Hiçbir basit makine <strong>işten ve enerjiden kazanç SAĞLAMAZ!</strong> Kuvvetten kazanç (P/F > 1) varsa aynı oranda yoldan kayıp vardır (F·x = P·h). Sürtünmeli veya ağırlıklı makarada <strong>Verim = (P·h) / (F·x)</strong>.",
              "<strong>Makaralar:</strong> Sabit makara sadece yön değiştirir (F = P, kazanç yok). Hareketli makarada <strong>F = (P + G_makara)/2</strong> ve ip 2h çekilirse yük h yükselir (kalan h makarayı döndürür!).",
              "<strong>Dişli Çarklar & Kasnaklar:</strong> Eş merkezli olanların dönme yönü ve <strong>tur sayısı EŞİTTİR</strong> (n₁ = n₂). Birbirine temas eden dişliler veya çapraz bağlı kasnaklar zıt yönde, düz bağlı kasnaklar aynı yönde döner: <strong>n₁·r₁ = n₂·r₂</strong>.",
              "<strong>Çıkrık, Eğik Düzlem & Vida:</strong> Çıkrık: F·R = P·r (h = n·2πr) · Eğik düzlem: F·L = P·h · Vida: F·2πb = R·a ve tahtada ilerleme <strong>h = n·a</strong> (yalnızca tur sayısı n ve vida adımı a'ya bağlıdır, kuvvete bağlı DEĞİL!)."
            ]
          }
        ]
      },
      {
        id: "ayt-fiz-3",
        title: "Elektrik Alan, Potansiyel, Sığaç, Manyetizma ve AC/Transformatör",
        tag: "Görselli · 11. Sınıf · 3-4 Banko Soru!",
        diagrams: ["phy_em_circular_shm"],
        summary: "Coulomb kuvveti, elektrik alan ve potansiyel enerji, paralel levhalar, kondansatör (sığaç), tel/halka/bobin manyetik alanı, Faraday-Lenz indüksiyonu, AC rezonans ve transformatör.",
        sections: [
          {
            heading: "1. Elektrostatik Alan, Potansiyel, Paralel Levha ve Sığaç",
            bullets: [
              "<strong>Vektörel vs Skaler Ayrımı (Çok Kritik!):</strong> <strong>Coulomb Kuvveti F = k·q₁q₂/d²</strong> ve <strong>Elektrik Alan E = k·q/d²</strong> VEKTÖRELDİR (yük işareti sadece yönü gösterir, formüle eksisi yazılmaz!). <strong>Potansiyel V = k·q/d</strong> ve <strong>Potansiyel Enerji E_p = k·q₁q₂/d</strong> SKALERDİR (yüklerin +/− işareti formüle MUTLAKA yazılır!). Yapılan elektriksel iş: <strong>W = q·(V_son − V_ilk)</strong>.",
              "<strong>Paralel Levhalar:</strong> Levhalar arası elektrik alan düzgün ve her noktada aynıdır: <strong>E = V/d</strong>, kuvvet F = q·E = q·V/d. Parçacığın karşı levhaya çarpma kinetik enerjisi <strong>ΔE_k = q·V</strong> (levha uzaklığı d'ye BAĞLI DEĞİL!).",
              "<strong>Sığaç (Kondansatör):</strong> Sığa <strong>C = ε·A / d</strong> (yalnız fiziksel boyutlara ve yalıtkan ε'ye bağlıdır; Q veya V'ye bağlı DEĞİL!). <strong>Q = C·V</strong> ve enerji <strong>E = ½·C·V² = ½·Q·V</strong>. <strong>Altın Kural:</strong> Sığaç pile bağlıysa <strong>V sabit</strong>; pilden ayrılmışsa <strong>Q sabit</strong> kalır!"
            ]
          },
          {
            heading: "2. Manyetizma, İndüksiyon, AC ve Transformatör",
            bullets: [
              "<strong>Manyetik Alan (Sağ El Kuralı):</strong> Düz tel: <strong>B = 2k·I / d</strong> · Halka merkezi: <strong>B = 2kπ·I / r</strong> · Bobin (Selenoid): <strong>B = 4kπ·I·(N/L)</strong>. Paralel iki telden <strong>aynı yönlü</strong> akım geçerse birbirini <strong>ÇEKER</strong>, zıt yönlü geçerse <strong>İTER</strong>!",
              "<strong>Manyetik Kuvvet:</strong> Akım geçen tele <strong>F = B·I·L·sinα</strong> · Hareketli yüke <strong>F = q·v·B·sinα</strong> (kuvvet hıza dik olduğu için manyetik alan iş YAPMAZ, sadece yön değiştirip çembersel yörünge yaptırır: r = mv/(qB)!).",
              "<strong>Faraday–Lenz İndüksiyonu:</strong> Manyetik akı <strong>Φ = B·A·cosα</strong>. Akı değişimi varsa indüksiyon emk'sı oluşur: <strong>ε = −N·ΔΦ/Δt</strong> · Hareketli çubuk: <strong>ε = B·v·L</strong>. <strong>Lenz Yasası:</strong> Akı artıyorsa sistem dış B'ye ZIT, akı azalıyorsa AYNI yönde indüksiyon B'si üretir!",
              "<strong>Alternatif Akım (AC) & Transformatör:</strong> Bobin direnci <strong>X_L = 2πf·L</strong> (f ↑ ⇒ X_L ↑), Sığaç direnci <strong>X_C = 1/(2πf·C)</strong> (f ↑ ⇒ X_C ↓). <strong>Rezonans (X_L = X_C):</strong> Empedans Z minimum (=R), devre akımı MAKSİMUM olur! <strong>Transformatör</strong> yalnızca <strong>AC</strong> ile çalışır (DC'de çıkış 0!): <strong>V₁/V₂ = N₁/N₂</strong>, idealde P₁=P₂ (V₁I₁ = V₂I₂), ideal değilse Verim = (V₂I₂)/(V₁I₁)."
            ]
          }
        ],
        callout: {
          type: "warn",
          title: "AYT Elektrik-Manyetizmada En Çok Karıştırılan 2 Detay",
          text: "1) Transformatörün girişine DOĞRU AKIM (pil/DC) bağlanırsa manyetik akı değişmediği için çıkış gerilimi SIFIR olur! 2) İki paralel levha arasında sığacın plakaları arası yalıtkan konursa C artar; pil bağlıysa Q artar, pil ayrılmışsa V azalır!"
        }
      },
      {
        id: "ayt-fiz-4",
        title: "Çembersel Hareket, Açısal Momentum, Kepler ve Basit Harmonik Hareket",
        tag: "Görselli · 12. Sınıf · 3-4 Banko Soru!",
        diagrams: ["phy_em_circular_shm"],
        summary: "Düzgün çembersel hareket, viraj-silindir-düşey düzlem, dönerek öteleme, açısal momentum korunumu, kütle çekimi/Kepler yasaları ve yay/basit sarkaç BHH.",
        sections: [
          {
            heading: "1. Çembersel Hareket, Dönme, Açısal Momentum ve Kepler",
            bullets: [
              "<strong>Çizgisel & Açısal Büyüklükler:</strong> Çizgisel hız <strong>v = 2πr/T = ω·r</strong> · Açısal hız <strong>ω = 2π/T = 2πf</strong> (yönü sağ el kuralıyla dönme ekseni boyunca!). Merkezcil ivme <strong>a_m = v²/r = ω²·r</strong> · <strong>F_m = m·v²/r = m·ω²·r</strong> (Merkezcil kuvvet ayrı bir kuvvet değil, merkeze yönelik NET kuvvettir!).",
              "<strong>Viraj & Düşey Düzlem:</strong> Yatay virajda savrulmama şartı: f_s ≥ F_m ⇒ <strong>v ≤ √(k·g·r)</strong> (kütleden bağımsız!). Eğimli sürtünmesiz virajda <strong>v = √(g·r·tanα)</strong>. Düşey çemberde en altta ip gerilmesi maks (T = F_m + mg), en üstte min (T = F_m − mg)!",
              "<strong>Dönerek Öteleme & Açısal Momentum:</strong> Toplam kinetik enerji <strong>E_k = ½mv² + ½Iω²</strong> (eylemsizlik momenti I = Σmr²). <strong>Açısal Momentum L = I·ω = m·v·r</strong>. Sisteme etkiyen dış net tork SIFIR ise <strong>L KORUNUR</strong> (buz patencisi kollarını kapatınca I azalır, ω ARTAR, dönme kinetik enerjisi E = L²/(2I) ARTAR!).",
              "<strong>Kütle Çekimi & Kepler Yasaları:</strong> Çekim kuvveti F = G·m₁m₂/d² · Gezegen yüzeyinden içeri gidildikçe g doğrusal azalır (merkezde 0), dışarıda 1/d² azalır. <strong>Kepler:</strong> 1) Yörünge elipstir, 2) Eşit zamanda eşit alanlar taranır (Güneş'e yaklaştıkça açısal momentum L sabit, çizgisel hız v ARTAR!), 3) Periyotlar Yasası: <strong>R³ / T² = Sabit</strong>."
            ]
          },
          {
            heading: "2. Basit Harmonik Hareket (BHH — Her Yıl 1-2 Soru!)",
            bullets: [
              "<strong>Temel Denklemler:</strong> Uzatım x = r·sin(ωt) · Hız <strong>v = ω·√(r² − x²)</strong> (denge O'da maks = ωr, uçlarda 0!) · Geri çağırıcı kuvvet <strong>F = −mω²x</strong> ve ivme <strong>a = −ω²x</strong> (uçlarda maks, denge O'da 0; vektörel yönleri DAİMA denge noktası O'ya doğrudur!).",
              "<strong>Özel Zaman Paylaşımı (K–L–O–M–N):</strong> Genlik eşit 2 parçaya bölünürse (r/2 aralıklarla) geçiş süreleri kenarlarda yavaş, ortada hızlı olduğu için <strong>T/6 – T/12 – T/12 – T/6</strong> şeklindedir!",
              "<strong>Yay Sarkacı vs Basit Sarkaç:</strong> <strong>Yay: T = 2π·√(m/k)</strong> (TamEk — yer çekimi g'ye ve eğik düzlem açısına BAĞLI DEĞİL! Seri yayda 1/k_eş = 1/k₁+1/k₂; paralel yayda k_eş = k₁+k₂; yay ortadan ikiye kesilirse her parçanın sabiti 2k olur!). <strong>Basit Sarkaç: T = 2π·√(L/g)</strong> (Tolga — küçük açılarda kütleye ve genliğe BAĞLI DEĞİL!)."
            ]
          }
        ]
      },
      {
        id: "ayt-fiz-5",
        title: "Dalga Mekaniği, Modern Fizik, Atom Modelleri ve Fotoelektrik",
        tag: "Görselli · 12. Sınıf · 3-4 Banko Soru!",
        diagrams: ["phy_waves_modern"],
        summary: "Çift yarıkta girişim (Young), tek yarıkta kırınım, Doppler, EM spektrum, Bohr atom modeli, büyük patlama ve parçacık fiziği, fotoelektrik, Compton, de Broglie ve radyoaktivite.",
        sections: [
          {
            heading: "1. Dalga Mekaniği (Girişim, Kırınım, Doppler, EM Dalgalar)",
            bullets: [
              "<strong>Young (Çift Yarık) & Tek Yarık:</strong> Saçak aralığı <strong>Δx = (L·λ) / (d·n)</strong> (L: yarık-perde, d: yarık arası, n: ortam kırıcılık indisi). Yol farkı ΔS = n·λ ise aydınlık, (n−½)λ ise karanlık! <strong>Tek yarıkta kırınım:</strong> Merkezi aydınlık saçak (A₀) <strong>2Δx</strong> genişliğinde ve en parlaktır! Yarık önüne cam konursa desen <strong>geciken (cam olan) tarafa kayar!</strong>",
              "<strong>Doppler Olayı:</strong> Kaynak ve gözlemci birbirine yaklaşırsa algılanan <strong>frekans ARTAR, dalga boyu AZALIR</strong> (ışıkta maviye kayma); uzaklaşırsa frekans AZALIR, dalga boyu ARTAR (evrenin genişlemesi → kırmızıya kayma!).",
              "<strong>Elektromanyetik Dalgalar (E ve f Artış Sırası):</strong> <strong>Radyo &lt; Mikro &lt; Kızılötesi &lt; Görünür (K→M) &lt; Morötesi &lt; X-Işını &lt; Gama</strong>. Yüklerin <strong>ivmeli hareketiyle</strong> oluşurlar, tamamı <strong>enine</strong> dalgadır, <strong>yüksüzdür</strong> (elektrik/manyetik alanda sapmaz!), boşlukta c hızıyla yayılırlar."
            ]
          },
          {
            heading: "2. Atom Fiziği, Parçacık Fiziği, Fotoelektrik ve Radyoaktivite",
            bullets: [
              "<strong>Bohr Atomu & Parçacık Fiziği:</strong> Açısal momentum kesiklidir: <strong>L = n·(h/2π)</strong> · Yörünge yarıçapı rₙ ∝ n²/Z · Enerji Eₙ = −13,6·Z²/n² eV. Temel parçacıklar: <strong>Hadronlar</strong> (kuarktan oluşur: Baryon 3 kuark [Proton = uud, Nötron = udd], Mezon 2 kuark), <strong>Leptonlar</strong> (noktasal: elektron, müon, nötrino), <strong>Bozonlar</strong> (kuvvet taşıyıcı: gluon → güçlü nükleer, foton → EM, W/Z → zayıf, graviton → çekim, Higgs → kütle!).",
              "<strong>Fotoelektrik Olay (Einstein):</strong> <strong>E_foton = h·f = h·c/λ = E_bağlanma + E_k(maks)</strong> ve E_k(maks) = e·V_kesme. <strong>Altın Ayrım:</strong> Işık şiddeti (foton sayısı) ↑ ⇒ Yalnız <strong>maksimum akım (kopan e⁻ sayısı) ↑</strong>, E_k ve V_kesme DEĞİŞMEZ! Frekans f ↑ (λ ↓) ⇒ <strong>E_k ve V_kesme ↑</strong>! E_k–f grafiğinin eğimi tüm metallerde <strong>Planck sabiti h</strong>'ye eşittir!",
              "<strong>Compton Saçılması & de Broglie:</strong> Compton'da foton durgun elektrona çarpıp saçılır → <strong>fotonun enerjisi/frekansı/momentumu AZALIR, dalga boyu ARTAR, HIZI DEĞİŞMEZ (hep c!)</strong>. de Broglie madde dalgası: <strong>λ = h / (m·v) = h / P</strong>.",
              "<strong>Radyoaktivite & Teknoloji:</strong> α (⁴₂He): A−4, Z−2 · β⁻: A aynı, Z+1 · β⁺: A aynı, Z−1 · γ: A ve Z değişmez! Fisyon (ağır çekirdek bölünür — nükleer santral) vs Füzyon (hafif çekirdekler birleşir — Güneş!). <strong>Görüntüleme:</strong> MR (radyo dalgası — zararlı iyonlaştırıcı radyasyon YOK!), Ultrason (ses dalgası — radyasyon YOK!), Röntgen/BT (X-ışını), PET (pozitron/gama), Termal kamera (kızılötesi!)."
            ]
          }
        ]
      }
    ]
  },

  // ==================== AYT KİMYA ====================
  {
    id: "ayt-kimya",
    exam: "AYT",
    category: "Fen Bilimleri",
    name: "Kimya",
    icon: "🧪",
    color: "#f59e0b",
    topics: [
      {
        id: "ayt-kim-1",
        title: "Modern Atom Teorisi (Kuantum Sayıları & Periyodik Özellikler)",
        tag: "Görselli · 11. Sınıf · 1-2 Banko Soru",
        diagrams: ["chem_periodic"],
        summary: "Kuantum sayıları (n, l, ml, ms), orbital enerjileri (n+l), Aufbau-Pauli-Hund, küresel simetri istisnaları (Cr 24, Cu 29), katyon elektron dizilimi ve yükseltgenme basamakları.",
        sections: [
          {
            heading: "1. Kuantum Sayıları & Orbital Kuralları",
            bullets: [
              "<strong>4 Kuantum Sayısı:</strong> <strong>n</strong> (baş kuantum: katman 1,2,3...) · <strong>l</strong> (açısal momentum / orbital türü: <strong>s=0, p=1, d=2, f=3</strong>) · <strong>mₗ</strong> (manyetik: −l ile +l arası, toplam <strong>2l+1</strong> orbital: s→1, p→3, d→5, f→7) · <strong>mₛ</strong> (spin: +½ veya −½). Bir orbital en fazla zıt spinli 2 e⁻ alır!",
              "<strong>Enerji Sıralaması (Madelung–Kletchkowski):</strong> Orbital enerjisi <strong>(n + l)</strong> değerine göre artar; (n+l) eşitse <strong>n'si büyük olanın</strong> enerjisi büyüktür (ör. 4s: 4+0=4 < 3d: 3+2=5 olduğu için önce 4s dolar!).",
              "<strong>3 Temel İlke:</strong> <strong>Aufbau:</strong> Önce düşük enerjili orbital dolar · <strong>Pauli:</strong> Aynı atomda 4 kuantum sayısı aynı iki elektron bulunamaz · <strong>Hund:</strong> Eş enerjili (p, d, f) orbitallere elektronlar önce aynı spinli tek tek yerleşir!"
            ]
          },
          {
            heading: "2. Küresel Simetri, Katyon Dizilimi ve Yükseltgenme Basamağı",
            bullets: [
              "<strong>Küresel Simetri İstisnaları (Her Yıl Çıkabilir!):</strong> Son orbital tam dolu (s², p⁶, d¹⁰, f¹⁴) veya yarı dolu (s¹, p³, d⁵, f⁷) ise atom kararlıdır. <strong>₂₄Cr: [Ar] 4s¹ 3d⁵</strong> · <strong>₂₉Cu: [Ar] 4s¹ 3d¹⁰</strong>! (Temel hâldir, uyarılmış hâl DEĞİLDİR!)",
              "<strong>Katyon Oluşum Tuzağı (ÖSYM Favorisi!):</strong> Z > 20 geçiş metallerinden elektron koparken elektron <strong>3d'den değil, en büyük baş kuantum sayılı 4s orbitalinden</strong> kopar! Ör: ₂₆Fe ([Ar] 4s² 3d⁶) → ₂₆Fe²⁺ ([Ar] 3d⁶), ₂₆Fe³⁺ ([Ar] 3d⁵)!",
              "<strong>Yükseltgenme Basamakları:</strong> 1A daima +1, 2A daima +2, Al daima +3, <strong>F daima −1</strong>! H metallerle −1 (NaH), ametallerle +1! O genellikle −2 (peroksit H₂O₂'de −1, OF₂'de +2!). İyonlaşma enerjisi soldan sağa <strong>3 Aşağı 5 Yukarı: 1A < 3A < 2A < 4A < 6A < 5A < 7A < 8A</strong>!"
            ]
          }
        ]
      },
      {
        id: "ayt-kim-2",
        title: "Gazlar ve Sıvı Çözeltiler (Koligatif Özellikler & Çözünürlük)",
        tag: "11. Sınıf · 2020–2026: 3 Banko Soru!",
        summary: "Gaz yasaları, ideal gaz denklemi (PV=nRT), kısmi basınç, su üstünde gaz toplanması, Graham difüzyon yasası, gerçek gazlar; derişim birimleri, koligatif özellikler ve çözünürlük.",
        sections: [
          {
            heading: "1. Gaz Yasaları, Kinetik Teori ve Gerçek Gazlar",
            bullets: [
              "<strong>İdeal Gaz Denklemi:</strong> <strong>P·V = n·R·T</strong> (P: atm, V: Litre, T: <strong>MUTLAKA KELVIN = °C + 273</strong>, R = 22,4/273 = 0,082) · Yoğunluk formu: <strong>P·MA = d·R·T</strong>! İki durum kıyasında <strong>(P₁V₁)/(n₁T₁) = (P₂V₂)/(n₂T₂)</strong> kullan. Musluk açılıp gazlar karıştırılırsa <strong>P₁V₁ + P₂V₂ = P_son·V_son</strong> (sabit T).",
              "<strong>Kısmi Basınç & Su Üstünde Gaz:</strong> Dalton: P_A = P_toplam · (n_A / n_toplam). Su üstünde toplanan gazda <strong>P_toplam = P_gaz + P_su buharı</strong> (sıcaklık sabitse piston itilse bile <strong>P_su buharı DEĞİŞMEZ</strong>, yalnız P_gaz artar!).",
              "<strong>Graham Difüzyon Yasası (Banko!):</strong> Ortalama kinetik enerji <strong>YALNIZCA MUTLAK SICAKLIĞA (T)</strong> bağlıdır! Yayılma hızı: <strong>v₁/v₂ = √[(T₁·MA₂)/(T₂·MA₁)]</strong> (hafif ve sıcak gaz hızlı yayılır!).",
              "<strong>Gerçek Gazlar & Faz Diyagramı:</strong> Gazlar <strong>yüksek sıcaklık, düşük basınç ve küçük MA'da (zayıf çekim)</strong> idealliğe yaklaşır (He en ideal!). <strong>Joule–Thomson:</strong> Hızla genleşen gaz kendi iç enerjisini harcar ve soğur (buzdolabı/klima soğutucu akışkanları!)."
            ]
          },
          {
            heading: "2. Sıvı Çözeltiler, Derişim ve Koligatif Özellikler",
            bullets: [
              "<strong>Derişim Birimleri:</strong> <strong>Molarite M = n / V(L)</strong> · Seyreltme/deriştirme: <strong>M₁V₁ = M₂V₂</strong> · Karıştırma: M₁V₁ + M₂V₂ = M_son·V_son · Yoğunluklu molarite (Denizde Yüzen 10 Manken): <strong>M = (d · % · 10) / MA</strong> · <strong>Molalite m = n_çözünen / kg_çözücü</strong> · ppm = mg/kg.",
              "<strong>Koligatif Özellikler (Çözünenin Cinsine Değil TOPLAM TANECİK DERİŞİMİNE Bağlıdır!):</strong> Uçucu olmayan katı eklenince: 1) Buhar basıncı <strong>DÜŞER</strong> (Raoult: P = P°·X_su), 2) Kaynama noktası <strong>YÜKSELİR</strong>: <strong>ΔT_k = K_k · m · i</strong>, 3) Donma noktası <strong>ALÇALIR</strong>: <strong>ΔT_d = −K_d · m · i</strong>, 4) Ozmotik basınç ARTAR! (i = toplam iyon sayısı: şeker/alkol=1, NaCl=2, MgCl₂=3, Al(NO₃)₃=4!).",
              "<strong>Çözünürlüğe Etki:</strong> Gazların suda çözünürlüğü <strong>basınç arttıkça ARTAR, sıcaklık arttıkça AZALIR</strong> (soğuk kola daha gazlı!). Katılarda basınç çözünürlüğü değiştirmez!"
            ]
          }
        ]
      },
      {
        id: "ayt-kim-3",
        title: "Kimyasal Enerji (Entalpi), Hız ve Kimyasal Denge (Asit-Baz & Kçç)",
        tag: "Görselli · 11. Sınıf · 2020–2026: 4 Banko Soru!",
        diagrams: ["chem_enthalpy_kinetics"],
        summary: "Entalpi (oluşum, bağ enerjisi, Hess yasası), çarpışma teorisi, yavaş basamak hız denklemi, katalizör, Le Chatelier, pH-pOH, tampon/hidroliz/titrasyon ve Kçç ortak iyon etkisi.",
        sections: [
          {
            heading: "1. Tepkimelerde Enerji (Entalpi) ve Hess Yasası",
            bullets: [
              "<strong>3 Hesap Yolu:</strong> 1) <strong>ΔH = E_ai − E_ag</strong> (eşik enerjileri daima +!) · 2) <strong>Standart Oluşum: ΔH = ΣΔH°_ürün − ΣΔH°_giren</strong> (en kararlı elementler O₂(g), Fe(k), C(grafit) = 0!) · 3) <strong>Bağ Enerjisi: ΔH = ΣKırılan − ΣOluşan</strong> (dikkat: giren − ürün!).",
              "<strong>Hess Yasası:</strong> Tepkime ters çevrilirse ΔH'ın <strong>işareti değişir</strong>; n ile çarpılırsa ΔH de <strong>n ile çarpılır</strong>; tepkimeler toplanırsa ΔH'lar <strong>toplanır</strong>! Ekzotermik (ΔH < 0) ısı verir; endotermik (ΔH > 0) ısı alır. N₂'nin yanması hariç tüm yanmalar ekzotermiktir!"
            ]
          },
          {
            heading: "2. Tepkime Hızı ve Kimyasal Denge (Kc, Kp, Ka, Kb, Kçç)",
            bullets: [
              "<strong>Hız Bağıntısı & Katalizör:</strong> Mekanizmalı tepkimede hızı <strong>YAVAŞ BASAMAK</strong> belirler (saf katı/sıvı yazılmaz, yalnız gaz ve sulu çözelti!). Bir basamakta oluşup sonraki basamakta harcanan madde <strong>Ara Ürün</strong>; ilk basamakta girip sonda değişmeden çıkan madde <strong>Katalizör</strong>dür! Katalizör E_a'yı düşürür, k'yı artırır, <strong>ΔH ve K_c'yi DEĞİŞTİRMEZ!</strong>",
              "<strong>Kimyasal Denge & Le Chatelier:</strong> İleri hız = Geri hız (dinamik!). <strong>K_p = K_c·(R·T)^Δn</strong> (Δn = n_gaz ürün − n_gaz giren). <strong>Denge sabiti (K) YALNIZCA SICAKLIKLA DEĞİŞİR!</strong> Hacim küçülürse (basınç artarsa) denge gaz mol sayısı AZ olan tarafa kayar (K sabit!).",
              "<strong>Sulu Çözelti Dengeleri (Asit-Baz & Kçç):</strong> 25°C'de [H⁺][OH⁻] = 10⁻¹⁴, pH + pOH = 14. Zayıf asitte [H⁺] = √(K_a·M_a). Kuvvetli asit + baz titrasyonu eşdeğerlik noktasında: <strong>M_a·V_a·z_a = M_b·V_b·z_b</strong> (pH = 7). <strong>Tampon çözelti:</strong> Zayıf asit + konjuge tuzu (CH₃COOH + CH₃COONa) → pH değişimine direnir! <strong>K_çç (Çözünürlük Dengesi):</strong> Sıcaklık dışında K_çç değişmez; <strong>ortak iyon etkisi çözünürlüğü AZALTIR</strong> (K_çç sabit!)."
            ]
          }
        ]
      },
      {
        id: "ayt-kim-4",
        title: "Kimya ve Elektrik (Redoks, Galvanik Pil, Nernst, Elektroliz)",
        tag: "Görselli · 12. Sınıf · 2020–2026: 2-3 Banko Soru!",
        diagrams: ["chem_galvanic"],
        summary: "Redoks denkleştirme, metal aktifliği, standart pil potansiyeli (E°pil), tuz köprüsü iyon hareketi, derişim pili, Nernst eşitliği, Faraday elektroliz yasaları ve korozyon.",
        sections: [
          {
            heading: "1. Galvanik Piller, Tuz Köprüsü ve Nernst Eşitliği",
            bullets: [
              "<strong>KIMYA Kodlaması (Asla Şaşmaz!):</strong> <strong>K</strong>atot → <strong>İ</strong>ndirgenme (kütle artar / gaz çıkar) · <strong>A</strong>not → <strong>Y</strong>ükseltgenme (elektrot aşınır, çözeltide iyon derişimi artar!). Dış devrede elektronlar daima <strong>Anot → Katot</strong>; <strong>Tuz Köprüsünde</strong> anyonlar <strong>Anoda</strong>, katyonlar <strong>Katoda</strong> gider!",
              "<strong>E°_pil & Tepkimeye Etki:</strong> <strong>E°_pil = E°_yüks(Anot) + E°_ind(Katot) > 0</strong> (pil istemli!). Yarı tepkime bir sayıyla çarpılırsa <strong>E° DEĞİŞMEZ</strong> (ters çevrilirse işaret değişir!). Pil tepkimesi <strong>ekzotermiktir</strong> → sıcaklık artarsa E_pil AZALIR! Anot derişimi ↓ (su ekleme/çöktürme) veya Katot derişimi ↑ ⇒ denge ürünlere kayar ⇒ <strong>E_pil ARTAR!</strong>",
              "<strong>Nernst Eşitliği (25°C) & Derişim Pili:</strong> <strong>E_pil = E°_pil − (0,0592 / n) · log([Anot]ᵃ / [Katot]ᵇ)</strong>. İki kapta elektrotlar aynı, derişimler farklıysa <strong>Derişim Pili</strong>dir: <strong>Seyreltik kap ANOT, derişik kap KATOTTUR</strong>; derişimler eşitlenince pil durur!"
            ]
          },
          {
            heading: "2. Elektroliz (Faraday Yasaları) ve Korozyon",
            bullets: [
              "<strong>Faraday Formülleri:</strong> <strong>Q = I · t</strong> (I: Amper, t: Saniye!) · <strong>n(e⁻) = Q / 96.500</strong> (1 Faraday = 1 mol e⁻ = 96.500 C). Toplanan kütle: <strong>m = (Q · MA) / (96.500 · z)</strong>. Seri bağlı kaplardan <strong>EŞİT MOL ELEKTRON</strong> geçer!",
              "<strong>Çok İyonlu Elektroliz Önceliği:</strong> Katotta önce <strong>pasif (indirgenme eğilimi yüksek) katyon</strong> (Ag⁺ > Cu²⁺ > H⁺ > Fe²⁺ > Na⁺); anotta önce <strong>elektron verme eğilimi yüksek anyon</strong> (I⁻ > Br⁻ > Cl⁻ > OH⁻ > SO₄²⁻) açığa çıkar! Suyun elektrolizinde (Hofmann): Katotta <strong>2V H₂</strong>, Anotta <strong>1V O₂</strong> toplanır!",
              "<strong>Korozyondan Korunma (Katodik Koruma):</strong> Korunacak demir boruya demirden <strong>DAHA AKTİF</strong> bir metal (Mg, Zn — kurban elektrot!) bağlanır; aktif metal anot olup aşınır, demir katot olup korunur!"
            ]
          }
        ]
      },
      {
        id: "ayt-kim-5",
        title: "Organik Kimya (Hibritleşme, Hidrokarbonlar ve Fonksiyonel Gruplar)",
        tag: "Görselli · 12. Sınıf · 2020–2026: 3-4 Banko Soru!",
        diagrams: ["chem_vsepr_hybrid", "chem_organic_map"],
        summary: "Karbon allotropları, VSEPR & hibritleşme, alkan/alken/alkin/aromatik adlandırma ve tepkimeleri, cis-trans izomeri, alkol, eter, aldehit, keton, karboksilik asit ve esterler.",
        sections: [
          {
            heading: "1. Karbon Allotropları, Hibritleşme ve Hidrokarbonlar",
            bullets: [
              "<strong>Karbon Allotropları:</strong> <strong>Elmas</strong> (sp³, düzgün dörtyüzlü ağ, çok sert, elektriği İLETMEZ!) · <strong>Grafit</strong> (sp², altıgen tabakalar, π elektronları sayesinde elektriği İLETİR!) · Fulleren (nano top/tüp) · Grafen (tek katmanlı bal peteği).",
              "<strong>Hidrokarbonlar & IUPAC:</strong> <strong>Alkan (CₙH₂ₙ₊₂, sp³):</strong> Doymuş, katılma vermez, UV'de halojenlerle yer değiştirme verir. <strong>Alken (CₙH₂ₙ, sp²):</strong> İkili bağ, bromlu suyu giderir, katılma & polimerleşme verir, <strong>cis–trans geometrik izomeri</strong> (çift bağlı aynı karbonda 2 özdeş grup varsa cis-trans OLMAZ!). <strong>Alkin (CₙH₂ₙ₋₂, sp):</strong> Üçlü bağ, <strong>uç alkinler (RC≡CH)</strong> Tollens/Fehling ile çökelek verir (iç alkin vermez!). <strong>Benzen (C₆H₆):</strong> Aromatik, kararlı rezonans halkası, katılma değil yer değiştirme verir!",
              "<strong>Markovnikov & Su Katılması:</strong> HX veya H₂O katılırken <strong>H hidrojeni bol olan çift bağlı karbona</strong> gider. Asetilene (C₂H₂) su katılırsa <strong>Asetaldehit</strong>; diğer alkinlere su katılırsa <strong>Keton</strong> oluşur!"
            ]
          },
          {
            heading: "2. Fonksiyonel Gruplar, İzomer Çiftleri ve Ayırt Etme Tablosu",
            table: {
              headers: ["Fonksiyonel Grup", "İzomer Çifti (Kapalı Formül)", "Kritik Tepkime & ÖSYM Ayırt Edicisi"],
              rows: [
                ["Alkol (R–OH)", "Eter (R–O–R') · CₙH₂ₙ₊₂O (n≥2)", "Alkolde H bağı var (KN eterden yüksek!). 1° Alkol → Aldehit → Karb. Asit; 2° Alkol → Keton; 3° Alkol yükseltgenmez! (Enol & aynı C'de 2 OH alkol DEĞİL!)"],
                ["Aldehit (R–CHO)", "Keton (R–CO–R') · CₙH₂ₙO (n≥3)", "Aldehitler <strong>Tollens (gümüş aynası!)</strong> ve Fehling'le yükseltgenip karboksilik aside dönüşür; <strong>Ketonlar ETKİ ETMEZ!</strong> (İlk keton 3C'lu Aseton!)"],
                ["Karboksilik Asit (R–COOH)", "Ester (R–COOR') · CₙH₂ₙO₂ (n≥2)", "<strong>Dimer H bağı</strong> nedeniyle aynı C'da KN EN YÜKSEKTİR! Formik asit (HCOOH) yapısındaki –CHO grubu yüzünden Tollens/Fehling'e etki eder! Asit + Alkol ⇄ Ester + H₂O."]
              ]
            }
          }
        ],
        callout: {
          type: "tip",
          title: "Organik Adlandırma & Kaynama Noktası Hızlı Kontrol",
          text: "Öncelik sırası: Karboksilik Asit > Ester > Aldehit > Keton > Alkol > Alken ≈ Alkin > Alkan/Halojen. Aynı karbon sayısında KN: Karb. Asit > Alkol > Aldehit/Keton > Eter > Hidrokarbon (dallanma arttıkça temas yüzeyi azalır → KN DÜŞER!)."
        }
      }
    ]
  }
);
