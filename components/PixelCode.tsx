"use client";

import { useEffect, useRef } from "react";
import { QR_SIZE as N, qr } from "@/lib/monero";

// Одни и те же пиксели складываются то в крутящийся знак Monero, то в QR-код. Единица измерения — клетка кода
const SIDE = 97; // сторона холста: плашка 65 клеток и запас по 16, куда пиксели вылетают
const MID = SIDE / 2;
const EDGE = (SIDE - N) / 2;
const RADIUS = 40;

// Знак Monero в круге радиусом 16, те же контуры, что в components/Xmr
const TOP = "M15.97 5.235c5.985 0 10.825 4.84 10.825 10.824a11.07 11.07 0 0 1-.558 3.432h-3.226v-9.094l-7.04 7.04-7.04-7.04v9.094H5.704a11.07 11.07 0 0 1-.557-3.432c0-5.984 4.84-10.824 10.824-10.824z";
const BOTTOM = "M14.358 19.02 15.97 20.635l1.613-1.614 3.081-3.08v5.72h4.547a10.806 10.806 0 0 1-9.24 5.192c-3.902 0-7.334-2.082-9.24-5.192h4.546v-5.72l3.08 3.08z";

type Dot = {
  lx: number; ly: number; ls: number; lg: number; // место, размер и тон в знаке
  x: number; y: number; s: number; g: number; r: number; // где пиксель сейчас
  fx: number; fy: number; fs: number; fg: number; // откуда летит
  tx: number; ty: number; ts: number; // клетка в коде
  wait: number; arc: number;
};
type Api = { code: (text: string) => void; burst: () => void };

const ease = (k: number) => (k < 0.5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2);
const clamp = (v: number) => Math.min(1, Math.max(0, v));
/** Тона от чёрного до белого: готовые строки, чтобы не собирать их в каждом кадре */
const TONES = Array.from({ length: 18 }, (_, i) => `rgb(${i * 15},${i * 15},${i * 15})`);
const diagonal = (a: { x: number; y: number }, b: { x: number; y: number }) => a.x + a.y - b.x - b.y;

function cellsOf(text: string) {
  const out: { x: number; y: number }[] = [];
  qr(text).forEach((dark, i) => { if (dark) out.push({ x: EDGE + (i % N) + 0.5, y: EDGE + Math.floor(i / N) + 0.5 }); });
  return out.sort(diagonal);
}

function logo(ctx: CanvasRenderingContext2D) {
  const top = new Path2D(TOP), bottom = new Path2D(BOTTOM);
  const out: { x: number; y: number; g: number }[] = [];
  const step = 0.6;
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let y = -16; y <= 16; y += step) for (let x = -16; x <= 16; x += step) {
    if (x * x + y * y > 256) continue;
    const px = x / 1.3 + 15.97, py = y / 1.3 + 16.04;
    const grey = ctx.isPointInPath(bottom, px, py);
    if (!grey && ctx.isPointInPath(top, px, py)) continue;
    out.push({ x: (x / 16) * RADIUS, y: (y / 16) * RADIUS, g: grey ? 60 : 255 });
  }
  ctx.restore();
  return { dots: out.sort(diagonal), size: (step / 16) * RADIUS * 0.9 };
}

