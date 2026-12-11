import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return buildMetadata({
    lang,
    routeKey: "farmakovijilans",
    title: "Farmakovijilans | FIPGL23",
    description: "FIPGL23 ürün kullanımı sırasında görülen istenmeyen etkileri bildirme formu.",
    noIndex: true,
  });
}

const fields = [
  { name: "fullName", placeholder: "İsim Soyisim", required: true },
  { name: "phone", placeholder: "Telefon", required: true },
  { name: "email", type: "email", placeholder: "E-posta Adresi", required: true },
  { name: "address", placeholder: "Adres", required: true },
  { name: "product", placeholder: "Ürün İsmi", required: true },
  { name: "purchase", placeholder: "Satın Alınan Yer", required: true },
  {
    name: "message",
    type: "textarea",
    placeholder: "Sorunun Tanımı",
    required: false,
  },
];

export default function PharmacovigilancePage() {
  return (
    <>
      <PageHero
        title="Farmakovijilans"
        subtitle="Ürün kullanımı sırasında görülen istenmeyen etkileri bildirin."
        image="/images/fip-granulom-semasi.webp"
      />
      <section className="section">
        <div className="container grid-2">
          <div className="stack">
            <p className="subhead">
              Farmakovijilans, veteriner ürünlerin kullanımı sırasında ortaya
              çıkabilecek istenmeyen etkilerin izlenmesi, değerlendirilmesi ve
              önlenmesiyle ilgilenir.
            </p>
            <p className="subhead">
              Ürünleri kullanmadan önce web sitemizdeki bilgileri dikkatlice
              okumanız önemlidir. Olumsuz bir etki gözlemlerseniz formu doldurun.
            </p>
          </div>
          <div className="card">
            <ContactForm
              title="Farmakovijilans Formu"
              description="Lütfen tüm alanları doldurun."
              fields={fields}
              submitLabel="Mesajı Gönder"
            />
          </div>
        </div>
      </section>
    </>
  );
}
