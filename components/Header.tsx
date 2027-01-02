import Link from "next/link";
import { SCAM_PATH } from "@/lib/cases";
import { DOCS_PATH } from "@/lib/documents";
import { URLS } from "@/lib/help";
import { getText } from "@/lib/i18n";
import { site } from "@/lib/site";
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
        languages={t.language}
        sos={{ href: `/${lang}/protection/`, label: t.nav.sos }}
        scam={{ href: `/${lang}${SCAM_PATH}`, label: t.scam.button }}
        items={[
          { href: `/${lang}/protection/`, label: t.nav.protection },
          { href: `/${lang}/#about`, label: t.nav.about },
          { href: `/${lang}/#join`, label: t.nav.join },
          { href: `/${lang}/#support`, label: t.support.button },
          { href: `/${lang}/manifest/`, label: t.nav.position },
          { href: `/${lang}${DOCS_PATH}`, label: t.docs.menu },
        ].map((item, i) => ({ ...item, hint: t.nav.hints[i] }))}
        heart={t.nav.heart}
        apply={{ href: `/${lang}/#apply`, label: t.home.join.button }}
        links={[
          { href: URLS.protect, label: t.builder.program },
          { href: site.channel, label: t.nav.telegram },
          { href: site.direct, label: t.nav.write },
        ]}
      />
    </header>
  );
}
