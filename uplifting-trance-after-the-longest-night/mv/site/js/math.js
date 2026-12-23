export const TAU = Math.PI * 2;
export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const mix = (a, b, t) => a + (b - a) * t;
export const step01 = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const ramp = (a, b, x) => clamp((x - a) / (b - a));
export const easeOut = (t) => 1 - (1 - clamp(t)) ** 3;
export const easeIn = (t) => clamp(t) ** 3;
export const easeInOut = (t) => ((t = clamp(t)), t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
export const rnd = (i, s = 0) => {
  let h = Math.imul((i | 0) + 1, 374761393) + Math.imul((s | 0) + 1, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h = Math.imul(h ^ (h >>> 16), 2246822519);
  return ((h ^ (h >>> 13)) >>> 0) / 4294967296;
};
export const wob = (t, s) => Math.sin(t * 1.0 + s * 12.9) * 0.5 + Math.sin(t * 1.73 + s * 78.2) * 0.3 + Math.sin(t * 2.91 + s * 37.7) * 0.2;

export const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
export const mad = (a, b, k) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const mix3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const len = (a) => Math.hypot(a[0], a[1], a[2]);
export const norm = (a) => mul(a, 1 / (len(a) || 1));
export const polar = (az, el) => [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)];

export const basis = (dir, roll = 0) => {
  const f = norm(dir);
  let r = cross(f, Math.abs(f[1]) > 0.9995 ? [0, 0, 1] : [0, 1, 0]);
  r = norm(r);
  const u = cross(r, f), c = Math.cos(roll), s = Math.sin(roll);
  return { f, r: add(mul(r, c), mul(u, s)), u: add(mul(u, c), mul(r, -s)) };
};

export const lookAt = (eye, target, up = [0, 1, 0], roll = 0) => {
  const f = norm(sub(target, eye));
  let r = norm(cross(f, up)), u = cross(r, f);
  const c = Math.cos(roll), s = Math.sin(roll);
  [r, u] = [add(mul(r, c), mul(u, s)), add(mul(u, c), mul(r, -s))];
  return { m: new Float32Array([r[0], u[0], -f[0], 0, r[1], u[1], -f[1], 0, r[2], u[2], -f[2], 0, -dot(r, eye), -dot(u, eye), dot(f, eye), 1]), r, u, f };
};
export const perspective = (fovY, aspect, near, far) => {
  const f = 1 / Math.tan(fovY / 2), n = 1 / (near - far);
  return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * n, -1, 0, 0, 2 * far * near * n, 0]);
};
export const mmul = (a, b) => {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
  return o;
};
export const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
