"use client";

import { useEffect, useState } from "react";
import { choose, consent, onChoice } from "@/lib/consent";
import type { Dict } from "@/lib/i18n/ru";

/** Включить или выключить аналитику на странице о cookie. Отозвать согласие должно быть так же легко, как дать */
export default function Choice({ t }: { t: Dict["docs"]["choice"] }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    setOn(consent() === true);
    return onChoice(setOn);
  }, []);
  return (
    <section className="paper__choice" aria-labelledby="choice">
      <h2 id="choice">{t.title}</h2>
      <p role="status">{on ? t.on : t.off}</p>
      <button type="button" className="btn" onClick={() => choose(!on)}>{on ? t.deny : t.allow}</button>
    </section>
  );
}
