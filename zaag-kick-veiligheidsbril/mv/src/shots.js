import * as T from "three";
import { C, CAPH, G, TAU, U, back, blend, box, clamp, col, def, in2, lit, mix, out3, pieces, put, rnd, shape, slab, smooth, wall, width, word } from "./kit.js";
import { LEG, LONG, SIGNS, bendBlade, chainsaw, cup, gog, handsaw, longsaw, man, plate, screws, setHill, sign } from "./cast.js";
import { BAR, BEAT, D, K, STROKES, age, beatKicks, count, handStroke, hits, inNote, last, lastIdx, noteAt, phase, rate, recent, stroke } from "./time.js";

const FL = -3.7, Z = 23.2;
export const env = { light: null, fx: null };
export const lights = (sun, hemi, tint = "#ffffff", x = -7, y = 10) => (env.light = { sun, hemi, tint, x, y });
const glare = (x, y, r, k) => U.glare.value.set(x, y, r, k);
const floor = (c, y = FL, kind = "enamel") => box(kind, 0, y - 6, 0, 400, 12, 6, c, [0, 0, 0, 0]);
const at = (x, y, z, fn) => G.at(() => (G.tr(x, y, z), fn()));
const e14 = (t, k = 14) => Math.exp(-age(t) * k);

const chips = (x, y, z, t0, t, seed, n, dx, dy, spread = 1, c = C.wood) => {
  const a = t - t0;
  if (a < 0 || a > 0.75) return;
  for (let i = 0; i < n; i++) {
    const r1 = rnd(seed, i), r2 = rnd(seed + 0.5, i), r3 = rnd(seed + 0.25, i), v = 5 + 11 * r1;
    const vx = dx * v + (r2 - 0.5) * 7 * spread, vy = dy * v + (r3 - 0.3) * 7 * spread, s = (0.07 + 0.13 * r3) * (1 - a / 0.75);
    box("enamel", x + vx * a, y + vy * a - 17 * a * a, z + (r1 - 0.2) * 5 * a, s * 1.7, s, s, blend(c, "#fff3d6", r2 * 0.7), null, (r2 * 30 - 15) * a + r1 * 6);
  }
};
const NOTICE = { blue: [C.blue, C.white], yellow: [C.yellow, C.black], green: [C.green, C.white], white: [C.white, C.black], red: [C.red, C.white] };
const notice = (t, t0, dur, nl, jp, { x = 0, y = 2.6, z = 1.2, tone = "blue", s = 1 } = {}) => {
  const a = t - t0;
  if (a < -0.05 || a > dur + 0.3) return;
  const [bg, fg] = NOTICE[tone], w = Math.max(width(nl) * 1.05, width(jp) * 0.62) + 0.9;
  const low = y < 0 ? -1 : 1;
  at(x, y + low * ((1 - back(a / 0.28)) * 7 + in2((a - dur) / 0.3) * 8), z, () => {
    G.sc(s);
    G.rz(0.05 * Math.exp(-a * 5) * Math.sin(a * 22));
    for (const k of [-1, 1]) box("steel", k * w * 0.36, low * 5.6, 0, 0.07, 9, 0.07, C.steel);
    plate(+w.toFixed(2), 2.2, bg);
    at(0, 0, 0, () => screws(w - 0.4, 1.8));
    at(0, 0.16, 0.12, () => word(nl, 1.05, fg));
    at(0, -0.72, 0.12, () => word(jp, 0.62, fg));
  });
};
const hangSign = (kind, x, y, z, s, cut, rz = 0) => at(x, y, z, () => (G.rz(rz), G.sc(s), sign(kind, cut)));
const tone4 = [C.blue, C.yellow, C.red, C.green];
const inkOn = (c) => (c === C.yellow || c === C.white ? C.black : C.white);

const factory = (x0, y, s, day, t, notes) => {
  const wallc = day ? "#b7432f" : "#071a38", roof = day ? "#7c2c20" : "#05132b", n = notes && noteAt(D.singing, t);
  for (let i = -5; i < 9; i++)
    at(x0 + i * 4.2 * s, y, -1.05, () => {
      G.sc(s);
      box("enamel", 0, -2, 0, 4.2, 6, 0.2, wallc);
      put("shed", roof);
      const on = notes && n && (n[2] + i + 40) % 3 === 0 && t - n[0] < n[1] + 0.2;
      lit(on ? 1.1 : day ? 0 : 0.12, () => put("shedGlass", on ? "#ffd46b" : day ? "#bfe0ee" : "#21477c"));
    });
};
def("shed", "enamel", slab(shape([[-2.1, 1], [2.1, 1], [2.1, 3.1]]), 0.2, 0), 16);
def("shedGlass", "enamel", slab(shape([[1.72, 1.15], [2, 1.15], [2, 2.72], [1.72, 2.58]]), 0.04, 0, 0.2), 16);
def("tooth", "steel", slab(shape([[0, 0], [1, 0], [0.86, 1]]), 0.6, 0.0), 260);
def("sunDisc", "sheet", slab(new T.Shape().absarc(0, 0, 1, 0, TAU), 0.12, 0.01, 0, 72), 4);

const sawer = (o, p, c, tool = handsaw) =>
  at(o.x, o.y, o.z || 0, () => {
    const s = o.s || 1, l = -0.32 - 0.1 * p, hy = LEG + 0.12 - 0.05 * Math.abs(p);
    G.sc(o.flip ? -s : s, s, s);
    man({ y: hy, lean: l, near: [1.75 + 0.75 * p, 3.35 - 0.22 * p], far: [1.25 + 0.7 * p, 3.0 - 0.22 * p], fl: [-1.25, 0.27], fr: [0.75, 0.27], c, gogs: c === C.green ? C.white : C.yellow, glass: C.black, hold: tool && (() => (G.rz(-0.28), tool())) });
  });

const colsH = (q, t) => {
  const ks = beatKicks(q), n = Math.max(1, ks.length);
  return ks.reduce((a, k) => a + (t >= k.t ? back((t - k.t) / Math.min(0.1, (BEAT / n) * 0.95)) : 0), 0);
};
export const stairs = (t, q, { q0, two, day, bg = C.blue, wide = 1, tilt = 0 }) => {
  const w = 2.05, j = Math.floor(q + 0.001), f = q - j, unit = (n) => Math.min(0.98, 5.2 / n), X = (i) => (i - q0) * w;
  lights(2.1, 0.62);
  if (day) {
    wall(C.sky);
    const cx = X(q);
    at(cx + 5, 2.6, -1.18, () => (G.sc(2.5, 2.5, 0.6), put("sunDisc", C.yellow)));
    factory(cx - ((cx * 0.45) % 4.2) + 1, FL + 1.4, 1, true, t);
  } else wall(bg);
  floor(day ? "#5d6166" : C.white);
  for (let i = j - 11; i <= j + 8; i++) {
    const past = i < q0, n = past ? [1, 2, 3, 4][((i % 4) + 4) % 4] : count(i), H = past ? n : i > j ? 0 : colsH(i, t), u = unit(n || 1);
    if (H > 0.01)
      for (let k = 0; k < Math.max(1, n); k++) {
        const y = FL + (H - k - 0.5) * u;
        if (y < FL - u) continue;
        box("wood", X(i), y, 0, w * 0.93, u * 0.94, 1.7, C.wood, [i * 3.1, k * 0.4, 0, rnd(i, k) * 3]);
        if (y > FL)
          at(X(i), y - u * 0.32, 0.86, () => word(String(n - k), u * 0.92, C.black));
      }
  }
  const one = (lag, c, flip) => {
    const jj = j - lag, n = Math.max(1, jj < q0 ? 1 : count(jj)), h = (jj < q0 ? [1, 2, 3, 4][((jj % 4) + 4) % 4] : colsH(jj, t)) * unit(n), g = smooth(f, 0.62, 1), nx = jj < q0 ? 0 : 0;
    const y = lag ? mix(h, (jj + 1 < q0 ? 1 : count(jj + 1)) * unit(count(jj + 1) || 1), g) + Math.sin(g * Math.PI) * 1.1 : h * (1 - in2((f - 0.7) / 0.3)) + Math.sin(g * Math.PI) * 0.9 + nx;
    const sq = 0.55 * Math.exp(-age(t) * 11) * (g > 0 ? 1 - g : 1), kick = lag ? 0 : g;
    at(X(jj + g), FL + y, 0, () => {
      G.sc(0.6);
      man({ y: LEG + 0.2 - sq * 1.1, lean: -0.12 - 0.15 * kick, near: [1.4 + 0.3 * sq, 6.1 - sq * 2.4], far: [-1.2, 5.7 - sq * 2], fl: [-0.55 - 0.9 * kick, 0.27 + 0.8 * kick], fr: [0.55 + 1.0 * kick, 0.27 + 0.5 * kick], c, gogs: flip ? null : C.yellow, hold: () => (G.rz(0.9 - sq * 1.4), handsaw(flip ? C.red : C.yellow)) });
    });
  };
  one(0, C.white);
  if (two) one(1, C.green, true);
  const k = last(t);
  if (k && k.q === j) chips(X(j), FL + 0.2, 1, k.t, t, k.i, 12, 0, 0.5, 1.6);
  return { x: X(q) + 1.2, y: 0.9, z: Z * wide, tx: X(q) + 1.2, ty: 0.55, roll: tilt };
};

