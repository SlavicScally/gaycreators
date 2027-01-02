"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { LANG_KEY, LOCALES, locales, type Locale } from "@/lib/i18n/locales";

/** Ссылки на эту же страницу на других языках. Выбор запоминаем, чтобы в следующий раз не угадывать язык */
export function LanguageLinks({ current, label, flags, onChoose }: { current: Locale; label: string; flags: Record<Locale, ReactNode>; onChoose: () => void }) {
  const rest = usePathname().replace(/^\/[^/]+/, "") || "/";
  const choose = (l: Locale) => {
    try { localStorage.setItem(LANG_KEY, l); } catch { /* хранилище закрыто, обойдёмся без него */ }
    onChoose();
  };
  return (
    <ul className="langs" aria-label={label}>
      {locales.map((l) => (
        <li key={l}>
          <Link href={`/${l}${rest}`} hrefLang={l} lang={l} prefetch={false}
            aria-current={l === current || undefined} onClick={() => choose(l)}>{flags[l]}{LOCALES[l]}</Link>
        </li>
      ))}
    </ul>
  );
}
