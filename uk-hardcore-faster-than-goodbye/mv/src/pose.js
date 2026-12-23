const TAU = Math.PI * 2;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ease = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
export const span = (a, b, x) => clamp((x - a) / (b - a));
export const back = (t) => { t = clamp(t); const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const cr = (us, vs, u) => {
  let i = 0; while (i < us.length - 2 && u > us[i + 1]) i++;
  const t = clamp((u - us[i]) / (us[i + 1] - us[i])), p1 = vs[i], p2 = vs[i + 1], d = us[i + 1] - us[i];
  const m1 = i > 0 ? ((p2 - vs[i - 1]) / (us[i + 1] - us[i - 1])) * d : p2 - p1, m2 = i < us.length - 2 ? ((vs[i + 2] - p1) / (us[i + 2] - us[i])) * d : p2 - p1;
  const t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * p1 + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * p2 + (t3 - t2) * m2;
};
export const mixP = (a, b, t) => {
  if (t <= 0) return a; if (t >= 1) return b;
  const o = {};
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[k], y = b[k]; o[k] = x === undefined ? y : y === undefined ? x : typeof x === "number" ? lerp(x, y, t) : Array.isArray(x) ? y.map((v, i) => lerp(x[i] ?? v, v, t)) : typeof x === "object" ? mixP(x, y, t) : t < 0.5 ? x : y; }
  return o;
};
export const rest = () => ({ x: 0, y: 0, z: 0, yaw: 0, pitch: 0, roll: 0, hx: 0, hy: 0.858, hz: 0, hipX: 0, hipY: 0, hipZ: 0, spX: 0, spY: 0, spZ: 0, chX: 0, chY: 0, chZ: 0, nkX: 0, nkY: 0, nkZ: 0, arL: [0.02, 0.14, 0.1, 0.25, 0.1], arR: [0.02, 0.14, 0.1, 0.25, 0.1], ftL: [0, 0.082, 0, 0, 0.12, 0.12], ftR: [0, 0.082, 0, 0, 0.12, 0.12], lace: [0, 0, 0], x_: hang(0, 0) });
const hang = (back, side) => ({ x0: [back, 0, side], x1: [back * 0.6, 0, side * 0.8], x2: [back * 0.6, 0, side * 0.8], x3: [back * 0.5, 0, 0.02 + side], x4: [back * 0.5, 0, -0.02 + side], x5: [0, 0, 0] });
function foot(f, k) {
  f = ((f % 1) + 1) % 1; const st = k.st;
  if (f < st) { const u = f / st, z = lerp(k.zc, k.zt, u), r = ease(span(0.55, 1, u)); return [z, 0.082 + r * 0.085, lerp(-0.12, 0, span(0, 0.18, u)) + r * 0.85, k.wide, 0.06, 0.05]; }
  const s = (f - st) / (1 - st), us = [0, 0.18, 0.38, 0.58, 0.76, 0.9, 1], h = k.lift;
  return [cr(us, [k.zt, k.zt - 0.07, k.zt * 0.42, 0.1, k.zc + 0.06, k.zc + 0.07, k.zc], s), cr(us, [0.167, 0.17 + 0.25 * h, 0.17 + 0.42 * h, 0.13 + 0.36 * h, 0.13 + 0.27 * h, 0.17, 0.09], s), cr(us, [0.9, 1.25, 1.3, 0.75, 0.2, -0.16, -0.12], s), k.wide, 0.06, 0.05];
}
// ph counts strides: a foot lands at every multiple of 0.5.
export function run(ph, o = {}) {
  o = { lean: 0.24, arm: 0.95, elbow: 1.55, zc: 0.31, zt: -0.55, st: 0.27, lift: 1, hy: 0.822, bob: 0.036, twist: 1, wind: 1, head: 0, look: 0, wide: -0.03, ab: 0.24, ...o };
  const a = ph * TAU, c = Math.cos(a), st = ph * 2, bob = -Math.cos((st - o.st) * TAU) * o.bob, P = rest(), k = o;
  P.hy = o.hy + bob; P.hz = 0.02; P.hipX = o.lean * 0.42; P.hipY = -0.17 * c * o.twist; P.hipZ = 0.05 * Math.cos((ph - 0.13) * TAU);
  P.spX = o.lean * 0.3; P.spY = 0.16 * c * o.twist; P.spZ = -0.03 * Math.cos((ph - 0.13) * TAU); P.chX = o.lean * 0.3; P.chY = 0.26 * c * o.twist;
  P.nkX = -o.lean * 0.78 + o.head + 0.03 * Math.cos((st - 0.4) * TAU); P.nkY = -0.24 * c * o.twist + o.look; P.nkZ = 0.02 * c;
  const swing = (g) => [0.05 - o.arm * g + (g < 0 ? -0.05 * g : 0), o.ab, 0.45 + 0.35 * -g, o.elbow - 0.32 * g, 0.1];
  P.arL = swing(c); P.arR = swing(-c); P.ftL = foot(ph, k); P.ftR = foot(ph + 0.5, k);
  const lag = Math.cos((st - 0.55) * TAU), l2 = Math.cos((st - 0.75) * TAU), sw = Math.sin((ph - 0.1) * TAU), w = o.wind;
  P.x_ = { x0: [0.42 * w + 0.26 * lag, 0, 0.1 * sw], x1: [0.4 * w + 0.12 * lag, 0, 0.2 + 0.16 * lag + 0.06 * sw], x2: [0.4 * w + 0.12 * lag, 0, -0.2 - 0.16 * lag + 0.06 * sw], x3: [0.62 * w + 0.22 * lag - 0.2 * c, 0, 0.1], x4: [0.62 * w + 0.22 * lag + 0.2 * c, 0, -0.1], x5: [0.05 * l2, 0, 0.04 * sw] };
  P.lace = [0.5 * Math.sin((st + 0.2) * TAU) - 0.2, 0.7 * Math.sin((ph * 2 + 0.55) * TAU), 0.5 * Math.cos((st + 0.1) * TAU)];
  return P;
}
export const joPony = (P, ph, w = 1) => { const st = ph * 2, l = (q) => Math.cos((st - q) * TAU), s = (q) => Math.sin((ph - q) * TAU); P.x_ = { ...P.x_, x0: [0.35 * w + 0.22 * l(0.5), 0, 0.12 * s(0.05)], x1: [0.32 * w + 0.28 * l(0.68), 0, 0.18 * s(0.15)], x2: [0.2 * w + 0.32 * l(0.88), 0, 0.22 * s(0.25)] }; return P; };
export function walk(ph, o = {}) {
  o = { lean: 0.04, arm: 0.4, elbow: 0.35, st: 0.6, wide: -0.02, zc: 0.29, zt: -0.3, head: 0, look: 0, ...o };
  const a = ph * TAU, c = Math.cos(a), P = rest(), st = ph * 2;
  const f = (q) => { q = ((q % 1) + 1) % 1; if (q < o.st) { const u = q / o.st, r = ease(span(0.68, 1, u)); return [lerp(o.zc, o.zt, u), 0.082 + r * 0.07, lerp(-0.25, 0, span(0, 0.15, u)) + r * 0.6, o.wide]; } const s = (q - o.st) / (1 - o.st); return [cr([0, 0.4, 0.8, 1], [o.zt, -0.02, o.zc + 0.02, o.zc], s), cr([0, 0.4, 0.8, 1], [0.152, 0.17, 0.115, 0.082], s), cr([0, 0.4, 0.8, 1], [0.6, 0.35, -0.28, -0.25], s), o.wide]; };
  P.hy = 0.842 - 0.014 * Math.cos((st - 0.1) * TAU); P.hipX = o.lean; P.hipY = -0.1 * c; P.spY = 0.1 * c; P.chY = 0.09 * c; P.nkX = -o.lean + o.head; P.nkY = o.look - 0.08 * c;
  const sw = (g) => [-o.arm * g + 0.04, 0.13, 0.1, o.elbow - 0.15 * g, 0.1];
  P.arL = sw(c); P.arR = sw(-c); P.ftL = f(ph); P.ftR = f(ph + 0.5); P.x_ = hang(0.12 + 0.05 * Math.cos(st * TAU), 0.04 * Math.sin(a)); return P;
}
export function stand(t = 0, o = {}) { const P = rest(), b = Math.sin(t * TAU * (o.rate || 0.25)); Object.assign(P, { hy: 0.853 + 0.004 * b, chX: -0.02 * b }, o.set || {}); P.ftL = [0.03, 0.082, 0, 0.012, 0.12, 0.22]; P.ftR = [-0.03, 0.082, 0, 0.012, 0.12, 0.22]; const w = o.wind || 0; P.x_ = hang(0.1 * w + 0.06 * w * Math.sin(t * 2.1), 0.22 * w + 0.1 * w * Math.sin(t * 1.7)); return P; }
export function pant(t) { const b = Math.sin(t * TAU), P = rest(); Object.assign(P, { hy: 0.775 - 0.008 * b, hz: -0.12, hipX: 0.62 + 0.04 * b, spX: 0.3, chX: 0.22 + 0.07 * b, nkX: -0.28 + 0.08 * b }); P.ftL = [0.06, 0.082, 0, 0.05, 0.3, 0.25]; P.ftR = [-0.05, 0.082, 0, 0.05, 0.3, 0.25]; P.arL = [1.05, 0.1, 0.35, 0.28, 0.1]; P.arR = [1.05, 0.1, 0.35, 0.28, 0.1]; P.haL = [0.115, 0.54, 0.17]; P.haR = [-0.115, 0.54, 0.12]; P.x_ = hang(-0.55, 0); return P; }
export function crouch(t = 0) { const P = rest(); Object.assign(P, { hy: 0.5, hz: -0.2, hipX: 0.95, spX: 0.25, chX: 0.12, nkX: -0.75 }); P.ftL = [0.2, 0.082, 0, 0, 0.1, 0.05]; P.ftR = [-0.42, 0.17, 0.95, 0, 0.1, 0.05]; P.arL = [-0.75, 0.3, 0.3, 1.0, 0]; P.arR = [1.0, 0.12, 0.3, 0.5, 0]; P.x_ = hang(-0.1, 0); return P; }
export function leap(u) {
  const P = rest(), a = ease(u); Object.assign(P, { hy: 0.86, hipX: lerp(0.25, 0.05, a), hipY: -0.3, spX: 0.05, spY: 0.22, chX: lerp(0.1, -0.12, a), chY: 0.22, nkX: lerp(-0.4, -0.1, a), nkY: -0.1 });
  P.ftL = [lerp(0.5, 0.66, a), lerp(0.42, 0.36, a), lerp(0.2, -0.25, a), 0, 0.1, 0.05]; P.ftR = [lerp(-0.62, -0.7, a), lerp(0.24, 0.42, a), lerp(1.0, 1.4, a), 0, 0.1, 0.05];
  P.arL = [lerp(-0.9, -1.25, a), 0.6, 0.2, 0.55, 0]; P.arR = [lerp(1.3, 2.35, a), 0.85, 0.1, 0.3, 0]; P.x_ = { ...hang(0.7 + 0.12 * Math.sin(u * 9), 0), x1: [0.5, 0, 0.45], x2: [0.5, 0, -0.45] }; P.lace = [0.6, 0.6, 0.4]; return P;
}
export const land = () => { const P = rest(); Object.assign(P, { hy: 0.56, hz: -0.06, hipX: 0.6, spX: 0.25, chX: 0.1, nkX: -0.6 }); P.ftL = [0.3, 0.082, 0, 0, 0.15, 0.05]; P.ftR = [-0.42, 0.167, 0.9, 0, 0.1, 0.05]; P.arL = [-0.5, 0.75, 0, 0.7, 0]; P.arR = [0.7, 0.8, 0, 0.7, 0]; P.x_ = { ...hang(-0.25, 0), x1: [0, 0, 0.5], x2: [0, 0, -0.5] }; return P; };