const ANG = [0.42, -0.5, 1.25, 0.12, -0.95, 0.75, -0.2, 1.05];
const NL = ["", "ÉÉN", "TWEE", "DRIE", "VIER", "VIJF", "ZES", "ZEVEN", "ACHT"];
export const digits = (t, q, { words, tones = tone4, blade = "disc16" }) => {
  const j = Math.floor(q + 0.001), f = q - j, ks = beatKicks(j), n = Math.max(1, ks.length), bg = tones[(j + (j >> 2)) % tones.length], ink = inkOn(bg);
  const s = words ? NL[n] : String(n), size = words ? Math.min(n === 1 ? 9.8 : 12, 14.6 / width(s)) : 12.4, ang = ANG[(j * 3 + n) % 8] * (words ? 0.7 : 1), h = CAPH * size, mid = (h / 2) * Math.sin(ang), gap = (words ? 9 : 7.4) / (n + 0.6);
  lights(2.1, 0.62);
  wall(bg);
  const got = hits(t, j), kerf = ks.map((_, k) => mid + (k - (n - 1) / 2) * gap);
  at(0, -h / 2 + (words && n === 1 ? -0.8 : 0.05), -0.9 + 0.1 * f, () => {
    pieces(kerf, (i, lo, hi) => {
      let o = 0, sl = 0;
      ks.forEach((k, m) => {
        const u = m < got.length ? out3((t - k.t) / 0.09) : 0;
        o += (i > m ? 1 : -1) * 0.16 * u;
        sl += (i > m ? 1 : -1) * 0.24 * u * (m % 2 ? -1 : 1);
      });
      at(Math.cos(ang) * o - Math.sin(ang) * sl, Math.sin(ang) * o + Math.cos(ang) * sl, 0.25 * (i % 2) * Math.min(1, got.length), () => word(s, size, ink, { cut: [ang, lo, hi], sp: words ? 0.01 : 0 }));
    });
  });
  got.forEach((k, m) => {
    const a = t - k.t, L = 0.17, u = a / L, dir = m % 2 ? -1 : 1, off = kerf[m] - mid, p = mix(-13, 13, u) * dir;
    const px = Math.cos(ang) * off - Math.sin(ang) * p, py = Math.sin(ang) * off + Math.cos(ang) * p;
    if (u < 1.15) at(px, py, 0.8, () => (G.rz(ang), G.ry(0.9), G.rz(-a * 60 * dir), G.sc(2.5), put(blade, C.steel)));
    chips(Math.cos(ang) * off, Math.sin(ang) * off, 0.6, k.t + 0.03, t, k.i, 16, -Math.sin(ang) * dir, Math.cos(ang) * dir, 2.2, ink);
  });
  return { x: 0, y: 0, z: Z - 0.9 * f, tx: 0, ty: 0, roll: (j % 2 ? 1 : -1) * 0.02, need: words ? 15.8 : undefined };
};

const TONES2 = { let: C.blue, nosaw: C.yellow, bril: C.yellow, bolt: C.red, stop: C.blue, oor: C.yellow, blade: C.green, nocup: C.blue };
export const signs = (t, q, { q0, bg = C.green, s = 1.75, seed = 0 }) => {
  const sp = 4.6, j0 = Math.floor(q + 0.001), X = (j) => (j - q0) * sp;
  lights(2.1, 0.62);
  wall(bg);
  box("steel", 0, 3.95, -0.6, 900, 0.14, 0.14, C.steel);
  for (let j = j0 - 3; j <= j0 + 3; j++) {
    const ks = j >= q0 ? beatKicks(j) : [], n = ks.length, kind = SIGNS[(j * 5 + seed) % SIGNS.length], ang = ANG[(j * 3 + seed) % 8], got = hits(t, j).length && j >= q0 ? hits(t, j) : [];
    const x = X(j), end = ks.length ? ks[n - 1].t : 1e9, sw = 0.1 * Math.sin(t * 9 + j) * Math.exp(-Math.max(0, t - (j - 1) * BEAT) * 2);
    for (const k of [-0.45, 0.45]) box("steel", x + k, 2.8, -0.62, 0.05, 2.4, 0.05, C.steel);
    if (!got.length) {
      hangSign(kind, x, 0.2, -0.5, s, undefined, sw * 0.3);
      continue;
    }
    const kerf = ks.map((_, k) => (k - (n - 1) / 2) * (1.7 / (n + 0.4)));
    pieces(kerf, (i, lo, hi) => {
      let o = 0;
      ks.forEach((k, m) => (o += (i > m ? 1 : -1) * 0.13 * (m < got.length ? out3((t - k.t) / 0.08) : 0)));
      const drop = Math.max(0, t - end - 0.05 - 0.04 * i), dir = i - n / 2;
      hangSign(kind, x + Math.cos(ang) * o * s + dir * 3 * drop, 0.2 + Math.sin(ang) * o * s - 24 * drop * drop, -0.5 + 5 * drop, s, [ang, lo, hi], dir * 3.2 * drop * (rnd(j, i) > 0.5 ? 1 : -1));
    });
    got.forEach((k, m) => {
      const a = t - k.t, u = a / 0.17, dir = (j + m) % 2 ? -1 : 1, p = mix(-9, 9, u) * dir, off = kerf[m] * s;
      if (u < 1.15) at(x + Math.cos(ang) * off - Math.sin(ang) * p, 0.2 + Math.sin(ang) * off + Math.cos(ang) * p, 0.5, () => (G.rz(ang), G.ry(0.9), G.rz(-a * 60 * dir), G.sc(1.7), put("disc16", C.steel)));
      chips(x, 0.2, 0.4, k.t + 0.03, t, k.i, 12, -Math.sin(ang) * dir, Math.cos(ang) * dir, 1.6, C.white);
    });
  }
  const x = X(j0 + smooth(q - j0, 0.35, 1));
  return { x: x + 0.9, y: 0, z: Z * 0.86, tx: x + 0.5, ty: 0, roll: -0.03 };
};

