import D from "./data.json";
export { D };
export const S16 = 60 / 210 / 4;
export const END = 202 * 16;
export const at = (b, s = 0) => b * 16 + s;
const P0 = (e) => (typeof e === "number" ? e : e[0]);
export function idx(a, p) {
  let lo = 0, hi = a.length;
  while (lo < hi) {
    const m = (lo + hi) >> 1;
    if (P0(a[m]) <= p) lo = m + 1;
    else hi = m;
  }
  return lo - 1;
}
export const age = (a, p) => {
  const i = idx(a, p);
  return i < 0 ? 1e6 : (p - P0(a[i])) * S16;
};
export const hit = (k, p, d = 0.09) => Math.exp(-age(D[k], p) / d);
export function kick(p) {
  const a = D.kick, i = idx(a, p), e = a[i], n = a[i + 1];
  return { i, e, n, age: e ? (p - e[0]) * S16 : 1e6, u: e && n ? (p - e[0]) / (n[0] - e[0]) : 0 };
}
export const PIEP = D.kick.filter((k) => k[2]);
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a, b, t) => a + (b - a) * t;
export const smooth = (x, a = 0, b = 1) => ((x = clamp((x - a) / (b - a))), x * x * (3 - 2 * x));
export const out = (x, k = 3) => 1 - Math.pow(1 - clamp(x), k);
export const into = (x, k = 3) => Math.pow(clamp(x), k);
export const back = (x, s = 1.9) => ((x = clamp(x) - 1), 1 + (s + 1) * x * x * x + s * x * x);
export const spring = (t, f = 6, d = 6) => 1 - Math.exp(-t * d) * Math.cos(t * f * Math.PI);
export const rnd = (n) => ((n = Math.sin(n * 127.1 + 311.7) * 43758.5453), n - Math.floor(n));
export const step8 = (p) => Math.floor(p / 2);
export const snap = (p, w = 0.45) => {
  const k = Math.floor(p), f = p - k;
  return k + out(f / w, 3);
};
const DIA = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6];
export const deg = (m) => DIA[m % 12] + 7 * Math.floor(m / 12);
