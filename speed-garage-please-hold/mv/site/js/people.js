import { TAU, lerp, clamp, rnd } from "./song.js";
import { K, R, G, Y, B, M, C, W } from "./tt.js";
const ik = (a, b, l1, l2, s) => {
  let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1e-4;
  const m = (l1 + l2) * 0.999;
  if (d > m) {
    dx *= m / d;
    dy *= m / d;
    d = m;
  }
  const q = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - q * q));
  return [[a[0] + (dx * q) / d - (s * dy * h) / d, a[1] + (dy * q) / d + (s * dx * h) / d], [a[0] + dx, a[1] + dy]];
};
const fr = (x) => x - Math.floor(x);
const dip = (b) => Math.exp(-3.2 * fr(b)) * 0.05;
const io = (t) => ((t = clamp(t)), t * t * (3 - 2 * t));
const MOVE = {
  wait: (b) => ({ hx: Math.sin((b * TAU) / 8) * 0.012, hy: -dip(b) * 0.25, fl: [-0.07, 0], fr: [0.08, fr(b) < 0.5 ? 0 : 0.012], al: [-0.13, 0.42], ar: [0.13, 0.43], tilt: Math.sin((b * TAU) / 8) * 0.03 }),
  call: (b) => ({ hx: Math.sin((b * TAU) / 4) * 0.015, hy: -dip(b) * 0.5, fl: [-0.08, 0], fr: [0.09, 0], al: [-0.2, 0.55 + 0.05 * Math.sin((b * TAU) / 2)], ar: "ear", tilt: 0.05 }),
  step: (b) => {
    const q = fr(b / 4) * 4, i = Math.floor(q), f = io(fr(q) * 1.6), pos = [0, 1, 1, 0], nx = [1, 1, 0, 0];
    const x = lerp(pos[i], nx[i], f) * 0.2 - 0.1, up = Math.sin(clamp(fr(q) * 1.6) * Math.PI) * 0.07;
    const r = [0.11, 0.11, 0.11, 0.04][i], l = [-0.11, -0.04, -0.11, -0.11][i];
    return { hx: x, hy: -dip(b), fl: [x + l, i === 1 || i === 2 ? up : 0], fr: [x + r, i === 0 || i === 3 ? up : 0], al: [x - 0.2 + 0.08 * Math.sin((b * TAU) / 2), 0.52 + 0.05 * Math.sin(b * TAU)], ar: [x + 0.2 + 0.08 * Math.sin((b * TAU) / 2), 0.52 - 0.05 * Math.sin(b * TAU)], tilt: 0.06 * Math.sin((b * TAU) / 4) };
  },
  gun: (b) => {
    const p = Math.exp(-5 * fr(b + 0.5)), s = Math.sin((b * TAU) / 4);
    return { hx: s * 0.05, hy: -dip(b) * 1.1, fl: [-0.13, 0], fr: [0.13, 0.03 * Math.max(0, Math.sin(b * TAU))], al: [-0.1 + s * 0.03, 0.5], ar: [0.17 + s * 0.05, 0.93 + 0.12 * p], tilt: s * 0.07, gun: 1 };
  },
  run: (b) => {
    const q = fr(b / 2) * 2, i = Math.floor(q), f = fr(q), up = Math.sin(clamp(f * 1.5) * Math.PI), sl = io(f * 1.4);
    const a = { up: [0.1, 0.23 * up], back: [lerp(0.08, -0.16, sl), 0] }, L = i ? a.up : a.back, Rr = i ? a.back : a.up;
    return { hx: 0.02, hy: -dip(b) * 0.9 + 0.02 * up, fl: [L[0] - 0.02, L[1]], fr: [Rr[0] + 0.02, Rr[1]], al: [i ? 0.2 : -0.12, i ? 0.72 : 0.5], ar: [i ? -0.08 : 0.24, i ? 0.5 : 0.72], tilt: -0.05, side: 1 };
  },
  wave: (b) => {
    const s = Math.sin((b * TAU) / 4);
    return { hx: s * 0.06, hy: -dip(b), fl: [-0.12, 0], fr: [0.12, 0], al: [-0.14 + s * 0.17, 1.0], ar: [0.14 + s * 0.17, 1.0], tilt: s * 0.1 };
  },
  low: (b) => {
    const s = Math.sin((b * TAU) / 2);
    return { hx: s * 0.05, hy: -0.14 - dip(b) * 1.2, fl: [-0.2, 0], fr: [0.2, 0], al: [-0.27, 0.46 + 0.07 * s], ar: [0.27, 0.46 - 0.07 * s], tilt: s * 0.12 };
  },
  skank: (b) => {
    const q = fr(b / 2) * 2, i = Math.floor(q), f = fr(q), k = Math.exp(-3 * f), s = i ? 1 : -1;
    return { hx: s * 0.03 * k, hy: -dip(b) * 1.2, fl: i ? [-0.24 * k - 0.07, 0.1 * k] : [-0.08, 0], fr: i ? [0.08, 0] : [0.24 * k + 0.07, 0.1 * k], al: [-0.1 - 0.1 * (i ? 1 : -1) * k, 0.62 + 0.18 * (i ? k : 0)], ar: [0.1 + 0.1 * (i ? -1 : 1) * k, 0.62 + 0.18 * (i ? 0 : k)], tilt: -s * 0.08 * k };
  },
};
export const MOVES = Object.keys(MOVE);
export function person(move, b, o = {}) {
  const m = MOVE[move](b), S = [];
  const hip = [m.hx, 0.5 + m.hy], neck = [m.hx + m.tilt * 0.9, 0.8 + m.hy * 1.05], head = [neck[0] + m.tilt * 0.35, neck[1] + 0.105];
  const sl = [neck[0] - 0.085, neck[1] - 0.03], sr = [neck[0] + 0.085, neck[1] - 0.03];
  const T = o.top ?? M, L = o.legs ?? C, H = o.skin ?? W, F = o.shoes ?? W, w = o.w ?? 1;
  const leg = (h, f, s) => {
    const [k, e] = ik(h, [f[0], f[1] + 0.035], 0.245, 0.235, s);
    S.push([h, k, 0.055 * w, 0.045 * w, L], [k, e, 0.045 * w, 0.042 * w, L], [e, [e[0] + 0.05 * (o.face ?? (f[0] < h[0] ? -1 : 1)), Math.max(0.012, e[1] - 0.022)], 0.03, 0.026, F]);
  };
  const arm = (a, t, s) => {
    if (t === "ear") t = [head[0] + 0.075, head[1] - 0.015];
    const [k, e] = ik(a, t, 0.155, 0.15, s);
    return [[a, k, 0.036 * w, 0.031, T], [k, e, 0.03, 0.024, o.sleeve === false ? H : T], [e, e, 0.03, 0.03, H]];
  };
  const AL = arm(sl, m.al, m.side ? -1 : 1), AR = arm(sr, m.ar, m.side ? -1 : -1);
  S.push(...AL);
  leg([hip[0] - 0.045, hip[1]], m.fl, m.side ? 1 : -1);
  leg([hip[0] + 0.045, hip[1]], m.fr, 1);
  S.push([hip, neck, 0.075 * w, 0.085 * w, T], [sl, sr, 0.04, 0.04, T], [neck, head, 0.03, 0.03, H], [head, [head[0], head[1] + 0.02], 0.062, 0.06, H]);
  if (o.hat === 1) S.push([[head[0] - 0.04, head[1] + 0.06], [head[0] + 0.04, head[1] + 0.06], 0.035, 0.035, T], [[head[0] + 0.03, head[1] + 0.045], [head[0] + 0.115, head[1] + 0.04], 0.014, 0.012, T]);
  if (o.hat === 2) S.push([[head[0] - 0.03, head[1] + 0.075], [head[0] + 0.03, head[1] + 0.075], 0.045, 0.045, o.hair ?? Y], [[head[0] - 0.085, head[1] + 0.04], [head[0] + 0.085, head[1] + 0.04], 0.018, 0.018, o.hair ?? Y]);
  if (o.hat === 3) S.push([[head[0] - 0.06, head[1] + 0.03], [head[0] + 0.06, head[1] + 0.03], 0.05, 0.05, o.hair ?? R], [[head[0], head[1] + 0.1], [head[0], head[1] + 0.12], 0.045, 0.045, o.hair ?? R]);
  S.push(...AR);
  if (m.gun) {
    const h = S[S.length - 1][0];
    S.push([h, [h[0] + 0.01, h[1] + 0.085], 0.016, 0.014, H]);
  }
  if (m.ar === "ear") S.push([[head[0] + 0.075, head[1] - 0.06], [head[0] + 0.08, head[1] + 0.055], 0.022, 0.022, o.phone ?? G]);
  return S;
}
export function raster(set, W0, H0, asp, S, cx, foot, size, flip = 1) {
  for (const [a, b, r0, r1, c] of S) {
    const ax = cx + (a[0] * flip * size) / asp, ay = foot - a[1] * size, bx = cx + (b[0] * flip * size) / asp, by = foot - b[1] * size;
    const m = Math.max(r0, r1) * size, x0 = Math.max(0, Math.floor(Math.min(ax, bx) - m / asp)), x1 = Math.min(W0 - 1, Math.ceil(Math.max(ax, bx) + m / asp)), y0 = Math.max(0, Math.floor(Math.min(ay, by) - m)), y1 = Math.min(H0 - 1, Math.ceil(Math.max(ay, by) + m));
    const vx = (bx - ax) * asp, vy = by - ay, q = vx * vx + vy * vy || 1e-6;
    for (let y = y0; y <= y1; y++)
      for (let x = x0; x <= x1; x++) {
        const px = (x - ax) * asp, py = y - ay, t = clamp((px * vx + py * vy) / q), d = Math.hypot(px - vx * t, py - vy * t);
        if (d < Math.max(0.5, lerp(r0, r1, t) * size)) set(x, y, c);
      }
  }
}
const FITS = [
  { top: M, legs: C, skin: W, shoes: W, hat: 1 }, { top: Y, legs: B, skin: W, shoes: Y, hat: 0 }, { top: R, legs: W, skin: Y, shoes: R, hat: 2, hair: C }, { top: G, legs: M, skin: W, shoes: G, hat: 3, hair: R },
  { top: C, legs: Y, skin: W, shoes: C, hat: 2, hair: M }, { top: W, legs: R, skin: Y, shoes: W, hat: 1 }, { top: B, legs: G, skin: W, shoes: W, hat: 3, hair: Y }, { top: R, legs: C, skin: W, shoes: Y, hat: 0 },
];
export const fit = (i) => FITS[((i % 8) + 8) % 8];
export const slotMove = (i, bar) => ["gun", "step", "run", "wave", "low", "skank"][Math.floor(rnd(i * 7 + Math.floor(bar / 2), 3) * 6)];
