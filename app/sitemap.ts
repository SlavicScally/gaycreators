import type { MetadataRoute } from "next";
import { PATHS } from "@/lib/cases";
import { locales } from "@/lib/i18n/locales";
import { SITE, translations } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE}/`, alternates: { languages: translations("/") } },
    ...PATHS.flatMap((path) =>
      locales.map((l) => ({ url: `${SITE}/${l}${path}`, alternates: { languages: translations(path) } })),
    ),
  ];
}
