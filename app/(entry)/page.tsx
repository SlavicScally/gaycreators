import Link from "next/link";
import Logo from "@/components/Logo";
import en from "@/lib/i18n/en";
import { LOCALES, locales } from "@/lib/i18n/locales";

// Эту страницу видят только поисковики и те, у кого отключён JavaScript: остальных скрипт сразу уводит на их язык
export default function Entry() {
  return (
    <main className="entry">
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
