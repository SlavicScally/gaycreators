import type { Metadata } from "next";
import Analytics from "@/components/Analytics";
import Anchors from "@/components/Anchors";
import Discreet from "@/components/Discreet";
import Exit from "@/components/Exit";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Motion from "@/components/Motion";
import Ribbon from "@/components/Ribbon";
import { docPath, DOCS_PATH, DOCUMENTS } from "@/lib/documents";
import { getText } from "@/lib/i18n";
import { locales } from "@/lib/i18n/locales";
import { site } from "@/lib/site";
import { Csp, fonts, verification } from "../shell";

export { viewport } from "../shell";

// Документы в окне согласия
const POLICIES = ["cookies", "privacy", "terms"];

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((lang) => ({ lang }));

// Заголовки страниц написаны для поиска. Во вкладке их заменяет components/Discreet
export const metadata: Metadata = {
  title: { default: site.name, template: "%s | GCN" },
  referrer: "no-referrer",
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  verification,
};

export default async function Layout({ children }: { children: React.ReactNode }) {
  const { lang, t } = await getText();
  const policies = POLICIES.map((slug): [string, string] => {
    const i = DOCUMENTS.findIndex((d) => d.slug === slug);
    return [t.docs.names[i] ?? DOCUMENTS[i].title, `/${lang}${docPath(slug)}`];
  });
  return (
    <html lang={lang === "pt" ? "pt-BR" : lang} className={fonts} data-scroll-behavior="smooth">
      <head>
        <Csp />
      </head>
      <body>
        <a href="#main" className="skip">{t.skip}</a>
        <Ribbon />
        <Header />
        <Exit url={t.exitUrl} />
        <main id="main">{children}</main>
        <Footer />
        <Anchors />
        <Motion />
        <Discreet />
        <Analytics t={t.consent} policies={policies} docs={`/${lang}${DOCS_PATH}`} />
      </body>
    </html>
  );
}
