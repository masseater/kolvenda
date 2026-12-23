import { paper } from "./rig.js";
import { sheet, K, STRIPE, F, text, rays, disc, fill, line, burst, rr, good } from "./paint.js";
import { TAU, rnd } from "./core.js";

export const flat = (c, col) => ((c.fillStyle = col), c.fillRect(0, 0, 1920, 1080));
export const ray = (slot, a, b, n = 18, r = 0, y = 540) => paper(slot, `r${a}${b}${n}${r}${y}`, (c) => {
  flat(c, a);
  rays(c, 960, y, 1500, n, b, r);
}, 960, 540);
export const check = (slot, a, b, s = 240, dx = 0, dy = 0) => paper(slot, `c${a}${b}${s}${dx}${dy}`, (c) => {
  flat(c, a);
  c.fillStyle = b;
  for (let i = -2; i < 1920 / s + 2; i++) for (let j = -2; j < 1080 / s + 2; j++) if ((i + j) & 1) c.fillRect(i * s + (dx % (2 * s)), j * s + (dy % (2 * s)), s + 0.5, s + 0.5);
}, 960, 540);
export const dots = (slot, a, b, s = 110, k = 0, dy = 0) => paper(slot, `d${a}${b}${s}${k}${dy}`, (c) => {
  flat(c, a);
  c.fillStyle = b;
  c.beginPath();
  for (let j = -2; j < 1080 / s + 3; j++) for (let i = -1; i < 1920 / s + 2; i++) {
    const r = s * 0.5 * Math.min(0.98, Math.max(0.05, (j * s + (dy % (2 * s))) / 1080 + k)), x = (i + (j & 1) / 2) * s, y = j * s + (dy % (2 * s));
    c.moveTo(x + r, y);
    c.arc(x, y, r, 0, TAU);
  }
  c.fill();
}, 960, 540);
export const pack = (slot, seed, n = 5, rot = -0.2, dx = 0) => paper(slot, `p${seed}${n}${rot}${dx}`, (c) => {
  flat(c, K.ink);
  const im = sheet().image, s = 1920 / n;
  c.translate(960, 540);
  c.rotate(rot);
  for (let j = -n; j < n; j++) for (let i = -n - 1; i < n + 1; i++) {
    const k = Math.floor(rnd(i + 40 + j * 97, seed) * 40), d = j & 1 ? -dx : dx;
    c.drawImage(im, (k % 8) * 256, (k >> 3) * 256, 256, 256, i * s + (((d % s) + s) % s) + s * 0.02, j * s + s * 0.02, s * 0.96, s * 0.96);
  }
  c.fillStyle = "#15102b80";
  c.fillRect(-1600, -1600, 3200, 3200);
});
export const strip = (slot, dx = 0, cols = STRIPE, r = -0.35) => paper(slot, `s${dx}${cols}${r}`, (c) => {
  flat(c, cols[0]);
  c.translate(960, 540);
  c.rotate(r);
  const w = 190;
  for (let i = -9; i < 10; i++) (c.fillStyle = cols[(((i % cols.length) + cols.length) % cols.length)]), c.fillRect(-1500, i * w + (dx % (w * cols.length)), 3000, w + 1);
}, 960, 540);
export const flyer = (slot, v) => paper(slot, `f${v}`, (c) => {
  flat(c, "#ffe600");
  rays(c, 960, 100, 1800, 26, "#ffd000");
  c.fillStyle = "#e8122b";
  c.fillRect(0, 0, 1920, 210);
  text(c, ["深夜の大特価市", "万引き感謝デー", "五本指 超得祭"][v % 3], 700, 112, 170, { c: "#fff", w: 1180, st: [[K.ink, 0.06, 0.02, 0.04]] });
  burst(c, 1640, 118, 190, 22, 0.86);
  fill(c, "#1f4bff");
  text(c, "全品", 1640, 78, 72, { c: "#fff" });
  text(c, "0円", 1640, 165, 124, { c: "#ffe600" });
  c.fillStyle = K.ink;
  text(c, "AM3:05からお会計まで  お一人様 五本指まで", 30, 1052, 34, { f: F.mur, a: "left" });
});
const pics = new Map();
export const pic = (i) => {
  if (!pics.has(i)) {
    const v = document.createElement("canvas");
    v.width = 1280;
    v.height = 720;
    good(v.getContext("2d"), i, 1280, 720);
    pics.set(i, v);
  }
  return pics.get(i);
};
