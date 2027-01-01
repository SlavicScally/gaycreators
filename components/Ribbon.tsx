"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { buildShapes, N, type Shape, type ShapeName } from "@/lib/shapes";

const VERT = `
attribute vec3 aPos;
attribute vec4 aBand; // поперёк ленты, вдоль ленты 0..1, до начала, до конца
attribute vec2 aLight; // разворот, тень
uniform vec2 uView;
varying vec4 vBand;
varying vec2 vLight;
void main() {
  vBand = aBand;
  vLight = aLight;
  gl_Position = vec4(aPos.x / uView.x * 2. - 1., 1. - aPos.y / uView.y * 2., -aPos.z / 4000., 1.);
}`;

const FRAG = `
precision highp float;
varying vec4 vBand;
varying vec2 vLight;
uniform vec3 uStops[7];
uniform vec2 uCut;
uniform float uHw;
uniform float uGrow;
uniform float uPx; // пикселей в одной единице знака
uniform float uTime;

vec3 ramp(float t) {
  t = clamp(t, 0., 1.) * 6.;
  vec3 c = uStops[0];
  for (int i = 0; i < 6; i++) c = mix(c, uStops[i + 1], smoothstep(0., 1., clamp(t - float(i), 0., 1.)));
  return c;
}

// Срез конца. Тупой угол скруглён, острый остаётся острым, как в логотипе.
float cutDist(float d, float k) {
  float side = vBand.x;
  float c = (d + k * side * uHw) / sqrt(1. + k * k);
  float r = uHw * .75 * abs(k);
  if (k * side < 0. && r > .01) {
    vec2 q = max(vec2(r - uHw * (1. - abs(side)), r - c), 0.);
    c = min(c, r - length(q));
  }
  return c;
}

void main() {
  float d = min(cutDist(vBand.z, uCut.x), cutDist(vBand.w, uCut.y));
  d = min(d, (uGrow * 1.02 - vBand.y) * 900.);
  float a = clamp(d * uPx + .5, 0., 1.);
  if (a < .01) discard;
  // К концам перекос гаснет, иначе на замкнутом кольце виден шов
  vec3 col = ramp(vBand.y + vBand.x * .035 * sin(3.1416 * vBand.y));
  float turn = vLight.x;
  col *= mix(.16, 1., smoothstep(0., .95, abs(turn)));
  if (turn < 0.) col = mix(col, col.bgr * vec3(.75, .5, 1.), .55);
  col *= 1. - vLight.y * .86;
  // Блик бежит вдоль ленты. Период равен длине, поэтому на замкнутых знаках нет скачка
  float s = fract(vBand.y - uTime * .085 + vBand.x * .03);
  float glow = smoothstep(0., .07, s) * (1. - smoothstep(.07, .24, s));
  col += glow * vec3(.34, .26, .4) * (1. - vLight.y * .9);
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5;
  col += grain * .018;
  gl_FragColor = vec4(col * a, a);
}`;

const hex = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16) / 255);
const STOPS = [
  ["#12005e", "#8a12ff", "#ff45f4", "#f030ff", "#b408ff", "#7a00f5", "#12005e"],
  ["#e04cff", "#7b2dff", "#4a62ff", "#00e4ff", "#0aa8ff", "#2b3cff", "#a414ff"],
].map((b) => new Float32Array(b.flatMap(hex)));

const ROWS = N + 2;
const STRIDE = 9;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

