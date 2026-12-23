import { D, clamp, hit, env, note, mix, sm } from "./core.js";
const COL = { 63: 3, 64: 4, 66: 2, 67: 1, 70: 5, 71: 6, 72: 7, 74: 0 };
export function bells(p, dec = 5, single = false) {
  const l = new Float32Array(16);
  for (const [s, , m, v] of D.n.bell) {
    if (s > p) break;
    if (p - s > dec * 6) continue;
    const k = single ? 4 : COL[m] ?? 4, a = p - s;
    l[k] = Math.max(l[k], (0.45 + 0.8 * v) * Math.exp(-a / dec) * clamp(a / 0.3 + 0.4));
  }
  return l;
}
const track = (names, p, back) => {
  const r = [];
  for (const k of names) for (const e of D.n[k]) if (e[0] <= p && e[0] > p - back) r.push(e);
  return r.sort((a, b) => a[0] - b[0]).slice(-16);
};
const pack = (rows) => {
  const f = new Float32Array(64);
  rows.forEach((r, i) => f.set(r, i * 4));
  return f;
};
export const ribbon = (p, lo, hi, y0, y1) => pack(track(["lead"], p, 60).map(([s, d, m]) => [s - p, Math.min(s + d - p, 0), mix(y0, y1, (m - lo) / (hi - lo)), 1]));
export const contour = (p, lo, hi, y0, y1) => pack(track(["lead"], p, 90).map(([s, , m]) => [s, 0, mix(y0, y1, (m - lo) / (hi - lo)), 1]));
export const pipes = (p, names, mid) =>
  pack(track(names, p, 26).map(([s, d, m, v]) => {
    const a = p - s, e = clamp(a / 0.45 + 0.35) * (a < d ? 1 : Math.exp(-(a - d) / 1.3));
    return [clamp(m - mid, -20, 20), e, v ?? 0.7, 1];
  }));
export const rings = (p) => pack(track(["piano", "bellmel"], p, 40).map(([s, , , v]) => [(p - s) / 4, 0, 0, 0.5 + 0.7 * (v ?? 0.6)]));
export function sparks(p, a, cy, n = 2, rate = 0.34) {
  const r = [], i1 = Math.floor((p - a) / n);
  for (let i = Math.max(0, i1 - 15); i <= i1; i++) {
    const s = a + i * n, g = p - s, q = (i * 0.618) % 1;
    r.push([i, cy - 5 + g * (rate + 0.12 * q), 0.4 + 1.5 * ((i * 0.377) % 1), (0.16 + 0.16 * q) * clamp(g / 2) * sm(34, 22, g)]);
  }
  return pack(r);
}
export function pistons(p) {
  const l = new Float32Array(16), b = env("bass", p, 0.5, 1.6), x = note("bass", p), k = hit("kick", p, 2.4);
  for (let i = 0; i < 8; i++) l[i] = i % 2 ? b * (0.6 + 0.4 * (((x ? x.n : 28) - 26) / 12)) : k * 0.9;
  return l;
}
export const lead = (p) => {
  const x = note("lead", p);
  if (!x || p - x.s - x.d > 8) return { y: 0, v: 0 };
  return { y: clamp((x.n - 65) / 22), v: env("lead", p, 0.8, 3) };
};
export function follow(p, name, mid) {
  let a = 0, w = 0;
  for (const [s, , m] of D.n[name]) {
    const g = p - s;
    if (g < -3) break;
    if (g > 14) continue;
    const k = Math.exp(-Math.max(g, 0) / 4.5) * sm(-3, 0.5, g);
    a += (m - mid) * k;
    w += k;
  }
  return w ? a / w : 0;
}
export const sing = (p) => {
  const c = env("choir", p, 3, 3);
  return c;
};
