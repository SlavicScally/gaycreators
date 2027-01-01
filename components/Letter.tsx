"use client";

import { useState } from "react";
import type { Dict } from "@/lib/i18n/ru";

const LETTER = `Subject: Copyright infringement notice

Hello,

I am the copyright owner of the works listed below. They were published without my permission.

Original work: [title or description, link, date of first publication]
Infringing copies: [direct links, one per line]

I have a good faith belief that this use is not authorized by the copyright owner, its agent, or the law. The information in this notice is accurate. Under penalty of perjury, I am the owner of the copyright or authorized to act on the owner's behalf.

Please remove this material and confirm by reply.

Name:
Address:
Phone:
Email:
Signature:`;

type Text = Pick<Dict["guide"], "sample" | "copy" | "copied" | "manual">;

export default function Letter({ t }: { t: Text }) {
  const [state, setState] = useState<"copy" | "copied" | "manual">("copy");
  return (
    <details className="sample">
      <summary>{t.sample}</summary>
      <pre lang="en">{LETTER}</pre>
      <button
        type="button"
        className="btn"
        onClick={() =>
          navigator.clipboard.writeText(LETTER).then(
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
