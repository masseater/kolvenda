export const D = await (await fetch(new URL("../data.json", import.meta.url))).json();
export const ST = 60 / 110 / 4;
export const END = 115 * 16 + 11;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a, b, t) => a + (b - a) * t;
export const sm = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const hz = (m) => 440 * 2 ** ((m - 69) / 12);
const last = (a, p) => {
  let l = 0, h = a.length;
  while (l < h) {
    const m = (l + h) >> 1;
    if (a[m][0] <= p + 1e-6) l = m + 1;
    else h = m;
  }
  return l - 1;
};
export function hit(k, p, dec = 1.6) {
  const a = D.d[k], i = last(a, p);
  if (i < 0) return 0;
  return a[i][1] * Math.exp(-(p - a[i][0]) / dec);
}
export function hits(ks, p, dec) {
  let m = 0;
  for (const k of ks) m = Math.max(m, hit(k, p, dec));
  return m;
}
export function count(k, a, p) {
  return last(D.d[k], p) - last(D.d[k], a - 1e-3);
}
export function note(k, p) {
  const a = D.n[k], i = last(a, p);
  if (i < 0) return null;
  const [s, d, n, v] = a[i];
  return { i, s, d, n, v, on: p < s + d, age: p - s };
}
export function env(k, p, att = 0.4, rel = 2) {
  const x = note(k, p);
  if (!x) return 0;
  const a = clamp(x.age / att), r = x.on ? 1 : Math.exp(-(p - x.s - x.d) / rel);
  return x.v * a * r;
}
export function decay(k, p, dec = 2) {
  const x = note(k, p);
  return x ? x.v * Math.exp(-x.age / dec) : 0;
}
export function windowNotes(k, a, b, max) {
  const r = [];
  for (const e of D.n[k]) {
    if (e[0] + e[1] > a && e[0] < b) r.push(e);
    if (e[0] >= b || r.length === max) break;
  }
  return r;
}
export const hash = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