const runPose = (ph, c, panic, gogs) => ({
  lean: -0.28, y: LEG - 0.05 + 0.25 * Math.abs(Math.cos(ph)), fl: [Math.cos(ph + Math.PI) * 1.5, 0.3 + Math.max(0, Math.sin(ph + Math.PI)) * 1.3], fr: [Math.cos(ph) * 1.5, 0.3 + Math.max(0, Math.sin(ph)) * 1.3],
  near: panic ? [1.1 + 0.4 * Math.sin(ph * 2), 6.4] : [0.6 - Math.cos(ph) * 1.5, 3.7 + 0.5 * Math.abs(Math.cos(ph))], far: panic ? [-0.4 - 0.4 * Math.sin(ph * 2 + 1), 6.5] : [0.6 + Math.cos(ph) * 1.5, 3.7], elbow: panic ? -1 : 1, elbow2: 1, c, gogs, look: panic && Math.sin(ph * 0.5) > 0.2 ? -1 : 1,
});
const kphase = (t) => {
  const i = lastIdx(t);
  if (i < 0) return 0;
  const n = Math.min(0.42, (K[i + 1]?.t ?? K[i].t + 0.3) - K[i].t);
  return (i + clamp((t - K[i].t) / n)) * Math.PI;
};
export const run = (t, q, { q0, bg = C.green, both, stop = 1e9 }) => {
  const V = 2.7, X = (b) => (Math.min(b, stop) - q0) * V, qx = X(q), top = -1.3, D0 = 2.5;
  lights(2.1, 0.62);
  wall(bg);
  for (let i = Math.floor(qx / 9) - 1; i < qx / 9 + 3; i++) {
    hangSign(SIGNS[(i + 24) % 8], i * 9 - 1, 2.7, -1.15, 1.15);
    box("steel", i * 9 - 1, -2, -1.15, 0.16, 7, 0.1, C.steel);
  }
  const i0 = lastIdx(t), end = X(stop);
  let from = X(Math.max(q0, (K[Math.max(0, i0)].t / BEAT)));
  if (i0 < 0 || K[i0].q < q0) from = X(q0);
  const right = Math.min(from + 24, end);
  if (right > from) box("wood", (from + right) / 2, top - 0.75, 0, right - from, 1.5, 1.6, C.wood, [((from + right) / 2) % 97, 0, 0, 0.4]);
  for (let i = i0; i > i0 - 14 && i > 0; i--) {
    const b = K[i].t / BEAT, a = K[i - 1].t / BEAT;
    if (b < q0 + 0.01) break;
    const x0 = X(Math.max(a, q0)), x1 = X(b), d = t - K[i].t;
    if (d > 0.9 || x1 - x0 < 0.05) continue;
    box("wood", (x0 + x1) / 2 - 1.2 * d, top - 0.75 + 1.6 * d - 21 * d * d, 2.5 * d, x1 - x0 - 0.07, 1.5, 1.6, C.wood, [((x0 + x1) / 2) % 97, 0, 0, 0.4], (rnd(i, 2) - 0.6) * 7 * d);
    chips(x1, top - 0.4, 0.9, K[i].t, t, i, 9, -0.7, 0.5, 1.3);
  }
  const gone = Math.max(0, q - stop) * BEAT;
  at(qx - 0.1 + gone * 1.5, top + 0.55 - 26 * in2(gone / 1), -0.1, () => (G.rz(-t * 17), G.sc(D0), put("disc16", C.steel)));
  const still = q > stop, ph = still ? kphase(stop * BEAT) + Math.min(gone * 24, 14) : kphase(t);
  const fall = Math.max(0, t - (stop + 2) * BEAT);
  at(qx + 5.1, top - 26 * fall * fall, 0.1, () => {
    G.sc(0.74);
    if (still && gone > 0.42) man({ c: C.green, gogs: null, front: true, near: [1.5, 5 - fall * 0], far: [-1.5, 5], fl: [-0.4, 0.27], fr: [0.4, 0.27], elbow: 1, elbow2: -1 });
    else man(runPose(ph, C.green, true, null));
  });
  if (both) at(qx - 3.4, top - 1.2, 0.5, () => (G.sc(0.74), man({ ...runPose(ph + 1.5, C.white, false, C.yellow), near: [2.3, 3.4], far: [1.6, 3.2], hold: () => (G.rz(-0.1), chainsaw(t * 40)) })));
  return { x: qx + 2.2, y: 0.4, z: Z * 0.92, tx: qx + 2.4, ty: 0.1, roll: 0.035 };
};
export const cliff = (t, q, o) => {
  const c = run(t, q, { ...o, stop: o.stop }), a = t - (o.stop + 2) * BEAT;
  if (a > 0) at(c.x, -2.9, -1, () => (G.sc(1 + 0.05 * a), word("ZAAG!", 6.1, C.white)));
  return c;
};

export const ride = (t, q, { q0, bg = C.yellow, two, day }) => {
  const R = 13, lurch = K.filter((k) => k.q >= q0 && k.t <= t).reduce((a, k) => a + 0.2 * out3((t - k.t) / 0.22), 0), th = lurch + q * 0.1, cy = -R - 1.7, x = 0;
  lights(2.1, 0.62);
  if (day) (wall(C.sky), factory(-q * 1.1 % 4.2, -3.2, 1, true, t));
  else wall(bg);
  at(0, cy, -0.6, () => (G.rz(th), G.sc(R, R, 9), put("disc24", C.steel)));
  const ph = th * 26, who = [[0, C.white]];
  if (two) who.push([-3.6, C.green]);
  for (const [ox, c] of who) {
    const a = -ox / R, bump = 0.35 * Math.abs(Math.sin(th * 12 + ox)) + 0.5 * e14(t, 9);
    at(Math.sin(-a) * (R - 0.6), cy + Math.cos(a) * (R - 0.85) + bump, 0.1, () => {
      G.sc(0.78);
      G.rz(a + 0.05 * Math.sin(t * 9 + ox));
      man({ ...runPose(ph + ox, c, false, c === C.white ? C.yellow : null), lean: 0.05, near: [1.9, 4.9 + 0.5 * Math.sin(t * 13)], far: [-1.9, 4.9 - 0.5 * Math.sin(t * 13)], elbow: 1, elbow2: -1 });
    });
  }
  const k = last(t);
  if (k) chips(6, cy + Math.sqrt(R * R - 36), 0.5, k.t, t, k.i, 10, 0.5, 0.8, 1, "#fff0b8");
  return { x, y: 0.7, z: Z * 0.9, tx: 0, ty: 0.4, roll: 0.05 * Math.sin(q * 0.4) };
};

export const macro = (t, q, { q0, len = 8, bg = C.blue }) => {
  lights(2.1, 0.62);
  wall(bg);
  let p = 0;
  const ks = K.filter((k) => k.q >= q0 && k.q < q0 + len);
  ks.forEach((k) => (p += t >= k.t ? out3((t - k.t) / 0.16) / ks.length : 0));
  const x = mix(-8.6, 3.4, p), jig = 0.12 * Math.sin(t * 90) * e14(t, 8);
  for (const s of [-1, 1]) box("wood", 3.4, s * 1.75 + s * 0.12 + jig * s, 0, 14, 3.5, 4, C.wood, [3, s * 1.75, 0, 1.2], s * 0.018 * p);
  at(x, 0, 0.3, () => (G.rx(Math.PI / 2 - 0.22), G.rz(-t * 21), G.sc(6.4, 6.4, 5), put("disc24", C.steel)));
  const k = last(t);
  if (k) for (const [m, n] of [[0, 26], [0.09, 16]]) chips(x + 5.6, 0, 2.2, k.t + m, t, k.i + m * 7, n, -0.9, 0.25, 2.4);
  return { x: -0.5 + p, y: 1.3, z: Z * 0.8, tx: 0.4, ty: 0, roll: -0.05 };
};

export const stick = (t, q, { q0, two }) => {
  const b = q - q0, p = b < 1 ? -1 : handStroke(t), done = smooth(b, 1, 4);
  lights(2.0, 0.62);
  wall(two ? C.blue : C.green);
  floor(C.white);
  const hit = Math.exp(-Math.max(0, b) * 5);
  at(-1.5, FL, 0, () => {
    man({ y: LEG - 0.1, lean: -0.3 + 0.12 * hit, head: -0.25, near: [1.7 + 0.42 * p, 3.75], far: [2.2, 2.35], fl: [-1.0, 0.27], fr: [0.8, 0.27], elbow2: 1, hold: () => (G.rz(-0.1), G.sc(0.52), handsaw()) });
    box("wood", 3.35, 3.05, -0.2, 2.5, 0.2, 0.2, C.wood, [0, 0.4, 0, 0]);
  });
  if (two) at(5.0, FL, 0, () => (G.sc(-0.9, 0.9, 0.9), man({ c: C.green, gogs: null, lean: -0.1, head: -0.12 - 0.05 * p, near: [0.7, 3.0], far: [0.5, 3.1], fl: [-0.45, 0.27], fr: [0.4, 0.27] })));
  for (let i = 0; i < 14; i++) {
    const s = rnd(i, 3), t0 = (q0 + 1 + s * 3) * BEAT, a = t - t0;
    if (a > 0) box("enamel", 1.05 + (rnd(i, 1) - 0.5) * 1.1 * Math.min(1, a * 2), Math.max(FL + 0.05, -0.7 - 9 * a * a), 0.4, 0.09, 0.05, 0.07, C.wood);
  }
  return { x: 0.9, y: 0.1, z: Z * 0.78 - done, tx: 0.9, ty: -0.2, roll: 0 };
};

