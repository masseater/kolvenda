import { L, D, C, clamp, lerp, ease, seg, sin, cos, PI, TAU, rnd, srnd, hit, last, stab, mouth, at, bop, walk, moves } from "./world.js";
import { fx, count } from "./core.js";
import { column, row, pop } from "./text.js";
import { ln, side, low, both, chase, flash, lineEnd, said, say } from "./shots1.js";

export function part2(w, S) {
  const { coins, mc, carry, sw, ears, punch, crowdRow, cap, grab, btn } = w;
  const fail = (u) => [3, 5, 7, 9].reduce((k, t) => k + ease.out((u - t) / 1.2) * 0.25, 0);

  S(57, 0, (q, u, a) => {
    const f = fail(u), y = Math.max(0, 5 - (u + 0.6) ** 2 * 6);
    w.arcade(a, { claw: [0.2, 1.9, 7.6, 0.75], swing: 0.18 * Math.exp(-u * 0.14) * cos(u * 0.8), led: "ざんねん…", bulb: 0.15, rabbit: { p: [1.0, 0.35 + y, 2.4], r: [-0.2, 0.3, -0.42], sq: u < 4 ? 0.3 * Math.exp(-u * 0.9) : 0, flop: [0.9, 0.2], head: [0.1, 0, -0.1] } });
    w.kid({ x: -3.4, y: -7.5 - f * 0.9, z: 10.4, r: [0, PI - 0.25, 0], up: [0.1, 0.1], fwd: [0.1 + f * 0.3, 0.1 + f * 0.3], head: [0.1 + f * 0.55, 0, 0], sq: f * 0.1 });
    return { cam: [[4.2, 1.6, 31], [-0.4, 0.9, 0], 29], L: L.arc({ size: 15, at: [0, 0, 4] }), focus: 28, ap: 0.7, fin: (P) => ({ zoom: 1 + 0.06 * Math.exp(-(P - at(57)) * 0.7), off: [0, 0.02 * Math.exp(-(P - at(57)) * 0.5) * cos((P - at(57)) * 4)], desat: 0.35 }) };
  });
  S(58, 0, (q, u, a) => {
    w.arcade(a, { noR: true, pile: (o) => o.z > 0.4 && Math.abs(o.x - 1.2) > 2.7, bulb: 0.15 });
    w.kid({ x: 1.1, y: -5.9 - 0.4 * ease.io(u / 12), z: 8.2, eye: u > 9 && u < 11 ? "shut" : "sad", head: [0.1 * ease.io(u / 10), 0, 0.13], up: [1.6, 1.6], fwd: [0.6, 0.6], sq: 0.05 });
    return { cam: [[1.4, 1.9, -1.8], [1.1, 1.35, 6], 27], L: L.arc({ b: [[1.2, 3.6, 2.6], 0xbfe0ff, 14] }), focus: 7, ap: 1, fin: () => ({ desat: 0.35 }) };
  });
  S(59, 0, (q, u, a) => {
    const k = ease.back(seg(u, 1, 6));
    w.arcade(a, { noR: true, pile: (o) => o.z > 0.4 && Math.abs(o.x - 1.2) > 2.7, bulb: chase(q) });
    w.kid({ x: 1.1, y: lerp(-7.2, -6.2, k), z: 8.0, eye: k > 0.5 ? "wide" : "sad", beak: mouth(q), head: [lerp(0.24, -0.1, k), 0, 0.12 * (1 - k)], up: [1.8, 1.8], fwd: [0.6, 0.6] });
    return { cam: [[1.4, 1.7, -1.4], [1.1, 1.35, 6], 26], L: L.arc({ b: [[1.2, 3.6, 2.6], 0xffe0b0, 20] }), focus: 6.6, ap: 1, ov: (ov, P) => row(ov, ["も", "う", "100", "円", "!"].map((c, i) => ({ c, t: at(59) + [0, 3, 6, 10, 13][i] })), P, { y: -0.31, s: 0.16, fill: C.tomato, end: at(60, 6) }) };
  });
  S(60, 8, (q, u, a) => {
    const wk = walk(q * 1.5, 2), x = lerp(-3, 22, u / 24);
    w.arcade(a, { bulb: chase(q), led: "100円で1回" });
    w.kid({ x, y: -7.5 + wk.y * 2.4, z: 11.5, r: [0, PI / 2, 0], foot: wk.foot, lean: wk.lean * 1.4, up: [0.9, 0.9], fwd: [-0.5, -0.5], head: [-0.05, 0, 0], tail: 1.2, purse: 0.5 * sin(q * 1.2), eye: "open" });
    return { cam: [[lerp(0, 9, u / 24), -1.5, 36], [lerp(1, 12, u / 24), -1.0, 8], 27], L: L.arc({ size: 17, at: [6, -2, 8], b: [[8, 4, 20], 0xffb070, 130] }), focus: 26, ap: 0.9 };
  });
  S(62, 0, (q, u, a) => {
    w.arcade(a, { bulb: chase(q), press: [0, 0], lamp: 1 });
    for (let i = 0; i < 5; i++) {
      const d = u - 2 - i * 3;
      if (d >= 0) coins.put([-2.9 + i * 1.5, -2.45 + Math.max(0, 3 - (d * 1.1) ** 2) + Math.abs(sin(d * 1.3)) * 0.4 * Math.exp(-d * 0.6), 6.2 + srnd(i, 2) * 0.2], 0.62, [0.32 + (d < 2 ? d : 0), i, 0]);
    }
    return { cam: [[1.8, 1.2, 14.5], [-0.2, -2.3, 5.9], 28], L: L.arc({ at: [0, -2.5, 6], size: 8, b: [[4, 2, 12], 0xffc890, 60] }), focus: 9.6, ap: 0.9 };
  });
  S(63, 0, (q, u, a) => {
    w.arcade(a, { bulb: chase(q), glass: 0 });
    w.kid({ x: 2.4, z: 11.6, r: [0, 0.3, 0], up: [0.25, 2.45], beak: mouth(q), head: [-0.08, 0.05, 0], eye: "open" });
    const [x, y, z] = w.tip(1);
    coins.put([x + 0.1, y + 0.55, z], 0.72, [PI / 2 - 0.1, 0, 0.15 * sin(a)]);
    return { cam: [[6.5, -4.6, 26], [3.6, -0.6, 11.6], 33 - ease.io(u / 14) * 6], L: L.arc({ b: [[8, 2, 20], 0xffc890, 150], at: [2, -2, 11] }), focus: 15, ap: 0.7, ov: (ov, P) => column(ov, said(at(63), "もういっかい"), P, { x: -0.62, s: 0.12, fill: C.tomato }) };
  });
  S(64, 0, (q, u, a) => {
    const n = Math.floor(u / 1.5);
    w.arcade(a, { bulb: (i, m) => (i % 8 <= n ? 1.2 : 0.05), sign: clamp(n / 7), strip: clamp(n / 5), led: n > 5 ? "スタート!" : "", rabbit: { ear: [0, 0] } });
    return { cam: [[0, 11.2, 25], [0, 11.4, 5], 27], L: L.arc({ a: [[1, 8.6, 3.2], 0xffe6bd, 12 * n] }), focus: 20, ap: 0.6 };
  });

  const miss = [
    (q, u, a) => {
      w.arcade(a, { claw: [2.9, 1.9, lerp(4.6, 7, ease.io(seg(u, 4, 8))), lerp(0.8, 0.1, seg(u, 1, 4))], rabbit: { head: [0, 0.4, 0] }, pile: (o) => Math.hypot(o.x - 2.9, o.z - 1.9) > 1.5 });
      return [[2.1, 4.0, 14], [2.1, 3.7, 1.9], 28];
    },
    (q, u, a) => {
      const y = lerp(4.2, 7.2, ease.io(seg(u, 0, 4))), d = u > 4.5 ? (u - 4.5) ** 2 * 0.35 : 0;
      w.arcade(a, { claw: [-0.6, 2, y, u > 4 ? 0.9 : 0.15], pile: (o) => Math.hypot(o.x + 0.6, o.z - 2) > 1.6 });
      w.put("octo", [-0.6, Math.max(0.05, y - 3.5 - d), 2], 0.86, [0, 0, d * 0.2]);
      return [[-3, 4.6, 15], [0.2, 3.6, 1.9], 28];
    },
    (q, u, a) => {
      w.arcade(a, { claw: [1.3, 1.9, lerp(4.7, 7.4, ease.io(seg(u, 1, 7))), 0.2 + 0.5 * seg(u, 2, 4)], rabbit: { p: [1.3, 0.35 + 0.9 * sin(seg(u, 1, 6) * PI), 1.9], r: [0, 0.1, 0.3 * sin(seg(u, 1, 6) * PI)], flop: 0.7 * (1 - seg(u, 2, 5)) } });
      return [[3.6, 3.2, 12.6], [1.3, 3.4, 1.9], 28];
    },
    (q, u, a) => {
      const d = Math.max(0, 1.6 - (u * 0.75) ** 2);
      w.arcade(a, { claw: [2.4, 2.2, 7.4, 0.9], rabbit: { p: [2.0, 0.35 + d, 2.3], r: [-0.3, 0.5, -1.35 + 0.12 * Math.exp(-u * 0.3) * sin(u * 2)], sq: u > 1.5 ? 0.2 * Math.exp(-(u - 1.5) * 0.6) : 0, flop: [0.3, 1] }, pile: (o) => Math.hypot(o.x - 2, o.z - 2.3) > 2.2 });
      return [[2.2, 3.0, 11.5], [1.7, 1.6, 2.2], 26];
    },
  ];
  miss.forEach((f, i) => S(65, i * 8, (q, u, a) => ({ cam: f(q, u, a), L: L.arc(), focus: 11.6 + (i < 2 ? 1 : 0), ap: 0.8, ov: side(65, { x: 0.66, s: 0.085 }) })));
  S(67, 0, (q, u, a) => {
    w.arcade(a, { noR: true });
    const sh = u > 8 ? sin(q * 2.4) * 0.35 * Math.exp(-Math.max(0, u - 22) * 0.4) : 0;
    w.kid({ x: 0.4, z: 10.6, r: [0, 0.08, 0], up: [1.15 + sh * 0.3, 0.2], fwd: [0.9, 0.1], head: [0.42, -0.35, 0], eye: u > 18 ? "sad" : "open", beak: mouth(q) * 0.6, purse: PI * ease.io(seg(u, 4, 8)) + sh });
    if (u > 20) {
      const d = u - 20;
      w.sticks.put([-2.3 + sin(d * 0.5) * 0.5, -4.4 - d * 0.22, 14], [0.7, 0.8, 0.7], [0, 0, d * 0.3]);
    }
    return { cam: [[-2.4, -2.0, 28], [-0.4, -3.0, 10.6], 26], L: L.arc({ b: [[-5, 4, 19], 0xffc890, 130], at: [0, -2, 11] }), focus: 16.4, ap: 0.9, ov: side(67, { x: 0.62, s: 0.092 }) };
  });
  S(69, 0, (q, u, a) => {
    const sm = u >= 13 && u < 29, k = ease.io(u / 32);
    w.arcade(a, { rabbit: { eye: sm ? "shut" : "open", head: [0.02, 0, sm ? 0.1 + 0.03 * sin(a * 0.8) : 0.02], ear: [0.15 * sin(a * 0.4), 0.15 * sin(a * 0.4 + 1)] } });
    return { cam: [[lerp(2.4, 1.6, k), 2.5, lerp(11, 9.4, k)], [1.3 + 0.45, 2.3, 1.9], 20], L: L.arc({ b: [[1.8, 4, 6.5], 0xffe2c0, sm ? 26 : 4] }), focus: lerp(8.2, 6.6, k), ap: 1.1, ov: side(69, { x: 0.64, s: 0.088, fill: C.pink }) };
  });
  S(71, 0, (q, u, a) => {
    const k = ease.io(u / 30);
    w.arcade(a, { bulb: chase(q), glass: 0 });
    w.kid({ x: 1.6, z: 11, r: [0, 0.1, 0], up: [0.3, 0.45], fwd: [0.1, 1.6], beak: mouth(q) * 0.8, head: [0.02, 0.12, 0], eye: u > 14 && u < 16 ? "shut" : "open" });
    const [x, y, z] = w.tip(1);
    coins.put([x + 0.1, y + 0.62, z + 0.1], 0.66, [PI / 2, 0.5 * sin(a * 0.3), 0]);
    return { cam: [[lerp(6.5, 5.6, k), 0.4, lerp(25, 22.4, k)], [3.0, -1.0, 12], 24], L: L.arc({ b: [[7, 3, 20], 0xffc890, 130], at: [2, -2, 11] }), focus: lerp(11.4, 9, k) - 0.5, ap: 1.1, ov: side(71, { x: -0.76, s: 0.1 }) };
  });

  const LX = [at(73), at(73, 8), at(74), at(74, 8)].map((t) => [t, -0.9]), LZ = [at(75), at(75, 8), at(76), at(76, 8)].map((t) => [t, 1.05]);
  const claw2 = (q) => [4.9 + moves(q, LX), -2.3 + moves(q, LZ)];
  const lag = (q, l) => moves(q, l) - moves(q - 1.5, l);
  const outside = (text) => (q, u, a) => {
    const [x, z] = claw2(q);
    w.arcade(a, { claw: [x, z, 7.6, 0.3], swing: -0.2 * lag(q, LX), bulb: chase(q * 2), led: text, ledO: { x: 3 - (Math.floor(u) % 6) } });
    w.kid({ x: -1.4, y: -7.2, z: 10.4, head: [-0.38, x * -0.1, 0], up: [0.15, 0.15], fwd: [1.3, 0] });
    return { cam: [[-7.5, 0.6, 27], [0.6, 5.6, 0], 33], L: L.arc({ size: 15 }), focus: 27, ap: 0.7 };
  };
  const from = (q, u, a) => {
    const [x, z] = claw2(q);
    w.arcade(a, { claw: [x, z, 7.2, 0.35], swing: -0.2 * lag(q, LX), led: "←ひだり", pile: (o) => o.z < 1.4 });
    return { cam: [[x - 0.5, 3.4, 9.2], [x + 0.2, 5.4, z], 40], L: L.arc(), focus: 10.5, ap: 0.7 };
  };
  S(73, 0, outside("←ひだり"));
  S(73, 8, from);
  S(74, 0, btn(0));
  S(74, 8, outside("←ひだり"));
  const toward = (q, u, a) => {
    const [x, z] = claw2(q);
    w.arcade(a, { claw: [x, z, 5.6, 0.45], swingZ: 0.2 * lag(q, LZ), led: "てまえ↓", rabbit: { head: [-0.3, 0, 0] } });
    return { cam: [[1.3, 3.2, 8.6], [1.3, 3.7, 0], 50], L: L.arc(), focus: 7, ap: 0.7 };
  };
  S(75, 0, toward);
  S(75, 8, btn(1));
  S(76, 0, toward);
  S(76, 8, (q, u, a) => {
    const [x, z] = claw2(q);
    w.arcade(a, { claw: [x, z, 7.4, 0.35], swingZ: 0.2 * lag(q, LZ), led: "てまえ↓", pile: (o) => o.x < 0.4 });
    w.kid({ x: lerp(11, 9.8, ease.back(seg(u, 0, 4))), y: -6.7, z: 1.9, r: [0, -PI / 2, 0], head: [-0.32, 0, 0.15], eye: "wide", up: [2.0, 2.0], fwd: [0.6, 0.6] });
    return { cam: [[-4.6, 3.0, 4.2], [5.8, 2.9, 1.7], 36], L: L.arc({ b: [[5.2, 5, 4.5], 0xffe0b0, 22] }), focus: 11.4, ap: 0.7 };
  });
  S(77, 0, (q, u, a) => {
    const n = Math.floor(u / 8), y = [7.4, 7.0, 6.6, 6.2][n], j = [0.5, -0.3, 0.12, 0][n];
    w.arcade(a, { claw: [1.3 + j * Math.exp(-(u % 8) * 0.4), 1.9, y, 0.75], led: "そこ!", rabbit: { head: [-0.6 + n * 0.04, 0, 0] } });
    w.arrowAt(0, [-1.5 + n * 0.36 - 0.5 * Math.abs(cos((u / 4) * PI)), 3.7 - n * 0.12 + 0.25 * Math.abs(cos((u / 4) * PI)), 3.6], 0.72 - n * 0.09, [0, 0.2, -0.42], C.custard);
    return { cam: [[1.3, 4.6 - n * 0.35, 21 - n * 3.6], [1.3, 5.0 - n * 0.65, 1.9], 24], L: L.arc(), focus: 19 - n * 3.6, ap: 0.8, fin: (P) => ({ zoom: 1 + 0.05 * Math.exp(-((P - at(77)) % 8) * 0.6) }) };
  });
  S(79, 0, (q, u, a) => {
    w.arcade(a, { claw: [1.3, 1.9, 6.2, 0.75], led: "おねがい", noR: true, pile: (o) => o.z > 0.4 && Math.abs(o.x - 1.2) > 2.7 });
    w.kid({ x: 1.1, y: -6.3 + 0.1 * sin(a * 0.8), z: 8.2, eye: "shut", beak: mouth(q) * 0.5, head: [0.12, 0, 0], up: [-0.35, -0.35], fwd: [2.0, 2.0] });
    return { cam: [[1.1, 1.9, -1.6 + u * 0.09], [1.1, 1.45, 6], 27], L: L.arc({ b: [[1.2, 3.6, 2.6], 0xffe0b0, 20] }), focus: 6.6, ap: 1 };
  });
  [8, 10, 12, 13, 14, 15].forEach((s, i) => S(79, s, (q, u, a) => {
    const x = [[-3.6, 3.0, 3], [1.3, 2.4, 1.9], [4.4, 2.5, 1]][i % 3];
    w.arcade(a, { claw: [1.3, 1.9, 6.2, 0.75], led: "おねがい" });
    if (i % 3 === 0) return { cam: [[-3.2, 3.4, 9], [-3.6, 2.6, -2.6], 24], L: L.arc(), focus: 11, ap: 0.9 };
    if (i % 3 === 1) return { cam: [[1.3, 2.2, 7.4], [1.3, 4.9, 1.9], 34], L: L.arc(), focus: 6.2, ap: 0.7 };
    return { cam: [[1.3, 2.35, 8.2], [1.3, 2.35, 1.9], 15 - i * 0.4], L: L.arc(), focus: 5.5, ap: 0.9 };
  }));
  S(80, 0, (q, u, a) => {
    grab(q, u, a);
    const f = u < 4.5;
    return { cam: f ? [[-7, 5.0, 23], [1.0, 5.6, 0], 27] : [[4.6, 2.4, 11.8], [1.3, lerp(4.5, 3.3, ease.io(seg(u, 5, 9))), 1.9], 32], L: L.arc(), focus: f ? 23 : 10.6, ap: 0.7, fin: (P) => ({ desat: f ? 1 : 0, zoom: f ? 1 + 0.03 * Math.exp(-(P - at(80)) * 0.5) : 1 + 0.12 * ease.in(seg(P, at(80, 10), at(80, 15))), fade: P - at(80) >= 14.9 ? 0 : 1 }), ov: f ? (ov, P) => row(ov, said(at(80), "ストップ!"), P, { y: -0.3, s: 0.2, fill: C.tomato }) : null };
  });

  const SQ = D.drums.squk;
  const belt = (q, { n = 14, gap = 3.2, v = 0.4, press = true, hero = false } = {}) => {
    w.belt.g.visible = true;
    const st = Math.floor(q / 4), adv = (st + ease.io((q % 4) / 2.2)) * gap;
    w.belt.roll(adv);
    const h = last("squk", q), hitK = h.u < 6 ? (h.u < 0.5 ? 1 : Math.exp(-(h.u - 0.5) * 0.7)) : 0, py = 6.2 - 1.9 * 0.6 * hitK - 0.0;
    w.belt.press.position.set(0, press ? lerp(5.6, 2.55, hitK) : 40, 0);
    for (let i = 0; i < n; i++) {
      const x = ((((i * gap + adv) % (n * gap)) + n * gap) % (n * gap)) - (n * gap) / 2, near = Math.abs(x) < 1.2 && press, k = (i * 5 + 1) % 6;
      const sq = near ? 0.58 * hitK : 0.08 * Math.exp(-(q % 4) * 0.7), wob = near ? 0 : 0.12 * sin(q * 0.8 + i);
      if (hero && i === 3) w.rabbit({ p: [x, 1.2, 0], s: 0.95, sq, ...(near && hitK > 0.4 ? { eye: "shut", flop: 0.9 } : { ...ears(q, 0.7) }), lean: wob });
      else w.put(k, [x, 1.2, 0], 0.92, [0, 0, wob], sq);
    }
    return hitK;
  };
  S(81, 0, (q, u, a) => {
    w.stageOn(C.custard);
    belt(q, { hero: true });
    w.stand(ln(81), q, { z: 4.2, s: 1.9, W: 12.4, fill: C.tomato, bounce: 0.3 });
    return { cam: [[lerp(-1.5, 1.5, u / 16), 4.4, 20], [0, 3.1, 0], 28], L: L.st(), focus: 18, ap: 0.8, fin: punch() };
  });
  S(82, 0, (q, u, a) => {
    w.stageOn(C.tomato);
    belt(q, { n: 12, gap: 3.4 });
    return { cam: [[-2.6, 2.9, 11.5], [0, 2.9, 0], 32], L: L.low(), focus: 11, ap: 0.9, fin: punch(), ov: cap(82, { fill: C.custard }) };
  });
  S(83, 0, (q, u, a) => {
    w.stageOn(0x17595c);
    const wk = walk(q, 3), st = q * 0.55;
    w.belt.g.visible = true;
    w.belt.press.position.set(0, 60, 0);
    w.belt.roll(-st * 2.2);
    w.penguin({ p: [(w.tall() ? -2.2 : -3.0) + 0.5 * sin(q * 0.4), 1.2 + wk.y * 1.3, 0], s: 1.1, r: [0, PI / 2 - 0.35, 0], foot: wk.foot, lean: wk.lean, up: [0.9, 0.9], fwd: [1.2, 1.2], head: [-0.15, 0, 0], beak: mouth(q) * 0.8, eye: "wide", tail: 1.1 });
    const c = 3.9 - ease.io((u % 16) / 14) * 1.5 + (u >= 16 ? 0.4 : 0);
    w.rabbit({ p: [c, 1.2 + 0.1 * Math.abs(sin(q * 0.8)), 0], s: 1.05, r: [0, -0.25, 0], ...ears(q, 0.8), arm: [0.9, 0.9] });
    const l = ln(83);
    return { cam: [[0.4, 3.4, 18], [0.4, 3.2, 0], 29], L: L.st(), focus: 17.6, ap: 0.8, fin: punch(0.025), ov: (ov, P) => {
      row(ov, l.slice(0, 5), P, { x: -0.36, y: 0.36, s: 0.15, w: 0.85, fill: C.custard });
      row(ov, l.slice(5), P, { x: 0.36, y: -0.37, s: 0.15, w: 0.85, fill: C.custard });
    } };
  });
  S(85, 0, (q, u, a) => {
    w.stageOn(0xf4e3c4);
    belt(q, { n: 12, gap: 3.4, hero: true });
    w.penguin({ p: [-4.6, 0, 3.6], s: 1.15, r: [0, 0.9, 0], up: [0.4, 1.5 + 0.2 * sin(q * 0.8)], fwd: [0.2, 0.5], beak: mouth(q) * 0.8, eye: "wide", head: [-0.15, 0, 0.1 * sin(q * 0.4)], sq: bop(q).sq * 0.6 });
    return { cam: [[2.4, 4.8, 17], [-0.6, 3.0, 0], 30], L: L.low(), focus: 16, ap: 0.8, fin: punch(0.025), ov: cap(85, { fill: C.tomato }) };
  });
  S(86, 0, (q, u, a) => {
    w.stageOn(0x8fc7c4);
    const h = last("squk", q), k = h.u < 6 ? Math.exp(-Math.max(0, h.u - 0.5) * 0.6) : 0;
    w.belt.g.visible = true;
    w.belt.roll(0);
    w.belt.press.position.set(0, lerp(5.8, 2.8, k), 0);
    w.rabbit({ p: [0, 1.2, 0], s: 1.05, sq: 0.55 * k, eye: k > 0.3 ? "shut" : "open", flop: 0.2 + k * 0.8, arm: [0.5 + k, 0.5 + k] });
    return { cam: [[0, 3.0, 11], [0, 3.05, 0], 30], L: L.st(), focus: 10.6, ap: 1, fin: punch(0.03), ov: cap(86, { fill: C.tomato }) };
  });
  S(87, 0, (q, u, a) => {
    w.stageOn(C.tomato);
    const b = bop(q, 0, 0.7);
    belt(q, { n: 14, gap: 3.2 });
    w.penguin({ p: [0, b.y, 4.2], s: 1.05, sq: b.sq, up: [1.5 + b.y, 1.5 + b.y], head: [-0.2, 0, b.rz], beak: mouth(q), eye: "happy", tail: b.y });
    w.coinRain(q, at(87) - 6, { n: 60, at: [0, 7, 0], box: [22, 18, 9], floor: 0, s: 0.6, v: 0.7 });
    return { cam: [[lerp(4, -3, ease.io(u / 32)), 3.8, 20], [0, 2.9, 0], 29], L: L.st(), focus: 16, ap: 0.8, fin: punch(), ov: cap(87, { fill: C.custard, s: 0.18 }) };
  });

  const PALS = [C.tomato, C.custard, 0x17595c, 0xf4e3c4, 0x8fc7c4, 0xf08a24];
  const fillOf = (c) => (c === C.tomato || c === 0x17595c || c === 0xf08a24 ? C.custard : C.tomato);
  const TT = [];
  for (const [b, n] of [[89, 6], [90, 3], [93, 6]]) {
    const c = D.chops.find((x) => Math.floor(x[1] / 16) === b);
    c[2].forEach((m, i) => i % 2 || TT.push([m[0]]));
  }
  const grabs = (q) => {
    let u = 99, n = 0;
    for (const [t] of TT) if (t <= q) (u = q - t), n++;
    return { u, n };
  };
  const snatch = (b) => (q, u, a) => {
    const t = stab(q), bg = PALS[(t.i + b) % 6], g = grabs(q), c = 0.75 * Math.exp(-g.u * 0.5);
    w.stageOn(bg);
    const kinds = ["bear", "frog", "octo", "chick", "seal", "cat"];
    [w.K2, w.K, w.K3].forEach((k, i) => {
      const on = g.n % 3 === i, y = 6.6 + (i === 1 ? 0.5 : 0) - (on ? 1.6 * Math.exp(-g.u * 0.45) : 0), x = (i - 1) * 5.6, s = 0.05 * sin(q * 0.8 + i * 2);
      w.claw({ p: [x, y, i === 1 ? 0.6 : -0.8], s: 1.21, open: on ? 0.85 * (1 - seg(g.u, 0, 2)) + 0.08 : 0.1, wire: 9, swing: [s, 0], lit: on ? 1 : 0.2 }, k);
      if (i !== 1) w.put(kinds[(g.n + i * 2) % 6], [x + sin(s) * 4.2, y - cos(s) * 4.25, -0.8], 0.98, [0, 0, s], on ? 0.15 * Math.exp(-g.u) : 0);
      else w.rabbit({ p: [x + sin(s) * 4.37, y - 4.37 * cos(s), 0.6], s: 1, r: [0, 0, s], ...ears(q, 1.2), arm: [0.8 + c, 0.8 + c] });
    });
    crowdRow(q, 9, { z: -5, x0: -11, x1: 11, s: 0.9, h: 0.9, off: 2 });
    return { cam: [[0, 3.4, 18.5], [0, 3.6, 0], 31], L: L.st(), focus: 18, ap: 0.7, fin: punch(0.06), ov: say(at(b), b === 90 ? "とってとってとって" : "とってとってとってとってとって", { fill: fillOf(bg), y: -0.36 }) };
  };
  S(89, 0, snatch(89));
  S(90, 0, snatch(90));
  S(91, 0, (q, u, a) => {
    const t = stab(q), c = D.chops.find((x) => Math.floor(x[1] / 16) === 91)[2].filter((n) => n[0] <= q), n = c.length, d = n ? q - c[n - 1][0] : 9;
    const bg = PALS[(t.i + 2) % 6];
    w.stageOn(bg);
    w.penguin({ p: [0, -0.4 + 0.2 * Math.exp(-d * 0.6), 0], s: 1.3, r: [0, (n % 2 ? 0.25 : -0.25), 0], up: [0.9, 0.9], beak: 0.9 * Math.exp(-d * 0.3), eye: n % 4 === 3 ? "happy" : "wide", head: [-0.1, 0, (n % 2 ? 0.18 : -0.18)], sq: 0.12 * Math.exp(-d * 0.8) });
    return { cam: [[0, 3.3, 12 - Math.min(8, n) * 0.55], [0, 3.05, 0], 30], L: L.st(), focus: 10.5 - Math.min(8, n) * 0.55, ap: 0.8, fin: punch(0.05), ov: say(at(91), "ねえねえねえねえねえ", { fill: fillOf(bg), y: -0.36 }) };
  });
  S(92, 0, (q, u, a) => {
    const t = stab(q), b = Math.floor(u / 4);
    w.stageOn(PALS[(t.i + 1) % 6]);
    w.ring(q, { k: b, spin: b % 2 ? 1 : -1 });
    return { cam: [[0, 25 - b * 3, 9 + b], [0, 0, -0.4], 32, b % 2 ? 0.14 : -0.14], L: L.st({ size: 17 }), focus: 25 - b * 2.5, ap: 0.6, fin: punch(0.06), ov: say(at(92), "もういっかいもういっかい", { fill: fillOf(PALS[(t.i + 1) % 6]), y: -0.37 }) };
  });
  S(93, 0, snatch(93));
  S(94, 0, (q, u, a) => {
    const t = stab(q), b = bop(q, 0, 1.1);
    w.stageOn(PALS[(t.i + 3) % 6]);
    crowdRow(q, 9, { z: 0, x0: -8, x1: 8, gap: 1.3, h: 1.4, s: 0.95 });
    crowdRow(q, 10, { z: -3, x0: -10, x1: 10, h: 1.4, s: 0.95, off: 2 });
    crowdRow(q, 11, { z: -6, x0: -12, x1: 12, h: 1.4, s: 0.95, off: 4 });
    w.penguin({ p: [0, b.y, 1], s: 1.15, sq: b.sq, up: [2.4, 2.4], head: [-0.2, 0, b.rz], eye: "happy", beak: 0.6, tail: b.y });
    return { cam: [[0, 1.0, 14.5], [0, 2.7, 0], 34], L: L.low(), focus: 13.5, ap: 0.7, fin: punch(0.06), ov: say(at(94), "ねえねえ", { fill: fillOf(PALS[(t.i + 3) % 6]), y: -0.37 }) };
  });
  S(95, 0, (q, u, a) => {
    const t = stab(q);
    w.stageOn(PALS[(t.i + 4) % 6]);
    carry(q, { y: 5.5, s: 1.15, swing: sw(q, 0.2), rab: { ...ears(q, 1.4), arm: [1.5, 1.5], eye: "shut" } });
    crowdRow(q, 7, { z: -4, x0: -8, x1: 8, gap: 2, h: 0.9, s: 0.9 });
    return { cam: [[2.4 * (t.i % 2 ? 1 : -1), 2.8, 13], [0, 3.0, 0], 28 - u * 0.25], L: L.st(), focus: 13, ap: 0.9, fin: punch(0.06) };
  });
  S(96, 0, (q, u, a) => {
    const x = lerp(1.0, -2.6, ease.io(seg(u, 1, 7))), slip = u < 7 ? 0.1 * seg(u, 4, 7) : 0.1 + 0.02 * (u - 7) + 0.055 * (u - 7) ** 2.3;
    const y = Math.max(1.52, 7.6 - 4.15 - slip);
    w.arcade(q, { claw: [x, 2.7, 7.6, u < 7 ? 0.12 : 0.12 + 0.09 * (u - 7)], swing: 0.08 * sin(u) * (1 - seg(u, 8, 16)), rabbit: { p: [Math.max(x, -2.62) + 0.05, y, 2.7], r: [0, 0.15, u > 12 ? 0.5 * seg(u, 12, 16) : 0], arm: [0.7 + seg(u, 7, 11), 0.7 + seg(u, 7, 11)], ear: [-0.8 * seg(u, 8, 12), -0.8 * seg(u, 8, 12)] }, led: "あ", bulb: 1 });
    return { cam: [[-5.5, 3.6, 16.5], [lerp(0, -2.6, ease.io(u / 9)), 3.3, 2.7], 29], L: L.arc(), focus: 14.2, ap: 0.9, fin: (P) => ({ desat: 0.7 * seg(P, at(96, 7), at(96, 14)) }), ov: (ov, P) => row(ov, [{ c: "あ", t: at(96, 8) }], P, { x: 0.52, y: 0.08, s: 0.36, fill: C.tomato }) };
  });

  const still = { claw: [-3.0, 2.7, 7.6, 0.7], bulb: 0, sign: 0.02, strip: 0.04, room: 0.05, led: "", lamp: 0.05, glass: 0.22 };
  const lost = { p: [-1.6, 0.35, 2.9], r: [-0.15, -0.3, 0.32], flop: [0.3, 0.9] };
  S(97, 0, (q, u, a) => {
    const o = u < 3;
    w.arcade(a, { ...still, rabbit: { ...lost, r: [-0.1, 0.25, 0.22] }, pile: (z) => Math.hypot(z.x + 1.6, z.z - 2.9) > 1.4 });
    w.kid({ x: -1.6, y: -6.5, z: 8.15, r: [0, PI + 0.55, 0], head: [0.1, 0.1, 0], up: [2.0, 2.0], fwd: [0.4, 0.4], eye: "sad" });
    const k = ease.io(u / 32);
    return { cam: [[lerp(-21, -19.5, k), 2.6, lerp(3.2, 3.8, k)], [-1.6, 1.55, 5.0], 27], L: L.dim({ b: [[-8, 5, 14], 0xffb070, 34], k: [[-8, 9, 7], 0x9fc4d8, 1.1], at: [0, 1, 4] }), focus: 17.5, ap: 0.9, ov: side(97, { x: 0.66, s: 0.088, fill: C.teal }), fin: (P) => ({ exp: 1.3, off: [0, 0.015 * Math.exp(-(P - at(97)) * 0.5) * cos((P - at(97)) * 4)] }) };
  });
  const NW = L.night({ k: [[-7, 9, 10], 0x9cc6e0, 1.0], a: [[1.8, 4.6, -3], 0xffc87a, 70], b: [[0, 3, 4], 0xffb070, 8], at: [0, 2, 0], size: 10 });
  S(99, 0, (q, u, a) => {
    w.home.g.visible = true;
    w.dark(0x0a2229);
    w.rabbit({ p: [-1.0, 0.25, -0.9], s: 0.98, r: [0, 0.2, 0], eye: "open", head: [0, 0.1, 0.05] });
    w.put("bear", [1.7, 0.25, -1.2], 0.8, [0, -0.35, 0]);
    w.flakes(a, { at: [0, 4, 5], box: [22, 14, 9], n: 150, size: 0.1, wind: 0.02 });
    return { cam: [[lerp(4.5, 3.5, u / 32), 3.4, 19 - u * 0.05], [0, 3.0, 0], 27], L: NW, focus: 18.4, ap: 1, ov: side(99, { x: 0.68, s: 0.09, fill: C.teal }), fin: () => ({ exp: 1.2 }) };
  });
  S(101, 0, (q, u, a) => {
    w.home.g.visible = true;
    w.dark(0x0a2229);
    const sm = u >= 8;
    w.rabbit({ p: [-1.0, 0.25, -0.9], s: 0.98, r: [0, 0.12, 0], eye: sm ? "shut" : "open", head: [0, 0, sm ? 0.1 + 0.03 * sin(a * 0.8) : 0.03], ear: [0.1 * sin(a * 0.3), 0.1 * sin(a * 0.3 + 1)] });
    w.put("bear", [1.7, 0.25, -1.2], 0.8, [0, -0.35, 0]);
    w.flakes(a, { at: [0, 4, 4], box: [18, 12, 6], n: 110, size: 0.09, wind: 0.02 });
    return { cam: [[lerp(0.6, -0.4, u / 32), 2.6, 11.5 - u * 0.03], [-0.2, 2.35, -0.9], 25], L: { ...NW, b: [[-1, 3.4, 3], 0xffd0a0, sm ? 22 : 10] }, focus: 11, ap: 1.1, ov: side(101, { x: 0.6, s: 0.085, fill: C.pink }), fin: () => ({ exp: 1.2 }) };
  });
  S(103, 0, (q, u, a) => {
    const k = u / 32, wk = walk(a, 1);
    w.arcade(a, { ...still, rabbit: lost });
    w.kid({ x: lerp(2, 13, k), y: -7.5 + wk.y * 1.5, z: lerp(12, 20, k), r: [0, 0.95, 0], foot: wk.foot, lean: wk.lean * 0.7, head: [0.32, 0, 0], up: [0.1, 0.1], eye: "sad" });
    return { cam: [[-13, 4, 42], [3, 1.4, 0], 33], L: L.dim({ size: 17, at: [2, 0, 8], b: [[14, 6, 26], 0xffb070, 110] }), focus: 34, ap: 0.7, ov: side(103, { x: -0.64, s: 0.105, fill: C.teal }), fin: () => ({ exp: 1.3 }) };
  });

  const town = (q, x, o = {}) => {
    w.town.g.visible = true;
    w.town.set({ moonAt: [x - 20, 21, -58], ...o });
    w.town.moon.scale.setScalar(1.3);
  };
  const prints = (x, z, n = 24, dir = 1) => {
    for (let i = 0; i < n; i++) {
      const s = Math.floor((x * dir - 0.5) / 0.85) * 0.85 - i * 0.85;
      w.prints.put([s * dir, 0.05, z + (Math.floor(s / 0.85 + 1000) % 2 ? 0.4 : -0.35)], 0.26, [0, 0, 0]);
    }
  };
  const lampL = (x) => {
    const n = Math.round((x + 84) / 11), a = -84 + n * 11, s = x > a ? 11 : -11;
    return { a: [[a, 5.6, -3.4], 0xffb45c, 52], b: [[a + s, 5.6, -3.4], 0xffb45c, 52] };
  };
  const stroll = (q, x, o = {}) => {
    const wk = walk(q, 1);
    w.penguin({ p: [x, wk.y * 0.7, 0], s: 1.15, r: [0, PI / 2 - 0.25, 0], foot: wk.foot, lean: wk.lean * 0.8, head: [0.26, 0, 0], up: [0.12, 0.12], eye: "sad", ...o });
  };
  S(105, 0, (q, u, a) => {
    const x = -14 + a * 0 + Math.floor(u) * 0.2;
    town(q, x);
    stroll(a, x);
    prints(x, 0);
    w.flakes(a, { at: [x + 3, 7, 0], box: [44, 17, 30], n: 330, size: 0.12 });
    return { cam: [[x + 3.4, 4.0, 26], [x + 3.0, 4.6, -2], 30], L: L.night({ ...lampL(x + 2), at: [x, 2, -3], size: 17 }), focus: 26, ap: 0.6, fin: () => ({ exp: 1.18 }) };
  });
  S(107, 0, (q, u, a) => {
    const x = -7.6 + Math.floor(u) * 0.2;
    town(q, x);
    stroll(a, x, { r: [0, PI / 2 - 0.75, 0] });
    prints(x, 0);
    w.flakes(a, { at: [x + 1, 4, 3], box: [24, 12, 16], n: 260, size: 0.1 });
    return { cam: [[x + 3.6, 2.7, 12.5], [x + 0.9, 2.5, 0], 27], L: L.night({ ...lampL(x), at: [x, 2, -2], size: 12 }), focus: 12.8, ap: 1.1, fin: () => ({ exp: 1.18 }) };
  });
  const CX = 5.4;
  S(109, 0, (q, u, a) => {
    const x = Math.min(3.2, -1 + Math.floor(u) * 0.2), st = x >= 3.2;
    town(q, x);
    if (st) w.penguin({ p: [3.2, 0, 0], s: 1.15, r: [0, PI / 2 - 0.4 + 1.2 * ease.io(seg(u, 24, 30)), 0], head: [-0.3 * ease.io(seg(u, 24, 30)), 0, 0], up: [0.12, 0.12], eye: "sad" });
    else stroll(a, x);
    prints(x, 0);
    w.flakes(a, { at: [x + 1, 7, 0], box: [44, 17, 30], n: 330, size: 0.12 });
    return { cam: [[1.5, 1.4, 21], [0.2, 6.2, -10], 34], L: L.night({ ...lampL(3), at: [2, 2, -3], size: 16 }), focus: 21.5, ap: 0.5, fin: () => ({ exp: 1.18 }) };
  });
  S(111, 0, (q, u, a) => {
    const g = u >= 4 ? Math.exp(-(u - 4) * 0.12) : 0;
    town(q, 4);
    coins.put([CX, 0.2, 1.6], 0.5, [0.9, 0.3, 0.25]);
    w.penguin({ p: [3.0, 0, 0.6], s: 1.15, r: [0, 1.1, 0], head: [u > 5 ? 0.42 : 0.05, 0.1, 0], up: [0.12, 0.12], eye: u > 6 ? "wide" : "sad" });
    w.flakes(a, { at: [5, 3, 3], box: [16, 10, 9], n: 160, size: 0.07 });
    return { cam: [[7.8, 1.3, 9.4], [CX - 1.1, 1.5, 1.2], 27], L: L.night({ ...lampL(3), b: [[6.4, 2.2, 3.4], 0xffe2a0, 4 + 40 * g], at: [4.5, 1, 1], size: 7 }), focus: 8.2, ap: 1.1, fin: () => ({ exp: 1.18 }) };
  });
  S(112, 0, (q, u, a) => {
    const g = u >= 8;
    town(q, 4);
    const k = ease.back(seg(u, 1, 4));
    w.penguin({ p: [g ? 3.2 - (u - 8) * 0.95 : 3.2, g ? Math.abs(sin(u * 1.6)) * 0.35 : 0.1 * k, 0.6], s: 1.15, r: [0, g ? -PI / 2 + 0.3 : 0.25, 0], head: [g ? -0.1 : lerp(0.35, -0.12, k), 0, g ? 0 : 0.12 * sin(q * 1.6) * k], up: g ? [0.9, 0.9] : [0.4 + k, 0.4 + k], fwd: g ? [-0.4, -0.4] : [0, 0], beak: mouth(q), eye: k > 0.5 ? "wide" : "sad", foot: g ? walk(q * 1.5, 3).foot : [0, 0], lean: g ? walk(q * 1.5, 3).lean : 0, tail: g ? 1.2 : 0 });
    w.flakes(a, { at: [3, 4, 3], box: [20, 11, 10], n: 200, size: 0.08 });
    return { cam: g ? [[2.6, 2.4, 14], [1.0, 2.3, 0], 30] : [[3.6, 2.7, 9.5 - 1.6 * k], [3.3, 2.65, 0.6], 27], L: L.night({ ...lampL(3), at: [3, 1, 1], size: 10, b: [[5, 4, 5], 0xffd9a0, 40] }), focus: g ? 13.4 : 8.6 - 1.6 * k, ap: 0.9, fin: (P) => ({ exp: 1.18, zoom: 1 + 0.05 * Math.exp(-Math.max(0, P - at(112, 8)) * 0.4) * (P > at(112, 8) ? 1 : 0) }), ov: (ov, P) => column(ov, said(at(112, 2), "やっぱりやだ!"), P, { x: -0.6, s: 0.12, fill: C.tomato }) };
  });
  Object.assign(w, { town_: town, lampL, prints_: prints, still, lost, fillOf, PALS, belt_: belt });
}
