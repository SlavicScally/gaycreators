import Link from "next/link";
import { Fragment } from "react";
import Fake from "@/components/Fake";
import { Pride, Texas, Usa } from "@/components/Flags";
import Ref from "@/components/Ref";
import Seal from "@/components/Seal";
import { LAWS_PATH } from "@/lib/cases";
import { docPath, DOCS_PATH, DOCUMENTS, EFFECTIVE_LONG } from "@/lib/documents";
import { AUTHORITIES, FORMS, LAW, type LawKey } from "@/lib/law";
import { URLS } from "@/lib/help";
import { getText } from "@/lib/i18n";
import { MAIL, site } from "@/lib/site";
import Badge from "@/components/Badge";

// Нормы к пунктам разделов. Порядок тот же, что в словарях, в org.sections
const NORMS: LawKey[][][] = [
  [["una", "unaDefinition"], ["defenders", "texasPetition", "untoc", "victimsUn"], ["unaEntity"], ["federalRule17"], []],
  [
    ["unaSue"], ["unaMembers", "hunt"], ["unaProperty"], ["unaEntity"], ["usRicoSuit"],
    ["firstAmendment", "texasPetition", "usRetaliation"], ["firstAmendment", "usNgo"], ["firstAmendment", "naacp"], ["texasSlapp"],
  ],
  [["udhrAssociation", "iccprAssociation"], ["roberts"], [], ["barrash"], [], ["naacp", "bates"], []],
  [["button"], ["firstAmendment", "texasPetition"], ["defenders"], ["sable", "olesen"], ["mitchell"], ["dmca"], [], ["untoc", "cyberUn"], ["victimsUn", "texasVictims"]],
  [
    ["una"], ["treatyGermany", "treatyNetherlands"], [], [],
    ["hrcComplaint", "echrApplication", "romeStatute", "magnitsky"], ["echrAssociation", "gorzelik", "animalDefenders", "usNgo"],
  ],
];

// Международные акты к пункту 5.4. Порядок тот же, что в словарях, в org.acts
const ACTS: LawKey[] = ["udhrAssociation", "iccprAssociation", "echr", "defenders", "copenhagen", "vienna"];

// Ссылки в конце пунктов «Как отличить нас от подделки». Порядок тот же, что в словарях, в org.genuine.items
const GENUINE: (string | null)[] = [site.channel, null, null, null, `mailto:${MAIL[2]}`, URLS.noToScam, URLS.ic3];

// Нормы к двум абзацам перед этими пунктами
const THREATS: LawKey[][] = [["untoc"], ["usWire", "usIdentity", "usRico"]];

// Три документа, которые по обычаю ищут в самой нижней строке сайта
const BOTTOM = ["privacy", "cookies", "terms"];

