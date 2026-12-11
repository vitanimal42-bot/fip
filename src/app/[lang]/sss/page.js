import fs from "fs";
import path from "path";
import JsonLd from "@/components/JsonLd";
import MedicalTrustBox from "@/components/MedicalTrustBox";
import { getDictionary } from "@/i18n/get-dictionary";
import { getFullUrl } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";
import { getBreadcrumbSchema, getFaqSchema } from "@/lib/schema";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return buildMetadata({ lang, routeKey: "faq" });
}

export default async function SSSPage({ params }) {
  const { lang } = await params;
  const safeLang = ["tr", "en", "ru"].includes(lang) ? lang : "tr";
  const dict = await getDictionary(safeLang);

  const faqPath = path.join(process.cwd(), "src", "i18n", "faqs", `${safeLang}.json`);
  let faqs = [];
  if (fs.existsSync(faqPath)) {
    faqs = JSON.parse(fs.readFileSync(faqPath, "utf8"));
  }

  const midPoint = Math.ceil(faqs.length / 2);
  const col1 = faqs.slice(0, midPoint);
  const col2 = faqs.slice(midPoint);

  const heading =
    safeLang === "tr"
      ? "FIP Hakkında Sık Sorulan Sorular"
      : safeLang === "en"
        ? "Frequently Asked Questions About FIP"
        : "Часто задаваемые вопросы о ФИП";

  const breadcrumbs = [
    { name: dict.nav.home, url: getFullUrl("home", safeLang) },
    { name: dict.nav.faq, url: getFullUrl("faq", safeLang) },
  ];

  return (
    <div className="section">
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      {faqs.length > 0 && <JsonLd data={getFaqSchema(faqs)} />}

      <div className="container stack">
        <div className="section__header">
          <span className="eyebrow">
            {safeLang === "tr" ? "Merak Edilenler" : safeLang === "en" ? "Common Questions" : "Обычные вопросы"}
          </span>
          <h1 className="headline headline--lg">{heading}</h1>
          <p className="subhead">
            {safeLang === "tr"
              ? "FIP hastalığı süreci, tedavi ve bakım ile ilgili uzman cevapları."
              : safeLang === "en"
                ? "Expert answers about FIP disease process, treatment, and care."
                : "Экспертные ответы о процессе заболевания ФИП, лечении и уходе."}
          </p>
        </div>

        <div className="grid-2" style={{ alignItems: "start" }}>
          <div className="stack">
            {col1.map((faq, index) => (
              <details
                key={`c1-${index}`}
                className="card"
                style={{ padding: "24px", cursor: "pointer", listStyle: "none" }}
              >
                <summary
                  style={{
                    fontWeight: "700",
                    fontSize: "1.1rem",
                    color: "var(--brand-deep)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  {faq.question}
                  <span className="icon" style={{ color: "var(--hope)" }} aria-hidden="true">
                    ▼
                  </span>
                </summary>
                <div
                  className="markdown"
                  style={{
                    marginTop: "16px",
                    paddingTop: "16px",
                    borderTop: "1px solid rgba(0,0,0,0.05)",
                    cursor: "default",
                  }}
                >
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>

          <div className="stack">
            {col2.map((faq, index) => (
              <details
                key={`c2-${index}`}
                className="card"
                style={{ padding: "24px", cursor: "pointer", listStyle: "none" }}
              >
                <summary
                  style={{
                    fontWeight: "700",
                    fontSize: "1.1rem",
                    color: "var(--brand-deep)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  {faq.question}
                  <span className="icon" style={{ color: "var(--hope)" }} aria-hidden="true">
                    ▼
                  </span>
                </summary>
                <div
                  className="markdown"
                  style={{
                    marginTop: "16px",
                    paddingTop: "16px",
                    borderTop: "1px solid rgba(0,0,0,0.05)",
                    cursor: "default",
                  }}
                >
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>

        <MedicalTrustBox lang={safeLang} />
      </div>
    </div>
  );
}
