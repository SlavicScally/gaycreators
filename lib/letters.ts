// Тексты заявлений. В каждом: что случилось, какой закон нарушен, почему адресат обязан действовать, что сделать, подпись под присягой.
// Минимум для DMCA: 17 U.S.C. § 512(c)(3)(A). Минимум для запроса на 48 часов: Take It Down Act, sec. 3(a)(1)(B).

/** Ситуация: слив, дипфейк, шантаж, раскрытие личности */
export type Kind = "leak" | "deepfake" | "threat" | "doxxing";

const WHAT: Record<Kind, string> = {
  leak: "illegal pornography: intimate recordings of me, published and sold without my consent",
  deepfake: "sexual deepfakes of me, made and published without my consent",
  threat: "blackmail: I am being threatened with publication of my intimate recordings unless I pay",
  doxxing: "my personal data, published without my consent to harm me",
};
const CRIME: Record<Kind, string> = {
  leak: "Publishing intimate material without consent and selling pirated copies for profit are crimes (47 U.S.C. § 223(h), 17 U.S.C. § 506, 18 U.S.C. § 2319).",
  deepfake: "Publishing intimate deepfakes without consent is a crime (47 U.S.C. § 223(h)).",
  threat: "Blackmail is a crime (18 U.S.C. § 875(d)). Threatening to publish intimate recordings is a crime too (47 U.S.C. § 223(h)).",
  doxxing: "[If intimate material was published:] This is a crime under 47 U.S.C. § 223(h).\n[If money is demanded:] This is a crime under 18 U.S.C. § 875(d).",
};
// Платёжным системам, банкам и биржам пишем о порно без согласия, а не о пиратстве: авторство доказывать не нужно
const NO_CONSENT: Record<Kind, string> = { ...CRIME, leak: "Publishing intimate recordings without consent is a crime (47 U.S.C. § 223(h))." };
// Дипфейка и слива нет в перечне преступлений, с которых начинается отмывание (18 U.S.C. § 1956(c)(7)), поэтому там только соучастие
const LAUNDERING = (kind: Kind) => kind === "deepfake" || kind === "leak"
  ? "involves your company in the crime (18 U.S.C. § 2)"
  : "involves your company in the crime and in laundering its proceeds (18 U.S.C. §§ 2, 1956)";

// Полная форма заявления под присягой, 28 U.S.C. § 1746: нужны ссылка на законы США (для подписи за границей), дата и подпись.
// В письме scam её нет намеренно: покупатель или автор не может знать наверняка, что внутри чужого канала.
const OATH = "I declare under penalty of perjury under the laws of the United States of America (28 U.S.C. § 1746), and under the laws on false statements of my country and any other applicable law, that the facts stated here are true and correct. I understand that a knowingly false statement is punishable by law.";
const SIGN = `Date: [day, month, year]
Signature: [your name]
Email: [your email]`;
const OWNER = "I believe in good faith that this use is not authorized by me, the copyright owner, its agent or the law. This notice is accurate. Under penalty of perjury, I am the copyright owner or authorized to act for the owner.";

const text = (...parts: string[]) => parts.join("\n\n");

/** Почему адресат обязан подчиниться */
const US = (name: string) => `${name} operates in the United States and is subject to US law.`;
export const DUTY = {
  mastercard: `${US("Mastercard")} Your BRAM program prohibits any illegal transaction on your network and requires the acquirer to investigate.`,
  visa: `${US("Visa")} Your rules prohibit using the Visa network to buy content depicting nonconsensual sexual behavior and require the acquirer to investigate.`,
  unionpay: "UnionPay is subject to the law of China and of every country where its cards are accepted. Your service agreement prohibits using UnionPay for pornography, money laundering and any other illegal activity.",
  paypal: US("PayPal"),
  stripe: US("Stripe"),
  wise: "Wise operates in the United Kingdom and is subject to the Proceeds of Crime Act 2002, sections 327–329, as well as anti-money-laundering law wherever it is licensed.",
  revolut: "Revolut operates in the United Kingdom and the EU and is subject to the Proceeds of Crime Act 2002, sections 327–329, and EU anti-money-laundering law.",
  bank: "You are subject to the anti-money-laundering law of [country of the bank] and must act on a report that an account receives the proceeds of crime.",
  exchange: "You are subject to anti-money-laundering law in every country where you are licensed and must act on a report that a wallet receives the proceeds of crime.",
} as const;
export type Duty = keyof typeof DUTY;

