import Logo from "@/components/Logo";

// Слева настоящий знак сети с галочкой, справа подделка: пустой контур, разрезанный на съехавшие полосы, с крестом
const LEFT = "M322 250 273 201A85 85 0 1 0 153 321L313 481";
const RIGHT = "M219 350 368 201A85 85 0 1 1 488 321L280 529";
/** Полосы подделки: верх, высота, сдвиг */
const STRIPS = [[130, 96, -14], [232, 62, 26], [300, 84, -24], [390, 118, 12]];

export default function Fake() {
  return (
    <div className="fake" aria-hidden="true">
      <div>
        <Logo id="genuine" />
        <svg className="fake__mark" viewBox="0 0 40 40"><path d="M0 0h40v28L28 40H0z" /><path d="m10 20 7 7 13-14" /></svg>
      </div>
      <div>
        <svg className="logo" viewBox="92 140 456 358">
          <defs>
            <clipPath id="fake-a"><path d="M0 0h640v449H0z" /></clipPath>
            <clipPath id="fake-b"><path d="M0 0h640v319H0zM330 319h310v177H200V450z" /></clipPath>
            {STRIPS.map(([y, h], i) => <clipPath key={y} id={`fake-${i}`}><path d={`M0 ${y}h640v${h}H0z`} /></clipPath>)}
            <g id="fake-heart" fill="none">
              {[["a", LEFT], ["b", RIGHT]].map(([clip, d]) => (
                <g key={clip} clipPath={`url(#fake-${clip})`}>
                  <path stroke="#fff" strokeWidth="66" d={d} />
                  <path stroke="#000" strokeWidth="57" d={d} />
                </g>
              ))}
            </g>
          </defs>
          {STRIPS.map(([y, , shift], i) => <g key={y} transform={`translate(${shift})`}><use href="#fake-heart" clipPath={`url(#fake-${i})`} /></g>)}
        </svg>
        <svg className="fake__mark" viewBox="0 0 40 40"><path d="M0 0h40v28L28 40H0z" /><path d="m12 12 16 16M28 12 12 28" /></svg>
      </div>
    </div>
  );
}
