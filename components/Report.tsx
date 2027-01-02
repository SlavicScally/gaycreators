"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/lib/i18n/ru";
import { site } from "@/lib/site";
import { useCopy } from "./useCopy";
import Badge from "@/components/Badge";

type Text = Dict["scam"];
type Field = keyof Text["fields"];
type Send = Pick<Dict["builder"], "sendTitle" | "sendText" | "letterLabel" | "send" | "copyText" | "copied" | "manual">;

// Обязательны канал, его ID, вид обмана и рассказ (details). Остальное человек добавляет по желанию
const MAIN: Field[] = ["channel", "id"];
const MORE: Field[] = ["name", "accounts", "bots", "other", "real", "paid"];
const LONG: Field[] = ["accounts", "bots", "other", "details"];

/** Жалоба на скамера. Сервера у сайта нет: человек сам отправляет готовый текст в личные сообщения канала */
export default function Report({ t, send }: { t: Text; send: Send }) {
  const [who, setWho] = useState<number | null>(null);
  const [what, setWhat] = useState<number[]>([]);
  const [values, setValues] = useState<Partial<Record<Field, string>>>({});
  const [extra, setExtra] = useState(false);
  const [draft, setDraft] = useState<string | null>(null);
  const { box, sent, setSent, copy } = useCopy();
  const heading = useRef<HTMLHeadingElement>(null);
  const shown = useRef(false);
  const done = draft !== null;

  useEffect(() => {
    if (shown.current === done) return;
    shown.current = done;
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "start" });
  }, [done]);

  const value = (f: Field) => values[f]?.trim() ?? "";
  const ready = value("channel") !== "" && what.length > 0 && value("details") !== "" && /\d{5}/.test(value("id").replace(/[\s.,]/g, ""));

  const compose = () => {
    const entry = (label: string, text: string) => {
      const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
      return lines.length > 1 ? `${label}:\n${lines.join("\n")}` : `${label}: ${lines[0]}`;
    };
    return [
      "🚨 SCAM ALERT",
      `${t.main}\n${MAIN.map((f) => entry(t.fields[f], value(f))).join("\n")}`,
      `${t.what.title}\n${t.what.options.filter((_, i) => what.includes(i)).map((o) => `• ${o}`).join("\n")}`,
      entry(t.fields.details, value("details")),
      who !== null && `${t.who.title}\n${t.who.options[who]}`,
      ...MORE.filter(value).map((f) => entry(t.fields[f], value(f))),
      t.attached,
    ].filter(Boolean).join("\n\n");
  };

  const input = (f: Field) => {
    const props = {
      id: `scam-${f}`, value: values[f] ?? "", autoComplete: "off",
      autoCapitalize: f === "details" ? "sentences" : "off", spellCheck: f === "details",
      onChange: (e: { target: { value: string } }) => setValues({ ...values, [f]: e.target.value }),
    };
    return (
      <div className="field" key={f}>
        <label htmlFor={props.id}>{t.fields[f]}</label>
        {LONG.includes(f) ? <textarea rows={f === "details" ? 4 : 2} {...props} /> : <input {...props} />}
      </div>
    );
  };
  const chips = (id: string, options: string[], on: (i: number) => boolean, pick: (i: number) => void) => (
    <div className="chips" role="group" aria-labelledby={id}>
      {options.map((o, i) => <button key={o} type="button" aria-pressed={on(i)} onClick={() => pick(i)}>{o}</button>)}
    </div>
  );

  if (done) return (
    <div className="report report--done">
      <h2 ref={heading} tabIndex={-1} id="report">{send.sendTitle}</h2>
      <p>{send.sendText}</p>
      <p className="guide__warn">{t.shots}</p>
      <textarea ref={box} className="quiz__letter" value={draft} onChange={(e) => setDraft(e.target.value)}
        aria-label={send.letterLabel} rows={14} spellCheck={false} />
      <div className="actions">
        <button type="button" className="btn btn--send" onClick={() => copy(draft)}><Badge of="copy" />{send.copyText}</button>
        <a className="btn btn--mail" href={site.direct} target="_blank" rel="noreferrer noopener"><Badge of="telegram" />{send.send}</a>
      </div>
      <p role="status" className="quiz__hint">
        {sent === "ok" && send.copied}
        {sent === "manual" && send.manual}
      </p>
      <button type="button" className="back" onClick={() => { setSent(""); setDraft(null); }}>{t.edit}</button>
    </div>
  );

  return (
    <form className="report" onSubmit={(e) => { e.preventDefault(); if (ready) setDraft(compose()); }}>
      <h2 ref={heading} tabIndex={-1} id="report" className="wide">{t.title}</h2>
      <div className="demands">
        <article>
          <div>
            <h3>{t.main}</h3>
            <p>{t.rule}</p>
          </div>
          <div className="report__fields">
            {MAIN.map(input)}
            <details className="sample">
              <summary>{t.findId.title}</summary>
              <ol className="todo">
                {t.findId.items.map(([title, text]) => <li key={title}><div><b>{title}</b><p>{text}</p></div></li>)}
              </ol>
            </details>
          </div>
        </article>
        <article>
          <h3 id="scam-what">{t.what.title}</h3>
          <div className="report__fields">
            <p>{t.what.hint}</p>
            {chips("scam-what", t.what.options, (i) => what.includes(i), (i) => setWhat(what.includes(i) ? what.filter((x) => x !== i) : [...what, i]))}
            {input("details")}
          </div>
        </article>
      </div>
      <details className="sample report__extra" open={extra} onToggle={(e) => setExtra(e.currentTarget.open)}>
        <summary>{t.extra}</summary>
        {/* todos: блок свёрнут, поэтому Motion его не анимирует */}
        <div className="demands todos">
          <article>
            <h3 id="scam-who">{t.who.title}</h3>
            {chips("scam-who", t.who.options, (i) => who === i, (i) => setWho(who === i ? null : i))}
          </article>
          <article>
            <h3>{t.more}</h3>
            <div className="report__fields">{MORE.map(input)}</div>
          </article>
        </div>
      </details>
      {!ready && <p id="scam-need" className="quiz__hint">{t.need}</p>}
      <button className="btn" disabled={!ready} aria-describedby={ready ? undefined : "scam-need"}>{t.submit}</button>
    </form>
  );
}
