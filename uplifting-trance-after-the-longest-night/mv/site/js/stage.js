import { clamp, mix, step01, ramp, easeOut, rnd, wob, add, sub, mul, mad, cross, len, norm, polar, TAU } from "./math.js";
import { STEP } from "./score.js";

export const UP = [0, 1, 0];
export const heading = (path, t) => norm(sub(path(t + 0.06), path(t - 0.06)));
export const sway = (t, k = 1) => [wob(t * 0.7, 1) * 0.12 * k, wob(t * 0.9, 2) * 0.09 * k, wob(t * 0.6, 3) * 0.12 * k];

export const spline = (pts, times) => {
  const n = pts.length;
  return (t) => {
    let i = 0;
    while (i < n - 2 && t > times[i + 1]) i++;
    const u = (t - times[i]) / (times[i + 1] - times[i]), p = [pts[Math.max(0, i - 1)], pts[i], pts[i + 1], pts[Math.min(n - 1, i + 2)]];
    if (u < 0 || u > 1) {
      const e = u < 0 ? 0 : 1, a = u < 0 ? p[1] : p[2], d = mul(sub(p[2], p[1]), 1);
      return mad(a, d, u - e);
    }
    return [0, 1, 2].map((k) => {
      const [a, b, c, d] = p.map((q) => q[k]);
      return b + 0.5 * u * (c - a + u * (2 * a - 5 * b + 4 * c - d + u * (3 * (b - c) + d - a)));
    });
  };
};

export const bird = (pos, fwd, up, phase, o = {}) => [pos[0], pos[1], pos[2], fwd[0], fwd[1], fwd[2], up[0], up[1], up[2], phase, o.amp ?? 1, o.open ?? 1, o.pose ?? 0, 0, o.run ?? 0, o.foot ?? 0, 0];
export const floating = (x, z, az, pose = 1, o = {}) => bird([x, 0.02 + (o.y ?? 0), z], polar(az, o.tip ?? 0), UP, o.phase ?? 0, { amp: 0, open: 0, ...o, pose });

export function flock(path, t, o) {
  const { n, phase, amp = 1, gap = 2.7, wide = 0.82, seed = 0, lift = 0, loose = 0.4, stack = 0.05, run = 0, foot = 0, wave = 0.055, side = 0, bank = 1, open = 1 } = o;
  const out = [], v = len(sub(path(t + 0.05), path(t - 0.05))) / 0.1;
  for (let i = 0; i < n; i++) {
    const r = side ? i : Math.ceil(i / 2), sg = side || (i % 2 ? 1 : -1), lag = Math.min(4, (r * gap) / Math.max(v, 4)), q = t - lag;
    const p = path(q), f = heading(path, q), f2 = heading(path, q + 0.25), right = norm(cross(f, UP)), turn = clamp((f2[0] * right[0] + f2[2] * right[2]) * 3 * bank, -0.9, 0.9);
    const s = i + seed * 57, lx = sg * r * gap * wide + wob(t * 0.5, s) * loose * (i ? 1 : 0.25), ly = wob(t * 0.62, s + 9) * loose * 0.8 * (i ? 1 : 0.2) + r * stack + (i ? 0 : lift);
    const lz = wob(t * 0.41, s + 5) * loose * (i ? 1 : 0.2);
    const pos = add(add(p, mul(right, lx)), add(mul(f, lz), [0, ly, 0]));
    out.push(bird(pos, norm(add(f, [0, wob(t * 0.8, s) * 0.03, 0])), norm(add(UP, mul(right, turn + wob(t * 0.55, s + 3) * 0.07))), phase - r * wave - rnd(s, 3) * 0.05, { amp: amp * (0.92 + 0.16 * rnd(s, 8)), open, run, foot: foot + rnd(s, 4) }));
  }
  return out;
}

export const skein = (path, t, o) => {
  const out = [];
  for (let k = 0; k < o.groups; k++) {
    const q = [rnd(k, 21 + (o.seed || 0)) * 2 - 1, rnd(k, 22) * 2 - 1, rnd(k, 23) * 2 - 1], dt = q[2] * (o.spread[2] || 0);
    const at = (x) => {
      const p = path(x - dt), f = heading(path, x - dt), r = norm(cross(f, UP));
      return add(add(p, mul(r, q[0] * o.spread[0])), [0, q[1] * o.spread[1], 0]);
    };
    out.push(...flock(at, t, { ...o, n: o.size + Math.floor(rnd(k, 25) * o.size), seed: k + 3, side: k % 3 === 1 ? 1 : k % 3 === 2 ? -1 : 0, phase: o.phase - rnd(k, 26) * 0.16 }));
  }
  return out;
};

