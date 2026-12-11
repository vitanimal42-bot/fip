import PageHero from "@/components/PageHero";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return buildMetadata({
    lang,
    routeKey: "arge",
    title: "Ar-Ge | FIPGL23",
    description: "FIPGL23 araştırma ve geliştirme sayfası.",
    noIndex: true,
  });
}

export default function ArgePage() {
  return (
    <>
      <PageHero
        title="Ar-Ge"
        subtitle="Araştırma ve geliştirme odaklı bilgi ve projeler yakında."
        image="/images/fipgl23-ofis.webp"
      />
      <section className="section">
        <div className="container card">
          <p className="subhead">
            Bu sayfanın içeriği güncelleniyor. Yeni çalışmalar ve bilimsel
            paylaşımlar kısa sürede eklenecek.
          </p>
        </div>
      </section>
    </>
  );
}