/** Платёжным системам, банкам и процессингам */
export const payments = (to: string, duty: Duty, kind: Kind) => text(
  `Subject: Report of a crime: you process payments for ${kind === "threat" ? "blackmail" : "illegal pornography"}`,
  `To: ${to}`,
  `I report a crime. Your service takes payments for ${WHAT[kind]}. I am the victim.`,
  kind === "threat"
    ? "Account the money is demanded to: [name, card, IBAN or account]\nAmount and date: [amount, currency, date]\nThreats: [link or username, attach screenshots]"
    : `Seller: [website, channel or bot]
Links to the content: [one per line]
How payment is taken: [payment page, merchant name, card, IBAN or account]`,
  NO_CONSENT[kind],
  `${DUTY[duty]} From this letter you know where the money comes from. Processing further payments ${LAUNDERING(kind)}.`,
  "I demand that you:\n1. Stop the payments and block the account.\n2. Freeze the money.\n3. Keep all records for the police.\n4. Confirm by reply.",
  "Do not share my details with the account holder.",
  OATH,
  SIGN,
);

/** Биржам и обменникам */
export const crypto = (to: string, kind: Kind) => text(
  "Subject: Report of a crime: wallet receiving criminal proceeds",
  `To: ${to}`,
  `I report a crime. This wallet receives money from ${WHAT[kind]}. I am the victim.`,
  `Wallet: [address, network, coin]
Where the address was given: [link, attach a screenshot]
Transfers, if known: [dates and amounts, or attach a screenshot]
Police report: [number and country, or “not filed yet”]`,
  NO_CONSENT[kind],
  `${DUTY.exchange} From this letter you know where the money comes from. Handling it further ${LAUNDERING(kind)}.`,
  "I demand that you:\n1. Freeze the funds.\n2. Review and block the linked accounts.\n3. Keep all records for the police.\n4. Confirm by reply.",
  OATH,
  SIGN,
);

/** Регистратору, хостингу, конструктору бота */
export const infrastructure = (to: string, kind: Kind) => text(
  "Subject: Report of a crime: illegal pornography on your service",
  `To: ${to}`,
  `I report a crime. Your customer uses your service to distribute ${WHAT[kind]}. I am the person shown.`,
  `Customer: [domain, bot or account]\nLinks: [one per line]${kind === "leak" ? "\nOriginal: [link or title]" : ""}`,
  `${CRIME[kind]} Under the Take It Down Act, platforms must remove such content within 48 hours.`,
  `From this letter you know about this customer. Serving them further ${LAUNDERING(kind)}. Illegal content breaks your terms as well.`,
  "I demand that you suspend the customer, remove the content, keep all records for the police and confirm by reply. Do not share my details with the customer.",
  "I believe in good faith that the content was published without my consent.",
  ...(kind === "leak" ? [OWNER] : []),
  OATH,
  SIGN,
);

