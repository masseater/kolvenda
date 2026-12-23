import D from "./data.json";
export const SPS = (172 * 4) / 60, BAR = 16 / SPS, END = 244.2, LINES = D.lines;
const idx = (a, x) => { let l = 0, h = a.length; while (l < h) { const m = (l + h) >> 1; a[m] <= x ? (l = m + 1) : (h = m); } return l - 1; };
const env = (a, x, d) => { const i = idx(a, x); return i < 0 ? 0 : Math.exp(-(x - a[i]) / d); };
const mo = D.mouth.map((m) => m[0]);
const stepsJo = [], steps = [];
for (let s = 16; s < 23.5 * 16; s += 4) steps.push(s);
export function song(t) {
  const st = t * SPS, b = st / 16, i = idx(mo, st); let v = "flat", o = 0;
  if (i >= 0) { const [a, l, w, lab] = D.mouth[i], u = st - a; if (u < l) { v = w; o = Math.min(1, u / 0.7 + (lab ? 0 : 0.4)) * Math.min(1, (l - u) / 0.8 + 0.25); } }
  const lv = D.level, q = Math.min(lv.length - 1, Math.max(0, (t / END) * lv.length));
  return { t, st, b, beat: st / 4, kick: env(D.drums.kick, st, 1.5), clap: env(D.drums.clap, st, 1.6), snare: env(D.drums.snare, st, 1.2), crash: env(D.drums.crash, st, 10), hoover: env(D.hoover.map((x) => x[0]), st, 3), lead: env(LEAD, st, 1.4), leadN: idx(LEAD, st), kickN: idx(D.drums.kick, st), vow: v, open: o, level: lv[Math.floor(q)] };
}
const LEAD = D.lead.map((x) => x[0]);
export const line = (bar, n = 0) => LINES.filter((l) => l.bar === bar)[n];
export const lineAt = (st) => { let r = null; for (const l of LINES) { const a = l.s[0][0] - 1.5, z = l.s[l.s.length - 1]; if (st >= a && st < z[0] + z[1] + 5) r = l; } return r; };
export const CHOPS = D.chops;
