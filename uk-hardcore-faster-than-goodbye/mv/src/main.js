import { Stage } from "./stage.js";
import { load } from "./figure.js";
import { FINAL, col } from "./ink.js";
import { song, SPS } from "./song.js";
import { A } from "./shots.js";
import { opt, letters, plain, width, still, pal, PO, Y, W, PK } from "./kit.js";
export const TOTAL = 244.18;
let stage;
const find = (b) => { let i = 0; while (i < A.length - 1 && b >= A[i + 1][0] - 1e-6) i++; return i; };
export async function init(canvas, base = "") { await load(base + "figures.json"); stage = new Stage(canvas); return stage; }
export function resize(w, h) { stage.ink.size(w, h); stage.asp = w / h; }
const title = () => ["FASTER", "THAN", "GOODBYE"].reduce((a, w, i) => { const key = "poster" + i, make = () => letters(plain(w), { size: 1, depth: 0.12, front: [Y, W, PK][i], side: "#0b0a0c" }), s = 2.0 / width(key, make); a.y -= 0.74 * s + 0.09; a.l.push({ key, make, hud: [-0.62, a.y, 4.6, 0, 0, s] }); return a; }, { y: 0.92, l: [] }).l;
export function poster() {
  const S = song(11.2), z = 4;
  stage.view({ set: "brick", pal: pal("sodium"), cars: false, cam: { p: [0.2, 0.5, z + 2.9], t: [0.35, 1.2, z], fov: 40, roll: -0.05 }, m: still(PO.run(0.62, { lean: 0.3 }), { x: 1.4, z, face: { m: "open", open: 0.5 } }), type: title(), span: 12 }, S, stage.ink.a);
  finish({}, S);
}
export function warm(b) { const S = song((b * 960) / 688), i = find(b), s1 = i < A.length - 1 ? A[i + 1][0] : 175.5, s0 = A[i][0], s = A[i][1]({ s0, s1, b: b - s0, u: (b - s0) / (s1 - s0), t: ((b - s0) * 16 * 60) / 688 }, S); stage.view(s, S, stage.ink.a); if (s.split) stage.view(s.split.b, S, stage.ink.b); }
export function draw(t) {
  const S = song(t), i = find(S.b), s0 = A[i][0], s1 = i < A.length - 1 ? A[i + 1][0] : 175.5, c = { s0, s1, b: S.b - s0, u: (S.b - s0) / (s1 - s0), t: ((S.b - s0) * 16) / SPS };
  const s = A[i][1](c, S);
  stage.view(s, S, stage.ink.a);
  if (s.split) stage.view(s.split.b, S, stage.ink.b);
  finish(s, S);
  return { S, i, s };
}
function finish(s, S) {
  const F = FINAL; F.uMode.value.set(...(s.split ? s.split.m : [0, 0, 0, 0])); F.uLines.value.set(...((!opt.calm && s.lines) || [0, 0, 0, 0])); F.uLineC.value.copy(col(s.lineC || "#ffffff")); F.uTick.value = Math.floor(S.beat * 4); F.uInvert.value = s.inv ? 1 : 0; F.uFade.value.set(...(s.fade || [0, 0, 0, 0])); if (s.inv) { F.uInvA.value.copy(col(s.inv[0] || "#ffdc00")); F.uInvB.value.copy(col(s.inv[1] || "#0b0a0c")); }
  stage.ink.final();
}
export { A, stage, opt };
