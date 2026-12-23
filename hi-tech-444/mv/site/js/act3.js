import {                 trs, mul, at, clamp, lerp, smooth, out, inn, io, mod, rnd, span, TAU } from "./math.js";
import { D, idx, age, hit, live, moraOf, level, speech } from "./data.js";
import {                     } from "./gl.js";
import * as C from "./cast.js";
import {           ground, cam, orbit, cut, kick, march, armUp, jump, land, sign, grow, deep } from "./stage.js";
import { holes, ride } from "./act1.js";

const { INK, IVORY, RED, BLUE, YELLOW, PINK, GREEN, GREY, WHITE } = C;
const HUES       = [RED, YELLOW, BLUE, GREEN, PINK, IVORY];

export function loop(F       , p        , x     ) {
  const r = x.raw / 16, k = kick(p), n0 = Math.floor(p / 4), [s, t] = cut(r, [[156, 0], [158, 1], [160, 2], [161.5, 3], [162.95, 4]]                      );
  ground(F, GREEN, { none: true });
  const N = 44, R = 5.4, wd = 2.9, roll = p * 0.055, slot = (TAU * R) / N;
  const on = (a        , z = 0)    => mul(trs(0, 0, z, 0, 0, a), trs(0, -R, 0));
  for (let i = 0; i < N; i++) {
    const a = (i / N) * TAU - roll;
    F.put(C.mPanel, mul(on(a), trs(0, -0.13, 0, 0, 0, 0, slot * 1.04, 0.26, wd)), i & 1 ? IVORY : INK, { line: 1 });
  }
  const n = 11;
  let lead    = [0, 0, 0];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + p * 0.018 + (s === 3 ? 0 : 0), z = i & 1 ? -0.7 : 0.7, m = mul(on(a, z), trs(0, 0, 0, 0, Math.PI / 2, 0, 0.98));
    const j = ride(F, m, p, i, {}, i & 1 ? PINK : YELLOW);
    if (i === 0) lead = j.head ? at(j.head, 0, 0, 0) : lead;
  }
  const m = moraOf(p, 3), om = !!m && m[3] === "omase", mo = m ? 0.55 + 0.3 * Math.sin(Math.PI * clamp((p - m[0]) / Math.max(m[1], 1.3) + 0.1)) : 0, G = live(D.goblin, p);
  C.operator(F, mul(trs(0, -1.25 + 0.12 * k, 0, 0, 0.25 * Math.sin(p * 0.05) + [0, 0.5, 0.75, 0.1, 0][s], (n0 & 1 ? 1 : -1) * 0.07 * k), trs(0, 0, 0, 0, 0, 0, 1.55 * (1 + 0.05 * k), 1.55 * (1 - 0.07 * k), 1.55)), { open: 0.05 + 0.6 * Math.max(mo, G ? 0.4 * Math.abs(Math.sin((p - G[0]) * 0.36)) : 0), gaze: x.gaze || [Math.cos(p * 0.1) * 0.6, Math.sin(p * 0.1) * 0.6], label: "444", legs: true, lift: 0.12 * k, rattle: (n0 & 1 ? 1 : -1) * k, lids: hit(D.snare, p, 1) > 0.6 ? 0.1 : 1 });
  F.reach = 8.5;
  F.sun = [-0.45, 0.55, 0.7];
  F.portrait = 0.62;
  if (s === 0) cam(F, orbit(lerp(-0.75, -0.2, t / 2), 1.4, 15.2, [0, 0, 0]), [0, 0.0, 0], 0.8, lerp(-0.15, 0.05, t / 2));
  if (s === 1) {
    cam(F, [2.6, -3.0, 5.6 - t * 0.5], [-0.6, -3.2, 0], 0.78, 0.12);
    F.portrait = 0.7;
  }
  if (s === 2) cam(F, [9.4 - t * 1.2, 6.8, 9.6], [0, -0.1, 0], 0.76, 0.35 - t * 0.15);
  if (s === 3) {
    cam(F, [lead[0] * 0.55 + 1.2, lead[1] * 0.6 + 0.4, 5.6], [lead[0] * 0.9, lead[1] * 0.86, 0], 0.72, 0.16);
    F.portrait = 0.7;
  }
  if (s === 4) {
    cam(F, [0, 0.4, 15.4 - t * 0.6], [0, 0, 0], 0.8);
    if (om) banner(F, p, x);
    else if (m) {
      const cs = [..."もしもし"];
      cs.forEach((ch, i) => {
        if (i > m[4]) return;
        const a = Math.PI * 0.72 - (i / 3) * Math.PI * 0.44, q = 3.55;
        sign(F, ch, trs(Math.cos(a) * q, Math.sin(a) * q + 0.1, 1.8, 0, 0, a - Math.PI / 2, 1.7 * grow(p - m[0] + (m[4] - i) * 1.4, 1.3)), WHITE, { depth: 0.14 });
      });
    }
  }
}

