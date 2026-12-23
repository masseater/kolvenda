import { V, rot, xf, comp, apply } from "./gl.js";
import { sol, box, seg, tvInst, FULLCROP, pages } from "./world.js";
import { rnd, clamp, lerp, TAU, noise, hit, level, warpAt, smooth, tones, singAt, sirenAt, keyHit, beat, NUMBER } from "./song.js";
import { person, raster } from "./people.js";
export const HEX = { R: [1, 0.05, 0.03], G: [0.05, 1, 0.12], Y: [1, 0.85, 0.05], B: [0.08, 0.15, 1], M: [1, 0.05, 0.9], C: [0.05, 0.9, 1], W: [1, 0.95, 0.85] };
const LC = [HEX.R, HEX.G, HEX.Y, HEX.B];
export const HERO = [24, 30], CELL = [3.6, 2.8], TOWER = { nx: 48, ny: 60 };
export const ROOM = [(HERO[0] + 0.5 - TOWER.nx / 2) * CELL[0], HERO[1] * CELL[1], -4.12];
const glowPt = (o, p, r, c, k = 5) => o.push(...p, r, ...p, r, ...c, k);
const beam = (o, a, b, wa, wb, c, k = 1.4) => o.push(...a, wa, ...b, wb, ...c, k);
export { glowPt, beam };

