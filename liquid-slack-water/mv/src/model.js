import { rnd, sm, lerp, ground, on, path, dirAt, LEN } from "./core.js";
const tri = (o, a, b, c, m, e = [1, 1, 1]) => {
  const k = e.map((x) => (x ? 0 : 1));
  o.push(...a, 1, k[1], k[2], m, ...b, k[0], 1, k[2], m, ...c, k[0], k[1], 1, m);
};
const quad = (o, a, b, c, d, m) => {
  tri(o, a, b, c, m, [1, 0, 1]);
  tri(o, a, c, d, m, [1, 1, 0]);
};
const boat = () => {
  const o = [], bow = [1, 0, 0.5], st = [-1, 0, 0.5], kf = [0.46, 0, 0], kb = [-0.46, 0, 0], ap = [0, 0, 1.02], pf = [0.52, 0, 0.36], pb = [-0.52, 0, 0.36];
  for (const s of [1, -1]) {
    const m = [0, 0.38 * s, 0.38], i = [0, 0.12 * s, 0.3];
    tri(o, kf, bow, m, 5);
    tri(o, kb, kf, m, 5);
    tri(o, kb, m, st, 5);
    tri(o, bow, i, m, 0);
    tri(o, st, i, m, 0);
    tri(o, ap, pf, i, 1);
    tri(o, ap, i, pb, 1);
  }
  return o;
};
const bird = () => {
  const o = [];
  tri(o, [0.62, 0, 0.0], [0, 0.09, 0], [0, 0, 0.09], 0);
  tri(o, [0.62, 0, 0.0], [0, -0.09, 0], [0, 0, 0.09], 0);
  tri(o, [-0.62, 0.12, 0.02], [0, 0.09, 0], [0, 0, 0.09], 0);
  tri(o, [-0.62, -0.12, 0.02], [0, -0.09, 0], [0, 0, 0.09], 0);
  for (const s of [1, -1]) {
    const a = [0.22, 0.05 * s, 0.03], b = [-0.2, 0.05 * s, 0.03], c = [0.2, 0.45 * s, 0.03], d = [-0.12, 0.45 * s, 0.03], e = [-0.22, 1.15 * s, 0.03];
    quad(o, a, b, d, c, 10);
    tri(o, c, d, e, 10);
  }
  return o;
};
const box = (o, x0, x1, y0, y1, z0, z1, m, topM = m) => {
  const p = (x, y, z) => [x, y, z];
  quad(o, p(x0, y0, z0), p(x1, y0, z0), p(x1, y0, z1), p(x0, y0, z1), m);
  quad(o, p(x0, y1, z0), p(x1, y1, z0), p(x1, y1, z1), p(x0, y1, z1), m);
  quad(o, p(x0, y0, z0), p(x0, y1, z0), p(x0, y1, z1), p(x0, y0, z1), m);
  quad(o, p(x1, y0, z0), p(x1, y1, z0), p(x1, y1, z1), p(x1, y0, z1), m);
  quad(o, p(x0, y0, z1), p(x1, y0, z1), p(x1, y1, z1), p(x0, y1, z1), topM);
};
const house = () => {
  const o = [], e = 0.58, z = 0.62, h = 1.05;
  box(o, -0.5, 0.5, -0.5, 0.5, 0, z, 2, 0);
  tri(o, [-0.5, -0.5, z], [-0.5, 0.5, z], [-0.5, 0, h - 0.03], 0);
  tri(o, [0.5, -0.5, z], [0.5, 0.5, z], [0.5, 0, h - 0.03], 0);
  for (const s of [1, -1]) quad(o, [-e, e * s, z - 0.07], [e, e * s, z - 0.07], [e, 0, h], [-e, 0, h], 1);
  return o;
};
const prism = (o, n, r0, r1, z0, z1, m, cap = m) => {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.2832, b = ((i + 1) / n) * 6.2832, p = (r, t, z) => [r * Math.cos(t), r * Math.sin(t), z];
    quad(o, p(r0, a, z0), p(r0, b, z0), p(r1, b, z1), p(r1, a, z1), m);
    if (cap >= 0) tri(o, [0, 0, z1], p(r1, a, z1), p(r1, b, z1), cap, [0, 1, 0]);
  }
};
const tree = () => {
  const o = [];
  prism(o, 3, 0.05, 0.05, 0, 0.4, 0, -1);
  [[0.5, 0.28], [0.4, 0.5], [0.28, 0.72], [0.15, 0.94]].forEach(([r, z]) => prism(o, 7, r, r, z, z + 0.07, 1));
  return o;
};
const post = () => {
  const o = [];
  box(o, -0.024, 0.024, -0.024, 0.024, -1.2, 1, 0);
  for (const s of [1, -1]) quad(o, [0.034, -0.2 * s, 0.52], [0.034, -0.13 * s, 0.49], [0.034, 0.2 * s, 0.86], [0.034, 0.13 * s, 0.89], 1);
  for (const s of [1, -1]) quad(o, [-0.034, -0.2 * s, 0.52], [-0.034, -0.13 * s, 0.49], [-0.034, 0.2 * s, 0.86], [-0.034, 0.13 * s, 0.89], 1);
  return o;
};
const light = () => {
  const o = [];
  prism(o, 12, 0.34, 0.22, 0, 1.6, 4, -1);
  prism(o, 12, 0.32, 0.32, 1.6, 1.68, 1);
  prism(o, 8, 0.17, 0.17, 1.68, 1.95, 6, -1);
  prism(o, 12, 0.27, 0.0, 1.95, 2.2, 1, -1);
  return o;
};
const bridge = () => {
  const o = [], y = 0.42;
  for (const s of [1, -1]) quad(o, [-1.5, y * s, 0], [1.5, y * s, 0], [1.5, y * s, 0.86], [-1.5, y * s, 0.86], 3);
  quad(o, [-1.5, -y, 0.86], [1.5, -y, 0.86], [1.5, y, 0.86], [-1.5, y, 0.86], 0);
  for (const s of [1, -1]) box(o, -1.52, 1.52, s * y - 0.03, s * y + 0.03, 0.82, 0.98, 1);
  return o;
};
export const GEO = { boat: boat(), bird: bird(), house: house(), tree: tree(), post: post(), light: light(), bridge: bridge() };

