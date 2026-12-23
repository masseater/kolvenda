import { shot, each } from "./table.js";
import { T, on, put, look, mood, shadow, cam, mei, hand, five, crew, tanks, hold, beat, stride, dance, bow, jig, paper, proj, leadHop } from "./rig.js";
import { D, clamp, lerp, out, inn, io, back, pop, rnd, srnd, TAU, last, hit, count, mouth, level } from "./core.js";
import { K, F, STRIPE, HERO, text, down, burst, disc, fill, line, rr, say, dots, pricecard, star, wave, tags, pile, column, wipe, speed, handShape } from "./type.js";
import { S, HS, tips, carry, open, roof } from "./act1.js";
import { VS, punch, smile } from "./act2.js";
import { helmets } from "./act3.js";
import { engineRoom, mouthRoom, bagSky, microwave, cardTunnel, riceField, friesCity, agePanel } from "./sets2.js";
import * as B from "./bg.js";

export const EN = engineRoom(), MO = mouthRoom(), BS = bagSky(), MW = microwave(), CT2 = cardTunnel(), RF = riceField(), FC = friesCity(), AP = agePanel();
const sing = (k, o = {}) => ({ eyes: hold(k.e) % 14 === 6 ? "blink" : "open", mouth: mouth(k.p), ...o });

