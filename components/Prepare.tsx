import { URLS } from "@/lib/help";
import { getText } from "@/lib/i18n";

/** Блок о программе защиты контента */
export default async function Prepare({ className }: { className: string }) {
  const { t } = await getText();
  const p = t.protection.prepare;
  return (
    <section className={`flood ${className}`}>
      <div className="limits">
        <h2 id="prepare">{p.title}</h2>
        <p className="lead">{p.lead}</p>
        <ul>
          {p.items.map(([title, text]) => (
            <li key={title}><b>{title}</b>{text}</li>
          ))}
        </ul>
        <a href={URLS.protect} target="_blank" rel="noreferrer noopener" className="btn">{p.button}</a>
      </div>
    </section>
  );
}
