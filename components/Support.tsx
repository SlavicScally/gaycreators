"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/lib/i18n/ru";
import type { Locale } from "@/lib/i18n/locales";
import { MONERO, payLink } from "@/lib/monero";
import PixelCode from "./PixelCode";
import { useCopy } from "./useCopy";
import { useRate } from "./useRate";

const SUMS = ["10", "50", "100", "1000"];

/** Пожертвование в Monero: сумму выбирают в долларах, QR-код и ссылка пересчитываются по курсу */
export default function Support({ lang, t, genuine, wallets, swap }: { lang: Locale; t: Dict["support"]; genuine: string; wallets: string; swap: string }) {
  const [usd, setUsd] = useState("");
  const [what, setWhat] = useState<"address" | "sum">("address");
  const [burst, setBurst] = useState(0);
  const [live, setLive] = useState(false);
  const [stuck, setStuck] = useState(false);
  const { box, sent, setSent, copy } = useCopy();
  const field = useRef<HTMLInputElement>(null);
  const value = Number(usd.replace(",", "."));
  const { rate, from, failed } = useRate(value > 0);
  const exact = value > 0 && rate ? (value / rate).toFixed(4) : "";
  const xmr = Number(exact) > 0 ? exact : "";
  const link = payLink(xmr);

  useEffect(() => {
    if (!sent) return;
    const timer = setTimeout(() => setSent(""), 8000);
    return () => clearTimeout(timer);
  }, [sent, setSent]);

  const take = (kind: "address" | "sum") => {
    setWhat(kind);
    copy(kind === "sum" ? xmr : MONERO);
    if (kind === "address") setBurst((n) => n + 1);
  };
  // Страница осталась на экране — значит, кошелёк не открылся
  const opened = () => {
    setStuck(false);
    setTimeout(() => { if (!document.hidden && document.hasFocus()) setStuck(true); }, 1800);
  };

  return (
    <div className="xmr" data-live={live || undefined}>
      <div className="xmr__text">
        <h2 id="support">{t.title}</h2>
        <p className="lead">{t.lead}</p>

        <div className="xmr__sum" data-empty={!usd || undefined} onClick={() => field.current?.focus()}>
          {usd && <span aria-hidden="true">$</span>}
          <input ref={field} inputMode="decimal" autoComplete="off" enterKeyHint="done" aria-label={t.sum} placeholder={t.any} size={Math.max(usd.length || t.any.length, 1)}
            value={usd} onChange={(e) => {
              const next = e.target.value.replace(/[^\d.,]/g, "");
              if (/^(\d{1,6}([.,]\d{0,2})?)?$/.test(next)) setUsd(next);
            }} onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.blur(); }} />
        </div>
        <div className="xmr__rate">
          <p role="status">{value > 0 && (xmr ? <><b>{Number(xmr).toLocaleString(lang, { maximumFractionDigits: 4 })} XMR</b> {t.rate.replace("{}", from)} {rate.toLocaleString(lang, { style: "currency", currency: "USD" })}</> : failed ? t.failed : t.loading)}</p>
          {xmr && <button type="button" onClick={() => take("sum")}>{sent === "ok" && what === "sum" ? t.sumCopied : t.copySum}</button>}
        </div>
        <div className="xmr__sums">
          {SUMS.map((s) => (
            <button key={s} type="button" aria-pressed={s === usd} onClick={() => setUsd(s === usd ? "" : s)}>${s}</button>
          ))}
          <button type="button" aria-pressed={usd !== "" && !SUMS.includes(usd)} onClick={() => { if (SUMS.includes(usd)) setUsd(""); field.current?.focus(); }}>{t.other}</button>
        </div>

        <div className="actions">
          <a className="btn xmr__open" href={link} onClick={opened}>{t.open}</a>
          <button type="button" className="btn" onClick={() => take("address")}>{sent === "ok" && what === "address" ? t.copied : t.copy}</button>
        </div>
        <p role="status" className="xmr__status">
          {sent === "manual" ? t.manual : sent === "ok" && what === "address" ? `${t.check} ${MONERO.slice(0, 5)}…${MONERO.slice(-5)}` : stuck && t.stuck}
        </p>
        <button type="button" className="xmr__address" data-lit={(sent === "ok" && what === "address") || undefined} title={t.copy} onClick={() => take("address")}>
          <b>{MONERO.slice(0, 5)}</b>{MONERO.slice(5, -5)}<b>{MONERO.slice(-5)}</b>
        </button>
        <textarea ref={box} className="sr" readOnly tabIndex={-1} aria-hidden="true" value={what === "sum" ? xmr : MONERO} />
        <p>{t.only} <a href="#genuine">{genuine}</a></p>
        <p className="xmr__links">
          <a href={wallets} target="_blank" rel="noreferrer noopener">{t.wallets}</a>
          <a href={swap} target="_blank" rel="noreferrer noopener">{t.swap}</a>
        </p>
      </div>

      <div className="xmr__stage">
        <PixelCode text={link} burst={burst} label={t.qr} onReady={() => setLive(true)} />
        <p>{t.scan}</p>
      </div>
    </div>
  );
}
