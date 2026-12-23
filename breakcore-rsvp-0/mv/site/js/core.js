export const D = await (await fetch("data.json")).json();
export const ST = D.step;
export const END = D.bars * 16;
export const TOTAL = END * ST;
export const TAU = Math.PI * 2;
export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => ((x = clamp((x - a) / (b - a))), x * x * (3 - 2 * x));
export const lin = (a, b, x) => clamp((x - a) / (b - a));
export const eo = (t) => 1 - (1 - clamp(t)) ** 3;
export const ei = (t) => clamp(t) ** 3;
export const rnd = (i, s = 0) => {
  const x = Math.sin(i * 127.1 + s * 311.7 + 74.7) * 43758.5453;
  return x - Math.floor(x);
};
export const srnd = (i, s = 0) => rnd(i, s) * 2 - 1;
export const wob = (t, s = 0) => (Math.sin(t * 1.3 + s * 7) + Math.sin(t * 2.17 + s * 3.1) * 0.6 + Math.sin(t * 0.71 + s) * 0.8) / 2.4;
const env = Object.fromEntries(Object.entries(D.env).map(([k, b]) => [k, Uint8Array.from(atob(b), (c) => c.charCodeAt(0))]));
export const lev = (k, p) => {
  const t = p * ST * D.rate, i = Math.floor(t), a = env[k];
  return i < 0 || i + 1 >= a.length ? 0 : lerp(a[i], a[i + 1], t - i) / 255;
};
export const find = (a, p, g = (x) => x[0]) => {
  let l = 0, h = a.length;
  while (l < h) {
    const m = (l + h) >> 1;
    g(a[m]) <= p ? (l = m + 1) : (h = m);
  }
  return l - 1;
};
export const H = D.hits.map((h, i) => ({ t: h[0], d: h[1], c: h[2], i: h[3], semi: h[4], k: h[5], n: h[6], crush: h[7] & 1, throw: h[7] & 2, rev: h[7] & 4, id: i }));
H.forEach((h, i) => (h.first = i - h.k));
export const hitAt = (p) => H[find(H, p + 1e-4, (h) => h.t)];
export const noteAt = (a, p) => {
  const i = find(a, p + 1e-4), n = a[i];
  return n ? { m: n[2], u: p - n[0], on: p < n[0] + n[1], d: n[1], i } : null;
};
export const glide = (a, p, r = 1.6) => {
  const i = find(a, p + 1e-4);
  if (i < 0) return a[0][2];
  return i ? lerp(a[i - 1][2], a[i][2], eo((p - a[i][0]) / r)) : a[0][2];
};
export const pulse = (a, p, d) => {
  const i = find(a, p + 1e-4, (x) => x);
  return i < 0 ? 0 : Math.exp(-(p - a[i]) / d);
};
export const KS = H.filter((h) => h.c === "K" && h.k === 0).map((h) => h.t);
export const SN = H.filter((h) => h.c === "S" && h.k === 0).map((h) => h.t);