export function sit(t = 0) { const P = rest(), b = Math.sin(t * 1.6); Object.assign(P, { hy: 0.56, hz: -0.02, hipX: 0.25, spX: 0.4, chX: 0.3 + 0.03 * b, nkX: 0.45 }); P.ftL = [0.42, 0.082, 0, 0.02, 0.1, 0.05]; P.ftR = [0.36, 0.082, 0, 0.02, 0.1, 0.05]; P.arL = [0.9, 0.05, 0.3, 0.9, 0]; P.arR = [0.9, 0.05, 0.3, 0.9, 0]; P.haL = [0.06, 0.62, 0.42]; P.haR = [-0.05, 0.64, 0.4]; P.x_ = hang(-0.35, 0); return P; }
export function kneel(t = 0) { const P = rest(), b = Math.sin(t * 5); Object.assign(P, { hy: 0.42, hz: -0.05, hipX: 0.45, spX: 0.4, chX: 0.25, nkX: 0.15 }); P.ftL = [0.3, 0.082, 0, 0.02, 0.15, 0.05]; P.ftR = [-0.42, 0.13, 1.2, 0, 0.1, 0.05, 0.6]; P.arL = [0.9, 0.1, 0.3, 0.9, 0]; P.arR = [0.9, 0.1, 0.3, 0.9, 0]; P.haL = [0.07 + 0.03 * b, 0.2, 0.46]; P.haR = [-0.07 - 0.03 * b, 0.2, 0.46]; P.x_ = hang(-0.2, 0); return P; }
