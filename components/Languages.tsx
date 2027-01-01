"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { LANG_KEY, LOCALES, locales, type Locale } from "@/lib/i18n/locales";
import { useDismiss } from "./useDismiss";

/** Ссылки на эту же страницу на других языках. Выбор запоминаем, чтобы в следующий раз не угадывать язык */
export function LanguageLinks({ current, onChoose }: { current: Locale; onChoose?: () => void }) {
  const rest = usePathname().replace(/^\/[^/]+/, "") || "/";
  const choose = (l: Locale) => {
    try { localStorage.setItem(LANG_KEY, l); } catch { /* хранилище закрыто, обойдёмся без него */ }
    onChoose?.();
  };
  return (
    <ul>
      {locales.map((l) => (
        <li key={l}>
          <Link href={`/${l}${rest}`} hrefLang={l} lang={l} prefetch={false}
            aria-current={l === current || undefined} onClick={() => choose(l)}>{LOCALES[l]}</Link>
        </li>
      ))}
    </ul>
  );
}

// Список открывается и без скрипта
export default function Languages({ current, label }: { current: Locale; label: string }) {
  const box = useRef<HTMLDetailsElement>(null);
  const close = () => { if (box.current) box.current.open = false; };
  useDismiss(box, () => !!box.current?.open, close, "summary");
  return (
    <details className="drop langs" ref={box}>
      <summary aria-label={`${label}: ${LOCALES[current]}`}>{current.toUpperCase()}</summary>
      <LanguageLinks current={current} onChoose={close} />
    </details>
  );
}
