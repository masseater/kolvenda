export type M = Float32Array;
export type V = [number, number, number];
export const TAU = Math.PI * 2;
export const clamp = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const mix3 = (a: V, b: V, t: number): V => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export const span = (x: number, a: number, b: number) => clamp((x - a) / (b - a));
export const mod = (x: number, n: number) => ((x % n) + n) % n;
export const smooth = (x: number) => ((x = clamp(x)), x * x * (3 - 2 * x));
export const out = (x: number, k = 3) => 1 - (1 - clamp(x)) ** k;
export const inn = (x: number, k = 3) => clamp(x) ** k;
export const io = (x: number) => ((x = clamp(x)), x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
export const over = (x: number, s = 1.7) => ((x = clamp(x) - 1), 1 + (s + 1) * x ** 3 + s * x ** 2);
export const rnd = (i: number, s = 0) => {
  const x = Math.sin(i * 127.1 + s * 311.7 + 74.7) * 43758.5453;
  return x - Math.floor(x);
};

const POOL = 24576;
const pool: M[] = Array.from({ length: POOL }, () => new Float32Array(12));
let top = 0;
export const recycle = () => {
  top = 0;
};
const take = () => pool[top++ % POOL];

export function trs(x: number, y: number, z: number, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx): M {
  const o = take();
  const a = Math.sin(rx), b = Math.cos(rx), c = Math.sin(ry), d = Math.cos(ry), e = Math.sin(rz), f = Math.cos(rz);
  o[0] = (d * f + c * a * e) * sx;
  o[1] = (-d * e + c * a * f) * sy;
  o[2] = c * b * sz;
  o[3] = x;
  o[4] = b * e * sx;
  o[5] = b * f * sy;
  o[6] = -a * sz;
  o[7] = y;
  o[8] = (-c * f + d * a * e) * sx;
  o[9] = (c * e + d * a * f) * sy;
  o[10] = d * b * sz;
  o[11] = z;
  return o;
}
export function mul(a: M, b: M): M {
  const o = take();
  for (let r = 0; r < 12; r += 4) {
    const x = a[r], y = a[r + 1], z = a[r + 2];
    o[r] = x * b[0] + y * b[4] + z * b[8];
    o[r + 1] = x * b[1] + y * b[5] + z * b[9];
    o[r + 2] = x * b[2] + y * b[6] + z * b[10];
    o[r + 3] = x * b[3] + y * b[7] + z * b[11] + a[r + 3];
  }
  return o;
}
export const at = (m: M, x: number, y: number, z: number): V => [
  m[0] * x + m[1] * y + m[2] * z + m[3],
  m[4] * x + m[5] * y + m[6] * z + m[7],
  m[8] * x + m[9] * y + m[10] * z + m[11],
];
export const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const add = (a: V, b: V, k = 1): V => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const len = (a: V) => Math.hypot(a[0], a[1], a[2]);
export const unit = (a: V): V => {
  const l = len(a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
export function bone(a: V, b: V, r: number, r2 = r): M {
  const o = take(), d = sub(b, a), l = len(d) || 1e-6, y: V = [d[0] / l, d[1] / l, d[2] / l];
  const h: V = Math.abs(y[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0], x = unit(cross(h, y)), z = cross(x, y);
  for (let k = 0; k < 3; k++) {
    o[k * 4] = x[k] * r;
    o[k * 4 + 1] = d[k];
    o[k * 4 + 2] = z[k] * r2;
    o[k * 4 + 3] = a[k];
  }
  return o;
}

export function persp(fy: number, asp: number, n: number, f: number) {
  const t = 1 / Math.tan(fy / 2);
  return new Float32Array([t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, (2 * f * n) / (n - f), 0]);
}
export const ortho = (w: number, h: number, n: number, f: number) => new Float32Array([2 / w, 0, 0, 0, 0, 2 / h, 0, 0, 0, 0, 2 / (n - f), 0, 0, 0, (f + n) / (n - f), 1]);
export function look(eye: V, to: V, roll = 0) {
  const z = unit(sub(eye, to));
  let up: V = Math.abs(z[1]) > 0.999 ? [0, 0, -1] : [0, 1, 0];
  let x = unit(cross(up, z));
  let y = cross(z, x);
  if (roll) {
    const c = Math.cos(roll), s = Math.sin(roll);
    const nx: V = [x[0] * c + y[0] * s, x[1] * c + y[1] * s, x[2] * c + y[2] * s];
    y = [y[0] * c - x[0] * s, y[1] * c - x[1] * s, y[2] * c - x[2] * s];
    x = nx;
  }
  return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1]);
}
export function mul4(a: Float32Array, b: Float32Array) {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k];
  return o;
}
