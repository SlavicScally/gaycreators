import { getText } from "@/lib/i18n";
import { LAW, type LawKey } from "@/lib/law";

export default async function Ref({ to }: { to: LawKey | readonly LawKey[] }) {
  const { lang, t } = await getText();
  const names: Partial<Record<LawKey, string>> = t.law;
  const keys = typeof to === "string" ? [to] : to;
  return (
    <span className="refs">
      {keys.map((k) => (
        <a key={k} href={LAW[k].by?.[lang] ?? LAW[k].url} target="_blank" rel="noreferrer noopener">
          {names[k] ?? LAW[k].name}
        </a>
      ))}
    </span>
  );
}
