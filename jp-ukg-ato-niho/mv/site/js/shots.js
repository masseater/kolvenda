import { T, BAR, ST, TAU, clamp, lerp, mix3, ss, lin, eo, eio, ex, ei, rnd, last, hit, env, voice, line, back } from "./core.js";
import { M4 } from "./gfx.js";
import { stand, run } from "./figure.js";
import { V, POS, chain, TR, SC, rx, ry, rz } from "./stage.js";
import { lyric, lyricKey, glyph, seal, strip, glyphs, WHITE, SUMI, SHU } from "./type.js";
import { girlFace, mouthAt } from "./face.js";
import { rrect, F } from "./plate.js";

const boy = (o = {}) => ({ x: -0.6, z: 6.2, umb: "closed", ...o });
const girl = (o = {}) => ({ x: 0.5, z: -6.2, ...o });
const cam = (S, k, a, b) => {
  S.eye = mix3(a.eye, (b || a).eye || a.eye, k);
  S.at = mix3(a.at, (b || a).at || a.at, k);
  S.fov = lerp(a.fov, (b && b.fov) || a.fov, k);
};
const beat = (t) => t / (4 * ST);
const punch = (S, t, k = 0.012) => (S.post.zoomB = k * hit("kick", t, 7));
const near = (t0, t, x0 = 3, n = 3, v = V, o = {}) => ({ x: x0 - v * (t - t0), dir: -1, n, ...o });
const far = (t0, t, x0 = -3, n = 3, v = V, o = {}) => ({ x: x0 + v * (t - t0), dir: 1, n, ...o });
const walkIn = (g, t) => g.map(([, at]) => clamp((t - at) / 0.09));
const R = { x: 0.90, y: 0.13 }, L = { x: 0.15, y: 0.13 };
const NIGHT = [0.96, 0, 0, 0.34];

function bg(p, W, top = [0.98, 0, 0, 0.62], bot = [0.80, 0, 0, 0.10]) {
  const n = 26;
  for (let i = 0; i < n; i++) p.fill(mix3([...top], [...bot], i / (n - 1)).slice(0, 4), (x) => x.rect(-5, (1080 / n) * i - 1, W + 10, 1080 / n + 2));
}
function mouthShot(p, W, t, o) {
  const { s = 2.7, cx = 0.6, cy = 0.46, forced, lampK = 1, eye = 0.9, day = 0 } = o, u = beat(t), e = Math.floor(u + 0.02) % 2 === 0 ? -1 : 1;
  bg(p, W);
  p.save();
  p.tr(W * cx + 22 * s, 1080 * cy - 164 * s, s);
  girlFace(p, { t, m: mouthAt(t, forced), eye, red: lampK * (0.35 + 0.65 * Math.exp(-(((u % 1) + 1) % 1) * 2.2)), side: e, day });
  p.restore();
}
function stamp(p, c, x, y, s, u, o = {}) {
  if (u < 0) return;
  const e = ex(u / 0.09);
  glyph(p, c, x, y, s, { a: clamp(u / 0.03), sx: 1.25 - 0.25 * e, sy: 1.25 - 0.25 * e, ...o });
}
const q = (v, n = 30) => Math.round(v * n);

export const SHOTS = [];
const shot = (a, b, f, o = {}) => SHOTS.push({ a, b, f, ...o });

