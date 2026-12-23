import {                 trs, mul, at, clamp, lerp, smooth, out, inn, io, mod, rnd, over, span, TAU } from "./math.js";
import { D, idx, age, hit, live, speech, moraOf, level } from "./data.js";
import {                      mesh } from "./gl.js";
import * as C from "./cast.js";
import {           ground, stripes, cam, orbit, cut, kick, march, armUp, jump, land, sign, grow } from "./stage.js";

const { INK, IVORY, RED, BLUE, YELLOW, PINK, GREEN, GREY, WHITE } = C;
const LCD = C.hex("#B7C49A"), DKGREEN = C.hex("#3F7D16");

export function holes(F       , size        , r = 0.44) {
  F.hole = size > 6 ? 0 : r;
  F.holeSize = size;
}

const keyAt = (k        )    => [((k % 3) - 1) * 1.2, 1.5 - Math.floor(k / 3) * 1.0, 0];

export function call(F       , p        , x     ) {
  const b = p / 16;
  F.sun = [-0.45, 0.55, 0.7];
  if (b < 2) {
    ground(F, GREEN, { none: true });
    F.put(C.mFloor, trs(0, 0, 0, 0, 0, 0, 60, 60, 1), GREEN, { mode: 4, c2: DKGREEN, line: 0 });
    const list = D.dial.filter((e) => e[0] < 32), k = idx(list, p), typed = list.slice(0, k + 1).map((e) => C.KEYS[e[2]]).join("");
    for (let i = 0; i < 12; i++) {
      const [kx, ky] = keyAt(i), n = list.filter((e) => e[2] === i && e[0] <= p).pop(), a = n ? p - n[0] : 99, d = a < 1.4 ? 0.2 * (1 - inn(a / 1.4)) : 0;
      F.put(C.mKey, trs(kx, ky, 0.12 - d, Math.PI / 2), a < 1.4 ? YELLOW : IVORY);
      F.type(C.KEYS[i], trs(kx, ky, 0.345 - d, 0, 0, 0, 0.6), INK);
    }
    F.put(C.mPanel, trs(0, 3.05, 0.08, 0, 0, 0, 3.7, 1.25, 0.3), INK);
    F.put(C.mFloor, trs(0, 3.05, 0.25, 0, 0, 0, 3.35, 0.9, 1), LCD, { mode: 5, line: 0 });
    [...typed].forEach((ch, i) => F.type(ch, trs(-1.42 + i * 0.47, 3.05, 0.27, 0, 0, 0, 0.62), INK));
    F.put(C.mSet, trs(-3.2, 1.3, 0.55, 0, 0.0, Math.PI / 2 + 0.04, 2.0), INK, { gloss: 1 });
    F.put(C.mSet, trs(-3.2, 1.3, 0.1, 0, 0, Math.PI / 2, 0.2), INK);
    F.cord([-3.1, -0.9, 0.4], [0.9, -6, 0.3], [-1.6, -2.4, 1.2], INK, { r: 0.13, w: 0.045, turns: 34 });
    const nx = list[Math.min(k + 1, list.length - 1)], pv = list[Math.max(k, 0)], u = k < 0 ? 0 : k + 1 < list.length ? io((p - pv[0]) / (nx[0] - pv[0])) : 0;
    const A = keyAt(pv[2]), Z = keyAt(nx[2]), pr = k >= 0 ? land(p - pv[0], 0.5) : 0, up = k >= list.length - 1 ? smooth((p - pv[0]) / 8) * 5 : 0;
    const tip    = [lerp(A[0], Z[0], u) + up * 0.7, lerp(A[1], Z[1], u) - 0.1 - up * 0.8, 0.62 - 0.27 * pr + 0.25 * Math.sin(Math.PI * u) + up * 0.6 + (k < 0 ? 0.12 : 0)];
    const root    = [tip[0] + 0.95, tip[1] - 1.5, tip[2] + 1.35], el    = [tip[0] + 3.4, tip[1] - 4.6, tip[2] + 3.4];
    F.put(C.mLimb, boneM(tip, root, 0.23), IVORY);
    F.put(C.mBall, trs(...tip, 0, 0, 0, 0.235), IVORY, { line: 0 });
    F.put(C.mBall, trs(root[0] + 0.12, root[1] - 0.1, root[2] + 0.1, 0.5, 0.4, 0.3, 0.62, 0.56, 0.6), IVORY);
    F.put(C.mLimb, boneM([root[0] + 0.35, root[1] - 0.42, root[2] + 0.35], el, 0.6), WHITE);
    F.put(C.mLimb, boneM([root[0] + 0.52, root[1] - 0.68, root[2] + 0.55], el, 0.72), C.SUIT);
    const o = smooth((b - 0.4) / 1.2);
    cam(F, [lerp(-1.5, -0.6, o), lerp(-0.6, -0.4, o), lerp(5.2, 9.2, o)], [lerp(-0.4, -0.3, o), lerp(0.9, 1.0, o), 0], 0.62, lerp(-0.1, 0, o));
    F.reach = 6;
    return;
  }
  ground(F, GREEN);
  F.sun = [-0.5, 0.75, 0.62];
  const r1 = p - 32, r2 = p - 72, up4 = 1.62 * grow(r2, 2.2), ring = level("mix", x.raw) * 2.2, tr = Math.sin(p * 9) * 0.03 * clamp(ring, 0, 1.4);
  for (let i = 0; i < 3; i++) {
    const a = r1 - i * 1.6, y = a < 1.4 ? 5 * (1 - a / 1.4) : 0.0, sq = a > 1.4 ? 0.16 * land(a - 1.4, 1.2) : 0;
    if (a < -1) continue;
    F.put(C.mFour, trs((i - 1) * 2.15 + tr, Math.max(0, y) + up4, 0, 0, 0.0, tr * 0.5 * (i - 1), 2.45 * (1 + sq * 0.4), 2.45 * (1 - sq), 1.6), IVORY, { line: 1.3 });
  }
  if (r2 > -0.5) [..."人待ち"].forEach((ch, i) => {
    const a = r2 - i * 1.6;
    if (a < 0) return;
    const s = grow(a, 2.4);
    sign(F, ch, trs((i - 1) * 2.0, 0.82, 0.3, 0, 0, tr, 1.86 * s), YELLOW, { depth: 0.2 });
  });
  const lf = smooth((b - 5.45) / 0.16);
  F.put(C.mSet, trs(tr * 2, 3.05 + up4 + Math.abs(tr) * 4 + lf * 2.5, 0, 0.1, 0, tr * 3 + lf * 0.4, 1.35), INK, { gloss: 1 });
  const t = smooth((b - 2) / 3.6);
  cam(F, [lerp(0.9, -0.5, t), lerp(1.4, 2.2, t), lerp(9.6, 11.2, t)], [0, lerp(1.72, 2.45, smooth(r2 / 3)), 0], 0.5);
  F.reach = 6;
  F.portrait = 0.76;
  if (b > 5.56) holes(F, lerp(6, 0.29, out((b - 5.56) / 0.42, 4)));
}
const boneM = (a   , b   , r        )    => {
  const d    = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), y = d.map((v) => v / l)     ;
  const h    = Math.abs(y[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0], cx = h[1] * y[2] - h[2] * y[1], cy = h[2] * y[0] - h[0] * y[2], cz = h[0] * y[1] - h[1] * y[0], n = Math.hypot(cx, cy, cz);
  const X    = [cx / n, cy / n, cz / n], Z    = [X[1] * y[2] - X[2] * y[1], X[2] * y[0] - X[0] * y[2], X[0] * y[1] - X[1] * y[0]];
  const m = trs(0, 0, 0);
  for (let k = 0; k < 3; k++) (m[k * 4] = X[k] * r), (m[k * 4 + 1] = d[k]), (m[k * 4 + 2] = Z[k] * r), (m[k * 4 + 3] = a[k]);
  return m;
};

