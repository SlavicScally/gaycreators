// По-русски Intl даёт только официальные названия
const SHORT_RU: Record<string, string> = { US: "США", KR: "Южная Корея", ZA: "ЮАР" };

/** Название страны на нужном языке по её коду. full — без сокращений вроде US и UK: так страну пишут в поиске */
export function namer(lang: string, full = false) {
  const names = new Intl.DisplayNames([lang], { type: "region", style: "short" });
  const long = new Intl.DisplayNames([lang], { type: "region", style: "long" });
  return (code: string) => (lang === "ru" && SHORT_RU[code]) || ((full && (code === "US" || code === "GB") ? long : names).of(code) ?? code);
}
