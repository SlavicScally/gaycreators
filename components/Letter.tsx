"use client";

import { useState } from "react";
import type { Dict } from "@/lib/i18n/ru";

const LETTERS = {
  takedown: `Subject: Copyright infringement notice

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
Signature:`,
  appeal: `Subject: Appeal against account suspension, case [number]

Hello,

My account [username] was suspended on [date]. I ask you to review this decision.

Please tell me:
1. Which rule was broken.
2. Which post or action broke it.
3. Whether the decision was made by automated means.

My explanation: [two or three sentences]
Attached documents: [list]

[If you are in the EU, add:] Please send me the statement of reasons required by Article 17 of Regulation (EU) 2022/2065 (Digital Services Act) and treat this message as a complaint under Article 20.

Please restore my account or send me a reasoned reply.

Username:
Email linked to the account:`,
  payout: `Subject: Payout request for a suspended account, case [number]

Hello,

My account [username] was suspended on [date]. This request is only about my earnings. I have appealed the suspension separately.

Please tell me:
1. My current balance and any pending payouts.
2. Which clause of your terms you rely on if you are holding this money.
3. The date on which it will be paid.

By my records, the amount due is [amount and currency]. My last payout was on [date].

Username:
Email linked to the account:`,
};

export type LetterId = keyof typeof LETTERS;

type Text = Pick<Dict["guide"], "sample" | "copy" | "copied" | "manual">;

export default function Letter({ id, t }: { id: LetterId; t: Text }) {
  const [state, setState] = useState<"copy" | "copied" | "manual">("copy");
  return (
    <details className="sample">
      <summary>{t.sample}</summary>
      <pre lang="en">{LETTERS[id]}</pre>
      <button
        type="button"
        className="btn"
        onClick={() =>
          navigator.clipboard.writeText(LETTERS[id]).then(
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
