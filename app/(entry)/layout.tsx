import type { Metadata } from "next";
import { REDIRECT } from "@/lib/i18n/detect";
import en from "@/lib/i18n/en";
import { SITE, translations } from "@/lib/seo";
import { site } from "@/lib/site";
import { Csp, fonts, verification } from "../shell";

export { viewport } from "../shell";

export const metadata: Metadata = {
  title: site.name,
  description: en.seo.home.text,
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
