import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Choice from "@/components/Choice";
import JsonLd from "@/components/JsonLd";
import Print from "@/components/Print";
import Seal from "@/components/Seal";
import Trail from "@/components/Trail";
import { docPath, DOCS_PATH, DOCUMENTS, EFFECTIVE, EFFECTIVE_LONG, roman, SIGNED_IN, signers } from "@/lib/documents";
import { getText } from "@/lib/i18n";
import { LAW } from "@/lib/law";
import { MARKS } from "@/lib/marks";
import { crumbs, pageMeta, SITE } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => DOCUMENTS.map(({ slug }) => ({ slug }));

async function find(params: Props["params"]) {
  const { slug } = await params;
  return DOCUMENTS.find((d) => d.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, title, seo } = await find(params);
  const { lang } = await getText();
  // Текст один на всех языках, поэтому основной адрес — английский
  return { ...pageMeta(lang, docPath(slug), { title, text: seo }), alternates: { canonical: `${SITE}/en${docPath(slug)}` } };
}

/** Документ на белом листе, как его печатают в США: печать, название, статьи и разделы */
export default async function Paper({ params }: Props) {
  const { slug, title, short, articles } = await find(params);
  const { lang, t: { docs } } = await getText();
  return (
    <>
      <JsonLd graph={[crumbs(lang, [[docs.menu, DOCS_PATH], [title, docPath(slug)]])]} />
      <Trail to={[[docs.menu, DOCS_PATH], [short]]} sections={articles.map(([name], i) => [`${roman(i + 1)}. ${name}`, `article-${i + 1}`])} />
      <div className="desk">
        {/* Над документом: отозвать согласие должно быть так же легко, как дать */}
        {slug === "cookies" && <Choice t={docs.choice} />}
        <div className="desk__tools"><Print label={docs.print} /></div>
        <article className="paper" lang="en">
          <header>
            <Seal id="paper" />
            <p className="paper__org">{site.name}</p>
            <p>An Unincorporated Nonprofit Association<br />State of Texas, United States of America</p>
            <h1>{title}</h1>
            <p>Effective <time dateTime={EFFECTIVE}>{EFFECTIVE_LONG}</time></p>
          </header>
          <nav className="paper__contents" aria-labelledby="contents">
            <h2 id="contents">Contents</h2>
            <ol>
              {articles.map(([name], i) => <li key={name}><a href={`#article-${i + 1}`}><span>Article {roman(i + 1)}</span><span>{name}</span></a></li>)}
            </ol>
          </nav>
          {articles.map(([name, sections], i) => (
            <section key={name} aria-labelledby={`article-${i + 1}`}>
              <h2 id={`article-${i + 1}`}><span>Article {roman(i + 1)}</span> {name}</h2>
              {sections.map(([caption, text, laws], n) => (
                <div className="paper__section" key={caption}>
                  <p><b>Section {i + 1}.{n + 1}. {caption}.</b> {text}</p>
                  {laws && (
                    <p className="paper__law">
                      {laws.map((k, m) => {
                        const { url, name: law } = LAW[k] as { url: string; name?: string };
                        return <span key={k}>{m > 0 && "; "}<a href={url} target="_blank" rel="noreferrer noopener">{law ?? LONG[k]}</a></span>;
                      })}
                    </p>
                  )}
                </div>
              ))}
            </section>
          ))}
          <section className="paper__signed" aria-labelledby="signed">
            <h2 id="signed">{slug === "bylaws" ? "Adoption" : "Order of Adoption"}</h2>
            <p>
              {slug === "bylaws"
                ? `Adopted and signed by the three Founders in ${SIGNED_IN}, on ${EFFECTIVE_LONG}.`
                : `Adopted and signed by the Chair of the Governing Council in ${SIGNED_IN}, on ${EFFECTIVE_LONG}, under the authority granted by the Bylaws.`}
              {slug === "bylaws" ? " The signatures below are those adopted by the signatories under their pseudonyms." : " The signature below is the one adopted by the signatory under a pseudonym."} The Association keeps the signed original and does not disclose the identity of {slug === "bylaws" ? "the signatories" : "the signatory"}, except as required by law.
            </p>
            <ul>
              {signers(slug).map(([office, mark]) => (
                <li key={office}>
                  <svg viewBox="0 0 310 120" role="img" aria-label={`Pseudonymous signature of the ${office}`}><path fill="currentColor" d={MARKS[mark]} /></svg>
                  <b>{office}</b>
                  <span>Signed under a pseudonym</span>
                  <span>{EFFECTIVE_LONG}</span>
                </li>
              ))}
            </ul>
          </section>
          <footer>
            <span>{site.name}</span>
            <span>{title}</span>
            <span>{new URL(site.url).host}</span>
          </footer>
        </article>
        <nav className="desk__more" aria-label={docs.title}>
          {DOCUMENTS.filter((d) => d.slug !== slug).map((d) => <Link key={d.slug} href={`/${lang}${docPath(d.slug)}`} lang="en">{d.title}</Link>)}
        </nav>
      </div>
    </>
  );
}

// Нормы, у которых в lib/law нет своего имени: там оно переводится, а документ всегда английский
const LONG: Record<string, string> = {
  udhr: "Universal Declaration of Human Rights",
  defenders: "UN Declaration on Human Rights Defenders",
  untoc: "UN Convention against Transnational Organized Crime, Art. 1",
  untocVictims: "UN Convention against Transnational Organized Crime, Art. 25",
  cyberUn: "UN Convention against Cybercrime, Art. 16",
  udhrWork: "Universal Declaration of Human Rights, Arts. 7, 23",
  udhrAssociation: "Universal Declaration of Human Rights, Art. 20",
  iccprAssociation: "International Covenant on Civil and Political Rights, Art. 22",
  udhrDemocracy: "Universal Declaration of Human Rights, Art. 21",
  iccprDemocracy: "International Covenant on Civil and Political Rights, Art. 25",
  udhrPrivacy: "Universal Declaration of Human Rights, Art. 12",
  victimsUn: "UN Declaration of Basic Principles of Justice for Victims of Crime and Abuse of Power, 1985",
};
