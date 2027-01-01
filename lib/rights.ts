import type { Locale } from "./i18n/locales";
import type { Right } from "./i18n/rights";

/** Статья закона: какое право даёт, как называется, где оригинал. Остальное необязательно: самое строгое наказание, срок удаления, размер компенсации */
export type Article = { right: Right; ref: string; url: string; years?: number; days?: number; life?: true; hours?: number; sum?: string };

const a = (right: Right, ref: string, url: string, more: Omit<Article, "right" | "ref" | "url"> = {}): Article => ({ right, ref, url, ...more });

const usc = (title: number, section: string) => `https://www.law.cornell.edu/uscode/text/${title}/${section}`;
const uk = (act: string) => `https://www.legislation.gov.uk/ukpga/${act}`;
const ca = (act: string, section: string) => `https://laws-lois.justice.gc.ca/eng/acts/${act}/section-${section}.html`;
const de = (path: string) => `https://www.gesetze-im-internet.de/${path}.html`;
const at = (path: string) => `https://www.jusline.at/gesetz/${path}`;
const fr = (id: string) => `https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI${id}`;
const FR_PENAL = "https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006070719/";
const FR_CIVIL = "https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006070721/";
const boe = (id: string) => `https://www.boe.es/buscar/act.php?id=BOE-A-${id}`;
const it = (path: string) => `https://www.brocardi.it/${path}.html`;
const nl = (law: string, article: string) => `https://wetten.overheid.nl/jci1.3:c:${law}&artikel=${article}`;
const pt = (article: string) => `https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=109&tabela=leis&ficha=1&pagina=1&so_miolo=&artigo_id=109A${article}`;
const pl = (path: string) => `https://lexlege.pl/${path}/`;
const ie = (path: string) => `https://www.irishstatutebook.ie/eli/${path}/enacted/en/html`;
const br = (path: string) => `https://www.planalto.gov.br/ccivil_03/${path}.htm`;
const ar = (path: string) => `https://servicios.infoleg.gob.ar/infolegInternet/anexos/${path}/texact.htm`;
const cl = (id: number) => `https://www.bcn.cl/leychile/navegar?idNorma=${id}`;
const co = (path: string) => `http://www.secretariasenado.gov.co/senado/basedoc/${path}.html`;
const mx = (file: string) => `https://www.diputados.gob.mx/LeyesBiblio/pdf/${file}.pdf`;
const ru = (path: string) => `https://www.zakonrf.info/${path}/`;
const eu = (path: string) => `https://eur-lex.europa.eu/eli/${path}/oj`;
const AU_CODE = "https://www.legislation.gov.au/C2004A04868/latest/text";
const BR_PENAL = br("decreto-lei/del2848compilado");
const AR_PENAL = ar("15000-19999/16546");
const AR_CIVIL = ar("235000-239999/235975");

/** Общее право ЕС. Показываем отдельно и вместе с законами стран Евросоюза */
const EU: Article[] = [
  a("intimateEu", "Directive (EU) 2024/1385, Art. 5", eu("dir/2024/1385")),
  a("notice", "DSA, Regulation (EU) 2022/2065, Art. 6, 16", eu("reg/2022/2065")),
  a("erase", "GDPR, Art. 17, 77", eu("reg/2016/679")),
  a("moral", "GDPR, Art. 79, 82", eu("reg/2016/679")),
  a("damages", "Directive 2004/48/EC, Art. 13", eu("dir/2004/48")),
  a("reasons", "DSA, Regulation (EU) 2022/2065, Art. 17, 20, 21, 53", eu("reg/2022/2065")),
  a("p2b", "Regulation (EU) 2019/1150, Art. 4", eu("reg/2019/1150")),
  a("review", "GDPR, Art. 15, 22", eu("reg/2016/679")),
  a("work", "Directive (EU) 2024/2831, Art. 10, 11", eu("dir/2024/2831")),
];

/**
 * Страны в порядке показа, код ISO 3166 (EU для Евросоюза). Тексты прав лежат в lib/i18n/rights.ts.
 * Сверено 01.01.2027. Берём только принятые законы: законопроекты не подходят.
 */
