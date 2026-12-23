import { Geo } from "./build.js";
import { M4 } from "./gfx.js";
import { rnd, TAU, lerp } from "./core.js";

const ring = (y, rx, rz, o = {}) => {
  const n = o.n || 24, a = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * TAU, k = 1 + (o.fold ? o.fold * Math.sin(t * (o.k || 7) + (o.p || 0)) * (0.6 + 0.4 * Math.sin(t * 3 + 1)) : 0);
    a.push([(o.cx || 0) + Math.sin(t) * rx * k, y, (o.cz || 0) + Math.cos(t) * rz * k]);
  }
  return a;
};
const arc = (r, a, b) => r.slice(a, b + 1);
function legMesh(G, m, r, h, fold) {
  const g = new Geo();
  g.loft(m, [ring(-h, r[2], r[2] * 1.1, { n: 14 }), ring(-h * 0.86, r[2] * 1.05, r[2] * 1.12, { n: 14, fold, k: 5 }), ring(-h * 0.5, r[1], r[1] * 1.06, { n: 14, fold: fold * 0.6, k: 4, p: 1 }), ring(-h * 0.2, r[0], r[0], { n: 14 }), ring(0.03, r[0] * 1.05, r[0] * 1.05, { n: 14 })], { r: 60001 });
  return g.done(G);
}
function shoe(G, up, sole, L, w, h) {
  const g = new Geo(), S = [[-0.30, 0.40, 0.9], [-0.27, 0.72, 1.0], [-0.12, 0.80, 1.0], [0.05, 0.82, 0.82], [0.25, 0.98, 0.62], [0.42, 1.0, 0.50], [0.58, 0.88, 0.42], [0.67, 0.55, 0.30]];
  const sec = (z, kw, y0, y1) => {
    const a = [], hw = (w / 2) * kw;
    for (let i = 0; i < 12; i++) {
      const t = (i / 12) * TAU, c = Math.cos(t), s = Math.sin(t);
      a.push([Math.sign(c) * Math.abs(c) ** 0.7 * hw, y0 + ((y1 - y0) * (1 + Math.sign(s) * Math.abs(s) ** 0.75)) / 2, z * L]);
    }
    return a.reverse();
  };
  g.loft(up, S.map(([z, k, t]) => sec(z, k * 0.94, 0.022, h * t)));
  g.loft(sole, S.map(([z, k]) => sec(z, k * 1.08, 0, 0.034)));
  if (sole === "sole") {
    for (let i = 0; i < 4; i++) g.box("metal", 0, h * (0.86 - i * 0.085), L * (0.10 + i * 0.075), w * 0.42, 0.007, 0.016, { one: true });
    g.box("blk", 0, h * 0.60, -L * 0.285, w * 0.32, h * 0.44, 0.012, { one: true });
  }
  return g.done(G);
}
function hand(G, grip, k = 1) {
  const g = new Geo();
  g.cyl("skin", [0, 0.03 * k, 0], [0, -0.03 * k, 0], 0.024 * k, 0.026 * k, 12, { r: 60030 });
  if (grip) {
    g.ball("skin", [0.004 * k, -0.045 * k, 0], 0.036 * k, { sy: 1.05, sx: 0.8, nu: 14, nv: 9, rid: 60030 });
    for (let i = 0; i < 4; i++) {
      const y = (-0.024 - i * 0.0185) * k;
      g.tube("skin", [[0.018 * k, y, -0.026 * k], [0.034 * k, y, -0.006 * k], [0.030 * k, y - 0.001, 0.020 * k], [0.006 * k, y, 0.036 * k], [-0.018 * k, y, 0.026 * k]], 0.0098 * k, 8);
    }
    g.tube("skin", [[-0.016 * k, -0.018 * k, 0.012 * k], [-0.006 * k, -0.006 * k, 0.036 * k], [0.016 * k, -0.018 * k, 0.040 * k]], 0.0105 * k, 8);
  } else {
    g.loft("skin", [ring(-0.022 * k, 0.017 * k, 0.027 * k, { n: 14 }), ring(-0.045 * k, 0.017 * k, 0.037 * k, { n: 14 }), ring(-0.082 * k, 0.014 * k, 0.041 * k, { n: 14 }), ring(-0.100 * k, 0.010 * k, 0.038 * k, { n: 14 })], { r: 60030 });
    [[0.029, 0.066, 0.05], [0.010, 0.076, 0.02], [-0.010, 0.072, -0.01], [-0.029, 0.056, -0.05]].forEach(([z, l, s], i) => g.tube("skin", [[0, -0.090 * k, z * k], [0.004 * k, (-0.095 - l * 0.5) * k, (z + s * 0.10) * k], [0.013 * k, (-0.095 - l * 0.92) * k, (z + s * 0.16) * k], [0.015 * k, (-0.095 - l) * k, (z + s * 0.17) * k]], (t) => (t > 0.95 ? 0.004 : 0.0092 - 0.0015 * t) * k, 8, { r: 60031 + (i % 2) }));
    g.tube("skin", [[0, -0.040 * k, 0.026 * k], [0.006 * k, -0.066 * k, 0.050 * k], [0.012 * k, -0.092 * k, 0.062 * k], [0.013 * k, -0.103 * k, 0.065 * k]], (t) => (t > 0.95 ? 0.005 : 0.0112 - 0.002 * t) * k, 8, { r: 60030 });
  }
  return g.done(G);
}
function boy(G) {
  const T = new Geo();
  const rs = [ring(0.80, 0.205, 0.145, { fold: 0.045, k: 6 }), ring(0.86, 0.225, 0.160, { fold: 0.05, k: 6, p: 0.4 }), ring(1.0, 0.222, 0.150, { fold: 0.06, k: 5, p: 1 }), ring(1.18, 0.226, 0.146, { fold: 0.04, k: 5, p: 2 }), ring(1.34, 0.232, 0.135, { fold: 0.02 }), ring(1.42, 0.200, 0.115), ring(1.47, 0.115, 0.090), ring(1.52, 0.062, 0.062)];
  T.loft("jacket", rs.map((r) => arc(r, 0, 12)), { closed: false, cap0: false, cap1: false, r: 60020 });
  T.loft("jacket", rs.map((r) => [...arc(r, 12, 23), r[0]]), { closed: false, cap0: false, cap1: false, r: 60021 });
  T.box("steel", 0, 1.10, 0.156, 0.016, 0.52, 0.010, { one: true });
  for (const q of [-1, 1]) {
    T.tube("sole", [[q * 0.045, 1.44, 0.086], [q * 0.052, 1.36, 0.140], [q * 0.050, 1.26, 0.150], [q * 0.054, 1.17, 0.156]], 0.0055, 6);
    T.box("jacket", q * 0.125, 0.98, 0.142, 0.012, 0.15, 0.010, { one: true });
  }
  T.loft("pants", [ring(0.76, 0.170, 0.125), ring(0.90, 0.175, 0.13)], {});
  T.cyl("skin", [0, 1.46, 0.0], [0, 1.58, 0.012], 0.052, 0.052, 12);
  const h = [];
  for (let j = 0; j < 7; j++) {
    const a = (j / 6) * Math.PI;
    h.push([...Array(20)].map((_, i) => {
      const t = (i / 20) * TAU, bk = 0.5 - 0.5 * Math.cos(t);
      return [Math.sin(t) * (0.112 + 0.045 * Math.sin(a)), 1.455 + 0.045 * Math.cos(a) * -1 + 0.02 * bk - 0.055 * bk * (j > 3 ? 0 : 1), Math.cos(t) * (0.088 + 0.045 * Math.sin(a)) - 0.032 * bk];
    }));
  }
  T.loft("hood", h, { cap0: false, cap1: false });
  T.loft("hood", [ring(1.30, 0.02, 0.012, { cz: -0.150 }), ring(1.35, 0.080, 0.036, { cz: -0.148 }), ring(1.42, 0.115, 0.060, { cz: -0.118 }), ring(1.485, 0.105, 0.052, { cz: -0.085 })], {});
  const H = new Geo();
  H.loft("skin", [ring(-0.095, 0.030, 0.036, { cz: 0.028 }), ring(-0.075, 0.052, 0.060, { cz: 0.018 }), ring(-0.03, 0.072, 0.084, { cz: 0.008 }), ring(0.03, 0.080, 0.095), ring(0.08, 0.074, 0.090), ring(0.115, 0.04, 0.05)]);
  for (const s of [-1, 1]) H.ball("skin", [s * 0.082, -0.005, -0.008], 0.022, { sx: 0.5, sy: 1.25, nu: 8, nv: 6 });
  const C = [[-0.030, 0.082, 0.070, -0.034], [0.000, 0.086, 0.080, -0.028], [0.035, 0.089, 0.094, -0.014], [0.070, 0.088, 0.103, -0.004], [0.100, 0.080, 0.097, -0.004], [0.124, 0.062, 0.076, -0.008], [0.140, 0.036, 0.044, -0.012], [0.146, 0.010, 0.012, -0.014]];
  H.loft("hair", C.map(([y, x, z, c]) => ring(y, x, z, { cz: c, n: 36, fold: 0.012, k: 11 })), { r: 60040 });
  const skull = (y) => {
    let k = 0;
    while (k < C.length - 2 && y > C[k + 1][0]) k++;
    const u = (y - C[k][0]) / (C[k + 1][0] - C[k][0]);
    return [1, 2, 3].map((i) => C[k][i] + (C[k + 1][i] - C[k][i]) * Math.max(0, Math.min(1, u)));
  };
  const lock = (a0, a1, y0, y1, w, out) => {
    const rs = [];
    for (let j = 0; j <= 7; j++) {
      const u = j / 7, a = lerp(a0, a1, u * u), y = lerp(y0, y1, u), [sx, sz, sc] = skull(y), k = y < -0.03 ? 1 + (y + 0.03) * 3.4 : 1, o = 0.002 + out * Math.sin(u * 2.6), W = w * (u < 0.55 ? 0.72 + 0.5 * u : (1 - u) * 2.2 + 0.02), th = 0.008 * (1 - u * 0.75);
      rs.push([...Array(8)].map((_, i) => {
        const q = (i / 8) * TAU, aa = a + (Math.cos(q) * W) / 0.09, rr = o + Math.sin(q) * th;
        return [Math.sin(aa) * (sx * k + rr), y, sc + Math.cos(aa) * (sz * k + rr)];
      }));
    }
    H.loft("hair", rs, { r: 60040 });
  };
  for (let i = 0; i < 26; i++) {
    const v = i / 25, a = Math.PI * (0.46 + 1.08 * v), m = Math.abs(v - 0.5) * 2, q = rnd(i, 4);
    lock(a + (q - 0.5) * 0.2, a + (rnd(i, 6) - 0.5) * 0.34, 0.06 + 0.03 * q, -0.082 + 0.040 * m * m - 0.022 * rnd(i, 8), 0.017 + 0.006 * rnd(i, 9), 0.004 + 0.007 * rnd(i, 10));
  }
  for (let i = 0; i < 16; i++) {
    const v = i / 15, a = Math.PI * (0.5 + v) + (rnd(i, 14) - 0.5) * 0.3;
    lock(a, a + (rnd(i, 15) - 0.5) * 0.5, 0.115 + 0.012 * rnd(i, 16), 0.0 + 0.03 * rnd(i, 17), 0.020, 0.007 + 0.007 * rnd(i, 18));
  }
  for (let i = 0; i < 9; i++) {
    const a = -1.25 + (i / 8) * 2.5;
    lock(a * 0.8 - 0.1, a + 0.22 * (rnd(i, 24) - 0.2), 0.126, 0.040 - 0.018 * rnd(i, 23) - (Math.abs(a) > 1 ? 0.045 : 0), 0.020, 0.008 + 0.006 * rnd(i, 25));
  }
  const arm = (hand) => {
    const g = new Geo();
    g.tube("jacket", [[0, 0.052, 0], [0, 0.044, 0], [0.002, 0.02, 0], [0.004, -0.03, 0], [0.004, -0.12, 0], [0, -0.27, 0]], (t) => [0.012, 0.036, 0.060, 0.067, 0.062, 0.054][Math.round(t * 5)], 14, { r: 60002 });
    return g.done(G);
  };
  const fore = () => {
    const g = new Geo();
    g.tube("jacket", [[0, 0.02, 0], [0, -0.12, 0.0], [0, -0.225, 0.0]], (t) => 0.054 - 0.010 * t, 12, { r: 60002 });
    return g.done(G);
  };
  return { torso: T.done(G), head: H.done(G), arm: arm(), fore: fore(), thigh: legMesh(G, "pants", [0.092, 0.080, 0.076], 0.40, 0.02), shin: legMesh(G, "pants", [0.078, 0.076, 0.082], 0.42, 0.06), hand: [hand(G, 0), hand(G, 1)], hl: 0.225, ab: 0.03, shoe: shoe(G, "shoeB", "sole", 0.285, 0.105, 0.115), hip: 0.86, hx: 0.092, sh: [0.222, 1.372], neck: 1.60, tl: 0.40, sl: 0.40, al: 0.27 };
}
function girl(G) {
  const T = new Geo(), sc = 1;
  const rs = [ring(0.42, 0.262, 0.222, { fold: 0.075, k: 7 }), ring(0.50, 0.252, 0.212, { fold: 0.07, k: 7, p: 0.1 }), ring(0.74, 0.205, 0.168, { fold: 0.05, k: 7, p: 0.3 }), ring(0.92, 0.172, 0.138, { fold: 0.02, k: 5 }), ring(1.0, 0.160, 0.124), ring(1.12, 0.168, 0.124, { fold: 0.02 }), ring(1.22, 0.178, 0.118), ring(1.29, 0.172, 0.104), ring(1.34, 0.110, 0.082), ring(1.38, 0.055, 0.055)];
  T.loft("coat", rs.map((r) => arc(r, 1, 12)), { closed: false, cap0: false, cap1: false, r: 60022 });
  T.loft("coat", rs.map((r) => [...arc(r, 12, 23), r[0], r[1]]), { closed: false, cap0: false, cap1: false, r: 60023 });
  T.loft("dark", [ring(0.44, 0.205, 0.165), ring(0.47, 0.19, 0.155)], {});
  T.loft("coat", [ring(0.965, 0.172, 0.136), ring(1.005, 0.170, 0.134)], { cap0: false, cap1: false });
  T.box("dark", 0.03, 0.985, 0.132, 0.05, 0.045, 0.02, { one: true });
  for (let i = 0; i < 4; i++) T.cyl("blk", [0.055, 1.22 - i * 0.105 - (i > 1 ? 0.05 : 0), 0.112], [0.055, 1.22 - i * 0.105 - (i > 1 ? 0.05 : 0), 0.13 + (i > 2 ? 0.02 : 0)], 0.011, 0.011, 8);
  T.cyl("skin", [0, 1.34, 0], [0, 1.45, 0.012], 0.044, 0.044, 12);
  const h = [];
  for (let j = 0; j < 7; j++) {
    const a = (j / 6) * Math.PI;
    h.push(ring(1.345 + 0.055 * (j / 6) * 1.2, 0.072 + 0.040 * Math.sin(a), 0.066 + 0.038 * Math.sin(a), { fold: 0.05, k: 5, p: j * 0.5, cz: 0.006 }));
  }
  T.loft("scarf", h, { cap0: false, cap1: false });
  T.loft("scarf", [ring(1.06, 0.040, 0.012, { cx: -0.055, cz: 0.140, n: 10 }), ring(1.20, 0.040, 0.016, { cx: -0.05, cz: 0.132, n: 10 }), ring(1.35, 0.034, 0.020, { cx: -0.03, cz: 0.095, n: 10 })], {});
  T.tube("bag", [[-0.055, 1.215, 0.120], [0.0, 1.16, 0.135], [0.165, 0.90, 0.16], [0.20, 0.84, 0.11]], 0.011, 6);
  T.box("bag", 0.245, 0.74, 0.03, 0.085, 0.22, 0.30, { one: false });
  const H = new Geo();
  H.loft("skin", [ring(-0.098, 0.020, 0.024, { cz: 0.030 }), ring(-0.082, 0.042, 0.050, { cz: 0.022 }), ring(-0.04, 0.066, 0.078, { cz: 0.012 }), ring(0.02, 0.076, 0.090), ring(0.07, 0.072, 0.086), ring(0.11, 0.04, 0.05)]);
  const hr = (y, rx, rz, cz, p, f = 0.03) => ring(y, rx, rz, { cz, fold: f, k: 8, p, n: 28 });
  const shell = [hr(-0.135, 0.092, 0.078, -0.022, 0, 0.04), hr(-0.10, 0.104, 0.088, -0.024, 0.4), hr(-0.04, 0.104, 0.094, -0.022, 0.8), hr(0.03, 0.098, 0.100, -0.012, 1.2), hr(0.085, 0.094, 0.102, -0.004, 1.6), hr(0.122, 0.074, 0.084, -0.006, 2), hr(0.146, 0.036, 0.042, -0.010, 2.4)];
  H.loft("hair", shell.slice(0, 5).map((r) => arc(r, 5, 23)), { closed: false, cap0: false, cap1: false });
  H.loft("hair", shell.slice(4), {});
  const bang = [[0.122, 0.074, 0.084, -0.006], [0.100, 0.088, 0.098, -0.002], [0.075, 0.089, 0.103, 0.002], [0.050, 0.087, 0.104, 0.003], [0.034, 0.084, 0.102, 0.003]];
  for (const d of [0, -0.007]) H.loft("hair", bang.map(([y, x, z, cz]) => [...Array(25)].map((_, i) => {
    const q = -1.18 + (2.36 * i) / 24;
    return [Math.sin(q) * (x + d), y + (y < 0.04 ? 0.004 * rnd(i, 3) : 0), cz + Math.cos(q) * (z + d)];
  })), { closed: false, cap0: false, cap1: false, r: 60041 });
  const arm = new Geo();
  arm.tube("coat", [[0, 0.046, 0], [0, 0.039, 0], [0.002, 0.016, 0], [0.003, -0.03, 0], [0.003, -0.12, 0], [0, -0.245, 0]], (t) => [0.010, 0.031, 0.053, 0.058, 0.055, 0.050][Math.round(t * 5)], 14, { r: 60002 });
  const fore = new Geo();
  fore.tube("coat", [[0, 0.02, 0], [0, -0.1, 0], [0, -0.20, 0]], (t) => 0.050 - 0.002 * t, 12, { r: 60002 });
  const HR = [[-0.098, 0.020, 0.024, 0.030], [-0.082, 0.042, 0.050, 0.022], [-0.04, 0.066, 0.078, 0.012], [0.02, 0.076, 0.090, 0], [0.07, 0.072, 0.086, 0]];
  const patch = (m) => {
    const g = new Geo(), rows = [], n = 16;
    for (let j = 0; j <= n; j++) {
      const y = -0.092 + (0.150 * j) / n;
      let k = 0;
      while (k < 3 && y > HR[k + 1][0]) k++;
      const u = (y - HR[k][0]) / (HR[k + 1][0] - HR[k][0]), q = [1, 2, 3].map((i) => HR[k][i] + (HR[k + 1][i] - HR[k][i]) * u);
      rows.push([...Array(n + 1)].map((_, i) => {
        const a = -0.95 + (1.9 * i) / n;
        return g.vert([Math.sin(a) * (q[0] + 0.0022), y, q[2] + Math.cos(a) * (q[1] + 0.0022)], [Math.sin(a), 0, Math.cos(a)], [i / n, j / n], m, 60010);
      }));
    }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) g.i.push(rows[j][i], rows[j][i + 1], rows[j + 1][i + 1], rows[j][i], rows[j + 1][i + 1], rows[j + 1][i]);
    return g.done(G);
  };
  return { torso: T.done(G), head: H.done(G), coat: 1, arm: arm.done(G), fore: fore.done(G), faceK: patch("faceK"), faceR: patch("faceR"), thigh: legMesh(G, "tights", [0.066, 0.052, 0.046], 0.36, 0), shin: legMesh(G, "tights", [0.046, 0.047, 0.030], 0.38, 0), hand: [hand(G, 0, 0.86), hand(G, 1, 0.86)], hl: 0.20, ab: 0.07, shoe: shoe(G, "loafer", "dark", 0.235, 0.085, 0.075), hip: 0.78, hx: 0.068, sh: [0.176, 1.250], neck: 1.475, tl: 0.36, sl: 0.37, al: 0.245 };
}
function umbrellas(G) {
  const c = new Geo();
  const star = (y, r, tw) => [...Array(32)].map((_, i) => {
    const a = (i / 32) * TAU, k = 1 + 0.30 * (Math.abs(((i / 4) % 1) - 0.5) * 2 - 0.5);
    return [Math.sin(a + tw) * r * k, y, Math.cos(a + tw) * r * k];
  });
  c.loft("umb", [star(0.06, 0.006, 0), star(0.10, 0.016, 0.1), star(0.24, 0.027, 0.25), star(0.40, 0.034, 0.4), star(0.52, 0.036, 0.5), star(0.60, 0.028, 0.55), star(0.66, 0.036, 0.6), star(0.70, 0.030, 0.6)], {});
  c.cyl("umbIn", [0, 0.565, 0], [0, 0.60, 0], 0.036, 0.034, 14);
  c.cyl("metal", [0, 0, 0], [0, 0.075, 0], 0.005, 0.008, 8);
  const hook = [[0, 0.68, 0], [0, 0.76, 0], [0, 0.82, 0.004]];
  for (let i = 0; i <= 8; i++) {
    const a = (i / 8) * Math.PI * 1.05;
    hook.push([0, 0.86 + Math.sin(a) * 0.045, 0.045 - Math.cos(a) * 0.045]);
  }
  c.tube("blk", hook, 0.0105, 9);
  const o = new Geo(), n = 8, R = 0.60;
  const prof = [[0, 0.235], [0.16, 0.225], [0.32, 0.190], [0.47, 0.125], [0.57, 0.052], [0.60, 0.0]];
  for (const [m, dy, k] of [["umb", 0, 1], ["umbIn", -0.012, 0.985]]) for (let i = 0; i < n; i++) {
    const rows = prof.map(([r, y], j) => [...Array(7)].map((_, q) => {
      const a = ((i + q / 6) / n) * TAU, s = Math.sin((q / 6) * Math.PI), sag = 1 - 0.075 * s * (r / R) ** 2;
      return [Math.sin(a) * r * sag * k, y + dy - 0.010 * s * (r / R) + (j === prof.length - 1 ? 0.035 * s : 0), Math.cos(a) * r * sag * k];
    }));
    o.loft(m, rows.reverse(), { closed: false, cap0: false, cap1: false });
    if (m === "umbIn") {
      const a = (i / n) * TAU;
      o.tube("metal", prof.map(([r, y]) => [Math.sin(a) * r * 0.97, y - 0.018, Math.cos(a) * r * 0.97]), 0.0035, 4);
      o.tube("metal", [[0, -0.04, 0], [Math.sin(a) * 0.30, 0.17, Math.cos(a) * 0.30]], 0.003, 4);
    }
  }
  o.cyl("metal", [0, 0.23, 0], [0, 0.29, 0], 0.007, 0.004, 8);
  o.cyl("metal", [0, -0.52, 0], [0, 0.23, 0], 0.0055, 0.0055, 8);
  const hk = [[0, -0.50, 0], [0, -0.60, 0]];
  for (let i = 0; i <= 8; i++) {
    const a = (i / 8) * Math.PI * 1.05;
    hk.push([0, -0.63 - Math.sin(a) * 0.045, 0.045 - Math.cos(a) * 0.045]);
  }
  o.tube("blk", hk, 0.0105, 9);
  return { closed: c.done(G), open: o.done(G) };
}
export function buildPeople(G) {
  return { boy: boy(G), girl: girl(G), umb: umbrellas(G) };
}
export function pose(F, P, base, out, rid, only) {
  const { t, s, rx, ry, rz, chain } = M4, add = (g, m, r, k) => (!only || k) && out.push({ g, m, rid: rid + r });
  const bob = P.bob || 0, root = chain(base, t(0, bob, 0), ry(P.yaw || 0)), up = chain(root, t(0, F.hip, 0), rx(P.lean || 0), rz(P.side || 0), ry(P.twist || 0), t(0, -F.hip, 0));
  add(F.torso, up, 0);
  const br = P.breath || 0;
  const hd = chain(up, t(0, F.neck + br, 0.008), ry(P.headY || 0), rx(P.headX || 0), rz(P.headZ || 0));
  add(F.head, hd, 100);
  if (F.faceK && P.tex) {
    out.push({ g: F.faceK, m: hd, rid: rid + 100, tex: P.tex.eye });
    out.push({ g: F.faceR, m: hd, rid: rid + 100, tex: P.tex.lip });
  }
  const hands = [];
  for (const [i, k] of [[-1, "L"], [1, "R"]]) {
    const a = P["arm" + k] || [0.05, 0.08, 0.15], ab = F.ab || 0;
    const A = chain(up, t(i * F.sh[0], F.sh[1], 0), rz(i * (a[1] + ab)), rx(-a[0]), ry((a[3] || 0) * i));
    add(F.arm, A, 200 + i * 20, 1);
    const B = chain(A, t(0, -F.al, 0), rx(-a[2]), rz(i * (a[4] || 0)));
    add(F.fore, B, 200 + i * 20, 1);
    const Hn = chain(B, t(0, -F.hl, 0), rx(-(P["wrist" + k] || 0)));
    add(F.hand[P["grip" + k] ? 1 : 0], chain(Hn, s(-i, 1, 1), ry(P["palm" + k] || 0)), 260 + i * 20, 1);
    hands.push(chain(Hn, t(0, -0.05, 0.004)));
    const l = P["leg" + k] || [0, 0, 0];
    const L = chain(root, t(i * F.hx, F.hip, 0), rx(-l[0]), rz(i * (l[3] || 0.01)));
    if (!F.coat) add(F.thigh, L, 320 + i * 20);
    const K = chain(L, t(0, -F.tl, 0), rx(l[1]));
    add(F.shin, K, 320 + i * 20);
    add(F.shoe, chain(K, t(0, -F.sl, 0), rx(l[2] || 0), t(0, -(F.hip - F.tl - F.sl), 0.02), ry(i * 0.10)), 440 + i * 20);
  }
  return { hands, head: hd, up };
}
export const stand = (k, t, o = {}) => ({ breath: Math.sin(t * 1.7 + k) * 0.003, lean: 0.02, headX: 0.03, armL: [0.04, 0.09, 0.16], armR: [0.04, 0.09, 0.16], legL: [0.02, 0.03, 0.01, 0.02], legR: [-0.03, 0.03, 0.05, 0.02], ...o });
export const run = (p, k = 1, o = {}) => {
  const a = p * TAU, S = Math.sin(a), c = Math.cos(a), leg = (q) => {
    const s = Math.sin(q), g = Math.cos(q);
    return [0.62 * s * k, (0.30 + 0.85 * Math.max(0, g)) * k, -0.25 * k * s, 0.01];
  };
  return { lean: 0.20 * k, headX: -0.12 * k, bob: Math.abs(Math.sin(a)) * -0.045 * k + 0.02, twist: 0.12 * S * k, armL: [-0.75 * S * k, 0.14, 1.15 * k + 0.1], armR: [0.75 * S * k, 0.14, 1.15 * k + 0.1], legL: leg(a), legR: leg(a + Math.PI), ...o, _c: c };
};
export { lerp, rnd };