const HOT = "#ff7a1f";
export const aisle = (k, per, ...o) => {
  helmets(false);
  on(EN.s, ...o);
  mood({ sun: [0.2, 0.9, 0.5], shade: "#c58ab0", fog: HOT, at: [12, 34] });
  EN.run(k.e, per);
};
export const pist = (k) => {
  punch(k, 0.05);
};
const chase = (k, zh = 0.6, zm = -1.2) => {
  put(hand, [0.15 + 0.2 * Math.sin(k.e * 0.4), 0, zh], 0, HS);
  hand.run(hold(k.e) / 4, { lx: Math.sin(hold(k.e) * 0.6) * 0.8, ly: 0.2 });
  put(mei, [-0.2 + 0.15 * Math.sin(k.e * 0.3), 0, zm], 0.05);
  stride(mei, hold(k.e) / 4, { eyes: "angry", mouth: "grr", brow: 1, extra: "v", armL: [0.1, 0.05, 0.36], armR: [-0.12, 0.1, 0.34] });
};
export const FEET = "#c23a00";
shot(64, 0, (k) => {
  aisle(k, 2, hand.root, mei.root, ...shadow([[0.15, 0.6, 0.36, 0.022], [-0.2, -1.2, 0.38, 0.022]], FEET));
  chase(k);
  look([0.1, 1.15, 3.6 - 0.2 * k.v], [0, 1.05, -2], 56, 0.02, k.p);
  k.g.view(EN.s, cam, undefined, HOT);
  pist(k);
  k.fx.fl = Math.exp(-k.u * 1.1);
  k.fx.flash = "#ff5a00";
}, HOT);
shot(65, 0, (k) => {
  aisle(k, 2, hand.root, mei.root, ...shadow([[0.15, 0.6, 0.36, 0.022], [-0.2, -1.2, 0.38, 0.022]], FEET));
  chase(k);
  look([-1.1, 0.3, 2.3], [0.1, 0.95, -0.4], 64, 0.14, k.p);
  k.g.view(EN.s, cam, undefined, HOT);
  pist(k);
}, HOT);
const wait = (z, big) => (k) => {
  aisle(k, 2, mei.root);
  put(mei, [0, 0, 0], 0.1);
  stride(mei, hold(k.e) / 4, { eyes: big ? "wide" : "angry", mouth: big ? "scream" : mouth(k.p), brow: 1, extra: "vs", armL: [0.08, 0.12, 0.36], armR: [-0.2, 0.0, 0.3], pitch: -0.2 });
  look([0.25, 1.15, z - k.v * 0.2], [0.05, 1.12, 0], 50, big ? -0.12 : 0.08, k.p);
  k.g.view(EN.s, cam, undefined, HOT);
  pist(k);
  speed(k.c, beat(k.p, 1), { x: 960, y: 500, r: big ? 640 : 760, col: big ? "#fff" : K.ink });
  text(k.c, "待ってください！", 960, 950, big ? 230 : 190, { f: F.reg, c: big ? "#ffe600" : "#fff", w: 1800, r: -0.03, st: [[K.ink, 0.12, 0.02, 0.04], [K.ink, 0.12]] });
};
shot(65, 8, wait(1.9, 0), HOT);
shot(66, 0, (k) => {
  aisle(k, 2, hand.root, ...five.map((h) => h.root), ...shadow([[0, 0.2, 0.36, 0.022]], FEET));
  put(hand, [0, 0, 0.2], Math.PI, HS);
  hand.run(hold(k.e) / 4);
  five.forEach((h, i) => (put(h, [(i - 2) * 0.5, 0, -1.6 - (i % 2) * 0.5], Math.PI, 1.7), h.pose({ ph: k.e / 4 + i * 0.2, amp: 2, hop: Math.abs(Math.sin(k.e * 0.785 + i)) * 0.14, arms: Math.sin(hold(k.e) + i) * 1.2 })));
  look([0.2, 1.7, 3.1], [0, 0.9, -3], 62, -0.05, k.p);
  k.g.view(EN.s, cam, undefined, HOT);
  pist(k);
}, HOT);
shot(67, 0, (k) => {
  aisle(k, 2, hand.root, mei.root, ...shadow([[0.15, 1.3, 0.36, 0.022], [-0.2, 0.2, 0.38, 0.022]], FEET));
  chase(k, 1.3, 0.2);
  look([1.35, 1.0, 3.2], [-0.2, 0.9, 0.2], 50, -0.12, k.p);
  k.g.view(EN.s, cam, undefined, HOT);
  pist(k);
}, HOT);
shot(67, 8, wait(1.45, 1), HOT);
each(68, [0, 4, 8, 12], (k, i) => {
  const all = [mei, ...crew].slice(0, 2 + i * 2 - (i === 3 ? 1 : 0));
  aisle(k, 2, hand.root, ...all.map((m) => m.root));
  put(hand, [0, 0, 1.0], 0, HS);
  hand.run(hold(k.e) / 4, { lx: Math.sin(hold(k.e)), ly: 0.5 });
  all.forEach((m, n) => {
    const row = Math.floor(n / 3), x = [0, -0.75, 0.75][n % 3];
    put(m, [x + srnd(n, 2) * 0.1, 0, -0.6 - row * 0.95], 0);
    stride(m, hold(k.e) / 4 + n * 0.13, { eyes: "angry", mouth: n % 2 ? "scream" : "grr", brow: 1, extra: "v", armL: [0.1, 0.1, 0.35], armR: [-0.1, 0.1, 0.35] });
  });
  look([[0, -0.8, 0.8, 0][i], [1.2, 0.5, 0.6, 1.9][i], [3.6, 2.9, 2.9, 3.8][i]], [0, 0.95, -0.8], 54, [0, 0.12, -0.12, 0][i], k.p);
  k.g.view(EN.s, cam, undefined, HOT);
  pist(k);
}, HOT);
shot(69, 0, (k) => {
  const all = [mei, ...crew];
  aisle(k, 1, hand.root, ...all.map((m) => m.root));
  const n = beat(k.u, 2);
  put(hand, [0, 0, 1.4], 0, HS);
  hand.run(hold(k.e) / 3, { lx: n % 2 ? 0.9 : -0.9, ly: 0.5, extra: 1 });
  all.forEach((m, i) => {
    const x = [0, -0.62, 0.62, -0.31, 0.31, -0.93, 0.93][i];
    put(m, [x, 0, i < 3 ? 0.1 : -0.6], 0);
    stride(m, hold(k.e) / 3 + i * 0.17, { eyes: i % 2 ? "wide" : "angry", mouth: "scream", brow: 1, extra: "v", armL: [0.1, 0.16, 0.34], armR: [-0.1, 0.16, 0.34] });
  });
  look([0, 1.25, 4.0 - n * 0.14], [0, 1.0, 0], 50, 0.03 * n * (n % 2 ? 1 : -1), k.p);
  k.g.view(EN.s, cam, undefined, HOT);
  pist(k);
  speed(k.c, n, { r: 820, col: K.ink });
}, HOT);
const yell = (k) => {
  aisle(k, 1, mei.root);
  const t = clamp((k.p - 1129) / 7);
  put(mei, [0, 0, 0], 0);
  mei.pose({ eyes: k.p < 1129 ? "angry" : "wide", mouth: k.p < 1129 ? "grr" : "scream", brow: 1, extra: "v", lean: 0.1, pitch: -0.1 - 0.12 * t, armL: [0.24, -0.16, -0.06], armR: [-0.24, -0.16, -0.06], hintL: [1, 0, -0.6], hintR: [-1, 0, -0.6] });
  return t;
};
shot(70, 0, (k) => {
  const t = yell(k);
  const hd = new T.Vector3();
  mei.root.updateMatrixWorld(true);
  mei.head.getWorldPosition(hd);
  const z = lerp(1.55 - k.u * 0.03, 0.34, inn(t)), y = hd.y - lerp(0.02, 0.098, t);
  look([0, y + 0.02, hd.z + z], [0, y, hd.z + 0.2], 46, srnd(beat(k.p, 0.5), 2) * 0.05 * (0.3 + t), k.p);
  k.g.view(EN.s, cam, undefined, HOT);
  pist(k);
  k.fx.split = t * 0.6;
  if (k.p >= 1129 && t < 0.72) speed(k.c, beat(k.p, 1), { r: 700, col: K.ink }), text(k.c, "お客さまああああ！", 960, 960, 210, { f: F.reg, c: "#ffe600", w: 1840, r: srnd(beat(k.p, 0.5), 3) * 0.02, st: [[K.ink, 0.13]] });
}, HOT);
shot(71, 0, (k) => {
  on(MO.s, hand.root);
  mood({ sun: [0.1, 0.5, 0.9], shade: "#8a3a7a" });
  const v = level("voice", k.p), s = 1 + v * 0.12;
  MO.tongue.scale.set(1, 1 + v * 0.25, 1);
  put(hand, [0, -1.05 + v * 0.2, 0.2], 0.2, HS * 0.62);
  hand.stand({ bob: 0.08 * v * Math.sin(k.p * 5), lx: srnd(beat(k.p, 1), 1), ly: 0.8 });
  look([0, -0.5 + k.v * 0.2, 4.7 - k.v * 0.5], [0, -0.35, -3], 62, 0.03 * v * srnd(beat(k.p, 0.5), 4), k.p);
  k.g.view(MO.s, cam, undefined, "#5a0a24");
  k.fx.zoom = s - 1;
  const a = "ああああああああ";
  for (let i = 0; i < 8; i++) {
    const t = k.u - i * 1.4;
    if (t > 0 && t < 9) text(k.c, a[i], 960 + Math.cos(i * 2.4) * (240 + t * 90), 470 + Math.sin(i * 2.4) * (130 + t * 48), 90 + t * 26 + v * 60, { f: F.ramp, c: "#fff", r: srnd(i, 4) * 0.4 });
  }
  k.fx.fl = k.u > 14.5 ? (k.u - 14.5) / 1.5 : 0;
}, "#5a0a24");

