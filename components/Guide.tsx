import Link from "next/link";
import { casePath, SCAM_PATH } from "@/lib/cases";
import { EVIDENCE, URLS } from "@/lib/help";
import type { Locale } from "@/lib/i18n/locales";
import type { Dict } from "@/lib/i18n/ru";
import * as D from "@/lib/desks";
import type { Kind } from "@/lib/letters";
import { RUSSIA, russia } from "@/lib/russia";
import Letter from "./Letter";

type Text = Dict["guide"];
type LinkId = keyof Text["links"];

const HREF: Partial<Record<LinkId, string>> = {
  telegram: URLS.telegram,
  telegramDsa: URLS.telegramDsa,
  noToScam: URLS.noToScam,
  dmca: URLS.dmca,
  ncii: URLS.ncii,
  dsa: URLS.dsa,
  dsaBodies: URLS.dsaBodies,
  tronscan: URLS.tronscan,
  etherscan: URLS.etherscan,
  metasleuth: URLS.metasleuth,
  chainabuse: URLS.chainabuse,
  scamAlert: URLS.scamAlert,
  scamSearch: URLS.scamSearch,
  etherscanFlag: URLS.etherscanFlag,
  icann: URLS.icann,
};

// Что приложить к шагам. Порядок ситуаций и шагов тот же, что в словарях, в разделе guide.cases
// desks: кому писать и какой текст отправить. russia: адресаты в России, только в русской версии
type Extra = { links?: LinkId[]; desks?: D.Desk[]; evidence?: true; russia?: Parameters<typeof russia>[0] };
const PROOF: Extra = { evidence: true };
const police = (kind: Kind): Extra => ({ links: ["crimes"], desks: D.police(kind) });
const fbi = (kind: Kind): Extra => ({ desks: D.fbi(kind) });
// Жалоба на скам в Telegram и наша форма скам-алерта
const SCAM: Extra = { links: ["noToScam", "report"], desks: D.telegramScam };
const crypto = (kind: Kind): Extra[] => [
  { links: ["tronscan", "etherscan", "metasleuth"] },
  { links: ["chainabuse", "scamAlert", "scamSearch", "etherscanFlag"], desks: D.exchanges(kind) },
];
const money = (kind: "leak" | "deepfake"): Extra[] => [
  { desks: D.cards(kind), russia: kind },
  ...crypto(kind),
  { links: ["icann"], desks: D.services(kind) },
];
const NGO: Extra = { links: ["ngo"], desks: D.ngo };
const PLAN: Extra[][] = [
  // Слили телеграм-канал
  [PROOF, { links: ["telegram"], desks: D.telegramCopyright }, { links: ["telegramDsa"], desks: D.telegramIntimate("leak") }, SCAM, { desks: D.hotlines("leak") }, police("leak"), fbi("leak"), { desks: D.x("leak") }, ...money("leak")],
  // Выложили на другом сайте
  [PROOF, { links: ["dmca"], desks: D.site }, { desks: [...D.again, ...D.ftc] }, SCAM, ...money("leak"), { desks: [D.googleCopyright, D.googleIntimate] }, { desks: D.hotlines("leak") }, police("leak"), fbi("leak"), { desks: [D.klgates("leak")] }],
  // Дипфейк
  [PROOF, { desks: D.x("deepfake") }, { desks: D.ftc }, SCAM, police("deepfake"), fbi("deepfake"), { links: ["ncii"] }, { desks: [D.googleIntimate] }, ...money("deepfake"), { desks: [...D.hotlines("deepfake"), D.klgates("deepfake")] }],
  // Шантаж
  [{}, PROOF, {}, { links: ["ncii"] }, { desks: D.blackmail }, SCAM, { desks: D.transfers("threat"), russia: "threat" }, ...crypto("threat"), fbi("threat"), police("threat"), {}, NGO],
  // Раскрыли личность
  [{}, PROOF, { desks: D.doxxing }, SCAM, { desks: [D.nmhh("doxxing")] }, fbi("doxxing"), NGO, {}],
  // Заблокировали аккаунт
  [{}, PROOF, {}, {}, { desks: D.appeal }, { desks: D.payout }, { links: ["dsa"] }, { links: ["dsaBodies"] }, {}],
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

const Mail = ({ to }: { to: string }) => <a href={`mailto:${to}`}>{to}</a>;

/** Шаги одной ситуации и список остальных */
export default function Guide({ lang, t, evidence, all, active }: { lang: Locale; t: Text; evidence: Dict["evidence"]; all: string; active: number }) {
  const current = t.cases[active];
  const href = (id: LinkId) =>
    id === "ngo" ? `/${lang}/protection/#ngo`
    : id === "report" ? `/${lang}${SCAM_PATH}`
    : id === "crimes" ? `/${lang}${casePath(active)}#crimes`
    : HREF[id] ?? "";
  const proof: [string, string][] = [
    ...EVIDENCE.map(({ name, url }, i): [string, string] => [`${evidence.items[i].where.split(",")[0]}: ${name}`, url]),
    [evidence.prices, `/${lang}/protection/#evidence`],
  ];
  const { sample, fill, copy, copied, manual } = t;
  const letter = { sample, fill, copy, copied, manual };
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
            const { links, desks, evidence: certify, russia: kind } = PLAN[active][i];
            return (
              <li key={title} id={`step-${i + 1}`}>
                <div>
                  <h3>{title}</h3>
                  <p>{how}</p>
                  {certify && <Links to={proof} />}
                  {links && <Links to={links.map((id) => [t.links[id], href(id)])} />}
                  {desks && (
                    <div className="desks">
                      {desks.map((d) => {
                        const name = d.label ? t.links[d.label] : d.name;
                        return (
                          <div key={name}>
                            <h4>{name}</h4>
                            {(d.to || d.form) && (
                              <div className="outs">
                                {d.to && <Mail to={d.to} />}
                                {d.form && <a href={d.form} target="_blank" rel="noreferrer noopener" aria-label={`${t.form}: ${name}`}>{t.form}</a>}
                              </div>
                            )}
                            {d.note && <p>{t.notes[d.note]}</p>}
                            <Letter text={d.letter} t={letter} />
                          </div>
                        );
                      })}
                    </div>
                  )}
                  {kind && lang === "ru" && (
                    <div className="desks">
                      <h4 className="desks__title">{RUSSIA.title}</h4>
                      {russia(kind).map((d) => (
                        <div key={d.name}>
                          <h4>{d.name}</h4>
                          <div className="outs">
                            {d.to && <Mail to={d.to} />}
                            {d.links?.map(([label, url]) => <a key={url} href={url} target="_blank" rel="noreferrer noopener">{label}</a>)}
                          </div>
                          {d.note && <p>{d.note}</p>}
                          <Letter text={d.letter} lang="ru" t={{ ...letter, sample: "Готовое заявление" }} />
                        </div>
                      ))}
                    </div>
                  )}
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
