"use client";

import { useEffect } from "react";

// Заголовок нужен поисковой выдаче, но со стороны его видеть не должны. После первого действия
// человека вкладка и запись в истории браузера называются нейтрально.
const NAME = "GCN";
const SIGNS = ["pointerdown", "keydown", "wheel", "touchstart"] as const;

export default function Discreet() {
  useEffect(() => {
    const rename = () => { if (document.title !== NAME) document.title = NAME; };
    // Next ставит новый заголовок при переходе между страницами
    const watch = new MutationObserver(rename);
    const hide = () => {
      stop();
      rename();
      watch.observe(document.head, { childList: true, subtree: true, characterData: true });
    };
    const stop = () => {
      for (const s of SIGNS) removeEventListener(s, hide);
      document.removeEventListener("visibilitychange", hide);
    };
    for (const s of SIGNS) addEventListener(s, hide, { passive: true });
    document.addEventListener("visibilitychange", hide);
    return () => { stop(); watch.disconnect(); };
  }, []);
  return null;
}