const skyA = (k) => paper(0, `sky${beat(k.e, 4)}`, (c) => {
  const g = c.createLinearGradient(0, 0, 0, 1080);
  g.addColorStop(0, "#0a8ae8");
  g.addColorStop(0.55, "#35c6ff");
  g.addColorStop(1, "#d6f6ff");
  c.fillStyle = g;
  c.fillRect(0, 0, 1920, 1080);
  c.fillStyle = "#ffffff";
  for (let i = 0; i < 7; i++) {
    const x = ((rnd(i, 1) * 2300 + beat(k.e, 4) * 14 * (1 + rnd(i, 3))) % 2300) - 200, y = 500 + rnd(i, 2) * 560;
    for (let q = 0; q < 5; q++) disc(c, x + q * 62 - 124, y - (q === 2 ? 50 : q % 2 ? 28 : 0), 66), c.fill();
  }
}, 960, 540);
export const fly = (k, own, ...o) => {
  helmets(false);
  on(BS.s, ...o);
  mood({ shade: "#a8c4ff" });
  BS.float(k.e, k.kick, own);
};
const ownBag = (x, y, z, rz, s = 1.7) => ({ at: [x, y, z], rot: [0, 0, rz], s });
shot(72, 0, (k) => {
  const sw = 0.12 * Math.sin((k.e / 8) * Math.PI), y = 0.05 * Math.sin(k.e * 0.39);
  fly(k, [ownBag(0.0, 2.12 + y, 0, sw, 2.0)], mei.root, hand.root);
  put(mei, [0, y - 0.1, 0.2], 0.1, 1, 0, sw * 0.5);
  mei.pose(sing(k, { armL: [0.05, 0.36, 0.0], armR: [-0.05, 0.36, 0.0], hintL: [1, 0, 0], hintR: [-1, 0, 0], footL: [0.1, 0.12, -0.12 + 0.1 * Math.sin(k.e * 0.39)], footR: [-0.1, 0.18, -0.1 - 0.1 * Math.sin(k.e * 0.39)] }));
  hand.root.visible = false;
  look([0.7 - k.v * 0.5, 0.75, 3.7 - k.v * 0.4], [0.05, 1.18, 0], 48, 0.05, k.p);
  k.g.view(BS.s, cam, undefined, skyA(k));
  punch(k, 0.03);
  wave(k.c, k.p, "a1", 72, { y: 960, size: 220, now: "#ffe600" });
});
shot(73, 0, (k) => {
  const own = five.map((_, i) => ownBag((i - 2) * 1.05, 1.5 + Math.sin(k.e * 0.39 + i) * 0.16 + leadHop(k.p, i) * 0.3, 0, Math.sin(k.e * 0.3 + i) * 0.12, 1.35));
  fly(k, own, ...five.map((h) => h.root));
  five.forEach((h, i) => {
    const o = own[i];
    put(h, [o.at[0], o.at[1] + 0.12, 0], 0, 1.9, 0, o.rot[2]);
    h.pose({ amp: 2, ph: k.e / 8 + i * 0.2, arms: 2.4, mo: mouth(k.p) === "x" ? 0.1 : 0.8, ly: 0.8 });
  });
  look([-0.8 + k.v * 1.2, 0.9, 4.1], [0, 1.35, 0], 48, -0.06, k.p);
  k.g.view(BS.s, cam, undefined, skyA(k));
  punch(k, 0.03);
  wave(k.c, k.p, "a1", 72, { y: 960, size: 220, now: "#ffe600" });
});

