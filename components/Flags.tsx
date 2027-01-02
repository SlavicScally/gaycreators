import type { Country } from "@/lib/rights";

const STAR = "M0-1 .225-.309H.951L.363.118.588.809 0 .382-.588.809-.363.118-.951-.309H-.225Z";

// Флаги нарисованы: в Windows вместо эмодзи-флагов видны буквы «US», а у Техаса эмодзи нет
export const Usa = () => (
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
export const Texas = () => (
  <svg className="flag" viewBox="0 0 57 39" aria-hidden="true">
    <path fill="#fff" d="M0 0h57v39H0z" />
    <path fill="#bf0d3e" d="M19 19.5h38V39H19z" />
    <path fill="#00205b" d="M0 0h19v39H0z" />
    <path fill="#fff" d={STAR} transform="translate(9.5 19.5) scale(7.2)" />
  </svg>
);
export const Pride = () => (
  <svg className="flag" viewBox="0 0 57 39" aria-hidden="true">
    {["#e40303", "#ff8c00", "#ffed00", "#008026", "#004dff", "#750787"].map((c, i) => (
      <path key={c} fill={c} d={`M0 ${i * 6.5}h57v6.5H0z`} />
    ))}
  </svg>
);

/** Полосы: цвет и ширина в долях. По умолчанию горизонтальные */
const Stripes = ({ of, down }: { of: [string, number?][]; down?: true }) => {
  const sum = of.reduce((s, [, n = 1]) => s + n, 0);
  const size = down ? 57 : 39;
  return of.map(([color, n = 1], i) => {
    const at = (of.slice(0, i).reduce((s, [, w = 1]) => s + w, 0) / sum) * size;
    return down
      ? <path key={i} fill={color} d={`M${at} 0h${(n / sum) * size}v39H${at}z`} />
      : <path key={i} fill={color} d={`M0 ${at}h57v${(n / sum) * size}H0z`} />;
  });
};
const Star = ({ x, y, r, fill = "#fff" }: { x: number; y: number; r: number; fill?: string }) => (
  <path fill={fill} d={STAR} transform={`translate(${x} ${y}) scale(${r})`} />
);
const Jack = () => (
  <>
    <path fill="#012169" d="M0 0h57v39H0z" />
    <path stroke="#fff" strokeWidth="7.8" d="M0 0l57 39M57 0L0 39" />
    <path stroke="#c8102e" strokeWidth="2.8" d="M0 0l57 39M57 0L0 39" />
    <path stroke="#fff" strokeWidth="13" d="M28.5 0v39M0 19.5h57" />
    <path stroke="#c8102e" strokeWidth="7.8" d="M28.5 0v39M0 19.5h57" />
  </>
);

/** Скандинавский крест: поле, крест и, если есть, узкий крест внутри */
const Nordic = ({ field, cross, inner }: { field: string; cross: string; inner?: string }) => (
  <>
    <path fill={field} d="M0 0h57v39H0z" />
    <path stroke={cross} strokeWidth="8" d="M20 0v39M0 19.5h57" />
    {inner && <path stroke={inner} strokeWidth="4" d="M20 0v39M0 19.5h57" />}
  </>
);
const Field = ({ fill }: { fill: string }) => <path fill={fill} d="M0 0h57v39H0z" />;
/** Полумесяц: круг и круг цвета фона поверх */
const Moon = ({ x, y, r, fill, back, shift = 0.28 }: { x: number; y: number; r: number; fill: string; back: string; shift?: number }) => (
  <><circle cx={x} cy={y} r={r} fill={fill} /><circle cx={x + r * shift} cy={y} r={r * 0.8} fill={back} /></>
);
/** Щит вместо мелкого герба */
const Shield = ({ x, y, fill, edge = "#fff" }: { x: number; y: number; fill: string; edge?: string }) => (
  <path fill={fill} stroke={edge} strokeWidth="1.2" d={`M${x - 4.5} ${y - 6}h9v6.5a4.5 5 0 01-9 0z`} />
);

const FLAGS = {
  RU: <Stripes of={[["#fff"], ["#0039a6"], ["#d52b1e"]]} />,
  EU: (
    <>
      <path fill="#039" d="M0 0h57v39H0z" />
      {Array.from({ length: 12 }, (_, i) => (
        <Star key={i} x={+(28.5 + 13 * Math.sin((i * Math.PI) / 6)).toFixed(2)} y={+(19.5 - 13 * Math.cos((i * Math.PI) / 6)).toFixed(2)} r={2.2} fill="#fc0" />
      ))}
    </>
  ),
  GB: <Jack />,
  CA: (
    <>
      <Stripes down of={[["#d80621"], ["#fff", 2], ["#d80621"]]} />
      <path fill="#d80621" d="M28.5 6l-2.6 4.8-2.8-1.4 1.3 7-3.4-3.6-.6 1.9-4-.8 1.3 3.9-1.5.8 6.6 5.3-.8 2.3 5.9-1-.3 6h1.8l-.3-6 5.9 1-.8-2.3 6.6-5.3-1.5-.8 1.3-3.9-4 .8-.6-1.9-3.4 3.6 1.3-7-2.8 1.4z" />
    </>
  ),
  AU: (
    <>
      <path fill="#012169" d="M0 0h57v39H0z" />
      <svg width="28.5" height="19.5" viewBox="0 0 57 39"><Jack /></svg>
      <Star x={14.2} y={29.5} r={5} /><Star x={42.7} y={32} r={2.8} /><Star x={35.5} y={18} r={2.8} /><Star x={42.7} y={7} r={2.8} /><Star x={49.3} y={15} r={2.8} /><Star x={45.8} y={21} r={1.5} />
    </>
  ),
  DE: <Stripes of={[["#000"], ["#d00"], ["#ffce00"]]} />,
  FR: <Stripes down of={[["#002395"], ["#fff"], ["#ed2939"]]} />,
  ES: (
    <>
      <Stripes of={[["#aa151b"], ["#f1bf00", 2], ["#aa151b"]]} />
      <path fill="#aa151b" d="M14 14.5h9v6.5a4.5 4.5 0 01-9 0zM15 11.5h7v2h-7z" />
      <path fill="#fff" d="M18.5 15.5h3.5v4h-3.5zM15 19.5h3.5v4.2a3.5 3.5 0 01-3.5-3z" />
    </>
  ),
  IT: <Stripes down of={[["#009246"], ["#fff"], ["#ce2b37"]]} />,
  NL: <Stripes of={[["#ae1c28"], ["#fff"], ["#21468b"]]} />,
  PT: (
    <>
      <Stripes down of={[["#060", 2], ["#f00", 3]]} />
      <circle cx="22.8" cy="19.5" r="7.5" fill="none" stroke="#ff0" strokeWidth="2" />
      <path fill="#fff" stroke="#f00" strokeWidth="1.6" d="M18.8 15h8v5.5a4 4 0 01-8 0z" />
      <path stroke="#039" strokeWidth="1.5" d="M22.8 16.3v6M20.4 19.2h4.8" />
    </>
  ),
  PL: <Stripes of={[["#fff"], ["#dc143c"]]} />,
  AT: <Stripes of={[["#ed2939"], ["#fff"], ["#ed2939"]]} />,
  IE: <Stripes down of={[["#169b62"], ["#fff"], ["#ff883e"]]} />,
  BR: (
    <>
      <path fill="#009c3b" d="M0 0h57v39H0z" />
      <path fill="#ffdf00" d="M28.5 4L52 19.5 28.5 35 5 19.5z" />
      <circle cx="28.5" cy="19.5" r="8.5" fill="#002776" />
      <path fill="none" stroke="#fff" strokeWidth="1.7" d="M20.4 17.6c6-1 12 .8 16 4.6" />
    </>
  ),
  MX: (
    <>
      <Stripes down of={[["#006847"], ["#fff"], ["#ce1126"]]} />
      <path fill="none" stroke="#006847" strokeWidth="1.6" d="M23 21a5.5 5.5 0 0011 0" />
      <path fill="#8a5a2b" d="M25 15.5c2-2.5 5.5-2.5 6.5 0l1.8.8-2 1c.3 2.7-1 4.7-3.300 5.700.3-1.500 0-2.600-.8-3.500-1.300-.8-2.200-2.200-2.200-4z" />
    </>
  ),
  AR: (
    <>
      <Stripes of={[["#74acdf"], ["#fff"], ["#74acdf"]]} />
      <Star x={28.5} y={19.5} r={5} fill="#f6b40e" /><g transform="rotate(36 28.5 19.5)"><Star x={28.5} y={19.5} r={5} fill="#f6b40e" /></g>
      <circle cx="28.5" cy="19.5" r="2.7" fill="#f6b40e" stroke="#85340a" strokeWidth=".4" />
    </>
  ),
  CL: (
    <>
      <Stripes of={[["#fff"], ["#d52b1e"]]} />
      <path fill="#0039a6" d="M0 0h19.500v19.500H0z" />
      <Star x={9.75} y={9.75} r={5} />
    </>
  ),
  CO: <Stripes of={[["#fcd116", 2], ["#003893"], ["#ce1126"]]} />,
  UA: <Stripes of={[["#0057b7"], ["#ffd700"]]} />,
  BY: (
    <>
      <Stripes of={[["#cf101a", 2], ["#007c30"]]} />
      <path fill="#fff" d="M0 0h6.5v39H0z" />
      <path fill="#cf101a" d="M3.25 1l2 3.7-2 3.7-2-3.7zM3.25 10.5l2 3.7-2 3.7-2-3.7zM3.25 20l2 3.7-2 3.7-2-3.7zM3.25 29.5l2 3.7-2 3.7-2-3.7z" />
    </>
  ),
  KZ: (
    <>
      <Field fill="#00afca" />
      <circle cx="28.5" cy="16" r="6.5" fill="#fec50c" />
      <path fill="none" stroke="#fec50c" strokeWidth="2.4" d="M15 20c3 8 9 7.5 13.5 10 4.5-2.5 10.5-2 13.5-10" />
      <path stroke="#fec50c" strokeWidth="2" strokeDasharray="2 1.5" d="M3.5 2v35" />
    </>
  ),
  KG: (
    <>
      <Field fill="#e8112d" />
      <circle cx="28.5" cy="19.5" r="9.5" fill="#ffef00" />
      <circle cx="28.5" cy="19.5" r="5.5" fill="none" stroke="#e8112d" strokeWidth="1.2" />
      <path stroke="#e8112d" strokeWidth="1" d="M24 17.5c3 1 6 1 9 0M24 21.5c3-1 6-1 9 0" fill="none" />
    </>
  ),
  MD: (
    <>
      <Stripes down of={[["#0046ae"], ["#ffd200"], ["#cc092f"]]} />
      <path fill="#a77b3b" d="M28.5 10l2 3 5-1.5-1.5 9-2.5 2 1.5 5.5h-9l1.5-5.5-2.5-2-1.5-9 5 1.5z" />
      <path fill="#cc092f" d="M25.5 16h6v3h-6z" /><path fill="#0046ae" d="M25.5 19h6c0 3-1.5 4.5-3 5-1.5-.5-3-2-3-5z" />
    </>
  ),
  GE: (
    <>
      <Field fill="#fff" />
      <path stroke="#f00" strokeWidth="7" d="M28.5 0v39M0 19.5h57" />
      <path stroke="#f00" strokeWidth="2.6" d="M12.5 4.5v7M9 8h7M44.5 4.5v7M41 8h7M12.5 27.5v7M9 31h7M44.5 27.5v7M41 31h7" />
    </>
  ),
  AM: <Stripes of={[["#d90012"], ["#0033a0"], ["#f2a800"]]} />,
  CH: <><Field fill="#da291c" /><path fill="#fff" d="M24.5 8h8v7.5H40v8h-7.5V31h-8v-7.5H17v-8h7.5z" /></>,
  BE: <Stripes down of={[["#000"], ["#fdda24"], ["#ef3340"]]} />,
  LU: <Stripes of={[["#ef3340"], ["#fff"], ["#00a3e0"]]} />,
  SE: <Nordic field="#006aa7" cross="#fecc02" />,
  NO: <Nordic field="#ba0c2f" cross="#fff" inner="#00205b" />,
  DK: <Nordic field="#c8102e" cross="#fff" />,
  FI: <Nordic field="#fff" cross="#002f6c" />,
  IS: <Nordic field="#02529c" cross="#fff" inner="#dc1e35" />,
  EE: <Stripes of={[["#0072ce"], ["#000"], ["#fff"]]} />,
  LV: <Stripes of={[["#9d2235", 2], ["#fff"], ["#9d2235", 2]]} />,
  LT: <Stripes of={[["#ffb81c"], ["#046a38"], ["#be3a34"]]} />,
  CZ: <><Stripes of={[["#fff"], ["#d7141a"]]} /><path fill="#11457e" d="M0 0l28.5 19.5L0 39z" /></>,
  SK: (
    <>
      <Stripes of={[["#fff"], ["#0b4ea2"], ["#ee1c25"]]} />
      <path fill="#ee1c25" stroke="#fff" strokeWidth="1.5" d="M9 9h16v12c0 5-4 8-8 10-4-2-8-5-8-10z" />
      <path stroke="#fff" strokeWidth="2" d="M17 11.5V25M13.5 15h7M12 19h10" />
      <path fill="#0b4ea2" d="M11 25c2-2.5 3.5-2 6 0 2.5-2 4-2.5 6 0-1.5 2-3.5 3.5-6 5-2.5-1.5-4.5-3-6-5z" />
    </>
  ),
  HU: <Stripes of={[["#ce2939"], ["#fff"], ["#477050"]]} />,
  RO: <Stripes down of={[["#002b7f"], ["#fcd116"], ["#ce1126"]]} />,
  BG: <Stripes of={[["#fff"], ["#00966e"], ["#d62612"]]} />,
  GR: (
    <>
      <Stripes of={Array.from({ length: 9 }, (_, i): [string] => [i % 2 ? "#fff" : "#0d5eaf"])} />
      <path fill="#0d5eaf" d="M0 0h21.67v21.67H0z" />
      <path stroke="#fff" strokeWidth="4.3" d="M10.83 0v21.67M0 10.83h21.67" />
    </>
  ),
  CY: (
    <>
      <Field fill="#fff" />
      <path fill="#d57800" d="M16 18c3-3 7-1 10-3.5 4-1 7-2 13-6.5-2 4-5 5.5-5 8 0 4-5 6-9 6.5-4 .5-8-1-9-4.5z" />
      <path fill="none" stroke="#4e5b31" strokeWidth="1.8" d="M19 26c2 4 5 5 9 5.5M38 26c-2 4-5 5-9 5.5" />
    </>
  ),
  MT: <><Stripes down of={[["#fff"], ["#cf142b"]]} /><path stroke="#96877d" strokeWidth="3" d="M8 3.5v9M3.5 8h9" /></>,
  SI: (
    <>
      <Stripes of={[["#fff"], ["#005da4"], ["#ed1c24"]]} />
      <Shield x={15} y={12.5} fill="#005da4" edge="#ed1c24" />
      <path fill="#fff" d="M11.5 15l2-3 1.5 1.5 1.5-3.5 2.5 5-1 2h-5.5z" />
    </>
  ),
  HR: (
    <>
      <Stripes of={[["#f00"], ["#fff"], ["#171796"]]} />
      <path fill="#fff" stroke="#f00" strokeWidth=".8" d="M21.5 11h14v11c0 5-3.5 7-7 7s-7-2-7-7z" />
      <path fill="#f00" d="M21.5 11h2.8v3.5h-2.8zM27.1 11h2.8v3.5h-2.8zM32.7 11h2.8v3.5h-2.8zM24.3 14.5h2.8V18h-2.8zM29.9 14.5h2.8V18h-2.8zM21.5 18h2.8v3.5h-2.8zM27.1 18h2.8v3.5h-2.8zM32.7 18h2.8v3.5h-2.8zM24.3 21.5h2.8V25h-2.8zM29.9 21.5h2.8V25h-2.8zM27.1 25h2.8v3.5h-2.8z" />
    </>
  ),
  RS: (
    <>
      <Stripes of={[["#c6363c"], ["#0c4076"], ["#fff"]]} />
      <Shield x={20} y={19} fill="#c6363c" />
      <path stroke="#fff" strokeWidth="1.6" d="M20 14v9M16.5 17.5h7" />
      <path fill="#edb92e" d="M16 11.5V8l2 1.5L20 7l2 2.5L24 8v3.5z" />
    </>
  ),
  ME: (
    <>
      <Field fill="#d3ae3b" />
      <path fill="#c40308" d="M2.5 2.5h52v34h-52z" />
      <path fill="#d3ae3b" d="M28.5 8l2.5 4 9-2.5-2.5 11-4.5 3 2 7h-13l2-7-4.5-3L17 9.5l9 2.5z" />
      <path fill="#1d5e91" d="M25.5 16h6v4.5c0 2.5-3 4-3 4s-3-1.5-3-4z" />
    </>
  ),
  AL: (
    <>
      <Field fill="#e41e20" />
      <path fill="#000" d="M28.5 9l-2.5-3-3.5 2 2.5 1.5 1 3-3 1-8-4 2.5 5-3 .5 3.5 3-2 1.5 3.5 1.5-1 2.5 4.5-1-2 6 3.5-1 4 6.5 4-6.5 3.5 1-2-6 4.5 1-1-2.5 3.5-1.5-2-1.5 3.5-3-3-.5 2.5-5-8 4-3-1 1-3L34.5 8 31 6z" />
    </>
  ),
  TR: <><Field fill="#e30a17" /><Moon x={20} y={19.5} r={9.5} fill="#fff" back="#e30a17" /><Star x={33} y={19.5} r={4.8} /></>,
  IL: (
    <>
      <Field fill="#fff" />
      <path fill="#0038b8" d="M0 4h57v5.5H0zM0 29.5h57V35H0z" />
      <path fill="none" stroke="#0038b8" strokeWidth="1.5" d="M28.5 12.5l6 10.5h-12zM28.5 26.5l6-10.5h-12z" />
    </>
  ),
  JP: <><Field fill="#fff" /><circle cx="28.5" cy="19.5" r="11.5" fill="#bc002d" /></>,
  KR: (
    <>
      <Field fill="#fff" />
      <circle cx="28.5" cy="19.5" r="9" fill="#0047a0" />
      <path fill="#cd2e3a" d="M19.5 19.5a9 9 0 0118 0 4.5 4.5 0 01-9 0 4.5 4.5 0 00-9 0z" transform="rotate(33 28.5 19.5)" />
      <path stroke="#000" strokeWidth="1.5" d="M8 12l5-7.5M10 13.5L15 6M12 15l5-7.5M40 31.5l5-7.5M42 33l5-7.5M44 34.5l5-7.5M40 7.5l5 7.5M42 6l5 7.5M44 4.5l5 7.5M8 27l5 7.5M10 25.5l5 7.5M12 24l5 7.5" />
    </>
  ),
  TW: (
    <>
      <Field fill="#fe0000" />
      <path fill="#000095" d="M0 0h28.5v19.5H0z" />
      {[0, 30, 60].map((r) => <path key={r} fill="#fff" d="M14.25 2l2 7.75-2 7.75-2-7.75zM6.5 9.75l7.75-2 7.75 2-7.75 2z" transform={`rotate(${r} 14.25 9.75)`} />)}
      <circle cx="14.25" cy="9.75" r="4" fill="#fff" stroke="#000095" strokeWidth=".9" />
    </>
  ),
  HK: (
    <>
      <Field fill="#de2910" />
      {[0, 72, 144, 216, 288].map((r) => <path key={r} fill="#fff" d="M28.5 19c-5-3.5-4.5-10 1-12-1.5 3.5 3 6-1 12z" transform={`rotate(${r} 28.5 19.5)`} />)}
    </>
  ),
  SG: (
    <>
      <Stripes of={[["#ef3340"], ["#fff"]]} />
      <Moon x={12} y={9.75} r={7} fill="#fff" back="#ef3340" shift={0.45} />
      <Star x={18} y={5} r={1.6} /><Star x={22.2} y={8.2} r={1.6} /><Star x={20.6} y={13.2} r={1.6} /><Star x={15.4} y={13.2} r={1.6} /><Star x={13.8} y={8.2} r={1.6} />
    </>
  ),
  IN: (
    <>
      <Stripes of={[["#f93"], ["#fff"], ["#138808"]]} />
      <circle cx="28.5" cy="19.5" r="5" fill="none" stroke="#000080" strokeWidth="1.1" />
      <path stroke="#000080" strokeWidth=".6" d="M28.5 14.5v10M23.5 19.5h10M25 16l7 7M32 16l-7 7" />
    </>
  ),
  PH: (
    <>
      <Stripes of={[["#0038a8"], ["#ce1126"]]} />
      <path fill="#fff" d="M0 0l33.5 19.5L0 39z" />
      <circle cx="11.5" cy="19.5" r="4" fill="#fcd116" />
      <path stroke="#fcd116" strokeWidth="1.3" d="M11.5 12.5v14M4.5 19.5h14M6.5 14.5l10 10M16.5 14.5l-10 10" />
      <Star x={3.5} y={6.5} r={2} fill="#fcd116" /><Star x={3.5} y={32.5} r={2} fill="#fcd116" /><Star x={27} y={19.5} r={2} fill="#fcd116" />
    </>
  ),
  TH: <Stripes of={[["#a51931"], ["#fff"], ["#2d2a4a", 2], ["#fff"], ["#a51931"]]} />,
  VN: <><Field fill="#da251d" /><Star x={28.5} y={20.5} r={11.5} fill="#ff0" /></>,
  NZ: (
    <>
      <Field fill="#012169" />
      <svg width="28.5" height="19.5" viewBox="0 0 57 39"><Jack /></svg>
      {[[43, 7.5, 2.6], [36, 17, 2.6], [49.5, 15, 2.3], [43, 31, 3]].map(([x, y, r]) => <g key={y}><Star x={x} y={y} r={r + 1} /><Star x={x} y={y} r={r} fill="#c8102e" /></g>)}
    </>
  ),
  ZA: (
    <>
      <Stripes of={[["#e03c31"], ["#001489"]]} />
      <path fill="none" stroke="#fff" strokeWidth="13" d="M-4-4l27 23.5L-4 43M23 19.5h36" />
      <path fill="#ffb81c" d="M0 6l16 13.5L0 33z" />
      <path fill="none" stroke="#007749" strokeWidth="8" d="M-4-4l27 23.5L-4 43M23 19.5h36" />
      <path fill="#000" d="M0 9.5l11.5 10L0 29.5z" />
    </>
  ),
  PE: <Stripes down of={[["#d91023"], ["#fff"], ["#d91023"]]} />,
  UY: (
    <>
      <Stripes of={Array.from({ length: 9 }, (_, i): [string] => [i % 2 ? "#0038a8" : "#fff"])} />
      <path fill="#fff" d="M0 0h21.67v21.67H0z" />
      <g fill="#fcd116" stroke="#7b3f00" strokeWidth=".4">
        {[0, 22.5, 45, 67.5].map((r) => <path key={r} d="M10.83 2.5l1.3 8.3-1.3 8.3-1.3-8.3z" transform={`rotate(${r} 10.83 10.83) `} />)}
        {[90, 112.5, 135, 157.5].map((r) => <path key={r} d="M10.83 2.5l1.3 8.3-1.3 8.3-1.3-8.3z" transform={`rotate(${r} 10.83 10.83)`} />)}
        <circle cx="10.83" cy="10.83" r="3.8" />
      </g>
    </>
  ),
  PY: (
    <>
      <Stripes of={[["#d52b1e"], ["#fff"], ["#0038a8"]]} />
      <circle cx="28.5" cy="19.5" r="5" fill="none" stroke="#009b3a" strokeWidth="1.4" /><Star x={28.5} y={19.8} r={2.6} fill="#fedf00" />
    </>
  ),
  BO: (
    <>
      <Stripes of={[["#d52b1e"], ["#f9e300"], ["#007934"]]} />
      <ellipse cx="28.5" cy="19.5" rx="5" ry="4" fill="#6cace4" stroke="#d52b1e" strokeWidth="1.4" /><path fill="#007934" d="M25 21.5l3.5-4 3.5 4z" />
    </>
  ),
  EC: (
    <>
      <Stripes of={[["#fd0", 2], ["#034ea2"], ["#ed1c24"]]} />
      <ellipse cx="28.5" cy="20.5" rx="5" ry="6.5" fill="#6cace4" stroke="#8a5a2b" strokeWidth="1.4" />
      <path fill="#007934" d="M24.5 24l4-5 4 5z" /><path fill="none" stroke="#3d2b1f" strokeWidth="2" d="M20.5 11.5c4-2 5 1.5 8 1.5s4-3.5 8-1.5" />
    </>
  ),
  VE: (
    <>
      <Stripes of={[["#fc0"], ["#00247d"], ["#cf142b"]]} />
      {[-70, -50, -30, -10, 10, 30, 50, 70].map((d) => <Star key={d} x={+(28.5 + 10 * Math.sin((d * Math.PI) / 180)).toFixed(2)} y={+(26 - 10 * Math.cos((d * Math.PI) / 180)).toFixed(2)} r={1.5} />)}
    </>
  ),
  PA: (
    <>
      <Field fill="#fff" />
      <path fill="#d21034" d="M28.5 0H57v19.5H28.5z" /><path fill="#005293" d="M0 19.5h28.5V39H0z" />
      <Star x={14.25} y={10.5} r={5} fill="#005293" /><Star x={42.75} y={30} r={5} fill="#d21034" />
    </>
  ),
  CR: <Stripes of={[["#002b7f"], ["#fff"], ["#ce1126", 2], ["#fff"], ["#002b7f"]]} />,
  GT: (
    <>
      <Stripes down of={[["#4997d0"], ["#fff"], ["#4997d0"]]} />
      <path fill="none" stroke="#6a9a3a" strokeWidth="1.6" d="M24.5 14.5a6.5 6.5 0 108 0" /><path fill="#f0e6c8" stroke="#a08c4a" strokeWidth=".5" d="M25.5 17h6v5.5h-6z" /><path stroke="#1f7a4d" strokeWidth="1.5" d="M28.5 13v5" />
    </>
  ),
  SV: (
    <>
      <Stripes of={[["#0047ab"], ["#fff"], ["#0047ab"]]} />
      <circle cx="28.5" cy="19.5" r="4.8" fill="none" stroke="#3c8c40" strokeWidth="1.3" /><path fill="#d4af37" d="M28.5 16.5l3 5h-6z" />
    </>
  ),
  HN: (
    <>
      <Stripes of={[["#00bce4"], ["#fff"], ["#00bce4"]]} />
      {[[28.5, 19.5], [22, 16.5], [35, 16.5], [22, 22.5], [35, 22.5]].map(([x, y]) => <Star key={`${x}-${y}`} x={x} y={y} r={2} fill="#00bce4" />)}
    </>
  ),
  NI: (
    <>
      <Stripes of={[["#0067c6"], ["#fff"], ["#0067c6"]]} />
      <path fill="#7fc6e8" stroke="#c8a92c" strokeWidth="1.2" d="M28.5 14l5 9h-10z" /><path fill="#3c8c40" d="M26 22l2.5-3.5L31 22z" />
    </>
  ),
  DO: (
    <>
      <Field fill="#fff" />
      <path fill="#002d62" d="M0 0h24.5v15.5H0zM32.5 23.5H57V39H32.5z" /><path fill="#ce1126" d="M32.5 0H57v15.5H32.5zM0 23.5h24.5V39H0z" />
      <path fill="#1a7a3c" d="M26 17h5v3.5c0 1.5-2.5 2.5-2.5 2.5S26 22 26 20.5z" />
    </>
  ),
  CU: (
    <>
      <Stripes of={[["#002a8f"], ["#fff"], ["#002a8f"], ["#fff"], ["#002a8f"]]} />
      <path fill="#cf142b" d="M0 0l33.8 19.5L0 39z" /><Star x={11.5} y={19.5} r={6} />
    </>
  ),
  PR: (
    <>
      <Stripes of={[["#ed0000"], ["#fff"], ["#ed0000"], ["#fff"], ["#ed0000"]]} />
      <path fill="#0050f0" d="M0 0l33.8 19.5L0 39z" /><Star x={11.5} y={19.5} r={6} />
    </>
  ),
};

/** Флаг страны из lib/rights.ts */
export const Flag = ({ of }: { of: Country }) =>
  of === "US" ? <Usa /> : <svg className="flag" viewBox="0 0 57 39" aria-hidden="true">{FLAGS[of]}</svg>;
