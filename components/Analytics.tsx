"use client";

import { useEffect, useState } from "react";
import type { Dict } from "@/lib/i18n/ru";
import { site } from "@/lib/site";

const KEY = "analytics";

// Google Analytics включается только после согласия и никогда не видит текст заявки
function load() {
  const w = window as unknown as { dataLayer: unknown[] };
  w.dataLayer = w.dataLayer || [];
  function gtag(..._args: unknown[]) {
    // gtag.js читает именно объект arguments
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer.push(arguments);
  }
  gtag("js", new Date());
  gtag("config", site.gaId, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${site.gaId}`;
  document.head.append(s);
}

export default function Analytics({ t }: { t: Dict["consent"] }) {
  const [ask, setAsk] = useState(false);
  useEffect(() => {
    if (!site.gaId) return;
    const saved = localStorage.getItem(KEY);
    if (saved === "yes") load();
    else if (!saved) setAsk(true);
  }, []);
  if (!ask) return null;
  const answer = (yes: boolean) => {
    localStorage.setItem(KEY, yes ? "yes" : "no");
    if (yes) load();
    setAsk(false);
  };
  return (
    <div className="consent" role="region" aria-label={t.label}>
      <p>{t.text}</p>
      <button type="button" onClick={() => answer(false)}>{t.no}</button>
      <button type="button" onClick={() => answer(true)}>{t.yes}</button>
    </div>
  );
}
