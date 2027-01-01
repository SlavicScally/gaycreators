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
};

/** Флаг страны из lib/rights.ts */
export const Flag = ({ of }: { of: Country }) =>
  of === "US" ? <Usa /> : <svg className="flag" viewBox="0 0 57 39" aria-hidden="true">{FLAGS[of]}</svg>;
