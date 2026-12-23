import { D, LEN, barAt, tOf, smooth, clamp, lerp, rnd, hit, find } from "./time.js";
import { L, CARS, NOSE, HOME, dist, distB, distC, camD, at, camera, signAt } from "./move.js";
import { Geo, lin } from "./gl.js";
import { rect, RED, BLUE, CREAM, INK, NEONS } from "./atlas.js";
import { PATHS } from "./shader.js";

const FULL = [[0, 0], [1, 0], [1, 1], [0, 1]];
const uvOf = (r) => [[r[0], r[1]], [r[2], r[1]], [r[2], r[3]], [r[0], r[3]]];
const one = (x, y, d, path = 11, tint = [1, 1, 1, 1], s = [1, 1, 1, 0]) => [x, y, d, path, ...s, ...tint];
const cr = lin(CREAM), ink = lin(INK), red = lin(RED), blue = lin(BLUE), steel = lin("#59627a"), dark = lin("#161a2a"), white = lin("#f4f1e6");
const TINT = [1, 1, 1];

const car = (far = false) => {
  const g = new Geo(), W = 1.4, F = 1.15, SI = 2.04, HD = 3.0, TP = 3.62, E = 9.25;
  const doors = [-6, 0, 6], wins = [];
  const spans = [[-9.25, -6.66], [-5.34, -0.66], [0.66, 5.34], [6.66, 9.25]];
  for (const m of [-1, 1]) {
    const wall = (y0, y1, a, b, out, k) => {
      const xo = W * m, xi = (W - 0.05) * m, xn = (W - 0.07) * m;
      g.box(Math.min(xo, xi), Math.max(xo, xi), y0, y1, a, b, out, k);
      g.quad([xn, y0, a], [xn, y0, b], [xn, y1, b], [xn, y1, a], cr, 3, null, [-m, 0, 0]);
    };
    for (const [a, b] of spans) {
      wall(0.92, SI - 0.08, a, b, TINT, 0.5);
      wall(SI - 0.08, SI, a, b, cr, 0);
      wall(HD, HD + 0.14, a, b, cr, 0);
      wall(HD + 0.14, TP, a, b, TINT, 0.5);
      const lo = a + (a < -8 ? 0.7 : 0.2), hi = b - (b > 8 ? 0.7 : 0.2), mid = (lo + hi) / 2;
      const w = hi - lo > 3 ? [[lo, mid - 0.05], [mid + 0.05, hi]] : [[lo, hi]];
      let c = a;
      for (const [p, q] of w) (wall(SI, HD, c, p, cr, 0), (c = q), wins.push([m, p, q]));
      wall(SI, HD, c, b, cr, 0);
    }
    for (const c of doors) {
      wall(HD, HD + 0.2, c - 0.66, c + 0.66, cr, 0);
      wall(HD + 0.2, TP, c - 0.66, c + 0.66, TINT, 0.5);
      const u = m < 0 ? FULL : [FULL[1], FULL[0], FULL[3], FULL[2]];
      const xo = (W + 0.006) * m, xi = (W - 0.085) * m;
      const e = m > 0 ? 1 : -1;
      g.quad([xo, 3.02, c + 0.56 * -e], [xo, 3.02, c + 0.56 * e], [xo, 3.14, c + 0.56 * e], [xo, 3.14, c - 0.56 * e], TINT, 10, FULL, [m, 0, 0]);
      g.quad([xi, 3.05, c + 0.56 * e], [xi, 3.05, c - 0.56 * e], [xi, 3.17, c - 0.56 * e], [xi, 3.17, c + 0.56 * e], TINT, 10, FULL, [-m, 0, 0]);
      if (far) {
        const x0 = (W - 0.05) * m, x1 = W * m, b = (y0, y1, p, q, col, k) => g.box(Math.min(x0, x1), Math.max(x0, x1), y0, y1, c + p, c + q, col, k);
        b(F - 0.02, SI, -0.66, 0.66, TINT, 0.5);
        b(SI, HD, -0.055, 0.055, cr, 0);
        for (const s of [-1, 1]) b(SI, HD, s > 0 ? 0.6 : -0.66, s > 0 ? 0.66 : -0.6, cr, 0);
      } else for (const s of [-1, 1]) {
        const an = m < 0 ? () => [2, s * 0.63] : null, x0 = (W - 0.045) * m, x1 = (W - 0.015) * m;
        const xa = Math.min(x0, x1), xb = Math.max(x0, x1);
        const seg = (y0, y1, p, q, col, k) => g.box(xa, xb, y0, y1, c + Math.min(s * p, s * q), c + Math.max(s * p, s * q), col, k, an);
        seg(F - 0.02, SI - 0.08, 0.005, 0.66, TINT, 0.5);
        seg(SI - 0.08, SI, 0.005, 0.66, cr, 0);
        seg(SI, HD, 0.005, 0.055, cr, 0);
        seg(SI, HD, 0.6, 0.66, cr, 0);
        const xs = (W - 0.05) * m, fc = (y0, y1, p, q) => g.quad([xs, y0, c + s * p], [xs, y0, c + s * q], [xs, y1, c + s * q], [xs, y1, c + s * p], cr, 3, an, [-m, 0, 0]);
        fc(F, SI, 0.012, 0.66);
        fc(SI, HD, 0.012, 0.055);
        fc(SI, HD, 0.6, 0.66);
      }
      if (!far) for (const s of [-1, 1]) g.tube([0.98 * m, F, c + s * 0.76], [0.98 * m, 3.3, c + s * 0.76], 0.017, steel, 3, 6);
    }
    for (const [a, b] of [spans[1], spans[2]]) {
      const p = a + 0.18, q = b - 0.18;
      g.box(m < 0 ? -1.32 : 0.86, m < 0 ? -0.86 : 1.32, F + 0.17, F + 0.43, p, q, TINT, 3.5);
      g.box(m < 0 ? -1.32 : 1.2, m < 0 ? -1.2 : 1.32, F + 0.43, F + 0.86, p, q, TINT, 3.5);
      for (const e of [p - 0.03, q]) g.box(m < 0 ? -1.32 : 0.86, m < 0 ? -0.86 : 1.32, F, F + 0.95, e, e + 0.03, cr, 3);
      if (far) continue;
      g.tube([0.66 * m, F + 1.93, a], [0.66 * m, F + 1.93, b], 0.013, steel, 3, 5);
      for (let d = p + 0.2; d < q; d += 0.42) {
        const y = F + 1.93, sw = (v) => [1, (y - v[1]) * 1.6];
        g.box(0.66 * m - 0.012, 0.66 * m + 0.012, y - 0.24, y, d - 0.018, d + 0.018, cr, 3, sw);
        const ring = [[0, -0.24], [0.062, -0.35], [-0.062, -0.35]];
        ring.forEach((r, i) => {
          const n = ring[(i + 1) % 3];
          g.tube([0.66 * m, y + r[1], d + r[0]], [0.66 * m, y + n[1], d + n[0]], 0.011, white, 3, 4, sw);
        });
      }
      g.box(m < 0 ? -1.32 : 1.02, m < 0 ? -1.02 : 1.32, F + 1.72, F + 1.75, p, q, steel, 3);
    }
  }
  g.box(-1.34, 1.34, 0.9, F, -E, E, lin("#3a4258"), 3);
  g.quad([-1.33, 3.36, -E], [1.33, 3.36, -E], [1.33, 3.36, E], [-1.33, 3.36, E], cr, 3, null, [0, -1, 0]);
  for (const x of [-0.6, 0.6]) g.box(x - 0.07, x + 0.07, 3.33, 3.355, -8.6, 8.6, lin("#fff2d6"), 1);
  const R = [[-1.4, TP], [-1.22, 3.78], [-0.6, 3.88], [0.6, 3.88], [1.22, 3.78], [1.4, TP]];
  for (let i = 0; i < 5; i++) {
    const [a, b] = [R[i], R[i + 1]];
    g.quad([a[0], a[1], -E], [b[0], b[1], -E], [b[0], b[1], E], [a[0], a[1], E], TINT, 0.5, null, [-(b[1] - a[1]), b[0] - a[0], 0]);
  }
  for (const [a, b] of [[-5.4, -2.6], [2.6, 5.4]]) g.box(-0.8, 0.8, 3.86, 4.14, a, b, lin("#8a91a3"), 0);
  for (const s of [-1, 1]) {
    const a = s * E, b = s * (E + 0.27), p = Math.min(a, b), q = Math.max(a, b);
    for (const [x0, x1, y0, y1] of [[-1.4, -0.42, 0.95, 3.6], [0.42, 1.4, 0.95, 3.6], [-0.42, 0.42, 3.05, 3.6]]) g.box(x0, x1, y0, y1, Math.min(a - 0.05 * s, a), Math.max(a - 0.05 * s, a), cr, 3);
    g.box(-0.62, -0.5, 1.0, 3.25, p, q, dark, 0);
    g.box(0.5, 0.62, 1.0, 3.25, p, q, dark, 0);
    g.box(-0.62, 0.62, 3.13, 3.25, p, q, dark, 0);
    g.box(-0.62, 0.62, 0.95, 1.1, p, q, dark, 0);
    g.box(-0.95, 0.95, 0.42, 0.72, s * 6.3 - 1.5, s * 6.3 + 1.5, dark, 0);
    if (!far) for (const w of [-1.05, 1.05]) for (const x of [-0.56, 0.56]) g.tube([x - 0.06, 0.44, s * 6.3 + w], [x + 0.06, 0.44, s * 6.3 + w], 0.43, steel, 0, 14);
  }
  for (const [a, b, h] of [[-4.2, -2.4, 0.4], [-2.1, 0.4, 0.34], [0.8, 2, 0.45], [2.3, 4.4, 0.38]]) g.box(-1.25, 1.25, h, 0.92, a, b, dark, 0);
  if (!far) [[-6, 0], [-3.4, 1], [3.4, 2], [6, 3]].forEach(([d, i]) => {
    for (const s of [-1, 1]) {
      const r = uvOf(rect["A" + ((i * 2 + (s > 0)) % 6)]), x = 0.36;
      for (const f of [-1, 1]) g.quad([-x * f, 2.86, d + 0.02 * f * -1], [x * f, 2.86, d - 0.02 * f], [x * f, 3.3, d - 0.02 * f], [-x * f, 3.3, d - 0.02 * f], TINT, 4.5, r, [0, 0, -f]);
    }
  });
  return g;
};
const nose = () => {
  const g = new Geo(), a = 9.25, prof = [[0.55, 1.35, 10.35], [0.95, 1.36, 10.55], [1.95, 1.3, 10.52], [3.02, 1.16, 10.1], [3.3, 1.1, 9.95], [3.72, 0.95, 9.6]];
  const kinds = [[dark, 0], [TINT, 0.5], [ink, 9], [ink, 0], [TINT, 0.5]];
  const base = [1.4, 1.4, 1.4, 1.4, 1.4, 1.2];
  for (let i = 0; i < 5; i++) {
    const [y0, x0, d0] = prof[i], [y1, x1, d1] = prof[i + 1], [c, k] = kinds[i];
    g.quad([-x0 * 0.8, y0, d0], [x0 * 0.8, y0, d0], [x1 * 0.8, y1, d1], [-x1 * 0.8, y1, d1], c, k, null, [0, (d0 - d1) * 1, y1 - y0]);
    for (const m of [-1, 1]) {
      const p = [x0 * 0.8 * m, y0, d0], q = [x1 * 0.8 * m, y1, d1], b0 = [base[i] * m, y0, a], b1 = [base[i + 1] * m, y1, a];
      const s0 = [x0 * m, y0, d0 - 0.35], s1 = [x1 * m, y1, d1 - 0.35];
      g.quad(p, s0, s1, q, c, k, null, [0.8 * m, 0, 0.7]);
      const side = i === 2 ? [cr, 0] : i === 3 ? [TINT, 0.5] : [c, k];
      g.quad(s0, b0, b1, s1, side[0], side[1], null, [m, 0, 0.12]);
      if (i === 2) g.quad([(x0 + 0.02) * m, y0 + 0.15, d0 - 0.45], [(base[2] + 0.004) * m, y0 + 0.15, a + 0.35], [(base[2] + 0.004) * m, y1 - 0.1, a + 0.35], [(x1 + 0.05) * m, y1 - 0.1, d1 - 0.4], ink, 9, null, [m, 0, 0.1]);
    }
  }
  g.quad([-0.95, 3.72, 9.6], [0.95, 3.72, 9.6], [1.2, 3.8, a], [-1.2, 3.8, a], TINT, 0.5, null, [0, 1, 0.2]);
  for (const m of [-1, 1]) {
    g.box(m < 0 ? -1.02 : 0.62, m < 0 ? -0.62 : 1.02, 1.42, 1.7, 10.3, 10.58, ink, 0);
    g.box(m < 0 ? -0.98 : 0.66, m < 0 ? -0.66 : 0.98, 1.46, 1.66, 10.5, 10.6, lin("#fff0cc").map((v) => v * 1), 1);
  }
  g.box(-1.0, 1.0, 1.08, 1.2, 10.52, 10.57, cr, 0);
  g.box(-0.02, 0.02, 1.98, 2.9, 10.5, 10.55, ink, 0);
  for (const m of [-1, 1]) g.tube([0.14 * m, 2.0, 10.56], [0.62 * m, 2.62, 10.36], 0.014, dark, 0, 4);
  g.box(-0.36, 0.36, 0.62, 0.86, 10.3, 10.72, steel, 0);
  return g;
};
const frontSign = () => new Geo().quad([0.52, 3.04, 10.125], [-0.52, 3.04, 10.125], [-0.52, 3.18, 10.06], [0.52, 3.18, 10.06], TINT, 5, FULL, [0, 0, 1]);
const panto = () => {
  const g = new Geo(), c = steel;
  for (const x of [-0.5, 0.5]) {
    g.tube([x, 4.0, -0.9], [x * 0.7, 4.65, 0.3], 0.03, c, 0, 5);
    g.tube([x * 0.7, 4.65, 0.3], [x * 0.9, 5.06, -0.5], 0.025, c, 0, 5);
  }
  g.box(-0.85, 0.85, 5.05, 5.1, -0.62, -0.54, c, 0);
  g.box(-0.85, 0.85, 5.05, 5.1, -0.46, -0.38, c, 0);
  g.box(-0.8, 0.8, 3.9, 4.02, -1.2, 1.2, dark, 0);
  return g;
};
const ladder = (span, step) => {
  const o = [];
  for (let d = -span[0]; d <= span[1]; d += step) o.push(d);
  return o;
};
const rails = () => {
  const g = new Geo(), c = lin("#aab4c8");
  const ds = [...ladder([140, 60], 4), ...ladder([-76, 420], 16)];
  for (let i = 0; i < ds.length - 1; i++) for (const x of [-0.56, 0.56]) g.box(x - 0.045, x + 0.045, -0.02, 0.13, ds[i], ds[i + 1], c, 0, null, "bnf");
  return g;
};
export const SLP = L / 30;
const sleepers = () => {
  const g = new Geo(), c = lin("#6d7082");
  for (let i = -90; i < 260; i++) g.box(-1.12, 1.12, -0.24, -0.02, i * SLP, i * SLP + 0.2, c, 0, null, "blr");
  return g;
};
const wires = () => {
  const g = new Geo(), c = lin("#0a0c16");
  const ds = ladder([133, 304], L / 4);
  for (let i = 0; i < ds.length - 1; i++) {
    g.box(-0.02, 0.02, 5.1, 5.14, ds[i], ds[i + 1], c, 0, null, "nf");
    g.box(-0.022, 0.022, 5.5, 5.545, ds[i], ds[i + 1], c, 0, () => [3, 2.4], "nf");
    if (i % 2) g.box(-0.012, 0.012, 5.12, 5.62, ds[i] - 0.02, ds[i] + 0.02, c, 0);
  }
  return g;
};
const gantry = () => {
  const g = new Geo(), c = lin("#4a5270"), a = -6.7, b = 6.7;
  for (const x of [a, b]) g.box(x - 0.15, x + 0.15, -0.3, 7.2, -0.15, 0.15, c);
  for (const y of [6.5, 7.1]) g.box(a, b, y - 0.06, y + 0.06, -0.07, 0.07, c);
  for (let i = 0; i < 12; i++) {
    const x = a + ((b - a) * i) / 12, x2 = a + ((b - a) * (i + 1)) / 12;
    g.tube([x, i % 2 ? 6.5 : 7.1, 0], [x2, i % 2 ? 7.1 : 6.5, 0], 0.045, c, 0, 4);
  }
  for (const x of [-3.6, 0, 3.5]) {
    g.box(x + 1.1, x + 1.18, 5.2, 6.5, -0.04, 0.04, c);
    g.tube([x + 1.14, 6.1, 0], [x, 5.9, 0], 0.03, c, 0, 4);
    g.tube([x + 1.14, 5.35, 0], [x - 0.25, 5.2, 0], 0.03, c, 0, 4);
  }
  return g;
};
const glow = () => {
  const g = new Geo();
  for (const x of [-4.9, -1.75, 1.8, 5]) g.box(x - 0.62, x + 0.62, 6.36, 6.45, -0.09, 0.09, lin("#ffdca2"), 1);
  return g;
};
const shed = () => {
  const g = new Geo(), w = lin("#c9c2b2"), rf = lin("#8b93a4"), n = 5, a = -33.5, b = 58.5, s = (b - a) / 11;
  for (let i = 0; i < 11; i++) {
    const x0 = a + i * s, x1 = x0 + s;
    g.quad([x0, 8.2, 0], [x1 - 1.4, 11.4, 0], [x1 - 1.4, 11.4, 130], [x0, 8.2, 130], i % 2 ? rf : lin("#7f8798"), 0, null, [-0.36, 1, 0]);
    g.quad([x1 - 1.4, 11.4, 0], [x1, 8.2, 0], [x1, 8.2, 130], [x1 - 1.4, 11.4, 130], lin("#cfe0ee"), 0, null, [1, 0.4, 0]);
    g.quad([x0, 8.2, 0], [x1, 8.2, 0], [x1 - 1.4, 11.4, 0], [x1 - 1.4, 11.4, 0], w, 0, null, [0, 0, -1]);
  }
  g.box(a - 0.4, b + 0.4, 6.4, 8.25, -0.4, 0.2, w);
  g.box(a - 0.4, a, -0.3, 8.2, 0, 130, w).box(b, b + 0.4, -0.3, 8.2, 0, 130, w).box(a, b, -0.3, 8.2, 129, 130, dark);
  for (let i = 0; i <= 11; i++) g.box(a + i * s - 0.3, a + i * s + 0.3, -0.3, 6.4, -0.3, 0.4, w);
  g.box(a - 0.42, b + 0.42, 7.9, 8.27, -0.44, -0.4, red);
  return g;
};
const bridge = () => {
  const g = new Geo(), c = lin("#262c46");
  g.box(-60, 60, 7.6, 8.5, -2.1, 2.1, c);
  g.box(-60, 60, 8.5, 9.4, -2.1, -1.9, c);
  g.box(-60, 60, 8.5, 9.4, 1.9, 2.1, c);
  for (const x of [-7.4, 7.6]) g.box(x - 0.45, x + 0.45, -0.3, 7.6, -1.2, 1.2, c);
  for (const x of [-5.4, -1.8, 1.75, 5.4]) g.box(x - 0.9, x + 0.9, 7.5, 7.61, -2.16, -1.98, lin("#ffe2ad"), 1);
  return g;
};
const lamp = () => {
  const g = new Geo();
  for (const x of [-1.72, 1.75]) {
    g.box(x - 0.05, x + 0.05, -0.2, 0.2, -0.05, 0.05, dark);
    g.box(x - 0.1, x + 0.1, 0.2, 0.36, -0.09, 0.09, lin("#ffcf8a"), 1);
  }
  return g;
};
const post = () => {
  const g = new Geo();
  g.box(-0.05, 0.05, -0.3, 1.6, -0.02, 0.08, dark);
  g.quad([-0.85, 1.5, 0], [0.85, 1.5, 0], [0.85, 3.2, 0], [-0.85, 3.2, 0], TINT, 6, FULL, [0, 0, -1]);
  return g;
};
const wall = () => new Geo().box(-0.1, 0.1, 0, 1, 0, 1, TINT, 8, null, "b");
const board = () => {
  const g = new Geo(), w = 8.6, h = 3.6;
  g.quad([-w, 7.35, -0.3], [w, 7.35, -0.3], [w, 7.35 + h, -0.3], [-w, 7.35 + h, -0.3], TINT, 5, FULL, [0, 0, -1]);
  g.box(-w - 0.15, w + 0.15, 7.2, 7.5 + h, -0.28, 0, dark);
  for (const x of [-w, w]) g.box(x - 0.22, x + 0.22, -9, 7.4, -0.3, 0.1, dark);
  return g;
};
const house = () => new Geo().box(-0.5, 0.5, 0, 1, -0.5, 0.5, TINT, 2, (v) => [v[0], v[2]], "b");
const tank = () => {
  const g = new Geo(), c = lin("#2a3252");
  g.tube([0, 1.2, 0], [0, 3, 0], 1, c, 0, 10);
  for (const [x, d] of [[-0.6, -0.6], [0.6, -0.6], [0.6, 0.6], [-0.6, 0.6]]) g.box(x - 0.06, x + 0.06, 0, 1.2, d - 0.06, d + 0.06, c);
  g.tube([1.8, 0, 1.4], [1.8, 5.2, 1.4], 0.05, c, 0, 4);
  for (const y of [4.2, 4.7]) g.box(1.2, 2.4, y, y + 0.05, 1.37, 1.43, c);
  return g;
};
const tree = () => {
  const g = new Geo(), c = [lin("#5f7d70"), lin("#74907c")];
  g.tube([0, 0, 0], [0, 1.6, 0], 0.13, lin("#5a4a44"), 0, 5);
  const R = [[0.5, 1.3], [1.5, 2.1], [1.62, 3.1], [1.05, 4.2], [0.05, 4.8]];
  for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) {
    const p = (k, a) => [Math.cos(a) * R[k][0], R[k][1], Math.sin(a) * R[k][0]], a = (i / 7) * 6.2832, b = ((i + 1) / 7) * 6.2832, m = (a + b) / 2;
    g.quad(p(j, a), p(j, b), p(j + 1, b), p(j + 1, a), c[(i + j) % 2], 0, null, [Math.cos(m), [-0.7, 0.1, 0.8, 1.6][j], Math.sin(m)]);
  }
  return g;
};
const neon = (s) => new Geo()
  .quad([0, 0, -s], [0, 0, s], [0, 1, s], [0, 1, -s], TINT, 5, FULL, [s, 0, 0])
  .box(s > 0 ? -0.1 : 0.03, s > 0 ? -0.03 : 0.1, 0, 1, -1, 1, dark);
