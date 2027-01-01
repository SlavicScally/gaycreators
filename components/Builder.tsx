"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/lib/i18n/ru";
import type { Locale } from "@/lib/i18n/locales";
import { site } from "@/lib/site";
import { track } from "@/lib/track";
import { leave } from "./Exit";
import Heart from "./Heart";

type StepId = "age" | "role" | "closed" | "invite" | "proof" | "links" | "letter";
type StopId = "young" | "fan" | "draft" | "manager" | "noClosed" | "noProof";
type Option = { id: string; stop?: StopId };
type Text = Dict["builder"];

// Подписи лежат в словарях, в разделе builder, в том же порядке
const OPTIONS: Record<keyof Text["questions"], Option[]> = {
  age: [{ id: "yes" }, { id: "no", stop: "young" }],
  role: [{ id: "yes" }, { id: "draft", stop: "draft" }, { id: "manager", stop: "manager" }, { id: "no", stop: "fan" }],
  closed: [{ id: "tg" }, { id: "page" }, { id: "both" }, { id: "none", stop: "noClosed" }],
  invite: [{ id: "yes" }, { id: "no" }],
};
const isQuestion = (id: StepId): id is keyof Text["questions"] => id in OPTIONS;

const put = (template: string, value: string) => template.replace("{}", () => value);

const tap = () => navigator.vibrate?.(12);

