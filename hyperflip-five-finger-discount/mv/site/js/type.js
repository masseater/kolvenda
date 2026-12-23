import { D, clamp, lerp, out, back, pop, rnd, srnd, last, TAU, level, talking } from "./core.js";
import { K, F, STRIPE, text, down, burst, rays, disc, fill, line, rr, bars, handShape, HERO } from "./paint.js";

export const LY = {
  a1: [["レ", 0], ["ジ", 3], ["袋", 6], ["い", 16], ["り", 19], ["ま", 22], ["す", 24], ["か", 28]],
  a2: [["お", 0], ["弁", 3], ["当", 6], ["温", 12], ["め", 22], ["ま", 24], ["す", 26], ["か", 28]],
  a3: [["ポ", 0], ["イン", 3], ["ト", 6], ["カー", 12], ["ド", 14], ["お", 16], ["持", 18], ["ち", 20], ["で", 22], ["す", 26], ["か", 28]],
  a4: [["あ", 0], ["り", 3], ["が", 6], ["とう", 8], ["ご", 12], ["ざ", 14], ["い", 16], ["ま", 20], ["し", 24], ["た", 30]],
  b1: [["お", 0], ["箸", 3], ["お", 12], ["つ", 14], ["け", 16], ["し", 19], ["ま", 22], ["す", 24], ["か", 28]],
  b2: [["ご", 0], ["一", 3], ["緒", 6], ["に", 12], ["ポ", 16], ["テ", 18], ["ト", 20], ["も", 22], ["い", 24], ["か", 26], ["が", 28]],
  b3: [["年", 0], ["齢", 3], ["確", 6], ["認", 14], ["お", 16], ["ね", 22], ["が", 24], ["い", 28]],
  b4: [["し", 0], ["ま", 6], ["す", 8], ["ま", 16], ["た", 19], ["き", 22], ["て", 24], ["ね", 27]],
};
const wide = (s) => [...s].reduce((a, ch) => a + ("ァィゥェォッャュョぁぃぅぇぉっゃゅょ".includes(ch) ? 0.75 : 1), 0);
const keyAt = (p) => last("sung", p).n[2];
const midOf = (id, a) => LY[id].reduce((s, v) => s + keyAt(a + v[1]), 0) / LY[id].length;
export const lyricLen = (id) => LY[id].at(-1)[1];