export const crowd = (t, q, { bg = C.yellow, day, two }) => {
  const j = Math.floor(q + 0.001), n = Math.max(1, count(j)), rows = 4, p = stroke(t), s = 0.4;
  lights(2.1, 0.62);
  if (day) (wall(C.sky), factory(0, 1.2, 1.2, true, t));
  else wall(bg);
  for (let r = 0; r < rows; r++) {
    const on = r < n, y = -4.35 + r * 2.12, z = 1.8 - r * 0.9, up = on ? 0.25 * e14(t, 12) : 0;
    box("wood", 0, y - 0.14, z, 60, 0.28, 0.85, C.wood, [r * 5, 0, 0, r]);
    for (let i = -4; i <= 4; i++) {
      const g = two && (i + r) % 2 !== 0, x = i * 2.75 + (r % 2) * 1.35 - 0.4;
      if (on) sawer({ x, y: y + up, z, s, flip: g && false }, i % 2 ? p : -p, g ? C.green : C.white);
      else at(x, y - 0.05, z, () => (G.sc(s), man({ y: LEG - 1.15, lean: -0.12, head: -0.2, near: [1.2, 1.5], far: [0.7, 1.4], fl: [-0.7, 0.27], fr: [0.6, 0.27], c: g ? C.green : C.white, gogs: g ? null : C.yellow, knee: 1 })));
    }
  }
  return { x: 0.6 * Math.sin(q * 0.2), y: 1.4, z: Z * 0.93, tx: 0, ty: 0.05, roll: 0.02 * (j % 2 ? 1 : -1) };
};

export const title = (t, q, { q0, bg = C.blue, len = 8, still }) => {
  const c = bg === C.yellow ? C.black : C.white, s1 = 14.4 / width("VEILIGHEIDS"), s2 = 14.4 / width("BRIL"), y2 = -4.05, y1 = y2 + s2 * CAPH + 0.32;
  lights(2.1, 0.62);
  wall(bg);
  glare(mix(-9, 9, clamp((q - q0) / 4)), 1, 5, 0.3);
  const ks = still ? [] : K.filter((k) => k.q >= q0 && k.q < q0 + len), got = ks.filter((k) => k.t <= t + 0.004), n = Math.min(ks.length, 12);
  const jolt = e14(t, 13);
  at(0, y1, -0.6, () => word("VEILIGHEIDS", s1, c, { each: (k) => G.tr(0, still ? 0 : 0.05 * jolt * (((k + got.length) % 2) * 2 - 1)) }));
  const kerf = ks.slice(0, n).map((_, k) => 0.15 + ((k + 0.5) / n) * s2 * CAPH), order = kerf.map((_, k) => (k * 5) % n);
  at(0, y2, -0.6, () =>
    pieces(kerf, (i, lo, hi) => {
      const k = got.length - 1 - (order[i % n] || 0), hot = k >= 0 && k % n < 3 ? 1 : 0;
      G.at(() => (G.tr(got.length ? (rnd(i, Math.min(got.length, 99)) - 0.5) * 1.5 * jolt * (0.4 + hot) + (i % 2 ? 0.1 : -0.1) * Math.min(1, got.length / n) : 0), word("BRIL", s2, c, { cut: [Math.PI / 2, lo, hi] })));
    }));
  at(-1.05, y2 + s2 * CAPH * 0.62 + 0.4 * jolt * (still ? 0 : 1), 0.95, () => (G.rz(-0.06 + 0.05 * jolt), G.sc(5.1, 5.1, 3), gog(C.yellow, C.black)));
  got.slice(-3).forEach((k, i) => {
    const a = t - k.t, u = a / 0.2, d = k.i % 2 ? 1 : -1;
    if (u < 1.1) at(mix(-13, 13, u) * d, y2 + kerf[(k.i * 5) % n || 0], 0.7, () => (G.rx(1.2), G.rz(-a * 60 * d), G.sc(2.3), put("disc16", C.steel)));
    chips(-6 + rnd(k.i, 1) * 12, y2 + 2.5, 0.8, k.t, t, k.i, 14, d, 0.5, 2, c);
  });
  return { x: 0, y: still ? -0.95 : 0, z: Z * (still ? 1.42 : 1.13), tx: 0, ty: still ? -0.95 : 0.12, roll: 0, need: 15.6 };
};

export const visor = (t, q, { bg = C.blue, dark = 0, c = C.white, n: fixed, tag }) => {
  const j = Math.floor(q + 0.001), ks = beatKicks(j), n = fixed ?? Math.max(1, ks.length), got = fixed ? n : hits(t, j).length, nod = e14(t, 11) * (1 - dark), s = 5.4;
  lights(mix(2.1, 0.12, dark), mix(0.62, 0.05, dark));
  wall(bg);
  at(0, -7.4 - 0.5 * nod, -0.9, () => (G.sc(s * 1.15), put("torso", c)));
  at(0, 0.35 - 0.55 * nod, -0.6, () => {
    G.rz(0.05 * nod * (j % 2 ? 1 : -1));
    G.sc(s * 1.25);
    put("head", c);
  });
  at(0, 0.1 - 0.75 * nod, 0.95, () => {
    G.rz(0.05 * nod * (j % 2 ? 1 : -1));
    G.sc(s * 1.42);
    lit(dark * 0.55, () => gog(bg === C.yellow ? C.blue : C.yellow, C.deep, dark ? C.white : "#2b63a8"));
    if (!tag) {
      at(-0.33, -0.17, 0.2, () => word(String(n), 0.37, C.white));
      for (let i = 0; i < got; i++) {
        const w = 0.42 / n;
        at(0.14 + i * w, -0.15, 0.2, () => (G.sc(w * 0.96, 0.23, 0.05), put("tooth", C.white)));
      }
    }
  });
  if (tag) notice(t, 62 * BEAT, 0.52, "Zaag aan.", "のこぎり始動", { y: -2.9, z: 3, tone: "yellow", s: 0.8 });
  return { x: 0.4 * Math.sin(q), y: 0, z: Z * 0.95 - 0.5 * nod, tx: 0, ty: 0.1, roll: 0 };
};

export const multiply = (t, q, { q0 }) => {
  const j = Math.floor(q + 0.001), ks = beatKicks(j), n = Math.max(1, ks.length), bg = tone4[j % 4], got = hits(t, j).length, W = Math.max(3.6, n * 2.55), z = clamp(W / 14, 0.84, 1.5);
  lights(2.1, 0.62);
  wall(bg);
  const ground = -4.3 * z + 0.2;
  floor(inkOn(bg) === C.black ? C.black : C.white, ground);
  at(0, ground + 0.35, -1.1, () => (G.sc(1, 1, 0.3), word(String(n), 11.4 * z, inkOn(bg) === C.black ? C.red : C.yellow)));
  for (let i = 0; i < got; i++) {
    const a = t - ks[i].t, u = back(a / 0.09);
    at((i - (n - 1) / 2) * 2.55 - 0.7, ground - (1 - u) * 5, 0.9, () => (G.sc(0.78), sawer({ x: 0, y: 0 }, (i % 2 ? 1 : -1) * stroke(t), i % 2 ? C.green : C.white)));
  }
  return { x: 0, y: 0.4, z: Z * z, tx: 0, ty: 0, roll: (j % 2 ? 1 : -1) * 0.025 };
};

export const counting = (t, q, { q0, two }) => {
  const b = q - q0, bar = Math.min(3, Math.floor(b / 4 + 0.001)), n = bar + 1, bg = [C.blue, C.yellow, C.red, two ? C.blue : C.green][bar], ink = [C.yellow, C.red, C.black, C.yellow][bar], s = NL[n], size = Math.min(n === 1 ? 9.6 : 12, 14.6 / width(s)), lb = b - bar * 4, hit = 1 - out3((lb % (1 / n)) * n * 0.7);
  lights(2.1, 0.62);
  wall(bg);
  at(0, (-CAPH * size) / 2 + (n === 1 ? -0.85 : 0.1), -1, () => word(s, size, ink, { sp: 0.01, each: (k) => G.tr(0, 0.02 * hit * (k % 2 ? 1 : -1), 0) }));
  const rows = two ? 2 : 1;
  for (let r = 0; r < rows; r++)
    for (let i = 0; i < n; i++) {
      const sub = Math.floor(lb * n + 0.001), p = (sub % 2 ? -1 : 1) * (1 - 2 * (1 - out3((lb * n - sub) * 1.5)));
      const x = (i - (n - 1) / 2) * (n > 3 ? 3.5 : 3.9) - 0.9, enter = back((lb - i * 0.12) / 0.7);
      at(x, -4.6 - (1 - enter) * 6, 1 + r, () => (G.sc(n > 3 ? 0.6 : 0.68), sawer({ x: r * 1.2, y: r ? -1 : 0 }, p, r ? C.green : C.white, two ? handsaw : bar && i % 2 ? handsaw : handsaw)));
    }
  return { x: 0, y: 0, z: Z * (1.02 - 0.012 * lb), tx: 0, ty: 0, roll: [0.02, -0.025, 0.03, -0.02][bar], need: 15.8 };
};

