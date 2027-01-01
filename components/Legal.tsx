import { Fragment } from "react";
import { Pride, Texas, Usa } from "@/components/Flags";
import Ref from "@/components/Ref";
import { AUTHORITIES, FORMS, LAW, type LawKey } from "@/lib/law";
import { getText } from "@/lib/i18n";
import { MAIL, site } from "@/lib/site";

// Печать: знак сети одним цветом и надпись по кругу. Чёрная обводка разделяет ленты там, где они перекрещиваются
const LEFT = "M322 250 273 201A85 85 0 1 0 153 321L313 481";
const RIGHT = "M219 350 368 201A85 85 0 1 1 488 321L280 529";
const Seal = () => (
  <svg className="seal" viewBox="-101 -101 202 202" aria-hidden="true">
    <defs>
      <path id="seal-top" d="M-76 0A76 76 0 0 1 76 0" />
      <path id="seal-bottom" d="M-88 0A88 88 0 0 0 88 0" />
      <clipPath id="seal-a"><path d="M0 0h640v449H0z" /></clipPath>
      <clipPath id="seal-b"><path d="M0 0h640v319H0zM330 319h310v177H200V450z" /></clipPath>
    </defs>
    <circle r="99.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <g transform="translate(0 2) scale(.2) translate(-320 -319)" fill="none" stroke="currentColor" strokeWidth="62">
      <path clipPath="url(#seal-a)" d={LEFT} />
      <g clipPath="url(#seal-b)">
        <path className="seal__gap" strokeWidth="90" d="M240 329 368 201M420 389 280 529" />
        <path d={RIGHT} />
      </g>
    </g>
    <text textAnchor="middle"><textPath href="#seal-top" startOffset="50%">GAY CREATOR NETWORK</textPath></text>
    <text textAnchor="middle"><textPath href="#seal-bottom" startOffset="50%">TEXAS ★ USA</textPath></text>
  </svg>
);

// Нормы к пунктам разделов. Порядок тот же, что в словарях, в org.sections
const NORMS: LawKey[][][] = [
  [["una", "unaDefinition"], ["defenders"], ["unaEntity"], ["federalRule17"], []],
  [
    ["unaSue"], ["unaMembers", "hunt"], ["unaProperty"], ["unaEntity"], ["usRicoSuit"],
    ["firstAmendment", "texasPetition", "usRetaliation"], ["firstAmendment", "usNgo"], ["firstAmendment", "naacp"], ["texasSlapp"],
  ],
  [["udhrAssociation", "iccprAssociation"], ["roberts"], [], ["barrash"], [], ["naacp", "bates"], []],
  [["button"], ["firstAmendment", "texasPetition"], ["defenders"], ["sable", "olesen"], ["mitchell"], ["dmca"], []],
  [
    ["una"], ["treatyGermany", "treatyNetherlands"], [], [],
    ["hrcComplaint", "echrApplication", "romeStatute", "magnitsky"], ["gorzelik", "animalDefenders", "usNgo"], ["vienna"],
  ],
];

// Международные акты к пункту 5.4. Порядок тот же, что в словарях, в org.acts
const ACTS: LawKey[] = ["udhrAssociation", "iccprAssociation", "echr", "defenders", "copenhagen", "vienna"];

/** Официальные контакты и правовой статус. Слева — о чём раздел, справа — почты, реквизиты, статьи и органы */
export default async function Legal() {
  const { lang, t: { org, guide } } = await getText();
  const { un } = org;
  return (
    <div className="legal">
      <section className="legal__row" aria-labelledby="contacts">
        <div className="legal__side">
          <Seal />
          <h2 id="contacts">{org.mail.title}</h2>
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
              <details key={title} open={i < 2}>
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
          <h4>{un.name}</h4>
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
                  <a href={url} target="_blank" rel="noreferrer noopener">{icon === "cyber" ? guide.links.ic3 : url.length > 50 ? new URL(url).host.replace("www.", "") : url.replace("https://www.", "")}</a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <div className="legal__rights">
        <p>© {site.name}. {org.rights}.</p>
        <p className="legal__place"><Usa /><Texas />{org.state[1]}, {org.country[1]}</p>
      </div>
    </div>
  );
}
