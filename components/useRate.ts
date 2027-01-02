import { useEffect, useState } from "react";
import { getPrice } from "@/lib/rate";

const EVERY = 60_000;
let known = { price: 0, from: "", at: 0 };

/** Цена Monero в долларах и сервис, который её дал. Запрос уходит, только когда выбрана сумма, и повторяется раз в минуту, пока вкладка открыта */
export function useRate(on: boolean) {
  const [rate, setRate] = useState(0);
  const [from, setFrom] = useState("");
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!on) return;
    let off = false, last = 0;
    if (Date.now() - known.at < EVERY) { last = known.at; setRate(known.price); setFrom(known.from); setFailed(false); }
    const load = async () => {
      if (document.hidden || Date.now() - last < EVERY - 1000) return;
      last = Date.now();
      try {
        known = { ...await getPrice(), at: Date.now() };
        if (!off) { setRate(known.price); setFrom(known.from); setFailed(false); }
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
  return { rate, from, failed };
}
