import { shot, each } from "./table.js";
import { T, on, put, look, mood, shadow, cam, mei, hand, five, crew, tanks, hold, beat, stride, dance, bow, jig, paper, proj, leadHop } from "./rig.js";
import { D, END, clamp, lerp, out, inn, io, back, pop, rnd, srnd, TAU, last, hit, count, mouth, level } from "./core.js";
import { K, F, STRIPE, HERO, text, down, burst, disc, fill, line, rr, bars, say, dots, pricecard, star, wave, tags, pile, column, receipt, wipe, speed, handShape } from "./type.js";
import { S, HS, CX, CT, tips, carry, open, roof } from "./act1.js";
import { VS, punch, smile } from "./act2.js";
import { helmets, cosmos, SP, BUS, CH } from "./act3.js";
import { EN, FEET, aisle, pist, fly, rice, tunnel, PUR, BS, RF, CT2 } from "./act4.js";
import { friesCity } from "./sets2.js";
import * as B from "./bg.js";

const HOT = "#ff7a1f", NIGHT = "#0c4a5a", RED = "#2a0410", FULL = [0, 0, 1, 1];
const sing = (k, o = {}) => ({ eyes: hold(k.e) % 14 === 6 ? "blink" : "open", mouth: mouth(k.p), ...o });
const party = (k, o = {}) => ({ eyes: k.snare > 0.5 ? "smile" : "open", mouth: k.kick > 0.45 ? "a" : "smile", ...o });
const TAG = [["155", "ZÜNDFOLGE", K.zf], ["174", "KESSLER", K.ks], ["134", "N29", K.uk], ["138", "LONGEST NIGHT", K.tr], ["110", "KEROSENE CHOIR", K.kc]];
const label = (k, n, x = 960, y = 975, s = 1) => {
  const [bpm, name, col] = TAG[n], c = k.c;
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  c.rotate(-0.025);
  c.font = `92px ${F.dela}`;
  const w = c.measureText(name).width + 330;
  c.fillStyle = K.ink;
  c.fillRect(-w / 2 + 12, -72, w, 156);
  c.fillStyle = "#fffdf5";
  c.fillRect(-w / 2, -84, w, 156);
  c.fillStyle = col;
  c.fillRect(-w / 2, -84, 250, 156);
  text(c, bpm, -w / 2 + 125, -4, 100, { c: n === 3 ? K.ink : "#fff" });
  text(c, name, 125, -4, 92, { c: K.ink });
  c.restore();
};
const W = [
  (k, r = FULL) => {
    aisle(k, 2, mei.root, five[0].root);
    put(mei, [-0.55, 0, 0.6], 0.15);
    dance(mei, k.e, [0, 1, 4, 5], party(k));
    put(five[0], [0.6, 0, 0.8], -0.15, 2.6);
    jig(five[0], k.e, { mo: 0.8 });
    look([0.2, 0.95, 3.5 - 0.15 * k.kick], [0, 0.82, 0], 50, 0.04, k.p);
    k.g.view(EN.s, cam, r, HOT);
  },
  (k, r = FULL) => {
    cosmos(k, k.e, k.e, mei.root, five[1].root);
    helmets(true);
    const u = k.e * 0.12;
    put(mei, [-0.65, 0.05, 0], 0.2, 1, 0, 0.3 * Math.sin(u));
    dance(mei, k.e, [3, 6, 2, 7], party(k));
    put(five[1], [0.75, 0.3, 0], -0.2, 2.6, 0, 0.3 * Math.sin(u + 2));
    jig(five[1], k.e, { mo: 0.8 });
    look([0, 0.9, 3.7 - 0.15 * k.kick], [0, 0.85, 0], 48, 0.12, k.p);
    k.g.view(SP.s, cam, r);
  },
  (k, r = FULL) => {
    on(BUS.s, mei.root, five[2].root);
    helmets(false);
    mood({ amb: "#e2f2ff", shade: "#6f8ad0", fog: NIGHT, at: [40, 130] });
    BUS.drive(k.e);
    BUS.blind("N29 左手町ゆき");
    put(mei, [0.6, 3.84, 0.2], 0.1, 1.15);
    dance(mei, k.e, [4, 5, 6, 7], party(k));
    put(five[2], [2.1, 3.84, 0.2], -0.1, 3);
    jig(five[2], k.e, { mo: 0.8 });
    look([2.2, 5.1, 5.0 - 0.2 * k.kick], [1.35, 4.45, 0], 48, -0.05, k.p);
    BUS.wet(k.e, cam.position, [1, 4, 2], 7);
    k.g.view(BUS.s, cam, r, NIGHT);
  },
  null,
  (k, r = FULL) => {
    on(CH.s, mei.root, five[4].root);
    helmets(false);
    mood({ sun: [0, 0.6, 0.8], shade: "#a03060", amb: "#fff1e6", fog: RED, at: [18, 60] });
    CH.sing(k.e, clamp(0.3 + k.snare * 0.8), 1 + 0.35 * k.kick, 1);
    put(mei, [-0.75, 0, 2], 0.1, 1.05);
    dance(mei, k.e, [6, 2, 6, 3], party(k));
    put(five[4], [0.75, 0, 2.1], -0.1, 3);
    jig(five[4], k.e, { mo: 0.9 });
    look([0, 0.9, 5.6 - 0.2 * k.kick], [0, 1.15, 0], 48, 0.03, k.p);
    k.g.view(CH.s, cam, r, RED);
  },
];
const world = (n, fl = 0.8) => (k) => {
  W[n](k);
  punch(k, 0.05);
  k.fx.fl = fl * Math.exp(-k.u * 1.8);
  label(k, n);
};
shot(88, 0, world(0));
shot(89, 0, world(1));
shot(90, 0, world(2));
shot(91, 0, world(4));
const halves = (a, b) => (k) => {
  const c = k.c, sl = k.u >= 8;
  const r = sl ? [[0, 0.5, 1, 0.5], [0, 0, 1, 0.5]] : [[0, 0, 0.5, 1], [0.5, 0, 0.5, 1]];
  W[a](k, r[0]);
  W[b](k, r[1]);
  c.fillStyle = K.ink;
  sl ? c.fillRect(0, 531, 1920, 18) : c.fillRect(951, 0, 18, 1080);
  if (sl) label(k, a, 1450, 460, 0.6), label(k, b, 1450, 1000, 0.6);
  else label(k, a, 480, 1000, 0.6), label(k, b, 1440, 1000, 0.6);
  punch(k, 0.04);
};
each(92, [0, 8], halves(0, 1));
each(93, [0, 8], halves(2, 4));
[0, 1, 2, 4].forEach((n, i) => shot(94, i * 4, world(n, i ? 0.12 : 0.6)));
[0, 1, 2, 4].forEach((n, i) => shot(95, i * 2, world(n, 0.12)));
shot(95, 8, (k) => {
  const n = beat(k.e, 1) % 4;
  [0, 1, 2, 4].forEach((w, i) => W[w](k, [(i % 2) / 2, i < 2 ? 0.5 : 0, 0.5, 0.5]));
  k.fx.inv = k.u < 2 ? 0 : 1;
  k.fx.zoom = 0.08 * (k.u % 1 < 0.5 ? 1 : 0);
  k.fx.split = 0.5;
});
shot(95, 12, (k) => {
  const c = k.c, n = Math.floor(k.u * 2), on1 = (k.u * 2) % 1 < 0.6;
  if (on1) {
    bars(c, 360, 230, 1200, 520, 711 + n, K.ink);
    text(c, `4 9${n}711${n}  155174${n}`, 960, 830, 88, { f: F.dot, c: K.ink });
    c.fillStyle = "#ff2030";
    c.fillRect(200, 480 + srnd(n, 3) * 120, 1520, 14);
  }
}, "#fffdf5");