const onFace = (W) => (W < 900 ? { ink: SUMI, halo: 1 } : {});
shot(0, 2, (S) => {
  S.lensOnly = 1;
  S.hide = { world: 1, ground: 1 };
  cam(S, 0, { eye: [-3.55, 2.86, 8.0], at: [-3.55, 2.86, 5.2], fov: 0.52 });
  Object.assign(S.post, { gain: [0, 1, 0, 0], keyA: 0, ichi: 0 });
  Object.assign(S, { rain: 0, wet: 0, arm: 0, arrows: [0, 0], lampK: 0, blank: 1 });
});
shot(2, 8, (S, u, t, b) => {
  const k = eio(lin(4.6, 8, b));
  cam(S, k, { eye: [-3.55, 2.86, 8.0], at: [-3.55, 2.86, 5.2], fov: 0.52 }, { eye: [1.3, 1.75, 15.4], at: [-0.2, 2.35, 0], fov: 0.62 });
  S.arrows = [0, 0];
  S.arm = 0;
  S.boy = boy();
  S.girl = girl();
  S.rain = 0.55 * ss(5, 6.5, b);
  S.post.wipe = [lin(3.9, 5.2, b), lin(2, 2.4, b), lin(5.0, 6.2, b), lin(2, 3.7, b)];
  S.post.gain = [1, 1, 1, 1];
  S.post.ichi = 0.5 * ss(4, 6, b);
}, {
  k: (t, b) => q(lin(6, 6.5, b)) + "|" + q(lin(6.5, 6.8, b)),
  o(p, W, u, t, b) {
    const a = lin(6, 6.35, b);
    if (a <= 0) return;
    title(p, W, a, lin(6.5, 6.7, b));
  },
});
export function title(p, W, a = 1, s = 1) {
  const x = W * 0.86, h = 520 * eo(a);
  p.fill([0, 0.02, 0.14, 0], (c) => c.rect(x - 74, 96, 148, h));
  p.key(3, (c) => c.rect(x - 66, 104, 132, Math.max(0, h - 16)));
  [..."あと二歩"].forEach((c, i) => glyph(p, c, x, 172 + i * 118, 112, { ink: SUMI, a: clamp((a - 0.3 - i * 0.14) * 6) }));
  seal(p, x + 40, 652, 58, "踏", s, 0.03);
}
shot(-400, 0, (S, u, t) => {
  cam(S, 0, { eye: [1.3, 1.75, 15.4], at: [-0.2, 2.35, 0], fov: 0.62 });
  S.arrows = [0, 0];
  S.arm = 0;
  S.boy = boy({ pose: stand(1, t) });
  S.girl = girl({ pose: stand(3, t) });
  S.rain = 0.5;
}, { o: (p, W) => title(p, W), k: () => "poster" });
shot(8, 10, (S, u, t, b) => {
  cam(S, eo(u), { eye: [2.1, 1.35, 9.6], at: [-0.9, 1.35, 1.5], fov: 0.66 }, { eye: [1.7, 1.3, 9.2], at: [-0.75, 1.35, 1.5] });
  S.arm = ei(lin(8.0, 9.4, b)) - 0.03 * Math.sin(lin(9.4, 9.9, b) * TAU * 2) * (1 - lin(9.4, 9.9, b));
  S.arrows = [1, 0];
  S.boy = boy({ pose: { ...stand(1, t), headX: -0.02 } });
  S.girl = girl();
}, { ly: ["A1", 0, { ...R, s: 78 }] });
shot(10, 12, (S, u, t) => {
  const at = glyphs("A1", 1).find((q) => q[3] === 1)[1], x = S.tall ? lerp(POS.lampX, -POS.lampX, eio((t - at + 0.32) / 0.30)) * 0.96 : 0, q = S.tall ? 0.40 : 0;
  cam(S, u, { eye: [-3.55 + x, 2.80, 7.05 - q], at: [-3.55 + x, 2.90, 5.2], fov: 0.43 }, { eye: [-3.55 + x, 2.80, 6.98 - q], at: [-3.55 + x, 2.90, 5.2] });
  S.rain = 0.25;
}, {
  live: 1,
  o(p, W, u, t, b, st, S) {
    const g = glyphs("A1", 1), red = [0, 1, 0.28, 0];
    [[POS.lampX, 0], [-POS.lampX, 1]].forEach(([dx, row]) => {
      const c = st.at(S, [POS.mastN[0] + dx, POS.lampY, POS.mastN[1] + 0.14]), c1 = st.at(S, [POS.mastN[0] + dx + 0.166, POS.lampY, POS.mastN[1] + 0.14]), R0 = g.filter((q) => q[3] === row), per = row ? 3 : 4, z = 0.40 * (c1[0] - c[0]) * W;
      R0.forEach(([ch, at], i) => {
        const col = Math.floor(i / per), r = i % per;
        stamp(p, ch, c[0] * W + (0.5 - col) * z * 1.12, c[1] * 1080 + (r - (per - 1) / 2) * z * 1.04, z, t - at, { ink: red, font: F.min });
      });
    });
  },
});
shot(12, 14, (S, u, t, b) => {
  cam(S, u, { eye: [-0.46, 1.72, 5.72], at: [-0.52, 0, 4.98], fov: 0.86 }, { eye: [-0.46, 1.66, 5.70], at: [-0.52, 0, 4.98] });
  const n = 64, c = [-0.62, 5.0], r = 0.36, dr = lin(12.02, 12.92, b), a = -0.4 + eio(dr) * TAU * 1.04, pt = (q) => [c[0] + Math.sin(q) * r * (1 + 0.04 * Math.sin(q * 3)), c[1] - Math.cos(q) * r * 0.94];
  for (let i = 0; i < n; i++) {
    const q = -0.4 + (i / n) * TAU * 1.04;
    if (q > a) break;
    const dry = clamp((lin(12.95, 14.05, b) * 1.5 - i / n * 0.9 - rnd(i, 3) * 0.35) * 3.4), z = 1 - dry;
    if (z > 0.03) S.marks.push({ k: "wet", tex: S.X.dot, x: pt(q)[0], z: pt(q)[1], sx: 0.062 * z * (0.85 + 0.3 * rnd(i, 1)), r: i });
  }
  const [px, pz] = pt(a), lift = ss(12.95, 13.3, b);
  S.boy = boy({ x: -0.42, z: 5.92, hideBody: 1, tip: [lerp(px, px + 0.16, lift), 0.006 + lift * 0.02, lerp(pz, pz + 0.30, lift)], pose: { ...stand(1, t), armR: [0.62, -0.08, 0.42 - 0.1 * Math.cos(a), 0, 0], wristR: 0.2 } });
  S.rain = 0;
  S.wet = 0.34;
  S.ambK = 0.3;
  S.post.ichi = 0;
  S.dry = 1;
}, { ly: ["A1", 2, { ...R, x: 0.88, s: 78 }] });
shot(14, 16, (S, u, t, b) => {
  const k = hit("alarm", t, 5) * 0.004;
  cam(S, u, { eye: [-3.05, 1.72, 7.0], at: [-3.42, 2.46, 5.2], fov: 0.44 }, { eye: [-3.10, 1.74, 6.9], at: [-3.42, 2.46, 5.2] });
  S.post.zoomB = k + (b >= 15 ? 0.03 * Math.exp(-(b - 15) * 9) : 0);
  S.arrows = [1, b >= 15 ? 1 : 0];
  S.rain = 0.35;
}, { ly: ["A1", 3, { ...R, s: 78 }] });
shot(16, 18, (S, u, t) => {
  cam(S, eio(u), { eye: [-0.5, 1.5, 6.4], at: [0.38, 1.12, -6.2], fov: 0.20 }, { eye: [-0.5, 1.5, 6.4], at: [0.44, 1.26, -6.2], fov: 0.12 });
  S.girl = girl({ sing: 1 });
  S.rain = 0.45;
}, { ly: ["B1", 0, { ...R, s: 78 }] });
shot(18, 20, (S) => {
  S.flat = 1;
  S.rain = 0.30;
}, {
  live: 1,
  o(p, W, u, t) {
    mouthShot(p, W, t, { s: 3.2 + 0.16 * u, cy: 0.44, cx: W < 1300 ? 0.44 : 0.38 });
    lyric(p, "B1", 1, t, { x: W * 0.88, y: 150, s: 92, ...onFace(W) });
  },
});
shot(20, 22, (S, u, t, b) => {
  const nod = Math.sin(Math.PI * lin(20.62, 21.05, b)) + 0.55 * Math.sin(Math.PI * lin(21.12, 21.5, b));
  cam(S, u, { eye: [-1.35, 1.72, 7.7], at: [0.02, 1.42, 0], fov: 0.42 }, { eye: [-1.25, 1.70, 7.6], at: [0.02, 1.42, 0] });
  S.boy = boy({ pose: { ...stand(1, t), headX: 0.04 + 0.42 * nod, lean: 0.02 + 0.03 * nod } });
  S.girl = girl({});
}, { ly: ["B1", 2, { ...L, s: 78 }] });
shot(22, 24, (S, u, t, b) => {
  cam(S, u, { eye: [-1.25, 1.70, 7.6], at: [0.02, 1.42, 0], fov: 0.42 }, { eye: [-1.05, 1.66, 8.3], at: [0.02, 1.52, 0], fov: 0.52 });
  S.boy = boy({ pose: stand(1, t) });
  S.girl = girl({});
  S.trains = [near(T(23.5), t, 3.4)];
}, { ly: ["B1", 3, { ...L, s: 78 }] });
shot(24, 26, (S, u, t, b) => {
  cam(S, eo(u), { eye: [0.0, 4.3, 21.6], at: [0, 0.35, 7], fov: 0.60 }, { eye: [0.0, 3.9, 20.8], at: [0, 0.45, 7], fov: 0.58 });
  const g = glyphs("C1", 0), a = walkIn(g.slice(0, 4), t), c = walkIn(g.slice(4, 8), t);
  S.niho = a.map((v, i) => (c[i] > 0 ? 1 + c[i] * 0.01 : v * (1.0)));
  S.boy = boy({ pose: stand(1, t) });
  S.girl = girl();
  S.trains = [near(T(23.5), t, 3.4)];
  punch(S, t);
}, { ly: ["C1", 0, { ...R, x: 0.93, y: 0.10, s: 84, font: F.min }] });
shot(26, 28, (S, u, t, b) => {
  const k = eio(lin(26, 27.2, b)), cl = ss(27.3, 27.7, b);
  cam(S, u, { eye: [-0.35, 1.66, 7.95], at: [-0.05, 1.40, -2], fov: 0.40 }, { eye: [-0.35, 1.66, 7.9], at: [-0.02, 1.40, -2], fov: 0.36 });
  S.boy = boy({ x: -0.50, z: 6.85, umb: null, hideBody: 1, pose: { ...stand(1, t), headX: 0.06, armL: [lerp(0.5, 1.62, k), 0.0, lerp(0.6, 0.10, k), 0, 0], wristL: lerp(0.3, 0.75, k), palmL: 1.5 - 0.2 * cl } });
  S.girl = girl();
  S.rain = 0.3;
  punch(S, t);
}, { ly: ["C1", 1, { ...R, s: 84 }] });

