import type { Metadata } from "next";
import Link from "next/link";
import Builder from "@/components/Builder";
import { Pride, Texas, Usa } from "@/components/Flags";
import JsonLd from "@/components/JsonLd";
import Mission from "@/components/Mission";
import Ref from "@/components/Ref";
import Support from "@/components/Support";
import { LAWS_PATH, SCAM_PATH } from "@/lib/cases";
import { docPath } from "@/lib/documents";
import { URLS } from "@/lib/help";
import { getText } from "@/lib/i18n";
import type { LawKey } from "@/lib/law";
import { organization, pageMeta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getText();
  return pageMeta(lang, "/", t.seo.home);
}

// Источники к пунктам. Порядок тот же, что в словарях, в разделе home
const WHY: LawKey[][] = [["uk242"], ["fsc"], [], [], [], []];
const RIGHTS: LawKey[][] = [["dsaBan"], ["takeItDown", "violence"], ["berne", "dmca"], ["payAccounts"], ["victims", "udhrCourt"]];
const RULES: LawKey[][] = [["kluger"], ["barrett"], ["brown"]];

export default async function Home() {
  const { lang, t } = await getText();
  const h = t.home;
  const { terms } = h.join;
  return (
    <>
      <JsonLd graph={organization(lang, t)} />
      <section className="chapter chapter--hero" data-shape="heart">
        <div className="chapter__text">
          <p className="status"><Usa /><Texas /><Pride /><span>{t.org.state[1]}, {t.org.country[1]}</span></p>
          <h1>{whole(h.title)}</h1>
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
          <dl className="facts facts--gives">
            {h.join.needs.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="solid solid--ways">
        <ul className="ways">
          {h.join.ways.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
        </ul>
        <div className="actions">
          <a href="#apply" className="btn">{h.join.button}</a>
        </div>
      </section>

      <section className="flood flood--ultra">
        <div className="member">
          <h2 id="membership">{terms.title}</h2>
          <p className="lead">{terms.lead}</p>
          <ul className="member__who">
            {terms.statuses.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{mails(text)}</p></li>)}
          </ul>
          <div className="member__deal">
            {[[terms.rightsTitle, terms.rights] as const, [terms.dutiesTitle, terms.duties] as const].map(([title, items]) => (
              <div key={title}>
                <h3>{title}</h3>
                <dl>
                  {items.map(([name, text], i) => (
                    <div key={name}>
                      <dt>{name}</dt>
                      <dd>
                        {mails(text)}
                        {items === terms.rights && i === items.length - 1 && <Ref to={["unaRecords", "unaEntity"]} />}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <div className="member__nda">
            <h3>{terms.nda.title}</h3>
            <div>
              {terms.nda.text.map((text) => <p key={text}>{text}</p>)}
              <Link href={`/${lang}${docPath("nda")}`} className="btn btn--dark">{terms.nda.link}</Link>
            </div>
          </div>
          <div className="member__judge">
            <h3>{terms.decisionsTitle}</h3>
            <ol>
              {terms.decisions.map(([title, text]) => <li key={title}><h4>{title}</h4><p>{mails(text)}</p></li>)}
            </ol>
          </div>
          <Link href={`/${lang}${docPath("bylaws")}`} className="btn">{terms.bylaws}</Link>
        </div>
      </section>

      <section className="solid solid--quiz">
        <Builder lang={lang} t={t.builder} program={URLS.protect} exitUrl={t.exitUrl} docs={t.docs} nda={terms.nda.link} />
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

/** Почта Объединения внутри текста становится ссылкой */
function mails(text: string) {
  return text.split(/(\w+@gaycreators\.org)/).map((part, i) => (i % 2 ? <a key={i} href={`mailto:${part}`}>{part}</a> : part));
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
