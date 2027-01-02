import Link from "next/link";
import { APPLY_PATH, SCAM_PATH } from "@/lib/cases";
import { DOCS_PATH } from "@/lib/documents";
import { URLS } from "@/lib/help";
import { getText } from "@/lib/i18n";
import { site } from "@/lib/site";
import { Flag } from "./Flags";
import Logo from "./Logo";
import Menu from "./Menu";
import Badge from "@/components/Badge";

// Флаги рисуются на сервере: в браузер не попадают остальные страны. Португальский на сайте бразильский, английский американский
const FLAGS = { en: <Flag of="US" />, es: <Flag of="ES" />, fr: <Flag of="FR" />, de: <Flag of="DE" />, it: <Flag of="IT" />, nl: <Flag of="NL" />, pt: <Flag of="BR" />, ru: <Flag of="RU" /> };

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
        flags={FLAGS}
        sos={{ href: `/${lang}/protection/`, label: t.nav.sos }}
        scam={{ href: `/${lang}${SCAM_PATH}`, label: t.scam.button }}
        items={[
          { href: `/${lang}/protection/`, label: t.nav.protection },
          { href: `/${lang}/#about`, label: t.nav.about },
          { href: `/${lang}${APPLY_PATH}`, label: t.nav.join },
          { href: `/${lang}/manifest/`, label: t.nav.position },
          { href: `/${lang}${DOCS_PATH}`, label: t.docs.menu },
          { href: `/${lang}/#support`, label: t.support.button },
        ].map((item, i) => ({ ...item, hint: t.nav.hints[i] }))}
        heart={t.nav.heart}
        apply={{ href: `/${lang}${APPLY_PATH}#form`, label: t.home.join.button }}
        links={[
          { href: URLS.protect, label: t.builder.program, icon: <Badge of="shield" /> },
          { href: site.channel, label: t.nav.telegram, icon: <Badge of="telegram" /> },
          { href: "#contacts", label: t.nav.write, icon: <Badge of="mail" /> },
        ]}
      />
    </header>
  );
}
