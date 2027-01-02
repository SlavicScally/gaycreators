"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Появление блоков при прокрутке. Документы (.paper) не трогаем: их печатают, не долистав до конца. Прячем только то, что ниже экрана, и только если скрипт работает.
const TARGETS =
  "main h2:not(.quiz h2, .guide h2, .paper h2), section:not(.chapter--hero, .chapter--page) .lead:not(.quiz *), .facts > div, .formula li, .limits li, .rules li, .demands:not(.todos) article, .answer, .ways li, .member__who li, .member__roles li, .member__nda, .member__judge, .member__mail li, .footer__name";

export default function Motion() {
  const pathname = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let waiting: HTMLElement[] = [];
    for (const el of document.querySelectorAll<HTMLElement>(TARGETS)) {
      if (el.dataset.m || el.getBoundingClientRect().top < innerHeight) continue;
      el.dataset.m = "wait";
      waiting.push(el);
    }
    // IntersectionObserver учитывает clip-path и не видит срезанный блок, поэтому считаем положение сами
    let raf = 0;
    const check = () => {
      raf = 0;
      const line = innerHeight * 0.9;
      const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
      const show = waiting.filter((el) => atEnd || el.getBoundingClientRect().top < line);
      // Что показалось вместе, выходит по очереди
      show.forEach((el, i) => {
        el.style.setProperty("--i", String(Math.min(i, 7)));
        el.dataset.m = "in";
      });
      waiting = waiting.filter((el) => !show.includes(el));
      if (!waiting.length) stop();
    };
    const plan = () => { raf ||= requestAnimationFrame(check); };
    const stop = () => {
      removeEventListener("scroll", plan);
      removeEventListener("resize", plan);
    };
    addEventListener("scroll", plan, { passive: true });
    addEventListener("resize", plan);
    return () => {
      stop();
      cancelAnimationFrame(raf);
      for (const el of waiting) delete el.dataset.m;
    };
  }, [pathname]);
  return null;
}
