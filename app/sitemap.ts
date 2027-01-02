import type { MetadataRoute } from "next";
import { PATHS } from "@/lib/cases";
import { docPath, DOCS_PATH, DOCUMENTS, EFFECTIVE } from "@/lib/documents";
import { locales } from "@/lib/i18n/locales";
import { SITE, translations } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // Стартовой страницы «/» здесь нет: её основной адрес — /en/, см. app/(entry)/layout.tsx
  // Документы есть только на английском, основной адрес у них — /en/
  return [...DOCUMENTS.map(({ slug }) => ({ url: `${SITE}/en${docPath(slug)}`, lastModified: EFFECTIVE })), ...[...PATHS, DOCS_PATH].flatMap((path) =>
    locales.map((l) => ({ url: `${SITE}/${l}${path}`, alternates: { languages: translations(path) } })),
  )];
}