/** text — что зашито в код. burst растёт — код на секунду складывается обратно в знак */
export default function PixelCode({ text, burst, label, onReady }: { text: string; burst: number; label: string; onReady: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const api = useRef<Api | null>(null);
  const latest = useRef({ text, onReady });
  latest.current = { text, onReady };

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { dots: mark, size } = logo(ctx);
    const dots: Dot[] = Array.from({ length: 1750 }, (_, i) => {
      const m = mark[i] ?? mark[i % mark.length];
      const s = i < mark.length ? size : 0;
      const at = { x: MID + m.x, y: MID + m.y, s, g: m.g };
      return {
        lx: m.x, ly: m.y, ls: s, lg: m.g, ...at, r: 0,
        fx: at.x, fy: at.y, fs: s, fg: m.g, tx: MID, ty: MID, ts: 0, wait: 0, arc: 0,
      };
    });
    let mode: "mark" | "code" = "mark";
    let start = 0, span = 1, born = 0, raf = 0, seen = false, shown = false;
    let px = 1, timer = 0;
    // На телефоне пиксели летят без поворота. Если кадры всё равно запаздывают, холст становится грубее
    const phone = matchMedia("(pointer: coarse)").matches;
    let sharp = phone ? 2 : 2.5, lastFrame = 0, slow = 0;
    const mouse = { x: 0, y: 0, on: false, pull: 0 };

    const fly = (ms: number, spread: number, arc: number) => {
      start = performance.now();
      span = ms;
      for (const d of dots) {
        d.fx = d.x; d.fy = d.y; d.fs = d.s; d.fg = d.g;
        d.wait = clamp((d.x + d.y) / (2 * SIDE)) * spread + Math.random() * spread * 0.35;
        d.arc = (Math.random() - 0.5) * arc;
      }
      wake();
    };

    /** Совпавшие клетки стоят на месте, остальные пиксели перелетают на новые */
    const assign = (value: string) => {
      const want = new Map(cellsOf(value).map((c) => [c.y * SIDE + c.x, c]));
      const free: Dot[] = [];
      for (const d of dots) if (!d.ts || !want.delete(d.ty * SIDE + d.tx)) free.push(d);
      // Сначала переставляем видимые, потом достаём запасные
      free.sort((a, b) => b.ts - a.ts || b.ls - a.ls || a.tx + a.ty - b.tx - b.ty || a.lx + a.ly - b.lx - b.ly);
      const need = [...want.values()];
      free.forEach((d, i) => {
        const c = need[i];
        d.ts = c ? 1 : 0;
        if (c) { d.tx = c.x; d.ty = c.y; }
      });
    };

    const toCode = () => { mode = "code"; el.parentElement!.dataset.on = ""; fly(1050, 700, 44); };
    const toMark = () => { mode = "mark"; born = performance.now(); delete el.parentElement!.dataset.on; fly(700, 260, 30); };

    const frame = (now: number) => {
      raf = 0;
      const gap = now - lastFrame;
      lastFrame = now;
      // Пауза длиннее 200 мс — это не медленный телефон, а свёрнутая вкладка или остановка
      slow = gap > 24 && gap < 200 ? slow + 1 : Math.max(0, slow - 1);
      if (slow > 12 && sharp > 1) { sharp = 1; slow = 0; fit(); }
      mouse.pull += ((mouse.on && mode === "code" ? 1 : 0) - mouse.pull) * 0.16;
      if (mouse.pull < 0.01) mouse.pull = 0;
      // Знак крутится вокруг вертикальной оси: оборот, пауза, оборот
      const turn = still ? 0 : ease(clamp((((now - born) % 2600) - 100) / 1900)) * Math.PI * 2;
      const cos = Math.cos(turn), sin = Math.sin(turn);
      let moving = false;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, el.width, el.height);
      let tone = -1;
      for (const d of dots) {
        const raw = clamp((now - start - d.wait) / span), k = ease(raw);
        if (raw < 1) moving = true;
        let x = d.tx, y = d.ty, s = d.ts, g = 0, flat = 1;
        if (mode === "mark") {
          const near = 1 / (1 - (d.lx * sin) / 190);
          x = MID + d.lx * cos * near;
          y = MID + d.ly * near;
          s = d.ls * near;
          g = d.lg;
          flat = 1 - (1 - Math.max(0.12, Math.abs(cos))) * k;
        }
        if (raw === 1) {
          d.x = x; d.y = y; d.s = s; d.g = g; d.r = 0;
        } else {
          const dx = x - d.fx, dy = y - d.fy, far = Math.sqrt(dx * dx + dy * dy);
          const side = far > 0.5 ? (Math.sin(Math.PI * raw) * d.arc * Math.min(1, far / 20)) / far : 0;
          d.x = d.fx + dx * k - dy * side;
          d.y = d.fy + dy * k + dx * side;
          d.s = d.fs + (s - d.fs) * k;
          d.g = d.fg + (g - d.fg) * k;
          d.r = !phone && far > 0.5 && mode === "code" ? k * Math.PI * (d.arc > 0 ? 1 : -1) : 0;
        }
        if (d.s < 0.02) continue;

        let X = d.x, Y = d.y;
        if (mouse.pull) {
          const ox = X - mouse.x, oy = Y - mouse.y, o = Math.sqrt(ox * ox + oy * oy) || 1;
          if (o < 9) { const push = (1 - o / 9) ** 2 * 5 * mouse.pull; X += (ox / o) * push; Y += (oy / o) * push; }
        }
        const t = Math.round(d.g / 15);
        if (t !== tone) { tone = t; ctx.fillStyle = TONES[t]; }
        const w = d.s * flat;
        if (d.r) {
          const c = Math.cos(d.r) * px, v = Math.sin(d.r) * px;
          ctx.setTransform(c, v, -v, c, X * px, Y * px);
          ctx.fillRect(-w / 2, -d.s / 2, w, d.s);
          ctx.setTransform(1, 0, 0, 1, 0, 0);
        } else {
          // Края по целым точкам экрана: между клетками кода не остаётся щелей
          const l = Math.round((X - w / 2) * px), u = Math.round((Y - d.s / 2) * px);
          ctx.fillRect(l, u, Math.max(1, Math.round((X + w / 2) * px) - l), Math.round((Y + d.s / 2) * px) - u);
        }
      }
      if (seen && (moving || mouse.pull || mouse.on || (mode === "mark" && !still))) wake();
    };
    const wake = () => { raf ||= requestAnimationFrame(frame); };

    const fit = () => {
      const width = el.clientWidth;
      if (!width) return;
      const side = Math.round(width * Math.min(devicePixelRatio || 1, sharp));
      if (el.width !== side) { el.width = side; el.height = side; }
      px = el.width / SIDE;
      wake();
    };
    const sized = new ResizeObserver(fit);
    sized.observe(el);

    assign(latest.current.text);
    api.current = {
      code: (value) => { assign(value); if (mode === "code") fly(still ? 1 : 520, still ? 0 : 160, 12); },
      burst: () => {
        if (still || !shown) return;
        clearTimeout(timer);
        toMark();
        timer = window.setTimeout(toCode, 2300);
      },
    };

    const watch = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      if (seen) wake();
      if (!shown && entry.intersectionRatio > 0.45) {
        shown = true;
        latest.current.onReady();
        born = performance.now();
        if (still) { toCode(); span = 1; for (const d of dots) d.wait = 0; } else timer = window.setTimeout(toCode, 1900);
      }
    }, { threshold: [0, 0.5] });
    watch.observe(el.parentElement!);

    const box = el.parentElement!;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || still) return;
      const r = el.getBoundingClientRect();
      mouse.x = ((e.clientX - r.left) / r.width) * SIDE;
      mouse.y = ((e.clientY - r.top) / r.height) * SIDE;
      mouse.on = true;
      wake();
    };
    const leave = () => { mouse.on = false; wake(); };
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerleave", leave);
    return () => {
      api.current = null;
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      sized.disconnect();
      watch.disconnect();
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerleave", leave);
    };
  }, []);

  useEffect(() => { api.current?.code(text); }, [text]);
  useEffect(() => { if (burst) api.current?.burst(); }, [burst]);

  return (
    <div className="pix">
      <div className="pix__plate" />
      <canvas ref={canvas} role="img" aria-label={label} />
    </div>
  );
}
