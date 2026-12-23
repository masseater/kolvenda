import { B, BAR, T, TAU, D, back, clamp, count, env, expo, hash, hit, inn, io, last, lerp, out, seg } from "./core.js";
import { PAL, blend, ink, mix } from "./ink.js";
import { P2, at, box, circ, clip, lg, line, path, poly, rect, rg, ring, rr, seglin, text } from "./draw.js";
import { TH, glyph, gw, word, widthOf } from "./letters.js";
import { blindBox, busFront, busSide, city, head, lamp, moon, rain, street } from "./props.js";
import { backs, bigEye, grip, hand, profile, standing } from "./people.js";

export const sky = (c, a = "K", b = "N", h = 1080) => rect(c, 0, 0, 1920, h, lg(c, 0, 0, 0, h, [0, a], [1, b]));
export const surge = (k, t, tau = 0.12) => {
  const l = last(k, t);
  return l.i + 1 - Math.exp(-Math.min(l.dt, 5) / tau);
};
export const bump = (t, d = 0.16) => {
  const l = last("bass", t);
  return l.i < 0 ? 0 : Math.exp(-l.dt / d);
};
export const chopAt = (t) => {
  const l = last("chop", t);
  if (l.i < 0) return null;
  const [t0, dur, w, m, bar] = l.e;
  return { i: l.i, dt: l.dt, dur, w: w.toUpperCase(), m, bar, on: l.dt < dur + 0.05, st: Math.round((t0 - T(bar)) / B - 0.1) };
};
export const zoom = (c, x, y, s, f, rot = 0) => {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  if (rot) c.rotate(rot);
  c.translate(-x, -y);
  f();
  c.restore();
};
export function chopBlind(c, x, y, w, h, t, idle = "") {
  const k = chopAt(t), pos = k ? k.i : -1, show = k && k.dt < k.dur + 0.35;
  const cur = show ? k.w : idle, prev = k && show ? (k.dt < 0.5 && D.chop[k.i - 1] && D.chop[k.i][0] - D.chop[k.i - 1][0] < 0.8 ? D.chop[k.i - 1][2].toUpperCase() : idle) : k ? k.w : idle;
  const u = show ? expo(k.dt / 0.16) : k ? expo((k.dt - k.dur - 0.35) / 0.2) : 1;
  rr(c, x - 14, y - 14, w + 28, h + 28, 16, "K");
  blindBox(c, x, y, w, h, [prev, cur], Math.min(u, 0.9999), { col: "Y" });
}
const WORDS = { "-": "" };
export const SUNG = {
  stay: [["Stay", 0], ["on", 1], ["with", 2], ["me", 3]],
  till: [["Till", 0], ["the", 1], ["lights", 2], ["come", 3], ["up", 4]],
  we: [["We", 0], ["don’t", 1], ["need", 2], ["to", 3], ["sleep", 4]],
  take: [["Take", 0], ["the", 1], ["long", 2], ["way", 3], ["round", 4]],
};
const KEY = { 4: "stay", 56: "stay", 58: "till", 60: "we", 62: "take", 64: "stay", 66: "till", 70: "stay", 100: "stay", 104: "take", 108: "stay" };
export function lyric(c, bar, t, x, y, size, { col = "C", a = "left", hold = 1e9, rows = null, lh = 0.98 } = {}) {
  const notes = D.lead.find((l) => l[0] === bar)[1].filter((n) => n[0] !== "-"), ws = SUNG[KEY[bar]];
  if (t > hold) return;
  const R = rows || [ws.length];
  let k = 0;
  c.font = `700 ${size}px Cabin`;
  c.letterSpacing = "0px";
  R.forEach((n, r) => {
    const part = ws.slice(k, k + n), sp = size * 0.24;
    c.font = `700 ${size}px Cabin`;
    const wd = part.map((p) => c.measureText(p[0]).width), tot = wd.reduce((q, v) => q + v + sp, -sp);
    let q = a === "center" ? x - tot / 2 : a === "right" ? x - tot : x;
    part.forEach(([s, ni], j) => {
      const dt = t - notes[ni][1] + 0.03;
      if (dt > 0) {
        const u = expo(dt / 0.35);
        c.globalAlpha = Math.min(1, dt / 0.06);
        text(c, s, q, y + r * size * lh + (1 - u) * size * 0.22, size, col);
        c.globalAlpha = 1;
      }
      q += wd[j] + sp;
    });
    k += n;
  });
}
const flag = (c, x, y, s) => at(c, x, y, s, () => {
  rect(c, -6, -760, 12, 760, "K");
  rr(c, 6, -756, 190, 230, 18, "C");
  rr(c, 6, -756, 190, 64, [18, 18, 0, 0], "R");
  text(c, "N29", 101, -578, 82, "K", { a: "center" });
  rr(c, 6, -756, 190, 230, 18, lg(c, 0, -756, 190, -526, [0.4, "N", 0], [1, "N", 0.75]));
});
const ripples = (c, t, n, x0, x1, y0, y1, k = "S") => {
  for (let i = 0; i < n; i++) {
    const p = t * 0.9 + hash(i * 5), j = Math.floor(p), u = p - j, x = lerp(x0, x1, hash(i + j * 17)), y = lerp(y0, y1, hash(i * 3 + j * 11));
    c.beginPath();
    c.ellipse(x, y, 6 + u * 60, (6 + u * 60) * 0.26, 0, 0, TAU);
    c.lineWidth = 3;
    c.strokeStyle = ink(k, 0.8 * (1 - u));
    c.stroke();
  }
};
export function stop(c, t, b) {
  const u = b / 2, on = 0.5 + 0.5 * Math.min(1, hit("ep", t, 0.9)) * (t < 0.05 ? t / 0.05 : 1) * io(t / 0.2);
  sky(c);
  zoom(c, 960, 880, lerp(1, 1.16, io(u * 0.6)), () => {
    city(c, 200 + t * 6, 886, { seed: 5, s: 0.62, lit: 0.13 });
    rect(c, -200, 880, 2400, 400, lg(c, 0, 880, 0, 1080, [0, "K"], [1, "N"]));
    rect(c, -200, 880, 2400, 26, "K");
    rain(c, t, 170, { a: 0.4 });
    lamp(c, 800, 930, 720, on);
    standing(c, 935, 946, 0.62, 0, {});
    flag(c, 1210, 950, 0.72);
    ripples(c, t, 16, 200, 1800, 930, 1070);
  });
  return "night";
}
export function title(c, t, b) {
  sky(c, "K", "N", 1300);
  const e = [[2, 0], [2, 6], [2, 11]];
  city(c, 900 + t * 10, 960, { seed: 9, s: 0.7, lit: 0.1, f: "N" });
  zoom(c, 960, 960, 1 + 0.05 * io((b - 2) / 2), () =>
    word(c, "N29", 250, 170, 1420, 800, t, TH.road, 0.3 + 0.7 * hit("bell", t, 0.5), (g, i) => {
      const u = expo((t - T(...e[i])) / 0.7);
      if (u <= 0) return false;
      g.translate(0, (1 - u) * 1100);
    }));
  rect(c, 0, 962, 1920, 200, "K");
  rect(c, 0, 962, 1920, 5, ink("S", 0.6));
  c.save();
  c.globalAlpha = 0.3;
  c.translate(0, 1926);
  c.scale(1, -1);
  c.beginPath();
  c.rect(0, 840, 1920, 122);
  c.clip();
  word(c, "N29", 250, 170, 1420, 800, t, TH.road, 0.3, (g, i) => (t < T(...e[i]) + 0.3 ? false : 0));
  c.restore();
  rain(c, t, 170, { a: 0.45, seed: 40 });
  return "night";
}
export function wait(c, t, b) {
  const u = seg(b, 4, 6), g = io(u);
  sky(c, "K", "N");
  circ(c, 1700, 780, 240 + g * 900, rg(c, 1700, 780, 0, 240 + g * 900, ...[0, 0.2, 0.4, 0.6, 0.8, 1].map((q) => [q, "Y", (0.5 + 0.5 * g) * (1 - q) ** 2.4])));
  rain(c, t, 200, { a: 0.5, seed: 80 });
  for (const s of [-1, 1]) circ(c, 1700 + s * (40 + g * 60), 780, 16 + g * 40, "C");
  at(c, 230 - g * 30, 150, 0.95 + g * 0.05, () => {
    path(c, "M-420 150C-300 -260 160 -330 420 -300C760 -260 960 -60 1010 170C900 96 780 96 690 176C590 100 460 100 360 176C250 100 120 100 20 176C-80 100 -200 90 -420 150Z", "K");
    path(c, "M-420 150C-300 -260 160 -330 420 -300C760 -260 960 -60 1010 170C900 96 780 96 690 176C590 100 460 100 360 176C250 100 120 100 20 176C-80 100 -200 90 -420 150Z", lg(c, 200, -320, 500, 180, [0, "S", 0.6], [0.5, "N", 0.6], [1, "K", 0]));
    seglin(c, 700, 170, 640, 1200, 22, "K");
    profile(c, 0, { look: lerp(-0.4, 1, io((b - 4.6) * 2)), light: 0.15 + 0.8 * g, eye: b > 4.5 && b < 4.56 ? 0 : 1 });
  });
  lyric(c, 4, t, 1290, 250, 112, { col: "C", rows: [2, 2] });
  return "night";
}
export function arrive(c, t, b) {
  const u = seg(b, 6, 7.92), s = 0.1 * 28 ** (u ** 1.5), y = lerp(560, 1080, clamp((s - 0.1) / 1.1)) + Math.max(0, s - 1.1) * 300;
  sky(c, "K", "N", 560);
  street(c, 40 + t * 0.4, { cy: 540, lampGap: 11, lit: 0.22, seed: 3 });
  rain(c, t, 180, { a: 0.45, seed: 12 });
  busFront(c, 960, y, s, { words: ["", "28", "29", "N29"], pos: b < 6.5 ? 0 : b < 7 ? 1 + Math.min(0.999, expo((b - 6.5) * 9)) - 1 + 0 : 2 + Math.min(0.999, expo((b - 7) * 6)), beam: 1, bob: hit("snare", t, 0.1) * -8 });
  return "night";
}
export function pass(c, t, b) {
  const u = clamp((b - 8) / 1.9), d = 1 - (1 - u) ** 2.2, x = lerp(4300, 2060, d);
  sky(c, "K", "N", 900);
  city(c, 500 + d * 60, 900, { seed: 7, lit: 0.18, s: 1.1 });
  rect(c, 0, 890, 1920, 200, "K");
  const k = Math.max(0, Math.sin(clamp((b - 9.85) / 0.15) * Math.PI));
  busSide(c, x, 40 + k * 10, 2.2, { flip: true, roll: x / 150, beam: 0.9, heads: [[4, 1]], bob: -5 * hit("kick", t), ad: "", blind: "N29" });
  rain(c, t, 200, { a: 0.5, w: 3, len: 90, ang: 0.16 - (1 - u) * 0.4 });
  return "night";
}
export function board(c, t, b) {
  const op = back((t - T(10, 4)) / 0.35) * (b > 10.25) - back((t - T(11, 12)) / 0.25) * (b >= 11.75), o = clamp(op, 0, 1.05);
  rect(c, 0, 0, 1920, 1080, "R");
  rect(c, 0, 0, 1920, 1080, lg(c, 0, 0, 1920, 0, [0, "K", 0.75], [0.25, "K", 0], [0.75, "K", 0], [1, "K", 0.85]));
  rect(c, 0, 118, 1920, 14, "C");
  rect(c, 0, 0, 1920, 118, lg(c, 0, 0, 0, 118, [0, "O", 0.9], [0.8, "O", 0]));
  rr(c, 610, 180, 700, 900, 26, "K");
  box(c, 634, 204, 652, 900, () => {
    rect(c, 634, 204, 652, 900, lg(c, 634, 0, 1286, 0, [0, mix("Y", "O", 0.5)], [0.5, "Y"], [1, "C"]));
    for (let k = 0; k < 4; k++) rect(c, 980 + k * 60, 960 - k * 100, 500, 100, lg(c, 0, 960 - k * 100, 0, 1060 - k * 100, [0, k % 2 ? "O" : "R"], [1, "K"]));
    seglin(c, 960, 200, 960, 1000, 20, "R");
    const w = clamp((b - 10.5) / 1.15);
    if (b > 10.45) standing(c, lerp(560, 1390, w), 1050 - Math.max(0, Math.floor((w - 0.45) * 7)) * 100 - Math.abs(Math.sin(w * 22)) * 10, 1.28, 0, { umb: 0, step: w * 22 });
  });
  for (const s of [-1, 1]) {
    const w = 326 * (1 - o * 0.86), x = s < 0 ? 634 : 1286 - w;
    rr(c, x, 204, w, 900, 8, "K");
    if (w > 60) {
      rr(c, x + 24, 236, w - 48, 780, 14, lg(c, x, 236, x + w, 900, [0, "S"], [0.5, "N"], [1, "K"]));
      rect(c, s < 0 ? x + w - 16 : x + 4, 540, 12, 200, "Y");
    }
  }
  if (o > 0.02) poly(c, [634, 1080, 1286, 1080, 1500, 1200, 420, 1200], ink("Y", o));
  chopBlind(c, 720, 30, 480, 76, t, "N29");
  return "night";
}
export function stairs(c, t, b) {
  rect(c, 0, 0, 1920, 1080, "K");
  const n = 14, k = surge("oh", t, 0.07), rot = -k * (TAU / n) * 0.5;
  const cx = 960, cy = 540;
  zoom(c, cx, cy, 1 + 0.22 * (b - 12) / 2 + hit("kick", t) * 0.02, () => {
    for (let i = 0; i < n * 2; i++) {
      const a0 = rot + (i / n) * TAU, a1 = a0 + TAU / n + 0.01, layer = i < n ? 0 : 1, R = layer ? 640 : 1400, col = layer ? (i % 2 ? "R" : "O") : i % 2 ? "N" : "S";
      const q = layer ? -a0 : a0, r = layer ? -a1 : a1;
      c.beginPath();
      c.moveTo(cx, cy);
      c.arc(cx, cy, R, q, r, layer === 1);
      c.closePath();
      const m = (q + r) / 2, px = Math.cos(m + 1.57) * 170, py = Math.sin(m + 1.57) * 170, mx = cx + Math.cos(m) * R * 0.6, my = cy + Math.sin(m) * R * 0.6;
      c.fillStyle = lg(c, mx - px, my - py, mx + px, my + py, [0, "K"], [0.55, col], [1, col]);
      c.fill();
    }
    circ(c, cx, cy, 200, "Y");
    circ(c, cx, cy, 200, lg(c, 800, 400, 1100, 700, [0, "C", 0.7], [0.5, "R", 0], [1, "R", 0.9]));
    circ(c, cx, cy, 120, "K");
    const a = -surge("oh", t, 0.1) * 0.449 * 0.7 + 1, r = lerp(520, 330, (b - 12) / 2), x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
    at(c, x, y, 1.05, () => {
      circ(c, 22, 26, 96, ink("K", 0.6), 66);
      circ(c, 0, 0, 92, "Y", 58);
      circ(c, 0, 0, 92, lg(c, 0, -60, 0, 60, [0, "R", 0], [1, "R", 0.9]), 58);
      circ(c, 0, 0, 50, "K");
      circ(c, -8, -10, 40, lg(c, -40, -40, 20, 20, [0, "S", 0.8], [0.6, "N", 0]));
    }, a + Math.PI / 2 + Math.PI / 2);
  });
  if (b > 13) {
    const w = chopAt(t), e = w && w.bar === 13 ? expo(w.dt / 0.18) : 0;
    if (e > 0) zoom(c, 960, 540, 0.5 + 0.5 * e, () => chopBlind(c, 520, 350, 880, 380, t, ""));
  }
  return "night";
}
export const interior = (c, t, dist, { shade = 1, lampOn = 1, lit = 0.45, bend = 0, flash = 0 } = {}) => {
  const X0 = 170, Y0 = 150, W = 1580, H = 560;
  rect(c, 0, 0, 1920, 1080, lg(c, 0, 0, 0, 1080, [0, "C"], [0.16, mix("C", "O", 0.4)], [0.17, "R"], [0.75, "R"], [1, "K"]));
  rect(c, 0, 0, 1920, 1080, rg(c, 960, 420, 700, 1250, [0, "K", 0], [1, "K", 0.9]));
  c.save();
  c.beginPath();
  c.roundRect(X0, Y0, W, H, 60);
  c.clip();
  sky(c, "K", "N", 560);
  street(c, dist, { cy: 430, f: 760, H: 4.2, W: 5.6, lit, lampOn, bend, flash });
  c.restore();
  c.beginPath();
  c.roundRect(X0, Y0, W, H, 60);
  c.lineWidth = 26;
  c.strokeStyle = ink("K");
  c.stroke();
  rect(c, 944, Y0, 32, H, "K");
};
export function deck(c, t, b) {
  const dist = t * 7;
  zoom(c, 960, 470, 0.72 + 0.12 * (b - 14) / 2, () => {
    c.save();
    c.translate(0, 0);
    rect(c, -400, -400, 2720, 1880, "K");
    interior(c, t, dist);
    c.restore();
  });
  poly(c, [0, 0, 1920, 0, 1500, 190, 420, 190], lg(c, 0, 0, 0, 190, [0, "K"], [1, mix("C", "O", 0.3)]));
  poly(c, [0, 0, 420, 190, 420, 720, 0, 1080], lg(c, 0, 0, 420, 0, [0, "K"], [1, "R"]));
  poly(c, [1920, 0, 1500, 190, 1500, 720, 1920, 1080], lg(c, 1500, 0, 1920, 0, [0, "R"], [1, "K"]));
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) {
    const z = [1, 1.45, 2.2][k], x = (d) => 960 + s * d / z, y = (d) => 450 + d / z;
    poly(c, [x(900), y(-150), x(900), y(220), x(1240), y(250), x(1240), y(-170)], lg(c, x(900), 0, x(1240), 0, [0, "N"], [1, "S"]));
  }
  rect(c, 420, 700, 1080, 400, "K");
  poly(c, [420, 720, 1500, 720, 1920, 1080, 0, 1080], lg(c, 0, 720, 0, 1080, [0, "N"], [1, "K"]));
  backs(c, 760, 560, 0.42, 1, { rimL: 0.6, rot: Math.sin(t * 2) * 0.01 });
  const w = io((b - 14.3) / 1.5), sc = lerp(1.25, 0.42, w), wx = lerp(1260, 1150, w), wy = lerp(560, 566, w) - Math.abs(Math.sin(w * 16)) * 14 * (1 - w);
  if (w > 0.75) backs(c, wx, wy, sc, 0, { rimR: 0.6 });
  for (const [k, z] of [[0, 2.0], [1, 1.3], [2, 0.8]])
    for (const s of [-1, 1]) {
      if (k === 2 && w < 0.4 && s > 0) backs(c, wx, wy, sc, 0, { rimR: 0.6 });
      const y = 450 + 330 / z, cx = 960 + (s * 520) / z, W = 560 / z, H = 420 / z;
      rr(c, cx - W / 2, y, W, H * 2, 60 / z, "R");
      rr(c, cx - W / 2, y, W, H * 2, 60 / z, lg(c, 0, y, 0, y + H, [0, "O", 0.6], [0.2, "K", 0], [1, "K", 0.95]));
      for (let q = 0; q < 4; q++) rect(c, cx - W / 2 + W * (0.12 + q * 0.21), y + 70 / z, W * 0.13, H * 0.7, ink("N", 0.9));
      rr(c, cx - W * 0.46, y - 34 / z, W * 0.92, 22 / z, 11 / z, "Y");
    }
  if (w <= 0.75 && w >= 0.4) backs(c, wx, wy, sc, 0, { rimR: 0.6 });
  chopBlind(c, 780, 26, 360, 84, t, "N29");
  return "night";
}
export function front(c, t, b) {
  const st = hit("stab", t, 0.2), dist = 100 + t * 9 + surge("kick", t, 0.2) * 1.2;
  interior(c, t, dist, { lit: 0.38, flash: st, lampOn: 0.7 + 0.3 * st });
  chopBlind(c, 730, 22, 460, 92, t, "N29");
  rr(c, 100, 760, 1720, 30, 15, "Y");
  rr(c, 100, 760, 1720, 30, 15, lg(c, 0, 760, 0, 790, [0.4, "R", 0], [1, "R", 0.9]));
  const k = hit("kick", t, 0.1) * 10, u = io((b - 16) / 4);
  backs(c, lerp(500, 590, u), 640 + k, 1.08, 1, { rimR: 0.35 + st * 0.6, rot: 0.02 * Math.sin(t * 1.7) });
  backs(c, lerp(1420, 1330, u), 690 + hit("snare", t, 0.1) * 10, 1.08, 0, { rimL: 0.35 + st * 0.6, rot: -0.02 - 0.03 * u });
  return "night";
}
export function close(c, t, b) {
  const h = Math.floor((b - 20) * 2), l = (b * 2) % 1, sw = Math.max(0, 1 - Math.abs(((t * 2.4) % 1) - 0.5) * 3);
  if (h === 0) {
    zoom(c, 960, 540, 1.05 + l * 0.08, () => at(c, 260, -40, 1.12, () => bigEye(c, 0, { look: lerp(-0.6, 0.9, io(l * 3 - 0.6)), open: 1 })));
    c.save();
    c.globalCompositeOperation = "overlay";
    const x = lerp(-900, 2300, (t * 2.4) % 1);
    poly(c, [x, 0, x + 700, 0, x + 300, 1080, x - 400, 1080], ink("C", 0.75));
    c.restore();
  } else if (h === 1) {
    sky(c, "N", "K");
    circ(c, 500, 480, 800, rg(c, 500, 480, 0, 800, [0, "Y", 0.7 * sw], [1, "Y", 0]));
    at(c, 1500 - l * 60, 20, -1.05, () => profile(c, 1, { look: lerp(-0.8, 1, io(l * 3)), light: sw }), 0, 1.05);
  } else if (h === 2) {
    hands(c, t, 0.35 + 0.35 * l, sw);
  } else zoom(c, 960, 540, 1.05 + l * 0.08, () => {
    at(c, 1660, -40, -1.12, () => bigEye(c, 1, { look: lerp(-0.4, 0.9, io(l * 3 - 0.3)), open: lerp(0.8, 1.05, l) }), 0, 1.12);
  });
  return "night";
}
export function hands(c, t, near, sw = 0) {
  rect(c, 0, 0, 1920, 1080, lg(c, 0, 0, 1920, 1080, [0, "N"], [1, "K"]));
  poly(c, [sw * 2400 - 700, 0, sw * 2400 - 200, 0, sw * 2400 - 700, 1080, sw * 2400 - 1300, 1080], ink("Y", 0.35));
  rect(c, 0, 470, 1920, 92, "Y");
  rect(c, 0, 470, 1920, 92, lg(c, 0, 470, 0, 562, [0, "C", 0.6], [0.3, "R", 0], [1, "R", 0.95]));
  const g = lerp(560, 176, near);
  grip(c, 960 - g, 510, 1.18, 1, 1);
  grip(c, 960 + g, 510, 1.05, 0, -1);
}
export function rush(c, t, b) {
  const l = b - 22;
  sky(c, "K", "N", 560);
  zoom(c, 960, 520, 1 + l * 0.3, () => street(c, 300 + 40 * l * l * 2 + l * 30, { cy: 520, f: 900, lampGap: 6, lit: 0.5, flash: 0.4, W: 4.6 }));
  if (b >= 23) rect(c, 0, 0, 1920, 1080, ink("K", io((b - 23) * 3)));
  return "night";
}
export function call(c, t, b, bar) {
  rect(c, 0, 0, 1920, 1080, "K");
  const k = chopAt(t), e = k.bar === bar ? expo(k.dt / 0.14) : 1, l = D.chop.filter((x) => x[4] === bar), i = l.findIndex((x) => x[0] === D.chop[k.i][0]);
  blindBox(c, 0, 90, 1920, 900, ["", ...l.map((x) => x[2].toUpperCase())], i < 0 ? 0 : i + Math.min(0.9999, e), { size: 0.86 });
  rect(c, 0, 82, 1920, 6, "N");
  rect(c, 0, 992, 1920, 6, "N");
  return "night";
}