/** Площадке: авторское право */
export const takedown = (to: string, again = false) => text(
  `Subject: ${again ? "Second notice: illegal pornography is still on your service" : "Illegal pornography on your service, remove within 48 hours"}`,
  `To: ${to}`,
  again
    ? "On [date] I reported stolen pornography on your service. 48 hours have passed and it is still online. These are my recordings, published without my consent."
    : "Your service hosts stolen pornography. These are my recordings, published without my consent.",
  "Remove: [direct links, one per line]\nOriginal: [link or title]",
  `${CRIME.leak} You ${again ? "have known" : "now know"} about this content${again ? " since my first notice" : ""}. Keeping it online costs you the protection of 17 U.S.C. § 512 and involves your service in the crime.`,
  ...(again ? ["If the content is not removed within 48 hours, I will report your service to your host, registrar and payment providers, to Visa and Mastercard, to the FBI and to the Federal Trade Commission."] : []),
  OWNER,
  OATH,
  "Please confirm the removal.",
  `Date: [day, month, year]
Signature: [name or stage name]
Email: [your email]`,
);

/** Площадке: интимное без согласия, 48 часов по Take It Down Act */
export const intimate = (to: string, kind: Kind) => text(
  "Subject: Take It Down Act request: remove within 48 hours",
  `To: ${to}`,
  kind === "deepfake"
    ? "Your service hosts a sexual deepfake of me. I am the person shown. I did not consent to it being made or published."
    : "Your service hosts intimate recordings of me. I am the person shown. I did not consent to their publication here.",
  "Remove: [direct links, one per line]\nWhat is shown: [one sentence, how to recognise me]",
  "Publishing this is a crime (47 U.S.C. § 223(h)). Under section 3 of the Take It Down Act (47 U.S.C. § 223a) you must remove it and all known identical copies within 48 hours of this request. The Federal Trade Commission enforces this duty.",
  "[If you are in the EU, add:] This is also a notice of illegal content under Article 16 of the Digital Services Act.",
  "I believe in good faith that this content was published without my consent. Please remove it and the copies, block new uploads, keep the records for the police and confirm by reply.",
  OATH,
  SIGN,
);

/** Соцсети: шантаж */
export const blackmail = text(
  "Subject: Report of a crime: blackmail by your user",
  "I report a crime. Your user threatens to publish my intimate recordings unless I pay.",
  "Account: [link and username]\nThreats: [dates, attach screenshots]\nDemand: [amount, payment details]",
  CRIME.threat,
  "I demand that you block the account and linked accounts, prevent publication of the recordings, keep all records for the police and confirm by reply. Do not share my details with this user.",
  OATH,
  SIGN,
);

/** Соцсети: раскрытие личных данных */
export const doxxing = text(
  "Subject: Personal data published without consent, remove urgently",
  "Your user published my personal data without my consent to harm me.",
  "Remove: [direct links, one per line]\nWhat is published: [name, address, phone, workplace, photo]\nThreats: [quote or “none”]",
  "This violates my right to private life (International Covenant on Civil and Political Rights, Article 17).\n[If you are in the EU or UK, add:] It is unlawful processing of my data, including data on sex life and sexual orientation (GDPR, Articles 6 and 9). I demand erasure under Article 17.",
  CRIME.doxxing,
  "I demand that you remove the posts and copies, block the account, keep all records for the police and confirm by reply. Do not share my details with this user.",
  OATH,
  SIGN,
);

/** Telegram: мошенничество */
export const scam = `Subject: Scam report: [@username or t.me link]

Hello,

This Telegram [channel / bot / account] is a scam run by a fake.

It takes money for content that is not there: buyers pay and get no access or an empty channel. The content it advertises does not belong to the seller. It was stolen from [me / name or link of the real creator], and the seller is pretending to be someone else.
[For blackmail, write instead:] It demands money and threatens to publish my intimate recordings.

Real account of the creator: [link]
Scammer’s links and usernames: [one per line]
Telegram IDs: [one per line]
What happened: [date, amount, one or two sentences]

[If you are the person shown:] I did not consent to this. ${CRIME.leak}
[For blackmail:] Blackmail is a crime (18 U.S.C. § 875(d)).

Please remove it, mark it as a scam, ban the linked accounts and bots, keep the records for the police and confirm by reply. Do not share my details with the scammer.

Email: [your email]`;

