import { L, D, C, clamp, lerp, ease, seg, sin, cos, PI, TAU, rnd, srnd, hit, last, stab, mouth, at, bop, walk, moves } from "./world.js";
import { fx, lead, count, find } from "./core.js";
import { chars4, column, row, has } from "./text.js";

export const line = (b) => D.lines.find((l) => l.b === b);
const LINES = new Map(D.lines.map((l) => [l.b, chars4(l)]));
export const ln = (b) => LINES.get(b);
export const lineEnd = (b) => {
  const n = line(b).n.at(-1);
  return n[0] + n[1];
};
const SPOKEN = [...D.calls.map((c) => [c[1], c[3]]), ...D.chops.map((c) => [c[1], c[2]])];
export const said = (t0, str) => {
  const n = SPOKEN.find((c) => Math.abs(c[0] - t0) < 0.01)[1], r = [];
  (str.match(/[っッ]?[^っゃゅょッ][ゃゅょ]?/g) || []).forEach((u, i) => [...u].forEach((c, j) => r.push({ c, t: i < n.length ? n[i][0] + j * 0.3 : n.at(-1)[0] + 0.8 * (i - n.length + 1), small: "っゃゅょッ".includes(c) })));
  return r;
};
export const say = (t0, str, o = {}) => (ov, P) => row(ov, said(t0, str), P, { y: -0.34, s: 0.17, fill: C.tomato, ...o });
export const side = (b, o = {}) => (ov, P) => column(ov, ln(b), P, { x: 0.66, y: 0.4, end: lineEnd(b) + 3, ...o });
export const low = (b, o = {}) => (ov, P) => row(ov, ln(b), P, { y: -0.34, s: 0.12, end: lineEnd(b) + 2, ...o });
export const both = (...f) => (ov, P) => f.forEach((g) => g(ov, P));
const chase = (q, k = 1) => (i, n) => ((i + Math.floor(q / 2)) % 4 < 1 ? 1 : 0.12) * k;
const flash = (q) => (i) => 0.25 + 0.9 * Math.exp(-stab(q).u * 0.35) * ((i + stab(q).i) % 2);
export { chase, flash };
const TITLE = ["も", "う", "100", "円"];
const kan = (s) => has(s);

