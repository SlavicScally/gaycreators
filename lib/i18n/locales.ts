// Языки сайта. Файл попадает в браузер, поэтому словари сюда не импортируем
export const LOCALES = {
  en: "English",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
  it: "Italiano",
  nl: "Nederlands",
  pt: "Português",
  ru: "Русский",
} as const;

export type Locale = keyof typeof LOCALES;
export const locales = Object.keys(LOCALES) as Locale[];
export const isLocale = (s: string): s is Locale => Object.hasOwn(LOCALES, s);

/** Ключ в localStorage: язык, который человек выбрал сам */
export const LANG_KEY = "lang";
/** Откуда пришёл человек, попавший на стартовую страницу. Живёт до закрытия вкладки */
export const FROM_KEY = "from";