export const RIGHTS = {
  RU: [
    a("private", "УК РФ, ст. 137", ru("uk/137"), { years: 4 }),
    a("private", "УК РФ, ст. 272.1", ru("uk/272.1"), { years: 4 }),
    a("blackmail", "УК РФ, ст. 163", ru("uk/163"), { years: 4 }),
    a("threats", "УК РФ, ст. 119", ru("uk/119"), { years: 2 }),
    a("piracy", "УК РФ, ст. 146, ч. 2", ru("uk/146"), { years: 2 }),
    a("image", "ГК РФ, ст. 152.1", ru("gk/152.1")),
    a("moral", "ГК РФ, ст. 151, 152.2", ru("gk/152.2")),
    a("damages", "ГК РФ, ст. 1301", ru("gk/1301"), { sum: "10 000 – 10 000 000 ₽" }),
    a("fair", "ГК РФ, ст. 428", ru("gk/428")),
  ],
  EU,
  US: [
    a("intimate", "47 U.S.C. § 223(h)", usc(47, "223"), { years: 2 }),
    a("deepfake", "47 U.S.C. § 223(h)(3)", usc(47, "223"), { years: 2 }),
    a("remove", "Take It Down Act, sec. 3", "https://www.congress.gov/119/plaws/publ12/PLAW-119publ12.htm", { hours: 48 }),
    a("blackmail", "18 U.S.C. § 875(d)", usc(18, "875"), { years: 2 }),
    a("threatPublish", "47 U.S.C. § 223(h)(6)", usc(47, "223"), { years: 2 }),
    a("stalking", "18 U.S.C. § 2261A(2)", usc(18, "2261A"), { years: 5 }),
    a("piracy", "17 U.S.C. § 506, 18 U.S.C. § 2319", usc(18, "2319"), { years: 5 }),
    a("damages", "17 U.S.C. § 504", usc(17, "504"), { sum: "$750 – $150,000" }),
    a("identify", "17 U.S.C. § 512(h)", usc(17, "512")),
    a("fair", "15 U.S.C. § 45", usc(15, "45")),
  ],
  GB: [
    a("intimate", "Sexual Offences Act 2003, s. 66B", uk("2003/42/section/66B"), { years: 2 }),
    a("deepfake", "Sexual Offences Act 2003, s. 66B", uk("2003/42/section/66B"), { years: 2 }),
    a("remove", "Crime and Policing Act 2026", "https://www.gov.uk/government/publications/crime-and-policing-act-2026-factsheets/crime-and-policing-act-2026-intimate-image-abuse-factsheet", { hours: 48 }),
    a("blackmail", "Theft Act 1968, s. 21", uk("1968/60/section/21"), { years: 14 }),
    a("threatPublish", "Sexual Offences Act 2003, s. 66B(4)", uk("2003/42/section/66B"), { years: 2 }),
    a("stalking", "Protection from Harassment Act 1997, s. 2A, 4A", uk("1997/40/section/4A"), { years: 10 }),
    a("piracy", "Copyright, Designs and Patents Act 1988, s. 107", uk("1988/48/section/107"), { years: 10 }),
    a("damages", "Copyright, Designs and Patents Act 1988, s. 96, 97", uk("1988/48/section/96")),
    a("moral", "Protection from Harassment Act 1997, s. 3", uk("1997/40/section/3")),
    a("erase", "UK GDPR, Art. 17", "https://www.legislation.gov.uk/eur/2016/679/article/17"),
    a("complaint", "Online Safety Act 2023, s. 21", uk("2023/50/section/21")),
    a("fair", "Consumer Rights Act 2015, s. 62", uk("2015/15/section/62")),
    a("equal", "Equality Act 2010, s. 29", uk("2010/15/section/29")),
    a("review", "UK GDPR, Art. 15", "https://www.legislation.gov.uk/eur/2016/679/article/15"),
  ],
  CA: [
    a("intimate", "Criminal Code, s. 162.1", ca("c-46", "162.1"), { years: 10 }),
    a("deepfake", "Criminal Code, s. 162.1", ca("c-46", "162.1"), { years: 10 }),
    a("blackmail", "Criminal Code, s. 346", ca("c-46", "346"), { life: true }),
    a("threatPublish", "Criminal Code, s. 162.1(1.1)", ca("c-46", "162.1")),
    a("stalking", "Criminal Code, s. 264", ca("c-46", "264"), { years: 10 }),
    a("piracy", "Copyright Act, s. 42", ca("c-42", "42"), { years: 5 }),
    a("damages", "Copyright Act, s. 38.1", ca("c-42", "38.1"), { sum: "CAD 500 – 20,000" }),
    a("equal", "Canadian Human Rights Act, s. 3, 5", ca("h-6", "5")),
  ],
  AU: [
    a("intimate", "Criminal Code, s. 474.17A", AU_CODE, { years: 6 }),
    a("deepfake", "Criminal Code, s. 474.17A", AU_CODE, { years: 6 }),
    a("remove", "Online Safety Act 2021, s. 77–79", "https://www.legislation.gov.au/C2021A00076/latest/text", { hours: 24 }),
    a("threats", "Criminal Code, s. 474.15, 474.17", AU_CODE),
    a("doxing", "Criminal Code, s. 474.17C, 474.17D", AU_CODE, { years: 7 }),
    a("moral", "Privacy Act 1988, Schedule 2", "https://www.oaic.gov.au/privacy/your-privacy-rights/more-privacy-rights/statutory-tort-for-serious-invasions-of-privacy"),
    a("damages", "Copyright Act 1968, s. 115", "https://www.legislation.gov.au/C1968A00063/latest/text"),
    a("equal", "Sex Discrimination Act 1984, s. 5A, 22", "https://www.legislation.gov.au/C2004A02868/latest/text"),
  ],
  DE: [
    a("intimate", "StGB § 201a", de("stgb/__201a"), { years: 2 }),
    a("intimate", "StGB § 184k", de("stgb/__184k"), { years: 2 }),
    a("blackmail", "StGB § 253", de("stgb/__253"), { years: 5 }),
    a("stalking", "StGB § 238", de("stgb/__238"), { years: 3 }),
    a("doxing", "StGB § 126a", de("stgb/__126a"), { years: 3 }),
    a("piracy", "UrhG § 106, 108a", de("urhg/__108a"), { years: 5 }),
    a("image", "KunstUrhG § 22, 33", de("kunsturhg/__22"), { years: 1 }),
    a("moral", "BGB § 823, 1004", de("bgb/__823")),
    a("damages", "UrhG § 97", de("urhg/__97")),
    a("fair", "BGB § 307, 314", de("bgb/__307")),
    a("equal", "AGG § 19", de("agg/__19")),
  ],
  FR: [
    a("intimate", "Code pénal, art. 226-2-1", FR_PENAL, { years: 2 }),
    a("deepfake", "Code pénal, art. 226-8-1", FR_PENAL, { years: 3 }),
    a("blackmail", "Code pénal, art. 312-10", fr("000006418179"), { years: 7 }),
    a("doxing", "Code pénal, art. 223-1-1", fr("000049312762"), { years: 3 }),
    a("piracy", "Code de la propriété intellectuelle, art. L335-2", fr("000032655082"), { years: 3 }),
    a("image", "Code civil, art. 9", FR_CIVIL),
    a("equal", "Code pénal, art. 225-1, 225-2", FR_PENAL, { years: 3 }),
  ],
  ES: [
    a("intimate", "Código Penal, art. 197.7", `${boe("1995-25444")}#a197`, { years: 1 }),
    a("blackmail", "Código Penal, art. 171.2, 243", `${boe("1995-25444")}#a171`, { years: 5 }),
    a("stalking", "Código Penal, art. 172 ter", boe("1995-25444"), { years: 2 }),
    a("private", "Código Penal, art. 197.1–197.3", `${boe("1995-25444")}#a197`, { years: 5 }),
    a("piracy", "Código Penal, art. 270", `${boe("1995-25444")}#a270`, { years: 4 }),
    a("image", "Ley Orgánica 1/1982, art. 7, 9", boe("1982-11196")),
    a("damages", "Ley de Propiedad Intelectual, art. 138–140", boe("1996-8930")),
    a("equal", "Ley 15/2022, art. 2, 17", boe("2022-11589")),
  ],
  IT: [
    a("intimate", "Codice penale, art. 612-ter", it("codice-penale/libro-secondo/titolo-xii/capo-iii/sezione-iii/art612ter"), { years: 6 }),
    a("deepfake", "Codice penale, art. 612-quater", it("codice-penale/libro-secondo/titolo-xii/capo-iii/sezione-iii/art612quater"), { years: 5 }),
    a("blackmail", "Codice penale, art. 629", it("codice-penale/libro-secondo/titolo-xiii/capo-i/art629"), { years: 10 }),
    a("stalking", "Codice penale, art. 612-bis", it("codice-penale/libro-secondo/titolo-xii/capo-iii/sezione-iii/art612bis"), { years: 6.5 }),
    a("piracy", "Legge 633/1941, art. 171-ter", it("legge-diritto-autore/titolo-iii/capo-iii/sezione-ii/art171ter"), { years: 4 }),
  ],
  NL: [
    a("intimate", "Wetboek van Strafrecht, art. 254ba", nl("BWBR0001854", "254ba"), { years: 2 }),
    a("blackmail", "Wetboek van Strafrecht, art. 318", nl("BWBR0001854", "318"), { years: 4 }),
    a("stalking", "Wetboek van Strafrecht, art. 285b", nl("BWBR0001854", "285b"), { years: 3 }),
    a("doxing", "Wetboek van Strafrecht, art. 285d", nl("BWBR0001854", "285d"), { years: 2 }),
    a("piracy", "Auteurswet, art. 31, 31a, 31b", nl("BWBR0001886", "31b"), { years: 4 }),
    a("image", "Auteurswet, art. 21", nl("BWBR0001886", "21")),
    a("damages", "Auteurswet, art. 27", nl("BWBR0001886", "27")),
    a("equal", "Algemene wet gelijke behandeling, art. 7", nl("BWBR0006502", "7")),
  ],
  PT: [
    a("intimate", "Código Penal, art. 193", pt("0193"), { years: 5 }),
    a("blackmail", "Código Penal, art. 223", pt("0223"), { years: 5 }),
    a("stalking", "Código Penal, art. 154-A", pt("0154A"), { years: 3 }),
  ],
  PL: [
    a("intimate", "Kodeks karny, art. 191a", pl("kk/art-191a"), { years: 5 }),
    a("blackmail", "Kodeks karny, art. 282 § 2", pl("kk/art-282"), { years: 10 }),
    a("stalking", "Kodeks karny, art. 190a", pl("kk/art-190a"), { years: 8 }),
  ],
  AT: [
    a("intimate", "StGB § 107c, 120a", at("stgb/paragraf/107c"), { years: 1 }),
    a("blackmail", "StGB § 144", at("stgb/paragraf/144"), { years: 5 }),
    a("stalking", "StGB § 107a", at("stgb/paragraf/107a"), { years: 1 }),
    a("image", "UrhG § 78", at("urhg/paragraf/78")),
    a("damages", "UrhG § 87", at("urhg/paragraf/87")),
  ],
  IE: [
    a("intimate", "Act 32 of 2020, s. 2, 3", ie("2020/act/32"), { years: 7 }),
    a("threatPublish", "Act 32 of 2020, s. 2", ie("2020/act/32"), { years: 7 }),
    a("blackmail", "Criminal Justice (Public Order) Act 1994, s. 17", ie("1994/act/2/section/17"), { years: 14 }),
    a("stalking", "Non-Fatal Offences against the Person Act 1997, s. 10", ie("2020/act/32/section/10"), { years: 10 }),
  ],
  BR: [
    a("intimate", "Código Penal, art. 218-C", BR_PENAL, { years: 10 }),
    a("deepfake", "Código Penal, art. 216-B", BR_PENAL, { years: 1 }),
    a("removeBr", "Marco Civil da Internet, art. 21", br("_ato2011-2014/2014/lei/l12965")),
    a("blackmail", "Código Penal, art. 158", BR_PENAL, { years: 10 }),
    a("stalking", "Código Penal, art. 147-A", BR_PENAL, { years: 2 }),
    a("piracy", "Código Penal, art. 184", BR_PENAL, { years: 4 }),
    a("image", "Código Civil, art. 20, 21", br("leis/2002/l10406compilada")),
    a("moral", "Constituição Federal, art. 5, X", br("constituicao/constituicao")),
    a("damages", "Lei 9.610/1998, art. 102, 103", br("leis/l9610")),
    a("erase", "LGPD, art. 18", br("_ato2015-2018/2018/lei/l13709")),
    a("fair", "Código Civil, art. 422; Código de Defesa do Consumidor, art. 51", br("leis/l8078compilado")),
    a("review", "LGPD, art. 18, 20", br("_ato2015-2018/2018/lei/l13709")),
  ],
  MX: [
    a("intimate", "Código Penal Federal, art. 199 Octies", mx("CPF"), { years: 6 }),
    a("blackmail", "Ley General en Materia de Extorsión, art. 15", "https://sidof.segob.gob.mx/notas/5774377", { years: 25 }),
    a("image", "Ley Federal del Derecho de Autor, art. 87", mx("LFDA")),
  ],
  AR: [
    a("blackmail", "Código Penal, art. 168, 169", AR_PENAL, { years: 8 }),
    a("threats", "Código Penal, art. 149 bis", AR_PENAL, { years: 4 }),
    a("piracy", "Ley 11.723, art. 71, 72", ar("40000-44999/42755")),
    a("image", "Código Civil y Comercial, art. 53", AR_CIVIL),
    a("moral", "Código Civil y Comercial, art. 1770", AR_CIVIL),
    a("erase", "Ley 25.326, art. 16", ar("60000-64999/64790")),
    a("fair", "Ley 24.240, art. 37", ar("0-4999/638")),
    a("equal", "Ley 23.592, art. 1", ar("20000-24999/20465")),
  ],
  CL: [
    a("intimate", "Código Penal, art. 161-D", cl(1984), { days: 540 }),
    a("blackmail", "Código Penal, art. 161-B", cl(1984), { years: 5 }),
  ],
  CO: [
    a("blackmail", "Código Penal, art. 244", co("ley_0599_2000_pr009"), { years: 24 }),
    a("private", "Código Penal, art. 269F", co("ley_0599_2000_pr010"), { years: 8 }),
    a("piracy", "Código Penal, art. 271", co("ley_0599_2000_pr010"), { years: 8 }),
    a("erase", "Ley 1581 de 2012, art. 8", co("ley_1581_2012")),
    a("equal", "Código Penal, art. 134A", co("ley_0599_2000_pr004"), { years: 3 }),
  ],
} satisfies Record<string, Article[]>;

