import type { LawKey } from "./law";

/** Законы к странам из раздела crimes, в том же порядке, что в словарях */
export const CRIME_LAWS = {
  leak: [
    ["usNcii", "usCriminal"], ["uk66b", "uk107"], ["ie2020"], ["ca162", "ca42"], ["au474"], ["de201a", "de184k", "de108a"],
    ["fr226"], ["es197", "es270"], ["it612ter", "it171ter"], ["nl254"], ["pt193"], ["br218"],
  ],
  deepfake: [["usNcii"], ["uk66b"], ["ca162"], ["au474"], ["fr2268"], ["it612quater"]],
  threat: [["usNcii", "usExtortion"], ["uk66b"], ["ie2020"], ["ca162"]],
} satisfies Record<string, LawKey[][]>;

/**
 * Остальные страны, где публиковать интим без согласия — преступление. Названия и порядок даёт Intl.
 * Проверено 1 января 2027. Чтобы добавить страну, найди статью уголовного закона: законопроект или гражданский иск не подходят.
 */
export const MORE_LEAK = [
  "AT", // StGB § 107c, 120a
  "BE", // Code pénal, diffusion non consensuelle de contenus à caractère sexuel
  "CH", // StGB Art. 197a
  "CL", // Código Penal, art. 161-D
  "CY", // закон 2024 года, для любого пола
  "CZ", // Trestní zákoník § 191a
  "DK", // Straffeloven § 264 d
  "DO", // Ley 74-25, art. 192
  "EC", // COIP, art. 178–179
  "FI", // Rikoslaki 20:7
  "GR", // Ποινικός Κώδικας 346
  "HK", // Crimes Ordinance, s. 159AAE
  "HR", // Kazneni zakon, čl. 144.a
  "IL", // Prevention of Sexual Harassment Law, s. 3(a)(5a)
  "IN", // IT Act, s. 66E
  "IS", // Almenn hegningarlög 199. gr. a
  "JP", // закон 2014 года о частных сексуальных изображениях, ст. 3
  "KR", // Act on Special Cases (Sexual Crimes), art. 14
  "LV", // Krimināllikums 145.¹
  "ME", // Krivični zakonik, čl. 175a
  "MT", // Criminal Code, art. 208E
  "MX", // Código Penal Federal, art. 199 Octies
  "NO", // Straffeloven § 267 a
  "NZ", // Harmful Digital Communications Act, s. 22A
  "PA", // Código Penal, art. 166-A
  "PE", // Código Penal, art. 154-B
  "PH", // RA 9995
  "PL", // Kodeks karny, art. 191a
  "RO", // Codul penal, art. 226
  "SE", // Brottsbalken 4:6 c
  "SG", // Penal Code, s. 377BE
  "SI", // KZ-1, 143. člen
  "TW", // Criminal Code, art. 319-3
  "UY", // Ley 19.580, art. 92
  "ZA", // Cybercrimes Act, s. 16
];

// Страницы инструкций. Порядок тот же, что в словарях, в guide.cases и seo.cases.
// slug попадает в адрес: после публикации не менять, иначе ссылки из поиска сломаются.
// crime: какой список стран из словаря, из раздела crimes, показать на странице
// law: номера пунктов из protection.law.items, которые относятся к ситуации
// prepare: показать ли внизу блок о программе защиты контента
export const CASES = [
  { slug: "telegram-leak", law: [0, 1], crime: "leak", prepare: true },
  { slug: "stolen-content", law: [0, 1, 5], crime: "leak", prepare: true },
  { slug: "deepfake", law: [2], crime: "deepfake", prepare: true },
  { slug: "blackmail", law: [3], crime: "threat", prepare: false },
  { slug: "doxxing", law: [4], crime: null, prepare: false },
  { slug: "account-banned", law: [6], crime: null, prepare: true },
] as const satisfies { slug: string; law: number[]; crime: keyof typeof CRIME_LAWS | null; prepare: boolean }[];

export const casePath = (i: number) => `/protection/${CASES[i].slug}/`;

/** Источники к пунктам protection.law.items, в том же порядке */
export const LAWS: LawKey[][] = [
  ["dmca", "berne"], ["usCriminal", "trips"], ["takeItDown", "violence"], ["usExtortion"], ["iccpr", "udhrPrivacy"], ["beijing"],
  ["dsaBan", "p2b", "platformWork", "ilo193", "ukSafety", "ukEquality"],
];

/** Жалоба на скамера или фейк */
export const SCAM_PATH = "/scam-alert/";

/** Все страницы одного языка */
export const PATHS = ["/", "/manifest/", "/protection/", SCAM_PATH, ...CASES.map((_, i) => casePath(i))];
