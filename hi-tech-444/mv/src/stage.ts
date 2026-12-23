import { type M, type V, trs, mul, clamp, lerp, smooth, out, mod, rnd, over } from "./math.ts";
import { D, hit, age, idx, speech, type Warp } from "./data.ts";
import { type Frame, type C3 } from "./gl.ts";
import * as C from "./cast.ts";

export interface Ctx {
  raw: number;
  w: Warp;
  gaze: [number, number] | null;
  calm: boolean;
  tall: boolean;
}
export const deep = (c: C3, k = 0.72): C3 => [c[0] * k, c[1] * k * 0.95, c[2] * k];
export function ground(F: Frame, c: C3, o: { y?: number; none?: boolean; sh?: C3 } = {}) {
  F.back.mode = 0;
  F.back.a = c;
  F.ground = c;
  if (!o.none) C.floor(F, o.y || 0, 400, c, o.sh || deep(c));
}
export function stripes(F: Frame, a: C3, b: C3, freq: number, scroll: number, size = 80, y = 0) {
  F.put(C.mFloor, trs(0, y, 0, -Math.PI / 2, 0, 0, size, size, 1), a, { mode: 7, c2: b, line: 0, p: freq, q: scroll });
}
export function cam(F: Frame, eye: V, to: V, fov = 0.6, roll = 0) {
  F.eye = eye;
  F.to = to;
  F.fov = fov;
  F.roll = roll;
  F.focus = to;
  F.far = Math.hypot(eye[0] - to[0], eye[1] - to[1], eye[2] - to[2]);
}
export const orbit = (a: number, h: number, r: number, to: V): V => [to[0] + Math.sin(a) * r, to[1] + h, to[2] + Math.cos(a) * r];
export function cut<T>(b: number, list: [number, T][]): [T, number, number] {
  let k = 0;
  while (k < list.length - 1 && b >= list[k + 1][0]) k++;
  return [list[k][1], b - list[k][0], k];
}
let force = 1;
export const setForce = (f: number) => void (force = f);
export const kick = (p: number, d = 1.15) => hit(D.kicks, p, d) * (Math.floor(p / 4) & 1 ? 0.36 : 1) * force;
export const kickN = (p: number) => idx(D.kicks, p);

export function march(p: number, amp = 0.17, seed = 0): C.Pose {
  const n = Math.floor(p), j = n & 3, u = p - n, beat = n >> 2, on = age(D.lows, p) < 4 || age(D.kicks, p) < 5;
  if (!on) return { sq: 0.02 };
  const k = kick(p), s = (beat * 3 + j - 1) & 1, l = j ? Math.sin(Math.PI * clamp(u * 1.05)) * amp : 0, side = s ? 1 : -1;
  const f = (x: number, on: boolean): V => [x, on ? l : 0, on ? l * 0.45 : 0];
  return {
    sq: 0.03 + 0.15 * k,
    fl: f(0.115, !!j && s === 1),
    fr: f(-0.115, !!j && s === 0),
    sway: j ? -side * 0.045 * Math.sin(Math.PI * u) : 0,
    twist: (beat & 1 ? 0.35 : -0.35) * k,
    nod: 0.22 * k,
    lean: 0.1 * k,
    tilt: (beat & 1 ? 1 : -1) * 0.12 * (1 - k) * (rnd(seed) > 0.3 ? 1 : -1),
  };
}
export function armUp(p: number, up: number, k = 0): V {
  const a = up * (0.75 + 0.25 * kick(p));
  return [0.3 + 0.12 * Math.sin(a * 2 + k), lerp(-0.03, 1.02, a), 0.08 + 0.12 * Math.sin(a * Math.PI)];
}
export const jump = (a: number, len: number, h: number) => (a >= 0 && a < len ? 4 * h * (a / len) * (1 - a / len) : 0);
export const land = (a: number, d = 1) => (a >= 0 ? Math.exp(-a / d) : 0);
export const drop = (a: number, h = 6, t = 2) => (a < 0 ? h * (1 + -a / t) : h * Math.max(0, 1 - a / t) ** 1) + (a >= t ? 0 : 0);

export function sign(F: Frame, s: string, m: M, c: C3, o: { depth?: number; layers?: number; side?: C3; k?: C3 | null } = {}) {
  const n = o.layers ?? 5, d = o.depth ?? 0.12;
  for (let i = n; i > 0; i--) F.type(s, mul(m, trs(0.5 * d * (i / n), -0.7 * d * (i / n), -d * (i / n))), o.side || C.INK, { k: o.side || C.INK, stroke: 20 });
  F.type(s, m, c, { k: o.k || C.INK, stroke: 20 });
}
export function mouthOf(p: number) {
  const s = speech(p);
  return s ? s.open : 0;
}