const cx = Math.cos, sx = Math.sin;
const VN = 180;
export function veil(sc, b, t, eye, ribbons) {
  const data = new Float32Array(ribbons.length * (VN + 1) * 16), runs = [];
  let k = 0;
  ribbons.forEach((r, j) => {
    const c = sc[r.lane || "lead"];
    runs.push([k / 8, (VN + 1) * 2]);
    for (let i = 0; i <= VN; i++) {
      const u = i / VN, bb = b - (1 - u) * r.span, m = c.at(bb), live = r.steady ? 1 : c.live(bb);
      const az = mix(r.az0, r.az1, u) + 0.045 * sx(u * 19 + t * 0.22 + j * 2) + 0.02 * sx(u * 43 - t * 0.31 + j);
      const e0 = r.el + r.hi * (m - 0.35) + 0.012 * sx(u * 31 + t * 0.6 + j * 4), tall = r.tall * (0.72 + 0.28 * sx(bb * 2.1 + j) + 0.35 * live * (m - 0.3));
      const e1 = Math.min(1.45, e0 + Math.max(0.05, tall)), R = 9000, a = ramp(0, 0.16, u) * step01(1, r.edge ?? 0.9, u) * (r.from === undefined ? 1 : ramp(r.from, r.from + 0.12, bb)) * mix(0.28, 1, live) * (r.power ?? 1), x = bb * 0.55 + j * 3.3;
      const lean = 0.05 * sx(u * 7 + j);
      data.set([sx(az) * cx(e0) * R, sx(e0) * R, cx(az) * cx(e0) * R, 0, x, a, r.rim ?? 1, 0, sx(az + lean) * cx(e1) * R, sx(e1) * R, cx(az + lean) * cx(e1) * R, 1, x, a, r.rim ?? 1, 0], k);
      k += 16;
    }
  });
  return { data, runs };
}

const SKY = [];
for (let i = 0; i < 620; i++) {
  const el = Math.asin(0.04 + 0.96 * rnd(i, 51) ** 1.15), az = rnd(i, 52) * TAU;
  SKY.push([...polar(az, el), 0.0009 + 0.0017 * rnd(i, 53) ** 5, 0.35 + 0.65 * rnd(i, 54), rnd(i, 55) * 9]);
}
export function stars(sc, s, t, az, amount, o = {}) {
  const out = [];
  if (amount <= 0) return out;
  for (const q of SKY) out.push(q[0], q[1], q[2], q[3], q[4] * amount * (0.75 + 0.25 * Math.sin(t * 1.7 + q[5])), 0);
  for (const [age, n] of sc.recent("arp", s, 1.5, 24)) {
    const i = Math.round(n[0]), k = i % 16, bar = Math.floor(i / 16);
    const a = az + ((k * 5) % 16 - 7.5) * 0.085 + (rnd(bar % 8, 61 + k) - 0.5) * 0.09, el = (o.low ?? 0.16) + ((n[2] - 64) / 22) * (o.high ?? 0.55) + (rnd(k, 62) - 0.5) * 0.06;
    const g = Math.exp(-age * 2.6);
    out.push(...polar(a, el), 0.0025 + 0.0085 * g * n[3], Math.min(1, g * 1.7) * amount, 1);
  }
  return out;
}

export const splash = (out, x, z, age, seed, o = {}) => {
  const { n = 10, power = 1, dir = [0, 0], y = 0.03, life = 0.9, size = 0.02 } = o;
  if (age < 0 || age > life) return;
  for (let i = 0; i < n; i++) {
    const a = rnd(seed * 31 + i, 81) * TAU, v = (0.5 + 1.5 * rnd(seed * 31 + i, 82)) * power, up = (1.6 + 2.2 * rnd(seed * 31 + i, 83)) * power;
    const px = x + (Math.sin(a) * v * 0.6 + dir[0]) * age, pz = z + (Math.cos(a) * v * 0.6 + dir[1]) * age, py = y + up * age - 4.9 * age * age;
    if (py < 0) continue;
    out.push(px, py, pz, size * (0.5 + rnd(seed * 31 + i, 84)), 0, 0, 0, clamp((life - age) * 5));
  }
};

export const puff = (out, p, age, seed, o = {}) => {
  const { n = 14, power = 1, life = 1.6, size = 0.5 } = o;
  if (age < 0 || age > life) return;
  const e = 1 - Math.exp(-age * 2.6);
  for (let i = 0; i < n; i++) {
    const d = norm([rnd(seed * 17 + i, 91) - 0.5, rnd(seed * 17 + i, 92) * 0.7 - 0.1, rnd(seed * 17 + i, 93) - 0.5]), r = (1.5 + 5 * rnd(seed * 17 + i, 94)) * power * e;
    out.push(p[0] + d[0] * r, p[1] + d[1] * r, p[2] + d[2] * r, size * (0.35 + rnd(seed * 17 + i, 95)) * (1 - age / life) ** 0.7, 0, 0, 0, 0.95);
  }
};

export const strokes = (out, eye, vel, t, o) => {
  const { n = 60, box = 40, long = 6, thin = 0.05, alpha = 1, seed = 0, near = 4 } = o, d = norm(vel);
  if (alpha <= 0.01) return;
  for (let i = 0; i < n; i++) {
    const h = [rnd(i, 101 + seed), rnd(i, 102 + seed), rnd(i, 103 + seed)];
    const q = h.map((x, k) => {
      const w = x * box - vel[k] * t * (0.8 + 0.4 * rnd(i, 104)) - eye[k];
      return ((((w + box / 2) % box) + box) % box) - box / 2;
    });
    const r = len(q);
    if (r < near || r > box / 2) continue;
    out.push(eye[0] + q[0], eye[1] + q[1], eye[2] + q[2], thin * (0.5 + rnd(i, 105)), ...mul(d, long * (0.4 + rnd(i, 106))), alpha * step01(box / 2, box * 0.32, r) * step01(near, near * 2, r));
  }
};

export const jolt = (sc, s, k, decay = 9) => {
  const q = sc.since("kick", s), a = q.vel * Math.exp(-q.age * decay) * k, w = rnd(q.i, 41) * TAU;
  return [Math.cos(w) * a, Math.sin(w) * a * 0.7];
};
export const notesOn = (sc, lane, s, sec, max) => sc.recent(lane, s, sec, max);
export const steps = (n) => n * STEP;
export { easeOut };
