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
const victims = "instruments-mechanisms/instruments/declaration-basic-principles-justice-victims-crime-and-abuse";
const TOC = "https://www.unodc.org/documents/treaties/UNTOC/Publications/TOC%20Convention/TOCebook";
const untoc: Source = { url: `${TOC}-e.pdf`, by: { ru: `${UN}/ru/documents/decl_conv/conventions/orgcrime.shtml` } };
const eurLex = (id: string): Source => {
  const url = `https://eur-lex.europa.eu/eli/${id}/oj`;
  return {
    url,
    by: { en: `${url}/eng`, es: `${url}/spa`, fr: `${url}/fra`, de: `${url}/deu`, it: `${url}/ita`, nl: `${url}/nld`, pt: `${url}/por` },
  };
};

const echrDoc = (code: string) => `https://www.echr.coe.int/documents/d/echr/convention_${code}`;
const echr: Source = {
  url: echrDoc("ENG"),
  by: { ru: echrDoc("RUS"), de: echrDoc("DEU"), es: echrDoc("SPA"), fr: echrDoc("FRA"), it: echrDoc("ITA"), nl: echrDoc("NLD"), pt: echrDoc("POR") },
};

const BOC = "https://tcss.legis.texas.gov/resources/BO/pdf/BO.252.pdf";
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
  udhrAssociation: udhr,
  iccprAssociation: {
    url: `${OHCHR}/en/${ccpr}`,
    by: { ru: `${UN}/ru/documents/decl_conv/conventions/pactpol.shtml`, es: `${OHCHR}/es/${ccpr}`, fr: `${OHCHR}/fr/${ccpr}` },
  },
  defenders: { url: `${OHCHR}/en/instruments-mechanisms/instruments/declaration-right-and-responsibility-individuals-groups-and` },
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
  payAccounts: { ...eurLex("dir/2014/92"), name: "Directive 2014/92/EU, Art. 15, 16" },
  victims: { ...eurLex("dir/2012/29"), name: "Directive 2012/29/EU, Art. 1" },
  // Цели Объединения
  untoc,
  untocVictims: untoc,
  cyberUn: { url: "https://www.unodc.org/unodc/en/cybercrime/convention/text/convention-full-text.html" },
  victimsUn: {
    url: `${OHCHR}/en/${victims}`,
    by: { ru: `${UN}/ru/documents/decl_conv/declarations/power.shtml`, es: `${OHCHR}/es/${victims}`, fr: `${OHCHR}/fr/${victims}` },
  },
  udhrDemocracy: udhr,
  iccprEquality: { name: "International Covenant on Civil and Political Rights, Art. 26", url: `${OHCHR}/en/${ccpr}` },
  iccprDemocracy: {
    url: `${OHCHR}/en/${ccpr}`,
    by: { ru: `${UN}/ru/documents/decl_conv/conventions/pactpol.shtml`, es: `${OHCHR}/es/${ccpr}`, fr: `${OHCHR}/fr/${ccpr}` },
  },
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
  una: { name: "Texas Business Organizations Code, Chapter 252", url: BOC },
  echr,
  echrApplication: echr,
  echrAssociation: echr,
  vienna: { url: "https://treaties.un.org/doc/publication/unts/volume%201155/volume-1155-i-18232-english.pdf" },
  copenhagen: { url: "https://www.osce.org/files/f/documents/9/c/14304.pdf" },
  hrcComplaint: { url: `${OHCHR}/en/hr-bodies/hrc/complaint-procedure/hrc-complaint-procedure-index` },
  romeStatute: { url: "https://www.icc-cpi.int/sites/default/files/2024-05/Rome-Statute-eng.pdf" },
  magnitsky: { name: "Global Magnitsky Act, 22 U.S.C. § 10102(c)", url: "https://www.law.cornell.edu/uscode/text/22/10102" },
  gorzelik: { name: "Gorzelik and Others v. Poland, 44158/98, § 88", url: "https://hudoc.echr.coe.int/eng?i=001-61637" },
  animalDefenders: { name: "Animal Defenders International v. the United Kingdom, 48876/08, § 103", url: "https://hudoc.echr.coe.int/eng?i=001-119244" },
  unaDefinition: { name: "Texas Business Organizations Code, § 252.001", url: BOC },
  federalRule17: { name: "Federal Rules of Civil Procedure, Rule 17(b)", url: "https://www.law.cornell.edu/rules/frcp/rule_17" },
  roberts: { name: "Roberts v. United States Jaycees, 468 U.S. 609", url: "https://www.law.cornell.edu/supremecourt/text/468/609" },
  barrash: { name: "Barrash v. AANS, 812 F.3d 416", url: "https://www.ca5.uscourts.gov/opinions/pub/14/14-20764-CV0.pdf" },
  bates: { name: "Bates v. Little Rock, 361 U.S. 516", url: "https://www.law.cornell.edu/supremecourt/text/361/516" },
  hunt: { name: "Hunt v. Washington State Apple Advertising Commission, 432 U.S. 333", url: "https://www.law.cornell.edu/supremecourt/text/432/333" },
  button: { name: "NAACP v. Button, 371 U.S. 415", url: "https://www.law.cornell.edu/supremecourt/text/371/415" },
  sable: { name: "Sable Communications v. FCC, 492 U.S. 115", url: "https://www.law.cornell.edu/supremecourt/text/492/115" },
  olesen: { name: "One, Inc. v. Olesen, 355 U.S. 371", url: "https://www.law.cornell.edu/supremecourt/text/355/371" },
  mitchell: { name: "Mitchell Brothers Film Group v. Cinema Adult Theater, 604 F.2d 852", url: "https://www.courtlistener.com/opinion/369236/mitchell-brothers-film-group-and-jartech-inc-v-cinema-adult-theater/" },
  treatyGermany: { name: "U.S.–Germany Treaty, 1954, Art. XXV(5)", url: "https://treaties.un.org/doc/publication/unts/volume%20273/volume-273-i-3943-english.pdf#page=18" },
  treatyNetherlands: { name: "U.S.–Netherlands Treaty, 1956, Art. XXIII(3)", url: "https://treaties.un.org/doc/Publication/UNTS/Volume%20285/v285.pdf#page=273" },
  unaProperty: { name: "Texas Business Organizations Code, § 252.004", url: BOC },
  unaInactive: { name: "Texas Business Organizations Code, § 252.009", url: BOC },
  unaRecords: { name: "Texas Business Organizations Code, § 252.010", url: BOC },
  unaManagers: { name: "Texas Business Organizations Code, § 252.013", url: BOC },
  esign: { name: "Texas Business & Commerce Code, §§ 322.002, 322.007", url: "https://tcss.legis.texas.gov/resources/BC/pdf/BC.322.pdf" },
  texasBreach: { name: "Texas Business & Commerce Code, § 521.053", url: "https://tcss.legis.texas.gov/resources/BC/pdf/BC.521.pdf" },
  texasPractice: { name: "Texas Government Code, § 81.101(c)", url: "https://tcss.legis.texas.gov/resources/GV/pdf/GV.81.pdf" },
  afp: { name: "Americans for Prosperity Foundation v. Bonta, 594 U.S. 595", url: "https://www.law.cornell.edu/supremecourt/text/19-251" },
  dale: { name: "Boy Scouts of America v. Dale, 530 U.S. 640", url: "https://www.law.cornell.edu/supremecourt/text/530/640" },
  mcintyre: { name: "McIntyre v. Ohio Elections Commission, 514 U.S. 334", url: "https://www.law.cornell.edu/supremecourt/text/514/334" },
  gdprSpecial: { ...eurLex("reg/2016/679"), name: "Regulation (EU) 2016/679 (GDPR), Art. 9" },
  gdprRights: { ...eurLex("reg/2016/679"), name: "Regulation (EU) 2016/679 (GDPR), Art. 15–22" },
  eprivacy: { ...eurLex("dir/2002/58"), name: "Directive 2002/58/EC, Art. 5(3)" },
  unaEntity: { name: "Texas Business Organizations Code, § 252.006", url: BOC },
  unaSue: { name: "Texas Business Organizations Code, § 252.007(a)", url: BOC },
  unaMembers: { name: "Texas Business Organizations Code, § 252.007(b)", url: BOC },
  texasPetition: { name: "Texas Constitution, Art. I, § 27", url: "https://statutes.capitol.texas.gov/Docs/CN/htm/CN.1.htm" },
  usLobbying: { name: "2 U.S.C. § 1603", url: "https://www.law.cornell.edu/uscode/text/2/1603" },
  texasLobbying: { name: "Texas Government Code, § 305.003", url: "https://texas.public.law/statutes/tex._gov't_code_section_305.003" },
  texasSlapp: { name: "Texas Civil Practice & Remedies Code, § 27.003", url: "https://statutes.capitol.texas.gov/docs/CP/pdf/CP.27.pdf" },
  usRicoSuit: { name: "18 U.S.C. § 1964(c)", url: "https://www.law.cornell.edu/uscode/text/18/1964" },
  usRetaliation: { name: "18 U.S.C. § 1513(e)", url: "https://www.law.cornell.edu/uscode/text/18/1513" },
  texasFraud: { name: "Texas Business & Commerce Code, § 17.47", url: "https://texas.public.law/statutes/tex._bus._and_com._code_section_17.47" },
  texasVictims: { name: "Texas Code of Criminal Procedure, Art. 56B.101", url: "https://texas.public.law/statutes/tex._code_of_crim._proc._article_56b.101" },
  texasCharity: { name: "Texas Property Code, § 123.002", url: "https://texas.public.law/statutes/tex._prop._code_section_123.002" },
  usRights: { name: "18 U.S.C. § 241", url: "https://www.law.cornell.edu/uscode/text/18/241" },
  usDemocracy: { name: "22 U.S.C. § 8202", url: "https://www.law.cornell.edu/uscode/text/22/8202" },
  usNgo: { name: "22 U.S.C. § 8211(b)(2)(B)", url: "https://www.law.cornell.edu/uscode/text/22/8211" },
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
];

export type LawKey = keyof typeof SOURCES;
export const LAW: Record<LawKey, Source> = SOURCES;