export function wave(c, p, id, bar, o = {}) {
  const { x = 960, y = 890, w = 1640, size = 190, f = F.dela, col = K.white, now = "#ffe600", edge = K.ink, rise = 13, lines = 1, st = 0.1, rot = 5 } = o;
  const a = bar * 16, g = LY[id], cut = lines > 1 ? g.findIndex((v) => v[1] >= 16) : g.length;
  const mid = midOf(id, a), row = lines > 1 ? [g.slice(0, cut), g.slice(cut)] : [g];
  row.forEach((r, ri) => {
    const tot = r.reduce((s, v) => s + wide(v[0]), 0), sz = Math.min(size, w / tot), n0 = ri ? cut : 0;
    for (const st0 of [[[edge, st, 0.02, 0.05], [edge, st]], []]) {
    let u = x - (tot * sz) / 2;
    r.forEach(([ch, t], i) => {
      const cw = wide(ch) * sz, t0 = a + t, d = p - t0, nx = g[n0 + i + 1]?.[1] ?? t + 5;
      if (d >= -0.1) {
        const k = pop((d + 0.1) / 6), live = p < a + nx, yy = y - 55 + ri * size * 1.12 - (keyAt(t0) - mid) * rise + (1 - Math.min(1, k)) * 60;
        const r0 = ((srnd(n0 + i, 3) * rot) / 180) * Math.PI;
        text(c, ch, u + cw / 2, yy, sz * (0.6 + 0.4 * k) * (live ? 1.18 : 1), { f, r: r0 * (live ? -1 : 1), c: live ? now : col, st: st0 });
      }
      u += cw;
    });
    }
  });
}
export function tags(c, p, id, bar, o = {}) {
  const a = bar * 16, g = LY[id], n = g.length, mid = midOf(id, a), w = (o.w || 1700) / n, y0 = o.y || 250;
  g.forEach(([ch, t], i) => {
    const d = p - a - t;
    if (d < -0.1) return;
    const x = 960 + (i - (n - 1) / 2) * w, y = y0 - (keyAt(a + t) - mid) * 10, sw = Math.exp(-d * 0.22) * Math.sin(d * 1.1) * 0.5;
    c.save();
    c.translate(x, y - 150);
    c.rotate(sw);
    c.beginPath();
    c.moveTo(0, -900);
    c.lineTo(0, 0);
    line(c, K.ink, 5);
    const s = Math.min(w * 0.96, 190), col = STRIPE[i % 5];
    c.beginPath();
    c.moveTo(-s / 2, 40);
    c.lineTo(-s / 2 + 34, 0);
    c.lineTo(s / 2 - 34, 0);
    c.lineTo(s / 2, 40);
    c.lineTo(s / 2, s * 1.22);
    c.lineTo(-s / 2, s * 1.22);
    c.closePath();
    fill(c, K.white);
    line(c, K.ink, 8);
    disc(c, 0, 26, 10);
    fill(c, K.ink);
    text(c, ch, 0, s * 0.64, s * 0.82, { f: F.potta, c: col, w: s * 0.92 });
    c.fillStyle = K.ink;
    text(c, `¥${[155, 174, 134, 138, 110][i % 5]}`, 0, s * 1.09, s * 0.16, { f: F.mur });
    c.restore();
  });
}
export function pile(c, p, id, bar, o = {}) {
  const a = bar * 16, g = LY[id];
  let i = -1;
  for (let k = 0; k < g.length; k++) if (p >= a + g[k][1] - 0.1) i = k;
  if (i < 0) return;
  const d = p - a - g[i][1], k = pop((d + 0.1) / 5), s = (o.size || 760) * (0.5 + 0.5 * k);
  text(c, g[i][0], (o.x || 960) + srnd(i, 5) * (o.sx ?? 260), (o.y || 540) + srnd(i, 6) * 40, s, { f: o.f || F.ramp, r: srnd(i, 7) * 0.16, c: o.col || K.white, st: o.st, w: 1500 });
}
export function column(c, p, id, bar, o = {}) {
  const a = bar * 16, g = LY[id], cut = g.findIndex((v) => v[1] >= 16), rows = [g.slice(0, cut), g.slice(cut)], size = o.size || 180;
  rows.forEach((r, ri) => {
    const chars = r.flatMap(([ch, t]) => [...ch].map((x) => [x, t])), h = Math.min(size, 960 / chars.length), x = ri ? o.x1 ?? 1740 : o.x0 ?? 180;
    chars.forEach(([ch, t], i) => {
      const d = p - a - t;
      if (d < -0.1) return;
      const k = pop((d + 0.1) / 6), bar1 = ch === "ー";
      text(c, ch, x + srnd(i, ri) * 10, 70 + (i + 0.5) * h * 1.02, h * (0.5 + 0.5 * k), { f: o.f || F.reg, r: bar1 ? Math.PI / 2 : srnd(i, 9) * 0.08, c: d < 3 ? o.now || "#ffe600" : o.col || K.white, st: [[o.edge || K.ink, 0.11]] });
    });
  });
}

const KANA = { i: "い", "r.a.cl": "らっ", "sh.a": "しゃ", "m.a": "ま", "s.e.e": "せ" };
export const chantNow = (p) => {
  const h = last("chant", p + 0.1);
  return h.i >= 0 && h.u < h.n[1] + 0.5 ? { ch: KANA[h.n[3]], i: h.i % 6, u: h.u, len: h.n[1], key: h.n[2] } : null;
};
export function chant(c, p, o = {}) {
  const b = Math.floor((p + 0.1) / 16) * 16, y = o.y || 900, pos = [170, 480, 850, 1160, 1420, 1720];
  for (const st of [[[K.ink, 0.13]], o.cols ? [] : [[K.white, 0.075]], []]) [["い", 0], ["らっ", 3], ["しゃ", 6], ["い", 8], ["ま", 11], ["せ", 14]].forEach(([ch, t], i) => {
    const d = p - b - t;
    if (d < -0.1 || !D.chant.some((n) => n[0] === b)) return;
    const k = pop((d + 0.1) / 5), s = (o.size || 270) * (0.55 + 0.45 * k);
    text(c, ch, pos[i], y + srnd(i + b, 2) * 24 - Math.exp(-d * 0.8) * 30, s, { f: o.f || F.dela, r: srnd(i + b, 4) * 0.14, c: o.cols ? o.cols[i % o.cols.length] : STRIPE[i % 5], st });
  });
}

