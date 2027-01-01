"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { visited } from "@/lib/visited";

/** Пункты меню. Открытый раздел подчёркнут */
export default function Menu({ label, items, channel }: {
  label: string;
  items: { href: string; label: string; sos?: boolean }[];
  channel: { href: string; label: string };
}) {
  const pathname = usePathname();
  useEffect(() => { visited.add(pathname); }, [pathname]);
  return (
    <nav aria-label={label}>
      {items.map(({ href, label, sos }) => (
        <Link key={href} href={href} className={sos ? "sos" : undefined}
          aria-current={!href.includes("#") && pathname.startsWith(href) ? (pathname === href ? "page" : "true") : undefined}>
          {label}
        </Link>
      ))}
      <a href={channel.href} target="_blank" rel="noreferrer noopener">{channel.label}</a>
    </nav>
  );
}
