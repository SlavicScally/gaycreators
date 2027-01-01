"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { canReturn } from "@/lib/visited";

/** Возвращает туда, откуда пришли. Если страницу открыли по прямой ссылке, ведёт на уровень выше */
export default function Back({ href, label }: { href: string; label: string }) {
  const router = useRouter();
  return (
    <Link href={href} className="trail__back" onClick={(e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || !canReturn()) return;
      e.preventDefault();
      router.back();
    }}>
      {label}
    </Link>
  );
}
