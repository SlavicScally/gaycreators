"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { LANG_KEY, LOCALES, locales, type Locale } from "@/lib/i18n/locales";

// Список открывается и без скрипта. Выбор запоминаем, чтобы в следующий раз не угадывать язык.
export default function Languages({ current, label }: { current: Locale; label: string }) {
  const box = useRef<HTMLDetailsElement>(null);
  const rest = usePathname().replace(/^\/[^/]+/, "") || "/";

  useEffect(() => {
    const close = (e: Event) => {
      const el = box.current;
      if (!el?.open) return;
      if (e instanceof KeyboardEvent) {
        if (e.key !== "Escape") return;
        el.querySelector("summary")?.focus();
      } else if (el.contains(e.target as Node)) return;
      el.open = false;
    };
    addEventListener("pointerdown", close);
    addEventListener("focusin", close);
    addEventListener("keydown", close);
    return () => {
      removeEventListener("pointerdown", close);
      removeEventListener("focusin", close);
      removeEventListener("keydown", close);
    };
  }, []);

  const choose = (l: Locale) => {
    try { localStorage.setItem(LANG_KEY, l); } catch { /* хранилище закрыто, обойдёмся без него */ }
    if (box.current) box.current.open = false;
  };

  return (
    <details className="langs" ref={box}>
      <summary aria-label={`${label}: ${LOCALES[current]}`}>{current.toUpperCase()}</summary>
      <ul>
        {locales.map((l) => (
          <li key={l}>
            <Link href={`/${l}${rest}`} hrefLang={l} lang={l} prefetch={false}
              aria-current={l === current || undefined} onClick={() => choose(l)}>{LOCALES[l]}</Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