const OVEN = "#ffb03a";
const range = (k, ...o) => {
  helmets(false);
  on(MW.s, ...o);
  const t = clamp((k.p - 1184) / 32);
  mood({ sun: [0.1, 1, 0.3], shade: "#e07a3a", amb: `rgb(255,${Math.round(246 - 36 * t)},${Math.round(230 - 90 * t)})` });
  MW.t.rotation.y = hold(k.e, 2) * 0.05;
};
const onTable = (o, x, y, z, ry, s) => {
  const a = MW.t.rotation.y, c = Math.cos(a), n = Math.sin(a);
  put(o, [x * c + z * n, y, -x * n + z * c], ry, s);
};
shot(74, 0, (k) => {
  range(k, mei.root, hand.root, ...five.map((h) => h.root));
  MW.door.visible = false;
  onTable(mei, -0.92, 0.9, 0.3, 0, 1.15);
  dance(mei, k.e, [3, 2, 6, 2], sing(k));
  onTable(hand, 0.6, 0.95, 0.0, 0, HS);
  hand.stand({ bob: 0.09 * Math.abs(Math.sin(k.e * 0.785)), lx: Math.sin(k.e) * 0.6 });
  five.forEach((h, i) => {
    const a = (i / 5) * TAU + 0.6;
    onTable(h, Math.cos(a) * 2.35, 0.22, Math.sin(a) * 1.9, 0, 1.7);
    jig(h, k.e + i * 4, { mo: 0.5 });
  });
  look([0.5 - k.v, 2.6, 5.0], [0.05, 1.45, 0], 46, 0, k.p);
  k.g.view(MW.s, cam, undefined, OVEN);
  punch(k, 0.03);
  tags(k.c, k.p, "a2", 74, { y: 250 });
});
shot(75, 0, (k) => {
  range(k, mei.root, five[0].root, five[3].root, ...(k.g ? [] : []));
  MW.door.visible = true;
  put(mei, [0.05, -4.7, 6.2], Math.PI, 6.2);
  mei.pose(sing(k, { roll: 0.08 * Math.sin(k.e * 0.39), armL: [0.2, 0.12, 0.2], armR: [-0.2, 0.12, 0.2], brow: -0.3 }));
  for (const [h, x] of [[five[0], -1.5], [five[3], 1.5]]) put(h, [x, 0.3, 1.6], Math.PI + x * 0.2, 3.4), jig(h, k.e, { sq: 1 - 0.06 * k.kick });
  look([0.3 - k.v * 0.6, 1.9, -2.9], [0, 2.4, 3.4], 58, 0.02, k.p);
  k.g.view(MW.s, cam, undefined, "#1f4bff");
  punch(k, 0.03);
  if (k.p >= 1214) (k.fx.split = 1), (k.fx.dx = srnd(beat(k.p, 0.5), 1) * 0.02);
  tags(k.c, k.p, "a2", 74, { y: 250 });
});