/** Горячим линиям */
export const hotline = (to: string, kind: Kind) => text(
  kind === "doxxing" ? "Subject: Personal data published without consent" : "Subject: Intimate content published without consent",
  `To: ${to}`,
  kind === "doxxing"
    ? "My personal data was published without my consent. The platform did not remove it."
    : kind === "deepfake"
      ? "A sexual deepfake of me was published without my consent. I am over 18."
      : "Intimate recordings of me were published without my consent. I am the person shown and I am over 18.",
  "Links: [one per line]\nFirst seen: [date]\nReported to the platform: [date, reply or “no reply”]",
  kind === "doxxing"
    ? "This violates my right to private life and data protection law (GDPR, Articles 6 and 9)."
    : "This is a crime in most countries, including France (Code pénal, art. 226-2-1 and 226-8-1) and the United States (47 U.S.C. § 223(h)). EU Directive 2024/1385, Article 5, requires every member state to punish it.",
  "Please contact the platform and the host, demand removal and pass the case to the police if needed.",
  "I confirm that the facts stated here are true. I understand that a knowingly false report is punishable by law.",
  SIGN,
);

const STORY: Record<Kind, string> = {
  leak: `An unknown person copied my intimate recordings from [my private channel / paid page], published them without my consent and sells access for profit.

Where: [links, one per line]
When I found out: [date]
Price: [amount]
Original recordings: [link]`,
  deepfake: `An unknown person made a sexual deepfake with my face and published it without my consent. It looks real.

Where: [links, one per line]
When I found out: [date]
Price, if sold: [amount]`,
  threat: `An unknown person threatens to publish my intimate recordings unless I pay.

Where and when: [link or username, date]
Demand: [amount]
Threat: [quote or screenshot]`,
  doxxing: `An unknown person published my personal data to harm me.

Where: [links, one per line]
What was published: [name, address, phone, intimate recordings]
Threats or demands: [quote or screenshot]`,
};
const SUSPECT = `Suspect: [usernames, Telegram IDs, links, anything you know]
Money: [card, bank or wallet]
Evidence: [screenshots, links, messages]`;

/** ФБР, IC3 */
export const fbi = (kind: Kind) => text(
  "I report a federal crime. I am the victim. I am over 18.",
  STORY[kind],
  SUSPECT,
  `Laws violated: ${({
    leak: "47 U.S.C. § 223(h), publication of intimate images without consent; 17 U.S.C. § 506 and 18 U.S.C. § 2319, criminal copyright infringement; 18 U.S.C. § 1956, laundering of the proceeds",
    deepfake: "47 U.S.C. § 223(h), publication of an intimate digital forgery without consent",
    threat: "18 U.S.C. § 875(d), extortion by threat to reputation; 47 U.S.C. § 223(h), threat to publish intimate images; 18 U.S.C. § 1956, laundering of the proceeds",
    doxxing: "47 U.S.C. § 223(h), publication of intimate images without consent, if they were published; 18 U.S.C. § 875(d), extortion, if money is demanded",
  })[kind]}.`,
  "US links, if you know any: [US buyers or victims, platform, host, registrar, card network, payment service or exchange].",
  "I ask you to open an investigation, identify the suspect, preserve the records held by US companies and seize the proceeds. I am ready to testify and hand over the evidence.",
  `${OATH} I know that false statements to a federal agency are punishable under 18 U.S.C. § 1001.`,
  "Date: [day, month, year]\nSignature: [your full legal name]",
);

/** Федеральная торговая комиссия США: площадка не удалила за 48 часов */
export const ftc = text(
  "I report a violation of section 3 of the Take It Down Act (47 U.S.C. § 223a).",
  "Platform: [name and address]\nContent: [links]\nRemoval request sent: [date, time, how]\nReply: [quote or “none”]",
  "Intimate images of me were published on this platform without my consent. I sent a valid removal request. 48 hours have passed and the content is still online.\n[If there is no way to send a request:] The platform has no working process for removal requests.",
  "I ask the Commission to investigate the platform and apply civil penalties.",
  OATH,
  SIGN,
);

