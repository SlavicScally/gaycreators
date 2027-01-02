"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/lib/i18n/ru";
import type { Locale } from "@/lib/i18n/locales";
import { docPath } from "@/lib/documents";
import { APPLY_MAIL, site } from "@/lib/site";
import { track } from "@/lib/track";
import { leave } from "./Exit";
import Heart from "./Heart";
import { useCopy } from "./useCopy";
import Badge from "@/components/Badge";

type StepId = "age" | "role" | "closed" | "invite" | "proof" | "links" | "letter";
type StopId = "young" | "fan" | "draft" | "noClosed" | "noProof";
type Option = { id: string; stop?: StopId };
type Text = Dict["builder"];

// Подписи лежат в словарях, в разделе builder, в том же порядке
const OPTIONS: Record<keyof Text["questions"], Option[]> = {
  age: [{ id: "yes" }, { id: "no", stop: "young" }],
  role: [{ id: "yes" }, { id: "draft", stop: "draft" }, { id: "manager" }, { id: "no", stop: "fan" }],
  closed: [{ id: "tg" }, { id: "page" }, { id: "both" }, { id: "none", stop: "noClosed" }],
  invite: [{ id: "yes" }, { id: "no" }],
};
const isQuestion = (id: StepId): id is keyof Text["questions"] => id in OPTIONS;

const put = (template: string, value: string) => template.replace("{}", () => value);

/** Письмо целиком в адресе mailto. Слишком длинный адрес Windows не открывает, тогда остаётся тема, а текст вставляют сами */
const mailto = (subject: string, text: string) => {
  const head = `mailto:${APPLY_MAIL}?subject=${encodeURIComponent(subject)}`;
  const full = `${head}&body=${encodeURIComponent(text.replace(/\r?\n/g, "\r\n"))}`;
  return full.length < 2000 || !/Windows/.test(navigator.userAgent) ? full : head;
};

const upper = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

const tap = () => navigator.vibrate?.(12);

