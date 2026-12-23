import { recycle, trs } from "./math.ts";
import { warp } from "./data.ts";
import { Frame, wipe, type C3 } from "./gl.ts";
import { type Ctx, caption, ground, cam, sign, setForce } from "./stage.ts";
import * as C from "./cast.ts";
import * as A from "./act1.ts";
import * as B from "./act2.ts";
import * as E from "./act3.ts";

type Scene = (F: Frame, p: number, x: Ctx) => void;
export const SCENES: [number, Scene, C3][] = [
  [0, A.call, C.GREEN],
  [6, A.hold, C.GREY],
  [20, A.groove, C.YELLOW],
  [36, A.dials, C.PINK],
  [48, A.queue, C.IVORY],
  [52, A.drop1, C.RED],
  [68, A.gallop, C.BLUE],
  [76, A.climb, C.PINK],
  [84, B.modem, C.GREEN],
  [100, B.sorry, C.GREY],
  [107, B.piano, C.PINK],
  [119, B.build, C.YELLOW],
  [128, B.tunnel, C.RED],
  [136, B.hook, C.PINK],
  [144, B.again, C.IVORY],
  [148, B.lift, C.YELLOW],
  [156, E.loop, C.GREEN],
  [164, E.peak, C.BLUE],
  [172, E.last, C.RED],
  [176, E.outro, C.YELLOW],
  [188, E.hangup, C.GREY],
];

export interface View {
  gaze?: [number, number] | null;
  calm?: boolean;
}
export function frame(raw: number, W: number, H: number, o: View = {}) {
  recycle();
  setForce(o.calm ? 0.4 : 1);
  const F = new Frame(W, H), w = warp(raw), b = raw / 16;
  let k = 0;
  while (k < SCENES.length - 1 && b >= SCENES[k + 1][0]) k++;
  const x: Ctx = { raw, w, gaze: o.gaze || null, calm: !!o.calm, tall: H > W };
  SCENES[k][1](F, w.p, x);
  if (w.gap) wipe(F);
  if (w.phone && !F.hole && b > 20 && b < 186) {
    F.hole = 0.44;
    F.holeSize = 0.29;
  }
  caption(F, raw);
  if (o.calm) calmer(F);
  return F;
}
function calmer(F: Frame) {
  F.roll = 0;
  F.zoom = 1;
  F.kal = [0, 0, 0, 0];
  F.shift = [0, 0];
}

export function idle(t: number, W: number, H: number, o: View = {}) {
  recycle();
  const F = new Frame(W, H), tall = H > W, ring = Math.max(0, Math.sin(t * 0.9 - 1.2)) > 0.8 && !o.calm ? 1 : 0, sh = ring * Math.sin(t * 60);
  ground(F, C.RED);
  C.operator(F, trs(0, 0, 0, 0, sh * 0.02, sh * 0.02, tall ? 1.7 : 1.9), { gaze: o.gaze || [Math.sin(t * 0.7) * 0.4, 0.05], label: "444", open: 0.17, lift: ring * 0.3, rattle: sh * 1.6, lids: (k) => (Math.sin(t * 1.1 + k * 1.7) > 0.985 ? 0.1 : 1) });
  for (const s of [1, -1]) for (let i = 0; i < 5; i++) C.person(F, trs(s * (tall ? 1.9 : 2.5) + s * i * (tall ? 0.5 : 0.92), 0, 0.5 - i * (tall ? 0.9 : 0.32), 0, -s * 0.45), { sq: 0.02, nod: 0.06 * Math.sin(t * 1.6 + i), blink: Math.sin(t * 0.9 + i * 2.3 + s) > 0.985 ? 1 : 0 }, { a: C.YELLOW });
  if (tall) {
    sign(F, "444", trs(0, 5.55, 0, 0, 0, -0.03, 1.75), C.IVORY, { depth: 0.2 });
    sign(F, "人待ち", trs(0, 4.05, 0.3, 0, 0, 0.02, 1.35), C.YELLOW, { depth: 0.16 });
  } else sign(F, "444人待ち", trs(0, 4.95, 0, 0, 0, -0.015, 1.78), C.IVORY, { depth: 0.2 });
  tall ? cam(F, [0, 2.6, 11.4], [0, 2.75, 0], 0.7) : cam(F, [0, 2.1, 11.2], [0, 2.42, 0], 0.62);
  F.portrait = 0.41;
  F.reach = 7;
  if (o.calm) calmer(F);
  return F;
}