export function hold(F       , p        , x     ) {
  const b = p / 16, k = kick(p), [mode, t] = cut(b, [[6, 0], [9.2, 1], [12.2, 2], [16, 3]]                      );
  ground(F, GREY);
  const sp = speech(p), chip = (i        ) => {
    let best = 99;
    for (let j = idx(D.chip, p), c = 0; j >= 0 && c < 12; j--, c++) if (D.chip[j][2] % 4 === i) best = Math.min(best, p - D.chip[j][0]);
    return best;
  };
  const cols       = [RED, BLUE, YELLOW, GREEN];
  F.sun = [-0.5, 0.85, 0.5];
  for (let i = 0; i < 4; i++) {
    const a = chip(i), hop = jump(a, 3, 0.16), bob = b > 16 ? march(p, 0.12, i) : { sq: 0.1 * land(a - 3, 1), tilt: (i & 1 ? 1 : -1) * 0.2 * land(a, 4) };
    const pose         = { ...bob, blink: rnd(Math.floor(p / 5) + i * 7) > 0.82 && mod(p, 5) < 1 ? 1 : 0 };
    if (mode === 0) pose.nod = sp && sp.line === "thanks" ? 0.55 * Math.sin(Math.PI * span(b, 6.15, 7.4)) : 0;
    if (mode === 1) {
      const w = smooth((b - 9.6 - i * 0.12) / 0.25) * (1 - smooth((b - 11.4 - i * 0.05) / 0.3));
      pose.hl = [lerp(0.27, 0.06, w), lerp(-0.03, 0.34, w), lerp(0.05, 0.36, w)];
      pose.nod = 0.42 * w;
      pose.turn = 0.3 * w;
      C.person(F, trs(0.15, hop, 1.7 - i * 1.15, 0, 0), pose, { a: cols[i] });
    } else C.person(F, trs((i - 1.5) * 0.86, hop, 0, 0, 0), pose, { a: cols[i] });
  }
  if (mode === 0) cam(F, [0, 1.35, 6.1 - t * 0.16], [0, 0.93, 0], 0.5);
  if (mode === 1) cam(F, orbit(Math.PI / 2 + 0.12 - t * 0.05, 0.75, 6.6, [0, 0.9, 0]), [0, 0.9, 0], 0.5);
  if (mode === 2) {
    const a = t * TAU * 1.05 - 0.9, h = 0.35 + 0.5 * Math.abs(Math.sin(a * 0.5 + 0.6));
    F.sun = [Math.sin(a) * 0.9, h, Math.cos(a) * 0.9].map((v, _, q) => v / Math.hypot(...q))     ;
    cam(F, [0.4, 4.3, 5.6], [0, 0.62, 0], 0.5);
  }
  if (mode === 3) {
    const n = p - 16 * 18.2;
    if (n > -2) {
      const y = n < 0 ? -n * 3 : 0;
      F.put(C.mFour, trs(0.0, y, -1.5, 0, 0, 0, 2.6 * (1 + 0.1 * land(n, 1)), 2.6 * (1 - 0.18 * land(n, 1)), 1.2), WHITE);
    }
    cam(F, [0, 1.2 - 0.05 * k, 6.6 - t * 0.14], [0, 1.05, 0], 0.5);
  }
  F.reach = 5;
  F.portrait = 0.56;
  const o = b > 19.8 ? inn((b - 19.8) / 0.2, 2) : 0;
  const z = smooth((b - 7.7) / 1.4);
  holes(F, lerp(lerp(0.29, 2.05, z), 6.2, o) * (1 + 0.015 * k));
}

