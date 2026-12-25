window.YKS_DIAGRAMS = window.YKS_DIAGRAMS || {};

Object.assign(window.YKS_DIAGRAMS, {
  phy_mechanics: {
    title: "Eğik Düzlem Kuvvet Bileşenleri & Eğik Atış Hareketi",
    caption: "Eğik düzlemde ağırlık paralel (mg·sinα) ve dik (mg·cosα) bileşenlere ayrılır. Eğik atışta yatay hız (Vx) sabit, düşey hız (Vy) g ivmesiyle değişir; tepe noktasında Vy = 0'dır.",
    svg: `<svg viewBox="0 0 840 360" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
      <rect width="840" height="360" rx="16" fill="#0b1220"/>
      <text x="210" y="28" fill="#7dd3fc" font-size="14" font-weight="800" text-anchor="middle">EĞİK DÜZLEMDE KUVVETLER</text>
      <text x="630" y="28" fill="#fcd34d" font-size="14" font-weight="800" text-anchor="middle">EĞİK ATIŞ YÖRÜNGESİ</text>
      <line x1="420" y1="40" x2="420" y2="342" stroke="#334155" stroke-width="2" stroke-dasharray="5,5"/>

      <!-- Left: Inclined Plane -->
      <polygon points="56,300 370,300 370,130" fill="#1e293b" stroke="#64748b" stroke-width="3"/>
      <text x="115" y="290" fill="#fde047" font-size="13" font-weight="800">α</text>
      <!-- Block on plane -->
      <g transform="translate(230,206) rotate(-28.4)">
        <rect x="-26" y="-42" width="52" height="42" rx="4" fill="#3b82f6" stroke="#93c5fd" stroke-width="2.5"/>
        <text x="0" y="-16" fill="#fff" font-size="13" font-weight="800" text-anchor="middle">m</text>
        <!-- Normal N -->
        <line x1="0" y1="-42" x2="0" y2="-106" stroke="#4ade80" stroke-width="3.5"/>
        <polygon points="-6,-102 6,-102 0,-116" fill="#4ade80"/>
        <text x="10" y="-96" fill="#4ade80" font-size="12" font-weight="800">N = mg·cosα</text>
        <!-- Friction fs -->
        <line x1="26" y1="-10" x2="88" y2="-10" stroke="#f472b6" stroke-width="3"/>
        <polygon points="84,-16 84,-4 96,-10" fill="#f472b6"/>
        <text x="58" y="-22" fill="#f9a8d4" font-size="11.5" font-weight="800">fₛ = k·N</text>
        <!-- mg sin alpha -->
        <line x1="-26" y1="-18" x2="-96" y2="-18" stroke="#f87171" stroke-width="3.5"/>
        <polygon points="-92,-24 -92,-12 -106,-18" fill="#f87171"/>
        <text x="-82" y="-30" fill="#fca5a5" font-size="11.5" font-weight="800">mg·sinα</text>
        <!-- mg cos alpha -->
        <line x1="0" y1="0" x2="0" y2="66" stroke="#fbbf24" stroke-width="3" stroke-dasharray="5,3"/>
      </g>
      <!-- Gravity mg straight down -->
      <line x1="220" y1="196" x2="220" y2="286" stroke="#facc15" stroke-width="3.5"/>
      <polygon points="214,282 226,282 220,295" fill="#facc15"/>
      <text x="230" y="286" fill="#fde047" font-size="12.5" font-weight="800">G = m·g</text>
      <text x="210" y="330" fill="#cbd5e1" font-size="11" text-anchor="middle">Sürtünmesiz ivme: a = g·sinα  |  Sürtünmeli: a = g(sinα − k·cosα)</text>

      <!-- Right: Projectile Motion -->
      <line x1="456" y1="292" x2="808" y2="292" stroke="#64748b" stroke-width="2.5"/>
      <path d="M475,292 Q635,52 795,292" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-dasharray="7,4"/>
      <!-- Launch vector -->
      <line x1="475" y1="292" x2="540" y2="196" stroke="#facc15" stroke-width="3.5"/>
      <polygon points="532,196 544,203 546,188" fill="#facc15"/>
      <text x="518" y="212" fill="#fde047" font-size="12" font-weight="800">V₀</text>
      <text x="488" y="252" fill="#7dd3fc" font-size="11">V₀y = V₀·sinα</text>
      <text x="525" y="284" fill="#4ade80" font-size="11">V₀x = V₀·cosα (Sabit!)</text>
      <!-- Peak -->
      <circle cx="635" cy="172" r="7" fill="#f87171"/>
      <line x1="635" y1="172" x2="695" y2="172" stroke="#4ade80" stroke-width="3"/>
      <polygon points="690,166 690,178 702,172" fill="#4ade80"/>
      <line x1="635" y1="172" x2="635" y2="292" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,4"/>
      <text x="635" y="152" fill="#fca5a5" font-size="11.5" font-weight="800" text-anchor="middle">Tepe: Vy = 0, V = Vx</text>
      <text x="646" y="236" fill="#cbd5e1" font-size="11.5" font-weight="700">hₘₐₓ = V₀y² / (2g)</text>
      <text x="635" y="314" fill="#7dd3fc" font-size="11.5" font-weight="800" text-anchor="middle">Menzil Xₘₑₙ = Vx · tᵤçuş   (tᵤçuş = 2·V₀y / g)</text>
      <text x="635" y="334" fill="#94a3b8" font-size="10.5" text-anchor="middle">α = 45° iken menzil MAKSİMUM olur!</text>
    </svg>`
  },

  phy_optics_waves: {
    title: "Optik (Çukur Ayna & İnce Kenarlı Mercek) ve Dalga Parametreleri",
    caption: "Asal eksene paralel gelen ışın odaktan (F) geçer; merkezden (M/2F) gelen kendi üzerinden geri döner (ayna) veya kırılmadan geçer (optik merkez O). Dalga hızı v = λ·f yalnızca ortama bağlıdır!",
    svg: `<svg viewBox="0 0 840 350" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
      <rect width="840" height="350" rx="16" fill="#0b1220"/>
      <text x="215" y="28" fill="#7dd3fc" font-size="14" font-weight="800" text-anchor="middle">İNCE KENARLI MERCEK ÖZEL IŞINLARI</text>
      <text x="630" y="28" fill="#4ade80" font-size="14" font-weight="800" text-anchor="middle">PERİYODİK DALGA ANATOMİSİ</text>
      <line x1="420" y1="40" x2="420" y2="332" stroke="#334155" stroke-width="2" stroke-dasharray="5,5"/>

      <!-- Left: Thin Convex Lens -->
      <line x1="28" y1="184" x2="400" y2="184" stroke="#64748b" stroke-width="2" stroke-dasharray="6,4"/>
      <!-- Lens -->
      <path d="M214,76 Q236,184 214,292 Q192,184 214,76 Z" fill="#0284c7" fill-opacity="0.45" stroke="#38bdf8" stroke-width="3"/>
      <!-- F and 2F points -->
      <circle cx="144" cy="184" r="4" fill="#fde047"/><text x="144" y="204" fill="#fde047" font-size="11" font-weight="700" text-anchor="middle">F</text>
      <circle cx="74" cy="184" r="4" fill="#fde047"/><text x="74" y="204" fill="#fde047" font-size="11" font-weight="700" text-anchor="middle">2F</text>
      <circle cx="284" cy="184" r="4" fill="#fde047"/><text x="284" y="204" fill="#fde047" font-size="11" font-weight="700" text-anchor="middle">F</text>
      <circle cx="354" cy="184" r="4" fill="#fde047"/><text x="354" y="204" fill="#fde047" font-size="11" font-weight="700" text-anchor="middle">2F</text>
      <!-- Ray 1: Parallel -> F -->
      <line x1="42" y1="126" x2="214" y2="126" stroke="#facc15" stroke-width="2.5"/>
      <line x1="214" y1="126" x2="365" y2="252" stroke="#facc15" stroke-width="2.5"/>
      <!-- Ray 2: Through O -->
      <line x1="42" y1="126" x2="375" y2="238" stroke="#f472b6" stroke-width="2.2"/>
      <!-- Object & Image -->
      <line x1="56" y1="184" x2="56" y2="126" stroke="#4ade80" stroke-width="4"/>
      <polygon points="50,132 62,132 56,120" fill="#4ade80"/>
      <text x="56" y="114" fill="#4ade80" font-size="11" font-weight="700" text-anchor="middle">Cisim</text>
      <line x1="336" y1="184" x2="336" y2="226" stroke="#fb923c" stroke-width="4"/>
      <polygon points="330,220 342,220 336,232" fill="#fb923c"/>
      <text x="336" y="248" fill="#fdba74" font-size="11" font-weight="700" text-anchor="middle">Ters &amp; Gerçek</text>
      <text x="212" y="318" fill="#cbd5e1" font-size="10.5" text-anchor="middle">Çukur ayna &amp; İnce kenarlı mercek: Yakınsak (F dışında gerçek-ters, F içinde düz-büyük sanal)</text>

      <!-- Right: Wave -->
      <line x1="448" y1="184" x2="812" y2="184" stroke="#64748b" stroke-width="2"/>
      <path d="M460,184 Q500,84 540,184 T620,184 T700,184 T780,184" fill="none" stroke="#34d399" stroke-width="4"/>
      <!-- Wavelength lambda -->
      <line x1="500" y1="112" x2="660" y2="112" stroke="#fde047" stroke-width="2.5"/>
      <line x1="500" y1="104" x2="500" y2="134" stroke="#fde047" stroke-dasharray="3,2"/>
      <line x1="660" y1="104" x2="660" y2="134" stroke="#fde047" stroke-dasharray="3,2"/>
      <text x="580" y="102" fill="#fde047" font-size="13" font-weight="800" text-anchor="middle">λ (Dalga Boyu)</text>
      <!-- Amplitude A -->
      <line x1="500" y1="184" x2="500" y2="134" stroke="#f472b6" stroke-width="3"/>
      <text x="488" y="162" fill="#f9a8d4" font-size="12" font-weight="800" text-anchor="end">A (Genlik)</text>
      <text x="630" y="274" fill="#6ee7b7" font-size="13.5" font-weight="800" text-anchor="middle">v = λ · f = λ / T    (T · f = 1)</text>
      <text x="630" y="298" fill="#cbd5e1" font-size="11" text-anchor="middle">• Hız (v) → SADECE ORTAMA bağlıdır (Su dalgasında derinlik ↑ → v ↑)</text>
      <text x="630" y="318" fill="#cbd5e1" font-size="11" text-anchor="middle">• Frekans (f) → SADECE KAYNAĞA bağlıdır · Genlik (A) → ENERJİ</text>
    </svg>`
  },

  phy_em: {
    title: "Elektrik Devreleri (Ohm) & Manyetik Kuvvet (Sağ El Kuralı)",
    caption: "Seri devrede akım (I) aynı, gerilimler toplanır; paralel devrede gerilim (V) aynı, akımlar bölünür. Manyetik alanda akım geçen tele F = B·I·L·sinα, yüklü parçacığa F = q·v·B·sinα kuvveti etkir.",
    svg: `<svg viewBox="0 0 840 340" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
      <rect width="840" height="340" rx="16" fill="#0b1220"/>
      <text x="210" y="28" fill="#7dd3fc" font-size="14" font-weight="800" text-anchor="middle">SERİ &amp; PARALEL DİRENÇ + OHM YASASI</text>
      <text x="630" y="28" fill="#f472b6" font-size="14" font-weight="800" text-anchor="middle">MANYETİZMA &amp; SAĞ EL KURALI</text>
      <line x1="420" y1="40" x2="420" y2="322" stroke="#334155" stroke-width="2" stroke-dasharray="5,5"/>

      <!-- Left: Circuit Formulas -->
      <rect x="28" y="52" width="366" height="82" rx="10" fill="#172554" stroke="#38bdf8"/>
      <text x="211" y="78" fill="#fde047" font-size="16" font-weight="800" text-anchor="middle">V = I · R   |   P = I · V = I²·R = V²/R</text>
      <text x="211" y="102" fill="#cbd5e1" font-size="11.5" text-anchor="middle">R = ρ · L / A   (Özdirenç × Uzunluk / Kesit Alanı)</text>
      <text x="211" y="122" fill="#94a3b8" font-size="10.5" text-anchor="middle">Ampermetre SERİ (iç direnç ≈ 0) · Voltmetre PARALEL (iç direnç ≈ ∞)</text>

      <rect x="28" y="150" width="176" height="162" rx="10" fill="#1e293b" stroke="#4ade80"/>
      <text x="116" y="174" fill="#6ee7b7" font-size="12.5" font-weight="800" text-anchor="middle">SERİ BAĞLAMA</text>
      <path d="M46,204 L74,204 L80,194 L90,214 L100,194 L110,214 L116,204 L132,204 L138,194 L148,214 L158,194 L168,214 L174,204 L188,204" fill="none" stroke="#4ade80" stroke-width="2.5"/>
      <text x="116" y="242" fill="#e2e8f0" font-size="11.5" font-weight="700" text-anchor="middle">Rₑş = R₁ + R₂</text>
      <text x="116" y="264" fill="#cbd5e1" font-size="11" text-anchor="middle">I₁ = I₂ = Iₜₒₚ</text>
      <text x="116" y="284" fill="#cbd5e1" font-size="11" text-anchor="middle">Vₜₒₚ = V₁ + V₂</text>
      <text x="116" y="302" fill="#94a3b8" font-size="10" text-anchor="middle">Biri sönerse hepsi söner!</text>

      <rect x="218" y="150" width="176" height="162" rx="10" fill="#1e293b" stroke="#fb923c"/>
      <text x="306" y="174" fill="#fdba74" font-size="12.5" font-weight="800" text-anchor="middle">PARALEL BAĞLAMA</text>
      <path d="M236,204 L256,204 M256,188 L256,220 M256,188 L356,188 M256,220 L356,220 M356,188 L356,220 M356,204 L376,204" fill="none" stroke="#fb923c" stroke-width="2.5"/>
      <rect x="284" y="180" width="44" height="14" rx="3" fill="#9a3412" stroke="#fdba74"/>
      <rect x="284" y="213" width="44" height="14" rx="3" fill="#9a3412" stroke="#fdba74"/>
      <text x="306" y="248" fill="#e2e8f0" font-size="11.5" font-weight="700" text-anchor="middle">1/Rₑş = 1/R₁ + 1/R₂</text>
      <text x="306" y="270" fill="#cbd5e1" font-size="11" text-anchor="middle">V₁ = V₂ = Vₜₒₚ</text>
      <text x="306" y="290" fill="#cbd5e1" font-size="11" text-anchor="middle">Iₜₒₚ = I₁ + I₂</text>

      <!-- Right: Magnetism -->
      <rect x="444" y="52" width="372" height="122" rx="10" fill="#1e293b" stroke="#f472b6"/>
      <text x="630" y="76" fill="#f9a8d4" font-size="13" font-weight="800" text-anchor="middle">SAĞ EL KURALI (3 DİK VEKTÖR)</text>
      <text x="462" y="102" fill="#fde047" font-size="11.5" font-weight="700">• Başparmak:</text><text x="562" y="102" fill="#e2e8f0" font-size="11.5">Akım (I) veya Hız (+q için v) yönü</text>
      <text x="462" y="124" fill="#7dd3fc" font-size="11.5" font-weight="700">• 4 Parmak:</text><text x="562" y="124" fill="#e2e8f0" font-size="11.5">Manyetik Alan (B) yönü (⊗ içe, ⊙ dışa)</text>
      <text x="462" y="146" fill="#4ade80" font-size="11.5" font-weight="700">• Avuç İçi:</text><text x="562" y="146" fill="#e2e8f0" font-size="11.5">Manyetik Kuvvet (F) — (− yükte avuç dışı!)</text>

      <rect x="444" y="188" width="372" height="124" rx="10" fill="#111827" stroke="#c084fc"/>
      <text x="630" y="212" fill="#e9d5ff" font-size="12.5" font-weight="800" text-anchor="middle">TEMEL AYT MANYETİZMA FORMÜLLERİ</text>
      <text x="462" y="236" fill="#cbd5e1" font-size="11.5">• Düz Tel Alanı: <tspan fill="#fde047" font-weight="700">B = 2k·I / d</tspan>  |  Halka: <tspan fill="#fde047" font-weight="700">B = 2kπ·I / r</tspan></text>
      <text x="462" y="258" fill="#cbd5e1" font-size="11.5">• Kuvvet: <tspan fill="#4ade80" font-weight="700">F = B·I·L·sinα</tspan>  |  Yük: <tspan fill="#4ade80" font-weight="700">F = q·v·B</tspan>  |  Yarıçap: <tspan fill="#7dd3fc" font-weight="700">r = mv / qB</tspan></text>
      <text x="462" y="280" fill="#cbd5e1" font-size="11.5">• İndüksiyon EMK (Faraday-Lenz): <tspan fill="#f9a8d4" font-weight="700">ε = −N · (ΔΦ / Δt)</tspan>  |  <tspan fill="#f9a8d4" font-weight="700">ε = B·v·L</tspan></text>
      <text x="462" y="300" fill="#94a3b8" font-size="10.2">Aynı yönlü akım geçen paralel teller ÇEKER, zıt yönlüler İTER!</text>
    </svg>`
  },

  chem_atom_periodic: {
    title: "Periyodik Sistem Değişim Eğilimleri Haritası",
    caption: "Soldan sağa (aynı periyotta) atom yarıçapı küçülür, iyonlaşma enerjisi ve elektronegatiflik artar (3A < 2A ve 6A < 5A küresel simetri istisnası!). Yukarıdan aşağıya atom yarıçapı ve metalik aktiflik artar.",
    svg: `<svg viewBox="0 0 840 340" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
      <rect width="840" height="340" rx="16" fill="#0b1220"/>
      <text x="420" y="28" fill="#f8fafc" font-size="15" font-weight="700" text-anchor="middle">PERİYODİK SİSTEM ÖZELLİK DEĞİŞİM HARİTASI</text>

      <!-- Top horizontal arrow (Left -> Right) -->
      <line x1="160" y1="62" x2="680" y2="62" stroke="#4ade80" stroke-width="4"/>
      <polygon points="674,54 674,70 692,62" fill="#4ade80"/>
      <text x="420" y="52" fill="#86efac" font-size="12" font-weight="800" text-anchor="middle">SOLDAN SAĞA ARTAR: İyonlaşma Enerjisi · Elektronegatiflik · Elektron İlgisi · Ametalik Özellik · Asitlik</text>

      <!-- Stylized Periodic Table Grid -->
      <g stroke="#334155" stroke-width="1.5">
        <rect x="160" y="88" width="48" height="34" rx="4" fill="#1d4ed8"/><text x="184" y="109" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">1A (H)</text>
        <rect x="640" y="88" width="48" height="34" rx="4" fill="#7c3aed"/><text x="664" y="109" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">8A (He)</text>

        <rect x="160" y="126" width="96" height="130" rx="6" fill="#1e3a8a"/><text x="208" y="196" fill="#bfdbfe" font-size="13" font-weight="800" text-anchor="middle">s BLOĞU</text><text x="208" y="214" fill="#93c5fd" font-size="10.5" text-anchor="middle">1A · 2A</text>
        <rect x="262" y="160" width="212" height="96" rx="6" fill="#78350f"/><text x="368" y="206" fill="#fde68a" font-size="13" font-weight="800" text-anchor="middle">d BLOĞU (Geçiş)</text><text x="368" y="224" fill="#fcd34d" font-size="10.5" text-anchor="middle">B Grupları (Tamamı Metal)</text>
        <rect x="480" y="126" width="154" height="130" rx="6" fill="#065f46"/><text x="557" y="196" fill="#a7f3d0" font-size="13" font-weight="800" text-anchor="middle">p BLOĞU</text><text x="557" y="214" fill="#6ee7b7" font-size="10.5" text-anchor="middle">3A – 7A</text>
        <rect x="640" y="126" width="48" height="130" rx="6" fill="#581c87"/><text x="664" y="196" fill="#e9d5ff" font-size="11" font-weight="800" text-anchor="middle">8A</text><text x="664" y="212" fill="#d8b4fe" font-size="9" text-anchor="middle">Soygaz</text>
      </g>

      <!-- Left vertical arrow (Top -> Bottom) -->
      <line x1="120" y1="96" x2="120" y2="256" stroke="#facc15" stroke-width="4"/>
      <polygon points="112,250 128,250 120,268" fill="#facc15"/>
      <text x="62" y="148" fill="#fde047" font-size="11.5" font-weight="800" text-anchor="middle">AŞAĞI</text>
      <text x="62" y="164" fill="#fde047" font-size="11.5" font-weight="800" text-anchor="middle">ARTAR:</text>
      <text x="62" y="186" fill="#cbd5e1" font-size="10.5" text-anchor="middle">Atom Çapı</text>
      <text x="62" y="202" fill="#cbd5e1" font-size="10.5" text-anchor="middle">Metalik Aktif.</text>
      <text x="62" y="218" fill="#cbd5e1" font-size="10.5" text-anchor="middle">Bazlık</text>

      <!-- Right note -->
      <rect x="706" y="106" width="114" height="150" rx="10" fill="#1e293b" stroke="#f87171"/>
      <text x="763" y="128" fill="#fca5a5" font-size="11" font-weight="800" text-anchor="middle">ÖSYM TUZAK!</text>
      <text x="763" y="150" fill="#fde047" font-size="10.5" font-weight="700" text-anchor="middle">1. İE Sırası:</text>
      <text x="763" y="168" fill="#e2e8f0" font-size="10.5" text-anchor="middle">1A&lt;3A&lt;2A&lt;</text>
      <text x="763" y="184" fill="#e2e8f0" font-size="10.5" text-anchor="middle">4A&lt;6A&lt;5A&lt;</text>
      <text x="763" y="200" fill="#e2e8f0" font-size="10.5" text-anchor="middle">7A&lt;8A</text>
      <text x="763" y="224" fill="#6ee7b7" font-size="9.5" text-anchor="middle">(3 aşağı 5 yukarı!)</text>
      <text x="763" y="244" fill="#94a3b8" font-size="9.2" text-anchor="middle">En elektronegatif: F</text>

      <rect x="40" y="280" width="760" height="44" rx="10" fill="#1e293b" stroke="#38bdf8"/>
      <text x="420" y="300" fill="#7dd3fc" font-size="11.5" font-weight="700" text-anchor="middle">Kardan Adam Kuralı: Çap yukarıdan aşağıya BÜYÜR, soldan sağa KÜÇÜLÜR (Burun gibi!)</text>
      <text x="420" y="316" fill="#cbd5e1" font-size="10.5" text-anchor="middle">İstisna Elektron İlgisi: Cl &gt; F  |  Soygazların elektronegatifliği ve elektron ilgisi YOK sayılır.</text>
    </svg>`
  },

  chem_electro: {
    title: "Galvanik (Daniell) Pil — Anot, Katot ve Tuz Köprüsü",
    caption: "KIMYA kodu: Katotta İndirgenme, Anotta Yükseltgenme olur. Elektronlar dış devrede daima Anot → Katot yönüne akar; tuz köprüsünde anyonlar anota, katyonlar katota göçer.",
    svg: `<svg viewBox="0 0 840 350" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
      <rect width="840" height="350" rx="16" fill="#0b1220"/>
      <text x="420" y="28" fill="#f8fafc" font-size="15" font-weight="700" text-anchor="middle">GALVANİK PİL (DANIELL PİLİ) — ANOT, KATOT VE TUZ KÖPRÜSÜ</text>

      <!-- Wire & Voltmeter -->
      <path d="M180,145 L180,68 L378,68 M462,68 L660,68 L660,145" fill="none" stroke="#facc15" stroke-width="3.5"/>
      <circle cx="420" cy="68" r="24" fill="#1e293b" stroke="#facc15" stroke-width="3"/>
      <text x="420" y="73" fill="#fde047" font-size="14" font-weight="800" text-anchor="middle">1.10V</text>
      <!-- Electron flow arrow -->
      <line x1="230" y1="54" x2="345" y2="54" stroke="#38bdf8" stroke-width="3"/>
      <polygon points="340,48 340,60 352,54" fill="#38bdf8"/>
      <text x="290" y="46" fill="#7dd3fc" font-size="11.5" font-weight="800" text-anchor="middle">e⁻ Akışı (Anot → Katot)</text>

      <!-- Salt Bridge -->
      <path d="M285,220 L285,126 C285,108 555,108 555,126 L555,220" fill="none" stroke="#94a3b8" stroke-width="20" stroke-linecap="round"/>
      <path d="M285,220 L285,126 C285,108 555,108 555,126 L555,220" fill="none" stroke="#1e293b" stroke-width="14" stroke-linecap="round"/>
      <text x="420" y="117" fill="#f8fafc" font-size="11" font-weight="800" text-anchor="middle">TUZ KÖPRÜSÜ (KNO₃)</text>
      <text x="342" y="138" fill="#f87171" font-size="10.5" font-weight="700" text-anchor="middle">← Anyonlar (NO₃⁻)</text>
      <text x="498" y="138" fill="#4ade80" font-size="10.5" font-weight="700" text-anchor="middle">Katyonlar (K⁺) →</text>

      <!-- Left Beaker: Anode (Zn) -->
      <rect x="115" y="168" width="210" height="122" rx="10" fill="#1e3a8a" fill-opacity="0.4" stroke="#60a5fa" stroke-width="2.5"/>
      <rect x="164" y="145" width="32" height="120" rx="4" fill="#94a3b8" stroke="#e2e8f0" stroke-width="2"/>
      <text x="180" y="208" fill="#0f172a" font-size="13" font-weight="900" text-anchor="middle">Zn</text>
      <text x="220" y="256" fill="#93c5fd" font-size="11.5" font-weight="700" text-anchor="middle">1 M ZnSO₄(suda)</text>
      <text x="220" y="278" fill="#fca5a5" font-size="10.8" font-weight="700" text-anchor="middle">Elektrot AŞINIR (Kütle ↓)</text>
      <text x="115" y="154" fill="#f87171" font-size="12.5" font-weight="800">ANOT (−)</text>

      <!-- Right Beaker: Cathode (Cu) -->
      <rect x="515" y="168" width="210" height="122" rx="10" fill="#0284c7" fill-opacity="0.45" stroke="#38bdf8" stroke-width="2.5"/>
      <rect x="644" y="145" width="32" height="120" rx="4" fill="#b45309" stroke="#fdba74" stroke-width="2"/>
      <text x="660" y="208" fill="#fff" font-size="13" font-weight="900" text-anchor="middle">Cu</text>
      <text x="620" y="256" fill="#bae6fd" font-size="11.5" font-weight="700" text-anchor="middle">1 M CuSO₄(suda)</text>
      <text x="620" y="278" fill="#4ade80" font-size="10.8" font-weight="700" text-anchor="middle">Elektrot KALINLAŞIR (Kütle ↑)</text>
      <text x="678" y="154" fill="#4ade80" font-size="12.5" font-weight="800">KATOT (+)</text>

      <!-- Equations Bottom -->
      <rect x="30" y="302" width="780" height="36" rx="8" fill="#1e293b" stroke="#475569"/>
      <text x="420" y="324" fill="#e2e8f0" font-size="11.5" font-weight="700" text-anchor="middle">Anot: Zn → Zn²⁺ + 2e⁻ (Yükseltgenme)  |  Katot: Cu²⁺ + 2e⁻ → Cu (İndirgenme)  |  E°pil = E°yüks(A) + E°ind(K) &gt; 0</text>
    </svg>`
  },

  geo_triangles_circles: {
    title: "Özel Dik Üçgenler, Öklid Bağıntıları & Çemberde Açılar",
    caption: "Geometri sorularının %70'i 30-60-90, 45-45-90, 3-4-5 / 5-12-13 / 8-15-17 üçgenleri, Öklid (h²=p·k) ve çemberde çevre açı = yay/2 kurallarına dayanır.",
    svg: `<svg viewBox="0 0 840 330" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
      <rect width="840" height="330" rx="16" fill="#0b1220"/>
      <text x="420" y="28" fill="#f8fafc" font-size="15" font-weight="700" text-anchor="middle">GEOMETRİ ALTIN ŞEMALARI — ÖZEL ÜÇGENLER, ÖKLİD VE ÇEMBER</text>

      <!-- 30-60-90 -->
      <rect x="20" y="48" width="254" height="264" rx="12" fill="#111827" stroke="#38bdf8"/>
      <text x="147" y="72" fill="#7dd3fc" font-size="13" font-weight="800" text-anchor="middle">30-60-90 &amp; 45-45-90</text>
      <polygon points="54,200 220,200 54,104" fill="#172554" stroke="#38bdf8" stroke-width="3"/>
      <rect x="54" y="186" width="14" height="14" fill="none" stroke="#fde047" stroke-width="2"/>
      <text x="40" y="156" fill="#fde047" font-size="12" font-weight="800" text-anchor="end">a</text>
      <text x="136" y="218" fill="#4ade80" font-size="12" font-weight="800" text-anchor="middle">a√3</text>
      <text x="150" y="144" fill="#f472b6" font-size="12" font-weight="800">2a</text>
      <text x="72" y="128" fill="#cbd5e1" font-size="11">60°</text>
      <text x="180" y="193" fill="#cbd5e1" font-size="11">30°</text>
      <text x="147" y="252" fill="#e2e8f0" font-size="11.5" font-weight="700" text-anchor="middle">45-45-90: a — a — a√2</text>
      <text x="147" y="274" fill="#cbd5e1" font-size="11" text-anchor="middle">15-75-90: Hipotenüse ait h = c / 4</text>
      <text x="147" y="294" fill="#94a3b8" font-size="10.5" text-anchor="middle">Pisagor: 3-4-5 · 5-12-13 · 8-15-17 · 7-24-25</text>

      <!-- Euclid -->
      <rect x="292" y="48" width="256" height="264" rx="12" fill="#111827" stroke="#4ade80"/>
      <text x="420" y="72" fill="#6ee7b7" font-size="13" font-weight="800" text-anchor="middle">ÖKLİD (DİKTEN DİK İNİNCE!)</text>
      <polygon points="322,202 522,202 384,114" fill="#064e3b" fill-opacity="0.55" stroke="#4ade80" stroke-width="3"/>
      <line x1="384" y1="114" x2="384" y2="202" stroke="#fde047" stroke-width="2.5" stroke-dasharray="5,3"/>
      <text x="394" y="168" fill="#fde047" font-size="12.5" font-weight="800">h</text>
      <text x="352" y="218" fill="#7dd3fc" font-size="12" font-weight="800" text-anchor="middle">p</text>
      <text x="454" y="218" fill="#7dd3fc" font-size="12" font-weight="800" text-anchor="middle">k</text>
      <text x="342" y="152" fill="#f9a8d4" font-size="12" font-weight="800">c</text>
      <text x="466" y="152" fill="#f9a8d4" font-size="12" font-weight="800">b</text>
      <text x="420" y="250" fill="#fde047" font-size="12.5" font-weight="800" text-anchor="middle">h² = p · k</text>
      <text x="420" y="272" fill="#e2e8f0" font-size="11.5" font-weight="700" text-anchor="middle">c² = p·(p+k)   |   b² = k·(p+k)</text>
      <text x="420" y="294" fill="#cbd5e1" font-size="11" text-anchor="middle">Alan: b · c = a · h</text>

      <!-- Circle Angles -->
      <rect x="566" y="48" width="254" height="264" rx="12" fill="#111827" stroke="#f59e0b"/>
      <text x="693" y="72" fill="#fcd34d" font-size="13" font-weight="800" text-anchor="middle">ÇEMBERDE MERKEZ &amp; ÇEVRE AÇI</text>
      <circle cx="693" cy="160" r="66" fill="#1e293b" stroke="#fbbf24" stroke-width="3"/>
      <circle cx="693" cy="160" r="4" fill="#fff"/>
      <!-- Inscribed angle -->
      <path d="M645,204 L693,94 L741,204" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
      <!-- Central angle -->
      <path d="M645,204 L693,160 L741,204" fill="none" stroke="#f472b6" stroke-width="2.5"/>
      <!-- Highlighted arc -->
      <path d="M645,204 A66,66 0 0,0 741,204" fill="none" stroke="#4ade80" stroke-width="5"/>
      <text x="693" y="122" fill="#7dd3fc" font-size="11.5" font-weight="800" text-anchor="middle">α</text>
      <text x="693" y="182" fill="#f9a8d4" font-size="11.5" font-weight="800" text-anchor="middle">2α</text>
      <text x="693" y="242" fill="#4ade80" font-size="11.5" font-weight="800" text-anchor="middle">Yay = 2α</text>
      <text x="693" y="268" fill="#e2e8f0" font-size="11" text-anchor="middle">Çapı gören çevre açı = 90°!</text>
      <text x="693" y="288" fill="#cbd5e1" font-size="10.5" text-anchor="middle">Kirişler Dörtgeni: Karşı açılar = 180°</text>
      <text x="693" y="304" fill="#94a3b8" font-size="10" text-anchor="middle">Teğet-Kiriş Açı = Gördüğü Yay / 2</text>
    </svg>`
  },

  cog_earth: {
    title: "Dünya Basınç Kuşakları, Sürekli Rüzgârlar & İklim Şeması",
    caption: "0° (Termik Alçak Basınç - Yükselici hava, bol yağış), 30° (Dinamik Yüksek Basınç - Alçalıcı hava, çöller!), 60° (Dinamik Alçak Basınç - Cephe yağışları), 90° (Termik Yüksek Basınç).",
    svg: `<svg viewBox="0 0 840 340" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
      <rect width="840" height="340" rx="16" fill="#0b1220"/>
      <text x="420" y="28" fill="#f8fafc" font-size="15" font-weight="700" text-anchor="middle">BASINÇ KUŞAKLARI, SÜREKLİ RÜZGÂRLAR VE CORİOLİS SAPMASI</text>

      <!-- Earth circle -->
      <circle cx="240" cy="184" r="126" fill="#0c4a6e" stroke="#38bdf8" stroke-width="3"/>
      <!-- Latitude lines -->
      <line x1="114" y1="184" x2="366" y2="184" stroke="#ef4444" stroke-width="2.5"/>
      <line x1="132" y1="126" x2="348" y2="126" stroke="#facc15" stroke-width="1.8" stroke-dasharray="5,3"/>
      <line x1="132" y1="242" x2="348" y2="242" stroke="#facc15" stroke-width="1.8" stroke-dasharray="5,3"/>
      <line x1="168" y1="84" x2="312" y2="84" stroke="#7dd3fc" stroke-width="1.8" stroke-dasharray="5,3"/>
      <line x1="168" y1="284" x2="312" y2="284" stroke="#7dd3fc" stroke-width="1.8" stroke-dasharray="5,3"/>

      <!-- Labels on Globe -->
      <text x="240" y="72" fill="#e0f2fe" font-size="10.5" font-weight="800" text-anchor="middle">90° K — Termik YB</text>
      <text x="240" y="102" fill="#7dd3fc" font-size="10.5" font-weight="800" text-anchor="middle">60° K — Dinamik AB (Batı R.)</text>
      <text x="240" y="142" fill="#fde047" font-size="10.5" font-weight="800" text-anchor="middle">30° K — Dinamik YB (Çöller!)</text>
      <text x="240" y="180" fill="#fca5a5" font-size="11" font-weight="800" text-anchor="middle">0° EKVATOR — Termik AB</text>
      <text x="240" y="236" fill="#fde047" font-size="10.5" font-weight="800" text-anchor="middle">30° G — Dinamik YB</text>
      <text x="240" y="276" fill="#7dd3fc" font-size="10.5" font-weight="800" text-anchor="middle">60° G — Dinamik AB</text>
      <text x="240" y="302" fill="#e0f2fe" font-size="10.5" font-weight="800" text-anchor="middle">90° G — Termik YB</text>

      <!-- Info Cards Right -->
      <rect x="404" y="54" width="412" height="122" rx="12" fill="#1e293b" stroke="#38bdf8"/>
      <text x="420" y="78" fill="#7dd3fc" font-size="12.5" font-weight="800">ALÇAK BASINÇ (AB) vs YÜKSEK BASINÇ (YB)</text>
      <text x="420" y="100" fill="#4ade80" font-size="11.2" font-weight="700">• Alçak Basınç (Siklon):</text>
      <text x="562" y="100" fill="#e2e8f0" font-size="11">Hava çevreden merkeze → YÜKSELİR → Bulut &amp; Yağış!</text>
      <text x="420" y="122" fill="#fde047" font-size="11.2" font-weight="700">• Yüksek Basınç (Antisik.):</text>
      <text x="576" y="122" fill="#e2e8f0" font-size="11">Hava ALÇALIR → Merkezden çevreye → Açık/Kurak!</text>
      <text x="420" y="146" fill="#f9a8d4" font-size="11" font-weight="700">• Coriolis Sapması (Günlük Hareket):</text>
      <text x="420" y="164" fill="#cbd5e1" font-size="10.8">Kuzey Yarım Küre'de SAĞA (S şekli), Güney'de SOLA sapar!</text>

      <rect x="404" y="190" width="412" height="124" rx="12" fill="#1e293b" stroke="#f59e0b"/>
      <text x="420" y="214" fill="#fcd34d" font-size="12.5" font-weight="800">TÜRKİYE'Yİ ETKİLEYEN RÜZGÂRLAR (KaYıP SaKaL!)</text>
      <text x="420" y="238" fill="#7dd3fc" font-size="11.2" font-weight="700">Kuzeyden (SOĞUTUR): Karayel · Yıldız · Poyraz</text>
      <text x="420" y="260" fill="#fca5a5" font-size="11.2" font-weight="700">Güneyden (ISITIR): Samyeli (Keşişleme) · Kıble · Lodos</text>
      <text x="420" y="284" fill="#6ee7b7" font-size="10.8">• Föhn Rüzgârı: Dağdan inerken her 100 m'de +1°C ısıtır (Rize'de turunçgil!).</text>
      <text x="420" y="302" fill="#94a3b8" font-size="10.2">• Türkiye 36°-42° K, 26°-45° D → Orta Kuşak, 4 mevsim, Batı Rüzgârları!</text>
    </svg>`
  }
});