function banner(F       , p        , x     ) {
  const m = moraOf(p, 3), cs = [..."お待ちくださいませ"];
  if (!m || m[3] !== "omase") return;
  const rows = x.tall ? [cs.slice(0, 3), cs.slice(3, 7), cs.slice(7)] : [cs], z = x.tall ? F.W * 0.23 : F.W * 0.104;
  let q = 0;
  rows.forEach((w, j) => w.forEach((ch, i) => {
    if (q++ <= m[4]) F.label(ch, (i - (w.length - 1) / 2) * z * 1.03, (x.tall ? F.H * 0.12 : 0) - j * z * 1.1, z, WHITE, { k: INK, stroke: 24, rot: Math.sin(q * 2.1) * 0.08 });
  }));
}
const mini = (F       , p        , x     , m   , i        , o        ) => C.operator(F, m, { gaze: x.gaze || [Math.sin(p * 0.3 + i) * 0.6, 0.1], ...o });
export function peak(F       , p        , x     ) {
  const r = x.raw / 16, k = kick(p), n0 = Math.floor(p / 4), [s, t] = cut(r, [[164, 0], [165, 1], [166, 2], [167, 3], [169, 4], [170, 5], [171, 6]]                      );
  const L = idx(D.elise, p), lead = L >= 0 ? D.elise[L] : null, up = (i        ) => ((i + n0) & 1 ? 2.6 : 0.3);
  F.reach = 8;
  if (s === 0 || s === 5) {
    const g = s ? BLUE : RED;
    ground(F, g);
    C.operator(F, trs(0, 0, 0, 0, 0, (n0 & 1 ? 1 : -1) * 0.07 * k, 2), { open: 0.12 + 0.2 * k, gaze: [Math.sin(p * 0.2) * 0.6, 0], label: "444", lift: 0.15 * k, iris: g, accent: g });
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * TAU + p * 0.03;
      C.person(F, trs(Math.sin(a) * 3.6, jump(mod(p, 4), 4, 0.25), Math.cos(a) * 3.6, 0, a), { ...march(p, 0.2, i), hl: armUp(p, (i + n0) & 1 ? 1 : 0.2) }, { a: HUES[(i + 1) % 5] });
    }
    F.snake([0, 2.4, 0], [3.6, 1.2, 2.6], [2, 3, 2], s ? PINK : YELLOW, { r: 0.24, w: 0.085, turns: 86, from: p * 0.14, long: 6.2, gloss: 0.8 });
    cam(F, [0, 3.4, 7.6], [0, 1.7, 0], 0.72);
    F.kal = [s ? 10 : 6, p * 0.022 * (s ? -1 : 1), 1, Math.PI / 2 + p * 0.01];
    F.shift = [0.0, 0.18 + 0.16 * Math.sin(p * 0.09)];
    F.zoom = 0.86 + 0.025 * k;
    banner(F, p, x);
  }
  if (s === 1) {
    ground(F, BLUE);
    F.back.a = BLUE;
    const e = idx(D.stab, p);
    for (let j = 0; j < 7; j++) for (let i = 0; i < 11; i++) {
      const v = (i * 5 + j * 3) % 12, hot = mod(i + j * 2 + e, 5) === 0, z = (j - 3) * 1.62, X = (i - 5) * 1.62, sink = hot ? 0.24 * hit(D.stab, p, 1.4) : 0;
      F.put(C.mKey, trs(X, 0.2 - sink, z, 0, 0, 0, 1.5, 1.4, 1.62), hot ? WHITE : HUES[(i + j) % 5]);
      F.type(C.KEYS[v], trs(X, 0.51 - sink, z, -Math.PI / 2, 0, 0, 1.0), INK);
      if ((i + j) % 2 === 0) C.extra(F, trs(X, 0.5 - sink + jump(mod(p + ((i * 3 + j) % 2) * 2, 4), 4, 0.55), z, 0, n0 * 0.4 + i), { a: hot ? RED : IVORY }, up(i + j));
    }
    cam(F, orbit(0.5 + t * 0.5, 9.5 - t * 1.5, 7.5, [0, 0, 0]), [0, 0.4, 0], 0.66, 0.2);
    F.reach = 10;
  }
  if (s === 2) {
    const N = 12, run = p * 0.42, zc = Math.floor(run);
    F.back.a = PINK;
    F.ground = PINK;
    for (let q = -1; q < 15; q++) {
      const n = q + zc, z = -(q - (run - zc)) * 1.7;
      for (let i = 0; i < N; i++) {
        const a = (i / N) * TAU + z * 0.12 - p * 0.03, R = 3.3, m = mul(trs(0, 0, z, 0, 0, a), trs(0, -R, 0));
        F.put(C.mPanel, mul(m, trs(0, -0.12, 0, 0, 0, 0, ((TAU * R) / N) * 1.04, 0.24, 1.7)), HUES[mod(n + i, 5)], { line: 0.8 });
        if (mod(n * 5 + i * 7, 6) < 2) C.extra(F, mul(m, trs(0, jump(mod(p + n, 4), 4, 0.3), 0)), { a: IVORY }, 2.4);
      }
    }
    C.operator(F, trs(0, -1.6, -11 + t * 7.5, 0, 0, p * 0.03, 1.6), { open: 0.2 + 0.7 * t, label: "444", gaze: [0, 0] });
    F.shadow = false;
    F.sun = [-0.3, 0.6, 0.74];
    cam(F, [0, 0, 1.4], [0, 0, -6], 0.98, p * 0.02);
  }
  if (s === 3) {
    F.back.a = INK;
    F.ground = INK;
    const m = moraOf(p, 1), on = m && m[3] === "omase" ? m[4] : -1, cs = [..."お待ちくださいませ"], mo = m ? Math.sin(Math.PI * clamp((p - m[0]) / Math.max(m[1], 1.6) + 0.1)) : 0;
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) {
      const q = j * 3 + i, X = (i - 1) * 4.05, Y = (1 - j) * 2.42, g = HUES[(q * 2 + (q > 4 ? 1 : 0)) % 5], open = 0.06 + (on < 0 ? 0.25 * land(mod(p + q, 8), 2) : on === q ? 0.3 + 0.45 * mo : 0.16);
      F.put(C.mPanel, trs(X, Y, -1.6, 0, 0, 0, 3.86, 2.24, 0.2), g, { mode: 4, c2: deep(g) });
      mini(F, p, x, trs(X, Y - 0.94, -0.45, 0.05, (i - 1) * -0.16, (n0 + q) & 1 ? 0.06 * k : -0.06 * k, 0.94), q, { open, label: on >= q ? cs[q] : "444", accent: on === q ? WHITE : g, iris: g, lift: 0.1 * k, spin: (q & 1 ? 1 : -1) * 0.8 * hit(D.snare, p, 1.6), wheel: IVORY });
      if (on >= q) F.type(cs[q], trs(X - 1.3, Y + 0.5, 0.1, 0, 0, 0.1, 0.9 * grow(p - (m ? m[0] : 0) + (on - q) * 2, 1.2)), WHITE, { k: INK });
    }
    cam(F, [0, 0, 11.6 - t * 0.35 - 0.12 * k], [0, 0, 0], 0.62);
    F.reach = 7;
    F.sun = [-0.4, 0.55, 0.75];
    F.portrait = 0.98;
  }
  if (s === 4) {
    ground(F, YELLOW);
    const c = 7;
    for (let q = 0; q < c; q++) {
      const a = q * 0.9 + p * 0.03, sw = lead ? (lead[2] - 74) * 0.03 : 0;
      F.snake([0, 2.2 + sw, 0], [4.4 - q * 0.2, 1.7, 3.2], [1 + (q % 3), 2, 1 + (q % 2)], HUES[[0, 2, 4, 3, 5, 0, 2][q]], { r: 0.2, w: 0.075, turns: 64, from: a, long: 3.6, amp: 0.1, freq: 30, phase: p + q });
    }
    for (let i = 0; i < 9; i++) C.person(F, trs((i - 4) * 0.95, jump(mod(p + (i & 1) * 2, 4), 4, 0.35), 1.6), { ...march(p, 0.2, i), hl: armUp(p, 1), mouth: land(age(D.elise, p), 1) }, { a: HUES[(i + 2) % 5] });
    F.sun = [-0.25, 0.55, 0.8];
    cam(F, orbit(-0.3 + t * 0.6, 0.9, 7.6, [0, 1.8, 0]), [0, 1.9, 0], 0.68);
  }
  if (s === 6) {
    ground(F, PINK);
    for (let c = 0; c < 9; c++) {
      const m = 8 + c * 9, e = idx(D.elise, p);
      for (let i = 0; i < m; i++) {
        const a = (i / m) * TAU + (c & 1 ? 1 : -1) * p * 0.05, R = 1.5 + c * 1.12;
        C.extra(F, trs(Math.sin(a) * R, jump(mod(p + c * 0.5, 4), 4, 0.3), Math.cos(a) * R, 0, a), { a: HUES[mod(c - e, 5)], suit: c % 3 === 1 ? IVORY : C.SUIT }, up(i));
      }
    }
    C.operator(F, trs(0, 0, 0, 0, p * 0.12, 0, 0.9), { open: 0.2, label: "444" });
    F.sun = [-0.5, 0.62, 0.45];
    cam(F, [0, lerp(8, 19, io(t)), 4.2], [0, 0.3, 0.2], 0.7, 0.5 - t * 0.6);
    F.reach = 13;
  }
}

