import { PAL, NAMES, blend } from "./palette.js";
import { BAR } from "./score.js";
import { clamp, mix, step01, ramp, easeOut, easeIn, easeInOut, rnd, wob, add, sub, mul, mad, cross, norm, polar, mix3, TAU } from "./math.js";
import { UP, heading, sway, spline, bird, floating, flock, skein, veil, stars, splash, puff, strokes, jolt } from "./stage.js";

const LX = 0.35, PI = Math.PI, NORTH = PI, EAST = PI / 2, WEST = -PI / 2;
const at = (o) => NAMES.indexOf(o) * 3;
const tint = (pal, from) => {
  const p = pal.slice();
  for (const [k, c] of Object.entries(from)) p.set(typeof c === "string" ? pal.slice(at(c), at(c) + 3) : c, at(k));
  return p;
};
const shade = (p) => tint(p, { birdLit: "paper", birdMid: "paper", birdDeep: "paper" });
PAL.cut = shade(PAL.moon);
PAL.neg = tint(PAL.moon, { birdMid: "birdLit", birdDeep: "birdLit" });

const KEYS = [[0, "dusk"], [11, "dusk"], [18, "night"], [46, "night"], [50, "night"], [55, "storm"], [56, "white"], [63, "white"], [66, "storm"], [70, "storm"], [73.5, "moon"], [128, "moon"], [131, "hush"], [135.96, "hush"], [135.99, "sunrise"], [156, "sunrise"], [160, "day"], [167.97, "day"], [168, "morning"], [200, "morning"]];
const palette = (b) => {
  let k = 0;
  while (k < KEYS.length - 2 && KEYS[k + 1][0] <= b) k++;
  return blend(PAL[KEYS[k][1]], PAL[KEYS[k + 1][1]], step01(KEYS[k][0], KEYS[k + 1][0], b));
};

const HOME = [8300, 0, 9000];
const RAFT = [[-0.9, -6.4, 1.25, 2], [1.75, -8.2, -1.5, 2], [-3.5, -11.5, 1.6, 2], [4.6, -14.5, -1.2, 2], [-7.5, -18, 1.35, 2], [8.5, -22, 1.7, 2], [-1.5, -26, -1.45, 2], [12, -34, 1.5, 2], [-14, -31, 1.4, 2]];

