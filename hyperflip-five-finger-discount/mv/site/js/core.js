export const D = await (await fetch("song.json")).json();
export const STEP = 15 / D.bpm;
export const END = (D.bars + 2) * 16;
export const TAU = Math.PI * 2;
export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export const ramp = (x, a, b) => clamp((x - a) / (b - a));
export const out = (t) => 1 - (1 - clamp(t)) ** 3;
export const inn = (t) => clamp(t) ** 3;
export const io = (t) => ((t = clamp(t)), t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
export const back = (t) => ((t = clamp(t) - 1), 1 + 2.9 * t ** 3 + 1.9 * t ** 2);
export const pop = (t) => (t <= 0 ? 0 : 1 - Math.exp(-7 * t) * Math.cos(16 * t));
export const rnd = (i, s = 0) => {
  const x = Math.sin(i * 127.1 + s * 311.7 + 74.7) * 43758.5453;
  return x - Math.floor(x);
};
export const srnd = (i, s = 0) => rnd(i, s) * 2 - 1;

const bytes = (h) => Uint8Array.from({ length: h.length / 2 }, (_, i) => parseInt(h.substr(i * 2, 2), 16));
const env = Object.fromEntries(["voice", "low", "synth", "all"].map((k) => [k, bytes(D[k])]));
export const wave = env.all;
export const level = (k, p) => {
  const x = p * STEP * D.rate, i = Math.floor(x), a = env[k];
  return i < 0 || i + 1 >= a.length ? 0 : lerp(a[i], a[i + 1], x - i) / 255;
};

const index = (a, p) => {
  let l = 0, h = a.length;
  while (l < h) {
    const m = (l + h) >> 1;
    a[m][0] <= p ? (l = m + 1) : (h = m);
  }
  return l - 1;
};
for (const k of ["kick", "snare", "lead", "beep", "chime", "growl", "sung", "chant"]) D[k].sort((a, b) => a[0] - b[0]);
export const last = (k, p) => {
  const i = index(D[k], p + 1e-4), n = D[k][i];
  return n ? { i, n, u: p - n[0] } : { i: -1, n: [0, 1, 0], u: 999 };
};
export const hit = (k, p, decay = 0.7) => {
  const h = last(k, p);
  return h.i < 0 ? 0 : (k === "snare" ? h.n[1] : 1) * Math.exp(-h.u * decay);
};
export const count = (k, a, p) => index(D[k], p + 1e-4) - index(D[k], a - 1e-4);

export const edit = (p) => {
  const e = D.edits.find((x) => p >= x[0] && p < x[0] + x[1]);
  if (!e) return p;
  const [a, n, k, list] = e;
  let r = p - a;
  if (k === "stut") {
    for (const [g, tot] of list) {
      if (r < tot) return a + (r % g);
      r -= tot;
    }
    return p;
  }
  if (k === "stop") return a + (n * (1 - (1 - r / n) ** 2.5)) / 2.5;
  if (k === "rev") return a + n - Math.max(r, 0.01);
  return p;
};
export const silent = (p) => D.edits.some((x) => x[2] === "cut" && p >= x[0] && p < x[0] + x[1]);
export const chop = (e) => {
  const bar = Math.floor(e / 16), c = D.cuts.find((x) => x[0] === bar);
  if (!c) return e;
  const s = e - bar * 16;
  let i = Math.floor(s), k = 0;
  while (c[2][i] === "." && i > 0) i--, k++;
  const v = parseInt(c[2][i], 16);
  return Number.isNaN(v) ? e : c[1] * 16 + v + k + (s % 1);
};

const VOWEL = { a: "a", i: "i", u: "u", e: "e", o: "o", N: "n" };
const vowels = (ph) => ph.split(".").filter((x) => VOWEL[x]).map((x) => VOWEL[x]);
export const syllable = (p) => {
  for (const k of ["sung", "chant"]) {
    const h = last(k, p + 0.35);
    if (h.i >= 0 && h.u - 0.35 < h.n[1]) return { ...h, k, u: h.u - 0.35 };
  }
  return null;
};
export const mouth = (p) => {
  const s = syllable(p);
  if (s) {
    const v = vowels(s.n[3]);
    return v[clamp(Math.floor((clamp(s.u, 0, s.n[1] - 0.01) / s.n[1]) * v.length), 0, v.length - 1)] || "a";
  }
  const x = level("voice", p);
  if (!D.talk.some((k) => p >= k[1] - 0.2 && p < k[1] + k[2])) return "x";
  return x > 0.5 ? "a" : x > 0.32 ? "o" : x > 0.18 ? "e" : x > 0.08 ? "i" : "x";
};
export const talking = (id, p, n = 0) => {
  const t = D.talk.filter((k) => k[0] === id)[n];
  return t && p >= t[1] ? { u: p - t[1], len: t[2], on: p < t[1] + t[2] } : null;
};
