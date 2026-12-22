import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import MedicalTrustBox from "@/components/MedicalTrustBox";
import { getDictionary } from "@/i18n/get-dictionary";
import { getAllGuides, getGuideBySlug } from "@/lib/guides";
import { getSocialLinks } from "@/lib/social";
import { getFullUrl, getLocalizedPath, LOCALES } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";
import {
  getArticleSchema,
  getBreadcrumbSchema,
  getMedicalWebPageSchema,
} from "@/lib/schema";

export async function generateStaticParams() {
  return LOCALES.flatMap((lang) =>
    getAllGuides(lang).map((guide) => ({ lang, slug: guide.slug }))
  );
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  if (!LOCALES.includes(lang)) {
    return { title: "404 | FIPGL23", robots: { index: false, follow: false } };
  }
  const guide = getGuideBySlug(slug, lang);

  if (!guide) {
    return { title: "404 | FIPGL23", robots: { index: false, follow: false } };
  }

  return buildMetadata({
    lang,
    routeKey: "guides",
    subSlug: guide.slugs,
    title: guide.metaTitle,
    description: guide.metaDescription,
    type: "article",
  });
}

export default async function GuideDetailPage({ params }) {
  const { lang, slug } = await params;
  const safeLang = LOCALES.includes(lang) ? lang : "tr";
  const dict = await getDictionary(safeLang);
  const guide = getGuideBySlug(slug, safeLang);

  if (!guide) {
    notFound();
  }

  const allGuides = getAllGuides(safeLang);
  const relatedGuideItems = (guide.relatedGuides || [])
    .map((key) => allGuides.find((item) => item.key === key))
    .filter(Boolean);

  const socialData = getSocialLinks();
  const youtubeUrl =
    socialData[safeLang]?.youtube ||
    socialData["tr"]?.youtube ||
    "https://www.youtube.com/@fipgl23turkiye";

  const pageUrl = getFullUrl("guides", safeLang, guide.slug);
  const guidesHubTitle =
    safeLang === "tr" ? "FIP Rehberi" : safeLang === "en" ? "FIP Guides" : "Руководства по ФИП";

  const breadcrumbs = [
    { name: dict.nav.home, url: getFullUrl("home", safeLang) },
    { name: guidesHubTitle, url: getFullUrl("guides", safeLang) },
    { name: guide.title, url: pageUrl },
  ];

  const mainSchema = guide.isStory
    ? getArticleSchema({
        title: guide.metaTitle,
        description: guide.metaDescription,
        url: pageUrl,
        lang: safeLang,
        dateModified: guide.dateModified,
      })
    : getMedicalWebPageSchema({
        title: guide.metaTitle,
        description: guide.metaDescription,
        url: pageUrl,
        lang: safeLang,
        dateModified: guide.dateModified,
      });

  const youtubeBoxCopy = {
    tr: {
      title: "YouTube Kanalımızda Umut Hikâyelerini İzleyin",
      desc: "FIP sürecinden başarıyla geçen kedilerin ve ailelerinin deneyimlerini, bilgilendirici videolarımızı YouTube kanalımızdan izleyebilirsiniz.",
      cta: "FIPGL23 YouTube Kanalına Git",
    },
    en: {
      title: "Watch Community Stories on YouTube",
      desc: "Explore recovery journeys and informative FIP care videos shared on our official YouTube channel.",
      cta: "Visit FIPGL23 YouTube Channel",
    },
    ru: {
      title: "Истории выздоровления на нашем канале YouTube",
      desc: "Смотрите реальные истории кошек и полезные видеоматериалы об уходе при ФИП на нашем официальном канале YouTube.",
      cta: "Перейти на канал YouTube FIPGL23",
    },
  }[safeLang];

  return (
    <article className="fip-article">
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={mainSchema} />

      <section
        style={{
          backgroundColor: "var(--brand-deep)",
          padding: "110px 0 60px",
          textAlign: "center",
          color: "#ffffff",
        }}
      >
        <div className="container" style={{ maxWidth: "840px" }}>
          <span className="eyebrow" style={{ color: "#bfdbfe", marginBottom: "12px", display: "inline-block" }}>
            {guidesHubTitle}
          </span>
          <h1 className="headline headline--lg" style={{ color: "#ffffff", marginBottom: "16px" }}>
            {guide.title}
          </h1>
          <p className="subhead" style={{ color: "rgba(255,255,255,0.92)", margin: "0 auto", maxWidth: "700px" }}>
            {guide.summary}
          </p>
        </div>
      </section>

      <section className="section" style={{ padding: "56px 0", background: "#ffffff" }}>
        <div className="container" style={{ maxWidth: "820px" }}>
          <div className="stack" style={{ gap: "36px" }}>
            {guide.sections.map((section) => (
              <section key={section.heading}>
                <h2
                  className="headline headline--sm"
                  style={{ color: "var(--brand-deep)", marginBottom: "16px" }}
                >
                  {section.heading}
                </h2>
                <div className="markdown" style={{ fontSize: "1.06rem", lineHeight: "1.8", color: "#334155" }}>
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx} style={{ marginBottom: "14px" }}>
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {guide.isStory && (
            <div
              style={{
                marginTop: "40px",
                padding: "28px",
                borderRadius: "16px",
                backgroundColor: "#fef2f2",
                border: "1px solid #fecaca",
              }}
            >
              <h2 style={{ fontSize: "1.2rem", color: "#991b1b", margin: "0 0 10px" }}>
                {youtubeBoxCopy.title}
              </h2>
              <p style={{ color: "#7f1d1d", margin: "0 0 18px", lineHeight: 1.65 }}>
                {youtubeBoxCopy.desc}
              </p>
              <a
                className="button"
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ backgroundColor: "#dc2626", borderColor: "#dc2626", color: "#ffffff" }}
              >
                {youtubeBoxCopy.cta}
              </a>
            </div>
          )}

          <div
            style={{
              marginTop: "40px",
              padding: "24px",
              borderRadius: "14px",
              backgroundColor: "#f1f5f9",
            }}
          >
            <h2 style={{ fontSize: "1.15rem", color: "var(--brand-deep)", margin: "0 0 14px" }}>
              {safeLang === "tr"
                ? "İlgili Sayfalar ve Rehberler"
                : safeLang === "en"
                  ? "Related Pages & Guides"
                  : "Связанные разделы и статьи"}
            </h2>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {relatedGuideItems.map((rel) => (
                <Link key={rel.key} className="button button--ghost" href={rel.href}>
                  {rel.title}
                </Link>
              ))}
              {(guide.extraLinks || []).map((ext) => (
                <Link
                  key={ext.routeKey}
                  className="button button--ghost"
                  href={getLocalizedPath(ext.routeKey, safeLang)}
                >
                  {ext.label}
                </Link>
              ))}
            </div>
          </div>

          <MedicalTrustBox lang={safeLang} dateModified={guide.dateModified} />
        </div>
      </section>
    </article>
  );
}
