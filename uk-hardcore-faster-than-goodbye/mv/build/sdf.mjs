export const V = {
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  len: (a) => Math.hypot(a[0], a[1], a[2]),
  norm: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  mix: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t],
};
export const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
export const smax = (a, b, k) => -smin(-a, -b, k);
export const uni = (k, ...d) => d.reduce((a, b) => smin(a, b, k));
export const ell = (p, c, r) => {
  const x = p[0] - c[0], y = p[1] - c[1], z = p[2] - c[2];
  const k0 = Math.hypot(x / r[0], y / r[1], z / r[2]);
  if (k0 < 1e-6) return -Math.min(...r);
  const k1 = Math.hypot(x / (r[0] * r[0]), y / (r[1] * r[1]), z / (r[2] * r[2]));
  return (k0 * (k0 - 1)) / k1;
};
export const sph = (p, c, r) => Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]) - r;
export const cone = (p, a, b, ra, rb) => {
  const ba = V.sub(b, a), pa = V.sub(p, a);
  const h = Math.min(1, Math.max(0, V.dot(pa, ba) / V.dot(ba, ba)));
  return Math.hypot(pa[0] - ba[0] * h, pa[1] - ba[1] * h, pa[2] - ba[2] * h) - (ra + (rb - ra) * h);
};
export const box = (p, c, b, r) => {
  const q = [Math.abs(p[0] - c[0]) - b[0] + r, Math.abs(p[1] - c[1]) - b[1] + r, Math.abs(p[2] - c[2]) - b[2] + r];
  return Math.hypot(Math.max(q[0], 0), Math.max(q[1], 0), Math.max(q[2], 0)) + Math.min(Math.max(...q), 0) - r;
};
export const torus = (p, c, R, r, sy = 1, sz = 1) => {
  const x = p[0] - c[0], y = p[1] - c[1], z = (p[2] - c[2]) / sz;
  return Math.hypot(Math.hypot(x, z) - R, y / sy) * Math.min(1, sy) - r;
};
export function mesh(f, lo, hi, h) {
  const n = [0, 1, 2].map((i) => Math.ceil((hi[i] - lo[i]) / h) + 1);
  const [nx, ny, nz] = n, val = new Float32Array(nx * ny * nz);
  const at = (i, j, k) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) val[at(i, j, k)] = f([lo[0] + i * h, lo[1] + j * h, lo[2] + k * h]);
  const id = new Int32Array(nx * ny * nz).fill(-1), pos = [], tri = [];
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const c = [];
    let m = 0;
    for (let q = 0; q < 8; q++) { c[q] = val[at(i + (q & 1), j + ((q >> 1) & 1), k + (q >> 2))]; if (c[q] < 0) m++; }
    if (m === 0 || m === 8) continue;
    let s = [0, 0, 0], w = 0;
    for (const [a, b] of E) if (c[a] < 0 !== c[b] < 0) {
      const t = c[a] / (c[a] - c[b]);
      for (let d = 0; d < 3; d++) { const x = (a >> d) & 1, y = (b >> d) & 1; s[d] += x + (y - x) * t; }
      w++;
    }
    let p = [lo[0] + (i + s[0] / w) * h, lo[1] + (j + s[1] / w) * h, lo[2] + (k + s[2] / w) * h];
    for (let it = 0; it < 2; it++) { const g = grad(f, p, h * 0.3), d = f(p); p = V.sub(p, V.mul(g, Math.max(-h * .5, Math.min(h * .5, d)))); }
    id[at(i, j, k)] = pos.length;
    pos.push(p);
  }
  const quad = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; flip ? tri.push(a, c, b, a, d, c) : tri.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const v = val[at(i, j, k)] < 0;
    if (v !== val[at(i + 1, j, k)] < 0) quad(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j, k)], id[at(i, j - 1, k)], !v);
    if (v !== val[at(i, j + 1, k)] < 0) quad(id[at(i - 1, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], id[at(i, j, k - 1)], !v);
    if (v !== val[at(i, j, k + 1)] < 0) quad(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i, j, k)], id[at(i - 1, j, k)], !v);
  }
  return { pos, nor: pos.map((p) => grad(f, p, h * 0.6)), tri };
}
export const grad = (f, p, e) => V.norm([f([p[0] + e, p[1], p[2]]) - f([p[0] - e, p[1], p[2]]), f([p[0], p[1] + e, p[2]]) - f([p[0], p[1] - e, p[2]]), f([p[0], p[1], p[2] + e]) - f([p[0], p[1], p[2] - e])]);
export function loft(path, width, thick, side, seg = 10, ring = 8, flat = 1) {
  const pos = [], nor = [], tri = [], us = [];
  const P = (u) => path(u);
  for (let i = 0; i <= seg; i++) {
    const u = i / seg, p = P(u), a = P(Math.max(0, u - 0.02)), b = P(Math.min(1, u + 0.02));
    const t = V.norm(V.sub(b, a)), s0 = side(u, p, t), s = V.norm(V.sub(s0, V.mul(t, V.dot(s0, t)))), n = V.cross(t, s);
    const w = width(u), h = thick(u);
    for (let j = 0; j < ring; j++) {
      const an = (j / ring) * Math.PI * 2, c = Math.cos(an), q = Math.sin(an);
      const cx = Math.sign(c) * Math.pow(Math.abs(c), flat), qx = Math.sign(q) * Math.pow(Math.abs(q), flat);
      pos.push(V.add(p, V.add(V.mul(s, cx * w), V.mul(n, qx * h))));
      nor.push(V.norm(V.add(V.mul(s, c / Math.max(w, 1e-3)), V.mul(n, q / Math.max(h, 1e-3)))));
      us.push(u);
    }
  }
  for (let i = 0; i < seg; i++) for (let j = 0; j < ring; j++) {
    const a = i * ring + j, b = i * ring + ((j + 1) % ring), c = a + ring, d = b + ring;
    tri.push(a, c, b, b, c, d);
  }
  for (const [o, f] of [[0, 1], [seg * ring, 0]]) for (let j = 1; j < ring - 1; j++) f ? tri.push(o, o + j, o + j + 1) : tri.push(o, o + j + 1, o + j);
  const c = V.norm(V.sub(P(0.02), P(0)));
  const g = V.sub(pos[1], pos[0]), k = V.sub(pos[ring], pos[0]);
  if (V.dot(V.cross(k, g), nor[0]) < 0) for (let i = 0; i < tri.length; i += 3) [tri[i + 1], tri[i + 2]] = [tri[i + 2], tri[i + 1]];
  return { pos, nor, tri, us };
}
