import { ink } from "./ink.js";
import { TAU } from "./core.js";
const cache = new Map();
export const P2 = (d) => cache.get(d) || (cache.set(d, new Path2D(d)), cache.get(d));
const fillOf = (f) => (typeof f === "string" && f.length === 1 ? ink(f) : f);
export const lg = (c, x0, y0, x1, y1, ...s) => {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  s.forEach(([o, k, a = 1]) => g.addColorStop(o, k.length === 1 ? ink(k, a) : k));
  return g;
};
export const rg = (c, x, y, r0, r1, ...s) => {
  const g = c.createRadialGradient(x, y, r0, x, y, r1);
  s.forEach(([o, k, a = 1]) => g.addColorStop(o, k.length === 1 ? ink(k, a) : k));
  return g;
};
export const path = (c, d, f) => {
  c.fillStyle = fillOf(f);
  c.fill(typeof d === "string" ? P2(d) : d);
};
export const line = (c, d, w, f, cap = "butt") => {
  c.lineWidth = w;
  c.lineCap = cap;
  c.lineJoin = cap === "round" ? "round" : "miter";
  c.strokeStyle = fillOf(f);
  c.stroke(typeof d === "string" ? P2(d) : d);
};
export const rect = (c, x, y, w, h, f) => {
  c.fillStyle = fillOf(f);
  c.fillRect(x, y, w, h);
};
export const rr = (c, x, y, w, h, r, f) => {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fillStyle = fillOf(f);
  c.fill();
};
export const poly = (c, p, f) => {
  c.beginPath();
  for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
  c.closePath();
  c.fillStyle = fillOf(f);
  c.fill();
};
export const circ = (c, x, y, r, f, ry = r, rot = 0) => {
  c.beginPath();
  c.ellipse(x, y, Math.max(0, r), Math.max(0, ry), rot, 0, TAU);
  c.fillStyle = fillOf(f);
  c.fill();
};
export const ring = (c, x, y, r, w, f) => {
  c.beginPath();
  c.arc(x, y, Math.max(0, r), 0, TAU);
  c.lineWidth = w;
  c.strokeStyle = fillOf(f);
  c.stroke();
};
export const seglin = (c, x0, y0, x1, y1, w, f, cap = "butt") => {
  c.beginPath();
  c.moveTo(x0, y0);
  c.lineTo(x1, y1);
  c.lineWidth = w;
  c.lineCap = cap;
  c.strokeStyle = fillOf(f);
  c.stroke();
};
export const at = (c, x, y, s, f, rot = 0, sy = s) => {
  c.save();
  c.translate(x, y);
  if (rot) c.rotate(rot);
  c.scale(s, sy);
  f(c);
  c.restore();
};
export const clip = (c, d, f) => {
  c.save();
  c.clip(typeof d === "string" ? P2(d) : d);
  f(c);
  c.restore();
};
export const box = (c, x, y, w, h, f) => {
  c.save();
  c.beginPath();
  c.rect(x, y, w, h);
  c.clip();
  f(c);
  c.restore();
};
export const text = (c, s, x, y, size, f, { w = 700, wd = 100, a = "left", sp = 0 } = {}) => {
  c.font = `${w} ${size}px Cabin`;
  c.fontStretch = wd < 85 ? "condensed" : "normal";
  c.letterSpacing = `${sp}px`;
  c.textAlign = a;
  c.textBaseline = "alphabetic";
  c.fillStyle = fillOf(f);
  c.fillText(s, x, y);
};
export const sampler = (d, n = 160) => {
  const e = document.createElementNS("http://www.w3.org/2000/svg", "path");
  e.setAttribute("d", d);
  const L = e.getTotalLength(), a = [];
  for (let i = 0; i <= n; i++) {
    const p = e.getPointAtLength((L * i) / n);
    a.push([p.x, p.y]);
  }
  return { L, at: (u) => {
    const x = Math.max(0, Math.min(n - 1e-3, u * n)), i = Math.floor(x), f = x - i, p = a[i], q = a[i + 1];
    return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, Math.atan2(q[1] - p[1], q[0] - p[0])];
  } };
};
