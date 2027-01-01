import type { Metadata } from "next";
import { REDIRECT } from "@/lib/i18n/detect";
import en from "@/lib/i18n/en";
import { pageMeta, SITE, translations } from "@/lib/seo";
import { Csp, fonts, verification } from "../shell";

export { viewport } from "../shell";

// Мессенджеры скрипт не выполняют: для ссылки без языка они берут превью отсюда, на английском
const home = pageMeta("en", "/", en.seo.home);

export const metadata: Metadata = {
  ...home,
  openGraph: { ...home.openGraph, url: `${SITE}/` },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  referrer: "no-referrer",
  verification,
  alternates: { canonical: `${SITE}/`, languages: translations("/") },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fonts} suppressHydrationWarning>
      <head>
        <Csp />
        <script dangerouslySetInnerHTML={{ __html: REDIRECT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
