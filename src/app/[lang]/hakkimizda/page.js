import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { getStaticPage } from "@/lib/statics";
import { getDictionary } from "@/i18n/get-dictionary";
import { getFullUrl } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return buildMetadata({ lang, routeKey: "about" });
}

export default async function HakkimizdaPage({ params }) {
  const { lang } = await params;
  const safeLang = ["tr", "en", "ru"].includes(lang) ? lang : "tr";
  const dict = await getDictionary(safeLang);
  const page = getStaticPage("hakkimizda", safeLang);

  if (!page) {
    notFound();
  }

  const contentParts = page.contentHtml.split("<hr>");

  const alt1 =
    safeLang === "tr"
      ? "FIPGL23 merkez ofis ve operasyon alanı"
      : safeLang === "en"
        ? "FIPGL23 office and operational center"
        : "Офис и операционный центр FIPGL23";
  const alt2 =
    safeLang === "tr"
      ? "FIPGL23 bilimsel araştırma ve destek ekibi"
      : safeLang === "en"
        ? "FIPGL23 scientific research and support team"
        : "Научно-исследовательская и сервисная команда FIPGL23";

  const breadcrumbs = [
    { name: dict.nav.home, url: getFullUrl("home", safeLang) },
    { name: dict.nav.about, url: getFullUrl("about", safeLang) },
  ];

  return (
    <div className="about-page">
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />

      {/* Banner Section */}
      <section
        style={{
          backgroundColor: "#f8fafc",
          padding: "160px 0 100px",
          textAlign: "center",
          backgroundImage: "url(/images/arka-plan-yumusak.webp)",
          backgroundSize: "cover",
          borderBottom: "1px solid rgba(0,0,0,0.05)",
        }}
      >
        <div className="container">
          <h1 className="headline headline--lg" style={{ color: "var(--brand-deep)", margin: 0 }}>
            {(page.eyebrow || page.title).toLocaleUpperCase(safeLang === "tr" ? "tr-TR" : safeLang)}
          </h1>
        </div>
      </section>

      <div className="section" style={{ background: "white", padding: "100px 0" }}>
        <div className="container stack" style={{ gap: "100px" }}>
          {/* Section 1 */}
          <section className="grid-2" style={{ alignItems: "flex-start", gap: "60px" }}>
            <div style={{ position: "relative" }}>
              <img
                src={page.image1 || "/images/fipgl23-ofis.webp"}
                alt={alt1}
                loading="lazy"
                style={{
                  width: "100%",
                  borderRadius: "20px",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                  objectFit: "cover",
                }}
              />
            </div>
            <div className="stack" style={{ gap: "20px" }}>
              <div
                className="markdown"
                style={{
                  fontSize: "0.95rem",
                  lineHeight: "1.7",
                  color: "#666",
                  textAlign: "justify",
                }}
                dangerouslySetInnerHTML={{ __html: contentParts[0] }}
              />
            </div>
          </section>

          {/* Section 2 */}
          <section
            className="grid-2"
            style={{
              gridTemplateColumns: "1.6fr 1fr",
              alignItems: "center",
              gap: "60px",
            }}
          >
            <div className="stack" style={{ gap: "30px" }}>
              <h2
                style={{
                  color: "#3498db",
                  fontSize: "2.4rem",
                  fontFamily: "sans-serif",
                  lineHeight: "1.2",
                  fontWeight: "600",
                  maxWidth: "90%",
                }}
              >
                {page.subtitle}
              </h2>
              <div
                className="markdown"
                style={{
                  columnCount: 2,
                  columnGap: "30px",
                  fontSize: "0.9rem",
                  lineHeight: "1.6",
                  color: "#777",
                }}
                dangerouslySetInnerHTML={{ __html: contentParts[1] || "" }}
              />
            </div>
            <div style={{ position: "relative" }}>
              <img
                src={page.image2 || "/images/fipgl23-ekip.webp"}
                alt={alt2}
                loading="lazy"
                style={{
                  width: "100%",
                  borderRadius: "20px",
                  boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
                }}
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
