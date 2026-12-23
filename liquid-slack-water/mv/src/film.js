import { D, BAR, LEN, MAP, TAU, clamp, lerp, sm, rnd, add, sub, mul, dot, cross, norm, mix3, sph, ground, path, dirAt, on, hit, last, env, noteAt, keys } from "./core.js";
import { palette } from "./palette.js";
import { HOUSES, TREES, POSTS, TOWER, BRIDGE, MOORED, HOME } from "./model.js";

const PI = Math.PI;
const along = keys([[16, 0], [24, 1.6], [29, 5.6], [32, 9.6], [40, 22.4], [48, 35.2], [56, 48], [64, 60.8], [70, 68], [76, 78], [80, HOME - 0.7], [80.4, HOME]]);
const back = keys([[172, HOME], [173, HOME - 0.8], [175, 83.6], [183, 58], [191, 32.4], [198, 10], [203, 3.2], [208, 0.4], [210, 0]]);
export const boatS = (b) => (b < 120 ? along(b) : back(b));
const tide = keys([[8, 3.05], [16, 2.95], [32, 2.1], [48, 1.0], [64, -0.2], [80, -1.55], [88, -2.15], [96, -2.6], [102, -2.95], [111, -2.95], [128, -2.6], [144, -2.35], [160, -2.12], [168, -1.95], [172, -1.8], [173.5, -0.9], [180, 0.7], [188, 1.9], [196, 2.6], [208, 3.05]]);
export const tideAt = (b) => base(b);
const LIFT = [[92, 96, 1.9, 0.4], [116, 120, -0.2, 1.3], [132, 136, 0.7, 0.9], [140, 144, 0.3, 2.1], [144, 148, 0.8, 1.2], [148, 152, 1.0, 1.3], [156, 160, 1.4, 2.4]];
export const level = (b) => {
  const f = LIFT.find((l) => b >= l[0] && b < l[1]);
  return base(b) + (f ? lerp(f[2], f[3], (b - f[0]) / (f[1] - f[0])) : 0);
};
const base = (b) => {
  const q = Math.floor(b / 2) * 2, a = tide(q - 1), c = tide(q + 1), stepped = lerp(a, c, sm(0, 1.1, b - q));
  const k = b > 14 && b < 104 ? 1 : b > 112 && b < 171 ? 1 : 0;
  return lerp(tide(b), stepped, k) + 0.05 * Math.sin(b * 1.7) * sm(107, 104, b < 107.5 ? b : 0) * (b > 104 && b < 112 ? 0 : 1);
};
const speed = keys([[0, 0.12], [16, 0.3], [31, 0.5], [32, 1.7], [63, 1.7], [64, 0.7], [79, 0.8], [80, 1.6], [95, 1.5], [96, 0.9], [102, 0.25], [105, 0], [108, 0], [110, -0.08], [112, -0.25], [127, -0.9], [128, -2.1], [159, -2.1], [160, -1.8], [172, -2.0], [174, -2.8], [192, -2.4], [200, -1.4], [208, -0.5], [216, -0.12]]);
const STEP = 1 / 32, PH = [0], WV = [0];
for (let i = 0; i < 218 / STEP; i++) {
  const b = i * STEP, v = speed(b), beat = (b * 4) % 1, push = b > 32 && b < 192 && (b < 96 || b > 128) ? 0.45 + 1.9 * Math.exp(-beat * 4.2) : 1;
  PH.push(PH[i] + v * STEP * push);
  WV.push(WV[i] + clamp(v, -1.2, 1.2) * STEP * push * 1.6);
}
const cum = (T, b) => {
  const u = clamp(b / STEP, 0, T.length - 2), i = Math.floor(u);
  return lerp(T[i], T[i + 1], u - i);
};
const relief = (b) => sm(2, 10.5, b) * (1 - sm(209.5, 214.2, b));

const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const heading = (b) => {
  const d = dirAt(clamp(boatS(b), 0, LEN)), a = Math.atan2(d[1], d[0]);
  if (b < 120) return a;
  return a + PI * (b < 172 ? 0 : sm(172, 176, b));
};
export function boatAt(b, dz) {
  const s = boatS(b), lv = base(b), n = 0.16 * Math.sin(b * 0.61) * sm(0, 4, s) * sm(HOME, HOME - 6, s), p = on(s, n), bed = Math.floor(ground(p[0], p[1])) * dz;
  const zw = lv * dz, fl = zw - 0.05, up = fl > bed - 0.004 && !(b > 79.6 && b < 171.96);
  let z = Math.max(fl, bed), roll, pitch, yaw = heading(b);
  const amp = b > 32 && b < 96 ? 1 : b > 172 && b < 200 ? 1.2 : 0.45;
  roll = 0.09 * amp * Math.sin(b * TAU * 0.5) + 0.04 * Math.sin(b * 3.1);
  pitch = 0.05 * amp * Math.sin(b * TAU * 0.5 + 1.3) + 0.05 * hit("K", b * BAR, 0.16) * amp;
  if (!up) {
    const f = Math.floor((b - 79.6) / 2) * 2, set = clamp((f + sm(0, 0.5, b - 79.6 - f) * 2) / 9), knock = b > 128 ? sm(130, 166, b) : 0, a = b * 4;
    const j = Math.exp(-((a + 2) % 2) * 1.6) * Math.sin(((a + 2) % 2) * 9);
    roll = 0.44 * (b < 172 ? set : 1) - knock * (0.10 + 0.16 * j * hit("S", b * BAR, 0.5));
    pitch = -0.10 * set + knock * 0.05 * j;
    yaw += 0.25 * set + knock * 0.03 * j;
    z = bed + knock * 0.02;
  } else if (b >= 171.96) {
    const u = (b - 171.96) * BAR;
    roll += 0.34 * Math.exp(-u * 1.1) * Math.cos(u * 5.2);
    z = Math.max(fl, bed) + 0.10 * Math.exp(-u * 1.6) * Math.sin(u * 6);
  }
  const r = heading(b);
  return { s, p: [p[0], p[1], z], yaw, roll, pitch, up, bed, zw, d: [Math.cos(r), Math.sin(r), 0] };
}

