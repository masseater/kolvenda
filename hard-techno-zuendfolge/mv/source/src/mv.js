import { Look, W, H, X, DECK, THREE } from './look.js';
import { FIRE, PHASE, R, L, pistonY } from './engine.js';
import * as M from './music.js';
import { glyph, word } from './type.js';

const RED = [0.83, 0.045, 0.02];
const WHITE = [1, 1, 1];
const INK = [0.03, 0.03, 0.03];
const BAR = M.BAR;
const lerp = (a, b, u) => a + (b - a) * u;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (u) => u * u * (3 - 2 * u);
const v3 = (a, b, u) => a.map((x, i) => lerp(x, b[i], u));
const mix3 = v3;
const at = (keys, x) => {
  if (x <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (x < keys[i][0]) return lerp(keys[i - 1][1], keys[i][1], (x - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0]));
  return keys.at(-1)[1];
};

const C = {
  hero: { p: [-5.2, 3.3, 7.4], t: [-0.2, 1.9, 0], fov: 30, d: [0.25, -0.1, -0.35] },
  wide: { p: [-6.9, 2.4, 9.6], t: [0.35, 1.65, 0], fov: 30, d: [0.5, 0.1, 0] },
  low: { p: [-4.9, -0.75, 5.0], t: [0.1, 1.35, 0], fov: 38, d: [0.35, 0, -0.1], ap: 26 },
  fly: { p: [6.6, 0.6, 3.6], t: [2.6, 1.0, 0], fov: 36, d: [-0.2, 0.15, 0.1], ap: 30 },
  crowns: { soft: 0.8, p: [0.2, 5.2, 3.4], t: [0.4, 2.2, 0], fov: 36, d: [-0.35, 0, 0], ap: 26 },
  tunnel: { p: [-5.3, 0.75, 2.6], t: [-0.6, 0.12, 0], fov: 36, d: [0.4, 0.05, -0.1], ap: 26 },
  one: { soft: 0.45, p: [1.1, 3.7, 2.9], t: [1.9, 2.75, 0], fov: 34, d: [0.12, -0.12, 0], ap: 40 },
  valves: { p: [-2.7, 5.0, 3.4], t: [-0.6, 3.85, 0], fov: 33, d: [0.25, -0.05, 0], ap: 40 },
  rods: { p: [1.5, 0.75, 4.1], t: [0.66, 0.95, 0], fov: 32, d: [-0.25, 0, 0], ap: 30 },
  teeth: { p: [5.9, 2.0, 2.3], t: [4.3, 0.85, 0.35], fov: 28, d: [-0.1, -0.1, 0], ap: 46 },
  face: { soft: 0.2, p: [-0.64, 2.25, 3.5], t: [-0.64, 2.25, 0], fov: 36, d: [0, 0, -0.2], ap: 26 },
  high: { p: [-4.4, 7.2, 5.0], t: [0.2, 2.0, 0], fov: 32, d: [0.3, -0.2, 0], ap: 18 },
  spine: { p: [5.2, 3.2, 6.2], t: [0.9, 1.9, 0], fov: 32, d: [-0.3, 0, -0.2], ap: 14 },
};
const O = {
  front: { p: [0, 1.85, 14], t: [0, 1.85, 0], h: 7.4 },
  iso: { p: [-6.4, 4.4, 8.6], t: [0.35, 2.05, 0], h: 7.3 },
  end: { p: [-14, 1.0, 2.75], t: [0, 1.0, 2.75], h: 5.3 },
  head: { p: [-1.28, 4.0, 14], t: [-1.28, 4.0, 0], h: 2.9 },
  plan: { p: [0.45, 14, 0.001], t: [0.45, 0, 0], h: 4.4, up: [0, 0, -1] },
  three: { p: [0, 2.6, 14], t: [0, 2.6, 0], h: 3.1 },
  roll: { p: [-3.4, 3.0, 12], t: [0.25, 3.35, 0], h: 9.8, up: [1, 0, 0] },
};
const S = (b0, b1, c, o = {}) => ({ b0, b1, k: 'S', ...C[c], ...o });
const D = (b0, b1, c, o = {}) => ({ b0, b1, k: 'L', d: [0, 0, 0], ...(O[c] ?? C[c]), ...o });
const END = [[0, 0, 1], [0.35, 1, 1]];