export function part1(w, S) {
  const { mc, coins } = w;
  const coinMacro = (q, u, a, { end = false } = {}) => {
    w.arcade(a, { claw: [-4.3, 2.7, 7.8, 0.2], bulb: 0.05, sign: 0.02, strip: 0.1, room: 0.5, led: "", lamp: u >= 4 ? 1 : 0.1 });
    const k = ease.in(seg(u, -1.5, 0.6)), t = u < -1.5 ? sin(a * 0.35) * 0.04 : 0;
    if (u < 1) coins.put([5.1, -2.6 + t, lerp(6.7, 5.35, k)], 0.3, [0, 0, PI / 2 + (1 - k) * 0.3]);
    return { cam: [[7.7, -1.7, 9.9], [5.0, -2.85, 5.3], 20], L: L.dim({ k: [[-5, 9, 9], 0xffdcb0, 1.6], a: [[7, 0.5, 9], 0xffc27a, u >= 4 ? 40 : 22], at: [4.9, -3, 5], size: 5 }), focus: 5.4, ap: 0.5 };
  };
  S(-1, 0, (q, u, a) => ({ ...coinMacro(q, q, a), cam: [[8.6, -1.75, 12.2], [4.6, -2.75, 5.3], 24], focus: 8.2, ov: (ov, P) => row(ov, TITLE.map((c, i) => ({ c, t: -99 + i })), 0, { y: 0.26, s: 0.24, w: 1.4, fill: C.tomato, wave: 0 }) }));
  S(0, 0, (q, u, a) => ({ ...coinMacro(q, u, a), cam: [[lerp(8.6, 7.7, ease.out(u / 6)), -1.75, lerp(12.2, 9.9, ease.out(u / 6))], [lerp(4.6, 5.0, ease.out(u / 6)), -2.85, 5.3], 21] }));
  S(0, 7, (q, u, a) => {
    w.stageOn(0x0f3b3f);
    const beeps = [0, 1, 2, 3, 4, 5, 6, 7], n = beeps.filter((b) => u >= b).length;
    TITLE.forEach((c, i) => u >= i * 1.5 && w.stand([{ c, t: 7 + i * 1.5 }], q, { x: [-4.4, -1.5, 1.4, 4.4][i], y: 1.6, z: 0, s: 3.1, fill: [C.tomato, C.tomato, C.custard, C.tomato][i], out: C.milk }));
    for (let i = 0; i < 18; i++) w.snow.put([-7 + (14 * (i % 9)) / 8, i < 9 ? 0.6 : 6.4, 0], i % 9 < n + 1 ? 0.24 : 0.1);
    return { cam: [[0, 3.5, 19], [0, 3.5, 0], 27], L: L.st(), focus: 19, ap: 0, fin: () => ({ pix: 54, pal: 1, mask: 0.9 }) };
  });
  S(1, 0, (q, u, a) => {
    const l = lead(q), x = -4.3 + 8.6 * Math.abs((((q / 32) % 2) + 2) % 2 - 1);
    w.arcade(q, { claw: [-x, 1.5, 7.6 - (l.on ? 0.35 : 0), 0.25 + 0.4 * (l.i % 2)], bulb: chase(q, 1.3), hop: 0.4, led: "100円で1回", room: 0.4 });
    return { cam: [[0, 4.4, 40], [0, 4.4, 0], 32], L: L.arc({ k: [[-3, 12, 10], 0xffe2b8, 2.6] }), focus: 40, ap: 0, fin: () => ({ pix: 72, pal: 1, mask: 0.85, exp: 1.2 }) };
  });
  S(3, 0, (q, u, a) => {
    w.stageOn(Math.floor(u / 16) % 2 ? C.tomato : C.custard);
    const b = bop(a, 0, 0.5);
    w.rabbit({ p: [0, b.y, 0], sq: b.sq, ear: [sin(a * 0.8) * 0.5, sin(a * 0.8 + 1) * 0.5], lean: b.rz, arm: [0.6 + b.y, 0.6 + b.y] });
    for (const s of [-1, 1]) w.put(s < 0 ? "chick" : "frog", [s * 3.6, bop(a, 2, 0.5).y, -0.6], 0.9, [0, -s * 0.3, bop(a, 2).rz], bop(a, 2).sq);
    return { cam: [[0, 2.3, 13], [0, 2.1, 0], 27], L: L.st(), focus: 13, ap: 0, fin: () => ({ pix: 60, pal: 1, mask: 0.85 }) };
  });
  S(5, 0, (q, u, a) => {
    const k = ease.io(u / 24), wk = u < 24 ? walk(a, 2) : { foot: [0, 0], lean: 0, y: 0 };
    w.arcade(q, { claw: [-4.3, 2.7, 7.6, 0.2], bulb: chase(q, 1.3), led: "100円で1回", room: 0.4, glass: 0 });
    w.kid({ x: lerp(-17, -0.4, k), y: -7.5 + wk.y * 2, z: 10.4, r: [0, u < 24 ? 1.6 : PI, 0], foot: wk.foot, lean: wk.lean, up: [0.5, 0.5], head: [-0.2, 0, 0] });
    return { cam: [[-5, 1.4, 38], [-3, 1.6, 0], 30], L: L.arc({ k: [[-3, 9, 14], 0xffe2b8, 3] }), focus: 32, ap: 0, fin: () => ({ pix: 84, pal: 1, mask: 0.7, exp: 1.2 }) };
  });
  S(7, 0, (q, u, a) => {
    const d = ease.io(seg(u, 0, 9)), y = lerp(7.6, 4.5, d);
    w.arcade(q, { claw: [1.3, 1.9, y, lerp(0.9, 0.12, ease.io(seg(u, 10, 14)))], bulb: chase(q, 1.2), rabbit: { flop: d }, glass: 0 });
    return { cam: [[1.3, 4.6, 19], [1.3, 4.2, 0], 27], L: L.arc({ k: [[-3, 12, 10], 0xffe2b8, 2.6] }), focus: 17, ap: 0, fin: () => ({ pix: 108, pal: 1, mask: 0.6, exp: 1.15 }) };
  });
  S(8, 0, (q, u, a) => {
    w.arcade(a, { claw: [1.3, 1.9, 7.8, 0.2], bulb: 1, rabbit: { head: [0.05, sin(a * 0.3) * 0.06, 0.06] } });
    const n = [96, 150, 240, 420, 0][Math.min(4, Math.floor(u / 1.5))];
    return { cam: [[lerp(2.2, 1.7, u / 16), 2.4, 12.5], [1.3, 2.35, 1.9], 19], L: L.arc(), focus: 10.2, ap: 1, fin: (P) => ({ pix: n, pal: n ? 1 - Math.min(1, u / 6) : 0, mask: n ? 0.4 : 0 }) };
  });

  S(9, 0, (q, u, a) => {
    w.arcade(q, { claw: [-4.3 + sin(q / 16) * 0.2, 2.7, 7.8, 0.2], bulb: flash(q), led: "もういっかい", signK: 1, sign: 0.85 + 0.35 * hit("kick", q, 0.4), hop: 0.25 });
    w.kid({ x: -1.6, sq: 0.03 * sin(a * 0.4), up: [0.12, 0.2], head: [-0.22, -0.12, 0] });
    const k = ease.io(u / 34);
    return { cam: [[lerp(17, 12, k), lerp(-1.5, 0.5, k), lerp(44, 37, k)], [0.2, 3.4, 0], 32], L: L.arc({ size: 17, at: [0, 0, 4] }), focus: 40, ap: 0.7, fin: (P) => ({ zoom: 1 + 0.02 * hit("kick", P, 0.5) }) };
  });
  S(11, 0, (q, u, a) => {
    w.arcade(q, { claw: [3.4, -1, 7.8, 0.3], hop: 0.45, bulb: 1, led: "もういっかい", mc: true });
    const x = lerp(-4.6, 4.2, ease.io(u / 32));
    return { cam: [[x, 2.3, 7.4], [x + 0.6, 1.5, -1.5], 34], L: L.arc(), focus: 8.4, ap: 0.9 };
  });
  S(13, 0, (q, u, a) => {
    w.arcade(q, { claw: [-4.3, 2.7, 7.8, 0.2], pile: (o) => Math.abs(o.x - 1.3) > 0.8 || o.z < 1, rabbit: { ear: [0.5 * sin(q * 0.8), 0.5 * sin(q * 0.8 + 1.4)], flop: 0.15 + 0.15 * sin(q * 0.4) } });
    w.put("bear", [0.1, -0.4, 4.0], 0.8, [0, PI + 0.2, 0]);
    w.put("chick", [2.4, -0.4, 4.1], 0.72, [0, PI - 0.3, 0]);
    return { cam: [[1.2, 4.1, 11], [1.3, 3.7, 1.9], 21], L: L.arc(), focus: 9.1, ap: 1.4 };
  });
  S(14, 0, (q, u, a) => {
    const k = ease.io(seg(u, 0, 7));
    w.arcade(q, { rabbit: { ear: [0.4 * sin(q * 0.8), 0.4 * sin(q * 0.8 + 1.4)], head: [0.04, 0, 0.09 * sin(q * 0.4)] } });
    return { cam: [[1.9, lerp(4.4, 2.4, k), 9.6], [1.3, lerp(3.9, 2.35, k), 1.9], 20], L: L.arc(), focus: 7.4, ap: 1.1 };
  });
  S(15, 0, (q, u, a) => {
    const e = u < 3 ? 0 : ease.out((u - 3) / 3);
    w.arcade(q, { noR: true, pile: (o) => o.z > 0.4 && Math.abs(o.x - 1.2) > 2.7, bulb: 1 });
    w.kid({ x: 1.1, y: -6.5 - (1 - e) * 1.6, z: 7.9, eye: u > 4 && u < 5.5 ? "shut" : "wide", blush: u > 8 ? 1 : 0, head: [-0.06, 0, 0.1 * sin(q * 0.4)], up: [2.2, 2.2], fwd: [0.5, 0.5] });
    return { cam: [[1.9, 1.7, -3.4], [1.15, 1.25, 6], 30], L: L.arc({ b: [[1.2, 3.2, 3.6], 0xffe0b0, 20], a: [[1, 8.6, 2], 0xffe6bd, 60] }), focus: 8.4, ap: 1 };
  });
  S(16, 0, (q, u, a) => {
    w.arcade(q, { pile: (o) => o.x < -0.2, rabbit: { head: [0.02, 0, 0] } });
    w.kid({ x: 1.3, y: -6.4, z: 8.3, eye: "open", blush: 1, head: [-0.05, 0, 0], up: [2.1, 2.1], fwd: [0.4, 0.4] });
    return { cam: [[lerp(24, 21, ease.io(u / 16)), 2.1, 5.2], [1.3, 1.9, 5.1], 25], L: L.arc({ b: [[8, 4, 10], 0xffb070, 70] }), focus: 20.6, ap: 0.9 };
  });

  S(17, 0, (q, u, a) => {
    w.arcade(a, { pile: (o) => o.z < 3.4 });
    w.kid({ x: -2.6, y: -6.9, z: 9.6, head: [-0.06, -0.25, 0], up: [0.2, 0.2], sq: 0.02 * sin(a * 0.3) });
    return { cam: [[lerp(1.4, 0.7, ease.io(u / 18)), 3.0, 20.5], [0.5, 1.9, 1.9], 21], L: L.arc(), focus: 18.6, ap: 1.1, ov: side(17, { x: 0.68, s: 0.085 }) };
  });
  S(18, 0, (q, u, a) => {
    w.arcade(a, { noR: true, pile: (o) => o.z > 0.4 && Math.abs(o.x - 1.2) > 2.7 });
    w.kid({ x: 1.1, y: -6.45, z: 7.9, eye: u > 5 && u < 7 ? "shut" : u > 2 ? "wide" : "open", blush: ease.out((u - 7) / 4), beak: mouth(q) * 0.7, head: [-0.05, 0.05 * sin(a * 0.3), 0.06], up: [2.2, 2.2], fwd: [0.5, 0.5] });
    return { cam: [[1.2, 1.7, -1.2], [1.1, 1.45, 6], 25], L: L.arc({ b: [[1.2, 3.6, 2.6], 0xffe0b0, 20], a: [[1, 8.6, 2], 0xffe6bd, 60] }), focus: 6.2, ap: 1, ov: side(17, { x: 0.68, s: 0.085 }) };
  });
  S(19, 0, (q, u, a) => {
    const k = ease.io(seg(u, 13, 24));
    w.arcade(a, { rabbit: { ear: [0.25 * sin(a * 0.4), 0.25 * sin(a * 0.4 + 1)], flop: 0.12, head: [0.03, -0.1, 0.05] } });
    return { cam: [[lerp(-0.8, 0.2, k), lerp(4.8, 2.6, k), 9.4], [1.35 - 0.5, lerp(4.0, 2.35, k), 1.9], 21], L: L.arc(), focus: 7.4, ap: 1.1, ov: side(19, { x: -0.62, s: 0.095, fill: C.pink }) };
  });
  S(21, 0, (q, u, a) => {
    w.arcade(a, { noR: true });
    w.kid({ x: 0.6, z: 10.4, r: [0, 0.12, 0], up: [0.3, 1.3], fwd: [0, 0.5], head: [0.38, 0.3, 0], beak: mouth(q) * 0.6, purse: 0.18 * sin(a * 0.5) });
    const s = u > 18 ? Math.abs(sin(((u - 18) / 6) * PI)) * Math.exp(-(u - 18) * 0.1) : 0, [x, y, z] = w.tip(1);
    if (u >= 11) coins.put([x + 0.1, y + 0.75 + s * 1.1, z + 0.3], 0.62 * ease.back((u - 10) / 3), [PI / 2 - 0.25 + s * 3, 0.0, 0]);
    return { cam: [[lerp(3.4, 2.6, u / 32), -2.2, 29], [1.5, -3.0, 10.4], 27], L: L.arc({ b: [[5, 4, 19], 0xffc890, 130], at: [1, -2, 11] }), focus: 17.3, ap: 0.9, ov: side(21, { x: -0.62, s: 0.092, fill: C.tomato }) };
  });
  S(23, 0, (q, u, a) => {
    const n = Math.floor(u / 4);
    w.arcade(a, { bulb: 1, room: Math.max(0.04, 1 - n * 0.15), led: u < 16 ? "100円で1回" : "まもなく閉店" });
    w.kid({ x: -0.4, sq: 0.02 * sin(a * 0.4), head: [-0.1, 0, 0], up: [0.12, 0.12] });
    return { cam: [[-14, 7, 47], [0, 2.6, 0], 34], L: L.arc({ size: 17, h: [0x6f9a9c, 0x3a1a12, Math.max(0.2, 0.75 - n * 0.08)], b: [[-6, 6, 26], 0xffb070, Math.max(0, 110 - n * 18)] }), focus: 45, ap: 0.6, ov: side(23, { x: 0.68, s: 0.09, fill: C.custard, out: C.milk }) };
  });
  S(25, 0, (q, u, a) => {
    const o = u < 26 ? 0.4 + 0.3 * sin(a * 0.42) : 0.75 * Math.exp(-(u - 26) * 0.35) * Math.abs(cos((u - 26) * 1.2)) + 0.1;
    w.arcade(a, { claw: [0, 1.5, 6.2, o], weak: 0.6 + 0.6 * sin(a * 0.9), swing: 0.05 * sin(a * 0.3), pile: (o) => o.z < 1, noR: true, lit: (i) => ((i + Math.floor(a / 2)) % 4 ? 0.2 : 1) });
    return { cam: [[-2.1, 1.5, 11.6], [0.35, 4.7, 1.5], 27], L: L.arc(), focus: 10.5, ap: 0.8, ov: side(25, { x: 0.66, s: 0.085 }) };
  });
  S(27, 0, (q, u, a) => {
    const lift = ease.io(seg(u, 0, 12)), y = lerp(4.0, 7.2, lift), drop = u >= 16, f = drop ? Math.max(0.05, y - 3.1 - ((u - 16) * 0.32) ** 2 * 2.0) : y - 3.1;
    const land = drop && f <= 0.06, x = -0.3;
    w.arcade(a, { claw: [x, 1.8, y, drop ? 0.9 * ease.out((u - 16) / 2) : 0.18], swing: 0.03 * sin(a * 0.5) + (drop ? 0.08 * sin(a) * Math.exp(-(u - 16) * 0.1) : 0), pile: (o) => Math.hypot(o.x - x, o.z - 1.8) > 1.6, rabbit: { head: [0, -0.2, 0] } });
    w.put("chick", [x, f, 1.8], 0.86, [drop && !land ? (u - 16) * 0.25 : 0, 0, land ? 0.35 : 0.04 * sin(a)], land ? 0.25 * Math.exp(-(u - 22) * 0.4) : 0);
    return { cam: [[-3.4, 3.9, 17], [0.35, lerp(3.4, 3.5, lift), 1.6], 29], L: L.arc(), focus: 15.6, ap: 0.8, ov: side(27, { x: 0.66, s: 0.095 }) };
  });
  S(29, 0, (q, u, a) => {
    const o = 0.5 - 0.5 * cos((a / 8) * PI * 2), slip = u > 24 ? Math.exp(-(u - 24) * 0.3) * sin((u - 24) * 2.2) * 0.3 : 0;
    w.stageOn(C.custard);
    w.claw({ p: [0, 7.7, 0], s: 1.05, open: 0.1 + o * 0.95 + slip, wire: 8, lit: (i) => ((i + Math.floor(a / 2)) % 2 ? 1 : 0.2), weak: slip });
    w.penguin({ p: [0, 0, 0], s: 1.25, up: [0.35 + o * 1.05 + slip, 0.35 + o * 1.05 + slip], fwd: [0.15, 0.15], beak: mouth(q) * 0.8, eye: u > 12 && u < 14 ? "shut" : u > 24 ? "sad" : "open", head: [-0.12, 0, 0.05 * sin(a * 0.4)] });
    return { cam: [[0, 4.0, 21], [0, 4.35, 0], 25.5], L: L.st(), focus: 20, ap: 0.8, ov: side(29, { x: 0.6, s: 0.095 }) };
  });
  S(31, 0, (q, u, a) => {
    const k = ease.back(seg(u, 2, 7));
    w.arcade(a, { bulb: chase(q), glass: 0 });
    w.kid({ x: 2.2, z: 11.6, r: [0, 0.32, 0], up: [0.25, 0.3 + 2.1 * k], fwd: [0, 0.2 * k], beak: mouth(q) * 0.8, head: [-0.1, 0.05, 0], eye: "open", sq: 0.05 * Math.exp(-u * 0.3) });
    const [tx, ty, tz] = w.tip(1);
    if (u >= 3) coins.put([tx + 0.1, ty + 0.55, tz], 0.72, [PI / 2 - 0.1, 0, 0.1 * sin(a)]);
    return { cam: [[6.5, -4.6, 26], [3.6, -0.6, 11.6], 33], L: L.arc({ b: [[8, 2, 20], 0xffc890, 150], at: [2, -2, 11] }), focus: 14, ap: 0.7, ov: side(31, { x: -0.62, s: 0.11 }) };
  });
  S(32, 0, (q, u, a) => ({ ...coinMacro(q, u - 9, a), cam: [[6.6, -0.6, 10.4], [5.0, -2.75, 5.3], 19], ov: side(31, { x: -0.62, s: 0.11 }) }));

  const btn = (i, d, face) => (q, u, a) => {
    const pr = Math.exp(-Math.max(0, u - 0.5) * 0.35) * (u >= 0.5 ? 1 : 0);
    w.arcade(a, { press: i ? [0, pr] : [pr, 0], bulb: 1, noR: true });
    w.kid({ x: i ? -1.1 : 0.8, z: 9.6, fwd: i ? [1.46 + 0.1 * (1 - pr), 0.1] : [0.1, 1.46 + 0.1 * (1 - pr)], up: [0.12, 0.12], head: [-0.15, 0, 0] });
    return { cam: [[i ? 6.2 : -6.4, 0.6, 9.2], [i ? 1.2 : -1.5, -2.65, 5.8], 27], L: L.arc({ a: [[0, 3, 9], 0xffe6bd, 40], b: [[-6, 2, 14], 0xffb070, 60], at: [0, -2.5, 6], size: 8 }), focus: 7.8, ap: 0.9, fin: (P) => ({ zoom: 1 + 0.03 * Math.exp(-(P - q + u) * 0.4) }) };
  };
  const RX = [at(33), at(33, 8), at(34), at(34, 8)].map((t) => [t, 1.4]), RZ = [at(35), at(35, 8), at(36), at(36, 8)].map((t) => [t, -0.55]);
  const claw1 = (q) => [moves(q, RX) - 4.3, 4.1 + moves(q, RZ)];
  const lag = (q, l, k = 1) => moves(q, l) - moves(q - 1.5, l);
  const ledClaw = (text) => (q, u, a) => {
    const [x, z] = claw1(q);
    w.arcade(a, { claw: [x, z, 7.6, 0.3], swing: -0.14 * lag(q, RX), bulb: chase(q * 2), led: text, ledO: { x: (Math.floor(u / 1) % 6) - 3 }, lit: (i) => ((i + Math.floor(q)) % 2 ? 1 : 0.2) });
    return { cam: [[x * 0.35, 7.6, 24], [x * 0.35, 8.1, 0], 25], L: L.arc(), focus: 20.5, ap: 0.6 };
  };
  S(33, 0, ledClaw("みぎ→"));
  S(33, 8, btn(0));
  S(34, 0, (q, u, a) => {
    const [x, z] = claw1(q);
    w.arcade(a, { claw: [x, z, 7.6, 0.3], swing: -0.16 * lag(q, RX), led: "みぎ→" });
    return { cam: [[x - 3.6, 5.0, 12.4], [x + 0.3, 6.4, z], 30], L: L.arc(), focus: 9.6, ap: 0.8 };
  });
  S(34, 8, btn(0));
  const over = (text) => (q, u, a) => {
    const [x, z] = claw1(q);
    w.arcade(a, { claw: [x, z, 7.2, 0.45], swingZ: 0.16 * lag(q, RZ), glass: 0, led: text, rabbit: { head: [-0.35, 0, 0] } });
    return { cam: [[0.6, 27, 3.4], [0.6, 0, 0.6], 27, 0, 17], L: L.arc({ a: [[1, 8.6, 5], 0xffe6bd, 95] }), focus: 23, ap: 0.8 };
  };
  S(35, 0, over("おく↑"));
  S(35, 8, btn(1));
  S(36, 0, (q, u, a) => {
    const [x, z] = claw1(q);
    w.arcade(a, { claw: [x, z, 7.6, 0.3], swingZ: 0.16 * lag(q, RZ), led: "おく↑", pile: (o) => o.x < 0 });
    return { cam: [[21, 6.2, 5.0], [1.3, 5.5, 2.8], 25], L: L.arc({ b: [[8, 6, 8], 0xffc890, 50] }), focus: 19.5, ap: 0.9 };
  });
  S(36, 8, btn(1));
  S(37, 0, (q, u, a) => {
    const [x, z] = claw1(q), pk = ease.back(seg(u, 0, 4));
    w.arcade(a, { claw: [x, z, 7.4, 0.35], led: "もうちょっと", pile: (o) => o.x < 0.4 });
    w.kid({ x: lerp(12.5, 9.8, pk), y: -6.7, z: 1.9, r: [0, -PI / 2, 0], head: [-0.32, 0, -0.2 - 0.06 * sin(a * 0.5)], eye: "wide", up: [2.0, 2.0], fwd: [0.6, 0.6], lean: -0.05 });
    return { cam: [[-4.6, 3.0, 4.2], [5.8, 2.7, 1.9], 34], L: L.arc({ b: [[5.2, 5, 4.5], 0xffe0b0, 22] }), focus: 11.4, ap: 0.7 };
  });
  S(38, 0, (q, u, a) => {
    const j = [0, 0.18, -0.1, 0.06, 0][Math.min(4, Math.floor(u / 3.2))];
    w.arcade(a, { claw: [1.3 + j, 1.9, lerp(7.0, 6.3, ease.io(u / 16)), 0.7], swing: j * 0.3, led: "もうちょっと", rabbit: { head: [-0.12, 0, 0] } });
    return { cam: [[1.3 + j * 0.5, 4.4, 14.6], [1.3, 4.6, 1.9], 27], L: L.arc(), focus: 12.6, ap: 0.9 };
  });
  const cuts = [
    (q, u, a) => (w.arcade(a, { noR: true, pile: false }), w.kid({ x: 1.1, y: -6.45, z: 7.9, eye: "wide", up: [2.2, 2.2], fwd: [0.5, 0.5] }), { cam: [[1.1, 1.62, 0.9], [1.1, 1.62, 6], 17], L: L.arc({ b: [[1.2, 3.6, 2.6], 0xffe0b0, 20] }), focus: 4.2, ap: 0.8 }),
    (q, u, a) => (w.arcade(a, { claw: [1.3, 1.9, 6.3, 0.75], noR: true, pile: false }), { cam: [[1.3, 2.2, 7.4], [1.3, 4.9, 1.9], 34], L: L.arc(), focus: 6.2, ap: 0.7 }),
    (q, u, a) => (w.arcade(a, { rabbit: {} }), { cam: [[1.3, 2.35, 9], [1.3, 2.35, 1.9], 15], L: L.arc(), focus: 6.3, ap: 0.9 }),
    (q, u, a) => btn(1)(q, 0, a),
  ];
  [0, 4, 8, 10, 12, 13, 14, 15].forEach((s, i) => S(39, s, cuts[i % 4]));
  const grab = (q, u, a, side = 1) => {
    const down = ease.io(seg(u, 5, 9)), up = ease.io(seg(u, 12.5, 16)), y = lerp(6.3, 4.5, down) + up * 0.4;
    w.arcade(a, { claw: [1.3, 1.9, y, lerp(0.75, 0.1, ease.io(seg(u, 9.5, 12)))], carry: up > 0 ? 1 : 0, led: u < 4.5 ? "ストップ!" : "いまだ!", rabbit: { flop: down * 0.9, sq: 0.06 * seg(u, 9.5, 12) }, bulb: u < 4.5 ? 1 : chase(q * 4) });
  };
  S(40, 0, (q, u, a) => {
    grab(q, u, a);
    const f = u < 4.5;
    return { cam: f ? [[1.3, 6.4, 27], [1.3, 6.6, 0], 27] : [[-1.2, 2.1, 12.4], [1.3, lerp(4.5, 3.3, ease.io(seg(u, 5, 9))), 1.9], 32], L: L.arc(), focus: f ? 24 : 10.8, ap: 0.7, fin: (P) => ({ desat: f ? 1 : 0, zoom: f ? 1 + 0.03 * Math.exp(-(P - at(40)) * 0.5) : 1 + 0.12 * ease.in(seg(P, at(40, 10), at(40, 15))), fade: P - at(40) >= 14.9 ? 0 : 1 }), ov: f ? (ov, P) => row(ov, said(at(40), "ストップ!"), P, { y: -0.3, s: 0.2, fill: C.tomato }) : null };
  });

  const carry = (q, { x = 0, y = 7.6, z = 0, s = 1, swing = 0, slip = 0, open = 0.08, wire = 9, r = [0, 0, 0], k = w.K, rab = {} } = {}) => {
    const c = 1.21 * s, d = 4.37 * s + slip;
    w.claw({ p: [x, y, z], s: c, open, wire, swing: [swing, 0], lit: (i) => (((i + Math.floor(q)) % 2) ? 1 : 0.15) }, k);
    return w.rabbit({ p: [x + sin(swing) * d, y - cos(swing) * d, z], s, r: [r[0], r[1], r[2] + swing], arm: [0.7, 0.7], ...rab });
  };
  const sw = (q, k = 0.12) => {
    const t = stab(q);
    return k * (t.i % 2 ? 1 : -1) * Math.exp(-t.u * 0.22) * cos(t.u * 0.5);
  };
  const ears = (q, k = 1) => ({ ear: [k * 0.8 * sin(q * 0.8), k * 0.8 * sin(q * 0.8 - 0.6)], flop: 0.2 + 0.25 * hit("kick", q, 0.4) });
  const punch = (k = 0.035) => (P) => ({ zoom: 1 + k * hit("kick", P, 0.45) + k * 0.6 * hit("snare", P, 0.5) });
  const crowdRow = (q, n, { z = -2, x0 = -8, x1 = 8, s = 0.8, h = 0.6, gap = 0, y = 0, ry = 0, off = 0 } = {}) => {
    for (let i = 0; i < n; i++) {
      const x = lerp(x0, x1, n > 1 ? i / (n - 1) : 0.5);
      if (Math.abs(x) < gap) continue;
      const b = bop(q, (i % 2) * 2, h);
      w.put(i + off, [x, y + b.y * s, z + srnd(i, off) * 0.4], s, [0, ry - x * 0.03, b.rz * (i % 2 ? 1 : -1)], b.sq);
    }
  };
  Object.assign(w, { grab, btn, carry, sw, ears, punch, crowdRow });
  const cap = (b, o) => low(b, { s: 0.17, y: -0.33, ...o });

  S(41, 0, (q, u, a) => {
    w.stageOn(C.custard);
    carry(q, { y: 8.3 + 0.3 * hit("kick", q, 0.4), s: 1.12, swing: sw(q), rab: ears(q) });
    crowdRow(q, 9, { z: -2.4, x0: -9.5, x1: 9.5, gap: 1.9, s: 0.95 });
    crowdRow(q, 10, { z: -5.4, x0: -11, x1: 11, gap: 1, s: 0.95, off: 3 });
    w.stand(ln(41), q, { z: 3.6, s: 2.0, W: 13.4, bounce: 0.35, fill: C.tomato });
    return { cam: [[0, 3.2, 21 - u * 0.05], [0, 3.95, 0], 28], L: L.st(), focus: 19, ap: 0.7, fin: punch() };
  });
  S(42, 0, (q, u, a) => {
    w.stageOn(C.tomato);
    const tall = w.tall(), x = tall ? 0.2 : -2.7;
    carry(q, { x: tall ? 0.2 : 4.0, y: tall ? 11.6 : 6.2, s: 1.15, swing: sw(q, 0.16), r: [0, -0.25, 0], rab: { ...ears(q), eye: "open" } });
    w.stand(ln(42), q, { x, y: 3.1, z: -1.4, s: 1.95, to: 4, fill: C.custard, bounce: 0.3 });
    w.stand(ln(42), q, { x, y: 0.4, z: -1.2, s: 1.95, from: 4, fill: C.custard, bounce: 0.3 });
    return { cam: [[-1.5, 1.5, 15], [0.2, 3.0, 0], 30], L: L.low(), focus: 15, ap: 0.8, fin: punch() };
  });
  S(43, 0, (q, u, a) => {
    w.stageOn(0x17595c);
    const b = (((q % 8) + 8) % 8) / 8, j = Math.max(0, sin(b * PI * 1.25)) * 1.9, up = j > 0.2;
    carry(q, { y: 11.2 + 0.2 * sin(q * 0.4), s: 1.1, swing: 0.08 * sin(q * 0.4), rab: { ...ears(q, 0.6), foot: [0.3 * sin(q * 0.8), -0.3 * sin(q * 0.8)] } });
    w.penguin({ p: [0, j, 0.4], s: 1.05, up: up ? [2.5, 2.5] : [0.7, 0.7], sq: up ? -0.06 : 0.16, head: [-0.42, 0, 0], beak: mouth(q) * 0.8, foot: up ? [0.4, 0.1] : [0, 0], eye: "wide", tail: up ? 0.8 : 0 });
    crowdRow(q, 8, { z: -4, x0: -10, x1: 10, gap: 2, s: 0.8, h: 0.35, off: 1 });
    const l = ln(43);
    return { cam: [[0, 2.8, 23], [0, 4.7, 0], 27], L: L.st(), focus: 22.6, ap: 0.7, fin: punch(0.025), ov: (ov, P) => {
      column(ov, l.slice(0, 5), P, { x: -0.5, y: 0.41, s: 0.155, fill: C.custard });
      column(ov, l.slice(5), P, { x: 0.5, y: 0.41, s: 0.155, fill: C.custard });
    } };
  });
  S(45, 0, (q, u, a) => {
    w.stageOn(0xf4e3c4);
    const n = Math.min(7, Math.floor(u / 2) + 1), H = 1.18, d = u % 2;
    for (let i = 0; i < n; i++) w.put([0, 4, 3, 1, 5, 2, 0][i], [0.35 * sin(i * 2.1 + q * 0.4) * (i / 6), i * H + (i === n - 1 ? (2 - d) * 0.2 : 0), 0], 0.74, [0, 0.3 * srnd(i, 2), 0.08 * sin(q * 0.4 + i)], i === n - 1 ? 0.1 : 0.05);
    const y = n * H - 0.1;
    w.penguin({ p: [0.3 * sin(q * 0.4 + 2), y, 0], s: 0.95, up: [2.7, 2.7], head: [-0.45, 0, 0], beak: mouth(q) * 0.8, eye: "wide", lean: 0.1 * sin(q * 0.8) });
    carry(q, { x: 0, y: 16.3, s: 1, swing: 0.06 * sin(q * 0.5), rab: ears(q, 0.5) });
    crowdRow(q, 6, { z: -4.4, x0: -8, x1: 8, gap: 2, s: 0.8, h: 0.4, off: 2 });
    const k = ease.io(u / 14), l = ln(45);
    return { cam: [[lerp(3, -1, k), lerp(2, 10, k), lerp(17, 20, k)], [0, lerp(3.4, 10.2, k), 0], 35], L: L.st({ at: [0, 5, 0], size: 14 }), focus: 19, ap: 0.6, fin: punch(0.02), ov: (ov, P) => {
      column(ov, l.slice(0, 5), P, { x: -0.52, y: 0.4, s: 0.14, fill: C.tomato });
      column(ov, l.slice(5), P, { x: 0.52, y: 0.4, s: 0.14, fill: C.tomato });
    } };
  });
  S(46, 0, (q, u, a) => {
    w.stageOn(0xf4e3c4);
    const g = 0.5 + 0.16 * sin(q * 0.8) - ease.io(u / 14) * 0.45;
    w.put("chick", [-1.3, 0, 0], 0.62, [0, 0.2, 0], 0.12);
    w.penguin({ p: [-1.3, 1.15, 0], s: 1.1, r: [0, 0.25, 0], up: [0.6, 2.75], head: [-0.5, 0.1, -0.1], beak: mouth(q) * 0.8, eye: "wide", lean: -0.05, sq: -0.04 });
    carry(q, { x: 1.35, y: 9.55 + g, s: 1.15, swing: 0.05 * sin(q * 0.5), rab: ears(q, 0.5) });
    return { cam: [[0.3, 4.3, 14.5], [0.2, 4.35, 0], 25], L: L.low(), focus: 14.4, ap: 0.9, fin: punch(0.02), ov: cap(46, { fill: C.tomato }) };
  });
  S(47, 0, (q, u, a) => {
    w.stageOn(C.tomato);
    const b = bop(q, 0, 0.7);
    w.penguin({ p: [0, b.y, 0], s: 1.2, sq: b.sq, up: [1.6 + b.y, 1.6 + b.y], head: [-0.3, 0, b.rz], beak: mouth(q), eye: u < 16 ? "happy" : "open", tail: b.y });
    w.coinRain(q, at(47) - 8, { n: 90, at: [0, 6, -1], box: [22, 16, 9], floor: 0, s: 0.62, v: 0.7 });
    crowdRow(q, 8, { z: -4.8, x0: -10, x1: 10, gap: 1.5, s: 0.9, off: 4 });
    w.stand(ln(47), q, { z: 4, s: 2.1, W: 11.8, bounce: 0.35, fill: C.custard });
    return { cam: [[0, 2.7, 19], [0, 2.9, 0], 28 - ease.io(u / 32) * 2], L: L.st(), focus: 17.5, ap: 0.8, fin: punch() };
  });
  const BGS = [0x17595c, C.custard, C.tomato, 0x8fc7c4];
  const ring = (q, { bg, k = 0, s = 0.86, mid = "rabbit", spin = 1 } = {}) => {
    const t = stab(q), n = t.i, e = ease.out(Math.min(1, t.u / 2)), turn = (n + e) * 0.262 * spin;
    [[7, 3.3], [13, 6.2], [20, 9.2], [27, 12.4]].forEach(([c, r], j) => {
      const rr = r + (j % 2 ? 1 : -1) * 0.35 * (n % 2 ? 1 - e : e);
      for (let i = 0; i < c; i++) {
        const an = (i / c) * TAU + (j % 2 ? -1 : 1) * turn * (3 / (j + 3)), b = bop(q, (i % 2) * 2, 0.4);
        w.put(j + (j === 1 ? (i % 2) * 2 : 0) + k, [sin(an) * rr, b.y, cos(an) * rr], s, [j % 2 ? 0 : 0, an + (n % 4 > 1 ? PI : 0) * 0, 0], b.sq);
      }
    });
    if (mid === "rabbit") w.rabbit({ p: [0, 0.3, 0], s: 1.15, r: [-0.75, turn * 0.5, 0], arm: [1.2, 1.2], ...ears(q) });
  };
  Object.assign(w, { ring, cap });
  S(49, 0, (q, u, a) => {
    w.stageOn(BGS[0]);
    ring(q, {});
    return { cam: [[0, 33, 4], [0, 0, 0.2], 36, 0.12 * sin(q / 16)], L: L.top({ size: 17 }), focus: 32, ap: 0.4, fin: punch(0.05), ov: say(at(49), "もうもうもうもう", { fill: C.custard, y: -0.37 }) };
  });
  S(50, 0, (q, u, a) => {
    w.stageOn(C.custard);
    ring(q, { k: 2, spin: -1 });
    return { cam: [[0, 21, 13], [0, 0, -0.6], 30], L: L.st({ size: 17 }), focus: 24, ap: 0.7, fin: punch(0.05), ov: say(at(50), "ねえねえねえねえ", { y: -0.37 }) };
  });
  S(51, 0, (q, u, a) => {
    w.stageOn(C.tomato);
    const b = bop(q, 0, 0.8), t = stab(q);
    w.penguin({ p: [0, b.y, 1.5], s: 1.15, sq: b.sq, up: t.i % 2 ? [2.4, 0.5] : [0.5, 2.4], lean: b.rz * 1.4, head: [-0.1, b.rz, 0], beak: 0.5 * hit("kick", q, 0.3), eye: "happy", foot: t.i % 2 ? [0.5, 0] : [0, 0.5], tail: 0.6 });
    crowdRow(q, 6, { z: 0, x0: -8.5, x1: 8.5, gap: 1.4, s: 0.95, h: 0.8 });
    crowdRow(q, 8, { z: -3, x0: -11, x1: 11, s: 0.95, h: 0.8, off: 3 });
    crowdRow(q, 9, { z: -6, x0: -13, x1: 13, s: 0.95, h: 0.8, off: 1 });
    return { cam: [[lerp(-5, 5, ease.io(u / 32)), 1.1, 15], [0, 2.3, 0], 32], L: L.low(), focus: 14, ap: 0.8, fin: punch(0.05), ov: say(at(51), "もうもういっかい", { fill: C.custard, y: -0.37, end: at(52, 4) }) };
  });
  S(53, 0, (q, u, a) => {
    w.stageOn(0x8fc7c4);
    const s1 = 0.34 * sin((q / 8) * PI);
    carry(q, { x: 0, y: 8.0, s: 1.15, swing: s1, rab: { ...ears(q, 1.3), arm: [1.4, 1.4] } });
    [[w.K2, -6, "bear"], [w.K3, 6, "octo"]].forEach(([k, x, n]) => {
      const s2 = -s1;
      w.claw({ p: [x, 8.4, -2.5], s: 1.21, open: 0.1, wire: 9, swing: [s2, 0], lit: 1 }, k);
      w.put(n, [x + sin(s2) * 4.3, 8.4 - cos(s2) * 4.3, -2.5], 1, [0, 0, s2]);
    });
    crowdRow(q, 11, { z: 1.8, x0: -9, x1: 9, s: 0.8, h: 0.9, off: 2, ry: PI });
    return { cam: [[0, 3.6, 19], [0, 4.0, 0], 32], L: L.st(), focus: 19, ap: 0.7, fin: punch(0.05), ov: say(at(53), "もうもうもうもう", { y: -0.37, end: at(54, 4) }) };
  });
  S(55, 0, (q, u, a) => {
    const n = Math.floor(u / 4);
    w.stageOn([C.custard, C.tomato, 0x17595c, 0xf4e3c4][n % 4]);
    const f = 20 - n * 1.5;
    carry(q, { y: 5.2, s: 1.1, swing: 0.1 * (n % 2 ? 1 : -1) * Math.exp(-(u % 4) * 0.5), rab: { ...ears(q, 1.4), arm: [1.6, 1.6], head: [0, n % 2 ? 0.3 : -0.3, 0] } });
    crowdRow(q, 7, { z: -3.5, x0: -8, x1: 8, gap: 1.8, s: 0.9, h: 0.9, off: n });
    return { cam: [[(n % 2 ? 1 : -1) * 4, 2.6, 13], [0, 2.7, 0], f + 4], L: L.st(), focus: 13.4, ap: 0.9, fin: punch(0.05) };
  });
  S(56, 0, (q, u, a) => {
    w.stageOn(C.custard);
    const s = u < 4 ? 0.12 * ease.in(u / 4) : 0.12 + 0.05 * (u - 4) + 0.0085 * Math.max(0, u - 6) ** 3;
    carry(q, { y: 7.2, s: 1.1, slip: s, open: 0.08 + 0.05 * Math.min(8, Math.max(0, u - 5)), swing: 0.02 * sin(q), rab: { ear: [-0.9 * seg(u, 6, 11), -0.9 * seg(u, 6, 11)], flop: -0.15, arm: [0.7 + seg(u, 6, 10), 0.7 + seg(u, 6, 10)] } });
    crowdRow(0, 7, { z: -3.5, x0: -8, x1: 8, gap: 1.8, s: 0.9, h: 0, off: 0 });
    const y = 3.6 - Math.max(0, s - 0.8) * 0.7;
    return { cam: [[1.6, y, 14.5], [0, y, 0], 30, 0.05 * seg(u, 4, 16)], L: L.st(), focus: 14.6, ap: 1, fin: (P) => ({ desat: 0.75 * seg(P, at(56, 4), at(56, 12)), fade: 1 }), ov: (ov, P) => row(ov, [{ c: "あ", t: at(56, 5), small: false }], P, { x: 0.5, y: 0.1, s: 0.42, fill: C.teal }) };
  });
  w.btn = btn;
}