const chorusSky = (k, seed = 0) => paper(0, `cs${beat(k.e, 2)}${seed}`, (c) => {
  const im = B.ray(8, ["#ff4d9d", "#ffc800", "#35c6ff", "#ff5a00"][seed % 4], ["#ff8ac0", "#ffe600", "#8ae0ff", "#ffb000"][seed % 4], 22, beat(k.e, 2) * 0.05, 620).image;
  c.drawImage(im, 0, 0, 1920, 1080);
}, 960, 540);
const all5 = (k, f) => five.forEach((h, i) => f(h, i));
shot(96, 0, (k) => {
  helmets(false);
  const gy = 0.05 * Math.sin(k.e * 0.39);
  fly(k, [...Array(2)].map((_, i) => ({ at: [(i ? 1 : -1) * 2.3, 2.1 + gy, -0.9], rot: [0, 0, (i ? -1 : 1) * 0.15], s: 1.9 })), mei.root, hand.root, ...five.map((h) => h.root));
  put(mei, [0, -0.1, 0], 0);
  dance(mei, k.e, [6, 0, 6, 1], sing(k));
  put(hand, [1.25, 0.1 + 0.2 * Math.abs(Math.sin(k.e * 0.39)), -0.4], -0.3, HS, 0, 0.2 * Math.sin(k.e * 0.39));
  hand.run(hold(k.e) / 6, { lx: -0.6 });
  all5(k, (h, i) => (put(h, [-1.9 + i * 0.3 - (i % 2) * 0.12, 0.1 + i * 0.36 + leadHop(k.p, i) * 0.2, -0.5 + i * 0.05], 0.2, 1.35), jig(h, k.e + i * 4, { mo: 0.8 })));
  look([0.3 - k.v * 0.6, 0.85, 3.4 - 0.2 * k.kick], [0, 0.9, 0], 48, 0.04, k.p);
  k.g.view(BS.s, cam, undefined, chorusSky(k, 0));
  punch(k);
  k.fx.fl = Math.exp(-k.u * 1.4);
  wave(k.c, k.p, "a1", 96, { y: 960, size: 230 });
});
shot(97, 0, (k) => {
  const sw = 1 - k.v;
  helmets(false);
  on(S.s, mei.root, hand.root, ...five.map((h) => h.root));
  S.lit(9);
  S.skyTo(1);
  roof(true);
  open(0);
  S.reg.visible = true;
  put(mei, [0, lerp(-3, 1.9, out(k.v * 2)), -7.5], 0, 10.5);
  mei.pose(sing(k, { armL: [0.3, 0.16, 0.14], armR: [-0.3, 0.16, 0.14], side: 0.07 * Math.sin(k.e * 0.39) }));
  put(hand, [-1.6, 4.07, 5], 0.2, HS * 2);
  hand.run(hold(k.e) / 4, { lx: 0.5, ly: 0.5 });
  all5(k, (h, i) => (put(h, [0.6 + i * 1.5, 4.07, 5], 0, 3.4), jig(h, k.e + i * 4, { mo: 0.8 })));
  look([0, 2.2, 20.5], [0, 7.2, 0], 56, 0.03 * Math.sin(k.e * 0.2), k.p);
  k.g.view(S.s, cam);
  punch(k);
  k.fx.dy += 0.01 * k.kick;
  wave(k.c, k.p, "a1", 96, { y: 980, size: 220 });
});
const FL = "#d62a80";
shot(98, 0, (k) => {
  const L = [mei, ...crew.slice(0, 4)];
  on(VS, ...L.map((m) => m.root), hand.root, ...shadow([-1.9, -0.95, 0, 0.95, 1.9].map((x) => [x, -Math.abs(x) * 0.4, 0.4]), "#c79a00"));
  L.forEach((m, i) => {
    const x = [0, -0.95, 0.95, -1.9, 1.9][i];
    put(m, [x, 0, -Math.abs(x) * 0.4], 0);
    dance(m, k.e, [0, 1, 4, 5], sing(k));
  });
  const u = (k.e / 16) % 1;
  put(hand, [lerp(-3.2, 3.2, u), 0, 0.9], Math.PI / 2 - 0.5, HS * 0.9);
  hand.run(hold(k.e) / 4, { lx: -0.4 });
  look([-0.8 + k.v * 1.6, 1.0, 4.0], [0, 0.72, 0], 46, 0.03, k.p);
  k.g.view(VS, cam, undefined, chorusSky(k, 1));
  punch(k);
  tags(k.c, k.p, "a2", 98, { y: 250 });
});
shot(99, 0, (k) => {
  rice(k, 1536, mei.root, hand.root, ...five.map((h) => h.root), ...shadow([[0, 1.6, 0.4]], "#d6cfe8"));
  put(mei, [0, 0, 1.6], 0);
  dance(mei, k.e, [6, 2, 3, 6], sing(k));
  put(hand, [-1.5, 0, 0.9], 0.3, HS);
  hand.run(hold(k.e) / 4, { lx: 0.6, ly: 0.9 });
  all5(k, (h, i) => (put(h, [1.0 + (i % 3) * 0.55, 0, 1.2 - Math.floor(i / 3) * 0.7], -0.2, 1.6), jig(h, k.e + i * 4)));
  look([-0.4 + k.v * 0.8, 0.8, 5.2], [0, 1.15, 0], 50, -0.05, k.p);
  k.g.view(RF.s, cam, undefined, "#ffd400");
  punch(k);
  k.fx.dy += 0.012 * k.kick;
  if (k.p >= 1596) (k.fx.grid = k.p >= 1598 ? [4, 4] : [2, 2]), (k.fx.hue = 0.8), (k.fx.over = 0);
  tags(k.c, k.p, "a2", 98, { y: 250 });
});
shot(100, 0, (k) => {
  tunnel(k, mei.root, hand.root, ...five.map((h) => h.root));
  put(mei, [0, -0.95, 0.6], 0, 1.05, 0.35, 0.14 * Math.sin(k.e * 0.39));
  dance(mei, k.e, [6, 3], sing(k));
  put(hand, [1.35, -0.75, 0], -0.3, HS, 0.2, 0.2 * Math.sin(k.e * 0.3));
  hand.run(hold(k.e) / 5, { lx: -0.6 });
  all5(k, (h, i) => (put(h, [-1.7 + (i % 2) * 0.5, 1.0 - i * 0.48, -0.4], 0.2, 1.5, 0, 0.2 * Math.sin(k.e * 0.39 + i)), jig(h, k.e + i * 3, { mo: 0.8 })));
  look([0, 0.1, 4.0], [0, 0, 0], 56, 0.25 * Math.sin((k.e - 1600) * 0.1), k.p);
  k.g.view(CT2.s, cam, undefined, PUR);
  punch(k);
  wave(k.c, k.p, "a3", 100, { y: 965, size: 210, f: F.reg, rot: 9 });
});
shot(101, 0, (k) => {
  aisle(k, 1, mei.root, hand.root, ...five.map((h) => h.root), ...crew.slice(0, 4).map((m) => m.root));
  put(mei, [0, 0, 1.2], 0);
  dance(mei, k.e, [4, 5, 0, 1], sing(k));
  crew.slice(0, 4).forEach((m, i) => (put(m, [[-0.9, 0.9, -0.45, 0.45][i], 0, [0.4, 0.4, -0.5, -0.5][i]], 0), dance(m, k.e, [4, 5, 0, 1], sing(k))));
  put(hand, [-1.25, 0, 1.7], 0.3, HS * 0.8);
  hand.stand({ bob: 0.1 * Math.abs(Math.sin(k.e * 0.785)), lx: 0.6 });
  all5(k, (h, i) => (put(h, [0.75 + (i % 2) * 0.45, 0, 2.2 - i * 0.24], -0.3, 1.0), jig(h, k.e + i * 4)));
  look([0.4 - k.v * 0.8, 1.35, 4.5], [0, 0.8, 0], 52, 0.04, k.p);
  k.g.view(EN.s, cam, undefined, HOT);
  punch(k);
  wave(k.c, k.p, "a3", 100, { y: 965, size: 210, f: F.reg, rot: 9 });
});
const paperRain = (k, n = 60) => {
  const c = k.c;
  for (let i = 0; i < n; i++) {
    const t = (rnd(i, 1) + k.e * 0.018 * (0.7 + rnd(i, 2))) % 1, x = rnd(i, 3) * 2100 - 90 + Math.sin(k.e * 0.12 + i) * 60, y = -120 + t * 1320, f = Math.cos(k.e * 0.35 + i * 2);
    c.save();
    c.translate(x, y);
    c.rotate(Math.sin(k.e * 0.1 + i) * 0.7);
    c.scale(1, 0.25 + 0.75 * Math.abs(f));
    c.fillStyle = K.ink;
    c.fillRect(-27, -45, 54, 90);
    c.fillStyle = f > 0 ? "#fff" : STRIPE[i % 5];
    c.fillRect(-22, -40, 44, 80);
    if (f > 0) {
      c.fillStyle = "#15102b";
      for (let q = 0; q < 4; q++) c.fillRect(-15, -28 + q * 14, 30 - (q % 2) * 10, 4);
    }
    c.restore();
  }
};
shot(102, 0, (k) => {
  const L = [mei, ...crew];
  on(VS, ...L.map((m) => m.root), hand.root, ...five.map((h) => h.root), ...shadow([-3, -2, -1, 0, 1, 2, 3].map((x) => [x * 0.85, -Math.abs(x) * 0.12, 0.4]), "#1c9fd0"));
  L.forEach((m, i) => {
    const x = [0, -1, 1, -2, 2, -3, 3][i], b = beat(k.e) % 4;
    put(m, [x * 0.85, 0, -Math.abs(x) * 0.12], 0);
    if (b === 3) bow(m, out(((k.e / 4) % 1) * 2), { mouth: mouth(k.p) });
    else dance(m, k.e, [0, 1, 6, 2], sing(k));
  });
  put(hand, [0, 1.65 + 0.1 * Math.abs(Math.sin(k.e * 0.785)), -0.2], 0, HS * 0.9);
  hand.stand({ bob: 0.05, lx: Math.sin(k.e * 0.5) });
  all5(k, (h, i) => (put(h, [(i - 2) * 0.75, 0, 0.95], 0, 1.15), jig(h, k.e + i * 4)));
  look([1.2 - k.v * 2.4, 1.3, 5.2 - 0.2 * k.kick], [0, 1.0, 0], 46, 0, k.p);
  k.g.view(VS, cam, undefined, chorusSky(k, 2));
  punch(k);
  paperRain(k);
  column(k.c, k.p, "a4", 102, { size: 165, now: "#ffe600", f: F.dela });
});
shot(103, 0, (k) => {
  on(VS, mei.root, hand.root, ...five.map((h) => h.root), ...shadow([[0.5, 0, 0.42], [-0.55, 0.25, 0.4]], "#c23a00"));
  const g = k.p >= 1654.5, t = clamp((k.p - 1656) / 8);
  put(mei, [0.5, 0, 0], -0.2);
  put(hand, [-0.55, 0, 0.25], 0.2, HS);
  if (g) {
    mei.pose({ eyes: "open", mouth: mouth(k.p) === "x" ? "smile" : "a", brow: 0.2, armR: [-0.36, 0.0, 0.16], hintR: [-0.2, -1, 0], armL: [0.12, -0.3, 0.08], lean: 0.08, yaw: -0.25 });
    hand.stand({ lx: 0.9, ly: 0.5, bob: 0.1 * (1 - t) });
  } else dance(mei, k.e, [6, 3], sing(k)), hand.run(hold(k.e) / 4, { lx: 0.5 });
  all5(k, (h, i) => (put(h, [(i - 2) * 0.75, 0, -0.9], 0, 1.4), jig(h, k.e + i * 4)));
  look([-0.2 * t, 1.0, lerp(4.2, 3.0, g ? out(t) : 0)], [0, 0.85, 0], 46, -0.12 * out(t), k.e);
  k.g.view(VS, cam, undefined, chorusSky(k, 3));
  punch(k);
  paperRain(k);
  if (!g) column(k.c, k.p, "a4", 102, { size: 165, now: "#ffe600", f: F.dela });
  if (g) text(k.c, "お客様！", 960, 920, 330 * pop((k.p - 1654.5) / 4), { f: F.reg, c: "#ffe600", r: -0.04, st: [[K.ink, 0.12, 0.02, 0.04], [K.ink, 0.12]] });
});