const PAN = {
  lampL: (S) => cam(S, 0, { eye: [-3.98, 2.88, 6.7], at: [-3.98, 2.92, 5.2], fov: 0.40 }),
  lampR: (S) => cam(S, 0, { eye: [-3.12, 2.88, 6.7], at: [-3.12, 2.92, 5.2], fov: 0.40 }),
  chest: (S, t) => {
    S.keepFov = S.tall;
    cam(S, 0, { eye: [-0.60, 1.20, 4.8], at: [-0.60, 1.14, 6.2], fov: 0.42 });
    S.boy = boy({ pose: stand(1, t) });
    const h = Math.exp(-(((beat(t) % 1) + 1) % 1) * 3.2);
    S.red2 = [-0.42, 1.22, 5.2, 1.5 * h, 0, 0, 0, 0];
    S.lampK = 0.3;
  },
  armlamp: (S) => cam(S, 0, { eye: [-1.1, 1.18, 6.4], at: [-0.4, 0.98, 4.5], fov: 0.42 }),
  arrow: (S) => {
    cam(S, 0, { eye: [-3.35, 2.10, 6.7], at: [-3.55, 2.36, 5.2], fov: 0.36 });
    S.arrows = [1, 1];
  },
  farlamp: (S) => cam(S, 0, { eye: [0.6, 1.6, 6.0], at: [3.45, 2.75, -5.2], fov: 0.20 }),
  hand: (S, t) => {
    cam(S, 0, { eye: [-1.75, 1.0, 6.9], at: [-0.86, 0.80, 6.2], fov: 0.48 });
    S.boy = boy({ pose: stand(1, t) });
  },
  girl: (S, t) => {
    cam(S, 0, { eye: [0.1, 1.35, -3.9], at: [0.5, 1.30, -6.2], fov: 0.36 });
    S.girl = girl({ sing: 0, eye: 1 });
  },
};
const panels = (a, seq, k, i, j) => shot(a, a + 4, (S, u, t, b) => {
  const n = Math.floor(beat(t) + 0.02) - a * 4, [m, P] = seq[((n % seq.length) + seq.length) % seq.length], f = beat(t) - a * 4 - n;
  PAN[m](S, t);
  S.pic = S.tall ? [0.03, [0.04, 0.38, 0.04, 0.20][n % 4], 0.62, [0.92, 0.58, 0.58, 0.76][n % 4]] : P;
  S.post.zoomB = 0.03 * Math.exp(-Math.max(0, f) * 5);
  S.post.ichi = 0;
  S.rain = 0.25;
  S.full = 1;
}, { ly: [k, i, { x: 0.93, y: 0.10, s: 84, join: j, ink: SUMI, edge: 0, col: 1.35 }], sheet: 1 });
const P1 = [0.035, 0.05, 0.45, 0.90], P2 = [0.28, 0.05, 0.50, 0.90], P3 = [0.035, 0.05, 0.75, 0.74], P4 = [0.06, 0.20, 0.72, 0.75];
panels(28, [["lampL", P1], ["lampR", P2], ["lampL", P1], ["chest", P2], ["lampL", P3], ["chest", P1], ["lampL", P2], ["chest", P4], ["lampL", P1], ["chest", P2], ["farlamp", P3], ["chest", P1], ["armlamp", P4], ["chest", P2], ["lampL", P1], ["chest", P3]], "C1", 2, 3);
shot(32, 34, (S, u, t, b) => {
  cam(S, eio(u), { eye: [-0.6, 7.2, 7.4], at: [-0.6, 0, 5.4], fov: 0.72 }, { eye: [-0.2, 13.5, 3.0], at: [-0.1, 0, 1.2], fov: 0.80 });
  over(S, t, b, 32);
  punch(S, t);
}, { ly: ["C1", 4, { ...R, s: 84 }] });
shot(34, 36, (S, u, t, b) => {
  cam(S, eio(u), { eye: [-0.2, 13.5, 3.0], at: [-0.1, 0, 1.2], fov: 0.80 }, { eye: [0, 27, 0.5], at: [0, 0, -0.1], fov: 0.74 });
  over(S, t, b, 32);
  punch(S, t);
}, { ly: ["C1", 5, { ...R, s: 84 }] });
function over(S, t, b, a) {
  S.boy = boy({ pose: stand(1, t) });
  S.girl = girl();
  S.post.ichi = 0;
  S.ambK = 0.35;
  S.rain = 0.16;
  S.noPoles = 1;
  const g = [a + 0.02, a + 0.5];
  [[-0.80, 5.15, 1], [-0.36, 4.35, 0]].forEach(([x, z, k], i) => {
    const e = b < a + 2 ? (b - g[i]) * BAR : 9;
    if (e > 0) S.marks.push({ k: "red", tex: S.X.foot[k], x, z, sx: 0.40 * (1.5 - 0.5 * ex(e / 0.12)), sz: 0.86 * (1.5 - 0.5 * ex(e / 0.12)) });
  });
  for (let i = 0; i < 13; i++) {
    const at = a + 1 + i * 0.075, e = (b - at) * BAR;
    if (e > 0) S.marks.push({ k: "dec", tex: S.X.foot[i % 2 ? 1 : 0], x: lerp(-0.44, 0.36, i / 12) + (i % 2 ? 0.20 : -0.20), z: 3.7 - i * 0.74, sx: 0.36, sz: 0.76 });
  }
}
shot(36, 38, (S, u, t, b) => {
  cam(S, u, { eye: [-2.65, 2.86, 7.5], at: [-2.2, 2.55, 0], fov: 0.60 }, { eye: [-2.5, 2.80, 7.3], at: [-2.0, 2.45, 0], fov: 0.58 });
  S.girl = girl();
  S.boy = boy({ pose: stand(1, t) });
  S.lampK = 1.4;
  punch(S, t);
}, { ly: ["C1", 6, { ...R, s: 84 }] });
shot(38, 40, (S, u, t, b) => {
  cam(S, u, { eye: [-0.5, 1.5, 6.4], at: [0.44, 1.22, -6.2], fov: 0.15 }, { eye: [-0.5, 1.5, 6.4], at: [0.46, 1.24, -6.2], fov: 0.13 });
  S.girl = girl({ eye: 1 });
  S.post.bleed = ss(38.3, 40, b) * 0.95;
  S.red2 = [1.6, 1.7, -5.2, 0.5, 0, 0, 0, 0];
  S.rain = 0.5 * (1 - u * 0.5);
}, { ly: ["C1", 7, { ...R, s: 84 }] });

