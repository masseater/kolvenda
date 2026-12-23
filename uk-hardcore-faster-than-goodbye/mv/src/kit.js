import * as T from "three";
import { Build, M } from "./build.js";
import { letters, chars, words, plain } from "./type.js";
import { pal, mixPal, PAL } from "./palette.js";
import { SPS, BAR, line, song, CHOPS } from "./song.js";
import * as PO from "./pose.js";
export { T, Build, M, letters, chars, words, plain, pal, mixPal, PAL, SPS, BAR, line, song, PO };
export const { clamp, lerp, ease, span, back, mixP } = PO;
export const Y = "#ffdc00", K = "#14110f", W = "#fffbe6", PK = "#ff2f7a", OR = "#ff7a1f", TQ = "#1fb5a8";
export const V = 4.8, PI = Math.PI;
const FPS = 172 / 60 * 8;
// Character poses hold for an eighth of a beat; the camera and the world move every frame.
export const hold = (b, o = 0) => { const q = b * 32; return Math.floor(q + 1e-4) / 32 + o; };
export const zr = (c, v = V, z0 = 0) => z0 + v * c.t;
export const zst = (c, st, v = V, z0 = 0) => z0 + v * (st - c.s0 * 16) / SPS;
const blink = (t, p = 0) => { const q = (t * 0.31 + p + 0.13 * Math.sin(t * 0.7)) % 1; return q < 0.035 ? 0 : 1; };
export const mouth = (S, e = {}) => (S.open > 0.05 ? { m: S.vow, mo: S.open } : e.m ? {} : { m: "flat" });
export const puff = (b, p = 0) => { const q = ((b * 2 + p) % 1 + 1) % 1; return q < 0.45 ? { m: "pant", mo: Math.sin((q / 0.45) * PI) } : { m: "flat", mo: 0 }; };
export const face = (S, e = {}, sing = true, p = 0) => ({ open: blink(S.t, p) * (e.open ?? 1), ...e, ...(blink(S.t, p) === 0 ? { open: 0 } : {}), ...(sing && S.open > 0.05 ? mouth(S) : e.m ? {} : puff(S.b, p)) });
export const EF = { will: { ba: 0.55, by: -0.25, open: 0.95 }, worry: { ba: -0.7, by: 0.35, open: 1 }, joy: { ba: -0.1, by: 0.5, open: 1, blush: 0.8 }, tired: { ba: -0.6, by: 0.1, open: 0.62, sweat: 0.01 }, shock: { by: 0.9, ba: -0.3, open: 1.12, small: 0.7 } };
export const M_ = (S, o = {}) => ({ P: PO.run(hold(S.b) * 2 + (o.ph || 0), o.o), x: o.x || 0, y: o.y || 0, z: o.z || 0, yaw: o.yaw || 0, roll: o.roll || 0, pitch: o.pitch || 0, face: face(S, { ...EF[o.e || "will"], ...o.f }, o.sing !== false), fl: o.fl, tint: o.tint, hull: o.hull });
export const J_ = (S, o = {}) => { const ph = hold(S.b) * 2 - 0.25 + (o.ph || 0); return { P: PO.joPony(PO.run(ph, { arm: 0.85, ...o.o }), ph), x: o.x || 0, y: o.y || 0, z: o.z || 0, yaw: o.yaw || 0, roll: o.roll || 0, pitch: o.pitch || 0, face: face(S, { ...EF[o.e || "joy"], ...o.f }, o.sing !== false, 0.4), fl: o.fl, tint: o.tint }; };
export const still = (P, o = {}) => ({ P, ...o });
export const opt = { calm: false };
export const shake = (S, a = 1) => { if (opt.calm) return [0, 0]; const t = S.t; return [a * (0.012 * Math.sin(t * 7.1) + 0.008 * Math.sin(t * 12.7 + 1)), a * (0.012 * Math.sin(t * 8.3 + 2) + 0.007 * Math.sin(t * 15.1) - 0.02 * S.kick)]; };
export const cam = (S, p, t, fov = 40, o = {}) => { const [a, b] = shake(S, o.sh ?? 1); return { p: [p[0], p[1], p[2]], t: [t[0] + a, t[1] + b, t[2] + a * 0.6], fov, roll: o.roll || 0, up: o.up }; };
export const hop = (S, a = 1, sway = 0, fly = 0) => { if (opt.calm) return [0, 0, 0, fly]; const e = S.kick * a, on = S.kickN % 2; return [on ? e : e * 0.25, on ? e * 0.25 : e, sway, fly]; };
// Roadside words: each word stands where the runner is when it is sung.
export function road(c, ln, o = {}) {
  const { v = V, z0 = 0, x = 2.4, y = 0.13, size = 0.95, lead = 0.4, side = 1, front = Y, sd = K, mode = 0, gap = 0.45, y2 = 0, depth = 0.28, colors, rise = 3 } = o;
  let end = -1e9; const key = `rd${c.s0}:${ln.bar}:${ln.s[0][0]}`;
  return words(ln).map((w, i) => {
    const k = `${key}:${i}:${size}`, cf = colors ? colors[i % colors.length] : front;
    const make = () => letters(w.ch, { size, depth, front: cf, side: sd, align: 0, mode, rise, stagger: 0.35 });
    const wd = width(k, make), z = side > 0 ? Math.max(end + gap, zst(c, w.on, v, z0) + lead) : Math.max(end + gap, zst(c, w.on, v, z0) + lead); end = z + wd;
    return { key: k, make, p: [x, y + (i % 2 ? y2 : 0), side > 0 ? z : z + wd], r: [0, (-side * PI) / 2, 0] };
  });
}
const WID = new Map(); export const width = (k, make) => { if (!WID.has(k)) WID.set(k, make().width); return WID.get(k); };
// Words painted on the road, read from behind the runner.
export function painted(c, ln, o = {}) {
  const { v = V, z0 = 0, ahead = 5, size = 1.5, front = W, step = 2.1, x = 0, maxw = 5.6, flip } = o; let end = -1e9; const key = `pt${c.s0}:${ln.bar}:${ln.s[0][0]}`;
  return words(ln).map((w, i) => { const k = `${key}:${i}`, make = () => letters(w.ch, { size, depth: 0.0, front, mode: 1, rise: 2 }), wd = width(k, make), s = Math.min(1.35, maxw / wd), z = Math.max(end, zst(c, w.on, v, z0) + ahead); end = z + step * s; return { key: k, make, p: [x, 0.02, flip ? z + 0.74 * size * s : z], r: [-PI / 2, flip ? 0 : PI, 0], s }; });
}
// Screen lettering held in front of the camera; D sets the depth, so a face can overlap it.
export function hud(c, ln, o = {}) {
  const { rows = 1, size = 0.3, x = 0, y = 0, D = 3, front = Y, sd = K, depth = 0.12, lead = 1.12, align = 0.5, r = 0, ry = 0, mode = 1, from = 0, to = 99, maxw = 3.2, rise = 2.4, only, fit = 1, colors, off } = o;
  const ws = words(ln).slice(from, to), out = [], per = Array.isArray(rows) ? rows : null; const lines = []; if (per) { let q = 0; for (const n of per) { lines.push(ws.slice(q, q + n)); q += n; } } else { const n = Math.ceil(ws.length / rows); for (let i = 0; i < ws.length; i += n) lines.push(ws.slice(i, i + n)); }
  lines.forEach((l, i) => { const k = `hd${c.s0}:${ln.bar}:${ln.s[0][0]}:${from}:${i}`, cf = colors ? colors[i % colors.length] : front; const make = () => letters(l.flatMap((w, j) => [...(j ? [{ c: " ", on: w.on }] : []), ...w.ch]), { size, depth, front: cf, side: sd, align, mode, rise, stagger: 0.25 }); const w = width(k, make), z = Math.min(1, maxw / w); out.push({ key: k, make, hud: [x + (align === 0 ? 0 : 0), y - (i - (lines.length - 1) / 2) * size * lead, D, r, ry, z], fit }); });
  return out;
}
export const slam = (key, text, on, o = {}) => { const { size = 0.5, x = 0, y = 0, D = 3, front = Y, sd = K, depth = 0.16, r = 0, ry = 0, mode = 1, rise = 1.6, maxw = 3.3, align = 0.5, fit = 1, track = 0.02 } = o; const make = () => letters(plain(text, on), { size, depth, front, side: sd, mode, rise, align, track }), w = width(key, make); return { key, make, hud: [x, y, D, r, ry, Math.min(1, maxw / w)], fit }; };
export const world = (key, text, on, p, r, o = {}) => ({ key, make: () => letters(plain(text, on), { size: 1, depth: 0.3, front: Y, side: K, mode: 0, ...o }), p, r, s: o.s || 1 });
export const pick = (n, a) => a[((n % a.length) + a.length) % a.length];
export const balls = (S, n, f) => Array.from({ length: n }, (_, i) => f(i, S));
export const dropY = (b, h) => { const q = ((b % 1) + 1) % 1; return 4 * h * q * (1 - q); };

