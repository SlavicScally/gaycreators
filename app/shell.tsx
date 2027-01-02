import type { Metadata, Viewport } from "next";
import { Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";
import { RATE_HOSTS } from "@/lib/rate";
import { site } from "@/lib/site";
import "./globals.css";

// Общее для страниц с языком, стартовой страницы и 404: у каждой свой корневой layout

// Шрифты скачиваются при сборке и отдаются с нашего домена
const text = Sofia_Sans({ subsets: ["cyrillic", "latin"], variable: "--text" });
const display = Sofia_Sans_Extra_Condensed({ subsets: ["cyrillic", "latin"], variable: "--display" });
export const fonts = `${text.variable} ${display.variable}`;

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

// Поисковики проверяют код и на стартовой странице, и на страницах с языком
export const verification: Metadata["verification"] = {
  google: site.verify.google || undefined,
  yandex: site.verify.yandex || undefined,
  other: site.verify.bing ? { "msvalidate.01": site.verify.bing } : undefined,
};

// Google пускаем, только если в настройках указан ID аналитики
const ga = site.gaId ? " https://*.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com" : "";
const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${ga}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data:${ga}`,
  `connect-src 'self' ${RATE_HOSTS}${ga}`,
  "font-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join("; ");

export function Csp() {
  return process.env.NODE_ENV === "production" && <meta httpEquiv="Content-Security-Policy" content={CSP} />;
}
