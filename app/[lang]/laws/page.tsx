import type { Metadata } from "next";
import Link from "next/link";
import { Flag } from "@/components/Flags";
import JsonLd from "@/components/JsonLd";
import Trail from "@/components/Trail";
import { CASES, casePath, LAWS_PATH } from "@/lib/cases";
import { namer } from "@/lib/countries";
import { getText } from "@/lib/i18n";
import { RIGHTS_TEXT } from "@/lib/i18n/rights";
import { COUNTRIES, MEMBERS, own } from "@/lib/rights";
import { crumbs, pageMeta, SITE } from "@/lib/seo";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getText();
  return pageMeta(lang, LAWS_PATH, t.seo.laws);
}

/** Каталог законов. В инструкциях статьи открываются кнопками и поисковикам видна одна страна, здесь видны все */
export default async function Laws() {
  const { lang, t } = await getText();
  const { title, text } = t.seo.laws;
  const r = RIGHTS_TEXT[lang];
  const name = namer(lang, true);
  const countries = COUNTRIES.map((code) => ({ code, id: code.toLowerCase(), label: name(code) }))
    .sort((a, b) => a.label.localeCompare(b.label, lang));
  const unit = (n: number, of: "year" | "day" | "hour") => new Intl.NumberFormat(lang, { style: "unit", unit: of, unitDisplay: "long" }).format(n);
  return (
    <>
      <JsonLd graph={[
        crumbs(lang, [[t.nav.protection, "/protection/"], [t.laws.menu, LAWS_PATH]]),
        {
          "@type": "CollectionPage", name: title, description: text, url: `${SITE}/${lang}${LAWS_PATH}`, inLanguage: lang,
          publisher: { "@type": "NGO", "@id": `${SITE}/#org`, name: site.name, url: `${SITE}/` },
          about: countries.map(({ label }) => ({ "@type": "Country", name: label })),
        },
      ]} />
      <Trail to={[[t.nav.sos, "/protection/"], [t.laws.menu]]} />
      <section className="solid">
        <h1>{title}</h1>
        <p className="lead">{t.laws.lead}</p>
        <nav className="countries" aria-label={r.pick}>
          {countries.map(({ code, id, label }) => <a key={code} href={`#${id}`}><Flag of={code} />{label}</a>)}
        </nav>
      </section>

      <section className="solid">
        <div className="demands codex">
          {countries.map(({ code, id, label }) => (
            <article key={code}>
              <h2 id={id}>{label}</h2>
              <div>
                <ul>
                  {own(code).map(({ right, ref, url, years, days, life, hours, sum }) => {
                    const penalty = life ? r.life : years ? `${unit(years, "year")} ${r.prison}` : days ? `${unit(days, "day")} ${r.prison}` : "";
                    return (
                      <li key={ref + right}>
                        <b>{r.rights[right][0]}</b>
                        {penalty && <span>{r.max}: {penalty}</span>}
                        {hours && <span>{r.time}: {unit(hours, "hour")}</span>}
                        {sum && <span>{r.sum}: {sum}</span>}
                        <span className="refs"><a href={url} target="_blank" rel="noreferrer noopener">{ref}</a></span>
                      </li>
                    );
                  })}
                </ul>
                {MEMBERS.includes(code) && <p><a href="#eu">{t.laws.eu}</a></p>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="flood flood--ultra">
        <div className="limits">
          <h2>{t.guide.title}</h2>
          <nav className="pick" aria-label={t.guide.group}>
            {t.guide.cases.map((c, i) => <Link key={c.title} href={`/${lang}${casePath(i)}`}>{c.title}</Link>)}
          </nav>
          <Link href={`/${lang}/protection/`} className="btn">{t.nav.all}</Link>
        </div>
      </section>
    </>
  );
}
