import PageHero from "@/components/PageHero";
import ProductCard from "@/components/ProductCard";
import JsonLd from "@/components/JsonLd";
import { getAllProducts } from "@/lib/products";
import { getDictionary } from "@/i18n/get-dictionary";
import { getFullUrl } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return buildMetadata({ lang, routeKey: "products" });
}

export default async function ProductsPage({ params }) {
  const { lang } = await params;
  const safeLang = ["tr", "en", "ru"].includes(lang) ? lang : "tr";
  const dict = await getDictionary(safeLang);
  const products = getAllProducts(safeLang);

  const breadcrumbs = [
    { name: dict.nav.home, url: getFullUrl("home", safeLang) },
    { name: dict.nav.products, url: getFullUrl("products", safeLang) },
  ];

  return (
    <>
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <PageHero
        title={dict.nav.products}
        subtitle={
          safeLang === "tr"
            ? "Farklı uygulama formlarında FIPGL23 ürünleri."
            : safeLang === "en"
              ? "FIPGL23 products in different application forms."
              : "Продукты FIPGL23 в различных формах применения."
        }
      />
      <section className="section">
        <div className="container grid-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} lang={safeLang} />
          ))}
        </div>
      </section>
    </>
  );
}
