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

export const telegramCopyright: Desk[] = [{ name: "Telegram", to: "dmca@telegram.org", letter: L.takedown("Telegram") }];
export const telegramIntimate = (kind: Kind): Desk[] => [{ name: "Telegram", to: "abuse@telegram.org", letter: L.intimate("Telegram", kind) }];
export const telegramScam: Desk[] = [{ name: "Telegram", to: "abuse@telegram.org", letter: L.scam }];
export const x = (kind: Kind): Desk[] => [
  { name: "X", form: "https://help.x.com/en/forms/safety-and-sensitive-content/take-it-down", letter: L.intimate("X", kind) },
  { label: "platform", letter: L.intimate("[name of the platform]", kind) },
];
export const ftc: Desk[] = [{ label: "ftc", form: "https://takeitdown.ftc.gov/", note: "ftc", letter: L.ftc }];
export const site: Desk[] = [{ label: "platform", letter: L.takedown("[name of the website and its host]") }];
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
export const hotlines = (kind: Kind): Desk[] => [{ name: "Point de Contact", form: URLS.pdc, letter: L.hotline("Point de Contact", kind) }, nmhh(kind)];
export const klgates = (kind: Kind): Desk => ({ name: "K&L Gates", form: URLS.klgates, letter: L.lawyers(kind) });
export const googleIntimate: Desk = { label: "googleIntimate", form: URLS.googleIntimate, letter: L.google };
export const googleCopyright: Desk = { label: "google", form: URLS.google, letter: L.googleCopyright };
export const blackmail: Desk[] = [{ label: "platform", letter: L.blackmail }];
export const doxxing: Desk[] = [{ label: "platform", letter: L.doxxing }];
export const appeal: Desk[] = [{ label: "platform", letter: L.appeal }];
export const payout: Desk[] = [{ label: "platform", letter: L.payout }];
export const ngo: Desk[] = [
  { name: "Rainbow Railroad", form: URLS.rainbow, letter: L.ngo },
  { name: "Access Now", form: URLS.accessNow, letter: L.ngo },
];
