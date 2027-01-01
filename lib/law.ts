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
  ilga: { url: "https://database.ilga.org/criminalisation-consensual-same-sex-sexual-acts" },
  uk242: { url: "https://www.zakonrf.info/uk/242/" },
  koap621: { url: "https://www.zakonrf.info/koap/6.21/" },
  kz: { url: "https://www.azattyqasia.org/a/tokaev-podpisal-spornyy-zakonoproekt-o-zaprete-propagandy-lgbt-/33636497.html" },
  fsc: { name: "Free Speech Coalition, 2023", url: "https://www.freespeechcoalition.com/banks" },
  kluger: { name: "Kluger, DeNisi. Psychological Bulletin, 1996", url: "https://doi.org/10.1037/0033-2909.119.2.254" },
  barrett: { name: "Barrett. Social Cognitive and Affective Neuroscience, 2017", url: "https://doi.org/10.1093/scan/nsw154" },
  brown: { name: "Brown. Families in Society, 2006", url: "https://doi.org/10.1606/1044-3894.3483" },
} satisfies Record<string, Source>;

export type LawKey = keyof typeof SOURCES;
export const LAW: Record<LawKey, Source> = SOURCES;
