import { setup, E, cam, mood, FX, hit, on, put, look, shadow, mei, hand, five, crew, tanks, hold, jig } from "./rig.js";
import { edit, chop, clamp, STEP, END } from "./core.js";
import { FLOW } from "./flow.js";
import { VS } from "./act2.js";
import { helmets } from "./act3.js";
import { K, F, text, handShape } from "./type.js";
import * as B from "./bg.js";

const CUT = [[8, 16], [28, 32], [36, 40]];
const chopped = (bar) => CUT.some(([a, b]) => bar >= a && bar < b);
export const at = (p) => {
  let l = 0, h = FLOW.length;
  while (l < h) {
    const m = (l + h) >> 1;
    FLOW[m].a <= p ? (l = m + 1) : (h = m);
  }
  return Math.max(0, l - 1);
};
export const marks = FLOW.flatMap((s, i) => {
  const n = FLOW[i + 1]?.a ?? END;
  return [0.02, 0.5, 0.95].map((t) => s.a + (n - s.a) * t);
});
export const init = (canvas) => setup(canvas);
const cast = [mei, hand, ...five, ...crew, ...tanks];
const open = (w, h) => {
  const g = E(), c = g.c;
  g.size(w, h);
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, w, h);
  c.setTransform(h / 1080, 0, 0, h / 1080, 0, 0);
  mood();
  helmets(false);
  cast.forEach((x) => put(x, [0, -500, 0]));
  return g;
};
const QUIET = { fl: 0, split: 0, glitch: 0, inv: 0, zoom: 0, dx: 0, dy: 0, rot: 0, hue: 0 };
export function draw(p, w, h, calm = false) {
  p = clamp(p, 0, END);
  const g = open(w, h), e = edit(p), q = chopped(Math.floor(e / 16)) ? chop(e) : e, i = at(q + 1e-4), s = FLOW[i], next = FLOW[i + 1]?.a ?? END, fx = FX();
  const k = { p, e, q, u: q - s.a, len: next - s.a, v: clamp((q - s.a) / (next - s.a)), i, bar: Math.floor(q / 16), s: q % 16, kick: hit("kick", e), snare: hit("snare", e), c: g.c, fx, g };
  g.begin(s.bg);
  s.f(k);
  g.finish(calm ? Object.assign(fx, QUIET) : fx, p * STEP);
}
export function idle(t, w, h) {
  const g = open(w, h), c = g.c, s = t / STEP, n = Math.floor(s / 2);
  on(VS, mei.root, hand.root, ...five.map((x) => x.root), ...shadow([[0.72, 0, 0.42], [1.75, -0.5, 0.36]], "#d8a800"));
  put(mei, [0.72, 0, 0], -0.12);
  const nod = Math.max(0, Math.sin(t * 0.9)) ** 3;
  mei.pose({ eyes: nod > 0.5 ? "blink" : "sleepy", mouth: "x", pitch: 0.05 + nod * 0.22, roll: 0.06, y: 0.5 + 0.006 * Math.sin(t * 2), armL: [0.13, -0.33, 0.08], armR: [-0.13, -0.33, 0.08] });
  put(hand, [1.75, 0, -0.5], -0.35, 1.3);
  hand.stand({ bob: 0.05 * Math.sin(n * 0.5), lx: [-0.9, -0.9, 0.3, 0.9][Math.floor(t * 0.7) % 4], ly: 0.1 });
  five.forEach((x, i) => (put(x, [0.28 + i * 0.34, 0, 0.72], -0.1, 0.86), jig(x, hold(s / 2 + i * 1.5), { hop: 0, amp: 0.4 })));
  look([0, 0.8, 4.1], [0, 0.72, 0], 34, 0, s, 0.5);
  g.begin();
  g.view(VS, cam, undefined, B.ray(0, "#ffe600", "#ffd000", 24, n * 0.012, 620));
  handShape(c, 215, 210, 105);
  text(c, "五本指割引", 345, 178, 66, { a: "left", c: "#e8122b" });
  text(c, "185 BPM", 348, 250, 42, { f: F.mur, a: "left" });
  [["five", 385], ["finger", 535], ["discount", 685]].forEach(([v, y]) => text(c, v, 118, y, 164, { a: "left", c: K.ink, w: 960 }));
  g.finish(FX(), t);
}
