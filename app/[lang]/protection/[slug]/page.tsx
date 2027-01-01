import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Guide from "@/components/Guide";
import JsonLd from "@/components/JsonLd";
import Prepare from "@/components/Prepare";
import Ref from "@/components/Ref";
import Trail from "@/components/Trail";
import { CASES, casePath, CRIME_LAWS, LAWS, MORE_LEAK } from "@/lib/cases";
import { getText } from "@/lib/i18n";
import { COVER, crumbs, pageMeta, SITE } from "@/lib/seo";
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

function countries(lang: string) {
  const names = new Intl.DisplayNames([lang], { type: "region", style: "short" });
  return MORE_LEAK.map((code) => (lang === "ru" && SHORT_RU[code]) || (names.of(code) ?? code)).sort(new Intl.Collator(lang).compare).join(", ");
}

export default async function Case({ params }: Props) {
  const i = await find(params);
  const { lang, t } = await getText();
  const { title, text } = t.seo.cases[i];
  const p = t.protection;
  const { crime, prepare } = CASES[i];
  const url = `${SITE}/${lang}${casePath(i)}`;
  return (
    <>
      <JsonLd graph={[
        crumbs(lang, [[t.nav.protection, "/protection/"], [title, casePath(i)]]),
        {
          "@type": "HowTo", name: title, description: text, url, inLanguage: lang, image: COVER.url,
          publisher: { "@type": "Organization", "@id": `${SITE}/#org`, name: site.name, url: `${SITE}/` },
          step: t.guide.cases[i].steps.map(([name, how], n) => ({ "@type": "HowToStep", position: n + 1, name, text: how })),
        },
      ]} />
      <Trail to={[[t.nav.sos, "/protection/"], [t.guide.cases[i].title]]} sections={[
        [t.guide.steps, "guide"],
        ...(crime ? [[t.crimes[crime].title, "crimes"] as [string, string]] : []),
        ...(CASES[i].law.length > 0 ? [[p.law.title, "law"] as [string, string]] : []),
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

      {crime && (
        <section className="flood flood--magenta">
          <div className="limits">
            <h2 id="crimes">{t.crimes[crime].title}</h2>
            <p className="lead">{t.crimes.lead}</p>
            <ul>
              {t.crimes[crime].items.map(([country, text], n) => (
                <li key={country}><b>{country}</b>{text}<Ref to={CRIME_LAWS[crime][n]} /></li>
              ))}
            </ul>
            {crime === "leak" && <p><b>{t.crimes.leak.more}</b>{countries(lang)}.</p>}
            <p>{t.crimes[crime].note}</p>
          </div>
        </section>
      )}

      {CASES[i].law.length > 0 && (
        <section className="flood flood--ultra">
          <div className="limits">
            <h2 id="law">{p.law.title}</h2>
            <ul>
              {CASES[i].law.map((n) => {
                const [name, how] = p.law.items[n];
                return <li key={name}><b>{name}</b>{how}<Ref to={LAWS[n]} /></li>;
              })}
            </ul>
          </div>
        </section>
      )}

      {prepare && <Prepare className="flood--cyan" />}
    </>
  );
}
