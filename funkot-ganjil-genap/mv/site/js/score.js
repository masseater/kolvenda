export const B = { INTRO: 0, BEAT: 8, CHANT: 16, SPLIT: 24, LOCK: 32, CUT: 48, CHORUS: 52, DUTCH: 68, MACET: 84, JAM: 88, DUET: 104, GAS: 112, FINAL: 120, LIFT: 136, OUTRO: 152, BARS: 164 };
export const LINES = [
  [["Kau", 1], ["ganjil,", 2], ["aku", 2], ["genap", 2], "君は奇数、わたしは偶数"],
  [["Tak", 1], ["pernah", 2], ["satu", 2], ["arah", 2], "同じ向きには走れない"],
  [["Kapan", 2], ["kita", 2], ["bertemu", 3], "いつになったら会えるの"],
  [["Di", 1], ["bawah", 2], ["lampu", 2], ["merah", 2], "赤信号の下で"],
  [["Kau", 1], ["genap,", 2], ["aku", 2], ["ganjil", 2], "君は偶数、ぼくは奇数"],
  [["Selalu", 3], ["beda", 2], ["hari", 2], "走れる日がいつも違う"],
  [["Kapan", 2], ["kita", 2], ["bertemu", 3], "いつになったら会えるの"],
  [["Di", 1], ["tengah", 2], ["macet", 2], ["ini", 2], "この渋滞のまんなかで"],
  [["Kau", 1], ["ganjil,", 2], ["aku", 2], ["genap", 2], "君は奇数、わたしは偶数"],
  [["Lampu", 2], ["merah", 2], ["menyala", 3], "赤信号がともる"],
  [["Tak", 1], ["perlu", 2], ["buru-buru", 4], "急がなくていい"],
  [["Kita", 2], ["diam", 2], ["bersama", 3], "ふたりで止まっていよう"],
  [["Kau", 1], ["ganjil,", 2], ["aku", 2], ["genap", 2], "君は奇数、わたしは偶数"],
  [["Kini", 2], ["kita", 2], ["searah", 3], "いまは同じ向き"],
  [["Biar", 2], ["macet", 2], ["selalu", 3], "ずっと渋滞ならいい"],
  [["Bersama", 3], ["genap", 2], ["sudah", 2], "ふたりでぴったり揃った"],
];
export const PARTS = [
  ["Pengumuman", 0, "きょうは偶数日"],
  ["Beat", 8, "彼女が走る"],
  ["Hitung", 16, "数える"],
  ["Ganjil / Genap", 24, "片方ずつ"],
  ["Kotekan", 32, "かみ合う"],
  ["Tahan", 48, "全部止まる"],
  ["Lagu", 52, "すれ違う歌"],
  ["Goyang", 68, "人形が踊る"],
  ["Macet!", 84, "渋滞"],
  ["Klakson 130", 88, "クラクション"],
  ["Lampu merah", 104, "赤信号"],
  ["Tancap gas", 112, "アクセル"],
  ["Bertemu", 120, "並んで走る"],
  ["Genap sudah", 136, "揃った"],
  ["Besok ganjil", 152, "あしたは奇数日"],
];
export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const mix = (a, b, k) => a + (b - a) * k;
export const ease = (x) => ((x = clamp(x)), x * x * (3 - 2 * x));
export const out = (x) => 1 - (1 - clamp(x)) ** 3;
export const inn = (x) => clamp(x) ** 3;
export const back = (x) => ((x = clamp(x)), 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2);
export const span = (x, a, b) => clamp((x - a) / (b - a));
export const hash = (n) => ((n = Math.sin(n * 127.1 + 311.7) * 43758.5453), n - Math.floor(n));

export let D = null;
const seg = (a, b, x) => {
  const k = (b[1] - a[1]) / (b[0] - a[0]), d = x - a[0];
  return Math.abs(k) < 1e-9 ? (d * 240) / a[1] : (240 / k) * Math.log((a[1] + k * d) / a[1]);
};
let T = [];
export const secOf = (bar) => {
  if (bar < 0) return (bar * 240) / 180;
  let i = T.length - 2;
  while (i > 0 && T[i][0] > bar) i--;
  return T[i][2] + seg(T[i], T[i + 1], bar);
};
export const barOf = (t) => {
  let i = T.length - 2;
  while (i > 0 && T[i][2] > t) i--;
  const a = T[i], b = T[i + 1], k = (b[1] - a[1]) / (b[0] - a[0]), x = t - a[2];
  return a[0] + (Math.abs(k) < 1e-9 ? (x * a[1]) / 240 : (a[1] * (Math.exp((x * k) / 240) - 1)) / k);
};
const SUNG = [["she1", 52, 0], ["he1", 60, 4], ["duet", 104, 8], ["both", 120, 0], ["both", 120, 4], ["lift1", 136, 12], ["lift2", 144, 12]];
export const lines = [];
export async function load(url) {
  D = await (await fetch(url)).json();
  T = D.tempo.map((x) => [...x, 0]);
  for (let i = 1; i < T.length; i++) T[i][2] = T[i - 1][2] + seg(T[i - 1], T[i], T[i][0]);
  for (const k in D) {
    if (!Array.isArray(D[k]) || typeof D[k][0]?.[0] !== "number" || k === "tempo") continue;
    D[k].sort((a, b) => a[0] - b[0]);
    D[k] = D[k].filter((n, i) => !i || n[0] !== D[k][i - 1][0]);
    for (const n of D[k]) n.t = secOf(n[0] / 16);
  }
  for (const y of D.yells) y.t = y.at.map((s) => secOf(s / 16));
  for (const [key, bar, first] of SUNG)
    for (let l = 0; l < 4; l++) {
      const notes = D[key].filter((n) => n[0] >= (bar + l * 2) * 16 && n[0] < (bar + l * 2 + 2) * 16);
      let i = 0;
      const words = LINES[first + l].slice(0, -1).map(([w, c]) => {
        const at = notes.slice(i, (i += c)).map((n) => n.t);
        return { w, at };
      });
      lines.push({ id: first + l, a: secOf(bar + l * 2), b: secOf(bar + l * 2 + 2), who: first === 0 ? "she" : first === 4 ? "he" : "both", words, ja: LINES[first + l].at(-1) });
    }
  return D;
}
export const idx = (name, t) => {
  const a = D[name];
  let lo = 0, hi = a.length;
  while (lo < hi) {
    const m = (lo + hi) >> 1;
    a[m].t <= t + 1e-4 ? (lo = m + 1) : (hi = m);
  }
  return lo - 1;
};
export const since = (name, t) => {
  const i = idx(name, t);
  return i < 0 ? 1e3 : t - D[name][i].t;
};
export const pulse = (name, t, d = 0.18) => {
  const i = idx(name, t);
  if (i < 0) return 0;
  const n = D[name][i];
  return (n.length === 2 ? Math.min(1, n[1]) : 1) * Math.exp(-(t - n.t) / d);
};
export const between = (name, a, b) => {
  const i = idx(name, a - 1e-3) + 1, j = idx(name, b);
  return D[name].slice(i, j + 1);
};
export const level = (name, t) => {
  const a = D.level[name], x = clamp(t * D.fps, 0, a.length - 1.001), i = x | 0;
  return mix(a[i], a[i + 1], x - i) / 99;
};
export const words = (y) => y.text.split(/[ ,]+/);
