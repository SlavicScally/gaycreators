import type { LawKey } from "./law";

/** Законы к странам из раздела crimes, в том же порядке, что в словарях */
export const CRIME_LAWS = {
  leak: [
    ["usNcii"], ["uk66b"], ["ie2020"], ["ca162"], ["au474"], ["de201a", "de184k", "de108a"],
    ["fr226"], ["es197", "es270"], ["it612ter"], ["nl254"], ["pt193"], ["br218"],
  ],
  deepfake: [["usNcii"], ["uk66b"], ["au474"], ["fr2268"], ["it612quater"]],
  threat: [["usNcii", "usExtortion"], ["uk66b"], ["ie2020"]],
} satisfies Record<string, LawKey[][]>;

// Страницы инструкций. Порядок тот же, что в словарях, в guide.cases и seo.cases.
// slug попадает в адрес: после публикации не менять, иначе ссылки из поиска сломаются.
// crime: какой список стран из словаря, из раздела crimes, показать на странице
// law: номера пунктов из protection.law.items, которые относятся к ситуации
export const CASES = [
  { slug: "telegram-leak", law: [0, 1], crime: "leak" },
  { slug: "stolen-content", law: [0, 1, 5], crime: "leak" },
  { slug: "deepfake", law: [2], crime: "deepfake" },
  { slug: "blackmail", law: [3], crime: "threat" },
  { slug: "doxxing", law: [4], crime: null },
  { slug: "account-banned", law: [], crime: null },
] as const satisfies { slug: string; law: number[]; crime: keyof typeof CRIME_LAWS | null }[];

export const casePath = (i: number) => `/protection/${CASES[i].slug}/`;

/** Источники к пунктам protection.law.items, в том же порядке */
export const LAWS: LawKey[][] = [
  ["dmca", "berne"], ["usCriminal", "trips"], ["takeItDown", "violence"], ["usExtortion"], ["iccpr", "udhrPrivacy"], ["beijing"],
];

/** Все страницы одного языка */
export const PATHS = ["/", "/manifest/", "/protection/", ...CASES.map((_, i) => casePath(i))];