export default function Builder({ lang, t, program, exitUrl }: { lang: Locale; t: Text; program: string; exitUrl: string }) {
  const allProofs = ["OnlyFans", "Fansly", "JustFor.Fans", ...t.proofs];
  const [picked, setPicked] = useState<Partial<Record<StepId, string>>>({});
  const [proofs, setProofs] = useState<string[]>([]);
  const [links, setLinks] = useState<Record<string, string>>({});
  const [nick, setNick] = useState("");
  const [inviter, setInviter] = useState("");
  const [page, setPage] = useState("");
  const [at, setAt] = useState<StepId>("age");
  const [back, setBack] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [stop, setStop] = useState<StopId | null>(null);
  const [draft, setDraft] = useState("");
  const [pledge, setPledge] = useState(false);
  const [sent, setSent] = useState<"" | "ok" | "manual">("");
  const heading = useRef<HTMLHeadingElement>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  const timer = useRef(0);
  const shown = useRef("age");

  const invited = picked.invite === "yes";
  const steps: StepId[] = [
    "age", "role", "closed", "invite", ...(invited ? [] : (["proof"] as const)), "links", "letter",
  ];
  const index = steps.indexOf(at);

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    const now = stop ?? at;
    if (shown.current === now) return;
    shown.current = now;
    heading.current?.focus({ preventScroll: true });
    const section = heading.current?.closest("section");
    const bar = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    if (section && Math.abs(section.getBoundingClientRect().top - bar) > 40) section.scrollIntoView({ block: "start" });
  }, [at, stop]);

  const say = t.letter;
  const closed = { tg: say.tg, page: say.page, both: say.both }[picked.closed ?? ""];
  const letter = [
    say.hello,
    nick.trim() && put(say.nick, nick.trim()),
    invited ? put(say.invited, inviter.trim() || "…") : picked.invite && say.notInvited,
    closed && put(say.closed, closed),
    !invited && proofs.length > 0 && [say.accounts, ...proofs.map((p) => `• ${p}: ${links[p]?.trim() || "…"}`)].join("\n"),
    invited && page.trim() && put(say.myPage, page.trim()),
    at === "letter" && t.oath,
  ].filter(Boolean).join("\n\n");

  const go = (to: StepId, backwards = false) => {
    clearTimeout(timer.current);
    setBack(backwards);
    setLeaving(false);
    setStop(null);
    setSent("");
    if (to === "letter") setPledge(false);
    if (!backwards) track("apply_step", { step: to });
    setAt(to);
  };
  const next = () => { tap(); go(steps[index + 1]); };

  // Ответ подсвечивается, вопрос уходит, приходит следующий. Длительности записаны в globals.css у data-leave
  const answer = (o: Option) => {
    setPicked({ ...picked, [at]: o.id });
    setLeaving(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      if (o.stop) {
        setBack(false);
        setLeaving(false);
        setStop(o.stop);
        // Возраст в статистику не отправляем
        if (o.stop !== "young") track("apply_stop", { step: at });
        return;
      }
      tap();
      go(at === "invite" ? (o.id === "yes" ? "links" : "proof") : steps[index + 1]);
    }, 420);
  };
  useEffect(() => { if (at === "letter") setDraft(letter); }, [at]); // eslint-disable-line react-hooks/exhaustive-deps

  // Ссылка открывает Telegram сама, а копирование успевает стартовать в том же нажатии
  const copy = () => {
    const fallback = () => {
      const el = box.current;
      if (!el) return setSent("manual");
      el.focus({ preventScroll: true });
      el.select();
      setSent(document.execCommand("copy") ? "ok" : "manual");
    };
    if (!navigator.clipboard) return fallback();
    navigator.clipboard.writeText(draft).then(() => setSent("ok"), fallback);
  };

  const chips = (all: string[], list: string[], set: (v: string[]) => void) => (
    <div className="chips">
      {all.map((v) => (
        <button key={v} type="button" aria-pressed={list.includes(v)}
          onClick={() => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v])}>{v}</button>
      ))}
    </div>
  );
  const input = (id: string, label: string, value: string, set: (v: string) => void) => (
    <div className="field" key={id}>
      <label htmlFor={id}>{label}</label>
      <input id={id} value={value} onChange={(e) => set(e.target.value)} autoComplete="off" autoCapitalize="off" spellCheck={false} />
    </div>
  );

  const q = isQuestion(at) ? t.questions[at] : null;
  const options = isQuestion(at) ? OPTIONS[at] : [];
  const linksReady = invited ? inviter.trim() !== "" : proofs.every((p) => links[p]?.trim());
  const halt = stop && t.stops[stop];

  return (
    <div className="quiz" data-stop={stop ? "" : undefined} data-done={at === "letter" || undefined}>
      <div className="quiz__side">
        <Heart progress={index / (steps.length - 1)} mood={stop ? "stop" : at === "letter" ? "done" : "go"} />
        <p className="quiz__count">
          {halt ? t.stopped : at === "letter" ? t.ready : t.count.replace("{n}", String(index + 1)).replace("{m}", String(steps.length - 1))}
        </p>
      </div>

      <div className="quiz__ask" key={stop ?? at} data-back={back || undefined} data-leave={leaving || undefined}>
        {halt ? <>
          <h2 ref={heading} tabIndex={-1}>{halt.title}</h2>
          <p className="lead">{halt.text}</p>
          {halt.todo.length > 0 && <ol className="todo">{halt.todo.map((t) => <li key={t}>{t}</li>)}</ol>}
          {stop === "young" ? (
            <button type="button" className="leave" onClick={() => leave(exitUrl)}>
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <path d="M27 6H8v36h19" />
                <path className="leave__arrow" d="M18 24h25M33 13l11 11-11 11" />
              </svg>
              {t.leave}
            </button>
          ) : <>
            <p><b>{t.free}</b></p>
            <div className="actions">
              <Link className="btn" href={`/${lang}/protection/`}>{t.guides}</Link>
              <a className="btn btn--sos" href={program} target="_blank" rel="noreferrer noopener">{t.program}</a>
              {stop === "fan" && <a className="btn btn--dark" href={site.channel} target="_blank" rel="noreferrer noopener">{t.openChannel}</a>}
            </div>
            <button type="button" className="back" onClick={() => go(at, true)}>{t.change}</button>
          </>}
        </> : <>
          {q && <>
            <h2 ref={heading} tabIndex={-1}>{q.title}</h2>
            <div className="choice">
              {options.map((o, i) => (
                <button key={o.id} type="button" aria-pressed={picked[at] === o.id} onClick={() => answer(o)}>
                  {q.options[i]}
                </button>
              ))}
            </div>
          </>}

          {at === "proof" && <>
            <h2 ref={heading} tabIndex={-1}>{t.proofTitle}</h2>
            <p>{t.proofText}</p>
            {chips(allProofs, proofs, setProofs)}
            <div className="quiz__nav">
              <button type="button" className="btn" disabled={!proofs.length} onClick={next}>{t.next}</button>
              <button type="button" className="back" onClick={() => { setProofs([]); setBack(false); setStop("noProof"); track("apply_stop", { step: at }); }}>{t.noAccount}</button>
            </div>
          </>}

          {at === "links" && (
            <form onSubmit={(e) => { e.preventDefault(); if (linksReady) next(); }}>
              <h2 ref={heading} tabIndex={-1}>{invited ? t.whoInvited : t.giveLinks}</h2>
              {invited && input("inviter", t.inviter, inviter, setInviter)}
              {invited && input("page", t.page, page, setPage)}
              {!invited && proofs.map((p, i) => input(`link${i}`, p, links[p] ?? "", (v) => setLinks({ ...links, [p]: v })))}
              {input("nick", t.nick, nick, setNick)}
              <button className="btn" disabled={!linksReady}>{t.next}</button>
            </form>
          )}

          {at === "letter" && <>
            <h2 ref={heading} tabIndex={-1}>{t.sendTitle}</h2>
            <p>{t.sendText}</p>
            <textarea ref={box} className="quiz__letter" value={draft} onChange={(e) => setDraft(e.target.value)}
              aria-label={t.letterLabel} rows={14} spellCheck={false} />
            <p><b>{t.real}</b></p>
            <label className="check check--oath">
              <input type="checkbox" checked={pledge} onChange={(e) => setPledge(e.target.checked)} />
              <span>{t.oath}</span>
            </label>
            {pledge
              ? <a className="btn btn--send" href={site.direct} target="_blank" rel="noreferrer noopener" onClick={copy}>{t.send}</a>
              : <button type="button" className="btn btn--send" disabled>{t.send}</button>}
            <p role="status" className="quiz__hint">
              {sent === "ok" && t.ok}
              {sent === "manual" && t.manual}
            </p>
          </>}

          {index > 0 && <button type="button" className="back quiz__back" onClick={() => go(steps[index - 1], true)}>{t.back}</button>}
        </>}
      </div>
    </div>
  );
}