const bodyAt = (b) => {
  if (b < 62) return { d: sph(lerp(-2.5, -PI, sm(0, 48, b)), lerp(0.72, 0.03, clamp(b / 58)) - 0.03), r: 0.105, m: 0 };
  if (b < 160.5) {
    const u = (b - 62) / 98;
    return { d: sph(lerp(0.05, -PI, u), 0.10 + 0.62 * Math.sin(PI * clamp(u))), r: 0.085, m: 1 };
  }
  const u = clamp((b - 160.5) / 47);
  return { d: sph(lerp(0.06, -0.75, u), lerp(-0.17, 0.62, u ** 0.8)), r: 0.115, m: 0 };
};

const look = (eye, tgt, fov = 46, o = {}) => ({ eye, tgt, fov, ...o });
const top = (x, y, h, rot = 0, o = {}) => ({ eye: [x, y, h], tgt: [x, y + 0.001, 0], fov: 36, up: [Math.sin(rot), Math.cos(rot), 0], free: 1, aper: 0, ...o });
const trail = (B, ds, n, z) => on(clamp(B.s + ds, 0, LEN), n, B.zw + z);
const side = (d) => [-d[1], d[0], 0];
const rel = (B, f, n, z) => add(add([B.p[0], B.p[1], B.zw + z], B.d, f), side(B.d), n);
const orbit = (c, r, a, z) => [c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r, c[2] + z];
const tower = (S) => [TOWER.x, TOWER.y, TOWER.h * S.dz + 0.9];
const run = (b, b0, s0, v) => s0 - (b - b0) * v;

