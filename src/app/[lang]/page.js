import Link from "next/link";
import { site } from "@/data/content";
import ProductCard from "@/components/ProductCard";
import { getAllProducts } from "@/lib/products";
import HeroSlider from "@/components/HeroSlider";
import { getDictionary } from "@/i18n/get-dictionary";
import { getLocalizedPath } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";
import { getAllGuides } from "@/lib/guides";
import TrackedLink from "@/components/TrackedLink";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return buildMetadata({ lang, routeKey: "home" });
}

export default async function HomePage({ params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const products = getAllProducts(lang);
  const guides = getAllGuides(lang);
  const heroImages = [
    "/images/hero-veteriner-klinik.webp",
    "/images/hero-kedi-saglik.webp",
  ];

  const copy = {
    tr: {
      productsHeading: "FIP Tedavisi Ürün Formları",
      allProducts: "Tüm Ürünleri İncele",
      guidesEyebrow: "Bilgi Merkezi",
      guidesHeading: "FIP Tedavisi ve Belirtileri Rehberi",
      guidesSubtitle:
        "Islak FIP, kuru FIP, erken belirtiler ve 90 günlük FIP tedavisi süreci hakkında detaylı bilgilendirme yazıları.",
      readMore: "Rehberi Oku",
      allGuides: "Tüm Rehber Yazıları (11)",
    },
    en: {
      productsHeading: "FIP Treatment Product Forms",
      allProducts: "Explore All Products",
      guidesEyebrow: "Knowledge Center",
      guidesHeading: "FIP Treatment and Symptoms Guides",
      guidesSubtitle:
        "Detailed guides covering wet FIP, dry FIP, early warning symptoms, and the 90-day FIP treatment timeline.",
      readMore: "Read Guide",
      allGuides: "View All Guides (11)",
    },
    ru: {
      productsHeading: "Формы продукции для лечения ФИП",
      allProducts: "Все продукты",
      guidesEyebrow: "Информационный центр",
      guidesHeading: "Руководства по лечению и симптомам ФИП",
      guidesSubtitle:
        "Подробные материалы о влажном ФИП, сухом ФИП, ранних симптомах и 90-дневном курсе лечения.",
      readMore: "Читать статью",
      allGuides: "Все руководства (11)",
    },
  }[lang] || {
    productsHeading: "FIP Tedavisi Ürün Formları",
    allProducts: "Tüm Ürünleri İncele",
    guidesEyebrow: "Bilgi Merkezi",
    guidesHeading: "FIP Tedavisi ve Belirtileri Rehberi",
    guidesSubtitle:
      "Islak FIP, kuru FIP, erken belirtiler ve 90 günlük FIP tedavisi süreci hakkında detaylı bilgilendirme yazıları.",
    readMore: "Rehberi Oku",
    allGuides: "Tüm Rehber Yazıları",
  };

  return (
    <>
      <section className="hero">
        <HeroSlider images={heroImages} />
        <div className="hero__overlay-gradient" aria-hidden="true" />

        <div className="container hero__content fade-in">
          <h1 className="headline">{dict.home.heroTitle}</h1>
          <p className="hero__subtitle">{dict.home.heroSubtitle}</p>

          <div className="hero__actions">
            <Link className="button" href={getLocalizedPath("products", lang)}>
              {dict.nav.products}
            </Link>
            <Link className="button button--ghost" href={getLocalizedPath("fipTedavisi", lang)}>
              {dict.nav.treatment}
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container stack">
          <div className="section__header">
            <h2 className="headline">{copy.productsHeading}</h2>
          </div>
          <div className="grid-3">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} lang={lang} />
            ))}
          </div>
          <div className="section__footer">
            <Link className="button" href={getLocalizedPath("products", lang)}>
              {copy.allProducts}
            </Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: "#f8fafc" }}>
        <div className="container stack">
          <div className="section__header">
            <span className="eyebrow">{copy.guidesEyebrow}</span>
            <h2 className="headline">{copy.guidesHeading}</h2>
            <p className="subhead">{copy.guidesSubtitle}</p>
          </div>
          <div className="grid-2" style={{ gap: "24px" }}>
            {guides.slice(0, 6).map((guide) => (
              <article
                key={guide.key}
                className="card"
                style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "16px" }}
              >
                <div>
                  <h3 style={{ fontSize: "1.25rem", marginBottom: "10px", color: "var(--brand-deep)" }}>
                    {guide.title}
                  </h3>
                  <p className="subhead" style={{ fontSize: "0.95rem", margin: 0 }}>
                    {guide.summary}
                  </p>
                </div>
                <div>
                  <Link className="button button--ghost" href={guide.href}>
                    {copy.readMore}
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="section__footer">
            <Link className="button button--ghost" href={getLocalizedPath("guides", lang)}>
              {copy.allGuides}
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta">
            <div className="cta__content">
              <span className="eyebrow">{dict.nav.contact}</span>
              <h2 className="headline">{dict.home.ctaTitle || dict.nav.contact}</h2>
              <p className="subhead">{dict.home.ctaSubtitle || dict.common.tagline}</p>
            </div>
            <div className="cta__actions">
              <TrackedLink
                className="button"
                href={`mailto:${site.contact.email}`}
                eventName="email_click"
                eventParams={{ location: "home_cta", lang }}
              >
                {site.contact.email}
              </TrackedLink>
              <TrackedLink
                className="button button--ghost"
                href={`tel:${site.contact.phone}`}
                eventName="phone_click"
                eventParams={{ location: "home_cta", lang }}
              >
                {site.contact.phone}
              </TrackedLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
