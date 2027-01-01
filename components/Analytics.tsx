"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Dict } from "@/lib/i18n/ru";
import { site } from "@/lib/site";
import { start, track, view } from "@/lib/track";

const KEY = "analytics";

// Google Analytics включается только после согласия и никогда не видит текст заявки
export default function Analytics({ t }: { t: Dict["consent"] }) {
  const [ask, setAsk] = useState(false);
  const path = usePathname();

  useEffect(() => {
    if (!site.gaId) return;
    let saved: string | null = null;
    try { saved = localStorage.getItem(KEY); } catch { /* хранилище закрыто, спросим ещё раз */ }
    if (saved === "yes") start();
    else if (!saved) setAsk(true);
  }, []);
  useEffect(() => view(path), [path]);

  // Переходы в Telegram: отправка заявки и жалоба на скамера считаются отдельно от остальных ссылок
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element && e.target.closest("a");
      if (!link || !link.href.startsWith(site.channel)) return;
      if (link.matches(".btn--send")) return track(link.closest(".report") ? "scam_report" : "generate_lead");
      track("telegram_open", {
        place: link.closest("header") ? "header" : link.closest("footer") ? "footer" : "page",
        target: link.href === site.direct ? "direct" : "channel",
      });
    };
    addEventListener("click", onClick);
    return () => removeEventListener("click", onClick);
  }, []);

  if (!ask) return null;
  const answer = (yes: boolean) => {
    try { localStorage.setItem(KEY, yes ? "yes" : "no"); } catch { /* ответ действует до перезагрузки */ }
    if (yes) { start(); view(path); }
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
