export const D = await (await fetch("data.json")).json();
export const LEN = D.len;
export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => ((x = clamp((x - a) / (b - a))), x * x * (3 - 2 * x));
export const rnd = (i, s = 0) => {
  const x = Math.sin(i * 127.1 + s * 311.7 + 74.7) * 43758.5453;
  return x - Math.floor(x);
};
const Q = 4, NG = 130 * 16 * Q;
const bpm = (b) => {
  const k = D.bp;
  let i = 0;
  while (i < k.length - 2 && b > k[i + 1][0]) i++;
  return lerp(k[i][1], k[i + 1][1], clamp((b - k[i][0]) / (k[i + 1][0] - k[i][0])));
};
const grid = new Float64Array(NG + 1);
for (let i = 1; i <= NG; i++) grid[i] = grid[i - 1] + (15 / Q) / ((bpm(i / Q / 16) + bpm((i - 1) / Q / 16)) / 2);
export const find = (a, x, f = (v) => v) => {
  let l = 0, h = a.length;
  while (l < h) {
    const m = (l + h) >> 1;
    f(a[m]) <= x ? (l = m + 1) : (h = m);
  }
  return l - 1;
};
export const barAt = (t) => {
  if (t <= 0) return t / 1.4285714;
  const i = Math.min(find(grid, t), NG - 1);
  return (i + (t - grid[i]) / (grid[i + 1] - grid[i])) / Q / 16;
};
export const tOf = (b) => {
  if (b <= 0) return b * 1.4285714;
  const x = b * 16 * Q, i = Math.min(Math.floor(x), NG - 1);
  return lerp(grid[i], grid[i + 1], x - i);
};
export const hit = (k, t, rate = 10) => {
  const a = D[k], i = find(a, t + 1e-4);
  if (i < 0) return 0;
  const u = t - a[i];
  return (1 - Math.exp(-u * 90)) * Math.exp(-u * rate) * 1.35;
};
export const curve = (keys) => {
  const n = keys.length, dim = keys[0].length - 1;
  const X = keys.map((k) => k[0]);
  const tan = keys.map((k, i) =>
    Array.from({ length: dim }, (_, j) => {
      if (i === 0 || i === n - 1) return 0;
      const a = (k[j + 1] - keys[i - 1][j + 1]) / (X[i] - X[i - 1]);
      const b = (keys[i + 1][j + 1] - k[j + 1]) / (X[i + 1] - X[i]);
      return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
    }));
  return (x) => {
    if (x <= X[0]) return keys[0].slice(1);
    if (x >= X[n - 1]) return keys[n - 1].slice(1);
    const i = find(X, x), h = X[i + 1] - X[i], u = (x - X[i]) / h, u2 = u * u, u3 = u2 * u;
    return Array.from({ length: dim }, (_, j) =>
      (2 * u3 - 3 * u2 + 1) * keys[i][j + 1] + (u3 - 2 * u2 + u) * h * tan[i][j] + (3 * u2 - 2 * u3) * keys[i + 1][j + 1] + (u3 - u2) * h * tan[i + 1][j]);
  };
};
