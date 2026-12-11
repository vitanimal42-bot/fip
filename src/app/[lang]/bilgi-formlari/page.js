import JsonLd from "@/components/JsonLd";
import { getAllForms } from "@/lib/forms";
import { getDictionary } from "@/i18n/get-dictionary";
import { getFullUrl } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return buildMetadata({ lang, routeKey: "forms" });
}

export default async function FormsPage({ params }) {
  const { lang } = await params;
  const safeLang = ["tr", "en", "ru"].includes(lang) ? lang : "tr";
  const dict = await getDictionary(safeLang);
  const forms = getAllForms(safeLang);

  const breadcrumbs = [
    { name: dict.nav.home, url: getFullUrl("home", safeLang) },
    { name: dict.nav.forms, url: getFullUrl("forms", safeLang) },
  ];

  return (
    <>
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <section className="section" style={{ marginTop: "40px" }}>
        <div className="container stack">
          <div className="section__header">
            <h1 className="headline">{dict.nav.forms}</h1>
            <p className="subhead">{dict.common.tagline}</p>
          </div>
          <div className="grid-3">
            {forms.map((form) => (
              <article
                className="card"
                key={form.slug}
                style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
              >
                <div>
                  <h2 style={{ fontSize: "1.2rem", marginBottom: "8px", color: "var(--brand-deep)" }}>
                    {form.title}
                  </h2>
                  <p className="subhead">{form.summary}</p>
                </div>
                <div className="hero__cta" style={{ marginTop: "20px" }}>
                  {form.pdfUrl ? (
                    <a className="button" href={form.pdfUrl} target="_blank" rel="noreferrer">
                      {dict.common.pdfDownload}
                    </a>
                  ) : (
                    <span className="subhead" style={{ fontSize: "0.9rem", opacity: 0.6 }}>
                      {dict.common.prepared}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