export function groove(F       , p        , x     ) {
  const b = p / 16, k = kick(p), sn = hit(D.snare, p, 1.6);
  const [s, t] = cut(b, [[20, 0], [22, 1], [24, 2], [26.6, 3], [28, 4], [30, 5], [32, 6], [33.7, 7], [34, 8]]                      );
  ground(F, YELLOW);
  const D2 = C.hex("#E5AE00"), kit        = { a: RED };
  const file = (m   , i        , o         = {}, kk        = kit) => C.person(F, m, { ...march(p, 0.2, i), ...o }, kk);
  F.reach = 6;
  if (s === 0 || s === 2) {
    stripes(F, YELLOW, D2, 2.2, -p * 1.1);
    const rows = s ? Math.min(6, 1 + Math.floor(t * 2.5)) : 1;
    for (let r = 0; r < rows; r++) for (let i = 0; i < 4; i++) {
      const m = trs((i - 1.5) * 1.02 + (r & 1 ? 0.5 : 0), 0, -r * 1.35);
      r < 2 ? file(m, i + r * 4, s ? { hl: armUp(p, (r + i + (p >> 2)) & 1 ? 1 : 0.1) } : {}) : C.extra(F, mul(m, trs(0, 0.05 * k, 0)), kit, (r + i + (p >> 2)) & 1 ? 2.5 : 0.3);
    }
    s ? cam(F, [lerp(-1.6, 1.6, t / 2.6), 2.2, 4.7 + t * 0.35], [0, 0.95, -1.4], 0.62) : cam(F, [0.0, 0.32, 4.3 - t * 0.3], [0, 1.02, 0], 0.62, 0.0);
  }
  if (s === 1) {
    const m      = [];
    for (let i = 0; i < 7; i++) m.push(file(trs(-4.8 + i * 1.6, 0, 0, 0, Math.PI / 2), i, { lean: 0.12 + 0.1 * k }).mic);
    for (let i = 0; i < 6; i++) F.cord(m[i], [m[i + 1][0] - 0.35, m[i + 1][1] - 0.5, m[i + 1][2]], [0, -1.0 + 0.4 * k, 0.35], RED, { r: 0.045, w: 0.016, turns: 22, amp: 0.06, freq: 9, phase: p });
    for (let i = 0; i < 12; i++) F.put(C.mBox, trs(mod(i * 1.6 - p * 0.42, 19.2) - 9.6, 0.012, 0.85, 0, 0, 0, 0.8, 0.02, 0.14), INK, { line: 0 });
    cam(F, [0, 1.0, 7.4], [0, 0.95, 0], 0.5);
  }
  if (s === 3) {
    const cs = [..."お待ちくださいませ"], a0 = 26.75 * 16;
    for (let i = 0; i < 9; i++) {
      const a = p - a0 - i * 2, X = (i - 4) * 1.05;
      file(trs(X, jump(a, 3, 0.55), 0.35), i, a > 0 && a < 5 ? { mouth: 1 - a / 5, wide: 0.3, hl: armUp(p, 1), call: true } : {});
      if (a > 0) sign(F, cs[i], trs(X, 2.32 + 0.1 * k, -0.2, 0, 0, 0.12 * Math.sin(i * 2 + p * 0.2), 1.08 * grow(a, 1.8)), WHITE, { depth: 0.12 });
    }
    F.portrait = 0.98;
    cam(F, [0.5 - t * 0.5, 1.5, 11.6 - t * 0.5], [0, 1.38, 0], 0.5, 0.03 - t * 0.02);
  }
  if (s === 4) {
    for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) file(trs((i - 2.5) * 0.8 + (r & 1 ? 0.4 : 0), 0, -r * 1.0 + 0.6), i + r * 6);
    cam(F, [lerp(-1.5, 1.6, t / 2), 0.24, 3.1], [lerp(-0.5, 0.6, t / 2), 0.34, 0], 0.62, 0.06);
  }
  if (s === 5) {
    const f = age(D.dial, p);
    for (let r = 0; r < 7; r++) for (let i = 0; i < 9; i++) {
      const h = (Math.floor(p / 8) & 1 ? 1 : -1) * (r & 1 ? 1 : -1);
      C.extra(F, trs((i - 4) * 1.15 + (r & 1 ? 0.3 : -0.3), 0.06 * k, (r - 3) * 1.25, 0, (h * Math.PI) / 2 * smooth(mod(p, 8) / 1.5) + (h < 0 ? 0 : Math.PI)), kit, 0.2 + 2.2 * ((r + i) & 1) * k);
    }
    if (f < 6) for (let i = 0; i < 3; i++) F.put(C.mFour, trs((i - 1) * 3.2, 2.2, 1.2, -Math.PI / 2 + 0.2, 0, 0, 3.4 * grow(f + 2 - i * 0.5, 2)), RED);
    F.orth = 7.2 - t;
    F.sun = [-0.62, 0.45, 0.55];
    cam(F, [0, 20, 7 - t], [0, 0, 0], 0.6, 0.35 - t * 0.12);
    F.far = 6;
    F.reach = 9;
  }
  if (s === 6 || s === 8) {
    const n = s === 6 ? 24 : 44, hd = Math.floor((p - 512) / 8);
    for (let i = 0; i < n; i++) {
      const lane = s === 8 ? (i % 4) - 1.5 : 0, row = s === 8 ? Math.floor(i / 4) : i, m = trs(lane * 0.95, 0, 1.6 - row * 0.92, 0, s === 6 && hd & 1 ? 0.7 * sn : 0);
      row < 4 ? file(m, i, { hl: armUp(p, (i + (p >> 2)) & 1 ? 1 : 0) }) : C.extra(F, mul(m, trs(0, 0.06 * k, 0)), kit, (i + (p >> 2)) & 1 ? 2.6 : 0.3);
    }
    s === 6 ? cam(F, [1.9, 1.7, 4.6], [-0.5, 1.0, -1.0], 0.55) : cam(F, [lerp(-0.6, -2.6, t / 2), lerp(2.0, 4.0, t / 2), lerp(5.0, 7.4, t / 2)], [0, 0.8, -1.6], 0.6);
    F.reach = 9;
  }
  if (s === 7) {
    const m = moraOf(p, 2);
    for (let i = 0; i < 4; i++) {
      const on = m && m[3] === "moshi" && m[4] >= i;
      file(trs((i - 1.5) * 0.62, 0, 0, 0, (1.5 - i) * 0.12), i, { mouth: on ? 0.9 : 0, wide: on ? 0.4 : 0, sq: 0.02 });
      if (on) sign(F, "もしもし"[i], trs((i - 1.5) * 0.62, 2.1, 0, 0, 0, (i - 1.5) * -0.1, 0.55), WHITE, { depth: 0.06 });
    }
    cam(F, [0, 1.62, 3.1], [0, 1.66, 0], 0.5);
  }
}

