import Ref from "@/components/Ref";
import { getText } from "@/lib/i18n";
import type { LawKey } from "@/lib/law";

// Источники к целям. Порядок тот же, что в словарях, в разделе mission
const SOURCES: LawKey[][] = [
  ["udhr", "iccpr", "yogyakarta", "berne", "sable"],
  ["unaMembers", "hunt", "button"],
  ["firstAmendment", "texasPetition", "usLobbying", "texasLobbying"],
  ["untoc", "cyberUn", "usRicoSuit", "victimsUn", "victims"],
  ["udhrDemocracy", "iccprDemocracy", "iccprAssociation", "defenders", "copenhagen", "usDemocracy"],
];

/** Цели Объединения: на главной и на странице правовой позиции */
export default async function Mission() {
  const { t: { mission } } = await getText();
  return (
    <section className="solid">
      <h2 id="mission" className="wide">{mission.title}</h2>
      <div className="demands">
        {mission.items.map(([title, text], i) => (
          <article key={title}>
            <h3>{title}</h3>
            <div>
              <p>{text}</p>
              <Ref to={SOURCES[i]} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