type Seg = [string, number];
const seg = (s: string): Seg[] => s.split(" ").map((x) => {
  const m = x.match(/^(.+?)(\d)$/u);
  return m ? [m[1], +m[2]] : [x, "。、".includes(x) ? 0 : 1];
});
export const LINES: Record<string, Seg[]> = {
  thanks: seg("お 電2 話 あ り が と う ご ざ い ま す 。"),
  busy: seg("た だ い ま 、 電2 話 が 大2 変2 混 み 合 っ て お り ま す 。"),
  order: seg("順2 番2 に お つ な ぎ し ま す の で 、 こ の ま ま 、 お 待 ち く だ さ い 。"),
  n4: seg("た だ い ま の 待 ち 人2 数2 は 、 四 人2 で す 。"),
  n444: seg("た だ い ま の 待 ち 人2 数2 は 、 四2 百2 四2 十2 四 人2 で す 。"),
  hai: seg("は い 。"),
  sorry: seg("申2 し 訳 ご ざ い ま せ ん 。"),
  nbig: seg("た だ い ま の 待 ち 人2 数2 は 、 四2 億2 四2 千2 四2 百2 四2 十2 四2 万2 、 四2 千2 四2 百2 四2 十2 四 人2 で す 。"),
  kitte: seg("絶2 対2 に 、 電2 話 を 切 ら な い で く だ さ い 。"),
  next: seg("次2 は 、 お 客2 様2 の 番2 で す 。"),
  wakari: seg("聞 き 取 れ ま せ ん で し た 。"),
  mou: seg("も う 一2 度 、 お 願2 い し ま す 。"),
  yonhyaku: seg("四2 百2 四2 十2 四 人2 。"),
  thanksend: seg("お 電2 話 、 あ り が と う ご ざ い ま し た 。"),
  moshi: seg("も し も し 。"),
};
export function said(line: string, mora: number) {
  let n = 0, s = "";
  for (const [t, m] of LINES[line]) {
    if (m ? n >= mora : n > mora || n === 0) break;
    s += t;
    n += m;
  }
  return s;
}
export function caption(F: Frame, p: number) {
  const s = speech(p);
  if (!s || s.line === "yonhyaku") return;
  const full = LINES[s.line].map((x) => x[0]).join("").replace(/。$/, ""), t = said(s.line, s.mora).replace(/。$/, "");
  const rows = full.length > 14 && F.W < 1500 ? split(full, true) : full.length > 26 ? split(full) : [full];
  const w = Math.max(...rows.map((r) => F.measure(r))), z = Math.min(F.W < 1500 ? 58 : 62, (F.W * 0.86) / w), y0 = -F.H / 2 + F.H * 0.115 + (rows.length - 1) * z * 1.5;
  const en = smooth((p - s.from + 1.2) / 1.2), ex = 1 - smooth((p - s.to - 3.5) / 1.5);
  let used = 0;
  rows.forEach((r, k) => {
    const rw = F.measure(r) * z + z * 0.9, y = y0 - k * z * 1.62, n = clamp(t.length - used, 0, r.length);
    used += r.length;
    const ww = rw * Math.min(en, ex);
    F.bar(-ww / 2, y - z * 0.76, ww, z * 1.52, C.INK);
    if (n > 0 && ex > 0.98 && en > 0.6) F.label(r.slice(0, n), -(rw - z * 0.9) / 2, y, z, C.IVORY, { align: -1 });
  });
}
function split(s: string, narrow = false) {
  const c = s.indexOf("、", s.length * 0.3);
  const k = c > 0 && c < s.length * 0.75 ? c + 1 : Math.ceil(s.length / 2);
  const a = [s.slice(0, k), s.slice(k)];
  return a.flatMap((x) => (narrow && x.length > 14 ? [x.slice(0, Math.ceil(x.length / 2)), x.slice(Math.ceil(x.length / 2))] : [x]));
}
export function digits(F: Frame, s: string, x: number, y: number, z: number, c: C3, k: C3 | null = null) {
  const step = z * 0.78;
  [...s].forEach((ch, i) => F.label(ch, x + (i - (s.length - 1) / 2) * step, y, z, c, { k }));
}
export const grow = (a: number, t = 1.6) => (a < 0 ? 0 : over(a / t, 2.2));
export { clamp, lerp, smooth, out, mod, rnd };
