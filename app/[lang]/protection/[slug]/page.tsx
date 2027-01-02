import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Guide from "@/components/Guide";
import JsonLd from "@/components/JsonLd";
import Prepare from "@/components/Prepare";
import { pressSteps } from "@/components/Press";
import Ref from "@/components/Ref";
import Rights from "@/components/Rights";
import Trail from "@/components/Trail";
import { CASES, casePath, LAWS } from "@/lib/cases";
import { getText } from "@/lib/i18n";
import { locales } from "@/lib/i18n/locales";
import { RIGHTS_TEXT } from "@/lib/i18n/rights";
import { articles, COUNTRIES, HOME, NEAR, type Country } from "@/lib/rights";
import { cover, crumbs, pageMeta, SITE } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => CASES.map(({ slug }) => ({ slug }));

async function find(params: Props["params"]) {
  const { slug } = await params;
  const i = CASES.findIndex((c) => c.slug === slug);
  if (i < 0) notFound();
  return i;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i = await find(params);
  const { lang, t } = await getText();
  return pageMeta(lang, casePath(i), t.seo.cases[i]);
}

// По-русски Intl даёт только официальные названия
const SHORT_RU: Record<string, string> = { KR: "Южная Корея", ZA: "ЮАР" };

function namer(lang: string) {
  const names = new Intl.DisplayNames([lang], { type: "region", style: "short" });
  return (code: string) => (lang === "ru" && SHORT_RU[code]) || (names.of(code) ?? code);
}

/** Как ещё ищут страну, кроме названий на языках сайта */
const ALIAS: Partial<Record<Country, string>> = {
  GB: "Англия Британия England Britain UK", US: "Америка America USA", NL: "Голландия Holland", CZ: "Чешская Республика Czech Republic",
  KR: "Корея Korea", ZA: "Южная Африка Южно-Африканская Республика", BY: "Белоруссия", KG: "Киргизстан Кыргызстан", MD: "Молдавия Moldavia", EU: "ЕС EC European Union",
};
const NAMERS = locales.map(namer);
/** Слова для поиска: название на всех языках сайта, код и запасные варианты */
const words = (code: Country) => [...new Set([...NAMERS.map((n) => n(code)), code, ALIAS[code] ?? ""])].join(" ").trim();

export default async function Case({ params }: Props) {
  const i = await find(params);
  const { lang, t } = await getText();
  const { title, text } = t.seo.cases[i];
  const p = t.protection;
  const { slug, crime, prepare } = CASES[i];
  const r = RIGHTS_TEXT[lang];
  const name = namer(lang);
  const countries = COUNTRIES.filter((c) => articles(slug, c).length > 0).map((c): [Country, string, string] => [c, name(c), words(c)])
    .sort(([, x], [, y]) => x.localeCompare(y, lang));
  const url = `${SITE}/${lang}${casePath(i)}`;
  return (
    <>
      <JsonLd graph={[
        crumbs(lang, [[t.nav.protection, "/protection/"], [title, casePath(i)]]),
        {
          "@type": "HowTo", name: title, description: text, url, inLanguage: lang, image: cover(lang).url,
          publisher: { "@type": "NGO", "@id": `${SITE}/#org`, name: site.name, url: `${SITE}/` },
          step: [...t.guide.cases[i].steps, ...pressSteps(lang, slug)].map(([name, how], n) => ({ "@type": "HowToStep", position: n + 1, name, text: how })),
        },
      ]} />
      <Trail to={[[t.nav.sos, "/protection/"], [t.guide.cases[i].title]]} sections={[
        [t.guide.steps, "guide"],
        [r.title, "law"],
        ...(prepare ? [[p.prepare.title, "prepare"] as [string, string]] : []),
      ]} />
      <section className="chapter chapter--page" data-shape="copyright">
        <div className="chapter__text">
          <h1>{title}</h1>
          <p className="lead">{text}</p>
          <div className="actions">
            <a href="#guide" className="btn">{t.guide.steps}</a>
            <Link href={`/${lang}/protection/#help`} className="btn btn--dark">{p.who}</Link>
          </div>
        </div>
      </section>

      <section className="solid">
        <Guide lang={lang} t={t.guide} evidence={t.evidence} all={t.nav.all} active={i} />
      </section>

      <section className="flood flood--ultra">
        <div className="limits">
          <h2 id="law">{r.title}</h2>
          <p className="lead">{r.lead}</p>
          <Rights slug={slug} lang={lang} home={HOME[lang]} near={NEAR[lang]} countries={countries} t={r} world={
            <ul>
              {CASES[i].law.map((n) => {
                const [title, how] = p.law.items[n];
                return <li key={title}><b>{title}</b>{how}<Ref to={LAWS[n]} /></li>;
              })}
            </ul>
          } />
          {crime && <p>{t.crimes.lead}</p>}
          {crime && <p>{t.crimes[crime]}</p>}
        </div>
      </section>

      {prepare && <Prepare className="flood--cyan" />}
    </>
  );
}
