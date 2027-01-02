import Link from "next/link";
import { CASES, casePath, SCAM_PATH } from "@/lib/cases";
import { EVIDENCE, URLS } from "@/lib/help";
import type { Locale } from "@/lib/i18n/locales";
import type { Dict } from "@/lib/i18n/ru";
import * as D from "@/lib/desks";
import type { Kind } from "@/lib/letters";
import { RUSSIA, russia } from "@/lib/russia";
import Letter from "./Letter";
import Press from "./Press";

type Text = Dict["guide"];
type LinkId = keyof Text["links"];

const HREF: Partial<Record<LinkId, string>> = {
  telegram: URLS.telegram,
  telegramDsa: URLS.telegramDsa,
  noToScam: URLS.noToScam,
  dmca: URLS.dmca,
  dmcaAgents: URLS.dmcaAgents,
  ncii: URLS.ncii,
  dsa: URLS.dsa,
  dsaBodies: URLS.dsaBodies,
  dataEu: URLS.dataEu,
  dataUk: URLS.dataUk,
  moneyClaim: URLS.moneyClaim,
  tronscan: URLS.tronscan,
  etherscan: URLS.etherscan,
  metasleuth: URLS.metasleuth,
  chainabuse: URLS.chainabuse,
  scamAlert: URLS.scamAlert,
  scamSearch: URLS.scamSearch,
  etherscanFlag: URLS.etherscanFlag,
  icann: URLS.icann,
  helpline: URLS.helpline,
  helplineUk: URLS.helplineUk,
  helplineUs: URLS.helplineUs,
  aboutYou: URLS.aboutYou,
};

