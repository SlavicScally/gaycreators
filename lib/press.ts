import type { CASES } from "./cases";
import type { Locale } from "./i18n/locales";

/** Кому рассказать о деле: расследователи, СМИ, НКО и профсоюзы. Адреса сверены с сайтами организаций 01.01.2027. */
type Slug = (typeof CASES)[number]["slug"];
export type Outlet = {
  name: string;
  to?: string;
  form?: string;
  /** Для каких ситуаций показывать. Пусто — для всех */
  only?: readonly Slug[];
  /** В России признана «нежелательной», сотрудничество наказуемо: в русской версии не показываем. Сверено 01.01.2027 */
  banned?: true;
};
/** Местные организации описаны сразу на языке страницы */
export type Local = Outlet & { about: string };

const HARM = ["telegram-leak", "stolen-content", "deepfake", "blackmail", "doxxing"] as const;
const PIRACY = ["telegram-leak", "stolen-content"] as const;

// Ключи совпадают с about в lib/i18n/press.ts
export const INVESTIGATORS = {
  occrp: { name: "OCCRP", form: "https://www.occrp.org/en/become-a-whistleblower", only: HARM, banned: true },
  icij: { name: "ICIJ", to: "investigations@icij.org", form: "https://www.icij.org/leak/" },
  investigateEurope: { name: "Investigate Europe", form: "https://www.investigate-europe.eu/leak-to-us" },
  tbij: { name: "The Bureau of Investigative Journalism", to: "info@thebureauinvestigates.com" },
  ftm: { name: "Follow the Money", form: "https://www.ftm.eu/become-a-source" },
  bellingcat: { name: "Bellingcat", to: "contact@bellingcat.com", only: HARM, banned: true },
  insight: { name: "InSight Crime", form: "https://insightcrime.org/contact-us/", only: HARM },
  gitoc: { name: "Global Initiative Against Transnational Organized Crime", to: "secretariat@globalinitiative.net", only: HARM },
  aiForensics: { name: "AI Forensics", to: "info@aiforensics.org", form: "https://aiforensics.org/contact", only: HARM },
} satisfies Record<string, Outlet>;

export const MEDIA = {
  media404: { name: "404 Media", form: "https://www.404media.co/contact-us-tips/" },
  torrentfreak: { name: "TorrentFreak", to: "contact@torrentfreak.com", only: PIRACY },
  markup: { name: "The Markup", to: "tips@themarkup.org" },
  restOfWorld: { name: "Rest of World", to: "hello@restofworld.org", form: "https://restofworld.org/about/contact-us/" },
  bbc: { name: "BBC News", to: "haveyoursay@bbc.co.uk" },
  pinknews: { name: "PinkNews", to: "news@pinknews.co.uk" },
  advocate: { name: "The Advocate", to: "news@equalpride.com" },
  xbiz: { name: "XBIZ", to: "editors@xbiz.com" },
} satisfies Record<string, Outlet>;

// Free Speech Coalition, ESWA и UVW в инструкции о блокировке уже стоят в блоке «Правозащитники»
export const ALLIES = {
  fsc: { name: "Free Speech Coalition", form: "https://www.freespeechcoalition.com/contact-us", only: HARM },
  apag: { name: "Adult Performance Artists Guild", to: "members@apagunion.com", form: "https://apagunion.com/contact-us/" },
  eswa: { name: "European Sex Workers’ Rights Alliance", form: "https://www.eswalliance.org/contact_page_new", only: HARM },
  uvw: { name: "United Voices of the World", form: "https://www.uvwunion.org.uk/en/home/", only: HARM },
  uni: { name: "UNI Global Union", form: "https://uniglobalunion.org/contact/" },
  fairwork: { name: "Fairwork", to: "info@fair.work" },
  notYourPorn: { name: "Not Your Porn", to: "support@notyourporn.com", form: "https://notyourporn.com/contact-us", only: HARM },
  eff: { name: "Electronic Frontier Foundation", to: "info@eff.org" },
  foxglove: { name: "Foxglove", to: "info@foxglove.org.uk" },
  hrw: { name: "Human Rights Watch", form: "https://www.hrw.org/contact-us", banned: true },
  cisac: { name: "CISAC", form: "https://www.cisac.org/contact", only: PIRACY },
} satisfies Record<string, Outlet>;

export type PressId = keyof typeof INVESTIGATORS | keyof typeof MEDIA | keyof typeof ALLIES;

export const fits = (o: Outlet, slug: Slug, lang: Locale) => (!o.only || o.only.includes(slug)) && !(o.banned && lang === "ru");

/** Организации группы, которые подходят к ситуации и языку, вместе с их описанием */
export const pick = (group: Record<string, Outlet>, about: Record<PressId, string>, slug: Slug, lang: Locale): Local[] =>
  Object.entries(group).filter(([, o]) => fits(o, slug, lang)).map(([id, o]) => ({ ...o, about: about[id as PressId] }));