const TB = [0.98, 0.42];
const bulbs = [];
for (let i = 0; i < 26; i++) {
  const u = i / 25, x = lerp(-1.7, 1.7, u), sag = Math.abs(((u * 3) % 1) - 0.5) * 2;
  bulbs.push([x, 2.18 + 0.2 * sag * sag, -0.78 + 0.05 * rnd(i)]);
}
function staticRoom() {
  const s = [], O = ROOM, at = (x, y, z) => [O[0] + x, O[1] + y, O[2] + z];
  box(s, at(0, -0.05, 1.6), [1.75, 0.05, 2.55], 0, [0.2, 0.055, 0.06], 2);
  box(s, at(0, 1.35, -0.95), [1.8, 1.4, 0.05], 0, [0.34, 0.36, 0.26], 1);
  for (const q of [-1, 1]) box(s, at(q * 1.8, 1.35, 1.6), [0.05, 1.4, 2.55], 0, [0.3, 0.31, 0.24]);
  box(s, at(0, 2.75, 1.6), [1.8, 0.05, 2.55], 0, [0.42, 0.4, 0.36]);
  box(s, at(0, 0.42, 4.05), [1.8, 0.42, 0.06], 0, [0.3, 0.31, 0.24]);
  box(s, at(0, 2.42, 4.05), [1.8, 0.27, 0.06], 0, [0.3, 0.31, 0.24]);
  for (const q of [-1, 1]) box(s, at(q * 1.46, 1.5, 4.05), [0.32, 0.67, 0.06], 0, [0.3, 0.31, 0.24]);
  box(s, at(0, 0.88, 3.95), [1.2, 0.02, 0.12], 0.01, [0.5, 0.48, 0.44]);
  for (const q of [-0.38, 0.38]) box(s, at(q, 1.5, 4.06), [0.025, 0.66, 0.025], 0.005, [0.5, 0.48, 0.44]);
  box(s, at(0, 1.72, 4.06), [1.15, 0.02, 0.025], 0.005, [0.5, 0.48, 0.44]);
  for (const q of [-1, 1]) box(s, at(q * 1.22, 1.45, 3.86), [0.24, 0.85, 0.04], 0.03, [0.36, 0.16, 0.05], 3);
  box(s, at(0, 0.06, -0.88), [1.75, 0.06, 0.02], 0.01, [0.45, 0.43, 0.38]);
  box(s, at(0, 0.53, -0.18), [0.5, 0.02, 0.26], 0.008, [0.2, 0.1, 0.05], 4);
  box(s, at(0, 0.2, -0.18), [0.5, 0.02, 0.26], 0.008, [0.2, 0.1, 0.05], 4);
  for (const q of [-1, 1]) box(s, at(q * 0.49, 0.27, -0.18), [0.02, 0.27, 0.26], 0.008, [0.2, 0.1, 0.05], 4);
  box(s, at(-0.08, 0.27, -0.14), [0.21, 0.045, 0.17], 0.008, [0.03, 0.03, 0.035], 5);
  box(s, at(0.05, 0.27, 0.031), [0.045, 0.014, 0.003], 0.002, [0, 0, 0], 7);
  box(s, at(-0.17, 0.283, 0.03), [0.075, 0.012, 0.004], 0.002, [0.012, 0.012, 0.014], 5);
  for (let i = 0; i < 4; i++) box(s, at(0.2 + i * 0.045, 0.3, -0.12), [0.014, 0.1, 0.09], 0.004, [[0.3, 0.03, 0.03], [0.05, 0.07, 0.3], [0.3, 0.26, 0.05], [0.08, 0.08, 0.08]][i]);
  box(s, at(TB[0], 0.44, TB[1]), [0.3, 0.018, 0.24], 0.01, [0.26, 0.13, 0.06], 4);
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(s, at(TB[0] + a * 0.26, 0.21, TB[1] + b * 0.2), [0.016, 0.21, 0.016], 0.008, [0.26, 0.13, 0.06], 4);
  box(s, at(TB[0] + 0.2, 0.55, TB[1] - 0.15), [0.036, 0.09, 0.036], 0.034, [0.02, 0.1, 0.045], 5);
  box(s, at(TB[0] + 0.2, 0.68, TB[1] - 0.15), [0.013, 0.06, 0.013], 0.012, [0.55, 0.42, 0.1], 5);
  box(s, at(TB[0] + 0.2, 0.55, TB[1] - 0.15), [0.0368, 0.035, 0.0368], 0.034, [0.6, 0.56, 0.45], 0);
  for (let i = 0; i < bulbs.length - 1; i++) seg(s, at(...bulbs[i]), at(...bulbs[i + 1]), 0.0035, [0.02, 0.05, 0.02]);
  return s;
}
let room0 = null;
export function phone(s, at, sc, lift, b = 0, R = rot(-0.25)) {
  const M = xf(at, R, sc), put = (p, h, r, c, m = 5, q = rot()) => sol(s, comp(M, xf(p, q)), h, r, c, m);
  put([0, 0.03, 0], [0.095, 0.022, 0.11], 0.016, [0.42, 0.018, 0.016], 5, rot(0, 0.16));
  put([0, 0.058, -0.045], [0.088, 0.016, 0.03], 0.013, [0.42, 0.018, 0.016], 5, rot(0, 0.16));
  for (let i = 0; i < 12; i++) {
    const v = keyHit(["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"][i], b, 0.5);
    put([-0.032 + (i % 3) * 0.032, 0.0555 - Math.floor(i / 3) * 0.0042 - v * 0.004, 0.002 + Math.floor(i / 3) * 0.026], [0.011, 0.005, 0.009], 0.003, v > 0.15 ? [0.9, 0.7, 0.1] : [0.5, 0.48, 0.42], v > 0.15 ? 6 : 5, rot(0, 0.16));
  }
  if (lift !== null) {
    const y = 0.092 + lift, j = lift * 0.6;
    put([0, y, -0.05], [0.085, 0.012, 0.016], 0.011, [0.42, 0.018, 0.016], 5, rot(0, 0, j));
    for (const q of [-1, 1]) put([q * 0.092, y - 0.006 + q * j * 0.09, -0.05], [0.022, 0.017, 0.026], 0.015, [0.42, 0.018, 0.016], 5, rot(0, 0, j));
  }
}
const HS = [0.5, 0.02, 0.018];
function handset(s, at, from, sh) {
  const M = xf(at, rot(1.15 + sh, 0, 0), 1.25), put = (p, h, r, c, q = rot()) => sol(s, comp(M, xf(p, q)), h, r, c, 5);
  put([0, 0.026, 0], [0.078, 0.011, 0.015], 0.01, HS);
  for (const q of [-1, 1]) {
    put([q * 0.084, 0.013, 0], [0.027, 0.012, 0.027], 0.011, HS);
    put([q * 0.084, 0.0, 0], [0.022, 0.006, 0.022], 0.005, [0.05, 0.05, 0.05]);
  }
  const B0 = apply(M, [-0.11, 0.012, 0]), n = 64;
  let a = from;
  for (let i = 1; i <= n; i++) {
    const u = i / n, k = i * 1.35, r = 0.011, c = [lerp(from[0], B0[0], u) + Math.sin(u * 3.1) * 0.05, lerp(from[1], B0[1], u) + r * 0.4 + Math.sin(k) * r, lerp(from[2], B0[2], u) + Math.sin(u * Math.PI) * 0.13 + Math.cos(k) * r];
    seg(s, a, c, 0.0032, HS, 5);
    a = c;
  }
}
export function room(p, o = {}) {
  const O = ROOM, at = (x, y, z) => [O[0] + x, O[1] + y, O[2] + z];
  room0 ??= staticRoom();
  const s = room0.slice(), glows = [], tvs = [];
  const k = o.jump ? hit("kick", p, 0.9) : 0, w = o.jump ? level("warp", p) : 0;
  const M = xf(at(0, 0.84 + k * 0.012 * (o.jump || 0) + w * 0.008 * (o.jump || 0), 0), rot(noise(p * 3, 2) * 0.03 * w * (o.jump || 0), 0, noise(p * 3.7, 5) * 0.035 * w * (o.jump || 0)));
  tvInst(tvs, M, o.layer ?? 0, o.bright ?? 1, (o.bulge ?? 0) + (o.jump ? w * 0.25 : 0), FULLCROP, [0.01, 0.007, 0.005]);
  for (const q of [-1, 1]) seg(s, apply(M, [q * 0.02, 0.3, -0.2]), apply(M, [q * 0.3, 0.72, -0.26]), 0.0035, [0.4, 0.4, 0.42], 5);
  const ring = tones("ring", p);
  phone(s, at(TB[0] - 0.09, 0.46, TB[1] + 0.02), 1.25, null, p);
  if (!o.sitter) handset(s, at(TB[0] + 0.17, 0.475, TB[1] + 0.09), at(TB[0] - 0.17, 0.485, TB[1] - 0.08), ring ? Math.sin(p * 26) * 0.012 : 0);
  bulbs.forEach((q, i) => {
    const on = o.lights === 0 ? 0 : (Math.floor(p / 4) + i) % 4 < 2 ? 1 : 0.12, c = LC[i % 4];
    const P0 = at(q[0], q[1] - 0.025, q[2]);
    box(s, P0, [0.011, 0.02, 0.011], 0.01, V.mul(c, 0.15 + on * 0.9), 6);
    if (on > 0.5) glowPt(glows, P0, 0.1, V.mul(c, 0.32), 5);
  });
  if (o.sofa !== false) {
    const c = [0.07, 0.085, 0.06];
    box(s, at(0, 0.3, 2.1), [0.86, 0.2, 0.42], 0.1, c);
    box(s, at(0, 0.6, 2.5), [0.9, 0.34, 0.13], 0.11, c);
    if (o.crown) {
      const q = at(0.42, 0.965, 2.5);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * TAU, d = [Math.sin(a) * 0.1, Math.cos(a) * 0.107], g = [0.72, 0.5, 0.06];
        box(s, V.add(q, [d[0], 0, d[1]]), [0.029, 0.022, 0.0025], 0.001, g, 0, rot(a));
        box(s, V.add(q, [d[0] * 1.03, 0.023, d[1] * 1.03]), [0.019, 0.019, 0.0025], 0.001, g, 0, rot(a, 0, Math.PI / 4));
      }
    }
    for (const q of [-1, 1]) box(s, at(q * 0.95, 0.42, 2.15), [0.12, 0.3, 0.45], 0.1, c);
  }
  if (o.sitter) {
    const b = Math.sin((p / 8) * TAU) * 0.012, nod = hit("kick", p, 0.4) * 0.018, X = 0.46, sk = [0.33, 0.19, 0.12], top = [0.13, 0.13, 0.16], hd = at(X + b * 2, 1.17 - nod, 2.12);
    box(s, at(X, 0.78, 2.16), [0.21, 0.27, 0.12], 0.115, top);
    box(s, hd, [0.082, 0.115, 0.1], 0.08, sk);
    box(s, V.add(hd, [0, 0.03, 0.022]), [0.098, 0.106, 0.106], 0.092, [0.035, 0.021, 0.017]);
    for (const q of [-1, 1]) box(s, V.add(hd, [q * 0.092, -0.02, -0.01]), [0.014, 0.028, 0.02], 0.013, sk);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU, d = [Math.sin(a) * 0.1, 0, Math.cos(a) * 0.107 + 0.02], c = [0.72, 0.5, 0.06];
      box(s, V.add(hd, [d[0], 0.085, d[2]]), [0.029, 0.022, 0.0025], 0.001, c, 0, rot(a));
      box(s, V.add(hd, [d[0] * 1.03, 0.108, d[2] * 1.03]), [0.019, 0.019, 0.0025], 0.001, c, 0, rot(a, 0, Math.PI / 4));
    }
    seg(s, at(X + 0.2, 0.93, 2.14), at(X + 0.36, 0.72, 2.0), 0.052, top);
    seg(s, at(X + 0.36, 0.72, 2.0), at(X + 0.15, 1.08 - nod, 1.98), 0.042, top);
    box(s, at(X + 0.125, 1.13 - nod, 2.04), [0.02, 0.1, 0.022], 0.018, [0.42, 0.018, 0.016], 5, rot(0, 0.35));
    seg(s, at(X - 0.2, 0.93, 2.14), at(X - 0.3, 0.62, 2.0), 0.052, top);
    seg(s, at(X + 0.12, 1.1 - nod, 2.0), at(X + 0.17, 1.1 - nod, 1.99), 0.026, sk);
  }
  const a = o.avg;
  return {
    solids: s, tvs, glows, blink: Math.floor(p / 4) % 2 ? 1 : 0.05,
    light: { uAmb: [0.05, 0.043, 0.05], uTv: a, uTvP: [...at(0, 0.875, 0.02), 1], uTvE: 34 * (o.bright ?? 1), uSunC: V.mul([1, 0.42, 0.1], o.sun ?? 0.6), uRoom: O, ...lamps(bulbs.filter((_, i) => i % 5 === 2).map((q, i) => ({ p: at(q[0], q[1] - 0.05, q[2] + 0.08), r: 0.16, c: V.mul(LC[(i * 5 + 2) % 4], (o.lights === 0 ? 0 : 0.35) * ((Math.floor(p / 4) + i * 5 + 2) % 4 < 2 ? 1 : 0.1)) }))) },
    glass: [O[0], O[1] + 1.5, O[2] + 4, 1], hole: [...HERO, 1, 0],
  };
}
export const lamps = (L) => {
  const a = new Float32Array(48), b = new Float32Array(36);
  L.slice(0, 12).forEach((l, i) => {
    a.set([...l.p, l.r], i * 4);
    b.set(l.c, i * 3);
  });
  return { uNL: Math.min(12, L.length), uLp: a, uLc: b };
};
export const roomCam = (p, t, nh = 0.3, nw = 0.4, o = {}) => ({ p: V.add(ROOM, p), t: V.add(ROOM, t), nh, nw, ...o });

