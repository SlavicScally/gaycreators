import Link from "next/link";
import { getText } from "@/lib/i18n";
import Back from "./Back";

/** Закреплённая строка: «Назад» и путь до страницы. Последний пункт — сама страница, без адреса */
export default async function Trail({ to }: { to: [label: string, path?: string][] }) {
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
    </div>
  );
}
