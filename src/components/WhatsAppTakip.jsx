"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

// Vercel ortam degiskenleri tanimliysa onlari, degilse varsayilan Google Ads etiketini kullanir.
const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "AW-18080020371";
const ADS_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL || "dcqHCLTgrtIdEJPvnK1D";

const NUMARA = "905333519050";
const AD_SESSION_KEY = "fipgl23_google_reklam";
const CONSENT_STORAGE_KEY = "fipgl23_cookie_consent";

const MESSAGES = {
  tr: "Merhaba, FIP hakkında bilgi almak istiyorum.",
  en: "Hello, I would like to get information about FIP.",
  ru: "Здравствуйте, я хотел(а) бы получить информацию о ФИП.",
};

const CONSENT_COPY = {
  tr: {
    text: "Sitemizde reklam ve performans ölçümü amacıyla Google çerezleri kullanılmaktadır. Tercihinizi seçebilirsiniz.",
    accept: "Kabul Et",
    reject: "Reddet",
  },
  en: {
    text: "We use Google cookies to measure advertising performance and site interactions. You can manage your preference below.",
    accept: "Accept",
    reject: "Reject",
  },
  ru: {
    text: "Мы используем файлы cookie Google для измерения эффективности рекламы и работы сайта. Вы можете выбрать предпочтение ниже.",
    accept: "Принять",
    reject: "Отклонить",
  },
};

function reklamdanMi(search) {
  const p = new URLSearchParams(search);
  return (
    p.has("gclid") ||
    p.has("gbraid") ||
    p.has("wbraid") ||
    (p.get("utm_source") === "google" && p.get("utm_medium") === "cpc")
  );
}

function updateGtagConsent(granted) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  const state = granted ? "granted" : "denied";
  window.gtag("consent", "update", {
    ad_storage: state,
    ad_user_data: state,
    ad_personalization: state,
    analytics_storage: state,
  });
}

export default function WhatsAppTakip({ lang = "tr" }) {
  const safeLang = MESSAGES[lang] ? lang : "tr";
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // 1. Restore saved cookie consent choice or show notice
    try {
      const saved = localStorage.getItem(CONSENT_STORAGE_KEY);
      if (saved === "granted") {
        updateGtagConsent(true);
        setShowBanner(false);
      } else if (saved === "denied") {
        updateGtagConsent(false);
        setShowBanner(false);
      } else if (ADS_ID) {
        setShowBanner(true);
      }
    } catch {
      if (ADS_ID) setShowBanner(true);
    }

    // 2. Detect Google Ads visit and persist across navigation in sessionStorage
    let reklam = reklamdanMi(window.location.search);
    try {
      if (reklam) sessionStorage.setItem(AD_SESSION_KEY, "1");
      else reklam = sessionStorage.getItem(AD_SESSION_KEY) === "1";
    } catch {
      // Tarayici depolamaya izin vermiyorsa sadece ilk sayfada calisir.
    }

    const readyMessage = MESSAGES[safeLang];

    function tiklama(e) {
      const link = e.target.closest?.(`a[href*="wa.me/${NUMARA}"]`);
      if (!link) return;

      // Hazir mesaj sadece Google reklamindan gelen ziyaretcide acilir.
      if (reklam) {
        link.href = `https://wa.me/${NUMARA}?text=${encodeURIComponent(readyMessage)}`;
      }

      if (ADS_ID && ADS_LABEL && typeof window.gtag === "function") {
        window.gtag("event", "conversion", {
          send_to: `${ADS_ID}/${ADS_LABEL}`,
          transport_type: "beacon",
        });
      }
    }

    document.addEventListener("click", tiklama, true);
    return () => document.removeEventListener("click", tiklama, true);
  }, [safeLang]);

  const handleConsent = (accepted) => {
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, accepted ? "granted" : "denied");
    } catch {
      // Ignore storage errors
    }
    updateGtagConsent(accepted);
    setShowBanner(false);
  };

  const bannerCopy = CONSENT_COPY[safeLang];

  return (
    <>
      {ADS_ID ? (
        <>
          <Script id="google-ads-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function(){dataLayer.push(arguments);};
window.gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  wait_for_update: 500
});
try {
  if (localStorage.getItem('${CONSENT_STORAGE_KEY}') === 'granted') {
    window.gtag('consent', 'update', {
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
      analytics_storage: 'granted'
    });
  }
} catch (e) {}
window.gtag('js', new Date());
window.gtag('config', '${ADS_ID}');`}
          </Script>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`}
            strategy="afterInteractive"
          />
        </>
      ) : null}

      {showBanner ? (
        <div
          role="dialog"
          aria-live="polite"
          aria-label="Cookie notice"
          style={{
            position: "fixed",
            left: "16px",
            right: "16px",
            bottom: "16px",
            maxWidth: "560px",
            margin: "0 auto",
            zIndex: 9990,
            backgroundColor: "#0f172a",
            color: "#f8fafc",
            padding: "16px 20px",
            borderRadius: "14px",
            boxShadow: "0 14px 36px rgba(15, 23, 42, 0.28)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            fontSize: "0.9rem",
            lineHeight: 1.5,
          }}
        >
          <p style={{ margin: 0, flex: "1 1 280px", color: "#e2e8f0" }}>
            {bannerCopy.text}
          </p>
          <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
            <button
              type="button"
              onClick={() => handleConsent(false)}
              style={{
                background: "transparent",
                color: "#cbd5e1",
                border: "1px solid rgba(203, 213, 225, 0.45)",
                borderRadius: "8px",
                padding: "8px 14px",
                fontSize: "0.85rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {bannerCopy.reject}
            </button>
            <button
              type="button"
              onClick={() => handleConsent(true)}
              style={{
                background: "#3498db",
                color: "#ffffff",
                border: "1px solid #3498db",
                borderRadius: "8px",
                padding: "8px 16px",
                fontSize: "0.85rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {bannerCopy.accept}
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
