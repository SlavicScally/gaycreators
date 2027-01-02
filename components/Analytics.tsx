"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { choose, consent, onChoice } from "@/lib/consent";
import type { Dict } from "@/lib/i18n/ru";
import { site } from "@/lib/site";
import { start, track, view } from "@/lib/track";

// Google Analytics включается только после согласия и никогда не видит текст заявки
export default function Analytics({ t, policy }: { t: Dict["consent"]; policy: string }) {
  const [ask, setAsk] = useState(false);
  const path = usePathname();

  useEffect(() => {
    if (!site.gaId) return;
    const saved = consent();
    if (saved) start();
    else if (saved === null) setAsk(true);
    return onChoice(() => setAsk(false));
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
  return (
    <div className="consent" role="region" aria-label={t.label}>
      <p>{t.text} <Link href={policy}>{t.more}</Link></p>
      <button type="button" onClick={() => choose(false)}>{t.no}</button>
      <button type="button" onClick={() => choose(true)}>{t.yes}</button>
    </div>
  );
}
