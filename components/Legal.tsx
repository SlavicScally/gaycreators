import { Fragment } from "react";
import { Pride, Texas, Usa } from "@/components/Flags";
import Ref from "@/components/Ref";
import { AUTHORITIES, FORMS, LAW, UN_OFFICE } from "@/lib/law";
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

/** Правовой статус объединения. Слева — кто мы и о чём раздел, справа — реквизиты, статьи и органы */
export default async function Legal() {
  const { t: { org, guide } } = await getText();
  const { un } = org;
  return (
    <section className="legal" aria-labelledby="legal">
      <div className="legal__row">
        <div className="legal__side">
          <Seal />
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
          <section className="mail" aria-labelledby="contacts">
            <h3 id="contacts">{org.mail.title}</h3>
            <ul>
              {org.mail.items.map(([name, text], i) => (
                <li key={name}>
                  <h4>{name}</h4>
                  <p>{text}</p>
                  <a href={`mailto:${MAIL[i]}`}>{MAIL[i]}</a>
                </li>
              ))}
            </ul>
          </section>
          <div className="legal__body">
            {org.sections.map(({ title, items }, i) => (
              <details key={title} open={i === 0}>
                <summary><span>§&nbsp;{i + 1}</span><h3>{title}</h3></summary>
                {items.map((text, n) => (
                  <Fragment key={text}>
                    <p><span>{i + 1}.{n + 1}</span>{text}</p>
                    {i === 6 && n === 1 && (
                      <ul className="legal__list">
                        {FORMS.map(([lang, form, norm], k) => (
                          <li key={lang}><b>{org.countries[k]}</b><span lang={lang}>{form}</span><span lang={lang}>{norm}</span></li>
                        ))}
                      </ul>
                    )}
                    {i === 6 && n === 2 && <ul className="legal__list">{org.acts.map((act) => <li key={act}>{act}</li>)}</ul>}
                  </Fragment>
                ))}
              </details>
            ))}
          </div>
        </div>
      </div>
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
        <dl className="un__contacts">
          <div><dt>{un.labels.address}</dt><dd lang="en">{UN_OFFICE.address}</dd></div>
          <div><dt>{un.labels.phone}</dt><dd><a href={`tel:${UN_OFFICE.phone.replaceAll(" ", "")}`}>{UN_OFFICE.phone}</a></dd></div>
          <div><dt>{un.labels.email}</dt><dd><a href={`mailto:${UN_OFFICE.email}`}>{UN_OFFICE.email}</a></dd></div>
          <div><dt>{org.site}</dt><dd><a href={UN_OFFICE.url} target="_blank" rel="noreferrer noopener">ohchr.org</a></dd></div>
          <div><dt>{un.labels.complaint}</dt><dd><a href={UN_OFFICE.complaints} target="_blank" rel="noreferrer noopener">complaints.ohchr.org</a></dd></div>
        </dl>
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
    </section>
  );
}
