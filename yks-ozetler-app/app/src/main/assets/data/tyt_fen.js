window.YKS_DATA = window.YKS_DATA || [];

window.YKS_DATA.push(
  // ==================== TYT BİYOLOJİ ====================
  {
    id: "tyt-biyoloji",
    exam: "TYT",
    category: "Fen Bilimleri",
    name: "Biyoloji",
    icon: "🧬",
    color: "#10b981",
    topics: [
      {
        id: "tyt-bio-1",
        title: "Yaşam Bilimi Biyoloji & Temel Bileşenler",
        tag: "9. Sınıf · Çok Sorulur",
        summary: "Canlıların ortak özellikleri, inorganik bileşikler (su, mineraller, asit-baz-tuz) ve organik bileşikler (karbonhidrat, lipit, protein, enzim, vitamin, nükleik asit, ATP).",
        sections: [
          {
            heading: "Canlıların Ortak Özellikleri",
            bullets: [
              "<strong>Hücresel yapı:</strong> Prokaryot (bakteri, arke — zarlı organel ve çekirdek YOK, sadece ribozom var) veya Ökaryot (protista, mantar, bitki, hayvan).",
              "<strong>Metabolizma:</strong> Anabolizma (yapım: fotosentez, protein sentezi) + Katabolizma (yıkım: hücresel solunum, sindirim). Bazal metabolizma dinlenme anında yaşamsal faaliyetler için harcanan minimum enerjidir.",
              "<strong>Homeostazi:</strong> İç dengenin korunması (vücut sıcaklığı, kan şekeri, su-iyon dengesi). Ayrıca beslenme, solunum, boşaltım, uyarılara tepki, adaptasyon, organizasyon, üreme (türün devamı için zorunlu, bireyin yaşamı için değil!)."
            ]
          },
          {
            heading: "Organik Bileşikler — Karşılaştırma Tablosu",
            table: {
              headers: ["Bileşik", "Monomer / Yapı Taşı", "Bağ Türü", "Kritik Görev & Sınav İpucu"],
              rows: [
                ["Karbonhidrat", "Monosakkarit (Glikoz, Fruktoz, Galaktoz; 5C: Riboz, Deoksiriboz)", "Glikozit bağı", "1. sırada enerji kaynağı. Nişasta (bitki depo), Glikojen (hayvan/mantar/bakteri depo), Selüloz (bitki çeperi), Kitin (mantar çeperi & böcek dış iskeleti — N içerir!)."],
                ["Lipit (Yağ)", "Trigliserit: 1 Gliserol + 3 Yağ asidi · Fosfolipit · Steroit", "Ester bağı", "En çok enerji ve metabolik su verir (H oranı yüksek). Fosfolipit hücre zarının temelidir. Steroitler (kolesterol, eşey hormonları, D vit.) polimer DEĞİLDİR, sindirilmeden zardan geçer."],
                ["Protein", "20 çeşit Amino asit (8'i temel/esansiyel)", "Peptit bağı", "DNA şifresine göre ribozomda sentezlenir! Yapıcı-onarıcı, enzim, antikor, hemoglobin. Yüksek ısı/pH 3B yapıyı bozar (Denatürasyon — peptit bağı kopmaz!)."],
                ["Enzimler", "Basit (sadece protein) veya Bileşik (Apoenzim + Kofaktör/Koenzim)", "Peptit bağı", "Aktivasyon enerjisini düşürür, tepkimeyi hızlandırır, harcanmaz! Substrata özgüdür. Su oranı %15'in altındaysa çalışmaz."]
              ]
            }
          },
          {
            heading: "Vitaminler, Nükleik Asitler ve ATP",
            bullets: [
              "<strong>Yağda çözünen vitaminler (A, D, E, K):</strong> Karaciğerde depolanır, eksiklikleri geç ortaya çıkar. <strong>Suda çözünenler (B, C):</strong> Depolanmaz (B12 hariç), fazlası idrarla atılır. Vitaminler sindirilmez ve <strong>enerji VERMEZ</strong>, düzenleyicidir.",
              "<strong>DNA vs RNA:</strong> DNA çift zincirli, deoksiribozlu, A=T / G≡C, kendini eşler. RNA tek zincirli, ribozlu, A-U-G-C, DNA üzerinden sentezlenir (mRNA, tRNA, rRNA).",
              "<strong>ATP:</strong> Adenin + Riboz + 3 Fosfat (2 yüksek enerjili fosfat bağı). Hücre içinde üretilir ve tüketilir; <strong>depolanmaz ve hücreden hücreye aktarılmaz!</strong>"
            ]
          }
        ],
        callout: {
          type: "warn",
          title: "ÖSYM Klasik Tuzakları",
          text: "1) Enzimler tepkimeyi BAŞLATMAZ, başlamış tepkimenin aktivasyon enerjisini düşürür. 2) Açlıkta enerji kullanım sırası: Karbonhidrat → Yağ → Protein (ama eşit miktarda enerji verimi: Yağ > Protein > Karbonhidrat). 3) İnorganik maddeler (su, mineral) ve vitaminler hücre zarından doğrudan geçer, enerji vermez!"
        }
      },
      {
        id: "tyt-bio-2",
        title: "Hücre, Organeller ve Zardan Madde Geçişleri",
        tag: "Görselli · Banko Soru",
        diagrams: ["bio_animal_cell", "bio_plant_cell", "bio_membrane"],
        summary: "Ökaryot hücre organellerinin görevleri, zar sayıları, akıcı mozaik hücre zarı ve pasif/aktif taşıma ile ozmotik basınç–turgor ilişkisi.",
        sections: [
          {
            heading: "Organelleri Zar Sayısına Göre Grupla (Anında Ezber)",
            bullets: [
              "<strong>Zarsız Organeller:</strong> <strong>Ribozom</strong> (tüm canlılarda ortak, protein sentezi, rRNA+protein) ve <strong>Sentrozom</strong> (hayvan hücresinde iğ ipliği üretir; olgun alyuvar, sinir, çizgili kas ve yüksek yapılı bitkide YOKTUR).",
              "<strong>Tek Zarlı Organeller:</strong> <strong>ER</strong> (Granüllü: protein taşır; Granülsüz: lipit/steroit sentezi, Ca²⁺ depo, zehir arındırma), <strong>Golgi</strong> (paketleme, salgı, glikoprotein, lizozom üretimi), <strong>Lizozom</strong> (hücre içi sindirim, otoliz; bitkide yok), <strong>Koful</strong> (bitkide büyük merkezi koful; tatlı su tek hücrelilerinde <em>kontraktil koful</em> fazla suyu ATP harcayarak dışarı atar), <strong>Peroksizom</strong> (katalaz enzimiyle zehirli H₂O₂ → H₂O + ½O₂ parçalar).",
              "<strong>Çift Zarlı Organeller (Kendi DNA, RNA ve Ribozomları var!):</strong> <strong>Mitokondri</strong> (O₂'li solunum, ATP üretimi — olgun memeli alyuvarında yok!) ve <strong>Plastitler</strong> (Kloroplast: fotosentez; Kromoplast: sarı-turuncu-kırmızı pigment; Lökoplast: renksiz nişasta/yağ/protein deposu)."
            ]
          },
          {
            heading: "Ozmoz, Plazmoliz ve Emme Kuvveti",
            bullets: [
              "<strong>Hipertonik (Çok yoğun) ortam:</strong> Hücre su kaybedip büzülür → <strong>Plazmoliz</strong> (Ozmotik basınç ↑, Turgor ↓).",
              "<strong>Hipotonik (Az yoğun) ortam:</strong> Hücre su alıp şişer → <strong>Deplazmoliz / Turgor</strong>. Çepersiz hayvan hücresi (alyuvar) patlarsa <strong>Hemoliz</strong>; çeperli bitki hücresi patlamaz!",
              "<strong>Emme Kuvveti (EK) = Ozmotik Basınç (OB) − Turgor Basıncı (TB).</strong> Hücre su aldıkça OB düşer, TB artar, EK sıfırlanınca su girişi durur."
            ]
          }
        ],
        callout: {
          type: "tip",
          title: "Sınavda En Çok Sorulan Karşılaştırma",
          text: "Ribozom, Mitokondri ve Kloroplast protein sentezleyebilir (kendi ribozomları var). Ribozom faaliyetinde amino asit azalır, su artar, ozmotik basınç DÜŞER; pH yükselir (asit tüketilir)!"
        }
      },
      {
        id: "tyt-bio-3",
        title: "Canlıların Sınıflandırılması (6 Âlem)",
        tag: "9. Sınıf · Kesin Soru",
        summary: "Filogenetik sınıflandırma basamakları (Tür → Âlem), ikili adlandırma (Binomial) ve Bakteri, Arke, Protista, Bitki, Mantar, Hayvan âlemlerinin ayırt edici özellikleri.",
        sections: [
          {
            heading: "Sınıflandırma Basamakları: Türkiye Cumhuriyeti Futbol Takımı Sahada Şut Attı",
            bullets: [
              "<strong>Tür → Cins → Aile (Familya) → Takım → Sınıf → Şube → Âlem</strong>",
              "Türden âleme gidildikçe: Birey sayısı ve çeşitlilik ARTAR; ortak özellik, protein/gen benzerliği ve akrabalık AZALIR.",
              "<strong>Tür tanımı:</strong> Ortak atadan gelen, çiftleştiklerinde <em>verimli (kısır olmayan)</em> döller verebilen bireyler (At + Eşek → Katır kısırdır, aynı tür değil!). İkili adlandırmada 1. kelime <strong>Cins</strong> (büyük harf), 2. kelime tanımlayıcı ad (ör. <em>Pinus nigra</em>). Akrabalığı 1. kelime belirler!"
            ]
          },
          {
            heading: "Âlemlerin ÖSYM Ayırt Edici Özellikleri",
            table: {
              headers: ["Âlem", "Hücre & Çeper", "Ayırt Edici Kritik Özellikler"],
              rows: [
                ["Bakteriler", "Prokaryot · Peptidoglikan çeper", "Halkasal DNA (histon yok), plazmit (konjugasyon — üreme değil çeşitlilik!), endospor (üreme değil korunma!). Depo: Glikojen."],
                ["Arkeler", "Prokaryot · Yalancı peptidoglikan", "Ekstrem ortamlar (metanojen, halofil, termofil). DNA'da histon proteini VARDIR! Hastalık yapıcı türü bilinmiyor."],
                ["Protista", "Ökaryot · Çeşitli", "Amip (yalancı ayak), Öglena (hem ototrof hem heterotrof!), Paramesyum (silli, çift çekirdek), Algler (suyun ana O₂ kaynağı), Cıvık mantar."],
                ["Mantarlar", "Ökaryot · Kitin çeper", "Tamamı HETEROTROF (fotosentez YOK!). Depo: Glikojen. Sporla çoğalır, hif ve miselyum yapılıdır. Maya mantarı tek hücreli."],
                ["Bitkiler", "Ökaryot · Selüloz çeper", "Ototrof (tam parazit cinsaçı hariç). Depo: Nişasta. Damarsız (kara yosunu), Damarlı tohumsuz (eğrelti), Açık tohumlu (çam), Kapalı tohumlu."],
                ["Hayvanlar", "Ökaryot · Çeper YOK", "Omurgasızlar (sünger→derisidikenli; böceklerde trake solunumu ve açık dolaşım) & Omurgalılar (Balık-2, Kurbağa-3, Sürüngen-3 yarım perde, Kuş & Memeli-4 odacıklı kalp). Memeliye özgü: Alveol, kaslı diyafram, süt bezi, kıl, çekirdeksiz olgun alyuvar!"]
              ]
            }
          }
        ],
        callout: {
          type: "info",
          title: "Virüsler Hiçbir Âleme Girmez!",
          text: "Virüslerin hücresel yapısı, ribozomu, enzimi ve metabolizması YOKTUR. Antibiyotiklerden etkilenmezler! Sadece DNA VEYA RNA (ikisi birden asla yok) + protein kılıf (kapsit) taşırlar; zorunlu hücre içi parazittirler."
        }
      },
      {
        id: "tyt-bio-4",
        title: "Hücre Bölünmeleri (Mitoz, Mayoz) ve Üreme",
        tag: "Görselli · 10. Sınıf",
        diagrams: ["bio_mitosis", "bio_meiosis"],
        summary: "Hücre döngüsü kontrol noktaları, mitoz/mayoz evreleri, eşeysiz üreme çeşitleri ve mayozda genetik çeşitlilik kaynakları.",
        sections: [
          {
            heading: "Hücre Döngüsü & Eşeysiz Üreme",
            bullets: [
              "<strong>İnterfaz (G1 – S – G2):</strong> Hücre büyür, <strong>S evresinde DNA eşlenir</strong>, hayvan hücresinde sentrozom eşlenir. G1, G2 ve M kontrol noktaları bozulursa kanser gelişir.",
              "<strong>Sitokinez Farkı:</strong> Hayvan hücresinde mikrofilamentlerle dıştan içe <em>boğumlanma</em>; bitki hücresinde Golgi kesecikleriyle içten dışa <em>ara lamel (orta plak)</em> oluşur.",
              "<strong>Eşeysiz Üreme Çeşitleri (Temeli Mitoz, Çeşitlilik YOK):</strong> Bölünerek (bakteri/amip), Tomurcuklanma (bira mayası/hidra), Sporla (mantar/eğrelti), Rejenerasyon (planarya/deniz yıldızı), Vejetatif (çelikleme, aşılama, daldırma, yumru/soğan), Partenogenez (bal arısında döllenmemiş yumurta → n erkek arı!)."
            ]
          },
          {
            heading: "Mayozda Çeşitliliği Sağlayan İki Ana Olay",
            bullets: [
              "<strong>1. Profaz I — Krossing-Over:</strong> Homolog kromozomların kardeş OLMAYAN kromatitleri arasında gen alışverişi (her mayozda zorunlu değil ama olunca çeşitliliği katlar).",
              "<strong>2. Anafaz I — Homolog Kromozomların Rastgele Ayrılması:</strong> Her mayozda KESİN gerçekleşir ve genetik çeşitliliğin ana garantisidir!",
              "<strong>Kromozom Sayısı:</strong> Tetrat sayısı = n (haploit sayı). 2n = 46 olan insanda Profaz I'de 23 tetrat, 46 kromozom, 92 kromatit bulunur."
            ]
          }
        ]
      },
      {
        id: "tyt-bio-5",
        title: "Kalıtım (Mendel, Kan Grupları, Eşeye Bağlı Kalıtım)",
        tag: "10. Sınıf · Banko Soru",
        summary: "Monohibrit/dihibrit çaprazlama, eş baskınlık (MN, AB), çok alellilik (ABO), Rh uyuşmazlığı ve X'e bağlı çekinik soyağacı analizi.",
        sections: [
          {
            heading: "Temel Kurallar & Kan Grupları",
            bullets: [
              "<strong>Gamet çeşidi = 2ⁿ</strong> (n = heterozigot bağımsız gen sayısı). Bağlı genlerde krossing-over yoksa 2 çeşit, varsa yine 2ⁿ çeşit gamet oluşur.",
              "<strong>ABO Sistemi (Çok Alellilik + Eş Baskınlık):</strong> A ve B eş baskın, 0 çekiniktir (A = B > 0). Toplam 6 genotip, 4 fenotip vardır. <strong>Rh Uyuşmazlığı (Eritroblastosis fetalis):</strong> Anne Rh(−), Baba Rh(+), Bebek Rh(+) olduğunda (genellikle 2. bebekte) anne antikorları bebeğin alyuvarlarına saldırır.",
              "<strong>Soyağacı Altın Kuralı:</strong> İki sağlıklı (taralı olmayan) anne-babadan hasta (taralı) çocuk doğuyorsa hastalık KESİNLİKLE <strong>çekinik</strong>tir! İki taralı anne-babadan sağlıklı çocuk doğuyorsa hastalık <strong>baskın</strong>dır."
            ]
          },
          {
            heading: "X'e Bağlı Çekinik (Renk Körlüğü, Hemofili) Kısa Yol",
            bullets: [
              "Hasta <strong>kız çocuğunun (XʳXʳ) babası KESİN hasta (XʳY)</strong> olmalıdır; annesi en azından taşıyıcıdır.",
              "Hasta <strong>annenin (XʳXʳ) tüm erkek çocukları KESİN hasta (XʳY)</strong> olur! Baba X kromozomunu sadece kızlarına, Y kromozomunu sadece oğullarına verir.",
              "<strong>Y'ye bağlı kalıtım:</strong> Yalnızca erkeklerde görülür; hasta babanın tüm oğulları hasta olur (kulak içi kıllılık)."
            ]
          }
        ]
      },
      {
        id: "tyt-bio-6",
        title: "Ekosistem Ekolojisi ve Madde Döngüleri",
        tag: "10. Sınıf · Kesin Soru",
        summary: "Besin zinciri, %10 enerji piramidi, biyolojik birikim, azot/karbon/su döngüleri ve güncel çevre sorunları.",
        sections: [
          {
            heading: "Besin Piramidi (Üreticiden Son Tüketiciye Gidildikçe)",
            bullets: [
              "Aktarılan <strong>enerji %10 kuralıyla AZALIR</strong> (1000 → 100 → 10 → 1), <strong>biyokütle AZALIR</strong>, birey sayısı genellikle AZALIR.",
              "<strong>Biyolojik Birikim (DDT, ağır metal zehir oranı) ARTAR</strong> — en tepedeki etçilde en yüksektir! Vücut büyüklüğü genellikle artar.",
              "<strong>Ayrıştırıcılar (Saprofit bakteri & mantarlar):</strong> Piramidin HER basamağında bulunur, organik atıkları inorganiğe (NH₃, CO₂, mineral) çevirerek döngüyü kapatır."
            ]
          },
          {
            heading: "Azot Döngüsü (ÖSYM'nin Gözdesi)",
            bullets: [
              "<strong>Azot Fiksasyonu:</strong> Havadaki N₂'yi baklagil köklerindeki <em>Rhizobium</em> bakterileri ve siyanobakteriler toprağa bağlar.",
              "<strong>Nitrifikasyon (Kemosentetik bakteriler!):</strong> Saprofitlerin oluşturduğu NH₃ → Nitrit bakterisi (NO₂⁻) → Nitrat bakterisi (NO₃⁻). Bitkiler azotu nitrat/amonyum tuzları şeklinde alır!",
              "<strong>Denitrifikasyon:</strong> Oksijensiz ortamda denitrifikasyon bakterileri NO₃⁻ → N₂ gazına çevirip atmosfere geri verir (toprağın azotunu azaltır!)."
            ]
          }
        ]
      }
    ]
  },

  // ==================== TYT FİZİK ====================
  {
    id: "tyt-fizik",
    exam: "TYT",
    category: "Fen Bilimleri",
    name: "Fizik",
    icon: "⚡",
    color: "#3b82f6",
    topics: [
      {
        id: "tyt-fiz-1",
        title: "Fizik Bilimine Giriş, Madde ve Özellikleri",
        tag: "9. Sınıf",
        summary: "Temel/türetilmiş ve skaler/vektörel büyüklükler, özkütle (d=m/V), dayanıklılık, adezyon-kohezyon, yüzey gerilimi ve kılcallık.",
        sections: [
          {
            heading: "KISA MUZ (7 Temel Büyüklük — Tamamı Skaler!)",
            bullets: [
              "<strong>K</strong>ütle (kg), <strong>I</strong>şık şiddeti (cd), <strong>S</strong>ıcaklık (K — Santigrat DEĞİL!), <strong>A</strong>kım şiddeti (A), <strong>M</strong>adde miktarı (mol), <strong>U</strong>zunluk (m), <strong>Z</strong>aman (s).",
              "<strong>Özkütle:</strong> d = m / V (Sabit T, P altında ayırt edicidir). Karışımın özkütlesi her zaman karışan sıvıların özkütleleri arasında kalır.",
              "<strong>Dayanıklılık:</strong> Kesit Alanı / Hacim. Düzgün prizma/silindirde <strong>D ∝ 1 / h</strong> (yükseklik arttıkça dayanıklılık azalır!).",
              "<strong>Adezyon vs Kohezyon:</strong> Adezyon = farklı cins moleküller arası çekim (suyun cama yapışması, kılcalda yükselme); Kohezyon = aynı cins moleküller arası çekim (cıvanın damlacık olması, yüzey gerilimi). Sıcaklık ve deterjan yüzey gerilimini AZALTIR, tuz ARTIRIR."
            ]
          }
        ]
      },
      {
        id: "tyt-fiz-2",
        title: "Hareket, Newton Yasaları ve İş-Güç-Enerji",
        tag: "Görselli · Banko",
        diagrams: ["phy_projectile"],
        summary: "Konum-zaman ve hız-zaman grafikleri, Newton'un 3 hareket yasası, sürtünme kuvveti, kinetik/potansiyel enerji ve mekanik enerji korunumu.",
        sections: [
          {
            heading: "Hareket Grafikleri Altın Kuralı",
            bullets: [
              "<strong>Konum–Zaman (x–t):</strong> Eğimi HIZI verir.",
              "<strong>Hız–Zaman (v–t):</strong> Eğimi İVMEYİ, altındaki alan YER DEĞİŞTİRMEYİ (Δx) verir! Ortalama sürat = Toplam Yol / Zaman; Ortalama hız = Yer Değiştirme / Zaman.",
              "<strong>Newton Yasaları:</strong> 1) Eylemsizlik (Fₙₑₜ=0 ise durur veya sabit hızlı gider). 2) Dinamiğin Temel Yasası (<strong>Fₙₑₜ = m·a</strong>). 3) Etki–Tepki (Eşit büyüklükte, zıt yönde, FARKLI cisimlere etkir!).",
              "<strong>Statik Sürtünme Tuzağı:</strong> Duran cisme etkiyen statik sürtünme, uygulanan kuvvete eşittir (maksimum kₛ·N'ye kadar)!"
            ]
          },
          {
            heading: "İş, Güç ve Enerji Formülleri",
            bullets: [
              "<strong>İş:</strong> W = F · Δx (Kuvvet hareket doğrultusuna dikse iş = 0!). <strong>Güç:</strong> P = W / t (Watt = Joule/s).",
              "<strong>Kinetik Enerji:</strong> Eₖ = ½·m·v² · <strong>Potansiyel:</strong> Eₚ = m·g·h · <strong>Yay Potansiyeli:</strong> Eᵧ = ½·k·x².",
              "Sürtünmesiz ortamda <strong>Eₘₑₖₐₙᵢₖ = Eₖ + Eₚ = Sabit</strong>. Sürtünmeli ortamda kaybolan enerji ısıya (Wₛ = fₛ·x) dönüşür."
            ]
          }
        ]
      },
      {
        id: "tyt-fiz-3",
        title: "Isı-Sıcaklık, Basınç ve Kaldırma Kuvveti",
        tag: "9-10. Sınıf · Çok Sorulur",
        summary: "Özısı, ısı sığası, hâl değişimi, ısıl denge; katı-sıvı-gaz basıncı, Pascal & Bernoulli ilkeleri ve Arşimet kaldırma kuvveti.",
        sections: [
          {
            heading: "Isı & Sıcaklık Kritik Ayrımlar",
            bullets: [
              "Bir maddenin <strong>ısısı ölçülmez</strong> (ısı transfer edilen enerjidir; sıcaklık ölçülür!). <strong>Q = m·c·ΔT</strong> (sıcaklık değişimi) ve <strong>Q = m·L</strong> (hâl değişiminde sıcaklık sabit!).",
              "<strong>Genleşme:</strong> ΔL = L₀·λ·ΔT. Suyun özel durumu: <strong>+4°C'de suyun özkütlesi MAKSİMUM, hacmi MİNİMUMDUR</strong> (göller üstten donar!)."
            ]
          },
          {
            heading: "Basınç & Kaldırma Kuvveti",
            bullets: [
              "<strong>Katı Basıncı:</strong> P = G / S (Katılar kuvveti aynen, basıncı yüzeye göre iletir). <strong>Sıvı Basıncı:</strong> P = h·d·g (Sıvılar basıncı her yöne aynen iletir — Pascal!).",
              "<strong>Bernoulli İlkesi:</strong> Akışkanın hızının arttığı yerde (dar kesit) basınç DÜŞER (uçak kanadı, rüzgârda çatının uçması).",
              "<strong>Kaldırma Kuvveti:</strong> <strong>Fₖ = Vᵦₐₜₐₙ · dₛᵢᵥᵢ · g</strong>. Yüzen ve askıda kalan cisimlerde <strong>Fₖ = G</strong>; batan cisimlerde <strong>Fₖ &lt; G</strong> (ağırlaşma olur!)."
            ]
          }
        ]
      },
      {
        id: "tyt-fiz-4",
        title: "Elektrik, Manyetizma, Dalgalar ve Optik",
        tag: "Görselli · Banko",
        diagrams: ["phy_lens"],
        summary: "Ohm yasası, lamba parlaklığı, mıknatıslar, yay-su-ses-deprem dalgaları, gölge, düzlem/küresel aynalar, kırılma ve mercekler.",
        sections: [
          {
            heading: "Elektrik & Lamba Parlaklığı Kısa Yolu",
            bullets: [
              "Özdeş lambalarda parlaklık <strong>P = V² / R</strong> ile belirlenir — doğrudan lambanın uçlarındaki potansiyel farka (V) bak!",
              "Üreteçler seri bağlıysa gerilimler toplanır (ömrü akımla ters orantılı); paralel bağlıysa gerilim sabit kalır, her pilden çekilen akım azaldığı için <strong>pil ömrü UZAR</strong>."
            ]
          },
          {
            heading: "Dalgalar ve Optik Hap Kurallar",
            bullets: [
              "<strong>Ses Dalgası:</strong> Boyuna mekanik dalgadır, boşlukta yayılmaz. Hızı: Katı > Sıvı > Gaz. <strong>Yükseklik = Frekans</strong> (ince/kalın); <strong>Şiddet = Genlik</strong> (gür/cılız); <strong>Tını</strong> = ses kaynağının türü.",
              "<strong>Kırılma (Snell):</strong> Az yoğundan çok yoğuna geçen ışın <strong>normale yaklaşır</strong>, hızı azalır. Çok yoğundan az yoğuna geçerken sınır açısı aşılırsa <strong>tam yansıma</strong> (fiber optik, serap!).",
              "<strong>Renkler:</strong> Işık ana renkleri <strong>Kırmızı + Yeşil + Mavi = Beyaz</strong> (K+Y=Sarı, K+M=Magenta, Y+M=Cyan). Boya ana renkleri: Sarı, Magenta, Cyan."
            ]
          }
        ]
      }
    ]
  },

  // ==================== TYT KİMYA ====================
  {
    id: "tyt-kimya",
    exam: "TYT",
    category: "Fen Bilimleri",
    name: "Kimya",
    icon: "⚗️",
    color: "#f59e0b",
    topics: [
      {
        id: "tyt-kim-1",
        title: "Kimya Bilimi, Atom ve Periyodik Sistem",
        tag: "Görselli · Banko",
        diagrams: ["chem_periodic"],
        summary: "Simyadan kimyaya, laboratuvar güvenlik işaretleri, atom modelleri (Dalton→Bohr), izotop/izoton/izobar/izoelektronik ve periyodik özellik değişimleri.",
        sections: [
          {
            heading: "Atom Türleri & Periyodik Sistem",
            bullets: [
              "<strong>İzotop:</strong> Proton (Z) aynı, nötron farklı (kimyasal özellik aynı — iyon yükü aynıysa; fiziksel farklı). <strong>İzoton:</strong> Nötron aynı. <strong>İzobar:</strong> Kütle numarası (A) aynı. <strong>İzoelektronik:</strong> Elektron sayısı ve dizilimi aynı.",
              "<strong>Periyodik Tablo:</strong> 1A Alkali metaller (H hariç!), 2A Toprak alkali, 7A Halojenler, 8A Soygazlar. <strong>Hidrojen</strong> 1A'da ama AMETALDİR; <strong>Helyum</strong> 2 değerlik elektronlu ama 8A'dadır!"
            ]
          }
        ]
      },
      {
        id: "tyt-kim-2",
        title: "Kimyasal Türler Arası Etkileşimler ve Maddenin Hâlleri",
        tag: "9. Sınıf · Kesin Soru",
        summary: "Güçlü etkileşimler (iyonik, kovalent, metalik) ve zayıf etkileşimler (Hidrojen bağı, Dipol-Dipol, London) ile kaynama noktası karşılaştırması.",
        sections: [
          {
            heading: "Güçlü vs Zayıf Etkileşimler",
            bullets: [
              "<strong>Güçlü (Kimyasal — >40 kJ/mol):</strong> İyonik (Metal + Ametal, e⁻ alışverişi — katı hâlde iletmez, sıvı/sulu çözeltide iletir!), Kovalent (Ametal + Ametal, e⁻ ortaklaşması — aynı ametaller apolar, farklılar polar kovalent), Metalik bağ (elektron denizi).",
              "<strong>Zayıf (Fiziksel — <40 kJ/mol, Kaynama Noktasını Belirler!):</strong>",
              "1) <strong>Hidrojen Bağı:</strong> H atomunun doğrudan <strong>F, O, N</strong>'ye bağlı olduğu moleküller arasında (HF, H₂O, NH₃, alkoller, karboksilik asitler) — zayıfların en güçlüsü!",
              "2) <strong>Dipol–Dipol:</strong> Polar moleküller arası (HCl, H₂S). 3) <strong>London (İndüklenmiş Dipol):</strong> Tüm moleküllerde bulunur; apolar moleküllerde (CH₄, CO₂, I₂, soygazlar) TEK etkileşimdir. Elektron sayısı (MA) arttıkça London kuvveti ve kaynama noktası ARTAR!"
            ]
          },
          {
            heading: "Buhar Basıncı, Kaynama ve Viskozite",
            bullets: [
              "<strong>Buhar Basıncı:</strong> Sıcaklık, sıvının cinsi (moleküller arası çekim ↓ → buhar basıncı ↑) ve safsızlığa bağlıdır. Kap şekline ve dış basınca BAĞLI DEĞİLDİR!",
              "<strong>Kaynama:</strong> Sıvının buhar basıncı dış basınca eşitlendiğinde başlar (yükseklerde dış basınç düşük → su 100°C'nin altında kaynar). <strong>Viskozite:</strong> Akışkanlığa karşı direnç (sıcaklık ↑ → viskozite ↓)."
            ]
          }
        ]
      },
      {
        id: "tyt-kim-3",
        title: "Mol, Kimyasal Hesaplamalar, Karışımlar, Asit-Baz-Tuz",
        tag: "10. Sınıf · Banko",
        summary: "Temel kanunlar, mol kavramı, çözeltiler ve ayırma yöntemleri, asit-baz tepkimeleri (aktif/yarı soy/tam soy metaller) ve kimya her yerde.",
        sections: [
          {
            heading: "Mol & Karışımları Ayırma Yöntemleri",
            bullets: [
              "<strong>1 mol = 6,02×10²³ tanecik = MA (g) = NŞA'da 22,4 L gaz</strong> (Oda koşullarında 25°C, 1 atm: 24,5 L).",
              "<strong>Ayırma Yöntemleri:</strong> Tanecik boyutu (Süzme, Eleme, Diyaliz), Yoğunluk (Ayırma hunisi: zeytinyağı-su, Yüzdürme/Flotasyon), Kaynama noktası (Basit damıtma: tuzlu su; <strong>Ayrımsal damıtma:</strong> alkol-su, ham petrol), Çözünürlük (Ayrımsal kristallendirme, Özütleme/Ekstraksiyon)."
            ]
          },
          {
            heading: "Asit–Baz & Metal Tepkimeleri (ÖSYM Favorisi!)",
            table: {
              headers: ["Metal Grubu", "Örnekler", "Asit / Baz Tepkimesi"],
              rows: [
                ["Aktif Metaller", "Na, K, Ca, Mg, Fe, Zn", "Tüm asitlerle tepkimeye girip <strong>H₂ gazı</strong> çıkarırlar."],
                ["Amfoter Metaller (Al Sana Pabucu Çarık Be Zengin)", "Al, Sn, Pb, Cr, Be, Zn", "Hem asitlerle hem KUVVETLİ bazlarla (NaOH, KOH) tepkimeye girip <strong>H₂ gazı</strong> çıkarırlar!"],
                ["Yarı Soy Metaller (Cumhur Haksızca Ağladı)", "Cu, Hg, Ag", "HCl ile tepkime VERMEZ! Sadece oksijenli kuvvetli asitlerle (HNO₃ → NO/NO₂, H₂SO₄ → SO₂ gazı) tepkime verir."],
                ["Tam Soy Metaller", "Au (Altın), Pt (Platin)", "Hiçbir tek asitle tepkime vermez; yalnızca <strong>Kral Suyu</strong> (3HCl + HNO₃) ile tepkime verir!"]
              ]
            }
          }
        ]
      }
    ]
  }
);
