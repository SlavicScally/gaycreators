import type { Metadata } from "next";
import Link from "next/link";
import Builder from "@/components/Builder";
import { Pride, Texas, Usa } from "@/components/Flags";
import JsonLd from "@/components/JsonLd";
import Mission from "@/components/Mission";
import Ref from "@/components/Ref";
import Support from "@/components/Support";
import { LAWS_PATH, SCAM_PATH } from "@/lib/cases";
import { docPath, DOCS_PATH } from "@/lib/documents";
import { URLS } from "@/lib/help";
import { getText } from "@/lib/i18n";
import type { LawKey } from "@/lib/law";
import { cover, pageMeta, SITE } from "@/lib/seo";
import { MAIL, site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getText();
  return pageMeta(lang, "/", t.seo.home);
}

// Источники к пунктам. Порядок тот же, что в словарях, в разделе home
const WHY: LawKey[][] = [["ilga"], ["uk242", "koap621", "kz"], ["fsc"], [], [], []];
const LEAK: LawKey[][] = [["berne"], [], ["takeItDown", "violence"]];
const RIGHTS: LawKey[][] = [["dsaBan"], ["takeItDown", "violence"], ["berne", "dmca"], ["payAccounts"], ["victims", "udhrCourt"], ["toonen", "ilga"]];
const RULES: LawKey[][] = [["kluger"], ["barrett"], ["brown"]];

export default async function Home() {
  const { lang, t } = await getText();
  const h = t.home;
  return (
    <>
      <JsonLd graph={[
        {
          "@type": "NGO", "@id": `${SITE}/#org`, name: site.name, alternateName: "GCN", url: `${SITE}/`,
          logo: `${SITE}/logo.png`, sameAs: [site.channel], description: t.seo.home.text,
          image: cover(lang).url, address: { "@type": "PostalAddress", addressRegion: "TX", addressCountry: "US" }, areaServed: "Worldwide",
          email: MAIL[0], publishingPrinciples: `${SITE}/en${DOCS_PATH}`, ethicsPolicy: `${SITE}/en${docPath("finance")}`,
          contactPoint: MAIL.map((email, i) => ({ "@type": "ContactPoint", email, contactType: t.org.mail.items[i][0] })),
          slogan: h.title.replace("\u00a0", " "), knowsAbout: [...t.mission.items.map(([title]) => title), ...[t.seo.position, t.seo.protection, t.seo.laws, ...t.seo.cases].map((s) => s.title)],
        },
        {
          "@type": "WebSite", "@id": `${SITE}/#site`, name: site.name, alternateName: "GCN", url: `${SITE}/`,
          inLanguage: lang, publisher: { "@id": `${SITE}/#org` },
        },
      ]} />
      <section className="chapter chapter--hero" data-shape="heart">
        <div className="chapter__text">
          <p className="status"><Usa /><Texas /><Pride /><span>{t.org.state[1]}, {t.org.country[1]}</span></p>
          <h1>{h.title}</h1>
          <p className="lead">{h.lead}</p>
          <div className="actions">
            <a href="#join" className="btn">{h.how}</a>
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
                <div>{text}{WHY[i].length > 0 && <Ref to={WHY[i]} />}</div>
                <p><strong>{h.why.together}</strong>{together}</p>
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

      <section className="chapter" data-shape="links">
        <div className="chapter__text">
          <h2>{h.gives.title}</h2>
          <p className="lead">{h.gives.lead}</p>
          <dl className="facts facts--gives">
            {h.gives.items.map(([title, text], i) => (
              <div key={title} className={i === h.gives.items.length - 1 ? "facts__main" : undefined}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <a href="#join" className="btn">{h.how}</a>
        </div>
      </section>

      <section className="flood flood--ultra">
        <div className="limits limits--three">
          <h2>{h.leak.title}</h2>
          <p className="lead">{h.leak.lead}</p>
          <Items items={h.leak.items} refs={LEAK} />
          <div className="actions">
            <Link href={`/${lang}/protection/#guide`} className="btn">{h.leak.act}</Link>
            <a href={URLS.protect} target="_blank" rel="noreferrer noopener" className="btn btn--dark">{h.leak.prepare}</a>
          </div>
        </div>
      </section>

      <section className="chapter" data-shape="copyright">
        <div className="chapter__text">
          <h2 id="goals">{h.goals.title}</h2>
          <p className="lead">{h.goals.lead}</p>
          <dl className="facts">
            {h.goals.items.map(([title, text], i) => (
              <div key={title} className={i === h.goals.items.length - 1 ? "facts__main" : undefined}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="solid">
        <h2 className="wide">{h.goals.rowsTitle}</h2>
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

      <section className="flood flood--cyan">
        <div className="speech">
          <h2 id="talk">{h.talk.title}</h2>
          <p className="lead">{h.talk.lead}</p>
          <ol className="formula">
            {h.talk.formula.map(([step, example]) => (
              <li key={step}>
                <h3>{step}</h3>
                <blockquote>{example}</blockquote>
              </li>
            ))}
          </ol>
          <Items className="rules" items={h.talk.rules} refs={RULES} />
        </div>
      </section>

      <section className="chapter" data-shape="door">
        <div className="chapter__text">
          <h2 id="join">{h.join.title}</h2>
          <p className="lead">{h.join.lead}</p>
          <dl className="facts">
            <div>
              <dt>{h.join.invite}</dt>
              <dd>{h.join.inviteText}</dd>
            </div>
            <div>
              <dt>{h.join.apply}</dt>
              <dd>
                {h.join.applyText}
                <ul className="needs">
                  {h.join.needs.map((n) => <li key={n}>{n}</li>)}
                </ul>
              </dd>
            </div>
          </dl>
          <p>{h.join.only}</p>
          <a href="#apply" className="btn">{h.join.button}</a>
        </div>
      </section>

      <section className="solid solid--quiz">
        <Builder lang={lang} t={t.builder} program={URLS.protect} exitUrl={t.exitUrl} docs={t.docs} />
      </section>

      <section className="flood flood--xmr">
        <Support lang={lang} t={t.support} wallets={URLS.monero} swap={URLS.swap} />
      </section>
    </>
  );
}

function Items({ items, refs, className }: { items: string[][]; refs: LawKey[][]; className?: string }) {
  return (
    <ul className={className}>
      {items.map(([title, text], i) => (
        <li key={title}>
          <b>{title}</b>
          {text}
          {refs[i].length > 0 && <Ref to={refs[i]} />}
        </li>
      ))}
    </ul>
  );
}
