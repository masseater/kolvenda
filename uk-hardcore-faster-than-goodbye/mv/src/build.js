import * as T from "three";
import { townMat, townDepth } from "./ink.js";
export const rng = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const M = { plain: 0, brick: 1, road: 2, slab: 3, slate: 5, glass: 6, wood: 7, sea: 8, sand: 9, stripe: 10, grass: 11, lamp: 12, glow: 14, hazard: 15, check: 16 };
export class Build {
  constructor() { this.P = []; this.N = []; this.C = []; this.MA = []; this.V = []; this.I = []; this.n = 0; this.pv = [0, -100, 0]; this.r = 0; this.k = 0; this.fx = (p) => p; this.flip = false; this.keep = 0; }
  piv(x, y, z, r = Math.random()) { this.pv = [x, y, z]; this.r = r * 255; return this; }
  still() { this.pv = [0, -100, 0]; this.r = 0; return this; }
  id() { this.k = (this.k + 1) % 90; return this.k + 1; }
  poly(pts, c, m = 0, id = this.id(), rnd) {
    const q = pts.map(this.fx); if (this.flip) q.reverse();
    let nx = 0, ny = 0, nz = 0; for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length]; nx += (a[1] - b[1]) * (a[2] + b[2]); ny += (a[2] - b[2]) * (a[0] + b[0]); nz += (a[0] - b[0]) * (a[1] + b[1]); }
    const l = Math.hypot(nx, ny, nz) || 1, h = typeof c === "string" ? parseInt(c.slice(1), 16) : c, pv = this.fx(this.pv);
    if (this.pv[1] < -50) pv[1] = -100;
    for (const p of q) { this.P.push(...p); this.N.push(nx / l, ny / l, nz / l); this.C.push(h >> 16, (h >> 8) & 255, h & 255, this.keep * 255); this.MA.push(m, id, rnd !== undefined ? rnd * 255 : this.r, 0); this.V.push(...pv); }
    for (let i = 1; i < q.length - 1; i++) this.I.push(this.n, this.n + i, this.n + i + 1);
    this.n += q.length; return id;
  }
  box(x0, y0, z0, x1, y1, z1, c, m = 0, o = {}) {
    const id = o.id || this.id(), t = o.top || c, s = o.skip || "", r = o.rnd;
    if (!s.includes("x")) this.poly([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], c, m, id, r);
    if (!s.includes("X")) this.poly([[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], c, m, id, r);
    if (!s.includes("z")) this.poly([[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], c, m, id, r);
    if (!s.includes("Z")) this.poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], c, m, id, r);
    if (!s.includes("Y")) this.poly([[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], t, m, id, r);
    if (!s.includes("y")) this.poly([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], c, m, id, r);
    return id;
  }
  // side view polygon in (a,b) extruded along the third axis
  slab(pts, axis, a0, a1, c, m = 0, id = this.id()) {
    const f = axis === "x" ? (p, d) => [d, p[1], p[0]] : axis === "z" ? (p, d) => [p[0], p[1], d] : (p, d) => [p[0], d, p[1]];
    let ar = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; ar += p[0] * q[1] - q[0] * p[1]; });
    const ps = ar > 0 ? pts : [...pts].reverse(), front = axis === "z";
    const A = ps.map((p) => f(p, a1)), B = ps.map((p) => f(p, a0));
    if (front) { this.poly(A, c, m, id); this.poly([...B].reverse(), c, m, id); for (let i = 0; i < ps.length; i++) { const j = (i + 1) % ps.length; this.poly([B[i], B[j], A[j], A[i]], c, m, id); } }
    else { this.poly([...A].reverse(), c, m, id); this.poly(B, c, m, id); for (let i = 0; i < ps.length; i++) { const j = (i + 1) % ps.length; this.poly([A[i], A[j], B[j], B[i]], c, m, id); } }
    return id;
  }
  smooth(rings, c, m = 0, id = this.id(), caps = true) {
    const h = typeof c === "string" ? parseInt(c.slice(1), 16) : c, R = rings.map((r) => r.map(this.fx)), w = R[0].length, s0 = this.n, pv = this.fx(this.pv); if (this.pv[1] < -50) pv[1] = -100;
    const cen = R.map((r) => r.reduce((a, p) => [a[0] + p[0] / w, a[1] + p[1] / w, a[2] + p[2] / w], [0, 0, 0]));
    R.forEach((r, i) => r.forEach((p, j) => { const a = r[(j + 1) % w], b = r[(j + w - 1) % w], u = R[Math.min(R.length - 1, i + 1)][j], d = R[Math.max(0, i - 1)][j]; const e = [a[0] - b[0], a[1] - b[1], a[2] - b[2]], f = [u[0] - d[0], u[1] - d[1], u[2] - d[2]]; let n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]; const o = [p[0] - cen[i][0], p[1] - cen[i][1], p[2] - cen[i][2]]; let l = Math.hypot(...n) || 1; if (n[0] * o[0] + n[1] * o[1] + n[2] * o[2] < 0) l = -l; this.P.push(...p); this.N.push(n[0] / l, n[1] / l, n[2] / l); this.C.push(h >> 16, (h >> 8) & 255, h & 255, this.keep * 255); this.MA.push(m, id, this.r, 0); this.V.push(...pv); }));
    this.n += R.length * w;
    const p0 = s0, chk = (a, b, d) => { const g = (i) => this.P.slice(i * 3, i * 3 + 3), A = g(a), B = g(b), D = g(d), n = this.N.slice(a * 3, a * 3 + 3), e = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], f = [D[0] - A[0], D[1] - A[1], D[2] - A[2]]; return (e[1] * f[2] - e[2] * f[1]) * n[0] + (e[2] * f[0] - e[0] * f[2]) * n[1] + (e[0] * f[1] - e[1] * f[0]) * n[2]; };
    for (let i = 0; i < R.length - 1; i++) for (let j = 0; j < w; j++) { const a = p0 + i * w + j, b = p0 + i * w + ((j + 1) % w), d = a + w, e = b + w; for (const t of [[a, b, e], [a, e, d]]) chk(...t) >= 0 ? this.I.push(...t) : this.I.push(t[0], t[2], t[1]); }
    if (caps) for (const k of [0, R.length - 1]) { const save = [this.fx, this.flip]; this.fx = (q) => q; this.flip = false; const r = R[k], o = R[k ? k - 1 : 1][0], q0 = r[0], q1 = r[1], q2 = r[2]; const n = [(q1[1] - q0[1]) * (q2[2] - q0[2]) - (q1[2] - q0[2]) * (q2[1] - q0[1]), (q1[2] - q0[2]) * (q2[0] - q0[0]) - (q1[0] - q0[0]) * (q2[2] - q0[2]), (q1[0] - q0[0]) * (q2[1] - q0[1]) - (q1[1] - q0[1]) * (q2[0] - q0[0])]; const s = n[0] * (q0[0] - o[0]) + n[1] * (q0[1] - o[1]) + n[2] * (q0[2] - o[2]); const pp = this.pv; if (pp[1] > -50) this.pv = pv; this.poly(s >= 0 ? r : [...r].reverse(), c, m, id); this.pv = pp; [this.fx, this.flip] = save; }
    return id;
  }
  tube(path, rad, c, m = 0, w = 8, id) {
    const R = path.map((p, i) => { const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)], r = typeof rad === "number" ? rad : rad[i]; let t = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; const l = Math.hypot(...t) || 1; t = t.map((x) => x / l); const u = Math.abs(t[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]; let s = [t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]]; const q = Math.hypot(...s); s = s.map((x) => x / q); const n = [s[1] * t[2] - s[2] * t[1], s[2] * t[0] - s[0] * t[2], s[0] * t[1] - s[1] * t[0]]; return Array.from({ length: w }, (_, j) => { const an = (j / w) * Math.PI * 2, x = Math.cos(an) * r, y = Math.sin(an) * r; return [p[0] + s[0] * x + n[0] * y, p[1] + s[1] * x + n[1] * y, p[2] + s[2] * x + n[2] * y]; }); });
    return this.smooth(R, c, m, id);
  }
  ball(x, y, z, r, c, m = 0, n = 10, sy = 1) { return this.smooth(Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * Math.PI, q = Math.max(0.02, Math.sin(a)) * r; return Array.from({ length: n * 2 }, (_, j) => { const b = (j / n) * Math.PI; return [x + Math.cos(b) * q, y - Math.cos(a) * r * sy, z + Math.sin(b) * q]; }); }), c, m, undefined, false); }
  geo() {
    const g = new T.BufferGeometry(), A = (n, a, k, t, norm) => g.setAttribute(n, new T.BufferAttribute(new t(a), k, norm));
    A("position", this.P, 3, Float32Array); A("normal", this.N, 3, Float32Array); A("aCol", this.C, 4, Uint8Array, true); A("aMat", this.MA, 4, Uint8Array); A("aPiv", this.V, 3, Float32Array); g.setIndex(this.I.length && this.n > 65535 ? new T.BufferAttribute(new Uint32Array(this.I), 1) : new T.BufferAttribute(new Uint16Array(this.I), 1)); g.computeBoundingSphere(); g.boundingSphere.radius += 6; return g;
  }
  mesh(cast = true) { return inst(this.geo(), cast); }
}
export const inst = (g, cast = true) => { const m = new T.Mesh(g, townMat); if (cast) m.userData.depth = townDepth; return m; };
