import { Fragment } from "react";
import { Pride, STAR, Texas, Usa } from "@/components/Flags";
import { AUTHORITIES, FORMS, LAW } from "@/lib/law";
import { getText } from "@/lib/i18n";
import { site } from "@/lib/site";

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

// Свои знаки для госорганов. Их печати ставить нельзя: Минюст США требует письменное разрешение (justice.gov/legalpolicies), печать Техаса защищает Bus. & Com. Code § 17.08
const EMBLEMS = [
  // Капитолий со звездой
  <svg key="texas" viewBox="0 0 96 96" aria-hidden="true">
    <path className="emblem__fill" d={STAR} transform="translate(48 13) scale(10)" />
    <path d="M48 23v6M29 47a19 18 0 0 1 38 0M23 47h50M23 54h50M30 54v22M42 54v22M54 54v22M66 54v22M20 76h56M13 84h70" />
  </svg>,
  // Весы правосудия
  <svg key="usa" viewBox="0 0 96 96" aria-hidden="true">
    <circle className="emblem__fill" cx="48" cy="13" r="4" />
    <path d="M48 17v67M19 27h58M19 27 7 57h24zM77 27 65 57h24zM7 57a12 10 0 0 0 24 0M65 57a12 10 0 0 0 24 0M36 77h24M28 84h40" />
  </svg>,
];

/** Правовой статус объединения. Шапка со столбцом «§» — так оформляют судебные документы в Техасе */
export default async function Legal() {
  const { t: { org } } = await getText();
  return (
    <section className="legal" aria-labelledby="legal">
      <div className="legal__caption">
        <div className="legal__party">
          <h2 id="legal">{org.title}</h2>
          <p>{org.form[1]}</p>
          <p className="legal__flags"><Usa /><Texas /><Pride /></p>
        </div>
        <div className="legal__marks" aria-hidden="true">{"§ ".repeat(24)}</div>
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
      </div>
      <div className="legal__body">
        <Seal />
        <div>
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
      <div className="legal__offices">
        <h3>{org.authorities}</h3>
        {org.offices.map(([name, text], i) => (
          <a key={name} href={AUTHORITIES[i][1]} target="_blank" rel="noreferrer noopener">
            {EMBLEMS[i]}
            <span>
              <b>{name}</b>
              {name !== AUTHORITIES[i][0] && <span lang="en">{AUTHORITIES[i][0]}</span>}
              <span>{text}</span>
              <u>{new URL(AUTHORITIES[i][1]).host.replace("www.", "")}</u>
            </span>
          </a>
        ))}
      </div>
      <div className="legal__rights">
        <p>© {site.name}. {org.rights}.</p>
        <p className="legal__place"><Usa /><Texas />{org.state[1]}, {org.country[1]}</p>
      </div>
    </section>
  );
}
