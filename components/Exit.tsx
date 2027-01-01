"use client";

import { useEffect } from "react";

/** Двойное нажатие Esc уводит с сайта. url — нейтральная страница на языке читателя */
export default function Exit({ url }: { url: string }) {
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

  return null;
}

export function leave(url: string) {
  document.documentElement.style.visibility = "hidden";
  location.replace(url);
}
