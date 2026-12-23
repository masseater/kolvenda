import { type M, type V, trs, mul, at, bone, sub, add, len, unit, clamp, lerp, TAU, rnd, smooth } from "./math.ts";
import { type Geo, lathe, sphere, capsule, disc, rbox, loft, tube, slab, join } from "./mesh.ts";
import { type C3, type Frame, mesh } from "./gl.ts";

export const hex = (s: string): C3 => [1, 3, 5].map((k) => parseInt(s.slice(k, k + 2), 16) / 255) as C3;
export const INK = hex("#171316"), IVORY = hex("#F6EFDD"), RED = hex("#E1301E"), BLUE = hex("#2F86D8"), YELLOW = hex("#F8C300"), PINK = hex("#F08CA8"), GREEN = hex("#6DB52E"), GREY = hex("#C6C8BF"), WHITE = hex("#FFFBF0"), SUIT = hex("#262228"), BRASS = hex("#C98A3C"), SHOE = hex("#0F0C0E");

const S = {
  ball: mesh(sphere(18, 12)),
  low: mesh(sphere(8, 6)),
  limb: mesh(capsule(10, 3)),
  thin: mesh(capsule(6, 2)),
  box: mesh(rbox(1, 1, 1, 0.08, 2)),
  floor: mesh(slab([[[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]]], [], 0), false),
  disc: mesh(disc(1, 0.2, 0.06, 40)),
};
export const mBall = S.ball, mLimb = S.limb, mBox = S.box, mFloor = S.floor, mDisc = S.disc;

const headGeo = loft([
  { y: -0.2, a: 0.07, f: 0.06, b: -0.05, e: 2.4 },
  { y: -0.175, a: 0.115, f: 0.12, b: -0.08, e: 2.5 },
  { y: -0.1, a: 0.155, f: 0.155, b: -0.12, e: 2.6 },
  { y: 0, a: 0.172, f: 0.162, b: -0.155, e: 2.5 },
  { y: 0.1, a: 0.168, f: 0.15, b: -0.165, e: 2.3 },
  { y: 0.17, a: 0.13, f: 0.11, b: -0.135, e: 2.2 },
  { y: 0.205, a: 0.06, f: 0.045, b: -0.07, e: 2 },
], 32);
const hairGeo = join(
  [loft([
    { y: -0.07, a: 0.165, f: 0.0, b: -0.172, e: 2.6 },
    { y: 0.03, a: 0.182, f: 0.045, b: -0.185, e: 2.6 },
    { y: 0.09, a: 0.184, f: 0.155, b: -0.188, e: 2.6 },
    { y: 0.165, a: 0.165, f: 0.18, b: -0.175, e: 2.5 },
    { y: 0.215, a: 0.12, f: 0.13, b: -0.13, e: 2.2 },
    { y: 0.236, a: 0.05, f: 0.05, b: -0.05, e: 2 },
  ], 32)],
);
const torsoGeo = loft([
  { y: 0, a: 0.155, f: 0.105, b: -0.105, e: 2.7 },
  { y: 0.06, a: 0.175, f: 0.12, b: -0.115, e: 2.8 },
  { y: 0.24, a: 0.16, f: 0.115, b: -0.105, e: 2.8 },
  { y: 0.44, a: 0.21, f: 0.13, b: -0.12, e: 2.9 },
  { y: 0.52, a: 0.205, f: 0.11, b: -0.11, e: 2.7 },
  { y: 0.565, a: 0.13, f: 0.075, b: -0.08, e: 2.3 },
  { y: 0.58, a: 0.07, f: 0.05, b: -0.05, e: 2 },
], 20);
const shirtGeo = slab([[[0, 0.24], [0.085, 0.565], [-0.085, 0.565]]], [[[0, 0.24], [0.085, 0.565], [-0.085, 0.565]]], 0.03);
const tieGeo = slab([[[0, 0.25], [0.032, 0.32], [0.014, 0.53], [-0.014, 0.53], [-0.032, 0.32]], [[0.03, 0.565], [-0.03, 0.565], [-0.014, 0.525], [0.014, 0.525]]], [[[0, 0.25], [0.032, 0.32], [0.014, 0.525], [0.03, 0.565], [-0.03, 0.565], [-0.014, 0.525], [-0.032, 0.32]]], 0.035);
const shoeGeo = loft([
  { y: 0, a: 0.062, f: 0.2, b: -0.07, e: 2.6 },
  { y: 0.05, a: 0.062, f: 0.195, b: -0.07, e: 2.6 },
  { y: 0.085, a: 0.05, f: 0.09, b: -0.06, e: 2.4 },
  { y: 0.1, a: 0.035, f: 0.03, b: -0.045, e: 2.2 },
], 12);

