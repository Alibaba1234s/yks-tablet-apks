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
        tag: "Görselli · 11. Sınıf",
        diagrams: ["phy_projectile"],
        summary: "Bağıl hız (V_gözlenen − V_gözlemci), nehir problemleri, eylemsizlik & asansör, serbest düşme/atışlar ve esnek/esnek olmayan çarpışmalarda momentum korunumu.",
        sections: [
          {
            heading: "Atışlar & Momentum Formül Kartı",
            bullets: [
              "<strong>Bağıl Hız:</strong> V_bağıl = V_gözlenen − V_gözlemci. Nehirde karşıya geçiş süresi <strong>yalnızca düşey hız bileşenine</strong> bağlıdır (akıntı süreyi DEĞİŞTİRMEZ, sadece sürüklenmeyi belirler!).",
              "<strong>Serbest Düşme (g=10 m/s²):</strong> v = g·t · h = ½·g·t² (5 – 15 – 25 – 35 m kuralı!) · Zamansız hız: v² = v₀² ± 2gh.",
              "<strong>İtme & Momentum:</strong> I = F·Δt = ΔP = m·Δv (F–t grafiği altındaki alan İTMEYİ verir!). Dış net kuvvet 0 ise <strong>P_ilk = P_son</strong> korunur. Esnek çarpışmada hem momentum hem <strong>kinetik enerji</strong> korunur (eşit kütleler hızlarını değiş-tokuş yapar!); esnek olmayan (kenetlenen) çarpışmada sadece momentum korunur, kinetik enerjinin bir kısmı ısıya dönüşür."
            ]
          }
        ]
      },
      {
        id: "ayt-fiz-2",
        title: "Tork, Denge, Ağırlık Merkezi ve Basit Makineler",
        tag: "11. Sınıf · Kesin Soru",
        summary: "Tork (τ = F·d·sinα), denge şartları (ΣF=0 ve Στ=0), kaldıraç-makara-eğik düzlem-çıkrık-vida-dişli çark kuvvet kazancı ve verim.",
        sections: [
          {
            heading: "Altın Kurallar",
            bullets: [
              "<strong>Denge Şartları:</strong> Hem net kuvvet <strong>ΣF = 0</strong> hem de seçilen herhangi bir noktaya göre toplam tork <strong>Στ = 0</strong> olmalıdır!",
              "<strong>Basit Makineler Temel İlkesi:</strong> İşten ve enerjiden ASLA kazanç sağlanmaz (F·x = P·h). Kuvvetten kazanç (P/F > 1) varsa aynı oranda <strong>yoldan kayıp</strong> vardır! Sürtünmeli sistemde Verim = (P·h) / (F·x).",
              "<strong>Dişli & Kasnaklar:</strong> Eş merkezli olanların dönme yönü ve <strong>tur sayısı</strong> eşit; birbirine bağlı farklı yarıçaplılarda <strong>n₁·r₁ = n₂·r₂</strong>."
            ]
          }
        ]
      },
      {
        id: "ayt-fiz-3",
        title: "Elektrik Alan, Potansiyel, Sığaç, Manyetizma ve AC/Transformatör",
        tag: "Görselli · 11. Sınıf · Banko",
        summary: "Coulomb yasası, paralel levhalar (q·V = ΔEk), sığaç (C=εA/d), manyetik alan/kuvvet, Faraday-Lenz indüksiyonu, alternatif akım (XL, XC, rezonans) ve transformatör.",
        sections: [
          {
            heading: "Elektrik & Sığaç Formülleri",
            bullets: [
              "<strong>Coulomb & Alan:</strong> F = k·q₁q₂/d² · E = k·q/d² (Vektörel!) · Potansiyel V = k·q/d (Skaler!) · İş: W = q·(V_son − V_ilk).",
              "<strong>Paralel Levhalar:</strong> Düzgün elektrik alan E = V / d · Parçacığın karşı levhaya çarpma enerjisi <strong>ΔEₖ = q·V</strong> (levha mesafesi d'den bağımsız!).",
              "<strong>Sığaç (Kondansatör):</strong> C = ε·A / d · Q = C·V · Depolanan enerji E = ½·C·V² = ½·Q·V. Pil bağlıyken V sabit; pil ayrılınca Q sabittir!"
            ]
          },
          {
            heading: "Alternatif Akım & Transformatör",
            bullets: [
              "<strong>İndüktif Reaktans (Bobin):</strong> X_L = 2πf·L (f artarsa artar). <strong>Kapasitif Reaktans (Sığaç):</strong> X_C = 1/(2πf·C) (f artarsa azalır). <strong>Rezonans:</strong> X_L = X_C iken empedans Z minimum (=R), akım MAKSİMUM!",
              "<strong>Transformatör:</strong> Yalnızca <strong>Alternatif Akım (AC)</strong> ile çalışır! <strong>V₁ / V₂ = N₁ / N₂</strong> · İdealde P₁ = P₂ ⇒ V₁·I₁ = V₂·I₂."
            ]
          }
        ]
      },
      {
        id: "ayt-fiz-4",
        title: "Çembersel Hareket, Açısal Momentum, Kepler ve Basit Harmonik Hareket",
        tag: "12. Sınıf · Banko",
        summary: "Merkezcil kuvvet/ivme, viraj-silindir, dönerek öteleme, açısal momentum korunumu (L=I·ω), kütle çekimi/Kepler yasaları ve yay/basit sarkaç periyodu.",
        sections: [
          {
            heading: "Çembersel, Kepler & BHH Formül Kartı",
            bullets: [
              "<strong>Çembersel:</strong> v = 2πr/T = ω·r · Merkezcil ivme a_m = v²/r = ω²·r · <strong>F_m = m·v²/r</strong> (Merkezcil kuvvet yeni bir kuvvet değil, merkeze yönelik NET kuvvettir!).",
              "<strong>Açısal Momentum:</strong> L = I·ω = m·v·r (Eylemsizlik momenti I = Σm·r²). Dış tork 0 ise <strong>L korunur</strong> (buz patencisi kollarını kapatınca I azalır, ω artar!).",
              "<strong>Kepler Yasaları:</strong> 1) Elips yörünge, 2) Eşit zamanda eşit alan (güneşe yaklaştıkça hız ARTAR!), 3) R³ / T² = Sabit.",
              "<strong>Basit Harmonik Hareket (BHH):</strong> Yay sarkacı <strong>T = 2π·√(m/k)</strong> (g'ye bağlı DEĞİL, uzayda da aynı!). Basit sarkaç <strong>T = 2π·√(L/g)</strong> (kütleye bağlı DEĞİL — Tolga!). Denge konumunda hız maks, ivme=0; uçlarda hız=0, kuvvet/ivme maks!"
            ]
          }
        ]
      },
      {
        id: "ayt-fiz-5",
        title: "Dalga Mekaniği, Modern Fizik, Atom Modelleri ve Fotoelektrik",
        tag: "12. Sınıf · Banko",
        summary: "Çift yarıkta girişim (Young), tek yarıkta kırınım, elektromanyetik spektrum, Bohr atomu, Fotoelektrik olay, Compton saçılması, de Broglie ve radyoaktivite.",
        sections: [
          {
            heading: "Girişim & Modern Fizik Altın Denklemler",
            bullets: [
              "<strong>Young (Çift Yarık) Saçak Aralığı:</strong> <strong>Δx = (L·λ) / (d·n)</strong> (n = yarık-perde arası ortamın kırıcılık indisi). Tek yarıkta merkezi aydınlık saçak 2Δx genişliğindedir!",
              "<strong>Elektromanyetik Dalgalar (Enerji & Frekans Artış Sırası):</strong> Radyo &lt; Mikro &lt; Kızılötesi &lt; Görünür Işık (K→M) &lt; Morötesi &lt; X-ışınları &lt; Gama ışınları. Tamamı eninedir, yüksüzdür (elektrik/manyetik alanda sapmaz!), boşlukta c hızıyla yayılır.",
              "<strong>Fotoelektrik Olay (Einstein):</strong> <strong>E_foton = h·f = h·c/λ = E_bağlanma + E_kinetik(maks)</strong>. <strong>Işık şiddeti</strong> yalnız kopan elektron sayısını (maks akımı) artırır; <strong>frekans</strong> kopan elektronun kinetik enerjisini ve kesme gerilimini artırır!",
              "<strong>Compton Saçılması:</strong> Işığın tanecik yapısını kanıtlar; saçılan fotonun enerjisi/frekansı AZALIR, <strong>dalga boyu ARTAR</strong>, hızı DEĞİŞMEZ (hep c!). <strong>de Broglie:</strong> λ = h / (m·v).",
              "<strong>Radyoaktivite:</strong> α (⁴₂He) → A 4 azalır, Z 2 azalır · β⁻ → A değişmez, Z 1 artar · β⁺ → A değişmez, Z 1 azalır · γ (foton) → A ve Z değişmez!"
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
        tag: "11. Sınıf · Kesin Soru",
        diagrams: ["chem_periodic"],
        summary: "Kuantum sayıları (n, l, ml, ms), Aufbau-Pauli-Hund kuralları, küresel simetri (Cr 24, Cu 29 istisnaları) ve yükseltgenme basamakları.",
        sections: [
          {
            heading: "Kuantum Sayıları & Kritik İstisnalar",
            bullets: [
              "<strong>n</strong> (baş kuantum: katman), <strong>l</strong> (açısal momentum: s=0, p=1, d=2, f=3), <strong>mₗ</strong> (−l ile +l arası, orbital sayısı = 2l+1), <strong>mₛ</strong> (+½ veya −½).",
              "<strong>Küresel Simetri İstisnaları (Banko!):</strong> <strong>₂₄Cr:</strong> [Ar] <strong>4s¹ 3d⁵</strong> · <strong>₂₉Cu:</strong> [Ar] <strong>4s¹ 3d¹⁰</strong>! Katyon oluşurken elektron <strong>en büyük baş kuantum sayılı (4s)</strong> orbitalden kopar!"
            ]
          }
        ]
      },
      {
        id: "ayt-kim-2",
        title: "Gazlar ve Sıvı Çözeltiler (Koligatif Özellikler)",
        tag: "11. Sınıf · Banko",
        summary: "İdeal gaz yasası (PV=nRT), Graham difüzyon yasası, kısmi basınç, gerçek gazlar; molarite, molalite, kaynama noktası yükselmesi ve donma noktası alçalması.",
        sections: [
          {
            heading: "Gazlar & Çözeltiler Formülleri",
            bullets: [
              "<strong>İdeal Gaz:</strong> <strong>P·V = n·R·T</strong> (T mutlaka <strong>Kelvin = °C + 273</strong>!) · <strong>P·MA = d·R·T</strong> · <strong>Graham Difüzyon:</strong> v₁ / v₂ = √(MA₂ / MA₁) = √(T₁·MA₂ / T₂·MA₁). Gazlar <strong>yüksek sıcaklık ve düşük basınçta</strong> idealliğe yaklaşır!",
              "<strong>Derişim:</strong> Molarite M = n / V(L) · Karıştırma M₁V₁ + M₂V₂ = M_son·V_son · Molalite m = n_çözünen / kg_çözücü.",
              "<strong>Koligatif Özellikler (Tanecik derişimine bağlı!):</strong> <strong>ΔT_k = K_k · m · i</strong> (i = iyon sayısı: şeker=1, NaCl=2, MgCl₂=3) · <strong>ΔT_d = −K_d · m · i</strong>."
            ]
          }
        ]
      },
      {
        id: "ayt-kim-3",
        title: "Kimyasal Enerji (Entalpi), Hız ve Kimyasal Denge (Asit-Baz & Kçç)",
        tag: "11. Sınıf · En Çok Soru!",
        summary: "Hess yasası, bağ enerjisi, hız denklemi (yavaş basamak!), katalizör, Le Chatelier ilkesi, pH-tampon-titrasyon ve çözünürlük dengesi (Kçç).",
        sections: [
          {
            heading: "Entalpi, Hız ve Denge Altın Kuralları",
            bullets: [
              "<strong>Entalpi (ΔH):</strong> ΔH = ΣΔH_ürün − ΣΔH_giren · <strong>Bağ enerjisiyle:</strong> ΔH = ΣKırılan − ΣOluşan! ΔH &lt; 0 ekzotermik (ısı verir), ΔH &gt; 0 endotermik (ısı alır). Standart oluşum entalpisinde kararlı elementler = 0.",
              "<strong>Tepkime Hızı:</strong> Mekanizmalı tepkimede hız bağıntısını <strong>YAVAŞ BASAMAK</strong> belirler (saf katı ve sıvılar yazılmaz!). <strong>Katalizör</strong> eşik enerjisini (Ea) düşürür, mekanizmayı değiştirir, tepkimeyi hızlandırır; ancak <strong>ΔH'ı ve denge sabitini (Kc) DEĞİŞTİRMEZ!</strong>",
              "<strong>Kimyasal Denge (Kc, Kp, Ka, Kb, Kçç):</strong> <strong>Kp = Kc·(R·T)^Δn</strong>. Denge sabiti (K) <strong>YALNIZCA SICAKLIKLA değişir!</strong> Derişim, basınç, hacim veya katalizör K'yı değiştirmez (Le Chatelier sadece denge yönünü kaydırır!).",
              "<strong>Asit–Baz & Kçç:</strong> 25°C'de pH + pOH = 14 · Kuvvetli asit + kuvvetli baz nötralleşmesinde <strong>M_a·V_a·z_a = M_b·V_b·z_b</strong>. Ortak iyon etkisi çözünürlüğü AZALTIR (Kçç değişmez!)."
            ]
          }
        ]
      },
      {
        id: "ayt-kim-4",
        title: "Kimya ve Elektrik (Galvanik Pil, Nernst, Elektroliz)",
        tag: "Görselli · 12. Sınıf · Banko",
        diagrams: ["chem_galvanic"],
        summary: "Redoks denkleştirme, aktiflik sırası, standart pil potansiyeli, derişim pili, Nernst eşitliği ve Faraday elektroliz yasaları.",
        sections: [
          {
            heading: "Nernst & Faraday Elektroliz Formülleri",
            bullets: [
              "<strong>Pil Potansiyeline Etki:</strong> Pil tepkimesi ekzotermiktir → sıcaklık artarsa pil potansiyeli AZALIR! Dengeyi ürünlere kaydıran her etki (anot derişimi ↓ veya katot derişimi ↑) E_pil'i ARTIRIR.",
              "<strong>Nernst Eşitliği (25°C):</strong> <strong>E_pil = E°_pil − (0,0592 / n) · log([Anot]ᵃ / [Katot]ᵇ)</strong>. Derişim pilinde seyreltik kap ANOT, derişik kap KATOTTUR!",
              "<strong>Faraday Elektrolizi:</strong> <strong>Q = I · t</strong> · <strong>1 Faraday = 96.500 Coulomb = 1 mol e⁻</strong> · Seri bağlı elektroliz kaplarından eşit mol elektron geçer!"
            ]
          }
        ]
      },
      {
        id: "ayt-kim-5",
        title: "Organik Kimya (Hibritleşme, Hidrokarbonlar ve Fonksiyonel Gruplar)",
        tag: "12. Sınıf · 3-4 Banko Soru!",
        summary: "VSEPR & sp³/sp²/sp hibritleşmesi, alkan-alken-alkin, izomeri (cis-trans), alkol, eter, aldehit, keton, karboksilik asit ve ester tepkimeleri.",
        sections: [
          {
            heading: "Hibritleşme & Hidrokarbonlar",
            bullets: [
              "<strong>Karbon Hibritleşmesi:</strong> 4 tekli bağ (4σ) → <strong>sp³</strong> (109,5°, düzgün dörtyüzlü, Alkan) · 1 ikili bağ (3σ + 1π) → <strong>sp²</strong> (120°, Alken) · 1 üçlü veya 2 ikili bağ (2σ + 2π) → <strong>sp</strong> (180°, doğrusal, Alkin).",
              "<strong>Markovnikov Kuralı:</strong> Alken/alkine HX veya H₂O katılırken <strong>H atomu hidrojeni çok olan çift bağlı karbona</strong> bağlanır! Alken/alkinler <strong>bromlu suyun rengini giderir</strong> (alkanlar ve benzen gidermez!).",
              "<strong>Uç Alkinler (RC≡CH):</strong> Tollens (Ag⁺) ile beyaz, Fehling (Cu⁺) ile kırmızı çökelek verir (iç alkinler vermez!)."
            ]
          },
          {
            heading: "Fonksiyonel Gruplar & İzomer Çiftleri (Ezber Kurtarıcı Tablo)",
            table: {
              headers: ["Fonksiyonel Grup", "İzomer Çifti (Aynı Kapalı Formül)", "Kritik Tepkime / Ayırt Edici Özellik"],
              rows: [
                ["Alkol (R–OH)", "Eter (R–O–R') · CₙH₂ₙ₊₂O", "Alkolde H bağı var (KN yüksek). 1° Alkol → Aldehit → Karb. Asit; 2° Alkol → Keton; 3° Alkol yükseltgenmez!"],
                ["Aldehit (R–CHO)", "Keton (R–CO–R') · CₙH₂ₙO (n≥3)", "Aldehitler <strong>Tollens (gümüş aynası!)</strong> ve Fehling'e etki eder; <strong>Ketonlar ETKİ ETMEZ!</strong>"],
                ["Karboksilik Asit (R–COOH)", "Ester (R–COOR') · CₙH₂ₙO₂ (n≥2)", "Karb. Asit + Alkol ⇌ <strong>Ester + H₂O</strong> (Esterleşme — tersi hidroliz!). Karb. asitlerde dimer H bağı nedeniyle KN en yüksektir!"]
              ]
            }
          }
        ]
      }
    ]
  }
);
