import { clamp } from "./math.js";

export const BAR = 240 / 138, STEP = BAR / 16;

const upto = (lane, s) => {
  let a = 0, b = lane.length;
  while (a < b) {
    const m = (a + b) >> 1;
    if (lane[m][0] <= s) a = m + 1;
    else b = m;
  }
  return a - 1;
};

const PACE = [[0, 1], [55, 1], [55.02, 0.5], [84, 0.5], [88, 1], [91.5, 1], [92, 2], [94, 2], [95.4, 3], [95.5, 0], [95.74, 0], [95.75, 1], [128, 1], [128.5, 0.5], [131.5, 0.5], [132, 1], [134, 2], [135.4, 2.5], [135.5, 0], [135.74, 0], [135.75, 1], [190, 1]];

const curve = (d, lane, lo, hi, soft) => {
  const n = 190 * 32, raw = new Float32Array(n), out = new Float32Array(n), live = new Float32Array(n);
  let k = 0, v = 0.5, end = -1e9;
  for (let i = 0; i < n; i++) {
    const s = i / 2;
    while (k < d[lane].length && d[lane][k][0] <= s + 1e-6) {
      const x = d[lane][k++];
      if (x[0] >= end - 0.5 || (x[2] - lo) / (hi - lo) >= v || x[0] + x[1] > end) v = (x[2] - lo) / (hi - lo), end = x[0] + x[1];
    }
    raw[i] = v;
    live[i] = clamp(1 - (s - end) / 24);
  }
  const w = [];
  for (let j = -4 * soft; j <= 4 * soft; j++) w.push(Math.exp(-(j * j) / (2 * soft * soft)));
  const sum = w.reduce((p, q) => p + q, 0);
  for (let i = 0; i < n; i++) {
    let q = 0;
    for (let j = 0; j < w.length; j++) q += w[j] * raw[clamp(i + j - 4 * soft, 0, n - 1)];
    out[i] = q / sum;
  }
  const read = (t) => (bar) => {
    const x = clamp(bar * 32, 0, n - 1.001), i = x | 0;
    return t[i] + (t[i + 1] - t[i]) * (x - i);
  };
  return { at: read(out), live: read(live) };
};

export async function load(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`score ${r.status}`);
  return score(await r.json());
}

export function score(d) {
  const wings = new Float32Array(190 * 64 + 2);
  for (let i = 1; i < wings.length; i++) {
    const b = (i - 0.5) / 64;
    let k = 0;
    while (k < PACE.length - 2 && PACE[k + 1][0] <= b) k++;
    const [x0, y0] = PACE[k], [x1, y1] = PACE[k + 1];
    wings[i] = wings[i - 1] + ((y0 + (y1 - y0) * clamp((b - x0) / (x1 - x0))) * 4) / 64;
  }
  for (const at of [32, 96, 136]) {
    const i = at * 64, gap = Math.ceil(wings[i]) - wings[i];
    for (let k = i; k < wings.length; k++) wings[k] += gap;
  }
  const since = (lane, s) => {
    const i = upto(d[lane], s);
    return i < 0 ? { age: 1e9, vel: 0, i: -1 } : { age: (s - d[lane][i][0]) * STEP, vel: d[lane][i][d[lane][i].length - 1], i };
  };
  return {
    d,
    since,
    hit: (lane, s, decay) => {
      const q = since(lane, s);
      return q.vel * Math.exp(-q.age * decay);
    },
    recent: (lane, s, sec, max = 40) => {
      const out = [];
      for (let i = upto(d[lane], s); i >= 0 && out.length < max; i--) {
        const age = (s - d[lane][i][0]) * STEP;
        if (age > sec) break;
        out.push([age, d[lane][i], i]);
      }
      return out;
    },
    wing: (bar) => {
      const x = clamp(bar * 64, 0, wings.length - 1.001), i = x | 0;
      return wings[i] + (wings[i + 1] - wings[i]) * (x - i);
    },
    lead: curve(d, "lead", 73, 93, 3),
    under: curve(d, "under", 64, 93, 3),
    counter: curve(d, "counter", 64, 93, 5),
    pluck: curve(d, "pluck", 64, 79, 3),
    strings: curve(d, "violins", 62, 91, 6),
  };
}