export function dials(F       , p        , x     ) {
  const r = x.raw / 16;
  const [s, t] = cut(r, [[36, 0], [38, 1], [40, 2], [42, 3], [44, 4], [45.6, 5], [46, 0], [47.25, 6]]                      );
  ground(F, PINK);
  for (let i = 0; i < 12; i++) {
    const kx = ((i % 3) - 1) * 2.1, kz = (Math.floor(i / 3) - 1.5) * 1.75;
    let a = 99;
    for (let j = idx(D.dial, p), c = 0; j >= 0 && c < 10; j--, c++) if (D.dial[j][2] === i) { a = p - D.dial[j][0]; break; }
    const sink = a < 3 ? 0.24 * (1 - inn(a / 3)) : 0, lit = a < 1.6, y = 0.3 - sink;
    F.put(C.mKey, trs(kx, y - 0.1, kz, 0, 0, 0, 1.75, 1.5, 1.75), lit ? RED : IVORY);
    F.type(C.KEYS[i], trs(kx, y + 0.225, kz + 0.02, -Math.PI / 2, 0, 0, 1.15), lit ? WHITE : INK);
    const hop = jump(a, 4, 0.95), m = trs(kx, y + 0.22 + hop, kz - 0.1, 0, (i % 3 - 1) * 0.0);
    const po = a < 4 ? { sq: 0.12 * (1 - a / 4), hl: armUp(p, 1), mouth: 1 - a / 4, wide: 0.35, fl: [0.2, hop * 0.2, 0.05]     , fr: [-0.2, hop * 0.1, -0.1]      } : march(p, 0.12, i);
    C.person(F, m, po, { a: i === 3 ? YELLOW : BLUE });
  }
  F.reach = 7;
  if (s === 0) cam(F, orbit(-0.5 + t * 0.12, 5.4, 8.2, [0, 0.8, 0]), [0, 0.7, 0], 0.56);
  if (s === 1) cam(F, [-6.4, 1.6 + t * 0.2, -1.5 + t * 0.5], [-1.2, 1.35, -0.6], 0.62, -0.05);
  if (s === 2) {
    F.orth = 9.6;
    F.sun = [-0.55, 0.6, 0.45];
    cam(F, [0, 20, 5.5], [0, 0.4, 0], 0.6, 0.6 - t * 0.3);
    F.far = 6;
  }
  if (s === 3) cam(F, [0, 1.15, 8.6 - t * 0.3], [0, 1.35, 0], 0.5);
  if (s === 4) cam(F, orbit(0.9 - t * 0.25, 2.6, 4.6, [-0.9, 1.2, 0]), [-0.6, 1.2, -0.4], 0.66);
  if (s === 5) {
    const m = moraOf(p, 2);
    cam(F, [0, 2.4, 10.4], [0, 2.0, 0], 0.5);
    if (m && m[3] === "moshi") [..."もしもし"].forEach((ch, i) => i <= m[4] && sign(F, ch, trs((i - 1.5) * 1.6, 3.35, 1.6, -0.05, 0, (1.5 - i) * 0.08, 1.5), WHITE, { depth: 0.12 }));
  }
  if (s === 6) cam(F, orbit(-0.4 + t * 0.9, 1.0, 5.6, [0, 1.5, 0]), [0, 1.35, 0], 0.7);
}