export function faceTex(G) {
  const mk = (w, h, f) => {
    const c = Object.assign(document.createElement("canvas"), { width: w, height: h }), x = c.getContext("2d");
    x.fillStyle = "#000";
    x.fillRect(0, 0, w, h);
    x.fillStyle = x.strokeStyle = "#fff";
    x.lineCap = x.lineJoin = "round";
    f(x);
    return G.texture(c);
  };
  const eyes = (o) => mk(640, 512, (x) => {
    for (const s of [-1, 1]) {
      x.save();
      x.translate(320 + s * 104, 196);
      x.scale(s, 1);
      x.lineWidth = 9;
      x.beginPath();
      x.moveTo(-34, -66);
      x.quadraticCurveTo(6, -82, 44, -62);
      x.stroke();
      x.beginPath();
      if (o < 0.15) {
        x.lineWidth = 11;
        x.moveTo(-38, 4);
        x.quadraticCurveTo(4, 22, 46, 0);
        x.stroke();
      } else {
        const d = 34 * o;
        x.moveTo(-42, 8);
        x.quadraticCurveTo(-8, -d - 10, 52, -4);
        x.lineTo(62, -10);
        x.quadraticCurveTo(-4, -d - 32, -42, 8);
        x.fill();
        x.save();
        x.beginPath();
        x.moveTo(-42, 8);
        x.quadraticCurveTo(-8, -d - 10, 52, -4);
        x.quadraticCurveTo(10, 30, -42, 8);
        x.clip();
        x.beginPath();
        x.ellipse(4, -2, 19, 26, 0, 0, 7);
        x.fill();
        x.restore();
      }
      x.restore();
    }
    x.lineWidth = 5;
    x.beginPath();
    x.moveTo(326, 292);
    x.lineTo(316, 306);
    x.stroke();
  });
  const L = { x: [44, 5, 0], n: [42, 5, 0], a: [40, 30, 1], i: [50, 14, 1], u: [20, 16, 1], e: [46, 20, 1], o: [26, 28, 1] };
  const lips = {};
  for (const k in L) lips[k] = mk(320, 256, (x) => {
    const [w, h] = L[k];
    x.translate(160, 186);
    x.beginPath();
    x.moveTo(-w / 2, 0);
    x.bezierCurveTo(-w / 4, -h * 0.5 - 6, w / 4, -h * 0.5 - 6, w / 2, 0);
    x.bezierCurveTo(w / 4, h * 0.6 + 7, -w / 4, h * 0.6 + 7, -w / 2, 0);
    x.fill();
  });
  return { eyes: [eyes(0), eyes(0.5), eyes(1)], lips };
}