const exitDoor = (open, glow = 0) => {
  lit(glow, () => {
    plate(3.2, 4.6, C.green, 0.16);
    box("enamel", 0, -0.35, 0.13, 2.1, 3.7, 0.04, open > 0.5 ? "#0b2b20" : C.white);
  });
};
export const intro = (t, q) => {
  if (q < 6) {
    const p = handStroke(t), dim = smooth(q, 0, 1.5);
    lights(1.5 * dim, 0.16 * dim, "#dfe9ff", -12, 5);
    wall("#0d2f57");
    box("wood", 2, -2.6, 0, 40, 4.2, 3, C.wood, [0, 0, 0, 0.5]);
    at(-9.5 + 3.4 * p, 1.55, 0.2, () => (G.rz(-0.09), G.sc(3.4), put("handBlade", C.steel)));
    STROKES.filter((s) => s[0] <= t).forEach((s, i) => [0.05, 0.16, 0.27, 0.38].forEach((d, k) => chips(-1.5, -0.5, 1.6, s[0] + d, t, i * 7 + k, 7, -0.5 * s[2], 0.2, 0.5)));
    return { x: 0, y: 0.6, z: Z * 0.72, tx: 0, ty: -0.2, roll: -0.04 };
  }
  if (q < 12) {
    const a = t - 6 * BEAT;
    lights(2.0, 0.3, "#fff3df");
    wall("#123a6b");
    hangSign("let", 0, 0.75 + 0.05 * Math.sin(t * 5), -0.7, 2.7, undefined, 0.05 * Math.exp(-a * 3) * Math.sin(a * 17));
      notice(t, 6 * BEAT, 1.5, "Let op.", "注意", { y: -3.1, tone: "yellow", s: 0.95 });
    return { x: 0, y: 0, z: Z * (1.02 - 0.02 * a), tx: 0, ty: 0, roll: 0.015 };
  }
  if (q < 20) {
    const a = t - 12 * BEAT, drop = back((t - 15.6 * BEAT) / 0.32), g = 3.35;
    lights(2.0, 0.42, "#fffaf0");
    wall("#0b4a91");
    const look = Math.sin(clamp((q - 17) / 2.4) * TAU) * 0.35;
    at(0, 0.7, -0.7, () => {
      G.sc(g);
      put("s-rim", C.white);
      put("s-disc", C.blue);
      G.tr(look * 0.1, 0);
      put("s-face", C.white);
      if (q > 15) at(look * 0.12, mix(2.4, 0, drop), 0.08, () => (G.tr(0, 0.14, 0.03), G.sc(0.66, 0.66, 0.5), gog(C.yellow, C.black)));
    });
    glare(mix(-8, 8, clamp((q - 15.6) / 3)), 1.5, 3.5, 0.5);
    notice(t, 12 * BEAT, 2.05, "Draag uw veiligheidsbril.", "安全メガネ着用", { y: -3.15, s: 0.86 });
    return { x: 0, y: 0, z: Z * (0.98 - 0.03 * a), tx: 0, ty: 0, roll: -0.015 };
  }
  const b = q - 20, jump = clamp(b / 4), walk = clamp((b - 5.5) / 6), pull = [34, 38, 40], lp = pull.findLast((x) => x <= q), pa = lp ? (q - lp) * BEAT : 9, yank = lp ? Math.exp(-pa * 7) * (1 - Math.exp(-pa * 60)) * 1.4 : 0, up = smooth(q, 41, 43.5);
  const shiver = up * 0.05 * Math.sin(t * 160);
  lights(2.05, 0.55, "#fffaf0");
  wall(C.blue);
  floor(C.white);
  const sx = -5.6;
  at(sx, 1.6, -1.1, () => (G.rz(0.12 * Math.exp(-Math.max(0, b - 0.5) * 1.6) * Math.sin(b * 6)), G.sc(1.75), put("s-rim", C.white), put("s-disc", C.blue)));
  box("steel", sx, -2.3, -1.12, 0.2, 4.4, 0.1, C.steel);
  at(6.9, -1.35, -1.1, () => exitDoor(0));
  const gx = 6.8, look = q > 43 ? 1 : 0;
  at(gx, FL + 0.55, -0.82, () => (G.sc(0.62, 0.62, 0.5), look ? man({ c: C.green, gogs: null, front: true, near: [1.3, 5.4 + shiver * 4], far: [-1.3, 5.4 - shiver * 4], elbow: 1, elbow2: -1, fl: [-0.45, 0.27], fr: [0.45, 0.27] }) : man({ ...runPose(0.7, C.green, false, null) })));
  box("wood", 2.6, FL + 1.75, -0.1, 4.4, 0.3, 1.5, C.wood, [0, 0, 0, 0]);
  for (const k of [-1, 1]) box("wood", 2.6 + k * 1.7, FL + 0.8, -0.1, 0.3, 1.6, 1, C.wood, [k, 3, 0, 1]);
  const mx = mix(mix(sx, -3.4, jump), -0.6, walk), my = jump < 1 ? mix(1.6 - LEG, FL, jump * jump) + Math.sin(jump * Math.PI) * 1.4 : FL, land = Math.exp(-Math.max(0, b - 4) * 2.2) * (b > 4 ? 1 : 0);
  const ph = (b - 5.5) * Math.PI, w = walk > 0 && walk < 1;
  at(mx, my, mix(-0.9, 0.2, jump), () => {
    G.sc(mix(0.62, 0.86, jump));
    const base = { y: LEG + 0.25 - land * 0.9 - yank * 0.25, lean: -0.1 - land * 0.4 + yank * 0.32 };
    if (jump < 1) man({ ...base, lean: -0.3, near: [1.6, 5.6], far: [-1.2, 5.4], fl: [-0.9, 0.7], fr: [0.7, 1.0] });
    else if (w) man({ ...base, near: [0.5 - Math.cos(ph) * 0.9, 2.8], far: [0.3 + Math.cos(ph) * 0.9, 2.8], elbow: 1, fl: [-Math.cos(ph) * 0.9, 0.27 + Math.max(0, -Math.sin(ph)) * 0.7], fr: [Math.cos(ph) * 0.9, 0.27 + Math.max(0, Math.sin(ph)) * 0.7] });
    else if (walk < 1) man(base);
    else man({ ...base, near: up ? [1.7, 3.4 + up * 1.1 + shiver] : [2.1 - yank * 1.9, 2.9 + yank * 1.3], far: up ? [1.2, 3.1 + up * 1.1 + shiver] : [2.7, 2.6], fl: [-0.8, 0.27], fr: [0.7, 0.27], hold: up ? () => (G.tr(0.3, -0.6), G.rz(0.25 * up), chainsaw(q > 40 ? t * 34 : 0)) : () => put("csCord", C.black) });
  });
  if (!up) at(2.6, FL + 2.4 + (q > 40 ? 0.04 * Math.sin(t * 150) : 0), 0.3, () => (G.sc(0.9), chainsaw(q > 40 ? t * 30 : 0)));
  const inn = smooth(q, 41, 48);
  return { x: mix(mix(-3, 0.6, smooth(b, 0, 9)), 3.1, inn), y: 0.3 + inn * 0.5, z: Z * mix(mix(0.8, 0.98, smooth(b, 1, 9)), 0.72, inn), tx: mix(mix(-3, 0.6, smooth(b, 0, 9)), 3.1, inn), ty: mix(0, -0.4, inn), roll: 0.02 * inn };
};