export const SHOTS = [
  D(0, 4, 'front', { axes: 1 }),
  D(4, 6, 'iso', { axes: 1 }), D(6, 8, 'end', { solo: 0, trace: 1, axes: 0 }), D(8, 10, 'head', { axes: 1 }), D(10, 11, 'plan'), D(11, 12, 'hero', { drift: 0 }),
  S(12, 16, 'hero'), S(16, 20, 'low'),
  S(20, 24, 'fly'), S(24, 28, 'crowns'), S(28, 32, 'tunnel'), S(32, 36, 'wide'),
  S(36, 38, 'one'), S(38, 40, 'spine'), S(40, 42, 'valves'), S(42, 44, 'low'), S(44, 46, 'rods'), S(46, 48, 'high'), S(48, 50, 'teeth'), S(50, 51, 'face'), S(51, 52, 'hero'),
  D(52, 56, 'end', { solo: 2, trace: 1 }), D(56, 58, 'three', { axes: 1 }), D(58, 59, 'end', { solo: 0, trace: 1, h: 3.9, t: [0, 1.0, 2.0], p: [-14, 1.0, 2.0] }), D(59, 59.5, 'head', { h: 2.4 }), D(59.5, 59.75, 'plan'), D(59.75, 60, 'low', { drift: 0 }),
  S(60, 62, 'low'), S(62, 64, 'crowns'), S(64, 66, 'teeth'), S(66, 67, 'tunnel'), S(67, 68, 'one'), S(68, 70, 'spine'), S(70, 71, 'rods'), S(71, 72, 'valves'), S(72, 73, 'wide'), S(73, 74, 'fly'), S(74, 75, 'high'), S(75, 76, 'hero'),
  D(76, 78, 'iso', { axes: 1 }), D(78, 84, 'iso', { axes: 1, unroll: 1 }), D(84, 92, 'roll', { axes: 2 }),
  D(92, 94, 'roll', { axes: 2, red: 1, h: 10.4, hz: 0.2 }), D(94, 96, 'roll', { axes: 2, red: 1, h: 6.0, t: [0, 4.75, 0], p: [-2.6, 4.55, 12] }), D(96, 98, 'iso', { axes: 2, red: 1, h: 14.4, t: [0.3, 4.0, 0], p: [-8, 6.3, 8], d: [1.6, 0, 1.2] }), D(98, 100, 'roll', { axes: 2, red: 1, h: 10.6 }),
  S(100, 104, 'hero', { p: [-4.6, 3.6, 13.5], t: [0.3, 3.3, 0], fov: 38, up: [1, 0, 0], d: [0, 0, -0.8], ap: 0 }), S(104, 106, 'wide', { p: [-7.6, 3.4, 9.4], t: [0.3, 2.1, 0], fov: 36, d: [0.7, 0, -0.5] }), S(106, 107.75, 'crowns', { p: [0.2, 6.6, 5.2], fov: 38, d: [0, -1.1, -1.5] }), S(107.75, 108, 'crowns'),
  S(108, 110, 'hero', { p: [-3.6, 3.0, 4.6], t: [0.1, 2.2, 0], fov: 38 }), S(110, 112, 'tunnel'), S(112, 114, 'crowns'), S(114, 115, 'teeth'), S(115, 116, 'low'), S(116, 118, 'one'), S(118, 120, 'fly'), S(120, 121, 'valves'), S(121, 122, 'rods'), S(122, 123, 'high'), S(123, 124, 'face'),
  S(124, 126, 'spine'), S(126, 127, 'low'), S(127, 128, 'crowns'), S(128, 130, 'wide'), S(130, 131, 'tunnel'), S(131, 132, 'teeth'), S(132, 133, 'one'), S(133, 134, 'fly'), S(134, 135, 'valves'), S(135, 136, 'face'), S(136, 137, 'low'), S(137, 138, 'rods'), S(138, 139, 'high'), S(139, 140, 'hero'),
  S(140, 144, 'crowns', { d: [-1.2, 0.2, 0], ember: 1 }), S(144, 147.875, 'face', { p: [-2.4, 2.9, 4.2], t: [-0.1, 2.3, 0], fov: 36, d: [0.5, 0, -0.9], ember: 1 }), S(147.875, 148, 'face'),
  S(148, 149, 'hero', { p: [-3.6, 3.0, 4.6], t: [0.1, 2.2, 0], fov: 38 }), D(149, 150, 'iso', { axes: 1 }), S(150, 151, 'tunnel'), D(151, 152, 'three', { axes: 1 }), S(152, 153, 'crowns'), D(153, 154, 'end', { solo: 0, trace: 1 }), S(154, 155, 'fly'), D(155, 156, 'plan'),
  S(156, 157, 'one'), D(157, 158, 'hero', { red: 1 }), S(158, 159, 'low'), D(159, 160, 'head', { red: 1 }), S(160, 161, 'teeth'), D(161, 162, 'iso', { red: 1, axes: 1 }), S(162, 163, 'high'), S(163, 164, 'spine'),
  ...Array.from({ length: 8 }, (_, i) => {
    const b = 164 + i;
    const s = ['wide', 'crowns', 'low', 'valves', 'fly', 'rods', 'tunnel', 'hero'][i];
    const l = ['iso', 'three', 'low', 'head', 'fly', 'plan', 'front', 'hero'][i];
    return [S(b, b + 0.5, s), D(b + 0.5, b + 1, l, { red: i % 2 === 0 ? 1 : 0, axes: ['iso', 'three', 'front'].includes(l) ? 1 : 0, drift: 0 })];
  }).flat(),
  D(172, 176, 'iso', { axes: 1 }), D(176, 178, 'front', { axes: 1 }), D(178, 180, 'end', { solo: 0, trace: 1 }), D(180, 184, 'iso', { axes: 1, h: 7.3 }), D(184, 200, 'iso', { axes: 1, h: 7.3, title: 1 }),
];

