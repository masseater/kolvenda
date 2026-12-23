export const D = await (await fetch(new URL("../data.json", import.meta.url))).json();
export const ST = D.step;
export const END = D.dur / ST;
export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const TAU = Math.PI * 2;
export const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const ease = {
  out: (t) => 1 - (1 - clamp(t)) ** 3,
  expo: (t) => (t >= 1 ? 1 : 1 - 2 ** (-10 * clamp(t))),
  in: (t) => clamp(t) ** 3,
  io: (t) => ((t = clamp(t)), t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2),
  back: (t) => ((t = clamp(t) - 1), 1 + 2.7 * t ** 3 + 1.7 * t ** 2),
};
export const rnd = (i, s = 0) => {
  const x = Math.sin(i * 127.1 + s * 311.7 + 74.7) * 43758.5453;
  return x - Math.floor(x);
};
export const noise = (x, s = 0) => {
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
  return lerp(rnd(i, s), rnd(i + 1, s), u) * 2 - 1;
};
export const find = (a, p) => {
  let l = 0, h = a.length;
  while (l < h) {
    const m = (l + h) >> 1;
    (a[m][0] ?? a[m]) <= p ? (l = m + 1) : (h = m);
  }
  return l - 1;
};
export const last = (a, p) => {
  const i = find(a, p + 0.001);
  return i < 0 ? { u: 999, v: 0, i } : { u: p - (a[i][0] ?? a[i]), v: a[i][1] ?? 1, i, e: a[i] };
};
export const hit = (a, p, d = 0.6) => {
  const h = last(a, p);
  return h.i < 0 ? 0 : h.v * Math.exp(-h.u * d);
};
const un = (b) => Uint8Array.from(atob(b), (c) => c.charCodeAt(0));
const env = Object.fromEntries(Object.entries(D.env).map(([k, v]) => [k, un(v)]));
export const level = (k, p) => {
  const t = p * ST * D.rate, i = Math.floor(t), a = env[k];
  return i < 0 || i + 1 >= a.length ? 0 : lerp(a[i], a[i + 1], t - i) / 255;
};
export const kicks = D.kick;
export const full = D.kick.filter((k) => k[3]);
