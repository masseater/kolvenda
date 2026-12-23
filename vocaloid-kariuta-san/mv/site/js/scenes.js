import { bar, END } from "./core.js";
import { idle, talk0, demo, riff1, verse1 } from "./scenes1.js";
import { pre1, chorus1, chorus2 } from "./scenes2.js";
import { riff2, rap, pre2, bridge } from "./scenes3.js";
import { chorus3, riff3, end, setTiles, warm } from "./scenes4.js";
export const PARTS = [
  [0, talk0], [bar("demo"), demo], [bar("riff1"), riff1], [bar("verse1"), verse1], [bar("pre1"), pre1], [bar("chorus1"), chorus1], [bar("riff2"), riff2], [bar("rap"), rap],
  [bar("pre2"), pre2], [bar("chorus2"), chorus2], [bar("bridge"), bridge], [bar("chorus3"), chorus3], [bar("riff3"), riff3], [bar("end"), end],
];
const at = (p) => {
  let f = PARTS[0][1];
  for (const [t, g] of PARTS) if (p >= t) f = g;
  return f;
};
setTiles([140, 170, 212, 262, 326, 427, 484, 520, 552, 578, 634, 652, 670, 684, 712, 764, 780, 797, 846, 900, 960, 1020, 1034, 1062, 1100, 1160, 1190, 1276, 1408, 1500, 1690, 1740, 1790, 1850, 1870, 1912, 1946].map((t) => [t, at(t)]));
export { warm };
export function scene(c, p, S, playing) {
  c.save();
  (playing ? at(p) : idle)(c, p, S);
  c.restore();
}
