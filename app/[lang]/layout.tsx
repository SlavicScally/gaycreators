import type { Metadata } from "next";
import Analytics from "@/components/Analytics";
import Discreet from "@/components/Discreet";
import Exit from "@/components/Exit";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Motion from "@/components/Motion";
import Ribbon from "@/components/Ribbon";
import { getText } from "@/lib/i18n";
import { locales } from "@/lib/i18n/locales";
import { site } from "@/lib/site";
import { Csp, fonts } from "../shell";

export { viewport } from "../shell";

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((lang) => ({ lang }));

// Заголовки страниц написаны для поиска. Во вкладке их заменяет components/Discreet
export const metadata: Metadata = {
  title: { default: site.name, template: "%s | GCN" },
  referrer: "no-referrer",
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  verification: {
    google: site.verify.google || undefined,
    yandex: site.verify.yandex || undefined,
    other: site.verify.bing ? { "msvalidate.01": site.verify.bing } : undefined,
  },
};

export default async function Layout({ children }: { children: React.ReactNode }) {
  const { lang, t } = await getText();
  return (
    <html lang={lang === "pt" ? "pt-BR" : lang} className={fonts}>
      <head>
        <Csp />
      </head>
      <body>
        <a href="#main" className="skip">{t.skip}</a>
        <Ribbon />
        <Header />
        <Exit t={t.exit} url={t.exitUrl} />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
        <Discreet />
        <Analytics t={t.consent} />
      </body>
    </html>
  );
}
