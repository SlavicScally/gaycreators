"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { choose, consent, onChoice } from "@/lib/consent";
import type { Dict } from "@/lib/i18n/ru";
import { site } from "@/lib/site";
import { start, track, view } from "@/lib/track";

// Google Analytics включается только после согласия и никогда не видит текст заявки
export default function Analytics({ t, policies, docs }: { t: Dict["consent"]; policies: [name: string, href: string][]; docs: string }) {
  const [ask, setAsk] = useState(false);
  const path = usePathname();
  const box = useRef<HTMLDialogElement>(null);
  // Документы человек должен прочитать до ответа, поэтому там окно не закрывает страницу
  const modal = !path.startsWith(docs);

  useEffect(() => {
    if (!site.gaId) return;
    const saved = consent();
    if (saved) start();
    else if (saved === null) setAsk(true);
    return onChoice(() => setAsk(false));
  }, []);
  useEffect(() => view(path), [path]);

  useEffect(() => {
    if (!ask || !box.current) return;
    box.current.close();
    if (modal) box.current.showModal(); else box.current.show();
    box.current.querySelector("h2")?.focus({ preventScroll: true });
  }, [ask, modal]);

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
    <dialog
      ref={box}
      className="consent"
      aria-labelledby="consent"
      // Esc не закрывает окно без ответа. Двойной Esc по-прежнему уводит с сайта, см. components/Exit
      onKeyDown={(e) => { if (e.key === "Escape") e.preventDefault(); }}
      onCancel={(e) => e.preventDefault()}
      // Кнопка «Назад» на телефоне закрывает окно в обход onCancel
      onClose={(e) => { if (modal && !e.currentTarget.open) e.currentTarget.showModal(); }}
    >
      <h2 id="consent" tabIndex={-1}>{t.title}</h2>
      <p>{t.text}</p>
      <p>{t.necessary}</p>
      {/* Кнопки одинаковые: отказаться должно быть так же легко, как согласиться */}
      <div className="consent__answer">
        <button type="button" onClick={() => choose(false)}>{t.no}</button>
        <button type="button" onClick={() => choose(true)}>{t.yes}</button>
      </div>
      <p className="consent__terms">{t.terms}</p>
      <ul>{policies.map(([name, href]) => <li key={href}><Link href={href}>{name}</Link></li>)}</ul>
    </dialog>
  );
}
