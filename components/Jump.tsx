"use client";

import Link from "next/link";
import { useRef } from "react";
import { useDismiss } from "./useDismiss";
import { useSection } from "./useSection";

/** Список разделов длинной страницы. Закреплён в строке пути, текущий раздел отмечен */
export default function Jump({ label, to }: { label: string; to: [label: string, id: string][] }) {
  const box = useRef<HTMLDetailsElement>(null);
  const now = useSection(to.map(([, id]) => id));
  const close = () => { if (box.current) box.current.open = false; };
  useDismiss(box, () => !!box.current?.open, close, "summary");
  return (
    <details className="drop jump" ref={box}>
      <summary>{label}</summary>
      <ul>
        {to.map(([name, id]) => (
          <li key={id}>
            <Link href={`#${id}`} aria-current={now === id ? "location" : undefined} onClick={close}>{name}</Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
