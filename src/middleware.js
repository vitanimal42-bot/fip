import { NextResponse } from "next/server";

const locales = ["tr", "en", "ru"];
const defaultLocale = "tr";

const knownTrTopSegments = new Set([
  "hakkimizda",
  "fip-nedir",
  "fip-tedavisi",
  "urunlerimiz",
  "sss",
  "bilgi-formlari",
  "iletisim",
  "urun-iade-politikasi",
  "rehber",
  "arge",
  "farmakovijilans",
  "tedavi-protokolleri",
]);

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Ignore static files, metadata endpoints, and API routes
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/assets") ||
    pathname.startsWith("/images") ||
    pathname.startsWith("/content") ||
    pathname.startsWith("/ing") ||
    pathname.startsWith("/rusca") ||
    pathname.startsWith("/api") ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  // Allow single-segment root static files (e.g. /vet-clinic.png, /soft-bg.png)
  // but do NOT skip multi-segment paths containing dots like /sitemap.xml/hakkimizda so they 404 properly
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 1 && segments[0].includes(".")) {
    return NextResponse.next();
  }

  // Root URL -> 301 redirect to /tr (consistent with x-default & canonical)
  if (pathname === "/") {
    const url = request.nextUrl.clone();
    url.pathname = `/${defaultLocale}`;
    return NextResponse.redirect(url, 301);
  }

  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) {
    return NextResponse.next();
  }

  // Only redirect unlocalized known Turkish routes; unknown paths fall through to 404
  if (segments.length > 0 && knownTrTopSegments.has(segments[0])) {
    const url = request.nextUrl.clone();
    url.pathname = `/${defaultLocale}${pathname}`.replace(/\/+/g, "/");
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico|robots.txt|sitemap.xml).*)"],
};
