"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { isLocale, type Locale } from "@/lib/i18n/locales";
import type { Dict } from "@/lib/i18n/ru";
import Exit from "./Exit";
import Logo from "./Logo";

type Text = Pick<Dict, "notFound" | "exit" | "exitUrl"> & { home: string };

export default function Lost({ texts }: { texts: Record<Locale, Text> }) {
  const [lang, setLang] = useState<Locale>("en");
  // Язык уже определил скрипт в <head>
  useEffect(() => {
    const found = document.documentElement.dataset.lang ?? "";
    if (!isLocale(found)) return;
    setLang(found);
    document.documentElement.lang = found;
  }, []);
  const t = texts[lang];
  return (
    <>
      <header className="header">
        <Link href={`/${lang}/`} className="brand" aria-label={t.home}>
          <Logo />
          <span>Gay Creator<br />Network</span>
        </Link>
      </header>
      <Exit t={t.exit} url={t.exitUrl} />
      <main>
        <section className="chapter chapter--page" data-shape="links">
          <div className="chapter__text">
            <h1>{t.notFound.title}</h1>
            <p className="lead">{t.notFound.text}</p>
            <Link href={`/${lang}/`} className="btn">{t.notFound.home}</Link>
          </div>
        </section>
      </main>
    </>
  );
}
