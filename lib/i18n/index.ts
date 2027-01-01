import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { isLocale, type Locale } from "./locales";
import type { Dict } from "./ru";

const load: Record<Locale, () => Promise<{ default: Dict }>> = {
  en: () => import("./en"),
  es: () => import("./es"),
  fr: () => import("./fr"),
  de: () => import("./de"),
  it: () => import("./it"),
  nl: () => import("./nl"),
  pt: () => import("./pt"),
  ru: () => import("./ru"),
};

/** Язык текущей страницы и её тексты. Работает только на сервере, в браузер уходит один язык. */
export async function getText(): Promise<{ lang: Locale; t: Dict }> {
  const current = await lang();
  if (typeof current !== "string" || !isLocale(current)) notFound();
  return { lang: current, t: (await load[current]()).default };
}
