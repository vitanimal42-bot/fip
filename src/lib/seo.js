import { SITE_URL, LOCALES, DEFAULT_LOCALE, getAlternates } from "./routes";

export const OG_IMAGE_URL = `${SITE_URL}/images/og-fipgl23.jpg`;

export const SEO_COPY = {
  tr: {
    home: {
      title: "FIP Tedavisi ve Kedide FIP Bilgileri | FIPGL23",
      description:
        "Kedilerde FIP nedir, nasıl tedavi edilir? Veteriner hekim takibinde FIP tedavi sürecine dair güvenilir bilgi ve destek.",
    },
    fipNedir: {
      title: "FIP Hastalığı Nedir? Islak ve Kuru FIP Belirtileri | FIPGL23",
      description:
        "FIP, kedi koronavirüsünün mutasyonuyla oluşan ciddi bir hastalıktır. Islak ve kuru FIP belirtileri, teşhis yöntemleri ve bulaşma riski.",
    },
    fipTedavisi: {
      title: "Kedide FIP Tedavisi: Süreç, Süre ve Beslenme | FIPGL23",
      description:
        "FIP tedavisi nasıl ilerler, ne kadar sürer, tedavi boyunca kedi nasıl beslenmeli? Veteriner hekim takibinde tedavi süreci.",
    },
    faq: {
      title: "FIP Hakkında Sık Sorulan Sorular | FIPGL23",
      description:
        "FIP ölümcül mü, bulaşıcı mı, tedavi ne zaman biter? FIP’li kedi sahiplerinin en çok sorduğu 26 sorunun cevabı.",
    },
    products: {
      title: "FIPGL23 Ürünleri: Kapsül ve Enjektable | FIPGL23",
      description:
        "FIP tedavi sürecinde kullanılan FIPGL23 kapsül ve enjektable formları. Bilgi ve sipariş için WhatsApp’tan ulaşın.",
    },
    "kapsul-blister-form": {
      title: "FIP Kapsülü (FIP Hapı) Blister Form | FIPGL23",
      description:
        "FIPGL23 FIP kapsülü, blister form: kullanım şekli, kutu içeriği (60 kapsül) ve sipariş bilgisi. Veteriner hekim takibinde kullanılır.",
    },
    "kapsul-sise-form": {
      title: "FIP Kapsülü (FIP Hapı) Şişe Form | FIPGL23",
      description:
        "FIPGL23 FIP kapsülü, şişe form: kullanım şekli, şişe içeriği (60 kapsül) ve sipariş bilgisi. Veteriner hekim takibinde kullanılır.",
    },
    enjektable: {
      title: "Enjektable Form | FIPGL23",
      description:
        "FIPGL23 Enjektable Form hakkında bilgi ve sipariş. Uygulama veteriner hekim tarafından yapılır.",
    },
    about: {
      title: "Hakkımızda: FIP Tedavisine Odaklı Marka | FIPGL23",
      description:
        "FIPGL23, kedilerde FIP tedavisine odaklanan, dünyadaki güncel çalışmaları takip eden bir markadır.",
    },
    forms: {
      title: "FIP Bilgi Formları | FIPGL23",
      description:
        "Kedinizin durumunu paylaşın, FIP tedavi süreci hakkında size özel bilgi verelim.",
    },
    contact: {
      title: "İletişim ve Sipariş | FIPGL23",
      description:
        "FIPGL23’e WhatsApp, telefon veya e-posta ile ulaşın. FIP hakkında bilgi ve sipariş.",
    },
    returnPolicy: {
      title: "Ürün İade Politikası | FIPGL23",
      description:
        "FIPGL23 ürün iade koşulları ve süreci.",
    },
    guides: {
      title: "FIP Bilgi Rehberi: Belirtiler ve Tedavi | FIPGL23",
      description:
        "Kedilerde ıslak FIP, kuru FIP, belirtiler ve 90 günlük FIP tedavi süreci hakkında kapsamlı bilgilendirme yazıları.",
    },
  },
  en: {
    home: {
      title: "FIP Treatment and Feline FIP Information | FIPGL23",
      description:
        "What is FIP in cats and how is it managed? Reliable information and support on the veterinary-supervised FIP treatment process.",
    },
    fipNedir: {
      title: "What Is FIP in Cats? Wet and Dry FIP Symptoms | FIPGL23",
      description:
        "FIP is a serious feline disease caused by coronavirus mutation. Explore wet and dry FIP symptoms, diagnosis, and transmission risks.",
    },
    fipTedavisi: {
      title: "FIP Treatment in Cats: Protocol, Duration & Care | FIPGL23",
      description:
        "How does FIP treatment progress, how long does it last, and how should a cat with FIP be fed under veterinary supervision?",
    },
    faq: {
      title: "Frequently Asked Questions About FIP | FIPGL23",
      description:
        "Is FIP fatal or contagious, and when does treatment end? Answers to the 26 most common questions from FIP cat owners.",
    },
    products: {
      title: "FIPGL23 Products: Capsule and Injectable | FIPGL23",
      description:
        "FIPGL23 capsule and injectable application forms used during FIP care. Contact us via WhatsApp for information and orders.",
    },
    "kapsul-blister-form": {
      title: "FIP Capsule (FIP Pill) Blister Form | FIPGL23",
      description:
        "FIPGL23 FIP capsule, blister form: usage instructions, box contents (60 capsules), and ordering details. Used under veterinary supervision.",
    },
    "kapsul-sise-form": {
      title: "FIP Capsule (FIP Pill) Bottle Form | FIPGL23",
      description:
        "FIPGL23 FIP capsule, bottle form: usage instructions, bottle contents (60 capsules), and ordering details. Used under veterinary supervision.",
    },
    enjektable: {
      title: "Injectable Form | FIPGL23",
      description:
        "Information and ordering details for FIPGL23 Injectable Form. Administered under veterinary supervision.",
    },
    about: {
      title: "About Us: Brand Focused on FIP Care | FIPGL23",
      description:
        "FIPGL23 is a dedicated brand focused on feline FIP care, closely following global clinical research and veterinary guidelines.",
    },
    forms: {
      title: "FIP Information Forms and Guides | FIPGL23",
      description:
        "Download scientific guides and information forms about FIP diagnosis, supportive care, and treatment tracking.",
    },
    contact: {
      title: "Contact and Orders | FIPGL23",
      description:
        "Reach FIPGL23 via WhatsApp, phone, or email for guidance and product information on feline FIP care.",
    },
    returnPolicy: {
      title: "Product Return Policy | FIPGL23",
      description:
        "Review FIPGL23 product storage requirements, return conditions, and refund process details.",
    },
    guides: {
      title: "FIP Knowledge Guides: Symptoms and Care | FIPGL23",
      description:
        "Detailed guides on cat FIP symptoms, wet FIP, dry FIP, and the 90-day treatment duration.",
    },
  },
  ru: {
    home: {
      title: "Лечение ФИП и информация о ФИП у кошек | FIPGL23",
      description:
        "Что такое ФИП у кошек и как проходит лечение? Надежная информация и поддержка под наблюдением ветеринарного врача.",
    },
    fipNedir: {
      title: "Что такое ФИП у кошек? Симптомы влажной и сухой формы | FIPGL23",
      description:
        "ФИП — серьезное заболевание, вызванное мутацией коронавируса кошек. Симптомы влажного и сухого ФИП, диагностика и риски.",
    },
    fipTedavisi: {
      title: "Лечение ФИП у кошек: процесс, сроки и питание | FIPGL23",
      description:
        "Как проходит лечение ФИП, сколько оно длится и как правильно кормить кошку во время терапии под контролем ветеринара.",
    },
    faq: {
      title: "Часто задаваемые вопросы о ФИП | FIPGL23",
      description:
        "Опасен ли ФИП, заразен ли он и когда заканчивается лечение? Ответы на 26 самых частых вопросов владельцев кошек.",
    },
    products: {
      title: "Продукты FIPGL23: капсулы и инъекционная форма | FIPGL23",
      description:
        "Формы FIPGL23 в капсулах и для инъекций, применяемые в процессе лечения ФИП. Свяжитесь с нами в WhatsApp для заказа.",
    },
    "kapsul-blister-form": {
      title: "Капсулы от ФИП (таблетки ФИП) блистер | FIPGL23",
      description:
        "Капсулы от ФИП FIPGL23 в блистере: способ применения, упаковка (60 капсул) и заказ. Применяется под наблюдением ветеринарного врача.",
    },
    "kapsul-sise-form": {
      title: "Капсулы от ФИП (таблетки ФИП) флакон | FIPGL23",
      description:
        "Капсулы от ФИП FIPGL23 во флаконе: способ применения, состав (60 капсул) и заказ. Применяется под наблюдением ветеринарного врача.",
    },
    enjektable: {
      title: "Инъекционная форма | FIPGL23",
      description:
        "Информация и заказ инъекционной формы FIPGL23. Применение осуществляется ветеринарным врачом.",
    },
    about: {
      title: "О нас: бренд, сфокусированный на лечении ФИП | FIPGL23",
      description:
        "FIPGL23 — бренд, сосредоточенный на помощи кошкам с ФИП и следящий за актуальными мировыми исследованиями.",
    },
    forms: {
      title: "Информационные формы и руководства по ФИП | FIPGL23",
      description:
        "Скачайте информационные руководства и клинические материалы о диагностике, уходе и терапии ФИП у кошек.",
    },
    contact: {
      title: "Контакты и заказ | FIPGL23",
      description:
        "Свяжитесь с FIPGL23 через WhatsApp, по телефону или электронной почте для консультации и заказа.",
    },
    returnPolicy: {
      title: "Политика возврата продукции | FIPGL23",
      description:
        "Условия хранения, правила возврата и порядок оформления возврата продукции FIPGL23.",
    },
    guides: {
      title: "Справочник по ФИП: симптомы и лечение | FIPGL23",
      description:
        "Подробные материалы о симптомах ФИП у кошек, влажной и сухой формах и длительности 90-дневного курса лечения.",
    },
  },
};

