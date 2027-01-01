import Link from "next/link";
import { getText } from "@/lib/i18n";
import { site } from "@/lib/site";
import Languages from "./Languages";
import Logo from "./Logo";
import Menu from "./Menu";

export default async function Header() {
  const { lang, t } = await getText();
  return (
    <header className="header">
      <Link href={`/${lang}/`} className="brand" aria-label={t.nav.home}>
        <Logo />
        <span>Gay Creator<br />Network</span>
      </Link>
      <Menu
        lang={lang}
        label={t.nav.main}
        toggle={t.nav.menu}
        sos={{ href: `/${lang}/protection/`, label: t.nav.sos }}
        items={[
          { href: `/${lang}/#about`, label: t.nav.about },
          { href: `/${lang}/#join`, label: t.nav.join },
          { href: `/${lang}/manifest/`, label: t.nav.position },
        ]}
        channel={{ href: site.channel, label: t.nav.channel }}
      />
      <Languages current={lang} label={t.language} />
    </header>
  );
}
