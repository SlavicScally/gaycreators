import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Ref from "@/components/Ref";
import Trail from "@/components/Trail";
import Xmr from "@/components/Xmr";
import { LAWS_PATH } from "@/lib/cases";
import { getText } from "@/lib/i18n";
import { POSITION_TEXT } from "@/lib/i18n/position";
import type { LawKey } from "@/lib/law";
import { crumbs, pageMeta, webPage } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getText();
  return pageMeta(lang, "/manifest/", t.seo.position);
}

// Источники. Порядок тот же, что в lib/i18n/position: доктрины, затем пункты статей
const DOCTRINE: LawKey[][] = [["tyrer"], ["airey"], ["xy"], ["comment34", "siracusa"], ["bghFacebook"], ["vienna"]];
const POINTS: LawKey[][][] = [
  [["udhrWork", "icescrWork", "comment18"], ["jany"], ["sidabras"]],
  [["handyside", "iccprExpression", "comment34"], ["sable", "reno"], ["kaos"]],
  [["iccprEquality", "toonen"], ["udhrWork"]],
  [["reklos"], ["gdprConsent", "gdpr", "orientationData"], ["volodina", "violence", "takeItDown"]],
  [["udhrAuthor", "icescrAuthor", "comment17"], ["berneWork", "berne", "berneMoral"], ["bleistein", "mitchell", "painer"], ["anheuser"]],
  [["anonymityUn", "yogyakarta"], ["standard", "mcintyre"], ["bernePseudonym"]],
  [["businessUn"], ["dsaBan"], ["bghFacebook"]],
  [["dart"], ["vullo"], ["fairBanking"], ["payAccounts", "schufa"]],
  [["ku"], ["ismayilova"], ["victimsUn", "victims"], ["untoc", "cyberUn"]],
  [["udhrAssociation", "iccprAssociation", "iccprDemocracy"], ["zhdanov"], ["defenders"]],
];

/** Декларация о правах авторов. Цели Объединения и его статус здесь не повторяем: они на главной и в подвале */
export default async function Manifest() {
  const { lang, t } = await getText();
  const p = POSITION_TEXT[lang];
  return (
    <>
      <JsonLd graph={[crumbs(lang, [[t.nav.position, "/manifest/"]]), webPage("WebPage", lang, "/manifest/", t.seo.position)]} />
      <Trail
        to={[[t.nav.position]]}
        sections={[
          [p.preamble.title, "preamble"], [p.doctrine.title, "doctrine"],
          ...p.articles.map(({ title }, i): [string, string] => [`${i + 1}. ${title}`, `article-${i + 1}`]),
          [p.use.title, "use"],
        ]}
      />
      <section className="chapter chapter--page" data-shape="section">
        <div className="chapter__text">
          <h1>{t.seo.position.title}</h1>
          <p className="lead">{p.lead}</p>
        </div>
      </section>

      <section className="flood flood--magenta">
        <div className="preamble">
          <h2 id="preamble">{p.preamble.title}</h2>
          <div>
            {p.preamble.items.map((text) => <p key={text}>{text}</p>)}
            <p><b>{p.preamble.proclaim}</b></p>
            <Ref to={["udhr", "xy", "comment34"]} />
          </div>
        </div>
      </section>

      <section className="solid">
        <h2 id="doctrine" className="wide">{p.doctrine.title}</h2>
        <p className="lead">{p.doctrine.lead}</p>
        <div className="limits limits--three">
          <ul>
            {p.doctrine.items.map(([title, text], i) => (
              <li key={title}><b>{title}</b>{text}<Ref to={DOCTRINE[i]} /></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="solid">
        <div className="demands creed">
          {p.articles.map(({ title, declare, points, demand }, i) => (
            <article key={title} id={`article-${i + 1}`}>
              <div className="creed__head">
                <p>{p.article} {i + 1}</p>
                <h2>{title}</h2>
              </div>
              <div>
                <p className="creed__declare">{declare}</p>
                <ol>
                  {points.map((text, n) => (
                    <li key={text}>
                      <span>{i + 1}.{n + 1}</span>
                      <div>{text}<Ref to={POINTS[i][n]} /></div>
                    </li>
                  ))}
                </ol>
                <div className="claims__must">
                  <h3>{p.demand}</h3>
                  <p>{demand}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="flood flood--ultra">
        <div className="limits">
          <ul>
            <li><b>{p.never.title}</b>{p.never.text}<Ref to="childrenUn" /></li>
            <li id="use">
              <b>{p.use.title}</b>{p.use.text}
              <p className="actions"><Link href={`/${lang}${LAWS_PATH}`} className="btn">{t.laws.menu}</Link></p>
            </li>
          </ul>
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
