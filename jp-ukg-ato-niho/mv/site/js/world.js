import { Geo, MATS, mat } from "./build.js";
import { Plate, rrect, poly, F } from "./plate.js";
import { rnd, TAU, clamp } from "./core.js";
import { M4 } from "./gfx.js";

mat("asphalt", [0.80, 0, 0, 0.34], [0.9, 0, 0, 0.5], { type: 2, line: 0 });
mat("walk", [0.62, 0, 0.05, 0.16], [0.82, 0, 0, 0.36], { type: 2, line: 0 });
mat("ballast", [0.70, 0.05, 0.12, 0.40], [0.86, 0, 0.05, 0.6], { line: 0 });
mat("sleeper", [0.55, 0.05, 0.12, 0.30], [0.85, 0, 0, 0.6], { line: 0.7 });
mat("panel", [0.62, 0, 0.05, 0.28], [0.85, 0, 0, 0.55], { type: 2, line: 0.6 });
mat("railtop", [0.10, 0, 0.05, 0], [0.3, 0, 0, 0.1], { line: 0.5 });
mat("rail", [0.85, 0.1, 0.1, 0.6], [0.95, 0, 0, 0.8], { line: 0.5 });
mat("paint", [0.06, 0, 0.05, 0], [0.22, 0, 0.04, 0.04], { line: 0 });
mat("yel", [0.04, 0.06, 0.86, 0], [0.42, 0.04, 0.72, 0.16], { line: 1 });
mat("blk", [0.85, 0, 0, 0.88], [0.9, 0, 0, 0.98], { line: 0.4 });
mat("steel", [0.50, 0, 0.03, 0.12], [0.84, 0, 0, 0.45], { line: 0.9 });
mat("dark", [0.86, 0, 0, 0.60], [0.94, 0, 0, 0.82], { line: 0.8 });
mat("conc", [0.42, 0, 0.08, 0.08], [0.74, 0, 0.03, 0.34], { line: 0.9 });
mat("wire", [0.8, 0, 0, 0.75], [0.8, 0, 0, 0.8], { line: 0 });
mat("wallA", [0.40, 0, 0.14, 0.04], [0.76, 0, 0.04, 0.26], { line: 1 });
mat("wallB", [0.56, 0.04, 0.10, 0.12], [0.84, 0, 0.03, 0.40], { line: 1 });
mat("wood", [0.50, 0.22, 0.30, 0.30], [0.80, 0.10, 0.12, 0.55], { type: 5, k: 6, line: 1 });
mat("roof", [0.72, 0, 0, 0.36], [0.92, 0, 0, 0.62], { type: 5, k: 3.4, line: 1 });
mat("shut", [0.52, 0, 0.05, 0.16], [0.80, 0, 0, 0.42], { type: 5, k: 7, line: 0.9 });
mat("tin", [0.58, 0.12, 0.10, 0.20], [0.86, 0.05, 0, 0.45], { line: 1 });
mat("winlit", [0, 0, 0.55, 0], [0, 0, 0.55, 0], { type: 10, em: 0.5, line: 0.9 });
mat("windim", [0.12, 0.16, 0.62, 0.02], [0.12, 0.16, 0.62, 0.02], { type: 10, em: 0.3, line: 0.9 });
mat("winoff", [0.92, 0, 0, 0.62], [0.96, 0, 0, 0.72], { line: 0.9 });
mat("tree", [0.78, 0, 0.44, 0.34], [0.94, 0, 0.28, 0.62], { type: 12, line: 0.7 });
mat("far1", [0.80, 0, 0, 0.30], [0.80, 0, 0, 0.30], { line: 0 });
mat("far2", [0.70, 0, 0, 0.14], [0.70, 0, 0, 0.14], { line: 0 });
mat("sign", [0, 0, 0, 0], [0, 0, 0, 0], { type: 1, em: 0 });
mat("signlit", [1, 0, 0, 0], [0, 0, 0, 0], { type: 1, em: 0.75 });
mat("vend", [1, 0, 0, 0], [1, 0, 0, 0], { type: 1, em: 1, line: 0.9 });
mat("lens", [0.55, 0.62, 0.12, 0.42], [0, 0, 0, 0], { type: 7, em: 1, line: 0.8 });
mat("arr", [0.80, 0, 0, 0.92], [2, 0, 0, 0], { type: 9, em: 0.9, line: 0.6 });
mat("arrR", [0.80, 0, 0, 0.92], [3, 0, 0, 0], { type: 9, em: 0.9, line: 0.6 });
mat("orange", [0.05, 0.62, 0.72, 0], [0.4, 0.6, 0.6, 0.2], { line: 1 });
mat("mirr", [0.30, 0, 0, 0], [0.5, 0, 0, 0.1], { line: 0.8 });
mat("side", [1, 0, 0, 0], [0, 0, 0, 0], { type: 3, em: 0.62, line: 0.7 });
mat("troof", [0.66, 0, 0.02, 0.28], [0.88, 0, 0, 0.55], { line: 0.9 });
mat("under", [0.88, 0, 0, 0.74], [0.95, 0, 0, 0.9], { line: 0.5 });
mat("wheel", [0.40, 0, 0.04, 0.22], [0.86, 0, 0, 0.62], { line: 1 });
mat("headl", [0, 0, 0.18, 0], [0, 0, 0.18, 0], { type: 10, em: 1, line: 0.6 });
mat("taill", [0, 1, 0.25, 0], [0, 1, 0.25, 0], { type: 11, em: 1, line: 0.6 });
mat("skin", [0.02, 0.10, 0.20, 0], [0.34, 0.16, 0.16, 0.02], { line: 0.9 });
mat("hair", [0.76, 0, 0, 0.84], [0.8, 0, 0, 0.96], { type: 13, line: 0.6 });
mat("jacket", [0.98, 0, 0, 0.50], [1, 0, 0, 0.74], { line: 1 });
mat("hood", [0.92, 0, 0, 0.36], [0.98, 0, 0, 0.62], { line: 1 });
mat("pants", [0.72, 0.05, 0.08, 0.52], [0.86, 0, 0.04, 0.76], { line: 1 });
mat("shoeB", [0.10, 0, 0.08, 0], [0.45, 0, 0.05, 0.10], { line: 1 });
mat("sole", [0, 0, 0.10, 0], [0.30, 0, 0.08, 0.02], { line: 0.9 });
mat("coat", [0.0, 0.01, 0.10, 0], [0.40, 0.04, 0.08, 0.02], { line: 1 });
mat("scarf", [0.05, 0.10, 0.70, 0], [0.42, 0.10, 0.60, 0.08], { line: 1 });
mat("tights", [0.86, 0, 0, 0.62], [0.92, 0, 0, 0.82], { line: 0.8 });
mat("loafer", [0.55, 0.45, 0.35, 0.45], [0.75, 0.3, 0.2, 0.7], { line: 0.9 });
mat("bag", [0.55, 0.15, 0.25, 0.2], [0.8, 0.1, 0.15, 0.45], { line: 1 });
mat("umb", [0, 0.96, 0.34, 0], [0.30, 1, 0.30, 0.12], { line: 1 });
mat("umbIn", [0, 0.88, 0.30, 0], [0.12, 0.96, 0.30, 0.04], { line: 1 });
mat("metal", [0.10, 0, 0.05, 0.05], [0.5, 0, 0, 0.2], { line: 0.8 });
mat("lipm", [0.05, 0.75, 0.2, 0], [0.2, 0.75, 0.2, 0.05], { line: 0 });
mat("faceK", [0.7, 0, 0, 0.92], [0.7, 0, 0, 0.92], { type: 4, line: 0 });
mat("faceR", [0.05, 0.78, 0.22, 0], [0.2, 0.78, 0.2, 0.05], { type: 4, line: 0 });
mat("decal", [0.05, 0, 0.04, 0], [0.16, 0, 0.04, 0.02], { type: 4, line: 0 });
mat("wetmark", [1, 0, 0, 0.88], [1, 0, 0, 0.88], { type: 4, line: 0 });
mat("redmark", [0.0, 0.95, 0.3, 0], [0.0, 0.95, 0.3, 0], { type: 4, line: 0 });

