import { start, stop, view } from "./track";

const KEY = "analytics";
const EVENT = "consent";

/** Ответ про аналитику. null — человек ещё не отвечал */
export function consent(): boolean | null {
  try {
    const saved = localStorage.getItem(KEY);
    return saved === null ? null : saved === "yes";
  } catch { return null; }
}

/** Сохраняет ответ, включает или выключает аналитику и сообщает об этом плашке и странице о cookie */
export function choose(yes: boolean) {
  try { localStorage.setItem(KEY, yes ? "yes" : "no"); } catch { /* ответ действует до перезагрузки */ }
  if (yes) { start(); view(location.pathname); } else stop();
  dispatchEvent(new CustomEvent(EVENT, { detail: yes }));
}

export function onChoice(run: (yes: boolean) => void) {
  const listen = (e: Event) => run((e as CustomEvent<boolean>).detail);
  addEventListener(EVENT, listen);
  return () => removeEventListener(EVENT, listen);
}
