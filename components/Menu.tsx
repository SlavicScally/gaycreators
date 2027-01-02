"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { Locale } from "@/lib/i18n/locales";
import { LanguageLinks } from "./Languages";
import { useDismiss } from "./useDismiss";
import { useSection } from "./useSection";

type Item = { href: string; label: string };
type Section = Item & { hint: string };
type Heart = { title: string; text: string; done: string; doneText: string };

// Ленты логотипа. Каждая делится на три части: шесть разделов — шесть частей сердца
const BANDS = [
  "M322 250 273 201A85 85 0 1 0 153 321L313 481",
  "M219 350 368 201A85 85 0 1 1 488 321L280 529",
];
const HUES = ["#ff3df2", "#d65cff", "#a87bff", "#7f95ff", "#45bfff", "#00e8ff"];

// Открытые разделы помним только до перезагрузки: в браузере от них не остаётся следа
const seen = new Set<number>();

const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** SOS, скам-алерт и «Меню» видны всегда, на широком экране рядом стоят и главные разделы. Меню раскрывается на весь экран: слева разделы, справа сердце, которое собирается по мере чтения */
export default function Menu({ lang, label, toggle, languages, sos, scam, items, links, heart, apply }: {
  lang: Locale; label: string; toggle: string; languages: string; sos: Item; scam: Item; items: Section[]; links: Item[]; heart: Heart; apply: Item;
}) {
  const box = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [over, setOver] = useState(-1);
  const [found, setFound] = useState(() => [...seen]);
  const pathname = usePathname();
  const section = useSection(["about", "goals", "talk", "join", "support"]);
  const close = () => { setOpen(false); setOver(-1); };
  useDismiss(box, () => open, close, ".menu__toggle");

  const current = (href: string) => {
    const [path, id] = href.split("#");
    if (id) return pathname === path && section === id ? "location" : undefined;
    return pathname === path ? "page" : pathname.startsWith(path) ? "true" : undefined;
  };
  const here = items.findIndex(({ href }) => current(href));
  useEffect(() => {
    if (here < 0 || seen.has(here)) return;
    // Раздел, который просто пролистнули, не считается
    const timer = setTimeout(() => {
      seen.add(here);
      setFound([...seen]);
    }, 700);
    return () => clearTimeout(timer);
  }, [here]);

  const active = over < 0 ? here : over;
  const done = found.length === items.length;
  const rows = () => [...(list.current?.querySelectorAll("a") ?? [])];
  // Стрелки двигают выбор, как в меню игры
  const onKey = (e: KeyboardEvent) => {
    if (!open) return;
    const all = rows();
    const at = all.indexOf(document.activeElement as HTMLAnchorElement);
    if (at < 0 && !(document.activeElement as HTMLElement).matches(".menu__toggle")) return;
    const to = { ArrowDown: (at + 1) % all.length, ArrowUp: at < 1 ? all.length - 1 : at - 1, Home: 0, End: all.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    all[to].focus();
  };

  return (
    <nav className="menu" aria-label={label} ref={box} onKeyDown={onKey}>
      <div className="menu__bar">
        {items.slice(1).map(({ href, label }) => (
          <Link key={href} href={href} aria-current={current(href)} onClick={close}>{label}</Link>
        ))}
      </div>
      <Link href={sos.href} className="sos" aria-label={sos.label} aria-current={current(sos.href)} onClick={close}>
        SOS<span className="sos__more">{sos.label.replace("SOS", "")}</span>
      </Link>
      <Link href={scam.href} className="sos sos--scam" aria-current={current(scam.href)} onClick={close}>{scam.label}</Link>
      <button type="button" className="menu__toggle" aria-expanded={open} aria-controls="menu" onClick={() => (open ? close() : setOpen(true))}>
        {toggle}
        <span className="menu__dots" aria-hidden="true">
          {items.map(({ href }, i) => <i key={href} data-on={found.includes(i) || undefined} style={vars({ "--hue": HUES[i] })} />)}
        </span>
      </button>

      <div className="menu__panel" id="menu" data-open={open || undefined}>
        <div className="menu__list" data-on={active >= 0 || undefined} onPointerLeave={() => setOver(-1)}
          style={vars({ "--at": Math.max(active, 0), "--hue": HUES[Math.max(active, 0)], "--count": items.length })}>
          <span className="menu__plate" aria-hidden="true" />
          <ul ref={list}>
            {items.map(({ href, label, hint }, i) => (
              <li key={href} style={vars({ "--n": i })}>
                <Link href={href} aria-current={current(href)} data-active={i === active || undefined} onClick={close}
                  onPointerEnter={() => setOver(i)} onFocus={() => setOver(i)} onBlur={() => setOver(-1)}>
                  <b>{label}</b>
                  <span>{hint}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="menu__heart" data-done={done || undefined}>
          {/* Те же разделы, что в списке: для мыши и пальца */}
          <svg viewBox="62 110 516 418" aria-hidden="true">
            <defs>
              <clipPath id="ma"><path d="M0 0h640v449H0z" /></clipPath>
              <clipPath id="mb"><path d="M0 0h640v319H0zM330 319h310v177H200V450z" /></clipPath>
            </defs>
            {BANDS.map((d, b) => (
              <g key={d} clipPath={`url(#m${"ab"[b]})`}>
                {/* Зазор там, где верхняя лента проходит над нижней */}
                {b > 0 && <path d={d} className="menu__gap" />}
                {[0, 1, 2].map((k) => {
                  const i = b * 3 + k;
                  return (
                    <g key={i} className="menu__part" data-on={found.includes(i) || undefined} data-active={i === active || undefined}
                      style={vars({ "--hue": HUES[i], "--n": i, "--from": -100 * k - (k ? 2 : 0) })}
                      onPointerEnter={() => setOver(i)} onPointerLeave={() => setOver(-1)} onClick={() => rows()[i]?.click()}>
                      <path d={d} pathLength={300} />
                      <path d={d} pathLength={300} className="menu__fill" />
                    </g>
                  );
                })}
              </g>
            ))}
          </svg>
          <div className="menu__score">
            <p><b>{done ? heart.done : heart.title}</b><span>{found.length}/{items.length}</span></p>
            <p>{done ? heart.doneText : heart.text}</p>
            {done && <Link href={apply.href} className="btn" onClick={close}>{apply.label}</Link>}
          </div>
        </div>

        <div className="menu__foot">
          <ul>
            {links.map(({ href, label }) => (
              <li key={href}><a href={href} {...(!href.startsWith("#") && { target: "_blank", rel: "noreferrer noopener" })} onClick={close}>{label}</a></li>
            ))}
          </ul>
          <LanguageLinks current={lang} label={languages} onChoose={close} />
        </div>
      </div>
    </nav>
  );
}
