import { model, mat, mul, put, light } from "./gl.js";
import { clamp } from "./score.js";
const lantern = (b, o) => {
  const z = o.w / 2, [x0, y0, x1, y1] = o.side;
  b.quad([x0, y1, z], [x1, y1, z], [x1, y0, z], [x0, y0, z], o.tex);
  b.quad([x0, y1, -z], [x1, y1, -z], [x1, y0, -z], [x0, y0, -z], o.tex);
  for (const [ax, ay, bx, by, t, f] of o.segs) b.strip(ax, ay, bx, by, o.w, t, f);
};
export function build(words) {
  model("he", (b) => lantern(b, { w: 1.7, tex: "he_side", side: [-2.2, 0, 2.2, 2.0], segs: [[2.1, 1.06, 2.12, 0.36, "he_front", 1], [1.0, 1.16, 2.1, 1.05, "he_hood", 1], [0.62, 1.84, 1.0, 1.16, "he_ws", 1], [-1.72, 1.83, 0.62, 1.85, "he_roof", 0], [-1.76, 1.82, -2.12, 0.36, "he_rear", 0]] }));
  model("she", (b) => lantern(b, { w: 1.6, tex: "she_side", side: [-1.8, 0, 1.8, 1.9], segs: [[1.62, 0.94, 1.73, 0.3, "she_front", 1], [1.02, 1.08, 1.62, 0.96, "she_hood", 1], [0.62, 1.68, 1.02, 1.08, "she_ws", 1], [-1.2, 1.74, 0.6, 1.72, "she_roof", 0], [-1.5, 1.68, -1.72, 0.3, "she_rear", 0]] }));
  model("eye", (b) => b.quad([0, 0.5, 0.5], [0, 0.5, -0.5], [0, -0.5, -0.5], [0, -0.5, 0.5], "eye"));
  model("pupil", (b) => b.quad([0, 0.5, 0.5], [0, 0.5, -0.5], [0, -0.5, -0.5], [0, -0.5, 0.5], "pupil"));
  model("lid_he", (b) => b.quad([0, 0.56, 0.56], [0, 0.56, -0.56], [0, 0, -0.56], [0, 0, 0.56], "lid_he"));
  model("lid_sheL", (b) => b.quad([0, 0.66, 0.56], [0, 0.66, -0.74], [0, 0, -0.74], [0, 0, 0.56], "lid_she"));
  model("lid_sheR", (b) => b.quad([0, 0.66, -0.56], [0, 0.66, 0.74], [0, 0, 0.74], [0, 0, -0.56], "lid_she"));
  for (const k of ["he", "she"]) model("plate_" + k, (b) => b.quad([0, 0.14, 0.44], [0, 0.14, -0.44], [0, -0.14, -0.44], [0, -0.14, 0.44], "plate_" + k).quad([-0.01, 0.14, -0.44], [-0.01, 0.14, 0.44], [-0.01, -0.14, 0.44], [-0.01, -0.14, -0.44], "plate_" + k));
  model("wheel", (b) => {
    for (const z of [0.12, -0.12]) b.quad([-0.36, 0.36, z], [0.36, 0.36, z], [0.36, -0.36, z], [-0.36, -0.36, z], "wheel");
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * 6.2832, c = ((i + 1) / 10) * 6.2832, r = 0.33;
      b.quad([Math.cos(a) * r, Math.sin(a) * r, 0.12], [Math.cos(a) * r, Math.sin(a) * r, -0.12], [Math.cos(c) * r, Math.sin(c) * r, -0.12], [Math.cos(c) * r, Math.sin(c) * r, 0.12], "ink");
    }
  }, { max: 700 });
  for (let i = 0; i < 6; i++) {
    model("van" + i, (b) => lantern(b, { w: 1.6, tex: "van" + i, side: [-1.6, 0, 1.6, 1.9], segs: [[1.42, 1.02, 1.52, 0.3, "nose" + i, 1], [1.14, 1.66, 1.42, 1.02, "glassf" + i, 1], [-1.4, 1.68, 1.14, 1.68, "roof" + i, 0], [-1.42, 1.66, -1.52, 0.3, "tail" + i, 0]] }), { max: 90 });
    model("sedan" + i, (b) => lantern(b, { w: 1.6, tex: "sedan" + i, side: [-1.9, 0, 1.9, 1.9], segs: [[1.74, 0.96, 1.82, 0.3, "nose" + i, 1], [1.02, 1.04, 1.74, 0.96, "roof" + i, 1], [0.6, 1.5, 1.02, 1.04, "glassf" + i, 1], [-0.62, 1.52, 0.6, 1.52, "roof" + i, 0], [-0.7, 1.5, -1.08, 1.06, "glassf" + i, 0], [-1.08, 1.06, -1.8, 1.0, "roof" + i, 0], [-1.8, 1.0, -1.82, 0.3, "tail" + i, 0]] }), { max: 90 });
    model("tower" + i, (b) => b.box(6, 15 + (i % 3) * 2, 6, "tower" + i, "top"), { max: 60 });
    model("ruko" + i, (b) => b.box(6, 8, 5, "ruko" + i, "top"), { max: 60 });
  }
  model("bajaj", (b) => lantern(b, { w: 1.1, tex: "bajaj", side: [-1.05, 0, 1.05, 1.6], segs: [[0.84, 0.64, 1.0, 0.2, "nose4", 1], [0.55, 1.12, 0.84, 0.64, "glassf4", 1], [-0.7, 1.2, 0.5, 1.26, "roof4", 0], [-0.72, 1.16, -0.98, 0.2, "tail4", 0]] }));
  model("bus", (b) => lantern(b, { w: 2.3, tex: "bus", side: [-4.7, 0, 4.7, 2.7], segs: [[4.6, 2.5, 4.62, 1.2, "glassf3", 1], [4.62, 1.2, 4.62, 0.3, "nose3", 1], [-4.6, 2.54, 4.6, 2.54, "roof3", 0], [-4.6, 2.5, -4.62, 0.3, "tail3", 0]] }), { max: 24 });
  model("palm", (b) => b.cross(4.6, 7, "palm", { flap: 0.25, ny: 4 }), { max: 80 });
  model("banana", (b) => b.cross(2.6, 2.5, "banana", { flap: 0.2, ny: 3 }), { max: 60 });
  for (let i = 0; i < 10; i++) for (const p of [0, 1]) model(`man${i}${p}`, (b) => b.card(0.95, 1.84, `man${i}${p}`), { max: 60 });
  for (const m of [0, 1]) {
    model("ondel" + m, (b) => b.card(1.7, 2.4, "ondel" + m, { nx: 10, ny: 6, bend: 2.0, z: 0.5, flap: 0.12 }).card(1.7, 2.4, "ondel" + m, { nx: 10, ny: 6, bend: -2.0, z: -0.5, flap: 0.12 }), { max: 24 });
    model("mask" + m, (b) => b.card(2.1, 2.1, "mask" + m, { nx: 8, bend: 0.8 }), { max: 24 });
  }
  for (const [n, w, h] of [["rooster", 4.4, 3.6], ["catfish", 4.8, 3.2], ["s_speaker", 1.55, 1.65], ["s_22", 1.45, 1.66], ["s_23", 1.45, 1.66], ["s_no", 1.65, 1.65], ["star", 1, 1], ["cloud", 10, 4.8]]) model(n, (b) => b.card(w, h, n, { nx: 6, ny: 4, flap: 0.12, z: 0 }), { max: 200 });
  model("ground_star", (b) => b.flat(1, 1, "star"), { max: 200 });
  model("spark", (b) => b.card(1, 1, "star", { y: -0.5 }), { max: 700, add: true });
  model("glow", (b) => b.card(1, 1, "glow", { y: -0.5 }), { max: 200, add: true });
  model("beam", (b) => b.quad([0, 0.15, 0.9], [6.5, -0.45, 2.6], [6.5, -0.45, -2.6], [0, 0.15, -0.9], "beam").quad([0, 0.75, 0], [6.5, 1.2, 0], [6.5, -1.0, 0], [0, -0.35, 0], "beam"), { max: 60, add: true });
  for (let i = 0; i < 10; i++) {
    model("n" + i, (b) => { for (const z of [0, -0.12, -0.24]) b.card(1.65, 2, "n" + i, { z }); }, { max: 60 });
    model("g" + i, (b) => b.flat(1.65, 2, "n" + i), { max: 60 });
    model("t" + i, (b) => b.card(0.5, 0.7, "t" + i), { max: 12 });
  }
  for (const k of ["ga", "ge"]) for (let i = 0; i < 6; i++) if (k === "ga" || i < 5) model(k + i, (b) => { for (const z of [0, -0.1, -0.2]) b.card(k === "ga" && i === 4 ? 0.95 : 1.65, 2, k + i, { z }); }, { max: 8 });
  for (const k of ["tin0", "tin1"]) model(k, (b) => b.card(2.1, 1.3, k), { max: 60 });
  model("monas", (b) => {
    for (let i = 0; i < 4; i++) {
      const c = Math.cos((i * Math.PI) / 4) * 6, q = Math.sin((i * Math.PI) / 4) * 6;
      b.quad([-c, 36, -q], [c, 36, q], [c, 0, q], [-c, 0, -q], "monas");
    }
  });
  model("lightbox", (b) => b.box(0.9, 2.34, 0.4, "light_box"));
  for (const k of ["lt0", "lt1", "lt2"]) model(k, (b) => b.card(0.72, 0.72, k, { y: -0.36 }));
  model("timer", (b) => b.box(2.1, 1.3, 0.3, "timer"));
  model("pole", (b) => b.box(0.12, 1, 0.12, "post"), { max: 400 });
  model("stick", (b) => b.box(0.07, 1, 0.07, "ink"), { max: 400 });
  model("bar", (b) => b.quad([0, 0.12, 0], [5, 0.12, 0], [5, -0.12, 0], [0, -0.12, 0], "bar"));
  model("flag", (b) => b.quad([0, 3, 0], [0.9, 3, 0], [0.9, 0, 0], [0, 0, 0], "flag", { nx: 4, ny: 4, flap: 0.5, pin: "side" }), { max: 160 });
  model("bulb", (b) => b.card(0.3, 0.4, "bulb", { y: -0.4 }), { max: 200 });
  model("tent", (b) => b.card(6, 1.68, "tent", { nx: 16, ny: 6, flap: 0.22 }));
  model("tentside", (b) => b.card(1, 1, "tentside", { nx: 6, ny: 5, flap: 0.2 }));
  model("sheet", (b) => b.card(1, 1, "cloth", { nx: 8, ny: 6, flap: 0.3 }), { max: 60 });
  model("tube", (b) => b.card(1.4, 0.1, "tube"));
  model("cell", (b) => b.flat(1, 1, "shutter"), { max: 1400 });
  model("kerb", (b) => b.box(1, 1, 1, "stripe", "stripe"), { max: 200 });
  for (const [w, who] of words) {
    const len = 0.5 + w.length * 0.86, k = `w:${who}:${w}`;
    model(k, (b) => b.quad([-len / 2, 0, 0], [len / 2, 0, 0], [len / 2, -1.76, 0], [-len / 2, -1.76, 0], k, { nx: 10, ny: 4, flap: 0.35 }), { max: 8 });
  }
  model("rope", (b) => b.quad([-0.02, 0, 0], [0.02, 0, 0], [0.02, -1, 0], [-0.02, -1, 0], "ink"), { max: 80 });
}
const EY = { he: { x: 2.17, y: 0.76, z: 0.6, s: 0.5, w: [1.3, -1.28], hw: 0.76, py: 0.42, px: 2.2, rx: -2.2 }, she: { x: 1.76, y: 0.7, z: 0.52, s: 0.52, w: [1.04, -1.04], hw: 0.7, py: 0.36, px: 1.8, rx: -1.8 } };
export function hero(who, M, o = {}) {
  const e = EY[who], l = o.l || 0, sq = o.sq || 0;
  const body = mul(M, mat(0, (o.up || 0) + 0.02, 0, 0, [1 + sq * 0.05, 1 - sq * 0.09, 1 + sq * 0.05], o.roll || 0, o.pitch || 0));
  put(who, body, { l, f: o.f, c: o.c });
  const look = o.look || [0, 0], open = o.open === undefined ? 0.86 : o.open, ang = o.ang || 0;
  for (const s of [1, -1]) {
    const E = mul(body, mat(e.x, e.y, s * e.z, 0, [1, e.s, e.s]));
    put("eye", E, { l: Math.max(l, o.head || 0) * 1.05 });
    put("pupil", mul(E, mat(0.012, look[1] * 0.2, look[0] * 0.2, 0, [1, 0.44, 0.44])));
    const lid = mul(E, mat(0.024, (open - 0.5) * 0.98, 0, 0, 1, s * ang));
    put(who === "he" ? "lid_he" : s > 0 ? "lid_sheL" : "lid_sheR", lid, { l });
    if (o.beam) put("beam", mul(body, mat(e.x + 0.1, e.y, s * e.z)), { l: o.beam * 0.2 });
  }
  put("plate_" + who, mul(body, mat(e.px, e.py, 0)), { l: l * 0.8 });
  put("plate_" + who, mul(body, mat(e.rx, e.py + 0.12, 0)), { l: l * 0.8 });
  for (const x of e.w) for (const s of [1, -1]) put("wheel", mul(M, mat(x, 0.36, s * e.hw, 0, 1, 0, -(o.spin || 0))), { l: l * 0.25 });
  const p = [M.elements[12], M.elements[13], M.elements[14]];
  if (l > 0 && o.glow !== 0) light(p[0], p[1] + 0.9, p[2], who === "he" ? [0.35, 0.6, 1.0] : [1.0, 0.35, 0.6], l * (o.glow || 1) * 1.5);
}
export function traffic(kind, i, M, o = {}) {
  const name = kind === "bajaj" || kind === "bus" ? kind : kind + (i % 6), q = { van: [0.84, -0.84, 0.7], sedan: [1.04, -1.04, 0.7], bajaj: [0.62, -0.44, 0.46], bus: [3.2, -3.3, 1.06] }[kind];
  put(name, mul(M, mat(0, o.up || 0, 0, 0, 1, o.roll || 0)), { l: o.l, f: o.f, c: o.c });
  for (const x of [q[0], q[1]]) for (const s of [1, -1]) put("wheel", mul(M, mat(x, 0.34, s * q[2], 0, 1, 0, -(o.spin || 0))), { l: (o.l || 0) * 0.2 });
}
export const kind = (h) => (h < 0.42 ? "van" : h < 0.84 ? "sedan" : h < 0.95 ? "bajaj" : "van");
export const HUE = [[0.7, 1, 0.3], [1, 0.75, 0.2], [0.8, 0.95, 1], [1, 0.3, 0.3], [1, 0.5, 0.15], [0.7, 0.5, 1]];
export { clamp };
