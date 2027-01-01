import { LAW } from "@/lib/law";
import { getText } from "@/lib/i18n";
import { site } from "@/lib/site";

const ICONS = ["🤝", "⚖️", "🕊️", "🛡️", "🌍"];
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

/** Правовой статус объединения: слева текст, справа реквизиты */
export default async function Legal() {
  const { t: { org } } = await getText();
  return (
    <section className="legal" aria-labelledby="legal">
      <div className="legal__text">
        <h2 id="legal">{org.title}</h2>
        {org.sections.map(([title, text], i) => (
          <article key={title}>
            <span className="legal__icon" aria-hidden="true">{ICONS[i]}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <div className="legal__card">
        <p className="legal__flags"><Usa /><Texas /><Pride /></p>
        <p className="legal__org">{site.name}</p>
        <dl>
          <div><dt><span aria-hidden="true">🏛️</span>{org.form[0]}</dt><dd>{org.form[1]}</dd></div>
          <div><dt><span aria-hidden="true">⭐</span>{org.place[0]}</dt><dd>{org.place[1]}</dd></div>
          <div>
            <dt><span aria-hidden="true">📜</span>{org.law[0]}</dt>
            <dd>{org.law[1]}<br /><a href={LAW.una.url} target="_blank" rel="noreferrer noopener" lang="en">{LAW.una.name}</a></dd>
          </div>
          <div><dt><span aria-hidden="true">📍</span>{org.coords}</dt><dd>31.0° N, 100.0° W</dd></div>
          <div><dt><span aria-hidden="true">🌐</span>{org.site}</dt><dd><a href={site.url}>{new URL(site.url).host}</a></dd></div>
        </dl>
        <p className="legal__rights">© {site.name}. {org.rights}.</p>
      </div>
    </section>
  );
}
