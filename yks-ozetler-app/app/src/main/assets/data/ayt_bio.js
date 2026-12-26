window.YKS_DATA = window.YKS_DATA || [];

window.YKS_DATA.push({
  id: "ayt-biyoloji",
  exam: "AYT",
  category: "Fen Bilimleri",
  name: "Biyoloji",
  icon: "🫀",
  color: "#10b981",
  topics: [
    {
      id: "ayt-bio-1",
      title: "Sinir Sistemi Anatomisi, İmpuls İletimi ve Beyin",
      tag: "Görselli · 3 Atlas · 11. Sınıf",
      diagrams: ["bio_neuron", "bio_synapse", "bio_brain"],
      summary: "Nöron ve glia hücreleri, aksiyon potansiyeli (Na⁺/K⁺), kimyasal sinaps, seçici direnç, beynin anatomik bölümleri, omurilik refleks yayı ve çevresel sinir sistemi.",
      sections: [
        {
          heading: "1. Nöron Çeşitleri, Glia Hücreleri ve Aksiyon Potansiyeli",
          bullets: [
            "<strong>Görevine Göre 3 Nöron:</strong> <strong>Duyu nöronu</strong> (reseptör → MSS; zarar görürse uyarı hissedilmez ama el oynatılabilir — lokal anestezi!) · <strong>Ara nöron</strong> (MSS'de değerlendirme; zarar görürse felç!) · <strong>Motor nöron</strong> (MSS → kas/bez efektörü; zarar görürse hissedilir ama tepki verilemez — botoks!).",
            "<strong>Glia (Nöroglia) Hücreleri:</strong> <strong>Schwann</strong> (ÇSS'de miyelin), <strong>Oligodendrosit</strong> (MSS'de miyelin), <strong>Astrosit</strong> (kan-beyin bariyeri + besleme), <strong>Mikroglia</strong> (fagositoz / savunma), <strong>Ependim</strong> (BOS üretimi). Olgun nöronlarda sentrozom yoktur, bölünmezler!",
            "<strong>Polarizasyon → Depolarizasyon → Repolarizasyon:</strong> Dinlenmede dış (+), iç (−) [Na⁺/K⁺ pompası — ATP harcar!]. Uyarı gelince <strong>Na⁺ kanalları açılır</strong>, Na⁺ içeri difüzyonla girer → <strong>Depolarizasyon</strong> (iç +, dış −). Ardından Na⁺ kapanır, <strong>K⁺ kanalları açılır</strong>, K⁺ dışarı çıkar → <strong>Repolarizasyon</strong>. İmpuls iletimi sırasında ATP, O₂ ve glikoz harcanır; CO₂ ve ısı artar!"
          ]
        },
        {
          heading: "2. İmpuls Kuralları, Beyin Bölümleri ve Omurilik",
          bullets: [
            "<strong>Ya Hep Ya Hiç Prensibi:</strong> Tek nöron eşik değer altındaki uyarılara hiç tepki vermez; eşik değer ve üstüne daima <strong>aynı şiddet ve hızda</strong> impuls oluşturur. (Uyarı şiddeti artarsa hız/genlik DEĞİŞMEZ — yalnız <strong>impuls frekansı / sayısı</strong> ve uyarılan nöron sayısı artar!)",
            "<strong>İmpuls Hızını Artıranlar:</strong> 1) Miyelin kılıf (atlamalı iletim ~120 m/s vs miyelinsiz ~12 m/s), 2) Akson çapının geniş olması, 3) Ranvier boğum sayısının az olması.",
            "<strong>Merkezi Sinir Sistemi Merkezleri:</strong> <strong>Uç Beyin</strong> (istemli hareket, hafıza, öğrenme, 5 duyu) · <strong>Talamus</strong> (koku hariç tüm duyuların dağıtım merkezi, uykuda pasif!) · <strong>Hipotalamus</strong> (homeostazi: ısı, açlık, susuzluk, biyolojik saat, hipofiz kontrolü!) · <strong>Orta Beyin</strong> (göz bebeği ve işitme refleksi, kas tonusu!) · <strong>Beyincik</strong> (denge ve kas koordinasyonu) · <strong>Omurilik Soğanı</strong> (hayat düğümü: solunum, dolaşım, yutma, hapşırma, öksürme!).",
            "<strong>Omurilik Refleks Yayı:</strong> <strong>Reseptör → Duyu Nöronu (Arka / Dorsal Kök) → Ara Nöron (Boz Madde) → Motor Nöron (Ön / Ventral Kök) → Efektör Kas.</strong> Diz kapağı refleksinde ara nöron YOKTUR! Beyin-beyincikte <strong>dışta BOZ, içte AK</strong>; omurilik ve omurilik soğanında <strong>dışta AK, içte BOZ</strong> madde bulunur!"
          ]
        }
      ],
      callout: {
        type: "warn",
        title: "ÖSYM'nin Sevdiği İnce Detay",
        text: "Sıcak bir cisme dokunulduğunda el ÖNCE omurilik refleksiyle çekilir, sıcaklık ve acı SONRA beyin kabuğunda (uç beyinde) algılanır! Sinapslarda impuls iletimi kimyasal (nörotransmitter difüzyonu) olduğu için aksondaki elektrokimyasal iletimden DAHA YAVAŞTIR."
      }
    },
    {
      id: "ayt-bio-2",
      title: "Endokrin Sistem (Hormonlar ve Geri Bildirim)",
      tag: "Görselli · 11. Sınıf · Kesin Soru",
      diagrams: ["bio_endocrine"],
      summary: "Hormonların etki mekanizması, negatif geri bildirim, hipofiz ön/arka lob hormonları, tiroid-paratiroid, böbrek üstü bezleri, pankreas ve eşeysel bez hastalıkları.",
      sections: [
        {
          heading: "Tüm Endokrin Bezler, Görevler ve Hastalıklar Tablosu",
          table: {
            headers: ["Bez", "Hormon", "Hedef & Görev", "Bozukluk (Eksik / Fazla)"],
            rows: [
              ["Hipofiz (Ön)", "STH (Büyüme)", "Kemik ve kaslarda protein sentezi, mitoz artışı", "Çocukta az: Cücelik · Çok: Devlik · Yetişkinde çok: Akromegali"],
              ["Hipofiz (Ön)", "TSH / ACTH / FSH / LH / LTH", "Tiroidi, adrenal kabuğu, gonadları uyarır; LTH (Prolaktin) süt bezleri & annelik içgüdüsü", "Negatif geri bildirimle kan hormon düzeyini dengeler"],
              ["Hipofiz (Arka — Depo!)", "ADH (Vazopressin) & Oksitosin", "Hipotalamusta üretilip burada depolanır! ADH: su geri emilimi · Oksitosin: doğum kasılması + süt akışı", "ADH eksikliği: <strong>Şekersiz Şeker Hastalığı</strong> (çok sulu idrar, kan şekeri normal!)"],
              ["Tiroid", "Tiroksin (İyotlu) & Kalsitonin", "Tiroksin: Tüm hücrelerde O₂'li solunum/metabolizma · Kalsitonin: <strong>Kandan kemiğe Ca²⁺</strong>", "İyot eksik: Basit guatr · Çocukta az: Kretenizm · Çok: Graves (İç guatr)"],
              ["Paratiroid", "Parathormon (PTH)", "<strong>Kemikten kana Ca²⁺</strong> geçirir, böbrek Ca²⁺ emilimini & D vit. aktivasyonunu artırır (Kalsitoninle antagonist!)", "Eksik: Tetani (ağrılı kas kasılması) · Fazla: Böbrek taşı & kemik erimesi"],
              ["Pankreas (Karma Bez)", "İnsülin (β) & Glukagon (α)", "İnsülin kan şekerini düşürür (hücreye glikoz girişi); Glukagon artırır (karaciğerde glikojen yıkımı)", "Tip-1 Diyabet (otoimmün insülin yok) · Tip-2 (reseptör direnci)"],
              ["Böbrek Üstü", "Kortizol, Aldosteron (Kabuk) · Adrenalin (Öz)", "Kortizol: protein/yağdan glikoz, stres · Aldosteron: Na⁺/Cl⁻ tutar, K⁺ atar · Adrenalin: sempatik etki", "Aldosteron eksikliği: Addison (Tunç) Hastalığı"]
            ]
          }
        }
      ],
      callout: {
        type: "tip",
        title: "Hormon Taşınma & Reseptör Kuralı",
        text: "Hormonlar kanla tüm vücuda dağılır ama SADECE özgül reseptörü olan hedef hücreleri etkiler. Protein yapılı hormonların reseptörü hücre ZARINDA; steroit yapılıların (kortizol, östrojen, testosteron) reseptörü hücre İÇİNDE bulunur!"
      }
    },
    {
      id: "ayt-bio-3",
      title: "Duyu Organları Anatomisi (Göz, Kulak, Burun, Dil, Deri)",
      tag: "Görselli · 3 Atlas · 11. Sınıf",
      diagrams: ["bio_eye", "bio_eye_3d", "bio_ear"],
      summary: "Reseptör tipleri, göz tabakaları, göz uyumu ve göz kusurları (miyop, hipermetrop, astigmat, presbitlik), kulakta işitme-denge yolu, koku adaptasyonu ve deri katmanları.",
      sections: [
        {
          heading: "1. Göz Anatomisi, Göz Uyumu ve Göz Kusurları",
          bullets: [
            "<strong>Reseptörler & Işık Yolu:</strong> Gözde <em>Çubuk</em> (siyah-beyaz/loş ışık, sarı benek çevresi — önce şekil görülür!) ve <em>Koni</em> (renkli/aydınlık, sarı benek merkezi!). Işık yolu: <strong>Kornea (1. kırılma) → Ön oda → Göz bebeği → Mercek (2. kırılma) → Camsı cisim → Retina (Sarı benek — ters görüntü!) → Optik sinir → Uç beyin (düz!)</strong>.",
            "<strong>Yakına Bakarken Göz Uyumu:</strong> Kirpiksi kaslar kasılır → Mercek bağları gevşer → <strong>Mercek şişkinleşir (kırıcılığı ARTAR)</strong> → Göz bebeği küçülür! (Uzağa bakarken tam tersi!)",
            "<strong>Göz Kusurları (Banko!):</strong> <strong>Miyop:</strong> Göz küresi önden arkaya uzun → görüntü retina <strong>önüne</strong> düşer → uzağı net göremez → <strong>Kalın kenarlı mercek!</strong> · <strong>Hipermetrop:</strong> Göz kısa → görüntü retina <strong>arkasına</strong> düşer → yakını net göremez → <strong>İnce kenarlı mercek!</strong> · <strong>Astigmat:</strong> Kornea/mercek kavis bozukluğu → bulanık → <strong>Silindirik mercek</strong> · <strong>Presbitlik:</strong> Yaşla mercek esnekliği azalır → ince kenarlı mercek!"
          ]
        },
        {
          heading: "2. Kulak (İşitme & Denge), Burun, Dil ve Deri",
          bullets: [
            "<strong>İşitme Yolu:</strong> Kulak kepçesi → Kulak yolu → Kulak zarı → <strong>Çekiç–Örs–Üzengi</strong> (titreşimi kuvvetlendirir!) → Oval pencere → Vestibular kanal → Timpanik kanal → Kohlear kanaldaki <strong>Corti Organı</strong> (mekanoreseptör!) → İşitme siniri → Talamus → Şakak lobu!",
            "<strong>Denge Merkezi (İç Kulak):</strong> <strong>Yarım daire kanalları</strong> (dönme/dinamik denge — endolenf sıvısı) · <strong>Tulumcuk & Kesecik</strong> (yer çekimi/doğrusal statik denge — CaCO₃'lı <em>otolit taşları</em>!). <strong>Östaki borusu</strong> orta kulak ile yutağı bağlayıp basıncı dengeler (işitme organı DEĞİL!).",
            "<strong>Koku & Deri:</strong> Koku impulsları <strong>talamusa uğramadan</strong> doğrudan uç beyne gider; aynı kokuda çabuk yorulur (adaptasyon!). Üst deride (epidermis) <strong>kan damarı ve sinir YOKTUR</strong>; reseptörler (Meissner, Pacini), kıl kökleri ve ter/yağ bezleri <strong>alt deride (dermis)</strong> yer alır!"
          ]
        }
      ]
    },
    {
      id: "ayt-bio-4",
      title: "Destek ve Hareket Sistemi (Kemik, Kıkırdak, Kas Sarkomeri)",
      tag: "Görselli · 11. Sınıf",
      diagrams: ["bio_muscle"],
      summary: "Uzun kemik anatomisi, kemik gelişimini etkileyenler, kıkırdak & eklem çeşitleri, 3 kas tipi, Huxley kayan iplikler hipotezi ve kas enerjisi sırası.",
      sections: [
        {
          heading: "1. Kemik Anatomisi, Kıkırdak ve Eklemler",
          bullets: [
            "<strong>Uzun Kemik Yapısı:</strong> <strong>Periost</strong> (enine kalınlaşma, beslenme, kırık onarımı), <strong>Epifiz Plağı</strong> (kıkırdak — boyuna uzama!), uçlarda <strong>Süngerimsi Kemik</strong> (kırmızı ilik → kan hücresi üretimi!), gövdede <strong>Sıkı Kemik</strong> (Havers boyuna + Volkmann enine kanalları + yalnızca uzun kemikte bulunan <strong>sarı kemik iliği</strong>!).",
            "<strong>Kıkırdak Dokusu:</strong> Kan damarı ve sinir YOKTUR (difüzyonla beslenir!). <em>Hiyalin</em> (embriyo iskeleti, soluk borusu, kaburga uçları, eklem başı), <em>Elastik</em> (kulak kepçesi, östaki, epiglottis), <em>Fibröz</em> (omurlar arası diskler — basınca en dayanıklı!)."
          ]
        },
        {
          heading: "2. Huxley Kayan İplikler Hipotezi & Kas Enerji Sırası (Banko!)",
          bullets: [
            "<strong>Kasılma Sırasında Değişenler:</strong> Z çizgileri birbirine yaklaşır → <strong>Sarkomer kısalır</strong>, <strong>I bandı daralır</strong>, <strong>H bandı daralır/kaybolur</strong>! <strong>DEĞİŞMEYENLER:</strong> <strong>A bandı boyu</strong>, <strong>aktin ve miyozin boyları</strong> ve <strong>kasın hacmi/kütlesi ASLA DEĞİŞMEZ!</strong> (Ca²⁺ sarkoplazmik retikulumdan sitoplazmaya çıkar; hem kasılma hem gevşemede <strong>ATP harcanır!</strong>)",
            "<strong>Kasın Enerji Kullanım Sırası:</strong> 1) Hazır <strong>ATP</strong> → 2) <strong>Kreatin Fosfat + ADP → Kreatin + ATP</strong> → 3) Glikoz (O₂'li solunum) → 4) Yetersiz O₂'de <strong>Laktik Asit Fermantasyonu</strong> → 5) Kas glikojeni → 6) Yağ & Protein!"
          ],
          table: {
            headers: ["Özellik", "Çizgili (İskelet) Kası", "Düz Kas", "Kalp Kası"],
            rows: [
              ["Hücre & Çekirdek", "Uzun silindirik, ÇOK çekirdekli (kenarda)", "Mekik şeklinde, TEK çekirdekli (ortada)", "Dallanmış silindirik, 1-2 çekirdekli (ortada)"],
              ["Bantlaşma & Kontrol", "Bantlaşma VAR · İstemli (Somatik)", "Bantlaşma YOK · İstemsiz (Otonom)", "Bantlaşma VAR · İstemsiz (Otonom, kendi ritmi)"],
              ["Çalışma & Yorulma", "Hızlı kasılır, çabuk yorulur (Laktik asit ✓)", "Yavaş, düzenli, yorulmaz", "Hızlı, ritmik, ömür boyu yorulmaz (bol mitokondri!)"]
            ]
          }
        }
      ]
    },
    {
      id: "ayt-bio-5",
      title: "Sindirim Sistemi Anatomisi, Hormonlar ve Emilim",
      tag: "Görselli · 11. Sınıf · Banko",
      diagrams: ["bio_digestion"],
      summary: "Organ bazlı mekanik/kimyasal sindirim tablosu, Gastrin-Sekretin-Kolesistokinin hormonları, karaciğer görevleri ve kan vs lenf emilim yolları.",
      sections: [
        {
          heading: "1. Kimyasal Sindirim Özet Tablosu & Hormonlar",
          table: {
            headers: ["Besin", "Ağız (Nötr)", "Mide (Asidik pH 2)", "İnce Bağırsak (Bazik pH 8)"],
            rows: [
              ["Karbonhidrat", "Amilaz (Pityalin): Nişasta → Maltoz + Dekstrin", "Sindirim YOK!", "Pankreas Amilazı + Bağırsak Maltaz, Sükraz, Laktaz → <strong>Glikoz, Fruktoz, Galaktoz</strong>"],
              ["Protein", "Sindirim YOK!", "Pepsin (HCl ile aktif): Protein → Polipeptit", "Pankreas Tripsin/Kimotripsin/Karboksipeptidaz + Bağırsak Aminopeptidaz/Dipeptidaz → <strong>Amino Asit</strong>"],
              ["Yağ (Lipit)", "Sindirim YOK!", "Sindirim YOK!", "Safra (<strong>Mekanik! Enzim yok!</strong>) + Pankreas <strong>Lipazı</strong> → <strong>Yağ Asidi + Gliserol</strong>"]
            ]
          },
          bullets: [
            "<strong>Sindirim Hormonları:</strong> <strong>Gastrin</strong> (mide → mide özsuyu) · <strong>Sekretin</strong> (onikiparmak → pankreastan <strong>HCO₃⁻</strong> + karaciğerde <strong>safra üretimi</strong>!) · <strong>Kolesistokinin</strong> (onikiparmak → safra kesesini kasarak safrayı <strong>Koledok</strong> kanalından + pankreastan enzimleri <strong>Wirsung</strong> kanalından <strong>Water kabarcığına</strong> döker!)."
          ]
        },
        {
          heading: "2. Karaciğer Görevleri ve Emilim Yolları (Kan vs Lenf!)",
          bullets: [
            "<strong>Kan Kılcalı Yolu (Glikoz, Amino Asit, B-C Vit., Su, Mineral):</strong> İnce bağırsak villusu → <strong>Kapı Toplardamarı</strong> → Karaciğer → Karaciğer Üstü Toplardamarı → Alt Ana Toplardamar → <strong>Sağ Kulakçık!</strong>",
            "<strong>Lenf Yolu (Yağ Asidi, Gliserol [Şilomikron!], A-D-E-K Vit.):</strong> İnce bağırsak lenf kılcalı → Peke Sarnıcı → Göğüs Lenf Kanalı → <strong>Sol Köprücük Altı Toplardamarı</strong> → Üst Ana Toplardamar → <strong>Sağ Kulakçık!</strong> (İki yol ilk kez <strong>Sağ Kulakçıkta</strong> birleşir!)",
            "<strong>Karaciğerin Hayati Görevleri:</strong> Safra üretimi (enzimsiz!), NH₃ → Üre (Ornitin döngüsü), glikoz↔glikojen, A-D-E-K ve Fe deposu, plazma proteinleri (albümin, fibrinojen, protrombin, heparin) sentezi, Kupffer ile yaşlı alyuvar yıkımı, katalaz ile H₂O₂ yıkımı!"
          ]
        }
      ]
    },
    {
      id: "ayt-bio-6",
      title: "Dolaşım Sistemi, Kalp Anatomisi, Lenf ve Bağışıklık",
      tag: "Görselli · 2 Atlas · 2020–2026: Her Yıl 1 Banko Soru!",
      diagrams: ["bio_heart_tr", "bio_heart_3d"],
      summary: "Kalbin çalışması (SA→AV→His→Purkinje), küçük/büyük dolaşım, damar kıyası, Starling hipotezi (ödem), lenf dolaşımı ve bağışıklığın 3 hattı (Aşı vs Serum).",
      sections: [
        {
          heading: "1. Kalp İletim Sistemi, Damarlar ve Starling Hipotezi",
          bullets: [
            "<strong>Kalp Atım İletim Sırası:</strong> <strong>SA Düğümü</strong> (sağ kulakçık duvarı — kulakçıklar kasılır) → <strong>AV Düğümü</strong> → <strong>His Demetleri</strong> → <strong>Purkinje Lifleri</strong> (karıncıklar alttan yukarı kasılır!). Kalp kasını besleyen damar <strong>Koroner Damarlar</strong>dır (aorttan ayrılır, kalp içindeki kandan beslenmez!).",
            "<strong>Damar Karşılaştırması:</strong> <strong>Kan Basıncı:</strong> Atar > Kılcal > Toplar · <strong>Akış Hızı:</strong> Atar > Toplar > Kılcal (kılcalların toplam kesit alanı en geniş olduğu için akış en yavaş → madde alışverişi!) · <strong>Toplam Çap:</strong> Kılcal > Toplar > Atar!",
            "<strong>Starling Hipotezi & Ödem:</strong> Atardamar ucunda Kan Basıncı (40 mmHg) > Ozmotik Basınç (25 mmHg) ⇒ madde dokuya geçer (süzülme). Toplardamar ucunda OB (25) > KB (15) ⇒ atıklar kana döner (emilim). <strong>Ödem Sebepleri:</strong> KB artışı (tansiyon/tuz), kan protein OB düşüşü, lenf tıkanıklığı, histamin artışı!"
          ]
        },
        {
          heading: "2. Lenf Sistemi ve Bağışıklık (Aşı vs Serum)",
          bullets: [
            "<strong>Lenf Dolaşımı:</strong> Lenf sıvısında <strong>alyuvar ve trombosit YOKTUR</strong> (ak kan — akyuvar/lenfosit boldur!). Lenf atardamarı yoktur, yalnız kılcal ve toplar + lenf düğümleri vardır!",
            "<strong>Savunmanın 3 Hattı:</strong> <strong>1. Hat (Özgül değil):</strong> Deri, mukus, HCl, lizozim · <strong>2. Hat (Özgül değil):</strong> Fagositoz (nötrofil/makrofaj), doğal katil hücre, <strong>interferon</strong> (virüse karşı!), ateş ve yangısal tepki (histamin!) · <strong>3. Hat (Özgül):</strong> <strong>B Lenfosit</strong> → Antikor (Sıvısal/Humoral bağışıklık) + hafıza · <strong>T Lenfosit</strong> → Doğrudan enfekte/kanserli hücreye saldırı (Hücresel bağışıklık!).",
            "<strong>Aşı vs Serum:</strong> <strong>Aşı (Aktif):</strong> Sağlıklıya antijen → uzun süreli, koruyucu, hafıza hücresi OLUŞUR! <strong>Serum (Pasif):</strong> Hastaya hazır antikor → kısa süreli, tedavi edici, hafıza OLUŞMAZ!"
          ]
        }
      ]
    },
    {
      id: "ayt-bio-7",
      title: "Solunum Sistemi ve Gazların Taşınması",
      tag: "Görselli · 2 Atlas · 11. Sınıf",
      diagrams: ["bio_respiration", "bio_alveolus"],
      summary: "Solunum organları, soluk alma-verme mekaniği, O₂ (HbO₂) ve CO₂ (HCO₃⁻) taşınma tepkimeleri, Bohr etkisi, CO zehirlenmesi ve yüksek irtifa adaptasyonu.",
      sections: [
        {
          heading: "1. Soluk Alma–Verme ve Solunumun Kontrolü",
          bullets: [
            "<strong>Soluk Alma (Aktif — ATP Harcanır):</strong> Diyafram kasılır ve <strong>düzleşir</strong>, kaburgalar arası kaslar kasılır → göğüs hacmi <strong>ARTAR</strong>, iç basınç <strong>DÜŞER</strong> (karın hacmi azalır, karın basıncı artar!) → hava akciğere dolar!",
            "<strong>Soluk Verme:</strong> Kaslar gevşer, diyafram kubbeleşir, akciğerin <strong>geri yaylanma basıncı</strong> (elastik lif + plevra sıvı gerilimi) havayı dışarı iter. <strong>Kontrol:</strong> Kanda <strong>CO₂ artınca pH DÜŞER</strong> → omurilik soğanı ve pons uyarılır → soluk alışverişi hızlanır! (Alveollerde yüzey gerilimini düşürüp yapışmayı önleyen lipoproteine <strong>Sürfaktan</strong> denir!)"
          ]
        },
        {
          heading: "2. O₂ ve CO₂ Taşınma Tepkimeleri (AYT Banko!)",
          bullets: [
            "<strong>O₂ Taşınması:</strong> %98 alyuvarda <strong>Hb + O₂ ⇄ HbO₂ (Oksihemoglobin)</strong>, %2 plazmada çözünmüş. <strong>Bohr Etkisi:</strong> Aktif dokularda CO₂ artıp pH düşünce hemoglobinin O₂'ye ilgisi azalır ve O₂'yi dokuya daha kolay bırakır!",
            "<strong>CO₂ Taşınması (~%70 Bikarbonat HCO₃⁻!):</strong> Doku kılcalında alyuvar içine giren CO₂, <strong>Karbonik Anhidraz</strong> enzimiyle: <strong>CO₂ + H₂O → H₂CO₃ → H⁺ + HCO₃⁻</strong>. H⁺ hemoglobine bağlanır (HbH), <strong>HCO₃⁻ plazmaya çıkıp akciğere taşınır!</strong> Akciğer kılcalında tepkime tersine döner ve CO₂ alveolden dışarı atılır! (%23 HbCO₂, %7 plazmada çözünmüş).",
            "<strong>Yükseklere Çıkıldıkça:</strong> O₂ kısmi basıncı düşer → soluk ve nabız hızlanır → böbrek <strong>eritropoietin</strong> salgılar → kemik iliğinde <strong>alyuvar üretimi ARTAR!</strong>"
          ]
        }
      ]
    },
    {
      id: "ayt-bio-8",
      title: "Üriner (Boşaltım) Sistem ve Nefron Anatomisi",
      tag: "Görselli · 2 Atlas · 11. Sınıf",
      diagrams: ["bio_kidney", "bio_nephron"],
      summary: "Böbrek katmanları, glomerulusun 3 özgün özelliği, süzülme-geri emilim-salgılama, nefron kanallarında madde taşınımı ve ADH/Aldosteron kontrolü.",
      sections: [
        {
          heading: "1. Glomerulus ve İdrar Oluşumunun 3 Aşaması",
          bullets: [
            "<strong>Glomerulusun 3 Farkı:</strong> 1) İki <strong>atardamar</strong> (getirici & götürücü) arasındadır → kan basıncı çok yüksek (~70 mmHg) ve damar boyunca <strong>sabit</strong> kalır · 2) Çift katlı yassı epitel (endotel + podosit) · 3) Yalnız tek yönlü <strong>süzülme</strong> olur (geri emilim YOK!).",
            "<strong>1) Süzülme (Glomerulus → Bowman):</strong> Kan basıncıyla pasif (<strong>ATP HARCANMAZ!</strong>). Su, glikoz, amino asit, üre, mineral, vitamin geçer; <strong>kan hücreleri, büyük plazma proteinleri ve yağ molekülleri GEÇMEZ!</strong>",
            "<strong>2) Geri Emilim (Nefron Kanalı → Kılcal):</strong> <strong>Proksimal tüp:</strong> Sağlıklı insanda glikoz ve amino asidin <strong>%100'ü</strong> geri emilir! <strong>Henle İnen Kol:</strong> Suya geçirgen (su emilir), tuza geçirimsiz! <strong>Henle Çıkan Kol:</strong> Tuza geçirgen (NaCl emilir), <strong>SUYA GEÇİRİMSİZ!</strong> <strong>Distal Tüp & Toplama Kanalı:</strong> <strong>ADH</strong> su emilimini, <strong>Aldosteron</strong> Na⁺/Cl⁻ emilimini (K⁺ atılımını) artırır; <strong>distal tüp üreye geçirimsizdir</strong> (üre toplama kanalından %50 pasif emilir!).",
            "<strong>3) Salgılama (Aktif Boşaltım — ATP Harcanır!):</strong> İlaç (penisilin), boya, amonyak, H⁺, K⁺ kılcallardan aktif taşımayla özellikle <strong>distal tüpe</strong> verilir."
          ]
        },
        {
          heading: "2. Böbrek Atardamarı vs Böbrek Toplardamarı (Klasik Soru!)",
          bullets: [
            "<strong>Toplardamarda DAHA AZ olanlar:</strong> Üre (en belirgin fark!), su, tuz, O₂ ve <strong>glikoz</strong> (böbrek hücreleri solunumda tükettiği için biraz azalır!).",
            "<strong>Toplardamarda DAHA FAZLA olan:</strong> CO₂! <strong>EŞİT olanlar:</strong> Alyuvar ve büyük plazma proteinleri! (Böbrek ayrıca uzun süreli açlıkta amino asit/gliserolden glikoz sentezler ve <strong>eritropoietin</strong> üretir!)"
          ]
        }
      ]
    },
    {
      id: "ayt-bio-9",
      title: "İnsanda Üreme Sistemi ve Embriyonik Gelişim",
      tag: "Görselli · Hormon Grafiği · 11. Sınıf",
      diagrams: ["bio_menstrual"],
      summary: "Spermatogenez/Oogenez farkları, 28 günlük menstrual döngü hormon grafikleri (FSH, LH, Östrojen, Progesteron), döllenme, plasenta ve segmentasyon→gastrulasyon.",
      sections: [
        {
          heading: "1. Spermatogenez vs Oogenez & Menstrual Döngü",
          bullets: [
            "<strong>Spermatogenez vs Oogenez:</strong> Erkekte 1 spermatogonyumdan (2n) mayozla <strong>4 eşit aktif sperm (n)</strong> oluşur (epididimiste hareket yeteneği kazanır!). Dişide 1 oogonyumdan (2n) sitoplazmanın eşitsiz bölünmesiyle <strong>1 büyük yumurta (ovum) + 3 küçük kutup hücresi</strong> (eriyip kaybolur!) oluşur.",
            "<strong>Menstrual Döngü 4 Evre (28 Gün):</strong> <strong>1) Folikül Evresi (1-14):</strong> FSH folikülü geliştirir → folikül Östrojen salgılar → rahim duvarı (endometriyum) kalınlaşır · <strong>2) Ovulasyon (~14. gün):</strong> <strong>LH zirve yapar</strong> → folikül yırtılır, ikincil oosit <strong>Fallopi tüpüne</strong> atılır (döllenme burada olur!) · <strong>3) Korpus Luteum (14-28):</strong> Yırtılan folikül sarı cisme dönüşür, bol <strong>Progesteron</strong> + az Östrojen salgılar → rahim embriyoya hazırlanır · <strong>4) Menstruasyon:</strong> Döllenme yoksa korpus luteum bozulur, progesteron düşer, endometriyum atılır! (Döllenme olursa embriyo <strong>hCG</strong> salgılar → korpus luteum bozulmaz!)"
          ]
        },
        {
          heading: "2. Embriyonik Gelişim ve Plasenta",
          bullets: [
            "<strong>Gelişim Sırası:</strong> <strong>Zigot → Segmentasyon</strong> (hızlı mitoz, hücre büyümez → <strong>Morula</strong> → içi boş <strong>Blastula</strong> — hücre sayısı ARTAR, toplam ağırlık AZALIR!) → <strong>Gastrulasyon</strong> (hücre göçüyle ektoderm, mezoderm, endoderm tabakaları!) → <strong>Organogenez</strong> (aktif genlerin farklılaşmasıyla doku/organlar!).",
            "<strong>Plasenta & Göbek Bağı:</strong> Anne ve bebeğin kanı <strong>ASLA KARIŞMAZ</strong> (madde alışverişi difüzyon/aktif taşımayla!). Göbek bağı atardamarı bebekten anneye <strong>kirli (CO₂/üre)</strong>, göbek bağı toplardamarı anneden bebeğe <strong>temiz (O₂/besin)</strong> kan taşır!"
          ]
        }
      ]
    },
    {
      id: "ayt-bio-10",
      title: "Komünite ve Popülasyon Ekolojisi",
      tag: "Görselli · 2020–2026: Her Yıl 1-2 Banko Soru!",
      diagrams: ["bio_ecology_pyramid"],
      summary: "Komünite etkileşimleri (simbiyoz, rekabet, av-avcı), kilit taşı & istilacı tür, süksesyon, ekoton, popülasyon yoğunluğu, J ve S büyüme eğrileri ve hayatta kalma eğrileri.",
      sections: [
        {
          heading: "1. Komünite Ekolojisi & Simbiyotik İlişkiler",
          bullets: [
            "<strong>Simbiyoz Türleri:</strong> <strong>Mutualizm (+/+):</strong> Liken (alg+mantar), baklagil+Rhizobium, insan bağırsağı+B/K bakterisi · <strong>Kommensalizm (+/0):</strong> Köpekbalığı + vantuzlu balık · <strong>Parazitizm (+/−):</strong> <strong>Ökse otu</strong> (yarı parazit — klorofilli, ksilemden su+mineral alır) vs <strong>Cinsaçı/Canavar otu</strong> (tam parazit — klorofilsiz, ksilem+floemden emer!) · <strong>Amensalizm (−/0):</strong> Ceviz ağacının altında ot bitmemesi!",
            "<strong>Kritik Kavramlar:</strong> <strong>Kilit Taşı Tür</strong> (sayısı az olsa bile yok olursa tüm ekosistem çöker: su samuru!) · <strong>Ekoton</strong> (iki komünite geçiş alanı — <strong>tür çeşitliliği FAZLA</strong>, birey sayısı az, rekabet yüksek!) · <strong>Süksesyon</strong> (sıralı değişim: Birincil → çıplak kaya/buzul sonrası sıfırdan; İkincil → yangın/kesim sonrası toprağı duran alanda!)."
          ]
        },
        {
          heading: "2. Popülasyon Dinamiği, Büyüme ve Hayatta Kalma Eğrileri",
          bullets: [
            "<strong>Popülasyon Büyüklüğü:</strong> ΔN = (Doğum + İç Göç) − (Ölüm + Dış Göç). <strong>Çevre Direnci</strong> (besin kıtlığı, alan darlığı, salgın, avcı) popülasyon büyüdükçe ARTAR!",
            "<strong>S Tipi vs J Tipi Büyüme:</strong> <strong>S tipi</strong> doğada en yaygındır (kuruluş → logaritmik artış → çevre direnciyle yavaşlama → <strong>Taşıma Kapasitesinde [K] denge!</strong>). <strong>J tipi</strong> çevre direnci yokmuş gibi üssel patlar ve ani çöküş yaşar (bakteri/böcek).",
            "<strong>Hayatta Kalma Eğrileri:</strong> <strong>Tip I</strong> (İnsan/büyük memeli: yavru bakımı yüksek, ileri yaşta ölüm) · <strong>Tip II</strong> (Kuş/kemirgen: her yaşta eşit ölüm riski) · <strong>Tip III</strong> (Midye/balık/böcek: çok yavru, erken yaşta yoğun ölüm!)."
          ]
        }
      ]
    },
    {
      id: "ayt-bio-11",
      title: "Genden Proteine, Nükleik Asitler ve Biyoteknoloji",
      tag: "Görselli · 2020–2026: Her Yıl 2 Banko Soru!",
      diagrams: ["bio_dna_protein"],
      summary: "DNA keşif deneyleri, yarı korunumlu replikasyon (Meselson-Stahl), enzimler (Helikaz, DNA Polimeraz, Ligaz), genetik şifre, santral dogma, polizom ve biyoteknoloji (PCR, CRISPR, klonlama).",
      sections: [
        {
          heading: "1. DNA Replikasyonu ve Enzimler",
          bullets: [
            "<strong>Replikasyon Enzimleri (Banko!):</strong> <strong>DNA Helikaz</strong> (hidrojen bağlarını kırıp sarmalı açar — ATP harcar!) · <strong>DNA Polimeraz</strong> (yeni zinciri 5' → 3' yönünde sentezler, hataları denetler!) · <strong>DNA Ligaz</strong> (kesintili sentezlenen Okazaki parçalarını fosfodiester bağıyla birleştirir!).",
            "<strong>Meselson–Stahl (N¹⁵ / N¹⁴):</strong> Ağır DNA (N¹⁵N¹⁵) normal (N¹⁴) ortamda 1. eşlenmede <strong>%100 melez</strong> (N¹⁵N¹⁴); 2. eşlenmede <strong>%50 melez + %50 normal</strong>; n. eşlenmede daima <strong>yalnız 2 adet melez</strong>, geri kalan (2ⁿ − 2) adet normal DNA olur!",
            "<strong>Prokaryot vs Ökaryot Replikasyon:</strong> Prokaryotta halkasal DNA'da <strong>1 replikasyon orijini</strong>; ökaryotta doğrusal uzun DNA'da <strong>çok sayıda replikasyon orijini</strong> vardır (süreyi kısaltır!)."
          ]
        },
        {
          heading: "2. Genetik Şifre, Protein Sentezi ve Biyoteknoloji",
          bullets: [
            "<strong>Kodon & Hesap Kuralları:</strong> 64 çeşit kodon vardır: <strong>AUG</strong> (Başlama — Metiyonin), <strong>UAA, UAG, UGA</strong> (3 Durdurma/Stop kodonu — <strong>amino asit şifrelemez, tRNA karşılığı YOKTUR!</strong> → 61 çeşit antikodon!). n amino asitlik polipeptit için mRNA'da <strong>en az (n+1) kodon</strong> = 3(n+1) nükleotit; <strong>(n−1) peptit bağı ve (n−1) su</strong> oluşur! <strong>Polizom (Poliribozom):</strong> Tek mRNA'ya birden çok ribozom bağlanarak aynı proteinden çok sayıda hızla üretir!",
            "<strong>Santral Dogma Yönü:</strong> DNA → (Replikasyon) → DNA → (Transkripsiyon) → mRNA → (Translasyon) → Protein! (Protein sentezi sırasında replikasyon ZORUNLU DEĞİLDİR; bölünmeyen sinir hücresi de protein sentezler!)",
            "<strong>Biyoteknoloji:</strong> <strong>Rekombinant DNA</strong> (Restriksiyon enzimi keser + DNA Ligaz plazmite yapıştırır → bakteride insan insülini!), <strong>PCR</strong> (DNA'yı tüpte milyonlarca kopyalama), <strong>DNA Parmak İzi</strong> (jel elektroforezi — akrabalık/suçlu tespiti), <strong>Klonlama (Dolly)</strong> (vücut hücresi çekirdeği çekirdeksiz yumurtaya aktarılır → kuzu çekirdek vericinin genetik kopyası, ama <strong>mitokondriyal DNA'sı yumurta vericiden</strong> gelir!)."
          ]
        }
      ]
    },
    {
      id: "ayt-bio-12",
      title: "Canlılarda Enerji Dönüşümleri (Fotosentez, Kemosentez, Solunum)",
      tag: "Görselli · 2 Atlas · 2020–2026: Her Yıl 2 Banko Soru!",
      diagrams: ["bio_photosynthesis", "bio_mitochondria"],
      summary: "Işığa bağımlı ve ışıktan bağımsız (Calvin) fotosentez evreleri, hız faktörleri (Engelmann), kemosentez, O₂'li solunumun 4 evresi (Glikoliz→Krebs→ETS) ve fermantasyon.",
      sections: [
        {
          heading: "1. Fotosentez ve Kemosentez (Karşılaştırma!)",
          bullets: [
            "<strong>Işığa Bağımlı Evre (Tilakoit Zar / Grana):</strong> Işık + Klorofil + H₂O (fotoliz) kullanılır → <strong>O₂ atmosfere verilir</strong> (O₂'nin kaynağı CO₂ DEĞİL, <strong>SU'dur!</strong>), <strong>ATP ve NADPH</strong> üretilip stromaya gönderilir!",
            "<strong>Işıktan Bağımsız Evre — Calvin (Stroma):</strong> <strong>CO₂</strong> tüketilir, ışığa bağımlı evreden gelen <strong>ATP ve NADPH</strong> harcanır → PGAL → Glikoz, amino asit (N eklenir!), yağ asidi, vitamin sentezlenir! (Işık doğrudan gerekmez ama ATP/NADPH gerektiği için karanlıkta durur; sıcaklık enzimleri etkilediği için burayı etkiler!)",
            "<strong>Engelmann Deneyi & Hız Faktörleri:</strong> Klorofil en çok <strong>Mor ve Kırmızı</strong> ışığı soğurur (fotosentez hızı en yüksek!), <strong>Yeşil</strong> ışığı yansıtır (en düşük!). Hızı sınırlayan <em>minimum kuralı</em> geçerlidir.",
            "<strong>Kemosentez (Sadece Prokaryot: Bakteri & Arke!):</strong> Işık ve klorofil KULLANMAZ; NH₃, NO₂⁻, H₂S, Fe²⁺ gibi inorganikleri oksitleyerek elde ettiği kimyasal enerjiyle gece-gündüz CO₂'den organik besin yapar (ürettiği O₂'yi atmosfere vermez, kendisi kullanır!)."
          ]
        },
        {
          heading: "2. O₂'li Solunum, O₂'siz Solunum ve Fermantasyon",
          bullets: [
            "<strong>O₂'li Solunum 4 Aşama (Ökaryotta):</strong> 1) <strong>Glikoliz (Sitoplazma — TÜM canlılarda ortak!):</strong> Glikoz → 2 Pirüvat + 2 net ATP + 2 NADH · 2) <strong>Pirüvat Oksidasyonu (Mitokondri Matriks):</strong> 2 Pirüvat → 2 Asetil-CoA + 2 CO₂ + 2 NADH · 3) <strong>Krebs Döngüsü (Matriks):</strong> 4 CO₂ + 2 ATP + 6 NADH + 2 FADH₂ · 4) <strong>ETS / Oksidatif Fosforilasyon (Krista — En Çok ATP Burada!):</strong> NADH/FADH₂ elektronları ETS'den geçer, <strong>son elektron alıcısı O₂</strong> olup H₂O oluşur (~30-32 net ATP!).",
            "<strong>Fermantasyon (ETS ve O₂ YOK, Sitoplazmada!):</strong> Yalnız glikolizde 2 net ATP üretilir! Son ürün evresinde <strong>ATP üretilmez/harcanmaz</strong> — tek amacı NADH'ı yükseltgeyip <strong>NAD⁺'yi yenilemektir</strong>! <strong>Etil Alkol</strong> (maya/şarap): <strong>CO₂ ÇIKAR</strong> (hamur kabarır!) · <strong>Laktik Asit</strong> (çizgili kas/yoğurt): <strong>CO₂ ÇIKMAZ!</strong>",
            "<strong>O₂'siz Solunum vs Fermantasyon:</strong> O₂'siz solunumda (bazı prokaryotlar) <strong>ETS VARDIR</strong> ve son elektron alıcısı O₂ dışındaki inorganiklerdir (NO₃⁻, SO₄²⁻, Fe³⁺ → fermantasyondan daha çok ATP üretir!)."
          ]
        }
      ]
    },
    {
      id: "ayt-bio-13",
      title: "Bitki Biyolojisi (Dokular, Hormonlar, Taşınım ve Üreme)",
      tag: "Görselli · 2020–2026: 1-2 Banko Soru!",
      diagrams: ["bio_stoma"],
      summary: "Meristem/temel/iletim/örtü dokuları, 5 bitki hormonu, tropizma/nasti hareketleri, ksilem (kohezyon-gerilim) vs floem (basınç-akış), fotoperiyodizm ve çift döllenme.",
      sections: [
        {
          heading: "1. Bitkisel Dokular, Hormonlar ve Hareketler",
          bullets: [
            "<strong>4 Ana Doku:</strong> <strong>Meristem</strong> (bölünür: uç/primer boyuna; kambiyum/sekonder enine büyüme & yaş halkası!) · <strong>Temel</strong> (Parankima: özümleme/depo; Kollenkima: canlı destek; Sklerankima: ölü sert destek!) · <strong>Örtü</strong> (Epidermis: canlı, kloroplastsız, kütikula + stoma/tüy/hidatot; Peridermis: yaşlı gövde mantar doku + lentisel!) · <strong>İletim</strong> (<strong>Ksilem/Odun:</strong> ÖLÜ, tek yönlü kökten yaprağa su+mineral; <strong>Floem/Soymuk:</strong> CANLI, çift yönlü organik besin!).",
            "<strong>5 Bitki Hormonu:</strong> <strong>Oksin</strong> (boyuna uzama, fototropizma — ışığın GELMEDİĞİ gölge tarafta birikip orayı uzatarak ışığa büker!) · <strong>Giberellin</strong> (gövde uzaması, <strong>tohum çimlenmesi</strong> — uykuyu kırar!) · <strong>Sitokinin</strong> (mitoz, yaprak yaşlanmasını geciktirir!) · <strong>Etilen (GAZ!)</strong> (meyve olgunlaşması, yaprak dökümü!) · <strong>Absisik Asit — ABA</strong> (stres hormonu — <strong>tohum dormansisini korur</strong>, kuraklıkta stomayı kapatır!).",
            "<strong>Tropizma vs Nasti:</strong> Tropizma uyaranın <strong>yönüne bağlıdır</strong> (oksinle asimetrik büyüme). Nasti <strong>yöne bağlı DEĞİLDİR</strong> (turgor basıncı değişimi — küstüm otu!)."
          ]
        },
        {
          heading: "2. Madde Taşınımı ve Kapalı Tohumlularda Çift Döllenme",
          bullets: [
            "<strong>Ksilemde Su Taşınımı (Etkiliden Etkisize):</strong> 1) <strong>Terleme–Kohezyon–Gerilim</strong> (en etkili — ATP harcanmaz!) · 2) Kılcallık · 3) Kök Basıncı (gece nemli havada hidatotlardan <strong>gutasyon/damlama</strong>!). <strong>Floemde Besin Taşınımı (Basınç–Akış Teorisi):</strong> Kaynaktan (yaprak) kalburlu boruya aktif yükleme → su girer (turgor artar) → havuza (kök/meyve) basınçla akış!",
            "<strong>Kapalı Tohumlularda Çift Döllenme (ÖSYM Banko!):</strong> Polendeki generatif çekirdek mitozla 2 sperm (n) üretir: <strong>1) 1. Sperm (n) + Yumurta (n) → Zigot (2n) → Embriyo</strong> · <strong>2) 2. Sperm (n) + 2 Polar Çekirdek (n+n) → Triploit Çekirdek (3n) → Endosperm (Besi Doku)!</strong>",
            "<strong>Tohum Çimlenmesi Şartları (SOS!):</strong> <strong>S</strong>u + <strong>O</strong>ksijen + Uygun <strong>S</strong>ıcaklık! Çimlenmede <strong>ışık ve toprak ŞART DEĞİLDİR</strong> (fotosentez yapmaz, kuru ağırlık azalır!)."
          ]
        }
      ]
    }
  ]
});
