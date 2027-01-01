"use client";

import { useEffect } from "react";
import type { Dict } from "@/lib/i18n/ru";

/** url — нейтральная страница на языке читателя */
export default function Exit({ t, url }: { t: Dict["exit"]; url: string }) {
  useEffect(() => {
    let last = 0;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.repeat) return;
      if (e.timeStamp - last < 700) leave(url);
      last = e.timeStamp;
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [url]);

  return (
    <button type="button" className="exit" aria-label={t.label} onClick={() => leave(url)}>
      <span className="exit__full">{t.full}</span>
      <span className="exit__short">{t.short}</span>
    </button>
  );
}

export function leave(url: string) {
  document.documentElement.style.visibility = "hidden";
  location.replace(url);
}
