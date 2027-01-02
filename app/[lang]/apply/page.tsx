import type { Metadata } from "next";
import Link from "next/link";
import Builder from "@/components/Builder";
import JsonLd from "@/components/JsonLd";
import Ref from "@/components/Ref";
import Trail from "@/components/Trail";
import { APPLY_PATH } from "@/lib/cases";
import { docPath } from "@/lib/documents";
import { URLS } from "@/lib/help";
import { getText } from "@/lib/i18n";
import type { LawKey } from "@/lib/law";
import { crumbs, pageMeta, webPage } from "@/lib/seo";

// Источники к правилам общения. Порядок тот же, что в словарях, в разделе home.talk
const RULES: LawKey[][] = [["kluger"], ["barrett"], ["brown"]];

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getText();
  return pageMeta(lang, APPLY_PATH, t.seo.apply);
}

// Короткая ссылка без языка — /apply/, см. app/(entry)/apply
export default async function Apply() {
  const { lang, t } = await getText();
  const { join, gives, talk } = t.home;
  const { button, terms } = join;
  return (
    <>
      <JsonLd graph={[crumbs(lang, [[t.nav.join, APPLY_PATH]]), webPage("WebPage", lang, APPLY_PATH, t.seo.apply)]} />
      <Trail to={[[t.nav.join]]} sections={[[t.builder.form.title, "form"], [gives.title, "gives"], [join.title, "conditions"], [terms.title, "membership"], [terms.complaintsTitle, "complaints"], [talk.title, "talk"]]} />
      <section className="solid solid--quiz" id="form">
        <Builder lang={lang} t={t.builder} program={URLS.protect} exitUrl={t.exitUrl} docs={t.docs} nda={terms.nda.link} bylaws={terms.bylaws} position={t.nav.position} />
      </section>

      <section className="chapter" data-shape="links">
        <div className="chapter__text">
          <h2 id="gives">{gives.title}</h2>
          <p className="lead">{gives.lead}</p>
          <dl className="facts facts--gives">
            {gives.items.map(([title, text], i) => (
              <div key={title} className={i === gives.items.length - 1 ? "facts__main" : undefined}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="chapter" data-shape="door">
        <div className="chapter__text">
          <h2 id="conditions">{join.title}</h2>
          <p className="lead">{join.lead}</p>
          <dl className="facts facts--gives">
            {join.needs.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="solid solid--ways">
        <ul className="ways">
          {join.ways.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
        </ul>
        <div className="actions">
          <a href="#form" className="btn">{button}</a>
        </div>
      </section>

      <section className="flood flood--ultra">
        <div className="member">
          <h2 id="membership">{terms.title}</h2>
          <p className="lead">{terms.lead}</p>
          <ul className="member__who">
            {terms.statuses.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{mails(text)}</p></li>)}
          </ul>
          <div className="member__roles">
            <h3>{terms.rolesTitle}</h3>
            <ul>
              {terms.roles.map(([title, text]) => <li key={title}><h4>{title}</h4><p>{text}</p></li>)}
            </ul>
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
          <div className="member__mail" id="complaints">
            <h3>{terms.complaintsTitle}</h3>
            <ul>
              {terms.complaints.map(([title, text]) => <li key={title}><h4>{title}</h4><p>{mails(text)}</p></li>)}
            </ul>
          </div>
          <Link href={`/${lang}${docPath("bylaws")}`} className="btn">{terms.bylaws}</Link>
        </div>
      </section>

      <section className="flood flood--cyan">
        <div className="speech">
          <h2 id="talk">{talk.title}</h2>
          <p className="lead">{talk.lead}</p>
          <ol className="formula">
            {talk.formula.map(([step, example]) => (
              <li key={step}>
                <h3>{step}</h3>
                <blockquote>{example}</blockquote>
              </li>
            ))}
          </ol>
          <Items className="rules" items={talk.rules} refs={RULES} />
          <div className="actions">
            <a href="#form" className="btn">{button}</a>
          </div>
        </div>
      </section>
    </>
  );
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
