import { D, full, kicks, last, hit, find, rnd, noise, clamp, lerp, ease, smooth, level, TAU } from "./core.js";
import { wire, H0 } from "./world.js";
const o = [0, 0];
export const beat = (p, list = full) => {
  const i = find(list, p + 0.001);
  if (i < 0) return { i, u: 99, g: 4, f: 1, k: 0, v: 0 };
  const g = Math.min(8, (list[i + 1] ? list[i + 1][0] : list[i][0] + 8) - list[i][0]), u = p - list[i][0];
  return { i, u, g, f: clamp(u / g), k: list[i][2], v: list[i][1] };
};
const YAW = [[0, 0.95, -0.95, 0.95, -0.95], [0.6, -0.6, 0.6, 1.5, 0], [-0.8, -0.8, 0.8, 0.8, 0], [0.9, 0, -0.9, 0, 0.9]];
const turn = (a, b, t) => a + (b - a) * ease.io(t);
export function dance(b, p, st = {}) {
  const lag = st.wave ? Math.abs(b.x - (st.x0 || 0)) * 0.13 * st.wave : 0, q = p - lag, t = beat(q, st.list), r = b.white ? 0.5 : rnd(b.id, 21), on = st.still ? 0 : 1;
  const fa = clamp((t.f - 0.2) / 0.8), air = 4 * fa * (1 - fa), hop = (0.1 + 0.095 * t.g) * (st.hop ?? 1) * (0.86 + 0.28 * r) * on, land = Math.exp(-t.u * 1.9) * on;
  const tab = YAW[(st.y ?? Math.floor(q / 16)) & 3], prev = tab[(t.k + 4) % 5], now = tab[t.k], sg = (st.mirror && b.x < 0) || (st.alt && b.w & 1) ? -1 : 1;
  let yaw = sg * turn(prev, now, t.u / Math.min(2.2, t.g * 0.6)) * (st.yaw ?? 1) + (st.face || 0) + (r - 0.5) * 0.3 * (st.loose ?? 1);
  if (st.spin && t.k === 4 && t.g > 1.9) yaw += TAU * ease.io(t.f) * sg;
  const h = last(D.hey, p), hey = st.hey === 0 ? 0 : h.u < 3.2 ? ease.out(h.u / 0.5) * (1 - smooth(1.6, 3.2, h.u)) : 0;
  const sq = last(D.squeak, q), jit = st.squeak ? Math.exp(-sq.u * 2.4) * Math.sin(sq.u * 15) * 0.08 : 0;
  const talk = st.sing ? clamp(level("sing", p) * 1.5) : st.talk ? clamp(level("vox", p) * 1.3) : 0;
  yaw = lerp(yaw, (b.id & 1 ? 0.55 : -0.55) + (st.face || 0) * 0.5, clamp(hey) * 0.85);
  const blink = noise(p * 0.21 + b.id * 7.7, 4);
  wire(b.w, b.x, p, o);
  const side = st.step ? (t.k & 1 ? 1 : -1) * st.step * ease.io(t.u / 1.8) - (t.k & 1 ? 1 : -1) * st.step * 0.5 : 0;
  return {
    id: b.id, x: b.x + side, y: o[0] + hop * air + jit * 0.2, z: o[1], yaw, s: b.s,
    pitch: -0.12 * hey - 0.1 * talk + 0.16 * land * (st.nod ?? 1) + (st.lean || 0), roll: (t.k & 1 ? 1 : -1) * 0.13 * Math.sin(Math.PI * fa) * on * (st.rock ?? 1),
    sq: 1 - 0.2 * land + 0.1 * air * on + jit, open: clamp(Math.max(0.42 * hey, st.wing ? smooth(0.02, 0.4, air) * on : 0)), flap: st.wing && air > 0.02 ? (st.wing * (Math.cos(fa * TAU * 0.85) * 0.85 + 0.12)) * (1 - 0.6 * hey) : 0.5 * hey,
    beak: clamp(Math.max(hey * 0.9, talk)), ep: clamp(Math.max(hey, talk * 0.8, st.ep || 0)), tail: clamp(0.85 * hey + talk * 0.6), hy: -yaw * 0.25 + blink * 0.35 * (st.look ?? 0.5), hp: 0.24 * land - 0.35 * hey - 0.3 * talk + (st.hp || 0), white: b.white,
  };
}
export const crowd = [];
for (let w = 0; w < 5; w++) for (let i = 0; i < 40; i++) {
  const id = w * 40 + i;
  crowd.push({ id, w, x: (i - 19.5) * 0.98 + (rnd(id, 1) - 0.5) * 0.5, s: 0.94 + rnd(id, 2) * 0.14, r: rnd(id, 3) });
}
export const X = (s) => (s - 192) * 0.62 - 3;
const STEP = { 67: 1, 68: 2, 70: 3, 71: 4, 73: 5, 75: 6, 76: 7, 78: 8, 80: 9, 63: -1 };
const deg = (m) => {
  let k = m;
  while (k > 78) k -= 12;
  return STEP[k] ?? 6;
};
export const notes = D.hold.filter((n) => !n[2]).map(([s, m], i) => {
  const d = deg(m);
  return { id: 300 + i, s, d, x: X(s), w: clamp(Math.floor(d / 2), 0, 4), up: d & 1, sz: 1 };
});
export function noteBird(n, p) {
  const land = n.s, t0 = land - 9 - rnd(n.id, 3) * 4;
  if (p < t0) return null;
  const f = clamp((p - t0) / (land - t0)), e = 1 - (1 - f) ** 2, u = p - land;
  wire(n.w, n.x, p, o);
  const hov = n.up ? 0.5 * (1 - smooth(9, 12, u)) : 0, sx = 6 + rnd(n.id, 5) * 8, y1 = o[0] + hov * (u < 0 ? 1 : 1);
  const x = n.x + (1 - e) * sx, y = y1 + (1 - e) * (4.5 + rnd(n.id, 6) * 4) + Math.sin(f * Math.PI) * 0.5, z = o[1] + (1 - e) * (rnd(n.id, 7) - 0.3) * 7;
  const air = u < 0 ? 1 : n.up ? 1 - smooth(10.5, 12, u) : 1 - smooth(0, 1.3, u), k = Math.exp(-Math.max(0, u) * 1.4) * (u >= 0 ? 1 : 0);
  const kb = beat(p, kicks), far = p >= 128 ? Math.exp(-kb.u * 1.1) : 0;
  return { x, y: y + (u > 12 ? 0.06 * far * 4 * kb.f * (1 - kb.f) : 0), z, yaw: lerp(-1.35, -0.9 + rnd(n.id, 8) * 0.5, smooth(-1, 2, u)), pitch: air * 0.55, open: air, flap: Math.sin(p * 4.1 + n.id) * 0.95 * air + 0.1, sq: 1 - 0.18 * k * (1 - air) - 0.1 * far, ep: 0.6 * k, beak: clamp(k * 1.4), s: n.sz, hy: noise(p * 0.12 + n.id, 2) * 0.7, tail: air * 0.6 };
}
