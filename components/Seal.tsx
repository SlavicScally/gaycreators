// Печать: знак сети одним цветом и надпись по кругу. Чёрная обводка разделяет ленты там, где они перекрещиваются
const LEFT = "M322 250 273 201A85 85 0 1 0 153 321L313 481";
const RIGHT = "M219 350 368 201A85 85 0 1 1 488 321L280 529";
/** id — приставка к внутренним адресам, своя у каждой печати на странице */
export default function Seal({ id = "seal" }: { id?: string }) {
  return (
    <svg className="seal" viewBox="-101 -101 202 202" aria-hidden="true">
      <defs>
        <path id={`${id}-top`} d="M-76 0A76 76 0 0 1 76 0" />
        <path id={`${id}-bottom`} d="M-88 0A88 88 0 0 0 88 0" />
        <clipPath id={`${id}-a`}><path d="M0 0h640v449H0z" /></clipPath>
        <clipPath id={`${id}-b`}><path d="M0 0h640v319H0zM330 319h310v177H200V450z" /></clipPath>
      </defs>
      <circle r="99.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <g transform="translate(0 2) scale(.2) translate(-320 -319)" fill="none" stroke="currentColor" strokeWidth="62">
        <path clipPath={`url(#${id}-a)`} d={LEFT} />
        <g clipPath={`url(#${id}-b)`}>
          <path className="seal__gap" strokeWidth="90" d="M240 329 368 201M420 389 280 529" />
          <path d={RIGHT} />
        </g>
      </g>
      <text textAnchor="middle"><textPath href={`#${id}-top`} startOffset="50%">GAY CREATOR NETWORK</textPath></text>
      <text textAnchor="middle"><textPath href={`#${id}-bottom`} startOffset="50%">TEXAS ★ USA</textPath></text>
    </svg>
  );
}
