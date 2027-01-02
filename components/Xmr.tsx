/** Знак Monero: фирменные оранжевый и серый на белом круге */
export default function Xmr({ className, ...place }: { className?: string; x?: number; y?: number; width?: number; height?: number }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" {...place}>
      <circle cx="16" cy="16" r="16" fill="#fff" />
      <g transform="translate(16 16) scale(1.3) translate(-15.97 -16.04)">
        <path fill="#f60" d="M15.97 5.235c5.985 0 10.825 4.84 10.825 10.824a11.07 11.07 0 0 1-.558 3.432h-3.226v-9.094l-7.04 7.04-7.04-7.04v9.094H5.704a11.07 11.07 0 0 1-.557-3.432c0-5.984 4.84-10.824 10.824-10.824z" />
        <path fill="#4c4c4c" d="M14.358 19.02 15.97 20.635l1.613-1.614 3.081-3.08v5.72h4.547a10.806 10.806 0 0 1-9.24 5.192c-3.902 0-7.334-2.082-9.24-5.192h4.546v-5.72l3.08 3.08z" />
      </g>
    </svg>
  );
}