const setGeo = (seg: number, fine: number, low = false): Geo => {
  const arc: V[] = Array.from({ length: fine + 1 }, (_, k) => {
    const t = (k / fine) * 2 - 1;
    return [t * 0.78, 0.2 - 0.17 * Math.abs(t) ** 2.6, 0] as V;
  });
  const cup: [number, number][] = low ? [[0, 0.17], [0.23, 0.1], [0.285, -0.08], [0.22, -0.165], [0, -0.14]] : [[0, 0.17], [0.16, 0.16], [0.235, 0.11], [0.27, 0.02], [0.285, -0.06], [0.285, -0.12], [0.255, -0.16], [0.21, -0.165], [0.19, -0.14], [0, -0.13]];
  return join([tube(arc, (t) => [0.115 + 0.05 * Math.abs(t * 2 - 1) ** 3, 0.135 + 0.04 * Math.abs(t * 2 - 1) ** 3], seg)], [lathe(cup, low ? 7 : seg * 2), trs(-0.8, -0.06, 0, 0, 0, -0.16).slice()], [lathe(cup, low ? 7 : seg * 2), trs(0.8, -0.06, 0, 0, 0, 0.16).slice()]);
};
export const mSet = mesh(setGeo(12, 14));
const P = { head: mesh(headGeo), hair: mesh(hairGeo), torso: mesh(torsoGeo), shirt: mesh(shirtGeo), tie: mesh(tieGeo), shoe: mesh(shoeGeo) };

export function knee(a: V, b: V, l1: number, l2: number, pole: V): V {
  const d = sub(b, a), l = clamp(len(d), 1e-4, (l1 + l2) * 0.9995), u = unit(d);
  const x = (l1 * l1 - l2 * l2 + l * l) / (2 * l), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  const n = unit(sub(pole, [u[0] * (pole[0] * u[0] + pole[1] * u[1] + pole[2] * u[2]), u[1] * (pole[0] * u[0] + pole[1] * u[1] + pole[2] * u[2]), u[2] * (pole[0] * u[0] + pole[1] * u[1] + pole[2] * u[2])]));
  return add(add(a, u, x), n, h);
}

export interface Pose {
  sq?: number;
  lean?: number;
  sway?: number;
  twist?: number;
  nod?: number;
  tilt?: number;
  turn?: number;
  fl?: V;
  fr?: V;
  hl?: V;
  hr?: V;
  call?: boolean;
  mouth?: number;
  blink?: number;
  wide?: number;
  look?: [number, number];
  brow?: number;
}
export interface Kit {
  a: C3;
  suit?: C3;
  skin?: C3;
  dial?: boolean;
  bald?: boolean;
  handset?: C3;
  label?: string;
}
const HIP = 0.74;
export interface Joints {
  ear: V;
  mic: V;
  hl: V;
  hr: V;
  head: M;
}

