import { useId, type ReactNode } from "react";

// Белый рисунок и синяя тень-сгиб, всё прямыми срезами
const ART = {
  telegram: <><path fill="#fff" d="M4.2 11.8 18.8 6l-2.6 12.4-4.2-3.1-2.2 2.3-.9-4.1z" /><path fill="#2a0fb8" d="M8.9 13.5 16 8.7l-5.3 5.9-.9 3z" /></>,
  shield: <><path fill="#fff" d="M12 4.6 18 7v5.6L12 19.2 6 12.6V7z" /><path fill="#2a0fb8" d="M12 4.6 18 7v5.6L12 19.2z" opacity=".35" /><path fill="none" stroke="#2a0fb8" strokeWidth="1.8" d="m9 10.9 2.3 2.3L15.2 9.3" /></>,
  mail: <><path fill="#fff" d="M5 7.5h14v6.6l-2.9 2.9H5z" /><path fill="none" stroke="#2a0fb8" strokeWidth="1.6" d="m5 7.9 7 5.3 7-5.3" /></>,
  copy: <><path fill="#fff" d="M5.5 5h8.4v8.6l-2 2H5.5z" /><path fill="#fff" stroke="#2a0fb8" strokeWidth="1.4" d="M9.4 8.6h9v7.6l-2.6 2.6H9.4z" /></>,
} satisfies Record<string, ReactNode>;

/** Круглый значок в цветах лент, стоит перед подписью ссылки */
export default function Badge({ of }: { of: keyof typeof ART }) {
  const id = useId();
  return (
    <svg className="badge" viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ff3df2" />
          <stop offset=".5" stopColor="#6a2bff" />
          <stop offset="1" stopColor="#00c8ff" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="12" fill={`url(#${id})`} />
      {ART[of]}
    </svg>
  );
}