const calm = (k, ...o) => {
  helmets(false);
  on(S.s, ...o);
  S.lit(9);
  S.skyTo(1);
  roof(true);
  open(0);
  S.reg.visible = true;
  mood({ sun: [0.5, 0.6, 0.7], amb: "#fff4e2", shade: "#c8b4ec" });
};
shot(104, 0, (k) => {
  calm(k, mei.root, hand.root, ...five.map((h) => h.root));
  S.reg.visible = false;
  put(mei, [-5.62, 0.12, -0.5], Math.PI / 2);
  mei.pose({ eyes: "blink", mouth: "x", pitch: 0.15 * Math.max(0, Math.sin(k.u * 0.6)), armL: [0.12, -0.2, 0.24], armR: [-0.12, -0.2, 0.24] });
  put(hand, [-3.95, 0, -0.5], -Math.PI / 2, HS);
  hand.stand({ bob: 0.05 * Math.sin(k.u * 0.8), lx: 0, ly: 0.1 });
  five.forEach((h, i) => (put(h, [CX - 0.24 + i * 0.12, CT, [-1.16, -0.92, 0.02, 0.24, 0.48][i]], Math.PI / 2 - 0.4, 0.95), h.pose({ legs: 0, lx: Math.sin(hold(k.e / 4) + i), sq: 1 - 0.12 * Math.exp(-k.u * 0.6) })));
  look([-4.77, 1.42, 2.5 - k.v * 0.1], [-4.77, 1.14, -0.5], 40, 0, k.p, 0.6);
  k.g.view(S.s, cam);
  k.fx.fl = Math.exp(-k.u * 0.8);
  if (k.u > 6) k.c.globalAlpha = 1, text(k.c, "AM 6:32", 110, 980, 92, { f: F.dot, a: "left", c: "#fff", st: [[K.ink, 0.08]] });
});
shot(105, 0, (k) => {
  calm(k, mei.root, ...five.map((h) => h.root));
  put(mei, [-5.62, 0.12, -0.3], Math.PI / 2 - 0.05);
  const z = k.p >= 1696;
  mei.pose({ eyes: hold(k.e) % 17 === 13 ? "blink" : z ? "smile" : "open", mouth: mouth(k.p), roll: 0.06 * Math.sin(k.p * 0.25), armL: [0.02, -0.12, 0.3], armR: [-0.12, -0.2, 0.24] });
  five.forEach((h, i) => (put(h, [CX + 0.05, CT, [-1.3, -1.06, -0.86, 0.1, 0.34][i]], Math.PI / 2, 0.95), h.pose({ legs: 0, hop: Math.max(0, Math.sin(k.p * 0.785 - i)) * 0.03, lx: 0, ly: 0.2 })));
  S.reg.userData.show(z ? "お会計" : "合計 5点", z ? "¥0" : "¥711");
  look([-3.75, 1.42, -0.55 - k.v * 0.1], [-5.62, 1.25, -0.62], 44, 0, k.p, 0.6);
  k.g.view(S.s, cam);
  receipt(k.c, 1560, 40, 0.92, clamp((k.p - 1682) / 22), { r: 0.02 });
  const s = k.p < 1689 ? "合計、" : k.p < 1696 ? "五点で、" : "ゼロ円です";
  if (k.p < 1712) text(k.c, s, 640, 975, 120, { f: F.reg, c: "#fff", st: [[K.ink, 0.11]] });
});
shot(106, 14, (k) => {
  calm(k);
  const u = k.p - 1710;
  S.reg.userData.show("ありがとうございました", "¥0");
  look([-3.95 + u * 0.01, 1.52, 0.75], [-4.95, 1.38, 0.6], 30, 0, k.p);
  k.g.view(S.s, cam);
  k.fx.zoom = 0.1 * Math.exp(-u * 0.8);
  star(k.c, 470, 760, 280, "0円", { u: u, r: -0.12, size: 0.8 });
});
const dawn = (k) => {
  calm(k, mei.root, hand.root, ...five.map((h) => h.root), ...shadow([[4.6, 9.4, 0.4, 0.02]], "#5a5a8a"));
  mood({ sun: [-0.4, 0.5, 0.8], amb: "#fff0dc", shade: "#b89ae0" });
  open(0.95);
  S.lit(clamp(count("chime", 1700, k.p + 0.05), 0, 9));
  const u = k.p - 1724, t = hold(clamp((u - 3) / 7) - clamp((u - 16) / 6), 12);
  put(mei, [4.6, 0, 9.4], -0.25);
  if (u < 24) bow(mei, Math.max(0, t), { mouth: mouth(k.p), eyes: t > 0.3 ? "blink" : "smile" });
  else mei.pose({ eyes: "smile", mouth: "smile", armR: [-0.12 - 0.1 * Math.sin(hold(k.p) * 0.8), 0.33, 0.1], hintR: [-1, 0, 0], armL: [0.12, -0.32, 0.08] });
  const w = u * 0.07;
  put(hand, [1.6 - w, -0.03, 12.2 + w * 0.35], -Math.PI / 2 + 0.75, HS);
  hand.run(hold(k.p) / 8, { lx: 0.3 });
  five.forEach((h, i) => (put(h, [2.3 - w + i * 0.42, -0.03, 11.95 + w * 0.35 - (i % 2) * 0.3], -Math.PI / 2 + 0.5, 1.4), h.pose({ ph: k.p / 8 + i * 0.2, amp: 1.5, hop: Math.abs(Math.sin(k.p * 0.39 + i)) * 0.06, arms: 0.4 })));
};
shot(107, 10, (k) => {
  dawn(k);
  const z = io(k.v);
  look([lerp(2.6, 1.0, z), 1.25, lerp(15.2, 19.4, z)], [lerp(2.6, 0.8, z), lerp(1.2, 2.5, z), 8], 46, 0, k.p, 0.6);
  k.g.view(S.s, cam);
  k.fx.fl = Math.exp(-k.u * 1.2) * 0.5;
  if (k.p >= 1724 && k.p < 1741) text(k.c, "ありがとうございましたあ", 960, 980, 110, { f: F.reg, c: "#fff", st: [[K.ink, 0.11]] });
});
shot(109, 6, (k) => {
  const c = k.c;
  on(VS, hand.root, ...five.map((h) => h.root));
  helmets(false);
  const w = (k.p - 1750) * 0.075;
  put(hand, [1.8 - w * 0.4, -1.1, 0], -Math.PI / 2 + 0.8, HS * 0.52);
  hand.run(hold(k.p) / 8, { lx: 0.2 });
  five.forEach((h, i) => (put(h, [2.2 - w * 0.4 + i * 0.25, -1.06, -0.05 - (i % 2) * 0.12], -Math.PI / 2 + 0.55, 0.95), h.pose({ ph: k.p / 8 + i * 0.2, amp: 1.5, hop: Math.abs(Math.sin(k.p * 0.39 + i)) * 0.04, arms: 0.4 })));
  look([0, 0, 5], [0, 0, 0], 32, 0, 0);
  k.g.view(VS, cam, undefined, "#ffe600");
  handShape(c, 285, 245, 130);
  text(c, "five finger discount", 480, 205, 118, { a: "left", c: K.ink, w: 1300 });
  text(c, "五本指割引   185 BPM", 484, 318, 56, { f: F.mur, a: "left", c: K.ink });
  HERO.forEach((h, i) => {
    const y = 460 + i * 66;
    c.fillStyle = h.col;
    c.fillRect(170, y - 22, 44, 44);
    c.strokeStyle = K.ink;
    c.lineWidth = 5;
    c.strokeRect(170, y - 22, 44, 44);
    text(c, h.name, 240, y, 44, { f: F.dot, a: "left", c: K.ink });
    text(c, `¥${h.yen}`, 930, y, 44, { f: F.dot, a: "right", c: K.ink });
  });
  c.fillStyle = K.ink;
  c.fillRect(170, 790, 760, 5);
  text(c, "合計", 170, 842, 60, { f: F.dot, a: "left", c: K.ink });
  text(c, "¥0", 930, 842, 60, { f: F.dot, a: "right", c: K.ink });
  text(c, 'Voice: HTS Voice "Mei" © 2009-2013 Nagoya Institute of Technology (CC BY 3.0)', 170, 905, 25, { f: F.mur, a: "left", c: K.ink });
  const b = k.p >= 1760;
  if (b) {
    const q = Math.exp(-(k.p - 1760) * 0.5);
    k.fx.fl = q * 0.35;
    k.fx.flash = "#ff2030";
  }
  c.save();
  c.translate(1540, 480);
  c.rotate(0.03);
  c.scale(0.86, 0.86);
  c.fillStyle = "#fff";
  c.fillRect(-250, -150, 500, 330);
  c.strokeStyle = K.ink;
  c.lineWidth = 8;
  c.strokeRect(-250, -150, 500, 330);
  bars(c, -205, -115, 410, 200, 711);
  text(c, "4 971115 517413", 0, 130, 46, { f: F.dot, c: K.ink });
  c.restore();
  if (b) star(c, 1745, 375, 115, "¥0", { u: k.p - 1760, r: 0.15, size: 0.8 });
});
