import { L, D, C, clamp, lerp, ease, seg, sin, cos, PI, TAU, rnd, srnd, hit, last, stab, mouth, at, bop, walk, moves } from "./world.js";
import { fx, lead } from "./core.js";
import { column, row } from "./text.js";
import { ln, side, low, both, chase, flash, lineEnd, said, say } from "./shots1.js";

export function part3(w, S) {
  const { coins, carry, sw, ears, punch, crowdRow, cap, ring, grab, btn, town_: town, lampL, prints_: prints, PALS } = w;
  const shout = (str, t0, o = {}) => say(t0, str, { y: -0.33, s: 0.21, ...o });
  const dash = (q, x, dir, z = 0, o = {}) => {
    const wk = walk(q * 1.5, 3);
    w.penguin({ p: [x, wk.y * 2, z], s: 1.15, r: [0, dir * (PI / 2 - 0.3), 0], foot: wk.foot, lean: wk.lean * 1.5, up: [0.9, 0.9], fwd: [-0.5, -0.5], head: [-0.08, 0, 0], tail: 1.3, eye: "wide", beak: 0.4 + 0.3 * sin(q), purse: 0.5 * sin(q * 1.4), ...o });
  };
  S(113, 0, (q, u, a) => {
    const x = -12 + u * 1.25;
    town(q, x);
    dash(q, x, 1);
    w.flakes(q, { at: [x, 5, 2], box: [30, 14, 18], n: 260, size: 0.1, wind: -0.5 });
    w.arrowAt(0, [x + 5.2 + 0.5 * Math.abs(sin(q * 0.8)), 3.4, -1.5], 1.35, [0, -0.15, 0], C.tomato);
    return { cam: [[x + 1.8, 2.4, 15], [x + 1.6, 3.0, 0], 32], L: L.night({ ...lampL(x), at: [x, 2, 0], size: 13 }), focus: 14.6, ap: 0.8, fin: (P) => ({ ...punch(0.04)(P), exp: 1.2 }), ov: shout("みぎ!", at(113)) };
  });
  S(114, 0, (q, u, a) => {
    const x = 12 - u * 1.25;
    town(q, x);
    dash(q, x, -1);
    w.flakes(q, { at: [x, 5, 2], box: [30, 14, 18], n: 260, size: 0.1, wind: 0.6 });
    w.arrowAt(0, [x - 5.2 - 0.5 * Math.abs(sin(q * 0.8)), 3.4, -1.5], 1.35, [0, 0.15, PI], C.custard);
    return { cam: [[x - 1.8, 1.5, 13], [x - 1.6, 3.0, 0], 36, -0.05], L: L.night({ ...lampL(x), at: [x, 2, 0], size: 13 }), focus: 12.6, ap: 0.8, fin: (P) => ({ ...punch(0.04)(P), exp: 1.2 }), ov: shout("ひだり!", at(114)) };
  });
  S(115, 0, (q, u, a) => {
    const z = 40 - u * 1.9, wk = walk(q * 1.5, 3);
    w.arcade(a, { bulb: chase(q * 2, 1.3), led: "おかえり!", hop: 0.4 });
    w.kid({ x: 0.4, y: -7.5 + wk.y * 5, z, foot: wk.foot, lean: wk.lean * 1.4, up: [0.9, 0.9], fwd: [-0.4, -0.4], tail: 1.2 });
    w.arrowAt(0, [-8.6, 3 + 0.6 * Math.abs(sin(q * 0.8)), 10], 2.6, [-0.7, 0.35, PI / 2], C.custard);
    return { cam: [[2.5, 1.5, 47], [0.4, 1.5, 0], 36], L: L.arc({ size: 20, at: [0, -2, 14], b: [[0, 6, 26], 0xffb070, 120] }), focus: 22 + u, ap: 0.5, fin: punch(0.04), ov: shout("おく!", at(115)) };
  });
  S(116, 0, (q, u, a) => {
    const z = lerp(30, 8.3, ease.io(u / 9)), wk = u < 9 ? walk(q * 1.5, 3) : { foot: [0, 0], lean: 0, y: 0 };
    w.arcade(a, { noR: true, pile: (o) => o.z > 0.4 && Math.abs(o.x - 1.2) > 2.7, hop: 0.4 });
    w.kid({ x: 1.1, y: -6.3 + wk.y * 3, z, r: [0, PI, 0], lean: wk.lean * 1.4, head: [-0.08, 0, 0], eye: "wide", beak: 0.5, up: [1.9, 1.9], fwd: [0.5, 0.5], sq: u > 9 ? 0.12 * Math.exp(-(u - 9) * 0.6) : 0 });
    return { cam: [[1.2, 1.9, -2.2], [1.1, 1.6, 6], 32], L: L.arc({ b: [[1.2, 3.6, 3], 0xffe0b0, 22] }), focus: Math.max(7, z - 1), ap: 0.8, fin: punch(0.04), ov: shout("てまえ!", at(116)) };
  });
  const mv = [[at(117), 1.6], [at(117, 8), -2.4], [at(118), 1.6], [at(118, 8), -0.8]];
  const claw3 = (q) => 1.3 + moves(q, mv, 4);
  const lagX = (q) => moves(q, mv, 4) - moves(q - 1.5, mv, 4);
  const front = (text, tx) => (q, u, a) => {
    w.arcade(a, { claw: [claw3(q), 1.9, 7.4, 0.35], swing: -0.16 * lagX(q), bulb: chase(q * 2, 1.2), led: text, ledO: { x: tx * ((Math.floor(u) % 6) - 3) }, hop: 0.3, lit: (i) => ((i + Math.floor(q)) % 2 ? 1 : 0.2) });
    return { cam: [[tx * 3, 7.6, 24], [0.6, 7.9, 0], 26], L: L.arc(), focus: 21, ap: 0.6, fin: punch(0.04) };
  };
  const near = (text) => (q, u, a) => {
    const x = claw3(q);
    w.arcade(a, { claw: [x, 1.9, 6.8, 0.6], swing: -0.2 * lagX(q), led: text, rabbit: { head: [-0.3, 0, 0] }, hop: 0.3 });
    return { cam: [[x + 0.6, 2.9, 10.4], [x * 0.5 + 0.65, 4.4, 1.9], 38], L: L.arc(), focus: 9, ap: 0.8, fin: punch(0.04) };
  };
  S(117, 0, front("みぎ→", 1));
  S(117, 8, near("←ひだり"));
  S(118, 0, (q, u, a) => btn(0)(q, u, a));
  S(118, 8, front("←ひだり", -1));
  S(119, 0, (q, u, a) => {
    w.arcade(a, { claw: [1.3, 1.9, 6.4, 0.75], led: "おねがい", bulb: 1, noR: true, pile: (o) => o.z > 0.4 && Math.abs(o.x - 1.2) > 2.7 });
    w.kid({ x: 1.1, y: -6.3 + 0.12 * sin(a * 1.2), z: 8.2, eye: "shut", beak: mouth(q) * 0.5, head: [0.12, 0, 0], up: [-0.35, -0.35], fwd: [2.0, 2.0] });
    return { cam: [[1.1, 1.9, -1.0 + u * 0.12], [1.1, 1.45, 6], 25], L: L.arc({ b: [[1.2, 3.6, 2.6], 0xffe0b0, 20] }), focus: 6, ap: 1 };
  });
  S(119, 6, (q, u, a) => {
    w.arcade(a, { claw: [1.3, 1.9, 6.4, 0.75], led: "おねがい", pile: (o) => (w.put(o.k, [o.x, o.y, o.z], o.s, [0.28 + 0.06 * sin(a * 1.5 + o.n), (1.3 - o.x) * 0.12, 0.05 * sin(a + o.n)], 0.05), false), rabbit: { head: [0.2, 0, 0.05 * sin(a)], eye: "shut", fwd: [0.9, 0.9] } });
    return { cam: [[1.0, 3.2, 14.6 - u * 0.1], [0.9, 2.4, 0], 32], L: L.arc(), focus: 12.6, ap: 0.7 };
  });
  [10, 12, 13, 14, 15].forEach((s, i) => S(119, s, (q, u, a) => {
    if (i % 2) {
      w.arcade(a, { claw: [1.3, 1.9, 6.4, 0.75] });
      return { cam: [[1.3, 2.2, 7.4], [1.3, 5.0, 1.9], 34 - i * 2], L: L.arc(), focus: 6.2, ap: 0.7 };
    }
    w.arcade(a, { noR: true, pile: false });
    w.kid({ x: 1.1, y: -6.45, z: 7.9, eye: "wide", up: [2.2, 2.2], fwd: [0.5, 0.5] });
    return { cam: [[1.1, 1.62, 0.9], [1.1, 1.62, 6], 17 - i], L: L.arc({ b: [[1.2, 3.6, 2.6], 0xffe0b0, 20] }), focus: 4.2, ap: 0.8 };
  }));
  S(120, 0, (q, u, a) => {
    const f = u < 4, dn = ease.io(seg(u, 4.5, 8.5)), up = ease.io(seg(u, 12.5, 16)), y = lerp(6.4, 4.5, dn) + up * 0.5, cr = seg(u, 4, 11);
    w.arcade(a, { claw: [1.3, 1.9, y, lerp(0.75, 0.05, ease.io(seg(u, 8.5, 11)))], carry: up > 0 ? 1 : 0, led: f ? "ストップ!" : "せーの!", bulb: f ? 1 : chase(q * 4), rabbit: { flop: dn * 0.9, sq: 0.1 * cr }, pile: (o) => (w.put(o.k, [o.x, o.y, o.z], o.s, [o.r[0], (1.3 - o.x) * 0.15, o.r[2]], 0.28 * cr), false) });
    if (!f) w.kid({ x: -4.2, y: -7.5 - 1.0 * cr, z: 9.4, r: [0, PI - 0.45, 0], sq: 0.2 * cr, up: [0.8 * cr, 0.8 * cr], head: [-0.2, 0, 0] });
    return { cam: f ? [[8, 6.0, 25], [1.0, 6.2, 0], 26] : [[2.6, 2.2, 25], [0.2, 2.4, 0], 32 - 6 * ease.in(seg(u, 8, 15))], L: L.arc({ size: 14 }), focus: f ? 25 : 23, ap: 0.7, fin: (P) => ({ desat: f ? 1 : 0, zoom: f ? 1 + 0.03 * Math.exp(-(P - at(120)) * 0.5) : 1 + 0.12 * ease.in(seg(P, at(120, 10), at(120, 15))), fade: P - at(120) >= 14.9 ? 0 : 1 }), ov: f ? shout("ストップ!", at(120), { s: 0.2, y: -0.3 }) : shout("せーの!", at(120, 4), { s: 0.2, fill: C.custard }) };
  });

  const DL = (x, o = {}) => L.dawn({ at: [x, 12, 2], size: 15, ...o });
  const sky = (q, { x = 0, n = 12, y0 = 4, y1 = 26, z0 = -30, z1 = -6, v = 0.35, s = 1.5, d = 1 } = {}) => {
    w.town.g.visible = true;
    w.town.set({ dawn: d, lit: 0.35 });
    for (let i = 0; i < n; i++) {
      const X = ((((rnd(i, 51) * 80 - q * v * (0.6 + rnd(i, 52))) % 80) + 80) % 80) - 40 + x;
      w.clouds.put([X, lerp(y0, y1, rnd(i, 53)), lerp(z0, z1, rnd(i, 54))], s * (0.8 + rnd(i, 55) * 0.9), [0, srnd(i, 56) * 0.4, 0]);
    }
  };
  const hang = (q, x, y, z, sg, o = {}) => {
    carry(q, { x, y, z, s: 1, swing: sg, wire: 24, rab: { ...ears(q, 1.1), eye: "shut", arm: [1.3, 1.3], ...o.rab } });
    const d = 4.37 + 2.75;
    w.penguin({ p: [x + sin(sg) * d, y - cos(sg) * d, z + 0.1], s: 1, r: [0, 0.15, sg * 1.25], up: [2.78, 2.78], head: [-0.42, 0, 0], beak: mouth(q) * 0.9, eye: "happy", foot: [0.4 * sin(q * 0.8), -0.4 * sin(q * 0.8)], tail: 1, blush: 1, ...o.pen });
  };
  S(121, 0, (q, u, a) => {
    const y = lerp(12, 24, ease.out(u / 9)), x = q * 0.5 - at(121) * 0.5;
    sky(q, { x, n: 16, y0: 7, y1: 24, z0: -26, z1: -8 });
    for (let i = 0; i < 7; i++) w.clouds.put([x - 11 + i * 3.8, 9.5 + srnd(i, 3) - Math.max(0, u - 1) * 0.35, 2 + srnd(i, 4) * 3], 1.7, [0, i, 0]);
    hang(q, x, y, 0, 0.16 * sin(q * 0.4));
    w.coinRain(q, at(121) - 8, { n: 34, at: [x, 18, -1], box: [22, 20, 8], s: 0.45, v: -0.0 + 0.8 });
    return { cam: [[x + 1.6, lerp(9, 17, ease.out(u / 9)), 18.5], [x, lerp(8.6, 19.9, ease.out(u / 9)), 0], 33], L: DL(x, { at: [x, 19, 0] }), focus: 18.6, ap: 0.6, fin: punch(0.045), ov: (ov, P) => {
      column(ov, ln(121).slice(0, 5), P, { x: -0.6, y: 0.41, s: 0.145 });
      column(ov, ln(121).slice(5), P, { x: 0.6, y: 0.41, s: 0.145 });
    } };
  });
  S(122, 0, (q, u, a) => {
    const x = -22 + u * 0.75;
    sky(q, { x, n: 10, y0: 13, y1: 26, z0: -44, z1: -16 });
    hang(q, x, 21.5, -2, -0.24 + 0.1 * sin(q * 0.4), { pen: { r: [0, 0.6, -0.2] } });
    return { cam: [[x + 6.5, 23, 11], [x + 0.6, 16.6, -2.6], 38], L: DL(x, { at: [x, 14, -6], size: 20 }), focus: 15.6, ap: 0.5, fin: punch(0.04), ov: cap(122, { fill: C.tomato, y: -0.37 }) };
  });
  const cloudSeat = (q, x, y, z, s = 2.0) => {
    w.clouds.put([x, y - 0.95 * s * 0.75, z], [s * 1.5, s * 0.95, s * 1.25], [0, 0.2, 0]);
    w.clouds.put([x - 2.4, y - 1.1 * s * 0.75, z - 0.9], s * 0.85, [0, 1.2, 0]);
    w.clouds.put([x + 2.6, y - 1.1 * s * 0.75, z - 0.7], s * 0.85, [0, -0.7, 0]);
  };
  S(123, 0, (q, u, a) => {
    const x = 0, k = ease.back(seg(u, 1, 6)), nz = u > 14 ? 0.12 * Math.abs(sin((u - 14) * 0.8)) : 0;
    sky(q, { x, n: 12, y0: 10, y1: 27, z0: -34, z1: -12 });
    cloudSeat(q, x, 18, 0, 2.2);
    const d = lerp(2.7, 1.32, k) - nz * 0.5;
    w.penguin({ p: [-d, 18 + 0.1 * sin(q * 0.4), 0], s: 1.05, r: [0, PI / 2 - 0.42, 0], head: [0, 0, 0], up: [0.7, 0.7], fwd: [0.9, 0.9], beak: mouth(q) * 0.6, eye: u > 12 ? "happy" : "open", blush: 1, lean: -nz });
    w.rabbit({ p: [d, 18 + 0.1 * sin(q * 0.4), 0], s: 1.08, r: [0, -PI / 2 + 0.42, 0], ...ears(q, 0.6), arm: [0.5, 0.5], fwd: [0.9, 0.9], eye: u > 12 ? "shut" : "open", lean: nz });
    const l = ln(123);
    return { cam: [[lerp(0.8, -0.8, u / 32), 20.2, 12.5 - u * 0.05], [0, 20.1, 0], 31], L: DL(x, { at: [0, 19, 0], size: 9 }), focus: 11.6 - u * 0.05, ap: 0.9, fin: punch(0.025), ov: (ov, P) => {
      column(ov, l.slice(0, 7), P, { x: -0.7, y: 0.43, s: 0.115 });
      column(ov, l.slice(7), P, { x: 0.7, y: 0.43, s: 0.115 });
    } };
  });
  S(125, 0, (q, u, a) => {
    const x = 6 + u * 0.3;
    w.town.g.visible = true;
    w.town.set({ dawn: 1, lit: 0.3 });
    for (let i = 0; i < 6; i++) w.clouds.put([x - 18 + i * 8 - u * 0.25, 9 + srnd(i, 5) * 2, -20 + srnd(i, 6) * 10], 1.8, [0, i, 0]);
    cloudSeat(q, x - 0.4, 22, -9, 2.0);
    w.penguin({ p: [x - 1.5, 22, -8.4], s: 1.05, r: [0, 0.3, 0], up: [0.6, 1.5], fwd: [0.3, 1.0], head: [0.2, -0.2, 0], beak: mouth(q) * 0.8, eye: "happy", bag: true, purse: PI });
    w.rabbit({ p: [x + 1.0, 22.1, -8.8], s: 1.0, r: [0, -0.2, 0], ...ears(q, 0.8), head: [0.2, 0.1, 0], arm: [0.7, 0.7] });
    for (let i = 0; i < 70; i++) {
      const d = q - at(125) + 6 - rnd(i, 1) * 34;
      if (d < 0) continue;
      w.coins.put([x - 2.2 + srnd(i, 2) * d * 0.13, 22.4 - d * 0.35 - d * d * 0.028, -7 + d * 0.12 + srnd(i, 3) * d * 0.1], 0.42, [d * 0.4, i, d * 0.3]);
    }
    return { cam: [[x + 3.4, 29.5, 4.5], [x - 0.6, 21.2, -8.2], 40], L: DL(x, { at: [x, 14, -10], size: 20 }), focus: 15.4, ap: 0.6, fin: punch(0.035), ov: both(side(125, { x: -0.68, y: 0.42, s: 0.13 }), side(126, { x: 0.68, y: 0.42, s: 0.13 })) };
  });
  S(127, 0, (q, u, a) => {
    sky(q, { x: 0, n: 13, y0: 11, y1: 25, z0: -40, z1: -14 });
    cloudSeat(q, 0, 18, 0, 2.2);
    const b = sin(q * 0.4);
    w.penguin({ p: [-1.35, 18, 0.2], s: 1.05, r: [0, 0.2, 0], lean: 0.1 * b, up: [0.3, 0.75], head: [-0.08, 0.2, 0.12 * b], beak: mouth(q) * 0.8, eye: u > 18 ? "happy" : "open", foot: [0.5 + 0.4 * b, 0.5 - 0.4 * b], blush: 1 });
    w.rabbit({ p: [1.35, 18.05, 0.1], s: 1.02, r: [0, -0.2, 0], lean: 0.1 * b, ...ears(q, 0.7), head: [0, -0.1, 0.1 * b], arm: [0.85, 0.3], foot: [0.3 * b, -0.3 * b], eye: u > 18 ? "shut" : "open" });
    return { cam: [[0, 19.6, lerp(11.5, 17, ease.io(u / 30))], [0, 19.9, 0], 31], L: DL(0, { at: [0, 18, 0], size: 12 }), focus: lerp(11.5, 17, ease.io(u / 30)), ap: 0.7, fin: punch(0.025), ov: cap(127, { fill: C.tomato, s: 0.15 }) };
  });

  const parade = (q, x) => {
    town(q, x, { dawn: 1, lit: 0.2 });
    for (let j = 0; j < 3; j++) for (let i = 0; i < 9; i++) {
      const b = bop(q, ((i + j) % 2) * 2, 0.7);
      w.put(i + j * 2, [x - 3.2 - i * 2.3 - j * 0.6, b.y, 1.9 - j * 2.2], 0.86, [0, PI / 2 - 0.35, b.rz], b.sq);
    }
    const b = bop(q, 0, 0.8), wk = walk(q, 2);
    w.penguin({ p: [x, b.y * 0.7, 0], s: 1.15, r: [0, PI / 2 - 0.45, 0], sq: b.sq * 0.6, foot: wk.foot, lean: wk.lean, up: [1.7, 1.7], eye: "happy", beak: 0.6, blush: 1, tail: 1 });
    w.rabbit({ p: [x + 0.05, b.y * 0.7 + 3.75, 0], s: 0.62, r: [0, PI / 2 - 0.45, wk.lean], ...ears(q, 1.3), arm: [1.7, 1.7] });
  };
  S(129, 0, (q, u, a) => {
    const x = -10 + u * 0.36;
    parade(q, x);
    w.coinRain(q, at(129) - 9, { n: 70, at: [x - 2, 7, 2], box: [30, 16, 12], s: 0.36, v: 0.6 });
    return { cam: [[x + 1.5, 2.8, 17], [x - 2.4, 3.3, 0], 34], L: L.dawn({ at: [x - 3, 2, 0], size: 14 }), focus: 17, ap: 0.7, fin: punch(0.05), ov: u >= 16 ? shout("とれたとれた", at(130), { s: 0.17, y: -0.36, end: at(130, 14) }) : shout("とれたとれた", at(129), { s: 0.17, y: -0.36, end: at(129, 14) }) };
  });
  S(131, 0, (q, u, a) => {
    const x = -4 + u * 0.36;
    parade(q, x);
    w.coinRain(q, at(131) - 9, { n: 70, at: [x + 2, 7, 1], box: [16, 16, 14], s: 0.36, v: 0.6 });
    return { cam: [[x + 11.5, 1.1, 6.5], [x - 0.5, 3.3, 0], 34], L: L.dawn({ k: [[9, 4.6, 7], 0xffc089, 3.6], at: [x - 2, 2, 0], size: 14 }), focus: 12.6, ap: 0.8, fin: punch(0.05), ov: shout("とれたとれた", at(131), { s: 0.17, y: -0.36, end: at(131, 14) }) };
  });
  S(133, 0, (q, u, a) => {
    const t = stab(q), n = Math.floor(u / 8);
    w.stageOn(PALS[(t.i + 1) % 6]);
    ring(q, { k: n, spin: n % 2 ? 1 : -1, mid: "" });
    const sp = q * 0.2;
    w.penguin({ p: [-1.15 * cos(sp), 0.2, 1.15 * sin(sp)], s: 0.95, r: [-0.85, 0, 0], up: [1.4, 1.4], eye: "happy", beak: 0.5, blush: 1 });
    w.rabbit({ p: [1.15 * cos(sp), 0.2, -1.15 * sin(sp)], s: 0.95, r: [-0.85, 0, 0], arm: [1.4, 1.4], ...ears(q) });
    return { cam: n % 2 ? [[0, 24, 11], [0, 0, -0.4], 32] : [[0, 33, 4], [0, 0, 0.2], 36, 0.1 * sin(q / 12)], L: L.top({ size: 17 }), focus: n % 2 ? 25.6 : 32, ap: 0.5, fin: punch(0.06), ov: u < 16 ? shout("とれたとれた", at(133), { s: 0.17, y: -0.36, end: at(133, 14) }) : null };
  });
  S(135, 0, (q, u, a) => {
    const t = stab(q), b = bop(q, 0, 1.4);
    w.stageOn(PALS[(t.i + 2) % 6]);
    crowdRow(q, 8, { z: -1, x0: -9, x1: 9, gap: 2.4, h: 1.5, s: 0.95 });
    crowdRow(q, 10, { z: -4, x0: -11, x1: 11, h: 1.5, s: 0.95, off: 2 });
    crowdRow(q, 11, { z: -7, x0: -13, x1: 13, h: 1.5, s: 0.95, off: 4 });
    w.penguin({ p: [-1.3, b.y, 1], s: 1.12, sq: b.sq, r: [0, 0.2, 0], up: [2.3, 1.2], eye: "happy", beak: 0.7, blush: 1, tail: b.y, head: [-0.15, 0, b.rz] });
    w.rabbit({ p: [1.3, b.y, 1], s: 1.12, sq: b.sq, r: [0, -0.2, 0], arm: [1.3, 1.9], ...ears(q, 1.4), eye: "shut", lean: b.rz });
    return { cam: [[lerp(4, -4, ease.io(u / 32)), 1.0, 14.5], [0, 2.9, 0], 34], L: L.low(), focus: 13.6, ap: 0.7, fin: punch(0.06) };
  });

  S(137, 0, (q, u, a) => {
    w.stageOn(C.custard);
    const b = bop(q, 0, 0.9);
    for (const x of [-1.6, 1.6]) for (const y of [0.48, 1.44]) coins.put([x, y, 0], [1.5, 6, 1.5], [0, 0.3 * y * x, 0]);
    w.penguin({ p: [-1.6, 1.92 + b.y, 0], s: 1.12, sq: b.sq, r: [0, 0.25, 0], up: [0.8 + b.y, 1.1], beak: mouth(q), eye: "happy", blush: 1, head: [-0.1, 0.1, b.rz], tail: b.y });
    w.rabbit({ p: [1.6, 1.92 + b.y, 0], s: 1.1, sq: b.sq, r: [0, -0.25, 0], arm: [1.1, 0.8 + b.y], ...ears(q), lean: b.rz });
    crowdRow(q, 10, { z: -4.6, x0: -11, x1: 11, s: 0.9 });
    w.stand(ln(137), q, { z: 4.2, s: 2.0, W: 13, bounce: 0.35, fill: C.tomato });
    return { cam: [[0, 3.6, 21], [0, 3.7, 0], 28], L: L.st(), focus: 19, ap: 0.7, fin: punch() };
  });
  S(138, 0, (q, u, a) => {
    w.stageOn(C.tomato);
    const sp = u * 0.42, b = bop(q, 0, 0.5);
    w.penguin({ p: [-1.5 * cos(sp), b.y, 1.5 * sin(sp)], s: 1.12, r: [0, PI / 2 + sp, 0], up: [1.2, 1.2], fwd: [1.2, 1.2], beak: mouth(q), eye: "happy", blush: 1, tail: 1, head: [-0.1, 0, 0] });
    w.rabbit({ p: [1.5 * cos(sp), b.y, -1.5 * sin(sp)], s: 1.1, r: [0, -PI / 2 + sp, 0], arm: [0.9, 0.9], fwd: [1.2, 1.2], ear: [0.9, 0.9], flop: 0.35 });
    crowdRow(q, 8, { z: -5, x0: -10, x1: 10, s: 0.9, off: 3 });
    return { cam: [[0, 4.4, 15], [0, 2.7, 0], 31], L: L.st(), focus: 14.6, ap: 0.8, fin: punch(), ov: cap(138, { fill: C.custard, y: -0.35 }) };
  });
  S(139, 0, (q, u, a) => {
    w.stageOn(0x17595c);
    const k = ease.back(seg(u, 0.5, 4)), sq = 0.12 * Math.exp(-Math.max(0, u - 3) * 0.35) * (u > 3 ? 1 : 0) + 0.02 * sin(q * 0.4), d = lerp(2.5, 1.22, k);
    w.penguin({ p: [-d, 0, 0], s: 1.12, sq, r: [0, PI / 2 - 0.5, 0], up: [0.7, 0.7], fwd: [lerp(0.4, 1.25, k), lerp(0.4, 1.25, k)], beak: mouth(q) * 0.7, eye: u > 16 && u < 24 ? "happy" : "shut", blush: 1, head: [0, 0, 0], lean: -0.08 * k });
    w.rabbit({ p: [d, 0, 0], s: 1.12, sq, r: [0, -PI / 2 + 0.5, 0], arm: [0.5, 0.5], fwd: [lerp(0.4, 1.2, k), lerp(0.4, 1.2, k)], ear: [0.2 * sin(q * 0.4), 0.2 * sin(q * 0.4 + 1)], flop: 0.3 * k, eye: "shut", lean: 0.08 * k });
    const l = ln(139);
    return { cam: [[lerp(-1.6, 1.6, u / 32), 2.7, 13.5 - u * 0.06], [0, 2.55, 0], 30], L: L.low({ size: 9 }), focus: 12.6 - u * 0.06, ap: 0.9, fin: punch(0.025), ov: (ov, P) => {
      column(ov, l.slice(0, 7), P, { x: -0.68, y: 0.43, s: 0.115, fill: C.custard });
      column(ov, l.slice(7), P, { x: 0.68, y: 0.43, s: 0.115, fill: C.custard });
    } };
  });
  S(141, 0, (q, u, a) => {
    w.stageOn(C.custard);
    const n = Math.floor(u / 2) + 1;
    for (let i = 0; i < Math.min(16, n); i++) {
      const an = (i / 8) * TAU + (i > 7 ? 0.4 : 0), r = i > 7 ? 3.9 : 2.7, d = u - i * 2, k = ease.back(d / 3), b = bop(q, (i % 2) * 2, 0.3);
      w.put(i, [sin(an) * lerp(9, r, k), b.y + 2.4 * sin(clamp(d / 3) * PI) * (1 - 0), cos(an) * lerp(9, r, k) - 0.6], 0.88, [0.12, an + PI, 0], b.sq);
    }
    const sq = 0.05 + bop(q).sq * 0.5;
    w.penguin({ p: [-0.95, 0.6, 0], s: 1.12, sq, r: [0, 0.6, 0], up: [0.6, 0.9], fwd: [0.5, 1.0], beak: mouth(q), eye: "happy", blush: 1, head: [-0.12, 0, 0.08] });
    w.rabbit({ p: [0.95, 0.6, 0], s: 1.12, sq, r: [0, -0.6, 0], arm: [0.8, 0.5], fwd: [0.8, 0.4], ...ears(q, 0.7), eye: "shut" });
    return { cam: [[lerp(3, -3, u / 32), 8.6 - u * 0.06, 14.5], [0, 2.1, 0], 34], L: L.st(), focus: 14.5, ap: 0.8, fin: punch(0.03), ov: both((ov, P) => row(ov, ln(141), P, { y: 0.37, s: 0.16, fill: C.tomato }), (ov, P) => row(ov, ln(142), P, { y: -0.37, s: 0.16, fill: C.tomato })) };
  });
  S(143, 0, (q, u, a) => {
    w.stageOn(0xf7a3b6);
    const k = ease.io(seg(u, 0, 12));
    w.penguin({ p: [-1.42 + 0.12 * k, 0, 0], s: 1.12, r: [0, PI / 2 - 0.3, 0], up: [0.4, 0.4], fwd: [0.9, 0.9], beak: mouth(q) * 0.8, eye: u > 8 ? "happy" : "open", blush: 1, head: [0, 0, 0], lean: -0.06 * k });
    w.rabbit({ p: [1.42 - 0.12 * k, 0, 0], s: 1.12, r: [0, -PI / 2 + 0.3, 0], arm: [0.4, 0.4], fwd: [0.9, 0.9], ear: [0.12 * sin(q * 0.4), 0.12 * sin(q * 0.4 + 1)], flop: 0.12, eye: u > 8 ? "shut" : "open", lean: 0.06 * k });
    return { cam: [[0, 2.7, 10 - u * 0.09], [0, 2.75, 0], 30], L: L.low({ size: 8, k: [[8, 5, 9], 0xffe0c0, 3.2] }), focus: 9.6 - u * 0.09, ap: 0.9, fin: punch(0.015), ov: (ov, P) => row(ov, ln(143), P, { y: -0.36, s: 0.17, fill: C.tomato }) };
  });
  S(144, 0, (q, u, a) => {
    const y = Math.max(0, 5 - (u + 0.8) ** 2 * 4), out = ease.out(seg(u, 3, 6)), fa = u < 2.5 ? 0 : 1.25 * ease.back(seg(u, 2.5, 5)), win = u >= 6;
    w.arcade(a, { claw: [-4.3, 2.7, 7.6, 0.8], noR: true, flap: fa, bulb: win ? (i) => ((i + Math.floor(q)) % 2 ? 1.4 : 0.1) : 0.6, led: win ? "とれた!" : "", pile: true });
    w.rabbit({ p: [-4.2, lerp(-6.35, -7.45, out) + 0.9 * sin(out * PI), lerp(3.6, 8.2, out)], s: 0.92, r: [0, 0.25, 0], sq: u < 3 ? 0.12 * Math.exp(-u) : 0.14 * Math.exp(-(u - 5) * 0.5) * (u > 5 ? 1 : 0), ...(win ? ears(q, 0.8) : { flop: 0.6 }), arm: [0.4, 0.4] });
    w.R.root.visible = u >= 2.5 && y < 9;
    return { cam: [[lerp(-1.2, -2.0, u / 16), -4.2, 19], [-3.3, -4.9, 5], 27], L: L.arc({ at: [-3, -4, 6], size: 8, b: [[-2, 0, 14], 0xffd090, win ? 85 : 30], a: [[1, 8.6, 3.2], 0xffe6bd, 60] }), focus: 13.6, ap: 0.8, fin: (P) => ({ off: [0, 0.018 * Math.exp(-(P - at(144)) * 0.7) * cos((P - at(144)) * 4)], exp: 1.12 }), ov: (ov, P) => row(ov, ln(143), P, { y: -0.36, s: 0.17, fill: C.tomato, end: at(144, 5) }) };
  });

  const res = (P) => {
    const k = clamp((P - at(149)) / 64), n = [0, 0, 420, 300, 210, 150, 108, 84, 72][Math.min(8, Math.floor(k * 9))];
    return n ? { pix: n, pal: clamp((k - 0.45) * 2.6), mask: k > 0.55 ? 0.3 + 0.6 * k : 0 } : {};
  };
  const conf = (q, t0, x, y, z) => {
    for (let i = 0; i < 60; i++) {
      const d = q - t0 - rnd(i, 1) * 2;
      if (d < 0) continue;
      const a = rnd(i, 2) * TAU, v = 0.5 + rnd(i, 3) * 0.6;
      w.sticks.put([x + cos(a) * d * v * 0.5, y + d * (0.9 + rnd(i, 4) * 0.5) - d * d * 0.045, z + sin(a) * d * v * 0.35], [1.3, 0.7, 1.3], [d * 0.4 + i, i, d * 0.3]);
    }
  };
  S(145, 0, (q, u, a) => {
    const up = ease.back(seg(u, 6, 10)), b = u > 10 ? bop(q, 0, 0.8) : { y: 0, sq: 0, rz: 0 };
    w.arcade(a, { claw: [-4.3, 2.7, 7.6, 0.5], noR: true, bulb: (i) => ((i + Math.floor(q / 2)) % 2 ? 1.3 : 0.1), led: "とれた!", hop: 0.6, glass: 0.1 });
    const ky = -7.5 + b.y;
    w.kid({ x: 0.4, y: ky, z: 11, r: [0, 0.1, 0], sq: b.sq + (u < 8 ? 0.15 * seg(u, 2, 6) * (1 - up) : 0), up: [0.4 + up * 2.0, 0.4 + up * 2.0], fwd: [(1 - up) * 1.4, (1 - up) * 1.4], eye: up > 0.5 ? "happy" : "open", beak: Math.max(mouth(q), up * 0.5), blush: 1, head: [0.35 * (1 - up) - 0.05, 0, b.rz * 0.5] });
    w.rabbit({ p: [0.4, lerp(ky + 2.6, ky + 9.4, up), lerp(14.4, 11.2, up)], s: 0.95, r: [0, 0.05, b.rz * 0.5], ...ears(q, up), arm: [0.4 + up, 0.4 + up] });
    if (u > 8) conf(q, at(145, 8), 0.4, 2, 9);
    return { cam: [[3.2, -1.2, 40], [0.4, 1.0, 5], 31], L: L.arc({ size: 17, at: [0, 0, 8], b: [[4, 6, 24], 0xffd090, 150] }), focus: 29.5, ap: 0.7, ov: shout("とれた!", at(145, 8), { s: 0.2 }) };
  });
  S(147, 0, (q, u, a) => {
    const sp = -0.25 + 0.7 * sin(u * 0.2), b = bop(q, 0, 0.6);
    w.arcade(a, { claw: [-4.3, 2.7, 7.6, 0.5], noR: true, bulb: chase(q, 1.3), led: "おめでとう!", hop: 0.6, glass: 0.1 });
    w.kid({ x: 0.4, y: -7.5 + b.y * 1.6, z: 12, r: [0, sp, 0], up: [2.4, 2.4], eye: "happy", beak: 0.6, blush: 1, sq: b.sq * 0.6, tail: 1 });
    w.rabbit({ p: [0.4, 1.9 + b.y * 1.6, 12.1], s: 0.95, r: [0, sp, 0], arm: [1.5, 1.5], ...ears(q, 1.2), eye: "shut" });
    conf(q, at(147) - 5, 0.4, 2, 9);
    return { cam: [[-9, 3.5, 34], [0.4, 0.2, 9], 32], L: L.arc({ size: 17, at: [0, 0, 8], b: [[-6, 6, 24], 0xffd090, 150] }), focus: 23.6, ap: 0.7 };
  });
  S(149, 0, (q, u, a) => {
    const sq = 0.05 + 0.1 * Math.exp(-u * 0.35);
    w.arcade(a, { claw: [-4.3, 2.7, 7.6, 0.5], noR: true, bulb: 1, led: "とれた!", glass: 0 });
    w.kid({ x: 0.6, y: -7.5, z: 11, r: [0, -0.12, 0], up: [-0.12, -0.12], fwd: [1.45, 1.45], eye: u > 4 ? "shut" : "happy", blush: 1, beak: mouth(q) * 0.7, head: [0.24, 0, 0.12 + 0.03 * sin(a * 0.4)], sq });
    w.rabbit({ p: [0.25, -4.9, 14.6], s: 1.0, r: [-0.12, -0.12, 0.05], sq: sq * 1.4, flop: 0.55, ear: [0.35, 0.35], eye: "shut", head: [0, 0, 0.1] });
    return { cam: [[1.6, -1.6, 27 - u * 0.05], [0.45, -1.8, 11], 28], L: L.arc({ at: [0, -2, 12], size: 9, b: [[5, 3, 20], 0xffd090, 90] }), focus: 13.6, ap: 0.9, ov: shout("とれた!", at(149), { s: 0.15, y: -0.37 }), fin: res };
  });
  S(151, 0, (q, u, a) => {
    const x = -4 + Math.floor(u) * 0.2, wk = walk(a, 1);
    town(q, x, { dawn: 1, lit: 0.2 });
    w.penguin({ p: [x, wk.y * 0.7, 0], s: 1.15, r: [0, PI / 2 - 0.35, 0], foot: wk.foot, lean: wk.lean * 0.9, up: [0.3, 0.3], eye: "happy", blush: 1, head: [-0.05, 0, 0] });
    w.rabbit({ p: [x + 0.05, wk.y * 0.7 + 3.72, 0], s: 0.4, r: [0, PI / 2 - 0.35, wk.lean * 0.9], ...ears(a, 0.6), arm: [0.4, 0.4] });
    prints(x, 0);
    return { cam: [[x + 1.8, 3.4, 20], [x + 1.6, 3.9, -2], 29], L: L.dawn({ at: [x, 2, -2], size: 15 }), focus: 20, ap: 0.6, fin: res };
  });
  const outro = (q, u, a) => {
    const c = u - 6;
    w.arcade(a, { claw: [-4.3 + (u > 14 ? 0.6 * ease.io((u - 14) / 8) : 0), 2.7, 7.6, 0.25], noR: true, bulb: chase(q, 1.3), led: u < 11 ? "100円で1回" : "もういっかい", glass: 0, hop: u > 11 ? 0.25 : 0 });
    const n = u >= 12 ? Math.exp(-(u - 12) * 0.25) : 0;
    w.kid({ x: -0.4, z: 11, sq: n * 0.08, up: [0.2, c < 0 ? 1.2 : 0.3], fwd: [0.1, c < 0 ? 0.9 : 0.1], head: [-0.2, 0, 0.05 * sin(a * 0.4)] });
    w.rabbit({ p: [-0.4, 2.05, 10.9], s: 0.95, r: [0, PI, 0.03 * sin(a * 0.4)], ...ears(a, u > 11 ? 0.5 : 0.1), arm: [0.4, 0.4] });
    if (c < 0) w.coins.put([5.1, -1.9, lerp(12, 5.6, ease.io(u / 6))], 0.8, [PI / 2, u * 0.6, 0]);
    return { cam: [[-3, 3.2, 41], [0, 3.4, 0], 33], L: L.arc({ size: 17, at: [0, 0, 4], k: [[-3, 9, 14], 0xffe2b8, 2.6] }), focus: 36, ap: 0, fin: () => ({ pix: 84, pal: 1, mask: 0.8, exp: 1.2 }), ov: (ov, P) => row(ov, said(at(153, 12), "もういっかい"), P, { y: -0.36, s: 0.17, fill: C.tomato, end: at(155, 4) }) };
  };
  S(153, 0, outro);
}