const GX = 0.7, GY = 0.6;
export function rig(p, kind, o = {}) {
  const tvs = [], glows = [], s = [], amb = o.amb || (() => [0.02, 0.02, 0.02]);
  const put = (pos, R, i, c, r, sc = 1) => {
    const q = o.screen(i, c, r), M = xf(pos, R, sc);
    if (!q) return;
    tvInst(tvs, M, q.layer, q.bright ?? 1, q.bulge ?? 0, q.crop ?? FULLCROP, amb(q, i));
  };
  const jit = (i, a) => rot(noise(i * 3.1, 4) * a, 0, noise(i * 5.3, 6) * a * 0.4);
  const cols = o.cols ?? 9, rows = o.rows ?? 6;
  let i = 0;
  if (kind === "wall" || kind === "arc") {
    const Rr = 3.4;
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++, i++) {
        const x = (c - (cols - 1) / 2) * GX, y = 0.3 + r * GY;
        if (kind === "arc") {
          const a = x / Rr;
          put([Math.sin(a) * Rr, y, Rr - Math.cos(a) * Rr], jitAdd(-a, i, 0.03), i, c, r);
        } else put([x + noise(i, 1) * 0.012, y, noise(i, 2) * 0.05], jit(i, o.jit ?? 0.05), i, c, r);
      }
  } else if (kind === "hall") {
    for (const q of [-1, 1])
      for (let c = 0; c < cols; c++)
        for (let r = 0; r < rows; r++, i++) put([q * 1.75, 0.3 + r * GY, -c * GX], jitAdd(-q * (Math.PI / 2), i, 0.04), i, c * 2 + (q > 0 ? 1 : 0), r);
  } else if (kind === "field") {
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++, i++) put([(c - (cols - 1) / 2) * GX, 0.02 + (q01(i) * 0.16), -r * GY], rot(noise(i, 3) * 0.05, -Math.PI / 2 + 0.32, noise(i, 7) * 0.05), i, c, r);
  } else if (kind === "pile") {
    const P0 = [[0, 0, 0, 1.5], [-0.98, 0, 0.1, 1.2], [1, 0, 0.05, 1.25], [-0.42, 1, 0, 1.2], [0.5, 0.99, 0.04, 1.3], [0.04, 1.82, 0, 1.25], [-1.75, 0, 0.3, 1], [1.8, 0, 0.35, 1], [-1.15, 0.78, 0.12, 0.95], [1.3, 0.83, 0.12, 0.9], [-0.72, 1.78, 0.03, 0.8], [0.82, 1.83, 0.05, 0.85]];
    P0.forEach(([x, y, z, k], n) => put([x, y * 0.86 + 0.29 * k, z], rot(-x * 0.16 + noise(n, 3) * 0.1, 0, noise(n, 8) * 0.03), i++, n, 0, k));
  }
  return { tvs, glows, solids: s };
}
const q01 = (i) => rnd(i, 11);
const jitAdd = (a, i, k) => rot(a + noise(i * 3.1, 4) * k, 0, noise(i * 5.3, 6) * k * 0.4);

