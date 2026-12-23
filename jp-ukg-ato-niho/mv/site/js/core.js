export const D = await (await fetch("data.json")).json();
export const ST = D.step, BAR = ST * 16, END = D.dur;
const un = (b) => Uint8Array.from(atob(b), (c) => c.charCodeAt(0));
const E = { low: un(D.env.low), mid: un(D.env.mid), high: un(D.env.high), vox: un(D.env.vox) };
export const TAU = Math.PI * 2;
export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const mix3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
export const ss = (a, b, x) => ((x = clamp((x - a) / (b - a))), x * x * (3 - 2 * x));
export const lin = (a, b, x) => clamp((x - a) / (b - a));
export const eo = (t) => 1 - (1 - clamp(t)) ** 3;
export const ei = (t) => clamp(t) ** 3;
export const eio = (t) => ((t = clamp(t)), t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
export const ex = (t) => (t >= 1 ? 1 : 1 - 2 ** (-10 * clamp(t)));
export const back = (t) => ((t = clamp(t) - 1), 1 + 2.4 * t ** 3 + 1.4 * t ** 2);
export const rnd = (i, s = 0) => {
  const x = Math.sin(i * 127.1 + s * 311.7 + 74.7) * 43758.5453;
  return x - Math.floor(x);
};
export const T = (bar, step = 0) => (bar * 16 + step + (Math.round(step) === step && step & 1 ? 0.32 : 0)) * ST;
const find = (a, t) => {
  let l = 0, h = a.length;
  while (l < h) {
    const m = (l + h) >> 1;
    a[m][0] <= t ? (l = m + 1) : (h = m);
  }
  return l - 1;
};
export const last = (k, t) => {
  const a = k === "chop" ? D.chop : k === "alarm" ? D.alarm : D.drums[k];
  const i = find(a, t + 0.004);
  return i < 0 ? { u: 99, v: 0, i } : { u: t - a[i][0], v: a[i][1], i, e: a[i] };
};
export const hit = (k, t, d = 9) => {
  const h = last(k, t);
  return h.i < 0 ? 0 : (typeof h.v === "number" ? h.v : 1) * Math.exp(-Math.max(0, h.u) * d);
};
export const env = (k, t) => {
  const p = t * D.env.rate, i = Math.floor(p), a = E[k];
  return i < 0 || i + 1 >= a.length ? 0 : lerp(a[i], a[i + 1], p - i) / 255;
};
export const line = (k, i) => D.lines.find((l) => l.k === k && l.i === i);
const NOTES = D.lines.flatMap((l) => l.n);
export const voice = (t) => {
  const i = find(NOTES, t + 0.05), n = NOTES[i];
  if (!n || t > n[0] + n[1] + 0.04) return { m: "x", o: 0 };
  return { m: n[3], o: clamp(env("vox", t) * 1.3), n };
};
export const barOf = (t) => t / BAR;
