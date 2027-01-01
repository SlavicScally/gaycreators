"use client";

import Link from "next/link";

type Entry = { key: string; index: number; url: string | null };
type Nav = { entries(): Entry[]; currentEntry: Entry | null; traverseTo(key: string): unknown };

// Адрес страницы без языка и без якоря
const page = (path: string) => path.replace(/^\/[^/]+/, "");

/** Последняя открытая страница сайта, кроме этой: переходы по разделам и смену языка пропускаем */
function previous(nav?: Nav) {
  const now = nav?.currentEntry;
  if (!nav || !now) return;
  return nav.entries().slice(0, now.index).reverse().find(({ url }) => {
    const path = url && new URL(url).pathname;
    // Стартовая страница «/» только выбирает язык, возвращаться на неё незачем
    return path && path !== "/" && page(path) !== page(location.pathname);
  });
}

/** Возвращает на страницу, с которой пришли. Если её нет, ведёт на уровень выше */
export default function Back({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="trail__back" onClick={(e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      const nav = (window as unknown as { navigation?: Nav }).navigation;
      const entry = previous(nav);
      if (!nav || !entry) return;
      e.preventDefault();
      nav.traverseTo(entry.key);
    }}>
      {label}
    </Link>
  );
}