/** Полиции не говорим, что человек снимает порно: ни платной страницы, ни подписчиков, ни авторства */
const POLICE_STORY: Record<Kind, string> = {
  ...STORY,
  leak: `An unknown person published my private intimate recordings without my consent and takes money for access.

Where: [links, one per line]
When I found out: [date]
Price: [amount]`,
};

/** Полиция любой страны */
export const police = (kind: Kind) => text(
  "To: [police station, city, country]\nFrom: [full name, date of birth, address, phone]",
  "REPORT OF A CRIME",
  POLICE_STORY[kind],
  SUSPECT,
  "This is a crime under [law and article of your country, see the list below].",
  "I ask you to:\n1. Register this report and give me its number.\n2. Open a criminal case and identify the offender.\n3. Request data from the platforms, banks and exchanges named here, and freeze the money.\n4. If the offenders are abroad or act as a group, involve INTERPOL and, in the EU, Europol.\n5. Recognise me as the victim and inform me of your decision in writing.",
  "Attached: screenshots, list of links, messages.",
  "I have been warned of criminal liability for a knowingly false report. The facts stated here are true.",
  "Date: [day, month, year]\nSignature: [your full legal name]",
);

/** Ситуации, за которыми обычно стоят организованные группы */
export type Gang = Exclude<Kind, "doxxing">;
const GANG: Record<Gang, { did: string; fr: string; law: string; loi: string }> = {
  leak: {
    did: "publish intimate recordings of me without my consent and sell access",
    fr: "diffusent des enregistrements intimes de moi sans mon accord et vendent l’accès",
    law: "47 U.S.C. § 223(h); 18 U.S.C. § 371",
    loi: "diffusion de contenus à caractère sexuel sans accord (art. 226-2-1 du Code pénal)",
  },
  deepfake: {
    did: "make and publish sexual deepfakes of me without my consent",
    fr: "créent et diffusent des hypertrucages sexuels de moi sans mon accord",
    law: "47 U.S.C. § 223(h); 18 U.S.C. § 371",
    loi: "diffusion d’hypertrucages à caractère sexuel sans accord (art. 226-8-1 du Code pénal)",
  },
  threat: {
    did: "demand money from me and threaten to publish my private information",
    fr: "me réclament de l’argent et menacent de publier des informations sur ma vie privée",
    law: "18 U.S.C. §§ 371, 875(d)",
    loi: "chantage (art. 312-10 du Code pénal)",
  },
};

/** HSI, расследования транснациональной преступности. В форме помещается 1000 знаков, поэтому без длинной присяги */
export const hsi = (kind: Gang) => text(
  `I report a suspected transnational criminal group. As I understand it, several people ${GANG[kind].did}.`,
  "Signs of a group: [several people, many channels, same payment details, other victims]\nCountries: [list]\nLinks and usernames: [list]\nMoney: [cards, accounts, wallets]\nUS links, if you know any: [US buyers or victims, platform, host, bank or exchange]",
  `Possible crimes: ${GANG[kind].law}.`,
  "Please investigate the group and preserve the records. I know that false statements are punishable (18 U.S.C. § 1001).",
);

/** FinCEN, финансовая разведка США. Связь с США указывать не обязательно: решать, что проверять, будет сама служба */
export const fincen = (kind: Gang) => text(
  "Whistleblower tip: criminal proceeds and suspected money laundering",
  `As I understand it, an organized group earns and moves criminal proceeds. Its members ${GANG[kind].did}.`,
  "How they take money: [banks, cards, payment services, exchanges]\nUS links, if you know any: [US buyers or victims, bank, card network, exchange, platform or service]",
  "Links and usernames: [list]\nAccounts or wallets: [what you know]\nWhat happened: [tell it in your own words, the more the better]",
  "This may involve money laundering (18 U.S.C. § 1956) and violations of the Bank Secrecy Act, including the duty to run an effective anti-money-laundering program and report suspicious activity (31 U.S.C. § 5318(g), (h)).",
  "Please trace the money, check the companies that handle it and share this tip with the Department of Justice.",
  "Evidence I have: [screenshots, messages]",
  OATH,
  SIGN,
);

