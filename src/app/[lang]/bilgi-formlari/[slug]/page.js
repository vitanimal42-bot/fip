import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { getAllForms, getFormBySlug } from "@/lib/forms";
import { getDictionary } from "@/i18n/get-dictionary";
import { getFullUrl, getLocalizedPath, LOCALES } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";

export function generateStaticParams() {
  return LOCALES.flatMap((lang) =>
    getAllForms(lang).map((form) => ({ lang, slug: form.slug }))
  );
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const form = getFormBySlug(slug, lang);
  if (!form) {
    return { title: "404 | FIPGL23", robots: { index: false, follow: false } };
  }
  return buildMetadata({
    lang,
    routeKey: "forms",
    subSlug: slug,
    title: `${form.title} | FIPGL23`,
    description: form.summary,
  });
}

export default async function FormDetailPage({ params }) {
  const { lang, slug } = await params;
  const safeLang = LOCALES.includes(lang) ? lang : "tr";
  const dict = await getDictionary(safeLang);
  const form = getFormBySlug(slug, safeLang);

  if (!form) {
    notFound();
  }

  const breadcrumbs = [
    { name: dict.nav.home, url: getFullUrl("home", safeLang) },
    { name: dict.nav.forms, url: getFullUrl("forms", safeLang) },
    { name: form.title, url: getFullUrl("forms", safeLang, form.slug) },
  ];

  return (
    <>
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <PageHero title={form.title} subtitle={form.summary} image={form.heroImage} />
      <section className="section">
        <div className="container grid-2">
          <div className="stack">
            <div
              className="markdown"
              dangerouslySetInnerHTML={{ __html: form.contentHtml || "" }}
            />
          </div>
          <aside className="stack">
            <div className="card">
              <h2>{safeLang === "tr" ? "PDF Dosyası" : safeLang === "en" ? "PDF Document" : "PDF-файл"}</h2>
              <p className="subhead">
                {safeLang === "tr"
                  ? "Dosyayı bilgisayarınıza indirebilir veya yeni sekmede görüntüleyebilirsiniz."
                  : safeLang === "en"
                    ? "Download the document or open it in a new tab."
                    : "Скачайте файл или откройте его в новой вкладке."}
              </p>
              {form.pdfUrl ? (
                <a
                  className="button"
                  href={form.pdfUrl}
                  download={form.downloadName || undefined}
                  target="_blank"
                  rel="noreferrer"
                >
                  {dict.common.pdfDownload}
                </a>
              ) : (
                <p className="notice">{dict.common.prepared}</p>
              )}
              <Link className="button button--ghost" href={getLocalizedPath("forms", safeLang)}>
                {dict.nav.forms}
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
