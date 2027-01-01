"use client";

import { useState } from "react";
import type { Dict } from "@/lib/i18n/ru";

type Text = Pick<Dict["guide"], "sample" | "fill" | "copy" | "copied" | "manual">;

/** Места в квадратных скобках человек заполняет сам, поэтому выделяем их маркером */
const marked = (text: string) => text.split(/(\[[^\]]+\])/).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));

/** Готовый текст заявления с кнопкой «Скопировать». Тексты лежат в lib/letters.ts и lib/russia.ts */
export default function Letter({ text, lang = "en", t }: { text: string; lang?: string; t: Text }) {
  const [state, setState] = useState<"copy" | "copied" | "manual">("copy");
  return (
    <details className="sample">
      <summary>{t.sample}</summary>
      <p className="sample__fill"><mark>{t.fill}</mark></p>
      <pre lang={lang}>{marked(text)}</pre>
      <button
        type="button"
        className="btn"
        onClick={() =>
          navigator.clipboard.writeText(text).then(
            () => setState("copied"),
            () => setState("manual"),
          )
        }
      >
        {t[state]}
      </button>
    </details>
  );
}
