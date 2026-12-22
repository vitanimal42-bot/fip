import JsonLd from "@/components/JsonLd";
import MedicalTrustBox from "@/components/MedicalTrustBox";
import { getDictionary } from "@/i18n/get-dictionary";
import { getFullUrl } from "@/lib/routes";
import { buildMetadata, SEO_COPY } from "@/lib/seo";
import {
  getBreadcrumbSchema,
  getMedicalWebPageSchema,
  SCIENTIFIC_REFERENCES,
} from "@/lib/schema";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return buildMetadata({ lang, routeKey: "fipTedavisi" });
}

export default async function TreatmentPage({ params }) {
  const { lang } = await params;
  const safeLang = ["tr", "en", "ru"].includes(lang) ? lang : "tr";
  const dict = await getDictionary(safeLang);
  const seo = SEO_COPY[safeLang].fipTedavisi;
  const ucDavisUrl = SCIENTIFIC_REFERENCES[0].url;

  const t = {
    tr: {
      title: "FIP Hastalığı (Feline Infectious Peritonitis) Tedavisi",
      shortAnswerTitle: "Kedide FIP tedavisi nasıl yapılır?",
      shortAnswerBefore:
        "FIP tedavisi, veteriner hekim takibinde, kedinin kilosuna göre belirlenen dozun her gün düzenli verilmesiyle yapılır. ",
      shortAnswerBold: "FIPGL23 protokolü 90 gündür.",
      shortAnswerAfter:
        " Belirtiler 10. günden itibaren azalabilir, ancak tedavi 90 gün dolmadan kesilmemelidir. Kısa veya eksik tedavi protokole uygun değildir.",
      protocolTitle: "Genel Protokol",
      symptomaticTitle: "Semptomatik Tedavi",
      nutritionTitle: "FIP HASTASI KEDİMİ NASIL BESLEMELİYİM?",
      sourceLinkLabel: "Kaynak: UC Davis klinik çalışmaları",
      protocol: [
        "Erken teşhiste tedavi başarı ve sağ kalım %85-90 arasındadır.",
        "Teşhis ve tedavi süreci geciktikçe sağ kalım oranı düşer.",
        "Önerilen tedavi süresi 90 gündür. Bazı vakalarda bu sürenin uzatılmasına karar verilebilir.",
        "Tedavide 90 gün boyunca sabah ve akşam 12 saat arayla kedinin kilosuna göre oral yolla FIPGL23 verilir.",
        "Saati unutmanız yada atlamanız halinde derhal veriniz.",
        "Semptomlar 10 günden itibaren, ortadan kalkmaya başlar. Kedinin iyileştiği sanılarak tedavi kesilirse belirtiler geri gelir",
        "Virüsün yok edilmesine yetecek süre boyunca (en az 90 gün) ve kedinin kilosuna göre yeterli dozda FIPGL23 kullanılmalıdır.",
        "Tedavi süresince kedi diğer kedilerden izole edilmelidir.",
        "Tedavi süresince kedi güvenli bir alanda yada kafeste tutulmalıdır. Serbest haldeki kedilere düzenli olarak aynı saatte tedavi uygulamak mümkün değildir.",
        "Tedavi süresince antibiyotik kullanılabilir. Yasaklı antibiyotikler, Baytril başta olmak üzere florokinolon grubu antibiyotiklerdir.",
        "Tedavi süresince iç ve dış parazit uygulaması yapılabilir sakınca yoktur.",
        "Tedavi süresince kısırlaştırma yapılmamalıdır.",
        "Tedavi süresince aşı yapılmamalıdır.",
        "Tedavi süresince bağışıklık güçlendiriciler kesilmelidir.",
        "Tedavi süresince iyi bakım ve beslenme çok önemlidir.",
      ],
      symptomatic1: [
        "Tedavi sürecinde ve tedavi sonrasında en az 1 yıl aşı yapılmamalıdır",
        "İç ve dış anti parazit uygulamasında sakınca yoktur ve yapılmadıysa gereklidir",
        "Nefes darlığını önlemek için göğüsteki sıvı boşaltılmalı, karındaki sıvı ise gerekmedikçe boşaltılmamalıdır. Diüretik desteği ile karındaki sıvı 7-10 gün içinde kaybolacaktır.",
        "Üst solunum yolu, idrar yolları, ve diğer ikincil enfeksiyonlar varsa mutlaka antibiyotik kullanılmalıdır. Zitromax (Azitromisin, Sef (Sefaleksin), Clavamox, Augmentin (Amoksisilin/Klavulanik asit), Convenia (Sefovesin), Clindan, Clindamed, Clindamax,ZydaClin (Klindamisin) kullanılabilir.",
        "Kullanılmayacak antibiyotikler: Baytril (Enrofloksasin), Marbofloksasin (Zeniquin), Orbax (Orbifloksasin), Veraflox (Pradofloxacin) gibi florokinolon grubu antibiyotikler.",
        "Tedavi süresince bağışıklık güçlendirici etkiye sahip olan lizin, beta glukan, interferon vb. kesinlikle verilmemelidir.",
      ],
      symptomatic2: [
        "Özellikle yaş formda bağışıklığın inflamasyon tepkisini azaltmak ve kontrol etmek için kortizon kullanılabilir. Ancak kortizon kullanımı bağışıklığı baskılayacağından ikincil enfeksiyonlar gelişebilir (bakteri, mantar vb).",
        "Kan ve biyokimya değerlerine göre tedavi sürecinde karaciğer, böbrek, vitamin ve mineral desteği mutlaka verilmelidir.",
        "Sinirsel ataklar mutlaka kontrol edilmelidir. Kontrol edilemeyen ataklarda acil müdahale için hemen kliniğe gidilmelidir.",
        "Kedi su içmesine rağmen 1 günden fazla idrar yapmadıysa yada yemek yemesine rağmen 2 günden fazla dışkı yapmadıysa mutlaka kliniğe gidilmelidir.",
        "Kedi su içmiyor yada sıvı almıyorsa mutlaka serum desteği almalıdır.",
        "Sürekli ishal, kabızlık, kusma, ateş varsa kliniğe gidilmelidir.",
      ],
      nutrition: [
        {
          heading: "İştahsızlık ve Enerji Kaybını Önleme",
          img: "/images/beslenme-istahsizlik.webp",
          alt: "FIP hastası kedilerde iştahsızlık ve düzenli beslenme desteği",
          text: "Kediler hastalandıklarında yemek yemeyi bırakırlar. Yemek yemeyi bıraktıklarında kendilerini daha kötü hissederler ve yemek yeme ihtimalleri daha da azalır. Bu, bir kedinin iyileşmesi için derhal durdurulması gereken bir kısır döngüdür. Yemek yemesi, ihtiyacı olan enerjiyi alması için şarttır. Yemek yemeyen kedide anemi ve karaciğer yetmezliği gelişir.",
        },
        {
          heading: "Su Tüketimi ve Dehidrasyon Riski",
          img: "/images/beslenme-su-destegi.webp",
          alt: "Susuz kalan FIP hastası kedilerde enjektörle su desteği",
          text: "Kediler yemek yemeden biraz daha uzun süre kalabilirler, ancak su hayatta kalmak için çok önemlidir. Su içemeyen her kedi hızla kötüleşir. Su içmeyi reddeden kedilere ağızdan enjektör ile dikkatli şekilde su verilmesi gerekebilir. Su içmeyen, susuz kalan kedide böbrek yetmezliği gelişir, kan dolaşımı bozulur ve kalp krizi olur.",
        },
        {
          heading: "Aşırı Susuzlukta Veteriner Serum Desteği",
          img: "/images/beslenme-serum-destegi.webp",
          alt: "Veteriner kliniğinde yavaş hızda serum sıvı desteği uygulaması",
          text: "Kedinin su içmeyi reddettiği ve aşırı susuz kaldığı durumlarda, veterinerde serum almaya ihtiyaç duyabilir. Serum yavaş hızda verilmelidir.",
        },
        {
          heading: "İştahsız Kediler İçin Beslenme Yaklaşımı",
          img: "/images/beslenme-onemli-not.webp",
          alt: "FIP tedavisi sürecinde iştahsız kediler için beslenme uyarısı",
          text: "Hasta kediler için doğru mamayı bulmak çoğu zaman zordur. FIPGL23 ürünlerini alırken kedinizi aynı zamanda güçlü tutmak için yemek yemesinin çok önemli olduğu unutulmamalıdır. Ancak iştahı olmayan kediniz için mamayı çekici ve karşı konulamaz hale getirmek için bazı hilelere başvurmanız gerekebilir. Aksi takdirde, sunulan yiyeceğe burun kıvırabilirler.",
        },
        {
          heading: "Sindirimi Kolay ve Sık Öğün Planlaması",
          img: "/images/beslenme-onemli-not.webp",
          alt: "Yüksek sindirilebilir püre kıvamlı sık öğün hatırlatması",
          text: "Kedinizi lezzetli, yüksek enerjili, yüksek oranda sindirilebilir püre, çorba gibi sıvı kıvama getirilmiş proteinden oluşan küçük, sık öğünler yemeye teşvik edin. Böbrek yetmezliği riski bulunan kedilerde proteini yüksek besinlerin verilmesinin sakıncalı olduğu unutulmamalıdır.",
        },
        {
          heading: "Kuru Mama Öğütme ve Et Suyu ile Hazırlık",
          img: "/images/beslenme-onemli-not.webp",
          alt: "Lizin ve beta glukan içermeyen uygun mama hazırlığı uyarısı",
          text: "Kedinize mutlu olması için hazır yaş mama verebilirsiniz ancak yaş mamalar lezzetli olsa da çok yüksek besin değerlerine sahip değildir. Kediniz kuru mama yemek istemiyorsa yada iştahsız ise içeriği uygun bir kuru mamayı öğütüp toz haline getirip et suyu ile sulandırarak az az sık sık yedirebilirsiniz. Büyük miktarda yiyeceği bir kerede bırakmaktansa, sık aralıklarla az miktarda yiyecek vermek en iyisidir. Yiyecekleri vücut sıcaklığına ısıtmak genellikle onu daha çekici hale getirir. Bazı hasta kediler elle beslenerek daha fazla yemeye teşvik edilebilir.",
        },
        {
          heading: "Ev Yapımı Baharatsız Kemik Suyu",
          img: "/images/beslenme-kemik-suyu.webp",
          alt: "FIP'li kediler için baharatsız ve besleyici kemik suyu",
          text: "Hasta kediniz için bir tencere kemik suyu yapabilirsiniz. Baharatsız kemik suyu lezzetli, besleyici ve protein açısından yüksektir. Herhangi bir et protein kaynağı olarak işe yarayacaktır. Yalayabilecekleri küçük et suyu paketleri de cazip gelebilir.",
        },
        {
          heading: "Baharatsız Pişmiş Et ve Sakatat",
          img: "/images/beslenme-pisirilmis-et.webp",
          alt: "Baharat eklenmeden haşlanmış tavuk veya kırmızı et parçaları",
          text: "Kedinizi, baharat eklenmeden pişirilmiş etle besleyebilirsiniz. Kümes hayvanları, sığır eti veya kuzu eti deneyebilirsiniz. Eti küçük parçalar halinde kesip ve içine seviyorsa birkaç havuç veya bezelye ekleyin. Pişmiş tavuk veya hindi sakatatları da kedilere verilebilir.",
        },
        {
          heading: "Haşlanmış Beyaz Balık ve Omega Desteği",
          img: "/images/beslenme-pisirilmis-balik.webp",
          alt: "Haşlanmış beyaz balık ile omega-3 ve omega-6 desteği",
          text: "Sade pişmiş balık da deneyebilirsiniz. Sardalya, Mezgit gibi bazı beyaz balıkları haşlayabilirsiniz. Bazen konserve ton balığı veya sardalye hasta bir kediyi de cezbedebilir. Omega 3 ve 6 gereklidir.",
        },
        {
          heading: "Haşlanmış Yumurta ile Aminoasit Desteği",
          img: "/images/beslenme-haslanmis-yumurta.webp",
          alt: "Kediler için iyi pişmiş haşlanmış yumurta protein kaynağı",
          text: "Haşlanmış yumurta da iyi bir protein ve besin kaynağı olarak verilebilir. Yumurta kedinizin esansiyel aminoasit ihtiyacını karşılar. Yumurta piştiğinde besin değeri artar. Çiğ yumurta tercih edilmemelidir.",
        },
        {
          heading: "Kefir ve Yoğurt ile Probiyotik Desteği",
          img: "/images/beslenme-kefir-yogurt-tr.webp",
          alt: "Sindirim düzenleyici kefir ve yoğurt probiyotik desteği",
          text: "Kefir ve yoğurt probiyotik desteği sağlar, sindirimi düzenlemeye yardımcı olur.",
        },
      ],
    },
    en: {
      title: "FIP Disease (Feline Infectious Peritonitis) Treatment",
      shortAnswerTitle: "How is FIP treated in cats?",
      shortAnswerBefore:
        "FIP treatment is carried out under veterinary supervision by administering a weight-adjusted dose regularly every day. ",
      shortAnswerBold: "The FIPGL23 protocol is 90 days.",
      shortAnswerAfter:
        " Symptoms may begin to subside from day 10 onwards, but treatment must not be stopped before 90 days are completed. Shorter or incomplete treatment does not comply with the protocol.",
      protocolTitle: "General Protocol",
      symptomaticTitle: "Symptomatic Treatment",
      nutritionTitle: "HOW SHOULD I FEED MY CAT WITH FIP?",
      sourceLinkLabel: "Source: UC Davis clinical studies",
      protocol: [
        "In early diagnosis, the treatment success and survival rate is between 85-90%.",
        "The survival rate decreases as the diagnosis and treatment process is delayed.",
        "The recommended treatment period is 90 days. In some cases, it may be decided to extend this period.",
        "In treatment, FIPGL23 is given orally for 90 days, every 12 hours (morning and evening) according to the cat's weight.",
        "If you forget or skip the dose, give it immediately.",
        "Symptoms start to disappear from 10 days onwards. If treatment is stopped assuming the cat has recovered, symptoms will return.",
        "FIPGL23 should be used for a sufficient period of time to eliminate the virus (at least 90 days) and in adequate doses according to the cat's weight.",
        "The cat should be isolated from other cats during treatment.",
        "The cat should be kept in a safe area or in a cage during treatment. It is not possible to apply treatment regularly at the same time to free-roaming cats.",
        "Antibiotics can be used during treatment. Prohibited antibiotics are fluoroquinolone group antibiotics, primarily Baytril.",
        "Internal and external parasite applications can be made during treatment; there is no harm.",
        "Neutering should not be performed during treatment.",
        "Vaccination should not be performed during treatment.",
        "Immune boosters should be discontinued during treatment.",
        "Good care and nutrition are very important during treatment.",
      ],
      symptomatic1: [
        "No vaccination should be done for at least 1 year during and after the treatment process.",
        "There is no harm in internal and external anti-parasite application and it is necessary if not already done.",
        "To prevent shortness of breath, the fluid in the chest should be drained, while the fluid in the abdomen should not be drained unless necessary. With diuretic support, abdominal fluid will disappear within 7-10 days.",
        "If there are upper respiratory tract, urinary tract, and other secondary infections, antibiotics must be used (Zitromax, Sef, Clavamox, Augmentin, Convenia, Clindan, etc.).",
        "Antibiotics not to be used: Fluoroquinolone group antibiotics such as Baytril, Zeniquin, Orbax, Veraflox.",
        "Immune boosters such as lysine, beta glucan, interferon, etc., should definitely not be given during treatment.",
      ],
      symptomatic2: [
        "Cortisone can be used to reduce and control the immune inflammation response, especially in the wet form. However, since its use will suppress immunity, secondary infections may develop.",
        "Liver, kidney, vitamin, and mineral support must be given during the treatment process according to blood and biochemistry values.",
        "Neurological attacks must be controlled. In case of uncontrollable attacks, go to the clinic immediately.",
        "If the cat has not urinated for more than 1 day despite drinking water, or has not defecated for more than 2 days despite eating, go to the clinic.",
        "If the cat does not drink water or take fluids, it must receive IV fluid support.",
        "If there is constant diarrhea, constipation, vomiting, or fever, go to the clinic.",
      ],
      nutrition: [
        {
          heading: "Preventing Appetite Loss and Energy Deficit",
          img: "/images/beslenme-istahsizlik.webp",
          alt: "Encouraging food intake in cats with FIP to prevent liver complications",
          text: "Cats stop eating when they get sick. This is a vicious cycle that must be stopped immediately. Eating is essential for taking the energy they need. Anemia and liver failure develop in cats that do not eat.",
        },
        {
          heading: "Hydration and Preventing Dehydration",
          img: "/images/beslenme-su-destegi.webp",
          alt: "Careful syringe hydration support for cats refusing water",
          text: "Water is crucial for survival. Every cat that cannot drink water deteriorates rapidly. Kidney failure develops in cats that do not drink water and become dehydrated.",
        },
        {
          heading: "Veterinary IV Fluid Support",
          img: "/images/beslenme-serum-destegi.webp",
          alt: "Slow intravenous fluid therapy at a veterinary clinic",
          text: "In cases where the cat refuses to drink water, they may need IV fluids at the vet. The fluid should be given at a slow rate.",
        },
        {
          heading: "Making Meals Appealing for Sick Cats",
          img: "/images/beslenme-onemli-not.webp",
          alt: "Important feeding reminder during FIPGL23 care",
          text: "It should not be forgotten that eating is very important to keep your cat strong while taking FIPGL23 products. You may need to resort to some tricks to make the food attractive.",
        },
        {
          heading: "Small, Frequent, Easily Digestible Meals",
          img: "/images/beslenme-onemli-not.webp",
          alt: "Note on small frequent pureed high-energy meals",
          text: "Encourage your cat to eat small, frequent meals of protein made into a liquid consistency like puree or soup.",
        },
        {
          heading: "Preparing Ground Dry Food with Broth",
          img: "/images/beslenme-onemli-not.webp",
          alt: "Reminder to avoid lysine or beta-glucan additives in cat food",
          text: "You can give ready-made wet food to make your cat happy, although wet food is tasty it does not have very high nutritional value. If your cat does not want to eat dry food or has a poor appetite, you can grind a suitable dry food into powder, mix it with broth, and feed small amounts frequently.",
        },
        {
          heading: "Unseasoned Homemade Bone Broth",
          img: "/images/beslenme-kemik-suyu.webp",
          alt: "Nutritious unseasoned bone broth for feline recovery",
          text: "Unseasoned bone broth is tasty, nutritious, and high in protein. Any meat protein source will work.",
        },
        {
          heading: "Plain Cooked Meat",
          img: "/images/beslenme-pisirilmis-et.webp",
          alt: "Small pieces of plain cooked poultry, beef, or lamb",
          text: "You can feed your cat with meat (poultry, beef, lamb) cooked without adding spices. Cut into small pieces.",
        },
        {
          heading: "Boiled White Fish and Omega Fatty Acids",
          img: "/images/beslenme-pisirilmis-balik.webp",
          alt: "Plain cooked white fish providing omega-3 and omega-6 support",
          text: "Plain cooked fish (Sardines, Haddock) can attract a sick cat. Omega 3 and 6 are necessary.",
        },
        {
          heading: "Boiled Eggs for Essential Amino Acids",
          img: "/images/beslenme-haslanmis-yumurta.webp",
          alt: "Cooked boiled egg as a protein and amino acid source",
          text: "Boiled eggs are a good source of protein and essential amino acids. Nutritional value increases when cooked.",
        },
        {
          heading: "Kefir and Yogurt for Probiotic Support",
          img: "/images/beslenme-kefir-yogurt-tr.webp",
          alt: "Kefir and yogurt probiotic support for digestive balance",
          text: "Kefir and yogurt provide probiotic support and help regulate digestion.",
        },
      ],
    },
    ru: {
      title: "Лечение болезни ФИП (инфекционный перитонит кошек)",
      shortAnswerTitle: "Как проводится лечение ФИП у кошек?",
      shortAnswerBefore:
        "Лечение ФИП проводится под наблюдением ветеринарного врача путем ежедневного регулярного введения дозы, рассчитанной по весу кошки. ",
      shortAnswerBold: "Протокол FIPGL23 составляет 90 дней.",
      shortAnswerAfter:
        " Симптомы могут начать уменьшаться с 10-го дня, однако прерывать лечение до истечения 90 дней нельзя. Сокращенный или неполный курс не соответствует протоколу.",
      protocolTitle: "Общий протокол",
      symptomaticTitle: "Симптоматическое лечение",
      nutritionTitle: "КАК Я ДОЛЖЕН КОРМИТЬ СВОЮ КОШКУ С ФИП?",
      sourceLinkLabel: "Источник: клинические исследования UC Davis",
      protocol: [
        "При ранней диагностике выживаемость и успех лечения составляют 85-90%.",
        "Выживаемость снижается при задержке диагностики и начала лечения.",
        "Рекомендуемый период лечения — 90 дней. В ряде случаев он может быть продлен.",
        "Препарат FIPGL23 вводится перорально в течение 90 дней, каждые 12 часов согласно весу кошки.",
        "Если вы пропустили прием, дайте дозу немедленно.",
        "Симптомы начинают исчезать с 10-го дня. Не прекращайте лечение раньше времени.",
        "FIPGL23 следует использовать не менее 90 дней для полного уничтожения вируса.",
        "Кошка должна быть изолирована от других кошек во время лечения.",
        "Кошка должна находиться в безопасном месте или клетке во время лечения.",
        "Антибиотики можно использовать во время лечения. Запрещены антибиотики группы фторхинолонов, прежде всего Байтрил.",
        "Обработку от паразитов можно проводить во время лечения.",
        "Стерилизацию/кастрацию не следует проводить во время лечения.",
        "Вакцинацию не следует проводить во время лечения.",
        "Иммуностимуляторы следует прекратить во время лечения.",
        "Хороший уход и питание очень важны во время лечения.",
      ],
      symptomatic1: [
        "Вакцинация не должна проводиться в течение как минимум 1 года после начала лечения.",
        "Антипаразитарная обработка разрешена и необходима, если она не проводилась.",
        "Жидкость в грудной полости следует дренировать при одышке; в животе — только при необходимости.",
        "При наличии вторичных инфекций обязательны антибиотики (Zitromax, Clavamox и др.).",
        "Нельзя использовать: фторхинолоны (Байтрил и др.).",
        "Ни в коем случае не давать лизин, бета-глюкан, интерферон и т.д. во время лечения.",
      ],
      symptomatic2: [
        "Кортизон можно использовать для контроля воспаления, особенно при влажной форме.",
        "Необходима поддержка печени, почек, витамины и минералы согласно анализам.",
        "Неврологические приступы должны быть под контролем. При приступах срочно в клинику.",
        "Если кошка не мочится более 1 дня или нет кала более 2 дней — срочно в клинику.",
        "Если кошка не пьет, ей необходима инфузионная терапия (серум).",
        "При постоянной диарее, рвоте или температуре обращайтесь в клинику.",
      ],
      nutrition: [
        {
          heading: "Профилактика отказа от еды",
          img: "/images/beslenme-istahsizlik.webp",
          alt: "Поддержка аппетита у кошек с ФИП",
          text: "Кошки перестают есть, когда болеют. Это порочный круг, который нужно разорвать. Питание необходимо для получения энергии.",
        },
        {
          heading: "Контроль потребления воды",
          img: "/images/beslenme-su-destegi.webp",
          alt: "Осторожное допаивание кошки при отказе от воды",
          text: "Вода критически важна для жизни. Если кошка не пьет, ее состояние быстро ухудшается.",
        },
        {
          heading: "Капельницы при обезвоживании",
          img: "/images/beslenme-serum-destegi.webp",
          alt: "Медленная инфузионная терапия в ветеринарной клинике",
          text: "При отказе от воды может потребоваться капельница в клинике. Вводить жидкость нужно медленно.",
        },
        {
          heading: "Стимуляция аппетита в период терапии",
          img: "/images/beslenme-onemli-not.webp",
          alt: "Важное напоминание о регулярном питании при курсе FIPGL23",
          text: "Важно, чтобы кошка ела, чтобы оставаться сильной. Используйте хитрости, чтобы еда была привлекательной.",
        },
        {
          heading: "Частое питание небольшими порциями",
          img: "/images/beslenme-onemli-not.webp",
          alt: "Рекомендация по пюрированной высокобелковой пище",
          text: "Поощряйте кошку есть небольшими порциями высокобелковую пищу (пюре, супы).",
        },
        {
          heading: "Измельченный корм с бульоном",
          img: "/images/beslenme-onemli-not.webp",
          alt: "Совет по приготовлению питательной смеси без лизина",
          text: "Вы можете давать кошке готовый влажный корм, чтобы порадовать ее, но хотя он и вкусный, он не обладает очень высокой питательной ценностью. Если кошка отказывается от сухого корма или у нее нет аппетита, можно измельчить подходящий сухой корм в порошок, смешать с бульоном и кормить небольшими порциями часто.",
        },
        {
          heading: "Несоленый костный бульон",
          img: "/images/beslenme-kemik-suyu.webp",
          alt: "Питательный несоленый костный бульон для кошки",
          text: "Несоленый костный бульон очень питателен. Любой источник мясного белка подойдет.",
        },
        {
          heading: "Отварное мясо без специй",
          img: "/images/beslenme-pisirilmis-et.webp",
          alt: "Мелкие кусочки отварного мяса без приправ",
          text: "Можно давать мясо (птица, говядина), приготовленное без специй, мелкими кусочками.",
        },
        {
          heading: "Отварная рыба и Омега-3/6",
          img: "/images/beslenme-pisirilmis-balik.webp",
          alt: "Отварная белая рыба как источник омега-кислот",
          text: "Вареная морская рыба может привлечь кошку. Омега 3 и 6 необходимы.",
        },
        {
          heading: "Вареные яйца",
          img: "/images/beslenme-haslanmis-yumurta.webp",
          alt: "Вареное яйцо для восполнения аминокислот",
          text: "Вареные яйца — отличный источник белка и аминокислот. Сырые яйца не рекомендуются.",
        },
        {
          heading: "Кефир и йогурт для пищеварения",
          img: "/images/beslenme-kefir-yogurt-ru.webp",
          alt: "Пробиотическая поддержка пищеварения кефиром и йогуртом",
          text: "Кефир и йогурт обеспечивают пробиотическую поддержку и помогают пищеварению.",
        },
      ],
    },
  }[safeLang];

  const breadcrumbs = [
    { name: dict.nav.home, url: getFullUrl("home", safeLang) },
    { name: dict.nav.treatment, url: getFullUrl("fipTedavisi", safeLang) },
  ];

  return (
    <div className="treatment-page" style={{ background: "white", paddingBottom: "100px" }}>
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <JsonLd
        data={getMedicalWebPageSchema({
          title: seo.title,
          description: seo.description,
          url: getFullUrl("fipTedavisi", safeLang),
          lang: safeLang,
          dateModified: "2026-12-22",
        })}
      />

      {/* Hero / Header */}
      <section style={{ backgroundColor: "#f8fafc", padding: "100px 0 60px", borderBottom: "1px solid #edf2f7" }}>
        <div className="container" style={{ maxWidth: "1000px" }}>
          <h1 className="headline headline--md" style={{ color: "#3498db", textAlign: "center" }}>
            {t.title}
          </h1>
        </div>
      </section>

      {/* Section 1: Genel Protokol */}
      <section className="section" style={{ padding: "60px 0" }}>
        <div className="container" style={{ maxWidth: "900px" }}>
          <div
            style={{
              backgroundColor: "#f0f7fd",
              borderLeft: "4px solid #3498db",
              borderRadius: "8px",
              padding: "24px",
              marginBottom: "48px",
            }}
          >
            <h2
              className="headline headline--sm"
              style={{ color: "#2c3e50", margin: "0 0 12px" }}
            >
              {t.shortAnswerTitle}
            </h2>
            <p style={{ color: "#334155", lineHeight: "1.75", fontSize: "1.05rem", margin: 0 }}>
              {t.shortAnswerBefore}
              <strong>{t.shortAnswerBold}</strong>
              {t.shortAnswerAfter}
            </p>
          </div>

          <h2 className="headline headline--sm" style={{ color: "#2c3e50", marginBottom: "40px", textAlign: "center" }}>
            {t.protocolTitle}
          </h2>
          <ul className="stack" style={{ listStyle: "none", padding: 0, gap: "16px" }}>
            {t.protocol.map((text, i) => (
              <li key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                <svg width="20" height="20" viewBox="0 0 512 512" style={{ color: "#3498db", marginTop: "4px", flexShrink: 0 }} aria-hidden="true">
                  <path fill="currentColor" d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z"></path>
                </svg>
                <span style={{ fontSize: "1.05rem", color: "#4a5568" }}>
                  {text}
                  {i === 0 && (
                    <>
                      {" "}
                      (
                      <a
                        href={ucDavisUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "#1d4ed8", textDecoration: "underline", fontSize: "0.95rem" }}
                      >
                        {t.sourceLinkLabel}
                      </a>
                      )
                    </>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 2: Semptomatik Tedavi */}
      <section style={{ backgroundColor: "#f1f5f9", padding: "60px 0" }}>
        <div className="container" style={{ maxWidth: "1000px" }}>
          <h2 className="headline headline--sm" style={{ color: "#2c3e50", marginBottom: "40px", textAlign: "center" }}>
            {t.symptomaticTitle}
          </h2>
          <div className="grid-2" style={{ gap: "40px" }}>
            <ul className="stack" style={{ listStyle: "none", padding: 0, gap: "16px" }}>
              {t.symptomatic1.map((text, i) => (
                <li key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                  <svg width="20" height="20" viewBox="0 0 512 512" style={{ color: "#3498db", marginTop: "4px", flexShrink: 0 }} aria-hidden="true">
                    <path fill="currentColor" d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z"></path>
                  </svg>
                  <span style={{ fontSize: "1rem", color: "#4a5568" }}>{text}</span>
                </li>
              ))}
            </ul>
            <ul className="stack" style={{ listStyle: "none", padding: 0, gap: "16px" }}>
              {t.symptomatic2.map((text, i) => (
                <li key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                  <svg width="20" height="20" viewBox="0 0 512 512" style={{ color: "#3498db", marginTop: "4px", flexShrink: 0 }} aria-hidden="true">
                    <path fill="currentColor" d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z"></path>
                  </svg>
                  <span style={{ fontSize: "1rem", color: "#4a5568" }}>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 4: Beslenme */}
      <section className="section">
        <div className="container" style={{ maxWidth: "1000px" }}>
          <h2 className="headline headline--sm" style={{ color: "#2c3e50", marginBottom: "48px", textAlign: "center" }}>
            {t.nutritionTitle}
          </h2>

          <div className="stack" style={{ gap: "40px" }}>
            {t.nutrition.map((item, i) => (
              <div key={i} style={{ display: "flex", gap: "28px", alignItems: "flex-start", flexWrap: "wrap" }}>
                <img
                  src={item.img}
                  alt={item.alt}
                  loading="lazy"
                  style={{ width: "160px", borderRadius: "12px", flexShrink: 0, border: "1px solid #edf2f7" }}
                />
                <div style={{ flex: "1 1 280px" }}>
                  <h3 style={{ fontSize: "1.15rem", color: "#2c3e50", margin: "0 0 8px" }}>
                    {item.heading}
                  </h3>
                  <p style={{ color: "#4a5568", lineHeight: "1.7", fontSize: "1rem", margin: 0 }}>
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <MedicalTrustBox lang={safeLang} dateModified="2026-12-22" />
        </div>
      </section>
    </div>
  );
}
