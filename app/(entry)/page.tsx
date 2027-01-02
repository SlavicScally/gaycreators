import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Logo from "@/components/Logo";
import en from "@/lib/i18n/en";
import { LOCALES, locales } from "@/lib/i18n/locales";
import { organization } from "@/lib/seo";

// Эту страницу видят только поисковики и те, у кого отключён JavaScript: остальных скрипт сразу уводит на их язык
export default function Entry() {
  return (
    <main className="entry">
      <JsonLd graph={organization("en", en)} />
      <Logo />
      <h1>Gay Creator Network</h1>
      <p className="lead">{en.home.lead}</p>
      <ul>
        {locales.map((l) => (
          <li key={l}><Link href={`/${l}/`} hrefLang={l} lang={l} prefetch={false}>{LOCALES[l]}</Link></li>
        ))}
      </ul>
    </main>
  );
}