export function person(F: Frame, root: M, o: Pose, kit: Kit): Joints {
  const suit = kit.suit || SUIT, skin = kit.skin || IVORY, sq = o.sq || 0, z = Math.hypot(root[1], root[5], root[9]);
  const hip = mul(root, trs(o.sway || 0, HIP - sq, 0, 0, (o.twist || 0) * 0.4));
  const chest = mul(hip, trs(0, 0, 0, o.lean || 0, (o.twist || 0) * 0.6, -(o.sway || 0) * 0.6));
  F.put(P.torso, chest, suit);
  F.put(P.shirt, mul(chest, trs(0, 0, 0.118, -0.05)), WHITE, { line: 0.5 });
  F.put(P.tie, mul(chest, trs(0, 0, 0.132, -0.05)), kit.a, { line: 0.7 });
  const fl = o.fl || [0.105, 0, 0], fr = o.fr || [-0.105, 0, 0];
  for (const [s, f] of [[1, fl], [-1, fr]] as [number, V][]) {
    const h = at(hip, s * 0.088, 0.04, 0), a = at(root, f[0], f[1] + 0.09, f[2]), k = knee(h, a, 0.36 * z, 0.36 * z, at(root, s * 0.25, 0, 1).map((v, j) => v - root[j * 4 + 3]) as V);
    F.put(S.limb, bone(h, k, 0.082 * z), suit);
    F.put(S.limb, bone(k, a, 0.066 * z), suit);
    F.put(S.ball, trs(k[0], k[1], k[2], 0, 0, 0, 0.074 * z), suit, { line: 0 });
    F.put(P.shoe, mul(root, trs(f[0], f[1], f[2], f[1] * 1.2, s * 0.14)), SHOE);
  }
  const head = mul(chest, trs(0, 0.79, 0.015, (o.nod || 0) - (o.lean || 0) * 0.7, o.turn || 0, (o.tilt || 0)));
  F.put(S.limb, bone(at(chest, 0, 0.54, 0), at(head, 0, -0.1, -0.01), 0.058 * z), skin);
  const ear = at(head, -0.225, 0.015, 0.0), mic = at(head, -0.15, -0.21, 0.17);
  if (kit.dial) dialHead(F, head, kit, o.look, o.blink || 0);
  else {
    F.put(P.head, head, skin);
    if (!kit.bald) F.put(P.hair, head, INK);
    const lk = o.look || [0, 0], bl = 1 - (o.blink || 0), wd = 1 + (o.wide || 0);
    for (const s of [1, -1]) {
      if (o.wide) F.put(S.ball, mul(head, trs(s * 0.066, 0.0, 0.142, 0, s * 0.2, 0, 0.044 * wd, 0.05 * wd * Math.max(0.1, bl), 0.03)), WHITE, { line: 0.6 });
      F.put(S.ball, mul(head, trs(s * 0.066 + lk[0] * 0.02, 0.0 + lk[1] * 0.02, o.wide ? 0.162 : 0.15, 0, s * 0.2, 0, 0.019, 0.026 * Math.max(0.12, bl), 0.016)), INK, { line: 0, mode: 5 });
      if (o.brow) F.put(S.box, mul(head, trs(s * 0.07, 0.062 + Math.abs(o.brow) * 0.012, 0.152, 0, s * 0.25, s * o.brow * 0.35, 0.062, 0.014, 0.02)), INK, { line: 0, mode: 5 });
    }
    const m = o.mouth || 0;
    F.put(S.ball, mul(head, trs(0, -0.102, 0.142, 0.1, 0, 0, 0.036 + m * 0.008, 0.008 + m * 0.042, 0.022)), m > 0.15 ? RED : INK, { line: m > 0.15 ? 0.6 : 0, mode: 5 });
  }
  const call = o.call !== false, sl = at(chest, 0.215, 0.47, 0), sr = at(chest, -0.215, 0.47, 0);
  const hl = o.hl ? at(chest, ...o.hl) : at(chest, 0.27, -0.03, 0.05);
  const hr = call ? at(head, -0.262, -0.08, 0.095) : o.hr ? at(chest, ...o.hr) : at(chest, -0.27, -0.03, 0.05);
  const back = (s: number) => sub(at(chest, s * 0.6, -0.5, -0.7), at(chest, 0, 0, 0));
  for (const [s, a, b] of [[1, sl, hl], [-1, sr, hr]] as [number, V, V][]) {
    const e = knee(a, b, 0.26 * z, 0.27 * z, back(s));
    F.put(S.limb, bone(a, e, 0.062 * z), suit);
    F.put(S.limb, bone(e, b, 0.052 * z), suit);
    F.put(S.ball, trs(e[0], e[1], e[2], 0, 0, 0, 0.056 * z), suit, { line: 0 });
    F.put(S.ball, trs(a[0], a[1], a[2], 0, 0, 0, 0.068 * z), suit, { line: 0 });
    F.put(S.ball, trs(b[0], b[1], b[2], 0, 0, 0, 0.06 * z), skin);
  }
  if (call) F.put(mSet, mul(head, trs(-0.252, -0.075, 0.075, 0.6, 0, -1.42, 0.235)), kit.handset || kit.a, { gloss: 0.6 });
  return { ear, mic, hl, hr, head };
}

