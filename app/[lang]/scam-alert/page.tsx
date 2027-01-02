import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Report from "@/components/Report";
import Trail from "@/components/Trail";
import { casePath, SCAM_PATH } from "@/lib/cases";
import { docPath } from "@/lib/documents";
import { getText } from "@/lib/i18n";
import { crumbs, pageMeta, webPage } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getText();
  return pageMeta(lang, SCAM_PATH, t.seo.scam);
}

export default async function ScamAlert() {
  const { lang, t } = await getText();
  const s = t.scam;
  const { sendTitle, sendText, letterLabel, send, copyText, copied, manual } = t.builder;
  return (
    <>
      <JsonLd graph={[crumbs(lang, [[s.button, SCAM_PATH]]), webPage("WebPage", lang, SCAM_PATH, t.seo.scam)]} />
      <Trail to={[[s.button]]} />
      <section className="chapter chapter--page" data-shape="alert">
        <div className="chapter__text">
          <h1>{t.seo.scam.title}</h1>
          <p className="lead">{s.lead}</p>
          <div className="actions">
            <a href="#report" className="btn btn--sos">{s.title}</a>
            <a href="#genuine" className="btn btn--dark">{t.org.genuine.title}</a>
          </div>
        </div>
      </section>

      <section className="solid">
        <Report t={s} send={{ sendTitle, sendText, letterLabel, send, copyText, copied, manual }} />
        <p><Link href={`/${lang}${docPath("privacy")}`}>{t.docs.policy}</Link></p>
      </section>

      <section className="flood flood--cyan">
        <div className="limits limits--three">
          <h2>{s.fair.title}</h2>
          <ul>
            {s.fair.items.map(([title, text]) => <li key={title}><b>{title}</b>{linked(text)}</li>)}
          </ul>
        </div>
      </section>

      <section className="flood flood--ultra">
        <div className="limits limits--three">
          <h2>{s.next.title}</h2>
          <ul>
            {s.next.items.map(([title, text]) => <li key={title}><b>{title}</b>{text}</li>)}
          </ul>
          <div className="actions">
            <Link href={`/${lang}${casePath(0)}`} className="btn">{s.guide}</Link>
            <Link href={`/${lang}/protection/`} className="btn btn--dark">{t.nav.all}</Link>
          </div>
        </div>
      </section>
    </>
  );
}

/** Почта Объединения и адрес NCMEC внутри текста становятся ссылками */
function linked(text: string) {
  return text.split(/(\w+@gaycreators\.org|report\.cybertip\.org)/).map((part, i) => (
    i % 2 ? <a key={i} href={part.includes("@") ? `mailto:${part}` : `https://${part}`}>{part}</a> : part
  ));
}
