import type { Metadata } from "next";
import { REDIRECT } from "@/lib/i18n/detect";
import en from "@/lib/i18n/en";
import { cover, pageMeta, SITE } from "@/lib/seo";
import { Csp, fonts, verification } from "../shell";

export { viewport } from "../shell";

// Мессенджеры скрипт не выполняют: для ссылки без языка они берут превью отсюда, на английском
const home = pageMeta("en", "/", en.seo.home);

export const metadata: Metadata = {
  ...home,
  openGraph: { ...home.openGraph, url: `${SITE}/`, images: [cover("org")] },
  twitter: { ...home.twitter, images: [cover("org")] },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  referrer: "no-referrer",
  verification,
  // Заголовок и описание те же, что у /en/. Без этого Google считает копией /en/ и не берёт её в поиск
  alternates: { canonical: `${SITE}/en/` },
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
