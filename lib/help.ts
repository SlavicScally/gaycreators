// Внешние сервисы, на которые ссылаются инструкции. Условия сверены с их сайтами 31.12.2026. Почты и формы для жалоб лежат в lib/desks.ts.
export const URLS = {
  telegram: "https://telegram.org/faq",
  telegramDsa: "https://telegram.org/dsa-report",
  noToScam: "https://t.me/notoscam",
  dmca: "https://www.dmcahelp.org/takedown.php",
  dmcaAgents: "https://www.copyright.gov/dmca-directory/",
  google: "https://support.google.com/legal/troubleshooter/1114905",
  googleIntimate: "https://support.google.com/websearch/answer/6302812",
  ncii: "https://stopncii.org/create-your-case/",
  nmhh: "https://english.nmhh.hu/article/190112/Content_published_without_consent",
  permesso: "https://www.permessonegato.it/come-possiamo-aiutarti/",
  pdc: "https://www.pointdecontact.net/signaler/",
  ic3: "https://www.ic3.gov/",
  dsa: "https://eur-lex.europa.eu/eli/reg/2022/2065/oj",
  dsaBodies: "https://digital-strategy.ec.europa.eu/en/policies/dsa-out-court-dispute-settlement",
  dsaCoordinators: "https://digital-strategy.ec.europa.eu/en/policies/dsa-dscs",
  dataEu: "https://www.edpb.europa.eu/about-edpb/our-members_en",
  dataUk: "https://ico.org.uk/make-a-complaint/",
  equalityBodies: "https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/combatting-discrimination/tackling-discrimination/equality-bodies_en",
  moneyClaim: "https://www.gov.uk/make-court-claim-for-money",
  klgates: "https://www.cyberrightsproject.com/ContactUs.aspx",
  ccri: "https://cybercivilrights.org/professionals-helping-victims/",
  someturva: "https://www.someturva.fi/en-fi/",
  tronscan: "https://tronscan.org/",
  etherscan: "https://etherscan.io/",
  metasleuth: "https://metasleuth.io/",
  binance: "https://www.binance.com/en/support/faq/how-to-report-stolen-funds-transferred-to-binance-360000006051",
  chainabuse: "https://chainabuse.com/report",
  scamAlert: "https://scam-alert.io/",
  scamSearch: "https://scamsearch.io/",
  etherscanFlag: "https://info.etherscan.com/report-address/",
  icann: "https://lookup.icann.org/",
  rainbow: "https://www.rainbowrailroad.org/request-help",
  accessNow: "https://www.accessnow.org/help/",
  frontLine: "https://www.frontlinedefenders.org/en/secure-contact-human-rights-defenders",
  ilga: "https://ilga.org/members-and-regions/",
  equal: "https://equal-postost.org/get-help",
  galop: "https://www.galop.org.uk/get-help",
  helpline: "https://findahelpline.com/",
  helplineUk: "https://revengepornhelpline.org.uk/how-can-we-help/",
  helplineUs: "https://cybercivilrights.org/",
  aboutYou: "https://support.google.com/websearch/answer/12719076",
  protect: "https://protect.gaycreators.org/",
  monero: "https://www.getmonero.org/downloads/",
  swap: "https://eigenwallet.org/",
} as const;

// Адреса организаций из раздела «Кто поможет». Тексты лежат в словарях, в разделе help, в том же порядке
export const HELP_URLS: string[][] = [
  [URLS.dmca], [URLS.ncii], [URLS.pdc], [URLS.nmhh], [URLS.ic3], [URLS.klgates, URLS.ccri], [URLS.someturva],
];

// Правозащитные организации. Тексты лежат в словарях, в разделе ngo.items, в том же порядке
export const NGO_URLS = [URLS.rainbow, URLS.accessNow, URLS.frontLine, URLS.equal, URLS.galop, URLS.ilga];

// Сервисы, которые заверяют скриншоты. Тексты лежат в словарях, в разделе evidence.items, в том же порядке.
// Цены и условия сверены с сайтами 01.01.2027.
export const EVIDENCE = [
  { name: "ShotApp", url: "https://www.shotapp.ru/" },
  { name: "NetzBeweis", url: "https://www.netzbeweis.com/web/" },
  { name: "Web Forensics Instant", url: "https://app.instant.webforensics.kopjra.com/" },
  { name: "TrueScreen", url: "https://truescreen.io/" },
  { name: "EasyPreuve", url: "https://www.easypreuve.fr/" },
  { name: "eGarante", url: "https://www.egarante.com/productos/eg-web/" },
  { name: "Verifact", url: "https://www.verifact.com.br/" },
  { name: "Page Vault", url: "https://www.page-vault.com/ondemand/" },
  { name: "OpenTimestamps", url: "https://opentimestamps.org/" },
];

// Безопасная связь. Тексты лежат в словарях, в разделе safety.items, в том же порядке
const MINJUST = "https://minjust.gov.ru/ru/pages/";
export const SAFETY_URLS: string[][] = [
  [
    `${MINJUST}perechen-inostrannyh-i-mezhdunarodnyh-organizacij-deyatelnost-kotoryh-priznana-nezhelatelnoj-na-territorii-rossijskoj-federacii/`,
    `${MINJUST}perechen-organizacij-priznannyh-v-sootvetstvii-s-zakonodatelstvom-rossijskoj-federacii-ekstremistskimi/`,
  ],
  ["https://tuta.com/", "https://proton.me/mail"],
  ["https://signal.org/download/", "https://getsession.org/download", "https://delta.chat/", "https://telegram.org/faq#q-how-do-i-start-a-secret-chat"],
  ["https://amnezia.org/", "https://cryptostorm.is/", "https://storage.googleapis.com/amnezia/amnezia.org"],
  [URLS.monero],
];
