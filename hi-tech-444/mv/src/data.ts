import { clamp, mod } from "./math.ts";

export type Hit = [number, number];
export type Note = [number, number, number, number, number?];
export type Mora = [number, number, number, "omase" | "moshi", number];
export interface Say {
  at: number;
  line: string;
  near: boolean;
  ph: [number, number, string][];
}
export type Edit = ["phone", number, number] | ["stutter", number, number, number] | ["halt", number, number] | ["gap", number, number];
export interface Data {
  step: number;
  bars: number;
  rate: number;
  sections: [number, string][];
  kicks: [number, number, number][];
  lows: [number, number, number, number][];
  snare: Hit[];
  roll: Hit[];
  open: Hit[];
  tone: Hit[];
  slap: Hit[];
  tom: Hit[];
  wood: Hit[];
  elise: Note[];
  goblin: Note[];
  squelch: Note[];
  zap: Note[];
  bubble: Note[];
  stab: Note[];
  dial: Note[];
  arp: Note[];
  fog: Note[];
  chip: Note[];
  piano: Note[];
  cello: Note[];
  violin: Note[];
  morae: Mora[];
  bells: number[];
  says: Say[];
  edits: Edit[];
  env: Record<string, string>;
}
export let D: Data;
const env: Record<string, Uint8Array> = {};
export function setData(d: Data) {
  D = d;
  for (const k in d.env) env[k] = Uint8Array.from(atob(d.env[k]), (c) => c.charCodeAt(0));
}
export function level(name: string, p: number) {
  const a = env[name], x = p * D.step * D.rate, i = Math.floor(x);
  if (!a || i < 0 || i >= a.length - 1) return 0;
  return (a[i] + (a[i + 1] - a[i]) * (x - i)) / 255;
}

export function idx(list: { 0: number }[], p: number) {
  let a = 0, b = list.length;
  while (a < b) {
    const m = (a + b) >> 1;
    list[m][0] <= p + 1e-6 ? (a = m + 1) : (b = m);
  }
  return a - 1;
}
export const age = (list: { 0: number }[], p: number) => {
  const i = idx(list, p);
  return i < 0 ? 1e3 : p - list[i][0];
};
export const hit = (list: { 0: number }[], p: number, d: number) => Math.exp(-age(list, p) / d);
export function live<T extends { 0: number; 1: number }>(list: T[], p: number): T | null {
  const i = idx(list, p);
  return i >= 0 && p < list[i][0] + list[i][1] ? list[i] : null;
}
export function between<T extends { 0: number }>(list: T[], a: number, b: number): T[] {
  return list.slice(idx(list, a - 1e-4) + 1, idx(list, b - 1e-4) + 1);
}
export const count = (list: { 0: number }[], a: number, b: number) => idx(list, b) - idx(list, a - 1e-4);

const VOWEL = /^[aiueoAIUEO]$/;
export interface Speech {
  line: string;
  mora: number;
  open: number;
  shape: string;
  from: number;
  to: number;
}
export function speech(p: number): Speech | null {
  for (const s of D.says) {
    const e = s.ph[s.ph.length - 1], to = e[0] + e[1];
    if (p < s.at - 0.5 || p > to + 6) continue;
    let mora = 0, open = 0, shape = "";
    for (const [a, d, f] of s.ph) {
      if (a > p) break;
      if (VOWEL.test(f) || f === "N" || f === "cl") mora++;
      if (p < a + d) {
        shape = f;
        const v = f.toLowerCase(), t = clamp((p - a) / d), k = Math.sin(Math.PI * Math.min(1, t * 1.15 + 0.1));
        if (VOWEL.test(f)) open = k * ({ a: 1, e: 0.7, o: 0.72, i: 0.4, u: 0.34 }[v] || 0.5);
        else if (f === "N") open = 0.12;
        else if (f === "pau" || f === "cl") open = 0;
        else open = "mbp".includes(f[0]) ? 0.02 : 0.2;
      }
    }
    return { line: s.line, mora, open, shape, from: s.at, to };
  }
  return null;
}
export const moraOf = (p: number, tail = 1.5): Mora | null => {
  const i = idx(D.morae, p);
  return i >= 0 && p < D.morae[i][0] + D.morae[i][1] + tail ? D.morae[i] : null;
};

export interface Warp {
  p: number;
  phone: boolean;
  halt: number;
  stutter: number;
  gap: number;
}
export function warp(p: number): Warp {
  const w: Warp = { p, phone: false, halt: 0, stutter: 0, gap: 0 };
  for (const e of D.edits) {
    const a = e[1];
    if (p < a) continue;
    if (e[0] === "phone" && p < a + e[2]) w.phone = true;
    if (e[0] === "stutter" && p < a + e[2] * e[3]) {
      w.stutter = 1 + Math.floor((p - a) / e[2]);
      w.p = a + mod(p - a, e[2]);
    }
    if (e[0] === "halt" && p < a + e[2]) {
      const u = (p - a) / e[2];
      w.halt = u;
      w.p = a + e[2] * (u - 0.5 * u * u) * 0.96;
    }
    if (e[0] === "gap" && p < a + e[2]) w.gap = (p - a) / e[2];
  }
  return w;
}
