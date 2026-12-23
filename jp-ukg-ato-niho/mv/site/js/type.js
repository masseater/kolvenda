import { D, clamp, line, ex, rnd } from "./core.js";
import { F } from "./plate.js";
export const WHITE = [0, 0, 0, 0], SUMI = [0.75, 0, 0, 0.95], SHU = [0, 0.95, 0.30, 0];
const SMALL = "っゃゅょぁぃぅぇぉッャュョ", ROT = "「」ー（）…〜", ALT = { "「": 1, "」": 1 };
export function glyph(p, c, x, y, s, o = {}) {
  const { ink = WHITE, a = 1, edge = 0, font = F.min, sx = 1, sy = 1, r = 0, hollow = 0, halo = 0 } = o;
  if (a <= 0) return;
  p.save();
  p.tr(x, y, sx, sy, r);
  p.font(`${s}px ${font}`);
  let dx = 0, dy = 0;
  if (SMALL.includes(c)) {
    dx = s * 0.10;
    dy = -s * 0.10;
  }
  if (ROT.includes(c)) {
    p.tr(0, 0, 1, 1, Math.PI / 2);
    if (ALT[c]) {
      dx = c === "「" ? s * 0.20 : -s * 0.20;
      dy = c === "「" ? -s * 0.02 : s * 0.02;
    }
  }
  if (edge > 0) p.op(halo ? [0.06, 0.02, 0.10, 0] : [0.95, 0, 0, 0.62], a * (halo ? 0.72 : 0.62), (q) => {
    q.lineWidth = halo ? edge * 1.7 : edge;
    q.lineJoin = "round";
    q.strokeText(c, dx, dy);
  });
  if (hollow) p.op(ink, a, (q) => {
    q.lineWidth = hollow;
    q.lineJoin = "round";
    q.strokeText(c, dx, dy);
  });
  else p.text(ink, c, dx, dy, a);
  p.restore();
}
export const glyphs = (k, i) => {
  const L = line(k, i);
  return L.g;
};
export const merged = (k, i, j) => [...glyphs(k, i), ...glyphs(k, j).map((g) => [g[0], g[1], g[2], 1])];
export function lyric(p, k, i, t, o) {
  const { x, y, s = 74, gap = 1.08, col = 1.55, drop = 0.9, ink = WHITE, edge = s * 0.10, until = 1e9, font, dir = -1, only, join, halo = 0 } = o, g = join !== undefined ? merged(k, i, join) : glyphs(k, i);
  let r = 0, n = 0;
  const x0 = x, rows = [];
  for (const [c, at, , row] of g) {
    if (row !== r) {
      r = row;
      n = 0;
    }
    (rows[r] ||= []).push([c, at, n++]);
  }
  rows.forEach((R, j) => {
    if (only !== undefined && only !== j) return;
    for (const [c, at, q] of R) {
      const u = (t - at) / 0.10;
      if (u < 0) continue;
      const e = ex(u), out = clamp((until - t) / 0.12);
      const px = x0 + dir * j * s * col, py = y + j * s * drop + q * s * gap;
      glyph(p, c, px, py, s, { ink, a: clamp(u * 2.5) * out, edge, halo, font, sx: 1.16 - 0.16 * e, sy: 1.16 - 0.16 * e, r: (rnd(q * 3 + j, i) - 0.5) * 0.035 });
    }
  });
}
export const lyricKey = (k, i, t, join) => {
  let s = "";
  for (const [, at] of join !== undefined ? merged(k, i, join) : glyphs(k, i)) {
    const u = (t - at) / 0.10;
    if (u < 0) break;
    s += u >= 7 ? "9" : Math.floor(u * 6) + ",";
  }
  return k + i + s;
};
export function seal(p, x, y, s, c, a = 1, r = 0) {
  if (a <= 0) return;
  p.save();
  p.tr(x, y, 1, 1, r);
  p.fill(SHU, (q) => q.roundRect(-s / 2, -s / 2, s, s, s * 0.09), a);
  p.font(`${s * 0.78}px ${F.min}`);
  p.text([0, 0.0, 0.02, 0], c, 0, s * 0.02, a);
  p.restore();
}
export function strip(p, x, y, w, h, ink, a = 1) {
  p.fill(ink, (q) => q.rect(x - w / 2, y, w, h), a);
  p.key(2.4, (q) => q.rect(x - w / 2 + 5, y + 5, w - 10, h - 10), a * 0.9);
}
export { D };
