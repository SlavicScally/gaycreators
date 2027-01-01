"use client";

import { useState } from "react";
import type { Dict } from "@/lib/i18n/ru";

// В письмах только то, без чего их не примут. Минимум для DMCA: 17 U.S.C. § 512(c)(3)(A), оба заявления о правах обязательны.
const CRIME = `Publishing intimate material without consent and selling pirated copies for profit are crimes (47 U.S.C. § 223(h), 17 U.S.C. § 506).`;
const LAUNDERING = `involves your company in the crime and in laundering its proceeds (18 U.S.C. §§ 2, 1956)`;

// Полная форма заявления под присягой, 28 U.S.C. § 1746: нужны ссылка на законы США (для подписи за границей), дата и подпись.
// В письмах scam её нет намеренно: покупатель или автор не может знать наверняка, что внутри чужого канала.
const OATH = `I declare under penalty of perjury under the laws of the United States of America (28 U.S.C. § 1746), and under the laws on false statements of my country and any other applicable law, that the facts stated in this letter are true and correct. I understand that a knowingly false statement is punishable by law.`;
const SIGN = `Date: [day, month, year]
Signature: [your name]`;

const LETTERS = {
  takedown: `Subject: Illegal pornography on your service, remove within 48 hours

Hello,

Your service hosts stolen pornography. These are my recordings, published without my consent.

Remove: [direct links, one per line]
Original: [link or title]

${CRIME} You now know about this content. Keeping it online involves your service in the crime and, if access is sold, in laundering the money.

I believe in good faith that this use is not authorized by me, the copyright owner, its agent or the law. This notice is accurate. Under penalty of perjury, I am the copyright owner or authorized to act for the owner.

${OATH}

Please confirm the removal.

Date: [day, month, year]
Signature: [name or stage name]
Email:`,
  scam: `Subject: Scam report: [@username or t.me link]

Hello,

This Telegram [channel / bot / account] is a scam run by a fake.

It takes money for content that is not there: buyers pay and get no access or an empty channel. The content it advertises does not belong to the seller. It was stolen from [me / name or link of the real creator], and the seller is pretending to be someone else.
[For blackmail, write instead:] It demands money and threatens to publish my intimate recordings.

Real account of the creator: [link]
Scammer’s links and usernames: [one per line]
Telegram IDs: [one per line]
What happened: [date, amount, one or two sentences]

[If you are the person shown:] I did not consent to this. ${CRIME}
[For blackmail:] Blackmail is a crime (18 U.S.C. § 875(d)).

Please remove it, mark it as a scam, ban the linked accounts and bots, keep the records for the police and confirm by reply. Do not share my details with the scammer.

Email:`,
  appeal: `Subject: Appeal, account [username]

Hello,

You suspended my account [username] on [date]. Please restore it or tell me which rule I broke, with which post, and whether a person made the decision.

My explanation: [one or two sentences]

[If you are in the EU, add:] This is a complaint under Article 20 of the Digital Services Act. Please also send the statement of reasons required by Article 17.

${OATH}

${SIGN}
Email linked to the account:`,
  payout: `Subject: Payout request, account [username]

Hello,

You suspended my account [username] on [date]. Please pay out my balance: [amount and currency].

If you are holding the money, tell me the amount, the clause of your terms you rely on and the payment date.

${OATH}

${SIGN}
Email linked to the account:`,
  payments: `Subject: You process payments for illegal pornography

Hello,

Your service takes payments for stolen pornography, published and sold without the consent of the person shown. I am that person.

Where it is sold: [link to the site, channel or bot]
How payment is taken: [payment page, merchant name or account details]

${CRIME} You now know about this seller. Processing further payments ${LAUNDERING}. Visa and Mastercard rules ban this content too.

Please stop the payments, freeze the money, keep the records for the police and confirm by reply. Do not share my details with the seller.

${OATH}

${SIGN}
Email:`,
  crypto: `Subject: Wallet receiving proceeds of crime

Hello,

This wallet receives money from [the sale of stolen pornography, published without the consent of the person shown / blackmail with intimate recordings]. I am the victim.

Wallet: [address, network, coin]
Where the address was given: [link or screenshot]
Transfers to your service: [transaction hashes, one per line]

[For sales:] ${CRIME}
[For blackmail:] Blackmail is a crime (18 U.S.C. § 875(d)).

You now know where this money comes from. Handling it further ${LAUNDERING}.

Please freeze the funds, review the linked accounts, keep the records for the police and confirm by reply.

${OATH}

${SIGN}
Email:`,
  infrastructure: `Subject: Abuse report: illegal pornography

Hello,

Your customer uses your service to distribute stolen pornography, published without the consent of the person shown. I am that person.

Customer: [domain, bot or account]
Links: [one per line]

${CRIME} You now know about this customer. Serving them further ${LAUNDERING}. Illegal pornography breaks your terms as well.

Please suspend the customer, keep the records for the police and confirm by reply. Do not share my details with the customer.

${OATH}

${SIGN}
Email:`,
  ngo: `Subject: LGBTQ+ person at risk, request for help

Hello,

I am LGBTQ+, over 18, in [country]. I need help because [I am being blackmailed / my identity was exposed / I am being threatened].

What happened: [two or three sentences]
What I need: [safe place, lawyer, digital security, help with leaving the country]
Is it urgent: [yes or no]

Please reply only to this address and do not contact my family, employer or local authorities.

Name you can use: [a pseudonym is fine]`,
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
