window.YKS_DIAGRAMS = window.YKS_DIAGRAMS || {};

Object.assign(window.YKS_DIAGRAMS, {
  bio_cell: {
    title: "Ökaryot Hücre Anatomisi — Hayvan ve Bitki Hücresi Karşılaştırması",
    caption: "Sol yarı hayvan hücresi (sentrozom + lizozom, çepersiz), sağ yarı bitki hücresi (selüloz çeper + kloroplast + büyük merkezi koful). Ortak organeller: çekirdek, ribozom, ER, Golgi, mitokondri, peroksizom.",
    svg: `<svg viewBox="0 0 840 460" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
      <defs>
        <linearGradient id="cytoA" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e293b"/><stop offset="100%" stop-color="#0f172a"/></linearGradient>
        <linearGradient id="cytoP" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#064e3b" stop-opacity="0.55"/><stop offset="100%" stop-color="#0f172a"/></linearGradient>
        <radialGradient id="nucG"><stop offset="0%" stop-color="#6366f1"/><stop offset="100%" stop-color="#312e81"/></radialGradient>
      </defs>
      <rect width="840" height="460" rx="16" fill="#0b1220"/>
      <text x="215" y="30" fill="#93c5fd" font-size="15" font-weight="700" text-anchor="middle">HAYVAN HÜCRESİ</text>
      <text x="625" y="30" fill="#6ee7b7" font-size="15" font-weight="700" text-anchor="middle">BİTKİ HÜCRESİ</text>
      <line x1="420" y1="42" x2="420" y2="435" stroke="#334155" stroke-width="2" stroke-dasharray="6,5"/>

      <!-- Left: Animal Cell -->
      <ellipse cx="235" cy="240" rx="165" ry="155" fill="url(#cytoA)" stroke="#38bdf8" stroke-width="4"/>
      <ellipse cx="235" cy="240" rx="158" ry="148" fill="none" stroke="#7dd3fc" stroke-width="1.2" stroke-dasharray="4,3"/>
      <!-- Nucleus (animal) -->
      <circle cx="245" cy="225" r="52" fill="url(#nucG)" stroke="#a5b4fc" stroke-width="3" stroke-dasharray="10,4"/>
      <circle cx="255" cy="218" r="18" fill="#c7d2fe" opacity="0.85"/>
      <path d="M212,235 Q230,210 245,245 Q265,260 280,235" fill="none" stroke="#e0e7ff" stroke-width="1.8" opacity="0.7"/>
      <!-- Rough ER -->
      <path d="M190,190 Q168,218 188,255 M178,196 Q155,222 176,262" fill="none" stroke="#818cf8" stroke-width="4" stroke-linecap="round"/>
      <g fill="#fde047"><circle cx="176" cy="202" r="2.6"/><circle cx="168" cy="220" r="2.6"/><circle cx="172" cy="242" r="2.6"/><circle cx="184" cy="252" r="2.6"/><circle cx="163" cy="232" r="2.6"/></g>
      <!-- Golgi -->
      <g stroke="#f472b6" stroke-width="4" fill="none" stroke-linecap="round">
        <path d="M285,290 Q315,280 338,295"/><path d="M282,302 Q315,292 342,307"/><path d="M288,314 Q315,305 335,318"/>
      </g>
      <circle cx="348" cy="296" r="5" fill="#f472b6"/><circle cx="352" cy="312" r="4" fill="#fbcfe8"/>
      <!-- Mitochondrion (animal) -->
      <g transform="translate(155,308) rotate(-20)">
        <ellipse cx="0" cy="0" rx="34" ry="17" fill="#9a3412" stroke="#fb923c" stroke-width="2.5"/>
        <path d="M-24,0 Q-16,-10 -10,0 Q-4,10 2,0 Q8,-10 14,0 Q20,10 25,0" fill="none" stroke="#fed7aa" stroke-width="2.2"/>
      </g>
      <!-- Lysosome -->
      <circle cx="332" cy="195" r="16" fill="#be123c" stroke="#fda4af" stroke-width="2.2"/>
      <circle cx="327" cy="192" r="3" fill="#ffe4e6"/><circle cx="336" cy="199" r="2.5" fill="#ffe4e6"/>
      <!-- Centrosome -->
      <g transform="translate(175,145)">
        <rect x="-12" y="-5" width="20" height="9" rx="2" fill="#facc15" stroke="#fef08a" stroke-width="1.2"/>
        <rect x="0" y="-14" width="9" height="20" rx="2" fill="#eab308" stroke="#fef08a" stroke-width="1.2"/>
      </g>

      <!-- Right: Plant Cell -->
      <polygon points="485,82 745,82 780,122 780,358 745,398 485,398 450,358 450,122" fill="#065f46" stroke="#10b981" stroke-width="7" stroke-linejoin="round"/>
      <polygon points="491,92 739,92 770,126 770,354 739,388 491,388 460,354 460,126" fill="url(#cytoP)" stroke="#6ee7b7" stroke-width="2.2"/>
      <!-- Large Central Vacuole -->
      <path d="M510,165 Q610,145 675,190 Q700,255 660,322 Q575,345 510,305 Q485,235 510,165 Z" fill="#0284c7" fill-opacity="0.38" stroke="#38bdf8" stroke-width="2.5"/>
      <text x="588" y="242" fill="#bae6fd" font-size="13" font-weight="700" text-anchor="middle">MERKEZİ KOFUL</text>
      <text x="588" y="259" fill="#7dd3fc" font-size="11" text-anchor="middle">(Turgor &amp; Su Deposu)</text>
      <!-- Nucleus (plant, pushed to edge) -->
      <circle cx="712" cy="158" r="34" fill="url(#nucG)" stroke="#a5b4fc" stroke-width="2.5"/>
      <circle cx="718" cy="154" r="11" fill="#c7d2fe" opacity="0.85"/>
      <!-- Chloroplasts -->
      <g transform="translate(532,126)">
        <ellipse cx="0" cy="0" rx="36" ry="17" fill="#15803d" stroke="#4ade80" stroke-width="2.5"/>
        <g fill="#86efac"><rect x="-20" y="-8" width="12" height="4" rx="1"/><rect x="-20" y="-2" width="12" height="4" rx="1"/><rect x="-20" y="4" width="12" height="4" rx="1"/><rect x="4" y="-7" width="12" height="4" rx="1"/><rect x="4" y="-1" width="12" height="4" rx="1"/><rect x="4" y="5" width="12" height="4" rx="1"/></g>
      </g>
      <g transform="translate(712,332) rotate(-18)">
        <ellipse cx="0" cy="0" rx="34" ry="16" fill="#15803d" stroke="#4ade80" stroke-width="2.5"/>
        <g fill="#86efac"><rect x="-18" y="-6" width="11" height="3.5" rx="1"/><rect x="-18" y="0" width="11" height="3.5" rx="1"/><rect x="5" y="-6" width="11" height="3.5" rx="1"/><rect x="5" y="0" width="11" height="3.5" rx="1"/></g>
      </g>
      <!-- Mitochondrion (plant) -->
      <g transform="translate(525,352) rotate(12)">
        <ellipse cx="0" cy="0" rx="30" ry="14" fill="#9a3412" stroke="#fb923c" stroke-width="2.2"/>
        <path d="M-20,0 Q-12,-8 -6,0 Q0,8 6,0 Q12,-8 20,0" fill="none" stroke="#fed7aa" stroke-width="2"/>
      </g>

      <!-- Callout Labels Left -->
      <g font-size="11.5" fill="#e2e8f0" font-weight="600">
        <line x1="168" y1="145" x2="88" y2="115" stroke="#facc15" stroke-width="1.3"/><text x="14" y="110" fill="#fde047">Sentrozom</text><text x="14" y="124" fill="#94a3b8" font-size="10">(İğ ipliği)</text>
        <line x1="170" y1="215" x2="84" y2="205" stroke="#818cf8" stroke-width="1.3"/><text x="12" y="202" fill="#a5b4fc">Granüllü ER</text><text x="12" y="216" fill="#94a3b8" font-size="10">+ Ribozom</text>
        <line x1="145" y1="316" x2="78" y2="352" stroke="#fb923c" stroke-width="1.3"/><text x="12" y="366" fill="#fdba74">Mitokondri</text><text x="12" y="380" fill="#94a3b8" font-size="10">(ATP / O₂ solunum)</text>
        <line x1="255" y1="175" x2="310" y2="112" stroke="#c7d2fe" stroke-width="1.3"/><text x="312" y="106" fill="#c7d2fe">Çekirdek &amp;</text><text x="312" y="120" fill="#c7d2fe">Çekirdekçik</text>
        <line x1="348" y1="195" x2="386" y2="195" stroke="#fda4af" stroke-width="1.3"/><text x="342" y="176" fill="#fda4af">Lizozom</text>
        <line x1="330" y1="318" x2="352" y2="388" stroke="#f472b6" stroke-width="1.3"/><text x="315" y="405" fill="#f9a8d4">Golgi Aygıtı</text><text x="315" y="419" fill="#94a3b8" font-size="10">(Paketleme/Salgı)</text>
      </g>
      <!-- Callout Labels Right -->
      <g font-size="11.5" fill="#e2e8f0" font-weight="600">
        <line x1="532" y1="109" x2="475" y2="62" stroke="#4ade80" stroke-width="1.3"/><text x="440" y="57" fill="#86efac">Kloroplast (Fotosentez)</text>
        <line x1="762" y1="106" x2="795" y2="68" stroke="#10b981" stroke-width="1.3"/><text x="695" y="58" fill="#34d399">Selüloz Hücre Çeperi</text>
        <line x1="742" y1="158" x2="790" y2="158" stroke="#a5b4fc" stroke-width="1.3"/><text x="730" y="210" fill="#c7d2fe">Çekirdek</text>
        <text x="458" y="426" fill="#94a3b8" font-size="11">Not: Yüksek yapılı bitkilerde sentrozom ve lizozom YOKTUR; fotosentez kloroplastta olur.</text>
      </g>
    </svg>`
  },

  bio_membrane: {
    title: "Akıcı Mozaik Hücre Zarı & Madde Geçiş Yolları",
    caption: "Fosfolipit çift tabakada hidrofilik başlar dışa, hidrofobik kuyruklar içe bakar. Pasif taşımada (difüzyon/ozmoz) ATP harcanmaz; aktif taşıma, endositoz ve ekzositozda ATP harcanır.",
    svg: `<svg viewBox="0 0 840 420" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
      <rect width="840" height="420" rx="16" fill="#0b1220"/>
      <text x="420" y="28" fill="#f8fafc" font-size="15" font-weight="700" text-anchor="middle">HÜCRE ZARI (AKICI MOZAİK MODEL) VE TAŞIMA MEKANİZMALARI</text>
      <text x="420" y="52" fill="#94a3b8" font-size="12" text-anchor="middle">HÜCRE DIŞI ORTAM (Ekstraselüler)</text>
      <text x="420" y="346" fill="#94a3b8" font-size="12" text-anchor="middle">SİTOPLAZMA (Hücre İçi)</text>

      <!-- Bilayer backdrop -->
      <rect x="35" y="145" width="770" height="120" rx="10" fill="#172554" fill-opacity="0.45"/>
      <!-- Phospholipids -->
      <g stroke="#f59e0b" stroke-width="2">
        <g id="phRow">
          <!-- Top & bottom heads rendered across membrane -->
          <circle cx="65" cy="154" r="10" fill="#fbbf24"/><line x1="61" y1="164" x2="61" y2="198"/><line x1="69" y1="164" x2="69" y2="198"/>
          <circle cx="65" cy="256" r="10" fill="#fbbf24"/><line x1="61" y1="246" x2="61" y2="212"/><line x1="69" y1="246" x2="69" y2="212"/>

          <circle cx="95" cy="154" r="10" fill="#fbbf24"/><line x1="91" y1="164" x2="91" y2="198"/><line x1="99" y1="164" x2="99" y2="198"/>
          <circle cx="95" cy="256" r="10" fill="#fbbf24"/><line x1="91" y1="246" x2="91" y2="212"/><line x1="99" y1="246" x2="99" y2="212"/>

          <circle cx="125" cy="154" r="10" fill="#fbbf24"/><line x1="121" y1="164" x2="121" y2="198"/><line x1="129" y1="164" x2="129" y2="198"/>
          <circle cx="125" cy="256" r="10" fill="#fbbf24"/><line x1="121" y1="246" x2="121" y2="212"/><line x1="129" y1="246" x2="129" y2="212"/>

          <circle cx="215" cy="154" r="10" fill="#fbbf24"/><line x1="211" y1="164" x2="211" y2="198"/><line x1="219" y1="164" x2="219" y2="198"/>
          <circle cx="215" cy="256" r="10" fill="#fbbf24"/><line x1="211" y1="246" x2="211" y2="212"/><line x1="219" y1="246" x2="219" y2="212"/>

          <circle cx="245" cy="154" r="10" fill="#fbbf24"/><line x1="241" y1="164" x2="241" y2="198"/><line x1="249" y1="164" x2="249" y2="198"/>
          <circle cx="245" cy="256" r="10" fill="#fbbf24"/><line x1="241" y1="246" x2="241" y2="212"/><line x1="249" y1="246" x2="249" y2="212"/>

          <circle cx="385" cy="154" r="10" fill="#fbbf24"/><line x1="381" y1="164" x2="381" y2="198"/><line x1="389" y1="164" x2="389" y2="198"/>
          <circle cx="385" cy="256" r="10" fill="#fbbf24"/><line x1="381" y1="246" x2="381" y2="212"/><line x1="389" y1="246" x2="389" y2="212"/>

          <circle cx="415" cy="154" r="10" fill="#fbbf24"/><line x1="411" y1="164" x2="411" y2="198"/><line x1="419" y1="164" x2="419" y2="198"/>
          <circle cx="415" cy="256" r="10" fill="#fbbf24"/><line x1="411" y1="246" x2="411" y2="212"/><line x1="419" y1="246" x2="419" y2="212"/>

          <circle cx="560" cy="154" r="10" fill="#fbbf24"/><line x1="556" y1="164" x2="556" y2="198"/><line x1="564" y1="164" x2="564" y2="198"/>
          <circle cx="560" cy="256" r="10" fill="#fbbf24"/><line x1="556" y1="246" x2="556" y2="212"/><line x1="564" y1="246" x2="564" y2="212"/>

          <circle cx="590" cy="154" r="10" fill="#fbbf24"/><line x1="586" y1="164" x2="586" y2="198"/><line x1="594" y1="164" x2="594" y2="198"/>
          <circle cx="590" cy="256" r="10" fill="#fbbf24"/><line x1="586" y1="246" x2="586" y2="212"/><line x1="594" y1="246" x2="594" y2="212"/>

          <circle cx="745" cy="154" r="10" fill="#fbbf24"/><line x1="741" y1="164" x2="741" y2="198"/><line x1="749" y1="164" x2="749" y2="198"/>
          <circle cx="745" cy="256" r="10" fill="#fbbf24"/><line x1="741" y1="246" x2="741" y2="212"/><line x1="749" y1="246" x2="749" y2="212"/>

          <circle cx="775" cy="154" r="10" fill="#fbbf24"/><line x1="771" y1="164" x2="771" y2="198"/><line x1="779" y1="164" x2="779" y2="198"/>
          <circle cx="775" cy="256" r="10" fill="#fbbf24"/><line x1="771" y1="246" x2="771" y2="212"/><line x1="779" y1="246" x2="779" y2="212"/>
        </g>
      </g>

      <!-- Glycoprotein antenna -->
      <path d="M95,144 L95,120 L82,108 M95,120 L108,108" stroke="#34d399" stroke-width="3" fill="none" stroke-linecap="round"/>
      <text x="95" y="97" fill="#6ee7b7" font-size="11" font-weight="700" text-anchor="middle">Glikolipit</text>

      <!-- 1. Basit Difüzyon (O2, CO2, yağda çözünen) -->
      <g>
        <circle cx="170" cy="86" r="6" fill="#38bdf8"/><circle cx="155" cy="100" r="6" fill="#38bdf8"/><circle cx="185" cy="100" r="6" fill="#38bdf8"/>
        <line x1="170" y1="112" x2="170" y2="295" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6,3"/>
        <polygon points="163,290 177,290 170,305" fill="#38bdf8"/>
        <circle cx="170" cy="316" r="6" fill="#38bdf8"/>
        <text x="170" y="72" fill="#7dd3fc" font-size="11.5" font-weight="700" text-anchor="middle">1. Basit Difüzyon</text>
        <text x="170" y="366" fill="#7dd3fc" font-size="11" text-anchor="middle">O₂, CO₂, A-D-E-K</text>
        <text x="170" y="381" fill="#94a3b8" font-size="10.5" text-anchor="middle">Çok → Az | ATP YOK</text>
      </g>

      <!-- 2. Kolaylaştırılmış Difüzyon (Channel Protein) -->
      <g>
        <rect x="275" y="135" width="32" height="140" rx="14" fill="#6366f1" stroke="#a5b4fc" stroke-width="2"/>
        <rect x="323" y="135" width="32" height="140" rx="14" fill="#6366f1" stroke="#a5b4fc" stroke-width="2"/>
        <circle cx="315" cy="96" r="7" fill="#c084fc"/><circle cx="300" cy="112" r="7" fill="#c084fc"/><circle cx="330" cy="112" r="7" fill="#c084fc"/>
        <line x1="315" y1="122" x2="315" y2="292" stroke="#c084fc" stroke-width="3"/>
        <polygon points="308,288 322,288 315,303" fill="#c084fc"/>
        <text x="315" y="72" fill="#d8b4fe" font-size="11.5" font-weight="700" text-anchor="middle">2. Kolaylaştırılmış Dif.</text>
        <text x="315" y="366" fill="#d8b4fe" font-size="11" text-anchor="middle">Glikoz, Amino asit, İyon</text>
        <text x="315" y="381" fill="#94a3b8" font-size="10.5" text-anchor="middle">Kanal/Taşıyıcı | ATP YOK</text>
      </g>

      <!-- 3. Aktif Taşıma (Pump + ATP) -->
      <g>
        <path d="M445,135 L530,135 Q515,205 530,275 L445,275 Q460,205 445,135 Z" fill="#dc2626" fill-opacity="0.75" stroke="#fca5a5" stroke-width="2.2"/>
        <circle cx="488" cy="308" r="7" fill="#fb7185"/>
        <line x1="488" y1="296" x2="488" y2="115" stroke="#fb7185" stroke-width="3.2"/>
        <polygon points="481,120 495,120 488,104" fill="#fb7185"/>
        <circle cx="473" cy="90" r="6" fill="#fb7185"/><circle cx="488" cy="84" r="6" fill="#fb7185"/><circle cx="503" cy="90" r="6" fill="#fb7185"/>
        <rect x="445" y="280" width="85" height="24" rx="6" fill="#facc15"/>
        <text x="488" y="296" fill="#0f172a" font-size="11" font-weight="800" text-anchor="middle">ATP → ADP+P</text>
        <text x="488" y="72" fill="#fda4af" font-size="11.5" font-weight="700" text-anchor="middle">3. Aktif Taşıma</text>
        <text x="488" y="366" fill="#fda4af" font-size="11" text-anchor="middle">Az → Çok (veya Eşit)</text>
        <text x="488" y="381" fill="#fde047" font-size="10.5" font-weight="700" text-anchor="middle">Canlı Hücre | ATP + Enzim</text>
      </g>

      <!-- 4. Endositoz / Ekzositoz -->
      <g>
        <circle cx="670" cy="205" r="46" fill="#065f46" fill-opacity="0.6" stroke="#34d399" stroke-width="3" stroke-dasharray="6,4"/>
        <circle cx="660" cy="198" r="10" fill="#a7f3d0"/><circle cx="682" cy="212" r="8" fill="#6ee7b7"/>
        <text x="670" y="72" fill="#6ee7b7" font-size="11.5" font-weight="700" text-anchor="middle">4. Endositoz &amp; Ekzositoz</text>
        <text x="670" y="102" fill="#a7f3d0" font-size="10.5" text-anchor="middle">Büyük Moleküller (Polimer)</text>
        <text x="670" y="116" fill="#94a3b8" font-size="10" text-anchor="middle">Koful Oluşumu + ATP</text>
        <text x="670" y="366" fill="#6ee7b7" font-size="11" text-anchor="middle">Endositoz: Zar yüzeyi KÜÇÜLÜR</text>
        <text x="670" y="381" fill="#6ee7b7" font-size="11" text-anchor="middle">Ekzositoz: Zar yüzeyi BÜYÜR</text>
      </g>

      <text x="420" y="408" fill="#cbd5e1" font-size="11" text-anchor="middle">ÖSYM Notu: Çeperli hücrelerde (bitki/mantar/bakteri) ENDOSİTOZ görülmez; EKZOSİTOZ görülür (ör. böcekçil bitki sindirim enzimi).</text>
    </svg>`
  },

  bio_mitosis_meiosis: {
    title: "Mitoz ve Mayoz Bölünme — Evreler ve DNA Miktarı Karşılaştırması",
    caption: "Mitozda kardeş kromatitler ayrılır (2n→2n, genetik çeşitlilik yok). Mayoz I'de homolog kromozomlar ayrılır ve krossing-over gerçekleşir (2n→n); Mayoz II mitoz gibidir (kardeş kromatit ayrılır).",
    svg: `<svg viewBox="0 0 840 430" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
      <rect width="840" height="430" rx="16" fill="#0b1220"/>
      <text x="420" y="28" fill="#f8fafc" font-size="15" font-weight="700" text-anchor="middle">MİTOZ vs MAYOZ BÖLÜNME ŞEMATİK KARŞILAŞTIRMASI</text>

      <!-- Top Row: Mitosis -->
      <rect x="24" y="46" width="792" height="162" rx="12" fill="#172554" fill-opacity="0.5" stroke="#3b82f6" stroke-width="1.5"/>
      <text x="44" y="70" fill="#93c5fd" font-size="13.5" font-weight="800">MİTOZ (2n → 2n | 2 Özdeş Hücre | Varyasyon YOK)</text>
      <!-- Cell 1: 2n -->
      <circle cx="105" cy="135" r="42" fill="#0f172a" stroke="#60a5fa" stroke-width="2.5"/>
      <path d="M90,115 L102,152 M102,115 L90,152" stroke="#f472b6" stroke-width="4" stroke-linecap="round"/>
      <path d="M112,115 L124,152 M124,115 L112,152" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
      <text x="105" y="194" fill="#cbd5e1" font-size="11" text-anchor="middle">İnterfaz (S: DNA 2x)</text>
      <text x="172" y="140" fill="#60a5fa" font-size="22">→</text>
      <!-- Cell 2: Metafaz -->
      <circle cx="245" cy="135" r="42" fill="#0f172a" stroke="#60a5fa" stroke-width="2.5"/>
      <line x1="245" y1="95" x2="245" y2="175" stroke="#334155" stroke-dasharray="3,3"/>
      <path d="M238,108 L252,126 M252,108 L238,126" stroke="#f472b6" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M238,142 L252,160 M252,142 L238,160" stroke="#38bdf8" stroke-width="3.8" stroke-linecap="round"/>
      <text x="245" y="194" fill="#cbd5e1" font-size="11" text-anchor="middle">Metafaz (Tek sıra)</text>
      <text x="312" y="140" fill="#60a5fa" font-size="22">→</text>
      <!-- Cell 3: Anafaz -->
      <ellipse cx="400" cy="135" rx="52" ry="38" fill="#0f172a" stroke="#60a5fa" stroke-width="2.5"/>
      <path d="M368,120 L380,126 L368,132" fill="none" stroke="#f472b6" stroke-width="3.5"/>
      <path d="M432,120 L420,126 L432,132" fill="none" stroke="#f472b6" stroke-width="3.5"/>
      <path d="M368,142 L380,148 L368,154" fill="none" stroke="#38bdf8" stroke-width="3.5"/>
      <path d="M432,142 L420,148 L432,154" fill="none" stroke="#38bdf8" stroke-width="3.5"/>
      <text x="400" y="194" fill="#fde047" font-size="11" font-weight="700" text-anchor="middle">Anafaz: Kardeş Kromatit Ayrılır</text>
      <text x="480" y="140" fill="#60a5fa" font-size="22">→</text>
      <!-- Result: 2 cells -->
      <circle cx="555" cy="112" r="27" fill="#0f172a" stroke="#34d399" stroke-width="2.5"/>
      <line x1="548" y1="100" x2="548" y2="124" stroke="#f472b6" stroke-width="4" stroke-linecap="round"/>
      <line x1="562" y1="100" x2="562" y2="124" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
      <circle cx="555" cy="166" r="27" fill="#0f172a" stroke="#34d399" stroke-width="2.5"/>
      <line x1="548" y1="154" x2="548" y2="178" stroke="#f472b6" stroke-width="4" stroke-linecap="round"/>
      <line x1="562" y1="154" x2="562" y2="178" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
      <text x="695" y="115" fill="#6ee7b7" font-size="12.5" font-weight="700" text-anchor="middle">2 adet 2n hücre</text>
      <text x="695" y="135" fill="#94a3b8" font-size="11" text-anchor="middle">• Kromozom sayısı SABİT</text>
      <text x="695" y="153" fill="#94a3b8" font-size="11" text-anchor="middle">• Büyüme, onarım, eşeysiz üreme</text>
      <text x="695" y="171" fill="#94a3b8" font-size="11" text-anchor="middle">• Anafazda kromozom geçici 2 kat</text>

      <!-- Bottom Row: Meiosis -->
      <rect x="24" y="224" width="792" height="186" rx="12" fill="#3b0764" fill-opacity="0.45" stroke="#c084fc" stroke-width="1.5"/>
      <text x="44" y="248" fill="#e9d5ff" font-size="13.5" font-weight="800">MAYOZ (2n → n | 4 Farklı Gamet | Krossing-Over + Bağımsız Dağılım)</text>
      <!-- Profaz I Tetrat + Crossing over -->
      <circle cx="105" cy="318" r="44" fill="#0f172a" stroke="#c084fc" stroke-width="2.5"/>
      <path d="M88,296 L100,340 M100,296 L88,340" stroke="#f472b6" stroke-width="4" stroke-linecap="round"/>
      <path d="M110,296 L122,340 M122,296 L110,340" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
      <circle cx="105" cy="318" r="7" fill="#facc15" fill-opacity="0.85"/>
      <text x="105" y="382" fill="#fde047" font-size="11" font-weight="700" text-anchor="middle">Profaz I: Tetrat &amp;</text>
      <text x="105" y="396" fill="#fde047" font-size="10.5" text-anchor="middle">Krossing-Over (Parça Değişimi)</text>
      <text x="172" y="323" fill="#c084fc" font-size="22">→</text>
      <!-- Anafaz I: Homolog separation -->
      <ellipse cx="255" cy="318" rx="50" ry="40" fill="#0f172a" stroke="#c084fc" stroke-width="2.5"/>
      <path d="M222,302 L236,334 M236,302 L222,334" stroke="#f472b6" stroke-width="3.8"/>
      <line x1="230" y1="322" x2="236" y2="334" stroke="#38bdf8" stroke-width="4"/>
      <path d="M274,302 L288,334 M288,302 L274,334" stroke="#38bdf8" stroke-width="3.8"/>
      <line x1="274" y1="322" x2="280" y2="334" stroke="#f472b6" stroke-width="4"/>
      <text x="255" y="382" fill="#f9a8d4" font-size="11" font-weight="700" text-anchor="middle">Anafaz I: Homolog Ayrılır</text>
      <text x="255" y="396" fill="#cbd5e1" font-size="10.5" text-anchor="middle">(Kromozom yarıya iner: 2n→n)</text>
      <text x="330" y="323" fill="#c084fc" font-size="22">→</text>
      <!-- End of Mayoz I: 2 n cells -->
      <circle cx="395" cy="292" r="24" fill="#0f172a" stroke="#a855f7" stroke-width="2.2"/>
      <path d="M388,280 L402,304 M402,280 L388,304" stroke="#f472b6" stroke-width="3.5"/>
      <circle cx="395" cy="348" r="24" fill="#0f172a" stroke="#a855f7" stroke-width="2.2"/>
      <path d="M388,336 L402,360 M402,336 L388,360" stroke="#38bdf8" stroke-width="3.5"/>
      <text x="395" y="392" fill="#cbd5e1" font-size="10.5" text-anchor="middle">Mayoz I Sonu (2× n)</text>
      <text x="444" y="323" fill="#c084fc" font-size="18">Mayoz II →</text>
      <!-- End of Mayoz II: 4 n cells -->
      <g>
        <circle cx="555" cy="276" r="18" fill="#0f172a" stroke="#34d399" stroke-width="2"/><line x1="555" y1="266" x2="555" y2="286" stroke="#f472b6" stroke-width="3.5"/>
        <circle cx="555" cy="316" r="18" fill="#0f172a" stroke="#34d399" stroke-width="2"/><line x1="555" y1="306" x2="555" y2="318" stroke="#f472b6" stroke-width="3.5"/><line x1="555" y1="318" x2="555" y2="326" stroke="#38bdf8" stroke-width="3.5"/>
        <circle cx="555" cy="356" r="18" fill="#0f172a" stroke="#34d399" stroke-width="2"/><line x1="555" y1="346" x2="555" y2="358" stroke="#38bdf8" stroke-width="3.5"/><line x1="555" y1="358" x2="555" y2="366" stroke="#f472b6" stroke-width="3.5"/>
        <circle cx="600" cy="316" r="18" fill="#0f172a" stroke="#34d399" stroke-width="2"/><line x1="600" y1="306" x2="600" y2="326" stroke="#38bdf8" stroke-width="3.5"/>
      </g>
      <text x="712" y="295" fill="#e9d5ff" font-size="12.5" font-weight="700" text-anchor="middle">4 adet haploit (n) hücre</text>
      <text x="712" y="315" fill="#cbd5e1" font-size="11" text-anchor="middle">• Mayoz II öncesi DNA eşlenmez!</text>
      <text x="712" y="333" fill="#cbd5e1" font-size="11" text-anchor="middle">• Anafaz II: Kardeş kromatit ayrılır</text>
      <text x="712" y="351" fill="#fde047" font-size="11" text-anchor="middle">• Çeşitlilik: Profaz I + Anafaz I</text>
    </svg>`
  },

  bio_dna_protein: {
    title: "Santral Dogma: DNA Replikasyonu, Transkripsiyon ve Translasyon",
    caption: "Ökaryotta replikasyon ve transkripsiyon çekirdekte, translasyon ribozomda gerçekleşir. Başlangıç kodonu AUG (Metiyonin), durdurma kodonları UAA, UAG, UGA'dır (amino asit şifrelemez).",
    svg: `<svg viewBox="0 0 840 430" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
      <rect width="840" height="430" rx="16" fill="#0b1220"/>
      <text x="420" y="28" fill="#f8fafc" font-size="15" font-weight="700" text-anchor="middle">SANTRAL DOGMA — GENETİK ŞİFREDEN PROTEİNE</text>

      <!-- Nucleus Region -->
      <rect x="24" y="46" width="380" height="360" rx="14" fill="#1e1b4b" fill-opacity="0.7" stroke="#818cf8" stroke-width="2.5" stroke-dasharray="10,5"/>
      <text x="214" y="70" fill="#c7d2fe" font-size="13.5" font-weight="800" text-anchor="middle">ÇEKİRDEK (Ökaryot)</text>

      <!-- DNA Double Helix Representation -->
      <rect x="44" y="88" width="340" height="84" rx="10" fill="#0f172a" stroke="#6366f1" stroke-width="1.8"/>
      <text x="60" y="108" fill="#a5b4fc" font-size="11.5" font-weight="700">1. REPLİKASYON (Yarı Korunumlu DNA Eşlenmesi)</text>
      <text x="60" y="132" fill="#38bdf8" font-size="13" font-family="monospace" font-weight="700">3' — T A C  G G A  C T T  A T T — 5' (Kalıp)</text>
      <text x="60" y="146" fill="#64748b" font-size="11" font-family="monospace">     | | |  | | |  | | |  | | |</text>
      <text x="60" y="160" fill="#f472b6" font-size="13" font-family="monospace" font-weight="700">5' — A T G  C C T  G A A  T A A — 3' (Tamamlayıcı)</text>
      <text x="214" y="188" fill="#94a3b8" font-size="10.5" text-anchor="middle">Helikaz (H bağını açar) · DNA Polimeraz (5'→3') · DNA Ligaz</text>

      <!-- Arrow to Transcription -->
      <line x1="214" y1="196" x2="214" y2="232" stroke="#34d399" stroke-width="3"/>
      <polygon points="207,228 221,228 214,242" fill="#34d399"/>
      <text x="228" y="218" fill="#6ee7b7" font-size="11.5" font-weight="700">2. TRANSKRİPSİYON (RNA Polimeraz)</text>

      <!-- mRNA strand -->
      <rect x="44" y="246" width="340" height="72" rx="10" fill="#064e3b" fill-opacity="0.65" stroke="#10b981" stroke-width="2"/>
      <text x="60" y="268" fill="#6ee7b7" font-size="12" font-weight="700">mRNA (Kodonlar — Timin yerine Urasil!)</text>
      <text x="60" y="294" fill="#fde047" font-size="14" font-family="monospace" font-weight="800">5' — [AUG] [CCU] [GAA] [UAA] — 3'</text>
      <text x="60" y="311" fill="#a7f3d0" font-size="10.5">     Başla  Pro   Glu   DUR (Stop)</text>

      <text x="214" y="352" fill="#cbd5e1" font-size="11" text-anchor="middle">mRNA çekirdek porundan sitoplazmaya çıkar</text>
      <text x="214" y="370" fill="#94a3b8" font-size="10.5" text-anchor="middle">A = U (2 H bağı) · G ≡ C (3 H bağı)</text>
      <text x="214" y="388" fill="#f87171" font-size="10.5" font-weight="700" text-anchor="middle">Dikkat: Transkripsiyonda DNA eşlenmez!</text>

      <!-- Arrow crossing nuclear pore -->
      <line x1="384" y1="282" x2="438" y2="282" stroke="#fde047" stroke-width="4"/>
      <polygon points="434,274 434,290 450,282" fill="#fde047"/>

      <!-- Cytoplasm / Ribosome Region -->
      <rect x="454" y="46" width="362" height="360" rx="14" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
      <text x="635" y="70" fill="#fcd34d" font-size="13.5" font-weight="800" text-anchor="middle">SİTOPLAZMA — 3. TRANSLASYON (RİBOZOM)</text>

      <!-- Ribosome Large & Small Subunits -->
      <ellipse cx="635" cy="180" rx="135" ry="70" fill="#78350f" fill-opacity="0.55" stroke="#fbbf24" stroke-width="2.5"/>
      <ellipse cx="635" cy="268" rx="125" ry="30" fill="#92400e" fill-opacity="0.65" stroke="#fbbf24" stroke-width="2.5"/>
      <text x="742" y="135" fill="#fde68a" font-size="10.5" font-weight="700">Büyük Alt Birim</text>
      <text x="742" y="294" fill="#fde68a" font-size="10.5" font-weight="700">Küçük Alt Birim</text>

      <!-- mRNA through ribosome -->
      <rect x="478" y="236" width="314" height="26" rx="6" fill="#065f46" stroke="#34d399" stroke-width="1.8"/>
      <text x="530" y="254" fill="#fde047" font-size="13" font-family="monospace" font-weight="800">AUG</text>
      <text x="615" y="254" fill="#fde047" font-size="13" font-family="monospace" font-weight="800">CCU</text>
      <text x="700" y="254" fill="#fde047" font-size="13" font-family="monospace" font-weight="800">GAA</text>

      <!-- tRNAs with anticodons -->
      <g>
        <rect x="518" y="176" width="46" height="44" rx="8" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2"/>
        <text x="541" y="195" fill="#fff" font-size="10" font-weight="700" text-anchor="middle">tRNA</text>
        <text x="541" y="212" fill="#bae6fd" font-size="11.5" font-family="monospace" font-weight="800" text-anchor="middle">UAC</text>
        <circle cx="541" cy="148" r="18" fill="#ef4444" stroke="#fecaca" stroke-width="2"/>
        <text x="541" y="152" fill="#fff" font-size="11" font-weight="800" text-anchor="middle">Met</text>
      </g>
      <g>
        <rect x="603" y="176" width="46" height="44" rx="8" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2"/>
        <text x="626" y="195" fill="#fff" font-size="10" font-weight="700" text-anchor="middle">tRNA</text>
        <text x="626" y="212" fill="#bae6fd" font-size="11.5" font-family="monospace" font-weight="800" text-anchor="middle">GGA</text>
        <circle cx="626" cy="148" r="18" fill="#10b981" stroke="#a7f3d0" stroke-width="2"/>
        <text x="626" y="152" fill="#fff" font-size="11" font-weight="800" text-anchor="middle">Pro</text>
      </g>
      <g>
        <rect x="688" y="176" width="46" height="44" rx="8" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2"/>
        <text x="711" y="195" fill="#fff" font-size="10" font-weight="700" text-anchor="middle">tRNA</text>
        <text x="711" y="212" fill="#bae6fd" font-size="11.5" font-family="monospace" font-weight="800" text-anchor="middle">CUU</text>
        <circle cx="711" cy="148" r="18" fill="#8b5cf6" stroke="#ddd6fe" stroke-width="2"/>
        <text x="711" y="152" fill="#fff" font-size="11" font-weight="800" text-anchor="middle">Glu</text>
      </g>
      <!-- Peptide bonds -->
      <line x1="559" y1="148" x2="608" y2="148" stroke="#fde047" stroke-width="4"/>
      <line x1="644" y1="148" x2="693" y2="148" stroke="#fde047" stroke-width="4"/>
      <text x="626" y="114" fill="#fde047" font-size="11.5" font-weight="700" text-anchor="middle">Peptit Bağları (n amino asit → n−1 su)</text>

      <!-- Summary box inside cytoplasm -->
      <rect x="476" y="316" width="318" height="74" rx="10" fill="#1e293b" stroke="#475569"/>
      <text x="490" y="336" fill="#f8fafc" font-size="11.5" font-weight="700">64 Kodon = 61 Anlamlı + 3 Durdurma (UAA, UAG, UGA)</text>
      <text x="490" y="355" fill="#cbd5e1" font-size="11">• Polizom: Aynı mRNA'ya birden çok ribozom bağlanıp</text>
      <text x="490" y="371" fill="#cbd5e1" font-size="11">  kısa sürede aynı proteinden çok sayıda üretir.</text>
    </svg>`
  },

  bio_neuron: {
    title: "Nöron Anatomisi, Aksiyon Potansiyeli ve Kimyasal Sinaps",
    caption: "İmpuls bir nöron içinde Dendrit → Hücre Gövdesi → Akson yönünde elektrokimyasal ilerler. Miyelin kılıf ve Ranvier boğumları atlamalı iletimle hızı (~120 m/s) 10 kat artırır.",
    svg: `<svg viewBox="0 0 840 460" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
      <rect width="840" height="460" rx="16" fill="#0b1220"/>
      <text x="420" y="28" fill="#f8fafc" font-size="15" font-weight="700" text-anchor="middle">NÖRON ANATOMİSİ, İMPULS İLETİMİ VE SİNAPS</text>

      <!-- Dendrites -->
      <g stroke="#38bdf8" stroke-width="3.5" fill="none" stroke-linecap="round">
        <path d="M128,125 L88,92 L65,78 M88,92 L72,106"/>
        <path d="M116,145 L70,136 L48,128 M70,136 L50,152"/>
        <path d="M124,168 L82,196 L60,210 M82,196 L78,220"/>
        <path d="M148,112 L138,76 M148,180 L144,216"/>
      </g>
      <!-- Cell Body (Soma) -->
      <path d="M118,145 Q130,104 168,114 Q202,126 205,146 Q202,166 168,178 Q130,188 118,145 Z" fill="#1e3a8a" stroke="#60a5fa" stroke-width="3"/>
      <circle cx="158" cy="146" r="19" fill="#6366f1" stroke="#c7d2fe" stroke-width="2"/>
      <circle cx="161" cy="144" r="7" fill="#e0e7ff"/>
      <!-- Axon core -->
      <line x1="205" y1="146" x2="605" y2="146" stroke="#facc15" stroke-width="7"/>
      <!-- Myelin Sheaths (Schwann Cells) -->
      <g fill="#f59e0b" fill-opacity="0.32" stroke="#fbbf24" stroke-width="2.5">
        <rect x="235" y="128" width="76" height="36" rx="15"/>
        <rect x="330" y="128" width="76" height="36" rx="15"/>
        <rect x="425" y="128" width="76" height="36" rx="15"/>
        <rect x="520" y="128" width="70" height="36" rx="15"/>
      </g>
      <!-- Schwann nuclei -->
      <ellipse cx="273" cy="134" rx="9" ry="4" fill="#fde047"/>
      <ellipse cx="368" cy="134" rx="9" ry="4" fill="#fde047"/>
      <ellipse cx="463" cy="134" rx="9" ry="4" fill="#fde047"/>
      <!-- Saltatory conduction arcs -->
      <path d="M320,118 Q368,85 415,118" fill="none" stroke="#34d399" stroke-width="2.5" stroke-dasharray="4,3"/>
      <polygon points="410,112 419,122 407,122" fill="#34d399"/>
      <path d="M415,118 Q463,85 510,118" fill="none" stroke="#34d399" stroke-width="2.5" stroke-dasharray="4,3"/>
      <polygon points="505,112 514,122 502,122" fill="#34d399"/>

      <!-- Axon Terminals -->
      <g stroke="#facc15" stroke-width="3.5" fill="none" stroke-linecap="round">
        <path d="M605,146 L646,114"/><path d="M605,146 L654,146"/><path d="M605,146 L646,178"/>
      </g>
      <circle cx="650" cy="112" r="7" fill="#f97316"/><circle cx="658" cy="146" r="7" fill="#f97316"/><circle cx="650" cy="180" r="7" fill="#f97316"/>

      <!-- Labels Top -->
      <g font-size="11.5" font-weight="700">
        <text x="52" y="64" fill="#7dd3fc">Dendrit (Uyarı Alır)</text>
        <text x="158" y="206" fill="#a5b4fc" text-anchor="middle">Hücre Gövdesi</text>
        <text x="158" y="221" fill="#94a3b8" font-size="10" text-anchor="middle">(Nissl cisimcikleri)</text>
        <text x="273" y="186" fill="#fcd34d" text-anchor="middle">Miyelin Kılıf</text>
        <text x="273" y="200" fill="#94a3b8" font-size="10" text-anchor="middle">(Schwann Hücresi)</text>
        <text x="321" y="72" fill="#6ee7b7" text-anchor="middle">Atlamalı İletim</text>
        <text x="415" y="186" fill="#f87171" text-anchor="middle">Ranvier Boğumu</text>
        <text x="415" y="200" fill="#94a3b8" font-size="10" text-anchor="middle">(Na⁺/K⁺ geçişi)</text>
        <text x="688" y="142" fill="#fdba74">Akson Ucu</text>
        <text x="688" y="158" fill="#94a3b8" font-size="10">(Sinaptik Yumru)</text>
      </g>
      <!-- Impulse Direction Banner -->
      <rect x="240" y="216" width="340" height="24" rx="12" fill="#065f46" stroke="#10b981"/>
      <text x="410" y="232" fill="#a7f3d0" font-size="11.5" font-weight="800" text-anchor="middle">İMPULS YÖNÜ: Dendrit → Hücre Gövdesi → Akson →</text>

      <!-- Bottom Left: Action Potential Graph -->
      <rect x="24" y="258" width="388" height="184" rx="12" fill="#111827" stroke="#334155"/>
      <text x="218" y="280" fill="#f8fafc" font-size="12.5" font-weight="700" text-anchor="middle">AKSİYON POTANSİYELİ (POLARİZASYON GRAFİĞİ)</text>
      <line x1="65" y1="408" x2="390" y2="408" stroke="#64748b" stroke-width="1.5"/>
      <line x1="65" y1="292" x2="65" y2="408" stroke="#64748b" stroke-width="1.5"/>
      <line x1="65" y1="378" x2="385" y2="378" stroke="#475569" stroke-dasharray="4,4"/>
      <text x="38" y="382" fill="#94a3b8" font-size="10">-70mV</text>
      <text x="36" y="310" fill="#f87171" font-size="10">+40mV</text>
      <!-- Curve -->
      <path d="M68,378 L125,378 L175,305 L235,394 L290,378 L375,378" fill="none" stroke="#38bdf8" stroke-width="3.2" stroke-linejoin="round"/>
      <text x="95" y="368" fill="#cbd5e1" font-size="10" text-anchor="middle">Polarizasyon</text>
      <text x="95" y="395" fill="#94a3b8" font-size="9.5" text-anchor="middle">(Dış +, İç −)</text>
      <text x="150" y="336" fill="#f87171" font-size="10.5" font-weight="700" text-anchor="end">Depolarizasyon</text>
      <text x="148" y="349" fill="#fca5a5" font-size="9.5" text-anchor="end">(Na⁺ içeri)</text>
      <text x="218" y="330" fill="#4ade80" font-size="10.5" font-weight="700">Repolarizasyon</text>
      <text x="218" y="343" fill="#86efac" font-size="9.5">(K⁺ dışarı)</text>
      <text x="328" y="366" fill="#fde047" font-size="10" text-anchor="middle">Na⁺/K⁺ Pompası (ATP)</text>

      <!-- Bottom Right: Chemical Synapse -->
      <rect x="428" y="258" width="388" height="184" rx="12" fill="#111827" stroke="#334155"/>
      <text x="622" y="280" fill="#f8fafc" font-size="12.5" font-weight="700" text-anchor="middle">KİMYASAL SİNAPS (EKZOSİTOZ + DİFÜZYON)</text>
      <!-- Presynaptic bulb -->
      <path d="M510,292 L585,292 Q605,335 550,350 Q495,335 510,292 Z" fill="#9a3412" stroke="#fb923c" stroke-width="2.2"/>
      <circle cx="534" cy="316" r="8" fill="#fde047" stroke="#fff"/><circle cx="562" cy="318" r="8" fill="#fde047" stroke="#fff"/>
      <circle cx="548" cy="336" r="7" fill="#fde047"/>
      <!-- Neurotransmitter dots in cleft -->
      <g fill="#facc15"><circle cx="532" cy="364" r="3"/><circle cx="548" cy="368" r="3"/><circle cx="564" cy="362" r="3"/><circle cx="540" cy="376" r="3"/><circle cx="558" cy="374" r="3"/></g>
      <!-- Postsynaptic dendrite -->
      <path d="M485,392 Q548,376 615,392 L615,432 L485,432 Z" fill="#1e3a8a" stroke="#60a5fa" stroke-width="2.2"/>
      <rect x="524" y="381" width="12" height="12" rx="2" fill="#34d399"/><rect x="556" y="381" width="12" height="12" rx="2" fill="#34d399"/>
      <!-- Synapse Steps -->
      <g font-size="10.8" fill="#e2e8f0">
        <text x="624" y="308" fill="#fdba74" font-weight="700">1. Ca²⁺ akson ucuna girer</text>
        <text x="624" y="330" fill="#fde047" font-weight="700">2. Nörotransmitter (Ekzositoz)</text>
        <text x="624" y="346" fill="#94a3b8" font-size="10">(Asetilkolin, Dopamin, Adrenalin)</text>
        <text x="624" y="368" fill="#6ee7b7" font-weight="700">3. Difüzyon → Reseptöre bağlanır</text>
        <text x="624" y="392" fill="#93c5fd" font-weight="700">4. Seçici Direnç (Durdurucu/Kolay.)</text>
        <text x="624" y="414" fill="#f87171" font-size="10">Sinapsta iletim aksona göre YAVAŞTIR!</text>
      </g>
    </svg>`
  },

  bio_brain: {
    title: "İnsan Beyni ve Merkezi Sinir Sistemi Bölümleri",
    caption: "Ön Beyin (Uç Beyin + Talamus + Hipotalamus), Orta Beyin (görme/işitme refleksi, kas tonusu) ve Arka Beyin (Beyincik + Pons + Omurilik Soğanı). Omurilik refleks ve iletim merkezidir.",
    svg: `<svg viewBox="0 0 840 430" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
      <rect width="840" height="430" rx="16" fill="#0b1220"/>
      <text x="420" y="28" fill="#f8fafc" font-size="15" font-weight="700" text-anchor="middle">MERKEZİ SİNİR SİSTEMİ — BEYİN KESİTİ VE GÖREV HARİTASI</text>

      <!-- Cerebrum (Uç Beyin) Lobes -->
      <path d="M250,210 C225,140 275,70 365,68 C450,66 530,100 545,175 C555,220 520,255 470,258 C445,225 400,212 355,224 C315,234 275,244 250,210 Z" fill="#312e81" stroke="#818cf8" stroke-width="3.5"/>
      <!-- Lobe dividers -->
      <path d="M365,70 Q360,135 375,180" fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="5,4"/>
      <path d="M472,96 Q455,155 470,220" fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="5,4"/>
      <path d="M330,175 Q410,165 470,192" fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="5,4"/>
      <!-- Lobe labels -->
      <text x="305" y="132" fill="#c7d2fe" font-size="11.5" font-weight="700" text-anchor="middle">Frontal Lob</text>
      <text x="305" y="147" fill="#94a3b8" font-size="9.5" text-anchor="middle">İstemli hareket, karar</text>
      <text x="418" y="122" fill="#c7d2fe" font-size="11.5" font-weight="700" text-anchor="middle">Parietal Lob</text>
      <text x="418" y="137" fill="#94a3b8" font-size="9.5" text-anchor="middle">Dokunma, tat</text>
      <text x="506" y="176" fill="#c7d2fe" font-size="11.5" font-weight="700" text-anchor="middle">Oksipital</text>
      <text x="506" y="191" fill="#94a3b8" font-size="9.5" text-anchor="middle">Görme</text>
      <text x="398" y="198" fill="#c7d2fe" font-size="11" font-weight="700" text-anchor="middle">Temporal (İşitme/Hafıza)</text>

      <!-- Thalamus & Hypothalamus -->
      <ellipse cx="395" cy="232" rx="34" ry="15" fill="#0d9488" stroke="#5eead4" stroke-width="2"/>
      <text x="395" y="236" fill="#fff" font-size="10" font-weight="800" text-anchor="middle">Talamus</text>
      <ellipse cx="362" cy="254" rx="22" ry="12" fill="#d97706" stroke="#fde047" stroke-width="2"/>
      <circle cx="348" cy="276" r="10" fill="#ec4899" stroke="#fbcfe8" stroke-width="2"/>
      <line x1="355" y1="264" x2="350" y2="268" stroke="#fbcfe8" stroke-width="2"/>

      <!-- Midbrain (Orta Beyin) -->
      <rect x="385" y="252" width="32" height="24" rx="6" fill="#0284c7" stroke="#7dd3fc" stroke-width="2"/>
      <!-- Pons -->
      <ellipse cx="395" cy="296" rx="26" ry="20" fill="#7c3aed" stroke="#c4b5fd" stroke-width="2"/>
      <text x="395" y="300" fill="#fff" font-size="10" font-weight="800" text-anchor="middle">Pons</text>
      <!-- Medulla Oblongata (Omurilik Soğanı) -->
      <path d="M380,315 L414,315 L408,365 L388,365 Z" fill="#dc2626" stroke="#fca5a5" stroke-width="2"/>
      <!-- Spinal Cord (Omurilik) -->
      <rect x="389" y="365" width="18" height="48" rx="4" fill="#f59e0b" stroke="#fde68a" stroke-width="2"/>
      <!-- Cerebellum (Beyincik) -->
      <ellipse cx="472" cy="298" rx="46" ry="34" fill="#059669" stroke="#6ee7b7" stroke-width="2.5"/>
      <path d="M445,298 Q465,280 495,292 M450,312 Q475,298 505,308 M468,274 L472,322" fill="none" stroke="#a7f3d0" stroke-width="1.8"/>
      <text x="472" y="302" fill="#ecfdf5" font-size="11.5" font-weight="800" text-anchor="middle">Beyincik</text>

      <!-- Left Callouts -->
      <g font-size="11">
        <rect x="20" y="64" width="205" height="68" rx="8" fill="#1e293b" stroke="#818cf8"/>
        <text x="30" y="83" fill="#a5b4fc" font-weight="800">UÇ BEYİN (Beyin Kabuğu)</text>
        <text x="30" y="100" fill="#cbd5e1">• Bilinç, hafıza, öğrenme, zekâ</text>
        <text x="30" y="116" fill="#cbd5e1">• 5 duyu değerlendirme, istemli iş</text>

        <rect x="20" y="150" width="205" height="62" rx="8" fill="#1e293b" stroke="#5eead4"/>
        <text x="30" y="169" fill="#5eead4" font-weight="800">TALAMUS (Koku HARİÇ!)</text>
        <text x="30" y="186" fill="#cbd5e1">• Duyuları sınıflandırıp uç beyne</text>
        <text x="30" y="201" fill="#cbd5e1">  iletir. Koku doğrudan uç beyne!</text>
        <line x1="225" y1="196" x2="364" y2="230" stroke="#5eead4" stroke-width="1.3"/>

        <rect x="20" y="232" width="205" height="72" rx="8" fill="#1e293b" stroke="#fbbf24"/>
        <text x="30" y="251" fill="#fcd34d" font-weight="800">HİPOTALAMUS &amp; HİPOFİZ</text>
        <text x="30" y="268" fill="#cbd5e1">• Homeostazi: Vücut ısısı, su,</text>
        <text x="30" y="283" fill="#cbd5e1">  açlık-susuzluk, biyolojik saat</text>
        <text x="30" y="298" fill="#f9a8d4">• Hipofiz bezini (endokrin) yönetir</text>
        <line x1="225" y1="262" x2="340" y2="255" stroke="#fbbf24" stroke-width="1.3"/>

        <rect x="20" y="324" width="205" height="78" rx="8" fill="#1e293b" stroke="#f87171"/>
        <text x="30" y="343" fill="#fca5a5" font-weight="800">OMURİLİK SOĞANI (Hayat Düğ.)</text>
        <text x="30" y="360" fill="#cbd5e1">• Solunum, dolaşım, boşaltım,</text>
        <text x="30" y="375" fill="#cbd5e1">  yutma, öksürme, hapşırma</text>
        <text x="30" y="391" fill="#fde047">• Beyinden gelen sinirler ÇAPRAZ!</text>
        <line x1="225" y1="354" x2="383" y2="342" stroke="#f87171" stroke-width="1.3"/>
      </g>

      <!-- Right Callouts -->
      <g font-size="11">
        <rect x="572" y="70" width="244" height="68" rx="8" fill="#1e293b" stroke="#38bdf8"/>
        <text x="582" y="89" fill="#7dd3fc" font-weight="800">ORTA BEYİN</text>
        <text x="582" y="106" fill="#cbd5e1">• Görme refleksi (göz bebeği büyüme)</text>
        <text x="582" y="122" fill="#cbd5e1">• İşitme refleksi + Kas tonusu &amp; duruş</text>
        <line x1="572" y1="114" x2="417" y2="262" stroke="#38bdf8" stroke-width="1.3"/>

        <rect x="572" y="156" width="244" height="66" rx="8" fill="#1e293b" stroke="#c4b5fd"/>
        <text x="582" y="175" fill="#ddd6fe" font-weight="800">PONS (Varol Köprüsü — Memeliler)</text>
        <text x="582" y="192" fill="#cbd5e1">• Beyincik yarım kürelerini bağlar</text>
        <text x="582" y="208" fill="#cbd5e1">• Omurilik soğanıyla solunumu düzenler</text>
        <line x1="572" y1="196" x2="420" y2="292" stroke="#c4b5fd" stroke-width="1.3"/>

        <rect x="572" y="242" width="244" height="68" rx="8" fill="#1e293b" stroke="#34d399"/>
        <text x="582" y="261" fill="#6ee7b7" font-weight="800">BEYİNCİK (Hayat Ağacı)</text>
        <text x="582" y="278" fill="#cbd5e1">• Kas koordinasyonu ve DENGE</text>
        <text x="582" y="294" fill="#cbd5e1">• İç kulak (yarım daire) + gözle çalışır</text>
        <line x1="572" y1="280" x2="518" y2="296" stroke="#34d399" stroke-width="1.3"/>

        <rect x="572" y="328" width="244" height="74" rx="8" fill="#1e293b" stroke="#fbbf24"/>
        <text x="582" y="347" fill="#fde047" font-weight="800">OMURİLİK (Dışta Ak, İçte Boz)</text>
        <text x="582" y="364" fill="#cbd5e1">• Doğuştan &amp; alışkanlık refleksleri</text>
        <text x="582" y="380" fill="#cbd5e1">• Duyu nöronu ARKA kökten girer,</text>
        <text x="582" y="395" fill="#cbd5e1">  motor nöron ÖN kökten çıkar!</text>
        <line x1="572" y1="376" x2="407" y2="386" stroke="#fbbf24" stroke-width="1.3"/>
      </g>
    </svg>`
  },

  bio_eye_ear: {
    title: "Duyu Organları: Göz ve Kulak Anatomisi",
    caption: "Gözde görüntü sarı benekte (ters) oluşur; ışığın ilk kırıldığı yer kornea, ikinci kırıldığı yer göz merceğidir. Kulakta işitme salyangozdaki Korti organında, denge ise yarım daire kanalları ve tulumcuk-kesecikte sağlanır.",
    svg: `<svg viewBox="0 0 840 440" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
      <rect width="840" height="440" rx="16" fill="#0b1220"/>
      <text x="210" y="28" fill="#7dd3fc" font-size="14.5" font-weight="800" text-anchor="middle">GÖZ ANATOMİSİ (YATAY KESİT)</text>
      <text x="630" y="28" fill="#fcd34d" font-size="14.5" font-weight="800" text-anchor="middle">KULAK ANATOMİSİ (İŞİTME &amp; DENGE)</text>
      <line x1="420" y1="40" x2="420" y2="420" stroke="#334155" stroke-width="2" stroke-dasharray="5,5"/>

      <!-- LEFT: EYE -->
      <!-- Sclera (Sert Tabaka) -->
      <circle cx="230" cy="205" r="112" fill="#1e293b" stroke="#e2e8f0" stroke-width="6"/>
      <!-- Choroid (Damar Tabaka) -->
      <circle cx="230" cy="205" r="103" fill="#0f172a" stroke="#ef4444" stroke-width="4"/>
      <!-- Retina (Ağ Tabaka) -->
      <path d="M168,125 A95,95 0 1,1 168,285" fill="none" stroke="#facc15" stroke-width="4"/>
      <!-- Cornea bulge -->
      <path d="M135,148 Q95,205 135,262" fill="#0284c7" fill-opacity="0.3" stroke="#38bdf8" stroke-width="4"/>
      <!-- Iris -->
      <line x1="138" y1="152" x2="144" y2="186" stroke="#10b981" stroke-width="7" stroke-linecap="round"/>
      <line x1="138" y1="258" x2="144" y2="224" stroke="#10b981" stroke-width="7" stroke-linecap="round"/>
      <!-- Lens (Göz Merceği) -->
      <ellipse cx="162" cy="205" rx="13" ry="34" fill="#bae6fd" fill-opacity="0.7" stroke="#7dd3fc" stroke-width="2.5"/>
      <!-- Light rays focusing on yellow spot -->
      <line x1="55" y1="184" x2="162" y2="184" stroke="#fde047" stroke-width="1.8" stroke-dasharray="4,3"/>
      <line x1="55" y1="226" x2="162" y2="226" stroke="#fde047" stroke-width="1.8" stroke-dasharray="4,3"/>
      <line x1="162" y1="184" x2="324" y2="205" stroke="#fde047" stroke-width="1.8"/>
      <line x1="162" y1="226" x2="324" y2="205" stroke="#fde047" stroke-width="1.8"/>
      <!-- Yellow spot (Sarı Benek) & Optic Nerve (Kör Nokta) -->
      <circle cx="324" cy="205" r="7" fill="#facc15" stroke="#fff" stroke-width="1.5"/>
      <path d="M322,238 L372,256 L366,278 L314,256 Z" fill="#f59e0b" stroke="#fde68a" stroke-width="2"/>
      <!-- Eye Labels -->
      <g font-size="11" font-weight="600">
        <text x="48" y="138" fill="#38bdf8">Kornea (1. Kırılma)</text><line x1="108" y1="142" x2="118" y2="168" stroke="#38bdf8"/>
        <text x="36" y="280" fill="#34d399">İris &amp; Göz Bebeği</text><line x1="126" y1="274" x2="142" y2="245" stroke="#34d399"/>
        <text x="162" y="76" fill="#7dd3fc" text-anchor="middle">Mercek (2. Kırılma)</text><line x1="162" y1="82" x2="162" y2="170" stroke="#7dd3fc"/>
        <text x="235" y="208" fill="#94a3b8" text-anchor="middle" font-size="10.5">Camsı Cisim</text>
        <text x="315" y="84" fill="#e2e8f0">Sert / Damar /</text><text x="315" y="98" fill="#fde047">Ağ (Retina)</text>
        <text x="338" y="198" fill="#fde047">Sarı Benek</text><text x="338" y="211" fill="#94a3b8" font-size="9.5">(Çubuk+Koni)</text>
        <text x="335" y="294" fill="#fdba74">Kör Nokta &amp;</text><text x="335" y="307" fill="#fdba74">Optik Sinir</text>
      </g>
      <!-- Eye Defects Box -->
      <rect x="20" y="334" width="382" height="88" rx="10" fill="#1e293b" stroke="#334155"/>
      <text x="32" y="354" fill="#93c5fd" font-size="11.5" font-weight="700">Göz Kusurları Hap Özet:</text>
      <text x="32" y="372" fill="#cbd5e1" font-size="11">• <tspan fill="#f87171" font-weight="700">Miyop:</tspan> Uzağı göremez, görüntü retinanın ÖNÜNE → Kalın kenarlı mercek</text>
      <text x="32" y="390" fill="#cbd5e1" font-size="11">• <tspan fill="#4ade80" font-weight="700">Hipermetrop:</tspan> Yakını göremez, retinanın ARKASINA → İnce kenarlı</text>
      <text x="32" y="408" fill="#cbd5e1" font-size="11">• <tspan fill="#fcd34d" font-weight="700">Astigmat:</tspan> Kornea/mercek pürüzlü (bulanık) → Silindirik mercek</text>

      <!-- RIGHT: EAR -->
      <!-- Outer ear canal -->
      <path d="M446,162 Q435,205 446,248" fill="none" stroke="#fdba74" stroke-width="5" stroke-linecap="round"/>
      <path d="M446,186 L546,186 M446,218 L546,218" stroke="#f59e0b" stroke-width="3"/>
      <text x="496" y="206" fill="#fed7aa" font-size="10.5" text-anchor="middle">Kulak Yolu</text>
      <!-- Eardrum (Kulak Zarı) -->
      <ellipse cx="550" cy="202" rx="6" ry="22" fill="#f472b6" stroke="#fbcfe8" stroke-width="2"/>
      <!-- Ossicles (Çekiç-Örs-Üzengi) -->
      <path d="M556,196 L584,180 L612,194 L636,194" fill="none" stroke="#e2e8f0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="584" cy="180" r="5" fill="#cbd5e1"/><circle cx="612" cy="194" r="5" fill="#cbd5e1"/>
      <!-- Eustachian tube (Östaki) -->
      <path d="M582,226 L562,298 M598,226 L580,298" stroke="#94a3b8" stroke-width="2.5"/>
      <!-- Semicircular Canals (Yarım Daire Kanalları - Denge) -->
      <path d="M645,168 C630,118 682,102 686,158" fill="none" stroke="#34d399" stroke-width="7" stroke-linecap="round"/>
      <path d="M668,162 C676,115 724,126 704,174" fill="none" stroke="#10b981" stroke-width="6" stroke-linecap="round"/>
      <!-- Vestibule (Tulumcuk & Kesecik) -->
      <circle cx="668" cy="190" r="18" fill="#065f46" stroke="#6ee7b7" stroke-width="2.5"/>
      <!-- Cochlea (Salyangoz) -->
      <path d="M686,192 C735,176 765,205 752,240 C742,268 704,268 696,244 C690,226 710,210 726,220 C736,227 732,242 720,242" fill="none" stroke="#38bdf8" stroke-width="11" stroke-linecap="round"/>
      <path d="M686,192 C735,176 765,205 752,240 C742,268 704,268 696,244 C690,226 710,210 726,220" fill="none" stroke="#0c4a6e" stroke-width="4" stroke-linecap="round"/>
      <!-- Labels Ear -->
      <g font-size="11" font-weight="600">
        <text x="550" y="156" fill="#f9a8d4" text-anchor="middle">Kulak Zarı</text>
        <text x="598" y="138" fill="#f8fafc" text-anchor="middle">Çekiç-Örs-Üzengi</text>
        <text x="598" y="152" fill="#94a3b8" font-size="9.5" text-anchor="middle">(Titreşimi 20× artırır)</text>
        <text x="700" y="96" fill="#6ee7b7" text-anchor="middle">Yarım Daire Kanalları</text>
        <text x="700" y="110" fill="#a7f3d0" font-size="9.5" text-anchor="middle">(Dönme / Dinamik Denge)</text>
        <text x="772" y="220" fill="#7dd3fc">Salyangoz</text>
        <text x="772" y="234" fill="#bae6fd" font-size="9.5">(Korti Organı)</text>
        <text x="520" y="314" fill="#cbd5e1">Östaki Borusu</text>
        <text x="520" y="326" fill="#94a3b8" font-size="9.5">(Basınç dengesi)</text>
      </g>
      <!-- Ear Summary Box -->
      <rect x="438" y="334" width="382" height="88" rx="10" fill="#1e293b" stroke="#334155"/>
      <text x="450" y="354" fill="#fcd34d" font-size="11.5" font-weight="700">İşitme Yolu Sırası (ÖSYM Klasik!):</text>
      <text x="450" y="372" fill="#cbd5e1" font-size="10.8">Kulak kepçesi → Kulak yolu → Kulak zarı → Çekiç-Örs-Üzengi →</text>
      <text x="450" y="389" fill="#cbd5e1" font-size="10.8">Oval pencere → Vestibular kanal → Timpanik kanal → Korti organı</text>
      <text x="450" y="408" fill="#6ee7b7" font-size="10.8">• Tulumcuk + Kesecik (Otolit taşları): Yerçekimi / Statik denge!</text>
    </svg>`
  }
});