const crowdFour      = (() => {
  const inside = (x        , y        ) => {
    const X = x + 0.45, box = (a        , b        , c        , d        ) => X >= a && X <= b && y >= c && y <= d;
    if (box(0.46, 0.74, 0, 1) || box(0, 0.46, 0.22, 0.4) || box(0.74, 0.9, 0.22, 0.4)) return true;
    if (y < 0.4 || y > 1 || X > 0.46) return false;
    const l = (y - 0.4) / 0.6 * 0.42, r = y < 0.7 ? 0.26 + ((y - 0.4) / 0.3) * 0.2 : 0.46;
    return X >= l && X <= r;
  };
  const fill = (d        ) => {
    const o      = [];
    for (let j = 0, y = d * 0.5; y < 1; y += d * 0.92, j++) for (let X = -0.45 + (j & 1 ? d * 0.75 : d * 0.25); X < 0.46; X += d) if (inside(X, y)) o.push([X, 0, y]);
    return o;
  };
  let best = fill(0.05);
  for (let d = 0.03; d < 0.09; d += 0.0002) {
    const f = fill(d);
    if (f.length >= 148 && f.length < best.length + (best.length < 148 ? 999 : 0)) best = f;
  }
  return best.slice(0, 148);
})();
const W444                             = [];
for (let g = 0; g < 3; g++) for (const [X, , y] of crowdFour) W444.push([(g - 1) * 13.4 + X * 13.2, (0.5 - y) * 13.2, g]);
const first = [...W444.keys()].sort((a, b) => Math.hypot(W444[a][0], W444[a][1] - 1.5) - Math.hypot(W444[b][0], W444[b][1] - 1.5));
const rank           = [];
first.forEach((i, r) => (rank[i] = r));

export function queue(F       , p        , x     ) {
  const b = p / 16, t = b - 48, u = io(span(t, 0.05, 2.9)), n = Math.round(4 * (444 / 4) ** span(t, 0.1, 2.75));
  ground(F, IVORY, { sh: C.hex("#CFC4A8") });
  const gz = smooth((t - 3.05) / 0.2), crouch = smooth((t - 3.7) / 0.25);
  for (let i = 0; i < 444; i++) {
    const r = rank[i];
    if (r >= n) continue;
    const g = W444[i], born = Math.log(Math.max(1, (r + 1) / 4)) / Math.log(111) * 2.65 + 0.1, a = (t - born) * 16, s = r < 4 ? 1 : clamp(over(a / 2.2, 2.4), 0, 1.3);
    const m = trs(g[0], jump(a, 3, 0.8), g[1], -0.5 * gz, (rnd(i) - 0.5) * 0.5 * (1 - gz), 0, s, s * (1 - 0.16 * crouch), s);
    if (r < 12 && t < 1.4) C.person(F, m, { nod: -0.7 * gz, blink: 0 }, { a: RED });
    else C.extra(F, m, { a: RED }, 0.15 + 2.4 * crouch * (i & 1), true);
  }
  const z = lerp(3.0, 24.5, u);
  F.orth = z * (F.W < F.H ? 1.55 : 1.0);
  F.portrait = 1.0;
  cam(F, [0, 30, lerp(17.5, 15, u)], [0, lerp(0.8, 0, u), lerp(1.5, 0.6, u)], 0.6, lerp(0.25, 0, u));
  F.far = lerp(6, 14, u);
  F.reach = lerp(4, 26, u);
  F.sun = [-0.5, 0.55, 0.45];
  F.line = lerp(3.4, 2.4, u);
}

