import Image from "next/image";
import Link from "next/link";
import { getLocalizedPath } from "@/lib/routes";

export default function ProductCard({ product, lang = "tr" }) {
  const heroImage = product?.heroImage || product?.images?.[0];

  const hasValidPrice =
    product?.price &&
    product?.price !== "" &&
    product?.price !== "NaN" &&
    !isNaN(parseFloat(product?.price));

  const altText =
    lang === "tr"
      ? `FIPGL23 ${product?.name || ""} ürün görseli`
      : lang === "en"
        ? `FIPGL23 ${product?.name || ""} product image`
        : `Изображение продукта FIPGL23 ${product?.name || ""}`;

  return (
    <article className="card card--product">
      {product?.badge && <span className="badge">{product.badge}</span>}

      <div className="product-card__media">
        {heroImage ? (
          <Image src={heroImage} alt={altText} width={240} height={240} />
        ) : null}
      </div>

      <h3 style={{ marginTop: "16px" }}>{product?.name}</h3>

      {product?.description && (
        <p className="subhead" style={{ marginTop: "8px" }}>
          {product.description}
        </p>
      )}

      {(product?.dosage || product?.weight) && (
        <p className="dosage-info" style={{ marginTop: "4px", fontSize: "0.9rem", color: "#666" }}>
          {product.dosage || product.weight} {product.unit && product.unit}
        </p>
      )}

      {hasValidPrice && (
        <div className="product-price" style={{ marginTop: "8px", fontWeight: "bold" }}>
          {product.price} {product.currency || "TL"}
        </div>
      )}

      <div className="card__footer" style={{ marginTop: 16 }}>
        <Link
          className="button button--ghost"
          href={getLocalizedPath("products", lang, product?.slug)}
        >
          {lang === "tr" ? "Detayları gör" : lang === "en" ? "View details" : "Подробнее"}
        </Link>
      </div>
    </article>
  );
}
