import type { Metadata } from "next";
import { docPath, DOCS_PATH } from "./documents";
import type { Dict } from "./i18n/ru";
import { locales, type Locale } from "./i18n/locales";
import { MAIL, site } from "./site";

// Поисковикам нужны полные адреса
export const SITE = site.url;

const OG: Record<Locale, string> = {
  en: "en_US", es: "es_ES", fr: "fr_FR", de: "de_DE", it: "it_IT", nl: "nl_NL", pt: "pt_BR", ru: "ru_RU",
};

export const translations = (path: string) => ({
  ...Object.fromEntries(locales.map((l) => [l, `${SITE}/${l}${path}`])),
  "x-default": `${SITE}/en${path}`,
});

/** Обложка ссылки в мессенджерах и соцсетях, у каждого языка своя, у адреса без языка — org. Исходник: design/cover.html. При замене картинок меняй номер в имени, иначе мессенджеры покажут старые из кэша */
export const cover = (lang: Locale | "org") => ({
  url: `${SITE}/cover-3-${lang}.jpg`, width: 1200, height: 630, type: "image/jpeg", alt: site.name,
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

const ORG = { "@type": "NGO", "@id": `${SITE}/#org`, name: site.name, url: `${SITE}/` };

/** Объединение и сайт для разметки schema.org: на главных страницах. Название сайта Google берёт с адреса без языка */
export const organization = (lang: Locale, t: Dict) => [
  {
    ...ORG, alternateName: "GCN", logo: `${SITE}/logo.png`, sameAs: [site.channel], description: t.seo.home.text, slogan: t.home.title.replace("\u00a0", " "),
    image: cover(lang).url, address: { "@type": "PostalAddress", addressRegion: "TX", addressCountry: "US" }, areaServed: "Worldwide",
    email: MAIL[0], publishingPrinciples: `${SITE}/en${DOCS_PATH}`, ethicsPolicy: `${SITE}/en${docPath("finance")}`,
    contactPoint: MAIL.map((email, i) => ({ "@type": "ContactPoint", email, contactType: t.org.mail.items[i][0] })),
    knowsAbout: [...t.mission.items.map(([title]) => title), ...[t.seo.position, t.seo.protection, t.seo.laws, ...t.seo.cases].map((s) => s.title)],
  },
  { "@type": "WebSite", "@id": `${SITE}/#site`, name: site.name, alternateName: "GCN", url: `${SITE}/`, inLanguage: [...locales], publisher: { "@id": ORG["@id"] } },
];

/** Страница для разметки schema.org: о чём она и кто её издаёт */
export const webPage = (type: string, lang: Locale, path: string, { title, text }: { title: string; text: string }) => ({
  "@type": type, name: title, description: text, url: `${SITE}/${lang}${path}`, inLanguage: lang, image: cover(lang).url,
  isPartOf: { "@type": "WebSite", "@id": `${SITE}/#site`, name: site.name, url: `${SITE}/` }, publisher: ORG,
});

/** Путь от главной к странице для разметки schema.org */
export const crumbs = (lang: Locale, items: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [[site.name, "/"], ...items].map(([name, path], i) => ({
    "@type": "ListItem", position: i + 1, name, item: `${SITE}/${lang}${path}`,
  })),
});
