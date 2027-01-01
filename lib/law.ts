import type { Locale } from "./i18n/locales";

type Source = {
  url: string;
  /** Имя, которое не переводится. Остальные названия лежат в словарях, в разделе law */
  name?: string;
  /** Адреса переводов документа */
  by?: Partial<Record<Locale, string>>;
};

const UN = "https://www.un.org";
const OHCHR = "https://www.ohchr.org";
const udhr: Source = {
  url: `${UN}/en/about-us/universal-declaration-of-human-rights`,
  by: {
    ru: `${UN}/ru/documents/decl_conv/declarations/declhr.shtml`,
    es: `${UN}/es/about-us/universal-declaration-of-human-rights`,
    fr: `${UN}/fr/about-us/universal-declaration-of-human-rights`,
    de: `${OHCHR}/en/human-rights/universal-declaration/translations/german-deutsch`,
    it: `${OHCHR}/en/human-rights/universal-declaration/translations/italian`,
    nl: `${OHCHR}/en/human-rights/universal-declaration/translations/dutch-nederlands`,
    pt: `${OHCHR}/en/human-rights/universal-declaration/translations/portuguese`,
  },
};
const ccpr = "instruments-mechanisms/instruments/international-covenant-civil-and-political-rights";
const eurLex = (id: string): Source => {
  const url = `https://eur-lex.europa.eu/eli/${id}/oj`;
  return {
    url,
    by: { en: `${url}/eng`, es: `${url}/spa`, fr: `${url}/fra`, de: `${url}/deu`, it: `${url}/ita`, nl: `${url}/nld`, pt: `${url}/por` },
  };
};

