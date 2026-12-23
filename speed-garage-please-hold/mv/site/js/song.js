export const D = await (await fetch("data.json")).json();
export const ST = D.step;
export const END = D.bars * 16;
export const TOTAL = D.len;
export const SEC = Object.fromEntries(D.sec);
const un = (b) => Uint8Array.from(atob(b), (c) => c.charCodeAt(0));
const env = Object.fromEntries(Object.entries(D.env).map(([k, v]) => [k, un(v)]));
env.wob = un(D.wob);
env.loud = un(D.loud);
export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const mix3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
export const TAU = Math.PI * 2;
export const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const outExpo = (t) => (t >= 1 ? 1 : 1 - 2 ** (-10 * clamp(t)));
export const outBack = (t) => ((t = clamp(t) - 1), 1 + 2.7 * t ** 3 + 1.7 * t ** 2);
export const rnd = (i, s = 0) => {
  const x = Math.sin(i * 127.1 + s * 311.7 + 74.7) * 43758.5453;
  return x - Math.floor(x);
};
export const noise = (x, s = 0) => {
  const i = Math.floor(x), f = x - i;
  return lerp(rnd(i, s), rnd(i + 1, s), f * f * (3 - 2 * f)) * 2 - 1;
};
export const find = (a, p, k = 0) => {
  let l = 0, h = a.length;
  while (l < h) {
    const m = (l + h) >> 1;
    a[m][k] <= p + 0.001 ? (l = m + 1) : (h = m);
  }
  return l - 1;
};
export const last = (k, p) => {
  const a = D.drums[k], i = find(a, p);
  return i < 0 ? { u: 999, v: 0, i } : { u: p - a[i][0], v: a[i][1], i };
};
export const hit = (k, p, d = 0.6) => {
  const h = last(k, p);
  return h.v * Math.exp(-h.u * d);
};
export const level = (k, p) => {
  const t = p * ST * D.rate, i = Math.floor(t), a = env[k];
  return i < 0 || i + 1 >= a.length ? 0 : lerp(a[i], a[i + 1], t - i) / 255;
};
const active = (a, p, len = 1) => {
  const i = find(a, p);
  if (i < 0) return null;
  const e = a[i], u = p - e[0];
  return u < e[1] * len ? { e, u, i, k: u / e[1] } : { e, u, i, k: 2, off: true };
};
export const warpAt = (p) => active(D.warp, p);
export const orgAt = (p) => active(D.org, p);
export const singAt = (p) => active(D.sing, p, 1.05);
export const NUMBER = "07700900134";
const dig = [...D.stab.map((e) => [e[0], e[1], e[2]]), ...D.arp, ...D.tone.filter((e) => e[0] === "dtmf").map((e) => [e[1], e[2], e[3]])].sort((a, b) => a[0] - b[0]);
export const keyHit = (k, p, d = 0.5) => {
  let i = find(dig, p), v = 0;
  for (let n = 0; n < 24 && i >= 0; n++, i--) {
    const u = p - dig[i][0];
    if (u > 14) break;
    if (dig[i][2] === k) return Math.exp(-u * d);
  }
  return v;
};
export const lastKey = (p) => {
  const i = find(dig, p);
  return i < 0 ? null : { n: dig[i][2], u: p - dig[i][0], d: dig[i][1], i };
};
export const tones = (k, p) => D.tone.some((e) => e[0] === k && p >= e[1] && p < e[1] + e[2]);
export const sirenAt = (p) => {
  const i = find(D.siren, p);
  if (i < 0) return 0;
  const [a, d] = D.siren[i], u = p - a;
  return u < d + 4 ? smooth(0, 0.6, u) * (1 - smooth(d, d + 4, u)) : 0;
};
export const beat = (p) => p / 4;
const LINES = {
  hold_line: "Please hold while we|try to connect you.", caller: "You are currently|caller number", one: "ONE.", two: "TWO.", three: "THREE.",
  circuits: "All circuits are|busy now.", terribly: "Something is|terribly wrong.", wrong_raw: "Something is|terribly wrong.", something: "Something is|terribly wrong.",
  moment: "One moment, please.", pleasehold: "PLEASE HOLD.", thanks: "Thank you for|your patience.", hold: "HOLD", busynow: "BUSY NOW", busy: "BUSY", now: "NOW", goodbye: "Goodbye.",
};
const SAY = D.say.filter((e) => LINES[e[2]]).map((e) => ({ a: e[0], d: e[1], clip: e[2], mode: e[3], text: LINES[e[2]] }));
export const sayAt = (p) => {
  let r = null;
  for (const s of SAY) {
    if (s.a > p) break;
    if (p < s.a + s.d + (s.clip === "one" || s.clip === "two" || s.clip === "three" ? 3 : 1.5)) r = s;
  }
  return r;
};
export const clock = (p) => {
  const s = 23 * 3600 + 56 * 60 + clamp(p * ST, 0, 239.99);
  const q = (n) => String(Math.floor(n)).padStart(2, "0");
  return [q(s / 3600), q((s / 60) % 60), q(s % 60)];
};