let K;
export const dbg = () => ({ K, render, BAR, THREE });
const REV = {};
export async function boot(canvas, scale) {
  M.load(await (await fetch('/events.json')).json());
  M.init();
  K = new Look(canvas, scale);
  const g = M.ign();
  REV.ps = FIRE.reduce((o, c, i) => ((o[c] = g[i][0]), o), []);
  const kk = M.times('kick');
  REV.ln = FIRE.reduce((o, c, i) => ((o[c] = kk[i][0] ?? kk[i]), o), []);
  const hc = M.times('hat_closed').filter((t) => t >= BAR * 8);
  REV.vl = FIRE.reduce((o, c, i) => ((o[c] = hc[i]), o), []);
  const u = M.outs();
  REV.off = FIRE.reduce((o, c, i) => ((o[c] = u[i + 6][0]), o), []);
}

function vis(t, m, s) {
  const b = t / BAR;
  const c = m.cyl;
  const k = m.kind;
  if (s.solo !== undefined) {
    if (k === 'camshaft' || k === 'flywheel' || k === 'main') return k === 'main' ? false : k === 'camshaft' && b > 8 && b < 176;
    if (c !== s.solo) return false;
  }
  if (b < 12) {
    if (k === 'piston' || k === 'rod' || k === 'wrist') return t >= REV.ps[c];
    if (k === 'liner' || k === 'cut') return t >= REV.ln[c];
    if (k === 'valve' || k === 'spring' || k === 'cam') return t >= REV.vl[c];
    if (k === 'camshaft') return b >= 8;
  }
  if (b >= 176) {
    if (k === 'valve' || k === 'spring' || k === 'cam' || k === 'camshaft') return false;
    if (b >= 180 && (k === 'liner' || k === 'cut')) return false;
    if (b >= 184 && (k === 'piston' || k === 'rod' || k === 'wrist')) return t < REV.off[c];
  }
  return true;
}