export const LOCAL: Record<Locale, { media: Local[]; allies: Local[] }> = {
  en: {
    media: [],
    allies: [
      { name: "English Collective of Prostitutes", to: "ecp@prostitutescollective.net", about: "Campaigns for the rights and safety of sex workers in the UK." },
      { name: "Scarlet Alliance", form: "https://scarletalliance.org.au/contact-us/", about: "Represents sex workers and their organisations in Australia." },
    ],
  },
  es: {
    media: [
      { name: "infoLibre", to: "contacta@infolibre.es", about: "Diario independiente español." },
      { name: "Civio", to: "contacto@civio.es", about: "Periodismo de investigación y vigilancia del poder público." },
      { name: "Newtral", to: "info@newtral.es", about: "Investiga desinformación y fraudes en internet." },
      { name: "Agencia Presentes", to: "contacto@agenciapresentes.org", about: "Agencia de noticias LGBT de América Latina." },
    ],
    allies: [{ name: "RedTraSex", to: "secejecutiva@redtrasex.org", form: "https://redtrasex.org/contacto/", about: "Red de trabajadoras sexuales de América Latina y el Caribe." }],
  },
  fr: {
    media: [{ name: "Disclose", to: "redaction@disclose.ngo", form: "https://disclose.ngo/fr/page/contactez-nous", about: "Média d’investigation à but non lucratif." }],
    allies: [
      { name: "STRASS", to: "contact@strass-syndicat.org", form: "https://strass-syndicat.org/contact/", about: "Syndicat du travail sexuel, avec une permanence juridique." },
      { name: "#StopFisha", form: "https://stopfisha.org/contact-stop-fisha/", only: HARM, about: "Aide les victimes de cyberviolences sexuelles : soutien psychologique et juridique gratuit." },
      { name: "STOP homophobie", to: "contact@stophomophobie.com", about: "Association contre les violences et les discriminations anti-LGBT." },
      { name: "La Quadrature du Net", to: "contact@laquadrature.net", about: "Défend les libertés fondamentales sur internet." },
    ],
  },
  de: {
    media: [
      { name: "CORRECTIV", to: "hinweise@correctiv.org", form: "https://correctiv.org/kontakt/hinweise/", about: "Gemeinnützige Redaktion für investigative Recherchen." },
      { name: "netzpolitik.org", to: "kontakt@netzpolitik.org", about: "Schreibt über Plattformen, Überwachung und digitale Rechte." },
      { name: "queer.de", to: "info@queer.de", about: "Nachrichten für die LGBTQ-Community." },
    ],
    allies: [
      { name: "BesD", to: "info@besd-ev.de", about: "Berufsverband der Sexarbeitenden in Deutschland." },
      { name: "HateAid", form: "https://hateaid.org/en/contact/", only: HARM, about: "Berät Betroffene digitaler Gewalt und finanziert Prozesse." },
    ],
  },
  it: {
    media: [
      { name: "IrpiMedia", to: "irpisegnalazioni@proton.me", form: "https://www.irpimedia.eu/segnalazioni/", about: "Giornalismo d’inchiesta su criminalità organizzata e flussi di denaro. Si può scrivere in forma anonima." },
      { name: "Gaynews", to: "info@gaynews.it", about: "Quotidiano online di informazione LGBT." },
    ],
    allies: [
      { name: "PermessoNegato", to: "info@permessonegato.it", form: "https://www.permessonegato.it/contatti/", only: HARM, about: "Aiuta chi subisce la diffusione di materiale intimo senza consenso." },
      { name: "Arcigay", to: "info@arcigay.it", about: "Associazione LGBTI+ nazionale." },
    ],
  },
  nl: {
    media: [
      { name: "Publeaks", form: "https://www.publeaks.nl/nieuwe-melding/", about: "Stuurt je tip anoniem naar de Nederlandse redacties die jij kiest." },
      { name: "Winq", to: "redactie@winq.nl", about: "Lhbti-magazine." },
    ],
    allies: [
      { name: "Bits of Freedom", to: "info@bitsoffreedom.nl", about: "Komt op voor vrijheid en privacy op internet." },
      { name: "FNV", form: "https://www.fnv.nl/service-contact", about: "Grootste vakbond van Nederland." },
    ],
  },
  pt: {
    media: [
      { name: "Agência Pública", to: "agenciapublica.contato@proton.me", form: "https://apublica.org/denuncie-e-seja-uma-fonte/", about: "Agência brasileira de jornalismo investigativo." },
      { name: "Núcleo", to: "comunidade@nucleo.jor.br", form: "https://nucleo.jor.br/contato/", about: "Jornalismo sobre tecnologia e redes sociais." },
      { name: "Repórter Brasil", to: "contato@reporterbrasil.org.br", form: "https://reporterbrasil.org.br/contato/", about: "Investiga violações de direitos trabalhistas." },
    ],
    allies: [{ name: "CUT", to: "contato@cut.org.br", about: "Central sindical brasileira." }],
  },
  ru: {
    media: [
      { name: "Медиазона", to: "info@zona.media", form: "https://zona.media/contact", about: "Пишет о судах, полиции и преступлениях. На странице контактов есть способы написать анонимно." },
      { name: "Холод", to: "holod@holod.media", about: "Независимое издание: расследования и истории людей." },
      { name: "Парни+", to: "lgbt@parniplus.com", about: "Независимое квир-медиа." },
    ],
    allies: [],
  },
};