const HOLE = (k: number, r: number): [number, number] => {
  const t = ((58 + 30 * k) * Math.PI) / 180;
  return [r * Math.cos(t), -r * Math.sin(t)];
};
const drum = (r: number, h: number, seg: number) => lathe([[0, h], [r * 0.93, h], [r, h * 0.6], [r, -h]], seg);
const lowBall = sphere(6, 4), lowLimb = lathe([[0.75, 1], [1, 0.9], [1, 0.1], [0.75, 0]], 6);
const G = (a: V, b: V, r: number) => bone(a, b, r).slice();
const crowdBody = join(
  [loft([
    { y: HIP - 0.02, a: 0.17, f: 0.115, b: -0.11, e: 2.7 },
    { y: HIP + 0.24, a: 0.16, f: 0.115, b: -0.105, e: 2.8 },
    { y: HIP + 0.45, a: 0.212, f: 0.13, b: -0.12, e: 2.9 },
    { y: HIP + 0.54, a: 0.17, f: 0.09, b: -0.1, e: 2.5 },
    { y: HIP + 0.58, a: 0.07, f: 0.05, b: -0.05, e: 2 },
  ], 10)],
  [lowLimb, G([0.09, HIP, 0], [0.105, 0.05, 0], 0.075)],
  [lowLimb, G([-0.09, HIP, 0], [-0.105, 0.05, 0], 0.075)],
  [lowLimb, G([-0.21, HIP + 0.47, 0], [-0.42, HIP + 0.44, -0.04], 0.06)],
  [lowLimb, G([-0.42, HIP + 0.44, -0.04], [-0.27, HIP + 0.7, 0.1], 0.052)],
  [loft([{ y: 0, a: 0.062, f: 0.2, b: -0.07 }, { y: 0.07, a: 0.055, f: 0.14, b: -0.06 }, { y: 0.1, a: 0.03, f: 0.02, b: -0.03 }], 8), trs(0.105, 0, 0).slice()],
  [loft([{ y: 0, a: 0.062, f: 0.2, b: -0.07 }, { y: 0.07, a: 0.055, f: 0.14, b: -0.06 }, { y: 0.1, a: 0.03, f: 0.02, b: -0.03 }], 8), trs(-0.105, 0, 0).slice()],
  [loft([
    { y: -0.07, a: 0.165, f: 0.0, b: -0.172, e: 2.6 },
    { y: 0.05, a: 0.183, f: 0.06, b: -0.186, e: 2.6 },
    { y: 0.1, a: 0.184, f: 0.16, b: -0.188, e: 2.6 },
    { y: 0.19, a: 0.14, f: 0.15, b: -0.15, e: 2.4 },
    { y: 0.236, a: 0.05, f: 0.05, b: -0.05, e: 2 },
  ], 10), trs(0, HIP + 0.79, 0.015).slice()],
);
const crowdSkin = join(
  [loft([
    { y: -0.2, a: 0.08, f: 0.07, b: -0.05, e: 2.4 },
    { y: -0.12, a: 0.15, f: 0.15, b: -0.11, e: 2.6 },
    { y: 0.03, a: 0.172, f: 0.162, b: -0.155, e: 2.5 },
    { y: 0.16, a: 0.13, f: 0.12, b: -0.14, e: 2.2 },
  ], 10), trs(0, HIP + 0.79, 0.015).slice()],
  [lowLimb, G([0, HIP + 0.52, 0], [0, HIP + 0.7, 0], 0.056)],
  [lowBall, trs(-0.262, HIP + 0.71, 0.11, 0, 0, 0, 0.062).slice()],
);
const crowdMark = join([setGeo(5, 3, true), trs(-0.252, HIP + 0.715, 0.09, 0.6, 0, -1.42, 0.24).slice()], [tieGeo, trs(0, HIP, 0.135, -0.05).slice()]);
const crowdArm = join([lowLimb, G([0, 0, 0], [0, -0.28, 0.02], 0.058)], [lowLimb, G([0, -0.28, 0.02], [0, -0.52, 0.06], 0.05)]);
const dot = sphere(5, 3), crowdFace = join([dot, trs(0.066, HIP + 0.79, 0.165, 0, 0, 0, 0.019, 0.026, 0.016).slice()], [dot, trs(-0.066, HIP + 0.79, 0.165, 0, 0, 0, 0.019, 0.026, 0.016).slice()], [dot, trs(0, HIP + 0.685, 0.155, 0, 0, 0, 0.034, 0.01, 0.016).slice()]);
const K = { body: mesh(crowdBody), skin: mesh(crowdSkin), mark: mesh(crowdMark), arm: mesh(crowdArm), hand: mesh(lowBall), face: mesh(crowdFace, false), dial: mesh(drum(0.23, 0.06, 16)), dots: mesh(join(...Array.from({ length: 10 }, (_, k) => {
  const [x, z] = HOLE(k, 0.15);
  return [drum(0.034, 0.008, 6), trs(x, 0.066, z).slice()] as [Geo, M];
})), false) };

