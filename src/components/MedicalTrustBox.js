import { LAST_MODIFIED_DATE, SCIENTIFIC_REFERENCES } from "@/lib/schema";

const MONTHS = {
  tr: [
    "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
    "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık",
  ],
  en: [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ],
  ru: [
    "января", "февраля", "марта", "апреля", "мая", "июня",
    "июля", "августа", "сентября", "октября", "ноября", "декабря",
  ],
};

function formatDisplayDate(isoDate, lang) {
  const parts = String(isoDate || LAST_MODIFIED_DATE).split("-");
  if (parts.length !== 3) return isoDate || LAST_MODIFIED_DATE;
  const year = Number(parts[0]);
  const monthIdx = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const safeLang = MONTHS[lang] ? lang : "tr";
  const monthName = MONTHS[safeLang][monthIdx] || "";
  if (!monthName || !day || !year) return isoDate;
  if (safeLang === "en") return `${monthName} ${day}, ${year}`;
  return `${day} ${monthName} ${year}`;
}

export default function MedicalTrustBox({ lang = "tr", dateModified = LAST_MODIFIED_DATE }) {
  const isoDate = dateModified || LAST_MODIFIED_DATE;
  const formattedDate = formatDisplayDate(isoDate, lang);

  const copy = {
    tr: {
      heading: "Bilimsel Kaynaklar ve Tıbbi Bilgilendirme",
      updatedLabel: "Son güncelleme:",
      disclaimer:
        "Bu sayfa bilgilendirme amaçlıdır; tanı ve tedavi için veteriner hekiminize danışın.",
      sourcesTitle: "Kaynakça ve Uluslararası FIP Kılavuzları",
    },
    en: {
      heading: "Scientific References & Medical Notice",
      updatedLabel: "Last updated:",
      disclaimer:
        "This page is for informational purposes only; please consult your veterinarian for diagnosis and treatment.",
      sourcesTitle: "References and International FIP Guidelines",
    },
    ru: {
      heading: "Научные источники и медицинское предупреждение",
      updatedLabel: "Последнее обновление:",
      disclaimer:
        "Данная страница носит информационный характер; для диагностики и лечения обратитесь к ветеринарному врачу.",
      sourcesTitle: "Источники и международные руководства по ФИП",
    },
  }[lang] || {
    heading: "Bilimsel Kaynaklar ve Tıbbi Bilgilendirme",
    updatedLabel: "Son güncelleme:",
    disclaimer:
      "Bu sayfa bilgilendirme amaçlıdır; tanı ve tedavi için veteriner hekiminize danışın.",
    sourcesTitle: "Kaynakça ve Uluslararası FIP Kılavuzları",
  };

  return (
    <aside
      aria-label={copy.heading}
      style={{
        marginTop: "48px",
        padding: "28px",
        borderRadius: "16px",
        backgroundColor: "#f8fafc",
        border: "1px solid #e2e8f0",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "12px", marginBottom: "16px" }}>
        <h2 style={{ fontSize: "1.25rem", margin: 0, color: "var(--brand-deep)" }}>
          {copy.heading}
        </h2>
        <time dateTime={isoDate} style={{ fontSize: "0.9rem", color: "#64748b", fontWeight: 500 }}>
          {copy.updatedLabel} {formattedDate}
        </time>
      </div>

      <div
        style={{
          backgroundColor: "#fffbeb",
          borderLeft: "4px solid #f59e0b",
          padding: "14px 18px",
          borderRadius: "8px",
          color: "#92400e",
          fontWeight: 500,
          marginBottom: "20px",
          lineHeight: 1.6,
        }}
      >
        {copy.disclaimer}
      </div>

      <h3 style={{ fontSize: "1rem", margin: "0 0 10px", color: "#334155" }}>
        {copy.sourcesTitle}
      </h3>
      <ul style={{ margin: 0, paddingLeft: "20px", lineHeight: 1.8, color: "#475569", fontSize: "0.95rem" }}>
        {SCIENTIFIC_REFERENCES.map((ref) => (
          <li key={ref.url}>
            <a
              href={ref.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#1d4ed8", textDecoration: "underline" }}
            >
              {ref.name}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
