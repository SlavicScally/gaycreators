import { CASES } from "@/lib/cases";
import { press, type PressKind } from "@/lib/i18n/press";
import type { Locale } from "@/lib/i18n/locales";
import type { Dict } from "@/lib/i18n/ru";
import { ALLIES, fits, INVESTIGATORS, LOCAL, MEDIA, pick, type Local } from "@/lib/press";
import { site } from "@/lib/site";
import Letter from "./Letter";

type Slug = (typeof CASES)[number]["slug"];
const KIND: Record<Slug, PressKind> = {
  "telegram-leak": "leak", "stolen-content": "leak", deepfake: "deepfake", blackmail: "threat", doxxing: "doxxing", "account-banned": "ban",
};

export const pressFor = (lang: Locale, slug: Slug) => press(lang, KIND[slug]);

/** Последний блок каждой инструкции: рассказать о деле журналистам, НКО и профсоюзам. from — сколько шагов было раньше */
export default function Press({ lang, slug, from, t }: { lang: Locale; slug: Slug; from: number; t: Dict["guide"] }) {
  const { t: p, steps, own, en } = pressFor(lang, slug);
  const letter = { sample: t.sample, fill: t.fill, copy: t.copy, copied: t.copied, manual: t.manual };
  const local = (list: Local[]) => list.filter((o) => fits(o, slug, lang));
  const media = local(LOCAL[lang].media);
  const allies = local(LOCAL[lang].allies);
  // near: есть местные адресаты, им нужно письмо на языке страницы
  const groups: { list: Local[]; letter?: "pitch" | "support"; near?: boolean }[] = [
    { list: [] },
    { list: pick(INVESTIGATORS, p.about, slug, lang), letter: "pitch" },
    { list: [...media, ...pick(MEDIA, p.about, slug, lang)], letter: "pitch", near: media.length > 0 },
    { list: [...allies, ...pick(ALLIES, p.about, slug, lang)], letter: "support", near: allies.length > 0 },
    { list: [] },
  ];
  return (
    <section className="guide__block">
      <h3>{p.title}</h3><p className="guide__why">{p.why}</p>
      <ol start={from + 1} style={{ counterReset: `s ${from}` }}>
        {steps.map(([title, how], n) => {
          const { list, letter: kind, near } = groups[n];
          return (
            <li key={title} id={`step-${from + n + 1}`}>
              <div>
                <h3>{title}</h3>
                <p>{how}</p>
                {n === 0 && <Letter text={own.report} lang={lang} t={{ ...letter, sample: p.sample.report }} />}
                {n === 0 && lang !== "en" && <Letter text={en.report} t={letter} />}
                {kind && near && lang !== "en" && <Letter text={own[kind]} lang={lang} t={{ ...letter, sample: p.sample[kind] }} />}
                {kind && <Letter text={en[kind]} t={lang === "en" ? { ...letter, sample: p.sample[kind] } : letter} />}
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
                {n === steps.length - 1 && (
                  <div className="outs"><a href={site.direct} target="_blank" rel="noreferrer noopener">{p.send}</a></div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
