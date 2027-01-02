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
  // § 223(h) не действует, если человек сам показал запись в публичной или коммерческой обстановке: 47 U.S.C. § 223(h)(2)(A). Поэтому ссылка на неё условная
  leak: "Selling pirated copies for profit is a crime (17 U.S.C. § 506, 18 U.S.C. § 2319).\n[Keep if the recording was private or shown only to a limited audience:] Publishing it without consent is a crime too (47 U.S.C. § 223(h)).",
  deepfake: "Publishing intimate deepfakes without consent is a crime (47 U.S.C. § 223(h)).",
  threat: "Blackmail is a crime (18 U.S.C. § 875(d)). Threatening to publish intimate recordings is a crime too (47 U.S.C. § 223(h)).",
  doxxing: "[If intimate material was published:] This is a crime under 47 U.S.C. § 223(h).\n[If money is demanded:] This is a crime under 18 U.S.C. § 875(d).",
};
// Платёжным системам, банкам и биржам пишем о порно без согласия, а не о пиратстве: авторство доказывать не нужно
const NO_CONSENT: Record<Kind, string> = { ...CRIME, leak: "I did not consent to the publication or sale of these recordings there.\n[Keep if the recording was private or shown only to a limited audience:] Publishing them is a crime (47 U.S.C. § 223(h))." };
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

// Автор не обязан объяснять, для чего снимал и откуда украли. Первая фраза верна для любой записи. Вторую оставляют, только если это правда: часть писем подписывают под присягой
const CONSENT = `Whatever the recording was made for and wherever it was taken from, I did not consent to its publication here.
[Keep only if it is true:] I do not remember what this recording was made for. As far as I recall, it is private.`;

const text = (...parts: string[]) => parts.join("\n\n");