export const POS = { mastN: [-3.55, 5.2], mastF: [3.55, -5.2], armN: [-3.3, 4.5], armF: [3.3, -4.5], lampY: 2.92, lampX: 0.43, zN: 1.95, zF: -1.95 };

function house(g, x, z, w, d, fl, o = {}) {
  const s = o.seed || 1, h = fl * 2.75 + 0.35, W = o.wall || "wallA";
  g.push(M4.t(x, 0, z), M4.ry(o.ry || 0));
  g.box({ d: W, f: o.front || W }, 0, h / 2, 0, w, h, d, { skip: "u" });
  g.box("conc", 0, 0.18, 0, w + 0.06, 0.36, d + 0.06, { skip: "u" });
  const win = (cx, cy, ww, hh, side, k) => {
    const lit = rnd(k * 3.1 + s, 4), m = lit > 0.62 ? "winlit" : lit > 0.48 ? "windim" : "winoff";
    g.push(...(side === "f" ? [M4.t(cx, cy, d / 2)] : side === "b" ? [M4.t(cx, cy, -d / 2), M4.ry(Math.PI)] : side === "r" ? [M4.t(w / 2, cy, cx), M4.ry(Math.PI / 2)] : [M4.t(-w / 2, cy, cx), M4.ry(-Math.PI / 2)]));
    g.box("steel", 0, 0, 0.03, ww + 0.14, hh + 0.14, 0.08, { skip: "b", one: true });
    const r = g.rid();
    g.quad(m, [-ww / 2, -hh / 2, 0.075], [-0.02, -hh / 2, 0.075], [-0.02, hh / 2, 0.075], [-ww / 2, hh / 2, 0.075], undefined, r);
    g.quad(m, [0.02, -hh / 2, 0.075], [ww / 2, -hh / 2, 0.075], [ww / 2, hh / 2, 0.075], [0.02, hh / 2, 0.075], undefined, r + 1);
    if (lit > 0.62 && rnd(k, s) > 0.5) g.quad("windim", [-ww / 2, -hh / 2, 0.08], [-ww / 4, -hh / 2, 0.08], [-ww / 4, hh / 2, 0.08], [-ww / 2, hh / 2, 0.08]);
    if (rnd(k, s + 7) > 0.55) g.box("steel", 0, hh / 2 + 0.16, 0.22, ww + 0.3, 0.05, 0.42);
    g.pop();
  };
  let k = 0;
  for (let f = 0; f < fl; f++) for (const side of ["f", "l", "r", "b"]) {
    const L = side === "f" || side === "b" ? w : d, n = Math.max(1, Math.floor(L / 2.6));
    for (let i = 0; i < n; i++) if (rnd(++k, s + 2) > 0.22 && !(o.shop && side === o.shop && f === 0)) win(-L / 2 + (L * (i + 0.5)) / n, f * 2.75 + 1.75, 1.25 + 0.3 * rnd(k, 5), 1.0 + 0.25 * rnd(k, 6), side, k);
  }
  if (o.shop) {
    const sgn = { f: [M4.t(0, 0, d / 2)], r: [M4.t(w / 2, 0, 0), M4.ry(Math.PI / 2)], l: [M4.t(-w / 2, 0, 0), M4.ry(-Math.PI / 2)] }[o.shop], L = (o.shop === "f" ? w : d) - 0.8;
    g.push(...sgn);
    g.box("shut", 0, 1.35, 0.05, L, 2.3, 0.1, { skip: "b" });
    g.push(M4.t(0, 2.75, 0), M4.rx(0.42));
    g.box("tin", 0, 0, 0.6, L + 0.3, 0.07, 1.3);
    g.pop();
    g.pop();
  }
  if (o.flat) {
    g.box(W, 0, h + 0.3, 0, w + 0.1, 0.6, d + 0.1);
    g.box("steel", w * 0.2, h + 1.1, -d * 0.1, 1.4, 1.2, 1.2);
    for (let f = 1; f < fl; f++) {
      g.box("conc", 0, f * 2.75 + 0.42, d / 2 + 0.55, w - 0.4, 0.14, 1.1);
      g.box("steel", 0, f * 2.75 + 1.45, d / 2 + 1.08, w - 0.4, 0.06, 0.06);
      for (let i = 0; i <= 14; i++) g.box("steel", -w / 2 + 0.2 + ((w - 0.4) * i) / 14, f * 2.75 + 0.95, d / 2 + 1.08, 0.035, 1.0, 0.035, { one: true });
    }
  } else {
    const e = 0.55, rh = Math.min(w, d) * 0.30;
    g.push(M4.ry(o.turn ? Math.PI / 2 : 0));
    const A = (o.turn ? d : w) / 2 + e, B = (o.turn ? w : d) / 2 + e;
    g.quad("roof", [-A, h - 0.1, B], [A, h - 0.1, B], [A, h + rh, 0], [-A, h + rh, 0], [[-A, 0], [A, 0], [A, 1], [-A, 1]]);
    g.quad("roof", [A, h - 0.1, -B], [-A, h - 0.1, -B], [-A, h + rh, 0], [A, h + rh, 0], [[-A, 0], [A, 0], [A, 1], [-A, 1]]);
    g.quad("roof", [A, h - 0.22, B], [-A, h - 0.22, B], [-A, h + rh - 0.12, 0], [A, h + rh - 0.12, 0], [[0, 0], [0, 0], [0, 0], [0, 0]]);
    g.quad("roof", [-A, h - 0.22, -B], [A, h - 0.22, -B], [A, h + rh - 0.12, 0], [-A, h + rh - 0.12, 0], [[0, 0], [0, 0], [0, 0], [0, 0]]);
    g.box("dark", 0, h - 0.16, B, 2 * A, 0.12, 0.05);
    g.box("dark", 0, h - 0.16, -B, 2 * A, 0.12, 0.05);
    g.cyl("dark", [-A - 0.05, h + rh + 0.04, 0], [A + 0.05, h + rh + 0.04, 0], 0.13, 0.13, 8);
    const q = (sx) => g.poly(W, sx > 0 ? [[-B + e, h], [B - e, h], [0, h + rh - 0.25]] : [[-B + e, h], [B - e, h], [0, h + rh - 0.25]], 0, 0);
    g.push(M4.t(A - e, 0, 0), M4.ry(Math.PI / 2));
    q(1);
    g.pop();
    g.push(M4.t(-A + e, 0, 0), M4.ry(-Math.PI / 2));
    q(1);
    g.pop();
    g.pop();
  }
  if (rnd(s, 9) > 0.3) {
    g.box("steel", w / 2 + 0.2, 0.75, d * 0.2, 0.32, 0.62, 0.85);
    g.cyl("dark", [w / 2 + 0.37, 0.75, d * 0.2], [w / 2 + 0.375, 0.75, d * 0.2], 0.24, 0.24, 14);
  }
  g.pop();
}
function pole(g, x, z, h, o = {}) {
  g.cyl("conc", [x, 0, z], [x, h, z], 0.17, 0.11, 10);
  for (let i = 0; i < 3; i++) {
    const y = h - 0.5 - i * 0.62;
    g.push(M4.t(x, y, z), M4.ry(o.ry || 0));
    g.box("steel", 0, 0, 0, 1.9 - i * 0.2, 0.09, 0.09);
    for (const q of [-0.8, -0.35, 0.35, 0.8]) g.cyl("paint", [q, 0.05, 0], [q, 0.22, 0], 0.05, 0.035, 6);
    g.pop();
  }
  if (o.trans) {
    g.push(M4.t(x, h - 2.7, z), M4.ry(o.ry || 0));
    g.cyl("steel", [0.42, -0.45, 0], [0.42, 0.45, 0], 0.27, 0.27, 12);
    g.box("dark", 0, 0, 0, 0.9, 0.1, 0.1);
    g.pop();
  }
  for (let y = 1.8; y < h - 2; y += 0.45) g.cyl("dark", [x - 0.24, y, z], [x + 0.24, y, z], 0.015, 0.015, 4, { cap0: false, cap1: false });
  if (o.lamp) {
    const [dx, dz] = o.lamp;
    g.tube("dark", [[x, 5.1, z], [x + dx * 0.6, 5.35, z + dz * 0.6], [x + dx, 5.3, z + dz]], 0.035, 6);
    g.cyl("dark", [x + dx, 5.32, z + dz], [x + dx, 5.2, z + dz], 0.08, 0.26, 12);
    g.cyl("winlit", [x + dx, 5.2, z + dz], [x + dx, 5.15, z + dz], 0.22, 0.16, 12);
  }
}
function sag(g, a, b, s, r = 0.018, n = 12) {
  const p = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    p.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - s * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t]);
  }
  g.tube("wire", p, r, 4, { cap0: false, cap1: false });
}
export function mast(g) {
  g.box("conc", 0, 0.2, 0, 0.62, 0.4, 0.62);
  for (let i = 0; i < 14; i++) g.cyl(i % 2 ? "blk" : "yel", [0, 0.4 + i * 0.31, 0], [0, 0.4 + (i + 1) * 0.31, 0], 0.075, 0.075, 12, { cap0: false, cap1: i === 13 });
  g.cyl("dark", [0, 4.74, 0], [0, 4.82, 0], 0.13, 0.13, 14);
  g.cyl("dark", [0, 4.82, 0], [0, 5.12, 0], 0.20, 0.12, 16);
  g.cyl("dark", [0, 5.12, 0], [0, 5.18, 0], 0.24, 0.05, 16);
  for (const s of [1, -1]) {
    for (const r of [1, -1]) {
      g.push(M4.t(0, 4.02, 0.10 * s + 0.012 * r * s), M4.rz(r * 0.80));
      const L = 0.78, H = 0.105;
      g.box("yel", 0, 0, 0, 2 * L - 0.72, 2 * H, 0.02);
      for (const q of [-1, 1]) {
        g.box("blk", q * (L - 0.27), 0, 0, 0.18, 2 * H, 0.02);
        g.box("yel", q * (L - 0.09), 0, 0, 0.18, 2 * H, 0.02);
      }
      g.pop();
    }
  }
  g.box("dark", 0, POS.lampY, 0, 1.0, 0.09, 0.09);
  g.box("dark", 0, 2.36, 0, 0.98, 0.42, 0.16);
  g.box("steel", 0.02, 1.35, 0.16, 0.26, 0.34, 0.14);
  g.box("lipm", 0.02, 1.35, 0.235, 0.12, 0.12, 0.02);
  for (const x of [-POS.lampX, POS.lampX]) for (const s of [1, -1]) {
    g.cyl("blk", [x, POS.lampY, 0.02 * s], [x, POS.lampY, 0.10 * s], 0.135, 0.17, 22);
    g.cyl("blk", [x, POS.lampY, 0.06 * s], [x, POS.lampY, 0.075 * s], 0.30, 0.30, 30);
    const v = [];
    for (let i = 0; i <= 14; i++) {
      const a = -0.35 + (i / 14) * (Math.PI + 0.7);
      v.push([Math.cos(a), Math.sin(a)]);
    }
    g.loft("blk", [v.map(([c, y]) => [x + c * 0.172, POS.lampY + y * 0.172, 0.08 * s]), v.map(([c, y]) => [x + c * 0.178, POS.lampY + y * 0.178, (0.12 + 0.13 * clamp(y * 0.8 + 0.45)) * s])], { closed: false, cap0: false, cap1: false });
  }
}
function lens(g) {
  for (const [k, x] of [[0, -POS.lampX], [1, POS.lampX]]) for (const s of [1, -1]) {
    const c = g.vert([x, POS.lampY, 0.135 * s], [0, 0, s], [k, 0], "lens", 900 + k + (s > 0 ? 0 : 2)), e = [];
    for (let i = 0; i < 28; i++) e.push(g.vert([x + Math.cos((i / 28) * TAU) * 0.166, POS.lampY + Math.sin((i / 28) * TAU) * 0.166, 0.105 * s], [0, 0, s], [k, 0], "lens", 900 + k + (s > 0 ? 0 : 2)));
    for (let i = 0; i < 28; i++) g.i.push(c, e[i], e[(i + 1) % 28]);
  }
}
function arrows(g) {
  for (const s of [1, -1]) for (const [x, m, f] of [[-0.23, "arr", 0], [0.23, "arrR", 1]]) {
    const u = f ? [[1, 0], [0, 0], [0, 1], [1, 1]] : [[0, 0], [1, 0], [1, 1], [0, 1]], z = 0.085 * s;
    if (s > 0) g.quad(m, [x - 0.2, 2.2, z], [x + 0.2, 2.2, z], [x + 0.2, 2.52, z], [x - 0.2, 2.52, z], u);
    else g.quad(m, [x + 0.2, 2.2, z], [x - 0.2, 2.2, z], [x - 0.2, 2.52, z], [x + 0.2, 2.52, z], f ? [[0, 0], [1, 0], [1, 1], [0, 1]] : [[1, 0], [0, 0], [0, 1], [1, 1]]);
  }
}
export function buildWorld(G, tx) {
  const g = new Geo();
  const flat = (m, x0, x1, z0, z1, y = 0) => {
    const nx = Math.max(1, Math.ceil((x1 - x0) / 14)), nz = Math.max(1, Math.ceil((z1 - z0) / 14)), r = g.rid();
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      const a = x0 + ((x1 - x0) * i) / nx, b = x0 + ((x1 - x0) * (i + 1)) / nx, c = z0 + ((z1 - z0) * j) / nz, d = z0 + ((z1 - z0) * (j + 1)) / nz;
      g.quad(m, [a, y, d], [b, y, d], [b, y, c], [a, y, c], undefined, r);
    }
  };
  const gr = new Geo(), gf = (m, x0, x1, z0, z1, y = 0) => {
    const r = gr.rid(), N = Math.max(1, Math.ceil((x1 - x0) / 10)), K = Math.max(1, Math.ceil((z1 - z0) / 10));
    for (let i = 0; i < N; i++) for (let j = 0; j < K; j++) {
      const a = x0 + ((x1 - x0) * i) / N, b = x0 + ((x1 - x0) * (i + 1)) / N, c = z0 + ((z1 - z0) * j) / K, d = z0 + ((z1 - z0) * (j + 1)) / K;
      gr.quad(m, [a, y, d], [b, y, d], [b, y, c], [a, y, c], undefined, r);
    }
  };
  gf("asphalt", -3, 3, 3.4, 60);
  gf("asphalt", -3, 3, -60, -3.4);
  gf("walk", -70, -3, 4.2, 60);
  gf("walk", 3, 70, 4.2, 60);
  gf("walk", -70, -3, -60, -4.2);
  gf("walk", 3, 70, -60, -4.2);
  gf("panel", -3, 3, -3.4, 3.4, 0.004);
  flat("ballast", -90, -3, -4.2, 4.2, -0.05);
  flat("ballast", 3, 90, -4.2, 4.2, -0.05);
  for (const z of [POS.zN, POS.zF]) {
    for (const s of [-0.535, 0.535]) {
      g.box({ d: "rail", t: "railtop" }, 0, 0.02, z + s, 190, 0.12, 0.075, { skip: "u" });
      gr.box("dark", 0, 0.004, z + s * 0.80, 6, 0.012, 0.10, { skip: "u" });
    }
    for (let x = -70; x < 70; x += 0.66) if (Math.abs(x) > 3.2) g.box("sleeper", x, -0.03, z, 0.24, 0.05, 2.0, { skip: "u", one: true });
  }
  for (const s of [1, -1]) {
    g.box("paint", 0, 0.004, s * 7.05, 5.4, 0.008, 0.42, { skip: "u", one: true });
    for (const x of [-2.72, 2.72]) g.box("paint", x, 0.004, s * 22, 0.14, 0.008, 28, { skip: "u", one: true });
    for (const x of [-3.05, 3.05]) g.box("yel", x, 0.05, s * 2.0, 0.12, 0.1, 4.0, { skip: "u" });
    for (const x of [-3.12, 3.12]) g.box("conc", x, 0.06, s * 33, 0.18, 0.13, 56, { skip: "u" });
  }
  for (const s of [1, -1]) for (const q of [1, -1]) {
    const z = s * 4.75;
    for (let x = 4.3; x < 62; x += 1.9) g.box("conc", q * x, 0.55, z, 0.09, 1.1, 0.09, { one: true });
    for (const y of [0.35, 0.68, 1.0]) g.box("steel", q * 33, y, z, 57.6, 0.035, 0.035, { one: true });
  }
  for (const [x, z] of [POS.mastN, POS.mastF]) g.at(x, 0, z, z < 0 ? Math.PI : 0, mast);
  for (const [x, z] of [POS.armN, POS.armF]) {
    g.box("yel", x, 0.52, z, 0.44, 1.04, 0.40);
    g.box("blk", x, 0.34, z, 0.45, 0.16, 0.41);
    g.box("blk", x, 0.72, z, 0.45, 0.16, 0.41);
    g.cyl("dark", [x, 0.98, z - 0.26], [x, 0.98, z + 0.26], 0.13, 0.13, 14);
  }
  for (const x of [-46, -26, -8.5, 11.5, 31, 51]) {
    for (const z of [4.05, -4.05]) {
      g.cyl("steel", [x, 0, z], [x, 7.6, z], 0.13, 0.10, 10);
      g.box("steel", x, 6.25, z * 0.68, 0.07, 0.07, 2.4);
      g.cyl("steel", [x, 5.55, z], [x, 6.25, z * 0.46], 0.03, 0.03, 6);
      g.cyl("paint", [x, 6.25, z * 0.95], [x, 6.25, z * 0.88], 0.07, 0.07, 8);
    }
    g.box("steel", x, 7.3, 0, 0.12, 0.16, 8.1);
  }
  for (const z of [POS.zN, POS.zF]) {
    const X = [-85, -46, -26, -8.5, 11.5, 31, 51, 90];
    for (let i = 0; i < X.length - 1; i++) sag(g, [X[i], 6.2, z], [X[i + 1], 6.2, z], 0.55, 0.016, 10);
    g.box("wire", 0, 5.35, z, 175, 0.024, 0.024, { one: true });
    for (let x = -80; x < 80; x += 4.1) g.box("wire", x, 5.62, z, 0.012, 0.55, 0.012, { one: true });
  }
  house(g, -8.4, 11.5, 8.6, 7.4, 2, { seed: 3, shop: "r", wall: "wallB", turn: true });
  house(g, 8.6, 12.4, 8.4, 8.2, 2, { seed: 8, wall: "wallA" });
  house(g, -8.6, 21.4, 8, 8, 2, { seed: 12, wall: "wood" });
  house(g, 9.2, 23.4, 9, 9.4, 3, { seed: 21, flat: true, wall: "wallA" });
  house(g, -8.8, 32, 9, 9, 2, { seed: 17, wall: "wallA", turn: true });
  house(g, 9, 35, 9, 9, 2, { seed: 33, wall: "wallB" });
  house(g, -8.6, 44, 9, 9, 3, { seed: 37, flat: true, wall: "wallB" });
  house(g, 9, 46, 9, 9, 2, { seed: 39, wall: "wood", turn: true });
  house(g, -8.8, -11.6, 9, 7.8, 2, { seed: 5, wall: "wallA", turn: false });
  house(g, 8.9, -13.2, 8.8, 8.4, 2, { seed: 9, shop: "l", wall: "wood", turn: true });
  house(g, -9.2, -22, 9.4, 9.2, 3, { seed: 14, flat: true, wall: "wallB" });
  house(g, 8.8, -23.6, 8.6, 9, 2, { seed: 25, wall: "wallA" });
  house(g, -8.8, -33, 9, 9, 2, { seed: 27, wall: "wood", turn: true });
  house(g, 9.2, -35, 9.2, 10, 2, { seed: 29, wall: "wallB" });
  house(g, -9, -45, 9, 9, 2, { seed: 41, wall: "wallA" });
  house(g, 9, -47, 9, 9, 3, { seed: 43, flat: true, wall: "wallA" });
  for (const s of [1, -1]) for (let i = 0; i < 5; i++) for (const q of [1, -1]) house(g, q * (19.5 + i * 10.5), s * (11 + 1.6 * rnd(i, q + 3)), 8.4 + rnd(i, 7), 7.6, rnd(i, s + q * 2 + 5) > 0.72 ? 3 : 2, { seed: 50 + i * 7 + q * 3 + s, wall: ["wallA", "wallB", "wood"][(i + (q > 0 ? 1 : 0)) % 3], flat: rnd(i, s + q * 2 + 5) > 0.72, turn: i % 2 === 1 });
  pole(g, 3.55, 8.4, 9.2, { ry: 0, trans: true, lamp: [-1.3, 0] });
  pole(g, -3.6, 27, 9.2, { ry: 0 });
  pole(g, 3.55, 45, 9.2, { ry: 0 });
  pole(g, -3.6, -9.2, 9.2, { ry: 0, trans: true, lamp: [1.3, 0] });
  pole(g, 3.55, -27, 9.2, { ry: 0 });
  pole(g, -3.55, -46, 9.2, { ry: 0 });
  const P = [[3.55, 45], [-3.6, 27], [3.55, 8.4], [-3.6, -9.2], [3.55, -27], [-3.55, -46]];
  for (let i = 0; i < 5; i++) for (const [k, q] of [[0, -0.8], [0, -0.35], [0, 0.35], [0, 0.8], [1, -0.6], [1, 0.6], [2, 0]]) sag(g, [P[i][0] + q, 8.9 - k * 0.62, P[i][1]], [P[i + 1][0] + q, 8.9 - k * 0.62, P[i + 1][1]], 0.5 + 0.12 * k, k === 1 ? 0.026 : 0.017, 10);
  sag(g, [3.55, 8.3, 8.4], [9, 6.2, 12], 0.3);
  sag(g, [-3.6, 8.3, -9.2], [-9, 6.2, -11], 0.3);
  for (let i = 0; i < 26; i++) {
    const s = i % 2 ? 1 : -1, x = (i % 4 < 2 ? 1 : -1) * (4.6 + rnd(i, 2) * 2.4), z = s * (5.6 + rnd(i, 3) * 1.6);
    if (Math.abs(x) < 5 && z > 0) continue;
    for (let j = 0; j < 5; j++) g.ball("tree", [x + (rnd(j, i) - 0.5) * 1.1, 0.25 + 0.3 * rnd(j, i + 1), z + (rnd(j, i + 2) - 0.5) * 0.7], 0.26 + 0.18 * rnd(i, j), { sy: 0.9, bump: 0.2, seed: i, nu: 12, nv: 7, rid: 62000 + i });
  }
  const tree = (x, z, h, s) => {
    const r = g.rid();
    g.tube("dark", [[x, 0, z], [x + 0.1, h * 0.35, z], [x - 0.1, h * 0.6, z]], 0.13, 7);
    for (const q of [-1, 1]) g.tube("dark", [[x, h * 0.33, z], [x + q * h * 0.12, h * 0.5, z + q * 0.2], [x + q * h * 0.18, h * 0.66, z]], 0.06, 6);
    for (let i = 0; i < 30; i++) {
      const a = rnd(i, s) * TAU, u = rnd(i, s + 1), R = Math.sin(Math.PI * (0.16 + 0.8 * u)) * h * 0.27;
      g.ball("tree", [x + Math.cos(a) * R * (0.5 + 0.5 * rnd(i, s + 4)), h * (0.42 + 0.52 * u), z + Math.sin(a) * R], h * (0.075 + 0.06 * rnd(i, s + 3)), { sy: 0.72, bump: 0.22, seed: s + i, nu: 13, nv: 8, rid: r });
    }
  };
  tree(-4.9, -7.2, 5.4, 3);
  tree(5.0, 17.6, 6, 9);
  tree(-5.2, -27.6, 7, 13);
  g.push(M4.t(3.75, 0, 6.35), M4.ry(-0.25));
  g.cyl("orange", [0, 0, 0], [0, 3.0, 0], 0.045, 0.045, 10);
  g.push(M4.t(-0.1, 2.75, 0.07), M4.rx(-0.12), M4.ry(-0.3));
  g.cyl("orange", [0, 0, 0], [0, 0, 0.07], 0.44, 0.44, 28);
  g.cyl("mirr", [0, 0, 0.071], [0, 0, 0.078], 0.38, 0.38, 28);
  g.pop();
  g.pop();
  const hill = (m, z, amp, y0, sd, s) => {
    const p = [];
    for (let i = 0; i <= 60; i++) {
      const x = -190 + (380 * i) / 60;
      p.push([x, y0 + amp * (0.5 + 0.5 * Math.sin(i * 0.31 + sd)) * (0.6 + 0.4 * Math.sin(i * 0.13 + sd * 2)) + amp * 0.10 * rnd(i, sd)]);
    }
    for (let i = 0; i < 60; i++) g.quad(m, [p[i][0], -1, z], [p[i + 1][0], -1, z], [p[i + 1][0], p[i + 1][1], z], [p[i][0], p[i][1], z], undefined, 63000 + s);
  };
  hill("far2", -150, 26, 7, 1.3, 1);
  hill("far1", -105, 13, 5, 4.1, 2);
  hill("far2", 150, 24, 7, 2.6, 3);
  hill("far1", 105, 12, 5, 5.6, 4);
  const w = { static: g.done(G), ground: gr.done(G) };
  const L = new Geo();
  lens(L);
  w.lens = L.done(G);
  const A = new Geo();
  arrows(A);
  w.arrows = A.done(G);
  const B = new Geo();
  B.box("dark", -0.42, 0, 0, 0.5, 0.2, 0.14);
  const n = 15, LL = 6.0;
  for (let i = 0; i < n; i++) B.cyl(i % 2 ? "blk" : "yel", [0.05 + (LL * i) / n, 0, 0], [0.05 + (LL * (i + 1)) / n, 0, 0], 0.052 - i * 0.0012, 0.052 - (i + 1) * 0.0012, 10, { cap0: false, cap1: i === n - 1 });
  w.arm = B.done(G);
  const BL = new Geo();
  for (const x of [1.6, 3.7, 5.8]) for (const s of [1, -1]) {
    const c = BL.vert([x, 0, 0.085 * s], [0, 0, s], [x === 3.7 ? 1 : 0, 0], "lens", 950);
    const e = [...Array(12)].map((_, i) => BL.vert([x + Math.cos((i / 12) * TAU) * 0.055, Math.sin((i / 12) * TAU) * 0.055, 0.075 * s], [0, 0, s], [x === 3.7 ? 1 : 0, 0], "lens", 950));
    for (let i = 0; i < 12; i++) BL.i.push(c, e[i], e[(i + 1) % 12]);
  }
  w.armL = BL.done(G);
  const Vn = new Geo();
  Vn.box({ d: "steel", f: "conc", r: "vend" }, 0, 0.96, 0, 0.76, 1.84, 1.04, { skip: "ur" });
  Vn.quad("vend", [0.38, 0.04, 0.52], [0.38, 0.04, -0.52], [0.38, 1.88, -0.52], [0.38, 1.88, 0.52]);
  w.vend = Vn.done(G);
  const Sg = new Geo();
  Sg.quad("sign", [-0.5, -0.5, 0], [0.5, -0.5, 0], [0.5, 0.5, 0], [-0.5, 0.5, 0]);
  w.quad = Sg.done(G);
  const dq = (m) => {
    const q = new Geo();
    q.quad(m, [-0.5, 0, 0.5], [0.5, 0, 0.5], [0.5, 0, -0.5], [-0.5, 0, -0.5]);
    return q.done(G);
  };
  w.decal = dq("decal");
  w.wetmark = dq("wetmark");
  w.redmark = dq("redmark");
  w.car = car(G, 0);
  w.carH = car(G, 1);
  w.carT = car(G, 2);
  w.faceH = nose(G, 1);
  w.faceT = nose(G, 2);
  return w;
}
const CW = 2.8, CL = 20;
function car(G, end) {
  const g = new Geo(), x0 = -CL + 0.25, x1 = -0.05, z = CW / 2;
  const U = (x) => (x + CL) / CL;
  g.quad("side", [x0, 0.98, z], [x1, 0.98, z], [x1, 3.62, z], [x0, 3.62, z], [[U(x0), 0], [U(x1), 0], [U(x1), 1], [U(x0), 1]], 1200);
  g.quad("side", [x1, 0.98, -z], [x0, 0.98, -z], [x0, 3.62, -z], [x1, 3.62, -z], [[U(x0), 0], [U(x1), 0], [U(x1), 1], [U(x0), 1]], 1201);
  const pf = [[z, 3.62], [z * 0.94, 3.80], [z * 0.74, 3.92], [0, 4.02], [-z * 0.74, 3.92], [-z * 0.94, 3.80], [-z, 3.62]];
  g.loft("troof", [pf.map(([a, y]) => [x0, y, a]), pf.map(([a, y]) => [x1, y, a])], { closed: false, cap0: false, cap1: false });
  for (const [x, l] of [[-5, 2.6], [-10, 3.4], [-15, 2.6]]) g.box("troof", x, 4.12, 0, l, 0.34, 1.7);
  const cap = (x, s, m) => {
    const p = [[-z, 0.98], [z, 0.98], ...pf];
    g.push(M4.t(x, 0, 0), M4.ry((s * Math.PI) / 2));
    g.poly(m, p.map(([a, y]) => [a * 1, y]), 0, 0);
    g.pop();
  };
  cap(x0, -1, "dark");
  cap(x1, 1, "dark");
  if (!end || end === 1) for (const zz of [-0.72, 0.72]) g.box("under", -CL + 0.1, 2.0, zz, 0.36, 1.9, 0.1);
  g.box("under", -10, 0.86, 0, CL - 0.6, 0.26, 2.5);
  for (const [x, l, h] of [[-7.2, 1.5, 0.34], [-9.2, 1.7, 0.40], [-11.6, 2.1, 0.36], [-13.2, 0.7, 0.28]]) for (const zz of [-1, 1]) g.box("under", x, 0.86 - h / 2, zz * 0.9, l, h, 0.66);
  for (const b of [-3.2, -16.8]) {
    for (const w of [-1.05, 1.05]) for (const zz of [-0.55, 0.55]) {
      const s = Math.sign(zz);
      g.cyl("wheel", [b + w, 0.45, zz], [b + w, 0.45, zz + 0.1 * s], 0.43, 0.43, 26);
      g.cyl("under", [b + w, 0.45, zz + 0.10 * s], [b + w, 0.45, zz + 0.14 * s], 0.31, 0.31, 20);
      g.cyl("wheel", [b + w, 0.45, zz + 0.14 * s], [b + w, 0.45, zz + 0.36 * s], 0.12, 0.12, 12);
    }
    for (const zz of [-0.92, 0.92]) {
      g.box("under", b, 0.56, zz, 3.1, 0.2, 0.14);
      for (const w of [-1.05, 1.05]) g.box("under", b + w, 0.47, zz, 0.42, 0.36, 0.18);
      for (const e of [-0.18, 0.18]) for (let i = 0; i < 4; i++) g.cyl("wheel", [b + e, 0.62 + i * 0.066, zz], [b + e, 0.655 + i * 0.066, zz], 0.085, 0.085, 12);
    }
    g.cyl("steel", [b - 1.05, 0.45, -0.55], [b - 1.05, 0.45, 0.55], 0.07, 0.07, 8);
    g.cyl("steel", [b + 1.05, 0.45, -0.55], [b + 1.05, 0.45, 0.55], 0.07, 0.07, 8);
  }
  if (end === 0) {
    const y = 4.3;
    for (const zz of [-0.5, 0.5]) {
      g.cyl("steel", [-3, y, zz], [-3.9, y + 0.5, zz * 0.8], 0.03, 0.03, 6);
      g.cyl("steel", [-3.9, y + 0.5, zz * 0.8], [-3.1, y + 1.0, zz * 0.9], 0.03, 0.03, 6);
    }
    g.box("steel", -3.1, y + 1.02, 0, 0.1, 0.04, 1.6);
  }
  return g.done(G);
}
function nose(G, end) {
  const g = new Geo(), x0 = -CL + 0.25, x1 = -0.05, z = CW / 2;
  if (end) {
    const x = end === 1 ? x1 + 0.02 : x0 - 0.02, s = end === 1 ? 1 : -1;
    g.push(M4.t(x, 0, 0), M4.ry((s * Math.PI) / 2));
    g.quad("sign", [-z, 0.80, 0], [z, 0.80, 0], [z, 3.92, 0], [-z, 3.92, 0]);
    for (const q of [-1, 1]) {
      g.cyl("dark", [q * 0.98, 1.42, 0], [q * 0.98, 1.42, 0.05], 0.155, 0.155, 16);
      g.cyl(end === 1 ? "headl" : "taill", [q * 0.98, 1.42, 0.05], [q * 0.98, 1.42, 0.075], 0.145, 0.145, 18);
      if (end === 1) g.cyl("headl", [q * 0.3, 3.72, 0], [q * 0.3, 3.72, 0.05], 0.10, 0.10, 14);
    }
    g.box("under", 0, 0.68, 0.0, 2.5, 0.5, 0.3);
    g.pop();
  }
  return g.done(G);
}
const BODY = [0.96, 0, 0, 0.34], CREAM = [0.16, 0, 0.16, 0], GLASS = [0, 0, 0.42, 0];
export function sideTex(G, v, empty = false) {
  const W = 2560, H = 352, p = new Plate(W, H), px = W / 20, Y = (y) => H - ((y - 0.98) / 2.64) * H;
  const R = (ink, x, y0, w, y1, r = 0) => p.fill(ink, (c) => rrect(c, x * px, Y(y1), w * px, Y(y0) - Y(y1), r));
  R(BODY, 0, 0.9, 20, 3.7);
  R(CREAM, 0, 1.86, 20, 3.02);
  R([0.98, 0, 0, 0.7], 0, 1.83, 20, 1.87);
  R([0.98, 0, 0, 0.7], 0, 3.0, 20, 3.04);
  let k = 0;
  const who = (x, w, stand) => {
    if (empty) return;
    const n = stand ? 2 : 3;
    for (let i = 0; i < n; i++) {
      const s = ++k * 7 + v * 131;
      if (rnd(s, 1) < 0.3) continue;
      passenger(p, (x + w * ((i + 0.5) / n) + (rnd(s, 2) - 0.5) * 0.12) * px, Y(stand ? 1.55 : 1.62), px, s, stand);
    }
  };
  const glass = (x, y0, w, y1, stand) => {
    R([0.9, 0, 0, 0.72], x - 0.045, y0 - 0.045, w + 0.09, y1 + 0.045, 9);
    R(GLASS, x, y0, w, y1, 6);
    p.save();
    p.clip((c) => rrect(c, x * px, Y(y1), w * px, Y(y0) - Y(y1), 6));
    R([0, 0, 0.18, 0], x, y1 - 0.22, w, y1);
    who(x, w, stand);
    if (!stand) for (let q = 0.18; q < w; q += 0.36) {
      p.line([0.5, 0.05, 0.3, 0.3], 4, (c) => (c.moveTo((x + q) * px, Y(y1)), c.lineTo((x + q) * px, Y(y1 - 0.20))));
      p.line([0.4, 0.05, 0.3, 0.3], 4, (c) => c.arc((x + q) * px, Y(y1 - 0.27), 8, 0, 7));
    }
    p.restore();
  };
  for (const c of [2.5, 7.5, 12.5, 17.5]) {
    R([0.98, 0, 0, 0.8], c - 0.72, 0.98, 1.44, 3.16);
    R([0.92, 0, 0, 0.22], c - 0.68, 1.0, 0.67, 3.12);
    R([0.92, 0, 0, 0.22], c + 0.01, 1.0, 0.67, 3.12);
    R(CREAM, c - 0.68, 1.86, 0.67, 3.02);
    R(CREAM, c + 0.01, 1.86, 0.67, 3.02);
    glass(c - 0.58, 1.78, 0.47, 2.86, true);
    glass(c + 0.11, 1.78, 0.47, 2.86, true);
  }
  for (const [a, b] of [[0.45, 1.6], [3.4, 6.6], [8.4, 11.6], [13.4, 16.6], [18.4, 19.55]]) {
    const n = b - a > 2 ? 2 : 1, w = (b - a) / n;
    for (let i = 0; i < n; i++) glass(a + i * w + 0.07, 1.95, w - 0.14, 2.90, false);
  }
  return G.ink(p.C, p.K);
}
function passenger(p, x, y, s, seed, stand) {
  const r = (k) => rnd(seed, k), A = [0.62, 0, 0.30, 0.34], Bk = [0.70, 0, 0.12, 0.72], t = Math.floor(r(3) * 5), h = (stand ? 1.02 : 0.62 + r(4) * 0.12) * s, w = 0.19 * s, dir = r(5) > 0.5 ? 1 : -1;
  const hy = y - h, hr = 0.098 * s;
  p.fill(A, (c) => {
    c.moveTo(x - w, y + 40);
    c.lineTo(x - w, hy + hr * 2.5);
    c.quadraticCurveTo(x - w * 0.9, hy + hr * 1.6, x - w * 0.3, hy + hr * 1.35);
    c.lineTo(x + w * 0.3, hy + hr * 1.35);
    c.quadraticCurveTo(x + w * 0.9, hy + hr * 1.6, x + w, hy + hr * 2.5);
    c.lineTo(x + w, y + 40);
  });
  p.fill([0.18, 0.14, 0.34, 0], (c) => c.ellipse(x + dir * 3, hy, hr * 0.86, hr * 1.12, 0, 0, 7));
  p.fill(Bk, (c) => {
    if (t === 0) {
      c.ellipse(x - dir * 3, hy - hr * 0.2, hr * 1.12, hr * 1.12, 0, Math.PI * 0.95, Math.PI * 2.05);
      c.lineTo(x + hr * 1.15, hy + hr * 1.5);
      c.lineTo(x + hr * 0.55, hy + hr * 1.5);
      c.lineTo(x + hr * 0.5, hy - hr * 0.2);
      c.lineTo(x - hr * 0.5, hy - hr * 0.35);
      c.lineTo(x - hr * 0.55, hy + hr * 1.5);
      c.lineTo(x - hr * 1.2, hy + hr * 1.5);
    } else if (t === 1) c.ellipse(x - dir * 4, hy - hr * 0.35, hr * 1.02, hr * 0.92, 0, Math.PI, Math.PI * 2);
    else if (t === 2) {
      c.ellipse(x - dir * 5, hy - hr * 0.1, hr * 1.05, hr * 1.2, 0, 0, 7);
    } else if (t === 3) {
      c.ellipse(x, hy - hr * 0.3, hr * 1.1, hr * 0.95, 0, Math.PI, Math.PI * 2);
      c.rect(x + dir * hr * 0.2 - (dir < 0 ? hr * 1.4 : 0), hy - hr * 0.45, hr * 1.4, hr * 0.2);
    } else c.ellipse(x - dir * 3, hy - hr * 0.3, hr * 1.0, hr * 0.98, 0, Math.PI * 0.9, Math.PI * 2.1);
  });
  if (r(6) > 0.80) {
    p.line(A, 0.060 * s, (c) => (c.moveTo(x + dir * w * 0.8, hy + hr * 2.6), c.lineTo(x + dir * w * 1.15, hy + hr * 1.0), c.lineTo(x + dir * w * 1.05, y - (stand ? 1.05 : 0.9) * s)));
  } else p.fill([0.05, 0, 0.05, 0], (c) => c.rect(x + dir * w * 0.25 - 5, hy + hr * 2.6, 12, 18));
}
export function frontTex(G, dest, tail) {
  const W = 512, H = 570, p = new Plate(W, H), px = W / 2.8, Y = (y) => H - (y - 0.8) * px, R = (ink, x, y0, w, y1, r = 0) => p.fill(ink, (c) => rrect(c, (x + 1.4) * px, Y(y1), w * px, Y(y0) - Y(y1), r));
  R(BODY, -1.4, 0.7, 2.8, 4);
  R(CREAM, -1.4, 1.86, 2.8, 3.1);
  for (const [x, w] of [[-1.26, 0.88], [-0.32, 0.64], [0.38, 0.88]]) {
    R([0.9, 0, 0, 0.8], x - 0.04, 2.02, w + 0.08, 3.06, 10);
    R(tail ? [0, 0, 0.36, 0.05] : [0.55, 0, 0.22, 0.45], x, 2.06, w, 3.02, 8);
  }
  if (!tail) p.fill([0.75, 0, 0.1, 0.8], (c) => (c.ellipse(0.82 * px + 1.4 * px, Y(2.62), 26, 32, 0, 0, 7), c.rect(0.5 * px + 1.4 * px, Y(2.35), 118, 90)));
  p.key(4, (c) => (c.moveTo(-0.36 * px + 1.4 * px, Y(1)), c.lineTo(-0.36 * px + 1.4 * px, Y(3.5)), c.moveTo(0.36 * px + 1.4 * px, Y(1)), c.lineTo(0.36 * px + 1.4 * px, Y(3.5))));
  R([0.7, 0, 0, 0.95], -0.56, 3.2, 1.12, 3.5, 4);
  p.font(`40px ${F.dot}`).text([0, 0.35, 0.95, 0], dest, 1.4 * px, Y(3.345));
  return G.ink(p.C, p.K);
}
export function vendTex(G) {
  const p = new Plate(416, 736), R = (i, x, y, w, h, r = 0) => p.fill(i, (c) => rrect(c, x, y, w, h, r));
  R([0, 0, 0.10, 0], 0, 0, 416, 736);
  R([0.55, 0, 0.05, 0.1], 0, 0, 416, 26);
  R([0, 0, 0.02, 0], 22, 44, 372, 380, 6);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) {
    const s = r * 8 + i, x = 34 + i * 45, y = 62 + r * 122, q = rnd(s, 3);
    R(q > 0.66 ? [0.75, 0, 0.05, 0.05] : q > 0.4 ? [0.1, 0.1, 0.85, 0] : q > 0.2 ? [0.55, 0, 0.55, 0.05] : [0.2, 0.1, 0.1, 0.55], x, y + (i % 3 ? 14 : 0), 32, i % 3 ? 62 : 76, 7);
    R([0.05, 0, 0.02, 0], x, y + 34, 32, 14);
    R([0.6, 0, 0, 0.4], x + 4, y + 86, 24, 10, 3);
    p.key(3, (c) => (c.moveTo(24, y + 80), c.lineTo(392, y + 80)));
  }
  R([0.5, 0, 0.05, 0.15], 22, 440, 372, 70, 6);
  R([0.2, 0, 0.05, 0], 300, 452, 74, 44, 5);
  R([0.85, 0, 0, 0.7], 70, 600, 276, 84, 10);
  p.key(5, (c) => rrect(c, 3, 3, 410, 730, 4));
  return G.ink(p.C, p.K);
}
export function arrowTex(G) {
  const c = Object.assign(document.createElement("canvas"), { width: 256, height: 200 }), x = c.getContext("2d");
  x.fillStyle = "#000";
  x.fillRect(0, 0, 256, 200);
  x.fillStyle = "#f00";
  const on = (i, j) => {
    const X = i - 1, Y = Math.abs(j - 7);
    return X >= 0 && ((X >= Y && X < Y + 3 && Y < 7) || (Y < 1.5 && X < 17));
  };
  for (let i = 0; i < 20; i++) for (let j = 0; j < 15; j++) if (on(i, j)) {
    x.beginPath();
    x.arc(12 + i * 12.4, 13 + j * 12.4, 4.9, 0, 7);
    x.fill();
  }
  return G.texture(c);
}
