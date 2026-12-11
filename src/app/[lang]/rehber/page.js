import Link from "next/link";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import MedicalTrustBox from "@/components/MedicalTrustBox";
import { getDictionary } from "@/i18n/get-dictionary";
import { getAllGuides } from "@/lib/guides";
import { getFullUrl, LOCALES } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return buildMetadata({ lang, routeKey: "guides" });
}

export default async function GuidesHubPage({ params }) {
  const { lang } = await params;
  const safeLang = LOCALES.includes(lang) ? lang : "tr";
  const dict = await getDictionary(safeLang);
  const guides = getAllGuides(safeLang);

  const copy = {
    tr: {
      title: "FIP Bilgi Rehberi",
      subtitle:
        "Kedilerde FIP belirtileri, ıslak ve kuru FIP ayrımı ile 90 günlük tedavi süreci hakkında kapsamlı bilgilendirme yazıları.",
      readMore: "Yazıyı Oku",
    },
    en: {
      title: "FIP Knowledge Guides",
      subtitle:
        "Comprehensive guides on cat FIP symptoms, wet vs. dry FIP forms, and the 90-day treatment duration.",
      readMore: "Read Guide",
    },
    ru: {
      title: "Руководства по ФИП",
      subtitle:
        "Подробные статьи о симптомах ФИП у кошек, влажной и сухой формах и 90-дневном курсе лечения.",
      readMore: "Читать полностью",
    },
  }[safeLang];

  const breadcrumbs = [
    { name: dict.nav.home, url: getFullUrl("home", safeLang) },
    { name: copy.title, url: getFullUrl("guides", safeLang) },
  ];

  return (
    <>
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <PageHero title={copy.title} subtitle={copy.subtitle} />
      <section className="section">
        <div className="container stack" style={{ maxWidth: "1000px" }}>
          <div className="grid-2" style={{ gap: "24px" }}>
            {guides.map((guide) => (
              <article
                key={guide.key}
                className="card"
                style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "18px" }}
              >
                <div>
                  <h2 style={{ fontSize: "1.35rem", marginBottom: "10px", color: "var(--brand-deep)" }}>
                    {guide.title}
                  </h2>
                  <p className="subhead" style={{ margin: 0, lineHeight: 1.65 }}>
                    {guide.summary}
                  </p>
                </div>
                <div>
                  <Link className="button" href={guide.href}>
                    {copy.readMore}
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <MedicalTrustBox lang={safeLang} />
        </div>
      </section>
    </>
  );
}
