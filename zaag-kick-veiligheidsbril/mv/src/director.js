import { C, clamp, G, back, blend, in2, mix, out3, put, rnd, smooth, wall, word } from "./kit.js";
import * as S from "./shots.js";
import { BEAT, age, beatKicks, count, hits } from "./time.js";

const { stairs, digits, signs, run, ride, macro, stick, crowd, title, visor, multiply, counting } = S;
const Z = 23.2;
const shout = (t, q, { q0, bg, c }) => {
  const a = t - q0 * BEAT;
  S.lights(2.1, 0.62);
  wall(bg);
  G.at(() => (G.tr(0, -2.45, -0.8), G.sc(1 + 0.1 * Math.exp(-a * 12)), word("ZAAG!", 7, c)));
  return { x: 0, y: 0, z: Z, tx: 0, ty: 0, roll: -0.03, need: 15.5 };
};
const LIST = [
  [0, S.intro], [48, counting], [62, visor, { dark: 1, tag: 1, n: 1 }],
  [64, stairs], [80, digits, { words: 1 }], [84, signs], [88, digits], [92, stairs, { bg: C.red, tilt: -0.04 }],
  [96, digits, { words: 1 }], [100, run, { bg: C.yellow }], [104, visor], [108, run, { bg: C.yellow, both: 1 }], [112, stairs, { tilt: 0.04 }], [116, run, { bg: C.blue, both: 1 }], [120, crowd, { bg: C.red }],
  [124, S.cliff, { q0: 120, stop: 124, bg: C.red }],
  [128, ride], [132, ride, { bg: C.blue, two: 1 }], [136, macro], [144, ride, { two: 1 }], [152, macro, { len: 4, bg: C.red }], [156, stick],
  [160, title], [168, crowd], [172, signs, { bg: C.blue, seed: 3 }], [176, crowd, { bg: C.blue }], [180, run, { bg: C.yellow, both: 1 }], [184, stairs, { bg: C.red, wide: 1.08 }],
  [192, S.night], [264, S.dawn], [280, counting, { two: 1 }], [295, shout, { bg: C.yellow, c: C.black }], [296, S.pause],
  [304, stairs, { two: 1, day: 1 }], [320, crowd, { day: 1, two: 1 }], [328, ride, { day: 1, two: 1 }], [336, signs, { bg: C.red, seed: 5 }], [344, digits], [352, stairs, { two: 1, day: 1, wide: 1.2 }], [360, visor, { bg: C.yellow }], [364, stairs, { bg: C.green, two: 1 }],
  [368, multiply], [376, run, { bg: C.yellow, both: 1 }], [384, digits], [392, run, { bg: C.blue, both: 1 }], [396, stick, { two: 1 }],
  [400, title, { bg: C.yellow }], [408, ride, { two: 1, bg: C.red }], [412, visor], [416, crowd, { two: 1, bg: C.yellow }], [424, stairs, { two: 1, day: 1 }], [428, multiply],
  [432, S.droste], [444, S.wave], [480, S.finale],
  [512, crowd, { day: 1, two: 1 }], [516, signs, { bg: C.yellow, seed: 1 }], [520, digits], [524, run, { bg: C.yellow, both: 1 }], [528, ride, { day: 1, two: 1 }], [532, title, { bg: C.blue, len: 4 }], [536, stairs, { two: 1, day: 1 }],
  [544, digits, { words: 1 }], [552, run, { bg: C.blue, both: 1 }], [556, ride, { two: 1 }], [560, crowd, { two: 1, bg: C.red }], [564, multiply],
  [568, visor], [576, S.outro], [604, S.endcard],
];
export const CUTS = LIST.map((s) => s[0]);
export const shotAt = (q) => {
  const [q0, fn, o] = LIST.findLast((s) => q >= s[0] - 0.004) || LIST[0];
  return (t) => fn(t, t / BEAT, { q0, ...o });
};

const halves = (u, ang, roll, slip = 0) => [-1, 1].map((s) => ({ ang, lo: s < 0 ? -9 : 0, hi: s < 0 ? 0 : 9, dx: Math.cos(ang) * s * u - Math.sin(ang) * s * slip, dy: Math.sin(ang) * s * u + Math.cos(ang) * s * slip, rot: -s * roll }));
const strips = (t, q, n, asp, ang = 0) => {
  const j = Math.floor(q + 0.004), got = hits(t, j).length, span = ang ? 2 : 2 * asp, e = Math.exp(-age(t) * 16);
  return Array.from({ length: n }, (_, i) => {
    const lo = i ? -span / 2 + (i * span) / n : -9, hi = i < n - 1 ? -span / 2 + ((i + 1) * span) / n : 9, on = i < got, s = (i % 2 ? 1 : -1) * (on ? 0.055 + 0.05 * (i === got - 1 ? e : 0) : 0);
    return { ang, lo, hi, dx: ang && n > 1 ? s * 1.6 : 0, dy: ang ? 0 : s, rot: 0 };
  });
};
export const frameFx = (t, asp) => {
  const q = t / BEAT;
  if (q >= 188 && q < 192.6) {
    const a = t - 188 * BEAT, g = 0.02 * out3(a / 0.05) + smooth(q, 189, 192.4) ** 2 * 1.9;
    return { pieces: halves(g, 1.12, 0.35 * smooth(q, 189, 192.4) ** 2, 0.03 * out3(a / 0.05)), main: (tt) => stairs(tt, Math.min(q, 187.999), { q0: 184, bg: C.red, wide: 1.08 }), under: (tt) => S.night(tt, Math.max(192, q)) };
  }
  if (q >= 304 && q < 305.4) {
    const u = (q - 304) / 1.4;
    return { pieces: halves(in2(u) * 2.6 + 0.02, 0, 0.25 * u * u), main: () => S.pause(303.99 * BEAT, 303.99), under: shotAt(q) };
  }
  if (q >= 428 && q < 432) return { pieces: strips(t, q, Math.max(1, count(Math.floor(q + 0.004))), asp), main: shotAt(q), under: C.black };
  if (q >= 480 && q < 481.4) {
    const u = (q - 480) / 1.4;
    return { pieces: halves(in2(u) * 2.4 + 0.02, 0.5, 0.2 * u * u), main: () => S.wave(479.99 * BEAT, 479.99), under: shotAt(q) };
  }
  if (q >= 564 && q < 568) return { pieces: strips(t, q, Math.max(1, count(Math.floor(q + 0.004))), asp), main: shotAt(q), under: C.black };
  if (q >= 568 && q < 576) return { pieces: strips(t, q, Math.max(1, count(Math.floor(q + 0.004))), asp, Math.PI / 2), main: shotAt(q), under: [C.yellow, C.red][Math.floor(q / 4) % 2] };
  return null;
};
export const still = (t) => title(t, 0, { q0: 0, still: 1 });