export const night = (t, q) => {
  const b = q - 192, th = q >= 200, n = th ? inNote(D.singing, t) : null, m = noteAt(D.singing, t), full = smooth(q, 230, 236), dawn = smooth(q, 264, 280);
  const idx = D.singing.indexOf(m), pm = idx > 0 && idx > 5 ? D.singing[idx - 1][2] : 72, glide = th && m ? mix(pm, m[2], smooth(t - m[0], 0, 0.09)) : 72, bow = th && m ? (idx % 2 ? -1 : 1) * (1 - 2 * smooth((t - m[0]) / m[1])) : 0;
  lights(mix(1.05 + 0.35 * full, 2.05, dawn), mix(0.42, 0.62, dawn), blend("#a9c6ff", "#ffffff", dawn), -4, 9);
  wall(blend(blend("#0a1f44", "#0e2d63", full), C.sky, dawn));
  const moon = mix(1.9, 3.5, smooth(q, 200, 262)) + mix(0, -9, dawn), ms = mix(2.1, 2.75, full);
  at(3.6, moon, -1.15, () => (G.sc(ms, ms, 0.6), lit(0.3, () => put("sunDisc", "#fff2cf"))));
  lit(0.4, () => {
    for (let i = 0; i < 46; i++) {
      const x = (rnd(i, 1) - 0.5) * 34, y = 0.6 + rnd(i, 2) * 10;
      if (Math.hypot(x - 3.6, y - moon) > ms + 0.4 && dawn < 1) at(x, y, -1.18, () => (G.sc((0.5 + rnd(i, 3) * 0.9) * (1 - dawn)), put("rivet", C.steel)));
    }
  });
  factory(-0.5, FL + 1.5, 1, dawn > 0.6, t, dawn < 0.1);
  floor(blend("#123059", "#5d6166", dawn));
  for (let i = 0; i < 5; i++) box("wood", -6.8 + i * 0.95, FL + 0.28 + (i % 2) * 0.52, 1.4 + rnd(i, 4), 0.85, 0.5, 0.9, C.wood, [i, i, 0, i]);
  box("wood", -1.6, FL + 0.95, 0, 1.9, 1.9, 1.6, C.wood, [0, 0, 0, 2]);
  const sway = 0.05 * Math.sin((q * Math.PI) / 4), k = (glide - 70) / 15;
  let tip;
  const stand = smooth(q, 262, 264);
  if (stand < 0.5)
    at(-1.6, FL + 1.75, 0, () => {
      G.sc(0.9);
      const hx = 2.35, hy = 0.75;
      const a1 = 1.45 - 0.35 * k;
      G.at(() => {
        G.tr(hx, hy, 0.42);
        G.rz(a1);
        tip = bendBlade(G.m.clone(), 4.1, 0.5 + 0.8 * k, -2.0 - 1.2 * k, n ? 0.02 * Math.sin(t * 38) : 0);
      });
      const e = tip[tip.length - 1], tx = hx + Math.cos(a1) * e[0] - Math.sin(a1) * e[1], ty = hy + Math.sin(a1) * e[0] + Math.cos(a1) * e[1];
      const mid = tip[24], bx = hx + Math.cos(a1) * mid[0] - Math.sin(a1) * mid[1], by = hy + Math.sin(a1) * mid[0] + Math.cos(a1) * mid[1];
      at(hx, hy - 0.1, 0.35, () => (G.rz(a1 - Math.PI / 2 + 1.57), G.sc(0.8), put("handGrip", C.yellow)));
      man({ x: 0, y: 0.35, lean: -0.12 + sway, head: 0.16 + sway * 2, near: [bx + 1.75 + bow * 1.15, by - 0.25], far: [tx, ty], fl: [1.55, -1.45], fr: [2.05, -1.45], knee: 1, knee2: 1, elbow: -1, elbow2: -1 });
      at(bx + bow * 1.15, by, 0.62, () => (G.rz(-0.1), box("wood", 0, 0.1, 0, 4.2, 0.1, 0.1, C.brown), box("enamel", 0, -0.08, 0, 4.0, 0.035, 0.06, C.white)));
    });
  at(-7.4, FL + 2.6, -1.0, () => exitDoor(1, 0.3 * (1 - dawn)));
  const g = q < 212 ? 0 : 1, go = clamp((q - 214) / 13), sit = smooth(q, 227, 229.5), gx = mix(-7.2, 4.2, go), saws = q >= 232 && q < 264, p = saws ? handStroke(t) : 0, ph = go * 7 * Math.PI, peek = q >= 204 && q < 214 ? smooth(q, 204, 206) : 0;
  if (stand < 0.5) {
    if (g && go < 1)
      at(gx, FL, 1.9, () => (G.sc(0.86), man({ c: C.green, gogs: null, y: LEG + 0.1, lean: -0.22, near: [1.0, 3.3], far: [0.7, 3.2], fl: [-Math.cos(ph) * 0.8, 0.27 + Math.max(0, -Math.sin(ph)) * 0.6], fr: [Math.cos(ph) * 0.8, 0.27 + Math.max(0, Math.sin(ph)) * 0.6] })));
    else if (peek) at(-7.4 + mix(-1.2, 0.35, peek), FL + 0.4, -0.8, () => (G.sc(0.72, 0.72, 0.5), man({ c: C.green, gogs: null, lean: -0.15, near: [1.1, 4.4], far: [0.4, 3] })));
    if (g && go >= 1) {
      at(5.9, FL + 0.6, 0.4, () => box("wood", 0, 0, 0, 1.7, 1.2, 1.4, C.wood, [4, 1, 0, 1]));
      at(5.9, FL + 1.05, 0.4, () => {
        G.sc(-0.86, 0.86, 0.86);
        man({ c: C.green, gogs: null, y: mix(2.6, 0.45, sit), lean: -0.18 - sway, head: -0.1 + sway * 2.4, near: saws ? [2.2 + 0.5 * p, 1.75] : [1.3, 0.9], far: saws ? [2.6, 0.7] : [1.0, 0.9], elbow2: 1, fl: [1.2, -0.85], fr: [1.7, -0.85], hold: saws ? () => (G.rz(-0.2), G.sc(0.5), handsaw(C.red)) : null });
      });
      if (saws) box("wood", 2.9, FL + 2.05, 0.2, 2.2, 0.36, 0.36, C.wood, [0, 0, 0, 1]);
    }
  }
  notice(t, 195 * BEAT, 2.0, "De zaag zingt.", "のこぎりが歌う", { x: -1.5, y: 2.5, z: 1.5 });
  const cut = q < 200 ? { x: 0, y: 0.3, z: 1.0, tx: 0, ty: 0.2 } : q < 216 ? { x: -0.6 + 0.05 * (q - 200), y: -0.6, z: 0.62 - 0.004 * (q - 200), tx: 0.2, ty: -0.2 } : q < 232 ? { x: -0.6, y: 0.2, z: 0.92, tx: -0.4, ty: 0.1 } : q < 248 ? { x: 1.9, y: -0.4, z: 0.66, tx: 1.9, ty: -0.5 } : { x: 0.8, y: 0.8, z: 0.72 + 0.022 * Math.min(16, q - 248), tx: 0.8, ty: mix(-0.3, 0.9, clamp((q - 248) / 16)) };
  return { ...cut, z: cut.z * Z, roll: 0 };
};
export const dawn = (t, q) => {
  const c = night(t, q), b = q - 264, pulls = [264, 266, 268], lp = pulls.findLast((x) => x <= q), pa = (q - lp) * BEAT, y = Math.exp(-pa * 7) * (1 - Math.exp(-pa * 60)) * 1.4, on = q > 268 ? 1 : 0, sh = on * 0.05 * Math.sin(t * 150), up = smooth(q, 271, 274);
  at(-1.2, FL, 0.6, () => (G.sc(0.9), man({ y: LEG + 0.15 - y * 0.25, lean: -0.15 + y * 0.32, near: up ? [1.8, 3.2 + up * 1.4 + sh] : [2.0 - y * 1.9, 2.9 + y * 1.3], far: up ? [1.3, 3 + up * 1.4] : [2.6, 2.5], fl: [-0.8, 0.27], fr: [0.7, 0.27], hold: up ? () => (G.tr(0.3, -0.6), G.rz(0.35 * up), chainsaw(t * 34)) : () => put("csCord", C.black) })));
  if (!up) at(1.3, FL + 2.25 + sh, 0.7, () => (G.sc(0.9), chainsaw(on * t * 30)));
  if (!up) box("wood", 1.9, FL + 0.8, 0.4, 2.4, 1.6, 1.4, C.wood, [0, 0, 0, 3]);
  at(6.2, FL, 0.6, () => (G.sc(-0.9, 0.9, 0.9), man({ c: C.green, gogs: up > 0.5 ? C.white : null, glass: C.black, y: LEG + 0.2 - 0.2 * Math.abs(Math.sin(q * Math.PI * 0.5)), lean: -0.1, near: [1.2, 4.6 + 0.3 * Math.sin(q * Math.PI)], far: [0.8, 3.2], fl: [-0.6, 0.27], fr: [0.6, 0.27], hold: () => (G.rz(0.8), handsaw(C.red)) })));
  const k = smooth(b, 0, 16);
  return { x: 1.8, y: 0.4, z: Z * mix(0.96, 0.74, k), tx: 1.8, ty: 0.2, roll: 0.02 * k, c };
};

