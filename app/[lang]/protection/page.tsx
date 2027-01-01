import type { Metadata } from "next";
import { Links } from "@/components/Guide";
import JsonLd from "@/components/JsonLd";
import Letter from "@/components/Letter";
import Ref from "@/components/Ref";
import { casePath, LAWS } from "@/lib/cases";
import { EVIDENCE, HELP_URLS, NGO_URLS, SAFETY_URLS, URLS } from "@/lib/help";
import { getText } from "@/lib/i18n";
import { crumbs, pageMeta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getText();
  return pageMeta(lang, "/protection/", t.seo.protection);
}

export default async function Protection() {
  const { lang, t } = await getText();
  const p = t.protection;
  const { sample, copy, copied, manual } = t.guide;
  return (
    <>
      <JsonLd graph={[crumbs(lang, [[t.nav.protection, "/protection/"]])]} />
      <section className="chapter chapter--page" data-shape="copyright">
        <div className="chapter__text">
          <h1>{t.seo.protection.title}</h1>
          <p className="lead">{p.lead}</p>
          <div className="actions">
            <a href="#guide" className="btn">{p.choose}</a>
            <a href="#help" className="btn btn--dark">{p.who}</a>
          </div>
        </div>
      </section>
      <section className="solid" id="guide">
        <h2 className="wide">{t.guide.title}</h2>
        <div className="demands">
          {t.guide.cases.map((c, i) => (
            <article key={c.title}>
              <h3>{c.title}</h3>
              <div>
                <p>{t.seo.cases[i].text}</p>
                <Links to={[[t.seo.cases[i].title, `/${lang}${casePath(i)}`]]} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="flood flood--magenta" id="prepare">
        <div className="limits">
          <h2>{p.prepare.title}</h2>
          <p className="lead">{p.prepare.lead}</p>
          <ul>
            {p.prepare.items.map(([title, text]) => (
              <li key={title}><b>{title}</b>{text}</li>
            ))}
          </ul>
          <a href={URLS.protect} target="_blank" rel="noreferrer noopener" className="btn">{p.prepare.button}</a>
        </div>
      </section>

      <section className="solid" id="evidence">
        <h2 className="wide">{t.evidence.title}</h2>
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

      <section className="solid" id="help">
        <h2 className="wide">{p.who}</h2>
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

      <section className="solid" id="ngo">
        <h2 className="wide">{t.ngo.title}</h2>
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
              <Letter id="ngo" t={{ sample, copy, copied, manual }} />
              <div className="guide__warn">
                <p>{t.ngo.warn}</p>
                <Links to={[[t.safety.items[0].links[0], SAFETY_URLS[0][0]], [t.safety.more, "#safety"]]} />
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="solid" id="safety">
        <h2 className="wide">{t.safety.title}</h2>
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

      <section className="flood flood--ultra">
        <div className="limits">
          <h2>{p.law.title}</h2>
          <p className="lead">{p.law.lead}</p>
          <ul>
            {p.law.items.map(([title, text], i) => (
              <li key={title}><b>{title}</b>{text}<Ref to={LAWS[i]} /></li>
            ))}
          </ul>
          <p>{p.law.note}</p>
        </div>
      </section>
    </>
  );
}