/** Почему адресат обязан подчиниться */
const US = (name: string) => `${name} operates in the United States and is subject to US law.`;
export const DUTY = {
  mastercard: `${US("Mastercard")} Your BRAM program prohibits any illegal transaction on your network and requires the acquirer to investigate. Your standards for adult content merchants require documented consent of every person shown. I gave none.`,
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
export const infrastructure = (to: string, kind: Kind, customer = "domain, bot or account") => text(
  "Subject: Report of a crime: illegal pornography on your service",
  `To: ${to}`,
  `I report a crime. Your customer uses your service to distribute ${WHAT[kind]}. I am the person shown.`,
  `Customer: [${customer}]\nLinks: [one per line]${kind === "leak" ? "\nOriginal: [link or title]" : ""}`,
  CRIME[kind],
  "Under the Take It Down Act, platforms must remove such content within 48 hours.",
  `From this letter you know about this customer. Serving them further ${LAUNDERING(kind)}. Illegal content breaks your terms as well.`,
  "I demand that you suspend the customer, remove the content, keep all records for the police and confirm by reply. Do not share my details with the customer.",
  "I believe in good faith that the content was published without my consent.",
  ...(kind === "leak" ? [OWNER] : []),
  OATH,
  SIGN,
);

// Строгая жалоба по шести пунктам 17 U.S.C. § 512(c)(3)(A). Только авторское право: об интиме без согласия есть отдельное письмо.
// Закрытые каналы Telegram по авторским жалобам не рассматривает: telegram.org/faq, сверено 02.01.2027.
const TELEGRAM = {
  target: "[@username of the channel, group or bot]",
  to: "Telegram, dmca@telegram.org",
  material: `Public channel, group or bot: [https://t.me/username]
Posts with copies: [https://t.me/username/123, one per line]
[For a bot:] Where the copies appear: [command or button, attach a screenshot]`,
  more: "",
};
const dmca = (who: string, contact: string, statement: string, sign: string, { target, to, material, more } = TELEGRAM) => text(
  `Subject: DMCA takedown notice, 17 U.S.C. § 512(c)(3): ${target}`,
  `To: ${to}`,
  `${who} This is a notice of claimed infringement under 17 U.S.C. § 512(c)(3)(A).`,
  `1. COPYRIGHTED WORKS
[Video or photo set: title or short description, length, date of first publication]
Published by the author at: [link to the channel or page]
Attached: [screenshot of the original post with its date]
[If there are many works:] This is a representative list.`,
  `2. INFRINGING MATERIAL
${material}`,
  `3. REQUEST
Please remove the material listed above or disable access to it, and confirm by reply.
[If this account was reported before:] This is a repeat infringer, reported on [dates]. Please terminate the account (17 U.S.C. § 512(i)).${more}`,
  contact,
  `5. STATEMENTS
I have a good faith belief that the use of the material described above is not authorized by the copyright owner, its agent, or the law.
The information in this notice is accurate. Under penalty of perjury, ${statement}`,
  sign,
);

/** От автора. Псевдоним назван псевдонимом, контакт — почта: телефон и адрес в § 512(c)(3)(A)(iv) даны как примеры */
const AUTHOR = [
  "I am the author and copyright owner of the works listed below. I publish them under my professional name.",
  `4. CONTACT
Email: [separate email without your legal name]
I can be reached at this address, as 17 U.S.C. § 512(c)(3)(A)(iv) requires. I use a professional pseudonym for my safety. Please do not share my contact details with the reported user. If you need anything else to process this notice, write to this address.`,
  "I am the owner of the exclusive rights that are allegedly infringed.",
  `Electronic signature: /s/ [stage name]
[stage name], professional pseudonym of the author
Date: [day, month, year]`,
] as const;
export const telegramDmca = dmca(...AUTHOR);

/** Сайту и его хостингу. again — второе письмо через 48 часов */
export const takedown = (to: string, again = false) => dmca(...AUTHOR, {
  target: `[name of the website]${again ? ", SECOND NOTICE" : ""}`,
  to,
  material: "Website: [address]\nPages and files with copies: [direct links, one per line]",
  more: again
    ? "\nI sent the first notice on [date] and the material is still online. A service that does not act expeditiously after such a notice loses the protection of 17 U.S.C. § 512(c). If the material stays online for another 48 hours, I will report the website to its host, registrar, search engines and payment providers."
    : "",
});


export const telegramDmcaAgent = dmca(
  "I am authorized to act on behalf of the copyright owner of the works listed below, an author who publishes as [stage name].",
  `4. CONTACT
Agent: [name of the lawyer, company or organization]
Address: [agent’s address]
Phone: [agent’s phone]
Email: [agent’s email]
For safety reasons the author’s legal name is withheld. Please send all correspondence to the agent.`,
  "I am authorized to act on behalf of the owner of the exclusive rights that are allegedly infringed.",
  `Electronic signature: /s/ [name of the person signing for the agent]
Date: [day, month, year]`,
);

/** Остаётся у агента и к жалобе не прикладывается */
export const agentAuthorization = text(
  "AUTHORIZATION TO SEND COPYRIGHT NOTICES",
  "I, [your legal name], publishing as [stage name], own the copyright in the works listed below.",
  "Works: [titles, or “all works published at” and the link]",
  "I authorize [name of the agent] to send notices of claimed infringement under 17 U.S.C. § 512(c)(3) on my behalf, to sign them and to receive the replies.",
  "The agent must keep my legal name and contact details confidential and may disclose them only with my written consent or if the law requires it.",
  "This authorization is valid until [date] and I can withdraw it at any time in writing.",
  "Date: [day, month, year]\nSignature: [your signature]",
);

/** Площадке: интимное без согласия, 48 часов по Take It Down Act */
export const intimate = (to: string, kind: Kind) => text(
  "Subject: Take It Down Act request: remove within 48 hours",
  `To: ${to}`,
  kind === "deepfake"
    ? "Your service hosts a sexual deepfake of me. I am the person shown. I did not consent to it being made or published."
    : "Your service hosts intimate recordings of me. I am the person shown. I did not consent to their publication here.",
  ...(kind === "deepfake" ? [] : [CONSENT]),
  "Remove: [direct links, one per line]\nWhat is shown: [one sentence, how to recognise me]",
  `${kind === "deepfake" ? "Publishing this is a crime (47 U.S.C. § 223(h)). " : ""}Under section 3 of the Take It Down Act (47 U.S.C. § 223a) you must remove it and all known identical copies within 48 hours of this request. The Federal Trade Commission enforces this duty.`,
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
  ...(kind === "leak" ? [CONSENT] : []),
  "Links: [one per line]\nFirst seen: [date]\nReported to the platform: [date, reply or “no reply”]",
  kind === "doxxing"
    ? "This violates my right to private life and data protection law (GDPR, Articles 6 and 9)."
    : "This is a crime in most countries, including France (Code pénal, art. 226-2-1 and 226-8-1). EU Directive 2024/1385, Article 5, requires every member state to punish it.",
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
    leak: "17 U.S.C. § 506 and 18 U.S.C. § 2319, criminal copyright infringement; 18 U.S.C. § 1956, laundering of the proceeds; [keep if the recording was private or shown only to a limited audience:] 47 U.S.C. § 223(h), publication of intimate images without consent",
    deepfake: "47 U.S.C. § 223(h), publication of an intimate digital forgery without consent",
    threat: "18 U.S.C. § 875(d), extortion by threat to reputation; 47 U.S.C. § 223(h), threat to publish intimate images; 18 U.S.C. § 1956, laundering of the proceeds",
    doxxing: "47 U.S.C. § 223(h), publication of intimate images without consent, if they were published; 18 U.S.C. § 875(d), extortion, if money is demanded; 18 U.S.C. § 2261A(2), cyberstalking, if the conduct is repeated and causes fear or serious distress",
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
  "[For a real recording:] " + CONSENT,
  "I ask the Commission to investigate the platform and apply civil penalties.",
  OATH,
  SIGN,
);

/** Полиции не говорим, что человек снимает порно: ни платной страницы, ни подписчиков, ни авторства */
const POLICE_STORY: Record<Kind, string> = {
  ...STORY,
  leak: `An unknown person published my intimate recordings without my consent and takes money for access.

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
    law: "17 U.S.C. § 506; 18 U.S.C. §§ 371, 2319",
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
  "[For a real recording:] " + CONSENT,
  "Remove from search: [page addresses, one per line]\nSearch queries: [your name or stage name]",
  `[Keep for a deepfake or a private recording:] Publishing it is a crime (47 U.S.C. § 223(h)).\nPlease remove the pages and identical copies from search and block explicit results for these queries.`,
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
  ...(kind === "deepfake" ? [] : [CONSENT]),
  "Where it is published: [name of the site]\nSince: [date]\nMy country: [country]\nDo I know who did it: [yes or no]\nReported to the platform: [date, result]\nReported to the police or FBI: [date, number]",
  "I want the content removed and the offender held liable. Please tell me if you can take the case and how to send the evidence safely.",
  "Name you can use: [a pseudonym is fine]\nEmail: [your email]",
);

// Площадка отказала, нарушитель известен, пора в суд. Законы и адреса сверены 01.01.2027.
const ILLEGAL: Record<Kind, string> = {
  leak: "intimate recordings of me, published without my consent",
  deepfake: "a sexual deepfake of me, published without my consent",
  threat: "threats to publish my intimate recordings",
  doxxing: "my personal data, published without my consent to harm me",
};
const NOTICE = "Platform: [name, company, country]\nLinks: [one per line]\nI reported it on: [date, how]\nReply: [quote, or “none”]";
const FACTS = "The facts stated here are true. Copies of my notice and the replies are attached.";

/** Координатор цифровых услуг ЕС: площадка не удаляет незаконное */
export const ignored = (kind: Kind) => text(
  "Subject: Complaint under Article 53 of the Digital Services Act: illegal content is not removed",
  "To: Digital Services Coordinator of [your country]",
  `I complain about an online platform that keeps illegal content online after my notice. It is ${ILLEGAL[kind]}.`,
  NOTICE,
  "Breaches of Regulation (EU) 2022/2065 [keep what applies]:\nArticle 16: no easy way to report illegal content, or no timely, careful and objective decision on my notice.\nArticle 17: no clear reasons for the decision.\nArticle 20: no working complaint procedure.\nUnder Article 6 a hosting service that knows about illegal content and does not remove it quickly loses its protection from liability.",
  "I ask you to examine the complaint, pass it to the coordinator of the country where the platform or its representative is established, and inform me of the progress. [For Telegram:] Its representative is in Belgium, so the competent authority is BIPT.",
  FACTS,
  SIGN,
);

/** Независимый орган, ст. 21 DSA: спор о жалобе на контент */
export const dispute = (to: string, kind: Kind) => text(
  `To: ${to}`,
  "I request dispute settlement under Article 21 of the Digital Services Act. The platform refused to remove illegal content that I reported.",
  `What it is: ${ILLEGAL[kind]}.`,
  NOTICE,
  "The decision is wrong because: [I did not consent / the platform did not explain its decision / the facts are wrong].",
  "Please find that the content is illegal or breaks the platform’s own terms and must be removed together with its copies.",
  FACTS,
  SIGN,
);

/** Ofcom и eSafety */
export const regulator = (to: string, law: string, kind: Kind) => text(
  `To: ${to}`,
  `I report an online service that does not remove ${ILLEGAL[kind]}.`,
  NOTICE,
  law,
  "Please check the service, require it to remove the content and tell me the result.",
  FACTS,
  SIGN,
);

/** Повестка по 17 U.S.C. § 512(h): назвать того, кто выложил копию. Выдаёт секретарь суда, иск не нужен */
export const subpoena = text(
  "To: Clerk of the United States District Court for the [district where the service is located]",
  "REQUEST FOR A SUBPOENA TO IDENTIFY AN ALLEGED INFRINGER\n17 U.S.C. § 512(h)",
  "I own the copyright in the recordings listed in the attached notice. I request a subpoena to [service provider, address] for information sufficient to identify the person who posted the copies at: [links, one per line].",
  "Attached:\n1. A copy of my notice under 17 U.S.C. § 512(c)(3)(A), sent on [date].\n2. The proposed subpoena.",
  "DECLARATION",
  "The purpose of this subpoena is to obtain the identity of an alleged infringer. The information will only be used to protect rights under Title 17 of the United States Code.",
  "I declare under penalty of perjury under the laws of the United States of America (28 U.S.C. § 1746) that the foregoing is true and correct.",
  "Date: [day, month, year]\nSignature: [your full legal name]\nAddress, phone and email: [contact details]",
  "WHAT THE PROPOSED SUBPOENA MUST ASK FOR",
  "Name, postal address, email, phone number, payment details, IP addresses and login dates of the user who posted the material at the links above.",
);

const HARM: Record<Kind, string> = {
  leak: "You published and sold my intimate recordings without my consent. This infringes my copyright, my right to my image and my private life.",
  deepfake: "You made or published a sexual deepfake of me without my consent. This infringes my right to my image and my private life.",
  threat: "You threatened to publish my intimate recordings. This infringes my private life.",
  doxxing: "You published my personal data without my consent to harm me. This infringes my private life and data protection law.",
};

/** Претензия нарушителю или сайту */
export const demand = (kind: Kind) => text(
  "Subject: Letter before action",
  "To: [name of the offender or company, address or email]",
  `${HARM[kind]} I will bring a claim against you unless you settle this within 14 days.`,
  "Links: [one per line]\nPublished since: [date]\nEarlier notices: [dates, replies]",
  "Law: [articles of the country where the claim will be filed].",
  `I demand that you:\n1. Delete everything and all copies, and do not publish it again.\n2. Tell me in writing who gave it to you and who received it.\n${kind === "leak" ? "3. Hand over the records of sales and pay the money you earned.\n4. Pay compensation: [amount and currency].\n5." : "3. Pay compensation: [amount and currency].\n4."} Keep all records: they are evidence.`,
  "Evidence has been saved. Complaints have been sent to: [police, platforms, regulators, report numbers].",
  "Date: [day, month, year]\nSignature: [your name or your lawyer’s name]",
);

/** Основа иска: её дополнит юрист */
export const action = (kind: Kind) => text(
  "Claimant: [your name and address]\nDefendant: [name and address, or “person unknown” if the court allows it]\nValue of the claim: [amount and currency]",
  `1. The claimant is the person ${kind === "doxxing" ? "whose data was published" : "shown"}${kind === "leak" ? " and the author of the recordings" : ""}.\n2. On [date] the defendant published at [links] ${ILLEGAL[kind].replace(/\bof me\b/, "of the claimant").replace(/\bmy\b/g, "the claimant’s").replace(/\bme\b/g, "the claimant")}.\n3. The claimant gave no permission.\n4. The claimant demanded removal on [date]. The defendant [did not reply / refused].\n5. Harm: [lost income, treatment, moving, distress].`,
  "Law: [articles on privacy, image, personal data and copyright in the country of the court].",
  `The claimant asks the court to:\n1. Order urgent removal until the judgment.\n2. Prohibit further publication.\n3. Order the platform, host and payment services to disclose the defendant’s details.\n4. Award ${kind === "leak" ? "the pirate’s profit, " : ""}compensation, interest and costs.\n5. Hide the claimant’s name and hear the case in private.`,
  "Evidence:\n1. Certified copies of the pages.\n2. Notices and replies.\n3. Police report number.\n4. Medical notes, receipts, proof of lost income.",
  "Date: [day, month, year]\nSignature: [your name]",
);

/** Банку: вернуть деньги, которые уже отправили шантажисту */
export const recall = text(
  "Subject: URGENT: fraud, recall my payment",
  "To: [bank or payment service], fraud department",
  "I was made to send this payment by blackmail. I ask you to act today.",
  "Payment: [date, time, amount, currency, reference]\nFrom: [last four digits of my card or account]\nTo: [name, card, IBAN, account or wallet]\nPolice report: [number, or “not filed yet”]",
  "I ask you to:\n1. Stop the payment if it has not gone through.\n2. Recall it or open a chargeback or fraud claim, and contact the recipient’s bank to freeze the money.\n3. Block further payments to this recipient.\n4. Give me the case number.\n5. Reply in writing. If you refuse, name the reason and the way to appeal.",
  "I have the messages with the threats and will send them on request.",
  SIGN,
);

/** Сервису, который делает подделки, магазину приложений и хостингу */
export const generator = text(
  "Subject: Service that makes sexual deepfakes of real people",
  "To: [app store, host, registrar or payment service]",
  "Your customer runs a service that undresses real people in photos or puts their faces into pornography without consent. It was used against me.",
  "Service: [name, app page or address]\nDeepfake made with it: [link or description]\nHow I know: [watermark, caption, advertising]",
  "Publishing such images is a crime (47 U.S.C. § 223(h)). Your own rules prohibit sexual content made without consent.",
  "I ask you to remove the service, stop serving its owner, keep the records for the police and confirm by reply.",
  "I believe in good faith that the facts stated here are true.",
  SIGN,
);

/** Google: личные данные в поиске */
export const googleDoxxing = text(
  "These search results show my personal data, published to harm me.",
  "Pages: [addresses, one per line]\nWhat is published: [home address, phone, email, ID, photo]\nSearch queries: [your name, nickname]",
  "Threats or calls to harass me on the page: [quote, or “none”]",
  "Please remove these pages from search. Screenshots are attached.",
  SIGN,
);

/** Сайту или брокеру данных: стереть данные */
export const erasure = text(
  "Subject: Erase my personal data",
  "To: [website, company or data broker]",
  "You publish or store my personal data without my consent: [name, address, phone, workplace, photo].",
  "Pages: [links, one per line]",
  "I object to this and demand erasure under [GDPR or UK GDPR, Articles 17 and 21 / the data protection law of my country].\n[If the data reveals your sex life or orientation:] This is special category data under Article 9. You have no legal basis to publish it.",
  "I demand that you:\n1. Erase the data and the copies.\n2. Tell me where you got it and who received it (Articles 14 and 15).\n3. Tell the recipients about the erasure (Article 19).\n4. Reply within one month (Article 12).",
  "If you refuse, I will complain to the data protection authority and go to court.",
  SIGN,
);

/** Органу по защите данных */
export const authority = text(
  "Subject: Complaint about unlawful processing of personal data",
  "To: [data protection authority of your country]",
  "My personal data was published without my consent and harms me.",
  "Who published it: [name, company, country, or “unknown”]\nLinks: [one per line]\nWhat was published: [list]\nErasure requested on: [date]\nReply: [quote, or “none”]",
  "[If you are in the EU or UK:] I complain under Article 77 of the GDPR [UK GDPR]. Breaches: Article 6, no legal basis; Article 9, data on sex life and sexual orientation; Article 17, refusal to erase.\n[In another country:] the data protection law of my country.",
  "I ask you to order erasure, apply a penalty and inform me of the result.",
  FACTS,
  SIGN,
);

// Блокировка аккаунта. Условия площадок, законы и адреса сверены 01.01.2027.
// Регламент 2019/1150 защищает авторов как предпринимателей, директива 2024/2831 — тех, кто предпринимателем не считается (ст. 11(5)).
const BANNED = "Account or channel: [username or link]\nBlocked on: [date]\nReason given: [quote it, or “none”]\nCase number: [number]\nMoney held: [amount and currency, or “none”]";
const LAWFUL = "My content is legal. Everyone in it is an adult and agreed to be filmed and published.";
const EU_LAW = "[If you are in the EU:] Digital Services Act, Regulation (EU) 2022/2065: Article 17 requires a clear and specific statement of reasons, Article 20 a free complaint procedure that is not decided by software alone. Regulation (EU) 2019/1150, Article 4: reasons and 30 days’ notice before an account is closed.";
const UK_LAW = "[If you are in the UK:] Regulation 2019/1150 as retained in UK law, Article 4, enforceable in court under SI 2020/609: reasons and 30 days’ notice. Online Safety Act 2023, section 21: a working complaints procedure. Equality Act 2010, section 29: no discrimination in services.";

/** Кто отвечает и по какому праву. Суды и право взяты из условий площадок */
const PLATFORM = {
  onlyfans: "Your terms promise a statement of reasons and the right to dispute the decision. They are governed by the law of England and Wales, and I am ready to go to court there.",
  mintstars: "Your terms are governed by the law of England and Wales, and I am ready to go to court there.",
  fansly: "You are a Maryland company and subject to US law. Section 5 of the FTC Act (15 U.S.C. § 45) prohibits unfair and deceptive practices, and every contract must be performed in good faith.",
  telegram: "Your guidance for EU users prohibits illegal sexual content: child abuse, bestiality and publication without consent. My channel contains none of this. The same guidance promises the least restrictive measure and the approval of a human moderator for critical restrictions.",
  other: "You must apply your own terms in good faith and without discrimination.",
} as const;

/** Апелляция площадке */
export const appeal = (to: string, platform: keyof typeof PLATFORM) => text(
  "Subject: Appeal against a ban, account [username]",
  `To: ${to}`,
  "You blocked my account. I appeal this decision. The account is my workplace and my income.",
  BANNED,
  `${LAWFUL} [One or two sentences about the reason they gave. List the documents you attach.]`,
  PLATFORM[platform],
  EU_LAW,
  UK_LAW,
  "I demand that you:\n1. Restore the account.\n2. Name the rule, the post and the facts behind the decision.\n3. Have a person review it and tell me whether software made the decision.\n4. Keep my content, messages, subscriber list and payment records.\n5. Reply within 14 days.",
  "If you refuse, I will complain to the regulators and go to court.",
  SIGN,
);

export const payout = text(
  "Subject: Payout request, account [username]",
  "You blocked my account on [date] and hold money I earned: [amount and currency].",
  "This money is payment for content that subscribers have already received. Closing an account does not cancel your debt to me.",
  "I demand that you:\n1. Pay the full balance within 14 days to [payout method on file].\n2. Send a statement of all earnings, fees, refunds and deductions.\n3. If you hold any part, name the amount, the clause of your terms, the facts and the payment date.",
  "If you do not pay, I will claim the debt, interest and costs in court.",
  SIGN,
);

/** Запрос своих данных. GDPR, ст. 15 и 22: ответ за месяц */
export const access = text(
  "Subject: Data access request, account [username]",
  "I request my personal data under Article 15 of the GDPR [in the UK: UK GDPR].",
  "Please send me:\n1. The full record of the decision to block my account: reasons, reports, internal notes, labels and risk scores.\n2. Whether software took part in the decision, by what logic, and the name of the company that supplied it.\n3. Who received data about me, including banks, card networks and other platforms.\n4. My content, messages, earnings and payouts in a machine-readable file (Article 20).",
  "If software alone made the decision, I contest it and ask for human review under Article 22(3) [in the UK: the equivalent safeguards of UK data protection law].",
  "The time limit is one month (Article 12(3)). Do not delete my data while this request and my dispute are open.",
  SIGN,
);

const COMPLAINT = "Platform: [name, company, country]";
const DONE = "What I did: I appealed on [date]. The platform [did not reply / refused, quote the reply].";
const TRUE = "The facts stated here are true. Copies of the notice, my appeal and the replies are attached.";

/** Координатор цифровых услуг страны ЕС, ст. 53 DSA */
export const coordinator = text(
  "Subject: Complaint under Article 53 of the Digital Services Act",
  "To: Digital Services Coordinator of [your country]",
  "I complain about an online platform that blocked me and broke its duties under Regulation (EU) 2022/2065.",
  `${COMPLAINT}\n${BANNED}`,
  LAWFUL,
  DONE,
  "Breaches [keep what applies]:\nArticle 14(4): the rules were applied without care, objectivity and regard for freedom of expression.\nArticle 17: no clear and specific statement of reasons.\nArticle 20: no working complaint procedure, or software alone decided.\nArticle 21: the platform refuses to take part in dispute settlement.",
  "I ask you to examine the complaint, pass it to the coordinator of the country where the platform or its representative is established, and inform me of the progress. [For Telegram:] Its representative is in Belgium, so the competent authority is BIPT.",
  TRUE,
  SIGN,
);

/** Независимый орган по ст. 21 DSA */
export const settlement = (to: string) => text(
  `To: ${to}`,
  "I request dispute settlement under Article 21 of the Digital Services Act.",
  `${COMPLAINT}\n${BANNED}`,
  LAWFUL,
  DONE,
  "The decision is wrong because: [the rule does not prohibit my content / no reason was given / the facts are wrong].",
  "Please find that the decision breaks the platform’s own terms and Articles 14 and 17 of the Act, and that the account must be restored.",
  TRUE,
  SIGN,
);

export const ofcom = text(
  "I report a platform whose complaints procedure does not work for blocked users.",
  `${COMPLAINT}\n${BANNED}`,
  LAWFUL,
  DONE,
  "Under section 21 of the Online Safety Act 2023 the service must run a complaints procedure that is easy to use and leads to appropriate action, including for users it has suspended or banned. Under section 22 it must have particular regard to freedom of expression.",
  "Please check how this service handles appeals by adult creators and use my case as evidence.",
  TRUE,
);

export const cma = text(
  "Subject: Unfair practices of an online platform towards creators",
  "To: Competition and Markets Authority",
  "I report a platform that closes the accounts of creators who earn through it and holds their money.",
  `${COMPLAINT}\n${BANNED}`,
  DONE,
  "Concerns:\n1. Accounts are closed without reasons or notice (Article 4 of Regulation 2019/1150 as retained in UK law).\n2. The terms let the platform keep earned money at its own discretion.\n3. Subscribers lose access to content they have paid for.\n4. Creators have few other platforms to go to.",
  "Please review the terms and practices of this platform and the market for adult creator platforms.",
  TRUE,
  SIGN,
);

/** FTC и генеральные прокуроры штатов */
export const consumer = (to: string) => text(
  `To: ${to}`,
  "I report an unfair and deceptive business practice. The company took a share of my sales, then blocked my account and [keeps my money / gives no reason].",
  `Company: [name and address]\n${BANNED}`,
  LAWFUL,
  DONE,
  "Why it is unfair or deceptive:\n1. The company promised creators an account, payouts and support, and did not keep the promise.\n2. It gives no clear reason and no real appeal.\n3. It keeps money for content already delivered.\n4. Subscribers lose what they paid for.",
  "This breaks section 5 of the FTC Act (15 U.S.C. § 45) and state law on unfair and deceptive practices. Please investigate the company, obtain a written answer from it and help me recover the money.",
  TRUE,
  SIGN,
);

export const equality = text(
  "Subject: Discrimination by an online platform",
  "To: [equality body of your country]",
  "I ask for help with discrimination. A platform refused to serve me because of [my sexual orientation / my gender / my lawful work in adult content].",
  `${COMPLAINT}\n${BANNED}`,
  "Signs of discrimination: [similar straight accounts are still online / the same rule is not applied to others / the wording of the notice]. Links or screenshots: [list].",
  DONE,
  "[In the UK:] Equality Act 2010, sections 13, 19 and 29. [In other countries:] the national law on equal treatment in services.",
  "Please tell me my rights, contact the platform, and give me your written opinion, which I will submit to the court.",
  TRUE,
  SIGN,
);

/** Трудовые органы: работа через цифровые платформы */
export const labour = text(
  "Subject: Platform worker’s account deactivated without reasons",
  "To: [labour inspectorate or labour ministry of your country]",
  "I work through a digital platform. It sets the rules and its fee, controls access to clients, takes payments and pays me. It deactivated my account and cut off my income.",
  `${COMPLAINT}\n${BANNED}`,
  DONE,
  "Standards on deactivation:\nILO Decent Work in the Platform Economy Convention, 2026 (No. 193): Article 15 on a written explanation and review with human involvement, Article 17 against deactivation on discriminatory or otherwise unlawful grounds.\n[If you are in the EU and not registered as a business:] Directive (EU) 2024/2831, Articles 10 and 11: a person must decide, the reasons must be given in writing, a request for review must be answered within two weeks.",
  "Please establish my status, check the platform and give me your written opinion on whether the deactivation is lawful.",
  TRUE,
  SIGN,
);

/** Специальные процедуры ООН: эксперты пишут и правительствам, и компаниям */
export const un = text(
  "To: Special Rapporteur on freedom of opinion and expression; Independent Expert on protection against violence and discrimination based on sexual orientation and gender identity; Working Group on business and human rights",
  "I report a violation of human rights by a company. It blocked my account for lawful adult content and cut off my income.",
  `${COMPLAINT}\n${BANNED}`,
  LAWFUL,
  DONE,
  "Complaints to state bodies: [body, date, reply]",
  "Rights affected:\nFreedom of expression: International Covenant on Civil and Political Rights, Article 19.\nNon-discrimination: the same Covenant, Articles 2 and 26.\nRight to work: International Covenant on Economic, Social and Cultural Rights, Article 6.\nThe company’s duty to respect rights and provide remedy: UN Guiding Principles on Business and Human Rights, Principles 11, 22 and 29.",
  "Please write to the company and to the government of [country of the company], ask for an explanation and call for remedy.",
  "My name may be disclosed to the company and the government: [yes or no].",
);

/** НКО и профсоюзам: заключение и участие в деле */
export const ally = text(
  "Subject: Adult creator blocked by a platform, request for support",
  "Hello,",
  "I am an adult content creator in [country]. A platform blocked my account and cut off my income. I am preparing complaints to the regulators and a court case.",
  `${COMPLAINT}\n${BANNED}`,
  LAWFUL,
  "Complaints filed so far: [body, date, reply]",
  "I ask you to:\n1. Write to the platform in support of my appeal.\n2. Give me a written opinion on how such bans affect the rights of creators. I will submit it to the court.\n3. Recommend a lawyer.\n4. Join the case or bring your own. [For non-profits registered in the EU:] Article 14 of Regulation (EU) 2019/1150 lets non-profit organisations that represent business users sue a platform in their own name.",
  "Name you can use: [a pseudonym is fine]\nEmail: [your email]",
);

/** Досудебная претензия */
export const claim = text(
  "Subject: Letter before action, account [username]",
  "To: [company and registered address], legal department",
  "I will bring a claim against you unless you settle this dispute within 14 days.",
  BANNED,
  "Facts: I have used your platform since [date] and followed its terms. You blocked the account [without reasons / for a reason that is not true]. I appealed on [date]. You [did not reply / refused].",
  "Grounds:\n1. Breach of contract: the account was closed contrary to your own terms.\n2. Debt: you hold money I earned.\n3. Breach of the law: [Regulation (EU) 2019/1150, Article 4 / Regulation (EU) 2022/2065, Articles 14, 17 and 20 / Equality Act 2010, section 29 / 15 U.S.C. § 45 and state law].",
  "I demand that you:\n1. Restore the account.\n2. Pay [amount and currency] with interest.\n3. Compensate lost income: [average monthly income × months].\n4. Keep all records about my account.",
  "I am ready for mediation if you propose a date within these 14 days. Complaints have been sent to: [list of bodies].",
  SIGN,
);

/** Основа иска: её дополнит юрист */
export const suit = text(
  "Claimant: [your name and address]\nDefendant: [company and registered address]\nValue of the claim: [amount and currency]",
  "1. The defendant runs the platform [name]. The claimant earned money on it under a contract made on [date].\n2. On [date] the defendant blocked the account [username]. Reason given: [quote, or “none”].\n3. The claimant’s content is legal and follows the defendant’s terms.\n4. The defendant gave no [clear reasons / 30 days’ notice / real appeal].\n5. The defendant holds [amount and currency] earned by the claimant.\n6. The claimant loses about [amount] a month.",
  "The defendant broke the contract and [Regulation (EU) 2019/1150, Article 4 / Regulation (EU) 2022/2065, Articles 14, 17 and 20 / Equality Act 2010, section 29 / state law].",
  "The claimant asks the court to:\n1. Declare the ban unlawful.\n2. Order the defendant to restore the account.\n3. Order payment of the balance, lost income, interest and costs.",
  "Evidence:\n1. Terms on the date of the contract and on the date of the ban.\n2. Ban notice, appeal and replies.\n3. Payout history and bank statements.\n4. Replies from regulators: [list].\n5. Opinions of human rights organisations: [list].",
  "Date: [day, month, year]\nSignature: [your name]",
);

export const ngo = `Subject: LGBTQ+ person at risk, request for help

Hello,

I am LGBTQ+, over 18, in [country]. I need help because [I am being blackmailed / my identity was exposed / I am being threatened].

What happened: [two or three sentences]
What I need: [safe place, lawyer, digital security, help with leaving the country]
Is it urgent: [yes or no]

Please reply only to this address and do not contact my family, employer or local authorities.

Name you can use: [a pseudonym is fine]`;
