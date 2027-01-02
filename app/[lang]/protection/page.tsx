import type { Metadata } from "next";
import Link from "next/link";
import { Links } from "@/components/Guide";
import JsonLd from "@/components/JsonLd";
import Letter from "@/components/Letter";
import Prepare from "@/components/Prepare";
import Ref from "@/components/Ref";
import Trail from "@/components/Trail";
import { CASES, casePath, LAWS, LAWS_PATH } from "@/lib/cases";
import { EVIDENCE, HELP_URLS, NGO_URLS, SAFETY_URLS } from "@/lib/help";
import { getText } from "@/lib/i18n";
import type { LawKey } from "@/lib/law";
import { ngo } from "@/lib/letters";
import { crumbs, pageMeta, webPage } from "@/lib/seo";

// Источники к пунктам. Порядок тот же, что в словарях, в protection.leak
const LEAK: LawKey[][] = [[], ["berne"], ["dmca"], ["mitchell", "victimsUn"]];

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getText();
  return pageMeta(lang, "/protection/", t.seo.protection);
}

export default async function Protection() {
  const { lang, t } = await getText();
  const p = t.protection;
  const { sample, fill, copy, copied, manual } = t.guide;
  return (
    <>
      <JsonLd graph={[crumbs(lang, [[t.nav.protection, "/protection/"]]), webPage("CollectionPage", lang, "/protection/", t.seo.protection)]} />
      <Trail to={[[t.nav.sos]]} sections={[
        [t.guide.steps, "guide"], [p.who, "help"], [t.ngo.title, "ngo"], [t.evidence.title, "evidence"],
        [t.safety.title, "safety"], [p.prepare.title, "prepare"], [p.law.title, "law"],
      ]} />
      <section className="chapter chapter--page chapter--sos" data-shape="copyright">
        <div className="chapter__text">
          <h1>{t.seo.protection.title}</h1>
          <p className="lead">{p.lead}</p>
          <nav className="pick" aria-label={t.guide.group}>
            {t.guide.cases.map((c, i) => <a key={c.title} href={`#${CASES[i].slug}`}>{c.title}</a>)}
          </nav>
        </div>
      </section>

      <section className="flood flood--ultra">
        <div className="limits">
          <h2>{p.leak.title}</h2>
          <p className="lead">{p.leak.lead}</p>
          <ul>
            {p.leak.items.map(([title, text], i) => (
              <li key={title}><b>{title}</b>{text}{LEAK[i].length > 0 && <Ref to={LEAK[i]} />}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="solid">
        <div className="onpage">
          <p>{t.nav.here}:</p>
          <Links to={[
            [p.who, "#help"], [t.ngo.title, "#ngo"], [t.evidence.title, "#evidence"],
            [t.safety.title, "#safety"], [p.prepare.title, "#prepare"], [p.law.title, "#law"],
          ]} />
        </div>
        <h2 className="wide" id="guide">{t.guide.steps}</h2>
        <div className="demands todos">
          {t.guide.cases.map((c, i) => (
            <article key={c.title} id={CASES[i].slug}>
              <h3>{c.title}</h3>
              <div>
                <ol className="todo">
                  {c.steps.map(([title], n) => (
                    <li key={title}><Link href={`/${lang}${casePath(i)}#step-${n + 1}`}>{title}</Link></li>
                  ))}
                </ol>
                <Link href={`/${lang}${casePath(i)}`} className="btn">{t.nav.full}</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="solid">
        <h2 className="wide" id="help">{p.who}</h2>
        <div className="demands help">
          {t.help.map((h, i) => (
            <article key={h.name}>
              <div>
                <h3>{h.what}</h3>
                <p className="help__name">{h.name}</p>
              </div>
              <div>
                <p>{h.how}</p>
                <p className="help__limit">{h.limit}</p>
                <Links to={h.links.map((label, n) => [label, HELP_URLS[i][n]])} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="solid">
        <h2 className="wide" id="ngo">{t.ngo.title}</h2>
        <div className="demands help">
          {t.ngo.items.map((n, i) => (
            <article key={n.name}>
              <div>
                <h3>{n.what}</h3>
                <p className="help__name">{n.name}</p>
              </div>
              <div>
                <p>{n.how}</p>
                <p className="help__limit">{n.limit}</p>
                <Links to={[[n.link, NGO_URLS[i]]]} />
              </div>
            </article>
          ))}
          <article>
            <h3>{t.ngo.write[0]}</h3>
            <div>
              <p>{t.ngo.write[1]}</p>
              <Letter text={ngo} t={{ sample, fill, copy, copied, manual }} />
              <div className="guide__warn">
                <p>{t.ngo.warn}</p>
                <Links to={[[t.safety.items[0].links[0], SAFETY_URLS[0][0]], [t.safety.more, "#safety"]]} />
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="solid">
        <h2 className="wide" id="evidence">{t.evidence.title}</h2>
        <p className="lead">{t.evidence.lead}</p>
        <div className="demands help">
          {t.evidence.items.map((e, i) => (
            <article key={e.where}>
              <div>
                <h3>{e.where}</h3>
                <p className="help__name">{EVIDENCE[i].name}</p>
              </div>
              <div>
                <p>{e.how}</p>
                <p className="help__limit">{e.price}</p>
                <Links to={[[t.evidence.open, EVIDENCE[i].url]]} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="solid">
        <h2 className="wide" id="safety">{t.safety.title}</h2>
        <div className="demands help">
          {t.safety.items.map((s, i) => (
            <article key={s.title}>
              <h3>{s.title}</h3>
              <div>
                <p>{s.text}</p>
                <Links to={s.links.map((label, n) => [label, SAFETY_URLS[i][n]])} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <Prepare className="flood--magenta" />

      <section className="flood flood--ultra">
        <div className="limits">
          <h2 id="law">{p.law.title}</h2>
          <p className="lead">{p.law.lead}</p>
          <ul>
            {p.law.items.map(([title, text], i) => (
              <li key={title}><b>{title}</b>{text}<Ref to={LAWS[i]} /></li>
            ))}
          </ul>
          <p>{p.law.note}</p>
          <Link href={`/${lang}${LAWS_PATH}`} className="btn">{t.laws.all}</Link>
        </div>
      </section>
    </>
  );
}