export function extra(F: Frame, root: M, kit: Kit, arm = 0.15, face = true, fwd = 0) {
  const suit = kit.suit || SUIT, skin = kit.skin || IVORY;
  F.put(K.body, root, suit);
  F.put(K.mark, root, kit.handset || kit.a);
  const a = mul(root, trs(0.215, HIP + 0.47, 0, fwd, 0, arm));
  F.put(K.arm, a, suit);
  F.put(K.hand, mul(a, trs(0, -0.54, 0.06, 0, 0, 0, 0.062)), skin);
  if (kit.dial) {
    const h = mul(root, trs(0, HIP + 0.83, 0.05, Math.PI / 2 - 0.2));
    F.put(K.dial, h, INK);
    F.put(K.dial, mul(h, trs(0, 0.02, 0, 0, 0, 0, 0.92)), IVORY);
    F.put(K.dots, h, kit.a, { line: 0, mode: 5 });
    F.put(K.dial, mul(h, trs(0, 0.035, 0, 0, 0, 0, 0.32)), kit.a);
  } else {
    F.put(K.skin, root, skin);
    if (face) F.put(K.face, root, INK, { line: 0, mode: 5 });
  }
}

export function bust(F: Frame, root: M, suit: C3) {
  F.put(K.body, root, suit);
  F.put(K.skin, root, IVORY);
  F.put(K.face, root, INK, { line: 0, mode: 5 });
}

const wheelGeo = lathe([[0, 0.035], [0.555, 0.035], [0.595, 0.03], [0.62, 0.012], [0.62, -0.02], [0.58, -0.03], [0, -0.03]], 72);
const plateGeo = lathe([[0, 0.02], [0.67, 0.02], [0.70, 0.0], [0.72, -0.05], [0.72, -0.1], [0, -0.1]], 64);
const O = {
  wheel: mesh(wheelGeo),
  plate: mesh(plateGeo),
  cap: mesh(lathe([[0, 0.05], [0.2, 0.05], [0.235, 0.035], [0.25, 0], [0.25, -0.05]], 40)),
  stop: mesh(tube(Array.from({ length: 9 }, (_, k) => {
    const t = k / 8;
    return [0.66 - 0.26 * t, 0.06 + 0.075 * Math.sin(Math.PI * Math.min(1, t * 1.2)) - 0.03 * t, 0] as V;
  }), (t) => [0.02, 0.055 * (1 - 0.7 * t)], 8)),
  shell: mesh(loft([
    { y: 0.23, a: 0.88, f: 0.96, b: -0.86, e: 4.2 },
    { y: 0.25, a: 0.905, f: 0.99, b: -0.885, e: 4.2 },
    { y: 0.33, a: 0.905, f: 0.99, b: -0.885, e: 4.2 },
    { y: 0.42, a: 0.885, f: 0.935, b: -0.86, e: 4 },
    { y: 0.62, a: 0.835, f: 0.835, b: -0.81, e: 3.8 },
    { y: 0.9, a: 0.755, f: 0.7, b: -0.73, e: 3.6 },
    { y: 1.16, a: 0.66, f: 0.575, b: -0.63, e: 3.4 },
    { y: 1.29, a: 0.59, f: 0.49, b: -0.56, e: 3.2 },
    { y: 1.34, a: 0.5, f: 0.39, b: -0.46, e: 3 },
    { y: 1.35, a: 0.4, f: 0.3, b: -0.36, e: 3 },
  ], 72)),
  tray: mesh(loft([
    { y: 0, a: 0.84, f: 0.92, b: -0.82, e: 4.2 },
    { y: 0.03, a: 0.905, f: 0.99, b: -0.885, e: 4.2 },
    { y: 0.19, a: 0.905, f: 0.99, b: -0.885, e: 4.2 },
    { y: 0.215, a: 0.88, f: 0.96, b: -0.86, e: 4.2 },
  ], 64)),
  gum: mesh(loft([{ y: 0, a: 0.8, f: 0.86, b: -0.7, e: 4 }, { y: 0.05, a: 0.8, f: 0.86, b: -0.7, e: 4 }], 48)),
  tooth: mesh(rbox(0.17, 0.17, 0.12, 0.035, 3)),
  tongue: mesh(tube(Array.from({ length: 13 }, (_, k) => {
    const t = k / 12;
    return [0, 0.06 + 0.1 * Math.sin(t * 2.6), -0.5 + 1.25 * t] as V;
  }), (t) => [0.07 * Math.sqrt(Math.max(0.02, 1 - t ** 6)), 0.07], 12)),
  prong: mesh(loft([
    { y: 0, a: 0.13, f: 0.2, b: -0.2, e: 2.6 },
    { y: 0.1, a: 0.1, f: 0.17, b: -0.17, e: 2.6 },
    { y: 0.17, a: 0.07, f: 0.15, b: -0.15, e: 2.6 },
    { y: 0.19, a: 0.04, f: 0.1, b: -0.1, e: 2.4 },
  ], 20)),
  foot: mesh(shoeGeo),
};
const tongueGeo = loft([{ y: 0, a: 0.3, f: 0.92, b: -0.5, e: 2.6 }, { y: 0.05, a: 0.34, f: 0.98, b: -0.5, e: 2.6 }, { y: 0.1, a: 0.3, f: 0.93, b: -0.5, e: 2.6 }, { y: 0.12, a: 0.2, f: 0.8, b: -0.5, e: 2.4 }], 28);
const mTongue = mesh(tongueGeo);

