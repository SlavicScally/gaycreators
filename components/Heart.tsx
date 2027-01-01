// Сердце логотипа, которое дорисовывается по мере ответов. Координаты те же, что в lib/shapes.ts
// Ленты длиннее знака: концы срезает clipPath, поэтому углы те же, что у логотипа
const LEFT = "M2 -69L-47 -118A85 85 0 0 0 -167 2L-7 162";
const RIGHT = "M-101 31L48 -118A85 85 0 0 1 168 2L-40 210";

export default function Heart({ progress, mood }: { progress: number; mood: "go" | "stop" | "done" }) {
  const rest = { strokeDashoffset: 1 - progress };
  return (
    <svg className="heart" data-mood={mood} viewBox="-226 -177 453 355" aria-hidden="true">
      <defs>
        <linearGradient id="hl" gradientUnits="userSpaceOnUse" x1="0" y1="-120" x2="-60" y2="150">
          <stop stopColor="#ff45f4" /><stop offset=".55" stopColor="#b408ff" /><stop offset="1" stopColor="#5a10d8" />
        </linearGradient>
        <linearGradient id="hr" gradientUnits="userSpaceOnUse" x1="-70" y1="0" x2="190" y2="10">
          <stop stopColor="#e04cff" /><stop offset=".45" stopColor="#4a62ff" /><stop offset="1" stopColor="#00e4ff" />
        </linearGradient>
        <clipPath id="hcl"><path d="M-240 -190H240V130H-240z" /></clipPath>
        <clipPath id="hcr"><path d="M-240 -190H240V0H-240zM10 0H240V177H-120V131z" /></clipPath>
      </defs>
      <g clipPath="url(#hcl)">
        <path className="heart__track" d={LEFT} />
        <g className="heart__band"><path d={LEFT} pathLength={1} stroke="url(#hl)" style={rest} /></g>
      </g>
      <g clipPath="url(#hcr)">
        <path className="heart__gap" d="M-40 -23.6L48 -118" />
        <path className="heart__track" d={RIGHT} />
        <g className="heart__band"><path d={RIGHT} pathLength={1} stroke="url(#hr)" style={rest} /></g>
      </g>
    </svg>
  );
}
