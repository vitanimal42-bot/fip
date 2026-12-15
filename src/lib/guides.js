import { GUIDE_SLUGS, LOCALES, getLocalizedPath } from "./routes";
import { PRIORITY2_GUIDES } from "./guides-priority2";
import { PRIORITY3_GUIDES } from "./guides-priority3";

const PRIORITY1_GUIDES = [
  {
    key: "fip-symptoms",
    priority: 1,
    isStory: false,
    slugs: GUIDE_SLUGS["fip-symptoms"],
    dateModified: "2026-12-11",
    tr: {
      title: "Kedide FIP Belirtileri Nelerdir? Erken Uyarı İşaretleri",
      metaTitle: "Kedide FIP Belirtileri Nelerdir? Erken Uyarı | FIPGL23",
      metaDescription:
        "Kedilerde FIP belirtileri nelerdir? İnatçı ateş, iştahsızlık, karında sıvı birikimi, göz ve sinir sistemi bulguları hakkında veteriner bilgilendirmesi.",
      summary:
        "Kedilerde FIP hastalığının erken dönem belirtileri, ıslak ve kuru forma göre değişen klinik bulgular ve veteriner muayenesine ne zaman başvurulması gerektiği.",
      sections: [
        {
          heading: "Kedide FIP Belirtileri Neden Farklılık Gösterir?",
          paragraphs: [
            "FIP (Feline Infectious Peritonitis), kedi koronavirüsünün (FCoV) kedinin kendi bağışıklık hücreleri içinde mutasyona uğramasıyla ortaya çıkan ilerleyici bir hastalıktır. Mutasyon geliştikten sonra virüs makrofajlar aracılığıyla farklı organ ve dokulara taşınabildiği için her kedide aynı belirti tablosu görülmez. Bazı kedilerde belirtiler günler içinde hızla belirginleşirken, bazı vakalarda haftalara yayılan sinsi bir seyir izler.",
            "Erken dönemde belirtilerin fark edilmesi, veteriner hekimin tanı sürecini hızlandırması ve destekleyici ya da antiviral tedaviye zamanında karar verebilmesi açısından kritik önem taşır. Özellikle yavru kedilerde, barınak ya da çoklu kedi ortamından yeni sahiplenilen kedilerde ve yakın zamanda kısırlaştırma veya taşınma gibi yoğun stres yaşamış hayvanlarda genel durum değişiklikleri dikkatle takip edilmelidir."
          ]
        },
        {
          heading: "İlk Dönemde Görülen Genel Sistemik Belirtiler",
          paragraphs: [
            "FIP şüphesinde en sık karşılaşılan başlangıç bulgusu antibiyotiklere ve ateş düşürücülere yanıt vermeyen, dalgalı seyreden inatçı yüksek ateştir. Bu ateşe çoğunlukla belirgin bir halsizlik, oyun isteğinde azalma, saklanma eğilimi ve iştahsızlık eşlik eder. Kedi mama kabının başına gitse bile birkaç lokmadan sonra yemekten vazgeçebilir.",
            "Kilo kaybı özellikle yavru kedilerde büyümenin durması veya omurga ve kalça kemiklerinin belirginleşmesi şeklinde kendini gösterir. Diş etlerinde solukluk, hafif sarılık (özellikle kulak içi ve göz akında sarımtırak renk değişimi), tüylerde matlaşma ve bakım davranışının azalması da sık bildirilen erken uyarı işaretleri arasındadır."
          ]
        },
        {
          heading: "Islak (Efüzyonlu) Formda Görülen Belirtiler",
          paragraphs: [
            "Islak FIP formunda damar geçirgenliğinin artmasına bağlı olarak vücut boşluklarında protein açısından zengin sarımtırak bir sıvı birikir. En belirgin dış görünüm değişikliği karnın simetrik ve gergin biçimde şişmesidir. Bacaklar ve omuzlar zayıflarken karın bölgesinin büyümesi kedi sahiplerinin ilk fark ettiği işaretlerden biridir.",
            "Sıvı birikimi yalnızca karın boşluğu ile sınırlı kalmayabilir. Göğüs boşluğunda (plevral efüzyon) sıvı toplandığında akciğerlerin genişlemesi kısıtlanır; bu durum hızlı soluma, karından nefes alma, ağız açık soluma veya çabuk yorulma ile kendini belli eder. Solunum güçlüğü acil veteriner müdahalesi gerektirir."
          ]
        },
        {
          heading: "Kuru (Non-Efüzyonlu) Form, Göz ve Sinir Sistemi Bulguları",
          paragraphs: [
            "Kuru FIP formunda belirgin sıvı birikimi görülmez; bunun yerine böbrekler, karaciğer, bağırsak lenf düğümleri, gözler veya merkezi sinir sistemi gibi dokularda granülomatöz lezyonlar gelişir. Bu nedenle tanı süreci ıslak forma kıyasla daha fazla laboratuvar ve görüntüleme değerlendirmesi gerektirebilir.",
            "Göz tutulumunda (oküler FIP) göz bebeklerinin farklı büyüklükte olması (anizokori), iris renginde koyulaşma veya bulanıklaşma, göz içinde puslu görünüm, kızarıklık (üveit) ve görme azalması görülebilir. Nörolojik tutulumda ise arka bacaklarda dengesizlik, sendeleyerek yürüme, başını yana eğme, istemsiz göz titremesi, nöbet geçirme ve idrar veya dışkı kontrolünün zayıflaması ortaya çıkabilir."
          ]
        },
        {
          heading: "Ne Zaman Veteriner Hekime Başvurulmalı ve Hangi Testler Yapılır?",
          paragraphs: [
            "Birkaç gündür düşmeyen ateş, giderek artan karın şişliği, nefes almada zorluk, sarılık veya ani denge bozukluğu gözlendiğinde vakit kaybetmeden veteriner kliniğine başvurulmalıdır. FIP için tek başına kesin sonuç veren tek bir kan testi bulunmaz; veteriner hekim tam kan sayımı, biyokimya (özellikle albumin/globulin oranı ve bilirubin düzeyi), ultrason, röntgen ve sıvı varsa Rivalta testi ile genel tabloyu bir arada değerlendirir.",
            "Hastalık mekanizması hakkında daha ayrıntılı bilgi için FIP Nedir sayfamızı, 90 günlük bakım süreci için FIP Tedavisi sayfasını ve sık sorulan soruların yanıtları için SSS bölümünü inceleyebilirsiniz."
          ]
        }
      ],
      relatedGuides: ["wet-fip", "dry-fip", "treatment-duration", "fip-in-kittens"],
      extraLinks: [
        { label: "FIP Nedir?", routeKey: "fipNedir" },
        { label: "FIP Tedavisi", routeKey: "fipTedavisi" },
        { label: "Sık Sorulan Sorular", routeKey: "faq" }
      ]
    },
    en: {
      title: "Cat FIP Symptoms: Early Warning Signs and Clinical Forms",
      metaTitle: "Cat FIP Symptoms and Early Warning Signs | FIPGL23",
      metaDescription:
        "Learn the key FIP symptoms in cats including persistent fever, appetite loss, abdominal fluid, ocular changes, and neurological signs.",
      summary:
        "How early FIP symptoms present in cats, differences between wet and dry clinical signs, and when to seek veterinary diagnostics.",
      sections: [
        {
          heading: "Why Do FIP Symptoms Vary So Widely?",
          paragraphs: [
            "Feline Infectious Peritonitis (FIP) develops when feline coronavirus (FCoV) mutates within a cat's own immune cells. Because infected macrophages travel throughout the bloodstream and lymphatic system, symptoms depend heavily on which organs and blood vessels are affected.",
            "Recognizing subtle early changes allows your veterinarian to run timely diagnostics and discuss appropriate care. Young cats, cats recently adopted from multi-cat environments, and cats exposed to recent stressors should be monitored closely."
          ]
        },
        {
          heading: "Early Systemic Signs in Cats",
          paragraphs: [
            "The most common early sign is a fluctuating, antibiotic-unresponsive fever accompanied by lethargy, social withdrawal, and decreased appetite. Many cats approach their food bowl but walk away after only a few bites.",
            "Gradual weight loss, stunted growth in kittens, pale gums, mild jaundice around the ears or eyes, and reduced grooming are additional systemic warning signs that warrant a thorough veterinary checkup."
          ]
        },
        {
          heading: "Signs of Wet (Effusive) FIP",
          paragraphs: [
            "In wet FIP, increased vascular permeability leads to accumulation of protein-rich yellowish fluid in body cavities. Owners most often notice a rounded, fluid-filled abdomen paired with muscle loss along the spine.",
            "When fluid accumulates in the chest cavity, breathing becomes labored or rapid. Open-mouth breathing or visible abdominal effort during respiration requires urgent veterinary attention."
          ]
        },
        {
          heading: "Signs of Dry (Non-Effusive), Ocular, and Neurological FIP",
          paragraphs: [
            "Dry FIP involves granulomatous inflammation inside organs such as the kidneys, liver, lymph nodes, eyes, or central nervous system rather than obvious cavity fluid.",
            "Ocular signs include uneven pupil size, cloudy eyes, iris color change, and uveitis. Neurological signs may include wobbly gait (ataxia), head tilt, seizures, behavioral changes, or difficulty controlling urination and defecation."
          ]
        },
        {
          heading: "Veterinary Diagnosis and Next Steps",
          paragraphs: [
            "No single test confirms FIP on its own. Veterinarians combine physical examination, complete blood count, serum biochemistry (including the albumin-to-globulin ratio), ultrasound imaging, and Rivalta testing when fluid is present.",
            "Review our What Is FIP page, FIP Treatment overview, and FAQ section for further guidance on diagnosis and the 90-day care protocol."
          ]
        }
      ],
      relatedGuides: ["wet-fip", "dry-fip", "treatment-duration", "fip-in-kittens"],
      extraLinks: [
        { label: "What is FIP?", routeKey: "fipNedir" },
        { label: "FIP Treatment", routeKey: "fipTedavisi" },
        { label: "F.A.Q.", routeKey: "faq" }
      ]
    },
    ru: {
      title: "Симптомы ФИП у кошек: ранние признаки и формы заболевания",
      metaTitle: "Симптомы ФИП у кошек: ранние признаки | FIPGL23",
      metaDescription:
        "Основные симптомы ФИП у кошек: устойчивая лихорадка, потеря аппетита, скопление жидкости в животе, поражение глаз и нервной системы.",
      summary:
        "Как проявляются ранние признаки инфекционного перитонита кошек, отличия влажной и сухой формы и когда обращаться к ветеринару.",
      sections: [
        {
          heading: "Почему симптомы ФИП у кошек так разнообразны?",
          paragraphs: [
            "Инфекционный перитонит кошек (ФИП) развивается при мутации кошачьего коронавируса (FCoV) внутри макрофагов. Поскольку инфицированные клетки разносят вирус по разным органам, клиническая картина зависит от пораженных тканей.",
            "Своевременное внимание к ранним изменениям помогает ветеринарному врачу быстрее провести обследование и определить тактику ведения пациента."
          ]
        },
        {
          heading: "Ранние общие признаки",
          paragraphs: [
            "Наиболее частый ранний симптом — устойчивая повышенная температура, не реагирующая на стандартные антибиотики, в сочетании с вялостью, снижением аппетита и потерей веса.",
            "У котят может замедляться рост, отмечаются бледность слизистых, легкая желтушность и ухудшение качества шерсти."
          ]
        },
        {
          heading: "Признаки влажной (выпотной) формы ФИП",
          paragraphs: [
            "При влажной форме из-за воспаления сосудов в брюшной или грудной полости скапливается богатая белком жидкость. Живот заметно увеличивается при общем похудении кошки.",
            "При скоплении жидкости в грудной полости появляется одышка и учащенное дыхание — это состояние требует срочной ветеринарной помощи."
          ]
        },
        {
          heading: "Признаки сухой, глазной и неврологической форм",
          paragraphs: [
            "При сухой форме выраженного выпота нет, но формируются гранулематозные поражения в почках, печени, лимфоузлах, глазах или нервной системе.",
            "Глазные симптомы включают изменение цвета радужки, помутнение и разный размер зрачков. Неврологические проявления включают шаткую походку, наклон головы и судороги."
          ]
        },
        {
          heading: "Диагностика и дальнейшие шаги",
          paragraphs: [
            "Ветеринарный врач оценивает картину комплексно: общий и биохимический анализ крови (соотношение альбумин/глобулин), УЗИ и тест Ривальта при наличии выпота.",
            "Подробнее читайте в разделах Что такое ФИП, Лечение ФИП и Частые вопросы."
          ]
        }
      ],
      relatedGuides: ["wet-fip", "dry-fip", "treatment-duration", "fip-in-kittens"],
      extraLinks: [
        { label: "Что такое ФИП?", routeKey: "fipNedir" },
        { label: "Лечение ФИП", routeKey: "fipTedavisi" },
        { label: "Вопросы и ответы", routeKey: "faq" }
      ]
    }
  },
  {
    key: "wet-fip",
    slugs: GUIDE_SLUGS["wet-fip"],
    dateModified: "2026-12-11",
    tr: {
      title: "Islak FIP Nedir? Karında ve Göğüste Sıvı Birikimi",
      metaTitle: "Islak FIP Nedir? Karında Sıvı Birikimi ve Süreç | FIPGL23",
      metaDescription:
        "Islak FIP (efüzyonlu form) neden olur, karında ve göğüste sıvı birikimi nasıl anlaşılır, Rivalta testi nedir ve süreç nasıl yönetilir?",
      summary:
        "Islak FIP formunda damar iltihabına bağlı sıvı birikimi, Rivalta testi, sıvı boşaltma kararları ve 90 günlük tedavi yaklaşımı.",
      sections: [
        {
          heading: "Islak FIP (Efüzyonlu Form) Nasıl Gelişir?",
          paragraphs: [
            "Islak FIP, kedilerde FIP hastalığının en hızlı fark edilebilen klinik formudur. Mutasyona uğramış FIP virüsü (FIPV) makrofajları enfekte ettikten sonra kan damarlarının duvarlarında vaskülit olarak adlandırılan yaygın bir iltihaplanmaya yol açar. Damar duvarlarının geçirgenliği arttığında, kan plazmasından yüksek protein içeren saman sarısı renkte yoğun bir sıvı vücut boşluklarına sızar.",
            "Bu sıvı birikimi çoğunlukla karın boşluğunda (asit) görülür, ancak bazı kedilerde göğüs boşluğunda (plevral efüzyon) veya nadiren kalp zarında (perikardiyal efüzyon) da ortaya çıkabilir. Islak form genellikle kuru forma göre daha akut başlar ve erken fark edildiğinde teşhis süreci daha hızlı sonuçlanabilir."
          ]
        },
        {
          heading: "Kedide Karında Sıvı Birikimi ve Solunum Bulguları",
          paragraphs: [
            "Karın boşluğunda sıvı toplandığında kedi hamileymiş ya da çok yemek yemiş gibi yuvarlak ve gergin bir karın görünümüne sahip olur. Buna karşın sırt omurları ve kalça bölgesi incelir; yani kedi gerçekte kilo almakta değil, kas dokusu kaybederken karın içinde sıvı biriktirmektedir.",
            "Göğüs boşluğunda sıvı biriken kedilerde ise dışarıdan karın şişliği belirgin olmayabilir. Bunun yerine nefes alırken karnın fazla hareket etmesi, hızlı ve yüzeysel soluma, dinlenirken bile burun deliklerinin açılıp kapanması veya nefes darlığı görülür. Solunum sıkıntısı olan bir kedide stresten kaçınarak acilen veteriner hekime ulaşmak hayati önem taşır."
          ]
        },
        {
          heading: "Rivalta Testi ve Tanı Yöntemleri",
          paragraphs: [
            "Islak FIP şüphesinde veteriner hekimin en önemli avantajı biriken sıvıdan örnek alabilmektir. Ultrason eşliğinde alınan sıvı örneği genellikle yapışkan kıvamlı, köpürmeye yatkın ve yüksek proteinlidir. Klinik pratikte sık kullanılan Rivalta testi, sıvının eksüda mı yoksa transüda mı olduğunu hızlıca ayırt etmeye yardımcı olur.",
            "Pozitif Rivalta sonucu tek başına tanı koydurmaz; ancak düşük albumin/globulin oranı, yüksek total protein, lenfopeni, hiperbilirubinemi ve klinik muayene bulgularıyla birleştiğinde FIP olasılığını çok güçlü biçimde destekler."
          ]
        },
        {
          heading: "Karındaki ve Göğüsteki Sıvı Boşaltılmalı mı?",
          paragraphs: [
            "Kedi sahiplerinin en sık sorduğu konulardan biri biriken sıvının şırınga ile tamamen çekilip çekilmeyeceğidir. Veteriner hekimlerin genel yaklaşımında, solunum sıkıntısına yol açan göğüs boşluğundaki sıvının nefes almayı rahatlatmak için kontrollü şekilde boşaltılması kritik önem taşır.",
            "Buna karşılık karın boşluğundaki sıvı, kedinin nefes almasını veya dolaşımını ciddi biçimde zorlamadığı sürece tamamen boşaltılmaz. Çünkü karın sıvısı yüksek protein içerdiğinden ani ve tam boşaltma protein kaybına ve sıvı dengesinin bozulmasına yol açabilir. Uygun destek ve 90 günlük tedavi süreci başladığında karındaki sıvı genellikle 7–10 gün içinde vücut tarafından geri emilmeye başlar."
          ]
        },
        {
          heading: "90 Günlük Tedavi ve Evde Takip",
          paragraphs: [
            "Islak FIP tanısı konulan kedilerde düzenli doz, iyi beslenme ve sıvı takibi belirleyicidir. Tedavi süresince kedinin ateşi, solunum sayısı, karın çevresi ve günlük su/mama tüketimi not edilmelidir. İştahsızlık veya dehidrasyon varsa veteriner hekim desteğiyle serum veya yüksek sindirilebilir beslenme planı uygulanmalıdır.",
            "Diğer belirtiler ve formlar hakkında bilgi almak için Kedide FIP Belirtileri, Kuru FIP ve FIP Tedavisi sayfalarımıza göz atabilirsiniz."
          ]
        }
      ],
      relatedGuides: ["fip-symptoms", "dry-fip", "fip-diagnosis-rivalta", "fip-cat-nutrition"],
      extraLinks: [
        { label: "FIP Nedir?", routeKey: "fipNedir" },
        { label: "FIP Tedavisi", routeKey: "fipTedavisi" },
        { label: "Sık Sorulan Sorular", routeKey: "faq" }
      ]
    },
    en: {
      title: "What Is Wet FIP? Abdominal and Thoracic Fluid Accumulation",
      metaTitle: "What Is Wet FIP? Fluid Accumulation & Care | FIPGL23",
      metaDescription:
        "Learn why wet (effusive) FIP causes fluid buildup in the abdomen or chest, how Rivalta testing helps, and how the 90-day protocol works.",
      summary:
        "Understanding effusive FIP, vascular inflammation, Rivalta fluid testing, drainage decisions, and 90-day veterinary care.",
      sections: [
        {
          heading: "How Wet (Effusive) FIP Develops",
          paragraphs: [
            "Wet FIP is the effusive form of Feline Infectious Peritonitis. When mutated FIPV infects macrophages, it triggers widespread blood vessel inflammation (vasculitis), causing protein-rich yellowish fluid to leak into body cavities.",
            "This fluid most frequently accumulates in the abdomen, though some cats develop fluid around the lungs in the thoracic cavity."
          ]
        },
        {
          heading: "Recognizing Abdominal Swelling and Breathing Effort",
          paragraphs: [
            "Cats with abdominal effusion often look swollen around the belly while simultaneously losing muscle mass over the spine and hips.",
            "If fluid builds up in the chest cavity, cats may show rapid or labored breathing. Any sign of respiratory distress requires immediate veterinary evaluation."
          ]
        },
        {
          heading: "Rivalta Test and Laboratory Findings",
          paragraphs: [
            "When effusion is present, veterinarians can sample a small amount of fluid under ultrasound guidance. A positive Rivalta test combined with a low albumin-to-globulin ratio and clinical signs strongly supports an FIP diagnosis."
          ]
        },
        {
          heading: "Should Fluid Be Drained?",
          paragraphs: [
            "Chest fluid causing breathing difficulty is typically drained carefully by a veterinarian to relieve lung pressure. Abdominal fluid is usually left in place unless causing severe discomfort, as complete drainage depletes protein; once the 90-day protocol begins, abdominal fluid generally resolves gradually over 7–10 days."
          ]
        },
        {
          heading: "Monitoring During the 90-Day Protocol",
          paragraphs: [
            "Tracking temperature, respiratory rate, appetite, and body weight helps your veterinarian confirm steady clinical improvement. Explore our Cat FIP Symptoms, Dry FIP, and FIP Treatment pages for more details."
          ]
        }
      ],
      relatedGuides: ["fip-symptoms", "dry-fip", "fip-diagnosis-rivalta", "fip-cat-nutrition"],
      extraLinks: [
        { label: "What is FIP?", routeKey: "fipNedir" },
        { label: "FIP Treatment", routeKey: "fipTedavisi" },
        { label: "F.A.Q.", routeKey: "faq" }
      ]
    },
    ru: {
      title: "Влажный ФИП у кошек: скопление жидкости в животе и груди",
      metaTitle: "Влажный ФИП у кошек: выпот и лечение | FIPGL23",
      metaDescription:
        "Почему при влажном ФИП скапливается жидкость в брюшной и грудной полости, роль теста Ривальта и особенности 90-дневного наблюдения.",
      summary:
        "Механизм развития выпотной формы ФИП, тест Ривальта, правила отведения жидкости и 90-дневный курс терапии.",
      sections: [
        {
          heading: "Как развивается влажный (выпотной) ФИП",
          paragraphs: [
            "Влажный ФИП сопровождается воспалением стенок кровеносных сосудов (васкулитом), из-за чего богатая белком желтоватая жидкость просачивается в брюшную или грудную полость.",
            "Острая картина при влажной форме часто позволяет заметить проблему быстрее, чем при сухой."
          ]
        },
        {
          heading: "Вздутие живота и затрудненное дыхание",
          paragraphs: [
            "У кошки увеличивается живот, при этом спина и мышцы могут заметно худеть. Если жидкость скапливается в грудной клетке, появляется одышка — это повод для срочного визита к врачу."
          ]
        },
        {
          heading: "Тест Ривальта и лабораторная диагностика",
          paragraphs: [
            "Образец выпотной жидкости проверяют тестом Ривальта и оценивают вместе с соотношением альбумин/глобулин, общим белком и данными УЗИ."
          ]
        },
        {
          heading: "Нужно ли откачивать жидкость?",
          paragraphs: [
            "Жидкость из грудной полости при одышке откачивают для облегчения дыхания. Из брюшной полости выпот полностью не удаляют без строгих показаний; на фоне 90-дневного курса терапии жидкость обычно рассасывается в течение 7–10 дней."
          ]
        },
        {
          heading: "Наблюдение во время 90-дневного курса",
          paragraphs: [
            "Регулярный контроль веса, температуры, аппетита и дыхания помогает ветеринару отслеживать динамику. Читайте также разделы Симптомы ФИП, Сухой ФИП и Лечение ФИП."
          ]
        }
      ],
      relatedGuides: ["fip-symptoms", "dry-fip", "fip-diagnosis-rivalta", "fip-cat-nutrition"],
      extraLinks: [
        { label: "Что такое ФИП?", routeKey: "fipNedir" },
        { label: "Лечение ФИП", routeKey: "fipTedavisi" },
        { label: "Вопросы и ответы", routeKey: "faq" }
      ]
    }
  },
  {
    key: "dry-fip",
    slugs: GUIDE_SLUGS["dry-fip"],
    dateModified: "2026-12-11",
    tr: {
      title: "Kuru FIP Nedir? Kuru FIP Belirtileri ve Tanı Süreci",
      metaTitle: "Kuru FIP Nedir? Kuru FIP Belirtileri ve Tanısı | FIPGL23",
      metaDescription:
        "Kuru FIP (non-efüzyonlu form) belirtileri nelerdir? Organ granülomları, göz ve nörolojik bulgular ile tanı süreci hakkında detaylı bilgi.",
      summary:
        "Sıvı birikimi olmadan seyreden kuru FIP formunun organ, göz ve sinir sistemi belirtileri ile tanı ve takip yaklaşımları.",
      sections: [
        {
          heading: "Kuru FIP (Non-Efüzyonlu Form) Nedir?",
          paragraphs: [
            "Kuru FIP, karın veya göğüs boşluğunda belirgin sıvı birikimi olmaksızın seyreden FIP formudur. Islak formdan farklı olarak bu tabloda bağışıklık hücrelerinin damar çevresinde ve iç organlarda kümelenmesi sonucu 'granülom' adı verilen iltihabi odaklar oluşur.",
            "Dışarıdan karın şişliği görülmediği için kuru FIP vakaları başlangıçta başka kronik enfeksiyonlar, lenfoma, böbrek rahatsızlıkları veya sindirim sorunları ile karıştırılabilir. Bu nedenle dikkatli bir klinik gözlem ve kapsamlı laboratuvar değerlendirmesi gerekir."
          ]
        },
        {
          heading: "Kuru FIP Belirtileri Nelerdir?",
          paragraphs: [
            "Kuru FIP belirtileri granülomların yerleştiği organa göre şekillenir. Genel olarak tüm vakalarda dalgalı ateş, iştahsızlık, halsizlik, kilo kaybı ve büyüme geriliği ön plandadır. Karaciğer etkilendiğinde sarılık, böbrekler etkilendiğinde ise aşırı su içme ve sık idrara çıkma görülebilir.",
            "Bağırsak duvarı ve mezenterik lenf düğümleri tutulduğunda inatçı ishal, kabızlık, kusma veya karın muayenesinde ele gelen kitle hissi ortaya çıkabilir. Bazı kedilerde ıslak ve kuru formun bulguları zaman içinde birbirine geçiş gösterebilir."
          ]
        },
        {
          heading: "Göz (Oküler) ve Nörolojik Belirtiler",
          paragraphs: [
            "Kuru FIP vakalarında göz ve merkezi sinir sistemi tutulumuna ıslak forma kıyasla daha sık rastlanır. Göz tutulumunda iris renginde değişim, göz içinde bulanıklık veya kanama, göz bebeklerinin eşit olmaması (anizokori), ışığa hassasiyet ve görme kaybı görülebilir.",
            "Nörolojik formda ise yürürken yalpalama, arka bacaklarda güçsüzlük, yüksek yerlere sıçrayamama, başını sürekli bir yana eğme, kendi etrafında dönme, nöbetler ve idrar veya dışkı tutamama gibi bulgular gelişebilir. Bu belirtiler acil veteriner değerlendirmesi gerektirir."
          ]
        },
        {
          heading: "Kuru FIP Nasıl Teşhis Edilir?",
          paragraphs: [
            "Kuru FIP'te Rivalta testi yapılabilecek bir vücut sıvısı bulunmadığından tanı, birden fazla bulgunun bir araya getirilmesiyle konur. Veteriner hekim tam kan sayımında kansızlık ve lenfosit düşüklüğünü, biyokimyada yüksek total protein, yüksek globulin ve düşük albumin/globulin oranını (genellikle < 0.4 - 0.6 aralığı) inceler.",
            "Karın ultrasonunda lenf düğümlerinde büyüme veya böbrek korteksinde düzensizlik saptanabilir. Uygun vakalarda etkilenen dokulardan veya beyin-omurilik sıvısından PCR incelemesi destekleyici bilgi sunabilir."
          ]
        },
        {
          heading: "Tedavi Süresi ve Takip",
          paragraphs: [
            "Kuru FIP, özellikle göz ve sinir sistemi tutulumu varsa doz ayarlaması ve düzenli kontrol açısından ekstra özen gerektirir. Standart 90 günlük tedavi süreci veteriner hekim takibinde yürütülür ve sonlandırma kararı öncesi kan değerleri ile klinik tablo yeniden değerlendirilir.",
            "Ayrıntılar için FIP Tedavisi, FIP Tedavisi Ne Kadar Sürer ve SSS sayfalarımızı inceleyebilirsiniz."
          ]
        }
      ],
      relatedGuides: ["fip-symptoms", "wet-fip", "neurological-ocular-fip", "fip-diagnosis-rivalta"],
      extraLinks: [
        { label: "FIP Nedir?", routeKey: "fipNedir" },
        { label: "FIP Tedavisi", routeKey: "fipTedavisi" },
        { label: "Sık Sorulan Sorular", routeKey: "faq" }
      ]
    },
    en: {
      title: "What Is Dry FIP? Dry FIP Symptoms and Diagnosis",
      metaTitle: "What Is Dry FIP? Symptoms, Ocular & Neuro Signs | FIPGL23",
      metaDescription:
        "Explore dry (non-effusive) FIP symptoms in cats including granulomas, ocular changes, neurological signs, and diagnostic blood tests.",
      summary:
        "How dry FIP affects organs, eyes, and the nervous system without fluid buildup, and how veterinarians approach diagnosis.",
      sections: [
        {
          heading: "What Is Dry (Non-Effusive) FIP?",
          paragraphs: [
            "Dry FIP is the non-effusive form of Feline Infectious Peritonitis. Instead of producing noticeable fluid in the abdomen or chest, it causes clusters of inflammatory cells called granulomas in internal organs, lymph nodes, eyes, or the brain.",
            "Because abdominal swelling is absent, dry FIP can initially resemble other chronic illnesses and requires careful diagnostic evaluation."
          ]
        },
        {
          heading: "Common Organ and Systemic Signs",
          paragraphs: [
            "Persistent fever, poor appetite, weight loss, and lethargy are common across most cases. Liver involvement may cause jaundice, kidney involvement can affect thirst and urination, and intestinal lesions may trigger chronic diarrhea or vomiting."
          ]
        },
        {
          heading: "Ocular and Neurological Involvement",
          paragraphs: [
            "Eye and nervous system signs occur more frequently in dry FIP. Watch for cloudy eyes, unequal pupils, iris color shifts, wobbly walking, head tilt, seizures, or loss of litter box control."
          ]
        },
        {
          heading: "How Veterinarians Diagnose Dry FIP",
          paragraphs: [
            "Without cavity fluid for a Rivalta test, diagnosis relies on clinical signs paired with blood work (low albumin-to-globulin ratio, elevated globulins, anemia) and abdominal ultrasound showing enlarged lymph nodes or organ changes."
          ]
        },
        {
          heading: "90-Day Care and Veterinary Monitoring",
          paragraphs: [
            "Cases with ocular or neurological signs require close veterinary monitoring throughout the minimum 90-day protocol. See our FIP Treatment and Duration guides for more details."
          ]
        }
      ],
      relatedGuides: ["fip-symptoms", "wet-fip", "neurological-ocular-fip", "fip-diagnosis-rivalta"],
      extraLinks: [
        { label: "What is FIP?", routeKey: "fipNedir" },
        { label: "FIP Treatment", routeKey: "fipTedavisi" },
        { label: "F.A.Q.", routeKey: "faq" }
      ]
    },
    ru: {
      title: "Сухой ФИП у кошек: симптомы, поражение органов и диагностика",
      metaTitle: "Сухой ФИП у кошек: симптомы и диагностика | FIPGL23",
      metaDescription:
        "Признаки сухого ФИП у кошек: гранулемы внутренних органов, глазные и неврологические симптомы и методы ветеринарной диагностики.",
      summary:
        "Особенности сухой (невыпотной) формы ФИП без скопления жидкости, поражение глаз и ЦНС, диагностические критерии.",
      sections: [
        {
          heading: "Что такое сухой (невыпотной) ФИП?",
          paragraphs: [
            "При сухой форме ФИП жидкость в полостях не накапливается, но в почках, печени, лимфоузлах, глазах и нервной системе формируются воспалительные гранулемы.",
            "Из-за отсутствия увеличенного живота сухую форму сложнее заподозрить на раннем этапе."
          ]
        },
        {
          heading: "Общие и органные проявления",
          paragraphs: [
            "Отмечаются волнообразная лихорадка, снижение аппетита, потеря веса, апатия, возможны желтуха или хронические нарушения стула."
          ]
        },
        {
          heading: "Глазная и неврологическая формы",
          paragraphs: [
            "Включают помутнение глаз, изменение цвета радужки, анизокорию, шаткость походки, наклон головы и судорожные приступы."
          ]
        },
        {
          heading: "Диагностика сухого ФИП",
          paragraphs: [
            "Врач сопоставляет клинические симптомы, биохимический анализ крови (соотношение альбумин/глобулин), общий анализ и результаты УЗИ."
          ]
        },
        {
          heading: "Длительность 90-дневного наблюдения",
          paragraphs: [
            "При неврологических и глазных поражениях особенно важен регулярный контроль ветеринарного врача на протяжении минимум 90 дней."
          ]
        }
      ],
      relatedGuides: ["fip-symptoms", "wet-fip", "neurological-ocular-fip", "fip-diagnosis-rivalta"],
      extraLinks: [
        { label: "Что такое ФИП?", routeKey: "fipNedir" },
        { label: "Лечение ФИП", routeKey: "fipTedavisi" },
        { label: "Вопросы и ответы", routeKey: "faq" }
      ]
    }
  },
  {
    key: "treatment-duration",
    slugs: GUIDE_SLUGS["treatment-duration"],
    dateModified: "2026-12-11",
    tr: {
      title: "FIP Tedavisi Ne Kadar Sürer? 90 Günlük Süreç ve Takip",
      metaTitle: "FIP Tedavisi Ne Kadar Sürer? 90 Günlük Süreç | FIPGL23",
      metaDescription:
        "FIP tedavisi kaç gün sürer? Önerilen 90 günlük protokol, belirtilerin ne zaman azaldığı, doz atlanırsa ne yapılacağı ve bitiş kontrolleri.",
      summary:
        "Kedilerde FIP tedavisinin standart 90 günlük süresi, iyileşme belirtilerinin zamanlaması, nörolojik/oküler durumlar ve tedavi sonu testleri.",
      sections: [
        {
          heading: "FIP Tedavisi Kaç Gün Sürer?",
          paragraphs: [
            "Kedilerde FIP tedavisi için önerilen standart minimum süre 90 gündür. Virüsün vücuttan tamamen baskılanması ve nüks riskinin en aza indirilmesi için 90 günlük tam kürün eksiksiz tamamlanması gerekir. Daha kısa sürede tedavinin sonlandırılması önerilmez.",
            "Özellikle nörolojik tutulum, göz bulguları veya tedaviye geç yanıt veren ağır klinik tablolarda veteriner hekim değerlendirmesine bağlı olarak 90 günlük süre uzatılabilir."
          ]
        },
        {
          heading: "Belirtiler Ne Zaman Azalmaya Başlar ve Tedavi Neden Yarım Bırakılmaz?",
          paragraphs: [
            "Uygun dozda ve düzenli uygulama başladığında ateş, halsizlik ve iştahsızlık gibi genel belirtiler çoğunlukla ilk 10 gün içinde belirgin şekilde hafiflemeye başlar. Karında sıvı birikimi olan kedilerde sıvının azalması genellikle 7–10 gün içinde gözlenir.",
            "Ancak kedinin dışarıdan sağlıklı görünmesi, oyun oynamaya başlaması veya iştahının düzelmesi virüsün tamamen ortadan kalktığı anlamına gelmez. Belirtiler geçti sanılarak tedavi 90 gün dolmadan kesilirse hastalık belirtileri kısa sürede geri dönebilir."
          ]
        },
        {
          heading: "Günlük Uygulama Düzeni, Kilo Artışı ve Doz Takibi",
          paragraphs: [
            "Tedavi boyunca oral formlar sabah ve akşam 12 saat arayla, enjektabl formlar ise 24 saatte bir düzenli saatlerde uygulanır. Herhangi bir doz saati unutulursa vakit kaybetmeden verilmesi ve sonraki planlamanın veteriner hekim önerisiyle sürdürülmesi gerekir.",
            "Tedavi ilerledikçe iştahı açılan ve özellikle büyüme çağında olan kediler hızla kilo alır. Kedinin haftalık olarak tartılması kritik öneme sahiptir; çünkü artan kiloya göre dozun yetersiz kalmaması için veteriner hekimin kilo aralığını düzenli güncellemesi gerekir."
          ]
        },
        {
          heading: "90 Gün Sonunda Tedaviyi Bitirme Kriterleri",
          paragraphs: [
            "90 gün tamamlandığında tedavi doğrudan kesilmez; öncesinde veteriner hekim tarafından kapsamlı kontrol muayenesi ve kan testleri yapılır. Tam kan sayımı, total protein, albumin, globulin, albumin/globulin oranı, bilirubin ve organ fonksiyon değerlerinin normal sınırlara oturmuş olması beklenir.",
            "Varsa ultrason kontrolü ile karın veya göğüs boşluğundaki sıvının ve lenf düğümü büyümesinin tamamen gerilediği teyit edilir. Tüm bulgular stabil ve sağlıklıysa tedavi sonlandırılarak 90 günlük gözlem (takip) dönemine geçilir."
          ]
        },
        {
          heading: "Tedavi Sürecinde Dikkat Edilmesi Gereken Yasaklar",
          paragraphs: [
            "Tedavi boyunca bağışıklık uyarıcılar (lizin, beta glukan, interferon vb.) kesinlikle kullanılmaz, aşı ve kısırlaştırma gibi stres yükleyen işlemler ertelenir. Ayrıca florokinolon grubu antibiyotikler kullanılmamalıdır.",
            "Detaylı protokol listesi ve ürün formları için FIP Tedavisi, Ürünlerimiz ve Sık Sorulan Sorular sayfalarımızı ziyaret edebilirsiniz."
          ]
        }
      ],
      relatedGuides: ["fip-symptoms", "wet-fip", "dry-fip", "post-treatment-relapse"],
      extraLinks: [
        { label: "FIP Tedavisi", routeKey: "fipTedavisi" },
        { label: "Ürünlerimiz", routeKey: "products" },
        { label: "Sık Sorulan Sorular", routeKey: "faq" }
      ]
    },
    en: {
      title: "How Long Does FIP Treatment Take? The 90-Day Protocol",
      metaTitle: "How Long Does FIP Treatment Take? 90-Day Guide | FIPGL23",
      metaDescription:
        "Learn why FIP treatment lasts a minimum of 90 days, when symptoms begin improving, why weight tracking matters, and end-of-treatment checks.",
      summary:
        "Complete timeline of the 90-day FIP protocol, early symptom relief, weekly weight checks, and blood tests required before stopping.",
      sections: [
        {
          heading: "Minimum 90-Day Duration",
          paragraphs: [
            "The standard recommended FIP treatment duration is at least 90 days. Completing the full 90-day course is essential to suppress viral replication and minimize the risk of relapse.",
            "In neurological, ocular, or slow-responding cases, a veterinarian may advise extending the duration beyond 90 days."
          ]
        },
        {
          heading: "When Symptoms Improve and Why Not to Stop Early",
          paragraphs: [
            "Clinical signs such as fever and lethargy often improve within the first 10 days, and abdominal fluid generally starts receding within 7–10 days.",
            "Even when a cat appears completely healthy mid-course, stopping before 90 days can allow the virus to rebound."
          ]
        },
        {
          heading: "Consistent Schedule and Weekly Weight Checks",
          paragraphs: [
            "Oral forms are administered every 12 hours and injectable forms every 24 hours. Because recovering cats and growing kittens gain weight quickly, weekly weighing ensures dosing remains aligned with their current body weight."
          ]
        },
        {
          heading: "End-of-Treatment Blood Work and Observation",
          paragraphs: [
            "Before ending treatment after 90 days, veterinarians evaluate blood counts, albumin/globulin ratios, organ markers, and ultrasound findings before transitioning the cat to a 90-day post-treatment observation period."
          ]
        },
        {
          heading: "Key Precautions During the 90 Days",
          paragraphs: [
            "Avoid immune boosters, routine vaccinations, neutering, and fluoroquinolone antibiotics during treatment. Review our FIP Treatment and FAQ pages for full details."
          ]
        }
      ],
      relatedGuides: ["fip-symptoms", "wet-fip", "dry-fip", "post-treatment-relapse"],
      extraLinks: [
        { label: "FIP Treatment", routeKey: "fipTedavisi" },
        { label: "Products", routeKey: "products" },
        { label: "F.A.Q.", routeKey: "faq" }
      ]
    },
    ru: {
      title: "Сколько длится лечение ФИП? 90-дневный курс и контроль",
      metaTitle: "Сколько длится лечение ФИП? 90 дней | FIPGL23",
      metaDescription:
        "Почему стандартный курс лечения ФИП у кошек длится не менее 90 дней, когда уходят симптомы, контроль веса и анализы перед завершением.",
      summary:
        "Полный разбор 90-дневного протокола при ФИП, динамики улучшений, взвешивания и критериев окончания терапии.",
      sections: [
        {
          heading: "Минимальная продолжительность — 90 дней",
          paragraphs: [
            "Стандартный курс составляет минимум 90 дней. При неврологической или глазной форме длительность может быть увеличена по решению ветеринарного врача."
          ]
        },
        {
          heading: "Когда исчезают симптомы и почему нельзя прерывать курс",
          paragraphs: [
            "Температура и вялость часто уменьшаются уже через 10 дней, но досрочное прекращение терапии до истечения 90 дней повышает риск рецидива."
          ]
        },
        {
          heading: "Регулярность приема и контроль веса",
          paragraphs: [
            "Важно соблюдать точный интервал введения и еженедельно взвешивать кошку, так как при наборе веса дозировка должна соответствовать текущей массе тела."
          ]
        },
        {
          heading: "Контрольные анализы через 90 дней",
          paragraphs: [
            "Завершение терапии возможно только после оценки клинического состояния, общего и биохимического анализов крови и УЗИ ветеринарным врачом."
          ]
        },
        {
          heading: "Ограничения в период лечения",
          paragraphs: [
            "Во время курса запрещены иммуностимуляторы, вакцинация, стерилизация и антибиотики фторхинолонового ряда."
          ]
        }
      ],
      relatedGuides: ["fip-symptoms", "wet-fip", "dry-fip", "post-treatment-relapse"],
      extraLinks: [
        { label: "Лечение ФИП", routeKey: "fipTedavisi" },
        { label: "Продукты", routeKey: "products" },
        { label: "Вопросы и ответы", routeKey: "faq" }
      ]
    }
  }
];

