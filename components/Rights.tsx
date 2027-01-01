"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { RightsText } from "@/lib/i18n/rights";
import { articles, type Country } from "@/lib/rights";
import { Flag } from "./Flags";

/** Страна, которую читатель выбрал в прошлый раз: в соседних инструкциях покажем её же */
const COUNTRY_KEY = "country";

/** Если статей у страны меньше, добавляем к ним международные нормы */
const FEW = 4;

type Props = { slug: string; lang: string; home: Country; countries: [Country, string][]; t: RightsText; world: ReactNode };

/** Права и статьи законов по странам. world — международные нормы, они собраны на сервере */
export default function Rights({ slug, lang, home, countries, t, world }: Props) {
  const [active, setActive] = useState<Country | "world">(countries.some(([c]) => c === home) ? home : "world");
  useEffect(() => {
    try {
      const saved = localStorage.getItem(COUNTRY_KEY);
      const known = countries.find(([c]) => c === saved);
      if (known) setActive(known[0]);
    } catch { /* хранилище закрыто, останется страна по языку */ }
  }, [countries]);
  const choose = (c: Country | "world") => {
    setActive(c);
    try { localStorage.setItem(COUNTRY_KEY, c); } catch { /* обойдёмся без памяти */ }
  };
  const unit = (n: number, name: "year" | "day" | "hour") => new Intl.NumberFormat(lang, { style: "unit", unit: name, unitDisplay: "long" }).format(n);
  const list = active === "world" ? [] : articles(slug, active);
  const name = active === "world" ? t.world : countries.find(([c]) => c === active)![1];
  return (
    <>
      <div className="countries" role="group" aria-label={t.pick}>
        {countries.map(([c, label]) => (
          <button key={c} type="button" aria-pressed={c === active} onClick={() => choose(c)}><Flag of={c} />{label}</button>
        ))}
        <button type="button" aria-pressed={active === "world"} onClick={() => choose("world")}>{t.world}</button>
      </div>
      <div aria-live="polite">
        <h3 className="countries__name">{name}</h3>
        {active === "world" ? world : (
          <ul>
            {list.map(({ right, ref, url, years, days, life, hours, sum }) => {
              const [title, text] = t.rights[right];
              const penalty = life ? t.life : years ? `${unit(years, "year")} ${t.prison}` : days ? `${unit(days, "day")} ${t.prison}` : "";
              return (
                <li key={ref + right}>
                  <b>{title}</b>{text}
                  {penalty && <span className="countries__fact">{t.max}: {penalty}</span>}
                  {hours && <span className="countries__fact">{t.time}: {unit(hours, "hour")}</span>}
                  {sum && <span className="countries__fact">{t.sum}: {sum}</span>}
                  <span className="refs"><a href={url} target="_blank" rel="noreferrer noopener">{ref}</a></span>
                </li>
              );
            })}
          </ul>
        )}
        {active !== "world" && list.length < FEW && <><h3 className="countries__name">{t.world}</h3>{world}</>}
      </div>
    </>
  );
}
