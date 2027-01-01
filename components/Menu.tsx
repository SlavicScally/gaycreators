"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import type { Locale } from "@/lib/i18n/locales";
import { LanguageLinks } from "./Languages";
import { useDismiss } from "./useDismiss";
import { useSection } from "./useSection";

type Item = { href: string; label: string };

/** В шапке всегда видны SOS, скам-алерт и «Меню». Остальные пункты и языки раскрываются кнопкой */
export default function Menu({ lang, label, toggle, languages, sos, scam, items, program, channel }: {
  lang: Locale; label: string; toggle: string; languages: string; sos: Item; scam: Item; items: Item[]; program: Item; channel: Item;
}) {
  const box = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const section = useSection(["about", "goals", "talk", "join"]);
  const close = () => setOpen(false);
  useDismiss(box, () => open, close, ".menu__toggle");

  const current = (href: string) => {
    const [path, id] = href.split("#");
    if (id) return pathname === path && section === id ? "location" : undefined;
    return pathname === path ? "page" : pathname.startsWith(path) ? "true" : undefined;
  };
  return (
    <nav className="menu" aria-label={label} ref={box}>
      <Link href={sos.href} className="sos" aria-label={sos.label} aria-current={current(sos.href)} onClick={close}>
        SOS<span className="sos__more">{sos.label.replace("SOS", "")}</span>
      </Link>
      <Link href={scam.href} className="sos sos--scam" aria-current={current(scam.href)} onClick={close}>{scam.label}</Link>
      <button type="button" className="menu__toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {toggle}
      </button>
      <div className="menu__panel" id="menu" data-open={open || undefined}>
        {items.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={current(href)} onClick={close}>{label}</Link>
        ))}
        <a href={program.href} target="_blank" rel="noreferrer noopener" onClick={close}>{program.label}</a>
        <a href={channel.href} target="_blank" rel="noreferrer noopener" onClick={close}>{channel.label}</a>
        <div className="menu__langs"><LanguageLinks current={lang} label={languages} onChoose={close} /></div>
      </div>
    </nav>
  );
}
