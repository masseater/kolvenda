import * as a from "./scenes1.js";
import * as d from "./scenes2.js";
import * as e from "./scenes3.js";
import { warmLetters } from "./letters.js";
export const WARM = [warmLetters, e.warmLoop, d.warmRoute];
export const SHOTS = [[0, a.stop], [2, a.title], [4, a.wait], [6, a.arrive], [8, a.pass], [10, a.board], [12, a.stairs], [14, a.deck], [16, a.front], [20, a.close], [22, a.rush], [23.5, (c, t, b) => a.call(c, t, b, 23)],
  [24, d.big], [28, d.avenue], [32, d.strips], [36, d.duo], [40, d.panorama], [48, d.windows], [56, d.glassPair], [58, d.lampsweep], [60, d.sleepless], [62, d.route], [64, d.lean], [66, d.lightsout], [68, d.ooh], [70, d.finger], [72, d.alight], [75.2, d.unpress], [75.5, (c, t, b) => a.call(c, t, b, 75)], [76, e.ride], [80, e.grid], [84, e.party], [88, e.tunnel], [92, e.peak], [100, e.morning], [104, e.away], [108, e.finale]];
export const ROLLS = [8, 16, 40, 56, 100];