const pick = (n, seed, f) => {
  const out = [];
  for (let i = 0; out.length < n && i < n * 60; i++) {
    const r = f((k) => rnd(i, seed + k), out);
    if (r) out.push(r);
  }
  return out;
};
const far = (out, x, y, d) => out.every((p) => Math.hypot(p.x - x, p.y - y) > d);
export const HOUSES = pick(74, 11, (r, out) => {
  const x = 79 + r(1) * 16.5, y = 23 + r(2) * 10.5, h = ground(x, y);
  if (h < 3.15 || h > 9.5 || !far(out, x, y, 0.52)) return null;
  const q = Math.abs(ground(x + 0.3, y) - h) + Math.abs(ground(x, y + 0.3) - h);
  if (q > 1.6) return null;
  return { x, y, h: Math.floor(h), a: -0.28 + (r(3) > 0.5 ? Math.PI / 2 : 0) + (r(4) - 0.5) * 0.25, s: 0.3 + 0.2 * r(5), t: 0.85 + 0.75 * r(6), c: Math.floor(r(7) * 4), w: r(8) };
});
export const TREES = pick(230, 41, (r, out) => {
  const x = 27 + r(1) * 68, y = 4 + r(2) * 40, h = ground(x, y);
  if (h < 4.1 || h > 11 || rnd(Math.floor(x / 3.4), Math.floor(y / 3.4)) < 0.52 || !far(out, x, y, 0.36) || HOUSES.some((p) => Math.hypot(p.x - x, p.y - y) < 0.6)) return null;
  return { x, y, h: Math.floor(h), a: r(3) * 6, s: 0.38 + 0.34 * r(4), t: 0.9 + 0.5 * r(5), c: Math.floor(r(6) * 2) };
});
export const POSTS = Array.from({ length: 64 }, (_, i) => {
  const s = 10 + i * 0.8, side = i & 1 ? 1 : -1, n = side * lerp(1.45, 2.3, sm(10, 40, s)), [x, y] = on(s, n), d = dirAt(s);
  return { x, y, a: Math.atan2(d[1], d[0]), side, s };
});
const tip = (() => {
  let best = [0, 0, -98];
  for (let x = 34.5; x < 39; x += 0.1) for (let y = 19.5; y < 24; y += 0.1) {
    const h = ground(x, y), m = Math.min(ground(x + 0.4, y), ground(x - 0.4, y), ground(x, y + 0.4), ground(x, y - 0.4)), v = m > 3.3 ? h - 1.1 * y : -99;
    if (v > best[2]) best = [x, y, v];
  }
  return { x: best[0], y: best[1], h: Math.floor(ground(best[0], best[1])) };
})();
export const TOWER = tip;
const bs = 9.3, bd = dirAt(bs), bp = path(bs);
export const BRIDGE = { x: bp[0], y: bp[1], a: Math.atan2(bd[1], bd[0]) + Math.PI / 2 };
export const MOORED = [[1.6, 1.35, 0.2], [3.0, -1.5, 2.9], [4.4, 1.25, 0.1], [5.7, -1.2, 3.2], [2.2, -1.2, 0.4], [7.0, 0.95, 3.0]].map(([s, n, a], i) => {
  const [x, y] = on(s, n), d = dirAt(s);
  return { x, y, a: Math.atan2(d[1], d[0]) + a, i };
});
export const HOME = LEN - 0.35;
