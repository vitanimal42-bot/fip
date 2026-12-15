import { GUIDE_SLUGS } from "./routes";

export const PRIORITY2_GUIDES = [
  {
    key: "neurological-ocular-fip",
    priority: 2,
    isStory: false,
    slugs: GUIDE_SLUGS["neurological-ocular-fip"],
    dateModified: "2026-12-15",
    tr: {
      title: "Nörolojik ve Göz FIP'i: Belirtiler, Takip ve Bakım",
      metaTitle: "Nörolojik ve Göz FIP Belirtileri ve Takip | FIPGL23",
      metaDescription:
        "Nörolojik ve oküler FIP belirtileri nelerdir? Dengesizlik, baş eğme, nöbet, gözde renk değişimi ve 90 günlük takip süreci hakkında detaylı bilgi.",
      summary:
        "Kedilerde merkezi sinir sistemi ve göz tutulumuyla seyreden nörolojik ve oküler FIP formlarının belirtileri, tanı yaklaşımı ve klinik takip noktaları.",
      sections: [
        {
          heading: "Nörolojik ve Göz FIP'i Nedir, Neden Oluşur?",
          paragraphs: [
            "FIP (Feline Infectious Peritonitis), kedi koronavirüsünün mutasyona uğrayarak makrofaj hücrelerini enfekte etmesi sonucu gelişir. Enfekte bağışıklık hücreleri kan dolaşımı yoluyla vücudun farklı bölgelerine taşınabildiğinden, hastalık yalnızca karın veya göğüs boşluğunda değil, merkezi sinir sistemi (beyin ve omurilik) ile göz dokularında da iltihabi odaklar oluşturabilir.",
            "Nörolojik ve göz tutulumu çoğu zaman sıvı birikiminin eşlik etmediği kuru FIP tablosunun bir parçası olarak görülür; ancak ıslak form geçiren kedilerde de zaman içinde ortaya çıkabilir. Bu iki bölgede kan-beyin bariyeri ve kan-göz bariyeri bulunduğu için klinik takip ve doz planlaması veteriner hekim tarafından ekstra titizlikle yürütülmelidir."
          ]
        },
        {
          heading: "Gözde FIP (Oküler FIP) Belirtileri Nelerdir?",
          paragraphs: [
            "Göz tutulumu kedilerde bazen sistemik belirtilerden bile önce fark edilebilen uyarı işaretleri verir. Göz bebeklerinin birbirinden farklı büyüklükte olması (anizokori), iris renginin bulanıklaşması ya da kahverengi-yeşil tonlara doğru koyulaşması en sık karşılaşılan bulgulardandır.",
            "Bunun yanında gözün ön kamarasında puslu bir görüntü, tortu birikimi, göz içi kanama odakları, kızarıklık (üveit), ışığa karşı hassasiyet ve gözleri kısma davranışı görülebilir. Bazı vakalarda retina etkilenmesine bağlı olarak geçici görme azalması veya nesnelere çarpma dikkat çekebilir. Gözdeki değişiklikler tek gözde başlayıp diğerine de yayılabilir."
          ]
        },
        {
          heading: "Nörolojik FIP Belirtileri ve Acil Uyarı İşaretleri",
          paragraphs: [
            "Merkezi sinir sistemi etkilendiğinde ilk olarak hareket koordinasyonunda bozulmalar gözlenir. Kedi yürürken sendeleyebilir (ataksi), arka bacaklarında güçsüzlük yaşayabilir, yüksek koltuk veya tezgâhlara sıçramakta zorlanabilir. Başını sürekli bir tarafa yatırması, kendi etrafında dönmesi ya da gözlerin istemsiz biçimde sağa-sola titremesi (nistagmus) önemli nörolojik bulgulardır.",
            "İleri nörolojik tablolarda epilepsi benzeri nöbetler, ani davranış değişiklikleri, donup kalma, arka ayaklarda geçici felç ve idrar veya dışkı kontrolünün kaybı (inkontinans) gelişebilir. Özellikle kontrol edilemeyen nöbetler veya idrar kesesinin boşaltılamaması acil veteriner müdahalesi gerektirir; çünkü dolu kalan mesane böbrek fonksiyonlarını hızla zorlayabilir."
          ]
        },
        {
          heading: "Nasıl Değerlendirilir ve Teşhis Edilir?",
          paragraphs: [
            "Nörolojik ve oküler FIP şüphesinde veteriner hekim detaylı fiziksel ve nörolojik muayenenin yanında oftalmoskopik göz muayenesi yapar. Kan sayımı ve biyokimya testlerinde yüksek total protein, yüksek globulin, düşük albumin/globulin oranı ve karaciğer-böbrek değerleri incelenir.",
            "Karın ultrasonunda eşlik eden lenf düğümü büyümesi veya organ değişimleri araştırılır. Gerektiğinde ileri görüntüleme yöntemleri ve beyin-omurilik sıvısı ya da göz içi sıvı değerlendirmeleri veteriner uzmanlığı doğrultusunda planlanabilir. Benzer klinik bulgular toksoplazmozis veya diğer sinir sistemi hastalıklarıyla karışabileceği için ayırıcı tanı önemlidir."
          ]
        },
        {
          heading: "90 Günlük Bakım Sürecinde Dikkat Edilecek Noktalar",
          paragraphs: [
            "Nörolojik ve göz formlarında önerilen minimum 90 günlük tedavi süresi kesintisiz uygulanmalı, kedinin kilosundaki artış haftalık tartımla izlenmelidir. Sinir dokusunun ve göz içi iltihabının toparlanması genel belirtilere göre daha uzun zaman alabildiği için sabırlı olunmalı ve veteriner hekim kontrolleri aksatılmamalıdır.",
            "İdrar veya dışkı kaçırma yaşayan kedilerde bacak ve kalça bölgesinin temiz ve kuru tutulması cilt tahrişini önler; kabızlık gelişirse veteriner hekimin uygun gördüğü destekler kullanılabilir. İlgili diğer konular için Kuru FIP, Kedide FIP Belirtileri, FIP Tedavisi Ne Kadar Sürer ve Sık Sorulan Sorular sayfalarımızı inceleyebilirsiniz."
          ]
        }
      ],
      relatedGuides: ["dry-fip", "fip-symptoms", "treatment-duration"],
      extraLinks: [
        { label: "FIP Tedavisi", routeKey: "fipTedavisi" },
        { label: "Sık Sorulan Sorular", routeKey: "faq" }
      ]
    },
    en: {
      title: "Neurological and Ocular FIP: Symptoms, Care, and Monitoring",
      metaTitle: "Neurological and Ocular FIP Signs & Care | FIPGL23",
      metaDescription:
        "Learn the symptoms of neurological and ocular FIP in cats, including ataxia, head tilt, seizures, iris color changes, and 90-day veterinary monitoring.",
      summary:
        "Clinical signs, diagnostic evaluation, and care priorities for cats affected by neurological or ocular forms of FIP.",
      sections: [
        {
          heading: "What Are Neurological and Ocular FIP?",
          paragraphs: [
            "When mutated feline coronavirus infects macrophages, those cells can cross into the central nervous system or the eyes. Neurological and ocular FIP most frequently accompany the dry form, though they can also emerge alongside effusive disease.",
            "Because the brain and eyes are protected by specialized biological barriers, veterinary monitoring and accurate weight-based scheduling throughout the minimum 90-day course are especially critical."
          ]
        },
        {
          heading: "Signs of Ocular FIP in Cats",
          paragraphs: [
            "Ocular signs may appear before obvious systemic illness. Common findings include uneven pupil sizes (anisocoria), cloudy eye chambers, iris discoloration, redness from uveitis, squinting, and temporary vision loss."
          ]
        },
        {
          heading: "Signs of Neurological FIP",
          paragraphs: [
            "Early neurological signs include wobbly walking (ataxia), hind-limb weakness, reluctance to jump, head tilt, and involuntary eye movements (nystagmus). More severe cases can cause seizures, behavioral changes, or urinary and fecal incontinence, requiring prompt veterinary care."
          ]
        },
        {
          heading: "Diagnostic Assessment",
          paragraphs: [
            "Veterinarians combine ophthalmic examination and neurological reflex testing with blood biochemistry (albumin-to-globulin ratio, total protein) and ultrasound imaging to rule out conditions with overlapping signs."
          ]
        },
        {
          heading: "Care and Monitoring Over 90 Days",
          paragraphs: [
            "Consistent 90-day administration, weekly weigh-ins, and regular veterinary checkups support steady recovery. Keep affected cats clean if incontinence occurs, and see our Dry FIP, Cat FIP Symptoms, and Duration guides for more details."
          ]
        }
      ],
      relatedGuides: ["dry-fip", "fip-symptoms", "treatment-duration"],
      extraLinks: [
        { label: "FIP Treatment", routeKey: "fipTedavisi" },
        { label: "F.A.Q.", routeKey: "faq" }
      ]
    },
    ru: {
      title: "Неврологический и глазной ФИП: симптомы и наблюдение",
      metaTitle: "Неврологический и глазной ФИП у кошек | FIPGL23",
      metaDescription:
        "Симптомы неврологической и глазной формы ФИП у кошек: нарушение координации, наклон головы, судороги, изменение радужки и 90-дневный контроль.",
      summary:
        "Признаки поражения глаз и центральной нервной системы при ФИП, диагностика и особенности ухода в течение 90-дневного курса.",
      sections: [
        {
          heading: "Особенности неврологического и глазного ФИП",
          paragraphs: [
            "Инфицированные макрофаги способны проникать в ткани глаза и центральную нервную систему. Чаще такие симптомы встречаются при сухой форме, но возможны и при влажном ФИП.",
            "Наличие гематоэнцефалического и гематоофтальмического барьеров требует особенно строгого соблюдения дозировок и контроля ветеринарного врача."
          ]
        },
        {
          heading: "Глазные проявления (окулярный ФИП)",
          paragraphs: [
            "Включают разный размер зрачков (анизокорию), помутнение передней камеры глаза, изменение цвета радужки, увеит, светобоязнь и снижение зрения."
          ]
        },
        {
          heading: "Неврологические симптомы",
          paragraphs: [
            "Наблюдаются шаткость походки, слабость задних конечностей, наклон головы, нистагм, судороги и недержание мочи или кала. При судорогах или задержке мочи необходима срочная помощь врача."
          ]
        },
        {
          heading: "Диагностика",
          paragraphs: [
            "Ветеринар проводит офтальмоскопию, неврологический осмотр, анализы крови (соотношение альбумин/глобулин) и УЗИ для исключения схожих патологий."
          ]
        },
        {
          heading: "Уход в течение 90 дней",
          paragraphs: [
            "Минимальный курс составляет 90 дней при регулярном взвешивании и гигиеническом уходе. Подробнее читайте в разделах Сухой ФИП и Длительность лечения."
          ]
        }
      ],
      relatedGuides: ["dry-fip", "fip-symptoms", "treatment-duration"],
      extraLinks: [
        { label: "Лечение ФИП", routeKey: "fipTedavisi" },
        { label: "Вопросы и ответы", routeKey: "faq" }
      ]
    }
  },
  {
    key: "fip-diagnosis-rivalta",
    priority: 2,
    isStory: false,
    slugs: GUIDE_SLUGS["fip-diagnosis-rivalta"],
    dateModified: "2026-12-15",
    tr: {
      title: "FIP Nasıl Teşhis Edilir? Kan Testleri ve Rivalta Testi",
      metaTitle: "FIP Nasıl Teşhis Edilir? FIP Testi ve Rivalta | FIPGL23",
      metaDescription:
        "Kedilerde FIP testi var mı? Rivalta testi nasıl yapılır, albumin/globulin oranı ne anlama gelir, kan tahlili ve ultrason ile FIP teşhisi nasıl konur?",
      summary:
        "FIP tanısında kullanılan tam kan sayımı, biyokimya (A/G oranı), ultrason ve ıslak formda yüksek doğruluk sağlayan Rivalta testi hakkında kapsamlı rehber.",
      sections: [
        {
          heading: "FIP İçin Tek Başına Kesin Bir Test Var mı?",
          paragraphs: [
            "Kedi sahiplerinin veteriner kliniklerinde en sık sorduğu soru FIP için tek bir kan testinin olup olmadığıdır. Günümüzde kan örneğinden tek başına yüzde yüz kesin FIP tanısı koyan basit bir hızlı test bulunmamaktadır; çünkü standart antikor testleri yalnızca kedinin daha önce kedi koronavirüsü (FCoV) ile karşılaşıp karşılaşmadığını gösterir, mutasyonu ayırt edemez.",
            "Bu nedenle FIP teşhisi bir yapbozun parçalarını birleştirmeye benzer. Veteriner hekim kedinin yaşı, geçmişi ve fiziksel muayene bulgularını; kan tahlilleri, görüntüleme yöntemleri ve sıvı birikimi varsa Rivalta testi ile birlikte yorumlayarak tanıya ulaşır."
          ]
        },
        {
          heading: "Rivalta Testi Nedir ve Nasıl Yapılır?",
          paragraphs: [
            "Rivalta testi, ıslak FIP formunda karın veya göğüs boşluğunda biriken sıvıdan örnek alınarak yapılan son derece pratik ve hızlı bir klinik testtir. Temel amacı, alınan sıvının basit bir dolaşım sıvısı (transüda) mı yoksa iltihap ve yüksek protein içeren bir sıvı (eksüda) mı olduğunu ayırt etmektir.",
            "Test sırasında damıtılmış su ve çok az miktarda asetik asit (sirke asidi) karışımı içeren şeffaf bir tüpün yüzeyine karın veya göğüs sıvısından bir damla bırakılır. Damla yüzeyde dağılıp kaybolursa sonuç negatiftir; şeklini koruyarak denizanası ya da damlacık gibi dibe doğru inerse sonuç pozitiftir. Pozitif Rivalta sonucu, uygun klinik tabloda FIP tanısında yüzde 90'ın üzerinde doğruluk payı sunarak veteriner hekime çok güçlü bir kanıt sağlar."
          ]
        },
        {
          heading: "Kan Tahlili ve Albumin / Globulin (A/G) Oranı",
          paragraphs: [
            "FIP şüphesinde hemogram (tam kan sayımı) ve serum biyokimya değerleri kritik önem taşır. Tam kan sayımında genellikle kronik hastalığa bağlı kansızlık (non-rejeneratif anemi), lenfosit sayısında düşüş (lenfopeni) ve bazen nötrofil artışı görülür.",
            "Biyokimya panelinde en dikkat edilen parametreler total protein yüksekliği, globulin artışı ve albumin/globulin (A/G) oranındaki düşüştür. Sağlıklı kedilerde A/G oranı genellikle 0.8'in üzerindeyken, FIP hastası kedilerde inflamasyona bağlı globulin artışıyla birlikte bu oran çoğu vakada 0.6'nın, sıklıkla da 0.4'ün altına iner. Ayrıca karaciğer etkilenimi veya hemolize bağlı olarak bilirubin değerinde yükselme görülebilir."
          ]
        },
        {
          heading: "Ultrason, Röntgen ve PCR İncelemeleri",
          paragraphs: [
            "Karın ve göğüs ultrasonu hem ıslak hem de kuru FIP vakalarında vazgeçilmez bir değerlendirme aracıdır. Islak formda az miktarda bile olsa karın içi serbest sıvıyı tespit eder ve güvenli sıvı örneklemesine rehberlik eder. Kuru formda ise büyümüş mezenterik lenf düğümleri, böbrek korteksinde düzensizlikler veya dalak/karaciğer dokusundaki granülomatöz değişiklikler görülebilir.",
            "Göğüs boşluğunda sıvı şüphesi veya solunum güçlüğü varsa röntgen görüntülemesi akciğerlerin durumunu netleştirir. Bazı vakalarda sıvı örneğinden veya doku aspiratından yapılan PCR testi virüs yükünü doğrulamaya yardımcı olabilir; ancak kanda yapılan negatif PCR sonucunun FIP'i kesin olarak dışlamayacağı unutulmamalıdır."
          ]
        },
        {
          heading: "Teşhis Sonrası Süreç Nasıl İlerler?",
          paragraphs: [
            "Veteriner hekim tüm bu bulguları bir araya getirerek FIP tanısını netleştirdiğinde zaman kaybetmeden sürece başlanması sağ kalım açısından belirleyicidir. Erken dönemde başlanan vakalarda başarı oranları belirgin biçimde daha yüksektir.",
            "Teşhis sonrası 90 günlük tedavi planı ve sıkça sorulan sorular için FIP Tedavisi, Islak FIP, Kuru FIP ve Sık Sorulan Sorular sayfalarımızı inceleyebilirsiniz."
          ]
        }
      ],
      relatedGuides: ["wet-fip", "dry-fip", "fip-symptoms"],
      extraLinks: [
        { label: "FIP Nedir?", routeKey: "fipNedir" },
        { label: "FIP Tedavisi", routeKey: "fipTedavisi" },
        { label: "Sık Sorulan Sorular", routeKey: "faq" }
      ]
    },
    en: {
      title: "How Is FIP Diagnosed? Blood Tests and the Rivalta Test",
      metaTitle: "How Is FIP Diagnosed? Blood Work & Rivalta | FIPGL23",
      metaDescription:
        "Is there a definitive test for FIP? Learn how veterinarians combine blood tests, albumin-to-globulin ratio, ultrasound, and the Rivalta test.",
      summary:
        "An overview of how veterinarians diagnose wet and dry FIP using Rivalta fluid testing, A:G ratio biochemistry, blood counts, and ultrasound.",
      sections: [
        {
          heading: "Why Is There No Single Definitive FIP Test?",
          paragraphs: [
            "Routine coronavirus antibody tests cannot distinguish benign feline coronavirus from mutated FIPV. Therefore, veterinarians diagnose FIP by combining clinical history, physical findings, blood work, imaging, and effusion analysis."
          ]
        },
        {
          heading: "What Is the Rivalta Test?",
          paragraphs: [
            "When fluid accumulates in the abdomen or chest, a small sample can be tested with dilute acetic acid. A droplet that holds its shape indicates a protein-rich exudate (positive Rivalta), providing over 90% predictive accuracy in clinically consistent wet FIP cases."
          ]
        },
        {
          heading: "Blood Count and Albumin-to-Globulin (A:G) Ratio",
          paragraphs: [
            "Typical blood findings include mild anemia, low lymphocytes, elevated total protein and globulins, and a low albumin-to-globulin ratio (often below 0.6 or 0.4), sometimes accompanied by elevated bilirubin."
          ]
        },
        {
          heading: "Ultrasound, X-Rays, and PCR",
          paragraphs: [
            "Ultrasound detects hidden effusion and abdominal lymph node enlargement or organ changes in dry FIP. Chest radiographs assess thoracic fluid, while effusion PCR may offer additional confirmation."
          ]
        },
        {
          heading: "Next Steps After Diagnosis",
          paragraphs: [
            "Early initiation of veterinary-supervised 90-day care significantly improves outcomes. Explore our Wet FIP, Dry FIP, and FIP Treatment guides for next steps."
          ]
        }
      ],
      relatedGuides: ["wet-fip", "dry-fip", "fip-symptoms"],
      extraLinks: [
        { label: "What is FIP?", routeKey: "fipNedir" },
        { label: "FIP Treatment", routeKey: "fipTedavisi" },
        { label: "F.A.Q.", routeKey: "faq" }
      ]
    },
    ru: {
      title: "Диагностика ФИП у кошек: анализы крови и тест Ривальта",
      metaTitle: "Диагностика ФИП: анализы и тест Ривальта | FIPGL23",
      metaDescription:
        "Существует ли точный тест на ФИП? Как проводится тест Ривальта, что показывает соотношение альбумин/глобулин и роль УЗИ в постановке диагноза.",
      summary:
        "Комплексный подход к диагностике ФИП: общий и биохимический анализ крови, соотношение А/Г, УЗИ и экспресс-тест Ривальта.",
      sections: [
        {
          heading: "Почему нет одного универсального теста на ФИП",
          paragraphs: [
            "Стандартные тесты на антитела не различают обычный коронавирус и мутировавший вирус ФИП. Поэтому диагноз ставится по совокупности симптомов, анализов крови, УЗИ и исследования выпота."
          ]
        },
        {
          heading: "Что такое тест Ривальта?",
          paragraphs: [
            "При наличии жидкости в брюшной или грудной полости каплю выпота помещают в раствор уксусной кислоты. Сохранение формы капли означает положительный результат, который в комплексной картине имеет точность свыше 90%."
          ]
        },
        {
          heading: "Анализы крови и соотношение альбумин/глобулин",
          paragraphs: [
            "Характерны анемия, снижение лимфоцитов, рост общего белка и глобулинов, снижение соотношения альбумин/глобулин (часто ниже 0,4–0,6) и повышение билирубина."
          ]
        },
        {
          heading: "УЗИ, рентген и ПЦР",
          paragraphs: [
            "УЗИ выявляет даже небольшой объем жидкости, увеличение лимфоузлов и изменения органов. При одышке выполняют рентген грудной клетки; ПЦР выпота может дополнить обследование."
          ]
        },
        {
          heading: "Дальнейшие действия",
          paragraphs: [
            "Своевременное начало 90-дневного курса под наблюдением ветеринара повышает шансы на выздоровление. См. также разделы Влажный ФИП и Сухой ФИП."
          ]
        }
      ],
      relatedGuides: ["wet-fip", "dry-fip", "fip-symptoms"],
      extraLinks: [
        { label: "Что такое ФИП?", routeKey: "fipNedir" },
        { label: "Лечение ФИП", routeKey: "fipTedavisi" },
        { label: "Вопросы и ответы", routeKey: "faq" }
      ]
    }
  },
  {
    key: "is-fip-contagious",
    priority: 2,
    isStory: false,
    slugs: GUIDE_SLUGS["is-fip-contagious"],
    dateModified: "2026-12-15",
    tr: {
      title: "FIP Bulaşıcı mı? Evdeki Diğer Kediler İçin Önlemler",
      metaTitle: "FIP Bulaşıcı mı? Evdeki Diğer Kediler ve İzolasyon | FIPGL23",
      metaDescription:
        "Kedi FIP hastalığı diğer kedilere veya insanlara bulaşır mı? Çok kedili evlerde kum kabı, mama kabı ayrımı ve izolasyon kuralları.",
      summary:
        "Kedi koronavirüsü ile mutasyona uğramış FIP virüsü arasındaki bulaşma farkı, insanlara bulaşıp bulaşmadığı ve çok kedili evlerde alınması gereken hijyen önlemleri.",
      sections: [
        {
          heading: "FIP Bulaşıcı mıdır? Koronavirüs ve FIP Ayrımı",
          paragraphs: [
            "Bu soruyu doğru yanıtlamak için kedi koronavirüsü (FCoV) ile FIP virüsünü (FIPV) birbirinden ayırmak gerekir. Kedilerin yaklaşık yüzde 80–90'ında bulunabilen sıradan kedi koronavirüsü son derece bulaşıcıdır ve dışkı yoluyla aynı tuvaleti veya ortamı paylaşan kedilere kolayca geçebilir; ancak kendi başına ölümcül değildir.",
            "FIP hastalığı ise, koronavirüsün kedinin kendi bağışıklık hücreleri içinde mutasyona uğramasıyla gelişir. Bununla birlikte pratikte aynı tuvaleti kullanan ve dışkı teması yaşayan kedilerde bulaşma riski göz ardı edilmediği için, FIP tanısı konulan kedinin evdeki diğer kedilerden ayrılması standart koruyucu kuraldır."
          ]
        },
        {
          heading: "Evde Başka Kediler Varsa Nasıl Önlem Alınmalıdır?",
          paragraphs: [
            "Evde birden fazla kedi yaşıyorsa FIP tedavisine başlanan kedi mümkün olduğunca ayrı bir odada veya güvenli bir alanda izole edilmelidir. Ayrı tutulma hem hijyen kontrolünü sağlar hem de ilacın her gün aynı saatte düzenli verilebilmesini kolaylaştırır.",
            "Hasta kedi ile diğer kedilerin kum kapları, mama ve su kapları, oyuncakları ve yatakları kesinlikle ortak kullanılmamalıdır. Kum temizlenirken patilere bulaşabilecek dışkı kalıntılarının yalanarak ağız yoluyla bulaşmasını engellemek için tuvalet kabı günde en az iki kez temizlenmeli ve kediye bakan kişi diğer kedilere dokunmadan önce ellerini yıkamalıdır."
          ]
        },
        {
          heading: "Birden Fazla FIP Hastası Kedi Bir Arada Kalabilir mi?",
          paragraphs: [
            "Aynı evde tedavi gören birden fazla FIP'li kedi olsa bile her hastanın ayrı odalarda veya ayrı alanlarda izole edilmesi önerilir. Tedavi altındaki kediler genellikle doğrudan hastalık aktarmasa da farklı virüs mutasyonları taşıma ihtimali ve stres faktörleri göz önünde bulundurulmalıdır.",
            "Ayrıca ayrı alanlarda bakım uygulamak, hangi kedinin ne kadar mama yediğini, su içtiğini, idrar veya dışkı yaptığını net şekilde takip etmenizi sağlar; bu da veteriner hekim kontrolleri için hayati veri sunar."
          ]
        },
        {
          heading: "FIP İnsanlara veya Köpeklere Bulaşır mı?",
          paragraphs: [
            "Kedi koronavirüsü ve FIPV türe özgü virüslerdir; yalnızca kedigilleri etkiler. İnsanlara, çocuklara veya evdeki köpeklere bulaşması söz konusu değildir. Dolayısıyla kedi sahipleri tedavi sürecinde kedilerine dokunurken, beslerken veya ilacını verirken kendileri açısından bulaşma endişesi yaşamamalıdır.",
            "Ancak evdeki sağlıklı diğer kedilerin bulunduğu odalara geçerken kıyafet ve el hijyenine dikkat etmek çapraz bulaş riskini en aza indirir."
          ]
        },
        {
          heading: "Evdeki Sağlıklı Kediler İçin Stres Yönetimi ve Hijyen",
          paragraphs: [
            "Koronavirüs taşıyan sağlıklı kedilerde mutasyonu tetikleyen en büyük etkenlerden biri bağışıklık düşüklüğü ve yoğun strestir. Bu nedenle evdeki diğer kedilerin rutinlerini bozmamak, kum kaplarını mama alanlarından uzak tutmak ve ortam temizliğini düzenli sürdürmek önemlidir.",
            "Daha fazla bilgi için Kedide FIP Belirtileri, Yavru Kedide FIP, FIP Nedir ve Sık Sorulan Sorular sayfalarımıza göz atabilirsiniz."
          ]
        }
      ],
      relatedGuides: ["fip-symptoms", "fip-in-kittens", "post-treatment-relapse"],
      extraLinks: [
        { label: "FIP Nedir?", routeKey: "fipNedir" },
        { label: "Sık Sorulan Sorular", routeKey: "faq" }
      ]
    },
    en: {
      title: "Is FIP Contagious? Precautions for Multi-Cat Households",
      metaTitle: "Is FIP Contagious to Other Cats or Humans? | FIPGL23",
      metaDescription:
        "Is FIP contagious to other cats or humans? Learn the difference between feline coronavirus and FIP, isolation rules, and litter box hygiene.",
      summary:
        "Understanding transmission risks in multi-cat homes, practical isolation steps, species specificity, and litter box hygiene during FIP care.",
      sections: [
        {
          heading: "Feline Coronavirus vs. Mutated FIP",
          paragraphs: [
            "Feline coronavirus (FCoV) is common and spreads easily via shared litter boxes and feces, whereas FIP arises when the virus mutates inside an individual cat. Even so, isolating a cat undergoing FIP care is strongly recommended to minimize shared viral exposure."
          ]
        },
        {
          heading: "Protecting Other Cats at Home",
          paragraphs: [
            "Keep the cat receiving care in a separate room or safe area with dedicated food bowls, water bowls, and litter trays. Clean litter boxes frequently and wash hands before handling other cats."
          ]
        },
        {
          heading: "Can Two Cats With FIP Stay Together?",
          paragraphs: [
            "Keeping each patient isolated separately is ideal so different viral mutations are not exchanged and individual appetite, water intake, and litter output can be accurately monitored."
          ]
        },
        {
          heading: "Does FIP Spread to Humans or Dogs?",
          paragraphs: [
            "No. Feline coronavirus and FIPV are feline-specific and cannot infect humans or dogs."
          ]
        },
        {
          heading: "Stress Reduction for Healthy Household Cats",
          paragraphs: [
            "Because stress can lower immunity in coronavirus-positive cats, maintaining calm routines and clean litter hygiene protects the rest of the household. See our Cat FIP Symptoms, FIP in Kittens, and FAQ pages for more."
          ]
        }
      ],
      relatedGuides: ["fip-symptoms", "fip-in-kittens", "post-treatment-relapse"],
      extraLinks: [
        { label: "What is FIP?", routeKey: "fipNedir" },
        { label: "F.A.Q.", routeKey: "faq" }
      ]
    },
    ru: {
      title: "Заразен ли ФИП? Меры предосторожности для других кошек",
      metaTitle: "Заразен ли ФИП для других кошек и людей? | FIPGL23",
      metaDescription:
        "Передается ли ФИП другим кошкам или человеку? Разница между коронавирусом и ФИП, правила изоляции и гигиены лотка в доме с несколькими кошками.",
      summary:
        "Риски передачи при совместном содержании кошек, правила изоляции, гигиена мисок и лотков и безопасность для человека.",
      sections: [
        {
          heading: "Разница между коронавирусом и ФИП",
          paragraphs: [
            "Обычный кошачий коронавирус широко распространен и передается через общий лоток, тогда как ФИП развивается в результате мутации вируса в организме конкретной кошки. Тем не менее больную кошку рекомендуется изолировать от остальных."
          ]
        },
        {
          heading: "Изоляция и гигиена в доме",
          paragraphs: [
            "Выделите кошке отдельные миски, лоток и безопасное помещение. Регулярно убирайте лоток и мойте руки после ухода за заболевшим питомцем."
          ]
        },
        {
          heading: "Можно ли содержать вместе двух кошек с ФИП?",
          paragraphs: [
            "Желательно разделять даже двух пациентов с ФИП, чтобы исключить обмен разными мутациями и точно отслеживать аппетит, воду и стул каждой кошки."
          ]
        },
        {
          heading: "Опасен ли ФИП для людей и собак?",
          paragraphs: [
            "Нет, вирус ФИП строго видоспецифичен и не передается людям или собакам."
          ]
        },
        {
          heading: "Профилактика стресса у здоровых кошек",
          paragraphs: [
            "Поддержание чистоты и спокойной обстановки снижает риск стресса у других питомцев. Подробнее читайте в разделах Симптомы ФИП и ФИП у котят."
          ]
        }
      ],
      relatedGuides: ["fip-symptoms", "fip-in-kittens", "post-treatment-relapse"],
      extraLinks: [
        { label: "Что такое ФИП?", routeKey: "fipNedir" },
        { label: "Вопросы и ответы", routeKey: "faq" }
      ]
    }
  },
  {
    key: "fip-cat-nutrition",
    priority: 2,
    isStory: false,
    slugs: GUIDE_SLUGS["fip-cat-nutrition"],
    dateModified: "2026-12-15",
    tr: {
      title: "FIP'li Kedi Nasıl Beslenir? İştahsızlık, Sıvı ve Mama Rehberi",
      metaTitle: "FIP'li Kedi Nasıl Beslenir? Mama ve Sıvı Desteği | FIPGL23",
      metaDescription:
        "FIP hastası kedi nasıl beslenmeli? İştahsızlıkla başa çıkma, kemik suyu, haşlanmış et/yumurta, yasak takviyeler ve sıvı desteği rehberi.",
      summary:
        "FIP tedavisi boyunca kedinin enerji ve sıvı ihtiyacını karşılama yolları, evde hazırlanabilecek güvenli besinler ve kaçınılması gereken takviyeler.",
      sections: [
        {
          heading: "FIP Tedavisinde Beslenme ve Su Tüketimi Neden Hayati Önem Taşır?",
          paragraphs: [
            "Kediler hastalandıklarında yemek yemeyi ve su içmeyi bırakma eğilimindedir. Yemek yemeyen kedi halsizleşir, enerji açığı derinleşir ve birkaç gün içinde anemi ile karaciğer yağlanması (hepatik lipidoz) riski ortaya çıkar. Bu kısır döngüyü erken dönemde kırmak tedavinin başarısını doğrudan destekler.",
            "Su tüketimi ise en az beslenme kadar kritiktir. Susuz kalan (dehidre) kedide böbrek fonksiyonları hızla bozulur ve kan dolaşımı olumsuz etkilenir. Kedi kendi başına su içmiyorsa veteriner hekimin göstereceği şekilde enjektörle ağızdan dikkatlice su verilmesi, aşırı susuzluk varsa klinikte yavaş hızda serum desteği uygulanması gerekir."
          ]
        },
        {
          heading: "İştahsız Kediyi Besleme Yöntemleri ve Püre Öğünler",
          paragraphs: [
            "İştahsız kedilerde tek seferde büyük porsiyonlar bırakmak yerine, gün içine yayılmış küçük ve sık öğünler sunmak çok daha etkilidir. Yiyecekleri vücut sıcaklığına yakın seviyede hafifçe ılıtmak koku alma duyusunu uyararak kedinin ilgisini artırabilir.",
            "Kedi yalnızca hazır yaş mamayı yalamayı seviyor ancak kuru mama yemiyorsa, içeriği uygun bir kuru mamayı öğütüp toz haline getirerek baharatsız et suyu veya su ile çorba/püre kıvamına getirip kaşık ya da enjektör desteğiyle verebilirsiniz. Böbrek değerleri yüksek olan kedilerde protein miktarının mutlaka veteriner hekim kontrolünde ayarlanması gerektiği unutulmamalıdır."
          ]
        },
        {
          heading: "Evde Hazırlanabilecek Güvenli ve Besleyici Gıdalar",
          paragraphs: [
            "Veteriner hekiminiz aksini belirtmedikçe, kedinizin iştahını açmak ve protein ihtiyacını desteklemek için evde sade ve baharatsız gıdalar hazırlayabilirsiniz. Soğan, sarımsak, tuz veya baharat eklenmeden kaynatılmış ev yapımı kemik suyu hem lezzetli hem de hidrasyona yardımcı bir seçenektir.",
            "Haşlanmış tavuk, hindi, yağsız sığır veya kuzu eti küçük parçalar halinde sunulabilir; pişmiş tavuk veya hindi sakatatları da ölçülü miktarda verilebilir. Sade haşlanmış sardalya veya mezgit gibi beyaz balıklar ile iyi haşlanmış yumurta (çiğ yumurta verilmemelidir) esansiyel aminoasit desteği sağlar. Az miktarda kefir veya sade yoğurt ise probiyotik desteğiyle sindirimin düzenlenmesine yardımcı olur."
          ]
        },
        {
          heading: "Uzak Durulması Gereken Mamalar ve Bağışıklık Takviyeleri",
          paragraphs: [
            "FIP hastası kedilerin beslenmesinde en kritik kurallardan biri, mamanın ve ek ürünlerin içeriğini dikkatle okumaktır. FIP virüsü makrofajları enfekte ederek çoğaldığı için bağışıklık uyarıcı etki gösteren L-lizin, beta glukan, interferon gibi katkıları içeren mamalar, ödüller veya şuruplar tedavi süresince kesinlikle kullanılmamalıdır.",
            "Ayrıca yüksek şeker ve yüksek karbonhidrat içeren düşük kaliteli mamalardan kaçınılmalı; çiğ et, çiğ yumurta ve baharatlı ev yemekleri verilmemelidir. Bağışıklık takviyelerinin FIP'e karşı koruma ve iyileşme sağlamadığı unutulmamalıdır."
          ]
        },
        {
          heading: "Klinik Destek Gerektiren Durumlar",
          paragraphs: [
            "Tüm çabalara rağmen kedi 24 saatten uzun süre su içmiyorsa, hiç yemek yemiyorsa, sürekli kusma veya inatçı ishal varsa vakit kaybetmeden veteriner kliniğine başvurulmalıdır. Kan ve biyokimya sonuçlarına göre karaciğer, böbrek, vitamin ve mineral destekleri veteriner hekim tarafından reçete edilir.",
            "Beslenme ve günlük bakım hakkında daha fazla detay için FIP Tedavisi, FIP Tedavisi Ne Kadar Sürer ve Sık Sorulan Sorular sayfalarımızı ziyaret edebilirsiniz."
          ]
        }
      ],
      relatedGuides: ["wet-fip", "treatment-duration", "fip-in-kittens"],
      extraLinks: [
        { label: "FIP Tedavisi", routeKey: "fipTedavisi" },
        { label: "Sık Sorulan Sorular", routeKey: "faq" }
      ]
    },
    en: {
      title: "How to Feed a Cat With FIP: Appetite, Hydration, and Diet",
      metaTitle: "How to Feed a Cat With FIP: Diet & Hydration | FIPGL23",
      metaDescription:
        "Practical nutrition guide for cats with FIP: managing appetite loss, syringe hydration, bone broth, plain cooked meats, and ingredients to avoid.",
      summary:
        "How to keep a cat with FIP nourished and hydrated during the 90-day protocol, safe home-prepared proteins, and prohibited supplements.",
      sections: [
        {
          heading: "Why Appetite and Hydration Are Vital During FIP Care",
          paragraphs: [
            "Cats that stop eating quickly face anemia and fatty liver complications, while dehydration strains the kidneys and circulation. Offer small, frequent meals and seek veterinary IV fluids if a cat refuses water."
          ]
        },
        {
          heading: "Encouraging Eating With Warm, Digestible Meals",
          paragraphs: [
            "Warming food to body temperature enhances aroma. Blending suitable dry food with unseasoned broth creates an energy-dense puree, though protein levels should be veterinary-adjusted if kidney values are elevated."
          ]
        },
        {
          heading: "Safe Home-Prepared Foods",
          paragraphs: [
            "Unseasoned homemade bone broth, plain boiled poultry, lean beef, white fish, well-cooked boiled eggs (never raw), and small amounts of plain yogurt or kefir for probiotic balance can support appetite."
          ]
        },
        {
          heading: "Foods and Supplements to Avoid",
          paragraphs: [
            "Always inspect labels to avoid lysine, beta-glucan, or immune-stimulating additives during FIP treatment, as immune supplements do not provide protection against or recovery from FIP. Avoid sugary or high-carb foods, seasoning, onion, and garlic."
          ]
        },
        {
          heading: "When to Contact Your Veterinarian",
          paragraphs: [
            "Persistent vomiting, diarrhea, or refusal of water requires prompt clinical fluid and supportive care. Review our FIP Treatment and Duration pages for full protocols."
          ]
        }
      ],
      relatedGuides: ["wet-fip", "treatment-duration", "fip-in-kittens"],
      extraLinks: [
        { label: "FIP Treatment", routeKey: "fipTedavisi" },
        { label: "F.A.Q.", routeKey: "faq" }
      ]
    },
    ru: {
      title: "Как кормить кошку с ФИП: аппетит, вода и рацион",
      metaTitle: "Как кормить кошку с ФИП: питание и вода | FIPGL23",
      metaDescription:
        "Рекомендации по питанию кошки с ФИП: борьба со снижением аппетита, контроль воды, бульон, отварное мясо и запрещенные добавки.",
      summary:
        "Поддержка питания и водного баланса во время 90-дневного курса при ФИП, безопасные продукты и запрещенные компоненты.",
      sections: [
        {
          heading: "Почему питание и вода критически важны",
          paragraphs: [
            "Голодание у кошек быстро приводит к анемии и липидозу печени, а обезвоживание опасно для почек. При отказе от воды необходима помощь врача и капельницы."
          ]
        },
        {
          heading: "Частое кормление и пюрированные блюда",
          paragraphs: [
            "Кормите небольшими порциями, слегка подогревая пищу. При повышенных почечных показателях уровень белка согласовывают с ветеринарным врачом."
          ]
        },
        {
          heading: "Безопасные домашние продукты",
          paragraphs: [
            "Подойдут несоленый костный бульон, отварное мясо без специй, белая рыба, вареные яйца и немного кефира или йогурта для пищеварения."
          ]
        },
        {
          heading: "Чего следует избегать",
          paragraphs: [
            "Исключите корма и добавки с лизином и бета-глюканом (иммунные добавки не защищают от ФИП и не лечат его), а также сырые яйца, специи и корма с избытком углеводов."
          ]
        },
        {
          heading: "Когда обращаться в клинику",
          paragraphs: [
            "При отказе от воды, постоянной рвоте или диарее срочно обратитесь к ветеринару. См. также разделы Лечение ФИП и Вопросы и ответы."
          ]
        }
      ],
      relatedGuides: ["wet-fip", "treatment-duration", "fip-in-kittens"],
      extraLinks: [
        { label: "Лечение ФИП", routeKey: "fipTedavisi" },
        { label: "Вопросы и ответы", routeKey: "faq" }
      ]
    }
  }
];