export const tunnel = (k, ...o) => {
  helmets(false);
  on(CT2.s, ...o);
  mood({ sun: [0, 0.4, 0.9], shade: "#a08ad8", fog: "#2a0a5a", at: [10, 32] });
  CT2.fly(k.e, k.kick);
};
export const PUR = "#2a0a5a";
const hero1 = (k, c, o = {}) => c.pose(sing(k, { lean: 0.1, armL: [0.16, 0.36, 0.1], armR: [-0.24, -0.2, -0.1], footL: [0.09, 0.02, -0.1], footR: [-0.08, 0.1, -0.24 - 0.08 * Math.sin(k.e * 0.8)], pitch: -0.2, ...o }));
shot(76, 0, (k) => {
  tunnel(k, mei.root);
  put(mei, [0.1 * Math.sin(k.e * 0.3), -0.95, 0.4], 0.12, 1, 0.55, 0.16 * Math.sin(k.e * 0.2));
  hero1(k, mei);
  look([0, 0.1, 3.4 - k.v * 0.2], [0, -0.05, 0], 58, k.e * 0.012 - 14.6, k.p);
  k.g.view(CT2.s, cam, undefined, PUR);
  punch(k, 0.04);
  wave(k.c, k.p, "a3", 76, { y: 960, size: 200, f: F.reg, col: "#fff", now: "#ffe600", rot: 9 });
});
shot(77, 0, (k) => {
  tunnel(k, hand.root, ...five.map((h) => h.root));
  put(hand, [0.0, -0.8, 1.2], 0.2, HS * 0.9, 0.3, 0.2 * Math.sin(k.e * 0.3));
  hand.run(hold(k.e) / 5, { lx: Math.sin(k.e * 0.5) });
  five.forEach((h, i) => {
    const a = (i / 5) * TAU + k.e * 0.09;
    put(h, [Math.cos(a) * 1.35, Math.sin(a) * 1.0 - 0.15, 0], 0, 1.6, 0, a - Math.PI / 2);
    h.pose({ amp: 2, ph: k.e / 6 + i * 0.3, arms: 1.2, mo: 0.8 });
  });
  look([0, 0.1, 4.1], [0, -0.02, 0], 56, -k.e * 0.02 + 24.6, k.p);
  k.g.view(CT2.s, cam, undefined, PUR);
  punch(k, 0.04);
  wave(k.c, k.p, "a3", 76, { y: 960, size: 200, f: F.reg, col: "#fff", now: "#ffe600", rot: 9 });
});

const LINE7 = [mei, ...crew];
const row = (k, col, f) => {
  helmets(false);
  on(VS, ...LINE7.map((m) => m.root), ...shadow([-3, -2, -1, 0, 1, 2, 3].map((x) => [x * 0.85, -Math.abs(x) * 0.12, 0.4]), col));
  LINE7.forEach((m, i) => {
    const x = [0, -1, 1, -2, 2, -3, 3][i];
    put(m, [x * 0.85, 0, -Math.abs(x) * 0.12], 0);
    f(m, x);
  });
};
shot(78, 0, (k) => {
  row(k, "#dba200", (m, x) => {
    const t = (k.e - 1248 - (x + 3) * 0.9) / 8, u = t - Math.floor(t);
    bow(m, t < 0 ? 0 : hold(Math.sin(Math.PI * clamp(u * 1.25)) ** 0.7, 6), { mouth: mouth(k.p) });
  });
  look([-2.2 + k.v * 1.6, 1.3, 4.6], [0.1, 0.66, 0], 46, -0.05, k.p);
  k.g.view(VS, cam, undefined, B.strip(0, beat(k.e, 1) * 40, ["#ffc800", "#ffe600"], 0.6));
  punch(k, 0.04);
  column(k.c, k.p, "a4", 78, { size: 165, col: "#fff", now: "#ff4d9d", f: F.dela });
});
shot(79, 0, (k) => {
  row(k, "#1c9fd0", (m, x) => {
    const b = beat(k.e) % 2;
    bow(m, hold(lerp(b ? 0 : 1, b ? 1 : 0, out(((k.e / 4) % 1) * 2.4)), 6), { mouth: mouth(k.p) });
  });
  look([0.2, 3.6 - k.v * 1.4, 3.6], [0, 0.6, 0], 48, 0.05 - k.v * 0.1, k.p);
  k.g.view(VS, cam, undefined, B.strip(0, -beat(k.e, 1) * 40, ["#35c6ff", "#7fe0ff"], -0.6));
  punch(k, 0.04);
  column(k.c, k.p, "a4", 78, { size: 165, col: "#fff", now: "#ff4d9d", f: F.dela });
});
shot(79, 14, (k) => {
  text(k.c, "た", 960, 560, 760, { c: K.ink });
}, "#fffdf5");

