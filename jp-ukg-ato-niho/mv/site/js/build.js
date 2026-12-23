import { M4 } from "./gfx.js";
import { rnd } from "./core.js";
export const MATS = [], MI = {};
export const mat = (name, lit, shade, o = {}) => {
  MI[name] = MATS.length;
  MATS.push({ lit, shade, ...o });
};
let RID = 1;
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => {
  const l = Math.hypot(...a) || 1;
  return a.map((v) => v / l);
};
export class Geo {
  constructor() {
    this.v = [];
    this.i = [];
    this.n = 0;
    this.st = [M4.id()];
  }
  get m() {
    return this.st[this.st.length - 1];
  }
  push(...m) {
    this.st.push(M4.chain(this.m, ...m));
    return this;
  }
  pop() {
    this.st.pop();
    return this;
  }
  at(x, y, z, ry, f) {
    this.push(M4.t(x, y, z), M4.ry(ry || 0));
    f(this);
    return this.pop();
  }
  rid() {
    return RID++ % 64000;
  }
  vert(p, n, u, m, r) {
    const a = this.m;
    this.v.push(a[0] * p[0] + a[4] * p[1] + a[8] * p[2] + a[12], a[1] * p[0] + a[5] * p[1] + a[9] * p[2] + a[13], a[2] * p[0] + a[6] * p[1] + a[10] * p[2] + a[14]);
    this.v.push(a[0] * n[0] + a[4] * n[1] + a[8] * n[2], a[1] * n[0] + a[5] * n[1] + a[9] * n[2], a[2] * n[0] + a[6] * n[1] + a[10] * n[2]);
    this.v.push(u[0], u[1], MI[m], r);
    return this.n++;
  }
  quad(m, a, b, c, d, uv = [[0, 0], [1, 0], [1, 1], [0, 1]], r = this.rid()) {
    const n = norm(cross(sub(b, a), sub(d, a)));
    const k = [a, b, c, d].map((p, i) => this.vert(p, n, uv[i], m, r));
    this.i.push(k[0], k[1], k[2], k[0], k[2], k[3]);
    return this;
  }
  box(m, x, y, z, sx, sy, sz, o = {}) {
    const [a, b, c] = [sx / 2, sy / 2, sz / 2], q = (n) => (typeof m === "string" ? m : m[n] || m.d), r = o.one ? this.rid() : 0;
    const P = (i, j, k) => [x + i * a, y + j * b, z + k * c], R = () => (o.one ? r : this.rid());
    const f = o.skip || "";
    if (!f.includes("f")) this.quad(q("f"), P(-1, -1, 1), P(1, -1, 1), P(1, 1, 1), P(-1, 1, 1), [[0, 0], [sx, 0], [sx, sy], [0, sy]], R());
    if (!f.includes("b")) this.quad(q("b"), P(1, -1, -1), P(-1, -1, -1), P(-1, 1, -1), P(1, 1, -1), [[0, 0], [sx, 0], [sx, sy], [0, sy]], R());
    if (!f.includes("l")) this.quad(q("l"), P(-1, -1, -1), P(-1, -1, 1), P(-1, 1, 1), P(-1, 1, -1), [[0, 0], [sz, 0], [sz, sy], [0, sy]], R());
    if (!f.includes("r")) this.quad(q("r"), P(1, -1, 1), P(1, -1, -1), P(1, 1, -1), P(1, 1, 1), [[0, 0], [sz, 0], [sz, sy], [0, sy]], R());
    if (!f.includes("t")) this.quad(q("t"), P(-1, 1, 1), P(1, 1, 1), P(1, 1, -1), P(-1, 1, -1), [[0, 0], [sx, 0], [sx, sz], [0, sz]], R());
    if (!f.includes("u")) this.quad(q("u"), P(-1, -1, -1), P(1, -1, -1), P(1, -1, 1), P(-1, -1, 1), undefined, R());
    return this;
  }
  loft(m, rings, { closed = true, cap0 = true, cap1 = true, capM = m, uv = 1, r: given } = {}) {
    const r = given ?? this.rid();
    const N = rings[0].length, R = rings.length, base = [], cols = closed ? N + 1 : N;
    for (let j = 0; j < R; j++) {
      const row = [];
      for (let i = 0; i < cols; i++) {
        const p = rings[j][i % N], a = rings[j][closed ? (i + N - 1) % N : Math.max(0, i - 1)], b = rings[j][closed ? (i + 1) % N : Math.min(N - 1, i + 1)], c = rings[Math.max(0, j - 1)][i % N], d = rings[Math.min(R - 1, j + 1)][i % N];
        let n = norm(cross(sub(b, a), sub(d, c)));
        row.push(this.vert(p, n, [i / N, (j / (R - 1)) * uv], m, r));
      }
      base.push(row);
    }
    for (let j = 0; j < R - 1; j++) for (let i = 0; i < cols - 1; i++) this.i.push(base[j][i], base[j][i + 1], base[j + 1][i + 1], base[j][i], base[j + 1][i + 1], base[j + 1][i]);
    const cap = (ring, up) => {
      const c = ring.reduce((s, p) => [s[0] + p[0] / N, s[1] + p[1] / N, s[2] + p[2] / N], [0, 0, 0]);
      const nn = norm(cross(sub(ring[1], ring[0]), sub(ring[2 % N], ring[0]))).map((v) => v * up), q = given ?? this.rid(), k = this.vert(c, nn, [0.5, 0.5], capM, q), e = ring.map((p) => this.vert(p, nn, [0.5, 0.5], capM, q));
      for (let i = 0; i < N; i++) this.i.push(k, e[i], e[(i + 1) % N]);
    };
    if (cap0) cap(rings[0], -1);
    if (cap1) cap(rings[R - 1], 1);
    return this;
  }
  cyl(m, p0, p1, r0, r1 = r0, seg = 12, o = {}) {
    const d = norm(sub(p1, p0)), u = norm(cross(Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], d)), w = cross(d, u);
    const ring = (p, r) => [...Array(seg)].map((_, i) => {
      const a = (i / seg) * Math.PI * 2, c = Math.cos(a) * r, s = Math.sin(a) * r;
      return [p[0] + u[0] * c + w[0] * s, p[1] + u[1] * c + w[1] * s, p[2] + u[2] * c + w[2] * s];
    });
    return this.loft(m, [ring(p0, r0), ring(p1, r1)], o);
  }
  tube(m, pts, r, seg = 6, o = {}) {
    const rs = pts.map((p, i) => {
      const d = norm(sub(pts[Math.min(pts.length - 1, i + 1)], pts[Math.max(0, i - 1)])), u = norm(cross(Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], d)), w = cross(d, u), q = typeof r === "function" ? r(i / (pts.length - 1)) : r;
      return [...Array(seg)].map((_, k) => {
        const a = (k / seg) * Math.PI * 2, c = Math.cos(a) * q, s = Math.sin(a) * q;
        return [p[0] + u[0] * c + w[0] * s, p[1] + u[1] * c + w[1] * s, p[2] + u[2] * c + w[2] * s];
      });
    });
    return this.loft(m, rs, o);
  }
  poly(m, pts, z0, z1, o = {}) {
    const t = ear(pts), f = o.mf || m, r0 = this.rid(), r1 = this.rid();
    const face = (z, s, r) => {
      const k = pts.map((p) => this.vert([p[0], p[1], z], [0, 0, s], o.uv ? o.uv(p) : [p[0], p[1]], f, r));
      t.forEach((q) => this.i.push(k[q[0]], k[q[1]], k[q[2]]));
    };
    face(z1, 1, r1);
    if (z0 !== z1) {
      face(z0, -1, r0);
      const rs = this.rid();
      pts.forEach((p, i) => {
        const q = pts[(i + 1) % pts.length];
        this.quad(m, [p[0], p[1], z0], [q[0], q[1], z0], [q[0], q[1], z1], [p[0], p[1], z1], undefined, o.flatSide ? undefined : rs);
      });
    }
    return this;
  }
  ball(m, c, r, { sx = 1, sy = 1, sz = 1, nu = 14, nv = 9, bump = 0, seed = 0, rid } = {}) {
    const rs = [];
    for (let j = 0; j <= nv; j++) {
      const a = -Math.PI / 2 + (j / nv) * Math.PI, y = Math.sin(a), q = Math.max(0.001, Math.cos(a));
      rs.push([...Array(nu)].map((_, i) => {
        const b = (i / nu) * Math.PI * 2, k = r * (1 + bump * (rnd(i * 7 + j * 31, seed) - 0.5));
        return [c[0] + Math.sin(b) * q * k * sx, c[1] + y * k * sy, c[2] + Math.cos(b) * q * k * sz];
      }));
    }
    return this.loft(m, rs, { cap0: false, cap1: false, ...(rid ? { r: rid } : {}) });
  }
  done(G) {
    return G.mesh(this.v, this.i);
  }
}
function ear(p) {
  const n = p.length, area = p.reduce((s, a, i) => s + a[0] * p[(i + 1) % n][1] - p[(i + 1) % n][0] * a[1], 0), id = [...p.keys()];
  if (area < 0) id.reverse();
  const o = [], cr = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  let guard = 0;
  while (id.length > 3 && guard++ < 5000) {
    let ok = false;
    for (let i = 0; i < id.length; i++) {
      const a = id[(i + id.length - 1) % id.length], b = id[i], c = id[(i + 1) % id.length];
      if (cr(p[a], p[b], p[c]) <= 0) continue;
      if (id.some((q) => q !== a && q !== b && q !== c && cr(p[a], p[b], p[q]) >= 0 && cr(p[b], p[c], p[q]) >= 0 && cr(p[c], p[a], p[q]) >= 0)) continue;
      o.push([a, b, c]);
      id.splice(i, 1);
      ok = true;
      break;
    }
    if (!ok) break;
  }
  if (id.length === 3) o.push(id);
  return o;
}
