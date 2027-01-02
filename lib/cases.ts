import type { LawKey } from "./law";

// Страницы инструкций. Порядок тот же, что в словарях, в guide.cases и seo.cases.
// slug попадает в адрес: после публикации не менять, иначе ссылки из поиска сломаются.
// crime: какое примечание из раздела crimes показать под законами
// law: номера пунктов из protection.law.items, которые относятся к ситуации
// prepare: показать ли внизу блок о программе защиты контента
export const CASES = [
  { slug: "telegram-leak", law: [0, 1], crime: "leak", prepare: true },
  { slug: "stolen-content", law: [0, 1, 5], crime: "leak", prepare: true },
  { slug: "deepfake", law: [2], crime: "deepfake", prepare: true },
  { slug: "blackmail", law: [3], crime: "threat", prepare: false },
  { slug: "doxxing", law: [4], crime: null, prepare: false },
  { slug: "account-banned", law: [6], crime: null, prepare: true },
] as const satisfies { slug: string; law: number[]; crime: "leak" | "deepfake" | "threat" | null; prepare: boolean }[];

export const casePath = (i: number) => `/protection/${CASES[i].slug}/`;

/** Источники к пунктам protection.law.items, в том же порядке */
export const LAWS: LawKey[][] = [
  ["dmca", "berne"], ["usCriminal", "trips"], ["takeItDown", "violence"], ["usExtortion"], ["iccpr", "udhrPrivacy"], ["beijing"],
  ["dsaBan", "p2b", "platformWork", "ilo193", "ukSafety", "ukEquality"],
];

/** Жалоба на скамера или фейк */
export const SCAM_PATH = "/scam-alert/";
/** Заявка на вступление. Без языка в адресе (/apply/) это короткая ссылка для отправки людям */
export const APPLY_PATH = "/apply/";

/** Законы всех стран */
export const LAWS_PATH = "/laws/";

/** Все страницы одного языка */
export const PATHS = ["/", "/manifest/", "/protection/", LAWS_PATH, SCAM_PATH, APPLY_PATH, ...CASES.map((_, i) => casePath(i))];
