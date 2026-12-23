import { U, c3, v3 } from "./gfx.js";
import { lerp } from "./core.js";
const E = (o) => ({ sun: [0.4, 0.5, 0.7], amb: 1, glow: [0.2, 0.2, 1], cloud: [0, 0.4, 0, 1], cl: [1, 1, 1], cd: [0.5, 0.5, 0.5], disk: 0, diskI: 4, wet: 0, star: 0, exp: 1, sat: 1, hal: 0.1, grain: 0.05, ...o, zen: rgb(o.zen), hor: rgb(o.hor) });
const rgb = (h) => (Array.isArray(h) ? h : c3(h).toArray());
export const ENV = {
  fog: E({ zen: "#a9b4b8", hor: "#c8d0d0", sun: [-0.35, 0.75, 0.45], sunC: [0.5, 0.5, 0.48], fog: 0.0036, glow: [0.1, 0.2, 0], exp: 0.98, sat: 0.92, grain: 0.055 }),
  haze: E({ zen: "#9fb4c0", hor: "#dadfda", sun: [-0.4, 0.55, 0.5], sunC: [0.95, 0.9, 0.8], fog: 0.0026, glow: [0.2, 0.2, 0], cloud: [0.42, 0.5, 1.3, 0.8], cl: [1.0, 1.0, 0.98], cd: [0.62, 0.68, 0.72] }),
  noon: E({ zen: "#0f4c92", hor: "#5f9cc8", sun: [0.48, 0.62, 0.62], sunC: [2.6, 2.45, 2.15], amb: 1.15, fog: 0.0008, cloud: [0.5, 0.2, 3.1, 1.1], cl: [1.9, 1.88, 1.84], cd: [0.42, 0.5, 0.6], sat: 1.08, hal: 0.06, exp: 1.02 }),
  sand: E({ zen: "#4f382c", hor: "#b07c50", sun: [-0.5, 0.42, 0.45], sunC: [1.9, 1.42, 0.92], amb: 1.2, fog: 0.004, cloud: [0.7, 0.8, 5.2, 0.7], cl: [0.7, 0.47, 0.3], cd: [0.22, 0.15, 0.11], glow: [0.5, 0.3, 0], sat: 0.95, grain: 0.07 }),
  night: E({ zen: "#0a121c", hor: "#26313a", sun: [-0.62, 0.4, 0.62], sunC: [1.15, 0.95, 0.66], amb: 1.3, fog: 0.0023, cloud: [0.75, 0.7, 7.7, 0.6], cl: [0.055, 0.07, 0.085], cd: [0.02, 0.027, 0.036], glow: [0, 0, 0], wet: 1, exp: 1.5, sat: 0.96, hal: 0.22, grain: 0.065 }),
  dawn: E({ zen: "#27364f", hor: "#b0563c", sun: [0.5, 0.05, -1], sunC: [2.4, 0.95, 0.4], fog: 0.0016, cloud: [0.55, 0.4, 9.4, 0.8], cl: [0.75, 0.3, 0.2], cd: [0.1, 0.1, 0.15], glow: [0.6, 0.5, 0.3], wet: 0.5, exp: 1.1, hal: 0.14 }),
  red: E({ zen: "#3a0d14", hor: "#a8241a", sun: [0, 0.05, -1], sunC: [2.6, 0.62, 0.16], amb: 0.5, fog: 0.001, cloud: [0.4, 0.3, 11.2, 0.55], cl: [0.8, 0.17, 0.09], cd: [0.16, 0.03, 0.04], glow: [0.34, 0.2, 0.05], disk: 0.036, diskI: 1.2, exp: 0.95, sat: 1.0, hal: 0.1 }),
  gold: E({ zen: "#2f6ba6", hor: "#dca870", sun: [-0.62, 0.3, 0.58], sunC: [3.2, 2.15, 1.05], amb: 1.0, fog: 0.0009, cloud: [0.46, 0.3, 14.6, 0.9], cl: [1.7, 1.2, 0.85], cd: [0.5, 0.42, 0.5], glow: [0.4, 0.3, 0], exp: 1.0, sat: 1.05, hal: 0.1 }),
  end: E({ zen: "#b1a897", hor: "#d3c6b0", sun: [-0.35, 0.5, 0.5], sunC: [0.95, 0.82, 0.62], fog: 0.0036, glow: [0.3, 0.3, 0], exp: 0.98, sat: 0.92, grain: 0.055 }),
};
const mix = (a, b, t) => (Array.isArray(a) ? a.map((v, i) => lerp(v, b[i], t)) : lerp(a, b, t));
export const blend = (a, b, t) => (t <= 0 ? a : t >= 1 ? b : Object.fromEntries(Object.keys(a).map((k) => [k, mix(a[k], b[k], t)])));
export function apply(e, fin) {
  const s = (u, a) => u.value.set(...a);
  s(U.uZen, e.zen); s(U.uHor, e.hor); s(U.uSun, e.sun); U.uSun.value.normalize(); s(U.uSunC, e.sunC); s(U.uGlow, e.glow); s(U.uCloud, e.cloud); s(U.uCloudL, e.cl); s(U.uCloudD, e.cd);
  for (const [k, v] of [["uAmb", e.amb], ["uFog", e.fog], ["uDisk", e.disk], ["uDiskI", e.diskI], ["uWet", e.wet], ["uStar", e.star]]) U[k].value = v;
  for (const [k, v] of [["uExp", e.exp], ["uSat", e.sat], ["uHal", e.hal], ["uGrain", e.grain]]) fin[k].value = v;
}
