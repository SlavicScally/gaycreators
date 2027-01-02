import { useEffect, useState } from "react";

const URL = "https://api.coingecko.com/api/v3/simple/price?ids=monero&vs_currencies=usd";
const EVERY = 60_000;
let known = { price: 0, at: 0 };

/** Цена Monero в долларах с CoinGecko. Запрос уходит, только когда выбрана сумма, и повторяется раз в минуту, пока вкладка открыта */
export function useRate(on: boolean) {
  const [rate, setRate] = useState(0);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!on) return;
    let off = false, last = 0;
    if (Date.now() - known.at < EVERY) { last = known.at; setRate(known.price); setFailed(false); }
    const load = async () => {
      if (document.hidden || Date.now() - last < EVERY - 1000) return;
      last = Date.now();
      try {
        const answer = await fetch(URL, { credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", signal: AbortSignal.timeout(10_000) });
        const price = Number((await answer.json())?.monero?.usd);
        if (!answer.ok || !(price > 0)) throw new Error("rate");
        known = { price, at: Date.now() };
        if (!off) { setRate(price); setFailed(false); }
      } catch {
        // Устаревший курс не показываем: сумма была бы неверной
        if (!off) { setRate(0); setFailed(true); }
      }
    };
    load();
    const timer = setInterval(load, EVERY);
    document.addEventListener("visibilitychange", load);
    return () => { off = true; clearInterval(timer); document.removeEventListener("visibilitychange", load); };
  }, [on]);
  return { rate, failed };
}
