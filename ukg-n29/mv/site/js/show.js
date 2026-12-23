import { BAR, B, T, clamp, expo, io } from "./core.js";
import { PAL, blend } from "./ink.js";
import { rect } from "./draw.js";
import { SHOTS, ROLLS } from "./shots.js";
const REW = [T(74, 1), T(75, 5)], KEYS = [74.0, 73.55, 73.1, 72.7, 72.2, 71.5, 70.97];
export const flags = { calm: false };
const strip = (c, y, f) => {
  c.save();
  c.beginPath();
  c.rect(0, y, 1920, 1080);
  c.clip();
  c.translate(0, y);
  const p = f();
  c.restore();
  rect(c, 0, y - 5, 1920, 10, "K");
  return p;
};
const shotAt = (b) => {
  let i = SHOTS.length - 1;
  while (i > 0 && SHOTS[i][0] > b + 1e-6) i--;
  return i;
};
const paint = (c, i, t) => {
  c.save();
  const p = SHOTS[i][1](c, t, t / BAR);
  c.restore();
  return typeof p === "string" ? PAL[p] : p;
};
export function show(c, t) {
  const cut = flags.calm && ((t >= T(24) && t < T(40)) || (t >= T(76) && t < T(100)));
  if (cut) t = T(Math.floor(t / BAR + 1e-6), 10) + 0.2 + ((t / BAR) % 1) * 0.2;
  const b = t / BAR;
  if (t >= REW[0] && t < REW[1]) {
    const u = (t - REW[0]) / (REW[1] - REW[0]), n = KEYS.length - 1, f = n * (u < 0.85 ? io(u / 0.85) * 0.985 : 0.985 + 0.015 * io((u - 0.85) / 0.15));
    const i = Math.min(n - 1, Math.floor(f)), g = f - i, at = (k) => (KEYS[k] - (t - REW[0]) * 0.12) * BAR;
    let p;
    if (flags.calm) return paint(c, shotAt(KEYS[Math.round(f)]), at(Math.round(f)));
    p = strip(c, g * 1080, () => paint(c, shotAt(at(i) / BAR), at(i)));
    const q = strip(c, (g - 1) * 1080, () => paint(c, shotAt(at(i + 1) / BAR), at(i + 1)));
    return g < 0.5 ? p : q;
  }
  if (!flags.calm)
    for (const r of ROLLS) {
      const a = r - 0.13, z = r + 0.13;
      if (b >= a && b < z) {
        const u = (b - a) / (z - a), f = u < 0.5 ? 0.86 * (u * 2) ** 2.4 : 0.86 + 0.14 * expo((u - 0.5) * 2), i = shotAt(r + 0.001);
        const p = strip(c, -f * 1080, () => paint(c, i - 1, t)), q = strip(c, (1 - f) * 1080, () => paint(c, i, Math.max(t, r * BAR)));
        return f < 0.5 ? p : q;
      }
    }
  return paint(c, shotAt(b), t);
}
export const frameNo = (t) => Math.floor(t / B + 1e-4);