export function last(F       , p        , x     ) {
  const r = x.raw / 16, k = kick(p, 0.7);
  if (r < 174) {
    const inv = r >= 173, g = inv ? IVORY : INK, c = inv ? INK : IVORY;
    F.back.a = g;
    F.ground = g;
    const sp = speech(p), a0 = inv ? 173 * 16 : 172 * 16, cs = [..."四百四十四人"], need = [0, 2, 4, 6, 8, 9], mora = sp && sp.from >= a0 - 1 ? sp.mora : 0;
    const w = x.tall ? 2 : 6, h = Math.ceil(6 / w), z = x.tall ? 2.9 : 2.28;
    cs.forEach((ch, i) => {
      if (mora <= need[i]) return;
      const X = ((i % w) - (w - 1) / 2) * z, Y = ((h - 1) / 2 - Math.floor(i / w)) * z * 1.04;
      F.type(ch, trs(X, Y + 0.06 * k * (i & 1 ? 1 : -1), 0, 0, 0, 0, z * 0.98), i === 5 ? RED : c);
    });
    for (let i = 0; i < 3; i++) {
      const hot = mod(idx(D.dial, p), 3) === i ? hit(D.dial, p, 1) : 0;
      F.put(C.mFour, trs((i - 1) * 2.2 * (x.tall ? 0.8 : 1), x.tall ? -6.4 : -3.35 + 0.15 * hot, 0.2, 0, 0, 0, 1.15, 1.15, 1), hot > 0.4 ? RED : c, { k: 2, c2: inv ? INK : INK });
      F.put(C.mFour, trs((i - 1) * 2.2 * (x.tall ? 0.8 : 1), x.tall ? 5.4 : 2.25 + 0.15 * hot, 0.2, 0, 0, 0, 1.15, 1.15, 1), hot > 0.4 ? RED : c);
    }
    F.sun = [-0.4, 0.5, 0.77];
    cam(F, [0, 0, 12.9 - mod(r, 1) * 0.5], [0, 0, 0], 0.62);
    F.portrait = x.tall ? Math.max(0.5, (1.1 * F.W) / F.H) : 0.94;
    return;
  }
  ground(F, RED);
  const e = idx(D.dial, p) - idx(D.dial, 174 * 16 - 0.01), W = 6;
  let n = 0;
  for (let row = 0; n < e && row < 9; row++) for (let i = 0; i < W - row && n < e; i++, n++) {
    const q = D.dial[idx(D.dial, 174 * 16 - 0.01) + 1 + n], a = q ? p - q[0] : 9, y = row * 0.98 + (a < 0.9 ? 3 * (1 - a / 0.9) : 0);
    F.put(C.mFour, trs((i - (W - 1 - row) / 2) * 1.12, y + (r > 175 ? row * 0.12 * k : 0), 0, 0, 0, a > 0.9 ? 0.05 * Math.sin(n) * land(a - 0.9, 1) : 0, 1.0, 1.0 - 0.1 * land(Math.abs(a - 0.9), 0.5), 1.4), [IVORY, YELLOW, INK][(n + row) % 3], { k: 0 });
  }
  for (const s of [1, -1]) for (let i = 0; i < 5; i++) C.person(F, trs(s * (4.7 + i * 0.5), jump(mod(p, 2), 2, 0.14), 1.2 - i * 0.8, 0, -s * 0.7), { ...march(p, 0.2, i), hl: armUp(p, 1), mouth: 1, wide: 0.5 }, { a: YELLOW });
  const u = (r - 174) / 1.9;
  cam(F, [lerp(-3.0, 2.0, u), 1.2 + u * 1.4, lerp(9.0, 11.5, u)], [0, lerp(1.4, 2.7, u), 0], 0.64, -0.05 + 0.1 * u);
  F.reach = 8;
  F.portrait = 0.8;
}

