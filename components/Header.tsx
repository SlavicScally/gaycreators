import Link from "next/link";
import { getText } from "@/lib/i18n";
import { site } from "@/lib/site";
import Languages from "./Languages";
import Logo from "./Logo";

export default async function Header() {
  const { lang, t } = await getText();
  return (
    <header className="header">
      <Link href={`/${lang}/`} className="brand" aria-label={t.nav.home}>
        <Logo />
        <span>Gay Creator<br />Network</span>
      </Link>
      <nav aria-label={t.nav.main}>
        <Link href={`/${lang}/#about`}>{t.nav.about}</Link>
        <Link href={`/${lang}/#goals`}>{t.nav.goals}</Link>
        <Link href={`/${lang}/#talk`}>{t.nav.talk}</Link>
        <Link href={`/${lang}/#join`}>{t.nav.join}</Link>
        <a href={site.channel} target="_blank" rel="noreferrer noopener">{t.nav.channel}</a>
      </nav>
      <Languages current={lang} label={t.language} />
    </header>
  );
}
