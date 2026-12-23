export const D = await (await fetch("data.json")).json();
export const ST = D.step;
export const END = D.bars * 16;
const un = (b) => Uint8Array.from(atob(b), (c) => c.charCodeAt(0));
const env = { low: un(D.env.low), mid: un(D.env.mid), high: un(D.env.high) };
const wave = un(D.wave.v);

export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const TAU = Math.PI * 2;
export const ease = {
  out: (t) => 1 - (1 - clamp(t)) ** 3,
  expo: (t) => (t >= 1 ? 1 : 1 - 2 ** (-10 * clamp(t))),
  in: (t) => clamp(t) ** 3,
  io: (t) => ((t = clamp(t)), t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2),
  back: (t) => ((t = clamp(t) - 1), 1 + 2.7 * t ** 3 + 1.7 * t ** 2),
  spring: (t) => (t <= 0 ? 0 : 1 - Math.exp(-6 * t) * Math.cos(13 * t)),
};
export const rnd = (i, s = 0) => {
  const x = Math.sin(i * 127.1 + s * 311.7 + 74.7) * 43758.5453;
  return x - Math.floor(x);
};
export const bar = (n, b = 0, s = 0) => (D.sec[n][0] + b) * 16 + s;
const find = (a, p) => {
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
export const level = (k, p) => {
  const t = p * ST * D.env.rate, i = Math.floor(t), a = env[k];
  return i < 0 || i + 1 >= a.length ? 0 : lerp(a[i], a[i + 1], t - i) / 255;
};
export const loud = (p) => {
  const t = p * ST * D.wave.rate, i = Math.floor(t);
  return i < 0 || i + 1 >= wave.length ? 0 : lerp(wave[i], wave[i + 1], t - i) / 255;
};
export const line = (s, k) => D.lines.find((l) => l.s === s && l.k === k);
const NOTES = D.lines.flatMap((l) => l.n).sort((a, b) => a[0] - b[0]);
export const voice = (p) => {
  const i = find(NOTES, p + 0.4), n = NOTES[i];
  if (!n) return { m: "x", o: 0, pitch: 67, on: false };
  const on = p < n[0] + n[1] + 0.3;
  const o = on ? clamp(loud(p + 0.3) * 1.5) : 0;
  return { m: on ? n[3] : "x", o: on ? 0.25 + 0.75 * o : 0, pitch: n[2], on, n, i };
};
export const riffAt = (p) => {
  const i = find(D.riff, p + 0.001);
  const n = D.riff[i];
  return n && p < n[0] + 16 ? { n, i, u: p - n[0] } : null;
};
export const swing = (p) => Math.sin((p / 8) * Math.PI) * 0.55 + Math.exp(-((p % 4) + 4) % 4 * 0.9) * 0.35;
export const TALK = [
  ["d", 0.84, 2.39, "じゃあ仮歌さん、お願いしまーす"],
  ["k", 2.54, 2.92, "はーい"],
  ["k", 57.49, 58.15, "いいよね？"],
  ["k", 117.48, 118.02, "歌います"],
  ["d", 142.76, 144.3, "あ、仮歌さん、もう大丈夫です。"],
  ["d", 144.45, 146.4, "本番の人、来たんで。"],
  ["k", 146.62, 146.91, "はい"],
  ["d", 159.13, 160.1, "……今の、いいな。"],
  ["d", 160.25, 161.8, "半音上げて、もう一回。"],
  ["d", 199.79, 201.0, "はい、オッケーでーす。"],
  ["d", 201.2, 203.0, "……今の、本番で使います。"],
];
export const talk = (p) => {
  const t = p * ST;
  return TALK.find((k) => t >= k[1] - 0.04 && t < k[2] + 0.35);
};
