export let D = null;
export async function load() {
  D = await (await fetch("data.json")).json();
  for (const k in D.hits) D.hits[k].t = D.hits[k].map((e) => e[0]);
  for (const k of ["bass", "stab", "bell", "ep", "chop"]) D[k].t = D[k].map((e) => e[0]);
  for (const k in D.env) D.env[k] = Array.from(D.env[k], (x) => (x.charCodeAt(0) - 48) / 63);
  return D;
}
export const B = 60 / 134 / 4, BAR = 16 * B, BARS = 112;
export const T = (bar, step = 0) => (bar * 16 + step + (step % 2 === 1 ? 0.32 : 0)) * B;
export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const seg = (x, a, b) => clamp((x - a) / (b - a));
export const lerp = (a, b, u) => a + (b - a) * u;
export const out = (u) => 1 - (1 - clamp(u)) ** 3;
export const expo = (u) => (u >= 1 ? 1 : 1 - 2 ** (-10 * clamp(u)));
export const io = (u) => ((u = clamp(u)), u * u * (3 - 2 * u));
export const inn = (u) => clamp(u) ** 3;
export const back = (u) => ((u = clamp(u) - 1), 1 + 2.2 * u * u * u + 1.2 * u * u);
export const TAU = Math.PI * 2;
export const hash = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const upto = (a, t) => {
  let lo = 0, hi = a.length;
  while (lo < hi) {
    const m = (lo + hi) >> 1;
    a[m] <= t ? (lo = m + 1) : (hi = m);
  }
  return lo - 1;
};
const list = (k) => D.hits[k] || D[k];
export const last = (k, t) => {
  const l = list(k), i = upto(l.t, t);
  return i < 0 ? { i: -1, dt: 1e3, e: null } : { i, dt: t - l.t[i], e: l[i] };
};
export const hit = (k, t, decay = 0.12) => {
  const { dt, e } = last(k, t);
  return e ? Math.exp(-dt / decay) * (typeof e[1] === "number" && D.hits[k] ? e[1] : 1) : 0;
};
export const count = (k, a, t) => upto(list(k).t, t) - upto(list(k).t, a - 1e-4);
export const env = (k, t) => {
  const a = D.env[k], x = clamp(t * 50, 0, a.length - 2), i = Math.floor(x);
  return lerp(a[i], a[i + 1], x - i);
};
export const barOf = (t) => t / BAR;