const KICKS = (st) => st;
shot(40, 44, (S) => {
  S.flat = 2;
  S.rain = 0;
  S.post.ichi = 0;
}, {
  live: 1,
  o(p, W, u, t, b, st) {
    chart(p, W, t, b, 40, st);
  },
});
export let DR = null;
export const setDrums = (d) => (DR = d);
function footprint(p, x, y, s, k, ink, r = 0, a = 1) {
  p.save();
  p.tr(x, y, (k ? 1 : -1) * s, s, r);
  p.fill(ink, (c) => {
    c.moveTo(-36, -84);
    c.bezierCurveTo(-36, -140, 34, -150, 44, -88);
    c.bezierCurveTo(52, -36, 36, 0, 32, 34);
    c.lineTo(-24, 34);
    c.bezierCurveTo(-24, -8, -40, -40, -36, -84);
    c.roundRect(-24, 52, 56, 82, [8, 8, 28, 28]);
  }, a);
  for (let i = 0; i < 6; i++) p.line([0, 0, 0, 0], 7, (c) => (c.moveTo(-46, -104 + i * 23), c.lineTo(54, -110 + i * 23)), a, "butt");
  p.restore();
}
function chart(p, W, t, b, a0) {
  const ph = Math.floor((b - a0) / 2), t0 = T(a0 + ph * 2), ev = [];
  for (const [k, f] of [["kick", 0], ["gk", 0], ["snare", 1]]) for (const [at, v] of DR[k]) if (at >= t0 - 0.01 && at < T(a0 + ph * 2 + 2) - 0.02 && v > 0.3) ev.push([at, f]);
  ev.sort((x, y) => x[0] - y[0]);
  const N = ev.length, m = W < 1200, x0 = W * 0.14, x1 = W * 0.86;
  p.fill([0, 0, 0.05, 0], (c) => c.rect(0, 0, W, 1080));
  const c = last("chop", t);
  if (c.i >= 0 && c.u < 0.6) stamp(p, c.v, W * (m ? 0.5 : 0.5), 560, m ? 760 : 960, c.u, { ink: [0.0, 0.0, 0.30, 0.0], font: F.min });
  let px = null;
  const pos = ev.map(([at, f], i) => {
    const s = (i / Math.max(1, N - 1)) * (ph % 2 ? -1 : 1) + (ph % 2 ? 1 : 0);
    if (m) return [W * (i % 2 ? 0.68 : 0.32), lerp(930, 170, i / Math.max(1, N - 1)), i % 2 ? 0.12 : -0.12];
    return [lerp(x0, x1, s), 560 + (i % 2 ? 1 : -1) * (m ? 210 : 150) + (f ? -40 : 0), (i % 2 ? 0.14 : -0.14) + (ph % 2 ? -1.35 : 1.35)];
  });
  ev.forEach(([at, f], i) => {
    const e = t - at;
    if (px && e > -0.12) {
      const [ax, ay] = pos[i - 1], [bx, by] = pos[i], k = clamp((e + 0.12) / 0.12), mx = (ax + bx) / 2, my = Math.min(ay, by) - (m ? 20 : 120), n = 16;
      for (let j = 1; j < n * k; j++) {
        const w = j / n, X = (1 - w) ** 2 * ax + 2 * w * (1 - w) * mx + w * w * bx, Y = (1 - w) ** 2 * ay + 2 * w * (1 - w) * my + w * w * by;
        if (j > 2 && j < n - 2) p.fill([0.75, 0, 0, 0.92], (q) => q.arc(X, Y, 4.5, 0, 7));
      }
    }
    px = 1;
    if (e < 0) return;
    const z = (m ? Math.min(0.95, (760 / Math.max(1, N - 1)) * 2 * 0.86 / 280) : Math.min(1.12, ((x1 - x0) / Math.max(1, N - 1)) * 2 * 0.88 / 270)) * (1.35 - 0.35 * ex(e / 0.10));
    footprint(p, pos[i][0], pos[i][1], z, i % 2, i % 2 ? [0, 0.94, 0.3, 0] : [0.96, 0, 0, 0.25], pos[i][2], clamp(e / 0.03));
    glyph(p, "一二三四五六七八九十"[i % 10], pos[i][0] + (m ? (i % 2 ? 110 : -110) : 0), pos[i][1] + (m ? 0 : i % 2 ? 206 : -206), 54, { ink: SUMI, a: clamp(e / 0.04) });
  });
  if (c.i >= 0 && c.u < 0.6) seal(p, m ? W * 0.90 : W * 0.92, m ? 1000 : 940, (m ? 84 : 118) * (1.2 - 0.2 * ex(c.u / 0.08)), c.v, clamp(c.u / 0.03), 0.02);
}
const shuffle = (t, a0) => {
  const h = [];
  for (const k of ["kick", "gk", "snare"]) for (const [at, v] of DR[k]) if (v > 0.3 && at >= T(a0) - 0.6 && at <= t + 0.09) h.push(at);
  h.sort((x, y) => x - y);
  const n = h.length, e = n ? t - h[n - 1] : 1, up = Math.sin(Math.PI * clamp((e + 0.09) / 0.17)), f = n % 2;
  return { n, f, up, e };
};
shot(44, 48, (S, u, t, b) => {
  const q = shuffle(t, 44), g = Math.floor((b - 44) * 1.0001), side = g % 2 ? 1 : -1;
  cam(S, 0, { eye: [-0.6 + side * 1.55, 0.36, 4.35], at: [-0.6, 0.36, 5.9], fov: 0.62 });
  const lg = (i) => {
    const m = q.f === i, l = m ? q.up : 0, w = (Math.floor((q.n + i) / 2) % 2 ? 1 : -1) * (m ? clamp((q.e + 0.09) / 0.17) * 2 - 1 : 1);
    return [0.10 + 0.55 * l + 0.10 * w, 0.18 + 0.85 * l, 0.10 * l - 0.05, 0.06 + 0.10 * w];
  };
  S.boy = boy({ z: 5.9, umb: "closed", pose: { ...stand(1, t), bob: -0.03 - 0.02 * (1 - q.up), legL: lg(0), legR: lg(1), twist: 0.1 * (q.f ? 1 : -1) } });
  S.rain = 0.35;
  S.wet = 0.8;
  punch(S, t, 0.02);
}, {
  live: 1,
  o(p, W, u, t) {
    const c = last("chop", t);
    if (c.i < 0 || c.u > 0.55) return;
    const s = c.i % 2 ? 0.16 : 0.84;
    stamp(p, c.v, W * s, 330 + 150 * (c.i % 3), 330, c.u, { font: F.min });
  },
});

