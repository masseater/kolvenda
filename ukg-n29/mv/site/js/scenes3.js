import { B, BAR, T, TAU, D, back, clamp, count, env, expo, hash, hit, inn, io, last, lerp, out, seg } from "./core.js";
import { PAL, INK, blend, ink, mix } from "./ink.js";
import { P2, at, box, circ, clip, lg, line, path, poly, rect, rg, ring, rr, sampler, seglin, text } from "./draw.js";
import { TH, glyph, gw, word, widthOf } from "./letters.js";
import { blindBox, busFront, busSide, city, head, lamp, moon, rain, street } from "./props.js";
import { backs, bigEye, grip, hand, profile, standing } from "./people.js";
import { bump, chopAt, chopBlind, hands, interior, lyric, sky, surge, zoom } from "./scenes1.js";
import { COMBO, dash, pump, slam, ups } from "./scenes2.js";

const LOOP = "M-260 960C260 1060 760 1010 1010 730C1210 500 1130 90 830 90C520 90 440 520 720 730C1010 930 1420 880 1590 560C1690 360 1840 190 2220 130";
let LS = null;
const stars = (c, n = 70, s = 0) => {
  for (let i = 0; i < n; i++) circ(c, hash(i + s) * 1920, hash(i * 3 + s) * 800, 1.5 + hash(i * 7) * 3.5, "C");
};
export const warmLoop = () => (LS = LS || sampler(LOOP, 300));
export function ride(c, t, b) {
  warmLoop();
  const k = chopAt(t), bar = Math.floor(b), i = D.chop.filter((x) => x[4] === k.bar).findIndex((x) => x[0] === D.chop[k.i][0]);
  const live = k.bar >= 76, th = [TH.road, TH.red, TH.yellow, TH.blue][(i + bar) % 4], u = expo(k.dt / 0.2);
  sky(c, "K", "N");
  stars(c);
  zoom(c, 960, 540, pump(t) * 1.02, () => {
    moon(c, 1560, 250, 150, 1);
    if (live) {
      const gone = k.dt > k.dur + 0.04 ? expo((k.dt - k.dur - 0.04) / 0.2) : 0;
      if (gone < 0.99) word(c, k.w, 60, 60, 1800, 960, t, th, Math.exp(-k.dt / 0.2), (g, j) => void g.translate(0, ((j + i) % 2 ? 1 : -1) * ((1 - u) + gone) * 1200));
    }
    const p = P2(LOOP);
    line(c, p, 150, "K");
    line(c, p, 138, "C");
    line(c, p, 128, mix("K", "N", 0.35));
    c.setLineDash([60, 44]);
    c.lineDashOffset = -t * 60;
    line(c, p, 7, "Y");
    c.setLineDash([]);
    for (const o of [0, 0.5]) {
      const [x, y, r] = LS.at((((b - 76) * 0.36 + surge("kick", t, 0.18) * 0.035 + o) % 1));
      at(c, x, y, 1, () => busSide(c, -190, -232, 0.4, { roll: t * 20, bob: bump(t) * 10, heads: [[4, 1], [5, 0]], ad: "STAY ON WITH ME" }), r);
    }
  }, Math.sin(t * 0.7) * 0.03);
  return "night";
}
const tile = (c, w, h, q, t, k) => {
  const { bg, th } = COMBO[q % 8], e = Math.exp(-k.dt / 0.2), kind = q % 5;
  rect(c, 0, 0, w + 1, h + 1, bg);
  rect(c, 0, 0, w + 1, h + 1, lg(c, 0, 0, 0, h, [0.4, bg, 0], [1, bg === "K" ? "N" : bg === "C" || bg === "Y" ? "O" : "K", 0.6]));
  if (kind === 1 || kind === 3) {
    const who = kind === 3 ? 1 : 0, s = h / 1080;
    at(c, who ? w * 0.86 : w * 0.14, h * 0.08 + e * h * 0.03, who ? -s * 1.05 : s * 1.05, () => profile(c, who, { light: 0.5, look: 1, eye: 1 }), 0, s * 1.05);
  } else if (kind === 4) {
    const s = (w * 0.92) / 1000;
    busSide(c, w * 0.04, h / 2 - 240 * s, s, { roll: t * 14, bob: e * 14, beam: 0, ad: "N29", blind: "" });
  } else word(c, k.w, w * 0.04, h * 0.05, w * 0.92, h * 0.9, t, th, e, (g, j) => void g.translate(0, (j % 2 ? 1 : -1) * e * 60));
};
export function grid(c, t, b) {
  const bar = Math.floor(b), k = chopAt(t);
  if (bar === 81) return ups(c, t, b);
  const n = { 80: 2, 82: 3, 83: 4 }[bar], W = 1920 / n, H = 1080 / n, m = count("chop", T(bar) - 0.01, t), e = expo(k.dt / 0.2), f = Math.max(0, m - 1 + (k.bar === bar ? e : 0));
  for (let r = 0; r < n; r++) {
    const dir = r % 2 ? -1 : 1;
    for (let q = -1; q <= n; q++) {
      const base = Math.floor(f), x = (q + (f - base) * dir) * W, id = (((q - base * dir) * 3 + r * 5 + bar) % 40 + 40) % 40;
      if (x <= -W || x >= 1920) continue;
      c.save();
      c.beginPath();
      c.rect(x, r * H, W + 1, H + 1);
      c.clip();
      c.translate(x, r * H);
      tile(c, W, H, id, t, k);
      c.restore();
    }
  }
  return "night";
}
export function party(c, t, b) {
  const k = chopAt(t), kk = hit("kick", t, 0.14), sn = hit("snare", t, 0.14), bar = Math.floor(b);
  const active = k.bar >= 84 && k.dt < k.dur + 0.4, i = k.i;
  rect(c, 0, 0, 1920, 1080, "R");
  rect(c, 0, 0, 1920, 1080, lg(c, 0, 0, 0, 1080, [0, "O", 0.8], [0.12, "O", 0], [0.8, "K", 0], [1, "K", 0.9]));
  rr(c, 36, 30, 1848, 430, 34, "K");
  box(c, 50, 44, 1820, 402, () => {
    rect(c, 50, 44, 1820, 402, lg(c, 0, 44, 0, 446, [0, "K"], [1, "N"]));
    if (active) word(c, k.w, k.w.length === 4 ? 90 : 430, 66 + (1 - expo(k.dt / 0.18)) * 420, k.w.length === 4 ? 1740 : 1060, 358, t, [TH.yellow, TH.road, TH.cream][i % 3], Math.exp(-k.dt / 0.2));
  });
  rr(c, 36, 500, 1848, 540, 60, "K");
  c.save();
  c.beginPath();
  c.roundRect(52, 516, 1816, 508, 48);
  c.clip();
  rect(c, 52, 516, 1816, 508, lg(c, 0, 516, 0, 1024, [0, mix("Y", "O", 0.7)], [0.35, "Y"], [1, mix("Y", "C", 0.6)]));
  const x = (1 - ((t * 1.12) % 1)) * 3400 - 700;
  poly(c, [x, 516, x + 260, 516, x + 60, 1030, x - 340, 1030], ink("C", 0.55));
  const arm = (px, py, s, up, side) => {
    const hx = px + side * (150 - up * 24) * s, hy = py - (54 + up * 92) * s, lean = side * (0.34 - up * 0.3);
    poly(c, [px + side * 34 * s, py + 96 * s, px + side * 78 * s, py + 122 * s, hx + side * 15 * s, hy, hx - side * 15 * s, hy], "K");
    c.save();
    c.translate(hx, hy);
    c.rotate(lean);
    c.scale(s, s);
    rr(c, -21, -34, 42, 46, 14, "K");
    for (let f = 0; f < 4; f++) rr(c, -21 + f * 11, -64 - [0, 8, 6, -4][f], 9, 44, 4.5, "K");
    c.rotate(-side * 0.9);
    rr(c, -5, -46, 10, 40, 5, "K");
    c.restore();
  };
  for (let r = 0; r < 2; r++)
    for (let q = 0; q < (r ? 8 : 9); q++) {
      if (r && q > 1 && q < 6) continue;
      const odd = (q + r) % 2, px = 130 + q * (r ? 240 : 205) + (r ? 40 : 0), lift = (odd ? kk : sn) * 46, s = r ? 1.75 : 1.2, py = (r ? 860 : 760) - lift, tilt = Math.sin(t * 7.02 + q) * 0.06;
      if (!r) c.globalAlpha = 0.55;
      if (hash(q * 7 + r + Math.floor(b / 2)) > 0.5) arm(px, py, s, odd ? kk : sn, odd ? 1 : -1);
      if (hash(q * 5 + r + Math.floor(b / 2)) > 0.72) arm(px, py, s, odd ? sn : kk, odd ? -1 : 1);
      head(c, px, py, s, hash(q * 3 + r * 5) > 0.5 ? 1 : 0, "K", tilt);
      c.globalAlpha = 1;
    }
  at(c, 556, 560 - kk * 36, 0.56, () => profile(c, 1, { look: 1, light: 0.6 }), 0.03 * Math.sin(t * 7), 0.56);
  at(c, 1394, 570 - sn * 36, -0.54, () => profile(c, 0, { look: 1, light: 0.6 }), -0.03 * Math.sin(t * 7), 0.54);
  c.restore();
  for (const px of [640, 1280]) rect(c, px - 8, 500, 16, 540, "K");
  return "night";
}
export function tunnel(c, t, b) {
  const p = (b - 88) / 4, k = chopAt(t), f = surge("kick", t, 0.2) * 0.5 + t * 0.55, cols = ["K", "R", "K", "N", "K", "Y", "K", "S"], bar = Math.floor(b);
  rect(c, 0, 0, 1920, 1080, "K");
  const f0 = Math.floor(f), fr = f - f0;
  for (let i = 12; i >= -3; i--) {
    const s = 1.55 ** (6 - (12 - i) + fr - 1), w = 980 * s, h = 560 * s, q = (((f0 - i) % 8) + 800) % 8, col = cols[q];
    if (w < 30) continue;
    c.save();
    c.translate(960, 480);
    c.rotate(Math.sin(t * 0.8 + i * 0.12) * 0.06);
    c.beginPath();
    c.roundRect(-w / 2, -h / 2, w, h, h * 0.16);
    c.fillStyle = lg(c, 0, -h / 2, 0, h / 2, [0, col], [0.55, col], [1, col === "K" ? "N" : "K"]);
    c.fill();
    c.restore();
  }
  if (k.bar >= 88 && k.dt < k.dur + 0.3) {
    const u = expo(k.dt / 0.18);
    zoom(c, 960, 300, 0.35 + 0.65 * u, () => word(c, k.w, k.w.length === 4 ? 330 : 500, 50, k.w.length === 4 ? 1260 : 920, 470, t, [TH.cream, TH.yellow, TH.road][k.i % 3], Math.exp(-k.dt / 0.2)));
  }
  const near = io(Math.floor(p * 4) / 3 * 0.9 + Math.min(1, ((p * 4) % 1) * 3) * 0.1 / 1);
  const sh = hit("snare", t, 0.12) * 10;
  at(c, lerp(-90, 336, near), 330 + bump(t) * 12, 0.88, () => profile(c, 0, { look: 1, light: 0.75, eye: b > 91.6 ? lerp(1, 0.05, io((b - 91.6) * 6)) : 1 }));
  at(c, lerp(2010, 1584, near), 320 + sh, -0.88, () => profile(c, 1, { look: 1, light: 0.75, eye: b > 91.6 ? lerp(1, 0.05, io((b - 91.6) * 6)) : 1 }), 0, 0.88);
  return "night";
}
const rise = (b) => (b < 96 ? blend(PAL.night, PAL.dusk, io((b - 92) / 4)) : blend(PAL.dusk, PAL.dawn, io((b - 96) / 4)));
const sun = (c, x, y, r, t, far = 4) => {
  const rd = surge("ride", t, 0.12);
  circ(c, x, y, r * far, rg(c, x, y, r, r * far, [0, "Y", 0.85], [1, "Y", 0]));
  for (let i = 0; i < 6; i++) {
    const q = (i + (rd * 0.5) % 1) / 6;
    ring(c, x, y, r * (1.08 + q * 2.6), 26 * (1 - q), ink("Y", 0.9 * (1 - q)));
  }
  circ(c, x, y, r, lg(c, x, y - r, x, y + r, [0, "Y"], [0.6, "O"], [1, "R"]));
};
export function bridge(c, t, b, close = 1) {
  const p = (b - 92) / 8, k = chopAt(t), by = 760, d = t * 260, i = k.i;
  rect(c, 0, 0, 1920, by, lg(c, 0, 0, 0, by, [0, mix("K", "N", clamp(p * 2))], [0.6, mix("N", "S", clamp(p * 1.4 - 0.2))], [1, mix("N", "O", clamp(0.2 + p))]));
  zoom(c, 960, by, pump(t) * close, () => {
    sun(c, 960, lerp(860, 420, io(p * 1.15)), 210, t);
    city(c, 700, by, { seed: 81, s: 0.55, lit: 0.45 * (1 - p), f: mix("N", "K", 0.2), sh: "K" });
    if (k.bar >= 92 && k.dt < k.dur + 0.05) {
      const u = back(k.dt / 0.2);
      word(c, k.w, k.w.length === 4 ? 200 : 420, 70 + (1 - u) * 700, k.w.length === 4 ? 1520 : 1080, 640, t, [TH.road, TH.red, TH.cream][i % 3], Math.exp(-k.dt / 0.2));
    }
    rect(c, 0, by, 1920, 400, lg(c, 0, by, 0, 1080, [0, mix("N", "O", clamp(p))], [1, "K"]));
    for (let q = 0; q < 26; q++) {
      const y = by + 40 + q * 12, w = (90 + q * 12 + Math.sin(t * 3 + q * 1.7) * 50) * (0.4 + p);
      rect(c, 960 - w + Math.sin(t * 1.3 + q) * 18, y, w * 2, 5, q % 3 ? "Y" : "C");
    }
    for (const x of [330, 1590]) {
      poly(c, [x - 34, by + 90, x - 26, by - 520, x + 26, by - 520, x + 34, by + 90], "K");
      rect(c, x - 44, by - 544, 88, 32, "K");
      rect(c, x - 8, by - 470, 16, 200, "N");
    }
    const cab = (x0, y0, x1, y1, sag) => {
      c.beginPath();
      c.moveTo(x0, y0);
      c.quadraticCurveTo((x0 + x1) / 2, sag, x1, y1);
      c.lineWidth = 16;
      c.strokeStyle = ink("K");
      c.stroke();
      const n = 24;
      for (let q = 1; q < n; q++) {
        const u = q / n, y = (1 - u) ** 2 * y0 + 2 * u * (1 - u) * sag + u * u * y1, x = lerp(x0, x1, u);
        seglin(c, x, y, x, by, 4, "K");
        const on = (q + Math.floor(t / (4 * B))) % 3 === 0;
        circ(c, x, y, on ? 9 : 5, on ? "Y" : "C");
      }
    };
    cab(330, by - 530, 1590, by - 530, by + 440);
    cab(-500, by - 40, 330, by - 530, by - 20);
    cab(1590, by - 530, 2420, by - 40, by - 20);
    const bx = ((((b - 92) * 0.62) % 1.25) * 2500) - 620;
    busSide(c, bx, by - 330, 0.68, { roll: t * 14, bob: bump(t) * 14, ad: "STAY ON WITH ME" });
    rect(c, -40, by, 2000, 46, "K");
    rect(c, -40, by, 2000, 7, "R");
  });
  return rise(b);
}
export function peak(c, t, b) {
  const bar = Math.floor(b), k = chopAt(t);
  if (bar === 97) return ups(c, t, b), rise(b);
  if (bar < 94 || bar === 96 || (bar === 98)) return bridge(c, t, b, bar === 98 ? 1.14 : 1);
  if (k.bar !== bar || k.dt > k.dur + 0.04) return bridge(c, t, b), rise(b);
  const i = D.chop.filter((x) => x[4] === bar).findIndex((x) => x[0] === D.chop[k.i][0]);
  const q = bar === 99 ? [0, 5, 1, 6, 2, 7, 3, 4][i % 8] : (i + bar * 2) % 8;
  if (bar !== 99 && i % 2 === 1) {
    const u = expo(k.dt / 0.2);
    if (i === 1) {
      rect(c, 0, 0, 1920, 1080, lg(c, 0, 0, 0, 1080, [0, "N"], [1, "O"]));
      sun(c, 960, 560, 330, t);
      at(c, lerp(-500, 250, u), 110, 0.98, () => profile(c, 0, { look: 1, light: 0.95 }));
      at(c, lerp(2420, 1670, u), 100, -0.98, () => profile(c, 1, { look: 1, light: 0.95 }), 0, 0.98);
    } else {
      rect(c, 0, 0, 1920, 1080, lg(c, 0, 0, 0, 1080, [0, "N"], [1, "O"]));
      sun(c, 960, 430, 300, t);
      rect(c, 0, 640, 1920, 74, "K");
      rect(c, 0, 648, 1920, 58, "Y");
      grip(c, 960 - 175, 676, 1.3, 1, 1);
      grip(c, 960 + 175 + (1 - u) * 900, 676, 1.2, 0, -1);
    }
    return rise(b);
  }
  zoom(c, 960, 540, pump(t), () => slam(c, k, t, q, { seedling: bar === 99 ? i % 3 : i }));
  return rise(b);
}
export function morning(c, t, b) {
  const p = (b - 100) / 4, X0 = 170, Y0 = 150, W = 1580, H = 560;
  rect(c, 0, 0, 1920, 1080, lg(c, 0, 0, 0, 1080, [0, "C"], [0.16, mix("C", "O", 0.4)], [0.17, "R"], [0.8, "R"], [1, "K"]));
  c.save();
  c.beginPath();
  c.roundRect(X0, Y0, W, H, 60);
  c.clip();
  rect(c, 0, 0, 1920, 700, lg(c, 0, 150, 0, 460, [0, "S"], [1, "O"]));
  sun(c, 870, lerp(400, 262, p), 96, 0, 2.6);
  street(c, 900 + t * 5, { cy: 430, f: 760, H: 4.2, W: 5.6, lit: 0.05, lampOn: 0, night: "S" });
  c.restore();
  c.beginPath();
  c.roundRect(X0, Y0, W, H, 60);
  c.lineWidth = 26;
  c.strokeStyle = ink("K");
  c.stroke();
  rect(c, 944, Y0, 32, H, "K");
  rr(c, 100, 790, 1720, 26, 13, "Y");
  const br = Math.sin(t * 1.2) * 6;
  backs(c, 800, 650 + br, 1.12, 1, { rimR: 0.9, rot: 0.12 });
  backs(c, 1108, 742 + br, 1.1, 0, { rimL: 0.9, rot: -0.36 });
  rect(c, 0, 0, 1920, 200, lg(c, 0, 0, 0, 200, [0, "K", 0.9], [0.7, "K", 0.7], [1, "K", 0]));
  lyric(c, 100, t, 960, 136, 118, { a: "center" });
  return b < 100.2 ? "dawn" : "dawn";
}
export function away(c, t, b) {
  const p = (b - 104) / 4, hy = 430;
  rect(c, 0, 0, 1920, hy + 4, lg(c, 0, 0, 0, hy, [0, "S"], [0.7, "O"], [1, "C"]));
  sun(c, 1180, 300 - p * 40, 120, 0, 2.4);
  city(c, 640 + t * 2, hy + 4, { seed: 91, s: 0.3, lit: 0, f: "N", sh: "N" });
  rect(c, 0, hy, 1920, 700, lg(c, 0, hy, 0, 1080, [0, mix("S", "O", 0.5)], [0.4, "S"], [1, "N"]));
  for (let q = 0; q < 7; q++) {
    const y = hy + 12 + q * q * 13;
    c.beginPath();
    c.ellipse(300 + hash(q * 3) * 1400, y + 90 + q * 14, 700 + q * 160, 60 + q * 22, 0, Math.PI, 0);
    c.fillStyle = lg(c, 0, y, 0, y + 120 + q * 22, [0, q % 2 ? "S" : "O"], [1, "N"]);
    c.fill();
  }
  const C = (u) => {
    const z = 1 / (1 - u * 0.93), y = hy + 660 / z, a = Math.sin(u * 9.4 + 0.4) * (560 * (1 - u) + 60) * (0.35 + 0.65 * (1 - u * 0.4));
    return [960 + a + u * 220, y, 210 / z];
  };
  const n = 120, L = [], R = [];
  for (let i = 0; i <= n; i++) {
    const [x, y, w] = C(i / n);
    L.push(x - w, y);
    R.unshift(x + w, y);
  }
  const rv = [];
  for (let i = 0; i < R.length; i += 2) rv.push(R[i], R[i + 1]);
  poly(c, [...L, ...rv], lg(c, 0, hy, 0, 1080, [0, "N"], [1, "K"]));
  for (let i = 0; i < 46; i++) {
    const u0 = i / 46, a = C(u0), e = C(u0 + 0.011);
    poly(c, [a[0] - a[2] * 0.03, a[1], a[0] + a[2] * 0.03, a[1], e[0] + e[2] * 0.03, e[1], e[0] - e[2] * 0.03, e[1]], "C");
  }
  const bu = lerp(0.12, 0.86, p ** 0.8);
  let done = false;
  for (let i = 11; i >= 0; i--) {
    const u = 0.04 + i * 0.078, [x, y, w] = C(u);
    if (!done && u < bu) {
      const [bx, bbY, bw] = C(bu), [nx] = C(bu + 0.02);
      busFront(c, bx - bw * 0.25, bbY, (bw * 1.0) / 500, { rear: true, bob: bump(t) * 6 });
      done = true;
    }
    lamp(c, x - w * 1.1, y, w * 2.3, clamp((T(104.25 + (i * 3.4) / 12) - t) / 0.25 + 1), 1, 0.7, "K");
  }
  lyric(c, 104, t, 90, 170, 128, { rows: [3, 2], col: "K" });
  return "dawn";
}
export function finale(c, t, b) {
  const p = b - 108, on = clamp(1 - (b - 108.05) * 6);
  rect(c, 0, 0, 1920, 900, lg(c, 0, 0, 0, 900, [0, "S"], [0.75, "O"], [1, "Y"]));
  zoom(c, 960, 880, lerp(1.12, 1, io(p / 4)), () => {
    sun(c, 480, lerp(700, 560, io(p / 3.4)), 170, 0, 2.8);
    city(c, 200 + t * 2, 886, { seed: 5, s: 0.62, lit: 0, f: "N", sh: mix("N", "K", 0.5) });
    rect(c, -200, 880, 2400, 400, lg(c, 0, 880, 0, 1080, [0, "K"], [1, mix("N", "S", 0.4)]));
    busSide(c, 1000 + inn((b - 109) / 1.7) * 1500, 548, 0.8, { roll: inn((b - 109) / 1.7) * 26, beam: 0, heads: [], ad: "", lit: () => 0.35 });
    lamp(c, 800, 930, 590, on);
    at(c, 1210, 950, 0.72, () => {
      rect(c, -6, -760, 12, 760, "K");
      rr(c, 6, -756, 190, 230, 18, "C");
      rr(c, 6, -756, 190, 64, [18, 18, 0, 0], "R");
      text(c, "N29", 101, -578, 82, "K", { a: "center" });
    });
    const w = io((b - 109) / 3) * 420, st = b > 109 ? t * 5 : 0;
    standing(c, 905 - w, 950, 0.62, 1, { umb: 0, step: st, dir: -1 });
    standing(c, 1000 - w, 952, 0.6, 0, { umb: 0, step: st + 1, dir: -1 });
  });
  lyric(c, 108, t, 960, 158, 132, { a: "center", col: "K" });
  const f = io((b - 110.1) / 1.3), white = Object.fromEntries(Object.keys(INK).map((k) => [k, PAL.dawn.C]));
  return f > 0 ? blend(PAL.dawn, white, f) : "dawn";
}
