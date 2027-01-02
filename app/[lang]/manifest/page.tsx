import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Mission from "@/components/Mission";
import Ref from "@/components/Ref";
import Trail from "@/components/Trail";
import Xmr from "@/components/Xmr";
import { getText } from "@/lib/i18n";
import type { LawKey } from "@/lib/law";
import { crumbs, pageMeta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getText();
  return pageMeta(lang, "/manifest/", t.seo.position);
}

// Источники к пунктам. Порядок тот же, что в словарях, в разделе position
const BASIS: LawKey[][] = [["udhr"], ["toonen"], ["udhr", "berne"], ["reklos"], ["gdpr"], ["yogyakarta"]];
const DEMANDS: LawKey[][] = [["violence"], ["udhrWork"], ["udhrWork"], ["udhrCourt"]];

export default async function Manifest() {
  const { lang, t } = await getText();
  const p = t.position;
  return (
    <>
      <JsonLd graph={[crumbs(lang, [[t.nav.position, "/manifest/"]])]} />
      <Trail to={[[t.nav.position]]} />
      <section className="chapter chapter--page" data-shape="section">
        <div className="chapter__text">
          <h1>{t.seo.position.title}</h1>
          <p className="lead">{p.lead}</p>
        </div>
      </section>

      <Mission />

      <section className="flood flood--magenta">
        <div className="limits">
          <h2>{p.basisTitle}</h2>
          <ul>
            {p.basis.map(([title, text], i) => (
              <li key={title}><b>{title}</b>{text}<Ref to={BASIS[i]} /></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="solid">
        <h2 className="wide">{p.demandsTitle}</h2>
        <div className="demands">
          {p.demands.map(([title, text], i) => (
            <article key={title}>
              <h3>{title}</h3>
              <div>
                <p>{text}</p>
                <Ref to={DEMANDS[i]} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="chapter" data-shape="heart">
        <div className="chapter__text">
          <h2>{t.support.title}</h2>
          <p className="lead">{t.support.position}</p>
          <Link href={`/${lang}/#support`} className="btn btn--xmr"><Xmr />{t.support.button}</Link>
        </div>
      </section>
    </>
  );
}