export const facInst = (o, x, y, z, ry, nx, ny, depth, seed, wx, wy = 0) => o.push(x, y, z, ry, (nx * CELL[0]) / 2, ny * CELL[1], (depth * CELL[0]) / 2, seed, wx, wy, 0, 0);
export const winClear = (w) => w.winB.fill(0);
export function winPut(w, x, y, c, a = 1) {
  if (x < 0 || y < 0 || x >= w.WX || y >= w.WY) return;
  const k = (y * w.WX + x) * 4;
  w.winB[k] = c & 1 ? 255 : 0;
  w.winB[k + 1] = c & 2 ? 255 : 0;
  w.winB[k + 2] = c & 4 ? 255 : 0;
  w.winB[k + 3] = Math.round(clamp(a) * 255);
}
const back = [];
for (let i = 0; i < 150; i++) {
  const a = lerp(-1.25, 1.25, rnd(i, 1)), d = lerp(260, 900, Math.sqrt(rnd(i, 2)));
  back.push([Math.sin(a) * d, -Math.cos(a) * d, Math.floor(lerp(4, 20, rnd(i, 3))), Math.floor(lerp(5, 34, rnd(i, 4) ** 2)), Math.floor(lerp(3, 9, rnd(i, 5))), rnd(i, 6) * 1.4 - 0.7, 1 + rnd(i, 7) * 60]);
}
export function estate(o = {}) {
  const f = [];
  facInst(f, 0, 0, 0, 0, TOWER.nx, TOWER.ny, 4, 0.25, 0);
  if (o.back !== false) for (const [x, z, nx, ny, dp, r, s] of back) facInst(f, x, 0, z - 60, r, nx, ny, dp, s, -1);
  return f;
}
export function street(o, p, x0, x1, z, n) {
  const L = [];
  for (let i = 0; i < n; i++) {
    const x = lerp(x0, x1, i / (n - 1)), y = 9;
    box(o.solids, [x, y / 2, z - 1.2], [0.07, y / 2, 0.07], 0.05, [0.05, 0.05, 0.05]);
    box(o.solids, [x, y, z - 0.4], [0.05, 0.04, 0.85], 0.03, [0.05, 0.05, 0.05]);
    box(o.solids, [x, y - 0.06, z + 0.3], [0.14, 0.04, 0.32], 0.03, [1.6, 0.72, 0.16], 6);
    glowPt(o.glows, [x, y - 0.08, z + 0.3], 2.6, [0.55, 0.23, 0.045], 6);
    L.push({ p: [x, y - 0.2, z + 0.3], r: 3.4, c: [3.4, 1.5, 0.34] });
  }
  return L;
}
export function kiosk(o, at, on = 1) {
  const red = [0.34, 0.012, 0.01], y = at[1], q = (x, yy, z, h, r, c, m) => box(o.solids, [at[0] + x, y + yy, at[2] + z], h, r, c, m);
  q(0, 0.09, 0, [0.48, 0.09, 0.48], 0.01, [0.12, 0.12, 0.12], 5);
  q(0, 1.12, 0, [0.42, 0.94, 0.42], 0.01, [on, on, on], 8);
  for (const a of [-1, 1]) for (const b of [-1, 1]) q(a * 0.415, 1.2, b * 0.415, [0.045, 1.05, 0.045], 0.012, red, 5);
  q(0, 2.2, 0, [0.47, 0.11, 0.47], 0.012, red, 5);
  for (const [x, z] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) q(x * 0.475, 2.2, z * 0.475, x ? [0.006, 0.05, 0.33] : [0.33, 0.05, 0.006], 0.004, [on, on, on], 9);
  q(0, 2.36, 0, [0.44, 0.07, 0.44], 0.065, red, 5);
  q(0, 2.43, 0, [0.34, 0.06, 0.34], 0.058, red, 5);
  if (on) glowPt(o.glows, [at[0], y + 1.3, at[2] + 0.5], 2.0, [0.07, 0.045, 0.02], 3);
}
const carpet = [];
for (let i = 0; i < 46; i++) {
  const a0 = lerp(-1.35, 1.35, rnd(i, 31)), d0 = lerp(170, 1500, rnd(i, 32) ** 1.3), dir = (rnd(i, 33) < 0.5 ? 0 : Math.PI / 2) + (rnd(i, 34) - 0.5) * 0.5, n = 6 + Math.floor(rnd(i, 35) * 12), x0 = Math.sin(a0) * d0, z0 = -Math.cos(a0) * d0, gap = 26 + d0 * 0.012;
  for (let k = 0; k < n; k++) carpet.push([x0 + Math.cos(dir) * k * gap, 8, z0 + Math.sin(dir) * k * gap, 1.6 + d0 * 0.0042, i % 7 === 0 ? 1 : 0]);
}
export const lightsFar = (o, a = 1, k = 1, dz = 0) => {
  for (const [x, y, z, r, w] of carpet) if (z + dz < -30 || Math.abs(x) > 120) glowPt(o, [x * k, y, z * k + dz], r * k, w ? [0.4 * a, 0.38 * a, 0.34 * a] : [0.62 * a, 0.27 * a, 0.055 * a], 6);
};
const cars = [];
for (let i = 0; i < 46; i++) {
  if (rnd(i, 41) < 0.22) continue;
  const row = i % 2, x = (Math.floor(i / 2) - 11) * 6.4 + (rnd(i, 42) - 0.5) * 0.6;
  if (row && Math.abs(x + 14) < 6) continue;
  cars.push([x, row ? 33 : 22, [[0.16, 0.02, 0.02], [0.03, 0.05, 0.14], [0.2, 0.2, 0.19], [0.05, 0.05, 0.05], [0.04, 0.1, 0.06]][Math.floor(rnd(i, 43) * 5)], row ? 1 : -1]);
}
let park = null;
const parkSolids = () => {
  if (park) return park;
  park = [];
  for (const [x, z, c, d] of cars) {
    box(park, [x, 0.62, z], [0.84, 0.34, 2.05], 0.16, c, 5);
    box(park, [x, 1.12, z + d * 0.25], [0.72, 0.28, 1.12], 0.2, V.mul(c, 0.5), 5);
    for (const q of [-1, 1]) {
      box(park, [x + q * 0.62, 0.7, z + 2.04], [0.14, 0.07, 0.03], 0.02, [0.22, 0.012, 0.008], 5);
      for (const e of [-1, 1]) box(park, [x + q * 0.72, 0.3, z + e * 1.25], [0.1, 0.3, 0.3], 0.1, [0.012, 0.012, 0.012]);
    }
  }
  for (let i = -72; i <= 72; i += 6) box(park, [i, 0.5, 13], [0.05, 0.5, 0.05], 0.03, [0.2, 0.2, 0.19]);
  box(park, [0, 0.95, 13], [74, 0.03, 0.03], 0.02, [0.2, 0.2, 0.19]);
  return park;
};
export const parkInto = (o) => {
  const q = parkSolids();
  for (let i = 0; i < q.length; i++) o.push(q[i]);
};
export const CITY = Array.from({ length: 11 }, (_, i) => {
  const a = (i - 5) * 0.105, R = 640;
  return { x: Math.sin(a) * R, z: R - Math.cos(a) * R, ry: -a, n: NUMBER[i], ny: 38 + Math.round(rnd(i, 21) * 8), wx: 60 + i * 15 };
});
export function city() {
  const f = [];
  CITY.forEach((t, i) => facInst(f, t.x, 0, t.z, t.ry, 14, t.ny, 5, i + 1, t.wx));
  for (const [x, z, nx, ny, dp, r, s] of back) facInst(f, x * 1.5, 0, z * 1.4 - 120, r, nx, Math.round(ny * 0.7), dp, s + 20, -1);
  for (let i = 0; i < 26; i++) facInst(f, lerp(-430, 430, i / 25) + noise(i, 3) * 6, 0, 58 + noise(i, 9) * 10 + ((i / 25 - 0.5) * 2) ** 2 * 60, noise(i, 5) * 0.2, 5 + Math.floor(rnd(i, 7) * 5), 1 + Math.floor(rnd(i, 8) * 3), 3, 90 + i, -1);
  return f;
}
export const winBlit = (w, x0, y0, nx, ny, S, cx, foot, size, flip = 1, map = (c) => c, a = 1) => raster((x, y, c) => winPut(w, x0 + x, y0 + ny - 1 - y, map(c), a), nx, ny, 1.286, S, cx, foot, size, flip);