export const pause = (t, q) => {
  const b = q - 296, p = q > 300.9 ? handStroke(t) : -1, down = smooth(q, 300.6, 301), sip = smooth(b, 2.4, 3.1) - smooth(b, 4.4, 4.9);
  lights(2.0, 0.62);
  wall(C.sky);
  floor(C.white);
  box("wood", 0, FL + 1.75, 0, 7.4, 0.42, 1.8, C.wood, [0, 0, 0, 0]);
  for (const k of [-1, 1]) box("wood", k * 2.9, FL + 0.8, 0, 0.42, 1.6, 1.3, C.wood, [k, 2, 0, 1]);
  for (const [x, c, f] of [[-1.9, C.white, 1], [1.9, C.green, -1]])
    at(x, FL + 1.8, 0.1, () => {
      G.sc(0.92 * f, 0.92, 0.92);
      man({ c, gogs: c === C.white ? C.yellow : null, y: 0.42, lean: 0.02, head: -0.3 * down + 0.12 * sip, near: [1.15 - 0.35 * sip, 1.35 + 1.5 * sip], far: [0.2, 0.95], fl: [0.75, -1.72], fr: [1.2, -1.72], elbow: 1, hold: () => (G.tr(0.3, 0.1), G.rz(0.5 * sip), cup(c === C.white ? C.blue : C.yellow)) });
    });
  hangSign("nocup", 5.6, 1.7, -1.1, 1.35);
  if (q > 300.7) at(0, FL + 1.35 + 0.95 * p, 1.05, () => (G.rz(Math.PI / 2 + 0.06), G.tr(-2.2, 0.2), G.sc(0.9), put("handBlade", C.steel)));
  notice(t, 298 * BEAT, 1.6, "Koffiepauze.", "コーヒー休憩", { x: 0, y: 3.05, z: 1.0, tone: "green", s: 0.82 });
  return { x: 0, y: 0.2, z: Z * (0.9 - 0.006 * b), tx: 0, ty: -0.1, roll: 0 };
};

const SIM = (() => {
  const s = 0.2, rot = -0.2, d = [4.35, 3.38], c = Math.cos(rot) * s, n = Math.sin(rot) * s, a = 1 - c, det = a * a + n * n;
  return { s, rot, p: [(a * d[0] - n * d[1]) / det, (n * d[0] + a * d[1]) / det] };
})();
export const droste = (t) => {
  const P = phase(t), i = Math.floor(P + 0.02), k = last(t), z = i + back(clamp((t - k.t) / 0.2)), v = 9 - z;
  lights(2.1, 0.62);
  wall(tone4[(((Math.floor(v) - 1) % 4) + 4) % 4], { z: -40 });
  for (let l = Math.floor(v) - 1; l < v + 3.2; l++) {
    const e = l - v, s = 0.92 * SIM.s ** e;
    G.at(() => {
      G.tr(1.1, 0.5, -1 + 0.0 * e);
      G.rz(SIM.rot * e);
      G.sc(s);
      G.tr(-SIM.p[0], -SIM.p[1], (l - v) * 0.0);
      at(1.2, 3.1, -0.9, () => (G.sc(5.6), put("s-rim", C.white), put("s-disc", tone4[((l % 4) + 4) % 4])));
      at(0, 0, 0.1, () => man({ y: LEG + 0.2, lean: -0.22, near: [1.8, 3.45], far: [1.2, 3.1], fl: [-1.1, 0.27], fr: [0.7, 0.27], c: l % 2 ? C.white : C.green, gogs: l % 2 ? C.yellow : C.white, glass: C.black, hold: () => (G.rz(-0.2), handsaw(l % 2 ? C.yellow : C.red)) }));
    });
  }
  return { x: 0, y: 0, z: Z, tx: 0, ty: 0, roll: 0 };
};

const sungY = (t) => {
  const b = (t - 464 * BEAT) / BEAT, ys = [[-99, 0], [0, 0], [3, 1.55], [6, 2.2], [8, 2.55], [11, 2.2], [14, 1.55], [16, 1.55]];
  let y = 0;
  for (let i = 1; i < ys.length; i++) y += (ys[i][1] - ys[i - 1][1]) * smooth(b, ys[i][0] - 0.55, ys[i][0] + 0.15);
  return y;
};
export const wave = (t, q) => {
  const r = Math.max(rate(t), 0.8 / BAR), sp = clamp(11 / r, 0.09, 4.2), P = phase(t), xh = -2.6, v = 11, up = smooth(q, 440, 470), y0 = -2.7, h = sp * 0.62;
  lights(2.1, 0.62, blend("#ffffff", "#fff0cf", up));
  wall(blend(C.deep, C.sky, up));
  at(2.6, mix(-9, 1.5, smooth(q, 446, 474)), -1.15, () => (G.sc(mix(3.4, 4.6, up), mix(3.4, 4.6, up), 0.6), lit(0.12, () => put("sunDisc", C.yellow))));
  const Y = (x) => y0 + sungY(t + (x - xh) / v);
  setHill(Y, -20, 21, 0.35);
  const m0 = Math.ceil(P + (-15 - xh) / sp), m1 = Math.floor(P + (17 - xh) / sp);
  for (let m = m0; m <= m1; m++) {
    const x = xh + (m - P) * sp;
    at(x - sp * 0.86, Y(x) - 0.01, -0.35, () => (G.sc(sp, h, 1.17), put("tooth", C.steel)));
  }
  const slick = smooth(q, 452, 462), ph = kphase(t) * (1 - slick) + P * 0.02 * slick, slope = (o) => Math.atan((Y(xh + o + 0.4) - Y(xh + o - 0.4)) / 0.8);
  const f = P - Math.floor(P);
  for (const [o, c, l] of [[0, C.white, 0], [-3.3, C.green, 1]]) {
    const climb = h * Math.max(0, 1 - ((f + (l ? 0.21 : 0)) % 1) * 1.15) * (1 - slick);
    at(xh + o, Y(xh + o) + climb + 0.05, 0.1, () => {
      G.sc(0.7);
      G.rz(slope(o) * 0.8);
      const w = 0.35 * Math.sin(q * Math.PI * 0.5 + l * 2);
      if (slick < 0.5) man(runPose(ph + l, c, false, l ? null : C.yellow));
      else man({ y: LEG - 0.75, lean: -0.3, head: 0.1, near: [2.0, 4.1 + w], far: [-1.9, 4.5 - w], fl: [-1.5, 0.27], fr: [1.25, 0.27], elbow: 1, elbow2: -1, c, gogs: l ? C.white : C.yellow, glass: C.black });
    });
  }
  if (slick > 0.5)
    for (const o of [0, -3.3])
      for (let i = 0, n0 = Math.floor(t * 40); i < 16; i++) {
        const t0 = (n0 - i) / 40;
        chips(xh + o - 0.9 - (t - t0) * 9, Y(xh + o) + 0.1, 0.5, t0, t, n0 - i + o, 2, -0.2, 0.55, 0.5, "#ffe27a");
      }
  const a = t - 478 * BEAT;
  if (a > 0) at(0.5, 0.6, 1.2, () => (G.sc(mix(0.9, 1.05, out3(a / 0.15))), word("ZAAG!", 5.7, C.red)));
  return { x: 0.4, y: 0.6 + 0.35 * sungY(t), z: Z * 0.95, tx: 0.4, ty: 0.3 + 0.35 * sungY(t), roll: -0.03 * slick };
};