const chartAt = (S) => {
  if (S.asp >= 1.3) return [52, 22.5, 64];
  const ty = Math.tan(PI / 10) * (1.5 / S.asp) ** 0.78;
  return [69.6, 21, 18.8 / (ty * S.asp)];
};
const SHOTS = [
  [0, (u, b, S) => { const c = chartAt(S), k = sm(0, 8, b), w = S.asp >= 1.3 ? 1 : 0; return top(c[0] - 4 * (1 - k) * w, c[1] + 1.5 * (1 - k) * w, c[2] * (w ? lerp(1.156, 1, k) : 1)); }],
  [8, (u, b, S) => { const k = sm(8, 16, b), e = [lerp(62, 94.6, k), lerp(18, 21.6, k), lerp(30, 2.1, k ** 0.75)]; return look(e, [lerp(68, 86, k), lerp(25, 25.2, k), 0], 40, { up: [lerp(0.0, 0, k), 1 - k * 0.999, k], fog: 500 }); }],
  [16, (u, b, S) => look(rel(S.B, -2.5, -0.75, 0.62 + u * 0.03), rel(S.B, 3, 0.3, 0.42), 44, { body: [PI + 0.02, 0.17, 0.15] })],
  [20, (u, b, S) => look(rel(S.B, 2.9 - u * 0.12, 0.75, 0.30), rel(S.B, -2, 0.1, 0.62), 42, { body: [0.12, 0.30, 0.13], moon: 1 })],
  [24, (u, b, S) => { const a = -2.2 + u * 0.09; return look(add([87.2, 24.6, 0], [Math.cos(a) * 6.4, Math.sin(a) * 6.4, 3.3 - u * 0.15]), rel(S.B, 0.4, 0.3, 0.1), 40); }],
  [28, (u, b, S) => look(rel(S.B, -2.3 + u * 0.12, 0.28, 0.55 - u * 0.04), rel(S.B, 3.4, 0, 0.55 + u * 0.05), 50, { body: [PI + 0.35, 0.16, 0.13] })],
  [32, (u, b, S) => look(trail(S.B, u < 0.35 ? -1.05 + u : -0.70 - (u - 0.35) * 1.0, 0.0, 0.22 + 0.16 * Math.max(0, u - 0.4)), trail(S.B, 4, 0, 0.18), 66, { shake: 1.6 })],
  [34, (u, b, S) => ({ ...top(S.B.p[0] - 1.2, S.B.p[1], 11 - u * 1.2, -1.57 + 0.12 * u), fov: 40, shake: 1 })],
  [36, (u, b, S) => look(rel(S.B, 0.9 - u * 0.35, -2.7, 0.42), rel(S.B, 0.1, 3, 0.36), 42, { shake: 1 })],
  [40, (u, b, S) => look(rel(S.B, -3.6 + u * 0.2, -1.3 + u * 0.5, 1.5 - u * 0.16), rel(S.B, 2.2, 0.4, 0.1), 46, { shake: 1 })],
  [44, (u, b, S) => look(rel(S.B, 3.0 - u * 1.2, 0.55, 0.24), rel(S.B, -3, 0, 0.42), 58, { shake: 1.2, body: [Math.atan2(-S.B.d[1], -S.B.d[0]) - 0.32, 0.30, 0.11], moon: 1 })],
  [46, (u, b, S) => ({ ...top(lerp(66, 62, u / 2), 35.5, 20 - u * 2, 0.25), fov: 36 })],
  [48, (u, b, S) => look(rel(S.B, -2.7, 0.55 - u * 0.25, 0.34), rel(S.B, 4, 0, 0.75), 44, { body: [Math.atan2(S.B.d[1], S.B.d[0]) * 1, 0.125, 0.21], shake: 1 })],
  [52, (u, b, S) => look(rel(S.B, 2.7 + u * 0.2, -0.9, 0.30), rel(S.B, -2.4, 0.4, 0.55), 46, { body: [Math.atan2(-S.B.d[1], -S.B.d[0]) + 0.10, 0.27, 0.13], moon: 1, shake: 1 })],
  [56, (u, b, S) => { const a = 2.9 - u * 0.28; return look(add([S.B.p[0], S.B.p[1], 0], [Math.cos(a) * 5.4, Math.sin(a) * 5.4, 3.1 - u * 0.25]), rel(S.B, 1.2, 0, 0), 44, { shake: 1 }); }],
  [60, (u, b, S) => ({ ...top(57.5 - u * 1.4, 35.2 - u * 0.5, 19 - u * 1.6, 0.5 - u * 0.06), fov: 38 })],
  [64, (u, b, S) => { const c = tower(S); return look([c[0] + 3.2 - u * 0.45, c[1] - 4.1 + u * 0.1, S.zw + 0.30], [c[0] - 0.25, c[1], c[2] + 0.62], 50, { body: [2.2, 0.32, 0.12], moon: 1 }); }],
  [68, (u, b, S) => { const a = Math.atan2(S.B.d[1], S.B.d[0]) + 0.5, e = rel(S.B, -2.2, -1.3, 0.26); return look(e, add(e, sph(a, lerp(0.10, 0.34, sm(0, 2.5, u)))), 58, { body: [a + 1.3, 0.5, 0.1], moon: 1, stars: a }); }],
  [72, (u, b, S) => { const a = Math.atan2(-S.B.d[1], -S.B.d[0]) - 0.35, e = rel(S.B, 2.3 + u * 0.06, -0.7, 0.24); return look(e, add(e, sph(a, 0.33 - u * 0.012)), 60, { body: [a - 0.42, 0.44, 0.11], moon: 1, stars: a + 0.12 }); }],
  [76, (u, b, S) => look(rel(S.B, -5.8 + u * 0.4, 2.6, 3.8 - u * 0.42), rel(S.B, 2.6, -0.4, 0), 44)],
  [80, (u, b, S) => ({ ...top(S.B.p[0] + 0.3, S.B.p[1] + 0.2, 5.6 + u * 1.9, 1.9 + u * 0.12), fov: 44, shake: 1.6 })],
  [82, (u, b, S) => look(rel(S.B, 1.4 - u * 0.25, -2.0, 0.24), rel(S.B, 0, 0, 0.32), 46, { body: [Math.atan2(S.B.p[1] - (S.B.p[1] - 0), 1) + 2.45, 0.26, 0.14], moon: 1, shake: 1 })],
  [84, (u, b, S) => { const s = 40 + u * 7.2, e = on(s, 0.1, S.zw + 0.62); return look(e, on(s + 4.2, 0, S.zw + 0.18), 64, { shake: 1.6, virt: s }); }],
  [88, (u, b, S) => { const a = 0.5 + u * 0.34; return look(orbit(S.B.p, 3.5, a, 0.75), add(S.B.p, [0, 0, 0.22]), 44, { shake: 1 }); }],
  [92, (u, b, S) => ({ ...top(47.4 - u * 0.8, 24.6 + u * 0.3, 15 - u * 1.4, -0.45 + u * 0.05), fov: 40 })],
  [96, (u, b, S) => { const a = 2.2 - u * 0.05; return look(orbit(S.B.p, 4.4 + u * 0.35, a, 0.42), add(S.B.p, [0, 0, 0.5]), 42, { body: [a + PI - 0.16, 0.26, 0.13], moon: 1 }); }],
  [100, (u, b, S) => ({ ...top(S.B.p[0] - 1.0, S.B.p[1] + 0.6, 7 + u * 4.4, 0.0), fov: 40 })],
  [104, (u, b, S) => look([S.B.p[0] - 0.9, S.B.p[1] + 5.4, S.zw + 0.34], [S.B.p[0] - 0.25, S.B.p[1], S.zw + 0.52], 40, { body: [-PI / 2 + 0.05, 0.235, 0.115], moon: 1, still: 1, stars: -PI / 2, sel: -0.13 })],
  [112, (u, b, S) => ({ ...top(S.B.p[0] - 0.6 + u * 0.1, S.B.p[1] + 1.0, 8.2 - u * 0.5, 0.3 + u * 0.03), fov: 42 })],
  [116, (u, b, S) => { const e = [62.4 + u * 0.3, 33.6 + u * 0.7]; return look([e[0], e[1], S.zw + 0.62], [e[0] + 1.4, e[1] + 4.6, S.zw + 0.15], 52, { body: [1.25, 0.24, 0.13], moon: 1 }); }],
  [120, (u, b, S) => look(rel(S.B, -1.7, 1.6 - u * 0.12, 0.22), rel(S.B, 0.2, 0, 0.26), 40, { body: [heading(b) - 0.95, 0.22, 0.13], moon: 1 })],
  [124, (u, b, S) => look([6 + u * 3.6, 29.5 - u * 0.6, 9.5 - u * 1.9], [26 + u * 3.4, 23.6, 0], 48)],
  [128, (u, b, S) => { const s = run(b, 128, 74, 4.2), e = on(s, 0.1, S.zw + 0.46); return look(e, on(s - 4, 0, S.zw + 0.16), 68, { shake: 1.8, virt: s, rev: 1 }); }],
  [132, (u, b, S) => { const s = run(b, 128, 74, 4.2), p = on(s - 2.4, 0); return { ...top(p[0], p[1], 12 - u, 1.57), fov: 42, shake: 1, virt: s - 2.4, rev: 1 }; }],
  [136, (u, b, S) => look(rel(S.B, 0.3 + u * 0.12, -2.1, 0.22), rel(S.B, 0, 0, 0.30), 44, { body: [heading(b) + 1.45, 0.24, 0.15], moon: 1, shake: 1 })],
  [140, (u, b, S) => ({ ...top(62.5 + u * 0.7, 37 + u * 0.3, 17 - u * 1.2, 0.15 + u * 0.05), fov: 40, rev: 1 })],
  [144, (u, b, S) => { const s = run(b, 144, 52, 4.4), e = on(s, -0.6, S.zw + 0.85); return look(e, on(s - 4.4, 0.3, S.zw + 0.1), 62, { shake: 1.6, virt: s, rev: 1 }); }],
  [148, (u, b, S) => { const c = tower(S), a = -1.9 - u * 0.24; return look(orbit(c, 5.6, a, 1.5 - u * 0.1), add(c, [0, 0, 0.35]), 46, { shake: 1, rev: 1 }); }],
  [152, (u, b, S) => { const a = 3.6 - u * 0.36; return look(orbit(S.B.p, 3.1, a, 1.3 - u * 0.12), add(S.B.p, [0, 0, 0.14]), 44, { shake: 1 }); }],
  [156, (u, b, S) => { const a = 0.6 + u * 0.2; return look([52.2 + Math.cos(a) * 9, 22.8 + Math.sin(a) * 9, 4.6 - u * 0.3], [51.4, 22.8, 0.2], 44, { shake: 1, rev: 1 }); }],
  [160, (u, b, S) => look(rel(S.B, 2.6 - u * 0.1, 0.8, 0.26), rel(S.B, -1, -0.1, 0.5), 44, { body: [Math.atan2(-S.B.d[1], -S.B.d[0]) + 0.02, lerp(-0.13, -0.06, u / 4), 0.16] })],
  [164, (u, b, S) => ({ ...top(S.B.p[0], S.B.p[1], 7.4 - u * 0.9, -0.6 + u * 0.1), fov: 42, shake: 0.7 })],
  [168, (u, b, S) => look(rel(S.B, 1.9, 0.9, 0.17), rel(S.B, 0, 0, 0.24), 38, { shake: 0.8, body: [Math.atan2(-S.B.d[1], -S.B.d[0]) + 0.35, -0.05, 0.16] })],
  [170, (u, b, S) => { const a = 2.62; const c = S.B0; return look([c[0] + Math.cos(a) * 3.5, c[1] + Math.sin(a) * 3.5, S.zw + 0.36], [c[0], c[1], S.zw + 0.62], 44, { body: [a + PI, lerp(-0.07, -0.02, u / 2), 0.17] }); }],
  [172, (u, b, S) => { const a = 2.62, c = S.B0, r = 3.5 + u * 0.3; return look([c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r, S.zw + 0.36 + u * 0.22], [lerp(c[0], S.B.p[0], 0.7), lerp(c[1], S.B.p[1], 0.7), S.zw + 0.62], 44, { body: [a + PI, lerp(-0.02, 0.17, sm(0, 2.6, u)), 0.2], shake: 0.6 }); }],
  [176, (u, b, S) => look(rel(S.B, -2.7, 0.7 - u * 0.2, 0.50), rel(S.B, 4, 0, 0.55), 56, { body: [Math.atan2(S.B.d[1], S.B.d[0]) - 0.05, 0.17, 0.2], shake: 1.2 })],
  [180, (u, b, S) => ({ ...top(S.B.p[0] + 1.2, S.B.p[1], 10 + u * 0.9, 1.57 - 0.1 * u), fov: 42, shake: 1 })],
  [184, (u, b, S) => look(rel(S.B, 0.6 + u * 0.25, 2.9, 0.42), rel(S.B, 0.2, -3, 0.42), 44, { shake: 1 })],
  [186, (u, b, S) => look(rel(S.B, 3.2, -0.8 + u * 0.2, 0.32), rel(S.B, -3, 0.2, 0.42), 50, { shake: 1 })],
  [188, (u, b, S) => { const k = sm(0, 4, u); return look(rel(S.B, -4.2 - k * 4, 1.2, 1.5 + k * 5), rel(S.B, 5, 0, 0.2), 52, { body: [Math.atan2(S.B.d[1], S.B.d[0]) - 0.2, 0.25, 0.2], shake: 1 }); }],
  [192, (u, b, S) => look(rel(S.B, -3.0 + u * 0.15, 1.15, 0.85), rel(S.B, 2.6, -0.4, 0.14), 48, { shake: 0.8 })],
  [196, (u, b, S) => look(trail(S.B, 2.3, 0, 0.30), trail(S.B, -4, 0, 0.55), 52, { shake: 0.6 })],
  [200, (u, b, S) => look(rel(S.B, 1.6, -3.1 + u * 0.1, 0.62), rel(S.B, 1.0, 3, 0.55), 46, { body: [Math.atan2(S.B.d[0], -S.B.d[1]) - 0.42, 0.36, 0.12] })],
  [204, (u, b, S) => { const a = -2.7 + u * 0.22; return look([88.6 + Math.cos(a) * (5.2 - u * 0.3), 25.4 + Math.sin(a) * (5.2 - u * 0.3), 2.5 + u * 0.1], [88.9, 25.4, 0.45], 42); }],
  [208, (u, b, S) => { const c = chartAt(S), k = sm(208, 214.5, b); const e = [lerp(86, c[0], k), lerp(21.4, c[1], k), lerp(2.9, c[2], k ** 1.6)]; return look(e, [lerp(88.9, c[0], k), lerp(25.4, c[1] + 0.001, k), lerp(0.45, 0, k)], lerp(42, 36, k), { up: [0, sm(0, 0.35, k), 1 - sm(0, 0.6, k)], aper: 0, fog: 500, wide: sm(0.3, 1, k) }); }],
];
const CUT = SHOTS.map((s) => s[0]);
export { CUT };