const RICE = "#ffd400";
const spot = (n) => [srnd(n, 11) * 2.6 + (n % 2 ? 1.1 : -1.1), -0.8 - rnd(n, 12) * 3];
export const rice = (k, from, ...o) => {
  helmets(false);
  on(RF.s, ...o);
  mood({ sun: [0.5, 0.8, 0.5], shade: "#cfc4ee", fog: RICE, at: [22, 60] });
  RF.drop(k.e, from, spot);
};
shot(80, 0, (k) => {
  rice(k, 1280, mei.root, hand.root, ...shadow([[0.0, 1.4, 0.4], [1.5, 0.6, 0.36]], "#d6cfe8"));
  put(mei, [0, 0, 1.4], 0);
  dance(mei, k.e, [0, 1, 6, 6], sing(k));
  put(hand, [1.5 - 0.4 * k.v, 0, 0.6], -0.5, HS);
  hand.run(hold(k.e) / 4, { lx: -0.6, ly: 0.8 });
  look([0.4 - k.v * 0.5, 0.7, 5.2], [0.1, 1.4, 0], 50, 0.03, k.p);
  k.g.view(RF.s, cam, undefined, RICE);
  punch(k, 0.05);
  k.fx.dy += 0.012 * k.kick;
  wave(k.c, k.p, "b1", 80, { y: 985, size: 210, f: F.potta, col: "#e8122b", now: "#e8122b", edge: "#fff", rise: 12 });
});
each(81, [0, 8], (k, i) => {
  rice(k, 1280, mei.root, hand.root, ...five.map((h) => h.root));
  put(hand, [0, 0, 2.2], 0.1, HS);
  hand.run(hold(k.e) / 4, { lx: Math.sin(hold(k.e)), ly: 0.9 });
  five.forEach((h, n) => (put(h, [(n - 2) * 0.8, 0, 1.2 - (n % 2) * 0.4], 0, 1.6), h.pose({ ph: k.e / 4 + n * 0.2, amp: 2, hop: Math.abs(Math.sin(k.e * 0.785 + n)) * 0.12, arms: 1.3, ly: 0.9 })));
  put(mei, [0, 3.9, -9.6], 0, 2.4);
  dance(mei, k.e, [6, 3], sing(k));
  if (i) look([0, 0.35, 5.4], [0, 2.4, -4], 58, -0.06, k.p);
  else look([1.6 - k.v, 1.4, 5.8], [0, 1.6, -2], 50, 0.06, k.p);
  k.g.view(RF.s, cam, undefined, RICE);
  punch(k, 0.05);
  k.fx.dy += 0.012 * k.kick;
  wave(k.c, k.p, "b1", 80, { y: 985, size: 210, f: F.potta, col: "#e8122b", now: "#e8122b", edge: "#fff", rise: 12 });
});

