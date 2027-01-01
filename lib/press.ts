import type { CASES } from "./cases";
import type { Locale } from "./i18n/locales";

/**
 * Последние блоки инструкций: кто помогает пострадавшим и кому рассказать о деле. Адреса сверены с сайтами организаций 01.01.2027.
 * Добавляй только тех, кто занимается именно этой бедой. При шантаже и раскрытии личности прессы нет: огласка вредит автору.
 * Профсоюзы только там, где спор идёт с площадкой.
 */
export type Slug = (typeof CASES)[number]["slug"];
export type Outlet = {
  name: string;
  to?: string;
  form?: string;
  /** Для каких ситуаций показывать. Пусто — для всех, где есть этот блок */
  only?: readonly Slug[];
  /** В России признана «нежелательной», сотрудничество наказуемо: в русской версии не показываем. Сверено 01.01.2027 */
  banned?: true;
};
/** Местные организации описаны сразу на языке страницы */
export type Local = Outlet & { about: string };

const LEAK = ["telegram-leak", "stolen-content"] as const;
const NETWORK = [...LEAK, "deepfake"] as const;
// Помогают только с интимными записями
const INTIMATE = [...NETWORK, "blackmail"] as const;
const BAN = ["account-banned"] as const;

// Ключи совпадают с about в lib/i18n/press.ts
export const HELPERS = {
  notYourPorn: { name: "Not Your Porn", to: "support@notyourporn.com", form: "https://notyourporn.com/contact-us", only: INTIMATE },
} satisfies Record<string, Outlet>;

export const MEDIA = {
  media404: { name: "404 Media", form: "https://www.404media.co/contact-us-tips/" },
  aiForensics: { name: "AI Forensics", to: "info@aiforensics.org", form: "https://aiforensics.org/contact", only: ["telegram-leak", "deepfake"] },
  torrentfreak: { name: "TorrentFreak", to: "contact@torrentfreak.com", only: LEAK },
  occrp: { name: "OCCRP", form: "https://www.occrp.org/en/become-a-whistleblower", only: LEAK, banned: true },
  markup: { name: "The Markup", to: "tips@themarkup.org", only: BAN },
  xbiz: { name: "XBIZ", to: "editors@xbiz.com", only: BAN },
  pinknews: { name: "PinkNews", to: "news@pinknews.co.uk", only: BAN },
} satisfies Record<string, Outlet>;

// Free Speech Coalition, ESWA и UVW в инструкции о блокировке уже стоят в блоке «Правозащитники»
export const UNIONS = {
  apag: { name: "Adult Performance Artists Guild", to: "members@apagunion.com", form: "https://apagunion.com/contact-us/" },
  fairwork: { name: "Fairwork", to: "info@fair.work" },
  foxglove: { name: "Foxglove", to: "info@foxglove.org.uk" },
} satisfies Record<string, Outlet>;

export type PressId = keyof typeof HELPERS | keyof typeof MEDIA | keyof typeof UNIONS;

const fits = (o: Outlet, slug: Slug, lang: Locale) => (!o.only || o.only.includes(slug)) && !(o.banned && lang === "ru");

/** Сначала местные организации, потом международные: только те, что подходят к ситуации и языку */
export const pick = (local: Local[], group: Record<string, Outlet>, about: Record<PressId, string>, slug: Slug, lang: Locale) => {
  const near = local.filter((o) => fits(o, slug, lang));
  const far = Object.entries(group).filter(([, o]) => fits(o, slug, lang)).map(([id, o]): Local => ({ ...o, about: about[id as PressId] }));
  return { list: [...near, ...far], near: near.length > 0 };
};

export const LOCAL: Record<Locale, { media: Local[]; helpers: Local[]; unions: Local[] }> = {
  en: {
    media: [],
    helpers: [],
    unions: [],
  },
  es: {
    media: [
      { name: "Newtral", to: "info@newtral.es", only: NETWORK, about: "Investiga desinformación y fraudes en internet." },
    ],
    helpers: [],
    unions: [],
  },
  fr: {
    media: [
      { name: "Disclose", to: "redaction@disclose.ngo", form: "https://disclose.ngo/fr/page/contactez-nous", only: LEAK, about: "Média d’investigation à but non lucratif." },
    ],
    helpers: [
      { name: "#StopFisha", form: "https://stopfisha.org/contact-stop-fisha/", about: "Aide les victimes de cyberviolences sexuelles : soutien psychologique et juridique gratuit." },
    ],
    unions: [
      { name: "STRASS", to: "contact@strass-syndicat.org", form: "https://strass-syndicat.org/contact/", about: "Syndicat du travail sexuel, avec une permanence juridique." },
    ],
  },
  de: {
    media: [
      { name: "CORRECTIV", to: "hinweise@correctiv.org", form: "https://correctiv.org/kontakt/hinweise/", only: NETWORK, about: "Gemeinnützige Redaktion für investigative Recherchen." },
      { name: "netzpolitik.org", to: "kontakt@netzpolitik.org", only: BAN, about: "Schreibt über Plattformen, Überwachung und digitale Rechte." },
      { name: "queer.de", to: "info@queer.de", only: BAN, about: "Nachrichten für die LGBTQ-Community." },
    ],
    helpers: [
      { name: "HateAid", form: "https://hateaid.org/en/contact/", about: "Berät Betroffene digitaler Gewalt und finanziert Prozesse." },
    ],
    unions: [
      { name: "BesD", to: "info@besd-ev.de", about: "Berufsverband der Sexarbeitenden in Deutschland." },
    ],
  },
  it: {
    media: [
      { name: "IrpiMedia", to: "irpisegnalazioni@proton.me", form: "https://www.irpimedia.eu/segnalazioni/", only: LEAK, about: "Giornalismo d’inchiesta su criminalità organizzata e flussi di denaro. Si può scrivere in forma anonima." },
    ],
    helpers: [
      { name: "PermessoNegato", to: "info@permessonegato.it", form: "https://www.permessonegato.it/contatti/", only: INTIMATE, about: "Aiuta chi subisce la diffusione di materiale intimo senza consenso." },
    ],
    unions: [],
  },
  nl: {
    media: [
      { name: "Publeaks", form: "https://www.publeaks.nl/nieuwe-melding/", only: LEAK, about: "Stuurt je tip anoniem naar de Nederlandse redacties die jij kiest." },
    ],
    helpers: [],
    unions: [
      { name: "Bits of Freedom", to: "info@bitsoffreedom.nl", about: "Komt op voor vrijheid en privacy op internet." },
    ],
  },
  pt: {
    media: [
      { name: "Agência Pública", to: "agenciapublica.contato@proton.me", form: "https://apublica.org/denuncie-e-seja-uma-fonte/", only: LEAK, about: "Agência brasileira de jornalismo investigativo." },
      { name: "Núcleo", to: "comunidade@nucleo.jor.br", form: "https://nucleo.jor.br/contato/", about: "Jornalismo sobre tecnologia e redes sociais." },
    ],
    helpers: [],
    unions: [],
  },
  ru: {
    media: [
      { name: "Медиазона", to: "info@zona.media", form: "https://zona.media/contact", only: LEAK, about: "Пишет о судах, полиции и преступлениях. На странице контактов есть способы написать анонимно." },
      { name: "Парни+", to: "lgbt@parniplus.com", only: BAN, about: "Независимое квир-медиа." },
    ],
    helpers: [],
    unions: [],
  },
};
