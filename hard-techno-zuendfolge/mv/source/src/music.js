import { FIRE } from './engine.js';

export const STEP = 60 / 155 / 4;
export const BAR = STEP * 16;
let ev;
const by = {};
export function load(json) {
  ev = json;
  for (const k of Object.keys(ev)) ev[k].sort((a, b) => a[0] - b[0]);
  for (const k of Object.keys(ev)) by[k] = ev[k].map((e) => e[0]);
}
const last = (a, t) => {
  let lo = 0;
  let hi = a.length;
  while (lo < hi) {
    const m = (lo + hi) >> 1;
    a[m] <= t + 1e-4 ? (lo = m + 1) : (hi = m);
  }
  return lo - 1;
};
export function env(name, t, decay, filter) {
  let v = 0;
  for (let i = last(by[name], t), n = 0; i >= 0 && n < 14; i--, n++) {
    const e = ev[name][i];
    const d = t - e[0];
    if (d > decay * 7) break;
    if (!filter || filter(e)) v = Math.max(v, Math.min(1, e[3]) * Math.exp(-d / decay));
  }
  return v;
}

const pulse = (a, b) => ev.metal.filter((e) => e[0] >= a - 1e-4 && e[0] < b - 1e-4);
let P;
export function init() {
  P = { ign: pulse(0, BAR * 4), build: pulse(BAR * 100, BAR * 107.76), out: pulse(BAR * 184, BAR * 188.1) };
  const fires = [];
  const steps = (name, bars, g) => {
    for (const e of ev[name]) {
      const b = Math.floor((e[0] + 1e-3) / BAR);
      if (!bars(b)) continue;
      const s = Math.round((e[0] - Math.floor(b / 4) * 4 * BAR) / STEP - 0.03);
      const f = (e[0] / STEP) % 1;
      if (f > 0.3 && f < 0.7) continue;
      fires.push([e[0], FIRE[s % 6], Math.min(1, e[3]) * g]);
    }
  };
  const has = (b) => ev.metal.some((e) => Math.floor((e[0] + 1e-3) / BAR) === b);
  const M = Array.from({ length: 190 }, (_, b) => has(b));
  const run = (b) => b >= 4 && b < 184 && !(b >= 76 && b < 108);
  steps('metal', (b) => run(b) && M[b], 1);
  steps('drive', (b) => run(b) && !M[b] && b < 44, 0.75);
  steps('acid', (b) => run(b) && !M[b] && b >= 44, 0.8);
  P.ign.forEach((e, i) => fires.push([e[0], FIRE[i % 6], 0.5 + 0.5 * e[3]]));
  P.build.forEach((e, i) => fires.push([e[0], FIRE[i % 6], e[3]]));
  P.out.forEach((e, i) => fires.push([e[0], FIRE[i % 6], e[3]]));
  ev.arp.forEach((e, i) => {
    const b = Math.floor((e[0] + 1e-3) / BAR);
    const c = b >= 104 ? 104 : b - (b % 2);
    const k = Math.round((e[0] - c * BAR) / STEP - 0.03);
    e[4] = FIRE[k % 6];
  });
  fires.sort((a, b) => a[0] - b[0]);
  P.fires = fires;
  P.ft = fires.map((f) => f[0]);
}
export function fire(t, decay) {
  const o = [0, 0, 0, 0, 0, 0];
  for (let i = last(P.ft, t); i >= 0; i--) {
    const [a, c, v] = P.fires[i];
    if (t - a > decay * 7) break;
    o[c] = Math.max(o[c], v * Math.exp(-(t - a) / decay));
  }
  return o;
}
export function arp(t, decay) {
  const o = [0, 0, 0, 0, 0, 0];
  for (let i = last(by.arp, t); i >= 0; i--) {
    const e = ev.arp[i];
    if (t - e[0] > decay * 7) break;
    o[e[4]] = Math.max(o[e[4]], e[3] * Math.exp(-(t - e[0]) / decay));
  }
  return o;
}
export function lead(t) {
  const i = last(by.lead, t);
  if (i < 0) return 0;
  const n = (k) => (k < 0 ? 62 : ev.lead[k][1]);
  const u = Math.min(1, (t - ev.lead[i][0]) / 0.16);
  const s = 1 - (1 - u) ** 3;
  return (n(i - 1) + (n(i) - n(i - 1)) * s - 62) / 25;
}
function along(list, t, end) {
  const a = list.map((e) => e[0]);
  if (end) a.push(end);
  const i = Math.min(last(a, t), a.length - 2);
  if (i < 0) return 0;
  const h = a[i + 1] - a[i];
  const h0 = i > 0 ? a[i] - a[i - 1] : h * 1.1;
  const h2 = i + 2 < a.length ? a[i + 2] - a[i + 1] : h;
  const u = Math.min(1, (t - a[i]) / h);
  const m0 = (2 * h) / (h0 + h);
  const m1 = (2 * h) / (h + h2);
  return i + u ** 3 * (m0 + m1 - 2) + u ** 2 * (3 - 2 * m0 - m1) + u * m0;
}
const D = (120 * Math.PI) / 180;
export function crank(t) {
  const b = t / BAR;
  if (b < 4) return along(P.ign, t, BAR * 4) * D;
  if (b >= 184) return along(P.out, Math.min(t, P.out.at(-1)[0]), null) * D;
  if (b >= 100 && b < 108) return along(P.build, t, BAR * 107.75) * D;
  if (b >= 76 && b < 100) {
    const s = (t - 76 * BAR) / STEP;
    const k = 34;
    return k * (1 - Math.exp(-s / k)) * D;
  }
  return ((t / STEP) % 64) * D;
}
export const built = (t) => P.build.map((e, i) => [e[0], FIRE[i % 6]]).filter((e) => e[0] <= t);
export const ign = () => P.ign.map((e, i) => [e[0], FIRE[i % 6]]);
export const outs = () => P.out.map((e, i) => [e[0], FIRE[i % 6]]);
export const times = (n) => by[n];

export function warp(t) {
  for (const b of [123, 163]) {
    let at = (b + 0.5) * BAR;
    for (const l of [2, 2, 1, 1, 0.5, 0.5, 0.5, 0.5]) {
      if (t >= at - 1e-6 && t < at + l * STEP - 1e-6) return b * BAR + (t - at);
      at += l * STEP;
    }
  }
  return t;
}