const fries = (k, ...o) => {
  helmets(false);
  on(FC.s, ...o);
  mood({ shade: "#d88ab0", fog: "#8ae0ff", at: [16, 44] });
  FC.pump(k.kick, k.e);
};
const FSKY = (k) => B.dots(0, "#35c6ff", "#ffffff", 120, -0.35, 0);
shot(82, 0, (k) => {
  fries(k, mei.root, hand.root);
  put(mei, [0, 0, -7 + k.v * 2.2], 0, 3.4);
  stride(mei, hold(k.e) / 8, sing(k, { lean: 0.05, pitch: 0.1, armL: [0.24, 0.2, 0.2], armR: [-0.24, 0.2, 0.2] }));
  put(hand, [-0.75, 0, 1.9], 0.15, HS * 0.8);
  hand.run(hold(k.e) / 4, { lx: Math.sin(k.e), ly: 0.7 });
  look([0.6, 0.5, 5], [0, 2.1, -4], 56, 0.04, k.p);
  k.g.view(FC.s, cam, undefined, FSKY(k));
  punch(k, 0.05);
  k.fx.dy += 0.016 * k.kick;
  wave(k.c, k.p, "b2", 82, { y: 960, size: 200, f: F.dela, col: "#ffe600", now: "#fff", edge: "#c40a22", rot: 7 });
});
shot(83, 0, (k) => {
  fries(k, mei.root, ...five.map((h) => h.root));
  put(mei, [0.2, 0, -3.4], -0.05, 3.0);
  dance(mei, k.e, [4, 5], sing(k));
  five.forEach((h, n) => (put(h, [(n - 2) * 0.62, 0, 1.2], 0, 1.3), jig(h, k.e + n * 4, { mo: 0.7 })));
  look([-0.4, 1.5, 6.0], [0.1, 2.0, -2], 50, -0.04, k.p);
  k.g.view(FC.s, cam, undefined, FSKY(k));
  punch(k, 0.05);
  if (k.u >= 8) {
    const r = k.p % 16 - 8, g = r < 4 ? 2 : r < 6 ? 4 : 8;
    k.fx.grid = [g, g];
    k.fx.hue = 0.6;
  }
  wave(k.c, k.p, "b2", 82, { y: 960, size: 200, f: F.dela, col: "#ffe600", now: "#fff", edge: "#c40a22", rot: 7 });
});

