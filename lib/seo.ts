import type { Metadata } from "next";
import { locales, type Locale } from "./i18n/locales";
import { site } from "./site";

// Поисковикам нужны полные адреса
export const SITE = site.url;

const OG: Record<Locale, string> = {
  en: "en_US", es: "es_ES", fr: "fr_FR", de: "de_DE", it: "it_IT", nl: "nl_NL", pt: "pt_BR", ru: "ru_RU",
};

export const translations = (path: string) => ({
  ...Object.fromEntries(locales.map((l) => [l, `${SITE}/${l}${path}`])),
  "x-default": `${SITE}/en${path}`,
});

/** Обложка ссылки в мессенджерах и соцсетях, у каждого языка своя. Исходник: design/cover.html. При замене картинок меняй номер в имени, иначе мессенджеры покажут старые из кэша */
export const cover = (lang: Locale) => ({
  url: `${SITE}/cover-2-${lang}.jpg`, width: 1200, height: 630, type: "image/jpeg", alt: site.name,
});

export function pageMeta(lang: Locale, path: string, { title, text }: { title: string; text: string }): Metadata {
  return {
    // Шаблон из layout на главную не действует, поэтому название дописываем здесь
    title: path === "/" ? { absolute: `${title} | ${site.name}` } : title,
    description: text,
    alternates: { canonical: `${SITE}/${lang}${path}`, languages: translations(path) },
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description: text,
      locale: OG[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => OG[l]),
      url: `${SITE}/${lang}${path}`,
      images: [cover(lang)],
    },
    twitter: { card: "summary_large_image", title, description: text, images: [cover(lang)] },
  };
}

/** Путь от главной к странице для разметки schema.org */
export const crumbs = (lang: Locale, items: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [[site.name, "/"], ...items].map(([name, path], i) => ({
    "@type": "ListItem", position: i + 1, name, item: `${SITE}/${lang}${path}`,
  })),
});