export function drop1(F       , p        , x     ) {
  const r = x.raw / 16, k = kick(p), n0 = Math.floor(p / 4);
  const [s, t] = cut(r, [[52, 0], [54, 1], [56, 2], [58, 3], [60, 4], [62, 5], [64, 6], [65.4, 3], [66, 7]]                      );
  ground(F, RED);
  const G = live(D.goblin, p), sq = D.squelch, qi = idx(sq, p), qa = qi >= 0 ? p - sq[qi][0] : 99, L = idx(D.elise, p), lead = L >= 0 ? D.elise[L] : null;
  const spin = (qi % 2 ? 1 : -1) * 0.7 * Math.exp(-qa / 1.6) * Math.min(1, qa * 3) + 0.0;
  const gz                   = x.gaze || (lead ? [clamp((lead[2] - 74) / 14, -0.8, 0.8), 0.25 * Math.sin(lead[0] * 0.7)] : [0, 0]);
  const talk = Math.max(G ? 0.2 + 0.2 * Math.abs(Math.sin((p - G[0]) * 0.36)) : 0, 0.12 + 0.1 * k);
  const land0 = land(p - 832, 3), mood         = { open: talk, spin, gaze: gz, label: "444", rattle: (n0 & 1 ? 1 : -1) * k, lift: 0.12 * k + 0.7 * land0, lids: 1, accent: RED, iris: RED };
  const boss = (m   , o         = {}, a = 1) => C.operator(F, mul(m, trs(0, 0, 0, 0, 0, (n0 & 2 ? 1 : -1) * 0.05 * k * a, 1 + 0.06 * k * a, 1 - 0.1 * k * a, 1 + 0.06 * k * a)), { ...mood, ...o });
  const up = (i        ) => ((i + n0) & 1 ? 2.55 : 0.4);
  F.reach = 7;
  if (s === 0 || s === 6) {
    if (s === 6) {
      F.back.mode = 2;
      F.back.b = C.hex("#C2200F");
      F.back.p = [13, 0, p * 0.55, 0];
      F.back.at = [0, 0.12];
    }
    boss(trs(0, 0, -1.6, 0, 0, 0, 2.05));
    for (let i = 0; i < 34; i++) {
      const w = i % 17, rr = i < 17 ? 0 : 1, a = ((w - 8) / 8) * 1.35, R = 3.5 + rr * 1.05, m = trs(Math.sin(a) * R * 1.35, 0.08 * k + jump(mod(p, 4), 4, (i + n0) % 3 === 0 ? 0.22 : 0), Math.cos(a) * R * 0.62 - 0.6, 0, a * 0.5);
      Math.abs(w - 8) > 2 && (rr ? C.extra(F, m, { a: YELLOW }, up(i)) : C.person(F, m, { ...march(p, 0.2, i), hl: armUp(p, (i + n0) & 1 ? 1 : 0) }, { a: YELLOW }));
    }
    const sh = land(p - 832, 2) * (x.calm ? 0 : 0.12) * Math.sin(p * 11);
    cam(F, [sh + lerp(-0.6, 0.6, t / 2), 1.5 + sh, 8.4 - t * 0.5], [0, 1.62, -0.6], 0.56);
    F.portrait = 0.66;
  }
  if (s === 1) {
    boss(trs(0, 0, 0, 0, 0.12 - t * 0.1, 0, 2), {}, 0.35);
    cam(F, [-0.6 + t * 0.7, 2.6, 4.4], [0, 1.72, 1.2], 0.6, -0.1 + t * 0.08);
    F.reach = 4;
  }
  if (s === 2) {
    boss(trs(0, -0.2, -3.4, 0, 0, 0, 3.3), { open: 0.2 + 0.35 * talk }, 0.6);
    for (let i = 0; i < 40; i++) C.extra(F, trs(((i % 8) - 3.5) * 0.98 + (i >> 3 & 1 ? 0.5 : 0), -0.75 + 0.05 * k + jump(mod(p + (i % 3) * 1.3, 4), 4, 0.07), 4.4 - (i >> 3) * 1.0, 0, Math.PI), { a: YELLOW }, (i + (n0 >> 1)) & 1 ? 2.3 : 0.7);
    cam(F, [lerp(0.6, -0.6, t / 2), 1.5, 8.2], [0, 2.3, -1.5], 0.62);
    F.reach = 9;
    F.portrait = 0.5;
  }
  if (s === 3) {
    const m = moraOf(p, 2.5), on = !!m && m[3] === "moshi";
    boss(trs(-0.4, 0, 0, 0, 0.42 + 0.1 * t, 0, 1.75), on ? { open: 0.5 } : {});
    for (let i = 0; i < 5; i++) C.person(F, trs(1.95 + i * 0.72, 0, 1.3 - i * 0.35, 0, -0.75), { ...march(p, 0.18, i), mouth: on ? 0.9 : 0, wide: on ? 0.4 : 0, hl: on ? [0.3, 0.75, 0.32] : undefined }, { a: YELLOW });
    if (on && m) [..."もしもし"].forEach((ch, i) => i <= m[4] && sign(F, ch, trs(x.tall ? 1.1 + (i - 1.5) * 0.88 : 1.75 + i * 0.92, (x.tall ? 3.75 : 2.55) + (i & 1) * 0.22, 0.9, 0, 0.1, (1.5 - i) * 0.1, 1.0), WHITE, { depth: 0.14 }));
    cam(F, [1.6 - t * 0.3, 1.8, 7.0], [1.05, 1.62, 0], 0.6);
    F.portrait = 0.9;
  }
  if (s === 4) {
    const sw = lead ? (lead[2] - 74) * 0.06 : 0;
    boss(trs(0, 0, -0.8, 0, 0.0, 0, 1.75), { set: null });
    F.snake([0, 1.9, 0.2], [3.9, 1.5 + sw, 2.3], [1.0, 2.0, 1.0], YELLOW, { r: 0.24, w: 0.085, turns: 86, from: p * 0.16, long: 5.6, amp: 0.14, freq: 40, phase: p * 1.4, gloss: 0.8 });
    for (let i = 0; i < 6; i++) C.person(F, trs((i < 3 ? -1 : 1) * (2.3 + (i % 3) * 0.85), jump(mod(p, 4), 4, 0.2), -0.6 + (i % 3) * 0.55), { ...march(p, 0.2, i), hl: armUp(p, 1) }, { a: YELLOW });
    cam(F, orbit(-0.35 + t * 0.35, 1.2, 7.8, [0, 1.6, 0]), [0, 1.65, 0], 0.62);
  }
  if (s === 5) {
    boss(trs(0, 0, 0, 0, p * 0.06, 0, 1.8));
    for (let c = 0; c < 4; c++) {
      const m = 10 + c * 7;
      for (let i = 0; i < m; i++) {
        const a = (i / m) * TAU + (c & 1 ? 1 : -1) * p * 0.045, R = 2.9 + c * 1.25;
        C.extra(F, trs(Math.sin(a) * R, 0.1 * k, Math.cos(a) * R, 0, a + Math.PI), { a: c & 1 ? YELLOW : WHITE }, up(i));
      }
    }
    F.sun = [-0.55, 0.6, 0.5];
    cam(F, [0, 13.5 - t, 5.6], [0, 0.4, 0], 0.62, 0.3 - t * 0.2);
    F.reach = 9;
  }
  if (s === 7) {
    const u = inn(t / 2, 2), e = C.FACE, root = trs(0, 0, 0, 0, 0, 0, 2);
    boss(trs(0, 0, 0, 0, 0, 0, 2), { rattle: 0, spin: 0, iris: BLUE, open: 0.05, lids: 1, gaze: [0, 0], lift: 0 }, 0);
    const a = (58 * Math.PI) / 180, c = at(mul(root, e), C.EYE_R * Math.cos(a + 90 * Math.PI / 180), 0.05, -C.EYE_R * Math.sin(a + 90 * Math.PI / 180)), nrm = at(e, 0, 1, 0).map((v, i) => v - e[i * 4 + 3])     ;
    const d = lerp(3.6, 0.155, out(u, 2.4)), to = c;
    cam(F, [to[0] + nrm[0] * d, to[1] + nrm[1] * d, to[2] + nrm[2] * d], to, 0.6, lerp(0.5, 0, u));
    F.reach = 3;
  }
}

