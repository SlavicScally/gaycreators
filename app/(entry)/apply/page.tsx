import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/Logo";
import { APPLY_PATH } from "@/lib/cases";
import en from "@/lib/i18n/en";
import { LOCALES, locales } from "@/lib/i18n/locales";
import { cover, pageMeta, SITE } from "@/lib/seo";

// Ссылка на заявку, которую отправляют людям: язык выбирает скрипт из layout, превью для мессенджеров берётся отсюда
const meta = pageMeta("en", APPLY_PATH, en.seo.apply);

export const metadata: Metadata = {
  ...meta,
  openGraph: { ...meta.openGraph, url: `${SITE}${APPLY_PATH}`, images: [cover("org")] },
  twitter: { ...meta.twitter, images: [cover("org")] },
  alternates: { canonical: `${SITE}/en${APPLY_PATH}` },
};

export default function ApplyEntry() {
  return (
    <main className="entry">
      <Logo />
      <h1>{en.builder.form.title}</h1>
      <p className="lead">{en.seo.apply.text}</p>
      <ul>
        {locales.map((l) => (
          <li key={l}><Link href={`/${l}${APPLY_PATH}`} hrefLang={l} lang={l} prefetch={false}>{LOCALES[l]}</Link></li>
        ))}
      </ul>
    </main>
  );
}