// Источники, на которые ссылается сайт: нормы права, правила площадок и исследования.
const SOURCES = {
  udhr,
  udhrWork: udhr,
  udhrCourt: udhr,
  udhrPrivacy: udhr,
  trips: { url: "https://www.wto.org/english/docs_e/legal_e/27-trips_05_e.htm" },
  iccpr: {
    url: `${OHCHR}/en/${ccpr}`,
    by: { ru: `${UN}/ru/documents/decl_conv/conventions/pactpol.shtml`, es: `${OHCHR}/es/${ccpr}`, fr: `${OHCHR}/fr/${ccpr}` },
  },
  dmca: { name: "DMCA, 17 U.S.C. § 512", url: "https://www.law.cornell.edu/uscode/text/17/512" },
  usCriminal: { name: "17 U.S.C. § 506", url: "https://www.law.cornell.edu/uscode/text/17/506" },
  usExtortion: { name: "18 U.S.C. § 875(d)", url: "https://www.law.cornell.edu/uscode/text/18/875" },
  takeItDown: { url: "https://www.congress.gov/119/plaws/publ12/PLAW-119publ12.htm" },
  berne: { url: "https://www.law.cornell.edu/treaties/berne/5.html" },
  beijing: { url: "https://www.wipo.int/en/web/treaties/ip/beijing/summary_beijing" },
  reklos: { url: "https://hudoc.echr.coe.int/eng?i=001-90617" },
  toonen: { url: "https://hrlibrary.umn.edu/undocs/html/vws488.htm" },
  yogyakarta: { url: "https://yogyakartaprinciples.org/principle-36-yp10/" },
  gdpr: eurLex("reg/2016/679"),
  violence: eurLex("dir/2024/1385"),
  // Блокировка аккаунтов
  dsaBan: { ...eurLex("reg/2022/2065"), name: "(EU) 2022/2065 (DSA), Art. 14, 17, 20, 21, 53" },
  p2b: { ...eurLex("reg/2019/1150"), name: "(EU) 2019/1150, Art. 4, 11, 14" },
  platformWork: { ...eurLex("dir/2024/2831"), name: "(EU) 2024/2831, Art. 10, 11" },
  ilo193: { name: "ILO C193, Art. 15, 17", url: "https://www.ilo.org/sites/default/files/2026-06/ILC114-Instrument%20C.193-EN.pdf" },
  ukSafety: { name: "Online Safety Act 2023, s. 21", url: "https://www.legislation.gov.uk/ukpga/2023/50/section/21" },
  ukEquality: { name: "Equality Act 2010, s. 29", url: "https://www.legislation.gov.uk/ukpga/2010/15/section/29" },
  ilga: { url: "https://database.ilga.org/criminalisation-consensual-same-sex-sexual-acts" },
  uk242: { url: "https://www.zakonrf.info/uk/242/" },
  koap621: { url: "https://www.zakonrf.info/koap/6.21/" },
  kz: { url: "https://www.azattyqasia.org/a/tokaev-podpisal-spornyy-zakonoproekt-o-zaprete-propagandy-lgbt-/33636497.html" },
  // Уголовные законы о публикации интимных материалов без согласия
  usNcii: { name: "47 U.S.C. § 223(h)", url: "https://www.law.cornell.edu/uscode/text/47/223" },
  uk66b: { name: "Sexual Offences Act 2003, s. 66B", url: "https://www.legislation.gov.uk/ukpga/2003/42/section/66B" },
  uk107: { name: "Copyright, Designs and Patents Act 1988, s. 107", url: "https://www.legislation.gov.uk/ukpga/1988/48/section/107" },
  ie2020: { name: "Act 32 of 2020, s. 2–3", url: "https://www.irishstatutebook.ie/eli/2020/act/32/enacted/en/html" },
  ca162: {
    name: "Criminal Code, s. 162.1",
    url: "https://laws-lois.justice.gc.ca/eng/acts/c-46/section-162.1.html",
    by: { fr: "https://laws-lois.justice.gc.ca/fra/lois/c-46/section-162.1.html" },
  },
  ca42: {
    name: "Copyright Act, s. 42",
    url: "https://laws-lois.justice.gc.ca/eng/acts/c-42/section-42.html",
    by: { fr: "https://laws-lois.justice.gc.ca/fra/lois/c-42/section-42.html" },
  },
  au474: { name: "Criminal Code, s. 474.17A", url: "https://www.legislation.gov.au/C2004A04868/latest/text" },
  de201a: { name: "StGB § 201a", url: "https://www.gesetze-im-internet.de/stgb/__201a.html" },
  de184k: { name: "StGB § 184k", url: "https://www.gesetze-im-internet.de/stgb/__184k.html" },
  de108a: { name: "UrhG § 108a", url: "https://www.gesetze-im-internet.de/urhg/__108a.html" },
  fr226: { name: "Code pénal, art. 226-2-1", url: "https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006070719/" },
  fr2268: { name: "Code pénal, art. 226-8-1", url: "https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006070719/" },
  es197: { name: "Código Penal, art. 197.7", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a197" },
  es270: { name: "Código Penal, art. 270", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a270" },
  it612ter: { name: "Codice penale, art. 612-ter", url: "https://www.brocardi.it/codice-penale/libro-secondo/titolo-xii/capo-iii/sezione-iii/art612ter.html" },
  it171ter: { name: "Legge 633/1941, art. 171-ter", url: "https://www.brocardi.it/legge-diritto-autore/titolo-iii/capo-iii/sezione-ii/art171ter.html" },
  it612quater: { name: "Codice penale, art. 612-quater", url: "https://www.brocardi.it/codice-penale/libro-secondo/titolo-xii/capo-iii/sezione-iii/art612quater.html" },
  nl254: { name: "Wetboek van Strafrecht, art. 254ba", url: "https://wetten.overheid.nl/jci1.3:c:BWBR0001854&artikel=254ba" },
  pt193: { name: "Código Penal, art. 193 (Lei 26/2023)", url: "https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=3649&tabela=leis&ficha=1&pagina=1&so_miolo=" },
  br218: { name: "Código Penal, art. 218-C", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm" },
  una: { name: "Texas Business Organizations Code, Chapter 252", url: "https://statutes.capitol.texas.gov/docs/BO/pdf/BO.252.pdf" },
  texasFraud: { name: "Texas Business & Commerce Code, § 17.47", url: "https://texas.public.law/statutes/tex._bus._and_com._code_section_17.47" },
  texasVictims: { name: "Texas Code of Criminal Procedure, Art. 56B.101", url: "https://texas.public.law/statutes/tex._code_of_crim._proc._article_56b.101" },
  texasCharity: { name: "Texas Property Code, § 123.002", url: "https://texas.public.law/statutes/tex._prop._code_section_123.002" },
  usRights: { name: "18 U.S.C. § 241", url: "https://www.law.cornell.edu/uscode/text/18/241" },
  usRico: { name: "18 U.S.C. § 1962", url: "https://www.law.cornell.edu/uscode/text/18/1962" },
  usLaundering: { name: "18 U.S.C. § 1956", url: "https://www.law.cornell.edu/uscode/text/18/1956" },
  usPiracy: { name: "18 U.S.C. § 2319", url: "https://www.law.cornell.edu/uscode/text/18/2319" },
  usDemocracy: { name: "22 U.S.C. § 8202", url: "https://www.law.cornell.edu/uscode/text/22/8202" },
  usNgo: { name: "22 U.S.C. § 8211", url: "https://www.law.cornell.edu/uscode/text/22/8211" },
  firstAmendment: { name: "U.S. Constitution, First Amendment", url: "https://www.law.cornell.edu/constitution/first_amendment" },
  naacp: { name: "NAACP v. Alabama, 357 U.S. 449", url: "https://www.law.cornell.edu/supremecourt/text/357/449" },
  fsc: { name: "Free Speech Coalition, 2023", url: "https://www.freespeechcoalition.com/banks" },
  kluger: { name: "Kluger, DeNisi. Psychological Bulletin, 1996", url: "https://doi.org/10.1037/0033-2909.119.2.254" },
  barrett: { name: "Barrett. Social Cognitive and Affective Neuroscience, 2017", url: "https://doi.org/10.1093/scan/nsw154" },
  brown: { name: "Brown. Families in Society, 2006", url: "https://doi.org/10.1606/1044-3894.3483" },
} satisfies Record<string, Source>;

/** Аналоги неинкорпорированного объединения в других странах: язык, форма, норма. Названия стран лежат в словарях, org.countries */
export const FORMS = [
  ["fr", "Association non déclarée", "Loi du 1er juillet 1901, art. 2"],
  ["en", "Unincorporated association", "Common law; Civil Procedure Rules, r. 19.8"],
  ["de", "Verein ohne Rechtspersönlichkeit", "BGB § 54"],
  ["es", "Asociación no inscrita", "Ley Orgánica 1/2002, art. 5, 10"],
  ["nl", "Informele vereniging", "Burgerlijk Wetboek, art. 2:26, 2:30"],
];

/** Органы США и Техаса, которые защищают граждан, НКО и гражданское общество: официальное имя, сайт, нормы, иконка public/icon-*.svg. Названия на языке читателя лежат в словарях, org.offices */
export const AUTHORITIES: [name: string, url: string, laws: LawKey[], icon: string][] = [
  ["Office of the Attorney General of Texas", "https://www.texasattorneygeneral.gov", ["texasFraud", "texasVictims", "texasCharity"], "texas"],
  ["U.S. Department of Justice, Civil Rights Division", "https://www.justice.gov/crt", ["usRights"], "justice"],
  [
    "U.S. Department of State, Bureau of Democracy, Human Rights, and Labor",
    "https://www.state.gov/bureaus-offices/under-secretary-for-foreign-assistance-humanitarian-affairs-and-religious-freedom/bureau-of-democracy-human-rights-and-labor/",
    ["usDemocracy", "usNgo"],
    "society",
  ],
  ["Federal Bureau of Investigation, Internet Crime Complaint Center", "https://www.ic3.gov/", ["usRico", "usLaundering", "usPiracy", "usNcii"], "cyber"],
];

/** Управление Верховного комиссара ООН по правам человека. Контакты со страницы ohchr.org/en/contact-us */
export const UN_OFFICE = {
  address: "Palais des Nations, 8–14 Avenue de la Paix, CH-1201 Geneva, Switzerland",
  phone: "+41 22 917 92 20",
  email: "ohchr-infodesk@un.org",
  url: "https://www.ohchr.org",
  complaints: "https://complaints.ohchr.org",
};

export type LawKey = keyof typeof SOURCES;
export const LAW: Record<LawKey, Source> = SOURCES;