/** PHAROS, полиция Франции. Сообщения о контенте из-за границы передаёт в Интерпол: service-public.gouv.fr, F31979 */
export const pharos = (kind: Gang) => text(
  `Je signale un groupe criminel organisé présumé. À ma connaissance, plusieurs personnes ${GANG[kind].fr}.`,
  "Liens : [un par ligne]\nDate et heure de constatation : [date, heure]\nPseudos et identifiants : [liste]\nPaiement : [carte, compte, portefeuille crypto]\nPays concernés : [liste]\nIndices d’un groupe : [plusieurs personnes, nombreux canaux, mêmes comptes, autres victimes]",
  `Infractions possibles : ${GANG[kind].loi}, blanchiment (art. 324-1), association de malfaiteurs (art. 450-1).`,
  "Je demande le retrait des contenus, la conservation des données et la transmission du signalement à INTERPOL et aux autorités des pays concernés.",
  "Je fais ce signalement de bonne foi et je sais qu’une dénonciation mensongère est punie par la loi.",
);

/** Google: удалить из поиска */
export const google = text(
  "These search results lead to intimate content showing me, published without my consent. I am the person shown.",
  "Remove from search: [page addresses, one per line]\nSearch queries: [your name or stage name]",
  `Publishing it is a crime (47 U.S.C. § 223(h)). Please remove the pages and identical copies from search and block explicit results for these queries.`,
  OATH,
  SIGN,
);
export const googleCopyright = text(
  "These pages contain stolen copies of my recordings.",
  "Infringing pages: [addresses, one per line]\nOriginal: [link or title]",
  OWNER,
  "Date: [day, month, year]\nSignature: [name or stage name]\nEmail: [your email]",
);

/** Юристам. Без имён и подробностей: до договора письмо не защищено адвокатской тайной */
export const lawyers = (kind: Kind) => text(
  `I need legal help. ${kind === "deepfake" ? "A sexual deepfake of me was" : "Intimate recordings of me were"} published without my consent.`,
  "Where it is published: [name of the site]\nSince: [date]\nMy country: [country]\nDo I know who did it: [yes or no]\nReported to the platform: [date, result]\nReported to the police or FBI: [date, number]",
  "I want the content removed and the offender held liable. Please tell me if you can take the case and how to send the evidence safely.",
  "Name you can use: [a pseudonym is fine]\nEmail: [your email]",
);

export const appeal = `Subject: Appeal, account [username]

Hello,

You suspended my account [username] on [date]. Please restore it or tell me which rule I broke, with which post, and whether a person made the decision.

My explanation: [one or two sentences]

[If you are in the EU, add:] This is a complaint under Article 20 of the Digital Services Act. Please also send the statement of reasons required by Article 17.

${OATH}

Date: [day, month, year]
Signature: [your name]
Email linked to the account: [your email]`;

export const payout = `Subject: Payout request, account [username]

Hello,

You suspended my account [username] on [date]. Please pay out my balance: [amount and currency].

If you are holding the money, tell me the amount, the clause of your terms you rely on and the payment date.

${OATH}

Date: [day, month, year]
Signature: [your name]
Email linked to the account: [your email]`;

export const ngo = `Subject: LGBTQ+ person at risk, request for help

Hello,

I am LGBTQ+, over 18, in [country]. I need help because [I am being blackmailed / my identity was exposed / I am being threatened].

What happened: [two or three sentences]
What I need: [safe place, lawyer, digital security, help with leaving the country]
Is it urgent: [yes or no]

Please reply only to this address and do not contact my family, employer or local authorities.

Name you can use: [a pseudonym is fine]`;