export default function Builder({ lang, t, program, exitUrl, docs, nda, bylaws, position }: { lang: Locale; t: Text; program: string; exitUrl: string; docs: Dict["docs"]; nda: string; bylaws: string; position: string }) {
  const allProofs = ["OnlyFans", "Fansly", "JustFor.Fans", ...t.proofs];
  const [picked, setPicked] = useState<Partial<Record<StepId, string>>>({});
  const [proofs, setProofs] = useState<string[]>([]);
  const [links, setLinks] = useState<Record<string, string>>({});
  const [nick, setNick] = useState("");
  const [inviter, setInviter] = useState("");
  const [page, setPage] = useState("");
  const [author, setAuthor] = useState("");
  const [work, setWork] = useState("");
  const [at, setAt] = useState<StepId>("age");
  const [back, setBack] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [stop, setStop] = useState<StopId | null>(null);
  const [signed, setSigned] = useState<string[]>([]);
  const [way, setWay] = useState<"mail" | "copy">("copy");
  const { box, sent, setSent, copy } = useCopy();
  const [mailed, setMailed] = useState(false);
  const mail = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const form = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const shown = useRef("age");

  // У менеджера своя заявка: он называет автора или просится в кандидаты
  const manager = picked.role === "manager";
  const led = manager && picked.invite === "yes";
  const invited = !manager && picked.invite === "yes";
  const steps: StepId[] = manager ? ["age", "role", "invite", "links", "letter"] : [
    "age", "role", "closed", "invite", ...(invited ? [] : (["proof"] as const)), "links", "letter",
  ];
  const index = steps.indexOf(at);

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    const now = stop ?? at;
    if (shown.current === now) return;
    shown.current = now;
    heading.current?.focus({ preventScroll: true });
    // Вопрос ушёл за край экрана: возвращаем бланк под шапку
    const top = heading.current?.getBoundingClientRect().top ?? 0;
    const bar = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    if (top < bar || top > innerHeight * 0.6) form.current?.scrollIntoView({ block: "start" });
  }, [at, stop]);

  const say = t.letter;
  const closed = { tg: say.tg, page: say.page, both: say.both }[picked.closed ?? ""];
  const m = t.manager;
  const own = manager ? [led ? put(m.invited, author.trim()) : m.alone, m.lawful, led ? m.bound : m.waits] : [t.oath.own];
  const oath = [t.oath.age, ...own, t.oath.share, t.oath.clean, t.oath.rules];
  const ask = (id: keyof Text["questions"]) => manager && id === "invite" ? m.invite : t.questions[id];
  const chosen = (id: keyof Text["questions"]) => ask(id).options[OPTIONS[id].findIndex((o) => o.id === picked[id])];
  // Готовая заявка: те же строки видны на бланке и уходят в письмо. Значки держат строй в чате и почте, где разметки нет
  const facts = ([
    ["invite", led || invited ? "links" : "invite", led ? author.trim() : invited ? inviter.trim() : chosen("invite")],
    ["closed", "closed", !manager && closed && upper(put(say.closed, closed))],
    ["links", "links", manager ? work.trim() : invited ? page.trim() : proofs.map((p) => `${p}: ${links[p]?.trim() ?? ""}`).join("\n")],
    ["nick", "links", nick.trim()],
  ] as [keyof Text["form"]["rows"], StepId, string | false | undefined][]).flatMap(([id, step, value]) => value ? [{ id, step, label: led && id === "invite" ? m.rows.author : manager && id === "links" ? m.rows.work : t.form.rows[id], value }] : []);
  const hello = manager ? m.hello : say.hello;
  const part = (sign: string, title: string, ...lines: string[]) => [`${sign} ${title.toLocaleUpperCase(lang)}`, ...lines].join("\n");
  const rule = "━".repeat(16);
  const letter = [
    part("💜", site.name, `📝 ${manager ? m.sheet : t.form.subject}`, rule),
    hello,
    part("👤", t.form.about, ...facts.map(({ label, value }) => value.includes("\n") ? `▸ ${label}:\n${value.replace(/^/gm, "   • ")}` : `▸ ${label}: ${value}`)),
    part("⚖️", t.oath.title, t.oath.lead, "", ...oath.map((line) => `✅ ${line}`)),
    part("🔐", t.form.consent, `✅ ${docs.agree}`),
    rule,
  ].join("\n\n");
  // Браузер не дал скопировать: показываем текст, чтобы его выделили вручную
  const raw = sent === "manual";
  // Отправить можно, только когда отмечен каждый пункт
  const ready = [...oath, docs.agree].every((line) => signed.includes(line));
  const sign = (line: string) => (
    <label className="check check--oath" key={line}>
      <input type="checkbox" checked={signed.includes(line)} onChange={(e) => setSigned(e.target.checked ? [...signed, line] : signed.filter((x) => x !== line))} />
      <span>{line}</span>
    </label>
  );

  // Адрес остаётся выделенным: если браузер запретил копировать, человек скопирует его сам
  const copyMail = () => {
    if (mail.current) getSelection()?.selectAllChildren(mail.current);
    const done = () => { setSent(""); setMailed(true); };
    const fallback = () => { if (document.execCommand("copy")) done(); };
    if (!navigator.clipboard) return fallback();
    navigator.clipboard.writeText(APPLY_MAIL).then(done, fallback);
  };

  const go = (to: StepId, backwards = false) => {
    clearTimeout(timer.current);
    setBack(backwards);
    setLeaving(false);
    setStop(null);
    setSent("");
    setMailed(false);
    if (to === "letter") setSigned([]);
    if (!backwards) track("apply_step", { step: to });
    setAt(to);
  };
  const next = () => { tap(); go(steps[index + 1]); };

  // Ответ подсвечивается, вопрос уходит, приходит следующий. Длительности записаны в globals.css у data-leave
  const answer = (o: Option) => {
    // Автору и менеджеру про приглашение задают разные вопросы: со сменой роли ответ сбрасывается
    setPicked({ ...picked, ...(at === "role" && o.id !== picked.role && { invite: undefined }), [at]: o.id });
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
      // Ответ ещё не дошёл до steps, поэтому развилки считаем по нему
      if (at === "role") go(o.id === "manager" ? "invite" : "closed");
      else go(at === "invite" ? (manager || o.id === "yes" ? "links" : "proof") : steps[index + 1]);
    }, 420);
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

  const q = isQuestion(at) ? ask(at) : null;
  const options = isQuestion(at) ? OPTIONS[at] : [];
  const linksReady = manager ? work.trim() !== "" && (!led || author.trim() !== "") : invited ? inviter.trim() !== "" && page.trim() !== "" : proofs.every((p) => links[p]?.trim());
  const halt = stop && t.stops[stop];
  const done = at === "letter";
  const stage = done ? 1 : 0;

  // Строки бланка повторяют шаги. Открыть можно любую, до которой уже дошли
  const passed: Record<StepId, boolean> = {
    age: picked.age === "yes", role: picked.role === "yes" || manager, closed: !!closed, invite: !!picked.invite,
    proof: proofs.length > 0, links: linksReady, letter: false,
  };
  const reach = steps.findIndex((s) => !passed[s]);
  const values: Record<Exclude<StepId, "letter">, string | undefined> = {
    age: picked.age === "yes" ? "18+" : chosen("age"),
    role: chosen("role"),
    closed: closed ?? chosen("closed"),
    invite: chosen("invite"),
    proof: proofs.join(", "),
    links: (manager ? [led ? author : "", work] : invited ? [inviter, page] : proofs.map((p) => links[p] ?? "")).map((v) => v.trim()).filter(Boolean).join("\n"),
  };
  const rows = [
    ...steps.filter((s) => s !== "letter").map((s) => ({ id: s, step: s, label: s === "links" && invited ? t.inviter : t.form.rows[s], value: values[s] })),
    { id: "nick", step: "links" as const, label: t.form.rows.nick, value: nick.trim() },
  ];

  return (
    <div className="quiz">
      <header className="quiz__head">
        <h2>{t.form.title}</h2>
        <p className="lead">{t.form.lead}</p>
      </header>
      <ol className="stages">
        {t.form.stages.map((s, i) => (
          <li key={s} aria-current={i === stage ? "step" : undefined} data-past={i < stage || undefined}>{s}</li>
        ))}
      </ol>

      <div className="quiz__form" ref={form} data-done={done || undefined}>
        <div className="quiz__main">
          <p className="quiz__count">
            {halt ? t.stopped : done ? t.ready : t.count.replace("{n}", String(index + 1)).replace("{m}", String(steps.length - 1))}
          </p>
          <div className="quiz__bar" aria-hidden="true">
            {steps.slice(0, -1).map((s, i) => <i key={s} data-on={i < index || undefined} data-now={i === index || undefined} />)}
          </div>

          <div className="quiz__ask" key={stop ?? at} data-back={back || undefined} data-leave={leaving || undefined}>
            {halt ? <>
              <h3 ref={heading} tabIndex={-1}>{halt.title}</h3>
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
                  {stop === "fan" && <a className="btn btn--dark" href={site.channel} target="_blank" rel="noreferrer noopener"><Badge of="telegram" />{t.openChannel}</a>}
                </div>
                <button type="button" className="back" onClick={() => go(at, true)}>{t.change}</button>
              </>}
            </> : <>
              {q && <>
                <h3 ref={heading} tabIndex={-1}>{q.title}</h3>
                <div className="choice">
                  {options.map((o, i) => (
                    <button key={o.id} type="button" aria-pressed={picked[at] === o.id} onClick={() => answer(o)}>
                      {q.options[i]}
                    </button>
                  ))}
                </div>
              </>}

              {at === "proof" && <>
                <h3 ref={heading} tabIndex={-1}>{t.proofTitle}</h3>
                <p>{t.proofText}</p>
                {chips(allProofs, proofs, setProofs)}
                <div className="quiz__nav">
                  <button type="button" className="btn" disabled={!proofs.length} onClick={next}>{t.next}</button>
                  <button type="button" className="back" onClick={() => { setProofs([]); setBack(false); setStop("noProof"); track("apply_stop", { step: at }); }}>{t.noAccount}</button>
                </div>
              </>}

              {at === "links" && (
                <form onSubmit={(e) => { e.preventDefault(); if (linksReady) next(); }}>
                  <h3 ref={heading} tabIndex={-1}>{manager ? m.title : invited ? t.whoInvited : t.giveLinks}</h3>
                  {led && input("author", m.author, author, setAuthor)}
                  {manager && input("work", m.work, work, setWork)}
                  {invited && input("inviter", t.inviter, inviter, setInviter)}
                  {invited && input("page", t.page, page, setPage)}
                  {!manager && !invited && proofs.map((p, i) => input(`link${i}`, p, links[p] ?? "", (v) => setLinks({ ...links, [p]: v })))}
                  {input("nick", t.nick, nick, setNick)}
                  <button className="btn" disabled={!linksReady}>{t.next}</button>
                </form>
              )}

              {at === "letter" && <>
                <h3 ref={heading} tabIndex={-1}>{t.sendTitle}</h3>
                <p>{t.form.check}</p>
                {!manager && <p><b>{t.real}</b></p>}
                <fieldset className="signs">
                  <legend>{t.oath.lead}</legend>
                  {oath.map(sign)}
                </fieldset>
                <fieldset className="signs">
                  <legend>{t.form.consent}</legend>
                  {sign(docs.agree)}
                </fieldset>
                <p className="quiz__docs">
                  <Link href={`/${lang}/manifest/`} target="_blank">{position}</Link>
                  <Link href={`/${lang}${docPath("bylaws")}`} target="_blank">{bylaws}</Link>
                  <Link href={`/${lang}${docPath("nda")}`} target="_blank">{nda}</Link>
                  <Link href={`/${lang}${docPath("privacy")}`} target="_blank">{docs.policy}</Link>
                </p>
                <div className="actions">
                  <button type="button" className="btn btn--send" disabled={!ready} onClick={() => { setMailed(false); setWay("copy"); copy(letter); }}><Badge of="copy" />{t.copyText}</button>
                  {ready ? <>
                    <a className="btn btn--mail" href={site.direct} target="_blank" rel="noreferrer noopener"><Badge of="telegram" />{t.send}</a>
                    <a className="btn btn--mail" href={mailto(manager ? m.sheet : t.form.subject, letter)} onClick={() => { setWay("mail"); copy(letter); }}><Badge of="mail" />{t.form.mail}</a>
                  </> : <>
                    <button type="button" className="btn btn--mail" disabled><Badge of="telegram" />{t.send}</button>
                    <button type="button" className="btn btn--mail" disabled><Badge of="mail" />{t.form.mail}</button>
                  </>}
                </div>
                <p className="quiz__mail">
                  <b ref={mail}>{APPLY_MAIL}</b>
                  <button type="button" onClick={copyMail}>{t.copyMail}</button>
                  <span role="status">{mailed && t.copiedMail}</span>
                </p>
                <p role="status" className="quiz__hint">
                  {sent === "ok" && (way === "mail" ? put(t.form.mailOk, APPLY_MAIL) : `${t.copied} ${put(t.copiedNext, APPLY_MAIL)}`)}
                  {sent === "manual" && (way === "mail" ? `${t.manual} ${APPLY_MAIL}` : t.manual)}
                </p>
              </>}

              {index > 0 && <button type="button" className="back quiz__back" onClick={() => go(steps[index - 1], true)}>{t.back}</button>}
            </>}
          </div>
        </div>

        <aside className="sheet" aria-label={t.form.sheet}>
          <div className="sheet__head">
            <div>
              <p className="sheet__org">{site.name}</p>
              <p className="sheet__title">{manager ? m.sheet : t.form.sheet}</p>
            </div>
            <Heart progress={index / (steps.length - 1)} mood={stop ? "stop" : done ? "done" : "go"} />
          </div>
          {done ? <>
            {!raw && (
              <div className="sheet__final">
                <p>{hello}</p>
                <h4>{t.form.about}</h4>
                <ul>
                  {facts.map(({ id, step, label, value }) => (
                    <li key={id}>
                      <button type="button" title={t.change} onClick={() => go(step, true)}>
                        <span className="sheet__label">{label}</span>
                        <span className="sheet__value"><b>{value}</b></span>
                      </button>
                    </li>
                  ))}
                </ul>
                <h4>{t.oath.title}</h4>
                <p>{t.oath.lead}</p>
                <ol>{oath.map((line) => <li key={line} data-on={signed.includes(line) || undefined}>{line}</li>)}</ol>
                <h4>{t.form.consent}</h4>
                <ol><li data-on={signed.includes(docs.agree) || undefined}>{docs.agree}</li></ol>
              </div>
            )}
            {/* Поле всегда на странице: из него копирует useCopy, когда буфер обмена недоступен */}
            <textarea ref={box} className={raw ? "sheet__letter" : "sr"} value={letter} readOnly
              aria-label={t.letterLabel} aria-hidden={!raw} tabIndex={raw ? undefined : -1} rows={14} spellCheck={false} />
          </> : (
            <ul className="sheet__rows">
              {rows.map(({ id, step, label, value }) => {
                const open = stop !== "young" && steps.indexOf(step) <= reach;
                const now = step === at;
                const line = <>
                  <span className="sheet__label">{label}</span>
                  <span className="sheet__value">{value && <b key={step === "links" ? id : value}>{value}</b>}</span>
                </>;
                return (
                  <li key={id} data-now={now || undefined}>
                    {open && (!now || stop)
                      ? <button type="button" title={t.change} onClick={() => go(step, true)}>{line}</button>
                      : <div>{line}</div>}
                  </li>
                );
              })}
            </ul>
          )}
        </aside>
      </div>
    </div>
  );
}
