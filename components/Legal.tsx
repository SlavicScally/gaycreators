import { Fragment } from "react";
import { FORMS, LAW } from "@/lib/law";
import { getText } from "@/lib/i18n";
import { site } from "@/lib/site";

const STAR = "M0-1 .225-.309H.951L.363.118.588.809 0 .382-.588.809-.363.118-.951-.309H-.225Z";

// Флаги нарисованы: в Windows вместо эмодзи-флагов видны буквы «US», а у Техаса эмодзи нет
const Usa = () => (
  <svg className="flag" viewBox="0 0 57 39" aria-hidden="true">
    <path fill="#fff" d="M0 0h57v39H0z" />
    <path stroke="#b31942" strokeWidth="3" d="M0 1.5h57M0 7.5h57M0 13.5h57M0 19.5h57M0 25.5h57M0 31.5h57M0 37.5h57" />
    <path fill="#0a3161" d="M0 0h26v21H0z" />
    {Array.from({ length: 9 }, (_, row) =>
      Array.from({ length: row % 2 ? 5 : 6 }, (_, i) => (
        <path key={`${row}-${i}`} fill="#fff" d={STAR} transform={`translate(${(row % 2 ? 4.33 : 2.17) + i * 4.33} ${2.1 + row * 2.1}) scale(1.1)`} />
      )),
    )}
  </svg>
);
const Texas = () => (
  <svg className="flag" viewBox="0 0 57 39" aria-hidden="true">
    <path fill="#fff" d="M0 0h57v39H0z" />
    <path fill="#bf0d3e" d="M19 19.5h38V39H19z" />
    <path fill="#00205b" d="M0 0h19v39H0z" />
    <path fill="#fff" d={STAR} transform="translate(9.5 19.5) scale(7.2)" />
  </svg>
);
const Pride = () => (
  <svg className="flag" viewBox="0 0 57 39" aria-hidden="true">
    {["#e40303", "#ff8c00", "#ffed00", "#008026", "#004dff", "#750787"].map((c, i) => (
      <path key={c} fill={c} d={`M0 ${i * 6.5}h57v6.5H0z`} />
    ))}
  </svg>
);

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
                  {i === 5 && n === 1 && (
                    <ul className="legal__list">
                      {FORMS.map(([lang, form, norm], k) => (
                        <li key={lang}><b>{org.countries[k]}</b><span lang={lang}>{form}</span><span lang={lang}>{norm}</span></li>
                      ))}
                    </ul>
                  )}
                  {i === 5 && n === 2 && <ul className="legal__list">{org.acts.map((act) => <li key={act}>{act}</li>)}</ul>}
                </Fragment>
              ))}
            </details>
          ))}
        </div>
      </div>
      <div className="legal__rights">
        <p>© {site.name}. {org.rights}.</p>
        <p className="legal__place"><Usa /><Texas />{org.state[1]}, {org.country[1]}</p>
      </div>
    </section>
  );
}