function explode(t) {
  const b = t / BAR;
  if (b < 78 || b >= 107.75) return [0, 0, 0, 0, 0, 0];
  if (b < 84) return Array(6).fill(0.42 * smooth((b - 78) / 6));
  if (b < 92) return Array(6).fill(lerp(0.42, 0.95, smooth((b - 84) / 8)));
  if (b < 100) return Array(6).fill(0.68 + 0.42 * M.lead(t));
  const o = [0, 0, 0, 0, 0, 0];
  const last = [-9, -9, -9, -9, -9, -9];
  for (const [a, c] of M.built(t)) {
    o[c]++;
    last[c] = a;
  }
  return o.map((n, c) => {
    const f = (k) => (1 - k / 13) ** 1.15;
    if (n === 0) return 1;
    const u = clamp((t - last[c]) / 0.09);
    return lerp(f(n - 1), f(n), 1 - (1 - u) ** 3);
  });
}

const heat = (b) => at([[100, 0], [107.7, 0.34], [108, 0.5], [124, 0.78], [139, 1], [140, 1], [147.8, 0.62], [148, 0.78], [171, 1.05]], b);

function camera(s, t, kick) {
  const n = clamp((t / BAR - s.b0) / (s.b1 - s.b0));
  let u = s.b1 - s.b0 > 3 ? smooth(n) * 0.6 + n * 0.4 : 1 - (1 - n) ** 1.8;
  if (s.drift === 0) u = 0;
  const p = s.p.map((x, i) => x + s.d[i] * u);
  const cam = s.h ? K.ocam : K.pcam;
  let up = s.up ?? [0, 1, 0];
  let tt = s.t;
  let h = s.h;
  let pp = p;
  if (s.unroll) {
    const w = smooth(n);
    const a = (w * Math.PI) / 2;
    up = [Math.sin(a), Math.cos(a), 0];
    pp = v3(O.iso.p, O.roll.p, w);
    tt = v3(O.iso.t, O.roll.t, w);
    h = lerp(O.iso.h, O.roll.h, w) * (1 + 0.3 * Math.sin(Math.PI * w));
  }
  if (s.h) {
    h *= 1 - 0.006 * kick;
    cam.left = (-h * W) / H / 2;
    cam.right = -cam.left;
    cam.top = h / 2;
    cam.bottom = -h / 2;
  } else cam.fov = s.fov * (1 - 0.014 * kick);
  cam.up.set(...up);
  cam.position.set(...pp);
  cam.lookAt(...tt);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
  return cam;
}