// Что приложить к шагам. Порядок ситуаций и шагов тот же, что в словарях, в разделе guide.cases. Блоки идут по нарастающей: контент, деньги, преступление
// desks: кому писать и какой текст отправить. russia: адресаты в России, только в русской версии
type Extra = { links?: LinkId[]; desks?: D.Desk[]; evidence?: true; russia?: Parameters<typeof russia>[0] };
const PROOF: Extra = { evidence: true };
const police = (kind: Kind): Extra => ({ links: ["crimes"], desks: D.police(kind) });
const fbi = (kind: Kind): Extra => ({ desks: D.fbi(kind) });
const gangs = (kind: Kind & Parameters<typeof D.gangs>[0]): Extra => ({ desks: D.gangs(kind) });
// Жалоба на скам в Telegram и наша форма скам-алерта
const SCAM: Extra = { links: ["noToScam", "report"], desks: D.telegramScam };
type Gang = Parameters<typeof D.gangs>[0];
// Блок «Деньги»: кто принимает оплату, путь криптовалюты, биржи и финансовая разведка
const money = (kind: Gang): Extra[] => [
  { desks: kind === "threat" ? D.transfers(kind) : D.cards(kind), russia: kind },
  { links: ["tronscan", "etherscan", "metasleuth"] },
  { links: ["chainabuse", "scamAlert", "scamSearch", "etherscanFlag"], desks: [...D.exchanges(kind), D.fincen(kind)] },
];
// Блок «Преступление»: полиция, ФБР и службы, которые ловят международные группы
const crime = (kind: Gang): Extra[] => [police(kind), fbi(kind), gangs(kind)];
const services = (kind: Kind): Extra => ({ links: ["icann"], desks: D.services(kind) });
const NGO: Extra = { links: ["ngo"], desks: D.ngo };
const SEARCH: Extra = { desks: [D.googleCopyright, D.googleIntimate, D.bing] };
const refused = (kind: Kind): Extra => ({ links: ["dsaBodies"], desks: D.refused(kind) });
// Блок «Суд»: претензия и иск. Имя пирата автор узнаёт по повестке, поэтому она нужна только там, где есть авторское право
const WHO: Extra = { desks: D.subpoena };
const court = (kind: Kind): Extra[] => [{ desks: D.demand(kind) }, { desks: D.action(kind) }];
// Ситуация → блок (сначала, распространение, деньги, преступление, суд) → шаг
const PLAN: Extra[][][] = [
  // Слили телеграм-канал. Только то, что есть в Telegram: каналы, аккаунты, боты оплаты. Сайты и поисковики — в следующей ситуации
  [
    [PROOF, {}],
    [{ links: ["telegram"], desks: D.telegramCopyright }, { desks: D.telegramAgent }, { links: ["telegramDsa"], desks: D.telegramIntimate("leak") }, SCAM, {}, { desks: D.bot("leak") }, { desks: D.hotlines("leak") }, refused("leak")],
    money("leak"),
    crime("leak"),
    // Суда нет намеренно: пират неизвестен, а Telegram за границей, поэтому у автора нет ни ответчика, ни подсудности
    [],
  ],
  // Выложили на другом сайте
  [
    [PROOF],
    [{ links: ["dmca", "dmcaAgents"], desks: D.site }, { desks: [...D.again, ...D.ftc] }, SCAM, services("leak"), SEARCH, { desks: D.hotlines("leak") }, refused("leak"), {}],
    money("leak"),
    crime("leak"),
    [{ desks: [D.klgates("leak")] }, WHO, ...court("leak")],
  ],
  // Дипфейк
  [
    [PROOF, {}, {}],
    [{ desks: D.x("deepfake") }, { desks: D.ftc }, SCAM, { links: ["ncii"] }, services("deepfake"), { desks: [D.googleIntimate, D.bing] }, { desks: D.generator }, { desks: [...D.hotlines("deepfake"), D.klgates("deepfake")] }, refused("deepfake")],
    money("deepfake"),
    crime("deepfake"),
    court("deepfake"),
  ],
  // Шантаж
  [
    [{}, PROOF, { desks: D.recall }, {}, {}, { links: ["helpline", "helplineUk", "helplineUs"] }, NGO],
    [{ links: ["ncii"] }, { desks: D.blackmail }, SCAM, { links: ["leakGuide"] }],
    money("threat"),
    crime("threat"),
    [],
  ],
  // Раскрыли личность
  [
    [{}, PROOF, {}, NGO],
    [{ desks: D.doxxing }, SCAM, { links: ["aboutYou"], desks: D.googleDoxxing }, { links: ["dataEu", "dataUk"], desks: D.erasure }, { desks: [D.nmhh("doxxing")] }, refused("doxxing"), {}],
    [],
    [police("doxxing"), fbi("doxxing")],
    court("doxxing"),
  ],
  // Заблокировали аккаунт. Блоки свои, из guide.banBlocks: сначала, площадка, органы, правозащитники, суд
  [
    [{}, PROOF, {}, {}, {}],
    [{}, { desks: D.appeal }, { desks: D.payout }, { links: ["dataEu", "dataUk"], desks: D.access }],
    [{ links: ["dsa"], desks: D.coordinator }, { links: ["dsaBodies"], desks: D.settlement }, { desks: D.britain }, { desks: D.america }, { desks: D.equality }, { desks: D.labour }],
    [{ desks: D.un }, { desks: D.allies }],
    [{ desks: D.claim }, {}, { links: ["moneyClaim"], desks: D.suit }],
  ],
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
  const heads = CASES[active].slug === "account-banned" ? t.banBlocks : t.blocks;
  // from — сколько шагов было до этого блока: нумерация сквозная
  const blocks = PLAN[active].map((steps, b, all) => ({ steps, from: all.slice(0, b).flat().length }));
  const href = (id: LinkId) =>
    id === "ngo" ? `/${lang}/protection/#ngo`
    : id === "report" ? `/${lang}${SCAM_PATH}`
    : id === "crimes" ? "#law"
    : id === "leakGuide" ? `/${lang}${casePath(1)}`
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
        {blocks.map(({ steps, from }, b) => steps.length > 0 && (
        <section key={heads[b].title} className="guide__block">
        <h3>{heads[b].title}</h3><p className="guide__why">{heads[b].why}</p>
        <ol start={from + 1} style={{ counterReset: `s ${from}` }}>
          {steps.map(({ links, desks, evidence: certify, russia: kind }, n) => {
            const i = from + n;
            const [title, how] = current.steps[i];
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
                            <Letter text={d.letter} lang={d.lang} t={d.lang ? { ...letter, sample: t.sampleFr } : letter} />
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
        </section>
        ))}
        <Press lang={lang} slug={CASES[active].slug} from={current.steps.length} t={t} />
        {current.warn && <p className="guide__warn">{current.warn}</p>}
      </div>
    </div>
  );
}
