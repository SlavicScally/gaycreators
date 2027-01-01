import Link from "next/link";
import { casePath, SCAM_PATH } from "@/lib/cases";
import { EVIDENCE, URLS } from "@/lib/help";
import type { Locale } from "@/lib/i18n/locales";
import type { Dict } from "@/lib/i18n/ru";
import Letter, { type LetterId } from "./Letter";

type Text = Dict["guide"];
type LinkId = keyof Text["links"];

const HREF: Record<Exclude<LinkId, "crimes" | "ngo" | "report">, string> = {
  telegram: URLS.telegram,
  telegramDsa: URLS.telegramDsa,
  noToScam: URLS.noToScam,
  dmca: URLS.dmca,
  google: URLS.google,
  googleIntimate: URLS.googleIntimate,
  klgates: URLS.klgates,
  ncii: URLS.ncii,
  ic3: URLS.ic3,
  pdc: URLS.pdc,
  nmhh: URLS.nmhh,
  dsa: URLS.dsa,
  dsaBodies: URLS.dsaBodies,
  paypal: URLS.paypal,
  visa: URLS.visa,
  mastercard: URLS.mastercard,
  tronscan: URLS.tronscan,
  etherscan: URLS.etherscan,
  metasleuth: URLS.metasleuth,
  binance: URLS.binance,
  tether: URLS.tether,
  chainabuse: URLS.chainabuse,
  scamAlert: URLS.scamAlert,
  scamSearch: URLS.scamSearch,
  etherscanFlag: URLS.etherscanFlag,
  icann: URLS.icann,
  cloudflare: URLS.cloudflare,
  rainbow: URLS.rainbow,
  accessNow: URLS.accessNow,
};

// Что приложить к шагам. Порядок ситуаций и шагов тот же, что в словарях, в разделе guide.cases
type Extra = { links?: LinkId[]; letter?: LetterId; evidence?: true };
const PROOF: Extra = { evidence: true };
const HOTLINES: LinkId[] = ["pdc", "nmhh"];
const POLICE: Extra = { links: ["crimes"] };
const FBI: Extra = { links: ["ic3"] };
// Жалоба на скам в Telegram и наша форма скам-алерта
const SCAM: Extra = { links: ["noToScam", "report"], letter: "scam" };
const CRYPTO: Extra[] = [
  { links: ["tronscan", "etherscan", "metasleuth"] },
  { links: ["binance", "tether", "chainabuse", "scamAlert", "scamSearch", "etherscanFlag"], letter: "crypto" },
];
const MONEY: Extra[] = [
  { links: ["paypal", "visa", "mastercard"], letter: "payments" },
  ...CRYPTO,
  { links: ["icann", "cloudflare"], letter: "infrastructure" },
];
const NGO: Extra = { links: ["rainbow", "accessNow", "ngo"], letter: "ngo" };
const PLAN: Extra[][] = [
  // Слили телеграм-канал
  [PROOF, { links: ["telegram"], letter: "takedown" }, { links: ["telegramDsa"] }, SCAM, { links: HOTLINES }, POLICE, FBI, {}, ...MONEY],
  // Выложили на другом сайте
  [PROOF, { links: ["dmca"], letter: "takedown" }, {}, SCAM, ...MONEY, { links: ["google", "googleIntimate"] }, { links: HOTLINES }, POLICE, FBI, { links: ["klgates"] }],
  // Дипфейк
  [PROOF, {}, {}, SCAM, POLICE, FBI, { links: ["ncii"] }, { links: ["googleIntimate"] }, ...MONEY, { links: [...HOTLINES, "klgates"] }],
  // Шантаж
  [{}, PROOF, {}, { links: ["ncii"] }, {}, SCAM, ...CRYPTO, FBI, POLICE, {}, NGO],
  // Раскрыли личность
  [{}, PROOF, {}, SCAM, { links: ["nmhh"] }, FBI, NGO, {}],
  // Заблокировали аккаунт
  [{}, PROOF, {}, {}, { letter: "appeal" }, { letter: "payout" }, { links: ["dsa"] }, { links: ["dsaBodies"] }, {}],
];

export function Links({ to }: { to: [string, string][] }) {
  return (
    <div className="outs">
      {to.map(([label, url]) =>
        /^[/#]/.test(url) ? (
          <Link key={label} href={url}>{label}</Link>
        ) : (
          <a key={label} href={url} target="_blank" rel="noreferrer noopener">{label}</a>
        ),
      )}
    </div>
  );
}

/** Шаги одной ситуации и список остальных */
export default function Guide({ lang, t, evidence, all, active }: { lang: Locale; t: Text; evidence: Dict["evidence"]; all: string; active: number }) {
  const current = t.cases[active];
  const href = (id: LinkId) =>
    id === "ngo" ? `/${lang}/protection/#ngo`
    : id === "report" ? `/${lang}${SCAM_PATH}`
    : id === "crimes" ? `/${lang}${casePath(active)}#crimes`
    : HREF[id];
  const proof: [string, string][] = [
    ...EVIDENCE.map(({ name, url }, i): [string, string] => [`${evidence.items[i].where.split(",")[0]}: ${name}`, url]),
    [evidence.prices, `/${lang}/protection/#evidence`],
  ];
  const { sample, copy, copied, manual } = t;
  return (
    <div className="guide">
      <nav className="guide__cases" aria-label={t.group}>
        <h2>{t.title}</h2>
        {t.cases.map((c, i) => (
          <Link key={c.title} href={`/${lang}${casePath(i)}`} aria-current={i === active ? "page" : undefined}>
            {c.title}
          </Link>
        ))}
        <Link href={`/${lang}/protection/`}>{all}</Link>
      </nav>
      <div className="guide__steps">
        <h2 id="guide">{t.steps}</h2>
        <ol>
          {current.steps.map(([title, how], i) => {
            const { links, letter, evidence: certify } = PLAN[active][i];
            return (
              <li key={title} id={`step-${i + 1}`}>
                <div>
                  <h3>{title}</h3>
                  <p>{how}</p>
                  {certify && <Links to={proof} />}
                  {links && <Links to={links.map((id) => [t.links[id], href(id)])} />}
                  {letter && <Letter id={letter} t={{ sample, copy, copied, manual }} />}
                </div>
              </li>
            );
          })}
        </ol>
        {current.warn && <p className="guide__warn">{current.warn}</p>}
      </div>
    </div>
  );
}