function overlay(s, t, cam, o) {
  const b0 = s.b0;
  const c = K.octx;
  c.clearRect(0, 0, W, H);
  const css = (a) => `rgb(${a.map((x) => Math.round(255 * x)).join(',')})`;
  const pr = (x, y, z) => {
    const v = new THREE.Vector3(x, y, z).project(cam);
    return [(v.x * 0.5 + 0.5) * W, (0.5 - v.y * 0.5) * H];
  };
  const ink = css(o.ink);
  const hot = css(o.hot);
  const ex = o.ex[0];
  if (s.trace) {
    const i = s.solo;
    const px = H / s.h;
    const org = pr(X(i), 0, 0);
    const yy = (a) => org[1] - pistonY(a) * px;
    const x0 = org[0] + 1.32 * px;
    const D = Math.min(t - s.b0 * BAR, 2.6);
    const sp = (W - x0) / 2.4;
    c.lineJoin = 'round';
    c.strokeStyle = ink;
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(org[0] + 0.56 * px, yy(o.theta - PHASE[i]));
    c.lineTo(x0, yy(o.theta - PHASE[i]));
    c.stroke();
    c.strokeStyle = hot;
    c.lineCap = 'round';
    const dt = 1 / 240;
    for (let d = 0; d < D; d += dt) {
      const q = t - d;
      const v = M.env(b0 >= 172 ? 'metal' : 'acid', q, 0.1);
      c.lineWidth = 2.5 + 15 * v;
      c.beginPath();
      c.moveTo(x0 + d * sp, yy(M.crank(q) - PHASE[i]));
      c.lineTo(x0 + (d + dt) * sp, yy(M.crank(Math.max(q - dt, s.b0 * BAR)) - PHASE[i]));
      c.stroke();
    }
    const f = 0.42;
    const pt = (a) => pr(X(i), lerp(R * Math.cos(a), pistonY(a), f), lerp(R * Math.sin(a), 0, f));
    c.lineCap = 'butt';
    c.strokeStyle = ink;
    c.lineWidth = 1.6;
    c.setLineDash([12, 8]);
    for (const g of [pt, (a) => pr(X(i), R * Math.cos(a), R * Math.sin(a))]) {
      c.beginPath();
      for (let k = 0; k <= 120; k++) c.lineTo(...g((k / 120) * Math.PI * 2));
      c.stroke();
    }
    c.setLineDash([]);
  }
  if (!s.axes) return;
  const top = DECK + 1.62 + ex * 4.6;
  const bot = -1.3 - ex * 1.5;
  for (let i = 0; i < 6; i++) {
    if (t >= BAR * 184 && t >= REV.off[i]) continue;
    const a = pr(X(i), top, 0);
    const b = pr(X(i), bot, 0);
    const n = Math.hypot(a[0] - b[0], a[1] - b[1]);
    const q = [(a[0] - b[0]) / n, (a[1] - b[1]) / n];
    const A = [a[0] + q[0] * 36, a[1] + q[1] * 36];
    const B = [b[0] - q[0] * 30, b[1] - q[1] * 30];
    const amp = s.axes === 2 ? 26 * o.string[i] : 0;
    c.strokeStyle = amp > 0.6 ? hot : ink;
    c.lineWidth = amp > 0.6 ? 1.6 + 2.4 * o.string[i] : 1.5;
    c.setLineDash(amp > 0.6 ? [] : [26, 6, 4, 6]);
    c.beginPath();
    const N = amp > 0.6 ? 160 : 1;
    for (let k = 0; k <= N; k++) {
      const w = k / N;
      const y = amp * Math.sin(Math.PI * w) * (0.72 * Math.sin(Math.PI * 3 * w) + 0.5 * Math.sin(Math.PI * 7 * w)) * Math.cos(o.st[i] * Math.PI * 2 * 14);
      c.lineTo(lerp(A[0], B[0], w) - q[1] * y, lerp(A[1], B[1], w) + q[0] * y);
    }
    c.stroke();
    c.setLineDash([]);
    const on = o.num[i];
    glyph(c, String(i + 1), a[0] + q[0] * 76 - 15, a[1] + q[1] * 76 + 21, 42, 4.2 + 6.5 * on, on > 0.12 ? hot : ink);
  }
}

export const shotAt = (t) => {
  const b = t / BAR + 1e-5;
  return SHOTS.find((s) => b >= s.b0 && b < s.b1) ?? SHOTS.at(-1);
};