shot(48, 50, (S, u, t) => {
  cam(S, u, { eye: [8.2, 1.75, 0.1], at: [-30, 2.2, 0.0], fov: 0.50 }, { eye: [7.4, 1.75, 0.1], at: [-30, 2.2, 0.0], fov: 0.46 });
  S.trains = [{ x: -122 - V * (t - T(48)) * 0.9, dir: -1, n: 6 }, { x: -92 + V * (t - T(48)), dir: 1, n: 6 }];
  S.rain = 0.45;
}, { ly: ["A2", 0, { ...R, s: 78 }] });
shot(50, 52, (S, u, t) => {
  cam(S, u, { eye: [0, 2.42, 2.5], at: [0.0, 2.40, -1.95], fov: 0.60 }, { eye: [0.1, 2.42, 2.3], at: [0.1, 2.40, -1.95] });
  S.trains = [{ x: 24 + V * 0.20 * (t - T(50)), dir: 1, n: 8, v: 1 }];
  S.rain = 0.30;
}, { ly: ["A2", 1, { ...R, s: 78 }] });
shot(52, 54, (S, u, t) => {
  const k = eio(u);
  cam(S, k, { eye: [-2.05, 1.05, 6.95], at: [-0.82, 0.80, 6.1], fov: 0.44 }, { eye: [-1.95, 0.42, 6.85], at: [-0.80, 0.22, 6.1], fov: 0.46 });
  S.boy = boy({ pose: { ...stand(1, t), armR: [0.10, 0.14, 0.22] } });
  S.rain = 0.45;
  S.wet = 0.8;
  S.tipAt = 1;
}, {
  live: 1,
  o(p, W, u, t, b, st, S) {
    const c = st.at(S, [-0.875, 0.035, 6.08]), g = st.at(S, [-0.875, 0, 6.08]), f = ((beat(t) % 2) / 2) ** 1;
    if (c[1] < 1.05) {
      const y = lerp(c[1], g[1], ei(clamp(f * 2.4)));
      if (f < 0.42) p.fill([0.05, 0, 0.02, 0], (x) => x.ellipse(c[0] * W, y * 1080 + 10, 7, 13, 0, 0, 7)).key(2.5, (x) => x.ellipse(c[0] * W, y * 1080 + 10, 7, 13, 0, 0, 7));
      else p.line([0.05, 0, 0.02, 0], 4, (x) => x.ellipse(g[0] * W, g[1] * 1080 + 12, 14 + 190 * (f - 0.42), 4 + 42 * (f - 0.42), 0, 0, 7), 1.6 * (1 - f));
    }
    lyric(p, "A2", 2, t, { x: W * R.x, y: 140, s: 78 });
  },
});
function woodblock(p, x, y, s, k, a, o = {}) {
  p.save();
  p.tr(x, y, 1, 1, (rnd(k, 4) - 0.5) * 0.05);
  p.fill([0.95, 0, 0, 0.75], (c) => c.roundRect(-s / 2 + 12, -s / 2 + 16, s, s, 6), 0.8 * a);
  p.fill([0.16, 0.30, 0.52, 0.16], (c) => c.roundRect(-s / 2 + 6, -s / 2 + 8, s, s, 5), a);
  p.fill([0.05, 0.14, 0.42, 0], (c) => c.roundRect(-s / 2, -s / 2, s, s, 5), a);
  p.save();
  p.clip((c) => c.roundRect(-s / 2, -s / 2, s, s, 5));
  const cx = (rnd(k, 1) - 0.5) * s * 0.9, cy = s * (0.9 + 0.5 * rnd(k, 2));
  for (let i = 0; i < 17; i++) p.line([0.12, 0.34, 0.5, 0.10], 2 + 1.6 * rnd(i, k), (c) => c.ellipse(cx, cy, 20 + i * s * 0.055, (30 + i * s * 0.105) * (1 + 0.03 * Math.sin(i * 2 + k)), 0.05, 0, 7), 0.8 * a);
  p.restore();
  p.key(3.4, (c) => c.roundRect(-s / 2, -s / 2, s, s, 5), a);
  if (o.red) p.line([0, 0.95, 0.3, 0], 7, (c) => c.roundRect(-s * 0.36, -s * 0.36, s * 0.72, s * 0.72, 4), o.red);
  p.restore();
}
shot(54, 56, (S) => {
  S.flat = 1;
  S.rain = 0.22;
}, {
  live: 1,
  o(p, W, u, t, b) {
    bg(p, W, [0.98, 0, 0, 0.60], [0.86, 0, 0, 0.18]);
    const at = [54.0, 54.25, 54.5, 54.75, 55.0], s = 186;
    at.forEach((q, i) => {
      const e = (b - q) * BAR;
      if (e < 0) return;
      const k = ex(e / 0.12), rd = b > 55.2 ? 0.25 + 0.75 * Math.exp(-(beat(t) % 1) * 2.6) : 0;
      woodblock(p, W * (W < 1100 ? 0.36 : 0.42) + (i % 2 ? 8 : -8), 132 + i * 204 - (1 - k) * 60, s, i + 3, clamp(e / 0.04), { red: rd });
    });
    lyric(p, "A2", 3, t, { x: W * R.x, y: 140, s: 78 });
  },
});
shot(56, 58, (S, u, t) => {
  cam(S, u, { eye: [1.15, 0.42, 6.3], at: [0.46, 0.33, -6.2], fov: 0.27 }, { eye: [0.95, 0.42, 6.2], at: [0.48, 0.32, -6.2], fov: 0.23 });
  S.girl = girl();
  S.trains = [near(T(55.4), t, 3, 16, V * 0.42)];
  S.wet = 0.85;
}, { ly: ["B2", 0, { ...R, s: 78 }] });
shot(58, 60, (S, u, t) => {
  cam(S, u, { eye: [0.62, 0.30, 6.0], at: [0.50, 0.24, -6.2], fov: 0.145 }, { eye: [0.60, 0.30, 5.9], at: [0.50, 0.24, -6.2], fov: 0.115 });
  const st = Math.floor(beat(t) * 2) % 4;
  S.girl = girl({ pose: { ...stand(3, t), legL: [0.1 * (st === 1), 0.2 * (st === 1), 0], legR: [0.1 * (st === 3), 0.2 * (st === 3), 0] } });
  S.trains = [near(T(55.4), t, 3, 16, V * 0.42)];
  S.wet = 0.85;
}, { ly: ["B2", 1, { ...R, s: 78 }] });
const wave = (t) => {
  const w = Math.floor(beat(t) * 2) % 2 ? 1 : -1;
  return { ...stand(3, t), armR: [2.95, -0.62, 0.15, 0, 0.30 * w], palmR: 1.5, armL: [0.04, 0.16, 0.16], headZ: 0.05 * w };
};
const gapTrain = (t) => near(T(59.835), t, 0.65, 14, 24.6 / (BAR / 2), { gap: 4.6 });
shot(60, 62, (S, u, t) => {
  cam(S, 0, { eye: [-0.30, 1.60, 8.4], at: [0.36, 1.50, -6.2], fov: 0.40 });
  S.boy = boy({ pose: stand(1, t) });
  S.girl = girl({ pose: wave(t) });
  S.trains = [gapTrain(t)];
}, { ly: ["B2", 2, { ...R, s: 78 }] });
shot(62, 64, (S, u, t, b) => {
  cam(S, 0, { eye: [-0.10, 1.60, 7.4], at: [0.40, 1.52, -6.2], fov: 0.30 });
  S.girl = girl({ pose: b < 62.9 ? wave(t) : stand(3, t) });
  S.trains = b < 63.72 ? [gapTrain(t)] : [];
}, { ly: ["B2", 3, { ...R, s: 78 }] });
const cross = (t) => [near(T(63.5), t, 3.4, 5), far(T(63.75), t, -3.4, 5)];
shot(64, 66, (S, u, t) => {
  cam(S, eo(u), { eye: [-2.7, 7.8, 23.0], at: [0.25, 0.7, 5.2], fov: 0.60 }, { eye: [-2.1, 7.2, 22.4], at: [0.25, 0.7, 5.2], fov: 0.58 });
  const g = glyphs("C2", 0), a = walkIn(g.slice(0, 4), t), c = walkIn(g.slice(4, 8), t);
  S.niho = a.map((v, i) => (c[i] > 0 ? 1 + c[i] * 0.01 : v));
  S.boy = boy({ pose: stand(1, t) });
  S.girl = girl();
  S.trains = cross(t);
  punch(S, t);
}, { ly: ["C2", 0, { ...R, x: 0.93, y: 0.10, s: 84 }] });
shot(66, 68, (S, u, t) => {
  cam(S, u, { eye: [0.92, 1.58, -8.1], at: [-0.12, 1.30, 4], fov: 0.34 }, { eye: [0.86, 1.56, -8.0], at: [-0.12, 1.28, 4], fov: 0.31 });
  S.boy = boy({ pose: stand(1, t) });
  S.girl = girl({ pose: stand(3, t) });
  S.trains = cross(t);
  punch(S, t);
}, { ly: ["C2", 1, { ...L, x: 0.20, s: 84 }] });
PAN.shoes = (S, t) => {
  cam(S, 0, { eye: [-1.7, 0.30, 5.1], at: [-0.6, 0.16, 6.05], fov: 0.46 });
  S.boy = boy({ pose: stand(1, t) });
};
PAN.umb = (S, t) => {
  cam(S, 0, { eye: [-1.75, 0.62, 6.9], at: [-0.86, 0.42, 6.1], fov: 0.56 });
  S.boy = boy({ pose: stand(1, t) });
};
panels(68, [["farlamp", P3], ["chest", P2], ["armlamp", P4], ["chest", P1], ["arrow", P3], ["girl", P2], ["arrow", P4], ["chest", P2], ["lampR", P1], ["umb", P2], ["lampL", P1], ["shoes", P3], ["farlamp", P4], ["chest", P2], ["lampR", P1], ["chest", P3]], "C2", 2, 3);
shot(72, 74, (S, u, t, b) => {
  cam(S, u, { eye: [-2.35, 0.42, 4.55], at: [-0.66, 0.20, 5.55], fov: 0.52 }, { eye: [-2.15, 0.36, 4.55], at: [-0.66, 0.20, 5.5], fov: 0.48 });
  const k = ss(72.55, 72.75, b) * (1 - ss(73.5, 73.75, b)), l = Math.sin(Math.PI * lin(72.5, 72.8, b)) + Math.sin(Math.PI * lin(73.45, 73.8, b));
  S.boy = boy({ pose: { ...stand(1, t), legL: [0.42 * k + 0.12 * l, 0.10 * k + 0.35 * l, 0.28 * k - 0.05 * l, 0.02], legR: [-0.08 * k, 0.06, 0.02, 0.02], bob: -0.03 * k } });
  [[-0.70, 5.18, 0, 72.0], [-0.50, 4.45, 1, 72.5], [-0.70, 5.18, 0, 73.0], [-0.50, 4.45, 1, 73.5]].forEach(([x, z, q, at]) => {
    const e = (b - at) * BAR;
    if (e > 0) S.marks.push({ k: "red", tex: S.X.foot[q], x, z, sx: 0.17 * (1.4 - 0.4 * ex(e / 0.1)), sz: 0.38 * (1.4 - 0.4 * ex(e / 0.1)) });
  });
  S.wet = 0.75;
  punch(S, t);
}, { ly: ["C2", 4, { ...R, s: 84 }] });
shot(74, 76, (S, u, t, b) => {
  cam(S, u, { eye: [-0.05, 0.22, 4.15], at: [-0.55, 0.34, 6.2], fov: 0.46 }, { eye: [-0.10, 0.22, 4.35], at: [-0.55, 0.32, 6.2], fov: 0.42 });
  const h = Math.max(0, Math.sin((beat(t) % 2) * Math.PI)) * (b < 75.5 ? 1 : 0);
  S.boy = boy({ pose: { ...stand(1, t), legR: [0.10 * h, 0.42 * h, 0.40 * h, 0.02] } });
  [[-0.70, 5.18, 0], [-0.50, 4.62, 1]].forEach(([x, z, q]) => S.marks.push({ k: "red", tex: S.X.foot[q], x, z, sx: 0.17, sz: 0.38 }));
  S.wet = 0.75;
  punch(S, t);
}, { ly: ["C2", 5, { ...R, s: 84 }] });
shot(76, 78, (S, u, t) => {
  cam(S, u, { eye: [2.65, 2.86, -7.5], at: [1.9, 2.50, 0], fov: 0.60 }, { eye: [2.5, 2.80, -7.3], at: [1.7, 2.40, 0], fov: 0.58 });
  S.boy = boy({ pose: { ...stand(1, t), headY: 0.6 * Math.sin(t * 1.6) } });
  S.arrows = [1, 1];
  punch(S, t);
}, { ly: ["C2", 6, { ...R, s: 84 }] });
shot(78, 80, (S, u, t, b) => {
  const px = b < 78.6 ? lerp(-3.4, 3.2, eio(lin(78, 78.6, b))) : b < 79.2 ? lerp(3.2, -1.6, eio(lin(78.6, 79.2, b))) : lerp(-1.6, 0.46, eio(lin(79.2, 79.6, b)));
  cam(S, 0, { eye: [-0.5, 1.5, 6.4], at: [px, 1.16, -6.2], fov: lerp(0.24, 0.16, ss(79.3, 80, b)) });
  if (b > 79.22) S.girl = girl({ eye: 1 });
  S.rain = 0.6;
  punch(S, t);
}, { ly: ["C2", 7, { ...R, s: 84 }] });