export function say(c, s, x, y, size, o = {}) {
  const { u = 9, tail = null, f = F.potta, col = K.ink, bg = "#fff", r = -0.03, shout = 0 } = o;
  const k = pop(clamp(u / 4) * 1.2);
  if (k <= 0) return;
  c.save();
  c.translate(x, y);
  c.rotate(r);
  c.scale(k, k);
  c.font = `${size}px ${f}`;
  const rows = s.split("\n"), w = Math.max(...rows.map((v) => c.measureText(v).width)) + size * 1.1, h = size * (rows.length * 1.18 + 0.75);
  if (tail) {
    c.beginPath();
    c.moveTo(tail[0] * 0.12 - size * 0.4, 0);
    c.lineTo(tail[0], tail[1]);
    c.lineTo(tail[0] * 0.12 + size * 0.4, 0);
    c.closePath();
    line(c, K.ink, 16);
  }
  const body = () => {
    if (!shout) return rr(c, -w / 2, -h / 2, w, h, size * 0.5);
    c.beginPath();
    const n = 26;
    for (let i = 0; i < n * 2; i++) {
      const a = (i / n / 2) * TAU, q = i % 2 ? 1.02 : 1.3 + rnd(i, 3) * 0.18;
      c.lineTo(Math.cos(a) * w * 0.55 * q, Math.sin(a) * h * 0.62 * q);
    }
    c.closePath();
  };
  body();
  line(c, K.ink, 16);
  if (tail) {
    c.beginPath();
    c.moveTo(tail[0] * 0.12 - size * 0.4, 0);
    c.lineTo(tail[0], tail[1]);
    c.lineTo(tail[0] * 0.12 + size * 0.4, 0);
    c.closePath();
    fill(c, bg);
  }
  body();
  fill(c, bg);
  rows.forEach((v, i) => text(c, v, 0, (i - (rows.length - 1) / 2) * size * 1.18, size, { f, c: col }));
  c.restore();
}
export function dots(c, s, x, y, size, o = {}) {
  c.save();
  c.font = `${size}px ${F.dot}`;
  const w = o.w || c.measureText(s).width + size * 0.8, ox = o.a === "right" ? -w : o.a === "left" ? 0 : -w / 2;
  c.fillStyle = o.bg || "#06231aee";
  c.fillRect(x + ox, y - size * 0.72, w, size * 1.44);
  text(c, s, o.w ? x + ox + size * 0.4 : x + ox + w / 2, y, size, { f: F.dot, a: o.w ? "left" : "center", c: o.col || "#7dffb0" });
  c.restore();
}
export function pricecard(c, x, y, s, k, o = {}) {
  const h = HERO[k], u = o.u ?? 99, q = pop(clamp(u / 5) * 1.1);
  if (q <= 0) return;
  c.save();
  c.translate(x, y);
  c.rotate(o.r ?? -0.06);
  c.scale(s * q, s * q);
  c.fillStyle = K.ink;
  c.fillRect(-248, -132, 520, 290);
  c.fillStyle = "#ffe600";
  c.fillRect(-260, -145, 520, 290);
  c.strokeStyle = K.ink;
  c.lineWidth = 8;
  c.strokeRect(-260, -145, 520, 290);
  c.fillStyle = "#e8122b";
  c.fillRect(-256, -141, 512, 74);
  text(c, h.jp, 0, -103, 56, { f: F.mur, c: "#fff", w: 490 });
  text(c, String(h.yen), 28, 38, 170, { c: "#e8122b", st: [["#fff", 0.05]], w: 370 });
  text(c, "¥", -212, 62, 80, { c: "#e8122b", w: 70 });
  text(c, "税ゼロ", 212, 122, 26, { f: F.mur });
  c.restore();
}
export function star(c, x, y, r, s, o = {}) {
  const q = pop(clamp((o.u ?? 99) / 5) * 1.1);
  if (q <= 0) return;
  c.save();
  c.translate(x, y);
  c.rotate(o.r || 0);
  c.scale(q, q);
  burst(c, 8, 12, r, o.n || 20, 0.84);
  fill(c, K.ink);
  burst(c, 0, 0, r, o.n || 20, 0.84);
  fill(c, o.bg || "#e8122b");
  line(c, K.ink, 8);
  const rows = s.split("\n");
  rows.forEach((v, i) => text(c, v, 0, (i - (rows.length - 1) / 2) * r * (o.lh || 0.5), r * (o.size || 0.46), { f: o.f || F.dela, c: o.col || "#fff", w: r * 1.45, st: o.st }));
  c.restore();
}
export function receipt(c, x, y, s, show, o = {}) {
  const rows = [["", ""], ...HERO.map((h) => [h.jp, `¥${h.yen}`]), ["-", ""], ["小計  5点", "¥711"], ["五本指割引", "-¥711"], ["-", ""], ["合計", "¥0"], ["お預り", "¥0"], ["お釣り", "¥0"], ["B", ""], ["またのご来店を", ""]];
  const W = 620, top = 250, H = top + rows.length * 62 + 40, h = Math.min(H, show * H);
  c.save();
  c.translate(x, y);
  c.rotate(o.r || 0);
  c.scale(s, s);
  c.beginPath();
  c.moveTo(-W / 2, -60);
  for (let i = 0; i <= 31; i++) c.lineTo(-W / 2 + (i * W) / 31, h + (i % 2 ? -14 : 0));
  c.lineTo(W / 2, -60);
  c.closePath();
  fill(c, "#fff");
  line(c, K.ink, 6);
  c.clip();
  handShape(c, 0, 82, 58);
  text(c, "ファイブフィンガーマート", 0, 168, 44, { f: F.dot, w: 560 });
  text(c, "左手町店   担当 メイ（研修中）", 0, 216, 30, { f: F.dot });
  rows.forEach(([a, b], i) => {
    const yy = top + i * 62;
    if (a === "-") {
      c.fillStyle = K.ink;
      for (let k = 0; k < 28; k++) c.fillRect(-W / 2 + 34 + k * 20, yy, 11, 4);
    } else if (a === "B") bars(c, -210, yy - 26, 420, 64, 711);
    else if (!b) text(c, a, 0, yy + 24, 34, { f: F.dot });
    else {
      const big = a === "合計";
      text(c, a, -W / 2 + 34, yy, big ? 56 : 40, { f: F.dot, a: "left", c: a === "五本指割引" ? "#e8122b" : K.ink, w: 390 });
      text(c, b, W / 2 - 34, yy, big ? 64 : 42, { f: F.dot, a: "right", c: b[0] === "-" ? "#e8122b" : K.ink });
    }
  });
  c.restore();
}
export function wipe(c, t, o = {}) {
  if (t <= 0 || t >= 1) return;
  const n = 26;
  let x = 0;
  c.fillStyle = o.col || K.ink;
  for (let i = 0; i < n; i++) {
    const w = 30 + rnd(i, 4) * 90, k = clamp(1.6 * (1 - Math.abs(t * 2 - 1)) - rnd(i, 5) * 0.6);
    c.fillRect(x + (t > 0.5 ? w * (1 - k) : 0), 0, w * k + 0.5, 1080);
    x += w;
  }
}
export function speed(c, seed, o = {}) {
  const { x = 960, y = 540, n = 60, r = 520, col = K.ink, w = 0.018 } = o;
  c.fillStyle = col;
  c.beginPath();
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + rnd(i, seed) * 0.08, q = r * (0.85 + rnd(i, seed + 1) * 0.7), k = w * (0.4 + rnd(i, seed + 2));
    c.moveTo(x + Math.cos(a) * q * 1.4, y + Math.sin(a) * q);
    c.lineTo(x + Math.cos(a - k) * 1500, y + Math.sin(a - k) * 1500);
    c.lineTo(x + Math.cos(a + k) * 1500, y + Math.sin(a + k) * 1500);
  }
  c.fill();
}
export { D, clamp, lerp, out, back, pop, rnd, srnd, level, talking, TAU, K, F, STRIPE, text, down, burst, rays, disc, fill, line, rr, bars, handShape, HERO };