export type Country = keyof typeof RIGHTS;
export const COUNTRIES = Object.keys(RIGHTS) as Country[];

/** Страны Евросоюза: к их законам добавляем общие нормы */
const MEMBERS: Country[] = ["DE", "FR", "ES", "IT", "NL", "PT", "PL", "AT", "IE"];

/** Какие права относятся к ситуации. Ключи — slug из lib/cases.ts */
const RECORDS: Right[] = ["intimate", "intimateEu", "piracy", "private", "remove", "removeBr", "notice", "image", "moral", "damages", "identify", "erase"];
const BY_CASE: Record<string, Right[]> = {
  "telegram-leak": RECORDS,
  "stolen-content": RECORDS,
  deepfake: ["deepfake", "intimateEu", "intimate", "remove", "removeBr", "notice", "image", "moral", "erase"],
  blackmail: ["blackmail", "threatPublish", "threats", "stalking", "intimate", "intimateEu", "moral"],
  doxxing: ["doxing", "private", "stalking", "threats", "blackmail", "moral", "image", "notice", "erase"],
  "account-banned": ["reasons", "p2b", "complaint", "fair", "equal", "review", "work"],
};

/** Статьи страны для одной ситуации, по порядку из BY_CASE. Если у страны есть своя норма, общую норму ЕС о том же не повторяем */
export function articles(slug: string, country: Country): Article[] {
  const own: Article[] = RIGHTS[country];
  const all = MEMBERS.includes(country) ? [...own, ...EU.filter(({ right }) => !own.some((o) => o.right === right))] : own;
  return BY_CASE[slug].flatMap((right) => all.filter((x) => x.right === right));
}

/** Страна, которую показываем, пока читатель не выбрал свою */
export const HOME: Record<Locale, Country> = { ru: "RU", en: "US", de: "DE", es: "ES", fr: "FR", it: "IT", nl: "NL", pt: "BR" };