const slowF = (t) => {
  const a = T(87), d = t - a;
  if (d <= 0) return V * (t - T(80));
  const L0 = BAR * 1.02, u = Math.min(d, L0);
  return V * (a - T(80)) + V * (u - (0.90 * u * u) / (2 * L0)) + Math.max(0, d - L0) * V * 0.10;
};
const big = (t) => ({ x: 3.4 - slowF(t), dir: -1, n: 15 });
const chopBig = (alt) => ({
  live: 1,
  o(p, W, u, t) {
    const c = last("chop", t);
    if (c.i < 0 || c.u > 0.5) return;
    const k = c.i % 4, m = W < 1100;
    stamp(p, c.v, W * [0.26, 0.72, 0.46, 0.80][k], [560, 400, 640, 700][k], (m ? 560 : 780) * (alt ? 0.9 : 1), c.u, { ink: c.i % 3 === 0 ? SHU : WHITE, font: F.min, a: clamp(c.u / 0.02) * clamp((0.5 - c.u) / 0.12) });
  },
});
shot(80, 82, (S, u, t) => {
  cam(S, u, { eye: [1.5, 1.25, 5.2], at: [-0.9, 1.95, 1.9], fov: 0.95 }, { eye: [1.2, 1.25, 5.0], at: [-1.1, 1.95, 1.9] });
  S.trains = [big(t)];
  S.rain = 0.5;
  S.post.slope = 0.35;
  punch(S, t, 0.03);
}, chopBig());
shot(82, 84, (S, u, t) => {
  cam(S, u, { eye: [2.3, 0.34, 4.0], at: [-1.6, 0.72, 1.9], fov: 0.85 }, { eye: [1.9, 0.30, 3.9], at: [-1.8, 0.72, 1.9] });
  S.warm2 = [0.6, 1.5, 4.2, 1.3];
  S.trains = [big(t)];
  S.rain = 0.4;
  S.post.slope = 0.35;
  punch(S, t, 0.03);
}, chopBig(1));
shot(84, 86, (S, u, t) => {
  cam(S, u, { eye: [-6.6, 1.55, 4.0], at: [8, 2.0, 2.4], fov: 0.70 }, { eye: [-7.2, 1.55, 4.0], at: [8, 2.0, 2.3], fov: 0.66 });
  S.trains = [big(t)];
  S.boy = boy({ pose: stand(1, t) });
  S.rain = 0.5;
  S.post.slope = -0.25;
  punch(S, t, 0.03);
}, chopBig());
shot(86, 88, (S, u, t, b) => {
  cam(S, u, { eye: [0.3, 1.75, 10.2], at: [-0.6, 1.75, 0], fov: 0.56 }, { eye: [0.2, 1.70, 9.4], at: [-0.6, 1.70, 0] });
  S.trains = [big(t)];
  S.boy = boy({ pose: stand(1, t) });
  S.girl = girl({ pose: stand(3, t) });
  const d = ss(87, 87.9, b);
  S.post.gain = [1, 1, 1 - d, 1];
  S.rain = 0.45 + 0.4 * d;
  S.storm = d;
  if (b < 87) punch(S, t, 0.03);
}, chopBig());
const quiet = (S) => {
  S.post.gain = [1, 1, 0, 0.92];
  S.storm = 1;
  S.warmK = 0.5;
  S.rain = 0.85;
  S.wet = 0.8;
};
shot(88, 90, (S, u, t) => {
  cam(S, u, { eye: [3.8, 1.55, 3.9], at: [-26, 1.9, 1.7], fov: 0.42 }, { eye: [4.2, 1.55, 3.9], at: [-26, 1.9, 1.7] });
  S.trains = [{ x: -22 - 7.5 * (t - T(88)), dir: -1, n: 1 }];
  quiet(S);
}, { ly: ["D", 0, { ...R, s: 74 }] });
shot(90, 92, (S, u, t) => {
  cam(S, u, { eye: [0.5, 1.75, 12.2], at: [-0.05, 1.50, 0], fov: 0.42 }, { eye: [0.4, 1.70, 11.0], at: [-0.05, 1.45, 0], fov: 0.40 });
  S.boy = boy({ pose: stand(1, t) });
  S.girl = girl({ pose: { ...stand(3, t), armR: [0.5, 0.1, 1.2] } });
  S.lampK = 0.6;
  quiet(S);
}, { ly: ["D", 1, { ...R, s: 74 }] });
const mouthOnly = (k, i, from, map) => (t) => {
  const g = glyphs(k, i).slice(from, from + 3), j = g.findIndex((q) => t >= q[1] - 0.05 && t < q[1] + q[2]);
  return j < 0 ? { m: "x", o: 0 } : { m: map[j], o: 0.8 };
};
const mata = mouthOnly("D", 2, 4, ["a", "a", "e"]), matte = mouthOnly("D", 3, 1, ["a", "x", "e"]);
shot(92, 94, (S, u, t) => {
  S.flat = 1;
  S.rain = 0.55;
  S.post.gain = [1, 0.45, 0.25, 1];
}, {
  live: 1,
  o(p, W, u, t) {
    mouthShot(p, W, t, { s: 3.4 + 0.2 * u, cy: 0.44, cx: W < 1300 ? 0.44 : 0.38, forced: mata, lampK: 0.7 });
    lyric(p, "D", 2, t, { x: W * 0.88, y: 110, s: 70, ...onFace(W) });
  },
});
shot(94, 96, (S, u, t, b) => {
  S.flat = 1;
  const k = ss(94.0, 94.6, b);
  S.rain = 0.45 * (1 - ss(95, 96, b));
  S.post.gain = [1, lerp(0.45, 1, k), lerp(0.25, 1, k), 1];
}, {
  live: 1,
  o(p, W, u, t, b) {
    const k = eio(lin(94.35, 95.8, b)), s = lerp(3.6, 1.42, k), m = W < 1300;
    bg(p, W);
    p.save();
    p.tr(W * (m ? 0.44 : 0.38) + 22 * s * (1 - k), 1080 * lerp(0.44, 0.50, k) - 164 * s * (1 - k), s);
    const e = Math.floor(beat(t) + 0.02) % 2 === 0 ? -1 : 1;
    girlFace(p, { t, m: mouthAt(t, matte), eye: 0.82, look: [0.05, 0.05], red: 0.35 + 0.65 * Math.exp(-(beat(t) % 1) * 2.2), side: e });
    p.restore();
    lyric(p, "D", 3, t, { x: W * 0.88, y: 150, s: 104, ...onFace(W) });
  },
});

