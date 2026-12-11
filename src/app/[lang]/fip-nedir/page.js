import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import MedicalTrustBox from "@/components/MedicalTrustBox";
import { getDictionary } from "@/i18n/get-dictionary";
import { getFullUrl, getLocalizedPath, GUIDE_SLUGS } from "@/lib/routes";
import { buildMetadata, SEO_COPY } from "@/lib/seo";
import { getBreadcrumbSchema, getMedicalWebPageSchema } from "@/lib/schema";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return buildMetadata({ lang, routeKey: "fipNedir" });
}

const Section = ({ title, children, dark = false }) => (
  <section
    className={`py-12 ${dark ? "bg-slate-50" : "bg-white"}`}
    style={{
      padding: "56px 0",
      backgroundColor: dark ? "#f8fafc" : "#ffffff",
    }}
  >
    <div className="container" style={{ maxWidth: "820px" }}>
      {title && (
        <h2
          className="headline headline--sm mb-8"
          style={{ color: "var(--brand-deep)", marginBottom: "24px" }}
        >
          {title}
        </h2>
      )}
      {children}
    </div>
  </section>
);

export default async function FipNedirPage({ params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const safeLang = ["tr", "en", "ru"].includes(lang) ? lang : "tr";
  const seo = SEO_COPY[safeLang].fipNedir;

  const t = {
    tr: {
      title: "FIP HASTALIĞI NEDİR?",
      h2_1: "Koronavirüs (FCoV) Mutasyonu ve FIP Nasıl Başlar?",
      h2_2: "Makrofajların Enfekte Olması ve Vücuda Yayılım",
      h2_3: "Islak FIP (Efüzyonlu Form) ve Damar Geçirgenliği",
      h2_4: "Kuru FIP (Non-Efüzyonlu Form) ve Granülom Oluşumu",
      h2_5: "İnflamasyon, Lenf Sistemi ve Ödem Gelişimi",
      h2_6: "Nasıl Teşhis Edilir ve Diğer Kedilere Bulaşır mı?",
      p1: "Kedilerin enfeksiyöz peritonitisi olarak bilinen FIP hastalığı, kedilerin bağışıklık sistemini etkileyen öldürücü bir hastalıktır. Kedilerin çoğunda koronavirüs bulunur, bulaşıcıdır ama öldürücü değildir. Herhangi bir sebeple kedinin bağışıklığının düşmesi, stres, ameliyat gibi nedenlerle koronavirus (FCoV) mutasyona uğrayarak ölümcül FIP virüsüne dönüşür. Bu mutant virüs, kedilerin infeksiyöz peritonit virüsü (FIPV) olarak bilinir ve hastalığın başlangıcında mide – bağırsak dokularında bulunur.",
      p2: "Virüse karşı kedinin bağışıklık sistemi savunmaya geçer. Kandaki akyuvarların bir çeşidi olan monosit hücreleri farklılaşır makrofajlara dönüşür. Makrofajlar virüsleri (ve vücuda giren diğer mikropları) yutan dev hücreler olarak vücudun ilk savunmasını oluşturur. Makrofajlar virüsleri yutmak üzere kan damarlarından virüslerin olduğu dokulara geçer.",
      p3: "FIP virüsü mide – bağırsak duvarı hücrelerine gelen makrofajların yüzeyine tutunarak makrofaj hücresinin içine girer ve onları enfekte eder. FIP virüsü ile enfekte olmuş makrofajlar, daha sonra karın ve göğüs boşlukları içindeki diğer bölgelere, iç organlara, böbreklere, akciğerlere, karaciğere, kalbe, sinir sistemine, gözler ile beyin gibi organlara seyahat ederken virüs de vücudun farklı yerlerine taşınmış olur.",
      p4: "Vücudun savunma tepkisi olarak kan damarların geçirgenliği artar ve genişler. Bu durum uzun sürerse kan damarları iltihaplanır, damarlarda yangı oluşur. Kan damarlarının hasar görmesi kan dolaşımını olumsuz etkiler. Kan damarları dokuları ve iç organları yeterince oksijenle besleyemez, oksijensiz kalan dokular ve organlar zarar görür. Damar duvarlarından kan plazması (protein yoğun sarı renkli bir sıvı) sızar. FIP hastalığının ıslak (yaş) formunda genellikle karında bu sıvı birikmeye başlar. Bazı kedilerde ise göğüs boşluğunda da sıvı birikir.",
      p5: "Damar duvarlarından enfekte olan bölgeye alarma geçmiş makrofajlar da yığılmaya başlar. Bu durumda dokularda granülom denen doku bozulmaları oluşur. FIP hastası olan kedilerde iç organ hasarına sebep olan bu bozulmalardır. O nedenle FIP hastası kedilerde bağışıklık uyarıcılar makrofajları harekete geçirdiğinden kullanılmaz.",
      p6: "Bağışıklık hücrelerinin kan, lenf ve dokular arasında dolaşabilme ve gerekli bölgelerde yerleşebilme özellikleri vücudu savunmada önemlidir. Virüs ilk olarak bağırsaktaki makrofajlar ile tanınır ve lenfatik yoldan bölgesel lenf düğümlerine taşınır ve immün yanıt hem bağırsakta hem de ilişkili lenf bezinde başlar. Makrofajlar vücudun diğer bölgelerine seyahat ederken, çok sayıda bağışıklık hücresi (makrofajlar, nötrofiller, lenfositler ve monositler), toplayarak kan dolaşımından enfeksiyon bölgelerine taşınır. Bu, iltihaplanmaya, daha yüksek konsantrasyonlarda sitokin ve kemokin denen kimyasal sinyallerin salınmasına neden olur. Bağışıklık hücrelerinin bu aktivasyonu nedeniyle, normal makrofajlar granülomaya neden olan makrofajlara dönüşerek iltihaplanma kaynaklı makrofaj baskın lezyonlara neden olur. Bu lezyonlar ölümcül organ bozukluklarına ve Çoklu Organ Yetmezliğine neden olur.",
      p7: "Virüsün enfekte ettiği yerlerde vücut iltihaplanma olarak bilinen inflamasyon tepkisi verir. Bu inflamasyon nedeniyle damarlarda yada lenfatik direnaj sisteminde bozulma meydana geldiğinde damar yada lenf sistemindeki sıvılar çevresindeki dokulara sızarak ödem oluşturmaya başlar. FIP hastalığı nedeniyle gelişen kalp yetmezliği, karaciğer yetmezliği, venöz yetmezlik ve nefrotik sendrom gibi klinik durumların seyri esnasında ödem gelişebilir yada bacaklarda, karında, akciğer ve diğer dokularda sıvı birikir.",
      p8: "FIP için tek başına kesin tanı koyduran tek bir test yoktur; veteriner hekimler klinik belirtiler, kan sayımı, biyokimya (albumin/globulin oranı, bilirubin), ultrason ve vücut sıvısı varsa Rivalta testi sonuçlarını birlikte değerlendirir. Mutasyona uğramamış kedi koronavirüsü dışkı yoluyla aynı tuvaleti veya mama kabını paylaşan kedilere bulaşabildiği için FIP tedavisi sürecinde kedinin diğer kedilerden izole edilmesi önerilir.",
      linksTitle: "İlgili Detaylı Rehberler",
      altTransmission: "Kedi koronavirüsünün mutasyonu ve FIP hastalığının bulaşma mekanizması diyagramı",
      altDefense: "Kedinin bağışıklık sisteminde monosit ve makrofaj savunma tepkisi şeması",
      altMonocyte: "Monosit hücresinin makrofaja dönüşüm aşaması",
      altSpread: "FIP virüsünün enfekte makrofajlarla iç organlara yayılımı",
      altVessel: "FIP hastalığında kan damarı iltihabı ve geçirgenlik artışı",
      altFluid: "Islak FIP'te karın boşluğunda protein yoğun sıvı birikmesi",
      altGranuloma: "Kuru FIP'te organ dokularında oluşan granülom lezyonları",
      altDiagram: "Makrofaj aktivasyonu ve granülom oluşum süreci şeması",
      altNetwork: "Bağışıklık hücrelerinin lenf ve kan damarları arasındaki dolaşım ağı",
      altInflammation: "Sitokin salınımı ve inflamasyon yanıtının organlara etkisi",
      altEdema: "FIP hastalığında lenf drenaj bozukluğu ve dokularda ödem gelişimi",
    },
    en: {
      title: "WHAT IS FIP DISEASE?",
      h2_1: "Coronavirus (FCoV) Mutation and How FIP Begins",
      h2_2: "Macrophage Infection and Systemic Spread",
      h2_3: "Wet FIP (Effusive Form) and Vascular Permeability",
      h2_4: "Dry FIP (Non-Effusive Form) and Granuloma Formation",
      h2_5: "Inflammation, Lymphatic Drainage, and Edema",
      h2_6: "How Is FIP Diagnosed and Is It Contagious?",
      p1: "FIP disease, known as Feline Infectious Peritonitis, is a fatal disease that affects the immune system of cats. Most cats carry coronavirus, which is contagious but not fatal. For any reason, such as weakened immunity, stress, or surgery, coronavirus (FCoV) mutates into the fatal FIP virus. This mutant virus is known as feline infectious peritonitis virus (FIPV) and is found in the gastrointestinal tissues at the onset of the disease.",
      p2: "The cat's immune system goes on the defense against the virus. Monocyte cells, a type of white blood cell, differentiate into macrophages. Macrophages act as giant cells that engulf viruses (and other microbes entering the body), forming the body's first line of defense. Macrophages pass from the blood vessels into the tissues where the viruses are located to engulf them.",
      p3: "The FIP virus attaches to the surface of macrophages arriving at the gastrointestinal wall cells, enters the macrophage cell, and infects it. Macrophages infected with the FIP virus then travel to other areas within the abdominal and chest cavities, internal organs, kidneys, lungs, liver, heart, nervous system, eyes, and brain, carrying the virus to different parts of the body.",
      p4: "As a defense response of the body, the permeability of blood vessels increases and they dilate. If this persists, the blood vessels become inflamed, and inflammation occurs in the vessels. Damage to blood vessels negatively affects blood circulation. Blood vessels cannot sufficiently supply tissues and internal organs with oxygen, and tissues and organs deprived of oxygen are damaged. Blood plasma (a protein-rich yellow fluid) leaks from the vessel walls. In the wet (effusive) form of FIP, this fluid usually begins to accumulate in the abdomen. In some cats, fluid also accumulates in the chest cavity.",
      p5: "Alarmed macrophages also begin to pile up in the infected area from the vessel walls. In this case, tissue deterioration called granulomas occurs in the tissues. It is these deteriorations that cause internal organ damage in cats with FIP. Therefore, immune stimulants are not used in cats with FIP as they activate macrophages.",
      p6: "The ability of immune cells to circulate between blood, lymph, and tissues and settle in necessary areas is important in defending the body. The virus is first recognized by macrophages in the intestine and is transported through the lymphatic pathway to regional lymph nodes, and the immune response begins in both the intestine and the associated lymph node. While macrophages travel to other parts of the body, they collect a large number of immune cells (macrophages, neutrophils, lymphocytes, and monocytes) and transport them from the bloodstream to the areas of infection. This causes inflammation and the release of chemical signals called cytokines and chemokines at higher concentrations. Due to this activation of immune cells, normal macrophages transform into granuloma-causing macrophages, leading to inflammation-driven macrophage-dominant lesions. These lesions cause fatal organ disorders and Multiple Organ Failure.",
      p7: "In the areas infected by the virus, the body responds with inflammation. When a disruption occurs in the vessels or lymphatic drainage system due to this inflammation, fluids in the vessel or lymph system leak into the surrounding tissues and begin to form edema. Edema may develop or fluid may accumulate in the legs, abdomen, lungs, and other tissues during the course of clinical conditions such as heart failure, liver failure, venous insufficiency, and nephrotic syndrome developed due to FIP disease.",
      p8: "No single test confirms FIP alone. Veterinarians evaluate clinical signs alongside complete blood count, biochemistry (albumin-to-globulin ratio and bilirubin), ultrasound imaging, and a Rivalta test if fluid is present. Because feline coronavirus spreads via feces in shared litter boxes or bowls, isolating a cat undergoing FIP care from other cats is recommended.",
      linksTitle: "Related FIP Guides",
      altTransmission: "Diagram of feline coronavirus mutation and FIP transmission pathway",
      altDefense: "Immune defense response of monocytes and macrophages against feline virus",
      altMonocyte: "Monocyte differentiation into macrophage cells",
      altSpread: "Systemic spread of FIP virus inside infected macrophages",
      altVessel: "Blood vessel wall inflammation and increased vascular permeability in FIP",
      altFluid: "Abdominal fluid accumulation in wet effusive FIP",
      altGranuloma: "Granuloma lesion formation in internal organs during dry FIP",
      altDiagram: "Macrophage activation and granuloma progression diagram",
      altNetwork: "Immune cell circulation across blood vessels and lymphatic nodes",
      altInflammation: "Cytokine release and inflammatory organ damage in FIP",
      altEdema: "Lymphatic disruption and tissue edema development in feline FIP",
    },
    ru: {
      title: "ЧТО ТАКОЕ БОЛЕЗНЬ ФИП?",
      h2_1: "Мутация коронавируса (FCoV) и начало заболевания ФИП",
      h2_2: "Инфицирование макрофагов и распространение вируса",
      h2_3: "Влажный ФИП и повышенная проницаемость сосудов",
      h2_4: "Сухой ФИП и образование гранулем в органах",
      h2_5: "Воспаление, лимфатическая система и отек тканей",
      h2_6: "Как диагностируется ФИП и заразен ли он?",
      p1: "Болезнь ФИП, известная как инфекционный перитонит кошек, представляет собой смертельное заболевание, поражающее иммунную систему кошек. Большинство кошек являются носителями коронавируса, который заразен, но не смертелен. По любой причине, такой как ослабление иммунитета, стресс или хирургическое вмешательство, коронавирус (FCoV) мутирует в смертельный вирус ФИП. Этот мутантный вирус известен как вирус инфекционного перитонита кошек (FIPV) и обнаруживается в тканях желудочно-кишечного тракта в начале заболевания.",
      p2: "Иммунная система кошки переходит к защите от вируса. Клетки моноциты, тип лейкоцитов, дифференцируются в макрофаги. Макрофаги действуют как гигантские клетки, которые поглощают вирусы (и другие микробы, попадающие в организм), формируя первую линию защиты организма. Макрофаги переходят из кровеносных сосудов в ткани, где локализованы вирусы, чтобы поглотить их.",
      p3: "Вирус ФИП прикрепляется к поверхности макрофагов, прибывающих к клеткам стенки желудочно-кишечного тракта, проникает внутрь клетки макрофага и инфицирует ее. Макрофаги, инфицированные вирусом ФИП, затем перемещаются в другие области брюшной и грудной полостей, внутренние органы, почки, легкие, печень, сердце, нервную систему, глаза и мозг, перенося вирус в различные части тела.",
      p4: "В качестве защитной реакции организма проницаемость кровеносных сосудов увеличивается, и они расширяются. Если это продолжается долго, кровеносные сосуды воспаляются, и в них возникает воспаление. Повреждение кровеносных сосудов отрицательно сказывается на кровообращении. Кровеносные сосуды не могут в достаточной мере снабжать ткани и внутренние органы кислородом, а ткани и органы, лишенные кислорода, повреждаются. Из стенок сосудов просачивается плазма крови (богатая белком желтая жидкость). При влажной (выпотной) форме ФИП эта жидкость обычно начинает скапливаться в брюшной полости. У некоторых кошек жидкость также скапливается в грудной полости.",
      p5: "В инфицированную зону из стенок сосудов также начинают стягиваться макрофаги. В этом случае в тканях возникают тканевые изменения, называемые гранулемами. Именно эти изменения вызывают повреждение внутренних органов у кошек с ФИП. Поэтому стимуляторы иммунитета не используются у кошек с ФИП, так как они активируют макрофаги.",
      p6: "Способность иммунных клеток циркулировать между кровью, лимфой и тканями и оседать в необходимых областях важна для защиты организма. Вирус сначала распознается макрофагами в кишечнике и транспортируется по лимфатическому пути в регионарные лимфатические узлы, и иммунный ответ начинается как в кишечнике, так и в связанном с ним лимфатическом узле. Пока макрофаги перемещаются в другие части тела, они собирают большое количество иммунных клеток (макрофаги, нейтрофилы, лимфоциты и моноциты) и транспортируют их из кровотока в очаги инфекции. Это вызывает воспаление и выброс химических сигналов, называемых цитокинами и хемокинами, в более высоких концентрациях. Из-за этой активации иммунных клеток нормальные макрофаги превращаются в макрофаги, вызывающие гранулему, что приводит к воспалительным макрофаг-доминантным поражениям. Эти поражения вызывают смертельные расстройства органов и полиорганную недостаточность.",
      p7: "В местах, инфицированных вирусом, организм реагирует воспалением. Когда из-за этого воспаления происходит нарушение в сосудах или лимфодренажной системе, жидкости из сосудистой или лимфатической системы просачиваются в окружающие ткани и начинают формировать отек. Отек может развиться или жидкость может скопиться в конечностях, животе, легких и других тканях в ходе таких клинических состояний, как сердечная недостаточность, печеночная недостаточность, венозная недостаточность и нефротический синдром, развившихся вследствие болезни ФИП.",
      p8: "Единого анализа на ФИП не существует: ветеринарный врач сопоставляет клинические симптомы, общий и биохимический анализ крови (соотношение альбумин/глобулин, билирубин), УЗИ и тест Ривальта при наличии выпота. Поскольку коронавирус может передаваться фекально-оральным путем через общий лоток, во время терапии рекомендуется изолировать кошку.",
      linksTitle: "Связанные руководства по ФИП",
      altTransmission: "Схема мутации коронавируса кошек и развития инфекции ФИП",
      altDefense: "Иммунный ответ моноцитов и макрофагов на вирус ФИП",
      altMonocyte: "Трансформация моноцита в макрофаг",
      altSpread: "Распространение вируса ФИП макрофагами по внутренним органам",
      altVessel: "Воспаление и повышение проницаемости сосудов при ФИП",
      altFluid: "Скопление белковой жидкости в брюшной полости при влажном ФИП",
      altGranuloma: "Образование гранулем в органах при сухом ФИП",
      altDiagram: "Схема активации макрофагов и формирования гранулем",
      altNetwork: "Циркуляция иммунных клеток между кровью и лимфатическими узлами",
      altInflammation: "Выброс цитокинов и воспалительное повреждение органов",
      altEdema: "Нарушение лимфооттока и развитие отеков при ФИП у кошек",
    },
  }[safeLang];

  const breadcrumbs = [
    { name: dict.nav.home, url: getFullUrl("home", safeLang) },
    { name: dict.nav.fipNedir, url: getFullUrl("fipNedir", safeLang) },
  ];

  const relatedLinks = [
    {
      label: safeLang === "tr" ? "Kedide FIP Belirtileri" : safeLang === "en" ? "Cat FIP Symptoms" : "Симптомы ФИП у кошек",
      href: getLocalizedPath("guides", safeLang, GUIDE_SLUGS["fip-symptoms"][safeLang]),
    },
    {
      label: safeLang === "tr" ? "Islak FIP Nedir?" : safeLang === "en" ? "What Is Wet FIP?" : "Влажный ФИП",
      href: getLocalizedPath("guides", safeLang, GUIDE_SLUGS["wet-fip"][safeLang]),
    },
    {
      label: safeLang === "tr" ? "Kuru FIP Nedir?" : safeLang === "en" ? "What Is Dry FIP?" : "Сухой ФИП",
      href: getLocalizedPath("guides", safeLang, GUIDE_SLUGS["dry-fip"][safeLang]),
    },
    {
      label: dict.nav.treatment,
      href: getLocalizedPath("fipTedavisi", safeLang),
    },
    {
      label: dict.nav.faq,
      href: getLocalizedPath("faq", safeLang),
    },
  ];

  return (
    <article className="fip-article">
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <JsonLd
        data={getMedicalWebPageSchema({
          title: seo.title,
          description: seo.description,
          url: getFullUrl("fipNedir", safeLang),
          lang: safeLang,
        })}
      />

      <section
        className="bg-brand-blue py-20 text-white"
        style={{
          backgroundColor: "var(--brand-deep)",
          padding: "110px 0 60px",
          textAlign: "center",
          color: "#ffffff",
        }}
      >
        <div className="container">
          <h1 className="headline headline--lg" style={{ color: "#ffffff" }}>{t.title}</h1>
        </div>
      </section>

      <Section title={t.h2_1}>
        <div className="markdown" style={{ fontSize: "1.1rem", lineHeight: "1.8" }}>
          <p>{t.p1}</p>
        </div>

        <figure style={{ margin: "36px 0", textAlign: "center" }}>
          <img
            src={`/images/fip-bulasma-${safeLang}.webp`}
            alt={t.altTransmission}
            style={{ width: "100%", borderRadius: "12px", boxShadow: "var(--shadow-md)" }}
          />
        </figure>
      </Section>

      <Section title={t.h2_2} dark>
        <div className="markdown">
          <p>{t.p2}</p>
        </div>

        <div style={{ margin: "32px 0", textAlign: "center" }}>
          <img
            src={`/images/fip-bagisiklik-savunma-${safeLang}.webp`}
            alt={t.altDefense}
            loading="lazy"
            style={{ maxWidth: "100%", borderRadius: "12px" }}
          />
        </div>

        <div style={{ margin: "32px 0", textAlign: "center" }}>
          <img
            src="/images/fip-monosit-makrofaj.webp"
            alt={t.altMonocyte}
            loading="lazy"
            style={{ maxWidth: "300px", borderRadius: "12px" }}
          />
        </div>

        <div className="markdown">
          <p>{t.p3}</p>
        </div>
      </Section>

      <Section title={t.h2_3}>
        {safeLang === "tr" && (
          <>
            <div style={{ margin: "32px 0", textAlign: "center" }}>
              <img
                src="/images/fip-virus-yayilimi.webp"
                alt={t.altSpread}
                loading="lazy"
                style={{ maxWidth: "100%", borderRadius: "12px" }}
              />
            </div>

            <div style={{ margin: "32px 0", textAlign: "center" }}>
              <img
                src="/images/fip-damar-gecirgenligi.webp"
                alt={t.altVessel}
                loading="lazy"
                style={{ maxWidth: "100%", borderRadius: "12px" }}
              />
            </div>
          </>
        )}

        <div className="markdown">
          <p>{t.p4}</p>
        </div>

        <div style={{ margin: "32px 0", textAlign: "center" }}>
          <img
            src={`/images/islak-fip-karin-sivisi-${safeLang}.webp`}
            alt={t.altFluid}
            loading="lazy"
            style={{ width: "100%", borderRadius: "12px" }}
          />
        </div>
      </Section>

      <Section title={t.h2_4} dark>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "32px",
            alignItems: "center",
          }}
        >
          <div className="markdown">
            <p>{t.p5}</p>
          </div>
          <div>
            <img
              src={`/images/kuru-fip-granulom-${safeLang}.webp`}
              alt={t.altGranuloma}
              loading="lazy"
              style={{ width: "100%", borderRadius: "12px" }}
            />
          </div>
        </div>
        {safeLang === "tr" && (
          <div style={{ marginTop: "24px", textAlign: "center" }}>
            <img
              src="/images/fip-granulom-semasi.webp"
              alt={t.altDiagram}
              loading="lazy"
              style={{ maxWidth: "100%", borderRadius: "12px" }}
            />
          </div>
        )}
      </Section>

      <Section title={t.h2_5}>
        <div className="markdown">
          <p>{t.p6}</p>
        </div>

        {safeLang !== "ru" && (
          <div style={{ margin: "32px 0", textAlign: "center" }}>
            <img
              src={`/images/fip-bagisiklik-hucre-agi-${safeLang}.webp`}
              alt={t.altNetwork}
              loading="lazy"
              style={{ maxWidth: "100%", borderRadius: "12px" }}
            />
          </div>
        )}

        {safeLang === "tr" && (
          <div style={{ margin: "32px 0", textAlign: "center" }}>
            <img
              src="/images/fip-inflamasyon-sureci.webp"
              alt={t.altInflammation}
              loading="lazy"
              style={{ maxWidth: "100%", borderRadius: "12px" }}
            />
          </div>
        )}

        <div className="markdown">
          <p>{t.p7}</p>
        </div>

        <div style={{ margin: "32px 0", textAlign: "center" }}>
          <img
            src={`/images/fip-odem-olusu-${safeLang}.webp`}
            alt={t.altEdema}
            loading="lazy"
            style={{ width: "100%", borderRadius: "12px" }}
          />
        </div>
      </Section>

      <Section title={t.h2_6} dark>
        <div className="markdown">
          <p>{t.p8}</p>
        </div>

        <div style={{ marginTop: "24px" }}>
          <h3 style={{ fontSize: "1.05rem", marginBottom: "12px", color: "var(--brand-deep)" }}>
            {t.linksTitle}
          </h3>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {relatedLinks.map((item) => (
              <Link key={item.href} className="button button--ghost" href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <MedicalTrustBox lang={safeLang} />
      </Section>
    </article>
  );
}