export function ride(F       , m   , p        , i        , o        , a    ) {
  const z = Math.hypot(m[1], m[5], m[9]), q = Math.sin(((p + i * 0.8) / 4) * TAU), y = 0.62 + 0.2 * Math.abs(Math.sin(((p + i * 0.8) / 4) * Math.PI)), h = mul(m, trs(0, y, 0, q * 0.2));
  F.put(C.mSet, mul(h, trs(0, 0, 0, 0, Math.PI / 2, 0, 1.15)), a, { gloss: 1 });
  const j = C.person(F, mul(h, trs(0, -0.33, 0, 0.12 - q * 0.12)), { sq: 0.14, fl: [0.3, 0.12, 0.08], fr: [-0.3, 0.12, 0.08], lean: 0.25 + 0.12 * q, hl: [0.16, 0.18, 0.42], call: false, hr: [-0.16, 0.18, 0.42], nod: -0.1, ...o }, { a: RED, handset: a });
  const c = at(h, 0, 0.02, 0.98), l = { r: 0.03 * z, w: 0.012 * z, turns: 9, fine: false };
  if (!o.hr) F.cord(j.hr, c, [0.1 * z, -0.12 * z, 0], INK, l);
  F.cord(j.hl, c, [-0.1 * z, -0.12 * z, 0], INK, l);
  return j;
}

export function gallop(F       , p        , x     ) {
  const r = x.raw / 16, [s, t] = cut(r, [[68, 0], [70, 1], [72, 2], [74, 3], [75.62, 4]]                      );
  ground(F, BLUE, { none: true });
    F.back.a = BLUE;
  const run = p * 0.55;
  const rider = (m   , i        , o         = {}, a     = YELLOW) => ride(F, m, p, i, o, a);
  F.sun = [-0.5, 0.8, 0.45];
  F.reach = 7;
  if (s === 0) {
    const hgt = (z        ) => 0.7 * Math.sin(0.55 * z + run * 0.55);
    for (let i = 0; i < 6; i++) {
      const z = 5.2 - i * 2.1, X = i & 1 ? -1.0 : 0.6;
      rider(trs(X, hgt(z), z, -0.7 * 0.55 * Math.cos(0.55 * z + run * 0.55) * 0.7), i);
    }
    F.wave = [0, 0.55, 0.7, -run * 0.55];
    waves(F, p);
    cam(F, [8.2, 2.2, 0.4 - t], [0, 0.95, 0.4 - t], 0.52);
  }
  if (s === 1 || s === 3) {
    const n = s === 1 ? 9 : 3;
    waves(F, p);
    for (let i = 0; i < n; i++) {
      const row = Math.floor(Math.sqrt(i)), col = i - row * row - row;
      rider(trs(col * 1.7, 0, -row * 2.3 + (s === 3 ? 0.6 : 0)), i, {}, i & 1 ? WHITE : YELLOW);
    }
    if (s === 1) cam(F, [lerp(-1.2, 1.2, t / 2), 0.9, 6.0 - t * 0.6], [0, 1.25, -1], 0.62, Math.sin(p * 0.2) * 0.04);
    else cam(F, orbit(-0.75 + t * 0.35, 0.7, 4.3, [0, 1.35, 0]), [0, 1.3, 0], 0.62);
  }
  if (s === 2) {
    waves(F, p);
    for (let i = 0; i < 30; i++) {
      const row = i % 6, col = Math.floor(i / 6), z = mod(row * 2.6 + run * 0.55 * (col & 1 ? 1 : 0.7) + col * 1.1, 15.6) - 7.8;
      rider(trs((col - 2) * 2.3, 0, z), i, {}, col & 1 ? WHITE : YELLOW);
    }
    F.orth = 10.4;
    cam(F, [9, 14, 9], [0, 0.6, 0], 0.6);
    F.far = 6;
    F.reach = 10;
  }
  if (s === 4) {
    waves(F, p);
    const a = grow((r - 75.66) * 16, 1.2), sp = speech(p);
    for (let i = -1; i < 2; i++) rider(trs(i * 1.7, 0, -Math.abs(i) * 1.2), i + 2, i ? {} : { hr: [-0.26, lerp(0.2, 1.05, clamp(a, 0, 1)), 0.1], mouth: sp ? 0.8 : 0.2, wide: 0.4, nod: -0.15, lean: 0 });
    cam(F, [0.3, 1.9, 3.7], [0, 1.75, 0], 0.6);
  }
}
const waveMesh = mesh((() => {
  const p           = [], n           = [], i           = [], N = 90, W = 60;
  for (let a = 0; a <= N; a++) for (const s of [-1, 1]) p.push(s * W * 0.5, 0, (a / N - 0.5) * 60), n.push(0, 1, 0);
  for (let a = 0; a < N; a++) i.push(a * 2, a * 2 + 2, a * 2 + 1, a * 2 + 1, a * 2 + 2, a * 2 + 3);
  return { p, n, i };
})(), false);
function waves(F       , p        ) {
  const run = p * 0.55;
  F.put(waveMesh, trs(0, 0, 0), IVORY, { mode: 7, c2: BLUE, p: 1.6, q: run * 1.6, line: 0 });
}