const dawn = (S, d) => {
  S.day = d;
  S.rain = 0;
  S.wet = 0.62;
  S.post.ichi = 0.5 * (1 - d * 0.4);
};
shot(96, 98, (S, u, t, b) => {
  cam(S, eo(u), { eye: [1.5, 1.8, 14.6], at: [-0.25, 2.2, 0], fov: 0.60 }, { eye: [1.2, 1.7, 13.0], at: [-0.25, 2.05, 0], fov: 0.58 });
  S.boy = boy({ pose: { ...stand(1, t), headX: -0.05 } });
  S.girl = girl();
  dawn(S, 0.45 + 0.40 * eo(lin(96, 97.2, b)));
  S.arrows = [0, 0];
  punch(S, t);
}, { ly: ["C3", 0, { ...R, s: 88 }] });
shot(98, 100, (S, u, t, b) => {
  cam(S, u, { eye: [-0.5, 1.5, 6.4], at: [0.36, 1.24, -6.2], fov: 0.155 }, { eye: [-0.5, 1.5, 6.4], at: [0.40, 1.28, -6.2], fov: 0.125 });
  S.girl = girl({ sing: 0 });
  dawn(S, 0.85 + 0.08 * u);
  S.arrows = [0, 0];
  punch(S, t);
}, { ly: ["C3", 1, { ...R, s: 88 }] });
const rise = (b) => 1 - eio(lin(100.05, 101.5, b));
shot(100, 102, (S, u, t, b) => {
  cam(S, u, { eye: [-1.2, 1.15, 8.9], at: [-2.2, 2.75, 3.5], fov: 0.86 }, { eye: [-1.0, 1.10, 8.8], at: [-2.0, 2.95, 3.5], fov: 0.86 });
  dawn(S, 0.93 + 0.07 * u);
  S.alarm = 0;
  S.arrows = [0, 0];
  S.arm = rise(b);
  S.boy = boy({ pose: { ...stand(1, t), headX: -0.12 * ss(100.3, 101, b) } });
  S.girl = girl();
  punch(S, t);
}, { ly: ["C3", 2, { ...R, s: 88 }] });
const free = (S, d = 1) => {
  dawn(S, d);
  S.alarm = 0;
  S.arm = 0;
  S.arrows = [0, 0];
};
shot(102, 104, (S, u, t) => {
  free(S);
  S.keepFov = S.tall;
  cam(S, u, { eye: [-0.60, 1.24, 4.7], at: [-0.60, 1.16, 6.2], fov: 0.52 }, { eye: [-0.60, 1.22, 4.9], at: [-0.60, 1.18, 6.2], fov: 0.46 });
  S.boy = boy({ pose: stand(1, t) });
  const h = Math.exp(-(beat(t) % 1) * 3.0);
  S.red2 = [-0.44, 1.24, 5.2, 1.7 * h, 0, 0, 0, 0];
  S.post.zoomB = 0.018 * h;
}, { ly: ["C3", 3, { ...R, s: 88 }] });
shot(104, 106, (S, u, t, b) => {
  free(S);
  const s1 = eio(lin(104.40, 104.62, b)), s2 = eio(lin(105.38, 105.60, b)), l1 = Math.sin(Math.PI * lin(104.36, 104.64, b)), l2 = Math.sin(Math.PI * lin(105.34, 105.62, b)), z = 6.2 - 0.34 * s1 - 0.62 * s2;
  cam(S, u, { eye: [-2.7, 0.52, 4.4], at: [-0.66, 0.28, 5.35], fov: 0.58 }, { eye: [-2.6, 0.46, 3.9], at: [-0.66, 0.28, 4.95], fov: 0.58 });
  const d1 = 0.42 * s1 * (1 - s2) - 0.40 * s2, d2 = -0.42 * s1 * (1 - s2) + 0.40 * s2;
  S.boy = boy({ z, pose: { ...stand(1, t), bob: -0.05 * Math.max(s1 * (1 - l2), 0), lean: 0.05, legL: [d1 + 0.25 * l1, 0.55 * l1 + 0.12, -d1 * 0.7 + 0.05, 0.01], legR: [d2 + 0.25 * l2, 0.65 * l2 + 0.10, -d2 * 0.7, 0.01] } });
  [[-0.70, 5.44, 0, 104.60], [-0.50, 4.80, 1, 105.58]].forEach(([x, zz, q, at]) => S.marks.push({ k: b > at ? "red" : "dec", tex: S.X.foot[q], x, z: zz, sx: 0.17, sz: 0.38 }));
  punch(S, t);
}, { ly: ["C3", 4, { ...R, s: 88 }] });
shot(106, 108, (S, u, t, b) => {
  free(S);
  const z = lerp(5.1, 1.6, u), ph = beat(t) * 0.75;
  cam(S, 0, { eye: [1.35, 1.10, z + 3.5], at: [-0.25, 1.22, z - 2.2], fov: 0.62 });
  S.boy = boy({ x: -0.55, z, pose: run(ph, 0.95, { armR: [0.35 * Math.sin(ph * TAU), 0.14, 0.75] }), tilt: -0.5 });
  S.girl = girl({ pose: { ...stand(3, t), armL: [0.42, -0.30, 1.75, -0.5] } });
  punch(S, t);
}, { ly: ["C3", 5, { ...R, s: 88 }] });
shot(108, 110, (S, u, t) => {
  free(S);
  const z = lerp(3.5, -0.9, u), ph = beat(t) * 0.75 + 0.1;
  cam(S, u, { eye: [1.55, 0.30, 2.9], at: [-0.45, 0.42, 1.2], fov: 0.80 }, { eye: [1.45, 0.26, 2.3], at: [-0.45, 0.42, 0.1], fov: 0.80 });
  S.boy = boy({ x: -0.45, z, pose: run(ph, 0.95, { armR: [0.35 * Math.sin(ph * TAU), 0.14, 0.75] }), tilt: -0.5 });
  punch(S, t);
}, { ly: ["C3", 6, { ...R, s: 88 }] });
shot(110, 111, (S, u, t) => {
  free(S);
  const z = lerp(-4.4, -5.15, eo(u * 1.6));
  cam(S, u, { eye: [1.55, 1.52, -3.5], at: [0.16, 1.30, -6.0], fov: 0.50 }, { eye: [1.45, 1.52, -3.75], at: [0.18, 1.32, -6.0], fov: 0.46 });
  S.boy = boy({ x: -0.25, z, pose: { ...stand(1, t), armR: [0.5 + 0.5 * u, 0.05, 0.8 + 0.4 * u] }, tilt: 0.4 });
  S.girl = girl({ pose: { ...stand(3, t), headX: -0.06, armL: [0.42, -0.30, 1.75, -0.5] } });
  punch(S, t);
}, { ly: ["C3", 7, { ...R, s: 88 }] });
shot(111, 113, (S, u, t, b) => {
  free(S);
  const e = (b - 111) * BAR, k = back(clamp(e / 0.28)), z = eio(lin(111.9, 113, b));
  cam(S, z, { eye: [0.10, 3.02, -5.60], at: [0.10, 0, -5.68], fov: 0.58 }, { eye: [0.10, 5.6, -5.60], at: [0.10, 0, -5.70], fov: 0.62 });
  S.boy = boy({ x: -0.15, z: -5.2, umb: null, pose: { ...stand(1, t), gripR: 1, armR: [1.0, 0.0, 1.4] } });
  S.girl = girl({ pose: stand(3, t) });
  S.umb = [{ open: 1, m: chain(TR(0.10, 1.86, -5.68), ry(0.3 + e * 0.12), rx(0.04), SC(0.12 + 0.88 * k, 1.5 - 0.5 * k, 0.12 + 0.88 * k)) }];
  S.post.zoomB = 0.05 * Math.exp(-e * 5);
}, {
  live: 1,
  o(p, W, u, t, b, st, S) {
    lyric(p, "C3", 7, t, { x: W * R.x, y: 140, s: 88, ...(W < 900 ? {} : { ink: SUMI, halo: 1 }) });
    for (let i = 0; i < 5; i++) {
      const e = (b - 111.25 - i * 0.125) * BAR;
      if (e > 0) {
        const c0 = st.at(S, [0.10, 1.94, -5.68]), c1 = st.at(S, [0.60, 1.94, -5.68]), k = ((c1[0] - c0[0]) * W) / 1010, s = 148 * k * (1.3 - 0.3 * ex(e / 0.08));
        p.fill([0, 0, 0.03, 0], (c) => c.roundRect(c0[0] * W - s / 2, c0[1] * 1080 + (i - 2) * 178 * k - s / 2, s, s, 8 * k), clamp(e / 0.03));
      }
    }
  },
});
const under = (S, t, o = {}) => {
  free(S);
  S.boy = boy({ x: -0.18, z: -5.42, umb: "open", yaw: Math.PI - 0.5, pose: { ...stand(1, t), armR: [0.95, -0.12, 1.45], headX: 0.12, ...o } });
  S.girl = girl({ x: 0.42, yaw: -0.45, pose: { ...stand(3, t), headX: -0.12 } });
};
shot(113, 116, (S) => {
  S.flat = 1;
  S.rain = 0;
  S.day = 1;
  S.post.ichi = 0;
}, {
  live: 1,
  o(p, W, u, t) {
    const m = W < 1300, cx = W * (m ? 0.5 : 0.46), cy = -330;
    p.fill([0, 0.94, 0.32, 0], (x) => x.rect(-5, -5, W + 10, 1090));
    for (let i = 0; i < 13; i++) {
      const a = Math.PI * (0.02 + (i / 12) * 0.96), a2 = Math.PI * (0.02 + ((i + 1) / 12) * 0.96), Rr = 2100;
      if (i % 2) p.fill([0.10, 0.99, 0.34, 0.06], (x) => (x.moveTo(cx, cy), x.lineTo(cx + Math.cos(a) * Rr, cy + Math.sin(a) * Rr), x.lineTo(cx + Math.cos(a2) * Rr, cy + Math.sin(a2) * Rr), x.closePath()), 0.55);
      p.line([0.30, 0.9, 0.35, 0.45], 7, (x) => (x.moveTo(cx, cy), x.lineTo(cx + Math.cos(a) * Rr, cy + Math.sin(a) * Rr)));
    }
    const k = eo(u);
    p.save();
    p.tr(cx, 1080 * 0.53, lerp(1.52, 1.40, k));
    girlFace(p, { t, m: [92, 0, 0], smile: ss(0.15, 0.5, u), eye: lerp(1, 0.72, ss(0.2, 0.5, u)), look: [-0.1, -0.15], red: 0, blush: 1.1, day: 1, wet: 0.5, glow: 1 });
    p.restore();
  },
});
shot(116, 124, (S, u, t, b) => {
  const k = eio(lin(116, 119.4, b)), f = eio(lin(117.4, 119.6, b));
  under(S, t);
  cam(S, k, { eye: [2.6, 1.9, -2.6], at: [0.15, 1.35, -5.8], fov: 0.52 }, { eye: [1.5, 2.7, 8.6], at: [0.15, 1.75, -5], fov: 0.50 });
  S.pic = S.tall ? [0.07 * f, 0.05 * f, 1 - 0.14 * f, 1 - 0.30 * f] : [0.055 * f, 0.075 * f, 1 - 0.36 * f, 1 - 0.15 * f];
  S.post.zoomB = 0;
}, {
  live: 1,
  o(p, W, u, t, b, st, S) {
    const e = (q, d = 0.35) => clamp((b - q) / d);
    if (S.tall) {
      [..."あと二歩"].forEach((c, i) => glyph(p, c, W * 0.07 + 40 + i * 92, 874, 84, { ink: SUMI, a: e(119.2 + i * 0.12, 0.1) }));
      seal(p, W * 0.07 + 40 + 4 * 92, 876, 46, "踏", e(119.8, 0.06), 0.03);
      p.font(`22px ${F.min}`, "left");
      CREDIT.forEach((l, i) => p.text(SUMI, l, W * 0.07, 954 + i * 33, e(119.9)));
      return;
    }
    const x = W * 0.90;
    [..."あと二歩"].forEach((c, i) => glyph(p, c, x, 160 + i * 128, 122, { ink: SUMI, a: e(119.2 + i * 0.12, 0.1) }));
    seal(p, x, 700, 62, "踏", e(119.8, 0.06), 0.03);
    p.font(`25px ${F.min}`, "left");
    CREDIT.forEach((l, i) => p.text(SUMI, l, W * 0.725, 765 + i * 36, e(119.9)));
  },
});
const CREDIT = ["歌　VOICEVOX:四国めたん", "声　VOICEVOX:九州そら　冥鳴ひまり", "　　小夜/SAYO　WhiteCUL　波音リツ", "百三十二拍　日本版UKガレージ"];
