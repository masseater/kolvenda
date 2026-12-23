import * as T from "three";
import GL from "./glyphs.json";
import { typeMats, col, G } from "./ink.js";
// Builds extruded letters. chars: [{c, on}] on = step at which the letter arrives.
export function layout(chars, { size = 1, track = 0.02, space = 0.34, caps = true, widths } = {}) {
  let x = 0; const o = [];
  for (const q of chars) { const c = caps ? q.c.toUpperCase() : q.c; if (c === " ") { x += space * size; continue; } const g = GL[c]; if (!g) continue; o.push({ ...q, g, x }); x += (g.a / 1000 + track) * size; }
  return { o, w: x - track * size };
}
export function letters(chars, opt = {}) {
  const { size = 1, depth = 0.25, front = "#ffdc00", side = "#14110f", align = 0.5, stagger = 0, off = 1e9, mode = 0, rise = 3, drop = 6, sink = 0, flat = false, keep = 1 } = opt;
  const { o, w } = layout(chars, opt), s = size / 1000, P = [], N = [], C = [], M = [], V = [], O = [], I = [];
  const cf = col(front), cs = col(side), x0 = -w * align, zb = -depth;
  o.forEach((q, li) => {
    const g = q.g, fx = x0 + q.x, cx = fx + (g.a * s) / 2, on = q.on + stagger * li, id = 180 + (li % 40);
    const cF = q.front ? col(q.front) : cf;
    const put = (x, y, z, n, c, sd) => { P.push(x, y, z); N.push(...n); C.push(c.x * 255, c.y * 255, c.z * 255, keep * 255); M.push(0, id, sd, 0); V.push(cx, flat ? 0 : mode === 1 || mode === 3 ? size * 0.37 : 0, 0); O.push(on, q.off ?? off); return P.length / 3 - 1; };
    const n = g.p.length / 2, b = P.length / 3;
    for (let i = 0; i < n; i++) put(fx + g.p[i * 2] * s, g.p[i * 2 + 1] * s, 0, [0, 0, 1], cF, 0);
    for (const t of g.t) I.push(b + t);
    if (depth > 0) for (const [a, l] of g.r) for (let i = 0; i < l; i++) {
      const i0 = a + i, i1 = a + ((i + 1) % l), ax = fx + g.p[i0 * 2] * s, ay = g.p[i0 * 2 + 1] * s, bx = fx + g.p[i1 * 2] * s, by = g.p[i1 * 2 + 1] * s;
      const L = Math.hypot(bx - ax, by - ay) || 1, nn = [(by - ay) / L, -(bx - ax) / L, 0];
      const k = put(ax, ay, 0, nn, cs, 255); put(bx, by, 0, nn, cs, 255); put(bx, by, zb, nn, cs, 255); put(ax, ay, zb, nn, cs, 255); I.push(k, k + 2, k + 1, k, k + 3, k + 2);
    }
  });
  const ge = new T.BufferGeometry(); const A = (n, a, k, t, norm) => ge.setAttribute(n, new T.BufferAttribute(new t(a), k, norm));
  A("position", P, 3, Float32Array); A("normal", N, 3, Float32Array); A("aCol", C, 4, Uint8Array, true); A("aMat", M, 4, Uint8Array); A("aPiv", V, 3, Float32Array); A("aOn", O, 2, Float32Array); ge.setIndex(I);
  const u = { uNow: G.uStep, uRise: { value: new T.Vector4(mode, rise, drop, sink) } }, [m, d] = typeMats(u), mesh = new T.Mesh(ge, m);
  mesh.userData.depth = d; mesh.frustumCulled = false; mesh.width = w; mesh.userData.type = true;
  return mesh;
}
export const chars = (line) => { const o = []; line.s.forEach(([st, ln, k, t, head], i) => { if (head && i) o.push({ c: " ", on: st }); for (const c of t) o.push({ c, on: st }); }); return o; };
export const words = (line) => { const o = []; for (const [st, ln, k, t, head] of line.s) { if (head || !o.length) o.push({ on: st, end: st + ln, ch: [] }); const w = o[o.length - 1]; w.end = st + ln; for (const c of t) w.ch.push({ c, on: st }); } return o; };
export const plain = (t, on = -1e6) => [...t].map((c) => ({ c, on }));
