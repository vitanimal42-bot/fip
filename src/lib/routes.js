export const SITE_URL = "https://fipgl23.com";
export const LOCALES = ["tr", "en", "ru"];
export const DEFAULT_LOCALE = "tr";

export const ROUTE_PATHS = {
  home: { tr: "", en: "", ru: "" },
  about: { tr: "hakkimizda", en: "about", ru: "o-nas" },
  fipNedir: { tr: "fip-nedir", en: "what-is-fip", ru: "chto-takoe-fip" },
  fipTedavisi: { tr: "fip-tedavisi", en: "fip-treatment", ru: "lechenie-fip" },
  products: { tr: "urunlerimiz", en: "products", ru: "produkty" },
  faq: { tr: "sss", en: "faq", ru: "voprosy-i-otvety" },
  forms: { tr: "bilgi-formlari", en: "information-forms", ru: "informatsionnye-formy" },
  contact: { tr: "iletisim", en: "contact", ru: "kontakty" },
  returnPolicy: { tr: "urun-iade-politikasi", en: "return-policy", ru: "politika-vozvrata" },
  guides: { tr: "rehber", en: "guides", ru: "rukovodstva" },
  arge: { tr: "arge", en: "arge", ru: "arge" },
  farmakovijilans: { tr: "farmakovijilans", en: "farmakovijilans", ru: "farmakovijilans" },
  tedaviProtokolleri: { tr: "tedavi-protokolleri", en: "tedavi-protokolleri", ru: "tedavi-protokolleri" },
};

export const GUIDE_SLUGS = {
  "fip-symptoms": {
    tr: "kedide-fip-belirtileri",
    en: "cat-fip-symptoms",
    ru: "simptomy-fip-u-koshek",
  },
  "wet-fip": {
    tr: "islak-fip",
    en: "wet-fip",
    ru: "vlazhnyy-fip",
  },
  "dry-fip": {
    tr: "kuru-fip",
    en: "dry-fip",
    ru: "sukhoy-fip",
  },
  "treatment-duration": {
    tr: "fip-tedavisi-ne-kadar-surer",
    en: "how-long-does-fip-treatment-take",
    ru: "skolko-dlitsya-lechenie-fip",
  },
};

export function getLocalizedPath(routeKey, lang = DEFAULT_LOCALE, subSlug = "") {
  const safeLang = LOCALES.includes(lang) ? lang : DEFAULT_LOCALE;
  const routeMap = ROUTE_PATHS[routeKey];
  if (!routeMap) return `/${safeLang}`;

  const segment = routeMap[safeLang] ?? routeMap[DEFAULT_LOCALE] ?? "";
  const parts = [`/${safeLang}`];
  if (segment) parts.push(segment);
  if (subSlug) parts.push(subSlug);
  return parts.join("/");
}

export function getFullUrl(routeKey, lang = DEFAULT_LOCALE, subSlug = "") {
  return `${SITE_URL}${getLocalizedPath(routeKey, lang, subSlug)}`;
}

export function getAlternates(routeKey, lang = DEFAULT_LOCALE, subSlugMapOrString = "") {
  const safeLang = LOCALES.includes(lang) ? lang : DEFAULT_LOCALE;

  const getSlugForLang = (l) => {
    if (!subSlugMapOrString) return "";
    if (typeof subSlugMapOrString === "string") return subSlugMapOrString;
    return subSlugMapOrString[l] || subSlugMapOrString[DEFAULT_LOCALE] || "";
  };

  return {
    canonical: getFullUrl(routeKey, safeLang, getSlugForLang(safeLang)),
    languages: {
      tr: getFullUrl(routeKey, "tr", getSlugForLang("tr")),
      en: getFullUrl(routeKey, "en", getSlugForLang("en")),
      ru: getFullUrl(routeKey, "ru", getSlugForLang("ru")),
      "x-default": getFullUrl(routeKey, "tr", getSlugForLang("tr")),
    },
  };
}

export function resolveGuideKeyBySlug(slug) {
  for (const [key, map] of Object.entries(GUIDE_SLUGS)) {
    if (Object.values(map).includes(slug)) {
      return key;
    }
  }
  return null;
}

export function translatePathname(pathname, targetLang) {
  const safeTarget = LOCALES.includes(targetLang) ? targetLang : DEFAULT_LOCALE;
  if (!pathname || pathname === "/") {
    return `/${safeTarget}`;
  }

  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return `/${safeTarget}`;

  const currentLang = LOCALES.includes(segments[0]) ? segments[0] : null;
  const rest = currentLang ? segments.slice(1) : segments;

  if (rest.length === 0) {
    return `/${safeTarget}`;
  }

  const firstSeg = rest[0];
  const subSeg = rest[1] || "";

  for (const [routeKey, map] of Object.entries(ROUTE_PATHS)) {
    if (Object.values(map).includes(firstSeg)) {
      if (routeKey === "guides" && subSeg) {
        const guideKey = resolveGuideKeyBySlug(subSeg);
        if (guideKey) {
          return getLocalizedPath("guides", safeTarget, GUIDE_SLUGS[guideKey][safeTarget]);
        }
      }
      return getLocalizedPath(routeKey, safeTarget, subSeg);
    }
  }

  return `/${safeTarget}/${rest.join("/")}`;
}
