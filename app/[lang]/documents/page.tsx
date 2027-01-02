import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Trail from "@/components/Trail";
import { docPath, DOCS_PATH, DOCUMENTS } from "@/lib/documents";
import { getText } from "@/lib/i18n";
import { crumbs, pageMeta, webPage } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getText();
  return pageMeta(lang, DOCS_PATH, t.docs.seo);
}

export default async function Documents() {
  const { lang, t: { docs } } = await getText();
  return (
    <>
      <JsonLd graph={[crumbs(lang, [[docs.menu, DOCS_PATH]]), webPage("CollectionPage", lang, DOCS_PATH, docs.seo)]} />
      <Trail to={[[docs.menu]]} />
      <section className="solid">
        <h1>{docs.title}</h1>
        <p className="lead">{docs.lead}</p>
        <ol className="shelf">
          {DOCUMENTS.map(({ slug, title }, i) => (
            <li key={slug}>
              <Link href={`/${lang}${docPath(slug)}`}>
                <h2 lang="en">{title}</h2>
                <p>{docs.names[i] && <b>{docs.names[i]}</b>}{docs.about[i]}</p>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
