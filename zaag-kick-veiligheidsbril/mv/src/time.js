import D from "./data.json";
import { clamp, out3, rnd } from "./kit.js";

export const BEAT = 0.3, BAR = 1.2, END = 184.8;
const HZ = (m) => 440 * 2 ** ((m - 69) / 12);
const LO = 32 / BAR, HI = HZ(60), SUNG = [[0, 60], [3, 65], [6, 67], [8, 68], [11, 67], [14, 65], [16, 65]];
const A0 = 432 * BEAT;
export const rate = (t) => {
  const q = (t - A0) / BAR;
  if (q < 0) return 0;
  if (q < 6) return 2 ** Math.floor(q) / BAR;
  if (q < 8) return LO * (HI / LO) ** ((q - 6) / 2);
  const s = (q - 8) * 4;
  return HZ(SUNG.findLast((n) => s >= n[0])[1]);
};
const TAB = [0], STEP = 1 / 960;
for (let i = 0; i < 14.4 / STEP; i++) TAB.push(TAB[i] + rate(A0 + (i + 0.5) * STEP) * STEP);
export const phase = (t) => {
  const x = clamp((t - A0) / STEP, 0, TAB.length - 1.001), i = Math.floor(x);
  return TAB[i] + (TAB[i + 1] - TAB[i]) * (x - i);
};

export const K = D.kicks.map(([t, q, k, n, m, p]) => ({ t, q, k, n, m, p }));
for (let i = 0, j = 0; j < 31; j++) {
  while (phase(A0 + i / 960) < j) i++;
  const t = A0 + i / 960;
  K.push({ t, q: Math.floor((t - A0) / BEAT + 0.01) + 432, k: 0, n: 1, m: 29, p: 1 });
}
K.sort((a, b) => a.t - b.t);
K.forEach((k, i) => (k.i = i));
const byBeat = new Map();
for (const k of K) byBeat.has(k.q) ? byBeat.get(k.q).push(k) : byBeat.set(k.q, [k]);
export const beatKicks = (q) => byBeat.get(q) || [];
export const count = (q) => beatKicks(q).length;
const EPS = 0.004;
export const lastIdx = (t) => {
  let a = -1, b = K.length;
  while (b - a > 1) {
    const m = (a + b) >> 1;
    K[m].t <= t + EPS ? (a = m) : (b = m);
  }
  return a;
};
export const last = (t) => K[lastIdx(t)];
export const age = (t) => {
  const k = last(t);
  return k ? Math.max(0, t - k.t) : 99;
};
export const hits = (t, q) => beatKicks(q).filter((k) => k.t <= t + EPS);
export const recent = (t, span) => {
  const o = [];
  for (let i = lastIdx(t); i >= 0 && t - K[i].t < span; i--) o.push(K[i]);
  return o;
};
export const stroke = (t, dur = 0.09) => {
  const i = lastIdx(t);
  if (i < 0) return -1;
  const side = i % 2 ? 1 : -1, gap = (K[i + 1]?.t ?? 1e9) - K[i].t;
  return -side + 2 * side * out3((t - K[i].t) / Math.min(dur, gap * 0.85));
};
export const shake = (t) => {
  const k = last(t);
  if (!k) return [0, 0, 0];
  const a = Math.max(0, t - k.t), e = Math.exp(-a * 20) * Math.cos(a * 70), g = k.p === 0 ? 0.25 : k.p === 5 ? 1.5 : 1;
  const r = rnd(k.i, 5) * 6.283;
  return [Math.cos(r) * 0.17 * g * e, Math.sin(r) * 0.17 * g * e, (rnd(k.i, 9) - 0.5) * 0.02 * g * e];
};
export const noteAt = (list, t) => list.findLast((n) => n[0] <= t + EPS);
export const inNote = (list, t) => {
  const n = noteAt(list, t);
  return n && t < n[0] + n[1] ? n : null;
};
export { D };

const S = [];
const add = (b, s, l, f) => S.push([(b * 4 + s) * BEAT, l * BEAT, f ? 1 : -1]);
for (let b = 0; b < 10; b++) if (b < 8) (add(b, 0, 1.8, 1), add(b, 2, 1.8, 0)); else for (let k = 0; k < 4; k++) add(b, k, 0.9, k % 2 === 0);
for (const b of [39, 99]) (add(b, 1, 0.95, 1), add(b, 2, 0.95, 0), add(b, 3, 0.45, 1), add(b, 3.5, 0.45, 0));
for (let b = 58; b < 66; b++) (add(b, 0, 0.9, 1), add(b, 1, 0.45, 0), add(b, 1.5, 0.45, 1), add(b, 2, 0.9, 0), add(b, 3, 0.9, 1));
add(75, 1, 0.95, 1), add(75, 2, 0.95, 0);
add(145, 0, 1.8, 1), add(145, 2, 1.8, 0), add(148, 2, 1.8, 1), add(149, 0, 1.8, 0), add(149, 2, 2.4, 1);
S.sort((a, b) => a[0] - b[0]);
export const STROKES = S;
export const handStroke = (t) => {
  const s = S.findLast((x) => x[0] <= t);
  if (!s) return -1;
  const u = clamp((t - s[0]) / s[1]);
  return s[2] * (2 * (u * u * (3 - 2 * u)) - 1);
};
