import type { Metadata } from "next";
import Link from "next/link";
import { Pride, Texas, Usa } from "@/components/Flags";
import JsonLd from "@/components/JsonLd";
import Mission from "@/components/Mission";
import Ref from "@/components/Ref";
import Support from "@/components/Support";
import { APPLY_PATH, LAWS_PATH, SCAM_PATH } from "@/lib/cases";
import { URLS } from "@/lib/help";
import { getText } from "@/lib/i18n";
import type { LawKey } from "@/lib/law";
import { organization, pageMeta } from "@/lib/seo";

const MOVED = `var to={"#apply":"","#membership":"#membership","#talk":"#talk"}[location.hash];if(to!==undefined)location.replace(location.pathname+"${APPLY_PATH.slice(1)}"+location.search+to)`;

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getText();
  return pageMeta(lang, "/", t.seo.home);
}

// Источники к пунктам. Порядок тот же, что в словарях, в разделе home
const WHY: LawKey[][] = [["uk242"], ["fsc"], [], [], [], []];
const RIGHTS: LawKey[][] = [["dsaBan"], ["takeItDown", "violence"], ["berne", "dmca"], ["payAccounts"], ["victims", "udhrCourt"]];

export default async function Home() {
  const { lang, t } = await getText();
  const h = t.home;
  return (
    <>
      {/* Заявка и условия раньше были на главной: старые ссылки с якорем открывают их на новой странице */}
      <script dangerouslySetInnerHTML={{ __html: MOVED }} />
      <JsonLd graph={organization(lang, t)} />
      <section className="chapter chapter--hero" data-shape="heart">
        <div className="chapter__text">
          <p className="status"><Usa /><Texas /><Pride /><span>{t.org.state[1]}, {t.org.country[1]}</span></p>
          <h1>{whole(h.title)}</h1>
          <p className="lead">{h.lead}</p>
          <div className="actions">
            <Link href={`/${lang}${APPLY_PATH}`} className="btn">{h.how}</Link>
            <Link href={`/${lang}/protection/`} className="btn btn--sos">{h.sos}</Link>
            <Link href={`/${lang}${SCAM_PATH}`} className="btn btn--alert">{t.scam.button}</Link>
          </div>
        </div>
      </section>

      <section className="flood flood--magenta">
        <div className="limits limits--three">
          <h2 id="about">{h.why.title}</h2>
          <p className="lead">{h.why.lead}</p>
          <ul className="pairs">
            {h.why.items.map(([title, text, together], i) => (
              <li key={title}>
                <b>{title}</b>
                <div>{whole(text)}{WHY[i].length > 0 && <Ref to={WHY[i]} />}</div>
                <p>{together}</p>
              </li>
            ))}
          </ul>
          <div className="answer">
            <h3>{h.why.answer}</h3>
            <p>{h.why.answerText}</p>
          </div>
        </div>
      </section>

      <Mission />

      <section className="chapter chapter--intro" data-shape="copyright">
        <div className="chapter__text">
          <h2 id="goals">{h.goals.title}</h2>
          <p className="lead">{h.goals.lead}</p>
        </div>
      </section>

      <section className="solid solid--claims">
        <div className="demands claims">
          {h.goals.rows.map(([title, now, must], i) => (
            <article key={title}>
              <h3>{title}</h3>
              <div className="claims__now">
                <h4>{h.goals.now}</h4>
                <p>{now}</p>
                <Ref to={RIGHTS[i]} />
              </div>
              <div className="claims__must">
                <h4>{h.goals.must}</h4>
                <p>{must}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="actions">
          <Link href={`/${lang}/manifest/`} className="btn">{h.goals.position}</Link>
          <Link href={`/${lang}${LAWS_PATH}`} className="btn btn--dark">{t.laws.menu}</Link>
        </div>
      </section>

      <section className="chapter chapter--call" data-shape="door">
        <div className="chapter__text">
          <h2 id="join">{h.join.call.title}</h2>
          <p className="lead">{h.join.call.text}</p>
          <Link href={`/${lang}${APPLY_PATH}`} className="btn">{h.join.button}</Link>
        </div>
      </section>

      <section className="flood flood--xmr">
        <Support lang={lang} t={t.support} genuine={t.org.genuine.title} wallets={URLS.monero} swap={URLS.swap} />
      </section>
    </>
  );
}

/** Слова с дефисом не рвутся на две строки */
function whole(title: string) {
  return title.split(/(\S*-\S*)/).map((part, i) => (i % 2 ? <span key={i} className="whole">{part}</span> : part));
}
