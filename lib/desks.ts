import * as L from "./letters";
import type { Kind } from "./letters";
import { URLS } from "./help";
import type { Dict } from "./i18n/ru";

/** Куда отправить: почта и форма адресата, что приложить и готовый текст. Адреса сверены с сайтами 01.01.2027. */
export type Desk = {
  name?: string;
  /** Имя, которое переводится: ключ из guide.links */
  label?: keyof Dict["guide"]["links"];
  to?: string;
  form?: string;
  note?: keyof Dict["guide"]["notes"];
  letter: string;
  /** Язык текста, если не английский */
  lang?: "fr";
};

const pay = (name: string, duty: L.Duty, kind: Kind, where: Pick<Desk, "to" | "form" | "note">): Desk => ({ name, ...where, letter: L.payments(name, duty, kind) });

const bank = (kind: Kind): Desk => ({ label: "bank", note: "bank", letter: L.payments("[name of the bank or service]", "bank", kind) });

/** Переводы на счёт: для шантажа, где карт и продавца нет */
export const transfers = (kind: Kind): Desk[] => [
  pay("PayPal", "paypal", kind, { form: "https://www.paypal.com/ie/cshelp/aupviolation" }),
  pay("Wise", "wise", kind, { to: "scamreport@wise.com" }),
  pay("Revolut", "revolut", kind, { to: "report-fraud@revolut.com" }),
  bank(kind),
];

// Только каналы для незаконных операций. Формы об авторских правах не подходят: там требуют DMCA-жалобы и доказательства авторства.
// bram@mastercard.com: адрес для всех незаконных операций, кроме пиратства, из формы Mastercard для правоохранительных органов.
export const cards = (kind: Kind): Desk[] => [
  pay("Mastercard", "mastercard", kind, { to: "bram@mastercard.com", note: "mastercard" }),
  pay("Visa", "visa", kind, { form: "https://usa.visa.com/Forms/contact-us-form.html", note: "visa" }),
  pay("UnionPay", "unionpay", kind, { form: "https://www.unionpayintl.com/en/aboutUs/companyProfile/contactUs/", note: "unionpay" }),
  pay("Stripe", "stripe", kind, { to: "complaints@stripe.com", form: "https://stripe.com/complaints" }),
  ...transfers(kind),
];

export const exchanges = (kind: Kind): Desk[] => [
  { name: "Binance", form: URLS.binance, note: "exchange", letter: L.crypto("Binance", kind) },
  { name: "Bybit", form: "https://www.bybit.com/en/help-center/s/webform?state=4", note: "exchange", letter: L.crypto("Bybit", kind) },
  { name: "Kraken", form: "https://support.kraken.com/forms/33616932532628", letter: L.crypto("Kraken", kind) },
  { label: "exchange", letter: L.crypto("[name of the exchange]", kind) },
];

export const services = (kind: Kind): Desk[] => [
  { name: "Cloudflare", form: "https://abuse.cloudflare.com/", letter: L.infrastructure("Cloudflare", kind) },
  { name: "Namecheap", to: "takeitdownact@namecheap.com", letter: L.infrastructure("Namecheap", kind) },
  { name: "GoDaddy", form: "https://supportcenter.godaddy.com/AbuseReport", letter: L.infrastructure("GoDaddy", kind) },
  { label: "host", form: URLS.icann, note: "host", letter: L.infrastructure("[name of the registrar, host or service]", kind) },
];

