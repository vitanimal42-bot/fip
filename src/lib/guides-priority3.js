import { GUIDE_SLUGS } from "./routes";

export const PRIORITY3_GUIDES = [
  {
    key: "post-treatment-relapse",
    priority: 3,
    isStory: false,
    slugs: GUIDE_SLUGS["post-treatment-relapse"],
    dateModified: "2026-12-15",
    tr: {
      title: "FIP Tedavi Sonrası Takip ve Nüks: FIP Tekrarlar mı?",
      metaTitle: "FIP Tedavi Sonrası Takip ve Nüks: Tekrarlar mı? | FIPGL23",
      metaDescription:
        "FIP hastalığı tedavi sonrası tekrarlar mı? 90 günlük tedavi bitiş testleri, gözlem dönemi, nüks belirtileri, aşı ve kısırlaştırma zamanlaması.",
      summary:
        "90 günlük FIP tedavisinin sonlandırılma kriterleri, takip/gözlem döneminde izlenmesi gereken bulgular ve nüks riskini azaltma yolları.",
      sections: [
        {
          heading: "90 Gün Sonunda Tedavi Nasıl Sonlandırılır?",
          paragraphs: [
            "FIP tedavisinde önerilen minimum süre 90 gündür; ancak 90. günün dolması tek başına tedaviyi bırakmak için yeterli kabul edilmez. Sonlandırma kararı mutlaka veteriner hekim tarafından yapılacak kapsamlı muayene ve laboratuvar kontrolleri sonrasında verilmelidir.",
            "Tedavi sonu değerlendirmesinde tam kan sayımı (hematokrit, beyaz küre ve lenfosit değerleri), serum biyokimya paneli (total protein, albumin, globulin, albumin/globulin oranı, bilirubin, karaciğer ve böbrek enzimleri) ve gerekiyorsa ultrasonografi incelenir. Kan değerleri normal aralığa dönmüş, vücut boşluklarındaki sıvı veya lenf düğümü büyümesi tamamen gerilemiş ve kedinin genel durumu stabil ise gözlem dönemine geçilir."
          ]
        },
        {
          heading: "90 Günlük Gözlem (Takip) Dönemi Nedir?",
          paragraphs: [
            "Tedavi sonlandırıldıktan sonraki ilk 90 gün, klinik pratikte 'gözlem dönemi' olarak adlandırılır. Bu süreçte kedi artık ilaç almaz; ancak bağışıklık sisteminin virüsü tamamen baskı altında tuttuğundan emin olmak için yakından izlenir.",
            "Gözlem döneminde kedinin haftalık kilo takibi sürdürülmeli, iştahı, uyku-oyun dengesi, su tüketimi ve tuvalet alışkanlıkları gözlemlenmelidir. İlk ayın sonunda ve 90 günlük gözlem süresinin bitiminde veteriner hekim tarafından kontrol kan tahlili yapılması, iyileşmenin kalıcı olduğunu doğrulamak açısından en güvenilir yaklaşımdır."
          ]
        },
        {
          heading: "FIP Tekrarlar mı? Nüks (Relaps) Belirtileri Nelerdir?",
          paragraphs: [
            "Erken teşhis edilmiş ve 90 gün boyunca kedinin artan kilosuna göre kesintisiz, doğru dozda tedavi edilmiş vakalarda kalıcı iyileşme oranı yüksektir. Nüks (hastalığın geri dönmesi) en sık tedavinin 90 günden erken kesilmesi, kilo artışına paralel dozun güncellenmemesi veya göz/sinir sistemi tutulumunun gözden kaçması durumlarında görülür.",
            "Gözlem döneminde geri dönen inatçı ateş, iştah azalması, kilo duraksaması veya kaybı, karında yeniden sıvı birikimi, gözlerde puslanma, arka bacaklarda dengesizlik ya da davranış değişiklikleri fark edilirse vakit kaybetmeden veteriner hekime başvurulmalıdır. Erken fark edilen nükslerde veteriner hekimin belirleyeceği protokolle süreç yeniden kontrol altına alınabilir."
          ]
        },
        {
          heading: "Tedavi Sonrası Aşı, Kısırlaştırma ve Stres Yönetimi",
          paragraphs: [
            "FIP geçirmiş ve tedavisi tamamlanmış kedilerde bağışıklık sistemini gereksiz yere uyaracak veya yoğun stres yaratacak işlemlerin zamanlaması çok önemlidir. Genel protokol gereği tedavi sürecinde ve tedavi sonrasında en az 1 yıl boyunca aşı yapılmaması önerilir.",
            "Benzer şekilde kısırlaştırma veya zorunlu olmayan cerrahi müdahaleler tedavi süresince yapılmaz ve tedavi sonrasında da kedinin tamamen toparlandığından emin olana kadar veteriner hekim görüşüyle ertelenir. Taşınma, yeni evcil hayvan eklenmesi veya ani mama değişiklikleri gibi stres kaynakları kademeli ve sakin biçimde yönetilmelidir."
          ]
        },
        {
          heading: "Uzun Vadeli Sağlıklı Yaşam İçin Öneriler",
          paragraphs: [
            "Gözlem dönemini sorunsuz tamamlayan kediler normal, sağlıklı bir yaşam sürdürür. Kaliteli ve dengeli beslenme, temiz su erişimi, düzenli iç-dış parazit uygulamaları ve yıllık rutin veteriner kontrolleri kedinizin uzun ömürlü sağlığını destekler.",
            "Sürecin tamamı hakkında bilgi için FIP Tedavisi Ne Kadar Sürer, Nörolojik ve Göz FIP'i, FIP Tedavisi ve Sık Sorulan Sorular sayfalarımızı ziyaret edebilirsiniz."
          ]
        }
      ],
      relatedGuides: ["treatment-duration", "neurological-ocular-fip", "fip-diagnosis-rivalta"],
      extraLinks: [
        { label: "FIP Tedavisi", routeKey: "fipTedavisi" },
        { label: "Sık Sorulan Sorular", routeKey: "faq" }
      ]
    },
    en: {
      title: "FIP Post-Treatment Monitoring and Relapse: Can FIP Return?",
      metaTitle: "FIP Post-Treatment Monitoring and Relapse | FIPGL23",
      metaDescription:
        "Can FIP return after 90 days? Learn about end-of-treatment blood tests, the 90-day observation period, early relapse signs, and vaccine timing.",
      summary:
        "Criteria for ending the 90-day FIP protocol, what to watch for during the 90-day observation window, and long-term post-recovery care.",
      sections: [
        {
          heading: "Ending Treatment After 90 Days",
          paragraphs: [
            "Treatment is only stopped after a veterinarian reviews complete blood count, albumin-to-globulin ratio, organ markers, and ultrasound findings confirming clinical and laboratory stability at day 90."
          ]
        },
        {
          heading: "The 90-Day Observation Period",
          paragraphs: [
            "Following day 90, cats enter a 90-day observation period without medication while owners monitor appetite, weight gain, energy, and follow-up blood work."
          ]
        },
        {
          heading: "Can FIP Relapse? Warning Signs",
          paragraphs: [
            "Relapse is uncommon when full weight-adjusted 90-day dosing is completed, but returning fever, lethargy, weight loss, ocular haze, or neurological signs warrant immediate veterinary re-evaluation."
          ]
        },
        {
          heading: "Vaccination, Neutering, and Stress After Recovery",
          paragraphs: [
            "Avoid routine vaccination for at least 1 year during and after treatment, and postpone elective surgeries like neutering until cleared by your veterinarian."
          ]
        },
        {
          heading: "Long-Term Wellness",
          paragraphs: [
            "Cats that clear the observation window return to normal life with balanced nutrition and routine parasite control. See our Duration and Neurological/Ocular FIP guides for details."
          ]
        }
      ],
      relatedGuides: ["treatment-duration", "neurological-ocular-fip", "fip-diagnosis-rivalta"],
      extraLinks: [
        { label: "FIP Treatment", routeKey: "fipTedavisi" },
        { label: "F.A.Q.", routeKey: "faq" }
      ]
    },
    ru: {
      title: "Наблюдение после лечения ФИП и риск рецидива",
      metaTitle: "Наблюдение после лечения ФИП и рецидив | FIPGL23",
      metaDescription:
        "Может ли ФИП вернуться после 90 дней? Контрольные анализы, период наблюдения 90 дней, первые признаки рецидива и правила вакцинации.",
      summary:
        "Критерии завершения 90-дневного курса терапии ФИП, правила 90-дневного наблюдения, признаки возможного рецидива и профилактика стресса.",
      sections: [
        {
          heading: "Критерии завершения 90-дневного курса",
          paragraphs: [
            "Курс завершается только после оценки ветеринарным врачом общего и биохимического анализов крови (соотношение А/Г, белки, билирубин) и УЗИ на 90-й день."
          ]
        },
        {
          heading: "Период наблюдения (90 дней без терапии)",
          paragraphs: [
            "В течение 90 дней после окончания курса владельцы контролируют вес, аппетит и активность кошки, а также сдают контрольные анализы крови."
          ]
        },
        {
          heading: "Может ли ФИП вернуться? Признаки рецидива",
          paragraphs: [
            "При возвращении лихорадки, вялости, снижении веса, помутнении глаз или шаткости походки необходимо срочно обратиться к ветеринару."
          ]
        },
        {
          heading: "Вакцинация, стерилизация и стресс",
          paragraphs: [
            "Вакцинация не рекомендуется минимум 1 год, а плановую стерилизацию откладывают до полного восстановления по согласованию с врачом."
          ]
        },
        {
          heading: "Дальнейшая жизнь питомца",
          paragraphs: [
            "Кошки, успешно прошедшие период наблюдения, возвращаются к полноценной жизни. Читайте также разделы Длительность лечения и Неврологический ФИП."
          ]
        }
      ],
      relatedGuides: ["treatment-duration", "neurological-ocular-fip", "fip-diagnosis-rivalta"],
      extraLinks: [
        { label: "Лечение ФИП", routeKey: "fipTedavisi" },
        { label: "Вопросы и ответы", routeKey: "faq" }
      ]
    }
  },
  {
    key: "fip-in-kittens",
    priority: 3,
    isStory: false,
    slugs: GUIDE_SLUGS["fip-in-kittens"],
    dateModified: "2026-12-15",
    tr: {
      title: "Yavru Kedide FIP: Risk Dönemi, Belirtiler ve Bakım",
      metaTitle: "Yavru Kedide FIP: Belirtiler, Risk ve Bakım | FIPGL23",
      metaDescription:
        "Yavru kedilerde FIP neden sık görülür? Büyüme geriliği, karın şişliği, haftalık kilo takibi ve 90 günlük bakım sürecinde dikkat edilecekler.",
      summary:
        "Genç ve yavru kedilerde FIP hastalığının neden daha sık ortaya çıktığı, erken belirtiler, gelişim takibi ve hassas bakım kuralları.",
      sections: [
        {
          heading: "Yavru Kedilerde FIP Neden Daha Sık Görülür?",
          paragraphs: [
            "FIP hastalığı her yaşta kediyi etkileyebilse de vakaların büyük bir bölümü 3 ay ile 2 yaş arasındaki genç ve yavru kedilerde görülür. Bunun temel nedeni yavru kedilerin bağışıklık sistemlerinin henüz tam olgunlaşmamış olmasıdır.",
            "Anne sütüyle alınan koruyucu antikorların azalmaya başladığı sütten kesilme dönemi, yeni bir eve sahiplenme, kalabalık barınak veya çok kedili ortam geçmişi, aşılanma ya da erken dönem stres faktörleri yavru kedide kedi koronavirüsünün (FCoV) mutasyona uğrama riskini artırabilir."
          ]
        },
        {
          heading: "Yavru Kedide FIP Belirtileri Nasıl Fark Edilir?",
          paragraphs: [
            "Sağlıklı bir yavru kedi hareketli, meraklı ve her hafta düzenli kilo alan bir gelişim gösterir. FIP gelişmeye başladığında ilk dikkat çeken işaret genellikle yaşıtlarına göre büyümenin yavaşlaması, oyun isteğinin kaybolması ve inatçı ateştir.",
            "Yavru kedilerde ıslak FIP formunda karın belirgin biçimde şişerken omuz ve bel kemikleri incelir; bazen bu şişlik yavrunun 'tok' veya 'iç parazitli' sanılmasına neden olabilir. Kuru formda ise durgunluk, sarılık, gözlerde bulanıklık veya arka ayaklarda sendeleme görülebilir. Şüphe halinde parazit varsayımıyla vakit kaybetmeden veteriner muayenesi yaptırılmalıdır."
          ]
        },
        {
          heading: "Yavru Kedilerde Haftalık Kilo Takibinin Önemi",
          paragraphs: [
            "Tedaviye başlanan yavru kediler, ateş ve enfeksiyon kontrol altına alındıktan sonra hızla iştah kazanır ve hızlı bir büyüme atağına girer. Örneğin 1.2 kg olarak tedaviye başlayan bir yavru birkaç hafta içinde 2 kg sınırını geçebilir.",
            "Bu nedenle yavru kedilerde 90 günlük süreç boyunca en kritik kural haftada en az bir kez hassas tartı ile kilo ölçümü yapmaktır. Artan kiloya göre dozun veteriner hekim tarafından zamanında güncellenmemesi yetersiz doza ve tedavi yanıtının zayıflamasına yol açabilir."
          ]
        },
        {
          heading: "Barınma, Beslenme ve Vücut Isısı Yönetimi",
          paragraphs: [
            "Yavru kediler yetişkinlere göre vücut ısılarını ve kan şekerlerini daha hızlı kaybeder. Tedavi sürecinde yavrunun cereyandan uzak, sıcak, temiz ve sakin bir alanda tutulması; diğer kedilerden izole edilmesi gerekir.",
            "Enerji ihtiyacı yüksek olduğu için lizin ve beta glukan içermeyen kaliteli yavru kedi mamaları, baharatsız kemik suyu veya veteriner hekimin onayladığı yüksek sindirilebilir öğünler sık aralıklarla sunulmalıdır. Su içmeyen veya ishal geliştiren yavrularda dehidrasyon çok hızlı gelişebileceğinden acilen veteriner desteği alınmalıdır."
          ]
        },
        {
          heading: "Kardeş Kediler ve Evdeki Diğer Yavrular",
          paragraphs: [
            "Aynı batından gelen kardeş kediler aynı koronavirüs ortamını paylaşmış olsa da bir yavrunun FIP olması diğerlerinin de kesinlikle FIP olacağı anlamına gelmez. Yine de kardeşlerin stresi azaltılmalı, tuvalet kapları temiz tutulmalı ve iştah-ateş takibi yapılmalıdır.",
            "İlgili konular için Kedide FIP Belirtileri, FIP Bulaşıcı mı, FIP'li Kedi Nasıl Beslenir ve Sık Sorulan Sorular sayfalarımızı inceleyebilirsiniz."
          ]
        }
      ],
      relatedGuides: ["fip-symptoms", "wet-fip", "fip-cat-nutrition", "is-fip-contagious"],
      extraLinks: [
        { label: "FIP Nedir?", routeKey: "fipNedir" },
        { label: "Sık Sorulan Sorular", routeKey: "faq" }
      ]
    },
    en: {
      title: "FIP in Kittens: Risk Factors, Symptoms, and Care",
      metaTitle: "FIP in Kittens: Early Signs, Weight & Care | FIPGL23",
      metaDescription:
        "Why kittens are more vulnerable to FIP, early warning signs like stunted growth or a swollen belly, weekly weigh-ins, and 90-day care tips.",
      summary:
        "Why young cats face higher FIP risk, how to recognize symptoms early without confusing them for parasites, and weekly dosing weight checks.",
      sections: [
        {
          heading: "Why Kittens Are at Higher Risk",
          paragraphs: [
            "Most FIP cases occur in cats under two years of age because juvenile immune systems are still maturing during weaning, rehoming, and multi-cat transitions."
          ]
        },
        {
          heading: "Recognizing Early Signs in Kittens",
          paragraphs: [
            "Watch for stalled growth, persistent fever, lethargy, and a rounded belly paired with thin shoulders—which can sometimes be mistaken for intestinal worms."
          ]
        },
        {
          heading: "Why Weekly Weigh-Ins Are Essential",
          paragraphs: [
            "Recovering kittens gain weight rapidly over 90 days. Weighing at least weekly ensures veterinary-supervised dosing stays accurate as the kitten grows."
          ]
        },
        {
          heading: "Warmth, Isolation, and Nutrition",
          paragraphs: [
            "Keep kittens warm, calm, and separated from other cats. Offer frequent, lysine-free high-energy meals and seek prompt veterinary care if dehydration or diarrhea occurs."
          ]
        },
        {
          heading: "Littermates and Household Precautions",
          paragraphs: [
            "One kitten developing FIP does not mean littermates will develop it, but minimizing stress and maintaining strict litter hygiene helps protect every kitten at home."
          ]
        }
      ],
      relatedGuides: ["fip-symptoms", "wet-fip", "fip-cat-nutrition", "is-fip-contagious"],
      extraLinks: [
        { label: "What is FIP?", routeKey: "fipNedir" },
        { label: "F.A.Q.", routeKey: "faq" }
      ]
    },
    ru: {
      title: "ФИП у котят: группа риска, симптомы и уход",
      metaTitle: "ФИП у котят: симптомы, вес и уход | FIPGL23",
      metaDescription:
        "Почему котята чаще болеют ФИП, как отличить признаки от паразитов, важность еженедельного взвешивания и правила ухода за 90 дней.",
      summary:
        "Почему молодые кошки чаще сталкиваются с ФИП, ранние признаки у котят, регулярный контроль веса и организация безопасного ухода.",
      sections: [
        {
          heading: "Почему котята находятся в группе риска",
          paragraphs: [
            "Большинство случаев ФИП регистрируется у кошек младше 2 лет, когда иммунная система еще формируется на фоне отлучения от матери и смены дома."
          ]
        },
        {
          heading: "Признаки ФИП у котят",
          paragraphs: [
            "Отмечаются замедление роста, устойчивая температура, вялость и округлый живот при худобе — симптомы нельзя списывать только на гельминтов без осмотра врача."
          ]
        },
        {
          heading: "Важность еженедельного взвешивания",
          paragraphs: [
            "Во время 90-дневного курса растущий котенок быстро набирает массу тела, поэтому взвешивание каждую неделю необходимо для корректной дозировки."
          ]
        },
        {
          heading: "Тепло, изоляция и питание",
          paragraphs: [
            "Обеспечьте котенку тепло, покой, отдельное помещение и частое питание качественным кормом без лизина и бета-глюкана."
          ]
        },
        {
          heading: "Забота о других котятах",
          paragraphs: [
            "Заболевание одного котенка не означает, что заболеют остальные, но чистота лотка и снижение стресса обязательны для всего питомника или дома."
          ]
        }
      ],
      relatedGuides: ["fip-symptoms", "wet-fip", "fip-cat-nutrition", "is-fip-contagious"],
      extraLinks: [
        { label: "Что такое ФИП?", routeKey: "fipNedir" },
        { label: "Вопросы и ответы", routeKey: "faq" }
      ]
    }
  },
  {
    key: "hope-stories-child-and-cat",
    priority: 3,
    isStory: true,
    slugs: GUIDE_SLUGS["hope-stories-child-and-cat"],
    dateModified: "2026-12-15",
    tr: {
      title: "Bir Çocuk ve Kedisi: FIP Sürecinde Umut Hikâyeleri",
      metaTitle: "Bir Çocuk ve Kedisi: FIP Umut Hikâyeleri | FIPGL23",
      metaDescription:
        "FIP tanısı alan kedisi için 90 gün boyunca umudunu kaybetmeyen bir çocuk ve ailesinin iyileşme yolculuğu. Gerçek deneyimler ve YouTube hikâyeleri.",
      summary:
        "FIP artık çaresiz değil: veteriner hekim takibi, sabırlı 90 günlük rutin ve sevgiyle iyileşen kedilerin ve sahiplerinin ilham veren umut hikâyeleri.",
      sections: [
        {
          heading: "İlk Teşhis Günü: Sessizleşen Ev ve İlk Umut",
          paragraphs: [
            "Bir çocuğun en yakın arkadaşıyla kurduğu bağ kelimelere sığmaz. Her sabah okul öncesi patisiyle kapıyı tırmalayan, akşam ödev masasının kenarında kıvrılıp uyuyan küçük bir kedinin birden bire yemek yemeyi bırakması, ateşinin çıkması ve köşeye çekilmesi tüm evin havasını değiştirir.",
            "Eskiden FIP tanısı konulduğunda aileler çaresizlikle karşılaşırdı. Bugün ise bilimsel gelişmeler ve veteriner hekimlerin rehberliğinde yürütülen 90 günlük düzenli takip sayesinde bu tabloyu tersine çevirmek mümkün. İlk şok atlatıldığında en büyük güç, korku yerine adım adım uygulanacak düzenli bir bakım planına tutunmaktır."
          ]
        },
        {
          heading: "10. Günden İtibaren Geri Dönen Oyunlar",
          paragraphs: [
            "Tedavinin ilk günleri aileler için doğal olarak endişeli geçer. Saatlerin alarma kurulması, kedinin her gün aynı saatte hassasiyetle dozunu alması, suyunun enjektörle desteklenmesi ve kilosunun not edilmesi evdeki herkesin katıldığı ortak bir sorumluluğa dönüşür.",
            "Pek çok ailede olduğu gibi 10. günden itibaren ateşin düşmeye başlaması, kedinin yeniden mama kabına yönelmesi ve çocuğun uzattığı oyuncağa ilk kez pati atması evdeki umudu büyütür. O ilk oyun anı, sabrın ve düzenli uygulamanın ne kadar değerli olduğunu gösterir."
          ]
        },
        {
          heading: "90 Günlük Sabrın Altın Kuralı: Erken Bırakmamak",
          paragraphs: [
            "Üçüncü veya dördüncü haftada kedinin tüylerinin parlamaya başlaması, kilo alması ve eski neşesine kavuşması aileyi çok mutlu eder. Ancak deneyimli ailelerin ve veteriner hekimlerin üzerinde durduğu en önemli nokta tam da burasıdır: Kedi tamamen iyileşmiş gibi görünse bile 90 günlük süreyi yarım bırakmamak.",
            "Bir takvim üzerinde her günü birlikte işaretlemek, haftalık tartı günlerini küçük bir aile rutinine dönüştürmek 90 günün disiplinle tamamlanmasına yardımcı olur. Sabırla tamamlanan her hafta, sağlıklı bir geleceğin temelini sağlamlaştırır."
          ]
        },
        {
          heading: "90. Gün Muayenesi ve Yeniden Başlayan Hayat",
          paragraphs: [
            "Doksanıncı gün geldiğinde veteriner kliniğinde yapılan son kan tahlili ve ultrason kontrolünün temiz çıkması, tüm ailenin aylardır beklediği haberi getirir. Gözlem dönemine geçilirken o küçük dostun yeniden pencere kenarında güneşlenmesi, çocuğun omuzuna tırmanması çekilen tüm yorgunluğu unutturur.",
            "Bugün Türkiye'den ve dünyanın dört bir yanından pek çok kedi sahibi, kendi deneyimlerini paylaşarak yeni tanı almış ailelere yalnız olmadıklarını hatırlatıyor."
          ]
        },
        {
          heading: "Siz de Hikâyenizi ve Sorularınızı Paylaşın",
          paragraphs: [
            "Bu zorlu süreçten geçiyorsanız bilimsel bilgilere ulaşmak, diğer kedi sahiplerinin deneyimlerini ve bilgilendirici videolarımızı izlemek için YouTube kanalımızı takip edebilir, aklınızdaki her soru için iletişim kanallarımızdan ekibimize ulaşabilirsiniz.",
            "Tedavi süreci ve erken belirtiler hakkında detaylı rehberlerimiz için Kedide FIP Belirtileri, FIP Tedavisi ve Ürünlerimiz sayfalarımıza da göz atabilirsiniz."
          ]
        }
      ],
      relatedGuides: ["fip-symptoms", "treatment-duration", "fip-in-kittens"],
      extraLinks: [
        { label: "FIP Tedavisi", routeKey: "fipTedavisi" },
        { label: "Ürünlerimiz", routeKey: "products" },
        { label: "İletişim", routeKey: "contact" }
      ]
    },
    en: {
      title: "A Child and Their Cat: Stories of Hope Through FIP",
      metaTitle: "A Child and Their Cat: FIP Hope Stories | FIPGL23",
      metaDescription:
        "An inspiring look at how a child and family navigate the 90-day FIP journey with veterinary supervision, patience, and daily care.",
      summary:
        "How families and young cat lovers stay hopeful through early diagnosis, the first signs of recovery around day 10, and completing the full 90-day protocol.",
      sections: [
        {
          heading: "Diagnosis Day: Turning Fear Into a Daily Plan",
          paragraphs: [
            "When a beloved family cat stops eating and grows quiet, the whole home feels it. With modern veterinary-guided protocols, families can replace helplessness with a calm, structured 90-day care routine."
          ]
        },
        {
          heading: "Small Victories Around Day 10",
          paragraphs: [
            "Setting daily alarms, tracking weight, and supporting meals become a shared family effort. Seeing a cat regain interest in play and food after the first 10 days brings renewed hope."
          ]
        },
        {
          heading: "Why Completing All 90 Days Matters",
          paragraphs: [
            "Even when a cat looks energetic by week four, crossing off all 90 days on the calendar protects long-term recovery."
          ]
        },
        {
          heading: "Day 90 Clearance and Life After FIP",
          paragraphs: [
            "Hearing a veterinarian confirm healthy day-90 blood work marks a joyful milestone as the cat enters observation and returns to everyday life."
          ]
        },
        {
          heading: "Watch Real Stories and Connect With Us",
          paragraphs: [
            "Follow our YouTube channel for community stories and guides, or reach out to our team whenever questions arise."
          ]
        }
      ],
      relatedGuides: ["fip-symptoms", "treatment-duration", "fip-in-kittens"],
      extraLinks: [
        { label: "FIP Treatment", routeKey: "fipTedavisi" },
        { label: "Products", routeKey: "products" },
        { label: "Contact", routeKey: "contact" }
      ]
    },
    ru: {
      title: "Ребенок и его кошка: истории надежды при ФИП",
      metaTitle: "Ребенок и его кошка: истории надежды | FIPGL23",
      metaDescription:
        "История о том, как семья и ребенок проходят 90-дневный путь лечения ФИП у любимой кошки с заботой, терпением и поддержкой ветеринара.",
      summary:
        "Путь от тревожного диагноза и первых улучшений на 10-й день до успешного завершения 90-дневного курса и возвращения к счастливой жизни.",
      sections: [
        {
          heading: "День диагноза: от тревоги к четкому плану",
          paragraphs: [
            "Когда домашний питомец теряет аппетит и активность, переживает вся семья. Современный 90-дневный протокол под контролем ветеринара дает реальный шанс на выздоровление."
          ]
        },
        {
          heading: "Первые радостные перемены с 10-го дня",
          paragraphs: [
            "Точный график, контроль веса и забота о питании становятся общим делом, и возвращение интереса к играм приносит огромную радость."
          ]
        },
        {
          heading: "Золотое правило — пройти все 90 дней",
          paragraphs: [
            "Даже если кошка кажется полностью здоровой уже через месяц, важно довести календарь до 90-го дня без пропусков."
          ]
        },
        {
          heading: "Контроль на 90-й день и новая глава",
          paragraphs: [
            "Хорошие результаты анализов в конце курса открывают период наблюдения и возвращают питомцу беззаботную жизнь."
          ]
        },
        {
          heading: "Делитесь историями и смотрите наши видео",
          paragraphs: [
            "Подписывайтесь на наш канал YouTube и связывайтесь с нашей командой по любым вопросам о процессе ухода."
          ]
        }
      ],
      relatedGuides: ["fip-symptoms", "treatment-duration", "fip-in-kittens"],
      extraLinks: [
        { label: "Лечение ФИП", routeKey: "fipTedavisi" },
        { label: "Продукты", routeKey: "products" },
        { label: "Контакты", routeKey: "contact" }
      ]
    }
  }
];