export interface Mood {
  open?: number;
  spin?: number;
  gaze?: [number, number];
  lids?: number | ((k: number) => number);
  iris?: C3;
  wheel?: C3;
  body?: C3;
  set?: M | null;
  lift?: number;
  rattle?: number;
  tongue?: number;
  accent?: C3;
  legs?: boolean;
  squash?: number;
  label?: string;
  setColor?: C3;
}
export const FACE: M = trs(0, 0.79, 0.745, Math.PI / 2 - 0.455, 0, 0).slice();
export const EYE_R = 0.43;

export function dial(F: Frame, m: M, o: Mood) {
  const body = o.body || INK, gz = o.gaze || [0, 0], spin = o.spin || 0;
  F.put(O.plate, m, body, { gloss: 0.5 });
  F.put(S.disc, mul(m, trs(0, 0.012, 0, 0, 0, 0, 0.655, 0.12, 0.655)), IVORY, { line: 0 });
  for (let k = 0; k < 10; k++) {
    const [x, z] = HOLE(k, EYE_R), l = typeof o.lids === "function" ? o.lids(k) : o.lids ?? 1;
    F.put(S.ball, mul(m, trs(x, 0.018, z, -Math.PI / 2, 0, 0, 0.108, 0.108, 0.062)), IVORY, { line: 0, mode: 1, k: l, p: gz[0], q: gz[1], c2: o.iris || RED });
  }
  F.put(O.wheel, mul(m, trs(0, 0.075, 0, 0, spin)), o.wheel || IVORY, { mode: 3, q: EYE_R, p: 0, c2: body, gloss: 0.35 });
  F.put(O.cap, mul(m, trs(0, 0.105, 0)), o.accent || RED);
  F.put(O.stop, mul(m, trs(0, 0.09, 0, 0, -0.62)), hex("#D8D2C2"), { gloss: 1 });
  if (o.label) F.type(o.label, mul(m, trs(0, 0.158, 0.0, -Math.PI / 2, 0, 0, 0.145)), WHITE);
}
function dialHead(F: Frame, h: M, kit: Kit, gaze?: [number, number], blink = 0) {
  dial(F, mul(h, trs(0, 0.02, 0.06, Math.PI / 2 - 0.12, 0, 0, 0.42)), { gaze, lids: 1 - blink, accent: kit.a, label: kit.label });
}

