export default function Logo() {
  return (
    <svg viewBox="92 140 456 358" aria-hidden="true" className="logo">
      <defs>
        <linearGradient id="la" gradientUnits="userSpaceOnUse" x1="95" y1="0" x2="318" y2="0">
          <stop stopColor="#ff45f4" />
          <stop offset=".55" stopColor="#9a10ff" />
          <stop offset="1" stopColor="#16006a" />
        </linearGradient>
        <linearGradient id="lb" gradientUnits="userSpaceOnUse" x1="213" y1="0" x2="545" y2="0">
          <stop stopColor="#d23cff" />
          <stop offset=".35" stopColor="#5a35ff" />
          <stop offset=".75" stopColor="#148cff" />
          <stop offset="1" stopColor="#00eaff" />
        </linearGradient>
        <clipPath id="ca"><path d="M0 0h640v449H0z" /></clipPath>
        <clipPath id="cb"><path d="M0 0h640v319H0zM330 319h310v177H200V450z" /></clipPath>
      </defs>
      <g fill="none" strokeWidth="66">
        <path clipPath="url(#ca)" stroke="url(#la)" d="M322 250 273 201A85 85 0 1 0 153 321L313 481" />
        <path clipPath="url(#cb)" stroke="url(#lb)" d="M219 350 368 201A85 85 0 1 1 488 321L280 529" />
      </g>
    </svg>
  );
}