const order = Array.from({ length: 444 }, (_, i) => i).sort((a, b) => {
  const d = (i        ) => (i === 11 * 37 + 18 ? 1e3 : -Math.hypot((i % 37) - 18, (Math.floor(i / 37) - 11) * 1.6) + rnd(i, 9) * 7);
  return d(a) - d(b);
});
const gone           = [];
order.forEach((i, k) => (gone[i] = k));
const left = (b        ) => clamp(444 * (1 - span(b, 177, 182.5) ** 1.15 * 0.955) - span(b, 182.5, 186.2) * 19.5, 1, 444);
const leaveAt           = [];
{
  let k = 0;
  for (let b = 176; b < 187 && k < 443; b += 0.004) while (k < 443 && 444 - k > left(b)) leaveAt[k++] = b * 16;
  while (k < 443) leaveAt[k++] = 186.2 * 16;
}

export function outro(F       , p        , x     ) {
  const b = p / 16, k = kick(p), n0 = Math.floor(p / 4), [s, t] = cut(b, [[176, 0], [179, 1], [181, 2], [183.4, 3], [186, 4]]                      );
  ground(F, YELLOW);
  let n = 0;
  const m = moraOf(p, 2), shout = !!m && m[3] === "moshi", bye = speech(p);
  for (let i = 0; i < 444; i++) {
    const g = gone[i], a = g < 443 ? p - leaveAt[g] : -1;
    if (a > 5) continue;
    if (a < 0) n++;
    const row = Math.floor(i / 37), col = i % 37, fall = a > 2 ? -((a - 2) ** 2) * 0.24 : 0, y = a < 0 ? jump(mod(p + ((col + row) & 1) * 2, 4), 4, b < 183 ? 0.09 : 0) : jump(a, 2, 0.2) + fall;
    const X = (col - 18) * 0.84, z = (row - 11) * 1.05 + 1.2, near = row > 9 && Math.abs(col - 18) < 4;
    if (s >= 2 && near) {
      const last1 = g === 443;
      C.person(F, trs(X, y, z), { ...march(p, last1 && b > 186 ? 0 : 0.14, i), call: a < 0, mouth: shout ? 0.8 : 0, wide: shout ? 0.35 : 0, turn: b > 184 && b < 186 && !bye ? Math.sin(p * 0.4 + i) * 0.7 : 0 }, { a: RED });
    } else C.extra(F, trs(X, y, z), { a: RED }, (col + n0) & 1 && a < 0 ? 2.4 : 0.3, row > 3);
  }
  if (s === 0) cam(F, [lerp(-3, 1.5, t / 3), 6.4, 9.8 + t * 0.4], [0, 0.6, -3.6], 0.72);
  if (s === 1) cam(F, [lerp(5, 2.5, t / 2), 1.4, 5.4], [lerp(1, 0, t / 2), 1.1, -3], 0.72, 0.04);
  if (s === 2) cam(F, [0, lerp(13, 11, t / 2.4), lerp(5, 7, t / 2.4)], [0, 0, -2.6], 0.72, lerp(0.2, 0, t / 2.4));
  if (s === 3) cam(F, [0, lerp(3.4, 2.0, t / 2.6), lerp(10.0, 7.4, t / 2.6)], [0, 0.95, 0], 0.62);
  if (s === 4) cam(F, [0, 1.35, lerp(7.4, 7.0, t / 2)], [0, 0.98, 1.2], 0.52);
  F.reach = s < 3 ? 14 : 7;
  F.focus = s < 3 ? [0, 0, -3] : F.to;
  F.portrait = 0.62;
  if (shout && m) [..."もしもし"].forEach((ch, i) => i <= m[4] && sign(F, ch, trs((i - 1.5) * (x.tall ? 1.25 : 1.7), 3.0 + (i & 1) * 0.2, -0.6, 0, 0, (1.5 - i) * 0.08, (x.tall ? 1.2 : 1.6) * grow(p - m[0] + (m[4] - i) * 2, 1.4)), WHITE, { depth: 0.16 }));
  if (b < 183.4 && b > 176.4) F.label(`${n}人`, 0, F.H * 0.33, Math.min(F.H * 0.17, F.W * 0.232) * (1 + 0.03 * k), IVORY, { k: INK, stroke: 22 });
  if (b > 184 && b < 186 && !shout) F.label(`${n}人`, 0, F.H * 0.33, Math.min(F.H * 0.13, F.W * 0.27), IVORY, { k: INK, stroke: 22 });
  if (b >= 186) holes(F, lerp(6, 2.05, out((b - 186) / 0.3)));
}

