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
        "Kedilerde FIP belirtileri, ıslak ve kuru FIP ayrımı, teşhis testleri, beslenme, bulaşma önlemleri ve tedavi sonrası takip rehberleri.",
      readMore: "Yazıyı Oku",
      groups: [
        { priority: 1, heading: "Temel FIP Rehberleri" },
        { priority: 2, heading: "Teşhis, Nörolojik/Göz Tutulumu, Bulaşma ve Beslenme" },
        { priority: 3, heading: "Tedavi Sonrası Takip, Yavru Kediler ve Umut Hikâyeleri" },
      ],
    },
    en: {
      title: "FIP Knowledge Guides",
      subtitle:
        "Comprehensive guides covering FIP symptoms, wet vs. dry forms, Rivalta testing, nutrition, contagion precautions, and post-treatment monitoring.",
      readMore: "Read Guide",
      groups: [
        { priority: 1, heading: "Core FIP Guides" },
        { priority: 2, heading: "Diagnostics, Neurological/Ocular FIP, Contagion & Diet" },
        { priority: 3, heading: "Post-Treatment Monitoring, Kittens & Hope Stories" },
      ],
    },
    ru: {
      title: "Руководства по ФИП",
      subtitle:
        "Подробные материалы о симптомах ФИП у кошек, диагностике и тесте Ривальта, питании, мерах изоляции и наблюдении после лечения.",
      readMore: "Читать полностью",
      groups: [
        { priority: 1, heading: "Основные руководства по ФИП" },
        { priority: 2, heading: "Диагностика, неврологическая форма, изоляция и питание" },
        { priority: 3, heading: "Наблюдение после курса, ФИП у котят и истории надежды" },
      ],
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
        <div className="container stack" style={{ maxWidth: "1040px", gap: "56px" }}>
          {copy.groups.map((group) => {
            const items = guides.filter((g) => g.priority === group.priority);
            if (!items.length) return null;
            return (
              <div key={group.priority} className="stack" style={{ gap: "20px" }}>
                <h2 className="headline headline--sm" style={{ color: "var(--brand-deep)", margin: 0 }}>
                  {group.heading}
                </h2>
                <div className="grid-2" style={{ gap: "24px" }}>
                  {items.map((guide) => (
                    <article
                      key={guide.key}
                      className="card"
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        gap: "18px",
                      }}
                    >
                      <div>
                        <h3 style={{ fontSize: "1.28rem", marginBottom: "10px", color: "var(--brand-deep)" }}>
                          {guide.title}
                        </h3>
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
              </div>
            );
          })}

          <MedicalTrustBox lang={safeLang} />
        </div>
      </section>
    </>
  );
}
