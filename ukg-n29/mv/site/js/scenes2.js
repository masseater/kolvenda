import { B, BAR, T, TAU, D, back, clamp, count, env, expo, hash, hit, inn, io, last, lerp, out, seg } from "./core.js";
import { PAL, blend, ink, mix } from "./ink.js";
import { P2, at, box, circ, clip, lg, line, path, poly, rect, rg, ring, rr, sampler, seglin, text } from "./draw.js";
import { TH, glyph, gw, word, widthOf } from "./letters.js";
import { blindBox, busFront, busSide, city, head, lamp, moon, rain, street } from "./props.js";
import { FACES, backs, bigEye, grip, hand, profile, standing } from "./people.js";
import { bump, chopAt, chopBlind, hands, interior, lyric, sky, surge, zoom } from "./scenes1.js";

export const COMBO = [
  { bg: "N", th: TH.road }, { bg: "Y", th: TH.black }, { bg: "K", th: TH.red }, { bg: "C", th: TH.red },
  { bg: "K", th: TH.yellow }, { bg: "S", th: TH.black }, { bg: "R", th: { a: "C", b: "R", l: "K", hi: "Y", dk: "K" } }, { bg: "C", th: TH.black },
];
const PLAN = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 3, 4, 1], [2, 1, 0, 6, 7]];
const ord = (k) => D.chop.filter((x) => x[4] === k.bar).findIndex((x) => x[0] === D.chop[k.i][0]);
export const pump = (t) => 1 + hit("kick", t, 0.09) * 0.03;
export function slam(c, k, t, q, { full = true, seedling = 0 } = {}) {
  const { bg, th } = COMBO[q], u = expo(k.dt / 0.2), drift = k.dt / Math.max(0.2, k.dur), h = Math.exp(-k.dt / 0.15);
  rect(c, 0, 0, 1920, 1080, lg(c, 0, 0, 0, 1080, [0, bg], [0.55, bg], [1, mix(bg, bg === "K" ? "N" : bg === "C" || bg === "Y" ? "O" : "K", 0.6)]));
  const n = k.w.length, crop = seedling % 4;
  const draw = (x, y, w, H, each) => word(c, k.w, x, y, w, H, t, th, h, each);
  if (n === 4 && crop === 0) draw(36, 36, 1848, 1008, (g, i) => void g.translate(0, (i % 2 ? 1 : -1) * (1 - u) * 1100));
  else if (n === 4 && crop === 1) zoom(c, 960, 540, lerp(1.9, 1.62, u) + drift * 0.08, () => draw(36 - 150 + drift * 60, 36, 1848, 1008, null), -0.06);
  else if (n === 4 && crop === 2) draw(36, 36, 1848, 1008, (g, i) => { const e = expo((k.dt - i * 0.028) / 0.16); g.translate(0, 1000); g.scale(1, Math.max(0.001, e)); g.translate(0, -1000); });
  else if (n === 4) for (let r = 0; r < 3; r++) at(c, 0, 0, 1, () => word(c, k.w, 36 + (r % 2 ? 1 : -1) * (1 - u) * 900 + (r - 1) * drift * 40, 24 + r * 350, 1848, 330, t + r, r === 1 ? th : TH[["black", "red", "blue"][(q + r) % 3]], h));
  else if (crop % 2 === 0) draw(60, 36, 1800, 1008, (g, i) => { if (i === 0 && k.w === "ON") { g.translate(500 - (1 - u) * 1500, 500); g.rotate((1 - u) * -5); g.translate(-500, -500); } else g.translate((1 - u) * (i ? 1 : -1) * 1300, 0); });
  else zoom(c, 960, 540, lerp(1.7, 1.18, u) + drift * 0.05, () => draw(60, 36, 1800, 1008, null), 0.04);
}
export function dash(c, t, b, kind) {
  const u = (b * 4 + 0.5) % 1;
  if (kind === 0) {
    sky(c);
    city(c, t * 500, 900, { seed: 11, lit: 0.3, s: 1.1 });
    rect(c, 0, 900, 1920, 180, "K");
    busSide(c, lerp(-1500, 300, io(u * 1.1)), 90 + bump(t) * 10, 1.75, { roll: t * 20, heads: [[4, 1], [5, 0]], ad: "STAY ON WITH ME" });
  } else if (kind === 1) {
    rect(c, 0, 0, 1920, 1080, "R");
    rect(c, 0, 0, 1920, 1080, lg(c, 0, 0, 0, 1080, [0, "K", 0], [1, "K", 0.9]));
    circ(c, 960, 700, 640, "K");
    circ(c, 960, 720, 540, "N");
    circ(c, 960, 720, 520, "K");
    circ(c, 960, 720, 340, lg(c, 700, 400, 1200, 1000, [0.2, "C"], [0.8, "N"]));
    circ(c, 960, 720, 240, "R");
    for (let k = 0; k < 10; k++) circ(c, 960 + Math.cos(t * 11 + (k / 10) * TAU) * 290, 720 + Math.sin(t * 11 + (k / 10) * TAU) * 290, 24, "K");
    circ(c, 960, 720, 80, "Y");
  } else if (kind === 2) {
    street(c, t * 26, { cy: 480, lit: 0.4 });
    busFront(c, 960, lerp(700, 1500, u), lerp(0.5, 1.9, u * u), { words: ["N29"], pos: 0 });
  } else {
    interior(c, t, t * 24, { flash: 0.4 });
    backs(c, 640, 640, 1.05, 1, { rimR: 0.9 });
    backs(c, 1290, 690, 1.05, 0, { rimL: 0.9, rot: -0.05 });
  }
}
export function big(c, t, b) {
  const k = chopAt(t), bar = Math.floor(b), i = ord(k);
  if (k.bar !== bar || k.dt > k.dur + 0.03) {
    if (k.bar !== bar && b % 1 > 0.14) return dash(c, t, b, 0), "night";
    dash(c, t, b, k.bar === 23 || k.bar === 75 ? 2 : k.bar % 4);
    return "night";
  }
  if (k.w === "UP") return ups(c, t, b);
  zoom(c, 960, 540, pump(t), () => slam(c, k, t, PLAN[bar % 4][i % PLAN[bar % 4].length], { seedling: (bar * 3 + i * (i === 1 ? 1 : 2)) % 4 === 1 && i !== 1 ? 0 : i === 1 ? 1 : bar % 4 === 3 ? 3 : bar % 2 ? 2 : 0 }));
  return "night";
}
export function ups(c, t, b) {
  const n = count("chop", T(Math.floor(b)) - 0.01, t), k = chopAt(t), f = b % 1 < 0.12 ? 0 : n - 1 + expo(k.dt / 0.18), H = 540;
  const cs = [["K", "yellow"], ["N", "road"], ["Y", "black"], ["C", "red"]];
  c.save();
  c.translate(0, f * H * 0.75);
  for (let r = -1; r < 9; r++) {
    const [bg, th] = cs[((r % 4) + 4) % 4], y = 540 - r * H;
    rect(c, 0, y, 1920, H + 2, lg(c, 0, y, 0, y + H, [0, bg], [0.6, bg], [1, mix(bg, bg === "K" ? "N" : bg === "Y" || bg === "C" ? "O" : "K", 0.6)]));
    for (let q = 0; q < 2; q++) word(c, "UP", 40 + q * 960, y + 30, 880, H - 60, t, TH[th], r === Math.round(f * 0.75) ? 1 : 0);
  }
  c.restore();
  const bob = Math.sin(t * 5) * 10;
  at(c, 960, 900 + bob - (b % 1) * 160, 1, () => {
    standing(c, -40, 0, 0.92, 1, { umb: 0, step: t * 3, arm: 0 });
    standing(c, 60, 0, 0.92, 0, { umb: 1, step: t * 3 + 1 });
  }, Math.sin(t * 3) * 0.08);
  return "night";
}
export function avenue(c, t, b) {
  if (b >= 31.12) return ups(c, t, b);
  const cam = (x) => x * 13 + surge("kick", x, 0.15) * 2.4, d = cam(t), cx = 960, cy = 500, f = 860;
  sky(c, "K", "N", 520);
  moon(c, 960, 380, 150, 1);
  city(c, 700, 512, { seed: 21, s: 0.34, lit: 0.4 });
  rect(c, 0, 505, 1920, 600, lg(c, 0, 505, 0, 1080, [0, "N"], [0.5, "K"]));
  const P = (x, y, z) => [cx + (x * f) / z, cy - ((y - 2.6) * f) / z];
  for (let k = 24; k >= 0; k--) {
    const z = k * 4 - (d % 4) + 1;
    if (z > 0.7) poly(c, [...P(-0.1, 0, z), ...P(0.1, 0, z), ...P(0.1, 0, z + 1.8), ...P(-0.1, 0, z + 1.8)], "C");
  }
  const items = [], i1 = last("chop", t).i;
  for (let i = i1; i > i1 - 9 && i >= 0; i--) {
    const [te, , w, , bar] = D.chop[i], z = 9 + cam(te) - d, nx = D.chop[i + 1];
    if (z > 1.1) items.push([z, 0, w.toUpperCase(), te, i, i < i1 ? expo((t - nx[0]) / 0.25) : 0]);
  }
  for (let k = Math.ceil(70 / 9); k >= 0; k--) items.push([k * 9 - (d % 9) + 0.4, 1]);
  items.sort((p, q) => q[0] - p[0]);
  for (const [z, kind, w, te, i, ap] of items) {
    if (kind) {
      for (const s of [-1, 1]) if (z > 1.2) {
        const [px, py] = P(s * 7.4, 0, z), [, ty] = P(0, 7, z);
        lamp(c, px, py, py - ty, clamp((z - 2) / 8), -s, 1);
      }
      continue;
    }
    const n = w.length, th = [TH.road, TH.red, TH.yellow, TH.blue][i % 4], hgt = 6.4, wd = { 4: 2.9, 2: 4.6 }[n], e = expo((t - te) / 0.2);
    [...w].forEach((g, j) => {
      const q = j - (n - 1) / 2, o = q * wd + Math.sign(q) * (n === 4 ? (Math.abs(q) < 1 ? 5.4 : 4.4) : 5) * ap, [x, y] = P(o, 0, z), s = (hgt * f) / z / 1000, sx = ((wd * 0.9) * f) / z / gw(g);
      c.save();
      c.translate(x - (gw(g) * sx) / 2, y);
      c.scale(sx, s * Math.max(0.001, e));
      c.translate(0, -1000);
      glyph(c, g, t, th, Math.exp(-(t - te) / 0.2), j);
      c.restore();
    });
  }
  return "night";
}
export function strips(c, t, b) {
  const k = chopAt(t), bar = Math.floor(b);
  let ev = k;
  const i = ord(k), n = k.w.length, alt = (k.bar + i) % 2;
  if (k.bar !== bar && b % 1 < 0.12) return dash(c, t, b, bar % 4), "night";
  const W = 1920 / n;
  [...k.w].forEach((g, j) => {
    const q = (i * 2 + j * 3 + bar) % 8, { bg, th } = COMBO[q], u = expo((k.dt - j * 0.03) / 0.2), dir = (j + alt) % 2 ? 1 : -1;
    c.save();
    c.beginPath();
    c.rect(j * W, 0, W + 1, 1080);
    c.clip();
    c.translate(j * W, (1 - u) * 1080 * dir);
    rect(c, 0, 0, W + 1, 1080, bg);
    rect(c, 0, 0, W + 1, 1080, lg(c, 0, 0, 0, 1080, [0.4, bg, 0], [1, bg === "K" ? "N" : bg === "C" || bg === "Y" ? "O" : "K", 0.6]));
    const s = Math.max((W * 1.02) / gw(g), 1.0) * 1.12;
    c.translate(W / 2, 540 + dir * (k.dt * 60 - 20));
    c.scale(n === 4 ? s * 0.86 : s * 0.94, s * 1.02);
    c.translate(-gw(g) / 2, -500);
    glyph(c, g, t, th, Math.exp(-k.dt / 0.2), j);
    c.restore();
    rect(c, j * W - 4, 0, 8, 1080, "K");
  });
  return "night";
}
export function duo(c, t, b) {
  const k = chopAt(t), bar = Math.floor(b), i = ord(k);
  if (k.w === "UP" && k.bar === bar) return ups(c, t, b);
  if (k.bar !== bar) return b % 1 < 0.13 ? (dash(c, t, b, 3), "night") : (dash(c, t, b, 0), "night");
  const u = expo(k.dt / 0.22), dr = k.dt * 40, bobA = bump(t) * 14;
  const bgs = [["Y", TH.black], ["N", TH.road], ["K", TH.yellow], ["C", TH.red]], [bg, th] = bgs[(i + (bar % 2) * 2) % 4];
  rect(c, 0, 0, 1920, 1080, lg(c, 0, 0, 0, 1080, [0, bg], [0.5, bg], [1, mix(bg, bg === "K" ? "N" : bg === "C" || bg === "Y" ? "O" : "K", 0.6)]));
  word(c, k.w, 36, 36, 1848, 1008, t, th, Math.exp(-k.dt / 0.2), (g, j) => void g.translate(0, (j % 2 ? 1 : -1) * (1 - u) * 900));
  const who = (i + bar) % 2;
  if (k.w === "STAY") at(c, who ? 1330 + (1 - u) * 700 + dr : 590 - (1 - u) * 700 - dr, 110 + bobA, who ? -0.98 : 0.98, () => profile(c, who, { light: 0.55 + 0.4 * (1 - u), mouth: Math.exp(-k.dt / 0.2) * 1.2, look: 0.5 }), 0, 0.98);
  else if (k.w === "ON") {
    rect(c, 0, 640, 1920, 74, "K");
    rect(c, 0, 648, 1920, 58, "Y");
    rect(c, 0, 648, 1920, 58, lg(c, 0, 648, 0, 706, [0.3, "R", 0], [1, "R", 0.9]));
    grip(c, 960 - lerp(900, 190, u), 672, 1.15, 1, 1);
    grip(c, 960 + lerp(900, 190, u), 672, 1.02, 0, -1);
  } else {
    at(c, lerp(-200, 330, u), 130 + bobA, 0.92, () => profile(c, 0, { light: 0.6, look: 1, eye: k.dt > 0.18 && k.dt < 0.26 ? 0 : 1 }));
    at(c, lerp(2120, 1590, u), 130 - bobA, -0.92, () => profile(c, 1, { light: 0.6, look: 1 }), 0, 0.92);
  }
  return "night";
}
export function panorama(c, t, b) {
  const p = b - 40, d = t * 420 + surge("kick", t, 0.2) * 40, bh = hit("bell", t, 0.5);
  sky(c, "K", "N", 900);
  moon(c, 1480 - p * 18, 250, 96, 0.34);
  city(c, 3000 + d * 0.12, 830, { seed: 31, s: 0.62, lit: 0.3, f: "N" });
  const k = chopAt(t);
  const L = [["O", 1], ["N", 1], ["M", 3], ["E", 3]], bar = Math.floor(b);
  if (k.bar === bar && b % 1 > 0.4) {
    const evs = D.chop.filter((x) => x[4] === bar && x[0] <= t), n = evs.length, twin = evs.every((x) => x[2] === "up");
    evs.forEach((e, j) => {
      if (j < n - 2) return;
      const u = back((t - e[0]) / 0.22), o = t - T(bar + 1, 0) + 0.22, w = e[2].toUpperCase(), y = 50 + (1 - u) * 900 + Math.max(0, o / 0.22) * 900;
      word(c, w, (twin ? j % 2 === 0 : e[2] === "on") ? 130 : 1000, y, 790, 660, t, w === "ME" || w === "UP" ? TH.yellow : TH.road, Math.exp(-(t - e[0]) / 0.3));
    });
  }
  city(c, d * 0.45, 900, { seed: 33, s: 0.86, lit: 0.22 + 0.3 * bh, tw: 0.3, f: mix("N", "K", 0.35), sh: "K", hmin: 120, hmax: 330 });
  rect(c, 0, 890, 1920, 200, "K");
  rect(c, 0, 960, 1920, 120, lg(c, 0, 960, 0, 1080, [0, "K"], [1, "N"]));
  for (let q = 0; q < 14; q++) rect(c, (((q * 200 - d * 1.1) % 2800) + 2800) % 2800 - 300, 1010, 96, 9, "C");
  const bob = bump(t, 0.14) * 16, bx = 420 + Math.sin(p * 0.7) * 60;
  busSide(c, bx + 90, 556, 0.84, { roll: d / 52, bob, heads: [[4, 1], [5, 0]], ad: "STAY ON WITH ME" });
  for (let q = 0; q < 3; q++) {
    const x = ((q * 1100 - d * 1.35) % 3300 + 3300) % 3300 - 500;
    lamp(c, x, 1064, 820, 0.8, 1, 0.9);
  }
  const sx = ((1700 - d * 1.35) % 6600 + 6600) % 6600 - 400;
  if (sx < 2300) {
    rect(c, sx + 60, 560, 10, 500, "K");
    rr(c, sx + 65, 560, 130, 160, 12, "C");
    rr(c, sx + 65, 560, 130, 44, [12, 12, 0, 0], "R");
    text(c, "N29", sx + 130, 680, 54, "K", { a: "center" });
    standing(c, sx - 60, 1066, 0.74, 1, { umb: 0, arm: 1, step: t * 9 });
  }
  return "night";
}
const pane = (c, x, y, w, h, f, on = 1) => {
  rr(c, x - 16, y - 16, w + 32, h + 32, 70, "K");
  c.save();
  c.beginPath();
  c.roundRect(x, y, w, h, 56);
  c.clip();
  c.translate(x, y);
  f(w, h);
  if (on < 1) rect(c, 0, 0, w, h, ink("K", 1 - on));
  c.restore();
};
export function windows(c, t, b) {
  const p = b - 48, seg2 = Math.min(3, Math.floor(p / 2)), l = (p % 2) / 2, bs = bump(t, 0.14);
  rect(c, 0, 0, 1920, 1080, "R");
  rect(c, 0, 0, 1920, 1080, lg(c, 0, 0, 0, 1080, [0, "O", 0.9], [0.13, "O", 0], [0.72, "K", 0], [1, "K", 0.9]));
  rect(c, 0, 872, 1920, 12, "C");
  chopBlind(c, 660, 912, 600, 120, t, "N29");
  const cityIn = (w, h, sp, sd) => (rect(c, 0, 0, w, h, lg(c, 0, 0, 0, h, [0, "K"], [1, "N"])), city(c, t * sp, h, { seed: sd, s: 0.9, lit: 0.35, x1: w, hmax: 520 }), rain(c, t, 40, { x1: w, y1: h, ang: 0.9, sp: 900, a: 0.6 }));
  const lampPass = (w, h, off) => {
    const x = (1 - ((t * 1.12 + off) % 1)) * 2.4 * w - 0.7 * w;
    poly(c, [x, 0, x + 160, 0, x - 40, h, x - 300, h], ink("Y", 0.4));
  };
  const A = (look, m = 0) => (w, h) => {
    rect(c, 0, 0, w, h, "Y");
    rect(c, 0, 0, w, h, lg(c, 0, 0, 0, h, [0, "O", 0.8], [0.5, "O", 0]));
    at(c, -40 + m + bs * 4, 90 + bs * 16, 0.68, () => profile(c, 0, { look, light: 0.5, eye: l > 0.5 && l < 0.54 ? 0 : 1 }));
    lampPass(w, h, 0);
  };
  const Bb = (look, m = 0) => (w, h) => {
    rect(c, 0, 0, w, h, "Y");
    rect(c, 0, 0, w, h, lg(c, 0, 0, 0, h, [0, "O", 0.8], [0.5, "O", 0]));
    at(c, w + 40 - m - bs * 4, 80 - bs * 12, -0.68, () => profile(c, 1, { look, light: 0.5, eye: l > 0.3 && l < 0.34 ? 0 : 1 }), 0, 0.68);
    lampPass(w, h, 0.3);
  };
  const H = (near) => (w, h) => {
    c.save();
    c.translate(w / 2 - 960 * 0.62, h / 2 - 500 * 0.62);
    c.scale(0.62, 0.62);
    rect(c, -500, -500, 3000, 2400, lg(c, 0, 0, 1920, 1080, [0, "N"], [1, "K"]));
    rect(c, -500, 470, 3000, 92, "Y");
    rect(c, -500, 470, 3000, 92, lg(c, 0, 470, 0, 562, [0, "C", 0.6], [0.3, "R", 0], [1, "R", 0.95]));
    grip(c, 960 - near, 510, 1.18, 1, 1);
    grip(c, 960 + near, 510, 1.05, 0, -1);
    c.restore();
  };
  const step = expo(l * 6), y = 110, h = 680, off = lt(b);
  function lt(bb) {
    return bb >= 55 ? [t > T(55, 4), t > T(55, 8), t > T(55, 12)].map((q) => (q ? 0 : 1)) : [1, 1, 1];
  }
  const slide = (i) => (1 - step) * (i % 2 ? 1 : -1) * 160;
  if (seg2 < 3) {
    const set = [[A(-0.4), (w, h) => cityIn(w, h, 300, 41), Bb(-0.4)], [A(0.9, 30), H(lerp(300, 200, io(l))), Bb(0.2, 10)], [Bb(0.9, 0), (w, h) => (cityIn(w, h, 180, 45), moon(c, w * 0.55, 200, 110, 0.9)), A(0.9, 0)]][seg2];
    set.forEach((f, i) => pane(c, 48 + i * 624, y + slide(i) * 0.3 + bs * (i % 2 ? -6 : 6), 576, h, f));
  } else {
    const close2 = io(l * 1.4);
    pane(c, 48, y, 576, h, (w, h) => cityIn(w, h, 300, 47), off[0]);
    pane(c, 672, y, 1200, h, (w, h) => {
      rect(c, 0, 0, w, h, "Y");
      rect(c, 0, 0, w, h, lg(c, 0, 0, 0, h, [0, "O", 0.8], [0.5, "O", 0]));
      at(c, lerp(-60, 50, close2), 90 + bs * 12, 0.72, () => profile(c, 0, { look: 1, light: 0.5 }));
      at(c, lerp(w + 60, w - 40, close2), 80 - bs * 12, -0.72, () => profile(c, 1, { look: 1, light: 0.5 }), 0, 0.72);
      lampPass(w, h, 0);
    }, Math.min(off[1] + off[2] * 0.45, 1));
  }
  if (b >= 55.75) rect(c, 0, 0, 1920, 1080, ink("K", io((b - 55.75) * 5)));
  return "night";
}
const drops = (c, t, n) => {
  for (let i = 0; i < n; i++) {
    const v = 20 + hash(i) * 90, x = ((hash(i * 3) * 2100 - t * v * 1.6) % 2100 + 2100) % 2100 - 90, y = hash(i * 7) * 1000 + Math.sin(t * 0.6 + i) * 18, r = 3 + hash(i * 11) * 9;
    c.beginPath();
    c.ellipse(x + r * 1.6, y, r * 3.4, r * 0.42, -0.06, 0, TAU);
    c.fillStyle = ink("S", 0.35);
    c.fill();
    circ(c, x, y, r, lg(c, x - r, y - r, x + r, y + r, [0, "N"], [0.6, "S"], [1, "C"]));
  }
};
export function glassPair(c, t, b) {
  const p = (b - 56) / 2;
  sky(c, "K", "N");
  city(c, 200 + t * 60, 1080, { seed: 51, s: 1.5, lit: 0.12, hmax: 420, f: mix("N", "K", 0.4) });
  circ(c, 960, 430, 900, rg(c, 960, 430, 100, 900, [0, "Y", 0.5 + 0.2 * hit("ep", t, 0.6)], [1, "Y", 0]));
  at(c, 130 + p * 40, 190, 1.02, () => profile(c, 0, { look: lerp(-0.2, 1, io(p * 2.4 - 0.4)), light: 0.6, eye: p > 0.42 && p < 0.46 ? 0 : 1 }));
  at(c, 1790 - p * 40, 180, -1.02, () => profile(c, 1, { look: lerp(-0.6, 1, io(p * 2.4 - 1)), light: 0.6 }), 0, 1.02);
  drops(c, t, 90);
  lyric(c, 56, t, 960, 190, 124, { a: "center" });
  return "night";
}
export function lampsweep(c, t, b) {
  const p = (b - 58) / 2, ph = (b * 2 + 0.38) % 1, sw = Math.exp(-(((ph - 0.5) / 0.17) ** 2));
  rect(c, 0, 0, 1920, 1080, lg(c, 0, 0, 1920, 0, [0, "K"], [1, "N"]));
  const x = lerp(2500, -900, ph);
  poly(c, [x, 0, x + 420, 0, x - 60, 1080, x - 760, 1080], lg(c, x - 700, 0, x + 400, 0, [0, "Y", 0], [0.5, "Y", 0.85], [1, "Y", 0]));
  at(c, 900 - p * 40, 120, 1.2, () => profile(c, 1, { look: 0.3, light: sw * 0.95, eye: 1 }));
  at(c, 420 + p * 50, 210, 1.16, () => profile(c, 0, { look: -0.1 + p * 0.5, light: sw, eye: 1 - 0.35 * sw }));
  lyric(c, 58, t, 90, 200, 128, { rows: [3, 2] });
  return "night";
}
export function sleepless(c, t, b) {
  const u = b - 60, notes = D.lead.find((l) => l[0] === 60)[1], tS = notes[4][1];
  let o = lerp(0.95, 0.12, io(clamp((t - T(60, 2)) / (tS - T(60, 2) - 0.1)) ** 0.8));
  if (t > tS - 0.02) o = lerp(0.12, 1.05, back((t - tS) / 0.22));
  if (u > 1.55 && u < 1.62) o = 0.1;
  zoom(c, 960, 520, 1 + u * 0.04, () => at(c, 260, 40, 1.12, () => bigEye(c, 0, { open: o, look: 0.1, inside: (x, y, r) => {
    rect(c, x - r, y - r, 2 * r, 2 * r, lg(c, 0, y - r, 0, y + r, [0, "K"], [1, "N"]));
    busFront(c, x, y + r * 0.8, 0.17, { words: ["N29"] });
  } })));
  rect(c, 0, 760, 1920, 320, lg(c, 0, 760, 0, 1080, [0, "K", 0], [0.7, "K", 0.92]));
  lyric(c, 60, t, 960, 1010, 132, { a: "center" });
  return "night";
}
const JOIN = "M609 257C500 205 330 250 300 420C270 610 520 680 556 500C590 330 420 90 690 84C850 80 880 170 960 170C1046 170 1060 34 960 34C860 34 874 170 960 170C1040 170 1090 84 1240 84C1500 90 1330 330 1364 500C1400 680 1650 610 1620 420C1590 250 1420 205 1311 257";
let RS = null;
const routeLine = () => {
  const face = (d, f) => {
    const s = sampler(d, 900), a = [];
    for (let i = 0; i <= 900; i++) {
      const [x, y] = s.at(i / 900);
      a.push(f(x, y));
      if (y > 1004 && i > 90) break;
    }
    return a;
  };
  const A = face(FACES[0], (x, y) => [900 - (654 - x) * 0.72, 120 + y * 0.72]).reverse(), Z = face(FACES[1], (x, y) => [1020 + (654 - x) * 0.72, 120 + y * 0.72]);
  const js = sampler(JOIN, 700), J = Array.from({ length: 701 }, (_, i) => js.at(i / 700).slice(0, 2));
  const pre = sampler("M-60 872H700C750 872 760 872 775 847", 160), P = Array.from({ length: 161 }, (_, i) => pre.at(i / 160).slice(0, 2)), post = sampler("M1145 847C1160 872 1170 872 1220 872H1990", 160), Q = Array.from({ length: 161 }, (_, i) => post.at(i / 160).slice(0, 2));
  const all = [...P, ...A, ...J, ...Z, ...Q], L = [0];
  for (let i = 1; i < all.length; i++) L.push(L[i - 1] + Math.hypot(all[i][0] - all[i - 1][0], all[i][1] - all[i - 1][1]));
  const n = 1600, tot = L[L.length - 1], R = [];
  for (let i = 0, j = 0; i <= n; i++) {
    const w = (tot * i) / n;
    while (j < L.length - 2 && L[j + 1] < w) j++;
    const f = (w - L[j]) / (L[j + 1] - L[j] || 1);
    R.push([lerp(all[j][0], all[j + 1][0], f), lerp(all[j][1], all[j + 1][1], f)]);
  }
  return { at: (u) => {
    const i = Math.min(n - 6, Math.floor(u * n)), p = R[i], q = R[i + 6];
    return [p[0], p[1], Math.atan2(q[1] - p[1], q[0] - p[0])];
  } };
};
export const warmRoute = () => (RS = RS || routeLine());
export function route(c, t, b) {
  warmRoute();
  const p = clamp((t - T(62, 0)) / (T(63, 15) - T(62, 0))), u = p * 0.75 + io(p) * 0.25;
  rect(c, 0, 0, 1920, 1080, "C");
  rect(c, 0, 0, 1920, 1080, rg(c, 960, 500, 500, 1300, [0, "O", 0], [1, "O", 0.7]));
  const n = 1594, m = Math.floor(u * n);
  const tr = (w, col, dx = 0, dy = 0) => {
    c.beginPath();
    for (let i = 0; i <= m; i++) {
      const [x, y] = RS.at(i / n);
      i ? c.lineTo(x + dx, y + dy) : c.moveTo(x + dx, y + dy);
    }
    c.lineWidth = w;
    c.lineCap = c.lineJoin = "round";
    c.strokeStyle = ink(col);
    c.stroke();
  };
  tr(24, "R");
  for (let k = 1; k < 26; k++) {
    const q = k / 26;
    if (q > u) break;
    const [x, y] = RS.at(q), e = back((u - q) * 30);
    circ(c, x, y, 19 * e, "K");
    circ(c, x, y, 10 * e, "C");
  }
  const [x, y, r] = RS.at(Math.min(u, 0.9999));
  if (u < 0.999) at(c, x, y, 1, () => {
    poly(c, [40, -14, 230, -80, 230, 80, 40, 14], lg(c, 40, 0, 230, 0, [0, "Y"], [1, "Y", 0]));
    rr(c, -64, -30, 128, 60, 12, "K");
    rr(c, -58, -24, 116, 48, 8, "R");
    rr(c, -44, -14, 78, 28, 5, "O");
  }, r);
  lyric(c, 62, t, 960, 1030, 132, { a: "center", col: "K", rows: [5] });
  return "night";
}
export function lean(c, t, b) {
  const p = (b - 64) / 2, k = io(p * 2.2 - 0.5);
  interior(c, t, 500 + t * 5, { lit: 0.3, lampOn: 0.8 });
  rr(c, 100, 790, 1720, 26, 13, "Y");
  rr(c, 100, 790, 1720, 26, 13, lg(c, 0, 790, 0, 816, [0.4, "R", 0], [1, "R", 0.9]));
  const br = Math.sin(t * 1.4) * 4;
  backs(c, lerp(760, 800, k), 650 + br, 1.12, 1, { rimR: 0.6, rot: lerp(0, 0.09, k) });
  backs(c, lerp(1230, 1112, k), lerp(690, 738, k) + br, 1.1, 0, { rimL: 0.3, rot: lerp(0, -0.34, k) });
  rect(c, 0, 0, 1920, 1080, rg(c, 960, 500, 500, 1200, [0, "K", 0], [1, "K", 0.8]));
  rect(c, 0, 0, 1920, 420, lg(c, 0, 0, 0, 420, [0, "K", 0.95], [0.5, "K", 0.7], [1, "K", 0]));
  lyric(c, 64, t, 960, 190, 132, { a: "center" });
  return "night";
}
export function lightsout(c, t, b) {
  const p = (b - 66) / 2, L = 1 - io(p * 1.05);
  sky(c, "K", "N");
  city(c, 5000 + t * 8, 640, { seed: 61, s: 0.5, lit: 0.55 * L ** 1.5, hmax: 420 });
  city(c, 900 + t * 16, 800, { seed: 62, s: 0.85, lit: 0.5 * L, hmax: 380, f: mix("N", "K", 0.3) });
  rect(c, 0, 795, 1920, 300, "K");
  busSide(c, lerp(-260, 1500, p), 640, 0.36, { roll: t * 10, bob: 0 });
  lyric(c, 66, t, 960, 250, 140, { a: "center" });
  return "night";
}
export function ooh(c, t, b) {
  const p = (b - 68) / 2, ns = D.lead.find((l) => l[0] === 68)[1];
  let q = 0;
  ns.forEach((n) => (q += io((t - n[1] + 0.05) / 0.35)));
  sky(c, "K", "N", 760);
  const mx = 960, my = 330;
  circ(c, mx, my, 620, rg(c, mx, my, 200, 620, [0, "Y", 0.35 + 0.4 * env("lead", t)], [1, "Y", 0]));
  circ(c, mx, my, 170 + q * 18, lg(c, mx - 200, my - 200, mx + 200, my + 200, [0.1, "C"], [1, "Y"]));
  rect(c, 0, 760, 1920, 320, lg(c, 0, 760, 0, 1080, [0, "N"], [1, "K"]));
  for (let i = 0; i < 26; i++) {
    const y = 780 + i * 12, w = (60 + i * 9 + Math.sin(t * 2 + i * 1.7) * 40) * (0.7 + 0.6 * env("lead", t));
    rect(c, mx - w + Math.sin(t * 1.3 + i) * 18, y, w * 2, 5, i % 3 ? "Y" : "C");
  }
  const by = 700;
  for (const x of [420, 1500]) {
    rect(c, x - 26, by - 330, 52, 420, "K");
    rect(c, x - 40, by - 350, 80, 26, "K");
  }
  const cab = (x0, y0, x1, y1, sag) => {
    c.beginPath();
    c.moveTo(x0, y0);
    c.quadraticCurveTo((x0 + x1) / 2, sag, x1, y1);
    c.lineWidth = 12;
    c.strokeStyle = ink("K");
    c.stroke();
    for (let k = 1; k < 20; k++) {
      const u = k / 20, y = (1 - u) ** 2 * y0 + 2 * u * (1 - u) * sag + u * u * y1, x = lerp(x0, x1, u);
      seglin(c, x, y, x, by, 3, "K");
    }
  };
  cab(420, by - 330, 1500, by - 330, by + 270);
  cab(-300, by - 60, 420, by - 330, by - 10);
  cab(1500, by - 330, 2220, by - 60, by - 10);
  busSide(c, lerp(250, 1250, p), by - 208, 0.42, { roll: t * 6 });
  rect(c, 0, by, 1920, 34, "K");
  rect(c, 0, by, 1920, 5, "S");
  return "night";
}
const button = (c, x, y, s, on) => at(c, x, y, s, () => {
  rect(c, -90, -1200, 180, 3000, "Y");
  rect(c, -90, -1200, 180, 3000, lg(c, -90, 0, 90, 0, [0, "R", 0.9], [0.4, "R", 0], [0.55, "C", 0.5], [0.7, "R", 0], [1, "R", 0.8]));
  rr(c, -170, -230, 340, 460, 60, "K");
  rr(c, -152, -212, 304, 424, 48, lg(c, -150, -212, 150, 212, [0, "R"], [1, mix("R", "K", 0.5)]));
  text(c, "STOP", 0, -120, 78, "C", { a: "center", sp: 4 });
  circ(c, 0, 40, 128, "K");
  circ(c, 0, 40 + on * 6, 112, rg(c, -30, 10, 10, 130, [0, on > 0.5 ? "C" : "S"], [0.5, on > 0.5 ? "Y" : "N"], [1, on > 0.5 ? "R" : "K"]));
});
export function finger(c, t, b) {
  const u = b - 70, pr = t >= T(71) - 0.02 ? 1 : 0, w = io(u / 0.95);
  rect(c, 0, 0, 1920, 1080, lg(c, 0, 0, 1920, 0, [0, "K"], [1, "N"]));
  const ph = (b * 1.0 + 0.3) % 1, x = lerp(2400, -900, ph);
  if (!pr) poly(c, [x, 0, x + 300, 0, x - 60, 1080, x - 560, 1080], ink("Y", 0.28));
  zoom(c, 1300, 540, 1 + u * 0.08, () => {
    if (pr) circ(c, 1440, 590, 900, rg(c, 1440, 590, 170, 900, [0, "R", 0], [0.05, "R", 0.75], [1, "R", 0]));
    button(c, 1440, 540, 1.25, pr);
    at(c, lerp(640, 990, w) + pr * 26 + Math.sin(t * 17) * 2.5 * (1 - pr), 640 + Math.sin(t * 2.2) * 6 * (1 - pr), 1.25, () => hand(c, 0, { press: pr }));
  });
  if (!pr) lyric(c, 70, t, 90, 210, 132, { rows: [2, 2] });
  if (b >= 71.25) {
    const e = back((b - 71.25) * 8);
    rect(c, 0, 0, 1920, 1080, "K");
    at(c, 960, 540, 0.9 + 0.1 * e, () => {
      rr(c, -860, -260, 1720, 520, 60, "R");
      rr(c, -860, -260, 1720, 520, 60, rg(c, 0, 0, 200, 1000, [0, "O", 0.6], [0.6, "R", 0], [1, "K", 0.7]));
      text(c, "STOPPING", 0, 108, 316, "C", { a: "center", sp: 4 });
    });
  }
  return "night";
}
export function alight(c, t, b) {
  const u = b - 72, k = chopAt(t), go = Math.max(0, u - 0.94) ** 2 * 3600, ch = k.bar >= 72 && k.bar < 74 && k.dt < k.dur + 0.06;
  sky(c, "K", "N", 900);
  city(c, 800, 880, { seed: 71, s: 1.05, lit: 0.16 });
  rect(c, 0, 870, 1920, 220, lg(c, 0, 870, 0, 1080, [0, "K"], [1, "N"]));
  const inWin = (w) => (cc) => {
    if (!ch) return;
    const n = w.length, i0 = 1;
    [...w].forEach((g, j) => {
      const i = n === 4 ? 4 - j : [3, 2][j], x = 34 + i * 156;
      rr(cc, x + 4, 58, 134, 110, 9, "K");
      cc.save();
      cc.translate(x + 71, 64);
      cc.scale(-1, 1);
      const s = Math.min(118 / gw(g), 0.098);
      cc.scale(s, 0.098);
      cc.translate(-gw(g) / 2, 0);
      glyph(cc, g, t, TH.yellow, 1, j);
      cc.restore();
    });
  };
  busSide(c, 2120 - go, 96, 1.86, { flip: true, roll: -go / 120, bob: ch ? 6 * Math.exp(-k.dt / 0.12) : 0, heads: [[5, 1]], ad: "", extra: inWin(k.w) });
  if (u > 0.94) rect(c, 0, 0, 1920, 1080, ink("K", 0));
  ripplesAt(c, t);
  const st = clamp(u / 0.5);
  standing(c, lerp(400, 560, io(st)), 1040, 0.94, 0, { umb: u > 1.02 ? 1 : 0, dir: u < 1.1 ? 1 : -1, step: st < 1 ? st * 14 : 0 });
  rain(c, t, 200, { a: 0.55, w: 3, seed: 90 });
  return "night";
}
const ripplesAt = (c, t) => {
  for (let i = 0; i < 14; i++) {
    const p = t * 0.9 + hash(i * 5), j = Math.floor(p), u = p - j, x = hash(i + j * 17) * 1920, y = lerp(950, 1070, hash(i * 3 + j * 11));
    c.beginPath();
    c.ellipse(x, y, 6 + u * 70, (6 + u * 70) * 0.24, 0, 0, TAU);
    c.lineWidth = 3;
    c.strokeStyle = ink("S", 0.8 * (1 - u));
    c.stroke();
  }
};
export function unpress(c, t, b) {
  const w = io((b - 75.25) / 0.22);
  rect(c, 0, 0, 1920, 1080, lg(c, 0, 0, 1920, 0, [0, "K"], [1, "N"]));
  zoom(c, 1300, 540, 1.06, () => {
    button(c, 1440, 540, 1.25, 0);
    at(c, lerp(980, 300, w), 640, 1.25, () => hand(c, 0, { press: 0 }));
  });
  return "night";
}
