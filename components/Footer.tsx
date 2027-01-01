import Link from "next/link";
import { getText } from "@/lib/i18n";
import { site } from "@/lib/site";

export default async function Footer() {
  const { lang, t } = await getText();
  return (
    <footer className="footer">
      <nav aria-label={t.nav.more}>
        <Link href={`/${lang}/#join`}>{t.nav.join}</Link>
        <Link href={`/${lang}/manifest/`}>{t.nav.position}</Link>
        <Link href={`/${lang}/protection/`}>{t.nav.protection}</Link>
        <a href={site.channel} target="_blank" rel="noreferrer noopener">{t.nav.telegram}</a>
        <a href={site.direct} target="_blank" rel="noreferrer noopener">{t.nav.write}</a>
      </nav>
      <p className="footer__name" aria-hidden="true">Gay Creator Network</p>
    </footer>
  );
}
