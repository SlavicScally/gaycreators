// Геометрия лент. Обе ленты логотипа описаны осевыми линиями в координатах 640×640
// (центр в нуле, ось y вниз) и перестраиваются из одного знака в другой.

export const N = 260;

export type ShapeName = "heart" | "links" | "copyright" | "section" | "door" | "alert";

type Pt = [number, number];

export type Band = {
  pts: Float32Array; // x, y
  z: Float32Array;
  shade: Float32Array; // тень там, где лента уходит под другую
  hw: number; // половина ширины
  cut0: number; // наклон среза на концах: 0 — перпендикулярно, ±1 — под 45°
  cut1: number;
};

export type Shape = [Band, Band];

const line = (x1: number, y1: number, x2: number, y2: number): Pt[] => {
  const n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1)));
  return Array.from({ length: n + 1 }, (_, i) => [x1 + ((x2 - x1) * i) / n, y1 + ((y2 - y1) * i) / n]);
};

const arc = (cx: number, cy: number, r: number, from: number, to: number): Pt[] => {
  const n = Math.max(8, Math.round((Math.abs(to - from) * Math.PI * r) / 180));
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = ((from + ((to - from) * i) / n) * Math.PI) / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
};

const rotate = (pts: Pt[], deg: number): Pt[] => {
  const a = (deg * Math.PI) / 180;
  return pts.map(([x, y]) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]);
};

type Spec = { path: Pt[]; z: (s: number) => number; hw: number; cut0?: number; cut1?: number };

function band({ path, z, hw, cut0 = 0, cut1 = 0 }: Spec): Band {
  const len = [0];
  for (let i = 1; i < path.length; i++) {
    len.push(len[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]));
  }
  const total = len[len.length - 1];
  const pts = new Float32Array(N * 2);
  const zs = new Float32Array(N);
  let j = 0;
  for (let i = 0; i < N; i++) {
    const target = (total * i) / (N - 1);
    while (j < len.length - 2 && len[j + 1] < target) j++;
    const t = Math.min(1, (target - len[j]) / (len[j + 1] - len[j] || 1));
    pts[i * 2] = path[j][0] + (path[j + 1][0] - path[j][0]) * t;
    pts[i * 2 + 1] = path[j][1] + (path[j + 1][1] - path[j][1]) * t;
    zs[i] = z(i / (N - 1));
  }
  return { pts, z: zs, shade: new Float32Array(N), hw, cut0, cut1 };
}

function castShade(a: Band, b: Band) {
  for (const [lo, hi] of [[a, b], [b, a]]) {
    for (let i = 0; i < N; i++) {
      let near = Infinity;
      for (let j = 0; j < N; j++) {
        if (hi.z[j] <= lo.z[i]) continue;
        near = Math.min(near, Math.hypot(lo.pts[i * 2] - hi.pts[j * 2], lo.pts[i * 2 + 1] - hi.pts[j * 2 + 1]));
      }
      const t = Math.min(1, Math.max(0, (near - hi.hw * 0.9) / (hi.hw * 2)));
      lo.shade[i] = 1 - t * t * (3 - 2 * t);
    }
  }
}

const make = (a: Spec, b: Spec): Shape => {
  const s: Shape = [band(a), band(b)];
  castShade(s[0], s[1]);
  return s;
};

const step = (s: number, at: number) => Math.tanh((s - at) * 18);

export function buildShapes(): Record<ShapeName, Shape> {
  // Логотип
  const heart = make(
    {
      path: [...line(2, -69, -47, -118), ...arc(-107, -58, 85, -45, -225), ...line(-167, 2, -40, 129)],
      z: () => -1, hw: 33, cut1: -1,
    },
    {
      path: [...line(-62, 0, 48, -118), ...arc(108, -58, 85, -135, 45), ...line(168, 2, -6, 176)],
      z: () => 1, hw: 33, cut0: -1, cut1: 1,
    },
  );

  // Два звена цепи под 45°
  const link = (shift: number, seam: number): Pt[] => {
    const h = 66, r = 66;
    const p = [
      ...arc(-h, 0, r, seam, 270), ...line(-h, -r, h, -r), ...arc(h, 0, r, -90, 90),
      ...line(h, r, -h, r), ...arc(-h, 0, r, 90, seam),
    ].map(([x, y]): Pt => [x + shift, y]);
    return rotate(p, -45);
  };
  // Стык первого звена лежит там, где его накрывает второе, поэтому он не виден
  const first = rotate(
    [
      ...arc(66, 0, 66, 61, 90), ...line(66, 66, -66, 66), ...arc(-66, 0, 66, 90, 270),
      ...line(-66, -66, 66, -66), ...arc(66, 0, 66, -90, 61),
    ].map(([x, y]): Pt => [x - 98, y]),
    -45,
  );
  const links = make(
    { path: first, z: (s) => step(s, 0.6) - step(s, 0.9) - 1, hw: 25 },
    { path: link(98, 241), z: () => 0, hw: 25 },
  );

  const copyright = make(
    { path: arc(0, 0, 196, 45, -316), z: () => 0, hw: 27 },
    { path: arc(0, 0, 88, -42, -318), z: () => 0, hw: 27 },
  );

  // Параграф: две одинаковые буквы S, вторая повёрнута на 180°
  const r = 66, h = r * 2 * Math.SQRT2, q = r * Math.SQRT1_2;
  const top = -152, mid = top + h;
  const s1: Pt[] = [
    ...arc(0, top, r, -8, -225),
    ...line(-q, top + q, q, mid - q),
    ...arc(0, mid, r, -45, 45),
    ...line(q, mid + q, q - 26, mid + q + 26),
  ];
  const under = (s: number) => (s > 0.78 ? -1 : 1);
  const section = make(
    { path: s1, z: under, hw: 24 },
    { path: rotate(s1, 180), z: (s) => under(s) * 0.9, hw: 24 },
  );

  // Портал: две вложенные арки
  const arch = (rad: number, spring: number): Pt[] => [
    ...line(-rad, 210, -rad, spring), ...arc(0, spring, rad, 180, 360), ...line(rad, spring, rad, 210),
  ];
  const door = make(
    { path: arch(168, -44), z: () => 0, hw: 31 },
    { path: arch(82, -20), z: () => 0, hw: 31 },
  );

  // Знак «внимание»: треугольник со скруглёнными углами и черта внутри
  const alert = make(
    {
      path: [
        ...line(0, 180, -150, 180), ...arc(-150, 130, 50, 90, 211), ...arc(0, -120, 50, 211, 329),
        ...arc(150, 130, 50, -31, 90), ...line(150, 180, 0, 180),
      ],
      z: () => 0, hw: 27,
    },
    { path: line(0, -70, 0, 110), z: () => 0, hw: 27, cut0: -1, cut1: 1 },
  );

  return { heart, links, copyright, section, door, alert };
}
