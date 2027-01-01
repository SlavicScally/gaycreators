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
  payments: `Subject: Your service is used to sell non-consensual pornography

Hello,

A seller uses your service to take payments for pornographic content published without my consent. I am the person shown in it [and the copyright owner].

Where it is sold: [links to the site, channel or bot]
How payment is taken: [payment page link, merchant name, account or card details shown to buyers]
When I recorded this: [date]
Evidence attached: [screenshots of the offer and the payment page]
Police report: [number and country, if you have one]

I did not agree to this publication or sale. This is illegal content, not a dispute between me and the seller. If the seller accepts cards, Visa and Mastercard rules require illegal content to be removed.

Please:
1. Investigate this merchant and stop processing its payments if you confirm the violation.
2. Keep the account and transaction records for the police.
3. Forward this report to the acquiring bank or partner that serves the merchant.
4. Confirm that you received this report and give me its number.

The information in this report is accurate to the best of my knowledge.

Name:
Email:`,
  crypto: `Subject: Wallet receiving proceeds from non-consensual pornography

Hello,

I am reporting a wallet that receives money from [the sale of pornographic content published without my consent / blackmail with intimate content]. I am the person shown in this content.

Wallet shown to buyers or sent to me: [address]
Network and coin: [for example, TRON, USDT]
Where the address was published: [link, screenshot attached]
Transfers that lead to your service: [transaction hash, date, amount, receiving address; one per line]
Police report: [number, country and officer's contact, if you have one]

This is what the public blockchain shows. I do not claim to know who owns the intermediate addresses.

Please:
1. Review the accounts linked to these addresses under your anti-money laundering rules.
2. Restrict them if you confirm the violation.
3. Keep the records and tell me how the police can request them.
4. Confirm that you received this report and give me its number.

Name:
Email:`,
  infrastructure: `Subject: Abuse report: non-consensual pornography on your service

Hello,

Your service is used to distribute pornographic content published without my consent. I am the person shown in it [and the copyright owner].

Your customer: [domain, IP address, bot username or account]
Exact links: [one per line]
Your role: [hosting, domain registrar, CDN, bot builder, email service, app store]
Evidence attached: [screenshots with dates]
Police report: [number and country, if you have one]

Please:
1. Remove this content or disable access to it.
2. Suspend the customer if this breaks your terms.
3. Keep the customer's records for the police.
4. Do not pass my name and contact details to the customer. If you have to, ask me first.
5. Confirm that you received this report and give me its number.

Name:
Email:`,
  ngo: `Subject: Request for help, LGBTQ+ person at risk

Hello,

I am [gay / bisexual / trans / other], over 18, and I am in [country]. I need help because [I am being blackmailed / my identity was exposed / I am being threatened].

What happened: [three or four sentences with dates]
Who threatens me: [stranger, former partner, family, police]
Why it is dangerous here: [for example, same-sex relations or adult content are punished by law]
What I have already done: [reports, lawyer, move]
What I need: [safe place, lawyer, digital security, help with leaving the country]
Is it urgent: [yes or no, and why]

Please reply only to this address. Do not call me and do not contact my family, employer or local authorities.

Safe way to reach me: [separate email or Signal]
Languages I speak: [list]
Name you can use: [a pseudonym is fine for the first message]`,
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