export function operator(F: Frame, root: M, o: Mood) {
  const body = o.body || INK, open = o.open || 0, ac = o.accent || RED;
  const m = o.legs ? mul(root, trs(0, 0.3, 0)) : root;
  F.put(O.tray, m, body, { gloss: 0.6 });
  if (open > 0.004) {
    F.put(O.gum, mul(m, trs(0, 0.19, 0)), hex("#8E1420"), { line: 0 });
    F.put(mTongue, mul(m, trs(0, 0.22, 0.04 + (o.tongue || 0), -open * 0.25)), ac === RED ? hex("#F05A4A") : ac);
    for (let k = 0; k < 8; k++) {
      const x = (k - 3.5) * 0.195;
      F.put(O.tooth, mul(m, trs(x, 0.27, 0.83 - 0.012 * (k - 3.5) ** 2)), IVORY);
    }
  }
  const up = mul(m, mul(trs(0, 0.23, -0.86, -open), trs(0, -0.23, 0.86)));
  F.put(O.shell, up, body, { gloss: 1 });
  if (open > 0.004) {
    F.put(O.gum, mul(up, trs(0, 0.19, 0)), hex("#8E1420"), { line: 0 });
    if (open > 0.2) for (let k = 0; k < 8; k++) F.type("44443704"[k], mul(up, trs((k - 3.5) * 0.195, 0.2, 0.895 - 0.012 * (k - 3.5) ** 2, 0, (k - 3.5) * 0.03, 0, 0.1)), INK);
    for (let k = 0; k < 8; k++) F.put(O.tooth, mul(up, trs((k - 3.5) * 0.195, 0.2, 0.83 - 0.012 * (k - 3.5) ** 2)), IVORY);
  }
  const r = o.rattle || 0;
  dial(F, mul(up, FACE), o);
  for (const s of [1, -1]) F.put(O.prong, mul(up, trs(s * 0.42, 1.31, -0.04)), body, { gloss: 0.8 });
  const rest = mul(up, trs(0, 1.56 + (o.lift || 0), -0.04, r * 0.05, r * 0.03, r * 0.12, 1.12));
  F.put(mSet, o.set || rest, o.setColor || body, { gloss: 1 });
  if (o.legs) for (const s of [1, -1]) F.put(S.limb, bone(at(root, s * 0.45, 0.34, 0), at(root, s * 0.5, 0.06, 0.05), 0.09 * Math.hypot(root[1], root[5], root[9])), body), F.put(O.foot, mul(root, trs(s * 0.5, 0, 0.05, 0, s * 0.2, 0, 1.7)), body);
  return { up, rest: o.set || rest, m };
}

const four = {
  tris: [
    [[0.46, 0], [0.74, 0], [0.74, 1], [0.46, 1]],
    [[0, 0.22], [0.46, 0.22], [0.46, 0.4], [0, 0.4]],
    [[0.74, 0.22], [0.9, 0.22], [0.9, 0.4], [0.74, 0.4]],
    [[0, 0.4], [0.26, 0.4], [0.46, 0.7], [0.46, 1], [0.42, 1]],
  ].map((t) => t.map(([x, y]) => [x - 0.45, y] as [number, number])),
  rims: [
    [[0, 0.22], [0.46, 0.22], [0.46, 0], [0.74, 0], [0.74, 0.22], [0.9, 0.22], [0.9, 0.4], [0.74, 0.4], [0.74, 1], [0.42, 1], [0, 0.4]],
    [[0.26, 0.4], [0.46, 0.7], [0.46, 0.4]],
  ].map((t) => t.map(([x, y]) => [x - 0.45, y] as [number, number])),
};
export const mFour = mesh(slab(four.tris, four.rims, 0.3));
export const mKey = mesh(rbox(1, 0.42, 0.84, 0.1, 3));
export const mCoin = mesh(lathe([[0, 0.07], [0.78, 0.07], [0.82, 0.1], [0.95, 0.1], [1, 0.06], [1, -0.06], [0.95, -0.1], [0.82, -0.1], [0.78, -0.07], [0, -0.07]], 40));
export const mPanel = mesh(rbox(1, 1, 1, 0.04, 1));
export const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];

export function floor(F: Frame, y: number, size: number, c: C3, shadow: C3) {
  F.put(S.floor, trs(0, y, 0, -Math.PI / 2, 0, 0, size, size, 1), c, { mode: 4, c2: shadow, line: 0 });
}
export { lerp, rnd, smooth, TAU };
