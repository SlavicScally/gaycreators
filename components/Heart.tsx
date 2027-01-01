// Сердце логотипа, которое дорисовывается по мере ответов. Координаты те же, что в lib/shapes.ts
const LEFT = "M2 -69L-47 -118A85 85 0 0 0 -167 2L-40 129";
const RIGHT = "M-62 0L48 -118A85 85 0 0 1 168 2L-6 176";

export default function Heart({ progress, mood }: { progress: number; mood: "go" | "stop" | "done" }) {
  const rest = { strokeDashoffset: 1 - progress };
  return (
    <svg className="heart" data-mood={mood} viewBox="-226 -180 456 412" aria-hidden="true">
      <defs>
        <linearGradient id="hl" gradientUnits="userSpaceOnUse" x1="0" y1="-120" x2="-60" y2="150">
          <stop stopColor="#ff45f4" /><stop offset=".55" stopColor="#b408ff" /><stop offset="1" stopColor="#5a10d8" />
        </linearGradient>
        <linearGradient id="hr" gradientUnits="userSpaceOnUse" x1="-70" y1="0" x2="190" y2="10">
          <stop stopColor="#e04cff" /><stop offset=".45" stopColor="#4a62ff" /><stop offset="1" stopColor="#00e4ff" />
        </linearGradient>
      </defs>
      <g className="heart__track"><path d={LEFT} /><path d={RIGHT} /></g>
      <g className="heart__band">
        <path d={LEFT} pathLength={1} stroke="url(#hl)" style={rest} />
        <path d={RIGHT} pathLength={1} stroke="url(#hr)" style={rest} />
      </g>
    </svg>
  );
}