export function render(time, frame = 0, force) {
  const t = M.warp(time);
  const b = t / BAR;
  const s = force ?? shotAt(t);
  const e = (n, d, f) => M.env(n, t, d, f);
  const kick = e('kick', 0.1);
  const clap = e('clap', 0.09);
  const theta = M.crank(t);
  const ex = explode(t);
  const inBreak = b >= 84 && b < 100;
  const f = inBreak ? M.arp(t, 0.11) : M.fire(t, 0.075);
  const slow = inBreak ? M.arp(t, 0.3) : M.fire(t, 0.26);
  const push = inBreak ? slow.map((x) => x * 0.2) : [0, 0, 0, 0, 0, 0];
  K.e.set(theta, ex, push);
  K.e.all.forEach((m) => (m.visible = s.k === 'S' ? true : vis(t, m, s)));
  const cam = camera(s, t, kick);
  if (s.k === 'L') {
    const red = s.red ? 1 : 0;
    const paper = red ? RED : WHITE;
    const ink = red ? WHITE : INK;
    const hot = red ? INK : RED;
    const tab = K.tab;
    const ac = e('acid', 0.12);
    const oh = e('hat_open', 0.09);
    const ch = e('hat_closed', 0.04);
    const dr = e('drive', 0.06, (x) => x[1] !== 37);
    for (const m of K.e.all) {
      let fill = paper;
      let w = 1.5;
      if (m.kind === 'piston') {
        const v = b >= 52 && b < 56 ? Math.max(f[m.cyl], ac) : f[m.cyl];
        fill = mix3(paper, hot, clamp(v * 1.5));
      }
      if (['web', 'pin', 'main', 'flywheel'].includes(m.kind)) w = 1.5 + 2.6 * kick;
      if (m.kind === 'rod') w = 1.5 + 2.0 * dr;
      if (m.kind === 'valve' || m.kind === 'spring') w = 1.3 + 1.6 * oh;
      if (m.kind === 'cam' || m.kind === 'camshaft') w = 1.3 + 1.6 * ch;
      if (m.kind === 'cut') w += 10;
      tab.set([...fill, w], m.lid * 4);
    }
    const st = M.arp(t, 1).map((v, i) => 0);
    overlay(s, t, cam, { ink, hot, ex, theta, acid: ac, num: f, string: inBreak ? M.arp(t, 0.22) : [0, 0, 0, 0, 0, 0], st: Array(6).fill(t) });
    if (s.title && time >= BAR * 188) {
      word(K.octx, 'ZÜNDFOLGE', 345, 330, 178, 25.5, `rgb(${RED.map((x) => Math.round(x * 255)).join(',')})`);
    }
    K.line(cam, { ink, paper });
    return;
  }
  const H0 = heat(b);
  const so = s.soft ?? 1;
  const bass = e('bass', 0.09);
  const horn = e('horn', 0.12);
  const oh = e('hat_open', 0.08);
  const ride = e('ride', 0.1);
  const ember = s.ember ? 1 : 0;
  for (let i = 0; i < 6; i++) {
    const h = Math.max(H0 * (ember ? 0.62 + 0.55 * slow[i] : 0.74 + 0.3 * slow[i]), 0.42 * slow[i] * (ember ? 0 : 1));
    K.mat.piston[i].userData.h.value = h;
    K.mat.liner[i].userData.h.value = H0 * (0.85 + 0.25 * slow[i]);
    K.mat.valve[i].userData.h.value = H0 * (0.8 + 0.3 * slow[i]);
  }
  const build = b >= 100 && b < 107.75;
  const dim = ember ? 0.1 : build ? at([[100, 0.5], [106, 0.35], [107.7, 0.2]], b) : 1;
  const base = ember ? 0.16 : build ? 1.0 : 0.78 + 0.22 * (1 - so) + 0.5 * so * kick;
  for (const m of K.mats) m.envMapIntensity = base * (H0 > 0.3 && !ember ? 0.8 : 1);
  K.mat.spring.envMapIntensity = K.mat.spring.envMapIntensity * (1 + 1.6 * oh);
  K.mat.crank.envMapIntensity *= 1 + 0.5 * ride + 0.7 * horn;
  K.key.intensity = 260 * dim * (0.35 + 0.25 * (1 - so) + 0.8 * so * kick);
  K.back.intensity = 300 * clap * dim * so;
  K.side.intensity = (50 * ride + 150 * horn) * dim * so;
  K.low.intensity = 26 * bass * (b >= 100 ? 1 : 0.55) * dim;
  const order = f.map((v, i) => [v, i]).sort((p, q) => q[0] - p[0]);
  K.fl.forEach((o, k) => {
    const [v, i] = order[k];
    const g = ember ? v * 0.12 : v;
    const p = K.e.chambers[i];
    o.l.position.set(p.x, p.y - 0.09, 0.12);
    o.l.intensity = 66 * g;
    o.sp.position.set(p.x, p.y - 0.06, 0.1);
    o.sp.scale.set(1.05 + 0.6 * g, 0.42 + 0.26 * g, 1);
    o.sp.material.color.setRGB(2.6 * g, 2.6 * g, 2.6 * g);
  });
  const black = (b >= 107.75 && b < 108) || (b >= 147.875 && b < 148);
  const target = new THREE.Vector3(...s.t).distanceTo(cam.position);
  K.steel({ focus: s.focus ?? target, ap: s.ap ?? 0, ex: black ? 0 : ember ? 1.25 : 1.5, seed: (frame % 97) * 0.37 });
}
