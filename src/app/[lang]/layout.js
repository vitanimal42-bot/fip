import { IBM_Plex_Sans, IBM_Plex_Serif } from "next/font/google";
import Script from "next/script";
import { notFound } from "next/navigation";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import WhatsAppTakip from "@/components/WhatsAppTakip";
import JsonLd from "@/components/JsonLd";
import { getAllProducts } from "@/lib/products";
import { getDictionary } from "@/i18n/get-dictionary";
import { getSocialLinks } from "@/lib/social";
import { LOCALES, SITE_URL, getLocalizedPath } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";
import { getOrganizationSchema, getWebSiteSchema } from "@/lib/schema";

const heading = IBM_Plex_Serif({
  variable: "--font-heading",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "600", "700"],
});

const body = IBM_Plex_Sans({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
});

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!LOCALES.includes(lang)) {
    return {
      title: "404 | FIPGL23",
      robots: { index: false, follow: false },
    };
  }

  const base = buildMetadata({ lang, routeKey: "home" });
  const gscCode = process.env.NEXT_PUBLIC_GSC_VERIFICATION;

  return {
    metadataBase: new URL(SITE_URL),
    ...base,
    ...(gscCode ? { verification: { google: gscCode } } : {}),
  };
}

export default async function LocaleLayout({ children, params }) {
  const { lang } = await params;
  if (!LOCALES.includes(lang)) {
    notFound();
  }

  const dict = await getDictionary(lang);
  const socialLinks = getSocialLinks();
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  const productLinks = getAllProducts(lang).map((product) => ({
    label: product.name,
    href: getLocalizedPath("products", lang, product.slug),
  }));

  return (
    <html lang={lang}>
      <body className={`${heading.variable} ${body.variable} antialiased`}>
        <JsonLd data={getOrganizationSchema()} />
        <JsonLd data={getWebSiteSchema()} />
        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}
        <Header dict={dict} lang={lang} productLinks={productLinks} />
        <main>{children}</main>
        <Footer dict={dict} lang={lang} socialLinks={socialLinks} />
        <WhatsAppButton
          link={socialLinks[lang]?.whatsapp || socialLinks["tr"]?.whatsapp}
          lang={lang}
        />
        <WhatsAppTakip lang={lang} />
      </body>
    </html>
  );
}
