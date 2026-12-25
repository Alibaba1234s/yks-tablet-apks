window.YKS_DIAGRAMS = window.YKS_DIAGRAMS || {};

Object.assign(window.YKS_DIAGRAMS, {
  bio_endocrine: {
    title: "Endokrin Sistem Bezleri & Negatif Geri Bildirim (Feedback) Mekanizması",
    caption: "Hipotalamus salgılatıcı faktör (RF) ile hipofizi yönetir. Kandaki hormon (ör. tiroksin) yükselince hipofiz ve hipotalamus baskılanır (negatif geri bildirim) — böylece homeostazi korunur.",
    svg: `<svg viewBox="0 0 840 430" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
      <rect width="840" height="430" rx="16" fill="#0b1220"/>
      <text x="420" y="28" fill="#f8fafc" font-size="15" font-weight="700" text-anchor="middle">ENDOKRİN SİSTEM HARİTASI VE NEGATİF GERİ BİLDİRİM</text>

      <!-- Left: Negative Feedback Loop -->
      <rect x="24" y="48" width="340" height="360" rx="14" fill="#111827" stroke="#6366f1" stroke-width="1.8"/>
      <text x="194" y="72" fill="#a5b4fc" font-size="13" font-weight="800" text-anchor="middle">NEGATİF GERİ BİLDİRİM ÖRNEĞİ</text>

      <rect x="84" y="88" width="220" height="44" rx="10" fill="#92400e" stroke="#fbbf24" stroke-width="2"/>
      <text x="194" y="108" fill="#fef3c7" font-size="12.5" font-weight="800" text-anchor="middle">HİPOTALAMUS</text>
      <text x="194" y="123" fill="#fde68a" font-size="10.5" text-anchor="middle">TRH (Salgılatıcı Faktör)</text>

      <line x1="194" y1="132" x2="194" y2="162" stroke="#34d399" stroke-width="3"/>
      <polygon points="187,158 201,158 194,170" fill="#34d399"/>
      <text x="206" y="152" fill="#6ee7b7" font-size="10.5" font-weight="700">Uyarır (+)</text>

      <rect x="84" y="172" width="220" height="48" rx="10" fill="#701a75" stroke="#e879f9" stroke-width="2"/>
      <text x="194" y="193" fill="#fae8ff" font-size="12.5" font-weight="800" text-anchor="middle">HİPOFİZ BEZİ (Ön Lob)</text>
      <text x="194" y="210" fill="#f0abfc" font-size="10.5" text-anchor="middle">TSH · ACTH · FSH · LH · STH · Prolaktin</text>

      <line x1="194" y1="220" x2="194" y2="254" stroke="#34d399" stroke-width="3"/>
      <polygon points="187,250 201,250 194,262" fill="#34d399"/>
      <text x="206" y="242" fill="#6ee7b7" font-size="10.5" font-weight="700">TSH ile uyarır (+)</text>

      <rect x="84" y="264" width="220" height="48" rx="10" fill="#065f46" stroke="#34d399" stroke-width="2"/>
      <text x="194" y="285" fill="#ecfdf5" font-size="12.5" font-weight="800" text-anchor="middle">TİROİD BEZİ</text>
      <text x="194" y="302" fill="#a7f3d0" font-size="10.5" text-anchor="middle">Tiroksin (Metabolizma) + Kalsitonin</text>

      <!-- Negative feedback curved red arrow -->
      <path d="M84,288 C36,288 36,110 82,110" fill="none" stroke="#f87171" stroke-width="3" stroke-dasharray="6,3"/>
      <polygon points="78,103 78,117 90,110" fill="#f87171"/>
      <path d="M46,196 L82,196" fill="none" stroke="#f87171" stroke-width="2.5" stroke-dasharray="5,3"/>
      <polygon points="78,190 78,202 88,196" fill="#f87171"/>
      <text x="58" y="236" fill="#fca5a5" font-size="10.5" font-weight="800" transform="rotate(-90 58 236)" text-anchor="middle">Tiroksin Artınca Baskılar (−)</text>

      <rect x="40" y="328" width="308" height="66" rx="8" fill="#1e293b" stroke="#475569"/>
      <text x="52" y="348" fill="#fde047" font-size="11" font-weight="700">Hipofiz Arka Lobu (ÜRETMEZ, DEPOLAR!):</text>
      <text x="52" y="366" fill="#cbd5e1" font-size="10.5">• ADH (Vazopressin): Böbrekte su geri emilimi</text>
      <text x="52" y="382" fill="#cbd5e1" font-size="10.5">• Oksitosin: Doğum kasılması + süt salgısı</text>

      <!-- Right: Major Glands Antagonist Pairs -->
      <rect x="384" y="48" width="432" height="360" rx="14" fill="#111827" stroke="#10b981" stroke-width="1.8"/>
      <text x="600" y="72" fill="#6ee7b7" font-size="13" font-weight="800" text-anchor="middle">ÖSYM'NİN EN ÇOK SORDUĞU ZIT (ANTAGONİST) HORMONLAR</text>

      <!-- Pair 1: Blood Glucose -->
      <rect x="404" y="90" width="392" height="86" rx="10" fill="#1e293b" stroke="#38bdf8"/>
      <text x="418" y="110" fill="#7dd3fc" font-size="12" font-weight="800">1. KAN ŞEKERİ DENGESİ (Pankreas — Karma Bez)</text>
      <text x="418" y="130" fill="#4ade80" font-size="11.2" font-weight="700">• İnsülin (Beta h.):</text>
      <text x="540" y="130" fill="#cbd5e1" font-size="11">Kan şekerini DÜŞÜRÜR (Glikoz → Glikojen)</text>
      <text x="418" y="150" fill="#f87171" font-size="11.2" font-weight="700">• Glukagon (Alfa h.):</text>
      <text x="540" y="150" fill="#cbd5e1" font-size="11">Kan şekerini ARTIRIR (Glikojen → Glikoz)</text>
      <text x="418" y="167" fill="#94a3b8" font-size="10">Not: Adrenalin ve Kortizol de stres anında kan şekerini yükseltir.</text>

      <!-- Pair 2: Blood Calcium -->
      <rect x="404" y="190" width="392" height="80" rx="10" fill="#1e293b" stroke="#fbbf24"/>
      <text x="418" y="210" fill="#fde047" font-size="12" font-weight="800">2. KAN KALSİYUM (Ca²⁺) DENGESİ</text>
      <text x="418" y="231" fill="#4ade80" font-size="11.2" font-weight="700">• Kalsitonin (Tiroid):</text>
      <text x="546" y="231" fill="#cbd5e1" font-size="11">Kandan kemiğe Ca²⁺ geçirir (Kan Ca²⁺ ↓)</text>
      <text x="418" y="252" fill="#f87171" font-size="11.2" font-weight="700">• Parathormon (Parat.):</text>
      <text x="546" y="252" fill="#cbd5e1" font-size="11">Kemikten kana Ca²⁺ geçirir (Kan Ca²⁺ ↑)</text>

      <!-- Pair 3: Adrenal Gland -->
      <rect x="404" y="284" width="392" height="108" rx="10" fill="#1e293b" stroke="#f472b6"/>
      <text x="418" y="304" fill="#f9a8d4" font-size="12" font-weight="800">3. BÖBREK ÜSTÜ BEZİ (Adrenal Korteks &amp; Öz)</text>
      <text x="418" y="324" fill="#cbd5e1" font-size="11"><tspan fill="#c084fc" font-weight="700">Kabuk (ACTH uyarır):</tspan> Kortizol (protein/yağ→glikoz, bağışıklık baskılar)</text>
      <text x="418" y="342" fill="#cbd5e1" font-size="11">ve Aldosteron (böbrekten Na⁺ ve Cl⁻ geri emer, K⁺ atar).</text>
      <text x="418" y="362" fill="#cbd5e1" font-size="11"><tspan fill="#fb923c" font-weight="700">Öz (Sinirsel uyarım):</tspan> Adrenalin &amp; Noradrenalin (kalp hızı ↑, göz bebeği ↑,</text>
      <text x="418" y="379" fill="#cbd5e1" font-size="11">bronşlar genişler, sindirim yavaşlar — "Savaş ya da Kaç").</text>
    </svg>`
  },

  bio_heart: {
    title: "İnsan Kalbi Anatomisi ve Büyük / Küçük Kan Dolaşımı",
    caption: "Kalbin SAĞ tarafında kirli (CO₂'ce zengin — mavi), SOL tarafında temiz (O₂'ce zengin — kırmızı) kan bulunur. Sol karıncık duvarı tüm vücuda kan pompaladığı için en kalındır.",
    svg: `<svg viewBox="0 0 840 460" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
      <rect width="840" height="460" rx="16" fill="#0b1220"/>
      <text x="420" y="28" fill="#f8fafc" font-size="15" font-weight="700" text-anchor="middle">KALP ANATOMİSİ, KAPAKÇIKLAR VE KAN DOLAŞIMI</text>

      <!-- Vessels Top -->
      <!-- Superior Vena Cava -->
      <rect x="298" y="64" width="32" height="72" rx="8" fill="#1d4ed8" stroke="#60a5fa" stroke-width="2.5"/>
      <!-- Pulmonary Artery (goes up from right ventricle) -->
      <path d="M366,195 L366,95 Q366,76 320,76 M366,95 Q366,76 465,76" fill="none" stroke="#2563eb" stroke-width="18" stroke-linecap="round"/>
      <path d="M366,195 L366,95 Q366,76 320,76 M366,95 Q366,76 465,76" fill="none" stroke="#60a5fa" stroke-width="2" stroke-dasharray="6,5"/>
      <!-- Aorta Arch -->
      <path d="M432,195 L432,88 C432,50 508,50 508,95 L508,145" fill="none" stroke="#dc2626" stroke-width="22" stroke-linecap="round"/>
      <path d="M432,195 L432,88 C432,50 508,50 508,95 L508,145" fill="none" stroke="#fca5a5" stroke-width="2" stroke-dasharray="6,5"/>
      <!-- Pulmonary Veins entering Left Atrium -->
      <rect x="506" y="156" width="54" height="18" rx="6" fill="#ef4444" stroke="#fecaca" stroke-width="2"/>
      <rect x="506" y="182" width="54" height="18" rx="6" fill="#ef4444" stroke="#fecaca" stroke-width="2"/>
      <!-- Inferior Vena Cava -->
      <rect x="302" y="346" width="30" height="58" rx="8" fill="#1d4ed8" stroke="#60a5fa" stroke-width="2.5"/>

      <!-- Heart Outer Silhouette -->
      <path d="M286,192 C286,130 370,122 412,155 C454,122 536,130 536,196 C536,296 456,374 412,396 C366,374 286,296 286,192 Z" fill="#1e293b" stroke="#94a3b8" stroke-width="3.5"/>

      <!-- 4 Chambers -->
      <!-- Right Atrium (Left side of drawing) -->
      <path d="M298,195 C298,148 362,142 398,168 L398,232 L298,232 Z" fill="#1e40af" stroke="#93c5fd" stroke-width="2"/>
      <!-- Right Ventricle -->
      <path d="M298,242 L398,242 L398,372 C352,348 304,296 298,242 Z" fill="#1d4ed8" stroke="#60a5fa" stroke-width="2"/>
      <!-- Left Atrium (Right side of drawing) -->
      <path d="M424,168 C460,142 522,148 522,195 L522,232 L424,232 Z" fill="#b91c1c" stroke="#fca5a5" stroke-width="2"/>
      <!-- Left Ventricle (thick myocardium wall!) -->
      <path d="M424,242 L516,242 C510,298 466,348 424,372 Z" fill="#dc2626" stroke="#fecaca" stroke-width="6"/>

      <!-- Septum -->
      <rect x="399" y="166" width="24" height="214" rx="10" fill="#475569"/>

      <!-- Valves -->
      <line x1="316" y1="237" x2="380" y2="237" stroke="#fde047" stroke-width="5" stroke-dasharray="12,5"/>
      <line x1="440" y1="237" x2="504" y2="237" stroke="#fde047" stroke-width="5" stroke-dasharray="14,6"/>
      <!-- SA & AV Nodes -->
      <circle cx="316" cy="172" r="7" fill="#4ade80" stroke="#fff" stroke-width="1.5"/>
      <circle cx="386" cy="222" r="6" fill="#facc15" stroke="#fff" stroke-width="1.5"/>

      <!-- Chamber Labels -->
      <text x="348" y="198" fill="#dbeafe" font-size="11.5" font-weight="800" text-anchor="middle">SAĞ KULAKÇIK</text>
      <text x="348" y="212" fill="#93c5fd" font-size="9.5" text-anchor="middle">(Kirli Kan)</text>
      <text x="350" y="294" fill="#dbeafe" font-size="11.5" font-weight="800" text-anchor="middle">SAĞ KARINCIK</text>
      <text x="472" y="198" fill="#fee2e2" font-size="11.5" font-weight="800" text-anchor="middle">SOL KULAKÇIK</text>
      <text x="472" y="212" fill="#fecaca" font-size="9.5" text-anchor="middle">(Temiz Kan)</text>
      <text x="468" y="294" fill="#fee2e2" font-size="11.5" font-weight="800" text-anchor="middle">SOL KARINCIK</text>
      <text x="468" y="310" fill="#fde047" font-size="9.5" font-weight="700" text-anchor="middle">(En Kalın Kas!)</text>

      <!-- Callouts Left -->
      <g font-size="11">
        <rect x="18" y="58" width="240" height="86" rx="10" fill="#172554" stroke="#3b82f6"/>
        <text x="30" y="78" fill="#93c5fd" font-weight="800">KÜÇÜK DOLAŞIM (Kalp ↔ Akciğer)</text>
        <text x="30" y="96" fill="#cbd5e1">Sağ Karıncık → Akciğer Atardamarı (Kirli!)</text>
        <text x="30" y="113" fill="#cbd5e1">→ Akciğer (O₂ alır) → Akciğer Toplardamarı</text>
        <text x="30" y="130" fill="#fecaca" font-weight="700">(Temiz!) → Sol Kulakçık</text>

        <text x="30" y="176" fill="#4ade80" font-weight="700">SA Düğümü (Kalp Pili)</text>
        <line x1="168" y1="172" x2="308" y2="172" stroke="#4ade80" stroke-width="1.3"/>

        <text x="30" y="241" fill="#fde047" font-weight="700">Triküspit (3'lü Kapakçık)</text>
        <line x1="184" y1="237" x2="314" y2="237" stroke="#fde047" stroke-width="1.3"/>

        <rect x="18" y="338" width="248" height="102" rx="10" fill="#1e293b" stroke="#475569"/>
        <text x="30" y="358" fill="#fde047" font-weight="800">KALP İLETİM SIRASI (ÖSYM!):</text>
        <text x="30" y="378" fill="#cbd5e1">1. SA Düğümü (Kulakçıklar kasılır)</text>
        <text x="30" y="396" fill="#cbd5e1">2. AV Düğümü → His Demetleri</text>
        <text x="30" y="414" fill="#cbd5e1">3. Purkinje Lifleri (Karıncıklar kasılır)</text>
        <text x="30" y="431" fill="#94a3b8" font-size="10">Kalp kası miyokard koroner damarla beslenir!</text>
      </g>

      <!-- Callouts Right -->
      <g font-size="11">
        <rect x="576" y="58" width="246" height="86" rx="10" fill="#450a0a" stroke="#ef4444"/>
        <text x="588" y="78" fill="#fca5a5" font-weight="800">BÜYÜK DOLAŞIM (Kalp ↔ Vücut)</text>
        <text x="588" y="96" fill="#cbd5e1">Sol Karıncık → AORT (Temiz) →</text>
        <text x="588" y="113" fill="#cbd5e1">Organlar (O₂ verir, CO₂ alır) →</text>
        <text x="588" y="130" fill="#93c5fd" font-weight="700">Alt/Üst Ana Toplardamar → Sağ Kulakçık</text>

        <text x="580" y="182" fill="#fca5a5" font-weight="700">Akciğer Toplardamarları (Temiz)</text>
        <text x="580" y="241" fill="#fde047" font-weight="700">Biküspit / Mitral (2'li Kapakçık)</text>
        <line x1="574" y1="237" x2="506" y2="237" stroke="#fde047" stroke-width="1.3"/>

        <rect x="576" y="338" width="246" height="102" rx="10" fill="#1e293b" stroke="#475569"/>
        <text x="588" y="358" fill="#7dd3fc" font-weight="800">STARLİNG HİPOTEZİ (Kılcal Damar):</text>
        <text x="588" y="378" fill="#cbd5e1">• Atardamar ucu: Kan Basıncı (32) &gt; Ozmotik (25)</text>
        <text x="588" y="394" fill="#4ade80">  → Besin &amp; O₂ doku sıvısına geçer (Süzülme)</text>
        <text x="588" y="412" fill="#cbd5e1">• Toplardamar ucu: Ozmotik (25) &gt; Basınç (15)</text>
        <text x="588" y="428" fill="#93c5fd">  → CO₂ &amp; atıklar kana geri emilir!</text>
      </g>
    </svg>`
  },

  bio_nephron: {
    title: "Nefron Anatomisi ve İdrar Oluşumunun 3 Aşaması",
    caption: "1) Süzülme (Glomerulus → Bowman, pasif/ATP harcanmaz), 2) Geri Emilim (Proksimal/Henle/Distal/Toplama, aktif+pasif), 3) Salgılama (Kılcal → Distal/Proksimal, aktif/ATP harcanır).",
    svg: `<svg viewBox="0 0 840 440" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
      <rect width="840" height="440" rx="16" fill="#0b1220"/>
      <text x="420" y="28" fill="#f8fafc" font-size="15" font-weight="700" text-anchor="middle">NEFRON ANATOMİSİ — SÜZÜLME, GERİ EMİLİM VE SALGILAMA</text>

      <!-- Cortex / Medulla divider -->
      <rect x="20" y="46" width="800" height="196" fill="#1e293b" fill-opacity="0.35"/>
      <rect x="20" y="242" width="800" height="148" fill="#451a03" fill-opacity="0.25"/>
      <line x1="20" y1="242" x2="820" y2="242" stroke="#64748b" stroke-width="1.5" stroke-dasharray="6,5"/>
      <text x="34" y="64" fill="#94a3b8" font-size="11" font-weight="700">KABUK (KORTEKS) BÖLGESİ</text>
      <text x="34" y="262" fill="#fdba74" font-size="11" font-weight="700">ÖZ (MEDULLA) BÖLGESİ</text>

      <!-- Afferent & Efferent Arterioles + Glomerulus -->
      <path d="M55,120 L132,120" stroke="#ef4444" stroke-width="10" stroke-linecap="round"/>
      <path d="M132,168 L55,168" stroke="#f87171" stroke-width="6" stroke-linecap="round"/>
      <text x="42" y="106" fill="#fca5a5" font-size="10.5" font-weight="700">Getirici Atardamar (Geniş)</text>
      <text x="42" y="186" fill="#fca5a5" font-size="10.5">Götürücü Atardamar (Dar)</text>

      <!-- Bowman's Capsule -->
      <path d="M150,96 C198,92 222,120 222,144 C222,168 198,196 150,192" fill="#0c4a6e" fill-opacity="0.5" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
      <!-- Glomerulus capillary tuft -->
      <circle cx="164" cy="144" r="30" fill="#991b1b" stroke="#f87171" stroke-width="3"/>
      <path d="M144,136 Q164,118 182,138 Q164,158 148,148 Q166,134 180,152" fill="none" stroke="#fecaca" stroke-width="2.5"/>
      <text x="164" y="216" fill="#fca5a5" font-size="11.5" font-weight="800" text-anchor="middle">Malpighi Cisimciği</text>
      <text x="164" y="230" fill="#7dd3fc" font-size="10" text-anchor="middle">(Glomerulus + Bowman)</text>

      <!-- Nephron Tubule Path -->
      <!-- Proximal Convoluted Tubule -->
      <path d="M222,144 Q255,112 288,144 Q320,176 355,144 L375,144 L375,342 C375,375 435,375 435,342 L435,144 L470,144 Q505,112 542,144 Q578,176 612,144 L665,144" fill="none" stroke="#facc15" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M222,144 Q255,112 288,144 Q320,176 355,144 L375,144 L375,342 C375,375 435,375 435,342 L435,144 L470,144 Q505,112 542,144 Q578,176 612,144 L665,144" fill="none" stroke="#1e293b" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>

      <!-- Collecting Duct (İdrar Toplama Kanalı) -->
      <line x1="665" y1="92" x2="665" y2="378" stroke="#f59e0b" stroke-width="22" stroke-linecap="round"/>
      <line x1="665" y1="92" x2="665" y2="378" stroke="#1e293b" stroke-width="14" stroke-linecap="round"/>
      <polygon points="655,372 675,372 665,392" fill="#f59e0b"/>

      <!-- Filtration / Reabsorption / Secretion Annotations -->
      <rect x="236" y="64" width="146" height="44" rx="8" fill="#065f46" stroke="#34d399"/>
      <text x="309" y="83" fill="#ecfdf5" font-size="11" font-weight="800" text-anchor="middle">PROKSİMAL TÜP</text>
      <text x="309" y="99" fill="#a7f3d0" font-size="10" text-anchor="middle">Glikoz &amp; AA %100 Geri Emilir!</text>

      <!-- Henle descending & ascending -->
      <rect x="218" y="280" width="140" height="48" rx="8" fill="#1e3a8a" stroke="#60a5fa"/>
      <text x="288" y="299" fill="#dbeafe" font-size="11" font-weight="800" text-anchor="middle">Henle İnen Kol</text>
      <text x="288" y="316" fill="#93c5fd" font-size="10.2" text-anchor="middle">Sadece SU (H₂O) geri emilir</text>

      <rect x="454" y="280" width="150" height="48" rx="8" fill="#7c2d12" stroke="#fb923c"/>
      <text x="529" y="299" fill="#ffedd5" font-size="11" font-weight="800" text-anchor="middle">Henle Çıkan Kol</text>
      <text x="529" y="316" fill="#fdba74" font-size="10.2" text-anchor="middle">Sadece TUZ (NaCl) emilir!</text>

      <!-- Distal Tubule -->
      <rect x="462" y="64" width="172" height="52" rx="8" fill="#581c87" stroke="#c084fc"/>
      <text x="548" y="83" fill="#f3e8ff" font-size="11" font-weight="800" text-anchor="middle">DİSTAL TÜP (Hormonlar!)</text>
      <text x="548" y="98" fill="#e9d5ff" font-size="10" text-anchor="middle">Aldosteron (Na⁺) · ADH (H₂O)</text>
      <text x="548" y="111" fill="#fde047" font-size="9.5" text-anchor="middle">Salgılama: İlaç, H⁺, NH₃, boya</text>

      <!-- Collecting Duct label -->
      <rect x="692" y="150" width="128" height="104" rx="8" fill="#1e293b" stroke="#f59e0b"/>
      <text x="756" y="170" fill="#fcd34d" font-size="11" font-weight="800" text-anchor="middle">İDRAR TOPLAMA</text>
      <text x="756" y="185" fill="#fcd34d" font-size="11" font-weight="800" text-anchor="middle">KANALI</text>
      <text x="756" y="205" fill="#cbd5e1" font-size="10" text-anchor="middle">ADH ile Su + %50 Üre</text>
      <text x="756" y="220" fill="#cbd5e1" font-size="10" text-anchor="middle">geri emilir.</text>
      <text x="756" y="242" fill="#f97316" font-size="10.5" font-weight="700" text-anchor="middle">→ Havuzcuk → Üreter</text>

      <!-- Bottom Critical Rule -->
      <rect x="24" y="396" width="792" height="32" rx="8" fill="#172554" stroke="#38bdf8"/>
      <text x="420" y="416" fill="#e0f2fe" font-size="11.2" font-weight="700" text-anchor="middle">ÖSYM Kuralı: Sağlıklı insanda Bowman'a KAN HÜCRELERİ ve PLAZMA PROTEİNLERİ geçmez; idrarda GLİKOZ bulunmaz (bulunursa Diyabet)!</text>
    </svg>`
  },

  bio_digestion: {
    title: "Sindirim Sistemi Anatomisi, Enzim Haritası ve Villus Emilimi",
    caption: "Karbonhidrat ağızda başlar (amilaz), protein midede başlar (pepsin), yağ ince bağırsakta başlayıp biter (safra fiziksel + lipaz kimyasal). Tüm kimyasal sindirim ince bağırsakta tamamlanır.",
    svg: `<svg viewBox="0 0 840 440" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
      <rect width="840" height="440" rx="16" fill="#0b1220"/>
      <text x="420" y="28" fill="#f8fafc" font-size="15" font-weight="700" text-anchor="middle">SİNDİRİM KANALI ENZİM HARİTASI VE İNCE BAĞIRSAK EMİLİMİ</text>

      <!-- Left: Vertical Digestive Flowchart -->
      <g>
        <rect x="28" y="48" width="380" height="58" rx="10" fill="#1e3a8a" stroke="#60a5fa"/>
        <text x="42" y="69" fill="#bfdbfe" font-size="12.5" font-weight="800">1. AĞIZ (pH ~7, Nötr)</text>
        <text x="42" y="88" fill="#e2e8f0" font-size="11">Tükürük Amilazı (Pityalin): Nişasta/Glikojen → Maltoz + Dekstrin</text>

        <line x1="218" y1="106" x2="218" y2="122" stroke="#94a3b8" stroke-width="2.5"/>
        <rect x="28" y="122" width="380" height="72" rx="10" fill="#7f1d1d" stroke="#f87171"/>
        <text x="42" y="143" fill="#fecaca" font-size="12.5" font-weight="800">2. MİDE (pH ~2, Güçlü Asidik — Gastrin Hormonu)</text>
        <text x="42" y="162" fill="#e2e8f0" font-size="11">HCl: Pepsinojeni aktif Pepsin'e çevirir, mikropları öldürür.</text>
        <text x="42" y="180" fill="#fde047" font-size="11" font-weight="700">Pepsin: Protein → Polipeptit (Karbonhidrat &amp; Yağ sindirilmez!)</text>

        <line x1="218" y1="194" x2="218" y2="212" stroke="#94a3b8" stroke-width="2.5"/>
        <rect x="28" y="212" width="380" height="126" rx="10" fill="#064e3b" stroke="#34d399"/>
        <text x="42" y="233" fill="#a7f3d0" font-size="12.5" font-weight="800">3. İNCE BAĞIRSAK (pH ~8, Bazik — Sekretin + Kolesistokinin)</text>
        <text x="42" y="253" fill="#fde047" font-size="11" font-weight="700">• Karaciğer → Safra (ENZİM YOK!):</text>
        <text x="234" y="253" fill="#cbd5e1" font-size="10.8">Yağları mekanik damlacıklara böler.</text>
        <text x="42" y="273" fill="#7dd3fc" font-size="11" font-weight="700">• Pankreas (Wirsung):</text>
        <text x="166" y="273" fill="#cbd5e1" font-size="10.8">HCO₃⁻, Amilaz, Lipaz, Tripsinojen, Kimotripsinojen</text>
        <text x="42" y="293" fill="#c4b5fd" font-size="11" font-weight="700">• İnce Bağırsak:</text>
        <text x="136" y="293" fill="#cbd5e1" font-size="10.8">Enterokinaz, Maltaz, Laktaz, Sükraz, Dipeptidaz</text>
        <text x="42" y="318" fill="#6ee7b7" font-size="11" font-weight="700">→ Son ürünler: Glikoz, Fruktoz, Galaktoz, Amino asit, Yağ asidi, Gliserol</text>

        <line x1="218" y1="338" x2="218" y2="354" stroke="#94a3b8" stroke-width="2.5"/>
        <rect x="28" y="354" width="380" height="66" rx="10" fill="#334155" stroke="#94a3b8"/>
        <text x="42" y="375" fill="#f8fafc" font-size="12.5" font-weight="800">4. KALIN BAĞIRSAK (Villus ve Kimyasal Sindirim YOK!)</text>
        <text x="42" y="394" fill="#cbd5e1" font-size="11">Su, mineral ve simbiyotik bakterilerin ürettiği B &amp; K vitaminleri emilir.</text>
      </g>

      <!-- Right: Villus Anatomy & Absorption Paths -->
      <rect x="430" y="48" width="386" height="372" rx="14" fill="#111827" stroke="#f59e0b" stroke-width="1.8"/>
      <text x="623" y="72" fill="#fcd34d" font-size="13" font-weight="800" text-anchor="middle">VİLLUS ANATOMİSİ &amp; İKİ EMİLİM YOLU</text>

      <!-- Villus finger shape -->
      <path d="M540,235 L540,128 C540,86 620,86 620,128 L620,235" fill="#78350f" fill-opacity="0.45" stroke="#fbbf24" stroke-width="4"/>
      <!-- Central Lacteal (Lenf Kılcalı) -->
      <path d="M580,235 L580,122" stroke="#4ade80" stroke-width="10" stroke-linecap="round"/>
      <!-- Blood capillaries around lacteal -->
      <path d="M558,235 L558,136 C558,110 602,110 602,136 L602,235" fill="none" stroke="#ef4444" stroke-width="4.5"/>
      <text x="580" y="254" fill="#fde047" font-size="11" font-weight="700" text-anchor="middle">Villus + Mikrovillus (Yüzey ↑)</text>
      <text x="665" y="138" fill="#fca5a5" font-size="11" font-weight="700">Kan Kılcalları</text>
      <line x1="660" y1="135" x2="606" y2="145" stroke="#ef4444" stroke-width="1.5"/>
      <text x="665" y="176" fill="#86efac" font-size="11" font-weight="700">Lenf Kılcalı</text>
      <line x1="660" y1="173" x2="586" y2="173" stroke="#4ade80" stroke-width="1.5"/>

      <!-- Path 1: Blood -->
      <rect x="448" y="268" width="350" height="64" rx="8" fill="#450a0a" stroke="#ef4444"/>
      <text x="460" y="286" fill="#fca5a5" font-size="11.5" font-weight="800">KAN YOLU (Glikoz, Amino asit, B-C Vit., Su, Mineral)</text>
      <text x="460" y="304" fill="#e2e8f0" font-size="10.5">Kan Kılcalı → Kapı Toplardamarı → Karaciğer →</text>
      <text x="460" y="320" fill="#e2e8f0" font-size="10.5">Karaciğer Üstü Toplard. → Alt Ana Toplard. → Sağ Kulakçık</text>

      <!-- Path 2: Lymph -->
      <rect x="448" y="342" width="350" height="66" rx="8" fill="#064e3b" stroke="#34d399"/>
      <text x="460" y="360" fill="#6ee7b7" font-size="11.5" font-weight="800">LENF YOLU (Şilomikron: Yağ asidi+Gliserol, A-D-E-K)</text>
      <text x="460" y="378" fill="#e2e8f0" font-size="10.5">Lenf Kılcalı → Peke Sarnıcı → Göğüs Lenf Kanalı →</text>
      <text x="460" y="394" fill="#fde047" font-size="10.5" font-weight="700">Sol Köprücük Altı Toplardamarı (İlk Karışma!) → Üst Ana Top. → Sağ Kulakçık</text>
    </svg>`
  },

  bio_respiration: {
    title: "Solunum Sistemi, Alveol Gaz Değişimi ve Gaz Taşınımı",
    caption: "Alveollerden kana O₂, kandan alveollere CO₂ tamamen DİFÜZYONLA (ATP harcanmadan) geçer. O₂'nin %98'i HbO₂ olarak, CO₂'nin ~%70'i plazmada bikarbonat (HCO₃⁻) iyonu olarak taşınır.",
    svg: `<svg viewBox="0 0 840 420" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
      <rect width="840" height="420" rx="16" fill="#0b1220"/>
      <text x="420" y="28" fill="#f8fafc" font-size="15" font-weight="700" text-anchor="middle">ALVEOL ANATOMİSİ, GAZ DEĞİŞİMİ VE SOLUK ALMA MEKANİĞİ</text>

      <!-- Left: Alveolus & Capillary -->
      <rect x="24" y="48" width="420" height="352" rx="14" fill="#111827" stroke="#38bdf8" stroke-width="1.8"/>
      <text x="234" y="72" fill="#7dd3fc" font-size="13" font-weight="800" text-anchor="middle">ALVEOL — KILCAL DAMAR GAZ DEĞİŞİMİ</text>

      <!-- Bronchiole stem -->
      <rect x="206" y="84" width="56" height="44" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
      <!-- Alveolus sac -->
      <circle cx="234" cy="196" r="78" fill="#0c4a6e" fill-opacity="0.45" stroke="#38bdf8" stroke-width="4"/>
      <text x="234" y="176" fill="#e0f2fe" font-size="14" font-weight="800" text-anchor="middle">ALVEOL BOŞLUĞU</text>
      <text x="234" y="196" fill="#7dd3fc" font-size="11" text-anchor="middle">Tek Katlı Yassı Epitel</text>
      <text x="234" y="212" fill="#6ee7b7" font-size="10.5" text-anchor="middle">(Sürfaktan: Yüzey gerilimini azaltır)</text>

      <!-- Capillary hugging alveolus -->
      <path d="M56,288 C128,288 158,318 234,318 C310,318 340,288 412,288" fill="none" stroke="#1d4ed8" stroke-width="26" stroke-linecap="round"/>
      <path d="M234,318 C310,318 340,288 412,288" fill="none" stroke="#dc2626" stroke-width="26" stroke-linecap="round"/>
      <!-- Red blood cells -->
      <ellipse cx="115" cy="296" rx="14" ry="8" fill="#60a5fa"/><ellipse cx="180" cy="314" rx="14" ry="8" fill="#818cf8"/>
      <ellipse cx="288" cy="314" rx="14" ry="8" fill="#f87171"/><ellipse cx="356" cy="296" rx="14" ry="8" fill="#ef4444"/>

      <!-- Gas diffusion arrows -->
      <line x1="264" y1="244" x2="264" y2="294" stroke="#4ade80" stroke-width="4"/>
      <polygon points="256,288 272,288 264,302" fill="#4ade80"/>
      <text x="280" y="274" fill="#4ade80" font-size="12" font-weight="800">O₂ Difüzyon</text>

      <line x1="200" y1="296" x2="200" y2="246" stroke="#fb923c" stroke-width="4"/>
      <polygon points="192,252 208,252 200,238" fill="#fb923c"/>
      <text x="184" y="274" fill="#fb923c" font-size="12" font-weight="800" text-anchor="end">CO₂ Difüzyon</text>

      <text x="96" y="346" fill="#93c5fd" font-size="10.5" font-weight="700" text-anchor="middle">Akciğer Atardamarı (Kirli)</text>
      <text x="364" y="346" fill="#fca5a5" font-size="10.5" font-weight="700" text-anchor="middle">Akciğer Toplard. (Temiz)</text>
      <text x="234" y="382" fill="#cbd5e1" font-size="10.8" text-anchor="middle">Bohr Etkisi: Dokuda CO₂ ↑ → pH ↓ → Hemoglobin O₂'yi kolay bırakır!</text>

      <!-- Right: Mechanics & Transport -->
      <rect x="462" y="48" width="354" height="170" rx="14" fill="#111827" stroke="#34d399" stroke-width="1.8"/>
      <text x="639" y="72" fill="#6ee7b7" font-size="13" font-weight="800" text-anchor="middle">SOLUK ALMA vs SOLUK VERME</text>
      <text x="478" y="96" fill="#4ade80" font-size="11.5" font-weight="800">Soluk Alma (Aktif — Enerji Harcanır):</text>
      <text x="478" y="114" fill="#cbd5e1" font-size="10.8">• Diyafram kasılır ve DÜZLEŞİR · Kaburgalar yukarı kalkar</text>
      <text x="478" y="130" fill="#cbd5e1" font-size="10.8">• Göğüs hacmi ↑ · Akciğer iç basıncı ↓ → Hava içeri girer</text>
      <text x="478" y="156" fill="#fb923c" font-size="11.5" font-weight="800">Soluk Verme (Pasif — Geri Yaylanma Basıncı):</text>
      <text x="478" y="174" fill="#cbd5e1" font-size="10.8">• Diyafram gevşer ve KUBBELEŞİR · Göğüs hacmi ↓</text>
      <text x="478" y="190" fill="#cbd5e1" font-size="10.8">• Akciğer iç basıncı ↑ · Karın iç hacmi ↑ → Hava dışarı çıkar</text>
      <text x="478" y="208" fill="#fde047" font-size="10.2">Kontrol: Omurilik soğanı + Pons (Kandaki CO₂ artışı hızlandırır!)</text>

      <rect x="462" y="232" width="354" height="168" rx="14" fill="#111827" stroke="#f59e0b" stroke-width="1.8"/>
      <text x="639" y="256" fill="#fcd34d" font-size="13" font-weight="800" text-anchor="middle">CO₂ TAŞINIMI (BİKARBONAT DÖNGÜSÜ)</text>
      <text x="478" y="280" fill="#e2e8f0" font-size="11.2" font-weight="700">Doku Kılcalında (Alyuvar içinde):</text>
      <text x="478" y="298" fill="#7dd3fc" font-size="11.2" font-family="monospace">CO₂ + H₂O ─(Karbonik Anhidraz)→ H₂CO₃</text>
      <text x="478" y="316" fill="#fde047" font-size="11.2" font-family="monospace">H₂CO₃ → H⁺ (Hb bağlar) + HCO₃⁻ (Plazmaya!)</text>
      <text x="478" y="344" fill="#e2e8f0" font-size="11.2" font-weight="700">Alveol Kılcalında (Tersine):</text>
      <text x="478" y="362" fill="#6ee7b7" font-size="11.2" font-family="monospace">HCO₃⁻ + H⁺ → H₂CO₃ → H₂O + CO₂ (Atılır)</text>
      <text x="478" y="386" fill="#94a3b8" font-size="10.2">Karbonik anhidraz çift yönlü çalışır, alyuvar içinde bulunur!</text>
    </svg>`
  },

  bio_photosynthesis_cellular: {
    title: "Kloroplast (Fotosentez) & Mitokondri (Hücresel Solunum)",
    caption: "Fotosentezde ışık enerjisi ATP+NADPH üzerinden glikoza depolanır (O₂ kaynağı H₂O'dur!). Oksijenli solunumda glikoz Glikoliz (sitoplazma) → Krebs (matriks) → ETS (krista) ile 30-32 ATP'ye dönüşür.",
    svg: `<svg viewBox="0 0 840 430" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
      <rect width="840" height="430" rx="16" fill="#0b1220"/>
      <text x="215" y="28" fill="#4ade80" font-size="14" font-weight="800" text-anchor="middle">KLOROPLAST — FOTOSENTEZ</text>
      <text x="625" y="28" fill="#fb923c" font-size="14" font-weight="800" text-anchor="middle">MİTOKONDRİ — O₂'Lİ SOLUNUM</text>
      <line x1="420" y1="40" x2="420" y2="412" stroke="#334155" stroke-width="2" stroke-dasharray="5,5"/>

      <!-- LEFT: Chloroplast -->
      <ellipse cx="212" cy="212" rx="184" ry="132" fill="#064e3b" fill-opacity="0.55" stroke="#22c55e" stroke-width="4.5"/>
      <ellipse cx="212" cy="212" rx="174" ry="122" fill="none" stroke="#86efac" stroke-width="1.5"/>

      <!-- Grana / Thylakoid Box -->
      <rect x="58" y="138" width="136" height="148" rx="12" fill="#14532d" stroke="#4ade80" stroke-width="2"/>
      <text x="126" y="160" fill="#fde047" font-size="11.5" font-weight="800" text-anchor="middle">IŞIĞA BAĞIMLI</text>
      <text x="126" y="175" fill="#86efac" font-size="10" text-anchor="middle">(Tilakoit / Grana)</text>
      <text x="126" y="198" fill="#7dd3fc" font-size="11" text-anchor="middle">Işık + H₂O (Fotoliz)</text>
      <text x="126" y="218" fill="#4ade80" font-size="11.5" font-weight="800" text-anchor="middle">↓ O₂ Açığa Çıkar!</text>
      <text x="126" y="242" fill="#f8fafc" font-size="10.5" text-anchor="middle">• ETS + Fotofosforilasyon</text>
      <text x="126" y="260" fill="#fde047" font-size="10.8" font-weight="700" text-anchor="middle">ATP + NADPH Üretilir</text>

      <!-- Arrows between light & Calvin -->
      <line x1="194" y1="186" x2="232" y2="186" stroke="#fde047" stroke-width="3"/>
      <polygon points="228,180 228,192 238,186" fill="#fde047"/>
      <line x1="234" y1="242" x2="198" y2="242" stroke="#94a3b8" stroke-width="2.5"/>
      <polygon points="202,236 202,248 192,242" fill="#94a3b8"/>
      <text x="214" y="178" fill="#fde047" font-size="9" text-anchor="middle">ATP, NADPH</text>
      <text x="214" y="260" fill="#94a3b8" font-size="9" text-anchor="middle">ADP, NADP⁺</text>

      <!-- Stroma / Calvin Cycle -->
      <rect x="236" y="138" width="136" height="148" rx="12" fill="#0f172a" stroke="#34d399" stroke-width="2"/>
      <text x="304" y="160" fill="#6ee7b7" font-size="11.5" font-weight="800" text-anchor="middle">IŞIKTAN BAĞIMSIZ</text>
      <text x="304" y="175" fill="#a7f3d0" font-size="10" text-anchor="middle">(Stroma — Calvin)</text>
      <text x="304" y="198" fill="#cbd5e1" font-size="11" text-anchor="middle">CO₂ Tutulur (Enzimatik)</text>
      <text x="304" y="220" fill="#fde047" font-size="10.8" text-anchor="middle">ATP + NADPH Harcanır</text>
      <text x="304" y="246" fill="#4ade80" font-size="11.5" font-weight="800" text-anchor="middle">↓ PGAL → Glikoz,</text>
      <text x="304" y="264" fill="#a7f3d0" font-size="10" text-anchor="middle">Amino asit, Yağ asidi</text>

      <rect x="26" y="356" width="376" height="58" rx="10" fill="#1e293b" stroke="#22c55e"/>
      <text x="214" y="376" fill="#86efac" font-size="11.2" font-weight="700" text-anchor="middle">6CO₂ + 12H₂O + Işık → C₆H₁₂O₆ + 6O₂ + 6H₂O</text>
      <text x="214" y="396" fill="#cbd5e1" font-size="10.2" text-anchor="middle">Işık şiddeti, CO₂, sıcaklık (enzim!), klorofil ve mor-mavi/kırmızı ışık hızı artırır.</text>

      <!-- RIGHT: Mitochondrion -->
      <!-- Glycolysis outside -->
      <rect x="442" y="54" width="374" height="54" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
      <text x="629" y="74" fill="#7dd3fc" font-size="12" font-weight="800" text-anchor="middle">1. GLİKOLİZ (SİTOPLAZMA — Tüm Canlılarda Ortak!)</text>
      <text x="629" y="95" fill="#e2e8f0" font-size="11" text-anchor="middle">Glikoz (6C) → 2 Pirüvat (3C) + Net 2 ATP (SDF) + 2 NADH</text>

      <line x1="629" y1="108" x2="629" y2="128" stroke="#fb923c" stroke-width="3"/>
      <polygon points="622,124 636,124 629,136" fill="#fb923c"/>

      <!-- Mitochondria Organelle -->
      <rect x="442" y="138" width="374" height="206" rx="48" fill="#7c2d12" fill-opacity="0.45" stroke="#f97316" stroke-width="4"/>
      <rect x="454" y="148" width="350" height="186" rx="40" fill="none" stroke="#fdba74" stroke-width="1.5" stroke-dasharray="6,4"/>

      <!-- Krebs Box -->
      <rect x="472" y="164" width="152" height="154" rx="12" fill="#0f172a" stroke="#fb923c" stroke-width="2"/>
      <text x="548" y="185" fill="#fdba74" font-size="11.5" font-weight="800" text-anchor="middle">2. KREBS DÖNGÜSÜ</text>
      <text x="548" y="200" fill="#fed7aa" font-size="10" text-anchor="middle">(Mitokondri Matriksi)</text>
      <text x="548" y="222" fill="#cbd5e1" font-size="10.2" text-anchor="middle">Pirüvat → Asetil-CoA</text>
      <text x="548" y="238" fill="#cbd5e1" font-size="10.2" text-anchor="middle">+ 2 CO₂ + 2 NADH</text>
      <text x="548" y="260" fill="#fde047" font-size="10.5" font-weight="700" text-anchor="middle">Krebs: 4 CO₂ + 2 ATP</text>
      <text x="548" y="278" fill="#fde047" font-size="10.5" font-weight="700" text-anchor="middle">6 NADH + 2 FADH₂</text>
      <text x="548" y="302" fill="#94a3b8" font-size="9.5" text-anchor="middle">(O₂ burada doğrudan girmez!)</text>

      <!-- Arrow to ETS -->
      <line x1="624" y1="240" x2="646" y2="240" stroke="#fde047" stroke-width="3"/>
      <polygon points="642,234 642,246 652,240" fill="#fde047"/>

      <!-- ETS Box -->
      <rect x="652" y="164" width="140" height="154" rx="12" fill="#431407" stroke="#facc15" stroke-width="2"/>
      <text x="722" y="185" fill="#fde047" font-size="11.5" font-weight="800" text-anchor="middle">3. ETS (KRİSTA)</text>
      <text x="722" y="200" fill="#fed7aa" font-size="10" text-anchor="middle">(Oksidatif Fosforil.)</text>
      <text x="722" y="224" fill="#cbd5e1" font-size="10.2" text-anchor="middle">NADH &amp; FADH₂</text>
      <text x="722" y="240" fill="#cbd5e1" font-size="10.2" text-anchor="middle">elektron verir</text>
      <text x="722" y="264" fill="#7dd3fc" font-size="10.5" font-weight="700" text-anchor="middle">Son e⁻ alıcı: O₂ → H₂O</text>
      <text x="722" y="294" fill="#4ade80" font-size="12" font-weight="800" text-anchor="middle">~26-28 ATP!</text>

      <rect x="442" y="356" width="374" height="58" rx="10" fill="#1e293b" stroke="#f97316"/>
      <text x="629" y="376" fill="#fdba74" font-size="11.2" font-weight="700" text-anchor="middle">Toplam: ~30-32 ATP (Fermantasyonda sadece 2 ATP!)</text>
      <text x="629" y="396" fill="#cbd5e1" font-size="10.2" text-anchor="middle">Etil Alkol Ferm. (CO₂ çıkar) vs Laktik Asit Ferm. (CO₂ ÇIKMAZ, kas/yoğurt).</text>
    </svg>`
  },

  bio_plant: {
    title: "Bitki İletim Demetleri (Ksilem vs Floem) ve Stoma Mekanizması",
    caption: "Ksilem ölü hücrelerden oluşur, kökten yaprağa tek yönlü su+mineral taşır (kök basıncı + kılcallık + terleme-kohezyon). Floem canlıdır, organik besini çift yönlü (basınç-akış) taşır.",
    svg: `<svg viewBox="0 0 840 420" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
      <rect width="840" height="420" rx="16" fill="#0b1220"/>
      <text x="420" y="28" fill="#f8fafc" font-size="15" font-weight="700" text-anchor="middle">BİTKİDE MADDE TAŞINIMI (KSİLEM &amp; FLOEM) VE STOMA</text>

      <!-- Left: Xylem vs Phloem -->
      <rect x="24" y="48" width="430" height="352" rx="14" fill="#111827" stroke="#22c55e" stroke-width="1.8"/>
      <text x="239" y="72" fill="#86efac" font-size="13" font-weight="800" text-anchor="middle">KSİLEM (ODUN BORUSU) vs FLOEM (SOYMUK BORUSU)</text>

      <!-- Xylem tube -->
      <rect x="68" y="96" width="76" height="218" rx="10" fill="#0c4a6e" stroke="#38bdf8" stroke-width="3.5"/>
      <line x1="106" y1="292" x2="106" y2="118" stroke="#7dd3fc" stroke-width="5"/>
      <polygon points="96,126 116,126 106,104" fill="#7dd3fc"/>
      <text x="106" y="334" fill="#7dd3fc" font-size="12" font-weight="800" text-anchor="middle">KSİLEM</text>
      <text x="106" y="350" fill="#cbd5e1" font-size="10.2" text-anchor="middle">• Ölü hücre, çeper kalın</text>
      <text x="106" y="365" fill="#cbd5e1" font-size="10.2" text-anchor="middle">• Tek yönlü (Kök→Yaprak)</text>
      <text x="106" y="380" fill="#38bdf8" font-size="10.2" font-weight="700" text-anchor="middle">• Su + Mineral (ATP YOK)</text>

      <!-- Phloem tube -->
      <rect x="272" y="96" width="76" height="218" rx="10" fill="#14532d" stroke="#4ade80" stroke-width="3.5"/>
      <!-- Sieve plates -->
      <line x1="274" y1="168" x2="346" y2="168" stroke="#86efac" stroke-width="4" stroke-dasharray="6,5"/>
      <line x1="274" y1="242" x2="346" y2="242" stroke="#86efac" stroke-width="4" stroke-dasharray="6,5"/>
      <!-- Companion cell -->
      <rect x="352" y="138" width="24" height="134" rx="6" fill="#065f46" stroke="#a7f3d0" stroke-width="2"/>
      <text x="394" y="205" fill="#a7f3d0" font-size="10" transform="rotate(-90 394 205)" text-anchor="middle">Arkadaş Hücresi</text>
      <!-- Two-way arrows -->
      <line x1="298" y1="290" x2="298" y2="122" stroke="#fde047" stroke-width="3.5"/>
      <polygon points="291,128 305,128 298,112" fill="#fde047"/>
      <line x1="322" y1="120" x2="322" y2="288" stroke="#fb923c" stroke-width="3.5"/>
      <polygon points="315,282 329,282 322,298" fill="#fb923c"/>
      <text x="310" y="334" fill="#4ade80" font-size="12" font-weight="800" text-anchor="middle">FLOEM</text>
      <text x="310" y="350" fill="#cbd5e1" font-size="10.2" text-anchor="middle">• Canlı (kalburlu+arkadaş)</text>
      <text x="310" y="365" fill="#cbd5e1" font-size="10.2" text-anchor="middle">• Çift yönlü (Kaynak↔Havuz)</text>
      <text x="310" y="380" fill="#fde047" font-size="10.2" font-weight="700" text-anchor="middle">• Organik Besin (ATP VAR)</text>

      <!-- Middle note -->
      <text x="208" y="160" fill="#cbd5e1" font-size="10.5" font-weight="700" text-anchor="middle">Hız:</text>
      <text x="208" y="176" fill="#7dd3fc" font-size="11" font-weight="800" text-anchor="middle">Ksilem &gt; Floem</text>
      <text x="208" y="216" fill="#94a3b8" font-size="9.5" text-anchor="middle">Çift çeneklide</text>
      <text x="208" y="230" fill="#fde047" font-size="10" font-weight="700" text-anchor="middle">Kambiyum</text>
      <text x="208" y="244" fill="#94a3b8" font-size="9.5" text-anchor="middle">arada bulunur!</text>

      <!-- Right: Stoma Opening & Closing -->
      <rect x="472" y="48" width="344" height="352" rx="14" fill="#111827" stroke="#facc15" stroke-width="1.8"/>
      <text x="644" y="72" fill="#fde047" font-size="13" font-weight="800" text-anchor="middle">STOMA AÇILMA / KAPANMA (GÜNDÜZ vs GECE)</text>

      <!-- Open Stoma -->
      <path d="M562,102 C522,126 522,188 562,212 C548,182 548,132 562,102 Z" fill="#15803d" stroke="#4ade80" stroke-width="3"/>
      <path d="M582,102 C622,126 622,188 582,212 C596,182 596,132 582,102 Z" fill="#15803d" stroke="#4ade80" stroke-width="3"/>
      <ellipse cx="572" cy="157" rx="10" ry="34" fill="#0b1220" stroke="#fde047" stroke-width="1.5" stroke-dasharray="3,2"/>
      <text x="572" y="232" fill="#4ade80" font-size="11.5" font-weight="800" text-anchor="middle">AÇIK STOMA (Gündüz)</text>

      <!-- Closed Stoma -->
      <path d="M710,104 C682,128 682,186 710,210 C710,180 710,134 710,104 Z" fill="#166534" stroke="#86efac" stroke-width="2.5"/>
      <path d="M714,104 C742,128 742,186 714,210 C714,180 714,134 714,104 Z" fill="#166534" stroke="#86efac" stroke-width="2.5"/>
      <text x="712" y="232" fill="#f87171" font-size="11.5" font-weight="800" text-anchor="middle">KAPALI STOMA (Gece)</text>

      <!-- Steps -->
      <rect x="490" y="248" width="308" height="136" rx="10" fill="#1e293b" stroke="#334155"/>
      <text x="502" y="268" fill="#4ade80" font-size="11" font-weight="800">Gündüz Açılma Zinciri:</text>
      <text x="502" y="285" fill="#cbd5e1" font-size="10.2">1. Fotosentez → Glikoz ↑ + K⁺ iyonu bekçi hücreye girer</text>
      <text x="502" y="301" fill="#cbd5e1" font-size="10.2">2. Ozmotik basınç ↑ → Komşudan SU çeker → TURGOR ↑</text>
      <text x="502" y="317" fill="#cbd5e1" font-size="10.2">3. İç çeper kalın, dış çeper ince → Stoma AÇILIR!</text>
      <text x="502" y="340" fill="#fca5a5" font-size="11" font-weight="800">Gece / Kuraklıkta Kapanma (ABA Hormonu):</text>
      <text x="502" y="357" fill="#cbd5e1" font-size="10.2">Glikoz → Nişasta + K⁺ çıkar → Su kaybeder → Turgor ↓</text>
      <text x="502" y="373" fill="#fde047" font-size="10.2">Epidermiste kloroplast YOK, bekçi hücrede VARDIR!</text>
    </svg>`
  },

  bio_muscle: {
    title: "Çizgili Kas Sarkomeri — Kayan İplikler Hipotezi",
    caption: "Kasılma sırasında aktin iplikler miyozinler arasında merkeze kayar: Z çizgileri yaklaşır, I bandı ve H bandı daralır, Sarkomer kısalır. A bandı, aktin-miyozin boyu ve kas hacmi DEĞİŞMEZ!",
    svg: `<svg viewBox="0 0 840 370" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
      <rect width="840" height="370" rx="16" fill="#0b1220"/>
      <text x="420" y="28" fill="#f8fafc" font-size="15" font-weight="700" text-anchor="middle">SARKOMER ANATOMİSİ VE HUXLEY KAYAN İPLİKLER HİPOTEZİ</text>

      <!-- Relaxed Sarcomere -->
      <text x="40" y="64" fill="#7dd3fc" font-size="12.5" font-weight="800">GEVŞEMİŞ SARKOMER</text>
      <!-- Z lines -->
      <line x1="110" y1="78" x2="110" y2="178" stroke="#facc15" stroke-width="6"/>
      <line x1="730" y1="78" x2="730" y2="178" stroke="#facc15" stroke-width="6"/>
      <text x="110" y="196" fill="#fde047" font-size="11" font-weight="800" text-anchor="middle">Z Çizgisi</text>
      <text x="730" y="196" fill="#fde047" font-size="11" font-weight="800" text-anchor="middle">Z Çizgisi</text>
      <!-- Actin thin filaments (blue) -->
      <g stroke="#38bdf8" stroke-width="4">
        <line x1="113" y1="92" x2="355" y2="92"/><line x1="485" y1="92" x2="727" y2="92"/>
        <line x1="113" y1="128" x2="355" y2="128"/><line x1="485" y1="128" x2="727" y2="128"/>
        <line x1="113" y1="164" x2="355" y2="164"/><line x1="485" y1="164" x2="727" y2="164"/>
      </g>
      <!-- Myosin thick filaments (red) -->
      <g stroke="#ef4444" stroke-width="10" stroke-linecap="round">
        <line x1="230" y1="110" x2="610" y2="110"/>
        <line x1="230" y1="146" x2="610" y2="146"/>
      </g>
      <!-- Band markers -->
      <line x1="110" y1="210" x2="230" y2="210" stroke="#38bdf8" stroke-width="2.5"/><text x="170" y="226" fill="#7dd3fc" font-size="11" font-weight="700" text-anchor="middle">I Bandı (Aktin)</text>
      <line x1="230" y1="210" x2="610" y2="210" stroke="#f87171" stroke-width="2.5"/><text x="420" y="226" fill="#fca5a5" font-size="11.5" font-weight="800" text-anchor="middle">A BANDI (Miyozin Boyu — DEĞİŞMEZ!)</text>
      <line x1="355" y1="68" x2="485" y2="68" stroke="#4ade80" stroke-width="2.5"/><text x="420" y="61" fill="#86efac" font-size="11" font-weight="700" text-anchor="middle">H Bandı (Sadece Miyozin)</text>

      <!-- Contraction Rules Summary -->
      <rect x="36" y="246" width="376" height="104" rx="10" fill="#1e293b" stroke="#4ade80"/>
      <text x="50" y="268" fill="#4ade80" font-size="12" font-weight="800">KASILMA SIRASINDA:</text>
      <text x="50" y="288" fill="#e2e8f0" font-size="11">• Z çizgileri yaklaşır · Sarkomer boyu KISALIR</text>
      <text x="50" y="306" fill="#e2e8f0" font-size="11">• I bandı daralır · H bandı daralır / kaybolur</text>
      <text x="50" y="324" fill="#fde047" font-size="11" font-weight="700">• A bandı, Aktin/Miyozin boyu, Kas hacmi DEĞİŞMEZ!</text>
      <text x="50" y="341" fill="#94a3b8" font-size="10">Not: Hem kasılma hem gevşemede ATP harcanır!</text>

      <rect x="428" y="246" width="376" height="104" rx="10" fill="#1e293b" stroke="#f59e0b"/>
      <text x="442" y="268" fill="#fcd34d" font-size="12" font-weight="800">ENERJİ KULLANIM SIRASI (Çizgili Kas):</text>
      <text x="442" y="288" fill="#e2e8f0" font-size="11">1. Hazır ATP → 2. Kreatin Fosfat (+ ADP → ATP + Kreatin)</text>
      <text x="442" y="306" fill="#e2e8f0" font-size="11">3. Glikojen → Glikoz (O₂'li solunum, O₂ yetmezse Laktik Asit)</text>
      <text x="442" y="324" fill="#7dd3fc" font-size="11">• Sarkoplazmik retikulumdan salınan <tspan font-weight="800">Ca²⁺</tspan> kasılmayı başlatır.</text>
      <text x="442" y="341" fill="#94a3b8" font-size="10">Oksijen depolayan pigment: Miyoglobin (kırmızı renk).</text>
    </svg>`
  }
});