/** Официальные контакты, правовой статус, документы и органы. Слева — о чём раздел, справа — почты, реквизиты, статьи и органы */
export default async function Legal() {
  const { lang, t: { org, docs, laws } } = await getText();
  const { un } = org;
  return (
    <div className="legal">
      <section className="legal__row" id="contacts" aria-labelledby="contacts-title">
        <div className="legal__side">
          <Seal />
          <h2 id="contacts-title">{org.mail.title}</h2>
        </div>
        <ul className="mail">
          {org.mail.items.map(([name, text], i) => {
            const [box, host] = MAIL[i].split("@");
            return (
              <li key={name}>
                <div>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </div>
                <a href={`mailto:${MAIL[i]}`}>{box}<wbr /><span>@{host}</span></a>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="legal__row" id="genuine" aria-labelledby="genuine-title">
        <div className="legal__side">
          <Fake />
          <h2 id="genuine-title">{org.genuine.title}</h2>
          {org.genuine.lead.map((text, i) => <Fragment key={text}><p>{text}</p><Ref to={THREATS[i]} /></Fragment>)}
        </div>
        <ul className="genuine">
          {org.genuine.items.map((text, i) => {
            const url = GENUINE[i];
            const out = url?.startsWith("https") ? { target: "_blank", rel: "noreferrer noopener" } : {};
            return <li key={text}>{text}{url && <> <a href={url} {...out}>{i === 0 && <Badge of="telegram" />}{url.replace(/^(mailto:|https:\/\/(www\.)?)|\/$/g, "")}</a></>}{i === 0 && <> <span className="whole">(ID {site.channelId})</span></>}</li>;
          })}
        </ul>
      </section>
      <section className="legal__row" aria-labelledby="legal">
        <div className="legal__side">
          <h2 id="legal">{org.title}</h2>
          <p>{org.form[1]}</p>
          <p className="legal__flags"><Usa /><Texas /><Pride /></p>
        </div>
        <div>
          <dl>
            <div><dt>{org.country[0]}</dt><dd className="legal__place"><Usa />{org.country[1]}</dd></div>
            <div><dt>{org.state[0]}</dt><dd className="legal__place"><Texas />{org.state[1]}</dd></div>
            <div>
              <dt>{org.law[0]}</dt>
              <dd>{org.law[1]}<a href={LAW.una.url} target="_blank" rel="noreferrer noopener" lang="en">{LAW.una.name}</a></dd>
            </div>
            <div>
              <dt>{org.dmca[0]}</dt>
              <dd>{org.dmca[1]}<a href={LAW.dmca.url} target="_blank" rel="noreferrer noopener" lang="en">17 U.S.C. § 512</a></dd>
            </div>
            <div><dt>{org.coords}</dt><dd>31.0°&nbsp;N, 100.0°&nbsp;W</dd></div>
            <div><dt>{org.site}</dt><dd><a href={site.url}>{new URL(site.url).host}</a></dd></div>
          </dl>
          <div className="legal__body">
            {org.sections.map(({ title, items }, i) => (
              <details key={title}>
                <summary><span>§&nbsp;{i + 1}</span><h3>{title}</h3></summary>
                {items.map((text, n) => (
                  <Fragment key={text}>
                    <div className="legal__item">
                      <span>{i + 1}.{n + 1}</span>
                      <p>{text}</p>
                      {NORMS[i][n]?.length > 0 && <Ref to={NORMS[i][n]} />}
                    </div>
                    {i === 4 && n === 2 && (
                      <ul className="legal__list">
                        {FORMS.map(([lang, form, norm], k) => (
                          <li key={lang}><b>{org.countries[k]}</b><span lang={lang}>{form}</span><span lang={lang}>{norm}</span></li>
                        ))}
                      </ul>
                    )}
                    {i === 4 && n === 3 && <ul className="legal__list">{org.acts.map((act, k) => <li key={act}><a href={LAW[ACTS[k]].by?.[lang] ?? LAW[ACTS[k]].url} target="_blank" rel="noreferrer noopener">{act}</a></li>)}</ul>}
                  </Fragment>
                ))}
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="legal__row legal__row--docs" aria-labelledby="documents">
        <div className="legal__side">
          <h2 id="documents">{docs.title}</h2>
          <p>{docs.lead}</p>
          {/* Титульный лист устава. Та же ссылка есть в списке, поэтому от чтения с экрана лист скрыт */}
          <Link className="cover" href={`/${lang}${docPath(DOCUMENTS[0].slug)}`} tabIndex={-1} aria-hidden="true" lang="en">
            <Seal id="cover" />
            <b>{site.name}</b>
            <span>State of Texas, United States of America</span>
            <strong>{DOCUMENTS[0].title}</strong>
            <span>Effective {EFFECTIVE_LONG}</span>
          </Link>
        </div>
        <ul className="shelf">
          {DOCUMENTS.map(({ slug, title }, i) => (
            <li key={slug}>
              <Link href={`/${lang}${docPath(slug)}`}>
                <h3 lang="en">{title}</h3>
                <p>{docs.names[i] && <b>{docs.names[i]}</b>}{docs.about[i]}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <div className="legal__row legal__row--offices">
        <div className="legal__side">
          <h3>{org.authorities}</h3>
          <p>{org.association}<Ref to={["firstAmendment", "naacp"]} /></p>
        </div>
        <section className="un" aria-labelledby="un">
          {/* Глобус свой: эмблему ООН можно ставить только с разрешения */}
          <img src="/icon-globe.svg" alt="" loading="lazy" />
          <h3 id="un">{un.title}</h3>
          <p>{un.text} {un.topics}</p>
          <h4><a href="https://www.ohchr.org/en" target="_blank" rel="noreferrer noopener">{un.name}</a></h4>
          <p>{un.role}</p>
        </section>
        {/* Иконки свои. Печати ведомств и их копии можно ставить только с письменного разрешения, см. justice.gov/legalpolicies */}
        <div className="legal__offices">
          {org.offices.map(([name, text], i) => {
            const [official, url, laws, icon] = AUTHORITIES[i];
            return (
              <article key={name}>
                <img src={`/icon-${icon}.svg`} alt="" loading="lazy" />
                <div>
                  <h4>{name}</h4>
                  {name !== official && <p lang="en">{official}</p>}
                </div>
                <div>
                  <p>{text}</p>
                  <Ref to={laws} />
                  <a href={url} target="_blank" rel="noreferrer noopener">{url.length > 50 ? new URL(url).host.replace("www.", "") : url.replace("https://www.", "")}</a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <div className="legal__rights">
        <p>© {site.name}. {org.rights}.</p>
        <nav aria-label={docs.menu}>
          <Link href={`/${lang}${LAWS_PATH}`}>{laws.menu}</Link>
          <Link href={`/${lang}${DOCS_PATH}`}>{docs.menu}</Link>
          {DOCUMENTS.filter(({ slug }) => BOTTOM.includes(slug)).map(({ slug, short }) => <Link key={slug} href={`/${lang}${docPath(slug)}`} lang="en">{short}</Link>)}
        </nav>
        <p className="legal__place"><Usa /><Texas />{org.state[1]}, {org.country[1]}</p>
      </div>
    </div>
  );
}
