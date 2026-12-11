import Link from "next/link";

export const metadata = {
  title: "404 - Sayfa Bulunamadı | FIPGL23",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="tr">
      <body style={{ fontFamily: "system-ui, -apple-system, sans-serif", margin: 0, background: "#f8fafc", color: "#0f172a" }}>
        <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "32px" }}>
          <div style={{ maxWidth: "560px", textAlign: "center", background: "#ffffff", padding: "48px 32px", borderRadius: "20px", boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)" }}>
            <p style={{ fontSize: "0.85rem", fontWeight: 700, letterSpacing: "0.1em", color: "#2563eb", margin: "0 0 12px" }}>404</p>
            <h1 style={{ fontSize: "2rem", margin: "0 0 16px" }}>Sayfa Bulunamadı</h1>
            <p style={{ color: "#475569", lineHeight: 1.6, margin: "0 0 28px" }}>
              Aradığınız sayfa kaldırılmış, taşınmış veya adresi hatalı olabilir.
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/tr" style={{ background: "#1d4ed8", color: "#fff", padding: "12px 20px", borderRadius: "10px", textDecoration: "none", fontWeight: 600 }}>
                Türkçe Ana Sayfa
              </Link>
              <Link href="/en" style={{ background: "#e2e8f0", color: "#0f172a", padding: "12px 20px", borderRadius: "10px", textDecoration: "none", fontWeight: 600 }}>
                English
              </Link>
              <Link href="/ru" style={{ background: "#e2e8f0", color: "#0f172a", padding: "12px 20px", borderRadius: "10px", textDecoration: "none", fontWeight: 600 }}>
                Русский
              </Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
