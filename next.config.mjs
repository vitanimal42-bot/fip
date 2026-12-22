/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // Legacy ad link redirect -> /tr/fip-nedir
      {
        source: "/fip/bilgi",
        destination: "/tr/fip-nedir",
        statusCode: 301,
      },
      // Tablet form shutdown -> 301 redirect to Products
      {
        source: "/tr/urunlerimiz/tablet-form",
        destination: "/tr/urunlerimiz",
        statusCode: 301,
      },
      {
        source: "/en/urunlerimiz/tablet-form",
        destination: "/en/products",
        statusCode: 301,
      },
      {
        source: "/en/products/tablet-form",
        destination: "/en/products",
        statusCode: 301,
      },
      {
        source: "/ru/urunlerimiz/tablet-form",
        destination: "/ru/produkty",
        statusCode: 301,
      },
      {
        source: "/ru/produkty/tablet-form",
        destination: "/ru/produkty",
        statusCode: 301,
      },

      // Legacy Turkish slugs on /en/* -> localized English URLs (301)
      { source: "/en/hakkimizda", destination: "/en/about", statusCode: 301 },
      { source: "/en/fip-nedir", destination: "/en/what-is-fip", statusCode: 301 },
      { source: "/en/fip-tedavisi", destination: "/en/fip-treatment", statusCode: 301 },
      { source: "/en/urunlerimiz", destination: "/en/products", statusCode: 301 },
      { source: "/en/urunlerimiz/:slug", destination: "/en/products/:slug", statusCode: 301 },
      { source: "/en/sss", destination: "/en/faq", statusCode: 301 },
      { source: "/en/bilgi-formlari", destination: "/en/information-forms", statusCode: 301 },
      { source: "/en/bilgi-formlari/:slug", destination: "/en/information-forms/:slug", statusCode: 301 },
      { source: "/en/iletisim", destination: "/en/contact", statusCode: 301 },
      { source: "/en/urun-iade-politikasi", destination: "/en/return-policy", statusCode: 301 },
      { source: "/en/rehber", destination: "/en/guides", statusCode: 301 },
      { source: "/en/rehber/:slug", destination: "/en/guides/:slug", statusCode: 301 },

      // Legacy Turkish slugs on /ru/* -> localized Russian URLs (301)
      { source: "/ru/hakkimizda", destination: "/ru/o-nas", statusCode: 301 },
      { source: "/ru/fip-nedir", destination: "/ru/chto-takoe-fip", statusCode: 301 },
      { source: "/ru/fip-tedavisi", destination: "/ru/lechenie-fip", statusCode: 301 },
      { source: "/ru/urunlerimiz", destination: "/ru/produkty", statusCode: 301 },
      { source: "/ru/urunlerimiz/:slug", destination: "/ru/produkty/:slug", statusCode: 301 },
      { source: "/ru/sss", destination: "/ru/voprosy-i-otvety", statusCode: 301 },
      { source: "/ru/bilgi-formlari", destination: "/ru/informatsionnye-formy", statusCode: 301 },
      { source: "/ru/bilgi-formlari/:slug", destination: "/ru/informatsionnye-formy/:slug", statusCode: 301 },
      { source: "/ru/iletisim", destination: "/ru/kontakty", statusCode: 301 },
      { source: "/ru/urun-iade-politikasi", destination: "/ru/politika-vozvrata", statusCode: 301 },
      { source: "/ru/rehber", destination: "/ru/rukovodstva", statusCode: 301 },
      { source: "/ru/rehber/:slug", destination: "/ru/rukovodstva/:slug", statusCode: 301 },
    ];
  },
  async rewrites() {
    return [
      // English clean URLs -> internal App Router routes
      { source: "/en/about", destination: "/en/hakkimizda" },
      { source: "/en/what-is-fip", destination: "/en/fip-nedir" },
      { source: "/en/fip-treatment", destination: "/en/fip-tedavisi" },
      { source: "/en/products", destination: "/en/urunlerimiz" },
      { source: "/en/products/:slug", destination: "/en/urunlerimiz/:slug" },
      { source: "/en/faq", destination: "/en/sss" },
      { source: "/en/information-forms", destination: "/en/bilgi-formlari" },
      { source: "/en/information-forms/:slug", destination: "/en/bilgi-formlari/:slug" },
      { source: "/en/contact", destination: "/en/iletisim" },
      { source: "/en/return-policy", destination: "/en/urun-iade-politikasi" },
      { source: "/en/guides", destination: "/en/rehber" },
      { source: "/en/guides/:slug", destination: "/en/rehber/:slug" },

      // Russian clean URLs -> internal App Router routes
      { source: "/ru/o-nas", destination: "/ru/hakkimizda" },
      { source: "/ru/chto-takoe-fip", destination: "/ru/fip-nedir" },
      { source: "/ru/lechenie-fip", destination: "/ru/fip-tedavisi" },
      { source: "/ru/produkty", destination: "/ru/urunlerimiz" },
      { source: "/ru/produkty/:slug", destination: "/ru/urunlerimiz/:slug" },
      { source: "/ru/voprosy-i-otvety", destination: "/ru/sss" },
      { source: "/ru/informatsionnye-formy", destination: "/ru/bilgi-formlari" },
      { source: "/ru/informatsionnye-formy/:slug", destination: "/ru/bilgi-formlari/:slug" },
      { source: "/ru/kontakty", destination: "/ru/iletisim" },
      { source: "/ru/politika-vozvrata", destination: "/ru/urun-iade-politikasi" },
      { source: "/ru/rukovodstva", destination: "/ru/rehber" },
      { source: "/ru/rukovodstva/:slug", destination: "/ru/rehber/:slug" },
    ];
  },
};

export default nextConfig;
