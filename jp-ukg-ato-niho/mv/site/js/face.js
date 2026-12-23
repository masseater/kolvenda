import { clamp, lerp, voice, ss, rnd } from "./core.js";
import { sample } from "./plate.js";

const SH = { x: [86, 0, 0], n: [80, 3, 0], a: [82, 56, 1], i: [98, 17, 1], u: [46, 22, 0.2], e: [92, 30, 1], o: [58, 50, 0.3] };
export const mouthAt = (t, forced) => {
  const a = [0, 0, 0];
  for (const d of [-0.045, -0.015, 0.015, 0.045]) {
    const v = forced ? forced(t + d) : voice(t + d), s = SH[v.m] || SH.x, o = v.m === "x" || v.m === "n" ? 1 : 0.45 + 0.65 * clamp(v.o * 1.4);
    a[0] += lerp(86, s[0], o) / 4;
    a[1] += (s[1] * o) / 4;
    a[2] += (s[2] * o) / 4;
  }
  return a;
};
const path = (x, p, close = true) => {
  const s = sample(close ? [...p, p[0]] : p, p.length * 9);
  s.forEach((v, i) => (i ? x.lineTo(...v) : x.moveTo(...v)));
  if (close) x.closePath();
};
const FACE = [[176, -110], [182, -20], [174, 60], [152, 140], [108, 208], [50, 254], [-12, 270], [-66, 246], [-116, 194], [-148, 120], [-160, 50], [-156, -20], [-160, -110], [0, -190]];
const SKIN0 = [0.13, 0.08, 0.13, 0], SHADE0 = [0.52, 0.12, 0.12, 0.04], HAIR = [0.78, 0, 0, 0.90], LIP = [0.02, 0.76, 0.24, 0], LIPD = [0.12, 0.84, 0.24, 0.16];
export function girlFace(p, o) {
  const { t, m = [86, 0, 0], eye = 1, look = [0, 0], red = 0, side = 1, day = 0, blush = 0.2, lift = 0, smile = 0, glow = 0 } = o, SKIN = glow ? [0, 0.17, 0.17, 0] : SKIN0, SHADE = glow ? [0.12, 0.42, 0.26, 0.02] : SHADE0, sw = Math.sin(t * 1.3) * 3;
  const hairBack = [[0, -372], [150, -352], [246, -250], [276, -90], [272, 80], [262, 210], [224, 306], [150, 322], [120, 250], [-110, 250], [-150, 316], [-214, 296], [-246, 200], [-250, 60], [-244, -110], [-206, -262], [-120, -350]];
  p.fill(HAIR, (x) => path(x, hairBack.map(([a, b]) => [a + (b > 100 ? sw * ((b - 100) / 200) : 0), b])));
  const NECK = [[-74, 200], [-70, 330], [-96, 420], [104, 420], [92, 330], [100, 190]];
  p.fill(SHADE, (x) => path(x, NECK));
  p.fill(SKIN, (x) => path(x, FACE));
  p.save();
  p.clip((x) => path(x, FACE));
  p.fill(SHADE, (x) => path(x, [[200, -200], [196, 280], [40, 300], [92, 214], [128, 130], [140, 40], [150, -60], [120, -110]]), 0.85);
  for (let i = 0; i < 26; i++) {
    const y = -60 + i * 11.5, z = Math.max(0, y - 60) * 0.42, w = 34 + 26 * rnd(i, 3), x0 = 142 - z - w * (0.5 + 0.3 * rnd(i, 5));
    p.taper([[x0, y + 12], [x0 + w * 0.5, y + 5], [x0 + w, y]], 1.9, 0.6, [0.62, 0.16, 0.14, 0.12]);
  }
  p.fill(SHADE, (x) => path(x, [[-180, -120], [180, -120], [176, -66], [90, -78], [-10, -72], [-90, -80], [-170, -62]]), 0.9);
  if (red > 0.01) {
    const s = side;
    p.fill([0, 0.62, 0.22, 0], (x) => path(x, s > 0 ? [[200, -220], [210, 300], [40, 290], [86, 190], [104, 60], [96, -60]] : [[-190, -220], [-190, 280], [-40, 290], [-92, 200], [-112, 80], [-100, -60]]), red * 0.85);
  }
  if (blush > 0) for (const [x0, y0, r] of [[96, 74, 44], [-104, 74, 34]]) for (let i = 0; i < 5; i++) p.fill([0, 0.5, 0.18, 0], (x) => x.ellipse(x0, y0, r * (1 - i * 0.16), r * 0.52 * (1 - i * 0.16), 0, 0, 7), blush * 0.28);
  p.restore();
  const E = (cx, w, s) => {
    const cy = -8 + lift, h = 26 * eye, out = s;
    if (eye > 0.12) {
      const W = [[cx - (w / 2) * out, cy + 6], [cx - w * 0.2 * out, cy - h * 0.8], [cx + w * 0.16 * out, cy - h], [cx + (w / 2) * out, cy - 2], [cx + w * 0.12 * out, cy + 12 * eye + 4], [cx - w * 0.24 * out, cy + 11 * eye + 4]];
      p.fill([0.08, 0, 0.02, 0], (x) => path(x, W));
      p.save();
      p.clip((x) => path(x, W));
      p.fill([0.55, 0.28, 0.34, 0.55], (x) => x.ellipse(cx + look[0] * 14 - 4, cy - 4 + look[1] * 8, w * 0.205, 25, 0, 0, 7));
      p.fill([0.8, 0, 0, 0.98], (x) => x.ellipse(cx + look[0] * 14 - 4, cy - 4 + look[1] * 8, w * 0.105, 13, 0, 0, 7));
      p.fill([0.4, 0.1, 0.1, 0.35], (x) => x.rect(cx - w, cy - h - 10, w * 2, 15), 0.7);
      p.fill([0, 0, 0, 0], (x) => x.ellipse(cx + look[0] * 14 + 3, cy - 13 + look[1] * 6, 5, 6.5, 0, 0, 7));
      p.restore();
      p.taper([[cx - (w / 2) * out, cy + 12], [cx - w * 0.2 * out, cy + 11 * eye + 5], [cx + w * 0.14 * out, cy + 12 * eye + 5], [cx + (w / 2 - 6) * out, cy + 2]], 2.4, 0.8);
    }
    const c = eye > 0.12 ? -h : 9;
    p.taper([[cx - (w / 2 + 3) * out, cy + (eye > 0.12 ? 9 : 2)], [cx - w * 0.22 * out, cy + c * 0.8], [cx + w * 0.16 * out, cy + c], [cx + (w / 2 + 2) * out, cy - 3], [cx + (w / 2 + 14) * out, cy - (eye > 0.12 ? 9 : -2)]], 9);
    p.taper([[cx - w * 0.36 * out, cy + (eye > 0.12 ? -h - 6 : -14)], [cx + w * 0.1 * out, cy + (eye > 0.12 ? -h - 14 : -18)], [cx + (w / 2 + 6) * out, cy - 14]], 2.6, 0.75);
    for (let i = 0; i < 4; i++) p.taper([[cx + (w * 0.22 + i * w * 0.09) * out, cy + (c * (0.95 - i * 0.24)) - 1], [cx + (w * 0.28 + i * w * 0.11) * out, cy + c * (0.95 - i * 0.24) + (eye > 0.12 ? -6 : 8)]], 2.4);
    p.taper([[cx - w * 0.5 * out, cy - 62], [cx + w * 0.05 * out, cy - 74], [cx + w * 0.62 * out, cy - 58]], 8, 0.85, [0.7, 0, 0, 0.8]);
  };
  E(82, 96, 1);
  E(-88, 78, -1);
  p.taper([[-38, -12], [-40, 34], [-52, 78], [-56, 92], [-44, 101]], 4.2);
  p.taper([[-20, 100], [-8, 103], [2, 96]], 3.4, 0.9);
  p.taper([[-40, 102], [-33, 106], [-26, 103]], 3, 0.7);
  const [w, h, th] = m, mx = -22, my = 164, L = mx - w * 0.46, R = mx + w * 0.54, up = my - h * 0.36, dn = my + h * 0.64;
  if (h > 5) {
    const IN = [[L + 6, my], [mx - w * 0.2, up], [mx, up + 2], [mx + w * 0.24, up], [R - 6, my], [mx + w * 0.22, dn], [mx, dn + 2], [mx - w * 0.2, dn]];
    p.fill([0.5, 0.66, 0.2, 0.72], (x) => path(x, IN));
    p.save();
    p.clip((x) => path(x, IN));
    if (th > 0.05) p.fill([0.05, 0, 0.06, 0], (x) => x.roundRect(L + 8, up - 8, R - L - 16, 8 + Math.min(13, h * 0.42) * th, 6));
    if (h > 26) p.fill([0.05, 0.72, 0.22, 0.1], (x) => x.ellipse(mx + 3, dn + 7, w * 0.27, h * 0.28, 0, 0, 7));
    p.restore();
  }
  p.fill(LIPD, (x) => path(x, [[L - smile * 3, my + 1 - smile * 9], [mx - w * 0.26, up - 11], [mx - w * 0.07, up - 15], [mx + 2, up - 10], [mx + w * 0.13, up - 15], [mx + w * 0.32, up - 10], [R + smile * 3, my + 1 - smile * 9], [mx + w * 0.24, up + 2], [mx, up + 4], [mx - w * 0.2, up + 2]]));
  p.fill(LIP, (x) => path(x, [[L + 4 - smile * 4, my + 1 - smile * 8], [mx - w * 0.2, dn - 1], [mx, dn + 1], [mx + w * 0.22, dn - 1], [R - 4 + smile * 4, my + 1 - smile * 8], [mx + w * 0.27, dn + 15], [mx + 2, dn + 21], [mx - w * 0.24, dn + 15]]));
  p.fill([0, 0.12, 0.05, 0], (x) => x.ellipse(mx + 9, dn + 9, w * 0.13, 3.2, 0.05, 0, 7), 0.8);
  if (h <= 5) p.taper([[L - 3 - smile * 6, my - 1 - smile * 11], [mx - w * 0.2, my + 2 + smile * 2], [mx, my + smile * 3], [mx + w * 0.22, my + 2 + smile * 2], [R + 3 + smile * 6, my - 2 - smile * 11]], 4.4);
  else p.key(2.2, (x) => path(x, [[L, my], [mx - w * 0.2, up], [mx, up + 2], [mx + w * 0.24, up], [R, my]], false), 0.8);
  p.taper([[mx - 18, dn + 31], [mx + 2, dn + 36], [mx + 20, dn + 31]], 3, 0.6);
  p.key(3.4, (x) => path(x, FACE.slice(1, 12), false));
  p.fill(HAIR, (x) => {
    x.moveTo(-200, 10);
    [[-200, -140], [-176, -250], [-50, -338], [90, -334], [206, -230], [214, -60], [206, 40], [190, -20], [180, -74]].forEach((v) => x.lineTo(...v));
    x.lineTo(176, -104);
    x.quadraticCurveTo(0, -122, -166, -104);
    x.lineTo(-178, -30);
    x.closePath();
  });
  for (let i = 0; i < 44; i++) {
    const x0 = 180 - i * 8.1, q = rnd(i, 21), y1 = -78 + 12 * q + 0.0004 * x0 * x0 - (i % 9 === 4 ? 14 : 0), w = 11 + 5 * rnd(i, 23), d = (rnd(i, 22) - 0.5) * 7;
    p.fill(HAIR, (x) => (x.moveTo(x0 - w * 0.62, -128), x.quadraticCurveTo(x0 - w * 0.5, y1 - 14, x0 + d, y1), x.quadraticCurveTo(x0 + w * 0.5, y1 - 14, x0 + w * 0.62, -128), x.closePath()));
  }
  for (const s of [1, -1]) {
    const X = s > 0 ? [186, 214, 250, 272] : [-164, -190, -220, -248];
    p.fill(HAIR, (x) => path(x, [[X[0], -130], [X[0] - s * 2, 20], [X[0] - s * 14 + sw * 0.4, 150], [X[0] - s * 34 + sw, 246], [X[0] + s * 4 + sw, 310], [X[2] + sw, 300], [X[3] - s * 4 + sw * 0.4, 170], [X[3], -40], [X[2], -180]]));
    for (let i = 0; i < 22; i++) {
      const g = rnd(i, s + 4), k = 6 + g * 74, y0 = -120 + 230 * rnd(i, 9), y1 = y0 + 90 + 170 * rnd(i, 12), yy = [0, 0.35, 0.7, 1].map((v) => Math.min(296, lerp(y0, y1, v)));
      p.taper(yy.map((y) => [X[0] + s * (k + (y > 120 ? -(y - 120) * 0.10 * (1 - g) : 0)) + sw * clamp(y / 280), y]), 1.2 + 1.6 * rnd(i, 14), 0.75, [0.84, 0, 0, 0.38]);
    }
  }
  for (let i = 0; i < 34; i++) {
    const a = -1.35 + i * 0.08 + 0.05 * rnd(i, 2), h = (u) => [Math.sin(a) * lerp(30, 190, Math.sin(u * 1.5)) + 8, lerp(-338, -92, u ** 1.25)], u0 = 0.55 * rnd(i, 6), u1 = Math.min(1, u0 + 0.25 + 0.35 * rnd(i, 7));
    p.taper([h(u0), h(lerp(u0, u1, 0.35)), h(lerp(u0, u1, 0.7)), h(u1)], 1.2 + 1.5 * rnd(i, 8), 0.75, [0.84, 0, 0, 0.38]);
  }
  scarf(p, day);
}
function scarf(p) {
  const O = [0.10, 0.16, 0.76, 0], S = [0.48, 0.16, 0.66, 0.16];
  p.fill([0.05, 0.02, 0.12, 0], (x) => path(x, [[-420, 660], [-330, 470], [-190, 400], [200, 400], [350, 470], [450, 660]]));
  p.key(3.4, (x) => path(x, [[-420, 660], [-330, 470], [-190, 400]], false));
  p.key(3.4, (x) => path(x, [[200, 400], [350, 470], [450, 660]], false));
  const A = [[-212, 318], [-150, 292], [-60, 312], [30, 322], [120, 300], [206, 290], [250, 336], [236, 398], [130, 432], [10, 444], [-120, 432], [-226, 392]];
  p.fill(O, (x) => path(x, A));
  p.save();
  p.clip((x) => path(x, A));
  p.fill(S, (x) => path(x, [[-250, 380], [-120, 404], [10, 412], [130, 402], [270, 360], [270, 470], [-250, 470]]));
  for (let j = 0; j < 9; j++) for (let i = -17; i < 18; i++) {
    const x = i * 15 + (j % 2 ? 7 : 0), y = 292 + j * 17 + 0.0009 * x * x * (j < 5 ? -1 : 0.4);
    p.line([0.42, 0.18, 0.66, 0.28], 2, (q) => (q.moveTo(x - 6, y - 5), q.quadraticCurveTo(x, y + 8, x + 6, y - 5)), 0.55);
  }
  p.restore();
  p.key(3.6, (x) => path(x, A));
  const B = [[-150, 398], [-60, 416], [-40, 520], [-52, 700], [-178, 700], [-168, 520]];
  p.fill(O, (x) => path(x, B));
  p.save();
  p.clip((x) => path(x, B));
  for (let j = 0; j < 18; j++) for (let i = 0; i < 10; i++) {
    const x = -176 + i * 15 + (j % 2 ? 7 : 0), y = 410 + j * 17;
    p.line([0.42, 0.18, 0.66, 0.28], 2, (q) => (q.moveTo(x - 6, y - 5), q.quadraticCurveTo(x, y + 8, x + 6, y - 5)), 0.55);
  }
  p.fill(S, (x) => path(x, [[-190, 392], [-20, 392], [-40, 442], [-180, 436]]), 0.7);
  p.restore();
  p.key(3.6, (x) => path(x, B));
}