const GR = []; CHOPS.forEach((q, i) => { const g = GR[GR.length - 1]; if (g && q[0] - g[g.length - 1][0] <= 5) g.push(q); else GR.push([q]); });
// Lettering for the chopped voice: every chop shows its own word from the step it sounds.
export function chopT(S, f, o = {}) { const out = []; for (const g of GR) { const e = g[g.length - 1]; if (S.st < g[0][0] || S.st > e[0] + (o.hold ?? 6) || g[0][0] < (o.from ?? 0)) continue; const ts = g.map((q) => q[2]); g.forEach((q, i) => { if (S.st >= q[0]) { const r = f(i, q[2], ts, S.st - q[0]); if (r) out.push(slam(`ch${o.k || ""}${q[0]}`, q[2], q[0], { rise: 1, maxw: 9, ...r })); } }); } return out; }
const TW = (t) => width("tw" + t, () => letters(plain(t), { size: 1, track: 0.02 }));
// Rows of chopped words, n to a row, each row centred and kept inside the frame.
export const rowT = (o = {}) => (i, t, ts) => { const { n = t === "RUN" ? 1 : t === "FAST" || t === "ER" ? 2 : 3, D = 6, size = 0.7, y = 0.4, x = 0, gap = 1.02, cs = [Y, PK, W], maxw = 3.25, sp = 0.05 } = o, r = Math.floor(i / n), row = ts.slice(r * n, r * n + n), w = row.map(TW), tot = w.reduce((a, b) => a + b, 0) + (n > 2 ? 0.3 : sp) * (n - 1), z = Math.min(size, maxw / tot); let q = x - (tot * z) / 2; for (let k = 0; k < i % n; k++) q += (w[k] + (n > 2 ? 0.3 : sp)) * z; return { D, size: z, x: q + (w[i % n] * z) / 2, y: y - r * gap * z, front: cs[r % cs.length] }; };
export const pairT = rowT;
export function leafRows(key, ln, rows, o = {}) { const { w = 5.4, top = 8.4, st = 1.6, gap = 0.4, colors = [Y], leaf = 0 } = o, ws = words(ln); let q = 0, z = top; return rows.map((n, i) => { const l = ws.slice(q, q + n), k = key + i; q += n; const make = () => letters(l.flatMap((a, j) => [...(j ? [{ c: " ", on: a.on }] : []), ...a.ch]), { size: 1, depth: 0, front: colors[i % colors.length], mode: 1, rise: 2 }), wd = width(k, make), s = Math.min(1.7, w / wd), sy = (o.h || 1.2) / 0.74; z -= 0.74 * sy; const r = { key: k, make, p: [0, 0.03, z], r: [-PI / 2, PI, 0], s: [s, sy, 1], leaf }; z -= gap; return r; }); }
export const each = (c, ln, o = {}) => { const ws = words(ln), S0 = o.S; let k = -1; ws.forEach((w, i) => { if (S0.st >= w.on) k = i; }); if (k < 0) return []; const w = ws[k], key = `ea${c.s0}:${k}`, make = () => letters(w.ch, { size: 1, depth: 0.12, front: pick(k, o.cs || [Y, PK, W]), side: o.sd || K, mode: 1, rise: 1.6 }), wd = width(key, make); return [{ key, make, hud: [o.x || 0, o.y || 0, o.D || 8, 0, 0, Math.min(o.max || 1.25, (o.maxw || 3.35) / wd)] }]; };
export const gate = (key, ln, a, b, Z, cs, X = 0, W0 = 8.6) => [[a, b, 2]].flatMap(() => { const ws = words(ln).slice(a, b); return [ws.slice(0, 2), ws.slice(2)].map((l, i) => { const k = key + i, make = () => letters(l.flatMap((w, j) => [...(j ? [{ c: " ", on: w.on }] : []), ...w.ch]), { size: 1, depth: 0.5, front: cs[i], side: "#2a1238", mode: 1, rise: 2 }), s = Math.min(1.9, W0 / width(k, make)); return { key: k, make, p: [X, i ? 2.25 : 3.95, Z], r: [0, PI, 0], s }; }); });
