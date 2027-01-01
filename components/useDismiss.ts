import { useEffect, type RefObject } from "react";

/** Закрывает выпадающий список: нажатие мимо, уход фокуса или Escape */
export function useDismiss(box: RefObject<HTMLElement | null>, open: () => boolean, close: () => void, trigger: string) {
  useEffect(() => {
    const onEvent = (e: Event) => {
      const el = box.current;
      if (!el || !open()) return;
      if (e instanceof KeyboardEvent) {
        if (e.key !== "Escape") return;
        el.querySelector<HTMLElement>(trigger)?.focus();
      } else if (el.contains(e.target as Node)) return;
      close();
    };
    const events = ["pointerdown", "focusin", "keydown"];
    for (const n of events) addEventListener(n, onEvent);
    return () => { for (const n of events) removeEventListener(n, onEvent); };
  });
}