export const finale = (t, q, { q0 }) => {
  const b = q - q0, n = Math.floor(b / 8 + 0.0005), u = clamp((b - n * 8) / 7.6), p = stroke(t, 0.1), R = 2.55, cy = -1.0, k = 0.84, depth = 0.1 + u * (2 * R + 0.25), cam = [[0, 1, 0], [-2.6, 0.72, -0.05], [2.6, 0.72, 0.05], [0, 0.9, 0.03]][n % 4];
  lights(2.1, 0.62, "#fff8e6");
  wall(C.sky);
  at(0, 2.0, -1.18, () => (G.sc(5.4 + 0.16 * e14(t, 9), 5.4 + 0.16 * e14(t, 9), 0.6), put("sunDisc", C.yellow)));
  factory(-1, FL + 1.1, 1.05, true, t);
  floor("#5d6166");
  const slice = (z, d, w, fall = 0) =>
    G.at(() => {
      G.tr(0, cy - 11 * fall * fall, z + 1.5 * fall);
      if (fall) (G.tr(0, -R, 0), G.rx(1.9 * fall + 5 * fall * fall), G.tr(0, R, 0));
      G.ry(Math.PI / 2);
      G.sc(d, R, R);
      put("log", C.wood, undefined, [w, -2.1, -1.545, 0]);
      put("bark", C.brown);
    });
  slice(-0.35, 1.2, n);
  slice(0.75, 0.62, n + 0.5);
  if (n) slice(0.75, 0.62, n - 0.5, (b - n * 8) * BEAT + 0.02);
  for (const s of [-1, 1]) at(s * 1.75, FL + 0.32, 0.1, () => (G.rz(s * 0.5), box("enamel", 0, 0, 0, 1.5, 0.62, 2, C.black)));
  const by = cy + R - depth, off = p * 0.78;
  at(off, by + 0.25, 0.34, () => (G.sc(k), longsaw()));
  for (const s of [-1, 1])
    at(s * 5.15, FL, 0.3, () => {
      const g = 0.8, hx = (5.15 - (LONG / 2) * k - s * off) / g, hy = (by + 0.25 + 0.85 * k - FL) / g, low = clamp((3.4 - hy) / 3.4), c = s < 0 ? C.white : C.green;
      G.sc(-s * g, g, g);
      man({ y: LEG + 0.1 - 1.15 * low, lean: -0.2 - 0.4 * low + s * p * 0.2, near: [hx, hy + 0.3], far: [hx, hy - 0.2], fl: [-1.3, 0.27], fr: [0.9, 0.27], c, gogs: s < 0 ? C.yellow : C.white, glass: C.black });
    });
  recent(t, 0.75).slice(0, 9).forEach((h) => {
    for (const s of [-1, 1]) chips(s * Math.sqrt(Math.max(0, R * R - (R - depth) ** 2)), by, 0.7, h.t, t, h.i + s * 0.3, 7, s * 0.8, 0.4, 1);
  });
  return { x: cam[0], y: 0.5, z: Z * cam[1] - 0.12 * (b - n * 8), tx: cam[0], ty: -0.15, roll: cam[2] };
};

export const outro = (t, q) => {
  const b = q - 576, rest = smooth(q, 583.5, 585) - smooth(q, 593.2, 594), bowed = smooth(q, 589.7, 591) - smooth(q, 592.6, 593.4), leave = clamp((q - 594) / 6), p = handStroke(t), fadeN = smooth(q, 576, 606);
  lights(mix(1.95, 1.75, fadeN), mix(0.58, 0.5, fadeN), blend("#fff1da", "#ffdcb0", fadeN), mix(-9, -13, fadeN), mix(8, 6, fadeN));
  wall(blend("#1a63a8", "#124a86", fadeN));
  floor("#d9cfbd");
  const sx = -5.7, px = 1.35, cutY = FL + 2.35, frontal = rest > 0.5;
  box("steel", sx, -2.3, -1.12, 0.2, 4.4, 0.1, C.steel);
  at(sx, 1.6, -1.1, () => (G.sc(1.75), put("s-rim", C.white), put("s-disc", C.blue)));
  at(6.9, -1.35, -1.1, () => exitDoor(leave > 0.97 ? 0 : 1, 0.1));
  for (let i = 0; i < 30; i++) {
    const x = (rnd(i, 1) - 0.5) * 16, z = 0.4 + rnd(i, 2) * 2.2;
    box("wood", x, FL + 0.16 + rnd(i, 5) * 0.12, z, 0.5 + rnd(i, 3) * 0.9, 0.34, 0.5, C.wood, [i, i * 0.3, 0, i % 4], (rnd(i, 4) - 0.5) * 0.5);
  }
  const L = 4.3, w = 0.95, fall = t - 601 * BEAT, u = clamp((q - 599.1) / 1.9), rest1 = -(Math.PI / 2 + Math.asin((cutY - FL - 0.3) / L)), bnc = fall > 0 ? 0.2 * Math.exp(-fall * 7) * Math.abs(Math.sin(fall * 14.6)) : 0;
  box("wood", px, (cutY + FL) / 2, -0.5, w, cutY - FL, 0.4, C.wood, [0, 0, 0, 0.6]);
  at(px + w / 2, cutY, -0.5, () => (G.rz(rest1 * in2(u) + bnc), box("wood", -w / 2, L / 2 + 0.03, 0, w, L, 0.4, C.wood, [0, 1.2, 0, 0.6])));
  const oops = smooth(q, 600.6, 601.2);
  at(-2.1, FL, 0.4, () => {
    G.sc(0.88);
    if (frontal) man({ front: true, y: LEG + 0.2, lean: -0.75 * bowed, near: [1.2 + bowed * 1.5, 2.9 - bowed], far: [-1.0 + bowed * 1.6, 2.9 - bowed * 0.8], fl: [-0.5, 0.27], fr: [0.5, 0.27], elbow: 1, elbow2: -1, hold: () => (G.rz(-1.25), handsaw()) });
    else man({ y: LEG + 0.15, lean: -0.2 - 0.05 * p + 0.22 * oops, near: [1.45 + 0.6 * p * (1 - oops) + 0.2 * oops, 3.45 + 1.2 * oops], far: oops ? [0.2, 5.6] : [1.1 + 0.5 * p, 3.1], fl: [-1.0, 0.27], fr: [0.8, 0.27], head: -0.2 * oops, hold: () => (G.rz(-0.06 + 0.7 * oops), handsaw()) });
  });
  STROKES.filter((s) => s[0] >= 594 * BEAT && s[0] <= t).forEach((s, i) => [0.05, 0.2, 0.35].forEach((d, k) => chips(px, cutY, 0.4, s[0] + d, t, i * 5 + k, 5, -0.4 * s[2], 0.2, 0.5)));
  const gl = leave > 0, gx = mix(3.9, 6.8, leave), ph2 = leave * 5 * Math.PI;
  if (leave < 1)
    at(gx, FL + 0.5 * smooth(leave, 0.8, 1), mix(0.6, -0.8, leave), () => {
      const s = mix(0.88, 0.64, leave);
      G.sc(gl ? s : -s, s, s);
      man({ c: C.green, front: !gl, gogs: q < 586 ? C.white : null, glass: C.black, y: LEG + 0.2, lean: -0.75 * bowed - (gl ? 0.14 : 0), near: gl ? [0.4 - Math.cos(ph2) * 0.8, 2.9] : [1.1 + bowed * 1.6, 2.9 - bowed], far: [-0.9 + bowed * 1.6, 2.9 - bowed * 0.8], fl: gl ? [-Math.cos(ph2) * 0.8, 0.27 + Math.max(0, -Math.sin(ph2)) * 0.6] : [-0.45, 0.27], fr: gl ? [Math.cos(ph2) * 0.8, 0.27 + Math.max(0, Math.sin(ph2)) * 0.6] : [0.45, 0.27], elbow: 1, elbow2: -1 });
    });
  else at(6.8, FL + 0.55, -0.82, () => (G.sc(0.62, 0.62, 0.5), man({ ...runPose(0.7, C.green, false, null) })));
  notice(t, 584 * BEAT, 1.5, "Zaag uit.", "のこぎり停止", { x: 0.6, y: 3.25, z: 0.2, s: 0.78 });
  notice(t, 590 * BEAT, 1.2, "Dank u wel.", "ありがとうございました", { x: 0.6, y: 3.25, z: 0.2, tone: "green", s: 0.78 });
  return { x: 0.5, y: 0.35, z: Z * mix(0.92, 1.0, smooth(b, 0, 26)), tx: 0.5, ty: 0.15, roll: 0 };
};

export const endcard = (t, q) => {
  const a = t - 604 * BEAT, tilt = 0.1 * Math.exp(-a * 1.6) * Math.sin(a * 9);
  lights(1.9, 0.5, "#fff1da", -9, 8);
  wall(C.blue);
  glare(mix(-12, 12, clamp(a / 3)), 1, 4, 0.35);
  at(0, 1.35, -0.7, () => {
    G.rz(tilt);
    G.sc(2.55);
    put("s-rim", C.white);
    put("s-disc", C.blue);
    put("s-face", C.white);
    at(0, 0.14, 0.11, () => (G.sc(0.66, 0.66, 0.5), gog(C.yellow, C.black)));
  });
  at(0, -3.6, -0.7, () => word("VEILIGHEIDSBRIL", 2.1, C.white, { sp: 0.01 }));
  return { x: 0, y: 0, z: Z * (1 - 0.012 * a), tx: 0, ty: 0, roll: 0, need: 14.5 };
};
