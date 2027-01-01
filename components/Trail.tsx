import Link from "next/link";
import { getText } from "@/lib/i18n";
import Back from "./Back";
import Jump from "./Jump";

/** Закреплённая строка: «Назад», путь до страницы и её разделы. Последний пункт — сама страница, без адреса */
export default async function Trail({ to, sections }: { to: [label: string, path?: string][]; sections?: [label: string, id: string][] }) {
  const { lang, t } = await getText();
  const steps: [string, string?][] = [[t.nav.start, "/"], ...to];
  const parent = steps[steps.length - 2][1];
  return (
    <div className="trail">
      <Back href={`/${lang}${parent}`} label={t.nav.back} />
      <nav aria-label={t.nav.path}>
        <ol>
          {steps.map(([label, path]) => (
            <li key={label}>
              {path ? <Link href={`/${lang}${path}`}>{label}</Link> : <span aria-current="page">{label}</span>}
            </li>
          ))}
        </ol>
      </nav>
      {sections && <Jump label={t.nav.sections} to={sections} />}
    </div>
  );
}