const GL = ["潮", "が", "変", "わ", "る", "っ", "た", "月", "の", "よ", "う", "に"];
export const GLYPHS = GL;
const W = { t: [["潮", -3], ["が", 8], ["変", 12], ["わ", 16], ["る", 22]], m: [["月", 0], ["の", 10], ["よ", 13], ["う", 14.6], ["に", 16]], x: [["潮", -3], ["が", 8], ["変", 12], ["わ", 16], ["っ", 30], ["た", 32]] };
const CUES = [
  [16, "t", "R"], [20, "m", "R"], [24, "t", "D"], [28, "m", "L"], [32, "t", "U"], [36, "m", "U"], [40, "t", "D"], [48, "t", "D"], [52, "m", "R"], [56, "t", "R"], [60, "m", "D"],
  [80, "t", "L"], [84, "m", "U"], [88, "t", "U"], [92, "m", "R"], [96, "t", "L"], [100, "m", "D"], [108, "t", "S"], [110, "m", "S"], [112, "t", "R"], [116, "m", "U"], [120, "t", "R"], [124, "m", "D"],
  [128, "t", "U"], [132, "m", "D"], [136, "t", "U"], [144, "t", "U"], [148, "m", "L"], [152, "t", "D"], [156, "m", "D"], [160, "t", "L"], [164, "m", "L"], [170, "x", "X"], [176, "t", "U"], [180, "m", "D"], [186, "x", "X"], [192, "t", "R"], [200, "t", "U"], [210, "x", "C"],
];

const chad = (S, list, d, c, r, age, i) => {
  if (age < 0 || age > 1.5) return;
  const p = add(add(S.eye, d, 99), [0, 0, 1], -9.8 * age * age - 0.2), a = age * (5 + 3 * rnd(i, 3)) + i;
  list.push([...add(p, S.R, (rnd(i, 5) - 0.5) * 3 * age), ...mul(S.R, r), ...mul(S.U, r * Math.cos(a)), ...c, 1, 0, 0, 0, 0, 0, 0]);
};

