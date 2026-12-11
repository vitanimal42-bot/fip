import Link from "next/link";

export default function LocaleNotFound() {
  return (
    <section className="section" style={{ minHeight: "60vh", display: "grid", placeItems: "center" }}>
      <div className="container" style={{ maxWidth: "600px", textAlign: "center" }}>
        <div className="card" style={{ padding: "48px 32px" }}>
          <span className="eyebrow">404</span>
          <h1 className="headline headline--md" style={{ marginBottom: "16px" }}>
            Sayfa Bulunamadı / Page Not Found
          </h1>
          <p className="subhead" style={{ marginBottom: "28px" }}>
            Aradığınız içerik taşınmış olabilir veya mevcut değildir.
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link className="button" href="/tr">
              Türkçe
            </Link>
            <Link className="button button--ghost" href="/en">
              English
            </Link>
            <Link className="button button--ghost" href="/ru">
              Русский
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
