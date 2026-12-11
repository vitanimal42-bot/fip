import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/ProductGallery";
import JsonLd from "@/components/JsonLd";
import TrackedLink from "@/components/TrackedLink";
import { site } from "@/data/content";
import { getAllProducts, getProductBySlug } from "@/lib/products";
import { getDictionary } from "@/i18n/get-dictionary";
import { getExchangeRates, formatPrice } from "@/lib/currency";
import { getSocialLinks } from "@/lib/social";
import { getFullUrl, getLocalizedPath } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";
import { getBreadcrumbSchema, getProductSchema } from "@/lib/schema";

export async function generateStaticParams() {
  const locales = ["tr", "en", "ru"];
  const products = getAllProducts("tr");

  return locales.flatMap((lang) =>
    products.map((product) => ({ lang, slug: product.slug }))
  );
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const product = getProductBySlug(slug, lang);
  if (!product) {
    return { title: "404 | FIPGL23", robots: { index: false, follow: false } };
  }

  return buildMetadata({
    lang,
    routeKey: "products",
    pageKey: slug,
    subSlug: slug,
    ogImage: product.heroImage || undefined,
  });
}

export default async function ProductDetailPage({ params }) {
  const { lang, slug } = await params;
  const safeLang = ["tr", "en", "ru"].includes(lang) ? lang : "tr";
  const dict = await getDictionary(safeLang);
  const product = getProductBySlug(slug, safeLang);

  if (!product) {
    notFound();
  }

  const exchangeRates = await getExchangeRates();
  const socialData = getSocialLinks();
  const links = socialData[safeLang] || socialData["tr"] || {};

  const breadcrumbs = [
    { name: dict.nav.home, url: getFullUrl("home", safeLang) },
    { name: dict.nav.products, url: getFullUrl("products", safeLang) },
    { name: product.name, url: getFullUrl("products", safeLang, product.slug) },
  ];

  return (
    <>
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={getProductSchema(product, safeLang, exchangeRates)} />

      <section className="section" style={{ paddingBottom: 0, marginTop: "40px" }}>
        <div className="container">
          <div className="grid-2" style={{ gap: "60px", alignItems: "start" }}>
            {/* LEFT: Gallery */}
            <div className="stack">
              <ProductGallery
                images={Array.from(new Set([product.heroImage, ...(product.images || [])].filter(Boolean)))}
                productName={product.name}
                badge={product.badge}
                lang={safeLang}
              />

              <div className="card card--soft" style={{ marginTop: "24px" }}>
                <h3 style={{ fontSize: "1.2rem", color: "var(--brand-deep)", marginBottom: "16px" }}>
                  {safeLang === "tr" ? "Öne Çıkan Özellikler" : safeLang === "en" ? "Key Features" : "Основные особенности"}
                </h3>
                {product.details.length ? (
                  <ul className="list">
                    {product.details.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="subhead">High purity, laboratory-approved formula.</p>
                )}
              </div>

              {/* Price List Card */}
              <div className="card" style={{ marginTop: "24px", borderLeft: "6px solid var(--hope)" }}>
                <h3 style={{ marginBottom: "20px" }}>
                  {safeLang === "tr" ? "Güncel Fiyat Listesi" : safeLang === "en" ? "Current Price List" : "Текущий прайс-лист"}
                </h3>
                <div className="stack" style={{ gap: "12px" }}>
                  {product.priceList.map((row) => {
                    const isValidPrice =
                      row.price &&
                      row.price !== "" &&
                      row.price !== "NaN" &&
                      !isNaN(parseFloat(row.price));

                    return (
                      <div
                        key={`${row.name}-${row.weight}`}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "16px",
                          background: "var(--warm-bg)",
                          borderRadius: "12px",
                          border: "1px solid rgba(0,0,0,0.05)",
                        }}
                      >
                        <div>
                          <strong style={{ color: "var(--brand-deep)", display: "block" }}>{row.name}</strong>
                          {(row.weight || row.unit) && (
                            <span style={{ fontSize: "0.9rem", opacity: 0.8 }}>
                              {row.weight} {row.weight && row.unit && "|"} {row.unit}
                            </span>
                          )}
                        </div>

                        {isValidPrice && (
                          <div style={{ fontWeight: "700", fontSize: "1.2rem", color: "var(--ink)" }}>
                            {formatPrice(row.price, exchangeRates.rates, safeLang)}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT: Info & Actions */}
            <div className="stack">
              <div>
                <h1 className="headline" style={{ fontSize: "2.5rem", marginBottom: "24px" }}>
                  {product.name}
                </h1>
                <div
                  className="markdown"
                  style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "var(--ink-soft)" }}
                  dangerouslySetInnerHTML={{ __html: product.contentHtml || "" }}
                />
              </div>

              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginTop: "24px" }}>
                <TrackedLink
                  className="button"
                  eventName="whatsapp_click"
                  eventParams={{ location: "product_detail", product: product.slug, lang: safeLang }}
                  href={`${links.whatsapp}?text=${encodeURIComponent(
                    safeLang === "tr"
                      ? `Merhaba, ${product.name} hakkında bilgi almak istiyorum.`
                      : safeLang === "en"
                        ? `Hello, I want to get information about ${product.name}.`
                        : `Здравствуйте, я хочу получить информацию о ${product.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {safeLang === "tr" ? "WhatsApp ile Sipariş" : safeLang === "en" ? "Order via WhatsApp" : "Заказать через WhatsApp"}
                </TrackedLink>
                <TrackedLink
                  className="button button--ghost"
                  href={`mailto:${site.contact.email}`}
                  eventName="email_click"
                  eventParams={{ location: "product_detail", product: product.slug, lang: safeLang }}
                >
                  {safeLang === "tr" ? "E-posta Gönder" : safeLang === "en" ? "Send Email" : "Отправить письмо"}
                </TrackedLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detail Section: Dosage */}
      <section className="section">
        <div className="container stack">
          <div className="section__header">
            <span className="eyebrow" style={{ justifyContent: "center" }}>
              {safeLang === "tr" ? "Kullanım Kılavuzu" : safeLang === "en" ? "User Guide" : "Руководство"}
            </span>
            <h2 className="headline" style={{ fontSize: "2rem" }}>
              {safeLang === "tr" ? "Dozaj ve Uygulama" : safeLang === "en" ? "Dosage and Application" : "Дозировка и применение"}
            </h2>
            <p className="subhead">
              {product.dosageSubhead ||
                (safeLang === "tr"
                  ? product.slug === "enjektable"
                    ? "Kedinizin ağırlığına göre 24 saatte bir önerilen kullanım miktarları."
                    : "Kedinizin ağırlığına göre önerilen kullanım miktarları."
                  : safeLang === "en"
                    ? product.slug === "enjektable"
                      ? "Recommended usage amounts every 24 hours according to your cat's weight."
                      : "Recommended usage amounts according to your cat's weight."
                    : product.slug === "enjektable"
                      ? "Рекомендуемые дозировки каждые 24 часа в зависимости от веса вашей кошки."
                      : "Рекомендуемые дозировки в зависимости от веса вашей кошки.")}
            </p>
          </div>

          <div className="grid-3">
            {product.dosageCards.map((card) => {
              const getCardColor = (weight, pSlug) => {
                if (pSlug !== "kapsul-sise-form" && pSlug !== "kapsul-blister-form")
                  return { bg: "var(--brand)", shadow: "rgba(52, 152, 219, 0.3)" };

                const w = weight.replace(/\s+/g, "");
                if (w.includes("0-1")) return { bg: "#f39c12", shadow: "rgba(243, 156, 18, 0.3)" };
                if (w.includes("1-2")) return { bg: "#3498db", shadow: "rgba(52, 152, 219, 0.3)" };
                if (w.includes("2-3")) return { bg: "#27ae60", shadow: "rgba(39, 174, 96, 0.3)" };
                if (w.includes("3-4")) return { bg: "#f1c40f", shadow: "rgba(241, 196, 15, 0.3)" };
                if (w.includes("4-5")) return { bg: "#8e44ad", shadow: "rgba(142, 68, 173, 0.3)" };
                if (w.includes("5-6")) return { bg: "#e74c3c", shadow: "rgba(231, 76, 60, 0.3)" };
                return { bg: "var(--brand)", shadow: "rgba(52, 152, 219, 0.3)" };
              };

              const cardStyle = getCardColor(card.weight, product.slug);

              return (
                <div className="card card--soft" key={card.weight} style={{ textAlign: "center" }}>
                  <div
                    style={{
                      background: cardStyle.bg,
                      color: "white",
                      display: "inline-block",
                      padding: "8px 24px",
                      borderRadius: "20px",
                      fontWeight: "bold",
                      marginBottom: "20px",
                      boxShadow: `0 4px 12px ${cardStyle.shadow}`,
                    }}
                  >
                    {card.weight}
                  </div>
                  <ul className="list" style={{ textAlign: "left" }}>
                    {card.lines.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--dark" style={{ marginBottom: "-100px", paddingBottom: "140px" }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center" }}>
            <div>
              <h2 className="headline" style={{ color: "white" }}>
                {safeLang === "tr"
                  ? "Kafanızda soru işareti kalmasın."
                  : safeLang === "en"
                    ? "Leave no questions in your mind."
                    : "Пусть у вас не останется вопросов."}
              </h2>
              <p className="subhead" style={{ color: "rgba(255,255,255,0.8)", margin: 0 }}>
                {safeLang === "tr"
                  ? "Tedavi sürecinde her zaman yanınızdayız."
                  : safeLang === "en"
                    ? "We are always with you during the treatment."
                    : "Мы всегда с вами в процессе лечения."}
              </p>
            </div>
            <div style={{ justifySelf: "end" }}>
              <Link
                className="button"
                style={{ background: "white", color: "var(--brand-deep)" }}
                href={getLocalizedPath("contact", safeLang)}
              >
                {dict.nav.contact}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
