import type { LawKey } from "./law";

// Страницы инструкций. Порядок тот же, что в словарях, в guide.cases и seo.cases.
// slug попадает в адрес: после публикации не менять, иначе ссылки из поиска сломаются.
// law: номера пунктов из protection.law.items, которые относятся к ситуации
export const CASES = [
  { slug: "telegram-leak", law: [0, 1] },
  { slug: "stolen-content", law: [0, 1, 5] },
  { slug: "deepfake", law: [2] },
  { slug: "blackmail", law: [3] },
  { slug: "doxxing", law: [4] },
  { slug: "account-banned", law: [] },
] as const satisfies { slug: string; law: number[] }[];

export const casePath = (i: number) => `/protection/${CASES[i].slug}/`;

/** Источники к пунктам protection.law.items, в том же порядке */
export const LAWS: LawKey[][] = [
  ["dmca", "berne"], ["usCriminal", "trips"], ["takeItDown", "violence"], ["usExtortion"], ["iccpr", "udhrPrivacy"], ["beijing"],
];

/** Все страницы одного языка */
export const PATHS = ["/", "/manifest/", "/protection/", ...CASES.map((_, i) => casePath(i))];