export function buildMetadata({
  lang = DEFAULT_LOCALE,
  routeKey = "home",
  pageKey,
  title,
  description,
  subSlug = "",
  ogImage = OG_IMAGE_URL,
  type = "website",
  noIndex = false,
}) {
  if (!LOCALES.includes(lang)) {
    return {
      title: "404 - Sayfa Bulunamadı | FIPGL23",
      robots: { index: false, follow: false },
    };
  }

  const safeLang = lang;
  const copyGroup = SEO_COPY[safeLang] || SEO_COPY.tr;
  const preset = copyGroup[pageKey || routeKey] || copyGroup.home;

  const finalTitle = title || preset.title;
  const finalDescription = description || preset.description;
  const alternates = getAlternates(routeKey, safeLang, subSlug);

  return {
    title: finalTitle,
    description: finalDescription,
    alternates,
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: finalTitle,
      description: finalDescription,
      url: alternates.canonical,
      siteName: "FIPGL23",
      locale: safeLang === "tr" ? "tr_TR" : safeLang === "ru" ? "ru_RU" : "en_US",
      type,
      images: [
        {
          url: ogImage.startsWith("http") ? ogImage : `${SITE_URL}${ogImage}`,
          width: 1200,
          height: 630,
          alt: finalTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: finalTitle,
      description: finalDescription,
      images: [ogImage.startsWith("http") ? ogImage : `${SITE_URL}${ogImage}`],
    },
  };
}
