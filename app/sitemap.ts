import type { MetadataRoute } from "next";
import { PATHS } from "@/lib/cases";
import { locales } from "@/lib/i18n/locales";
import { SITE, translations } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // Стартовой страницы «/» здесь нет: её основной адрес — /en/, см. app/(entry)/layout.tsx
  return PATHS.flatMap((path) =>
    locales.map((l) => ({ url: `${SITE}/${l}${path}`, alternates: { languages: translations(path) } })),
  );
}