export function frame(t, asp, opt = {}) {
  const b = t / BAR, pal = palette(b), kick = hit("K", t, 0.11), snare = hit("S", t, 0.13), sub_ = env("sub", t), hats = env("hats", t);
  const drop = (b >= 32 && b < 64) || (b >= 72 && b < 96) || (b >= 128 && b < 192) ? 1 : b >= 192 && b < 208 ? 0.5 : 0.25;
  const rl = relief(b), calm = opt.calm ? 0 : 1, dz = Math.max(0.0015, 0.17 * rl * (1 + 0.075 * kick * drop * calm));
  const lv = level(b), S = { b, t, dz, asp, zw: lv * dz, lv };
  const B = (S.B = boatAt(b, dz));
  S.B0 = on(HOME, 0, 0);
  let si = 0;
  while (si < SHOTS.length - 1 && b >= CUT[si + 1]) si++;
  const u = b - CUT[si], C = SHOTS[si][1](u, b, S);
  if (C.shake && calm) {
    const q = C.shake * 0.011, d = Math.hypot(...sub(C.tgt, C.eye)), n = (f, p) => Math.sin(t * f + p) + 0.6 * Math.sin(t * f * 2.3 + p * 2.1) + 0.4 * Math.sin(t * f * 4.9 + p * 0.7);
    C.tgt = add(C.tgt, [n(1.9, 1) * q * d * 0.5, n(2.3, 4) * q * d * 0.5, (n(2.1, 2) * 0.4 - kick * 0.8) * q * d * 0.6]);
  }
  if (!C.free) {
    const g = Math.max(Math.floor(ground(C.eye[0], C.eye[1])), lv) * dz;
    C.eye = [C.eye[0], C.eye[1], Math.max(C.eye[2], g + 0.2)];
  }
  const fw = norm(sub(C.tgt, C.eye)), up = norm(C.up || [0, 0, 1]), R = norm(cross(fw, up)), U = cross(R, fw);
  let ty = Math.tan((C.fov * PI) / 360);
  if (asp < 1.5) ty *= (1.5 / asp) ** (C.free ? 0.78 : lerp(0.5, 0.78, C.wide || 0));
  const tx = ty * asp, near = 0.06, farZ = 420;
  Object.assign(S, { eye: C.eye, R, U, fw, tx, ty });
  const e = C.eye, k1 = (farZ + near) / (near - farZ), k2 = (2 * farZ * near) / (near - farZ);
  const V = [R, U, mul(fw, -1)], T = V.map((v) => -dot(v, e)), vp = new Float32Array(16);
  for (let c = 0; c < 4; c++) {
    const x = c < 3 ? V[0][c] : T[0], y = c < 3 ? V[1][c] : T[1], z = c < 3 ? V[2][c] : T[2];
    vp.set([x / tx, y / ty, k1 * z + (c === 3 ? k2 : 0), -z], c * 4);
  }

  let body = bodyAt(b);
  const L0 = body.d;
  const el = Math.max(Math.asin(L0[2]), 0.52), az = Math.atan2(L0[1], L0[0]);
  let uL = sph(az, el);
  if (C.body) {
    body = { d: sph(C.body[0], C.body[1]), r: C.body[2], m: C.moon ? 1 : 0 };
    if (!C.free) uL = sph(C.body[0] + 0.55, Math.max(C.body[1], 0.55));
  }
  if (b > 104 && b < 112) uL = sph(-PI / 2 + 0.35, 0.6);

  const mirror = sm(103.4, 106.6, b) * (1 - sm(109.6, 112.0, b));
  const flash = clamp(snare * drop);
  const rip = [];
  const ring = (x, y, r, a) => a > 0.01 && rip.length < 12 && rip.push([x, y, r, a]);
  if (b >= 107.99 && b < 113) for (let j = 0; j < 3; j++) {
    const g = (b - 108) * BAR - j * 0.9;
    if (g > 0) ring(B.p[0] - 0.3, B.p[1] + 1.35, g * 0.95, Math.exp(-g * 0.28) * (1 - j * 0.28));
  }
  if (b < 31 || (b > 112 && b < 127)) {
    let i = noteAt(D.rhodes, t), seen = -1;
    for (let c = 0; i >= 0 && c < 26 && rip.length < 11; i--, c++) {
      const [nt, m, v] = D.rhodes[i], g = t - nt;
      if (g > 3.2) break;
      if (Math.abs(nt - seen) < 0.05) continue;
      seen = nt;
      const wide = b < 11, w = wide ? 60 : 5.5, h = wide ? 36 : 3.6, c0 = wide ? [46, 24] : b < 31 ? [B.p[0] + B.d[0] * 1.4, B.p[1] + B.d[1] * 1.4] : [C.tgt[0], C.tgt[1]];
      for (let q = 0; q < 12; q++) {
        const x = c0[0] + (rnd(i, q * 3 + 1) - 0.5) * w, y = c0[1] + (clamp((m - 60) / 34) * 0.5 + rnd(i, q * 3 + 2) * 0.5 - 0.5) * h;
        if (ground(x, y) < lv - 0.8) {
          const sp = wide ? 1.6 : 0.42;
          ring(x, y, g * sp + 0.04, 0.85 * Math.exp(-g * 1.15) * sm(3.2, 2.2, g) * (0.6 + 0.6 * v));
          break;
        }
      }
    }
  }
  const cr = last("C", t);
  if (cr.age < 2.6 && b > 31 && b < 200) ring(C.virt ? C.tgt[0] : B.p[0], C.virt ? C.tgt[1] : B.p[1], cr.age * 5.2, 0.8 * Math.exp(-cr.age * 1.5));
  if (b > 160 && b < 172) {
    const s = last("S", t);
    ring(B.p[0], B.p[1], 0.35 + s.age * 1.6, 0.6 * Math.exp(-s.age * 3) * sm(160, 168, b));
  }
  const uRip = new Float32Array(48);
  rip.forEach((r, i) => uRip.set(r, i * 4));

  const night = sm(54, 68, b) * (1 - sm(164, 176, b)), tw = tower(S), lamp = [0.72, 0.72];
  const beat = b * 4, fl = Math.exp(-((b % 2) * BAR) * 2.2);
  const wake = clamp(Math.abs(boatS(b + 0.05) - boatS(b - 0.05)) * 10 / 1.6, 0, 1) * (B.up ? 1 : 0);
  const boats = [], fleet = [], birds = [], houses = [], trees = [], posts = [], light = [], bridge = [];
  boats.push([...B.p, B.yaw, B.pitch, B.roll, 0.55, 0.55, 0.55, ...pal.hull, ...pal.sail, 0, 0, B.up ? B.zw : B.bed]);
  const cols = [mix3(pal.hull, pal.skyA, 0.6), mix3(pal.hull, pal.wat, 0.45), mix3(pal.hull, pal.lamp, 0.5), mix3(pal.hull, pal.acc, 0.35)];
  if (b < 40 || b > 194) for (const m of MOORED) {
    const g = Math.floor(ground(m.x, m.y)) * dz, z = Math.max(g, S.zw - 0.04);
    fleet.push([m.x, m.y, z, m.a + 0.05 * Math.sin(b + m.i), 0, 0.08 * Math.sin(b * 1.3 + m.i * 2), 0.42, 0.42, 0.42, ...cols[m.i % 4], ...cols[(m.i + 1) % 4], 0, 0, Math.max(S.zw, g)]);
  }
  if (b > 175.5 && b < 206) for (let i = 0; i < 9; i++) {
    const s = clamp(B.s + (i % 2 ? 1 : -1) * (1.7 + i * 0.85) + 0.5 * Math.sin(b * 0.4 + i), 0.5, LEN - 1), n = (i % 3 - 1) * 0.75 + 0.3 * Math.sin(b * 0.5 + i * 2), a = sm(175.5, 178 + i * 0.2, b);
    if (Math.abs(n) < 0.4 && Math.abs(s - B.s) < 1.5) continue;
    const p = on(s, n), d = dirAt(s);
    if (!C.free && Math.hypot(p[0] - e[0], p[1] - e[1]) < 2.1) continue;
    fleet.push([p[0], p[1], S.zw - 0.05, Math.atan2(-d[1], -d[0]) + 0.1 * Math.sin(b + i), 0.05 * Math.sin(b * 3 + i), 0.1 * Math.sin(b * 3.1 + i * 2), ...Array(3).fill(0.40 * a), ...cols[i % 4], ...cols[(i + 1) % 4], 0, 0, S.zw]);
  }
  const seeS = C.virt ?? B.s, near2 = (x, y, r) => (x - e[0]) ** 2 + (y - e[1]) ** 2 < r * r, reach = C.free ? e[2] * 1.3 + 4 : 46;
  if (rl > 0.12) {
    const hc = [[0, 1], [1, 2], [2, 0], [0, 3]], wall = [mix3(pal.ink.slice(75, 78), [1, 1, 1], 0.45), mix3(pal.ink.slice(45, 48), [1, 1, 1], 0.55), mix3(pal.ink.slice(63, 66), pal.acc, 0.12)], roof = [pal.acc, pal.ink.slice(15, 18), mix3(pal.acc, pal.ink.slice(6, 9), 0.5), pal.ink.slice(9, 12)];
    for (const h of HOUSES) if (near2(h.x, h.y, reach)) houses.push([h.x, h.y, h.h * dz, h.a, 0, 0, h.s * rl, h.s * 0.8 * rl, h.s * h.t * rl, ...wall[h.c % 3], ...roof[(h.c + (h.w > 0.5 ? 1 : 0)) % 4], 0, clamp(night * 1.2 + sm(200, 190, b) * 0.15 - h.w * 0.45) * 0.8, h.h * dz]);
    const green = [mix3(pal.ink.slice(27, 30), pal.ink.slice(3, 6), 0.45), mix3(pal.ink.slice(36, 39), pal.ink.slice(6, 9), 0.4)];
    for (const h of TREES) if (near2(h.x, h.y, reach)) trees.push([h.x, h.y, h.h * dz, h.a, 0, 0.03 * Math.sin(b * 2 + h.a), h.s * rl, h.s * rl, h.s * h.t * rl, ...pal.ink.slice(6, 9), ...green[h.c], 0, 0, h.h * dz]);
    const gl = last("S", t), sp = Math.floor((B.s - 10) / 0.8 + 0.5);
    for (const p of POSTS) if (near2(p.x, p.y, Math.min(reach, 24))) {
      const z = 0.42, hot = b > 32 && b < 64 ? Math.exp(-Math.abs(p.s - B.s) * 1.4) * Math.exp(-gl.age * 7) : 0;
      posts.push([p.x, p.y, Math.max(S.zw, Math.floor(ground(p.x, p.y)) * dz) + z - 0.42 + 0.02, p.a, 0.05 * Math.sin(b * 2 + p.s) * drop, 0.06 * Math.sin(b * 1.6 + p.s * 2), 0.8 * rl, 0.8 * rl, (0.72 + 0.3 * hot) * rl, ...mix3(pal.lens, pal.ink.slice(6, 9), 0.25), ...(p.side > 0 ? pal.acc : pal.lens), 0, 0, Math.max(S.zw, Math.floor(ground(p.x, p.y)) * dz)]);
    }
    light.push([TOWER.x, TOWER.y, TOWER.h * dz, 0, 0, 0, 0.8 * rl, 0.8 * rl, 0.8 * rl, ...mix3(pal.lens, [1, 1, 1], 0.6), ...pal.acc, 0, night > 0.2 ? 0.45 + 0.55 * fl : 0.1, TOWER.h * dz]);
    bridge.push([BRIDGE.x, BRIDGE.y, -0.32, BRIDGE.a, 0, 0, 1.75 * rl, 0.95 * rl, 2.3 * rl, ...mix3(pal.ink.slice(75, 78), [1, 1, 1], 0.35), ...pal.acc, 0, 0, S.zw]);
  }

  const flock = b >= 24 && b < 32 ? 0.25 * sm(24, 30, b) : b >= 32 && b < 64 ? 1 : b < 72 && b >= 64 ? 0.35 * sm(72, 66, b) : b >= 80 && b < 96 ? 0.8 : b >= 128 && b < 160 ? 1 : b >= 160 && b < 172 ? 0.3 : b >= 172 && b < 200 ? sm(173.6, 176.5, b) : b >= 200 && b < 208 ? 0.4 : 0;
  const rev = b > 112 ? -1 : 1, nb = Math.round(84 * flock);
  if (nb) {
    const lead = C.virt !== undefined ? C.virt : B.s, white = mix3(pal.hull, pal.lens, 0.4);
    for (let i = 0; i < nb; i++) {
      const gang = i % 7, gx = rnd(gang, 1), spread = 1 + 0.4 * Math.sin(b * 0.3 + gang);
      const ds = (gang - 2.4) * 2.3 + (rnd(i, 2) - 0.5) * 2.6 + 0.6 * Math.sin(b * 0.7 + i), n = (gx - 0.5) * 4.6 * spread + (rnd(i, 3) - 0.5) * 2.2 + 0.3 * Math.sin(b * 0.9 + i * 1.7);
      const zz = 0.5 + 1.7 * rnd(gang, 4) ** 1.4 + 0.55 * rnd(i, 5) + 0.12 * Math.sin(b * 1.4 + i);
      const s = lead + rev * ds, p = on(clamp(s, 0, LEN), n), d = dirAt(clamp(s, 1, LEN - 1)), over = s < 0 ? s : s > LEN ? s - LEN : 0;
      const x = p[0] + d[0] * over, y = p[1] + d[1] * over, fph = rnd(gang, 6) * 0.35 + rnd(i, 7) * 0.12, w = Math.sin((beat * 0.5 + fph) * TAU * (gang % 3 ? 1 : 2) * 0.5 * 2);
      const glide = Math.sin(b * 0.8 + i) > 0.72 ? 0.25 : 1;
      if ((x - e[0]) ** 2 + (y - e[1]) ** 2 + (S.zw + zz - e[2]) ** 2 < 0.8) continue;
      birds.push([x, y, S.zw + zz + 0.03 * w, Math.atan2(d[1] * rev, d[0] * rev) + 0.15 * Math.sin(b + i), 0.05, 0.2 * Math.sin(b * 0.9 + i * 1.7), 0.23, 0.23, 0.23, ...white, ...white, 0.12 + 0.68 * w * glide, 0, S.zw]);
    }
  }

  const sky = [], text = [], world = [], over = [];
  const spr = (l, p, x, y, c, a, k, k2 = 0, uv = [0, 0, 0, 0]) => l.push([...p, ...x, ...y, ...c, a, ...uv, k, k2]);
  if (b > 64 && b < 166) {
    const c0 = C.stars ?? -PI / 2, fade = 1 - sm(156, 164, b), lit = mix3(pal.skyA, [1, 1, 1], 0.5), dark = mix3(pal.skyA, pal.skyB, 0.8);
    const at = D.solo.map(([nt, m], i) => {
      const early = nt < 110.3, ph = early ? (nt - 88) / 22 : ((nt - 110) / 19 + 0.31) % 1;
      return sph(c0 + 0.86 - 1.72 * ph, (C.sel || 0) + (early ? 0.17 : 0.52) + clamp((m - 62) / 31) * (early ? 0.44 : 0.2) + 0.02 * rnd(i, 9));
    });
    D.solo.forEach(([nt], i) => {
      const g = t - nt, d = at[i];
      if (g < 0 || dot(d, body.d) > Math.cos(body.r * 1.4)) return;
      const pop = 1 + 1.6 * Math.exp(-g * 9), r = (0.8 + 0.7 * rnd(i, 4) ** 2) * pop;
      const x = norm(cross(d, [0, 0, 1])), y = cross(x, d);
      if (i && nt < 110.3 && nt - D.solo[i - 1][0] < 0.62 && nt - D.solo[i - 1][0] > 0.02) {
        const p = at[i - 1], k = sm(0, 0.12, g), q = mix3(p, d, k), l = sub(q, p), n = norm(cross(l, d));
        spr(sky, add(e, mix3(p, q, 0.5), 101), mul(l, 50), mul(n, 0.085), lit, 0.6 * fade, 4);
      }
      spr(sky, add(e, d, 100), mul(x, r), mul(y, r), lit, fade, 0);
      chad(S, sky, d, dark, r / pop, g, i);
    });
  }
  const drift = -cum(PH, b) * 0.9;
  if (rl > 0.6 && !C.free) for (let i = 0; i < 20; i++) {
    const a = (i / 20) * TAU + (rnd(i, 1) - 0.5) * 0.25 + drift * 0.012 * (1 + rnd(i, 8)), elv = 0.025 + 0.12 * rnd(i, 2) ** 1.5, d = sph(a, elv), x = norm(cross(d, [0, 0, 1])), y = [0, 0, 1], w = 9 + 15 * rnd(i, 3), h = 0.7 + 0.5 * rnd(i, 4);
    const c = mix3(mix3(pal.skyA, pal.skyB, 0.12 + 0.35 * rnd(i, 5)), pal.lens, 0.35), p = add(e, d, 104 + i * 0.4);
    if (C.still) continue;
    spr(sky, p, mul(x, w), mul(y, h), c, 0.94, 1, rnd(i, 6));
    spr(sky, add(add(p, x, w * (rnd(i, 7) - 0.5)), y, h * 1.75), mul(x, w * 0.55), mul(y, h), c, 0.94, 1, rnd(i, 6));
  }
  if (night > 0.05 && rl > 0.5) for (const s of [0, PI]) {
    const a = b * PI * 0.5 + s, d = [Math.cos(a), Math.sin(a), 0.02], l = 13, c = [tw[0], tw[1], TOWER.h * dz + 0.8 * 1.82], v = norm(cross(d, norm(sub(c, e))));
    spr(world, add(c, d, l), mul(d, l), mul(v, 1.15), pal.lamp, 0.34 * night, 3);
  }

  const flowScr = Math.sign(dot([-1, 0, 0], R) || 1) * (b > 107 ? -1 : 1);
  for (const [cb, w, lay] of CUES) {
    const G = W[w], end = (w === "x" ? (cb === 210 ? 84 : 58) : 29), st = (b - cb) * 16;
    if (st < -3.2 || st > end + 5) continue;
    const n = G.length, tall = asp < 0.9, hh = 1, D0 = 1.6;
    G.forEach(([g, at], i) => {
      const a = (st - at) * BAR / 16;
      if (a < 0) return;
      const out = clamp((st - end - i * 0.35) / 3.4), ls = lay;
      let x, y, z;
      const col = ls === "R" || ls === "L";
      if (tall) {
        z = 0.30;
        const m = n > 5 ? 3 : col || ls === "C" ? 0 : n > 4 ? 0 : 0;
        if (m) { z = Math.min(0.42, asp * 0.57); x = ((i % 3) - 1) * asp * 0.58; y = 0.68 - Math.floor(i / 3) * z * 1.12; }
        else { z = 0.255; x = (ls === "L" ? -1 : 1) * asp * 0.66; y = 0.60 - i * 0.29; }
      } else if (col) { z = 0.33; x = (ls === "R" ? 1 : -1) * Math.min(asp * 0.80, 1.62); y = 0.70 - i * 0.352; }
      else if (ls === "S") { z = 0.26; x = Math.min(asp * 0.74, 1.4); y = 0.56 - i * 0.285; }
      else if (ls === "X") { z = Math.min(0.54, asp * 0.31); x = (i - (n - 1) / 2) * Math.min(0.55, (asp * 2 - 0.8) / (n - 1)); y = 0.60; }
      else if (ls === "C") { z = 0.36; x = (i - (n - 1) / 2) * Math.min(0.42, (asp * 1.7) / n); y = 0.66; }
      else { z = 0.38; x = (i - (n - 1) / 2) * Math.min(0.50, (asp * 1.8) / n); y = ls === "U" ? 0.66 : -0.66; }
      const spd = Math.abs(speed(b)), dr = flowScr * a * Math.min(0.055, 0.03 * spd) * (ls === "S" || ls === "C" || ls === "X" ? 0 : tall ? 0.25 : 1);
      const yo = 0.02 * Math.sin(b * 2.2 + i * 1.1) * (ls === "S" ? 0 : 1), pop = 1 - Math.exp(-a * 15) * Math.cos(a * 22), th = (1 - pop) * 1.35 + out * out * 1.25, sway = 0.05 * Math.sin(b * 1.7 + i * 2) * (ls === "S" ? 0 : 1);
      x += dr + flowScr * out ** 2 * (ls === "S" ? 0.25 : 0.9);
      y += yo;
      const v = env("vocal", t), q = GL.indexOf(g), uv = [(q % 4) / 4, Math.floor(q / 4) / 3, (q % 4 + 1) / 4, (Math.floor(q / 4) + 1) / 3], alp = (1 - sm(0.55, 1, out)) * sm(0, 0.03, a);
      const cs = Math.cos(sway), sn = Math.sin(sway), X = add(mul(R, cs), U, sn), Y0 = add(mul(U, cs), R, -sn), Y = add(mul(Y0, Math.cos(th)), fw, -Math.sin(th));
      const place = (ox, oy, oz, c, al, sc = 1) => {
        const c0 = add(add(add(e, fw, D0 + oz), R, (x + ox) * ty * D0), U, (y + oy - z / 2) * ty * D0);
        spr(text, add(c0, Y, (z / 2) * ty * D0), mul(X, (z / 2) * ty * D0 * sc), mul(Y, (z / 2) * ty * D0 * sc), c, al * alp, 2, 0, uv);
      };
      const lift = z * (0.05 + 0.05 * v);
      const sx = -dot(uL, R) >= 0 ? 1 : -1;
      place(sx * lift * 1.7, -lift * 1.9, 0, mul(pal.shade, 0.35), 0.34);
      place(sx * lift * 0.75, -lift * 0.8, 0, pal.acc, 1);
      place(0, 0, 0, mix3(pal.hull, [1, 1, 1], 0.6), 1);
    });
  }

  for (const [c, h] of [[16, 0.62], [48, 0.5], [64, 0.7], [112, 0.8], [144, 0.5], [176, 0.5], [192, 0.6]]) {
    const v = (b - c) / h;
    if (Math.abs(v) >= 1) continue;
    const dir = b > 107 ? 1 : -1, N = 15, m = asp + 1.6;
    for (let j = 0; j < N; j++) {
      const i = (j * 7) % N, y = 1.06 - (i / (N - 1)) * 2.12, r = rnd(i, c), wv = Math.sign(v) * Math.max(0, Math.abs(v) - 0.12 - 0.22 * r) / 0.66, x = -dir * -wv * 1 * (m * 2.0), k = i % 3;
      const cc = k === 0 ? mix3(pal.skyA, pal.lens, 0.4) : k === 1 ? mix3(pal.skyA, pal.skyB, 0.45) : mix3(pal.wat, pal.lens, 0.25);
      spr(over, [x, y, 0], [m, 0, 0], [0, 0.094, 0], mul(cc, 0.62), 0.0, 1, -1);
      spr(over, [x, y, 0], [m, 0, 0], [0, 0.098, 0], cc, 1, 1, r);
    }
  }

  let fade = [...pal.ink.slice(0, 3), 0];
  if (b > 126.9 && b < 128) fade = [...mul(pal.ink.slice(0, 3), 0.7), sm(127.0, 127.55, b)];

  const u0 = {
    uEye: e, uR: R, uU: U, uFw: fw, uTan: [tx, ty], uVP: vp, uPx: (2 * ty) / (opt.h || 1080), uDz: dz, uLev: lv, uRelief: rl, uInk: new Float32Array(pal.ink), uL, uLit: pal.lit, uShade: pal.shade, uWat: pal.wat, uLens: pal.lens, uMag: pal.mag,
    uSkyA: pal.skyA, uSkyB: pal.skyB, uBody: pal.body, uB: body.d, uMoon: body.m, uSky: [body.r, 1.42, kick * drop * calm, b * 0.05], uFogD: C.free ? 400 : C.fog || lerp(46, 58, sm(60, 100, b)),
    uFold: sm(211.5, 215, b), uFoldC: [C.tgt[0], C.tgt[1]], uPhase: cum(PH, b) + (opt.idle || 0) * 0.07, uWaveP: cum(WV, b), uMirror: mirror, uPrint: Math.max(1 - rl, C.free ? 0.62 : 0.0), uEdge: flash * 0.9 * calm, uDens: lerp(0.62, 0.42, clamp(sub_ * 0.3)) * (1 - sm(103.5, 106.5, b) * (1 - sm(108, 113, b))), uGlint: hats * drop * calm, uTime: t, uFoam: lerp(0.35, 1, drop) * (1 - mirror * 0.7), uFine: opt.fine === false || Math.hypot(...sub(C.tgt, e)) > 9 ? 0 : 1,
    uTrackA: sm(24, 26, b) * (C.free || b > 208 ? 1 : C.virt !== undefined ? 0 : 0.5), uTrackW: C.free || b > 208 ? 0.035 : 0.018, uTrack: [0, b < 120 ? B.s : HOME], uRip, uBoat: [B.p[0], B.p[1], B.d[0], B.d[1]], uWake: wake * 0.9, uLamp: new Float32Array([90, 26.6, 0.9 * rl, 0.42 * night, tw[0], tw[1], tw[2] + 0.5, night * (0.12 + 0.55 * fl)]), uLampC: pal.lamp,
    uZw: S.zw, uFocus: C.foc || Math.hypot(...sub(C.tgt, e)) * 0.8, uAper: C.aper ?? (rl < 0.9 ? 0 : 0.0055), uNear: near, uFar: farZ, uGrain: 0.022, uFade: fade,
    uOver: new Float32Array([1 / asp, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]), uRel: rl,
  };
  return { free: !!C.free, u: u0, lists: { boat: boats, fleet, bird: birds, house: houses, tree: trees, post: posts, light, bridge }, sp: { sky, text, world, over }, S, shot: si };
}