const flights = [5, 5, 3, 3], RISE = 0.21;
const LOOP                                                     = [];
{
  let X = 0, Z = 0, y = 0;
  const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  flights.forEach((n, f) => {
    for (let s = 0; s < n; s++) {
      LOOP.push({ x: X, z: Z, y, dir: f });
      X += dirs[f][0];
      Z += dirs[f][1];
      y += RISE;
    }
  });
}
const CLIMB       = [PINK, YELLOW, GREEN, RED];

export function climb(F       , p        ) {
  const b = p / 16, k = kick(p), sec = clamp(Math.floor((b - 76) / 2), 0, 3), t = b - 76 - sec * 2;
  const g = CLIMB[sec];
  ground(F, g, { none: true });
  F.portrait = 0.7;
  F.shade = [0.58, 0.55, 0.62];
  const beat = Math.floor(p / 4), u = clamp(mod(p, 4) / 2.6), hop = io(u);
  F.shadow = true;
  if (sec !== 1 && sec !== 3) {
    const N = LOOP.length, H = RISE * N;
    const pos = (s        )                                   => {
      const A = LOOP[mod(s, N)];
      return [A.x, A.y, A.z, A.dir];
    };
    LOOP.forEach((s, i) => F.put(C.mPanel, trs(s.x, s.y - 0.9, s.z, 0, 0, 0, 1, 1.8, 1), i & 1 ? IVORY : WHITE));
    for (let i = 0; i < N; i += 1) {
      const a = pos(i + beat), c = pos(i + beat + 1), wrap = mod(i + beat, N) === N - 1;
      const B    = wrap ? [c[0] + 2, c[1] + H, c[2] + 2] : [c[0], c[1], c[2]];
      const yaw = [Math.PI / 2, 0, -Math.PI / 2, Math.PI][a[3]];
      const m = trs(lerp(a[0], B[0], hop), lerp(a[1], B[1], hop) + jump(u, 1, 0.24), lerp(a[2], B[2], hop), 0, yaw, 0, 0.62, 0.62 * (1 - 0.12 * k), 0.62);
      C.person(F, m, { fl: [0.1, 0.12 * Math.sin(Math.PI * u) * (beat & 1), 0.12 * Math.sin(Math.PI * u)], fr: [-0.1, 0.12 * Math.sin(Math.PI * u) * (1 - (beat & 1)), 0], sq: 0.08 * k, hl: armUp(p, (i + beat) & 1 ? 1 : 0) }, { a: sec === 0 ? RED : g });
    }
    F.orth = 7.6 - t * 0.35;
    const h = H / 2 * 1, d    = [1, h, 1], l = Math.hypot(...d), cx = 1.95, cz = 1.95, cy = 1.55;
    cam(F, [cx + (d[0] / l) * 30, cy + (d[1] / l) * 30, cz + (d[2] / l) * 30], [cx, cy, cz], 0.6, sec === 2 ? 0 : 0);
    F.far = 8;
    F.sun = [-0.35, 0.86, 0.5];
    F.reach = 8;
    F.focus = [2, 1, 2];
  } else {
    const run = p / 4 - u + hop;
    for (let lane = 0; lane < 5; lane++) {
      const dir = lane & 1 ? 1 : 1, z0 = (lane - 2) * 2.2;
      for (let i = -9; i < 10; i++) {
        const xx = i - mod(run, 1), n = i + Math.floor(run);
        F.put(C.mPanel, trs(xx * dir, xx * 0.55 - 6 + lane * -0.6 + 6, z0, 0, 0, 0, 1, 1.1, 2.2), mod(n + lane, 2) ? IVORY : sec === 3 ? PINK : BLUE, { line: 1 });
        if (mod(n + lane * 2, 3) === 0) C.person(F, trs(xx, xx * 0.55 + 0.55 - lane * 0.6 + jump(u, 1, 0.3) - 0.0, z0, 0, Math.PI / 2, 0, 0.95), { fl: [0.1, 0.2 * Math.sin(Math.PI * u) * (beat & 1), 0.2 * (beat & 1)], fr: [-0.1, 0.2 * Math.sin(Math.PI * u) * (1 - (beat & 1)), 0.2 * (1 - (beat & 1))], hl: armUp(p, (lane + beat) & 1 ? 1 : 0), sq: 0.12 * k }, { a: sec === 3 ? YELLOW : RED, suit: C.SUIT });
      }
    }
    F.orth = 5.8 - t * 0.4;
    cam(F, [sec === 3 ? 14 : 9, 16, 20], [0, 0.4, 0], 0.6, sec === 3 ? -0.12 : 0.0);
    F.far = 6;
    F.reach = 9;
    F.sun = [-0.55, 0.75, 0.35];
  }
}

