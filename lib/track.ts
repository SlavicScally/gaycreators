import { FROM_KEY } from "./i18n/locales";
import { site } from "./site";

type Params = Record<string, string | undefined>;
type Win = { dataLayer?: unknown[] };

let on = false;
let page = "";
let common: Params = {};

function gtag(..._args: unknown[]) {
  // gtag.js читает именно объект arguments
  // eslint-disable-next-line prefer-rest-params
  (window as unknown as Win).dataLayer?.push(arguments);
}

/** Включает Google Analytics. Вызывать только после согласия. Локальные копии сайта в статистику не попадают. */
export function start() {
  if (on || !site.gaId || location.origin !== site.url) return;
  on = true;
  (window as unknown as Record<string, unknown>)[`ga-disable-${site.gaId}`] = false;
  // Тег уже загружен: человек выключил аналитику и снова включил
  if ((window as unknown as Win).dataLayer) return;
  (window as unknown as Win).dataLayer = [];
  gtag("consent", "default", {
    analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
  });
  // Тег Google запускает себя сам и параметры из config не читает, поэтому set должен стоять до js.
  // Иначе первый просмотр уйдёт дважды
  gtag("set", { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
  gtag("js", new Date());
  gtag("config", site.gaId, { send_page_view: false });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${site.gaId}`;
  document.head.append(s);
}

/** Отзыв согласия: выключает Google Analytics и удаляет его cookie */
export function stop() {
  on = false;
  page = "";
  (window as unknown as Record<string, unknown>)[`ga-disable-${site.gaId}`] = true;
  for (const name of document.cookie.split("; ").map((c) => c.split("=")[0]).filter((n) => n.startsWith("_ga")))
    for (const domain of ["", `; domain=.${location.hostname}`]) document.cookie = `${name}=; path=/; max-age=0${domain}`;
}

/** Событие без личных данных: ответы, ссылки и текст заявки сюда не передавать */
export function track(name: string, params: Params = {}) {
  if (on) gtag("event", name, { ...common, ...params });
}

/** Просмотр страницы. Название берём из адреса: заголовок вкладки components/Discreet меняет на «GCN» */
export function view(path: string) {
  const now = location.origin + path + location.search;
  if (!on || page === now) return;
  const [lang, section, slug] = path.split("/").filter(Boolean);
  // set действует и на события, которые Google собирает сам: прокрутку и переходы по ссылкам
  gtag("set", {
    page_location: now,
    page_referrer: page || source(),
    page_title: [section ?? "home", slug].filter(Boolean).join("/"),
  });
  common = { content_group: slug ? "guide" : section ?? "home", site_language: lang };
  page = now;
  track("page_view");
}

/** Откуда человек пришёл. Стартовая страница при переадресации стирает источник, поэтому сохраняет его сама */
function source() {
  let from = "";
  try {
    from = sessionStorage.getItem(FROM_KEY) ?? "";
    sessionStorage.removeItem(FROM_KEY);
  } catch { /* хранилище закрыто */ }
  return document.referrer || from;
}
