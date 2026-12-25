window.YKS_DATA = window.YKS_DATA || [];

window.YKS_DATA.push(
  // ==================== TYT MATEMATİK ====================
  {
    id: "tyt-matematik",
    exam: "TYT",
    category: "Matematik & Geometri",
    name: "Matematik",
    icon: "📐",
    color: "#8b5cf6",
    topics: [
      {
        id: "tyt-mat-1",
        title: "Temel Kavramlar, Bölünebilme, EBOB-EKOK",
        tag: "Banko Konu",
        summary: "Sayı kümeleri, tek-çift analiz, bölünebilme kuralları (2,3,4,5,8,9,10,11), asal çarpanlar ve EBOB-EKOK problem şablonları.",
        sections: [
          {
            heading: "Altın Kurallar ve Hızlı Formüller",
            bullets: [
              "<strong>Ardışık Sayılar:</strong> Terim sayısı = (Son − İlk)/Artış + 1 · Toplam = Terim Sayısı × (İlk + Son)/2 · 1+2+...+n = n(n+1)/2.",
              "<strong>Bölünebilme:</strong> 3 ve 9 → rakamlar toplamı; 4 → son 2 basamak; 8 → son 3 basamak; 11 → sağdan (+ − + − ...) toplamı 11k.",
              "<strong>Pozitif Bölen Sayısı (PBS):</strong> N = aˣ·bʸ·cᶻ ise PBS = (x+1)(y+1)(z+1). Asal olmayan/tam bölen sayısı = 2×PBS.",
              "<strong>EBOB–EKOK:</strong> a·b = EBOB(a,b) · EKOK(a,b). Parçadan bütüne gidiliyorsa (nöbet, zil, fayansla kare yapma) <strong>EKOK</strong>; bütünden eş parçalara bölünüyorsa (çuval, tarla etrafına ağaç) <strong>EBOB</strong>!"
            ]
          }
        ]
      },
      {
        id: "tyt-mat-2",
        title: "Mutlak Değer, Üslü-Köklü Sayılar ve Çarpanlara Ayırma",
        tag: "Kesin Soru",
        summary: "Eşitsizlikler, mutlak değer açılımı, üslü-köklü işlem kuralları ve tam kare / iki kare farkı / küp açılımları.",
        sections: [
          {
            heading: "Sınavda En Sık Kullanılan Özdeşlikler",
            bullets: [
              "<strong>Mutlak Değer:</strong> |x| ≤ a ⇔ −a ≤ x ≤ a · |x| ≥ a ⇔ x ≥ a veya x ≤ −a · √(x²) = |x| (Çift dereceli kökten mutlak değerle çıkar!).",
              "<strong>Özdeşlikler:</strong> a² − b² = (a−b)(a+b) · (a±b)² = a² ± 2ab + b² · a³ − b³ = (a−b)(a²+ab+b²) · a³ + b³ = (a+b)(a²−ab+b²).",
              "<strong>Köklü Özel Kural:</strong> √(a + b ± 2√(a·b)) = √a ± √b (a > b iken). Paydayı rasyonel yapmak için eşlenikle çarp."
            ]
          }
        ]
      },
      {
        id: "tyt-mat-3",
        title: "Oran-Orantı ve Problemler (Sayı, Yüzde, Hız, İşçi, Karışım)",
        tag: "12+ Soru · TYT Kalbi",
        summary: "TYT Matematiğin en büyük soru yükünü oluşturan problem tiplerinin tek bakışta çözüm kalıpları.",
        sections: [
          {
            heading: "Problem Türleri & Formül Kartı",
            table: {
              headers: ["Problem Türü", "Temel Denklem / Taktik"],
              rows: [
                ["Yaş Problemleri", "İki kişi arasındaki <strong>yaş farkı ASLA değişmez</strong>. n kişinin t yıl sonra yaş toplamı n·t artar."],
                ["Yüzde & Kâr–Zarar", "Maliyet 100x al! %20 kâr = 120x; %20 indirim = 120x·(80/100) = 96x (%4 zarar!)."],
                ["Hız / Hareket", "Yol = Hız × Zaman. Zıt yön: Δx = (V₁+V₂)·t · Aynı yön yetişme: Δx = (V₁−V₂)·t · Ortalama hız = Toplam Yol / Toplam Zaman."],
                ["Karışım", "m₁·%₁ + m₂·%₂ = (m₁+m₂)·%ₛₒₙ (Saf su %0, saf tuz/şeker %100 alınır!)."],
                ["İşçi", "1/t₁ + 1/t₂ = 1/t_birlikte. Kapasite ile bitirme süresi TERS orantılıdır."]
              ]
            }
          }
        ]
      },
      {
        id: "tyt-mat-4",
        title: "Kümeler, Fonksiyonlar, Veri-İstatistik ve Olasılık",
        tag: "Hem TYT Hem AYT",
        summary: "Küme işlemleri, fonksiyon türleri (bire bir, örten, bileşke, ters), aritmetik ortalama-medyan-mod-standart sapma ve temel sayma/olasılık.",
        sections: [
          {
            heading: "Fonksiyon & İstatistik Özeti",
            bullets: [
              "<strong>Fonksiyon Şartı:</strong> Tanım kümesinde boşta eleman kalmayacak ve her eleman YALNIZCA 1 görüntüye gidecek (Dikey doğru testi grafiği tek noktada kesmeli!).",
              "<strong>Ters Fonksiyon:</strong> f(x) = (ax+b)/(cx+d) ⇒ f⁻¹(x) = (−dx+b)/(cx−a). Bileşke: (f∘g)⁻¹ = g⁻¹∘f⁻¹.",
              "<strong>İstatistik:</strong> <strong>Medyan (Ortanca):</strong> Küçükten büyüğe dizince ortadaki. <strong>Mod (Tepe Değer):</strong> En çok tekrar eden. <strong>Standart Sapma:</strong> Veriler ortalamadan ne kadar uzaklaşırsa o kadar büyür (tüm sayılar eşitse SS = 0).",
              "<strong>Olasılık:</strong> P(A) = İstenen / Tüm Durumlar · P(A∪B) = P(A) + P(B) − P(A∩B)."
            ]
          }
        ]
      }
    ]
  },

  // ==================== TYT GEOMETRİ ====================
  {
    id: "tyt-geometri",
    exam: "TYT",
    category: "Matematik & Geometri",
    name: "Geometri",
    icon: "📏",
    color: "#06b6d4",
    topics: [
      {
        id: "tyt-geo-1",
        title: "Üçgenler (Açı, Özel Üçgenler, Benzerlik, Açıortay, Kenarortay, Alan)",
        tag: "Görselli · Banko",
        summary: "Doğruda ve üçgende açılar, özel dik üçgenler, Öklid, açıortay/kenarortay teoremleri, Tales benzerliği ve üçgende alan kuralları.",
        sections: [
          {
            heading: "Üçgenin Olmazsa Olmazları",
            bullets: [
              "<strong>Üçgen Eşitsizliği:</strong> |b − c| &lt; a &lt; b + c. Büyük açı karşısında büyük kenar bulunur.",
              "<strong>İç Açıortay:</strong> Kenarların oranı ayırdığı parçaların oranına eşittir (c/m = b/n). <strong>Kenarortay (Ağırlık Merkezi G):</strong> Köşeye 2k, tabana k oranında böler; dik üçgende <strong>Muhteşem Üçlü</strong> (hipotenüse inen kenarortay = hipotenüs/2).",
              "<strong>Benzerlik:</strong> Benzerlik oranı k ise çevreler oranı k, <strong>alanlar oranı k²</strong>'dir!",
              "<strong>Alan:</strong> A = (a·h)/2 = ½·a·b·sinC = √[u(u−a)(u−b)(u−c)] (u = çevre/2). Tepe noktaları ortak üçgenlerin alanları oranı tabanları oranına eşittir."
            ]
          }
        ]
      },
      {
        id: "tyt-geo-2",
        title: "Çokgenler, Özel Dörtgenler ve Katı Cisimler",
        tag: "Kesin Soru",
        summary: "Düzgün çokgen iç/dış açıları; yamuk, paralelkenar, eşkenar dörtgen, dikdörtgen, kare, deltoid ve prizma/piramit/silindir hacim-alan formülleri.",
        sections: [
          {
            heading: "Çokgenler & Dörtgenler",
            bullets: [
              "<strong>n-gen:</strong> İç açılar toplamı = (n−2)·180° · Dış açılar toplamı her zaman 360° (Düzgünde 1 dış açı = 360°/n).",
              "<strong>Yamuk Alanı:</strong> [(Alt Taban + Üst Taban)/2] × h · Orta taban = (a+c)/2.",
              "<strong>Eşkenar Dörtgen & Deltoid:</strong> Köşegenler DİK kesişir, Alan = (e·f)/2.",
              "<strong>Katı Cisimler:</strong> Tüm dik prizma/silindirlerde <strong>Hacim = Taban Alanı × h</strong> · Piramit/Koni <strong>Hacim = (Taban Alanı × h)/3</strong> · Küre V = (4/3)πr³, A = 4πr²."
            ]
          }
        ]
      }
    ]
  },

  // ==================== TYT TÜRKÇE ====================
  {
    id: "tyt-turkce",
    exam: "TYT",
    category: "Türkçe & Sosyal",
    name: "Türkçe",
    icon: "📖",
    color: "#ec4899",
    topics: [
      {
        id: "tyt-tr-1",
        title: "Ses Bilgisi, Yazım Kuralları ve Noktalama İşaretleri",
        tag: "Her Yıl 5-6 Soru!",
        summary: "Ünlü düşmesi/daralması, ünsüz yumuşaması/benzeşmesi, birleşik kelime yazımı (de/ki/mi), büyük harf kuralları ve virgül/noktalı virgül ayrımları.",
        sections: [
          {
            heading: "Ses Olayları & Yazım Tuzakları",
            bullets: [
              "<strong>Ünsüz Benzeşmesi (Fıstıkçı Şahap: f,s,t,k,ç,ş,h,p):</strong> Sert ünsüzle biten kelimeye c,d,g ile başlayan ek gelirse ç,t,k'ye dönüşür (dolap-ta, 1923'te, unut-kan).",
              "<strong>Ünlü Daralması:</strong> Sadece a/e ile biten fiillere '-yor' gelince (bekle-yor → bekliyor) + 'de-' ve 'ye-' fiillerinde (diyen, yiyen, niye).",
              "<strong>Birleşik Kelime Altın Kuralı:</strong> Anlam değişmesi VEYA ses olayı (düşme/türeme) varsa BİTİŞİK (aslanagzı, hissetmek, kaybolmak); ikinci kelime anlamını koruyorsa AYRI (köpek balığı, çalı kuşu, hafta sonu, art arda, her şey, hiçbir, birkaç, biraz, pek çok)!",
              "<strong>Sık Yanlış Yazılanlar:</strong> yalnız, yanlış, şoför, egzersiz, sürpriz, orijinal, entelektüel, laboratuvar, doküman, dinozor, unvan, herkes, kravat, tıraş."
            ]
          },
          {
            heading: "Noktalama Altın Kuralları",
            bullets: [
              "<strong>Noktalı Virgül (;):</strong> Virgülün yetmediği yerde (tür/takım ayırma veya içinde virgül bulunan sıralı cümleleri ayırmada) kullanılır — tek başına virgül yoksa noktalı virgül KULLANILMAZ!",
              "<strong>İki Nokta (:):</strong> Kendisinden sonra cümle geliyorsa büyük harf, sadece örnek sıralanıyorsa küçük harf başlar.",
              "<strong>Virgül Konulmayan Yerler:</strong> 've, veya, ya da, hem...hem' bağlaçlarından önce/sonra; '-ınca/-ıp' tek zarf-fiilden sonra; şart eki '-sa/-se'den sonra (sıralı değilse); tamlama arasına!"
            ]
          }
        ]
      },
      {
        id: "tyt-tr-2",
        title: "Sözcük Yapısı, Sözcük Türleri, Fiilimsiler ve Cümle Ögeleri",
        tag: "Dil Bilgisi Temeli",
        summary: "Yapım/çekim ekleri, isim-sıfat-zamir-zarf-edat-bağlaç ayrımları, isim-fiil/sıfat-fiil/zarf-fiil ve cümle ögelerini hatasız bulma sırası.",
        sections: [
          {
            heading: "Fiilimsiler (Eylemsiler) — Kodlama",
            bullets: [
              "<strong>İsim-Fiil:</strong> <strong>ma-ış-mak</strong> (Kalıcı ad olmuşsa fiilimsi DEĞİLDİR: dolma, ekmek, dondurma, çakmak).",
              "<strong>Sıfat-Fiil:</strong> <strong>an-ası-mez-ar-dik-ecek-miş</strong> (Adlaşmış sıfat-fiil olabilir: 'Gelenler oturdu').",
              "<strong>Zarf-Fiil:</strong> <strong>Ken-yalı-asiye-emadan-ince-ip-arak-dıkça-e...e-r...mez-maksızın-casına</strong>. Fiilimsilerin bulunduğu cümleler <em>girişik birleşik cümledir</em>."
            ]
          },
          {
            heading: "Cümle Ögeleri (YÖN Sırası!)",
            bullets: [
              "Her zaman önce <strong>Yüklem</strong>, sonra <strong>Özne</strong> (Kim? Ne?), sonra <strong>Nesne</strong> (Neyi/Kimi → Belirtili; Ne → Belirtisiz), <strong>Dolaylı Tümleç</strong> (-e/-de/-den), <strong>Zarf Tümleci</strong> (Nasıl, Ne zaman, Ne kadar, Niçin).",
              "<strong>Kritik Kural:</strong> İsim/sıfat tamlamaları, deyimler ve birleşik fiiller ASLA bölünmez! Vurgu, fiil cümlelerinde yüklemden hemen önceki ögededir."
            ]
          }
        ]
      },
      {
        id: "tyt-tr-3",
        title: "Paragraf Taktikleri ve Anlatım Bozuklukları",
        tag: "25+ Soru · TYT Anahtarı",
        summary: "Ana düşünce, yardımcı düşünce, akışı bozan cümle, paragraf ikiye bölme ve anlatım bozukluğu başlıkları.",
        sections: [
          {
            heading: "Paragrafta Hız & İsabet Stratejisi",
            bullets: [
              "Önce <strong>soru kökünü</strong> oku! Olumsuz soru köklerinde (değinilmemiştir / ulaşılamaz) şıklardan anahtar kelimeleri tarayıp metinde ele.",
              "<strong>Ana düşünce</strong> çoğunlukla ilk veya son cümlede ve 'ancak, oysa, kısacası, bu nedenle' ifadelerinden hemen sonra yoğunlaşır.",
              "<strong>Akışı bozan cümle:</strong> Konunun farklı bir yönüne kayan, önceki ve sonraki cümleyi birbirine doğrudan bağlayınca metnin akıcı kaldığı cümledir."
            ]
          }
        ]
      }
    ]
  },

  // ==================== TYT TARİH ====================
  {
    id: "tyt-tarih",
    exam: "TYT",
    category: "Türkçe & Sosyal",
    name: "Tarih",
    icon: "🏛️",
    color: "#d97706",
    topics: [
      {
        id: "tyt-tar-1",
        title: "İlk/Orta Çağ, İslamiyet Öncesi ve Türk-İslam Tarihi",
        tag: "TYT Sosyal",
        summary: "Tarih bilimi, Anadolu uygarlıkları, İslamiyet öncesi Türk devletleri (Kut, Kurultay, Töre) ve Büyük Selçuklu / Anadolu Selçuklu mirası.",
        sections: [
          {
            heading: "Kilit Kavramlar",
            bullets: [
              "<strong>Anadolu Uygarlıkları:</strong> Hititler (Kadeş Antlaşması, Pankuş Meclisi, Anal yıllıklar), Frigler (tarım, fibula, tapates), Lidyalılar (parayı buldu, Kral Yolu), İyonlar (şehir devletleri, özgür bilim), Urartular (sulama kanalları, taş işçiliği).",
              "<strong>İslamiyet Öncesi Türkler:</strong> <strong>Kut</strong> (yönetme yetkisinin Tanrı'dan gelmesi → taht kavgalarına yol açtı!), <strong>Kurultay</strong> (danışma meclisi, Hatun da katılır), <strong>İkili Teşkilat</strong> (Doğu merkez, Batı Yabgu), <strong>Orhun Yazıtları</strong> (II. Köktürk — ilk yazılı Türkçe belgeler). Uygurlar yerleşik hayata geçen ilk Türk devleti (Manihaizm, matbaa, mimari).",
              "<strong>Türk-İslam:</strong> Talas Savaşı (751) ile İslamiyet'e geçiş hızlandı. Karahanlılar (Orta Asya'da ilk, resmî dil Türkçe), Gazneliler (Sultan unvanı: Gazneli Mahmut), Büyük Selçuklu (Malazgirt 1071 — Anadolu'nun kapısı açıldı; İkta sistemi, Nizamiye Medreseleri)."
            ]
          }
        ]
      },
      {
        id: "tyt-tar-2",
        title: "Osmanlı Devleti, Millî Mücadele ve Atatürk İlkeleri",
        tag: "Her Yıl Soru!",
        summary: "Osmanlı devlet teşkilatı, Tanzimat-Meşrutiyet, Kurtuluş Savaşı genelge/kongreleri, cepheler, Lozan ve 6 Atatürk İlkesi.",
        sections: [
          {
            heading: "Osmanlı & Millî Mücadele Özet Zinciri",
            bullets: [
              "<strong>Osmanlı:</strong> <strong>İstimalet</strong> (hoşgörü politikası), <strong>Tımar Sistemi</strong> (toprak+vergi+asker, merkezi otorite), <strong>Devşirme</strong> (Yeniçeri+Enderun), <strong>Millet Sistemi</strong> (din/mezhep temelli). Tanzimat (1839 — hukuk üstünlüğü), Islahat (1856 — gayrimüslim hakları), I. Meşrutiyet (1876 — Kanun-i Esasi, ilk anayasa!).",
              "<strong>Millî Mücadele Kronolojisi:</strong> Havza → <strong>Amasya Genelgesi</strong> (Amaç, gerekçe, yöntem: 'Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır!') → <strong>Erzurum Kongresi</strong> (Toplanış bölgesel, kararlar ulusal; ilk kez millî sınırlar & manda reddi) → <strong>Sivas Kongresi</strong> (Tüm cemiyetler tek çatı, tam ulusal) → TBMM Açılışı (23 Nisan 1920).",
              "<strong>Atatürk İlkeleri Anahtarları:</strong> <strong>Cumhuriyetçilik</strong> (seçim, TBMM, egemenlik), <strong>Milliyetçilik</strong> (TTK, TDK, Kabotaj, İstiklal Marşı), <strong>Halkçılık</strong> (eşitlik, Soyadı Kanunu, Aşar kaldırma), <strong>Devletçilik</strong> (ekonomide devlet yatırımı, Sümerbank, 5 Yıllık Plan), <strong>Laiklik</strong> (Saltanat/Halifelik kaldırma, Medeni Kanun, Tevhid-i Tedrisat), <strong>İnkılapçılık</strong> (çağdaşlaşma, dinamizm)."
            ]
          }
        ]
      }
    ]
  },

  // ==================== TYT COĞRAFYA ====================
  {
    id: "tyt-cografya",
    exam: "TYT",
    category: "Türkçe & Sosyal",
    name: "Coğrafya",
    icon: "🌍",
    color: "#14b8a6",
    topics: [
      {
        id: "tyt-cog-1",
        title: "Harita, Dünya Hareketleri, İklim ve Basınç-Rüzgâr",
        tag: "Görselli · Banko",
        diagrams: ["cog_earth"],
        summary: "Coğrafi konum, eksen eğikliği (23°27'), izohips okuma, sıcaklık-basınç-rüzgâr-yağış türleri ve büyük iklim tipleri.",
        sections: [
          {
            heading: "Coğrafi Konum, Eksen Eğikliği & İzohipsler",
            bullets: [
              "<strong>Günlük Hareket:</strong> Gece-gündüz ardalanması, yerel saat farkı (her meridyen = 4 dk), sürekli rüzgârların sapması (Coriolis), meltem rüzgârları.",
              "<strong>Yıllık Hareket + Eksen Eğikliği (23°27'):</strong> Mevsimler, gece-gündüz süresi değişimi, muson rüzgârları, dönenceler. <strong>21 Haziran:</strong> KYK'da en uzun gündüz; <strong>21 Aralık:</strong> en uzun gece; <strong>21 Mart / 23 Eylül:</strong> Ekinoks (12 saat gece-gündüz).",
              "<strong>İzohipsler:</strong> Çizgiler sıklaşırsa <strong>eğim ARTAR</strong> (falez/şelale). V harfi yükseltinin arttığı yere (ters V) dönükse <strong>Vadi</strong>, azaldığı yere dönükse <strong>Sırt</strong>. İç içe oklar <strong>Çukur/Krater</strong>."
            ]
          },
          {
            heading: "Yağış Türleri & Türkiye İklimi",
            bullets: [
              "<strong>Yamaç (Orografik) Yağışı:</strong> Doğu Karadeniz, Batı Karadeniz, Toroslar (dağlar kıyıya paralel). <strong>Konveksiyonel (Yükselim):</strong> İç Anadolu (Kırkikindi), Ekvator. <strong>Cephe (Frontal):</strong> Akdeniz (kışın) ve 60° enlemleri.",
              "<strong>İç & Dış Kuvvetler:</strong> Orojenez (kıvrım: Toros/Kuzey Anadolu; kırık Horst-Graben: Ege!), Epirojenez, Volkanizma, Deprem. Karstik şekiller (kalker/jips → Akdeniz: lapya, dolin, polye, obruk, traverten!)."
            ]
          }
        ]
      },
      {
        id: "tyt-cog-2",
        title: "Nüfus Piramitleri, Göçler, Bölge Türleri ve Afetler",
        tag: "Her Yıl Soru!",
        summary: "Nüfus piramitlerinden gelişmişlik yorumu, Türkiye'nin demografik dönüşümü, şekilsel/işlevsel bölgeler ve doğal afet dağılışı.",
        sections: [
          {
            heading: "Nüfus Piramitleri & Bölgeler",
            bullets: [
              "<strong>Kenarları içe çökük / Düzgün üçgen:</strong> Doğum ve ölüm yüksek → Gelişmemiş. <strong>Arı kovanı:</strong> Doğum düşük, yaşlı nüfus fazla → Gelişmiş (Avrupa). <strong>Çan:</strong> Doğumları yeniden artıran gelişmiş ülke (ABD).",
              "<strong>Bölge Sınırları:</strong> Doğal/fiziki bölge sınırları (dağ, iklim) ÇOK YAVAŞ değişir; beşerî/ekonomik/siyasi bölge sınırları (AB, tarım, sanayi) HIZLI değişebilir!",
              "<strong>Doğal Afetler:</strong> Deprem ve volkanizma levha sınırlarıyla (Pasifik Ateş Çemberi, Alp-Himalaya — Türkiye!) birebir örtüşür. Heyelan için: <strong>Eğim + Bol Yağış + Killi Toprak</strong> (Türkiye'de en çok Karadeniz, ilkbahar!)."
            ]
          }
        ]
      }
    ]
  },

  // ==================== TYT FELSEFE & DİN ====================
  {
    id: "tyt-felsefe",
    exam: "TYT",
    category: "Türkçe & Sosyal",
    name: "Felsefe",
    icon: "🧠",
    color: "#a855f7",
    topics: [
      {
        id: "tyt-fel-1",
        title: "Felsefenin Temel Disiplinleri ve Çağlar Boyu Filozoflar",
        tag: "5 Soru · Kavram Anahtarı",
        summary: "Bilgi (Epistemoloji), Varlık (Ontoloji), Ahlak (Etik), Siyaset, Sanat ve Din felsefesinin temel akımları ile filozofların kilit görüşleri.",
        sections: [
          {
            heading: "Bilgi & Varlık Felsefesi Akımları (Tek Bakışta)",
            table: {
              headers: ["Akım", "Temel Görüş", "Önemli Temsilciler"],
              rows: [
                ["Rasyonalizm (Akılcılık)", "Doğru bilginin kaynağı AKILDIR; doğuştan bilgiler vardır.", "Sokrates, Platon, Aristoteles, Descartes, Hegel"],
                ["Empirizm (Deneycilik)", "İnsan zihni doğuşta boş levhadır (Tabula Rasa); bilgi DENEYLE gelir.", "John Locke, David Hume"],
                ["Kritisizm (Eleştiricilik)", "Bilgi deneyle başlar ama akıl formlarıyla işlenir (Akıl + Deney sentez).", "Immanuel Kant"],
                ["Pozitivizm (Olguculuk)", "Yalnızca bilimsel/deneysel olgular bilinebilir; metafizik reddedilir.", "Auguste Comte"],
                ["Entüisyonizm (Sezgicilik)", "Hakikate akıl değil SEZGİ (kalp gözü) ile ulaşılır.", "Gazali, Henri Bergson"],
                ["Pragmatizm (Faydacılık)", "Doğru bilgi, yaşamda İŞE YARAYAN (fayda sağlayan) bilgidir.", "William James, John Dewey"],
                ["Egzistansiyalizm (Varoluşçuluk)", "Varoluş özden önce gelir; insan kendi seçimlerinin ürünüdür (özgürlük).", "Jean-Paul Sartre"]
              ]
            }
          },
          {
            heading: "Dönemlere Göre Öne Çıkan Filozoflar",
            bullets: [
              "<strong>İlk Çağ:</strong> Thales (su — ilk arkhe), Herakleitos ('Aynı nehirde iki kez yıkanılmaz' — değişim/oluş), Parmenides (değişim yanılsama), Sofistler (Protagoras: 'İnsan her şeyin ölçüsüdür' — rölativizm), Sokrates (maiotik/doğurtma), Platon (İdealar kuramı), Aristoteles (altın orta, madde-form).",
              "<strong>Orta Çağ:</strong> Farabi (El-Medinetü'l Fazıla), İbn Sina, Gazali, İbn Rüşd, St. Augustinus, Thomas Aquinas (din-akıl ilişkisi).",
              "<strong>Aydınlanma & Modern:</strong> Descartes ('Düşünüyorum o hâlde varım' — metodik şüphe), Spinoza (panteizm), Kant (ödev ahlakı — koşulsuz buyruk), Nietzsche (güç istenci, üstinsan)."
            ]
          }
        ]
      }
    ]
  },

  {
    id: "tyt-din",
    exam: "TYT",
    category: "Türkçe & Sosyal",
    name: "Din Kültürü",
    icon: "☪️",
    color: "#22c55e",
    topics: [
      {
        id: "tyt-din-1",
        title: "İnanç, İbadet, Ahlak, İslam Düşüncesi ve Yorumlar",
        tag: "5 Soru · Temel Kavramlar",
        summary: "Bilgi kaynakları (selim akıl, sadık haber, salim duyular), Allah'ın sıfatları, ibadet kavramları, itikadi/fıkhi/tasavvufi yorumlar ve yaşayan dinler.",
        sections: [
          {
            heading: "Sınavda En Çok Çıkan İslam Kavramları",
            bullets: [
              "<strong>Bilgi Kaynakları:</strong> <strong>Salim duyular</strong> (sağlıklı 5 duyu), <strong>Selim akıl</strong> (ön yargısız akıl), <strong>Sadık haber</strong> (vahiy + mütevatir haber).",
              "<strong>Allah'ın Zati Sıfatları:</strong> Vücut, Kıdem, Beka, Vahdaniyet (birlik), Muhalefetün lil-havadis, Kıyam bi-nefsihi. <strong>Subuti Sıfatlar:</strong> Hayat, İlim, Semi (işitme), Basar (görme), İrade, Kudret, Kelam, Tekvin (yaratma).",
              "<strong>Temel Ahlak & İbadet Kavramları:</strong> <strong>İhlas</strong> (samimiyet), <strong>Takva</strong> (sorumluluk bilinci), <strong>Tevekkül</strong> (önce tedbir/çaba sonra Allah'a güvenmek!), <strong>İnfak/Sadaka-i Cariye</strong> (ölümden sonra da sevabı süren hayır: okul, çeşme, ilim), <strong>Nisap</strong> (zekât zenginlik ölçüsü: 85 g altın).",
              "<strong>İtikadi Yorumlar:</strong> Maturidilik (akla önem verir, Türkler arasında yaygın) · Eşarilik. <strong>Fıkhi Mezhepler:</strong> Hanefilik (Ebu Hanife), Şafiilik, Malikilik, Hanbelilik, Caferilik. <strong>Tasavvuf:</strong> Yesevilik (Ahmet Yesevi), Mevlevilik (Mevlana), Bektaşilik (Hacı Bektaş-ı Veli), Nakşibendilik."
            ]
          }
        ]
      }
    ]
  }
);
