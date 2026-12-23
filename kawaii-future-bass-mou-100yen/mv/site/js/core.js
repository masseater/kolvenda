export const D = await (await fetch("data.json")).json();
export const ST = D.step;
export const TOTAL = D.total;
const un = (b) => Uint8Array.from(atob(b), (c) => c.charCodeAt(0));
export const MIX = un(D.env.mix);
export const VOX = un(D.env.vox);

export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export const TAU = Math.PI * 2;
export const PI = Math.PI;
export const sin = Math.sin;
export const cos = Math.cos;
export const ease = {
  lin: (t) => clamp(t),
  out: (t) => 1 - (1 - clamp(t)) ** 3,
  expo: (t) => (t >= 1 ? 1 : 1 - 2 ** (-10 * clamp(t))),
  in: (t) => clamp(t) ** 3,
  io: (t) => ((t = clamp(t)), t * t * (3 - 2 * t)),
  back: (t) => ((t = clamp(t) - 1), 1 + 2.7 * t ** 3 + 1.7 * t ** 2),
  spring: (t) => (t <= 0 ? 0 : 1 - Math.exp(-6 * t) * Math.cos(13 * t)),
};
export const seg = (x, a, b) => clamp((x - a) / (b - a));
export const rnd = (i, s = 0) => {
  const x = Math.sin(i * 127.1 + s * 311.7 + 74.7) * 43758.5453;
  return x - Math.floor(x);
};
export const srnd = (i, s = 0) => rnd(i, s) * 2 - 1;
export const at = (b, s = 0) => b * 16 + s;
export const find = (a, p) => {
  let l = 0, h = a.length;
  while (l < h) {
    const m = (l + h) >> 1;
    a[m][0] <= p ? (l = m + 1) : (h = m);
  }
  return l - 1;
};
export const last = (k, p) => {
  const a = D.drums[k], i = find(a, p + 0.001);
  return i < 0 ? { u: 999, v: 0, i } : { u: p - a[i][0], v: a[i][1], i };
};
export const hit = (k, p, d = 0.6) => {
  const h = last(k, p);
  return h.v * Math.exp(-h.u * d);
};
export const count = (k, p, from = 0) => find(D.drums[k], p + 0.001) - find(D.drums[k], from - 0.001);
export const level = (a, p) => {
  const t = p * ST * D.rate, i = Math.floor(t);
  return i < 0 || i + 1 >= a.length ? 0 : lerp(a[i], a[i + 1], t - i) / 255;
};
const NOTES = [...D.lines.flatMap((l) => l.n), ...D.calls.flatMap((c) => c[3])].sort((a, b) => a[0] - b[0]);
export const mouth = (p) => {
  const n = NOTES[find(NOTES, p + 0.3)];
  if (!n || p > n[0] + n[1] + 0.2) return 0;
  return clamp(0.25 + level(VOX, p + 0.3) * 1.1);
};
export const stab = (p) => {
  const i = find(D.stabs, p + 0.001), s = D.stabs[i];
  return s ? { i, u: p - s[0], d: s[1], k: s[2], m: s[3], on: p < s[0] + s[1] } : { i: -1, u: 999, on: false };
};
export const lead = (p) => {
  const i = find(D.lead, p + 0.001), n = D.lead[i];
  return n ? { i, u: p - n[0], d: n[1], m: n[2], on: p < n[0] + n[1] } : { i: -1, u: 999, on: false };
};
const FX = {};
for (const [k, s] of D.fx) (FX[k] ??= []).push([s]);
export const fx = (k, p) => {
  const a = FX[k] || [], i = find(a, p + 0.001);
  return i < 0 ? { u: 999, i } : { u: p - a[i][0], i };
};
export const hex = (h) => [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255];
export const C = { teal: 0x0f3b3f, deep: 0x082326, tomato: 0xe8412f, custard: 0xffc93c, milk: 0xfff1dc, navy: 0x1d2a52, pink: 0xff8fb1, sky: 0x8fc7c4, brown: 0x7a4a2c, leaf: 0x4f8f5b };
