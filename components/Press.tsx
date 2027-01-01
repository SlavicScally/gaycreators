import { letters, PRESS_TEXT, type PressKind } from "@/lib/i18n/press";
import type { Locale } from "@/lib/i18n/locales";
import type { Dict } from "@/lib/i18n/ru";
import { HELPERS, LOCAL, MEDIA, pick, UNIONS, type Local, type Slug } from "@/lib/press";
import Letter from "./Letter";

type Kind = "report" | "pitch" | "support";
type Item = { step: [title: string, how: string]; list: Local[]; near?: boolean; letter?: Kind };
type Block = { title: string; why: string; items: Item[] };

// При шантаже и раскрытии личности огласка вредит, поэтому этих ситуаций здесь нет
const KIND: Partial<Record<Slug, PressKind>> = { "telegram-leak": "leak", "stolen-content": "leak", deepfake: "deepfake", "account-banned": "ban" };

/** Помощь пострадавшим и огласка. Пустые блоки не показываем */
function blocksFor(lang: Locale, slug: Slug): Block[] {
  const p = PRESS_TEXT[lang];
  const local = LOCAL[lang];
  const kind = KIND[slug];
  const ban = kind === "ban";
  const helpers = pick(local.helpers, HELPERS, p.about, slug, lang);
  const blocks: Block[] = [];
  if (!ban && helpers.list.length > 0) blocks.push({ title: p.help.title, why: p.help.why, items: [{ step: p.help.step, list: helpers.list }] });
  if (kind) {
    blocks.push({
      title: p.title,
      why: ban ? p.why : p.network,
      items: [
        { step: p.write, list: [], near: true, letter: "report" },
        { step: [p.journalists, ban ? p.ban : p.crime], ...pick(local.media, MEDIA, p.about, slug, lang), letter: "pitch" },
        ...(ban ? [{ step: p.union, ...pick(local.unions, UNIONS, p.about, slug, lang), letter: "support" as const }] : []),
        { step: p.comment, list: [] },
      ],
    });
  }
  return blocks;
}

export const pressSteps = (lang: Locale, slug: Slug) => blocksFor(lang, slug).flatMap((b) => b.items.map((i) => i.step));

/** Последние блоки инструкции. from — сколько шагов было раньше */
export default function Press({ lang, slug, from, t }: { lang: Locale; slug: Slug; from: number; t: Dict["guide"] }) {
  const kind = KIND[slug];
  const text = kind && letters(lang, kind);
  const label = { sample: t.sample, fill: t.fill, copy: t.copy, copied: t.copied, manual: t.manual };
  const samples = PRESS_TEXT[lang].sample;
  const blocks = blocksFor(lang, slug).map((b, i, all) => ({ ...b, start: from + all.slice(0, i).flatMap((x) => x.items).length }));
  return blocks.map(({ title, why, items, start }) => (
    <section key={title} className="guide__block">
      <h3>{title}</h3><p className="guide__why">{why}</p>
      <ol start={start + 1} style={{ counterReset: `s ${start}` }}>
        {items.map(({ step: [name, how], list, near, letter }, n) => (
          <li key={name} id={`step-${start + n + 1}`}>
            <div>
              <h3>{name}</h3>
              <p>{how}</p>
              {/* Местным адресатам письмо на языке страницы, остальным на английском */}
              {text && letter && near && lang !== "en" && <Letter text={text.own[letter]} lang={lang} t={{ ...label, sample: samples[letter] }} />}
              {text && letter && <Letter text={text.en[letter]} t={lang === "en" ? { ...label, sample: samples[letter] } : label} />}
              {list.length > 0 && (
                <div className="desks">
                  {list.map((o) => (
                    <div key={o.name}>
                      <h4>{o.name}</h4>
                      <div className="outs">
                        {o.to && <a href={`mailto:${o.to}`}>{o.to}</a>}
                        {o.form && <a href={o.form} target="_blank" rel="noreferrer noopener" aria-label={`${t.form}: ${o.name}`}>{t.form}</a>}
                      </div>
                      <p>{o.about}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  ));
}