export function hangup(F       , p        , x     ) {
  const b = p / 16, tone = b < 191.2 && level("mix", x.raw) > 0.28, rings = b > 191.95 && b < 193.22, rev = smooth((b - 193.78) / 0.12);
  const g = b < 193.76 ? GREY : RED;
  ground(F, g);
  const down = smooth((b - 190.95) / 0.5), sh = rings ? Math.sin(p * 13) * 0.5 : 0, pick = smooth((b - 193.05) / 0.25), look = smooth((b - 192.1) / 0.25);
  if (b < 193.76) {
    F.sun = [-0.6, 0.5, 0.5];
    const j = C.person(F, trs(0, 0, 0, 0, lerp(0, 0.9, look)), { nod: lerp(0.1, 0.45, Math.max(down, look)), call: down < 0.02, hr: [lerp(-0.14, -0.27, down), lerp(0.62, -0.03, down), lerp(0.22, 0.05, down)], hl: pick > 0 ? [lerp(0.27, 0.2, pick), lerp(-0.03, 0.12, pick), lerp(0.05, 0.5, pick)] : undefined, lean: 0.35 * pick, blink: mod(p, 23) < 1 ? 1 : 0 }, { a: RED });
    if (down >= 0.02) F.put(C.mSet, trs(j.hr[0], j.hr[1] - 0.06, j.hr[2], 0, 0.4, -1.4 + down * 0.2, 0.235), RED, { gloss: 0.6 });
    if (b > 191.6) {
      const y = 4.2 * (1 - out(span(b, 191.6, 191.9), 1));
      F.put(C.mPanel, trs(1.35, 0.33, 0.5, 0, 0, 0, 0.72, 0.66, 0.72), IVORY);
      C.operator(F, trs(1.35 + sh * 0.02, 0.66 + Math.max(0, y), 0.5, 0, -0.35, sh * 0.06, 0.42), { lids: rings ? 1 : 0.03, gaze: [-0.4, 0.3], label: "444", lift: rings ? 0.4 + 0.15 * Math.abs(Math.sin(p * 6)) : pick * 0.8, rattle: rings ? Math.sin(p * 13) * 2 : 0 });
    }
    if (tone) sign(F, "ツー", trs(-0.68, 1.74, 0.1, 0, 0, 0.16, 0.33), WHITE, { depth: 0.07 });
    if (rings) for (let i = 0; i < 4; i++) sign(F, i ? "リ" : "ジ", trs(0.72 + i * 0.42, 2.12 + 0.12 * (i & 1) + sh * 0.05, 0.4, 0, 0, Math.sin(i * 2.3) * 0.2, 0.46), WHITE, { depth: 0.05 });
    b < 191.6 ? cam(F, [0, 1.35, lerp(5.6, 4.6, span(b, 188, 191.5))], [0, 1.0, 0], 0.52) : cam(F, [0.5, 1.5, 5.5], [0.55, 1.2, 0], 0.54);
    if (b < 191) holes(F, 2.05);
    else holes(F, lerp(2.05, 6.2, inn(span(b, 191, 191.55), 2)));
  } else {
    const zoom = io(span(b, 194.6, 195.4));
    C.person(F, trs(0, 0, 0, 0, lerp(-2.4, 0, rev)), { mouth: 0, look: x.gaze || [0, 0], sq: 0.02 }, { a: RED, dial: true, handset: INK, label: "444" });
    cam(F, [0, 1.52, lerp(2.5, 1.55, zoom)], [0, 1.52, 0], 0.56);
    F.sun = [-0.45, 0.7, 0.55];
  }
  F.reach = 4;
  F.portrait = 0.6;
}
