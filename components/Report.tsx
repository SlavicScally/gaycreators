"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/lib/i18n/ru";
import { site } from "@/lib/site";
import { useCopy } from "./useCopy";

type Text = Dict["scam"];
type Field = keyof Text["fields"];
type Send = Pick<Dict["builder"], "sendTitle" | "sendText" | "letterLabel" | "send" | "ok" | "manual">;

// Поля по разделам формы. В том же порядке они идут в жалобе
const WHERE: Field[] = ["name", "id", "accounts", "bots", "channels"];
const MORE: Field[] = ["other", "real", "paid", "details"];
const LONG: Field[] = ["id", "accounts", "bots", "channels", "other", "details"];
/** Кроме ID нужно хотя бы одно из этих полей */
const LINKS: Field[] = ["accounts", "bots", "channels"];

/** Жалоба на скамера. Сервера у сайта нет: человек сам отправляет готовый текст в личные сообщения канала */
export default function Report({ t, send }: { t: Text; send: Send }) {
  const [who, setWho] = useState<number | null>(null);
  const [what, setWhat] = useState<number[]>([]);
  const [values, setValues] = useState<Partial<Record<Field, string>>>({});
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
  const ready = who !== null && what.length > 0 && /\d{5}/.test(value("id").replace(/[\s.,]/g, "")) && LINKS.some(value);

  const compose = () => {
    const entry = (label: string, text: string) => {
      const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
      return lines.length > 1 ? `${label}:\n${lines.join("\n")}` : `${label}: ${lines[0]}`;
    };
    return [
      "🚨 SCAM ALERT",
      who !== null && `${t.who.title}\n${t.who.options[who]}`,
      `${t.what.title}\n${t.what.options.filter((_, i) => what.includes(i)).map((o) => `• ${o}`).join("\n")}`,
      ...[...WHERE, ...MORE].filter(value).map((f) => entry(t.fields[f], value(f))),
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
      <p>{send.sendText} {t.shots}</p>
      <textarea ref={box} className="quiz__letter" value={draft} onChange={(e) => setDraft(e.target.value)}
        aria-label={send.letterLabel} rows={14} spellCheck={false} />
      <a className="btn btn--send" href={site.direct} target="_blank" rel="noreferrer noopener" onClick={() => copy(draft)}>{send.send}</a>
      <p role="status" className="quiz__hint">
        {sent === "ok" && send.ok}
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
          <h3 id="scam-who">{t.who.title}</h3>
          {chips("scam-who", t.who.options, (i) => who === i, setWho)}
        </article>
        <article>
          <h3 id="scam-what">{t.what.title}</h3>
          <div className="report__fields">
            <p>{t.what.hint}</p>
            {chips("scam-what", t.what.options, (i) => what.includes(i), (i) => setWhat(what.includes(i) ? what.filter((x) => x !== i) : [...what, i]))}
          </div>
        </article>
        <article>
          <h3>{t.where}</h3>
          <div className="report__fields">
            <p className="guide__warn">{t.rule}</p>
            <details className="sample">
              <summary>{t.findId.title}</summary>
              <ol className="todo">
                {t.findId.items.map(([title, text]) => <li key={title}><div><b>{title}</b><p>{text}</p></div></li>)}
              </ol>
            </details>
            {WHERE.map(input)}
          </div>
        </article>
        <article>
          <h3>{t.more}</h3>
          <div className="report__fields">
            {MORE.map(input)}
            {!ready && <p id="scam-need" className="quiz__hint">{t.need}</p>}
            <button className="btn" disabled={!ready} aria-describedby={ready ? undefined : "scam-need"}>{t.submit}</button>
          </div>
        </article>
      </div>
    </form>
  );
}