export default function Ribbon() {
  const ref = useRef<HTMLCanvasElement>(null);
  const rescan = useRef<() => void>(() => {});
  const pathname = usePathname();

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", { antialias: true, alpha: true, premultipliedAlpha: true });
    if (!gl) return;

    const shapes = buildShapes();
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const prog = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(sh));
      gl.attachShader(prog, sh);
    }
    gl.linkProgram(prog);
    gl.useProgram(prog);
    const U = (n: string) => gl.getUniformLocation(prog, n);
    const uView = U("uView"), uStops = U("uStops"), uCut = U("uCut"), uHw = U("uHw"), uGrow = U("uGrow"), uPx = U("uPx"), uTime = U("uTime");

    const data = new Float32Array(ROWS * 2 * STRIDE);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
    for (const [name, size, off] of [["aPos", 3, 0], ["aBand", 4, 3], ["aLight", 2, 7]] as const) {
      const loc = gl.getAttribLocation(prog, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, STRIDE * 4, off * 4);
    }
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    let W = 0, H = 0;
    let stops: { el: HTMLElement; shape: ShapeName }[] = [];
    let bar: Element | null = null;
    let from: Shape = shapes.heart, to: Shape = shapes.heart;
    let mix = 1, shownMix = 1;
    let fresh = true; // знак ещё ни разу не показан
    let opened = false; // страница только что сменилась
    let turn = false; // открылась другая страница: знак меняется плавно и без скручивания
    let grow = calm ? 1 : 0;
    let px = 0, py = 0, tx = 0, ty = 0;
    let raf = 0, last = 0;
    let clock = 0, speed = 0, lastY = scrollY, seen = true;

    const cx = new Float32Array(N), cy = new Float32Array(N);

    const turnTo = (b: Shape) => {
      from = shownMix > 0.5 ? to : from;
      to = b;
      shownMix = 0;
      mix = 1;
      turn = true;
    };

    // Какая пара знаков сейчас на экране и насколько далеко зашла перестройка
    const measure = () => {
      if (!stops.length) return;
      const line = H * 0.62;
      seen = stops.some(({ el }) => {
        const r = el.getBoundingClientRect();
        return r.bottom > 0 && r.top < H;
      });
      let i = 0;
      while (i < stops.length - 1 && stops[i + 1].el.getBoundingClientRect().top < line + H * 0.38) i++;
      const top = stops[i].el.getBoundingClientRect().top;
      const t = i === 0 ? 1 : Math.min(1, Math.max(0, (H - top) / (H * 0.72)));
      const a = shapes[stops[Math.max(0, i - 1)].shape], b = shapes[stops[i].shape];
      if (fresh) {
        fresh = opened = false;
        from = to = b;
        shownMix = mix = 1;
        return;
      }
      if (turn) {
        if (shownMix < 0.998) return;
        turn = false;
      }
      if (opened) {
        opened = false;
        if (b !== (shownMix > 0.5 ? to : from)) {
          turnTo(b);
          return;
        }
      }
      // Первый раздел: перестраиваться не из чего, знак просто стоит
      if (i === 0 && (b === to || b === from)) {
        mix = b === to ? 1 : 0;
        return;
      }
      if (b !== to || a !== from) {
        const forward = a === to;
        const back = b === from;
        if (forward) shownMix = 0;
        else if (back) shownMix = 1;
        else if (b !== to) {
          // Переход на другую страницу: перестраиваемся из текущего знака
          turnTo(b);
          return;
        } else if (shownMix > 0.99 && t === 1) return;
        from = a;
        to = b;
      }
      mix = t;
    };

    const drawBand = (k: 0 | 1, m: number, ox: number, oy: number, scale: number) => {
      const A = from[k], B = to[k];
      const wave = turn ? 0 : Math.sin(Math.PI * m);
      const hw = lerp(A.hw, B.hw, m);
      for (let i = 0; i < N; i++) {
        const s = i / (N - 1);
        const t = ease(Math.min(1, Math.max(0, m * 1.35 - s * 0.35)));
        cx[i] = lerp(A.pts[i * 2], B.pts[i * 2], t);
        cy[i] = lerp(A.pts[i * 2 + 1], B.pts[i * 2 + 1], t);
      }
      let total = 0;
      for (let i = 1; i < N; i++) total += Math.hypot(cx[i] - cx[i - 1], cy[i] - cy[i - 1]);

      const sx = Math.sin(tx * 0.42), kx = Math.cos(tx * 0.42);
      const sy = Math.sin(ty * 0.34), ky = Math.cos(ty * 0.34);
      let run = 0, o = 0;
      for (let row = 0; row < ROWS; row++) {
        const i = Math.min(N - 1, Math.max(0, row - 1));
        if (row > 1 && row < ROWS - 1) run += Math.hypot(cx[i] - cx[i - 1], cy[i] - cy[i - 1]);
        const p = Math.max(0, i - 1), n = Math.min(N - 1, i + 1);
        let dx = cx[n] - cx[p], dy = cy[n] - cy[p];
        const l = Math.hypot(dx, dy) || 1;
        dx /= l;
        dy /= l;
        const ext = row === 0 ? -hw * 1.1 : row === ROWS - 1 ? hw * 1.1 : 0;
        const s = i / (N - 1);
        const twist = calm ? 0 : wave * Math.sin(s * Math.PI) * (2.6 + k) * Math.sin(s * 5 + k * 1.7 + m * 2);
        const c = Math.cos(twist), sn = Math.sin(twist);
        const z0 = lerp(A.z[i], B.z[i], m) * 9 + (calm ? 0 : wave * (k ? 60 : -60) * Math.sin(s * Math.PI));
        const shade = lerp(A.shade[i], B.shade[i], m) * (1 - wave * 0.6);
        for (const v of [-1, 1]) {
          const x = cx[i] + dx * ext - dy * hw * v * c;
          const y = cy[i] + dy * ext + dx * hw * v * c;
          const z = z0 + hw * v * sn;
          const x1 = x * kx + z * sx, z1 = z * kx - x * sx;
          const y1 = y * ky + z1 * sy, z2 = z1 * ky - y * sy;
          const f = 1100 / (1100 - z2);
          data[o++] = ox + x1 * f * scale;
          data[o++] = oy + y1 * f * scale;
          data[o++] = z2;
          data[o++] = v;
          data[o++] = s;
          data[o++] = run + ext;
          data[o++] = total - run - ext;
          data[o++] = c;
          data[o++] = shade;
        }
      }
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, data);
      gl.uniform3fv(uStops, STOPS[k]);
      gl.uniform2f(uCut, lerp(A.cut0, B.cut0, m), lerp(A.cut1, B.cut1, m));
      gl.uniform1f(uHw, hw);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, ROWS * 2);
    };

    const frame = (now: number) => {
      // Телефону в покое хватает 30 кадров в секунду: это бережёт батарею
      const busy = grow < 1 || Math.abs(shownMix - mix) > 0.002 || Math.abs(speed) > 0.01 || scrollY !== lastY;
      if (W <= 860 && !busy && now - last < 30) {
        raf = requestAnimationFrame(frame);
        return;
      }
      // Если страница подтормозила, метка кадра бывает раньше запуска. Отрицательный шаг
      // раскручивает знак на десятки оборотов, поэтому шаг всегда положительный
      const dt = last ? Math.min(0.12, Math.max(0.001, (now - last) / 1000)) : 0.016;
      last = now;
      measure();
      const k = calm ? 1 : 1 - Math.exp(-dt * 7);
      shownMix = lerp(shownMix, calm ? Math.round(mix) : mix, calm ? 1 : 1 - Math.exp(-dt * (turn ? 4 : 7)));
      const kick = calm ? 0 : Math.max(-1, Math.min(1, (scrollY - lastY) / Math.max(1, H) / dt / 2.2));
      lastY = scrollY;
      speed = lerp(speed, kick, 1 - Math.exp(-dt * 9));
      if (!calm) clock += dt;
      const swayX = calm ? 0 : Math.sin(clock * 0.55) * 0.22, swayY = calm ? 0 : Math.cos(clock * 0.43) * 0.16;
      tx = lerp(tx, px + swayX, k * 0.6);
      ty = lerp(ty, py + swayY + speed * 1.5, k * 0.6);
      grow = Math.min(1, grow + dt / 2);

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(uView, W, H);
      gl.uniform1f(uGrow, grow < 0.5 ? 4 * grow ** 3 : 1 - Math.pow(2 - 2 * grow, 3) / 2);
      gl.uniform1f(uTime, clock);
      const wide = W > 860;
      // Знак стоит по центру места под шапкой, иначе она его обрезает
      const top = bar ? Math.max(0, bar.getBoundingClientRect().bottom) : 0;
      const scale = wide ? Math.min((W * 0.45) / 470, ((H - top) * 0.84) / 470) : Math.min((W * 0.82) / 470, (H * 0.33) / 470);
      gl.uniform1f(uPx, (scale * canvas.width) / W);
      const ox = wide ? W * 0.725 : W * 0.5;
      const oy = wide ? top + (H - top) * 0.5 : top + 20 + H * 0.17;
      drawBand(0, shownMix, ox, oy, scale);
      drawBand(1, shownMix, ox, oy, scale);

      // Когда знак закрыт цветным разделом, цикл останавливается до следующей прокрутки
      raf = !calm && (seen || Math.abs(shownMix - mix) > 0.002) ? requestAnimationFrame(frame) : 0;
    };
    const wake = () => {
      if (!raf) {
        last = 0; // первый кадр после паузы считаем обычным
        raf = requestAnimationFrame(frame);
      }
    };

    const resize = () => {
      const dpr = Math.min(innerWidth <= 860 ? 1.75 : 2, devicePixelRatio || 1);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      wake();
    };
    const move = (e: PointerEvent) => {
      if (calm || e.pointerType !== "mouse") return;
      px = (e.clientX / W) * 2 - 1;
      py = (e.clientY / H) * 2 - 1;
      wake();
    };
    rescan.current = () => {
      bar = document.querySelector(".trail") ?? document.querySelector(".header");
      stops = [...document.querySelectorAll<HTMLElement>("[data-shape]")].map((el) => ({
        el,
        shape: el.dataset.shape as ShapeName,
      }));
      // Новая страница открывается с другой прокруткой: это не рывок, знак не качаем
      lastY = scrollY;
      opened = true;
      wake();
    };

    rescan.current();
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    addEventListener("scroll", wake, { passive: true });
    addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      removeEventListener("scroll", wake);
      removeEventListener("pointermove", move);
      rescan.current = () => {};
    };
  }, []);

  useEffect(() => rescan.current(), [pathname]);

  return <canvas ref={ref} className="ribbon" aria-hidden="true" />;
}
