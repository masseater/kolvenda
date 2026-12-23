import * as T from "three";
import { Build, M, rng, inst } from "./build.js";
export const CH = 90, STEP = 15, LX = 4.15;
const pick = (r, a) => a[Math.floor(r() * a.length)];
const BRICK = ["#b5533a", "#a8462f", "#c06a4a", "#d2a679", "#c99b63"], PASTEL = ["#ffd9a0", "#f7b8b0", "#bfe3d0", "#a9d3e8", "#fff0cf", "#f3a77c", "#e9e2d2"], DOOR = ["#d3222e", "#0e5f8a", "#ffc928", "#0d6b4e", "#1c1b22", "#ff5f8f", "#e8e2d4"];

export function sash(b, X, y, z, w, h, o = {}) {
  const fr = o.frame || "#fbf7ea", d = 0.05, rnd = o.rnd ?? Math.random(), id = b.id();
  b.box(X - d, y, z, X + 0.02, y + h, z + 0.07, fr, 0, { id, skip: "X" }); b.box(X - d, y, z + w - 0.07, X + 0.02, y + h, z + w, fr, 0, { id, skip: "X" }); b.box(X - d, y + h - 0.07, z, X + 0.02, y + h, z + w, fr, 0, { id, skip: "X" });
  b.box(X - 0.12, y - 0.08, z - 0.07, X + 0.02, y, z + w + 0.07, o.sill || "#e9e1cd", 0, { skip: "X" });
  b.poly([[X - 0.005, y, z], [X - 0.005, y, z + w], [X - 0.005, y + h, z + w], [X - 0.005, y + h, z]], "#3b5570", M.glass, b.id(), rnd);
  b.box(X - 0.04, y + h * 0.5 - 0.03, z + 0.05, X, y + h * 0.5 + 0.03, z + w - 0.05, fr, 0, { id, skip: "XzZ" });
  if (o.bars !== 0) b.box(X - 0.03, y, z + w / 2 - 0.02, X, y + h, z + w / 2 + 0.02, fr, 0, { id, skip: "XyY" });
  if (o.lintel !== 0) b.box(X - 0.03, y + h, z - 0.1, X, y + h + 0.17, z + w + 0.1, o.lintel || "#e9dcc0", 0, { skip: "X" });
}
function house(b, X, z, w, r, kind) {
  const p = kind === "pastel" ? r() < 0.8 : r() < 0.3, c = p ? pick(r, PASTEL) : pick(r, BRICK), m = p ? 0 : M.brick, H = 5.3 + (r() < 0.25 ? 0.5 : 0), D = 7, rs = pick(r, ["#4a4d63", "#53506a", "#5e4a4c", "#3f4a5e"]);
  b.piv(X + 1.5, 0, z + w / 2, r());
  b.poly([[X, 0, z], [X, 0, z + w], [X, H, z + w], [X, H, z]], c, m); b.poly([[X + D, 0, z], [X, 0, z], [X, H, z], [X + D / 2, H + 2.5, z], [X + D, H, z]], c, m); b.poly([[X, 0, z + w], [X + D, 0, z + w], [X + D, H, z + w], [X + D / 2, H + 2.5, z + w], [X, H, z + w]], c, m);
  b.poly([[X - 0.28, H - 0.12, z], [X - 0.28, H - 0.12, z + w], [X + D / 2, H + 2.6, z + w], [X + D / 2, H + 2.6, z]], rs, M.slate); b.poly([[X + D + 0.2, H - 0.12, z + w], [X + D + 0.2, H - 0.12, z], [X + D / 2, H + 2.6, z], [X + D / 2, H + 2.6, z + w]], rs, M.slate);
  b.box(X - 0.34, H - 0.2, z, X - 0.2, H - 0.06, z + w, "#2b2a33", 0);
  b.box(X + D / 2 - 0.09, H + 2.52, z, X + D / 2 + 0.09, H + 2.68, z + w, "#a5523c", 0);
  if (!p && r() < 0.5) b.box(X - 0.03, 2.75, z, X, 2.93, z + w, "#e9dcc0", 0, { skip: "XzZ" });
  const dz = z + (r() < 0.5 ? 0.5 : w - 1.5), dc = pick(r, DOOR), wz = dz < z + w / 2 ? z + 2.0 : z + 0.55, WW = 1.05;
  b.box(X - 0.1, 0, dz - 0.14, X, 2.62, dz + 1.04, "#fbf7ea", 0, { skip: "X" }); b.poly([[X - 0.105, 0.16, dz], [X - 0.105, 0.16, dz + 0.9], [X - 0.105, 2.1, dz + 0.9], [X - 0.105, 2.1, dz]], dc); b.poly([[X - 0.105, 2.18, dz], [X - 0.105, 2.18, dz + 0.9], [X - 0.105, 2.5, dz + 0.9], [X - 0.105, 2.5, dz]], "#3b5570", M.glass, b.id(), r());
  for (const [q, h] of [[0.32, 0.7], [1.2, 0.7]]) for (const s of [0.1, 0.5]) b.box(X - 0.13, q, dz + s, X - 0.1, q + h, dz + s + 0.3, dc, 0, { skip: "X" });
  b.box(X - 0.16, 1.05, dz + 0.3, X - 0.13, 1.11, dz + 0.6, "#ffcf3a"); b.box(X - 0.5, 0, dz - 0.18, X, 0.16, dz + 1.08, "#d8cfba", 0, { skip: "X" });
  if (r() < 0.35) b.slab([[X - 0.75, 2.62], [X, 2.62], [X, 3.0]], "z", dz - 0.25, dz + 1.15, "#4a4d63");
  if (r() < 0.45) {
    const a = wz - 0.15, e = wz + 2.15, q = 0.62, wl = p ? "#fbf7ea" : c;
    b.slab([[X, a], [X - q, a + 0.45], [X - q, e - 0.45], [X, e]], "y", 0, 0.75, wl, p ? 0 : m); b.slab([[X, a - 0.08], [X - q - 0.1, a + 0.4], [X - q - 0.1, e - 0.4], [X, e + 0.08]], "y", 2.45, 2.66, "#fbf7ea");
    b.slab([[X + 0, a + 0.02], [X - q + 0.05, a + 0.48], [X - q + 0.05, e - 0.48], [X, e - 0.02]], "y", 0.75, 2.45, "#3b5570", M.glass); for (const [xx, zz] of [[X - q, a + 0.45], [X - q, e - 0.52], [X - q, (a + e) / 2 - 0.035], [X - 0.03, a], [X - 0.03, e - 0.07]]) b.box(xx, 0.75, zz, xx + 0.07, 2.45, zz + 0.07, "#fbf7ea"); b.box(X - q - 0.02, 1.95, a + 0.45, X - q + 0.04, 2.02, e - 0.45, "#fbf7ea");
  } else { sash(b, X, 0.85, wz, WW, 1.5, { rnd: r() }); if (w > 4.6) sash(b, X, 0.85, wz + 1.35, WW, 1.5, { rnd: r() }); }
  const uw = [[z + 0.65, r()], [z + w - 1.7, r()]]; for (const [q, k] of uw) sash(b, X, 3.3, q, WW, 1.45, { rnd: k });
  if (r() < 0.4) b.box(X - 0.42, 3.02, uw[0][0], X - 0.02, 3.2, uw[0][0] + WW, "#8a5a3a"), [0.15, 0.42, 0.7, 0.92].forEach((q, i) => b.ball(X - 0.22, 3.3, uw[0][0] + q, 0.14, ["#ff4f7d", "#ffd23a", "#3f9b57", "#ff7a3a"][i], 0, 5));
  b.tube([[X - 0.1, 0, z + w - 0.12], [X - 0.1, H - 0.1, z + w - 0.12]], 0.05, "#2b2a33", 0, 6);
  if (r() < 0.75) { const cz = z + (r() < 0.5 ? 0.1 : w - 1.0); b.box(X + D / 2 - 0.4, H + 1.6, cz, X + D / 2 + 0.4, H + 3.9, cz + 0.9, c, M.brick); b.box(X + D / 2 - 0.48, H + 3.9, cz - 0.08, X + D / 2 + 0.48, H + 4.08, cz + 0.98, "#e9dcc0"); for (const q of [0.2, 0.65]) b.tube([[X + D / 2, H + 4.05, cz + q], [X + D / 2, H + 4.65, cz + q]], [0.13, 0.1], "#d2734c", 0, 8); if (r() < 0.6) { const ty = H + 5.2; b.tube([[X + D / 2 + 0.3, H + 3, cz + 0.45], [X + D / 2 + 0.3, ty, cz + 0.45]], 0.025, "#2b2a33", 0, 4); for (const q of [-0.5, -0.2, 0.1, 0.4]) b.box(X + D / 2 + 0.28, ty - 0.12, cz + 0.45 + q, X + D / 2 + 0.32, ty - 0.08, cz + 0.47 + q, "#2b2a33"); b.box(X + D / 2 + 0.28, ty - 0.12, cz - 0.1, X + D / 2 + 0.32, ty - 0.08, cz + 1.0, "#2b2a33"); } }
  if (r() < 0.35) { b.ball(X - 0.2, H - 0.9, z + w / 2, 0.26, "#cfd2d8", 0, 6, 1); }
}
const SHOP = [["CHIPPY", "#ffd23a", "#d3222e", "#d3222e"], ["PUB", "#0d3b33", "#ffcf3a", "#0d3b33"], ["LAUNDRETTE", "#2a7fb8", "#fffdf0", "#2a7fb8"], ["BAKERY", "#ff7fa5", "#fffdf0", "#c23b63"], ["RECORDS", "#17140f", "#ffdc00", "#17140f"], ["NEWS", "#1f8a78", "#fffdf0", "#1f8a78"]];
export const signs = [];
function shop(b, X, z, w, r, i, sd) {
  const s = SHOP[i % SHOP.length], c = pick(r, PASTEL), H = 5.9, D = 7;
  b.piv(X + 1.5, 0, z + w / 2, r());
  b.box(X, 0, z, X + D, H, z + w, c, 0, { top: "#6a6478" }); b.box(X - 0.15, H, z, X + 0.2, H + 0.5, z + w, "#fbf7ea");
  b.box(X - 0.08, 0, z + 0.1, X, 2.7, z + w - 0.1, s[3], 0, { skip: "X" }); b.box(X - 0.35, 2.7, z, X, 3.45, z + w, s[1], 0, { skip: "X" });
  b.poly([[X - 0.09, 0.55, z + 0.4], [X - 0.09, 0.55, z + w - 1.6], [X - 0.09, 2.5, z + w - 1.6], [X - 0.09, 2.5, z + 0.4]], "#3b5570", M.glass, b.id(), 0.05); b.box(X - 0.13, 0.5, z + 1.75, X - 0.08, 2.5, z + 1.83, s[3]); b.poly([[X - 0.09, 0.1, z + w - 1.35], [X - 0.09, 0.1, z + w - 0.45], [X - 0.09, 2.4, z + w - 0.45], [X - 0.09, 2.4, z + w - 1.35]], "#3b5570", M.glass, b.id(), 0.05);
  const aw = 1.25, n = 9, dz = (w - 0.2) / n; for (let k = 0; k < n; k++) { const a = z + 0.1 + k * dz, col = k % 2 ? "#fffdf0" : s[1] === "#fffdf0" ? s[2] : s[3]; b.poly([[X - aw, 2.25, a], [X - aw, 2.25, a + dz], [X - 0.1, 2.72, a + dz], [X - 0.1, 2.72, a]], col); b.poly([[X - aw, 2.02, a], [X - aw, 2.02, a + dz], [X - aw, 2.25, a + dz], [X - aw, 2.25, a]], col); }
  for (const q of [z + 0.6, z + w / 2 - 0.5, z + w - 1.6]) sash(b, X, 3.85, q, 1.05, 1.45, { rnd: r(), lintel: 0 });
  signs.push({ t: s[0], x: X - 0.36, y: 2.8, z: z + w / 2, sd, c: s[2], chunk: b.name });
}
export function lamp(b, x, z, s) {
  b.piv(x, 0, z, 0.3); const c = "#2f5d50"; b.tube([[x, 0, z], [x, 0.9, z]], [0.13, 0.1], c, 0, 8); b.tube([[x, 0.85, z], [x, 5.3, z]], [0.065, 0.05], c, 0, 8);
  b.tube([[x, 5.2, z], [x - s * 0.12, 5.62, z], [x - s * 0.45, 5.8, z]], 0.04, c, 0, 6); b.smooth([[0.12, 0], [0.28, 0.06], [0.3, 0.12], [0.1, 0.24]].map(([q, y]) => Array.from({ length: 8 }, (_, j) => [x - s * 0.7 + Math.cos((j / 8) * 6.2832) * q * 1.6, 5.62 + y, z + Math.sin((j / 8) * 6.2832) * q * 0.8])), c); b.poly([[x - s * 0.7 - 0.4, 5.625, z - 0.19], [x - s * 0.7 + 0.4, 5.625, z - 0.19], [x - s * 0.7 + 0.4, 5.625, z + 0.19], [x - s * 0.7 - 0.4, 5.625, z + 0.19]], "#fff6d0", M.lamp, b.id()); b.box(x - s * 0.7 - 0.36, 5.5, z - 0.16, x - s * 0.7 + 0.36, 5.61, z + 0.16, "#fff6d0", M.lamp);
}
export function car(b, x, z, c, r = 0.4) {
  b.piv(x, 0, z, r); const w = 0.82; const body = [[-1.95, 0.35], [-1.9, 0.85], [-1.1, 0.98], [-0.5, 1.5], [1.0, 1.52], [1.7, 1.0], [1.95, 0.92], [1.98, 0.35]].map(([a, y]) => [z - a, y]);
  b.slab(body, "x", x - w, x + w, c); const gl = [[-1.0, 0.99], [-0.45, 1.43], [0.2, 1.44], [0.2, 0.99]], g2 = [[0.3, 0.99], [0.3, 1.44], [0.95, 1.45], [1.55, 0.99]];
  for (const s of [-1, 1]) for (const g of [gl, g2]) { const p = g.map(([a, y]) => [x + s * (w + 0.012), y, z - a]); b.poly(s > 0 ? p : [...p].reverse(), "#3b5570", M.glass, b.id(), 0.99); }
  b.poly([[x - w + 0.08, 1.0, z + 1.1], [x + w - 0.08, 1.0, z + 1.1], [x + w - 0.12, 1.46, z + 0.53], [x - w + 0.12, 1.46, z + 0.53]], "#3b5570", M.glass, b.id(), 0.99);
  b.poly([[x + w - 0.08, 1.04, z - 1.68], [x - w + 0.08, 1.04, z - 1.68], [x - w + 0.12, 1.47, z - 1.06], [x + w - 0.12, 1.47, z - 1.06]], "#3b5570", M.glass, b.id(), 0.99);
  for (const s of [-1, 1]) { for (const q of [-1.25, 1.2]) { b.tube([[x + s * (w - 0.16), 0.32, z + q], [x + s * (w + 0.03), 0.32, z + q]], 0.32, "#17161c", 0, 14); b.tube([[x + s * (w - 0.1), 0.32, z + q], [x + s * (w + 0.05), 0.32, z + q]], 0.18, "#d8d8d8", 0, 10); } b.box(x + s * 0.58 - 0.16, 0.62, z + 1.88, x + s * 0.58 + 0.16, 0.82, z + 1.97, "#fff3b0", M.lamp); b.box(x + s * 0.62 - 0.12, 0.65, z - 2.0, x + s * 0.62 + 0.12, 0.88, z - 1.9, "#d3222e"); }
  b.box(x - 0.3, 0.42, z + 1.93, x + 0.3, 0.54, z + 1.99, "#fffdf0"); b.box(x - 0.3, 0.42, z - 2.02, x + 0.3, 0.54, z - 1.95, "#ffd23a");
}
function phonebox(b, x, z) {
  b.piv(x, 0, z, 0.8); const R = "#e0202c"; b.box(x - 0.46, 0, z - 0.46, x + 0.46, 0.2, z + 0.46, R); for (const a of [-1, 1]) for (const c of [-1, 1]) b.box(x + a * 0.45 - (a > 0 ? 0.12 : 0), 0.2, z + c * 0.45 - (c > 0 ? 0.12 : 0), x + a * 0.45 + (a > 0 ? 0 : 0.12), 2.2, z + c * 0.45 + (c > 0 ? 0 : 0.12), R);
  b.box(x - 0.36, 0.3, z - 0.36, x + 0.36, 2.15, z + 0.36, "#8fb6c2", M.glass, { rnd: 0.02 }); for (let i = 0; i < 7; i++) b.box(x - 0.4, 0.3 + i * 0.3, z - 0.4, x + 0.4, 0.35 + i * 0.3, z + 0.4, R); b.box(x - 0.5, 2.2, z - 0.5, x + 0.5, 2.5, z + 0.5, R); b.box(x - 0.38, 2.27, z - 0.52, x + 0.38, 2.42, z + 0.52, "#fffdf0"); b.box(x - 0.52, 2.27, z - 0.38, x + 0.52, 2.42, z + 0.38, "#fffdf0"); b.box(x - 0.42, 2.5, z - 0.42, x + 0.42, 2.65, z + 0.42, R); b.ball(x, 2.55, z, 0.42, R, 0, 6, 0.5);
}
function postbox(b, x, z) { b.piv(x, 0, z, 0.12); b.tube([[x, 0, z], [x, 0.18, z]], 0.29, "#1c1b22", 0, 14); b.tube([[x, 0.15, z], [x, 1.4, z]], 0.25, "#e0202c", 0, 14); b.tube([[x, 1.38, z], [x, 1.5, z], [x, 1.6, z]], [0.31, 0.3, 0.12], "#e0202c", 0, 14); b.box(x - 0.262, 1.18, z - 0.13, x - 0.2, 1.23, z + 0.13, "#1c1b22"); b.box(x + 0.2, 1.18, z - 0.13, x + 0.262, 1.23, z + 0.13, "#1c1b22"); }
export function bin(b, x, z, c, r = 0.6) { b.piv(x, 0, z, r); b.slab([[x - 0.24, 0.08], [x + 0.24, 0.08], [x + 0.3, 1.0], [x - 0.3, 1.0]], "z", z - 0.27, z + 0.27, c); b.box(x - 0.34, 1.0, z - 0.3, x + 0.34, 1.09, z + 0.3, c); b.tube([[x + 0.2, 0.1, z - 0.3], [x + 0.2, 0.1, z + 0.3]], 0.1, "#17161c", 0, 8); }
export function cone(b, x, z, s = 1, r = 0.7) { b.piv(x, 0, z, r); b.box(x - 0.2 * s, 0, z - 0.2 * s, x + 0.2 * s, 0.05 * s, z + 0.2 * s, "#ff6a1f"); b.tube([[x, 0.04, z], [x, 0.24 * s, z]], [0.15 * s, 0.11 * s], "#ff6a1f", 0, 10); b.tube([[x, 0.24 * s, z], [x, 0.4 * s, z]], [0.11 * s, 0.075 * s], "#fffdf0", 0, 10); b.tube([[x, 0.4 * s, z], [x, 0.62 * s, z]], [0.075 * s, 0.03 * s], "#ff6a1f", 0, 10); }
function beacon(b, x, z) { b.piv(x, 0, z, 0.55); for (let i = 0; i < 7; i++) b.tube([[x, i * 0.4, z], [x, (i + 1) * 0.4, z]], 0.055, i % 2 ? "#fffdf0" : "#1c1b22", 0, 8); b.ball(x, 3.0, z, 0.24, "#ffb21f", M.lamp, 8); }
function busstop(b, x, z, s) { b.piv(x, 0, z, 0.9); b.tube([[x, 0, z], [x, 2.7, z]], 0.045, "#3a3a46", 0, 6); b.box(x - 0.03, 2.15, z - 0.02, x + 0.03, 2.75, z + 0.5, "#e0202c"); }
function road(b, L, W = 3.2, PV = 5.35) {
  b.still(); b.poly([[-W, 0, 0], [-W, 0, L], [W, 0, L], [W, 0, 0]], "#6d6c78", M.road);
  for (const s of [-1, 1]) { const a = Math.min(s * W, s * (W + 0.16)), e = Math.max(s * W, s * (W + 0.16)); b.box(a, 0, 0, e, 0.13, L, "#cfc8b8", 0, { skip: "yzZ" }); const p = s * (W + 0.16), q = s * PV, c = [[p, 0.12, 0], [p, 0.12, L], [q, 0.12, L], [q, 0.12, 0]]; b.poly(s > 0 ? c : c.reverse(), "#b9b2a6", M.slab); for (const o of [0.28, 0.48]) { const x = s * (W - o); b.poly([[x - 0.05, 0.006, 0], [x - 0.05, 0.006, L], [x + 0.05, 0.006, L], [x + 0.05, 0.006, 0]], "#ffd23a", 0, 95); } }
}
const mark = (b, x0, z0, x1, z1, c = "#f6f1e2") => b.poly([[x0, 0.008, z0], [x0, 0.008, z1], [x1, 0.008, z1], [x1, 0.008, z0]], c, 0, 96);
export function chunk(kind, seed) {
  const r = rng(seed), g = new T.Group(), out = {};
  const base = new Build(); base.name = kind; road(base, CH); for (let z = 0; z < CH; z += 6) if (!(z > 40 && z < 48)) mark(base, -0.06, z + 1, 0.06, z + 4);
  for (let i = 0; i < 7; i++) mark(base, -3 + i * 0.9 - 0.05, 43.4, -3 + i * 0.9 + 0.45, 46.2); for (const z of [41.6, 47.9]) mark(base, -2.6, z, 2.6, z + 0.12);
  base.still(); base.tube([[0.9, 0.004, 24], [0.9, 0.014, 24]], 0.36, "#4b4a55", 0, 16); base.tube([[-1.6, 0.004, 71], [-1.6, 0.014, 71]], 0.36, "#4b4a55", 0, 16);
  const props = new Build();
  for (let k = 0; k * STEP < CH; k++) lamp(props, (k % 2 ? -1 : 1) * (LX + 0.45), k * STEP, k % 2 ? -1 : 1);
  for (const s of [1, -1]) { beacon(props, s * 3.65, 42.9); beacon(props, s * 3.65, 46.8); }
  postbox(props, 4.0, 22); phonebox(props, 4.6, 52); phonebox(props, -4.6, 8.5); busstop(props, -3.7, 63, -1); for (const [x, z] of [[4.75, 12], [4.75, 12.8], [-4.8, 33], [4.75, 66], [-4.8, 80], [-4.8, 81]]) bin(props, x, z, pick(r, ["#1f7a4d", "#2b4a8a", "#3a3a46", "#8a4a2a"]), r());
  const cars = new Build();
  for (const [x, z] of [[2.2, 6], [2.2, 33], [2.2, 58.5], [2.2, 79]]) car(cars, x, z, pick(r, ["#ffd23a", "#d3222e", "#2a7fb8", "#eae4d4", "#1f8a78", "#ff8f3a"]), r()); for (const [x, z] of [[-2.2, 18], [-2.2, 67], [-2.2, 86]]) car(cars, x, z, pick(r, ["#eae4d4", "#2a7fb8", "#d3222e", "#7a4fa0"]), r());
  const cm = cars.mesh(); cm.userData.car = 1; out.meshes = [base.mesh(false), props.mesh(), cm];
  for (const s of [1, -1]) {
    const b = new Build(); b.name = kind; if (s < 0) { b.fx = (p) => [-p[0], p[1], p[2]]; b.flip = true; }
    let z = 0, i = 0; while (z < CH - 0.1) { const w = 5; if (kind === "shops" && r() < 0.55 && z < CH - 6) shop(b, 5.35, z, w, r, i++, s); else house(b, 5.35, z, w, r, kind === "brick" ? "brick" : "pastel"); z += w; }
    const m = b.mesh(); m.userData.side = s; out.meshes.push(m);
    const back = new Build(); if (s < 0) { back.fx = (p) => [-p[0], p[1], p[2]]; back.flip = true; } for (let q = 0; q < CH; q += 10) { const h = 7 + r() * 5; back.piv(17, 0, q + 5, r()); const c = pick(r, [...BRICK, ...PASTEL]); back.box(14, 0, q, 21, h, q + 10, c, 0); back.slab([[14 - 0.2, h], [21.2, h], [17.5, h + 2.6]], "z", q, q + 10, "#4a4d63"); back.box(17, h + 1.5, q + 2, 18, h + 4, q + 3, c); for (let k = 1; k < 9; k += 2.4) back.poly([[13.98, h - 2, q + k], [13.98, h - 2, q + k + 1.1], [13.98, h - 0.6, q + k + 1.1], [13.98, h - 0.6, q + k]], "#3b5570", M.glass, back.id(), r()); }
    const bm = back.mesh(); bm.userData.side = s; out.meshes.push(bm);
  }
  for (const m of out.meshes) g.add(m); g.userData.kind = kind; return g;
}
export function terrain(b, x0, x1, y, z0, z1, c, m) { b.still(); b.poly([[x0, y, z0], [x0, y, z1], [x1, y, z1], [x1, y, z0]], c, m); }
export function hillTown(b, r, cx, cz, w, d, h, n, dir = 1) {
  b.still(); for (let i = 0; i < n; i++) { const u = r(), v = i / n, x = cx + (u - 0.5) * w, z = cz + dir * v * d, y = h * Math.pow(v, 0.8) * (1 - Math.pow(Math.abs(u - 0.5) * 1.7, 2)) , H = 5 + r() * 4, W = 4 + r() * 4, c = pick(r, [...PASTEL, ...PASTEL, ...BRICK]); if (y < -1) continue; b.box(x, y - 12, z, x + W, y + H, z + 6, c); b.slab([[x - 0.3, y + H], [x + W + 0.3, y + H], [x + W / 2, y + H + 2.4]], "z", z - 0.2, z + 6.2, pick(r, ["#4a4d63", "#8a4a3a", "#5e4a4c", "#c0593c"])); if (r() < 0.6) b.box(x + 0.6, y + H + 0.5, z + 2, x + 1.4, y + H + 3.4, z + 2.9, c); for (let k = 0.7; k < W - 1; k += 1.7) for (let q = 1; q < H - 1; q += 2.4) b.poly(dir > 0 ? [[x + k + 0.9, y + q, z - 0.02], [x + k, y + q, z - 0.02], [x + k, y + q + 1.2, z - 0.02], [x + k + 0.9, y + q + 1.2, z - 0.02]] : [[x + k, y + q, z + 6.02], [x + k + 0.9, y + q, z + 6.02], [x + k + 0.9, y + q + 1.2, z + 6.02], [x + k, y + q + 1.2, z + 6.02]], "#3b5570", M.glass, b.id(), r()); }
}
function boat(b, x, y, z, c, s = 1, mast = true) { b.still(); const hull = [[-2.4, 0.1], [-2.1, 1.0], [2.6, 1.25], [3.3, 1.35], [2.0, 0.0]]; const R = [-1, -0.92, -0.55, 0, 0.55, 0.92, 1].map((k) => k); const ring = (t) => { const zz = -3 + 6 * t, w = 1.15 * Math.sin(Math.min(1, 0.25 + t * 1.6) * 1.57) * (t > 0.6 ? 1 - Math.pow((t - 0.6) / 0.4, 2) * 0.95 : 1), top = 1.0 + 0.6 * t * t; return [[-w, top], [-w * 0.85, 0.4], [-w * 0.4, 0], [w * 0.4, 0], [w * 0.85, 0.4], [w, top]].map(([a, h]) => [x + a * s, y + (h - 0.35) * s, z + zz * s]); }; b.smooth(Array.from({ length: 9 }, (_, i) => ring(i / 8)), c); b.box(x - 0.6 * s, y + 0.6 * s, z - 1.6 * s, x + 0.6 * s, y + 1.9 * s, z + 0.1 * s, "#fffdf0"); b.box(x - 0.68 * s, y + 1.9 * s, z - 1.7 * s, x + 0.68 * s, y + 2.02 * s, z + 0.25 * s, c); b.poly([[x - 0.45 * s, y + 1.25 * s, z + 0.11 * s], [x + 0.45 * s, y + 1.25 * s, z + 0.11 * s], [x + 0.45 * s, y + 1.75 * s, z + 0.11 * s], [x - 0.45 * s, y + 1.75 * s, z + 0.11 * s]], "#3b5570", M.glass, b.id(), 0.1); if (mast) { b.tube([[x, y + 1.9 * s, z - 0.6 * s], [x, y + 5 * s, z - 0.6 * s]], 0.05 * s, "#5a4632", 0, 6); b.tube([[x, y + 4.8 * s, z - 0.6 * s], [x, y + 1.4 * s, z + 2.8 * s]], 0.015 * s, "#2b2a33", 0, 3); } }
export { boat };
// The bascule bridge crosses a harbour mouth between z=-HALF and z=HALF. Leaves turn about their hinges.
export const HALF = 9;
export function bridge() {
  const g = new T.Group(), r = rng(77), b = new Build();
  for (const s of [-1, 1]) {
    const f = (p) => [p[0], p[1], s * p[2]]; b.fx = f; b.flip = s < 0; b.still();
    b.poly([[-3.2, 0, HALF + 1.6], [-3.2, 0, 60], [3.2, 0, 60], [3.2, 0, HALF + 1.6]], "#6d6c78", M.road); for (const q of [-1, 1]) { b.box(Math.min(q * 3.2, q * 5.4), 0, HALF + 0.2, Math.max(q * 3.2, q * 5.4), 0.14, 60, "#b9b2a6", M.slab, { skip: "yZ" }); }
    for (let z = 14; z < 60; z += 6) mark(b, -0.06, z, 0.06, z + 3); mark(b, -3.0, 12.6, 3.0, 12.95);
    b.box(-60, -7, HALF, 60, -0.02, 62, "#a39a8c", M.brick, { top: "#b9b2a6", skip: "yxXZ" }); b.box(-60, -0.5, HALF - 0.12, 60, 0.04, HALF + 0.4, "#d8cfba"); for (let x = -40; x < 41; x += 5) if (Math.abs(x) > 6) { b.tube([[x, 0, HALF + 1], [x, 0.55, HALF + 1]], [0.2, 0.24], "#1c1b22", 0, 10); b.box(x - 0.18, -5, HALF - 0.3, x + 0.18, -0.4, HALF - 0.1, "#5a4632", M.wood); }
    for (const q of [-1, 1]) { const x = q * 6.4; b.piv(x, 0, HALF + 2, 0.5); b.box(x - 1.3, 0, HALF + 0.7, x + 1.3, 7.2, HALF + 3.3, "#e9dcc0", 0); b.box(x - 1.45, 7.2, HALF + 0.55, x + 1.45, 7.5, HALF + 3.45, "#fbf7ea"); b.box(x - 1.2, 7.5, HALF + 0.8, x + 1.2, 9.2, HALF + 3.2, "#2a7fb8"); for (const u of [-0.9, 0.15]) b.poly([[x + u + 0.8, 7.8, HALF + 0.79], [x + u, 7.8, HALF + 0.79], [x + u, 8.9, HALF + 0.79], [x + u + 0.8, 8.9, HALF + 0.79]], "#3b5570", M.glass, b.id(), 0.2); b.smooth([[1.75, 9.2], [1.75, 9.3], [0.1, 11.2]].map(([w, y]) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => [x + u * w, y, HALF + 2 + v * w])), "#3f5a6a"); b.tube([[x, 11, HALF + 2], [x, 12.6, HALF + 2]], 0.05, "#2b2a33", 0, 5); b.poly([[x, 12.5, HALF + 2], [x, 12.5, HALF + 3.2], [x, 12.1, HALF + 3.1], [x, 11.8, HALF + 2]], "#d3222e"); b.box(x - 1.34, 0, HALF + 1.5, x - 1.3, 2.2, HALF + 2.5, "#2a7fb8"); }
    b.still(); for (const q of [-1, 1]) { b.tube([[q * 3.6, 0, 13.4], [q * 3.6, 1.15, 13.4]], 0.14, "#fffdf0", 0, 10); b.box(q * 3.6 - 0.24, 1.0, 13.15, q * 3.6 + 0.24, 1.5, 13.65, "#d3222e"); b.tube([[q * 3.95, 0, 13.0], [q * 3.95, 2.9, 13.0]], 0.05, "#2b2a33", 0, 6); b.box(q * 3.95 - 0.35, 2.4, 13.0, q * 3.95 + 0.35, 2.95, 13.14, "#1c1b22"); }
  }
  b.fx = (p) => p; b.flip = false; terrain(b, -300, 300, -4.2, -300, 300, "#1f86a8", M.sea);
  g.add(b.mesh());
  const t = new Build(); hillTown(t, r, -46, 34, 60, 60, 26, 70, 1); hillTown(t, r, 46, 34, 60, 60, 20, 60, 1); hillTown(t, r, -50, -40, 60, 60, 22, 50, -1); hillTown(t, r, 50, -40, 60, 60, 26, 60, -1); g.add(t.mesh(false));
  const bo = new Build(); boat(bo, -16, -4.2, 5.8, "#d3222e", 1.1); boat(bo, -26, -4.2, 5.4, "#2a7fb8", 1.0); boat(bo, 17, -4.2, -5.6, "#ffd23a", 1.15); boat(bo, 28, -4.2, 5.5, "#1f8a78", 1.2); bo.tube([[150, -4, 40], [150, 14, 40]], [3, 2], "#fffdf0", 0, 14); bo.tube([[150, 14, 40], [150, 17, 40]], 1.6, "#ffd23a", M.lamp, 12); bo.tube([[150, 17, 40], [150, 19, 40]], [2, 0.2], "#d3222e", 0, 12); bo.box(140, -6, 35, 200, -2.4, 45, "#a39a8c"); g.add(bo.mesh(false));
  g.leaf = [-1, 1].map((s) => { const q = new Build(); q.still(); q.fx = (p) => [p[0], p[1], -s * p[2]]; q.flip = s > 0; const L = HALF; q.box(-3.2, -0.35, 0, 3.2, 0, L - 0.04, "#6d6c78", M.road, { top: "#6d6c78" }); q.box(-3.3, -1.0, 0.3, -2.9, -0.35, L - 1.5, "#2a7fb8"); q.box(2.9, -1.0, 0.3, 3.3, -0.35, L - 1.5, "#2a7fb8"); q.box(-3.2, -0.95, L - 0.3, 3.2, -0.1, L - 0.05, "#ffd23a", M.hazard); for (let z = 1; z < L - 1; z += 2) q.box(-3, -0.8, z, 3, -0.35, z + 0.25, "#2a7fb8"); mark(q, -0.06, 1, 0.06, 3.6); mark(q, -0.06, 5, 0.06, 7.8); for (const x of [-1, 1]) { for (let z = 0.3; z < L; z += 1.2) q.box(x * 3.05 - 0.04, 0, z, x * 3.05 + 0.04, 1.0, z + 0.08, "#fffdf0"); q.box(x * 3.05 - 0.05, 0.95, 0.2, x * 3.05 + 0.05, 1.05, L - 0.1, "#fffdf0"); q.box(x * 3.05 - 0.03, 0.5, 0.2, x * 3.05 + 0.03, 0.56, L - 0.1, "#fffdf0"); } const m = q.mesh(), h = new T.Group(); h.position.set(0, 0, s * L); h.add(m); g.add(h); h.s = s; return h; });
  g.arm = []; for (const s of [-1, 1]) for (const x of [-1, 1]) { const q = new Build(); q.still(); for (let i = 0; i < 7; i++) q.box(0.0 + i * 0.48, -0.05, -0.03, 0.48 + i * 0.48, 0.07, 0.03, i % 2 ? "#fffdf0" : "#e0202c"); q.ball(3.2, 0.08, 0, 0.07, "#ff3a3a", M.glow, 5); const m = q.mesh(), h = new T.Group(); h.position.set(x * 3.6, 1.25, s * 13.4); h.rotation.y = x > 0 ? Math.PI : 0; const h2 = new T.Group(); h2.add(m); h.add(h2); g.add(h); h2.s = s; g.arm.push(h2); }
  g.lights = [-1, 1].map((s) => { const q = new Build(); q.still(); for (const x of [-1, 1]) q.ball(x * 3.95 - 0.17, 2.68, s * 12.94, 0.11, "#ff2a2a", M.glow, 7), q.ball(x * 3.95 + 0.17, 2.68, s * 12.94, 0.11, "#ff2a2a", M.glow, 7); const m = q.mesh(false); g.add(m); return m; });
  g.ship = new T.Group(); { const q = new Build(); boat(q, 0, 0, 0, "#0e5f8a", 1.75); for (let i = 0; i < 6; i++) q.ball((i % 2 ? -1 : 1) * 0.9, 1.9 + i * 0.4, 2.6 - i * 0.7, 0.14, ["#ffd23a", "#ff4f7d", "#fffdf0"][i % 3], M.lamp, 6); g.ship.add(q.mesh()); g.ship.rotation.y = Math.PI / 2; g.add(g.ship); }
  g.open = (a) => { for (const h of g.leaf) h.rotation.x = h.s * a; }; g.bars = (a) => { for (const h of g.arm) h.rotation.z = a; };
  return g;
}
export function station() {
  const g = new T.Group(), b = new Build(), r = rng(5); b.still(); const L = 70;
  b.box(-6, -1.2, -L, 2.6, 0, L, "#c9bda6", M.slab, { skip: "yxzZ" }); b.poly([[2.05, 0.006, -L], [2.05, 0.006, L], [2.2, 0.006, L], [2.2, 0.006, -L]], "#ffd23a"); b.box(2.3, -0.08, -L, 2.68, 0.012, L, "#f2ead6", 0, { skip: "yzZ" });
  terrain(b, 2.6, 9.4, -1.25, -L, L, "#8a8078", M.road); for (const x of [4.2, 6.9]) { for (let z = -L; z < L; z += 0.75) b.box(x - 0.95, -1.24, z, x + 1.35, -1.12, z + 0.26, "#6a5240", 0, { skip: "y" }); for (const q of [-0.5, 0.92]) b.box(x + q - 0.04, -1.12, -L, x + q + 0.04, -0.96, L, "#b9bcc4", 0, { skip: "yzZ" }); }
  const fe = new Build(); fe.still(); fe.box(9.4, -1.2, -L, 9.8, 0.25, L, "#a39a8c", M.brick, { skip: "yzZ" }); for (let z = -L; z < L; z += 2.4) { fe.box(9.52, 0.25, z, 9.66, 1.25, z + 0.12, "#fffdf0"); } fe.box(9.5, 1.1, -L, 9.68, 1.2, L, "#fffdf0"); fe.box(9.5, 0.65, -L, 9.68, 0.73, L, "#fffdf0"); g.fence = fe.mesh(); g.add(g.fence); terrain(b, 9.8, 600, -5, -400, 400, "#1f86a8", M.sea);
  b.box(-10.5, 0, -30, -6, 4.6, 34, "#d98a62", M.brick, { top: "#4a4d63", skip: "y" }); for (let z = -28; z < 32; z += 5) { sash(b, -5.98, 0.9, z, 1.3, 2.0, { rnd: 0.9 }); }
  // mirror windows onto the platform side
  b.poly([[-10.7, 4.5, -30.4], [-10.7, 4.5, 34.4], [-8.2, 6.8, 34.4], [-8.2, 6.8, -30.4]], "#53506a", M.slate); b.poly([[-5.8, 4.5, 34.4], [-5.8, 4.5, -30.4], [-8.2, 6.8, -30.4], [-8.2, 6.8, 34.4]], "#53506a", M.slate);
  const doorX = -5.97; for (let z = -26; z < 32; z += 5) { const gl = (b.k * 7 % 10) / 10; b.box(doorX - 0.05, 0, z, doorX + 0.06, 2.9, z + 1.5, "#fbf7ea", 0, { skip: "x" }); b.poly([[doorX + 0.07, 0.9, z + 1.38], [doorX + 0.07, 0.9, z + 0.12], [doorX + 0.07, 2.75, z + 0.12], [doorX + 0.07, 2.75, z + 1.38]], "#3b5570", M.glass, b.id(), 0.5 + gl * 0.5); b.box(doorX + 0.05, 1.8, z + 0.1, doorX + 0.1, 1.87, z + 1.4, "#fbf7ea"); b.box(doorX + 0.05, 0.9, z + 0.71, doorX + 0.1, 2.8, z + 0.78, "#fbf7ea"); b.box(doorX, 0.1, z + 0.12, doorX + 0.09, 0.85, z + 1.38, "#1f6f8f"); }
  // canopy
  b.poly([[-6, 4.3, -26], [-6, 4.3, 30], [1.3, 3.75, 30], [1.3, 3.75, -26]], "#4a4d63", M.slate); b.poly([[1.3, 3.68, -26], [1.3, 3.68, 30], [-6, 4.2, 30], [-6, 4.2, -26]], "#f2e6c8", M.wood); for (let z = -26; z < 30; z += 0.32) b.slab([[z, 3.8], [z + 0.3, 3.8], [z + 0.3, 3.38], [z + 0.15, 3.24], [z, 3.38]], "x", 1.3, 1.35, (Math.round((z + 26) / 0.32) % 2) ? "#fffdf0" : "#1f6f8f");
  for (let z = -22; z <= 27; z += 7) { b.tube([[-0.4, 0, z], [-0.4, 0.5, z]], [0.17, 0.12], "#1f6f8f", 0, 10); b.tube([[-0.4, 0.5, z], [-0.4, 3.9, z]], 0.075, "#fffdf0", 0, 10); b.tube([[-0.4, 3.0, z], [-0.4, 3.12, z]], 0.13, "#1f6f8f", 0, 10); for (const s of [-1, 1]) b.tube([[-0.4, 3.05, z], [-0.4 + s * 0.35, 3.45, z], [-0.4 + s * 1.0, 3.75, z]], 0.045, "#1f6f8f", 0, 6); }
  for (const z of [-15, -1, 13]) { b.box(-3.2, 0.42, z, -2.6, 0.5, z + 2, "#8a5a3a", M.wood); b.box(-3.26, 0.5, z, -3.18, 1.0, z + 2, "#8a5a3a", M.wood); for (const q of [0.15, 1.75]) b.box(-3.2, 0, z + q, -2.65, 0.42, z + q + 0.1, "#1c1b22"); }
  bin(b, -5, 6, "#1f6f8f"); b.still(); for (const z of [-34, 38]) { b.box(-1.2, 0, z, -1.1, 2.1, z + 0.1, "#fffdf0"); b.box(-1.2, 0, z + 2.6, -1.1, 2.1, z + 2.7, "#fffdf0"); b.box(-1.21, 1.25, z - 0.2, -1.05, 2.05, z + 2.9, "#1f6f8f"); }
  // hanging clock and board
  b.tube([[-0.4, 3.0, 5.5], [0.3, 3.0, 5.5]], 0.04, "#1c1b22", 0, 6); b.tube([[0.1, 3.05, 5.5], [0.1, 3.9, 5.5]], 0.03, "#1c1b22", 0, 6);
  // footbridge with stairs down to the platform at z=-30..-42
  const S = -38, N = 24, rise = 4.8 / N, run = 7.2 / N; for (let i = 0; i < N; i++) b.box(-4.6, 0, S - 7.2 + i * 0 + (0) + i * run, -2.0, 4.8 - i * rise, S - 7.2 + (i + 1) * run, "#c9bda6", 0, { top: "#e6dcc6" }); for (const x of [-4.68, -1.98]) { b.slab([[S - 7.2, 4.8], [S, 0], [S, 1.05], [S - 7.2, 5.85]], "x", x, x + 0.07, "#1f6f8f"); }
  b.box(-4.6, 4.5, S - 10, 9.8, 4.8, S - 7.2, "#c9bda6"); for (const z of [S - 10, S - 7.3]) b.box(z < S - 8 ? -4.6 : -2, 4.8, z, 9.8, 5.95, z + 0.08, "#1f6f8f"); for (const z of [S - 9.6, S - 7.7]) b.box(8.6, -1, z, 9.0, 4.5, z + 0.3, "#1f6f8f");
  b.still(); g.add(b.mesh()); const back = new Build(); hillTown(back, r, -40, -60, 50, 130, 14, 60, 1); g.add(back.mesh(false)); return g;
}
export const PL = 60;
export function seafront() {
  const g = new T.Group(), b = new Build(), r = rng(9); b.still(); const L = PL;
  b.poly([[-5, 0, 0], [-5, 0, L], [3.8, 0, L], [3.8, 0, 0]], "#e2c9a6", M.slab); b.poly([[-9, 0, 0], [-9, 0, L], [-5, 0, L], [-5, 0, 0]], "#d06a55", M.plain); b.box(3.8, -3.4, 0, 4.3, 0.12, L, "#f2ead6", 0, { skip: "xyzZ" });
  for (let z = 0; z < L; z += 2.5) { b.tube([[4.05, 0.1, z], [4.05, 1.12, z]], [0.07, 0.05], "#fffdf0", 0, 7); b.ball(4.05, 1.2, z, 0.09, "#2aa7a0", 0, 6); } for (const y of [0.42, 0.75, 1.06]) b.tube([[4.05, y, 0], [4.05, y, L]], 0.028, "#2aa7a0", 0, 6);
  terrain(b, 4.3, 16, -2.0, 0, L, "#f6d99a", M.sand);
  for (let z = 4; z < L; z += 15) { b.piv(3.3, 0, z, 0.4); b.tube([[3.4, 0, z], [3.4, 4.4, z]], [0.08, 0.05], "#2aa7a0", 0, 8); for (const s of [-1, 1]) { b.tube([[3.4, 4.3, z], [3.4 + s * 0.4, 4.6, z], [3.4 + s * 0.6, 4.3, z]], 0.03, "#2aa7a0", 0, 5); b.ball(3.4 + s * 0.6, 4.15, z, 0.2, "#fff6d0", M.lamp, 7); } }
  for (let k = 0; k < 4; k++) { const z0 = 4 + k * 15; for (let i = 0; i < 15; i++) { const u = i / 15, z = z0 + i, y = 4.3 - Math.sin(u * Math.PI) * 0.8; b.piv(3.4, 0, z, 0.4); const c = ["#ff3d7f", "#ffdc00", "#fffdf0", "#2a9fd6"][i % 4]; b.poly([[3.4, y, z + 0.1], [3.4, y, z + 0.85], [3.4, y - 0.5, z + 0.47]], c); } }
  for (let z = 0, i = 0; z < L; z += 2.5, i++) { const c = ["#ff6f91", "#ffc928", "#35b0c9", "#8bcf8a", "#ff8f4a", "#5a86d8"][i % 6], X = -9, r0 = r(); b.piv(X - 1, 0, z + 1.2, r0); b.box(X - 2.4, 0.15, z + 0.12, X, 2.3, z + 2.38, c, M.stripe, { skip: "y" }); b.poly([[X, 2.3, z + 2.38], [X, 2.3, z + 0.12], [X, 3.35, z + 1.25]], "#fffdf0"); b.poly([[X + 0.25, 2.18, z + 0], [X + 0.25, 3.46, z + 1.25], [X - 2.6, 3.46, z + 1.25], [X - 2.6, 2.18, z + 0]], c); b.poly([[X + 0.25, 3.46, z + 1.25], [X + 0.25, 2.18, z + 2.5], [X - 2.6, 2.18, z + 2.5], [X - 2.6, 3.46, z + 1.25]], c); b.box(X, 0.15, z + 0.7, X + 0.04, 2.0, z + 1.8, "#fffdf0"); b.box(X, 0.15, z + 1.22, X + 0.06, 2.0, z + 1.27, c); b.box(X, 0, z + 0.6, X + 0.5, 0.15, z + 1.9, "#b98a5a"); }
  for (const z of [9, 24, 41, 52]) { b.piv(-3.6, 0, z, r()); b.box(-4.2, 0.4, z, -3.5, 0.48, z + 1.8, "#2aa7a0", M.wood); b.box(-4.26, 0.48, z, -4.18, 0.98, z + 1.8, "#2aa7a0", M.wood); for (const q of [0.15, 1.55]) b.box(-4.2, 0, z + q, -3.55, 0.4, z + q + 0.1, "#1c1b22"); }
  g.add(b.mesh()); return g;
}
export function seaworld() {
  const g = new T.Group(), b = new Build(), r = rng(31); terrain(b, 16, 900, -2.35, -600, 900, "#1f86a8", M.sea); terrain(b, 13, 17.5, -2.1, -600, 900, "#e2b877", M.sand);
  const px = 60, pz = 150; b.still(); b.box(17, 1.2, pz - 3, 130, 1.7, pz + 3, "#fffdf0", 0); for (let x = 20; x < 130; x += 5) for (const z of [-2.4, 2.4]) b.tube([[x, -3, pz + z], [x, 1.3, pz + z]], 0.18, "#3f5a6a", 0, 6); for (let x = 20; x < 130; x += 2.5) b.box(x, 1.7, pz - 3, x + 0.12, 2.8, pz - 2.9, "#fffdf0"); b.box(17, 2.7, pz - 3, 130, 2.82, pz - 2.9, "#fffdf0"); b.box(104, 1.7, pz - 6, 126, 7, pz + 6, "#ffc9d6"); b.smooth([[11, 7], [11, 8], [8, 11], [3, 13], [0.4, 15]].map(([q, y]) => Array.from({ length: 16 }, (_, j) => [115 + Math.cos((j / 16) * 6.2832) * q, y, pz + Math.sin((j / 16) * 6.2832) * q * 0.6])), "#2aa7a0"); b.box(48, 1.7, pz - 2, 54, 5, pz + 2, "#ffdc00", M.stripe); b.tube([[72, 1.7, pz], [72, 16, pz]], [2.6, 1.6], "#ff3d7f", 0, 14); b.tube([[72, 16, pz], [72, 19.5, pz]], [2.2, 0.1], "#ffdc00", 0, 14); for (let i = 0; i < 60; i++) { const a = i * 0.42, y = 15.5 - i * 0.23, q = 3.1 + (15.5 - y) * 0.06; b.box(72 + Math.cos(a) * q - 0.5, y, pz + Math.sin(a) * q - 0.5, 72 + Math.cos(a) * q + 0.5, y + 0.3, pz + Math.sin(a) * q + 0.5, "#fffdf0"); }
  hillTown(b, r, -40, -20, 40, 320, 6, 90, 1); g.add(b.mesh(false));
  const w = new T.Group(); { const q = new Build(); q.still(); const R = 12; for (const z of [-0.7, 0.7]) { q.tube(Array.from({ length: 33 }, (_, i) => [Math.cos((i / 32) * 6.28319) * R, Math.sin((i / 32) * 6.28319) * R, z]), 0.16, "#fffdf0", 0, 5); for (let i = 0; i < 8; i++) q.tube([[0, 0, z], [Math.cos(i * 0.7854) * R, Math.sin(i * 0.7854) * R, z]], 0.09, "#fffdf0", 0, 4); } for (let i = 0; i < 16; i++) q.ball(Math.cos(i * 0.3927) * R, Math.sin(i * 0.3927) * R - 0.9, 0, 0.95, ["#ff3d7f", "#ffdc00", "#2a9fd6", "#fffdf0"][i % 4], 0, 6); w.add(q.mesh(false)); } w.position.set(91, 15, pz); g.add(w); g.wheel = w; const st = new Build(); st.still(); for (const z of [-1.6, 1.6]) for (const s of [-1, 1]) st.tube([[91, 15, pz + z], [91 + s * 6, 1.7, pz + z]], 0.22, "#ff3d7f", 0, 6); g.add(st.mesh(false)); return g;
}
export function gulls(n = 8, seed = 3) { const r = rng(seed), out = []; for (let i = 0; i < n; i++) { const g = new T.Group(), b = new Build(); b.still(); b.smooth([[0.02, -0.32], [0.09, -0.15], [0.1, 0.05], [0.07, 0.2], [0.02, 0.32]].map(([q, z]) => Array.from({ length: 8 }, (_, j) => [Math.cos((j / 8) * 6.2832) * q, Math.sin((j / 8) * 6.2832) * q, z])), "#fffdf0"); b.box(-0.02, -0.02, 0.3, 0.02, 0.02, 0.4, "#ffab2e"); g.add(b.mesh(false)); g.w = [1, -1].map((s) => { const q = new Build(); q.still(); const W = [[0, 0, 0.12], [0, 0, -0.1], [s * 0.42, 0.05, -0.12], [s * 0.42, 0.05, 0.14]], W2 = [[s * 0.42, 0.05, 0.14], [s * 0.42, 0.05, -0.12], [s * 0.85, 0, -0.25], [s * 0.88, 0, -0.1]]; q.poly(W, "#cfd6de"); q.poly(W2, "#4a4f5c"); const m = q.mesh(false); g.add(m); m.s = s; return m; }); g.r = [r(), r(), r(), r()]; out.push(g); } return out; }