export function film(sc, ground, opt = {}) {
  let tall = false;
  const lakeCam = (u) => {
    const e = [HOME[0] + mix(-1.1, 0.5, u), mix(1.75, 1.45, u), HOME[2] + mix(2.2, 0.4, u)];
    return { eye: e, target: add(e, polar(NORTH - (tall ? 0.09 : 0.03), 0.155)), fov: 0.8 };
  };
  const moonAt = (az, el, r = 0.035, halo = 0.35) => ({ disc: [...polar(az, el), r], discP: [1, halo, 0, 0], glow: [...polar(az, Math.max(0.04, el * 0.4)), 0.45], light: polar(az + 0.55, 0.5) });
  const sunAt = (az, el, r = 0.09, k = 0.95) => ({ disc: [...polar(az, el), r], discP: [1, 0.3, 0.75, 0], glow: [...polar(az, Math.max(0.03, el)), k], light: polar(az, Math.max(0.16, el + 0.12)), through: 1 });

  const press = (b, b0, n = 6) => {
    const k = (b - b0) * 4;
    return k < 0 ? 0 : clamp((Math.floor(k) + easeOut((k % 1) * 4)) / n);
  };
  const ringPack = (list) => {
    const o = new Float32Array(160);
    list.slice(0, 40).forEach((r, i) => o.set(r, i * 4));
    return { ringData: o, nring: Math.min(40, list.length) };
  };
  const grove = ["home", 8200, 7900, 4600, 5200];
  const still = (b, t) => {
    const list = [];
    RAFT.forEach(([x, z], i) => {
      const p = BAR * 4, age = (t + i * 1.7) % p;
      list.push([HOME[0] + x, HOME[2] + z, age, 0.5]);
    });
    return ringPack(list);
  };

  const raft = (b, t, wake = 0, warm = 0) => RAFT.map(([x, z, a, p], i) => floating(HOME[0] + x + wob(t * 0.09, i) * 0.35, HOME[2] + z + wob(t * 0.07, i + 5) * 0.3, a + wob(t * 0.08, i + 11) * 0.16, warm ? (i % 4 === 1 ? 2 : 1) : p - step01(0, 0.6, wake - i * 0.35), { y: Math.sin(t * 1.3 + i) * 0.008, tip: Math.sin(t * 1.1 + i * 2) * 0.015 }));

  const shots = [];
  const shot = (from, to, f) => shots.push({ from, to, f });

  shot(0, 8, (b, t) => {
    const open = easeInOut(ramp(1.5, 8, b));
    return { ...lakeCam(b / 16), lake: true, grove, birds: raft(b, t), ink: [0, 0, 0, 0, 0, 0, 0, 0], sheet: [1 - open, 0.4, 0.4, 0.035], ...moonAt(tall ? 2.95 : 2.79, tall ? 0.52 : 0.4), key: [mix(0.55, 0.95, ramp(0, 6, b)), 1], ...still(b, t), ichi: [0.72, 0, 0, 0] };
  });
  shot(8, 16, (b, t, X) => ({
    ...lakeCam(b / 16), lake: true, grove, birds: raft(b, t), ...still(b, t), ...moonAt(tall ? 2.95 : 2.79, tall ? 0.52 : 0.4),
    ink: [press(b, 8), press(b, 10), press(b, 12), press(b, 14), press(b, 14.25), 1, press(b, 15, 4), press(b, 13)], ichi: [0.72, 0.8 * press(b, 9), 0, 0], jolt: 9,
    stars: stars(sc, X.s, t, NORTH, ramp(15, 16, b), { low: 0.42, high: 0.12 }),
  }));

  const RAFT2 = [[0, 0, 1.2], [-1.7, -1.5, 1.45], [1.6, -2.3, -1.3], [3.4, -0.6, 1.0], [-3.6, -3.4, 1.6], [5.2, -4.2, -1.6], [0.4, -5.4, 1.4], [-5.8, -1.7, 1.2]];
  const near2 = (b, t, from) => RAFT2.map(([x, z, a], i) => {
    const lift = step01(0, 0.35, b - from - i * 0.25), sh = Math.exp(-Math.max(0, b - from - i * 0.25 - 0.3) * 5) * (b > from + i * 0.25 + 0.3 ? 1 : 0);
    return floating(8200 + x + wob(t * 0.1, i) * 0.2, 8600 + z + wob(t * 0.08, i + 3) * 0.2, a + wob(t * 0.12, i + 7) * 0.12 + sh * Math.sin(b * 60) * 0.06, 2 - lift, { y: Math.sin(t * 1.4 + i) * 0.01 });
  });
  const soft = (b, list) => ringPack(list.map(([x, z], i) => [8200 + x, 8600 + z, ((b * BAR + i * 1.3) % 5.2), 0.55]));
  const night = { lake: true, grove, fog: [0.00016, 420, 0, 0.6] };

  shot(16, 18, (b, t, X) => {
    const u = ramp(16, 18, b), e = [8200 + mix(1.5, 0.9, u), 0.5, 8600 + mix(2.6, 2.2, u)];
    return { ...night, eye: e, target: [8200 - 0.05, 0.3, 8600], fov: 0.5, birds: near2(b, t, 17.25), ...soft(b, RAFT2), ...moonAt(3.35, 0.3), snow: [0.02, 14, 0.0252, 0] };
  });
  shot(18, 20, (b, t, X) => {
    const u = ramp(18, 20, b), e = [8200 + mix(-3.4, -1.2, u), 0.75, 8600 + 5.2];
    return { ...night, eye: e, target: [e[0] + 0.7, 0.62, 8600 - 3], fov: 0.62, birds: near2(b, t, 18.2), ...soft(b, RAFT2), ...moonAt(2.95, 0.36, 0.045), snow: [0.05, 16, 0.0273, 0], stars: stars(sc, X.s, t, NORTH, 1, { low: 0.3, high: 0.2 }) };
  });
  const paddle = (b, i) => {
    const v = 1.15 + rnd(i, 7) * 0.25, d = (b - 20) * BAR * v;
    return [8200 + ((i % 3) - 1) * 1.6 + rnd(i, 5) - 0.5 + d * 0.97, 8596 - i * 1.15 - d * 0.22];
  };
  const wakes = (b, n) => {
    const out = [];
    for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) {
      const st = Math.floor(b * 4) / 4 - k * 0.25, p = paddle(st, i);
      out.push([p[0] - 0.2, p[1], (b - st) * BAR, 0.42]);
    }
    return ringPack(out);
  };
  shot(20, 22, (b, t, X) => {
    const u = ramp(20, 22, b), l = paddle(b, 0), e = [l[0] + mix(3.4, 2.2, u), 0.34, l[1] + 4.2];
    return { ...night, eye: e, target: [l[0] + 0.5, 0.55, l[1] - 2], fov: 0.6, birds: [0, 1, 2, 3, 4, 5, 6].map((i) => floating(...paddle(b, i), 1.35 + wob(t * 0.3, i) * 0.06, 1, { tip: Math.sin(t * 4 + i) * 0.02 })), ...wakes(b, 7), ...moonAt(tall ? 2.88 : 2.75, 0.34, 0.045), snow: [0.12, 16, 0.0294, 0], stars: stars(sc, X.s, t, NORTH, 0.9, { low: 0.3, high: 0.2 }) };
  });
  shot(22, 24, (b, t, X) => {
    const l = paddle(b, 3), e = [l[0] - 5.2, 1.5, l[1] + 3.4], op = (i) => step01(0, 0.45, b - 23.2 - rnd(i, 9) * 0.3);
    return { ...night, eye: e, target: [l[0] + 3, 0.5, l[1] - 0.6], fov: 0.72, birds: [0, 1, 2, 3, 4, 5, 6].map((i) => floating(...paddle(b, i), 1.35, 1, { open: op(i), amp: op(i) * 0.7, phase: X.wing, y: op(i) * 0.05, tip: op(i) * 0.12 })), ...wakes(b, 7), ...moonAt(tall ? 1.92 : 2.1, tall ? 0.26 : 0.165, 0.05), snow: [0.2, 18, 0.0315, 0], stars: stars(sc, X.s, t, EAST, 0.9) };
  });

  const dash = (tt) => {
    const x = 5 * tt + 0.42 * tt * tt;
    return [7950 + x, 0.13 + 0.05 * Math.max(0, tt - 9), 8700 - x * 0.12];
  };
  const T = (b, b0) => (b - b0) * BAR;
  const feet = (n, tt, b, X, o) => {
    const rings = [], sparks = [], e = Math.floor(b * 8) / 8;
    for (let k = 0; k < 6; k++) {
      const st = e - k / 8, q = T(st, 24);
      if (q < 0) break;
      const fl = flock(dash, q, { ...o, n: Math.min(n, 6), phase: 0 });
      fl.forEach((f, i) => {
        const age = tt - q;
        if (rings.length < 40) rings.push([f[0] - 0.1, f[2] + (k % 2 ? 0.1 : -0.1), age, 1.1]);
        splash(sparks, f[0] - 0.1, f[2], age, Math.round(st * 8) * 9 + i, { n: 9, power: 0.8, dir: [2.2, 0], life: 0.7, size: 0.02 });
      });
    }
    return { ...ringPack(rings), sparks };
  };
  const herd = { side: -1, gap: 2.1, wide: 0.75, loose: 0.25, seed: 2, run: 1 };
  const running = (b, t, X, n, amp = 1) => {
    const tt = T(b, 24), o = { ...herd, n, phase: X.wing, foot: b * 4, amp: amp * ramp(24, 24.6, b) * 0.95, open: step01(24, 24.35, b) };
    return { tt, l: dash(tt), birds: flock(dash, tt, o), ...feet(n, tt, b, X, herd) };
  };
  shot(24, 26, (b, t, X) => {
    const r = running(b, t, X, 9), u = ramp(24, 26, b), e = [r.l[0] + mix(6.6, 4.2, u), 0.95, r.l[2] - mix(5.6, 4.4, u)];
    return { ...night, ...r, eye: e, target: [r.l[0] - 3.2, 0.85, r.l[2] - 1.4], fov: 0.66, ...moonAt(-0.95, 0.24, 0.05), snow: [0.28, 18, 0.0336, 0], stars: stars(sc, X.s, t, WEST, 0.9) };
  });
  shot(26, 28, (b, t, X) => {
    const r = running(b, t, X, 9), e = add([r.l[0] - 0.6, 0.62, r.l[2] + 6.2], sway(t, 0.5));
    return { ...night, ...r, eye: e, target: [r.l[0] - 0.4, 0.75, r.l[2] - 2], fov: 0.62, ...moonAt(tall ? 2.8 : 2.7, tall ? 0.3 : 0.235, 0.05), snow: [0.3, 18, 0.0336, 0], stars: stars(sc, X.s, t, NORTH, 0.9, { low: 0.3, high: 0.2 }) };
  });
  shot(28, 30, (b, t, X) => {
    const r = running(b, t, X, 11), u = ramp(28, 30, b), e = add([r.l[0] - mix(8.4, 7, u), 0.5, r.l[2] - 1.2], sway(t, 0.5));
    return { ...night, ...r, eye: e, target: [r.l[0] + 4, 0.7, r.l[2] - 2], fov: 0.7, ...moonAt(1.52, 0.2, 0.05), snow: [0.32, 18, 0.0336, 0], stars: stars(sc, X.s, t, EAST, 0.9) };
  });
  shot(30, 32, (b, t, X) => {
    const r = running(b, t, X, 17), u = ramp(30, 32, b), e = [r.l[0] - 9 + u * 3, mix(1.1, 0.7, u), r.l[2] + mix(13, 9.5, u)];
    return { ...night, ...r, eye: e, target: [r.l[0] - 8 + 3 * u, 1.5, r.l[2] - 4], fov: 0.66, ...moonAt(2.75, 0.3, 0.045), snow: [0.34, 20, 0.0336, 0], stars: stars(sc, X.s, t, NORTH, 0.9, { low: 0.3, high: 0.2 }) };
  });

  const rise = (tt) => {
    const x = 13 * tt + 0.7 * tt * tt;
    return [8200 + x, 0.4 + 1.6 * tt + 0.62 * tt * tt, 8640 - x * 0.12 - 0.35 * tt * tt];
  };
  shot(32, 34, (b, t, X) => {
    const tt = T(b, 32), l = rise(tt), u = ramp(32, 34, b), e = [8200 + 13, 0.45, 8640 + 3.4], aim = add(rise(Math.min(tt, 2.6)), [0, 0.7 + u * 0.5, 0]);
    const sparks = [], rings = [];
    flock(rise, 0, { n: 9, phase: 0, gap: 2.6, seed: 4 }).forEach((f, i) => {
      splash(sparks, f[0], f[2], tt, i + 70, { n: 26, power: 1.5, dir: [4, 0], life: 1.1, size: 0.026 });
      rings.push([f[0], f[2], tt, 1.2]);
      rings.push([f[0] + 1, f[2], Math.max(0, tt - 0.2), 0.9]);
    });
    return { ...night, eye: e, target: aim, fov: 0.95, birds: flock(rise, tt, { n: 13, phase: X.wing, gap: 2.5, seed: 4 }), sparks, ...ringPack(rings), ...moonAt(2.6, 0.34, 0.05), snow: [0.34, 20, 0.0336, 0], stars: stars(sc, X.s, t, NORTH, 1), spatter: 0.9 };
  });
  shot(34, 36, (b, t, X) => {
    const tt = T(b, 32), l = rise(tt), f = heading(rise, tt), e = add(add(l, [-7.5, 2.6, 7.5]), sway(t));
    return { ...night, eye: e, target: add(l, [3.4, 0.2, -3]), fov: 0.85, birds: flock(rise, tt, { n: 15, phase: X.wing, gap: 2.5, seed: 4 }), ...moonAt(2.5, 0.3, 0.05), snow: [0.34, 26, 0.042, 0], stars: stars(sc, X.s, t, NORTH - 0.4, 1) };
  });
  const cross1 = (tt) => [8100 + 24 * tt, 90 + 2.4 * tt, 8350 - 9 * tt];
  shot(36, 40, (b, t, X) => {
    const tt = T(b, 36), l = cross1(tt), u = ramp(36, 40, b), h = mix(22, 32, easeInOut(u));
    return { ...night, eye: add(l, [-7, h, 2.6]), target: add(l, [-7, 0, 2.58]), up: polar(mix(1.9, 1.15, u), 0), fov: 0.8, birds: flock(cross1, tt, { n: 15, phase: X.wing, gap: 2.7, seed: 4 }), ...moonAt(2.2, 0.8, 0.05), wave: [0.5, 0.05, 1, 1.1], snow: [0.3, 46, 0.105, 0], ichi: [0.75, 0.6, 0.18, 0.4], fogs: 0.5 };
  });

  const vale = spline([[9500, 60, 8900], [8900, 95, 7900], [8250, 150, 6900], [7900, 420, 5950], [7900, 860, 5100]], [0, 3.2, 6.4, 9.6, 12.8]);
  const chase = (path, tt, back, up, ahead = 14, r = 0) => {
    const l = path(tt), f = heading(path, tt - 0.2), s = norm(cross(f, UP));
    return { eye: add(add(mad(l, f, -back), [0, up, 0]), mul(s, r)), target: mad(l, f, ahead) };
  };
  const plk = (b) => (sc.pluck.at(b) - 0.4) * sc.pluck.live(b);
  shot(40, 44, (b, t, X) => {
    const tt = T(b, 40) + 1.4, c = chase(vale, tt, 19, 5.2, 24, 1.5);
    return { ...night, ...c, roll: wob(t * 0.4, 1) * 0.03, fov: 0.9, birds: flock(vale, tt, { n: 17, phase: X.wing, gap: 2.9, seed: 6, lift: plk(b) * 1.6 }), ...moonAt(2.62, 0.36, 0.045), snow: [0.18, 46, 0.063, 0], stars: stars(sc, X.s, t, NORTH, 1, { low: 0.4, high: 0.25 }), spatter: 0.5, strokes: [40, 60, 8, 0.05], vel: [-10, 10, -200] };
  });
  const flank = (tt) => [6750 + 78 * tt, 1000 + 9 * tt + 14 * Math.sin(tt * 0.6), 5750 + 90 * Math.sin(tt * 0.33)];
  shot(44, 48, (b, t, X) => {
    const tt = T(b, 44), l = flank(tt), u = ramp(44, 48, b);
    return { ...night, fog: [0.00014, 700, 200, 0.6], eye: add(add(l, [mix(1.6, -1.2, u), 0.5, mix(5.2, 4.4, u)]), sway(t, 0.8)), target: add(l, [mix(0.2, 0.5, u), 0.35 + plk(b) * 0.4, -1]), fov: 0.72, birds: flock(flank, tt, { n: 9, phase: X.wing, gap: 2.7, seed: 6, lift: plk(b) * 1.5 }), ...moonAt(2.72, 0.42, 0.045), snow: [0.2, 30, 0.042, 0], stars: stars(sc, X.s, t, NORTH, 1, { low: 0.35, high: 0.3 }), strokes: [50, 34, 5, 0.035], vel: [78, 9, 0] };
  });
  const ridge = (tt) => {
    const x = 6900 + 62 * tt, z = 4750 + 40 * tt;
    let h = 0;
    for (let i = -3; i <= 3; i++) h += ground(x + i * 55, z + i * 35) / 7;
    return [x, h + 70, z];
  };
  shot(48, 50, (b, t, X) => {
    const tt = T(b, 48), l = ridge(tt), f = heading(ridge, tt);
    return { ...night, fog: [0.00014, 700, 200, 0.6], eye: add(mad(l, f, -26), [0, 21, 0]), target: mad(l, f, 2), fov: 0.82, birds: flock(ridge, tt, { n: 15, phase: X.wing, gap: 2.8, seed: 6 }), ...moonAt(1.2, 0.5, 0.045), snow: [0.24, 40, 0.063, 0], spatter: 0.5, strokes: [40, 50, 7, 0.05], vel: mul(f, 74) };
  });
  shot(50, 52, (b, t, X) => {
    const tt = T(b, 48), l = ridge(tt), f = heading(ridge, tt), s = norm(cross(f, UP)), u = ramp(50, 52, b);
    return { ...night, fog: [0.00014, 700, 200, 0.6], eye: add(add(mad(l, f, mix(9, 6.4, u)), mul(s, mix(-2.6, 1.9, u))), [0, 1.1, 0]), target: add(mad(l, f, -3), [0, 0.5, 0]), fov: 0.78, birds: flock(ridge, tt, { n: 13, phase: X.wing, gap: 2.8, seed: 6, lift: plk(b), stack: 0.28 }), ...moonAt(-2.45, 0.3, 0.05), light: polar(LX, 0.42), snow: [0.32, 34, 0.0462, 0], stars: stars(sc, X.s, t, -2.2, 1), strokes: [50, 40, 6, 0.04], vel: mul(f, 74) };
  });
  const past = (tt) => [7606 + 9 * tt, 353 + 0.9 * tt, 8806];
  shot(52, 56, (b, t, X) => {
    const tt = T(b, 52), u = ramp(52, 56, b), l = past(tt), e = [7650, 330, 8950];
    return { lake: true, grove, fog: [mix(0.0002, 0.0011, u * u), mix(500, 1600, u), 0, mix(0.6, 0.35, u)], eye: e, target: [mix(7480, 7600, u), 760, 6750], fov: mix(0.6, 0.52, u), birds: skein(past, tt, { groups: 5, size: 8, spread: [12, 9, 2.6], phase: X.wing, amp: 1 - step01(54.9, 55.2, b), gap: 3.6, seed: 1 }), birdLine: 0.8, birdLit: 1.25, ...moonAt(2.62, 0.5, 0.045), snow: [mix(0.2, 1, u), 70, 0.158, 0], stars: stars(sc, X.s, t, NORTH, 1 - u, { low: 0.4, high: 0.25 }), wind: [t * mix(6, 12, u), -t * 2, 0] };
  });

  const alone = (b) => {
    const q = (b % 2) / 2, k = step01(0, 0.12, q) * (1 - step01(0.5, 0.66, q));
    return k * 0.9;
  };
  const lone = (tt) => [8000 + 15 * tt, 260 + 2.5 * Math.sin(tt * 0.5), 7600];
  const whiteout = { landOn: false, fog: [0.02, 4000, 0, 0.9], snowDim: 0.95, bands: [0, 0, 0, 0] };
  shot(56, 60, (b, t, X) => {
    const tt = T(b, 56), l = lone(tt), u = ramp(56, 60, b);
    return { ...whiteout, eye: add(l, [mix(3.4, 2.2, u), mix(-0.5, 0.5, u), mix(5.4, 8.4, u)]), target: add(l, [mix(0.4, 1.2, u), 0.1, 0]), fov: 0.62, birds: flock(lone, tt, { n: 1, phase: X.wing, amp: alone(b), loose: 1.4, seed: 9 }), birdFog: 0.2, ...moonAt(2.4, 0.6, 0.03, 0), discP: [0, 0, 0, 0], birdLit: 0.75, bands: [1.1, t * 9, 0.35, 0], snow: [1, 20, 0.0462, 0], wind: [-t * 5, -t * 1.7, t], ichi: [0.6, 0.25, 0, 0], spatter: 1.2, fall: [0, 1, 0, 1 - ramp(56, 56.8, b)] };
  });
  const far1 = (tt) => [7782 + 5.4 * tt, 268.5 - 0.7 * tt, 7384 - tt];
  shot(60, 64, (b, t, X) => {
    const tt = T(b, 60), l = far1(tt), u = ramp(60, 64, b);
    return { fog: [mix(0.0016, 0.00075, u), 1500, 0, 0.5], eye: [7800, 262, 7420], target: add([7800, 262, 7420], [mix(-14, 14, u), 15, -80]), fov: 0.56, birds: flock(far1, tt, { n: 1, phase: X.wing, amp: alone(b), loose: 1.4, seed: 9 }), ...moonAt(2.75, 0.4, 0.04, 0.2), discP: [0.0, 0, 0, 0], bands: [1.1, t * 9, 0.62, 0], birdFog: 0.05, birdLit: 1.3, snow: [0.9, 60, 0.126, 0], wind: [-t * 6, -t * 2, 0], ichi: [0.65, 0.4, 0, 0] };
  });
  const SPOT = [8160, 0, 8300];
  const land1 = (tt) => {
    const r = Math.max(0, 6.2 - tt), k = Math.min(tt, 6.2);
    const x = tt < 6.2 ? -(1.15 * r * r + 2.6 * r) : 1.6 * (1 - Math.exp(-(tt - 6.2) * 1.5));
    return [SPOT[0] - 1.6 + x, 0.06 + 0.34 * r ** 1.55 * step01(0, 0.6, r), SPOT[2] - (x < 0 ? x * 0.25 : 0)];
  };
  shot(64, 68, (b, t, X) => {
    const tt = T(b, 64), l = land1(tt), r = 6.2 - tt, flare = step01(1.3, 0.2, r), down = step01(0, 0.7, -r), set = step01(0, 1, -r - 0.15);
    const f = norm(add(heading(land1, Math.min(tt, 6.1)), [0, flare * 0.55 * (1 - down), 0])), sparks = [], rings = [];
    for (let k = 0; k < 5; k++) splash(sparks, SPOT[0] - 1.7 + k * 0.28, SPOT[2], -r - k * 0.09, 200 + k, { n: 16, power: 0.9, dir: [1.6, 0], life: 0.9, size: 0.018 });
    for (let k = 0; k < 6; k++) if (-r > k * 0.12) rings.push([SPOT[0] - 1.7 + k * 0.26, SPOT[2], -r - k * 0.12, 1.1]);
    const e = [SPOT[0] + 4.4, 0.55, SPOT[2] + 5.2];
    const B = bird([l[0], mix(l[1], 0.02, down), l[2]], norm(mix3(f, polar(1.45, 0), down)), UP, X.wing, { amp: mix(alone(b) * (1 - flare), 0.95, flare) * (1 - down), open: 1 - set, pose: down, run: flare * (1 - down), foot: 0.5 });
    return { lake: true, grove, fog: [mix(0.00075, 0.0005, ramp(64, 68, b)), 900, 0, 0.5], eye: e, target: add(mix3(l, SPOT, mix(0.12, 0.45, down)), [0, mix(0.2, 0.35, down), 0]), fov: mix(0.3, 0.6, step01(3.5, 0.3, r)), birds: [B], sparks, ...ringPack(rings), ...moonAt(2.75, 0.4, 0.04, 0.2), discP: [0, 0, 0, 0], snow: [0.7, 26, 0.042, 0], wind: [-t * 1.6, -t * 1.3, 0], ichi: [0.65, 0.5, 0, 0], wave: [1, 0.035, 1, 0] };
  });
  const pianoRings = (b, X, c, o = {}) => ringPack(sc.recent("piano", X.s, o.life ?? 3.6, 18).map(([age, n]) => {
    const lo = n[2] < 66, a = lo ? 2.4 + rnd(n[2], 3) * 1.4 : -0.9 + ((n[2] - 72) / 18) * 2.9, r = (lo ? 1.4 : 2.1) + rnd(Math.round(n[0]), 12) * 1.5;
    return [c[0] + Math.sin(a) * r * (o.k ?? 1), c[2] + Math.cos(a) * r * (o.k ?? 1), age, 0.55 + n[3] * 1.1];
  }));
  shot(68, 72, (b, t, X) => {
    const u = ramp(68, 72, b), a = 1.2 + u * 0.7, c = [SPOT[0], 0, SPOT[2]];
    return { lake: true, grove, fog: [0.00045, 900, 0, 0.5], eye: [c[0], mix(5.6, 11, easeInOut(u)), c[2] + 0.01], target: c, up: polar(a, 0), fov: 0.72, birds: [floating(c[0], c[2], 1.45 + wob(t * 0.2, 2) * 0.3, 1, { tip: Math.sin(t) * 0.01 })], ...pianoRings(b, X, c), ...moonAt(2.75, 0.5, 0.04, 0.2), discP: [0, 0, 0, 0], snow: [0.55, 18, 0.0336, 0], wind: [-t * 0.6, -t * 1.1, 0], ichi: [0.8, 0.35, 0.16, 0.3], wave: [0.7, 0.03, 1, 0] };
  });
  shot(72, 76, (b, t, X) => {
    const u = ramp(72, 76, b), c = SPOT, v = easeInOut(u), e = [c[0] - 1.4, 0.62, c[2] + mix(4.6, 5.6, v)];
    return { lake: true, grove, fog: [mix(0.0004, 0.00012, v), 600, 0, 0.6], eye: e, target: add(e, polar(NORTH - 0.24, mix(0.0, 0.2, v))), fov: 0.8, birds: [floating(c[0] - 0.1, c[2], 1.35 + wob(t * 0.2, 2) * 0.12, 1, { tip: Math.sin(t) * 0.01 })], ...pianoRings(b, X, [c[0], 0, c[2] - 1.5]), ...moonAt(2.62, 0.36, 0.05), discP: [ramp(0.2, 0.55, u), 0.4 * v, 0, 0], bands: [mix(1.2, 0.35, v), t * 0.6, 0.3, 0], snow: [0.5 * (1 - v), 18, 0.0315, 0], wind: [-t * 0.6, -t * 1, 0], wave: [1, 0.05, 1, 1.2 * v], stars: stars(sc, X.s, t, NORTH, v * v, { low: 0.3, high: 0.25 }) };
  });
  const transit = (tt) => [2050 + 17 * tt, 1210 + 4 * tt, 0];
  shot(76, 80, (b, t, X) => {
    const tt = T(b, 76), u = ramp(76, 80, b), e = [8160, 20, 8300], d = polar(2.62, 0.3), side = norm(cross(d, UP)), up = cross(side, d), far = 235;
    const p = (q) => add(add(mad(e, d, far), mul(side, -20 + 7 * q)), mul(up, -5 + 0.9 * q));
    return { landOn: true, lake: false, fog: [0.00014, 600, 0, 0.6], eye: e, target: add(e, polar(2.62 + mix(-0.02, 0.02, u), 0.285)), fov: mix(0.44, 0.38, u), birds: flock(p, tt, { n: 23, phase: X.wing, gap: 3.4, wide: 0.7, seed: 12, amp: 0.9, wave: 0.08 }), pal: PAL.cut, birdLine: 0, ...moonAt(2.62, 0.3, 0.125, 0.3), bands: [0.55, t * 0.8, 0.3, 0], stars: stars(sc, X.s, t, 2.62, 1, { low: 0.12, high: 0.3 }), ichi: [0.8, 0.5, 0, 0] };
  });

  const off = (tt) => {
    const x = tt < 2.4 ? 1.2 * tt * tt : 6.9 + 5.76 * (tt - 2.4) + 0.9 * (tt - 2.4) ** 2;
    return [SPOT[0] + x, 0.1 + (tt > 2 ? 0.55 * (tt - 2) ** 1.8 : 0), SPOT[2] - x * 0.1];
  };
  const calm = { lake: true, grove, fog: [0.00012, 500, 0, 0.6] };
  shot(80, 83, (b, t, X) => {
    const tt = T(b, 80), l = off(tt), u = ramp(80, 83, b), run = step01(0.2, 0.6, tt) * (1 - step01(2.3, 3, tt)), sparks = [], rings = [];
    for (let k = 0; k < 9; k++) {
      const st = 0.35 + (Math.floor((Math.min(tt, 2.5) - 0.35) / 0.217) - k) * 0.217, p = off(st);
      if (st < 0.35) break;
      splash(sparks, p[0], p[2], tt - st, 300 + Math.round(st * 10), { n: 12, power: 0.9, dir: [2, 0], life: 0.8, size: 0.018 });
      rings.push([p[0], p[2], tt - st, 1.1]);
    }
    const f = heading(off, tt), op = step01(0, 0.5, tt), B = bird(l, norm(add(f, [0, 0.1 * run, 0])), UP, X.wing * 2, { amp: op, open: op, pose: 1 - step01(0.1, 0.6, tt), run, foot: tt * 2.3 });
    const e = [mix(l[0], SPOT[0] + 4, 0.25) - 0.5, mix(0.55, 1.1, u), SPOT[2] + mix(6.4, 7.4, u)];
    return { ...calm, eye: e, target: add([l[0] + 0.8, mix(0.9, l[1] + 0.9, u), l[2]], [0, u, 0]), fov: mix(0.66, 0.85, u), birds: [B], sparks, ...ringPack(rings), ...moonAt(2.5, 0.36, 0.05), veil: veil(sc, b, t, e, [{ az0: 4.3, az1: mix(2.9, 2.75, u), el: 0.34, hi: 0.18, tall: 0.42, span: 3.2, from: 80, edge: 0.86 }]), stars: stars(sc, X.s, t, NORTH, 1, { low: 0.4, high: 0.3 }), wave: [1, 0.05, 1, 1.1] };
  });
  const climb = (tt) => [8200 + 14 * tt, 60 + 13 * tt, 8000 - 9 * tt];
  shot(83, 85.5, (b, t, X) => {
    const tt = T(b, 83), l = climb(tt), u = ramp(83, 85.5, b), e = add(l, [mix(-3, -1.6, u), mix(-4.2, -3.4, u), mix(4.4, 3.4, u)]);
    return { ...calm, lake: false, eye: e, target: add(l, [0.4, 0.3, 0]), fov: 0.95, roll: 0.1, birds: flock(climb, tt, { n: 1, phase: X.wing * 2, loose: 0.8, seed: 9 }), ...moonAt(2.35, 0.95, 0.05), veil: veil(sc, b, t, e, [{ az0: 4.5, az1: 1.9, el: 0.5, hi: 0.24, tall: 0.55, span: 5 }]), stars: stars(sc, X.s, t, 2.6, 1, { low: 0.6, high: 0.5 }), ichi: [0.8, 0.4, 0, 0] };
  });
  const join = (tt) => [8200 + 20 * tt, 700 + 8 * tt, 7000 - 8 * tt];
  shot(85.5, 88, (b, t, X) => {
    const tt = T(b, 85.5), u = ramp(85.5, 88, b), l = join(tt), f = heading(join, tt), s = norm(cross(f, UP)), solo = (q) => add(join(q), [mix(-9, -5.4, easeInOut(ramp(0, 4.2, q))), mix(-5.4, -1.2, easeInOut(ramp(0, 4.2, q))), mix(5.2, 3, easeInOut(ramp(0, 4.2, q)))]), p = solo(tt), e = add(mad(p, f, -4.6), [0, -0.9, 2.6]);
    return { ...calm, lake: false, eye: e, target: add(mix3(p, l, 0.55), [0, 0.8, 0]), fov: 0.95, birds: [...flock(join, tt, { n: 15, phase: X.wing, gap: 2.8, seed: 12 }), ...flock(solo, tt, { n: 1, phase: X.wing * 2, seed: 9, loose: 0.3 })], ...moonAt(1.05, 0.5, 0.05), veil: veil(sc, b, t, e, [{ az0: 3.2, az1: 0.7, el: 0.36, hi: 0.24, tall: 0.6, span: 6 }]), stars: stars(sc, X.s, t, 1.9, 1, { low: 0.4, high: 0.5 }) };
  });

  const shaft = (tt) => [8000 + 9 * Math.sin(tt * 0.5), 760 + 34 * tt + 1.1 * tt * tt, 7800 - 12 * tt];
  const inside = (b, t, X) => {
    const tt = T(b, 88), l = shaft(tt), roll = sc.recent("roll", X.s, 0.4, 6), k = ramp(88, 95.5, b), sparks = [];
    strokes(sparks, l, [0, 34 + 60 * k, -12], tt, { n: Math.round(mix(60, 620, k)), box: 46, long: mix(3, 13, k), thin: mix(0.05, 0.09, k), near: 9, alpha: mix(0.5, 1, k) });
    return { tt, l, k, sparks, roll, birds: flock(shaft, tt, { n: 15, phase: X.wing, gap: mix(2.8, 2.2, k), seed: 12, loose: 0.6, bank: 0 }), hit: roll.length ? roll[0][1][1] * Math.exp(-roll[0][0] * 14) : 0 };
  };
  const strip = (b) => [1 - step01(94.4, 95, b), 1, 1, 1, 1 - step01(93.4, 94, b), 1 - step01(94, 94.6, b), 1 - step01(92.4, 93, b), 1];
  const buildSky = (b, X, q) => ({ landOn: false, fog: [0.004, 5000, 0, 1], ink: strip(b), snow: [mix(0.4, 0.9, q.k), 40, 0.084, 0], wind: [0, -X.t * mix(10, 14, q.k), 0], jerk: q.hit * mix(3, 9, q.k), key: [0.95, mix(1, 1.35, q.k)] });
  shot(88, 91, (b, t, X) => {
    const q = inside(b, t, X), u = ramp(88, 91, b), e = add(q.l, [mix(5, 3.4, u), mix(-9, -7.6, u), mix(9, 7.5, u)]);
    return { ...q, eye: e, target: add(q.l, [0, 1.5, -1]), fov: 0.85, roll: mix(-0.1, 0.1, u), ...moonAt(2.75, 1.05, 0.05), ...buildSky(b, X, q), bands: [0.9, t, 0.2, 0], veil: veil(sc, b, t, e, [{ az0: 4.4, az1: 1.8, el: 0.55, hi: 0.2, tall: 0.5, span: 5, power: 1 - ramp(88, 91, b) }]), stars: stars(sc, X.s, t, NORTH, 0.8 * (1 - u), { low: 0.7, high: 0.4 }) };
  });
  shot(91, 93.5, (b, t, X) => {
    const q = inside(b, t, X), u = ramp(91, 93.5, b), a = mix(-0.7, 0.65, u), e = add(q.l, [Math.sin(a) * 13, mix(7, -4, u), Math.cos(a) * 13]);
    return { ...q, eye: e, target: add(q.l, [0, -3.4, 0]), fov: 0.8, roll: 0, ...moonAt(2.75, 1.05, 0.05), ...buildSky(b, X, q), bands: [0.7, t, 0.2, 0] };
  });
  shot(93.5, 95.5, (b, t, X) => {
    const q = inside(b, t, X), u = ramp(93.5, 95.5, b), e = add(q.l, [0.6, -mix(12, 5.4, easeIn(u)), mix(5, 2.4, u)]);
    return { ...q, eye: e, target: add(q.l, [0, 0.6, -0.4]), fov: mix(0.9, 0.7, u), roll: u * 0.5, ...moonAt(2.75, 1.05, 0.05), ...buildSky(b, X, q) };
  });
  shot(95.5, 96, (b, t, X) => {
    const l = [8000, 1300, 7800], f = norm([0.1, 0.55, -1]), e = [8000.6, 1295.2, 7803.4], n = [95.75, 95.875].filter((x) => b >= x).length;
    const side = norm(cross(f, UP)), dots = [];
    for (let k = 0; k < n; k++) dots.push(...polar(NORTH - 0.02 + (k ? 0.3 : -0.3), 1.04), 0.022 * (1 + 0.9 * Math.exp(-(b - [95.75, 95.875][k]) * 22)), 1, 1);
    return { landOn: false, fog: [0, 100, 0, 0], eye: e, target: add(l, [0, 0.2, 0]), fov: 0.62, birds: [bird(l, f, UP, 0, { amp: 1 })], pal: PAL.neg, ...moonAt(2.75, 1.05, 0.05), discP: [0, 0, 0, 0], stars: dots, neg: [1, 1, 0.55, 0], still: true, ichi: [0.7, 0, 0, 0] };
  });

  const SEA = [880, 800, 0.00007, 1];
  const above = { fog: [0.00009, 1400, 900, 0.75], sea: SEA, ichi: [0.72, 0.8, 0, 0], woods: [420, 1, 0, 0] };
  const lead = (b) => (sc.lead.at(b) - 0.45) * sc.lead.live(b);
  const aurora = (b, t, e, az, o = {}) => veil(sc, b, t, e, [
    { az0: az + (o.w ?? 1.25), az1: az - (o.w ?? 1.25), el: o.el ?? 0.2, hi: o.hi ?? 0.24, tall: o.tall ?? 0.62, span: o.span ?? 5, edge: 0.94 },
    { az0: az + 1.6, az1: az - 0.9, el: (o.el ?? 0.2) + 0.2, hi: 0.12, tall: 0.42, span: 11, power: 0.5, rim: 0.4, edge: 0.8 },
    ...(b >= 112 && b < 128 ? [{ lane: "counter", az0: az - 1.5, az1: az + 0.7, el: (o.el ?? 0.2) - 0.08, hi: 0.16, tall: 0.3, span: 6, power: 0.8, rim: 0.7, edge: 0.9 }] : []),
  ].slice(0, o.max ?? 3));
  const burst = (tt) => [8000 + 7 * tt, 1120 + 350 * (1 - Math.exp(-tt * 1.45)) + 5 * tt, 8800 - 62 * tt];
  shot(96, 100, (b, t, X) => {
    const tt = T(b, 96) + 0.1, u = ramp(96, 100, b), l = burst(tt), k = easeInOut(ramp(0.2, 4.4, tt)), climb = 0.62 * 350 * 1.45 * Math.exp(-tt * 1.45);
    const e = add(l, [mix(2.4, -2.5, k), mix(-9.5, 5.6, k), mix(15, 23, k)]), sparks = [], nose = norm([0.1, Math.min(2.2, climb / 40), -1]);
    const birds = flock(burst, tt, { n: 27, phase: X.wing, gap: 2.8, wide: 0.92, seed: 20, loose: 0.9, stack: 0, bank: 0, lift: lead(b) * 1.4 }).map((q, i) => {
      const r = Math.ceil(i / 2), sg = i % 2 ? 1 : -1, x = sg * r * 2.55, p = add(l, [x + wob(t * 0.5, i) * 0.4, -r * mix(1.7, 0.12, k) + wob(t * 0.6, i + 9) * 0.3 + (i ? 0 : lead(b) * 1.4), r * mix(0.7, 2.2, k) + wob(t * 0.4, i + 4) * 0.3]);
      return bird(p, nose, UP, X.wing - r * 0.055, { amp: 1 });
    });
    for (let i = 0; i < 9; i++) puff(sparks, add(burst(0.14 + i * 0.07), [(i % 2 ? 1 : -1) * i * 1.6, 60, 0]), tt - 0.16 - i * 0.07, i + 5, { n: 16, power: 2.6, size: 0.9, life: 1.7 });
    return { ...above, eye: e, target: add(l, [0, mix(3.4, 4.6, k), -9]), fov: mix(1.12, 0.98, k), birds, sparks, ...moonAt(2.62, tall ? 0.46 : 0.38, 0.06), veil: aurora(b, t, e, NORTH, { w: mix(0.7, 1.35, easeOut(u * 1.6)), el: 0.22 }), stars: stars(sc, X.s, t, NORTH, 1, { low: 0.35, high: 0.55 }), spatter: 1.2, strokes: [260, 60, mix(16, 7, k), 0.08], vel: [7, climb, -62], strokeHold: 0.8 * (1 - ramp(0.2, 1.6, tt)), fall: [1, 0.5, 0, 0.95 * (1 - ramp(0.1, 0.34, tt))] };
  });
  const glide = (tt) => [7900 + 26 * tt, 1520 + 6 * Math.sin(tt * 0.4), 9300 - 74 * tt];
  shot(100, 104, (b, t, X) => {
    const tt = T(b, 100), c = chase(glide, tt, mix(25, 16, ramp(100, 104, b)), 5.6, 40, -3), u = ramp(100, 104, b);
    return { ...above, ...c, target: add(c.target, [0, 8.5, 0]), fov: 1.02, roll: wob(t * 0.4, 1) * 0.04, birds: flock(glide, tt, { n: 31, phase: X.wing, gap: 3, seed: 20, lift: lead(b) * 2 }), ...moonAt(2.55, 0.44, 0.055), veil: aurora(b, t, c.eye, NORTH + 0.1), stars: stars(sc, X.s, t, NORTH, 1, { low: 0.35, high: 0.5 }), strokes: [50, 60, 9, 0.06], vel: [26, 0, -90] };
  });
  const east = (tt) => [6700 + 86 * tt, 1470 + 5 * Math.sin(tt * 0.5), 7700];
  shot(104, 108, (b, t, X) => {
    const tt = T(b, 104), l = east(tt), u = ramp(104, 108, b), e = add(add(l, [mix(2.6, -1.8, u), mix(-0.2, 0.5, u), mix(4.6, 5.4, u)]), sway(t, 0.9));
    return { ...above, eye: e, target: add(l, [mix(-0.5, 0.6, u), 0.7 + lead(b) * 0.5, -0.5]), fov: 0.8, birds: flock(east, tt, { n: 13, phase: X.wing, gap: 2.7, seed: 21, lift: lead(b) * 1.5 }), ...moonAt(2.62, 0.42, 0.055), veil: veil(sc, b, t, e, [{ az0: 4.5, az1: 2.6, el: 0.12, hi: 0.4, tall: 0.6, span: 4.2, edge: 0.96 }, { az0: 4.3, az1: 2.0, el: 0.34, hi: 0.12, tall: 0.4, span: 11, power: 0.45, rim: 0.3 }]), stars: stars(sc, X.s, t, NORTH, 1, { low: 0.3, high: 0.4 }), spatter: 0.5, strokes: [70, 34, 6, 0.04], vel: [96, 0, 0] };
  });
  shot(108, 112, (b, t, X) => {
    const tt = T(b, 108), p = (q) => [7600 + 60 * q, 1640, 8800 - 50 * q], l = p(tt), u = ramp(108, 112, b), h = mix(17, 34, easeInOut(u));
    return { ...above, seaTone: 0.1, sea: [860, 900, 0.00006, 1], eye: add(l, [-5, h, 5.02]), target: add(l, [-5, 0, 5]), up: polar(mix(2.7, 1.75, easeInOut(u)), 0), fov: 0.85, birds: flock(p, tt, { n: 27, phase: X.wing, gap: 2.9, seed: 22, lift: 0 }), ...moonAt(2.62, 0.4, 0.055), ichi: [0.85, 0.5, 0.14, 0.45], strokes: [60, 50, 8, 0.05], vel: [70, 0, -60] };
  });
  const skim = (tt) => [9300 - 40 * tt, 1395 + 8 * Math.sin(tt * 0.9), 8900 - 66 * tt];
  shot(112, 116, (b, t, X) => {
    const tt = T(b, 112), l = skim(tt), f = heading(skim, tt), s = norm(cross(f, UP)), u = ramp(112, 116, b), e = add(add(mad(l, f, mix(-11, -5.5, u)), mul(s, mix(4.8, -3, easeInOut(u)))), [0, 0.6, 0]);
    return { ...above, sea: [900, 800, 0.00007, 1], eye: e, target: add(mad(l, f, 7), [0, 1.8 + lead(b), 0]), fov: 0.98, roll: mix(-0.12, 0.12, easeInOut(u)), birds: flock(skim, tt, { n: 21, phase: X.wing, gap: 2.6, seed: 23, lift: lead(b) * 1.6 }), ...moonAt(-2.55, 0.42, 0.06), veil: aurora(b, t, e, NORTH + 0.5, { el: 0.16 }), stars: stars(sc, X.s, t, -2.6, 1, { low: 0.3, high: 0.5 }), spatter: 0.6, strokes: [90, 40, 8, 0.06], vel: mul(f, 90) };
  });
  const host = (tt) => [7216 + 9 * tt, 1529, 8352 - 2 * tt];
  shot(116, 120, (b, t, X) => {
    const tt = T(b, 116), u = ramp(116, 120, b), e = [7250 + 60 * u, 1500, 8450 + 70 * u];
    return { ...above, eye: e, target: add(e, [-60 + 60 * u, 210, -1000]), fov: 1.05, birds: skein(host, tt, { groups: 18, size: 8, spread: [34, 24, 9], phase: X.wing, gap: 3.6, seed: 2 }), birdLit: 1.25, ...moonAt(tall ? 2.93 : 2.72, 0.5, 0.075), veil: aurora(b, t, e, NORTH, { w: 1.5, el: 0.2, tall: 0.75, span: 7 }), stars: stars(sc, X.s, t, NORTH, 1, { low: 0.35, high: 0.55 }) };
  });
  shot(120, 122, (b, t, X) => {
    const tt = T(b, 120), l = glide(tt), f = heading(glide, tt), s = norm(cross(f, UP)), u = ramp(120, 122, b), e = add(add(mad(l, f, mix(4.6, 3.1, u)), mul(s, mix(1.9, -1.2, u))), [0, 0.75, 0]);
    return { ...above, eye: e, target: add(mad(l, f, -2), [0, 0.45 + lead(b) * 0.7, 0]), fov: 0.82, birds: flock(glide, tt, { n: 19, phase: X.wing, gap: 2.8, seed: 24, lift: lead(b) * 0.9, stack: 0.3 }), ...moonAt(-0.2, 0.36, 0.07), veil: aurora(b, t, e, -0.3, { el: 0.22 }), stars: stars(sc, X.s, t, 0, 1, { low: 0.3, high: 0.5 }), spatter: 0.8, strokes: [80, 34, 6, 0.045], vel: mul(f, 90) };
  });
  shot(122, 124, (b, t, X) => {
    const tt = T(b, 122), l = glide(tt), u = ramp(122, 124, b), e = add(l, [0.5, mix(-7, -10, u), 3]);
    return { ...above, eye: e, target: add(l, [0, 0, 3.4]), up: polar(mix(2.4, 3.3, u), 0), fov: 1.05, birds: flock(glide, tt, { n: 21, phase: X.wing, gap: 2.6, seed: 24 }), ...moonAt(3.6, 1.12, 0.07), veil: veil(sc, b, t, e, [{ az0: 4.6, az1: 1.7, el: 0.85, hi: 0.2, tall: 0.5, span: 5 }, { lane: "under", az0: -0.9, az1: 1.4, el: 0.8, hi: 0.2, tall: 0.45, span: 5, power: 0.8 }]), stars: stars(sc, X.s, t, NORTH, 1, { low: 0.85, high: 0.4 }), ichi: [0.86, 0.4, 0.12, 0.35], strokes: [60, 40, 7, 0.05], vel: [26, 0, -90] };
  });
  shot(124, 126, (b, t, X) => {
    const tt = T(b, 124), l = east(tt), u = ramp(124, 126, b), a = mix(0.35, -2.5, easeInOut(u)), e = add(l, [Math.sin(a) * 6.6, mix(1.5, 0.9, u), Math.cos(a) * 6.6]);
    return { ...above, eye: e, target: add(l, [0.2, 0.3 + lead(b) * 0.4, 0]), fov: 0.84, birds: flock(east, tt, { n: 13, phase: X.wing, gap: 3.1, seed: 21, lift: lead(b) * 0.8, stack: 0.22 }), ...moonAt(2.5, 0.42, 0.06), veil: aurora(b, t, e, a + PI, { el: 0.2 }), stars: stars(sc, X.s, t, a + PI, 1, { low: 0.3, high: 0.5 }), strokes: [80, 34, 6, 0.045], vel: [96, 0, 0] };
  });
  shot(126, 128, (b, t, X) => {
    const tt = T(b, 126), l = glide(tt), f = heading(glide, tt), u = ramp(126, 128, b), z = easeIn(u), d = mix(7, 210, z), e = add(mad(l, f, -d), [0, mix(1, 42, z), 0]);
    return { ...above, eye: e, target: add(mad(l, f, 60), [0, mix(0, 40, z), 0]), fov: 0.98, birds: [...flock(glide, tt, { n: 31, phase: X.wing, gap: 3, seed: 20, lift: lead(b) }), ...skein(glide, tt, { groups: 14, size: 9, spread: [150, 34, 1.6], phase: X.wing, gap: 3.2, seed: 7 })], ...moonAt(tall ? 2.62 : 2.5, tall ? 0.5 : 0.36, 0.06), veil: aurora(b, t, e, NORTH + 0.1, { w: 1.4, el: 0.22, tall: 0.7 }), stars: stars(sc, X.s, t, NORTH, 1, { low: 0.35, high: 0.5 }), strokes: [70, 60, 9, 0.06], vel: [-26, 0, 90] };
  });

  const wane = (tt) => [8600 - 5 * tt, 1530 - 2 * tt, 8000 - 34 * tt];
  shot(128, 132, (b, t, X) => {
    const tt = T(b, 128), u = ramp(128, 132, b), l = wane(tt), e = add(l, [mix(19, 14, u), 2.2, 12]);
    return { ...above, eye: e, target: add(l, [-60, mix(9, 4.5, u), 16]), fov: 0.78, birds: flock(wane, tt, { n: 13, side: -1, phase: X.wing, amp: 0.75, gap: 3, seed: 20, wave: 0.1 }), ...moonAt(-1.62, mix(0.13, -0.05, u), 0.1, 0.4), glow: [...polar(-1.6, 0.04), mix(0.5, 0.85, u)], light: polar(-1.62 + 0.4, 0.24), veil: veil(sc, b, t, e, [{ az0: -0.6, az1: -2.8, el: 0.3, hi: 0.14, tall: 0.5, span: 8, power: 1 - ramp(0, 0.7, u), steady: true }]), stars: stars(sc, X.s, t, WEST, 1 - u), jolt: 0 };
  });
  const turn = (tt) => [8500 + 30 * tt, 1500, 7000 + 4 * tt];
  shot(132, 136, (b, t, X) => {
    const tt = T(b, 132), k = ramp(132, 135.5, b), hold = b >= 135.5, l = turn(tt), roll = sc.recent("roll", X.s, 0.4, 2), hit = roll.length ? roll[0][1][1] * Math.exp(-roll[0][0] * 14) : 0;
    const f = [1, 0, 0], a = mix(-2.6, EAST, easeInOut(ramp(0, 0.72, k))), e = add(add(l, mul(polar(a, 0), -mix(8.5, 14, k))), [-4, mix(2.2, 2.6, k), 0]), dark = ramp(135.35, 135.5, b);
    return { ...above, eye: e, target: add(e, polar(a, mix(0.09, 0.05, k))), fov: mix(0.85, 0.72, k), birds: flock(turn, tt, { n: 27, phase: hold ? 0 : X.wing, gap: 2.9, seed: 20, amp: 0.95, stack: 0.16 }), pal: blend(palette(b), shade(PAL.hush), ramp(0.5, 0.95, k)), birdLine: 1 - ramp(0.5, 0.95, k), disc: [...polar(1.6, -0.09), 0.09], discP: [0, 0, 0, 0], glow: [...polar(1.6, 0.0), mix(0.35, 1.1, k)], light: polar(1.6, 0.16), stars: stars(sc, X.s, t, a, 0.35 * (1 - k)), jerk: hit * mix(2, 8, k), fall: [0, 0, 0, dark], seam: [0.35, hold ? 0.02 + 0.44 * easeInOut(ramp(135.5, 136, b)) : 0, 0.0035, hold ? 1 : 0] };
  });

  const dawn = { fog: [0.00008, 1500, 900, 0.85], sea: SEA, ichi: [0.74, 0.85, 0, 0] };
  const cirrus = (b, t, e, az, o = {}) => veil(sc, b, t, e, [
    { az0: az - 1.2, az1: az + 1.2, el: o.el ?? 0.34, hi: 0.18, tall: o.tall ?? 0.4, span: 5, power: 0.8, rim: 0.8, edge: 0.92 },
    { lane: "counter", az0: az + 1.4, az1: az - 0.7, el: (o.el ?? 0.34) + 0.18, hi: 0.12, tall: 0.26, span: 8, power: 0.55, rim: 0.4, edge: 0.85 },
  ]);
  const sunrise = (b) => mix(-0.05, 0.1, easeOut(ramp(135.98, 138.6, b)));
  const run = (tt) => [6500 + 84 * tt, 1440 + 7 * Math.sin(tt * 0.45), 9300 - 16 * tt];
  shot(136, 140, (b, t, X) => {
    const tt = T(b, 136), u = ramp(136, 140, b), c = chase(run, tt, mix(13, 21, easeOut(u)), mix(1.2, 4.6, u), 50, 2);
    return { ...dawn, ...c, target: add(c.target, [0, mix(7, 9, u), 0]), fov: 0.92, birds: [...flock(run, tt, { n: 29, phase: X.wing, gap: 2.9, seed: 30, lift: lead(b) * 1.8 }), ...skein(run, tt, { groups: 9, size: 8, spread: [170, 42, -2.2], phase: X.wing, gap: 3.2, seed: 9 })], ...sunAt(1.72, sunrise(b), 0.13), veil: cirrus(b, t, c.eye, 1.72), spatter: 1.4, strokes: [110, 60, 10, 0.08], vel: [100, 0, -16] };
  });
  shot(140, 144, (b, t, X) => {
    const tt = T(b, 140), l = run(tt), u = ramp(140, 144, b), e = add(add(l, [mix(6.4, 4, u), mix(1.9, 0.8, u), mix(-3.4, 3.8, easeInOut(u))]), sway(t, 0.7));
    return { ...dawn, eye: e, target: add(l, [-1.2, 0.4 + lead(b) * 0.5, 0]), fov: 0.86, birds: flock(run, tt, { n: 19, phase: X.wing, gap: 3, seed: 30, lift: lead(b) * 1.1, stack: 0.24 }), birdLit: 0.8, ...sunAt(1.72, 0.1, 0.12), veil: cirrus(b, t, e, -1.4), strokes: [70, 34, 6, 0.045], vel: [96, 0, -16] };
  });
  const over = (tt) => [8300 + 40 * tt, 1660, 8900 - 52 * tt];
  shot(144, 148, (b, t, X) => {
    const tt = T(b, 144), l = over(tt), u = ramp(144, 148, b), f = heading(over, tt), e = add(mad(l, f, -26), [0, 17, 0]);
    return { ...dawn, lake: true, grove, eye: e, target: add(mad(l, f, 34), [0, mix(-26, -34, u), 0]), fov: 1.0, hole: [8700, 7500, mix(300, 2300, easeOut(ramp(144.2, 148, b))), easeOut(ramp(144, 145.5, b))], birds: [...flock(over, tt, { n: 29, phase: X.wing, gap: 2.9, seed: 31, lift: lead(b) }), ...skein(over, tt, { groups: 7, size: 8, spread: [90, 10, 0.9], phase: X.wing, gap: 3, seed: 5 })], ...sunAt(1.72, 0.13, 0.1), fog: [0.00007, 900, 0, 0.8], spatter: 0.8, wave: [1, 0.05, 1, 1.2] };
  });
  const dive = spline([[8300, 1500, 8400], [8500, 1180, 8000], [8700, 720, 7560], [8900, 330, 7200], [9250, 120, 7050]], [0, 1.8, 3.8, 5.6, 7.4]);
  shot(148, 152, (b, t, X) => {
    const tt = T(b, 148), c = chase(dive, tt, 13, 4.4, 30, 1), f = heading(dive, tt);
    return { ...dawn, lake: true, grove, ...c, roll: wob(t * 0.8, 1) * 0.12, fov: 1.02, hole: [8700, 7500, 2300, 1], birds: flock(dive, tt, { n: 25, phase: X.wing, amp: mix(0.35, 1, ramp(148, 151, b)), gap: 2.7, seed: 31, lift: lead(b) }), ...sunAt(1.72, 0.15, 0.1), fog: [0.00007, 900, 0, 0.8], strokes: [150, 60, 13, 0.07], vel: mul(f, 130), wave: [1, 0.05, 1, 1.2] };
  });
  const sweep = (tt) => [7000 + 62 * tt, 15 + 3 * Math.sin(tt * 0.6), 7900 - 5 * tt];
  const golden = { lake: true, grove, fog: [0.00007, 700, 0, 0.8], ichi: [0.74, 0.8, 0, 0], wave: [1, 0.05, 1, 1.3] };
  shot(152, 156, (b, t, X) => {
    const tt = T(b, 152), u = ramp(152, 156, b), c = chase(sweep, tt, mix(24, 15, u), mix(-4, 3, u), 60, -4);
    return { ...golden, ...c, target: add(c.target, [0, 11, 0]), fov: 0.95, birds: [...flock(sweep, tt, { n: 27, phase: X.wing, gap: 2.8, seed: 32, lift: lead(b) * 1.8 }), ...skein(sweep, tt, { groups: 22, size: 9, spread: [170, 5, -4.5], phase: X.wing, gap: 3.1, seed: 11 })], ...sunAt(1.66, 0.14, 0.11), veil: cirrus(b, t, c.eye, 1.66, { el: 0.42 }), spatter: 0.7, strokes: [70, 60, 9, 0.06], vel: [80, 0, 0] };
  });
  shot(156, 158, (b, t, X) => {
    const tt = T(b, 156), l = sweep(tt), u = ramp(156, 158, b), e = add(add(l, [mix(1.8, 0.2, u), 0.2, mix(4.4, 5, u)]), sway(t, 0.7));
    return { ...golden, eye: e, target: add(l, [0.1, 0.55 + lead(b) * 0.4, 0]), fov: 0.82, birds: [...flock(sweep, tt, { n: 13, phase: X.wing, gap: 2.6, seed: 32, lift: lead(b) }), ...skein((q) => add(sweep(q), [0, 0, -60]), tt, { groups: 9, size: 8, spread: [34, 6, 1.2], phase: X.wing, gap: 3, seed: 3 })], ...sunAt(1.72, 0.14, 0.1), light: polar(2.0, 0.42), glow: [...polar(1.72, 0.1), 0.95], veil: cirrus(b, t, e, NORTH, { el: 0.5 }), strokes: [70, 34, 6, 0.045], vel: [80, 0, 0] };
  });
  shot(158, 160, (b, t, X) => {
    const tt = T(b, 158), l = sweep(tt), u = ramp(158, 160, b);
    return { ...golden, eye: add(l, [2, mix(16, 30, u), 0.02]), target: add(l, [2, 0, 0]), up: polar(mix(2.4, 1.8, u), 0), fov: 0.85, birds: [...flock(sweep, tt, { n: 27, phase: X.wing, gap: 2.8, seed: 32 }), ...skein(sweep, tt, { groups: 10, size: 8, spread: [40, 2, 0.9], phase: X.wing, gap: 3, seed: 13 })], ...sunAt(1.72, 0.2, 0.1), ichi: [0.88, 0.4, 0, 0], strokes: [40, 40, 7, 0.05], vel: [80, 0, 0] };
  });
  shot(160, 162, (b, t, X) => {
    const tt = T(b, 160), u = ramp(160, 162, b), p = (q) => [7425 + 15 * q, 238, 8085 - 3 * q], e = [7250, 190 + 30 * u, 8150];
    return { ...golden, eye: e, target: add(e, [900, 165, -260]), fov: 0.95, birds: skein(p, tt, { groups: 30, size: 9, spread: [48, 36, 8], phase: X.wing, gap: 3.4, seed: 17 }), ...sunAt(1.72, 0.17, 0.12), veil: cirrus(b, t, e, 1.8, { el: 0.4 }), spatter: 0.9 };
  });
  shot(162, 164, (b, t, X) => {
    const tt = T(b, 162), l = sweep(tt), u = ramp(162, 164, b), e = add(l, [mix(5.6, 4, u), 1.1, mix(2.2, -1.6, u)]);
    return { ...golden, eye: e, target: add(l, [-2, 0.5 + lead(b) * 0.6, 0]), fov: 0.84, birds: [...flock(sweep, tt, { n: 17, phase: X.wing, gap: 2.9, seed: 33, lift: lead(b) * 0.9, stack: 0.26 }), ...skein(sweep, tt, { groups: 12, size: 8, spread: [60, 6, 2], phase: X.wing, gap: 3, seed: 19 })], birdLit: 0.8, ...sunAt(1.72, 0.17, 0.11), veil: cirrus(b, t, e, -1.5, { el: 0.4 }), strokes: [80, 34, 6, 0.045], vel: [80, 0, 0] };
  });
  shot(164, 166, (b, t, X) => {
    const tt = T(b, 164), l = sweep(tt), u = ramp(164, 166, b), e = add(l, [mix(-6, -8, u), mix(-11, -14, u), 1]);
    return { ...golden, lake: false, eye: e, target: add(l, [-6, 0, 0]), up: polar(mix(1.0, 2.0, u), 0), fov: 1.05, birds: [...flock(sweep, tt, { n: 25, phase: X.wing, gap: 2.6, seed: 33 }), ...skein((q) => add(sweep(q), [0, 45, 0]), tt, { groups: 9, size: 8, spread: [55, 14, 1.4], phase: X.wing, gap: 3, seed: 23 })], birdLit: 0.6, ...sunAt(1.72, 0.2, 0.1), light: polar(1.72, 0.5), veil: veil(sc, b, t, e, [{ az0: 0.2, az1: 3, el: 0.8, hi: 0.2, tall: 0.45, span: 5 }, { lane: "under", az0: 5.2, az1: 3.4, el: 0.85, hi: 0.2, tall: 0.4, span: 5, power: 0.8 }]), ichi: [0.86, 0.4, 0.1, 0.2], strokes: [60, 40, 7, 0.05], vel: [80, 0, 0] };
  });
  shot(166, 168, (b, t, X) => {
    const tt = T(b, 166) + 5, l = sweep(tt), u = ramp(166, 168, b), z = easeIn(u), e = add(l, [-mix(9, 230, z), mix(2, 75, z), 0]);
    return { ...golden, eye: e, target: add(l, [70, mix(5, 40, z), 0]), fov: 0.95, birds: [...flock(sweep, tt, { n: 31, phase: X.wing, gap: 2.9, seed: 32, lift: lead(b) }), ...skein(sweep, tt, { groups: 34, size: 9, spread: [190, 16, -3.5], phase: X.wing, gap: 3.2, seed: 11 })], ...sunAt(1.7, 0.18, 0.12), veil: cirrus(b, t, e, 1.7, { el: 0.42 }) };
  });

  const come = (i) => {
    const x = RAFT[i % RAFT.length], lx = HOME[0] + x[0] + (i >= 9 ? (rnd(i, 31) - 0.5) * 26 : 0), lz = HOME[2] + x[1] - (i >= 9 ? 6 + rnd(i, 32) * 30 : 0), T0 = 2.9 + (i % 9) * 0.52 + rnd(i, 33) * 0.5 + (i >= 9 ? 1.2 : 0);
    return { lx, lz, T0, at: (tt) => {
      const r = Math.max(0, T0 - tt), x = tt < T0 ? -(1.05 * r * r + 3 * r) : 1.5 * (1 - Math.exp(-(tt - T0) * 1.6)) - 1.5;
      return [lx - (tt < T0 ? 1.5 : 0) + x, 0.05 + 0.42 * r ** 1.6 * step01(0, 0.5, r), lz + (tt < T0 ? x * -0.1 : 0)];
    } };
  };
  const comers = [...Array(17)].map((_, i) => come(i));
  const landing = (tt, X) => {
    const birds = [], sparks = [], rings = [];
    comers.forEach((c, i) => {
      const r = c.T0 - tt, l = c.at(tt), flare = step01(1.5, 0.3, r), down = step01(0, 0.7, -r), set = step01(0.1, 1.1, -r), f = norm(add(heading(c.at, Math.min(tt, c.T0 - 0.1)), [0, flare * 0.5 * (1 - down), 0]));
      const az = i < 9 ? RAFT[i][2] : 1.4;
      birds.push(bird([l[0], mix(l[1], 0.02, down), l[2]], norm(mix3(f, polar(mix(1.45, az, step01(1, 4, -r)), 0), down)), UP, X.wing + i * 0.13, { amp: mix(0.7, 1, flare) * (1 - down), open: 1 - set, pose: down, run: flare * (1 - down), foot: 0.5 }));
      for (let k = 0; k < 3; k++) {
        splash(sparks, c.lx - 1.6 + k * 0.45, c.lz, -r - k * 0.13, 500 + i * 5 + k, { n: 13, power: 1, dir: [1.8, 0], life: 0.9, size: 0.02 });
        if (-r > k * 0.13 && -r < 2.4) rings.push([c.lx - 1.6 + k * 0.45, c.lz, -r - k * 0.13, 1]);
      }
    });
    return { birds, sparks, ...ringPack(rings) };
  };
  const homeSun = () => ({ ...sunAt(tall ? 2.9 : 2.79, tall ? 0.4 : 0.33, 0.052, 0.55), light: polar(1.9, 0.42), glow: [...polar(tall ? 2.9 : 2.79, 0.12), 0.7], through: 0.6 });
  const dawnLake = { lake: true, grove, fog: [0.00009, 380, 0, 0.7], ichi: [0.72, 0.75, 0, 0] };
  shot(168, 172, (b, t, X) => {
    const tt = T(b, 168), u = ramp(168, 172, b), e = [HOME[0] + mix(0.5, 4.2, u), mix(0.9, 0.7, u), HOME[2] + mix(-1.5, 1, u)];
    return { ...dawnLake, eye: e, target: add(HOME, [mix(-12, -2.5, easeInOut(u)), mix(3.6, 1.5, easeInOut(u)), -9]), fov: 0.82, ...landing(tt, X), ...homeSun(), light: polar(1.75, 0.35), spatter: 1, wave: [1, 0.05, 1, 1] };
  });
  shot(172, 176, (b, t, X) => {
    const tt = T(b, 168), u = ramp(172, 176, b), c = comers[8], l = [HOME[0] + mix(-6, 1.5, u), 0, HOME[2] - 8.5], e = [l[0] + 1, 0.55, HOME[2] - 3];
    return { ...dawnLake, eye: e, target: [l[0], 0.7, HOME[2] - 14], fov: 0.72, ...landing(tt, X), ...homeSun(), wave: [1, 0.05, 1, 1] };
  });
  shot(176, 200, (b, t, X) => {
    const back = easeInOut(ramp(180.4, 183.4, b)), rest = clamp((b - 176) / 13), tt = T(b, 168), base = raft(b, t, 0, 1);
    const more = [...Array(8)].map((_, i) => floating(comers[9 + i].lx + 0.6 * (b - 176), comers[9 + i].lz, 1.4 + wob(t * 0.1, i) * 0.2, 1, {}));
    const list = sc.recent("piano", X.s, 5, 30).map(([age, n]) => [HOME[0] - 6 + ((n[2] - 45) / 45) * 12, HOME[2] - 9 - rnd(Math.round(n[0]), 14) * 9, age, 0.6 + n[3]]);
    RAFT.forEach(([x, z], i) => list.push([HOME[0] + x, HOME[2] + z, (t + i * 1.7) % (BAR * 4), 0.5]));
    return { ...dawnLake, ...lakeCam(0.5 - 0.5 * rest), birds: [...base, ...more], ...ringPack(list), ...homeSun(), sheet: [back, 0.4, 0.4, 0.035], wave: [1, 0.05, 1, 1], jolt: b < 180 ? 2.2 : 0 };
  });

  const groove = (b) => (b >= 8 && b < 55) || (b >= 96 && b < 128) || (b >= 136 && b < 180);
  return (t, aspect = 1.78) => {
    tall = aspect < 1;
    const b = clamp(t / BAR, 0, 189), s = b * 16, sh = shots.find((q) => b < q.to) || shots[shots.length - 1], X = { t, b, s, wing: sc.wing(b) + 0.32 };
    const o = sh.f(b, t, X), g = groove(b), imp = g ? Math.floor(b * 4) : Math.floor(b * 1), J = opt.calm ? 0 : o.jolt ?? 5.5, j = o.still ? [0, 0] : jolt(sc, s, J), je = opt.calm ? 0 : o.jerk || 0, w = imp * 2.4;
    const S = {
      time: t, pal: palette(b), light: polar(1.2, 0.5), ink: [1, 1, 1, 1, 1, 1, 1, 1], fog: [0.00012, 500, 0, 0.6], disc: [0, 1, 0, 0.03], discP: [0, 0, 0, 0], glow: [0, 0, 1, 0], birds: [], ichi: [0.72, 0.8, 0, 0], key: [0.9, 1],
      seed: [rnd(imp, 1), rnd(imp, 2), rnd(imp >> 3, 3), rnd(imp >> 3, 4)], ...o,
    };
    const drift = [Math.sin(imp * 1.7) * 0.7, Math.cos(imp * 2.3) * 0.6];
    S.ichi = [S.ichi[0], S.ichi[1] * (o.sheet ? 1 : S.ink[0]), S.ichi[2], S.ichi[3]];
    S.reg = [drift[0] + j[0] + Math.sin(w) * je, drift[1] + j[1] + Math.cos(w) * je, 0.9 + j[0] * 0.5, 0.7 + j[1] * 0.5];
    if (o.strokes) {
      const c = sc.since("clap", s), a = Math.exp(-c.age * 5) * clamp(c.vel) * 0.9 + (o.strokeHold || 0.12);
      S.sparks = [...(o.sparks || [])];
      strokes(S.sparks, S.eye, o.vel, t, { n: o.strokes[0], box: o.strokes[1], long: o.strokes[2], thin: o.strokes[3], alpha: a, near: 5 });
    }
    if (o.spatter) {
      const c = sc.since("crash", s);
      S.spat = [o.spatter * Math.exp(-c.age * 1.9), c.i * 3.7, 0, 0];
    }
    if (S.veil) S.veil.p = [0.62 + 0.2 * sc.hit("clap", s, 6), 0, 0, 0];
    const face = norm(sub(S.eye, S.target)), lit = o.birdLit ?? (o.through ? 0.35 : 0.75);
    S.birdLight = norm(add(add(mul(S.light, 1 - lit * 0.55), mul(face, lit)), [0, lit * 0.5 * clamp(1 + face[1] * 2), 0]));
    S.shot = sh;
    return S;
  };
}
