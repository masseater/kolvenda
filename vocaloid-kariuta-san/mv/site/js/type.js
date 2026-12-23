import { clamp, ease } from "./core.js";
export const F = { kaku: "kaku", bold: "kakub", magic: "magic", lub: "lub", raw: "Times, 'Hiragino Mincho ProN', 'Yu Mincho', 'MS PMincho', 'Noto Serif CJK JP', serif" };
const W = new Map();
const mc = document.createElement("canvas").getContext("2d");
export const adv = (s, f = "kaku") => {
  const k = f + s;
  if (!W.has(k)) {
    mc.font = `100px ${F[f]}`;
    W.set(k, mc.measureText(s).width / 100);
  }
  return W.get(k);
};
export const width = (s, f, size, track = 0) => [...s].reduce((a, c) => a + adv(c, f) * size + track * size, -track * size);
export function T(c, s, x, y, size, o = {}) {
  const { f = "kaku", fill = "#111", align = "center", base = "middle", rot = 0, sx = 1, sy = 1, stroke, lw = 0, a = 1 } = o;
  if (a <= 0 || size < 1) return;
  c.save();
  c.translate(x, y);
  if (rot) c.rotate(rot);
  if (sx !== 1 || sy !== 1) c.scale(sx, sy);
  c.globalAlpha *= a;
  c.font = `${size}px ${F[f]}`;
  c.textAlign = align;
  c.textBaseline = base;
  const dy = base === "middle" ? size * 0.04 : 0;
  if (stroke) {
    c.lineJoin = "round";
    c.strokeStyle = stroke;
    c.lineWidth = lw;
    c.strokeText(s, 0, dy);
  }
  if (fill) {
    c.fillStyle = fill;
    c.fillText(s, 0, dy);
  }
  c.restore();
}
export function fit(s, f, w, max, track = 0) {
  return Math.min(max, w / Math.max(0.01, width(s, f, 1, track)));
}
export function row(gl, o) {
  const { f = "kaku", size, x = 0, y = 0, align = "center", track = 0, vertical = false } = o;
  const out = [];
  if (vertical) {
    const st = size * (1 + track);
    let yy = y - (align === "center" ? (st * gl.length) / 2 : 0) + st / 2;
    for (const g of gl) {
      out.push({ c: g[0], t: g[1], d: g[2], x, y: yy, w: size });
      yy += st;
    }
    return out;
  }
  const ws = gl.map((g) => width(g[0], f, size));
  const tot = ws.reduce((a, b) => a + b + track * size, -track * size);
  let xx = align === "center" ? x - tot / 2 : align === "right" ? x - tot : x;
  gl.forEach((g, i) => {
    out.push({ c: g[0], t: g[1], d: g[2], x: xx + ws[i] / 2, y, w: ws[i], i });
    xx += ws[i] + track * size;
  });
  return out;
}
export const str = (gl) => gl.map((g) => g[0]).join("");
export const half = (l, h) => l.g.filter((g) => g[3] === h);
let VW = 1920;
export const setView = (w) => (VW = w);
export function sing(c, gl, p, o0) {
  let o = o0;
  if (!o.vertical && gl.length) {
    const room = o.align === "left" ? VW - o.x - 24 : o.align === "right" ? o.x - 24 : 2 * Math.min(o.x, VW - o.x) - 48;
    const sz = fit(str(gl), o.f || "kaku", Math.max(200, room), o.size, o.track || 0);
    if (sz < o.size) o = { ...o, size: sz, lw: o.lw && (o.lw * sz) / o.size };
  }
  const { f = "kaku", size, anim = "pop", fill = "#111", future = 0, stroke, lw, vertical } = o;
  row(gl, o).forEach((g, i) => {
    const u = p - g.t;
    if (u < 0) {
      if (future) T(c, g.c, g.x, g.y, size, { f, fill: o.futureFill || fill, a: future, stroke, lw });
      return;
    }
    let s = 1, dx = 0, dy = 0, r = 0, a = 1;
    const turn = vertical && g.c === "ー" ? Math.PI / 2 : 0;
    if (anim === "pop") s = 1 + 0.55 * (1 - ease.expo(u / 2.2));
    else if (anim === "drop") dy = -size * 0.9 * (1 - ease.expo(u / 2));
    else if (anim === "rise") dy = size * 0.7 * (1 - ease.expo(u / 2.4));
    else if (anim === "spin") {
      r = (1 - ease.expo(u / 2.5)) * (i % 2 ? 1.2 : -1.2);
      s = ease.back(u / 1.6);
    } else if (anim === "slam") s = 1 + 2.4 * (1 - ease.expo(u / 1.4));
    else if (anim === "write") a = clamp(u / 0.4);
    if (o.each) {
      const e = o.each(g, u, i) || {};
      s *= e.s ?? 1;
      dx += e.dx || 0;
      dy += e.dy || 0;
      r += e.r || 0;
      a *= e.a ?? 1;
      if (e.fill) {
        T(c, g.c, g.x + dx, g.y + dy, size * s, { f, fill: e.fill, rot: r + turn, a, stroke, lw });
        return;
      }
    }
    T(c, g.c, g.x + dx, g.y + dy, size * s, { f, fill, rot: r + turn, a, stroke, lw });
  });
}
