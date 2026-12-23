export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const sm = (a, b, x) => ((x = clamp((x - a) / (b - a))), x * x * (3 - 2 * x));
export const TAU = Math.PI * 2;
export const rnd = (i, s = 0) => {
  const x = Math.sin(i * 127.1 + s * 311.7 + 74.7) * 43758.5453;
  return x - Math.floor(x);
};
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const norm = (a) => mul(a, 1 / (Math.hypot(...a) || 1));
export const mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16) / 255);
export const sph = (az, el) => [Math.cos(el) * Math.cos(az), Math.cos(el) * Math.sin(az), Math.sin(el)];

const bytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const gunzip = async (u) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
const field = async (p, nx, ny) => {
  const b = await gunzip(bytes(p.z)), n = nx * ny, q = new Int32Array(n), out = new Float32Array(n), k = (p.hi - p.lo) / (2 ** p.bits - 1);
  for (let j = 0, i = 0; j < ny; j++) {
    let run = 0;
    for (let x = 0; x < nx; x++, i++) {
      const d = ((b[i] << 8) | b[n + i]) - 32768;
      q[i] = (d + (j ? q[i - nx] : 0)) | 0;
      run = (run + q[i]) & 65535;
      out[i] = p.lo + run * k;
    }
  }
  return out;
};
const half = (f) => {
  const a = new Float32Array(1), u = new Uint32Array(a.buffer), out = new Uint16Array(f.length);
  for (let i = 0; i < f.length; i++) {
    a[0] = f[i];
    const x = u[0], s = (x >>> 16) & 0x8000, e = ((x >>> 23) & 255) - 112, m = x & 0x7fffff;
    out[i] = e <= 0 ? s : s | (((e << 10) | (m >>> 13)) + ((m >>> 12) & 1));
  }
  return out;
};

const [T, M] = await Promise.all(["terrain.json", "data.json"].map(async (u) => (await fetch(u)).json()));
export const D = M;
export const BAR = M.bar, BARS = M.bars, DUR = M.dur;
export const LEN = T.boatLen;
const [h, sig, psi, bs, bn] = await Promise.all([field(T.h, T.nx, T.ny), ...["sigma", "psi", "bs", "bn"].map((k) => field(T[k], T.fx, T.fy))]);
const F = new Float32Array(T.fx * T.fy * 4);
for (let i = 0; i < sig.length; i++) F.set([sig[i], psi[i], bs[i], bn[i]], i * 4);
export const MAP = { W: T.W, H: T.H, nx: T.nx, ny: T.ny, fx: T.fx, fy: T.fy, h, h16: half(h), F };

const fold = (v, m) => ((v = Math.abs(v) % (2 * m)), v > m ? 2 * m - v : v);
export const ground = (x, y) => {
  const u = fold(Math.max(x, 0.03), T.W) * (T.nx / T.W) - 0.5, v = fold(y, T.H) * (T.ny / T.H) - 0.5;
  const i = clamp(Math.floor(u), 0, T.nx - 2), j = clamp(Math.floor(v), 0, T.ny - 2), a = clamp(u - i), b = clamp(v - j), k = j * T.nx + i;
  return lerp(lerp(h[k], h[k + 1], a), lerp(h[k + T.nx], h[k + T.nx + 1], a), b);
};
const mk = (pts) => {
  const n = pts.length - 1;
  return (u) => {
    u = clamp(u) * n;
    const i = Math.min(n - 1, Math.floor(u)), f = u - i, p = (k) => pts[clamp(k, 0, n)], [a, b, c, d] = [p(i - 1), p(i), p(i + 1), p(i + 2)];
    return [0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f * f * f));
  };
};
const bp = mk(T.boat);
export const path = (s) => bp(s / LEN);
export const dirAt = (s, w = 0.9) => {
  const a = path(Math.max(0, s - w)), b = path(Math.min(LEN, s + w)), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  return [(b[0] - a[0]) / l, (b[1] - a[1]) / l, 0];
};
export const on = (s, n = 0, z = 0) => {
  const p = path(s), d = dirAt(s);
  return [p[0] - d[1] * n, p[1] + d[0] * n, z];
};

const seekIn = (a, t) => {
  let l = 0, r = a.length;
  while (l < r) {
    const m = (l + r) >> 1;
    a[m][0] <= t ? (l = m + 1) : (r = m);
  }
  return l - 1;
};
export const last = (k, t) => {
  const a = M.hits[k], i = seekIn(a, t + 0.004);
  return i < 0 ? { age: 99, v: 0, i } : { age: t - a[i][0], v: a[i][1], i };
};
export const hit = (k, t, d = 0.12) => {
  const x = last(k, t);
  return x.v * Math.exp(-Math.max(0, x.age) / d);
};
export const noteAt = seekIn;
const envs = Object.fromEntries(Object.entries(M.env).map(([k, v]) => [k, bytes(v)]));
export const env = (k, t) => {
  const a = envs[k], u = t * M.rate, i = Math.floor(u);
  return i < 0 || i + 1 >= a.length ? 0 : lerp(a[i], a[i + 1], u - i) / 255;
};
export const wave = bytes(M.wave);
export const keys = (pts) => {
  const n = pts.length, d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((pts[i + 1][1] - pts[i][1]) / (pts[i + 1][0] - pts[i][0]));
  for (let i = 0; i < n; i++) m.push(i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]));
  return (x) => {
    if (x <= pts[0][0]) return pts[0][1];
    if (x >= pts[n - 1][0]) return pts[n - 1][1];
    let i = 0;
    while (x >= pts[i + 1][0]) i++;
    const w = pts[i + 1][0] - pts[i][0], t = (x - pts[i][0]) / w, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * pts[i][1] + (t3 - 2 * t2 + t) * w * m[i] + (3 * t2 - 2 * t3) * pts[i + 1][1] + (t3 - t2) * w * m[i + 1];
  };
};
