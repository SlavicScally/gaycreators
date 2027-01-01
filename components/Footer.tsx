import Link from "next/link";
import Legal from "@/components/Legal";
import { casePath, SCAM_PATH } from "@/lib/cases";
import { URLS } from "@/lib/help";
import { getText } from "@/lib/i18n";
import { site } from "@/lib/site";

export default async function Footer() {
  const { lang, t } = await getText();
  return (
    <footer className="footer">
      <nav aria-label={t.nav.more}>
        <div>
          <h2>{t.nav.helpGroup}</h2>
          {t.guide.cases.map((c, i) => <Link key={c.title} href={`/${lang}${casePath(i)}`}>{c.title}</Link>)}
          <Link href={`/${lang}/protection/`}>{t.nav.all}</Link>
          <Link href={`/${lang}${SCAM_PATH}`}>{t.scam.footer}</Link>
        </div>
        <div>
          <h2>{t.nav.protection}</h2>
          <Link href={`/${lang}/protection/#help`}>{t.protection.who}</Link>
          <Link href={`/${lang}/protection/#ngo`}>{t.ngo.title}</Link>
          <Link href={`/${lang}/protection/#evidence`}>{t.evidence.title}</Link>
          <Link href={`/${lang}/protection/#safety`}>{t.safety.title}</Link>
          <a href={URLS.protect} target="_blank" rel="noreferrer noopener">{t.builder.program}</a>
          <Link href={`/${lang}/manifest/`}>{t.nav.position}</Link>
        </div>
        <div>
          <h2>{t.nav.community}</h2>
          <Link href={`/${lang}/#about`}>{t.nav.about}</Link>
          <Link href={`/${lang}/#goals`}>{t.nav.goals}</Link>
          <Link href={`/${lang}/#talk`}>{t.nav.talk}</Link>
          <Link href={`/${lang}/#join`}>{t.nav.join}</Link>
          <a href={site.channel} target="_blank" rel="noreferrer noopener">{t.nav.telegram}</a>
          <a href={site.direct} target="_blank" rel="noreferrer noopener">{t.nav.write}</a>
        </div>
      </nav>
      <Legal />
      <p className="footer__name" aria-hidden="true">Gay Creator Network</p>
    </footer>
  );
}
