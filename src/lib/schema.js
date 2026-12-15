import { SITE_URL } from "./routes";

export const SCIENTIFIC_REFERENCES = [
  {
    name: "UC Davis Center for Companion Animal Health — FIP Research",
    url: "https://ccah.vetmed.ucdavis.edu/cats/resources/feline-infectious-peritonitis-clinical-trials",
  },
  {
    name: "Cornell Feline Health Center — Feline Infectious Peritonitis (FIP)",
    url: "https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/feline-infectious-peritonitis",
  },
  {
    name: "ABCD (European Advisory Board on Cat Diseases) — FIP Guidelines",
    url: "https://www.abcdcatsvets.org/guideline-for-feline-infectious-peritonitis/",
  },
  {
    name: "International Cat Care — Feline Infectious Peritonitis",
    url: "https://icatcare.org/advice/feline-infectious-peritonitis-fip/",
  },
];

export const LAST_MODIFIED_DATE = "2026-12-11";

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "FIPGL23",
    url: SITE_URL,
    logo: `${SITE_URL}/images/fipgl23-logo.webp`,
    email: "info@fipgl23.com",
    telephone: "+90 533 351 90 50",
    sameAs: [
      "https://www.instagram.com/fipgl23",
      "https://www.youtube.com/@fipgl23turkiye",
      "https://x.com/fipgl23turkiye",
      "https://www.facebook.com/people/Fipgl-Cat/100095509774674/",
      "https://tr.pinterest.com/fipwars/",
    ],
  };
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "FIPGL23",
    url: SITE_URL,
    inLanguage: ["tr", "en", "ru"],
  };
}

export function getBreadcrumbSchema(items = []) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function getFaqSchema(faqs = []) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function getMedicalWebPageSchema({
  title,
  description,
  url,
  lang = "tr",
  dateModified = LAST_MODIFIED_DATE,
}) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    headline: title,
    description,
    url,
    inLanguage: lang,
    dateModified,
    publisher: {
      "@type": "Organization",
      name: "FIPGL23",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/fipgl23-logo.webp`,
      },
    },
    citation: SCIENTIFIC_REFERENCES.map((ref) => ({
      "@type": "CreativeWork",
      name: ref.name,
      url: ref.url,
    })),
  };
}

export function getArticleSchema({
  title,
  description,
  url,
  lang = "tr",
  dateModified = LAST_MODIFIED_DATE,
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url,
    inLanguage: lang,
    dateModified,
    image: `${SITE_URL}/images/og-fipgl23.jpg`,
    publisher: {
      "@type": "Organization",
      name: "FIPGL23",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/fipgl23-logo.webp`,
      },
    },
  };
}

export function getProductSchema(product, lang = "tr", exchangeRates = { rates: { USD: 0.033, RUB: 3.1 } }) {
  const images = Array.from(
    new Set([product.heroImage, ...(product.images || [])].filter(Boolean))
  ).map((src) => (src.startsWith("http") ? src : `${SITE_URL}${src}`));

  const numericPrices = (product.priceList || [])
    .map((row) => parseFloat(String(row.price || "").replace(/[^0-9.]/g, "")))
    .filter((n) => Number.isFinite(n) && n > 0);

  let priceCurrency = "TRY";
  let convertedPrices = numericPrices;

  if (lang === "en" && exchangeRates?.rates?.USD) {
    priceCurrency = "USD";
    convertedPrices = numericPrices.map((p) => Number((p * exchangeRates.rates.USD).toFixed(2)));
  } else if (lang === "ru" && exchangeRates?.rates?.RUB) {
    priceCurrency = "RUB";
    convertedPrices = numericPrices.map((p) => Math.round(p * exchangeRates.rates.RUB));
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: images,
    sku: product.slug,
    brand: {
      "@type": "Brand",
      name: "FIPGL23",
    },
  };

  if (convertedPrices.length > 0) {
    schema.offers = {
      "@type": "AggregateOffer",
      priceCurrency,
      lowPrice: Math.min(...convertedPrices),
      highPrice: Math.max(...convertedPrices),
      offerCount: convertedPrices.length,
      availability: "https://schema.org/InStock",
    };
  }

  return schema;
}
