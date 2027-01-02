/** Кошелёк для пожертвований */
export const MONERO = "83fhe52jjaaVM8UX8mcqc2etPXQ4tKFEMSuUki1Nroga8QY5FFshUykMTAje8vZapLRLUewZBahPhVsZHYbEYK5yRL4idh1";

/** Деления шкалы в XMR. Пустая сумма — любая */
export const AMOUNTS = ["", "0.01", "0.02", "0.03", "0.05", "0.07", "0.1", "0.15", "0.2", "0.25", "0.3", "0.4", "0.5", "0.75", "1", "2", "3", "5"];

/** Ссылка, по которой кошелёк подставляет адрес и сумму. Она же зашита в QR-код */
export const payLink = (amount: string) => `monero:${MONERO}${amount && `?tx_amount=${amount}`}`;

// QR-код версии 9 с коррекцией Q: вмещает до 130 символов и читается, даже если закрыть логотипом центр
export const QR_SIZE = 53;
const DATA = 132, EC = 20, BLOCKS = [16, 16, 16, 16, 17, 17, 17, 17], MASK = 1;

const EXP: number[] = [], LOG: number[] = [];
for (let i = 0, v = 1; i < 255; i++) {
  EXP[i] = v;
  LOG[v] = i;
  v = v & 128 ? (v << 1) ^ 0x11d : v << 1;
}
const mul = (a: number, b: number) => (a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0);

// Порождающий многочлен Рида — Соломона, старший коэффициент 1 опущен
let GEN = [1];
for (let i = 0; i < EC; i++) GEN = [...GEN, 0].map((c, j) => c ^ (j ? mul(GEN[j - 1], EXP[i]) : 0));
GEN = GEN.slice(1);

const repair = (data: number[]) => {
  const rest = new Array<number>(EC).fill(0);
  for (const byte of data) {
    const lead = byte ^ rest.shift()!;
    rest.push(0);
    GEN.forEach((g, i) => { rest[i] ^= mul(g, lead); });
  }
  return rest;
};

/** Остаток для служебных полей: формата и версии */
const bch = (value: number, poly: number, bits: number) => {
  let v = value << bits;
  for (let i = 31; i >= bits; i--) if ((v >>> i) & 1) v ^= poly << (i - bits);
  return (value << bits) | v;
};

/** Клетки QR-кода по строкам: 1 — чёрная */
export function qr(text: string): Uint8Array {
  const n = QR_SIZE;
  const cells = new Uint8Array(n * n), taken = new Uint8Array(n * n);
  const put = (x: number, y: number, dark: boolean | number) => {
    if (x < 0 || y < 0 || x >= n || y >= n) return;
    cells[y * n + x] = dark ? 1 : 0;
    taken[y * n + x] = 1;
  };
  for (let i = 0; i < n; i++) { put(i, 6, i % 2 === 0); put(6, i, i % 2 === 0); }
  const square = (cx: number, cy: number, r: number, light: number) => {
    for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
      const d = Math.max(Math.abs(x), Math.abs(y));
      put(cx + x, cy + y, d !== light && d !== 4);
    }
  };
  for (const [x, y] of [[3, 3], [n - 4, 3], [3, n - 4]]) square(x, y, 4, 2);
  for (const x of [6, 26, 46]) for (const y of [6, 26, 46])
    if (!(x === 6 && y === 6) && !(x === 6 && y === 46) && !(x === 46 && y === 6)) square(x, y, 2, 1);
  const format = bch((3 << 3) | MASK, 0x537, 10) ^ 0x5412;
  for (let i = 0; i < 15; i++) {
    const bit = (format >> i) & 1;
    put(8, i < 6 ? i : i < 8 ? i + 1 : n - 15 + i, bit);
    put(i < 8 ? n - 1 - i : i === 8 ? 7 : 14 - i, 8, bit);
  }
  put(8, n - 8, 1);
  const version = bch(9, 0x1f25, 12);
  for (let i = 0; i < 18; i++) {
    const a = Math.floor(i / 3), b = n - 11 + (i % 3);
    put(a, b, (version >> i) & 1);
    put(b, a, (version >> i) & 1);
  }

  const bytes = [...new TextEncoder().encode(text)];
  if (bytes.length > DATA - 2) throw new Error("QR: текст не помещается");
  const bits = "0100" + [bytes.length, ...bytes].map((b) => b.toString(2).padStart(8, "0")).join("") + "0000";
  const data = bits.match(/.{8}/g)!.map((b) => parseInt(b, 2));
  for (let i = 0; data.length < DATA; i++) data.push(i % 2 ? 0x11 : 0xec);
  let at = 0;
  const blocks = BLOCKS.map((size) => data.slice(at, (at += size)));
  const fixes = blocks.map(repair);
  const stream: number[] = [];
  for (let i = 0; i < 17; i++) for (const b of blocks) if (i < b.length) stream.push(b[i]);
  for (let i = 0; i < EC; i++) for (const f of fixes) stream.push(f[i]);

  let k = 0, up = true;
  for (let right = n - 1; right > 0; right -= 2, up = !up) {
    if (right === 6) right--;
    for (let j = 0; j < n; j++) {
      const y = up ? n - 1 - j : j;
      for (const x of [right, right - 1]) {
        if (taken[y * n + x]) continue;
        const bit = k < stream.length * 8 ? (stream[k >> 3] >> (7 - (k & 7))) & 1 : 0;
        cells[y * n + x] = bit ^ (y % 2 === 0 ? 1 : 0);
        k++;
      }
    }
  }
  return cells;
}
