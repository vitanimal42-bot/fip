import { LOCALES, getFullUrl, getAlternates } from "@/lib/routes";
import { getAllProducts } from "@/lib/products";
import { GUIDES_DATA } from "@/lib/guides";
import { LAST_MODIFIED_DATE } from "@/lib/schema";

export default function sitemap() {
  const lastModified = new Date(LAST_MODIFIED_DATE);
  const entries = [];

  const coreRoutes = [
    { key: "home", priority: 1.0, changeFrequency: "weekly" },
    { key: "fipNedir", priority: 0.9, changeFrequency: "monthly" },
    { key: "fipTedavisi", priority: 0.9, changeFrequency: "monthly" },
    { key: "products", priority: 0.9, changeFrequency: "weekly" },
    { key: "faq", priority: 0.85, changeFrequency: "monthly" },
    { key: "guides", priority: 0.85, changeFrequency: "weekly" },
    { key: "forms", priority: 0.75, changeFrequency: "monthly" },
    { key: "about", priority: 0.7, changeFrequency: "monthly" },
    { key: "contact", priority: 0.7, changeFrequency: "monthly" },
    { key: "returnPolicy", priority: 0.5, changeFrequency: "yearly" },
  ];

  for (const route of coreRoutes) {
    for (const lang of LOCALES) {
      const alternates = getAlternates(route.key, lang);
      entries.push({
        url: getFullUrl(route.key, lang),
        lastModified,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: { languages: alternates.languages },
      });
    }
  }

  // Active products only (tablet-form excluded)
  const products = getAllProducts("tr");
  for (const product of products) {
    for (const lang of LOCALES) {
      const alternates = getAlternates("products", lang, product.slug);
      entries.push({
        url: getFullUrl("products", lang, product.slug),
        lastModified,
        changeFrequency: "weekly",
        priority: 0.85,
        alternates: { languages: alternates.languages },
      });
    }
  }

  // Priority-1 FIP knowledge guide pages
  for (const guide of GUIDES_DATA) {
    for (const lang of LOCALES) {
      const slug = guide.slugs[lang] || guide.slugs.tr;
      const alternates = getAlternates("guides", lang, guide.slugs);
      entries.push({
        url: getFullUrl("guides", lang, slug),
        lastModified: new Date(guide.dateModified || LAST_MODIFIED_DATE),
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: { languages: alternates.languages },
      });
    }
  }

  return entries;
}