const press = (k) => {
  const n = beat(k.e, 4), u = (k.e / 4) % 1, d = u < 0.3;
  AP.ask(n, d);
  return { n, d, t: d ? 1 : clamp(1 - (u - 0.3) * 3) + (u > 0.8 ? (u - 0.8) * 4 : 0) };
};
each(84, [0, 8], (k, i) => {
  helmets(false);
  on(AP.s, hand.root, mei.root);
  const { t } = press(k);
  put(hand, [-2.6 + 0.28 * t, 1.12, 0.72 - 0.12 * t], 0.3, HS * 1.2, 0, Math.PI / 2);
  hand.pose([[1.1, 0, -0.3], [0.0, 0, -0.05], [-0.05, 0.5, 1.6], [-0.15, 0.6, 1.7], [-0.3, 0.6, 1.7]], { y: 0, lx: 0.2, ly: -0.8 });
  put(mei, [2.45, 0, 0.9], -0.35, 1.25);
  mei.pose(sing(k, { armR: [-0.36, 0.08, 0.06], hintR: [-0.2, -1, 0], armL: [0.16, -0.18, 0.1], hintL: [1, 0, -0.3], roll: -0.1, brow: 0.3 }));
  if (i) look([-0.9, 1.1, 4.4], [-0.5, 1.6, 0], 52, 0.06, k.p);
  else look([0.2, 1.8, 6.6 - k.v * 0.4], [0.05, 1.55, 0], 44, -0.02, k.p);
  k.g.view(AP.s, cam, undefined, B.check(0, "#ff4d9d", "#ff7ab8", 200, beat(k.e, 1) * 24, beat(k.e, 1) * 12));
  punch(k, 0.04);
  k.fx.glitch = last("growl", k.e).u < last("growl", k.e).n[1] ? 0.35 : 0;
  k.fx.seed = beat(k.e, 1);
  wave(k.c, k.p, "b3", 84, { y: 985, size: 190, f: F.mur, col: "#fff", now: "#ffe600", rise: 10 });
});
shot(85, 0, (k) => {
  helmets(false);
  on(AP.s, ...five.map((h) => h.root), mei.root);
  const { n } = press(k);
  five.forEach((h, i) => {
    put(h, [(i - 2) * 0.95, 0, 2.0], Math.PI, 2.0);
    const j = n % 5 === i ? 1 : 0;
    h.pose({ amp: 1, ph: k.e / 8 + i * 0.2, hop: j * 0.45 * Math.sin(Math.PI * clamp((k.e / 4) % 1)), arms: j ? 1.6 : 0.2 });
  });
  put(mei, [0, 3.3, 0.1], 0, 1.0);
  dance(mei, k.e, [0, 1], sing(k));
  look([0.5 - k.v, 1.9, 7.0], [0, 2.25, 0], 46, 0.03, k.p);
  k.g.view(AP.s, cam, undefined, B.check(0, "#1f4bff", "#3a6bff", 200, -beat(k.e, 1) * 24, beat(k.e, 1) * 12));
  punch(k, 0.04);
  k.fx.glitch = last("growl", k.e).u < last("growl", k.e).n[1] ? 0.35 : 0;
  k.fx.seed = beat(k.e, 1);
  wave(k.c, k.p, "b3", 84, { y: 985, size: 190, f: F.mur, col: "#fff", now: "#ffe600", rise: 10 });
});
const lot = (k, ...o) => {
  helmets(false);
  on(S.s, ...o);
  S.lit(9);
  S.skyTo(0);
  roof(true);
  S.reg.visible = true;
  open(1);
};
shot(86, 0, (k) => {
  lot(k, mei.root, hand.root, ...five.map((h) => h.root), ...shadow([[2.7, 9.4, 0.4, 0.02]], "#2b2e52"));
  put(mei, [2.7, 0, 9.4], -0.1);
  mei.pose(sing(k, { eyes: "smile", armL: [0.16 + 0.12 * Math.sin(hold(k.e) * 1.57), 0.34, 0.08], armR: [-0.12, -0.3, 0.1], side: 0.08 * Math.sin(k.e * 0.785), hintL: [1, 0, 0] }));
  put(hand, [0.9 - k.v * 0.8, -0.03, 11.6 + k.v * 1.4], 0.2 - Math.PI * 0.25, HS);
  hand.run(hold(k.e) / 4, { lx: 0.7 });
  five.forEach((h, i) => (put(h, [0.1 - k.v * 0.8 - i * 0.44, -0.03, 11.7 + k.v * 1.4 + (i % 2) * 0.4], -Math.PI * 0.2, 1.4), h.pose({ ph: k.e / 4 + i * 0.2, amp: 2, hop: Math.abs(Math.sin(k.e * 0.785 + i)) * 0.1, arms: Math.sin(hold(k.e) + i), lx: 0.6 })));
  look([0.9, 0.9, 15.8], [0.7, 1.8, 8], 50, 0, k.p);
  k.g.view(S.s, cam);
  punch(k, 0.03);
  wave(k.c, k.p, "b4", 86, { y: 970, size: 250, f: F.reg, col: "#fff", now: "#ff8ac0", rot: 6 });
});
shot(87, 0, (k) => {
  lot(k, mei.root, hand.root, ...shadow([[0.2, 10.6, 0.4, 0.02]], "#2b2e52"));
  const g = k.p >= 1398.5;
  if (!g) {
    put(mei, [0.2, 0, 10.6], 0);
    mei.pose(sing(k, { eyes: "smile", armL: [0.16 + 0.12 * Math.sin(hold(k.e) * 1.57), 0.34, 0.08], armR: [-0.16 - 0.12 * Math.sin(hold(k.e) * 1.57), 0.34, 0.08], hintL: [1, 0, 0], hintR: [-1, 0, 0] }));
    hand.root.visible = false;
    look([0.5, 1.15, 12.8 - k.u * 0.05], [0.2, 1.05, 10.6], 46, 0.04, k.p);
  } else {
    const t = clamp((k.p - 1400) / 8);
    put(mei, [0.66, 0, 10.3], -0.4);
    mei.pose({ eyes: "angry", mouth: mouth(k.p) === "x" ? "grr" : "scream", brow: 1, extra: "v", lean: 0.25, armL: [0.1, -0.02, 0.4], armR: [-0.05, -0.02, 0.4], pitch: -0.15 });
    put(hand, [-0.12, -0.03, 10.62], 0.15, HS);
    hand.stand({ lx: 0, ly: 0.9, bob: 0.12 * (1 - t), roll: -0.08 });
    look([0.1, 0.85, 12.5 - 0.3 * out(t)], [0.27, 0.92, 10.4], 46, -0.08 - 0.1 * out(t), k.e);
    text(k.c, "お客様！", 960, 900, 330 * pop((k.p - 1398.5) / 4), { f: F.reg, c: "#ffe600", r: -0.05, st: [[K.ink, 0.12, 0.02, 0.04], [K.ink, 0.12]] });
  }
  k.g.view(S.s, cam);
  punch(k, 0.03);
  if (!g) wave(k.c, k.p, "b4", 86, { y: 970, size: 250, f: F.reg, col: "#fff", now: "#ff8ac0", rot: 6 });
});