const flag = (s) => new Geo()
  .quad([0, 0, 0], [0.25 * s, 0, 0], [0.25 * s, 1, 0], [0, 1, 0], TINT, 5, s > 0 ? FULL : [FULL[1], FULL[0], FULL[3], FULL[2]], [0, 0, -1])
  .box(Math.min(0, 0.25 * s), Math.max(0, 0.25 * s), 0, 1, 0.01, 0.04, dark);
const bill = () => {
  const g = new Geo();
  g.quad([-0.5, 0.22, 0], [0.5, 0.22, 0], [0.5, 0.83, 0], [-0.5, 0.83, 0], TINT, 5, FULL, [0, 0, -1]);
  g.box(-0.52, 0.52, 0.2, 0.85, 0.01, 0.05, dark);
  for (const x of [-0.4, 0, 0.4]) g.box(x - 0.01, x + 0.01, 0, 0.22, 0.01, 0.05, dark);
  return g;
};
const mast = () => {
  const g = new Geo(), c = lin("#3b4362");
  g.box(-0.14, 0.14, -0.3, 13, -0.14, 0.14, c);
  g.box(-1.4, 1.4, 12.6, 13, -0.15, 0.15, c);
  for (const x of [-1.1, -0.4, 0.4, 1.1]) g.box(x - 0.24, x + 0.24, 12.2, 12.62, -0.2, 0.2, lin("#ffe9c4"), 1);
  return g;
};
const station = (m) => {
  const g = new Geo(), e = 1.56, X = (x) => x * m, H = 1.1;
  const bx = (x0, x1, ...r) => g.box(Math.min(X(x0), X(x1)), Math.max(X(x0), X(x1)), ...r);
  const con = lin("#8b90a0");
  bx(e, 8.6, -0.3, H, 0, L, con);
  bx(e - 0.02, e + 0.1, H - 0.12, H + 0.012, 0, L, white);
  for (let i = 0; i < 63; i++) {
    const d = i * (L / 63), w = L / 63, r = uvOf(rect.dot);
    g.quad([X(e + 0.85), H + 0.014, d], [X(e + 0.85 + w), H + 0.014, d], [X(e + 0.85 + w), H + 0.014, d + w], [X(e + 0.85), H + 0.014, d + w], TINT, 4, r, [0, 1, 0]);
  }
  for (const d of [3, 12.5]) {
    bx(4.9, 5.2, H, 4.2, d - 0.15, d + 0.15, lin("#c9ccd2"));
    bx(2.0, 8.4, 4.05, 4.2, d - 0.1, d + 0.1, lin("#5a627c"));
  }
  bx(1.3, 8.9, 4.2, 4.42, 0, L, lin("#3a425e"));
  for (const x of [2.9, 6.8]) for (const d of [0.8, 7.1, 13.4]) bx(x - 0.09, x + 0.09, 4.0, 4.07, d, d + 4.8, lin("#eaf4ff"), 1.5);
  bx(5.4, 5.9, H + 0.35, H + 0.42, 5.6, 8.8, red);
  bx(5.86, 5.92, H + 0.42, H + 0.85, 5.6, 8.8, red);
  for (const d of [5.9, 8.5]) bx(5.5, 5.8, H, H + 0.36, d, d + 0.06, dark);
  bx(5.4, 6.1, H, H + 1.83, 14.2, 15.4, red);
  bx(5.37, 5.4, H + 0.75, H + 1.66, 14.3, 15.3, lin("#fdf3da"), 1);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) bx(5.33, 5.37, H + 0.82 + r * 0.28, H + 1.02 + r * 0.28, 14.36 + i * 0.155, 14.45 + i * 0.155, [red, blue, lin("#1c6f5a"), ink, lin("#e09a12"), white][(i + r * 2) % 6]);
  return g;
};
const plate = (m) => {
  const g = new Geo(), a = 1.15 * m;
  g.quad([0, 0, a], [0, 0, -a], [0, 1.19, -a], [0, 1.19, a], TINT, 6.5, FULL, [-m, 0, 0]);
  g.box(m > 0 ? 0.01 : -0.08, m > 0 ? 0.08 : -0.01, -0.04, 1.23, -1.19, 1.19, dark);
  for (const d of [-0.9, 0.9]) g.box(-0.03, 0.03, -1.1, 0, d - 0.03, d + 0.03, dark);
  return g;
};
const hang = () => {
  const g = new Geo();
  g.box(-1.02, 1.02, 0, 0.62, -0.1, -0.002, ink);
  g.quad([1, 0.32, 0], [-1, 0.32, 0], [-1, 0.6, 0], [1, 0.6, 0], TINT, 4.5, uvOf(rect.lane), [0, 0, 1]);
  g.quad([0.95, 0.06, 0], [-0.95, 0.06, 0], [-0.95, 0.262, 0], [0.95, 0.262, 0], TINT, 10, FULL, [0, 0, 1]);
  for (const x of [-0.8, 0.8]) g.box(x - 0.02, x + 0.02, 0.62, 1.1, -0.07, -0.03, dark);
  return g;
};
const truss = () => {
  const g = new Geo(), c = lin("#3e486c"), h = L / 2;
  for (const x of [-6.2, 6.1]) {
    g.box(x - 0.2, x + 0.2, 7, 7.45, 0, L, c);
    g.box(x - 0.2, x + 0.2, -0.6, 0.35, 0, L, c);
    for (const d of [0, h]) {
      g.box(x - 0.16, x + 0.16, 0, 7, d - 0.18, d + 0.18, c);
      g.tube([x, 0.2, d], [x, 7.1, d + h], 0.17, c, 0, 5);
    }
  }
  for (const d of [0, h]) g.box(-6.2, 6.1, 7.05, 7.35, d - 0.15, d + 0.15, c);
  return g;
};
const deck = () => new Geo().box(-7.3, 7.3, -1.3, -0.26, 0, L, lin("#3b4058")).box(-7.4, -7.2, -1.3, 0.5, 0, L, lin("#5a6078")).box(7.2, 7.4, -1.3, 0.5, 0, L, lin("#5a6078"));
const pier = () => new Geo().box(-3.4, 3.4, -9, -2.6, -0.9, 0.9, lin("#4a5068")).box(-6.6, 6.6, -2.6, -1.3, -1.1, 1.1, lin("#4a5068"));
const unit = () => new Geo().box(0, 1, 0, 1, 0, 1, TINT, 0.5);
const hole = () => {
  const g = new Geo(), c = lin("#30364f");
  g.box(-6.9, -6.7, -0.3, 6.4, 0, L, c).box(6.7, 6.9, -0.3, 6.4, 0, L, c).box(-6.9, 6.9, 7.3, 7.5, 0, L, c);
  g.quad([-6.8, 5.4, 0], [-5.2, 7.35, 0], [-5.2, 7.35, L], [-6.8, 5.4, L], c, 0, null, [1, -1, 0]);
  g.quad([6.8, 5.4, 0], [5.2, 7.35, 0], [5.2, 7.35, L], [6.8, 5.4, L], c, 0, null, [-1, -1, 0]);
  for (const x of [-6.64, 6.64]) g.box(x - 0.04, x + 0.04, 3.0, 3.22, L / 2 - 0.9, L / 2 + 0.9, lin("#ffc27a"), 1);
  for (const x of [-6.66, 6.66]) g.box(x - 0.03, x + 0.03, 1.2, 1.28, 0, L, lin("#5b6484"), 0);
  return g;
};
const pane = (w, h) => new Geo().quad([0, 0, w / 2], [0, 0, -w / 2], [0, h, -w / 2], [0, h, w / 2], TINT, 11, [[0, 1], [1, 1], [1, 0], [0, 0]], [-1, 0, 0]).quad([0, -0.6, w / 2], [0, -0.6, -w / 2], [0, 0, -w / 2], [0, 0, w / 2], TINT, 11, [[0, 0.995], [1, 0.995], [1, 0.995], [0, 0.995]], [-1, 0, 0]);
const mistPane = (w, h) => new Geo().quad([0, 0, w / 2], [0, 0, -w / 2], [0, h, -w / 2], [0, h, w / 2], TINT, 12, [[0, 1], [1, 1], [1, 0], [0, 0]], [-1, 0, 0]);
const ghost = () => {
  const g = new Geo(), c = lin("#ffeccb");
  for (const y of [2.47, 2.86]) g.quad([0, y, -2.2], [0, y, 2.2], [0, y + 0.05, 2.2], [0, y + 0.05, -2.2], c, 13, FULL, [-1, 0, 0]);
  return g;
};