export const GUIDES_DATA = [
  ...PRIORITY1_GUIDES.map((g) => ({ priority: 1, isStory: false, ...g })),
  ...PRIORITY2_GUIDES,
  ...PRIORITY3_GUIDES,
];

export function getAllGuides(lang = "tr") {
  const safeLang = LOCALES.includes(lang) ? lang : "tr";
  return GUIDES_DATA.map((item) => ({
    key: item.key,
    priority: item.priority || 1,
    isStory: Boolean(item.isStory),
    slug: item.slugs[safeLang] || item.slugs.tr,
    slugs: item.slugs,
    dateModified: item.dateModified,
    href: getLocalizedPath("guides", safeLang, item.slugs[safeLang] || item.slugs.tr),
    ...(item[safeLang] || item.tr),
  }));
}

export function getGuideBySlug(slug, lang = "tr") {
  const safeLang = LOCALES.includes(lang) ? lang : "tr";
  const found = GUIDES_DATA.find((item) => Object.values(item.slugs).includes(slug));
  if (!found) return null;

  return {
    key: found.key,
    priority: found.priority || 1,
    isStory: Boolean(found.isStory),
    slug: found.slugs[safeLang] || found.slugs.tr,
    slugs: found.slugs,
    dateModified: found.dateModified,
    href: getLocalizedPath("guides", safeLang, found.slugs[safeLang] || found.slugs.tr),
    ...(found[safeLang] || found.tr),
  };
}
