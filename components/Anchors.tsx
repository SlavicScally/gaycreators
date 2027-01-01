"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// Клавиша Tab и программы чтения с экрана продолжают с того раздела, к которому пришли
const arrive = (el: HTMLElement, behavior?: ScrollBehavior) => {
  el.scrollIntoView({ behavior });
  if (!el.hasAttribute("tabindex")) el.tabIndex = -1;
  el.focus({ preventScroll: true });
};
const find = (hash: string) => document.getElementById(decodeURIComponent(hash.slice(1)));

const SIGNS = ["wheel", "touchmove", "keydown", "popstate"] as const;

/**
 * Точные переходы к разделам. Роутер Next прокручивает к якорю один раз. Если содержимое страницы ещё не пришло,
 * он бросает попытку, и человек остаётся внизу, у подвала. Поэтому прокруткой занимаемся сами:
 * внутри страницы начинаем её в момент нажатия, на новой странице ждём, пока появится раздел.
 */
export default function Anchors() {
  const pathname = usePathname();
  const pending = useRef<{ path: string; hash: string } | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    const onClick = (e: MouseEvent) => {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element && e.target.closest("a");
      // «Назад» ведёт по истории сама
      if (!link || link.target || link.origin !== location.origin || link.matches(".trail__back")) return;
      if (link.pathname !== location.pathname) {
        pending.current = { path: link.pathname, hash: link.hash };
        root.dataset.going = "";
        return;
      }
      const to = link.hash && find(link.hash);
      if (link.hash && !to) return;
      // next/link видит отменённое событие и сам уже ничего не делает
      e.preventDefault();
      pending.current = null;
      delete root.dataset.going;
      // Повторное нажатие не добавляет в историю вторую такую же запись
      if (link.href !== location.href) history.pushState(null, "", link.href);
      if (to) arrive(to);
      else scrollTo({ top: 0 });
    };
    addEventListener("click", onClick, { capture: true });
    return () => removeEventListener("click", onClick, { capture: true });
  }, []);

  useEffect(() => {
    delete document.documentElement.dataset.going;
    const goal = pending.current;
    pending.current = null;
    if (!goal || goal.path !== pathname) return;
    scrollTo({ top: 0, behavior: "instant" });
    if (!goal.hash) return;
    const seek = () => {
      const el = find(goal.hash);
      if (!el) return;
      stop();
      arrive(el, "instant");
    };
    const watch = new MutationObserver(seek);
    // Человек начал листать сам: больше не вмешиваемся
    const stop = () => {
      watch.disconnect();
      for (const s of SIGNS) removeEventListener(s, stop);
    };
    watch.observe(document.body, { childList: true, subtree: true });
    for (const s of SIGNS) addEventListener(s, stop, { passive: true });
    seek();
    return stop;
  }, [pathname]);
  return null;
}