export const REG = {};
export const HALT = (long) => (long ? [46.2, 48.8] : [27.2, 29.8]);
const LYR = (i) => D.line[i];
export const build = (E) => {
  const b = (k, v) => (REG[k] = v);
  b("tA0", at(63.02)), b("tA1", at(64.93)), b("tB0", at(82.05)), b("tB1", at(84.02));
  b("river0", at(65.98) - 8), b("river1", at(67.02) + 6);
  b("via0", at(86.6)), b("via1", at(99.6));
  b("yard", at(116.2));
  b("br", at(49.1));
  b("off0", at(75.5)), b("off1", at(84.02));
  const tun = (d, p = 0) => (d > REG.tA0 - p && d < REG.tA1 + p) || (d > REG.tB0 - p && d < REG.tB1 + p);
  const low = (d, x = 0) => (d > REG.river0 - Math.min(Math.abs(x), 420) * 0.22 && d < REG.river1 + Math.min(Math.abs(x), 420) * 0.22 ? 1 : d > REG.via0 && d < REG.via1 ? 2 : 0);
  const stations = [[-150, 76, -1, 0], [-150, 76, 1, 3.5]];
  const stop = [[67.5, 1], [80.5, 2], [81.5, 3]];
  const plates = [];
  for (const d of [-64, -7, 38]) plates.push([-5.45, 0, d, -1]);
  plates.push([9.6, 0, S0(), 1], [9.6, 0, -38, 1]);
  function S0() { return 9; }
  for (const [bar, i] of stop) {
    const d = at(bar), [lo, hi] = HALT(i === 1);
    stations.push([d - lo, d + hi, 1, 3.5]);
    plates.push([9.3, i, d, 1]);
    signAt[Math.floor(bar)] = { x: 9.3, d };
  }
  const M = {}, S = (k, geo, inst, near = 60, far = 900) => (M[k] = Object.assign(E.mesh(geo, inst), { near, far }));
  const chunks = (d0, d1) => Array.from({ length: Math.ceil((d1 - d0) / L) }, (_, i) => d0 + i * L);
  const plat = { 1: [], "-1": [] };
  for (const [d0, d1, m, x] of stations) for (const d of chunks(d0, d1)) plat[m].push(one(x, 0, d));
  S("platL", station(-1), plat[-1]);
  S("platR", station(1), plat[1]);
  for (const m of [1, -1]) S("plate" + m, plate(m), plates.filter((p) => p[3] === m).map(([x, i, d]) => one(x, 2.32, d, 11, rect["S" + i])));
  S("hang", hang(), [one(-3.35, 3.1, 4.5, 11, [1, 0, 0, 1])]);

  const lead = (t) => { const c = camera(t); return c.d + (Math.abs(((c.yaw + 180) % 360) - 180) < 40 && c.pitch > -30 ? 4 : 0); };
  const run = (t) => barAt(t) >= 32.4 && barAt(t) < 119;
  const inRiver = (d) => low(d) === 1;
  const kicks = [...D.kick];
  for (let k = 64 * 4; k < 76 * 4; k++) kicks.push(tOf(k / 4));
  for (let k = 80 * 4; k < 84 * 4; k++) kicks.push(tOf(k / 4));
  const poles = [];
  for (const t of kicks.filter(run).sort((a, b) => a - b)) {
    const d = lead(t);
    if (!tun(d, 3) && !inRiver(d) && d < REG.yard - 5 && (!poles.length || Math.abs(d - poles[poles.length - 1][2]) > 6) && !stop.some(([q]) => Math.abs(d - at(q)) < 4)) poles.push(one(0, 0, d));
  }
  S("gantry", gantry(), poles, 60, 700);
  S("glow", glow(), poles.filter((p) => barFrom(p[2]) > 36 && barFrom(p[2]) < 48).map((p) => [...p.slice(0, 11), 2.4]), 60, 700);
  S("shed", shed(), [one(0, 0, HOME + 122)], 900, 900);
  const B = (t) => barAt(t);
  S("bridge", bridge(), [...D.snare.filter((t) => (B(t) >= 36 && B(t) < 44) || (B(t) >= 84.2 && B(t) < 87)), tOf(103.9)].map((t) => one(0, 0, lead(t) + 1)).filter((i) => !tun(i[2], 8)), 60, 700);
  S("lamp", lamp(), D.oh.filter((t) => (B(t) >= 36 && B(t) < 45) || (B(t) >= 84 && B(t) < 104) || (B(t) >= 108 && B(t) < 116)).map((t) => one(0, 0, lead(t), 11, [1, 1, 1, 1.6])), 40, 500);
  const byK = {};
  for (const [t, , k] of D.chop) if ((B(t) > 35.9 && B(t) < 44.5) || (B(t) >= 84 && B(t) < 88)) (byK[k] ||= []).push(one(-2.9 + (byK[k]?.length % 2 ? 0 : 0), 0, lead(t), 11, rect["K" + k]));
  S("post", post(), Object.values(byK).flat(), 20, 500);
  const walls = [], wc = [red, cr, blue];
  for (const [t, du, m] of D.warp) {
    const a = B(t), ok = (a >= 36 && a < 47) || (a >= 84 && a < 86.4) || (a >= 100 && a < 104);
    if (!ok) continue;
    const d = lead(t), e = lead(t + du), h = 0.9 + (m - 28) * 0.2;
    if (tun(d, 2) || tun(e, 2)) continue;
    const c = a < 84 ? (m > 36 ? cr : red) : m > 36 ? cr : ink;
    for (const x of [-7.9, 7.9]) walls.push([x, -0.3, d, 11, 1, h, Math.max(1, e - d - 0.6), 0, ...c, 1]);
  }
  S("wall", wall(), walls, 60, 700);
  const boards = [];
  for (const i of [...Array(4).keys(), ...Array(8).keys()].map((k, j) => (j < 4 ? 16 + k : 24 + k))) {
    if (i >= 30) continue;
    const l = LYR(i), t = lerp(l[0], l[1], i === 19 ? 0.7 : 0.94);
    boards.push([1.75, 0, camD(t) + 9, 11, 1, 1, 1, 1.0, ...rect["L" + (i % 16)]]);
  }
  S("board", board(), boards, 30, 330);

  const H = [], T = [], N = { 1: [], "-1": [] }, G = { 1: [], "-1": [] }, BB = [];
  const nb = [["#1a2350", "#202c63", "#16204a", "#2a3568"], ["#141b3f", "#1b2654", "#222e63"], ["#121937", "#182148"]];
  const nr = [["#4a1016", "#5c161a", "#3a0c13", "#6e1c1e"], ["#3a0c13", "#4d1218"], ["#33090f", "#451016"]];
  const nm = [["#b9ab96", "#d8c9ae", "#8f8b90", "#c7a893"], ["#a9a3a0", "#cbbba4"], ["#b3aeb0", "#c9beb0"]];
  const gr0 = at(110.5), gr1 = at(115.5);
  const pal = (d, r, i) => (d < REG.tB1 ? nb : d < lerp(gr0, gr1, rnd(i, 41)) ? nr : nm)[r];
  const put = (x, w, h, d, z, r, i, y) => H.push([x, y, d, 11, w, h, z, rnd(i, 9), ...lin(pal(d, Math.floor(r), i)[Math.floor(rnd(i, 5) * pal(d, Math.floor(r), i).length)]), 1]);
  const end = HOME + 700;
  let n = 0;
  for (const s of [-1, 1]) {
    for (const [r, x0, x1, w0, w1, h0, h1, gap, a0] of [[0, 14.5, 18.5, 8, 13, 5, 11, 1.02, -200], [1, 39, 46, 13, 24, 9, 34, 0.95, -260], [1.5, 71, 74, 12, 16, 8, 30, 0.98, -260], [2, 101, 205, 18, 40, 22, 78, 0.85, -320]]) {
      for (let d = a0; d < end; ) {
        n++;
        const z = lerp(w0, w1, rnd(n, 1)), in0 = s > 0 && r === 0 && d > 70 && d < REG.br, w = in0 ? 8.5 : lerp(w0, w1, rnd(n, 2)), x = (in0 ? 23.2 : lerp(x0, x1, rnd(n, 3))) + w / 2;
        let h = lerp(h0, h1, rnd(n, 4) ** 1.8);
        const m = ((d % 114) + 114) % 114, hit = m > 51.5 && m < 62.5 ? 62.5 : m <= 51.5 && m + z > 51.5 ? 62.5 : 0;
        if (hit) {
          d += hit - m;
          continue;
        }
        const bar = barFrom(d), yard = d > REG.yard - 60;
        const lo = low(d, x), y = lo === 2 ? -9 : -0.3;
        const skip = lo === 1 || (tun(d, 12) && r < 2) || (d < 90 && d > -170 && r === 0) || (s > 0 && d > at(76.2) && d < REG.tB1 && x < 74) || (d + z > REG.yard && x - w / 2 < clamp(10 + (d + z - REG.yard - 30) * 0.17, 10, s > 0 ? 60 : 33) + 5)
          || (s > 0 && (bar > 80 && bar < 82) && r === 0) || (bar > 76 && bar < 80 && rnd(n, 7) < 0.55) || (r === 0 && rnd(n, 8) < 0.12) || (d > REG.yard + 40 && r === 1 && rnd(n, 6) < 0.6);
        if (bar > 76 && bar < 82) h *= 0.55;
        if (lo === 2) h += 5 * (r === 0 ? 0.6 : 1);
        if (yard) h *= 0.6;
        if (!skip) {
          put(s * x + 0.5, w, h, d + z / 2, z, r, n, y);
          const face = s * (x - w / 2) + 0.5;
          if (r < 1.2 && bar > 35 && bar < 46.5 && d > 90) {
            for (let q = 0; q < 2; q++) if (rnd(n, 30 + q) < 0.62) {
              const nh = clamp(h * 0.55, 3, 7.5);
              G[-s].push([face, y + Math.max(2.4, h - nh - 0.4 - rnd(n, 32 + q) * 2), d + 0.4 + q * z * 0.5, 11, 1.1 * nh, nh, 1, 1.5, ...rect["N" + NEONS[Math.floor(rnd(n, 34 + q) * NEONS.length)]]]);
            }
            if (rnd(n, 36) < 0.3) BB.push([s * x + 0.5, y + h, d + 1, 11, w * 0.92, w * 0.92, 1, 0.85, ...rect["A" + Math.floor(rnd(n, 37) * 6)]]);
          }
          if (r > 0 && rnd(n, 11) < 0.5) T.push(one(s * x + (rnd(n, 12) - 0.5) * w * 0.5, y + h, d + z / 2, 11, [1, 1, 1, 1], [1, 1 + rnd(n, 13), 1, 0]));
          const dn = bar > 64.8 && bar < 66 ? (r < 1.2 ? 1 : 0) : r < 1.2 ? (bar > 34 && bar < 48 ? 0.34 : 0.14) : 0;
          if (r < 1.2 && rnd(n, 14) < dn && d > 90 && d < at(80)) {
            const many = bar > 64.8 && bar < 66 ? 2 : 1;
            for (let q = 0; q < many; q++) {
              const nh = clamp(h * 0.62, 3.2, 8) * (r ? 1.4 : 1);
              N[-s].push([s * (x - w / 2) + 0.5 - s * 0.16, y + Math.max(1.6, h - nh - rnd(n, 15 + q)), d + z * (0.25 + 0.5 * q), 11, 1, nh, nh * 0.125, 1.5 + 0.4 * rnd(n, 17), ...rect["N" + NEONS[Math.floor(rnd(n, 18 + q) * NEONS.length)]]]);
            }
          }
        }
        d += z * gap + (r === 0 ? 1.2 : rnd(n, 10) * 14);
      }
    }
    for (let d = -400; d < end + 900; d += 34) {
      n++;
      const x = 300 + rnd(n, 1) * 420, h = 30 + 120 * rnd(n, 2) ** 3;
      if (low(d) !== 1 || x > 420) put(s * x, 22 + rnd(n, 3) * 40, h, d, 22 + 30 * rnd(n, 4), 2, n, low(d) === 2 ? -9 : -1);
    }
  }
  const tr0 = [];
  for (let d = at(111.6), i = 0; d < HOME + 260; d += 9.5, i++) for (const s of [-1, 1]) for (const x of [15, 32.4, 38.6, 70.5, 90, 100]) {
    const m = ((d % 114) + 114) % 114, e = clamp(10 + (d - REG.yard - 30) * 0.17, 10, s > 0 ? 60 : 33) + 3;
    if (rnd(i, x + s) < 0.45 || (m > 51 && m < 63) || (d > REG.yard && x < e)) continue;
    const k = 0.8 + 0.6 * rnd(i, x * 2 + s);
    tr0.push([s * x + 0.5, -0.3, d + rnd(i, x * 3 + s) * 3, 11, k, k, k, 0, 1, 1, 1, 1]);
  }
  S("tree", tree(), tr0, 500, 800);
  S("house", house(), H, 700, 1500);
  S("tank", tank(), T, 300, 700);
  S("neonL", neon(-1), N[-1], 200, 500);
  S("neonR", neon(1), N[1], 200, 500);
  S("flagL", flag(-1), G[-1], 60, 420);
  S("flagR", flag(1), G[1], 60, 420);
  S("bill", bill(), BB, 100, 500);

  const dk = [], pr = [];
  for (const [a, z] of [[REG.river0, REG.river1], [REG.via0, REG.via1]]) {
    for (const d of chunks(a, z)) dk.push(one(0, 0, d));
    dk[dk.length - 1][2] = z - L;
    for (let d = a + L; d < z - 4; d += L * 2) pr.push(one(0, 0, d));
  }
  S("deck", deck(), dk, 60, 700);
  S("pier", pier(), pr, 60, 700);
  S("truss", truss(), chunks(REG.river0 + 2, REG.river1 - 8).map((d) => one(0, 0, d)), 60, 700);
  const bank = lin("#1c2340"), bl = [];
  for (const [a, z] of [[REG.river0, REG.river1], [REG.via0, REG.via1]]) for (const [d, o] of [[a - 0.4, 0], [z, 0]]) bl.push([-900, -9, d + o, 11, 1800, 8.7, 0.4, 0, ...bank, 1]);
  for (const [a, z] of [[REG.tA0, REG.tA1], [REG.tB0, REG.tB1]]) {
    const c = a > at(75) ? lin("#12152c") : lin("#1a2145");
    bl.push([-140, -0.3, a, 11, 133.2, 24, z - a, 0, ...c, 1], [6.8, -0.3, a, 11, 133.2, 24, z - a, 0, ...c, 1], [-6.9, 7.4, a, 11, 13.8, 16.3, z - a, 0, ...c, 1]);
  }
  S("block", unit(), bl, 1500, 1500);
  S("hole", hole(), [[REG.tA0, REG.tA1], [REG.tB0, REG.tB1]].flatMap(([a, z]) => { const o = chunks(a, z).map((d) => one(0, 0, d)); o[o.length - 1][2] = z - L; return o; }), 80, 700);
  const ms = [];
  for (let d = REG.yard + 60; d < HOME + 118; d += 57) for (const x of [-16.2, 17.9, 38.4]) ms.push(one(x, 0, d, 11, [1, 1, 1, 0.5]));
  S("mast", mast(), ms, 300, 700);

  const sheet = (y, k) => {
    const g = new Geo(), ds = [-1300, -800, -480, -280, -160, -90, -45, 0, 45, 90, 160, 280, 480, 800, 1300, 1900];
    for (let i = 0; i < ds.length - 1; i++) g.quad([-1500, y, ds[i]], [1500, y, ds[i]], [1500, y, ds[i + 1]], [-1500, y, ds[i + 1]], [1, 1, 1], k, null, [0, 1, 0]);
    return E.mesh(g, [one(0, 0, 0)], true);
  };
  M.ground = sheet(-0.3, 7);
  M.low = sheet(-9, 7.5);
  const tr = Array.from({ length: 24 }, (_, i) => one(0, 0, 0, i));
  for (const [k, f] of [["rails", rails], ["sleepers", sleepers], ["wires", wires]]) M[k] = E.mesh(f(), tr.map((x) => [...x]), true);
  const cap = Array.from({ length: 180 }, () => one(0, 0, 0));
  M.car = E.mesh(car(), cap.slice(0, 60), true);
  M.carFar = E.mesh(car(true), cap, true);
  for (const [k, f] of [["nose", nose], ["fsign", frontSign], ["panto", panto]]) M[k] = E.mesh(f(), cap.slice(0, 60), true);
  M.her = E.mesh(pane(0.98, 1.3), [one(0, 0, 0)], true);
  M.mist = E.mesh(mistPane(0.545, 0.96), [one(0, 0, 0)], true);
  M.ghost = E.mesh(ghost(), [one(0, 0, 0)], true);
  return M;
};
const inv = [];
for (let b = 32; b <= 124; b += 0.25) inv.push([dist(b), b]);
export const barFrom = (d) => {
  const i = find(inv, d, (v) => v[0]);
  if (i < 0) return 31;
  if (i >= inv.length - 1) return 125;
  return lerp(inv[i][1], inv[i + 1][1], (d - inv[i][0]) / (inv[i + 1][0] - inv[i][0]));
};
export const YT = [3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];
export const paths = () => {
  const seg = new Float32Array(PATHS * 15), trk = new Float32Array(PATHS * 4);
  const set = (i, x, a, z, s = []) => {
    trk.set([x, a, z, 0], i * 4);
    for (let j = 0; j < 5; j++) seg.set(s[j] || [0, 1, 0], (i * 5 + j) * 3);
  };
  const y = REG.yard;
  set(0, 0, -900, HOME + 330);
  set(1, 3.5, -900, HOME + 330, [[90, 260, 15], [at(47.4), at(49.9), -15], [at(76.15), at(79.6), 54], [at(82.1), at(83.9), -54]]);
  set(2, -3.6, 80, y + 140, [[80, 200, 0]]);
  const lad = (i, k, s) => set(i, s > 0 ? 3.5 : -3.6, y + 6 + k * 16, HOME + 250, [[y + 6 + k * 16, y + 70 + k * 26, 4.1 * s * (k + 1)]]);
  for (let k = 0; k < 12; k++) lad(YT[k], k, 1);
  for (let k = 0; k < 6; k++) lad(YT[12 + k], k, -1);
  for (const i of [11, 22, 23]) set(i, 0, -1e9, 1e9);
  return { seg, trk };
};
const LIV = [red, blue, lin("#e6d9b8"), lin("#1c6f5a")];
export const parked = [];
export const park = () => {
  let k = 0;
  YT.forEach((p, j) => {
    if (j === 9 || j === 15) return;
    const start = HOME - 104 + (rnd(p, 2) - 0.5) * 60 + (j < 12 ? Math.min(j, 6) * 9 : 0), n = j < 12 ? 7 : 4;
    const from = j < 12 ? start : HOME + 38 - (j - 12) * 3;
    const liv = LIV[[2, 0, 1, 2, 3, 0, 2, 1, 0, 0, 2, 1, 0, 2, 1, 0, 3, 2][j]];
    for (let c = 0; c < n; c++) parked.push({ p, d: from + c * L, liv, id: k++, end: c === 0 ? -1 : c === n - 1 ? 1 : 0 });
  });
  const o = parked.map((c, i) => [rnd(i, 3), i]).sort((a, b) => a[0] - b[0]).map((v) => v[1]);
  const bells = D.bell.map((b) => b[0]).filter((t) => t > tOf(116));
  o.forEach((i, j) => (parked[i].off = bells[Math.floor((j / o.length) * bells.length)]));
};
export const trains = (t) => {
  const b = barAt(t), car = [], nose = [], fs = [], pa = [];
  const A = dist(b), B = distB(b), C = distC(b);
  const black = b > 63.05 && b < 64 ? (b < 63.74 ? 0 : b < 63.8 ? 0.55 : b < 63.88 ? 0.12 : smooth(63.88, 63.96, b)) : 1;
  const open = smooth(16, 16.7, b) * (1 - smooth(29.55, 30.35, b));
  const lb = b > 117.5 ? 1 - smooth(121.95, 122.05, b) : 1;
  const held = Math.max(smooth(64.6, 67.5, b) * (1 - smooth(83, 83.9, b)), b >= 104 && b < 108 ? 1 : 0);
  const la = black * (1 - smooth(123.96, 124.04, b)) * (1 - held * 0.52);
  const add = (d0, path, liv, on, op, rear, sign, n = CARS) => {
    for (let i = 0; i < n; i++) {
      const d = d0 + (5 - i) * L;
      car.push([0, 0, d, path, 1, 1, 1, i >= 0 ? op : 0, ...liv, on]);
      if (i % 2 === 1) pa.push(one(0, 0, d - 7.4, path));
    }
    nose.push([0, 0, d0 + 5 * L, path, 1, 1, 1, 0, ...liv, 5]);
    nose.push([0, 0, d0 + (6 - n) * L, path, -1, 1, -1, 0, ...liv, 0.12]);
    fs.push([0, 0, d0 + 5 * L, path, 1, 1, 1, 2, ...rect[sign]]);
  };
  add(A, 0, red, la, open, 0, "front");
  if (B > -500) add(B, 1, blue, lb * (b > 63.05 && b < 64 ? black : 1), 0, 0, "dead");
  const cOn = b > 38 && b < 44.5;
  if (cOn) {
    for (let i = 0; i < 6; i++) car.push([0, 0, C + i * L, 2, 1, 1, 1, 0, ...LIV[2], 1]);
    nose.push([0, 0, C, 2, -1, 1, -1, 0, ...LIV[2], 5]);
  }
  if (b > 111) for (const p of parked) {
    car.push([0, 0, p.d, p.p, 1, 1, 1, 0, ...p.liv, t < p.off ? 0.9 : 0]);
    if (p.end) nose.push([0, 0, p.d, p.p, p.end, 1, p.end, 0, ...p.liv, 0]);
  }
  return { car, nose, fs, pa, A, B, la, lb, open };
};