/** Бот, который продаёт доступ: на чём он работает и кто принимает оплату */
export const bot = (kind: Kind): Desk[] => [{ label: "builder", letter: L.infrastructure("[name of the bot builder or payment service]", kind, "@username of the bot") }];
export const telegramCopyright: Desk[] = [{ name: "Telegram", to: "dmca@telegram.org", letter: L.telegramDmca }];
/** Если автор не хочет называть себя: жалобу подписывает агент со своими контактами */
export const telegramAgent: Desk[] = [
  { label: "agentNotice", to: "dmca@telegram.org", letter: L.telegramDmcaAgent },
  { label: "agentLetter", letter: L.agentAuthorization },
];
export const telegramIntimate = (kind: Kind): Desk[] => [{ name: "Telegram", to: "abuse@telegram.org", letter: L.intimate("Telegram", kind) }];
export const telegramScam: Desk[] = [{ name: "Telegram", to: "abuse@telegram.org", letter: L.scam }];
export const x = (kind: Kind): Desk[] => [
  { name: "X", form: "https://help.x.com/en/forms/safety-and-sensitive-content/take-it-down", letter: L.intimate("X", kind) },
  { label: "platform", letter: L.intimate("[name of the platform]", kind) },
];
export const ftc: Desk[] = [{ label: "ftc", form: "https://takeitdown.ftc.gov/", note: "ftc", letter: L.ftc }];
// Два разных письма: смешивать авторское право и интим без согласия нельзя, у каждого закона свои требования к запросу
export const site: Desk[] = [
  { label: "google", letter: L.takedown("[name of the website and its host]") },
  { label: "googleIntimate", letter: L.intimate("[name of the website]", "leak") },
];
export const again: Desk[] = [{ label: "platform", letter: L.takedown("[name of the website and its host]", true) }];
export const fbi = (kind: Kind): Desk[] => [{ label: "ic3", form: "https://complaint.ic3.gov/", note: "ic3", letter: L.fbi(kind) }];
export const police = (kind: Kind): Desk[] => [{ label: "police", letter: L.police(kind) }];
/** Финансовая разведка США */
export const fincen = (kind: L.Gang): Desk => ({ name: "FinCEN", form: "https://www.fincen.gov/contact", note: "fincen", letter: L.fincen(kind) });
// Службы, которые ведут дела транснациональных групп и принимают сообщения от людей. Интерпол и Европол их не принимают. Сверено 01.01.2027.
export const gangs = (kind: L.Gang): Desk[] => [
  { name: "PHAROS", form: "https://internet-signalement.gouv.fr/", note: kind === "threat" ? "pharosThreat" : "pharos", letter: L.pharos(kind), lang: "fr" },
  { name: "Homeland Security Investigations (HSI, ICE)", form: "https://www.ice.gov/webform/ice-tip-form", note: "hsi", letter: L.hsi(kind) },
];
export const nmhh = (kind: Kind): Desk => ({ name: "NMHH", form: URLS.nmhh, letter: L.hotline("Internet Hotline, NMHH", kind) });
export const hotlines = (kind: Kind): Desk[] => [{ name: "Point de Contact", form: URLS.pdc, letter: L.hotline("Point de Contact", kind) }, nmhh(kind), { name: "PermessoNegato", to: "info@permessonegato.it", form: URLS.permesso, letter: L.hotline("PermessoNegato", kind) }];
export const klgates = (kind: Kind): Desk => ({ name: "K&L Gates", form: URLS.klgates, letter: L.lawyers(kind) });
export const googleIntimate: Desk = { label: "googleIntimate", form: URLS.googleIntimate, letter: L.google };
export const googleCopyright: Desk = { label: "google", form: URLS.google, letter: L.googleCopyright };
export const blackmail: Desk[] = [{ label: "platform", letter: L.blackmail }];
export const doxxing: Desk[] = [{ label: "platform", letter: L.doxxing }];
// Площадка отказала или молчит
const OFCOM = "https://www.ofcom.org.uk/complaints/online-services-sites-apps/sites-and-apps/safety-measures";
// Обязанность из ст. 100 закона 2026 года вступила в силу 29.06.2026, но к площадкам применяется после утверждения кодексов Ofcom. Сверено 02.01.2027
const UK_48 = "Under section 10(3)(b) of the Online Safety Act 2023 a service that is alerted to illegal content must take it down swiftly. Section 100 of the Crime and Policing Act 2026 adds a duty to remove reported intimate images within 48 hours.";
const AU_24 = "Under the Online Safety Act 2021 eSafety can issue a removal notice, and the service must comply within 24 hours.";
export const refused = (kind: Kind): Desk[] => [
  { label: "coordinator", form: URLS.dsaCoordinators, note: "coordinator", letter: L.ignored(kind) },
  { name: "Central European Appeals Hub", to: "info@ceappeals.online", form: "https://ceappeals.online/en/home/", note: "ceah", letter: L.dispute("Central European Appeals Hub", kind) },
  { name: "ADR Center", form: "https://ods.adrcenter.com/", note: "adrCenter", letter: L.dispute("ADR Center", kind) },
  ...(kind === "doxxing" ? [] : [
    { name: "Ofcom", form: OFCOM, note: "ofcom" as const, letter: L.regulator("Ofcom", UK_48, kind) },
    { name: "eSafety (Australia)", form: "https://www.esafety.gov.au/report", letter: L.regulator("eSafety Commissioner", AU_24, kind) },
  ]),
];
export const bing: Desk = { name: "Bing", form: "https://www.microsoft.com/en-us/concern/bing", letter: L.google };
export const subpoena: Desk[] = [{ label: "clerk", form: "https://www.uscourts.gov/federal-court-finder/search", note: "clerk", letter: L.subpoena }];
export const demand = (kind: Kind): Desk[] => [{ label: "offender", letter: L.demand(kind) }];
export const action = (kind: Kind): Desk[] => [{ label: "court", letter: L.action(kind) }];
export const recall: Desk[] = [{ label: "bank", letter: L.recall }];
export const generator: Desk[] = [{ label: "host", letter: L.generator }];
export const googleDoxxing: Desk[] = [{ name: "Google", form: "https://support.google.com/websearch/contact/content_removal_form", letter: L.googleDoxxing }];
export const erasure: Desk[] = [{ label: "platform", letter: L.erasure }, { label: "dataAuthority", letter: L.authority }];
// Блокировка аккаунта. Почты площадок взяты из их условий, адреса органов — с их сайтов, 01.01.2027.
export const appeal: Desk[] = [
  { name: "OnlyFans", to: "support@onlyfans.com", note: "onlyfans", letter: L.appeal("Fenix International Limited (OnlyFans)", "onlyfans") },
  { name: "Fansly", to: "support@fansly.com", letter: L.appeal("Select Media LLC (Fansly)", "fansly") },
  { name: "MintStars", to: "support@mintstars.co.uk", letter: L.appeal("Mintstars Ltd", "mintstars") },
  { name: "Telegram", form: "https://t.me/EURegulation", note: "telegramEu", letter: L.appeal("Telegram", "telegram") },
  { label: "platform", letter: L.appeal("[name of the platform]", "other") },
];
export const access: Desk[] = [{ label: "platform", letter: L.access }];
export const coordinator: Desk[] = [{ label: "coordinator", form: URLS.dsaCoordinators, note: "coordinator", letter: L.coordinator }];
export const settlement: Desk[] = [
  { name: "ADROIT", form: "https://adroit.legal/", note: "adroit", letter: L.settlement("ADROIT") },
  { name: "Central European Appeals Hub", to: "info@ceappeals.online", form: "https://ceappeals.online/en/home/", note: "ceah", letter: L.settlement("Central European Appeals Hub") },
  { name: "ADR Center", form: "https://ods.adrcenter.com/", note: "adrCenter", letter: L.settlement("ADR Center") },
];
export const britain: Desk[] = [
  { name: "Ofcom", form: OFCOM, note: "ofcom", letter: L.ofcom },
  { name: "Competition and Markets Authority (CMA)", to: "general.enquiries@cma.gov.uk", form: "https://www.gov.uk/guidance/contact-the-cma", note: "cma", letter: L.cma },
];
export const america: Desk[] = [
  { label: "ftc", form: "https://reportfraud.ftc.gov/", note: "ftcReport", letter: L.consumer("Federal Trade Commission") },
  { label: "maryland", form: "https://oag.maryland.gov/i-need-to/Pages/business-complaints.aspx", note: "maryland", letter: L.consumer("Office of the Attorney General of Maryland, Consumer Protection Division") },
  { label: "florida", form: "https://www.myfloridalegal.com/how-to-contact-us/file-a-complaint", note: "florida", letter: L.consumer("Office of the Attorney General of Florida") },
];
export const equality: Desk[] = [
  { name: "Equality Advisory and Support Service", form: "https://www.equalityadvisoryservice.com/", note: "eass", letter: L.equality },
  { label: "equality", form: URLS.equalityBodies, note: "equality", letter: L.equality },
];
export const labour: Desk[] = [{ label: "labour", note: "labour", letter: L.labour }];
export const un: Desk[] = [{ label: "un", form: "https://spsubmission.ohchr.org/", note: "un", letter: L.un }];
export const allies: Desk[] = [
  { name: "Free Speech Coalition", form: "https://www.freespeechcoalition.com/contact-us", note: "fsc", letter: L.ally },
  { name: "Woodhull Freedom Foundation", form: "https://www.woodhullfoundation.org/get-involved/contact-us/", note: "woodhull", letter: L.ally },
  { name: "European Sex Workers’ Rights Alliance", form: "https://www.eswalliance.org/contact_page_new", note: "eswa", letter: L.ally },
  { name: "United Voices of the World", form: "https://www.uvwunion.org.uk/en/home/", note: "uvw", letter: L.ally },
];
export const claim: Desk[] = [{ label: "platform", letter: L.claim }];
export const suit: Desk[] = [{ label: "court", letter: L.suit }];
export const payout: Desk[] = [{ label: "platform", letter: L.payout }];
export const ngo: Desk[] = [
  { name: "Rainbow Railroad", form: URLS.rainbow, letter: L.ngo },
];
