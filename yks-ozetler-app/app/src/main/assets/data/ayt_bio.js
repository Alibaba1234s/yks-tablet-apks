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
      tag: "Görselli · 11. Sınıf · Banko",
      diagrams: ["bio_neuron", "bio_synapse", "bio_brain"],
      summary: "Nöron ve glia hücreleri, aksiyon potansiyeli (Na⁺/K⁺), kimyasal sinaps, seçici direnç, beynin anatomik bölümleri, omurilik refleks yayı ve çevresel sinir sistemi.",
      sections: [
        {
          heading: "Nöron Çeşitleri & Destek Hücreleri (Glia)",
          bullets: [
            "<strong>Görevine Göre 3 Nöron:</strong> <strong>Duyu nöronu</strong> (reseptör → MSS; zarar görürse uyarı hissedilmez ama el oynatılabilir — lokal anestezi!), <strong>Ara nöron</strong> (MSS'de değerlendirme; zarar görürse felç), <strong>Motor nöron</strong> (MSS → kas/bez efektörü; zarar görürse hissedilir ama tepki verilemez — botoks!).",
            "<strong>Glia (Nöroglia) Hücreleri:</strong> <strong>Schwann</strong> (ÇSS'de miyelin üretir), <strong>Oligodendrosit</strong> (MSS'de miyelin üretir), <strong>Astrosit</strong> (kan-beyin bariyeri + besleme), <strong>Mikroglia</strong> (fagositoz / savunma), <strong>Ependim</strong> (BOS üretimi). Olgun nöronlarda sentrozom yoktur, bölünmezler!"
          ]
        },
        {
          heading: "İmpuls İletimi — Anatomik & Fizyolojik Kurallar",
          bullets: [
            "<strong>Ya Hep Ya Hiç Prensibi:</strong> Tek bir nöron eşik değer altındaki uyarılara hiç tepki vermez; eşik değer ve üstüne daima <strong>aynı şiddet ve hızda</strong> impuls oluşturur. (Uyarı şiddeti artarsa tek nöronda impuls hızı ve genliği DEĞİŞMEZ — sadece <strong>impuls frekansı / sayısı</strong> ve uyarılan nöron sayısı artar!)",
            "<strong>İmpuls Hızını Artıranlar:</strong> 1) Miyelin kılıf (atlamalı iletim ~120 m/s vs miyelinsiz ~12 m/s), 2) Akson çapının geniş olması (iç direnç düşer), 3) Ranvier boğum sayısının az olması.",
            "<strong>Meninges (Beyin Zarları — Dıştan İçe):</strong> <strong>Sert Zar</strong> (kafatasına yapışık, mekanik koruma) → <strong>Örümceksi Zar</strong> → <strong>İnce Zar</strong> (kan damarlarınca zengin, beyni besler). Örümceksi ile İnce zar arasında <strong>BOS (Beyin-Omurilik Sıvısı)</strong> bulunur."
          ]
        },
        {
          heading: "Omurilik Refleks Yayı (El İğneye Batınca Sıralama)",
          bullets: [
            "<strong>Reseptör → Duyu Nöronu (Arka / Dorsal Kök) → Ara Nöron (Boz Madde) → Motor Nöron (Ön / Ventral Kök) → Efektör Kas.</strong>",
            "Diz kapağı refleksinde ara nöron YOKTUR (sadece duyu + motor — 2 nöronlu!). Beyin ve beyincikte <strong>dışta BOZ, içte AK madde</strong>; omurilik ve omurilik soğanında <strong>dışta AK, içte BOZ madde</strong> bulunur!"
          ]
        }
      ],
      callout: {
        type: "warn",
        title: "ÖSYM'nin Sevdiği İnce Detay",
        text: "Sıcak bir cisme dokunulduğunda el ÖNCE omurilik refleksiyle çekilir, sıcaklık ve acı SONRA beyin kabuğunda (uç beyinde) algılanır! Sağ elden gelen sinirler omurilikte çapraz yapıp sol beyin yarım küresine gider."
      }
    },
    {
      id: "ayt-bio-2",
      title: "Endokrin Sistem (Hormonlar ve Geri Bildirim)",
      tag: "Görselli · 11. Sınıf · Kesin Soru",
      diagrams: ["bio_endocrine"],
      summary: "Hormonların etki mekanizması, hipofiz ön/arka lob hormonları, tiroid-paratiroid, böbrek üstü bezleri, pankreas ve eşeysel bezlerin eksiklik/fazlalık hastalıkları.",
      sections: [
        {
          heading: "Tüm Endokrin Bezler & Hastalıklar Tablosu",
          table: {
            headers: ["Bez", "Hormon", "Hedef & Görev", "Bozukluk (Eksik / Fazla)"],
            rows: [
              ["Hipofiz (Ön)", "STH (Büyüme)", "Kemik ve kaslarda protein sentezi, mitoz artışı", "Çocukta az: Cücelik · Çok: Devlik · Yetişkinde çok: Akromegali"],
              ["Hipofiz (Ön)", "TSH / ACTH / FSH / LH / LTH", "Tiroidi, adrenal kabuğu, yumurtalık/testisi uyarır; LTH (Prolaktin) süt bezlerini ve annelik içgüdüsünü geliştirir", "Hedef bezlerin salgı düzenini belirler"],
              ["Hipofiz (Arka — Depo!)", "ADH (Vazopressin) & Oksitosin", "ADH: Nefrondan su geri emilimi · Oksitosin: Rahim kasılması + süt salınımı", "ADH eksikliği: Şekersiz Şeker Hastalığı (çok sulu idrar, kan şekeri normal!)"],
              ["Tiroid", "Tiroksin (İyotlu) & Kalsitonin", "Tiroksin: Tüm vücut hücrelerinde O₂'li solunum/metabolizma · Kalsitonin: Kandan kemiğe Ca²⁺", "İyot eksik: Basit guatr · Çocukta az: Kretenizm · Çok: Graves (İç guatr)"],
              ["Paratiroid", "Parathormon (PTH)", "Kemikten kana Ca²⁺ geçirir, böbrekte Ca²⁺ emilimini ve D vit. aktivasyonunu artırır", "Eksik: Tetani (ağrılı kas kasılması) · Fazla: Böbrek taşı & kemik erimesi"],
              ["Pankreas", "İnsülin (β) & Glukagon (α)", "İnsülin kan şekerini düşürür (hücreye glikoz girişi); Glukagon artırır (karaciğerde glikojen yıkımı)", "Tip-1 Diyabet (otoimmün insülin yok) · Tip-2 Diyabet (reseptör direnci)"],
              ["Böbrek Üstü", "Kortizol, Aldosteron (Kabuk) · Adrenalin (Öz)", "Kortizol: Stres, kan şekeri ↑ · Aldosteron: Na⁺/Cl⁻ tutar, K⁺ atar · Adrenalin: Sempatik etki", "Aldosteron eksikliği: Addison (Tunç) Hastalığı"]
            ]
          }
        }
      ],
      callout: {
        type: "tip",
        title: "Hormonların Taşınma Kuralı",
        text: "Hormonlar kanla tüm vücuda taşınır ama SADECE kendilerine özgü reseptörü olan hedef organ hücrelerini etkiler. Protein yapılı hormonların reseptörü hücre ZARINDA; steroit yapılıların reseptörü hücre İÇİNDE bulunur."
      }
    },
    {
      id: "ayt-bio-3",
      title: "Duyu Organları Anatomisi (Göz, Kulak, Burun, Dil, Deri)",
      tag: "Görselli · 11. Sınıf",
      diagrams: ["bio_eye", "bio_eye_3d", "bio_ear"],
      summary: "Beş duyu organındaki reseptör tipleri, göz tabakaları ve göz uyumu, kulakta işitme-denge mekanizması, koku adaptasyonu ve deri katmanları.",
      sections: [
        {
          heading: "Reseptör Tipleri & Göz Uyumu",
          bullets: [
            "<strong>Reseptörler:</strong> Fotoreseptör (Göz: <em>Çubuk</em> = siyah-beyaz/loş ışık, <em>Koni</em> = renkli/aydınlık), Mekanoreseptör (Kulak & Deri), Kemoreseptör (Burun & Dil — mukus/tükürükte çözünme şart!), Termoreseptör (Deri).",
            "<strong>Yakına Bakarken Göz Uyumu:</strong> Kirpiksi kaslar kasılır → Mercek bağları gevşer → <strong>Mercek şişkinleşir (kırıcılığı ARTAR)</strong> → Göz bebeği küçülür. (Uzağa bakarken tam tersi!)",
            "<strong>Koku Adaptasyonu:</strong> Aynı kokuya uzun süre maruz kalınca koku reseptörleri çabuk yorulur; ancak farklı bir koku anında algılanır. Koku impulsları <strong>talamusa uğramadan</strong> doğrudan uç beyne gider!",
            "<strong>Deri (Epidermis + Dermis):</strong> Üst deride (epidermis) kan damarı ve sinir YOKTUR (en üstte ölü keratinli korun tabakası, altta renk veren melaninli Malpighi tabakası). Kan damarları, ter/yağ bezleri, kıl kökleri ve dokunma cisimcikleri (Meissner, Pacini) <strong>alt deride (dermis)</strong> yer alır."
          ]
        }
      ]
    },
    {
      id: "ayt-bio-4",
      title: "Destek ve Hareket Sistemi (Kemik, Kıkırdak, Kas Sarkomeri)",
      tag: "Görselli · 11. Sınıf",
      diagrams: ["bio_muscle"],
      summary: "Kemik dokusu anatomisi (periost, Havers-Volkmann, kırmızı/sarı ilik), eklem türleri, düz/kalp/çizgili kas farkları ve Huxley kayan iplikler hipotezi.",
      sections: [
        {
          heading: "Kemik Anatomisi & Kıkırdak Çeşitleri",
          bullets: [
            "<strong>Uzun Kemik Yapısı:</strong> Dışta <strong>Periost</strong> (kemik zarı: enine büyüme, beslenme, kırık onarımı), uçlarda <strong>Epifiz Plağı</strong> (kıkırdak — boyuna uzamayı sağlar!), baş kısımda <strong>Süngerimsi Kemik</strong> (kırmızı kemik iliği → kan hücresi üretir), gövdede <strong>Sıkı (Sert) Kemik</strong> (Havers boyuna + Volkmann enine kanalları; merkezinde sadece uzun kemikte bulunan <strong>sarı kemik iliği</strong>!).",
            "<strong>Kıkırdak Dokusu:</strong> Kan damarı ve sinir YOKTUR (bağ dokudan difüzyonla beslenir!). 3 tip: <em>Hiyalin</em> (soluk borusu, kaburga uçları, eklem başı), <em>Elastik</em> (kulak kepçesi, östaki, epiglottis), <em>Fibröz</em> (omurlar arası diskler — basınca en dayanıklı!)."
          ]
        },
        {
          heading: "3 Kas Tipi Karşılaştırma",
          table: {
            headers: ["Özellik", "Çizgili (İskelet) Kası", "Düz Kas", "Kalp Kası"],
            rows: [
              ["Hücre & Çekirdek", "Uzun silindirik, ÇOK çekirdekli (kenarda)", "Mekik şeklinde, TEK çekirdekli (ortada)", "Dallanmış silindirik, 1-2 çekirdekli (ortada)"],
              ["Bantlaşma & Kontrol", "Enine bantlaşma VAR · İstemli (Somatik)", "Bantlaşma YOK · İstemsiz (Otonom)", "Bantlaşma VAR · İstemsiz (Otonom, kendi ritmi)"],
              ["Çalışma & Yorulma", "Hızlı kasılır, çabuk yorulur (Laktik asit yapabilir!)", "Yavaş, düzenli, yorulmaz", "Hızlı, ritmik, ömür boyu yorulmaz (bol mitokondri!)"]
            ]
          }
        }
      ]
    },
    {
      id: "ayt-bio-5",
      title: "Sindirim Sistemi Anatomisi ve Enzimleri",
      tag: "Görselli · 11. Sınıf · Banko",
      diagrams: ["bio_digestion"],
      summary: "Sindirim kanalı organları, hormonlar (Gastrin, Sekretin, Kolesistokinin), karaciğer-pankreas salgıları ve ince bağırsak villuslarından kan/lenf emilimi.",
      sections: [
        {
          heading: "Sindirim Hormonları (Karıştırma!)",
          bullets: [
            "<strong>Gastrin (Mide → Kan → Mide):</strong> Mide özsuyu (HCl + pepsinojen) salgılanmasını uyarır. (Mide kendini mukus, pepsinojenin pasif salgılanması ve enterogastrin ile korur!)",
            "<strong>Sekretin (Onikiparmak Bağırsağı):</strong> 1) Pankreastan <strong>HCO₃⁻ (bikarbonat)</strong> salgılatarak asidik kimusu nötralize eder, 2) Karaciğerde <strong>safra üretimini</strong> uyarır.",
            "<strong>Kolesistokinin (Onikiparmak Bağırsağı):</strong> 1) Safra kesesini kasarak <strong>safrayı Koledok kanalından</strong> döker, 2) Pankreastan <strong>sindirim enzimlerini</strong> (amilaz, lipaz, tripsinojen) Wirsung kanalından döker!"
          ]
        },
        {
          heading: "Karaciğerin Hayati Görevleri",
          bullets: [
            "Safra üretimi (yağların mekanik sindirimi + A,D,E,K emilimi — <strong>ENZİM İÇERMEZ!</strong>), zehirli amonyağı (NH₃) üreye çevirme (Ornitin döngüsü), glikoz↔glikojen depolama, A-D-E-K ve demir depolama, plazma proteinleri (albümin, fibrinojen, protrombin, heparin) sentezi, yaşlı alyuvarları Kupffer hücreleriyle parçalama."
          ]
        }
      ]
    },
    {
      id: "ayt-bio-6",
      title: "Dolaşım Sistemi, Kalp Anatomisi, Lenf ve Bağışıklık",
      tag: "Görselli · 11. Sınıf · Banko",
      diagrams: ["bio_heart_tr", "bio_heart_3d"],
      summary: "Kalp tabakaları, kapakçıklar, damar türleri, Starling hipotezi (ödem sebepleri), kan hücreleri, lenf dolaşımı ve özgül/özgül olmayan bağışıklık.",
      sections: [
        {
          heading: "Atardamar · Kılcal Damar · Toplardamar Farkları",
          bullets: [
            "<strong>Kan Basıncı Sırası:</strong> Atardamar &gt; Kılcal &gt; Toplardamar. <strong>Kan Akış Hızı:</strong> Atardamar &gt; Toplardamar &gt; Kılcal (kılcalların toplam kesit alanı en geniş olduğu için akış en yavaştır → madde alışverişine zaman tanır!).",
            "<strong>Toplardamarda Kanı Kalbe Taşıyanlar:</strong> İskelet kaslarının sıkıştırması, tek yönlü açılan kapakçıklar (kalbin altındaki toplardamarlarda!), kulakçık gevşemesindeki emme kuvveti ve soluk alma sırasında göğüs içi negatif basınç.",
            "<strong>Ödem (Doku Sıvısı Birikimi) Sebepleri:</strong> Kılcal kan basıncının artması (tansiyon/tuz), kan protein ozmotik basıncının düşmesi, lenf damarlarının tıkanması, histamin artışı (kılcal geçirgenlik artışı)."
          ]
        },
        {
          heading: "Bağışıklık (Savunmanın 3 Hattı) & Aşı–Serum Farkı",
          bullets: [
            "<strong>1. Hat (Özgül değil):</strong> Deri, mukus, HCl, gözyaşı (lizozim). <strong>2. Hat (Özgül değil):</strong> Fagositoz (nötrofil/makrofaj), doğal katil hücreler, interferon (virüse karşı!), ateş ve yangısal tepki (histamin).",
            "<strong>3. Hat (Özgül Bağışıklık — Lenfositler):</strong> <strong>B Lenfositleri</strong> → Antikor üretir (Sıvısal / Humoral bağışıklık) + Hafıza hücreleri. <strong>T Lenfositleri</strong> → Doğrudan enfekte/kanserli hücreye saldırır (Hücresel bağışıklık).",
            "<strong>Aşı (Aktif Bağışıklık):</strong> Sağlıklı kişiye zayıflatılmış antijen verilir → uzun süreli, koruyucu, hafıza hücresi oluşur! <strong>Serum (Pasif Bağışıklık):</strong> Hasta kişiye hazır antikor verilir → kısa süreli, tedavi edici, hafıza hücresi OLUŞMAZ!"
          ]
        }
      ]
    },
    {
      id: "ayt-bio-7",
      title: "Solunum Sistemi ve Gazların Taşınması",
      tag: "Görselli · 11. Sınıf",
      diagrams: ["bio_respiration", "bio_alveolus"],
      summary: "Solunum yolları (burun→alveol), plevra zarı, diyafram mekaniği, O₂'nin hemoglobinle (HbO₂) ve CO₂'nin bikarbonat (HCO₃⁻) hâlinde taşınması, Bohr etkisi ve vurgun.",
      sections: [
        {
          heading: "Kritik Sınav Bilgileri",
          bullets: [
            "<strong>O₂ Taşınımı:</strong> %98 alyuvarda <strong>Oksihemoglobin (HbO₂)</strong>, %2 plazmada çözünmüş. <strong>CO₂ Taşınımı:</strong> ~%70 plazmada <strong>HCO₃⁻ (bikarbonat)</strong>, %23 alyuvarda <strong>Karbominohemoglobin (HbCO₂)</strong>, %7 plazmada çözünmüş.",
            "<strong>CO (Karbonmonoksit) Zehirlenmesi:</strong> CO, hemoglobine O₂'den ~200 kat daha sıkı bağlanır ve kolay ayrılmaz → dokular oksijensiz kalır!",
            "<strong>Yükseklere Çıkıldıkça:</strong> O₂ kısmi basıncı düşer → soluk alışverişi ve nabız hızlanır → böbrekten salınan <strong>eritropoietin</strong> hormonuyla kemik iliğinde <strong>alyuvar sayısı artar</strong>."
          ]
        }
      ]
    },
    {
      id: "ayt-bio-8",
      title: "Üriner (Boşaltım) Sistem ve Nefron Anatomisi",
      tag: "Görselli · 11. Sınıf · Banko",
      diagrams: ["bio_kidney", "bio_nephron"],
      summary: "Böbreğin kabuk/öz/havuzcuk yapısı, Malpighi cisimciği, çift katlı glomerulus kılcalı, süzülme-geri emilim-salgılama ve ADH/Aldosteron kontrolü.",
      sections: [
        {
          heading: "Glomerulus Kılcalını Vücut Kılcalından Ayıran 3 Özellik",
          bullets: [
            "1) İki <strong>atardamar</strong> (getirici & götürücü) arasında yer alır → kan basıncı çok yüksek (~70 mmHg) ve damar boyunca <strong>sabit</strong> kalır.",
            "2) Yüksek basınca dayanmak için <strong>çift katlı yassı epitel</strong> (endotel + podosit) ile çevrilidir.",
            "3) Yalnızca tek yönlü <strong>süzülme</strong> gerçekleşir, geri emilim olmaz! Süzülmede <strong>ATP harcanmaz</strong> (kan basıncıyla pasif!).",
            "<strong>Böbrek Atardamarı vs Böbrek Toplardamarı:</strong> Toplardamarda üre, su, tuz ve O₂ DAHA AZ; CO₂ DAHA FAZLA; plazma proteini ve alyuvar EŞİT; glikoz ise böbrek hücreleri solunumda tükettiği için toplardamarda biraz daha azdır!"
          ]
        }
      ]
    },
    {
      id: "ayt-bio-9",
      title: "İnsanda Üreme Sistemi ve Embriyonik Gelişim",
      tag: "11. Sınıf · Menstrual Döngü!",
      summary: "Spermatogenez/Oogenez farkları, menstrual döngünün 4 evresi (FSH, LH, Östrojen, Progesteron grafikleri), döllenme ve segmentasyon→gastrulasyon.",
      sections: [
        {
          heading: "Menstrual Döngü (28 Gün) — 4 Evre",
          bullets: [
            "<strong>1. Folikül Evresi (1-14. gün):</strong> Hipofizden <strong>FSH</strong> artar → folikül gelişir, <strong>Östrojen</strong> salgılanır (rahim duvarı/endometriyum kalınlaşır).",
            "<strong>2. Ovulasyon (~14. gün):</strong> <strong>LH</strong> zirve yapar → folikül yırtılır ve ikincil oosit <strong>Fallopi tüpüne (yumurta kanalı)</strong> atılır. Döllenme Fallopi tüpünde gerçekleşir!",
            "<strong>3. Korpus Luteum (14-28. gün):</strong> Yırtılan folikül sarı cisme dönüşür; bol <strong>Progesteron</strong> + az Östrojen salgılar → endometriyum embriyonun tutunmasına hazır hâle gelir.",
            "<strong>4. Menstruasyon:</strong> Döllenme olmazsa korpus luteum bozulur, progesteron düşer ve endometriyum parçalanarak atılır. (Döllenme olursa embriyo <strong>hCG</strong> salgılar, korpus luteum bozulmaz!)"
          ]
        },
        {
          heading: "Embriyonik Gelişim Basamakları",
          bullets: [
            "<strong>Zigot → Segmentasyon</strong> (hızlı mitoz, hücre büyümeye vakit bulamaz → <strong>Morula</strong> → içi boş <strong>Blastula</strong> — toplam ağırlık azalır, hücre sayısı artar!) → <strong>Gastrulasyon</strong> (hücre göçüyle ektoderm/mezoderm/endoderm tabakaları oluşur) → <strong>Organogenez</strong> (aktif genlerin farklılaşmasıyla organlar!)."
          ]
        }
      ]
    },
    {
      id: "ayt-bio-10",
      title: "Komünite ve Popülasyon Ekolojisi",
      tag: "11. Sınıf · Kesin Soru",
      summary: "Simbiyotik ilişkiler (mutualizm, kommensalizm, parazitizm), süksesyon, ekoton, J ve S büyüme eğrileri ile hayatta kalma eğrileri.",
      sections: [
        {
          heading: "Simbiyoz, Süksesyon ve Popülasyon Dinamiği",
          bullets: [
            "<strong>Mutualizm (+/+):</strong> Her iki tür yarar görür (liken: alg+mantar; baklagil+Rhizobium; insan bağırsağı+B,K bakterisi). <strong>Kommensalizm (+/0):</strong> Köpekbalığı + vantuzlu balık. <strong>Parazitizm (+/−):</strong> Ökse otu (yarı parazit — fotosentez yapar, ksilemden su+mineral alır) vs Cinsaçı/Canavar otu (tam parazit — klorofilsiz, ksilem+floemden emer!). <strong>Amensalizm (−/0):</strong> Ceviz ağacının altında ot bitmemesi.",
            "<strong>Ekoton (Geçiş Bölgesi):</strong> İki komünitenin kesişimi → <strong>tür çeşitliliği FAZLA</strong>, birey sayısı az, rekabet yüksek!",
            "<strong>S Tipi Büyüme:</strong> Çevre direnci arttıkça büyüme yavaşlar ve <strong>Taşıma Kapasitesinde (K)</strong> dengelenir. (J tipinde çevre direnci başta yok, sonra ani çöküş!)"
          ]
        }
      ]
    },
    {
      id: "ayt-bio-11",
      title: "Genden Proteine, Nükleik Asitler ve Biyoteknoloji",
      tag: "Görselli · 12. Sınıf · Banko",
      diagrams: ["bio_dna_protein"],
      summary: "DNA keşif deneyleri (Griffith, Avery, Hershey-Chase), yarı korunumlu replikasyon (Meselson-Stahl), protein sentezi, genetik mühendisliği, PCR, CRISPR ve klonlama.",
      sections: [
        {
          heading: "Replikasyon, Kodon Hesapları ve Biyoteknoloji",
          bullets: [
            "<strong>Meselson–Stahl (N¹⁵ / N¹⁴):</strong> Ağır DNA (N¹⁵N¹⁵) normal (N¹⁴) ortamda 1 kez eşlenirse %100 melez (N¹⁵N¹⁴); 2. eşlenmede %50 melez + %50 normal oluşur (her zaman sadece 2 zincir N¹⁵ kalır!).",
            "<strong>Ökaryot vs Prokaryot Replikasyon:</strong> Prokaryotta halkasal DNA'da <strong>tek replikasyon orijini</strong>; ökaryotta doğrusal uzun DNA'da <strong>çok sayıda replikasyon orijini</strong> vardır (hız kazandırır!).",
            "<strong>Protein Sentezi Hesabı:</strong> n amino asitlik bir polipeptit için mRNA'da <strong>en az (n+1) kodon</strong> (1'i stop kodonu!) = 3(n+1) nükleotit gerekir; <strong>(n−1) peptit bağı ve (n−1) su</strong> oluşur!",
            "<strong>Biyoteknoloji:</strong> <strong>Rekombinant DNA</strong> (restriksiyon enzimi keser, DNA ligaz yapıştırır → bakteride insan insülini!), <strong>PCR</strong> (DNA'yı kısa sürede milyonlarca kopyalama), <strong>Klonlama (Dolly)</strong> (çekirdeği alınan yumurtaya vücut hücresi çekirdeği aktarılır — kuzu çekirdek vericinin genetik kopyasıdır, ama mitokondriyal DNA'sı yumurta vericiden gelir!)."
          ]
        }
      ]
    },
    {
      id: "ayt-bio-12",
      title: "Canlılarda Enerji Dönüşümleri (Fotosentez, Kemosentez, Solunum)",
      tag: "Görselli · 12. Sınıf · Banko",
      diagrams: ["bio_photosynthesis", "bio_mitochondria"],
      summary: "Fotosentez tepkimeleri, fotosentez hızını etkileyen faktörler (Engelmann deneyi), kemosentez, O₂'li/O₂'siz solunum ve etil alkol/laktik asit fermantasyonu.",
      sections: [
        {
          heading: "Fotosentez vs Kemosentez & Fermantasyon Farkları",
          bullets: [
            "<strong>Fotosentezde H₂O vs H₂S:</strong> Bitki, alg ve siyanobakteriler H kaynağı olarak H₂O kullanır ve <strong>O₂ üretir</strong>; kükürt bakterileri H₂S kullanır, <strong>S (kükürt)</strong> açığa çıkarır (O₂ çıkmaz!).",
            "<strong>Kemosentez (Sadece Prokaryot: Bakteri & Arke!):</strong> Işık ve klorofil KULLANMAZ; inorganik maddeleri (NH₃, H₂S, Fe²⁺) oksitleyerek elde ettiği kimyasal enerjiyle gece-gündüz CO₂'den organik besin sentezler! (Ürettiği O₂'yi atmosfere vermez, kendisi tüketir.)",
            "<strong>Fermantasyon (Son Elektron Alıcısı Organiktir, ETS YOKTUR!):</strong> Sitoplazmada gerçekleşir, glikoliz sonrası son ürün evresinde <strong>NADH yükseltgenip NAD⁺ yenilenir</strong> (glikolizin devamı için şart!). Etil alkolde (maya/şarap) CO₂ çıkar (hamur kabarır!); laktik asitte (çizgili kas/yoğurt bakterisi) <strong>CO₂ ÇIKMAZ</strong>!"
          ]
        }
      ]
    },
    {
      id: "ayt-bio-13",
      title: "Bitki Biyolojisi (Dokular, Hormonlar, Taşınım, Üreme)",
      tag: "Görselli · 12. Sınıf · Banko",
      diagrams: ["bio_stoma"],
      summary: "Meristem/temel/iletim/örtü dokuları, 5 bitki hormonu, tropizma/nasti hareketleri, su-besin taşınımı, fotoperiyodizm ve kapalı tohumlularda çift döllenme.",
      sections: [
        {
          heading: "Bitki Hormonları — 5'li Hap Liste",
          bullets: [
            "<strong>Oksin:</strong> Boyuna uzama, fototropizma (ışığın GELMEDİĞİ gölge tarafta birikip orayı uzatarak bitkiyi ışığa büker!), köklenme.",
            "<strong>Giberellin:</strong> Gövde uzaması, <strong>tohumun çimlenmesi</strong> (uykuyu kırar!), iri meyve.",
            "<strong>Sitokinin:</strong> Hücre bölünmesi (mitoz), yaprak yaşlanmasını geciktirir, yan tomurcuk gelişimi.",
            "<strong>Etilen (GAZ hâlinde!):</strong> Meyve olgunlaşması, yaprak dökümü, yaşlanma.",
            "<strong>Absisik Asit (ABA):</strong> Stres hormonu — <strong>tohum dormansisini (uykusunu) korur</strong>, kuraklıkta stomaları kapatır!"
          ]
        },
        {
          heading: "Kapalı Tohumlularda Çift Döllenme (ÖSYM Klasik!)",
          bullets: [
            "1) <strong>1. Sperm (n) + Yumurta (n) → Zigot (2n) → Embriyo</strong>",
            "2) <strong>2. Sperm (n) + 2 Polar Çekirdek (n+n) → Triploit Çekirdek (3n) → Endosperm (Besi Doku)</strong>!",
            "<strong>Tropizma vs Nasti:</strong> Tropizma uyaranın <strong>yönüne bağlıdır</strong> (oksinle asimetrik büyüme — fototropizma, geotropizma). Nasti uyaranın <strong>yönüne bağlı DEĞİLDİR</strong> (turgor basıncı değişimi — küstüm otunun dokununca kapanması, akşamsefası!)."
          ]
        }
      ]
    }
  ]
});
