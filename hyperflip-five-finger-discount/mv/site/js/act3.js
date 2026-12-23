import { shot, each } from "./table.js";
import { T, on, put, look, mood, shadow, cam, mei, hand, five, crew, tanks, hold, beat, stride, dance, jig, paper, proj } from "./rig.js";
import { D, clamp, lerp, out, inn, io, back, pop, rnd, srnd, TAU, last, hit, count, mouth, level } from "./core.js";
import { K, F, STRIPE, HERO, text, down, burst, disc, fill, line, rr, say, dots, pricecard, star, chant, chantNow, wipe, speed, handShape } from "./type.js";
import { S, HS, CX, CT, tips, carry, open, roof } from "./act1.js";
import { VS, punch, smile } from "./act2.js";
import { space, bus, choir, bowl } from "./sets1.js";
import * as B from "./bg.js";

export const SP = space(), BUS = bus(), CH = choir();
const helm = bowl(0.45), helm2 = bowl(0.44);
mei.head.add(helm);
hand.palm.add(helm2);
helm2.position.set(0, 0.1, 0);
export const helmets = (v) => (helm.visible = helm2.visible = v);
helmets(false);

export const cosmos = (k, q, e, ...o) => {
  on(SP.s, ...o);
  helmets(true);
  mood({ sun: [0.8, 0.5, 0.5], shade: "#7a78d8" });
  spray(-1, [0, 0, 0]);
  SP.ring.rotation.y = q * 0.02;
  SP.pl.rotation.y = q * 0.01;
  SP.near.userData.move((i) => {
    const t = (rnd(i, 1) * 30 + q * 0.35) % 30, a = rnd(i, 2) * TAU, r = 1.7 + rnd(i, 3) * 5;
    return { at: [Math.cos(a) * r, Math.sin(a) * r * 0.7 + 0.6, -22 + t], rot: [q * 0.1 * srnd(i, 4) * 3, q * 0.1 * srnd(i, 5) * 3, i], s: 1.6 + rnd(i, 6) };
  });
};
const spray = (t, at, r = 5) => {
  const k = out(t / 14);
  let i = 0;
  const m = SP.chips;
  for (; i < m.count; i++) {
    const a = rnd(i, 1) * TAU, b = srnd(i, 2), d = r * k * (0.3 + rnd(i, 3)), c = Math.sqrt(1 - b * b);
    m.setMatrixAt(i, M.compose(P.set(at[0] + Math.cos(a) * c * d, at[1] + b * d * 0.8, at[2] + Math.sin(a) * c * d + d * 0.3), Q.setFromEuler(E.set(t * srnd(i, 4) * 0.7 + i, t * srnd(i, 5) * 0.7, i)), G.setScalar(t < 0 ? 0.001 : 1.7)));
  }
  m.instanceMatrix.needsUpdate = true;
};
const M = new T.Matrix4(), P = new T.Vector3(), Q = new T.Quaternion(), E = new T.Euler(), G = new T.Vector3();
const swim = (c, e, o = {}) => {
  const s = Math.sin(e * 0.5), n = Math.cos(e * 0.5);
  c.pose({ eyes: "wide", mouth: "o", lean: 0.2, armL: [0.24, 0.12 + s * 0.2, 0.14], armR: [-0.24, 0.12 - s * 0.2, 0.14], footL: [0.16, 0.12 + n * 0.08, -0.16], footR: [-0.14, 0.2 - n * 0.08, -0.05], ...o });
};
const tele = (k) => {
  const c = k.c;
  ["高度 174 km", "しお味 100%", `破片 ${Math.floor(1.5 ** Math.min(24, (k.p - 576) / 5))} 個`].forEach((s, i) => text(c, s, 70, 900 + i * 52, 44, { f: F.dot, a: "left", c: "#9fe8ff", st: [["#101a72", 0.2]] }));
};

each(36, [0, 8], (k, i) => {
  cosmos(k, k.q, k.e, five[1].root, hand.root);
  const t = k.q - 576;
  put(five[1], [0, 0.1 + t * 0.01, 0 - t * 0.04], 0, 5.2, t * 0.05, 0.2 - t * 0.06);
  five[1].pose({ legs: 1, amp: 2, ph: k.q / 6, arms: 1.2, sq: 1 + 0.12 * Math.exp(-t * 0.5), mo: 1, lx: Math.sin(hold(k.q)) });
  put(hand, [lerp(1.8, 0.4, k.v), 0.4, 2.0], -0.5 + k.q * 0.12, HS * 0.8, 0.3, k.q * 0.16);
  hand.run(hold(k.q) / 6, { lx: Math.sin(hold(k.q)) });
  hand.root.visible = !!i;
  spray(t, [0, 1.2, 0.2], 5.5);
  if (i) look([0.6, 0.9, 4.9], [0.6, 0.9, 0], 50, 0.2 - k.v * 0.1, k.p);
  else look([0.1, 0.9, 5.6 - 0.5 * k.v], [0, 0.95, 0], 50, -0.06, k.p);
  k.g.view(SP.s, cam);
  k.fx.fl = i ? 0 : Math.exp(-k.u * 1.2);
  k.fx.dx = 0.02 * Math.exp(-t * 0.35) * srnd(beat(k.p, 0.5), 2);
  k.fx.dy = 0.02 * Math.exp(-t * 0.35) * srnd(beat(k.p, 0.5), 3);
  tele(k);
});
each(37, [0, 4, 8, 12], (k, i) => {
  const o = i === 2 ? five.map((h) => h.root) : i === 1 || i === 3 ? [mei.root] : [];
  cosmos(k, k.q, k.e, ...o);
  spray(-1, [0, 0, 0]);
  if (i === 0) look([6, 5 - k.v, -8], [0, -2, -26], 50, 0.25, k.p);
  if (i === 1 || i === 3) {
    put(mei, [0, 0.1, 0], i === 1 ? 0.4 : -0.5, 1, -0.3, (i === 1 ? 0.3 : -0.35) + k.u * 0.05);
    swim(mei, k.q);
    look(i === 1 ? [0.2, 1.0, 2.9] : [-0.6, 0.4, 1.9], [0, 0.8, 0], 48, -0.1, k.p);
  }
  if (i === 2) {
    five.forEach((h, n) => (put(h, [Math.cos(n * 1.256 + k.q * 0.06) * 1.0, 0.75 + Math.sin(n * 1.256 + k.q * 0.06) * 0.62, 0], 0.2, 1.7, 0, k.q * 0.12 * (n % 2 ? 1 : -1) + n), h.pose({ amp: 2, ph: k.q / 6 + n * 0.2, arms: Math.sin(hold(k.q) + n), mo: 0.8, lx: Math.sin(k.q + n) })));
    look([0, 0.95, 3.4], [0, 0.95, 0], 46, k.q * 0.03, k.p);
  }
  k.g.view(SP.s, cam);
  tele(k);
});
each(38, [0, 8], (k, i) => {
  cosmos(k, k.q, k.e, hand.root, ...(i ? [mei.root] : []));
  spray(-1, [0, 0, 0]);
  put(hand, [i ? 0.7 : 0, 0.1, 0], i ? 0.4 : -0.3, HS, 0.2, Math.sin(k.q * 0.2) * 0.5);
  hand.run(hold(k.q) / 5, { lx: i ? -0.8 : 0.4 });
  if (i) {
    put(mei, [-0.85, 0.1, 0], 0.9, 1, 0.3, -0.35);
    swim(mei, k.q, { eyes: "angry", mouth: "grr", armL: [0.12, 0.08, 0.36], armR: [-0.12, 0.1, 0.34] });
    look([0, 0.9, 3.4 - k.v * 0.3], [0, 0.8, 0], 48, 0.1, k.p);
  } else look([-0.5 + k.v * 0.5, 0.35, 2.3], [0, 1, 0], 58, -0.18, k.p);
  k.g.view(SP.s, cam);
  tele(k);
});
const rim = (o, a, s) => {
  const c = SP.pl.position, n = cam.position.clone().sub(c).normalize(), u = new T.Vector3(0, 1, 0).applyQuaternion(cam.quaternion).cross(n).normalize(), v = n.clone().cross(u);
  const y = u.clone().multiplyScalar(Math.cos(a)).addScaledVector(v, Math.sin(a)), t = y.clone().cross(n), z = t.multiplyScalar(0.86).addScaledVector(n, 0.5).normalize(), x = y.clone().cross(z).normalize();
  z.crossVectors(x, y);
  o.root.position.copy(c).addScaledVector(y, 5.95).addScaledVector(n, 3.6);
  o.root.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, z));
  o.root.scale.setScalar(s);
};
shot(39, 0, (k) => {
  cosmos(k, k.q, k.e, mei.root, hand.root);
  look([9.5, 1.2 - k.v, -17], [-1, 1.0, -26], 68, 0.35, k.p);
  cam.updateMatrixWorld();
  const a = 0.95 - (k.q - 624) * 0.05;
  rim(hand, a, 2.1);
  hand.run(hold(k.q) / 4, { lx: 0.2 });
  rim(mei, a + 0.42, 2.6);
  stride(mei, hold(k.q) / 4, { eyes: "angry", mouth: "grr", brow: 1, extra: "v", armL: [0.1, 0.1, 0.35], armR: [-0.1, 0.1, 0.35] });
  k.g.view(SP.s, cam);
  tele(k);
  if (k.p >= 636) (k.fx.grid = k.p >= 638 ? [4, 4] : [2, 2]), (k.fx.over = 0), (k.fx.split = 0.6);
});
each(40, [0, 8], (k, i) => {
  cosmos(k, k.e, k.e, five[1].root, five[0].root);
  const t = k.e - 640;
  put(five[1], [lerp(-0.35, -1.7, out(t / 12)), 0.35, 0], 0.4, 2.6, 0, t * 0.12);
  put(five[0], [lerp(0.35, 1.7, out(t / 12)), 0.35, 0], -0.4, 2.8, 0, -t * 0.14);
  five[1].pose({ amp: 2, ph: k.e / 4, arms: 1.2, mo: 1, sq: 1 - 0.3 * Math.exp(-t * 0.6) });
  five[0].pose({ amp: 2, ph: k.e / 4, arms: 1.2, mo: 1, sq: 1 - 0.3 * Math.exp(-t * 0.6) });
  spray(t, [0, 0.95, 0.2], 4);
  look([0, 0.9, i ? 4.6 : 3.8], [0, 0.85, 0], 48, 0.08, k.p);
  k.g.view(SP.s, cam);
  k.fx.dx = 0.02 * Math.exp(-t * 0.35) * srnd(beat(k.p, 0.5), 2);
  if (t < 3) burst(k.c, 960, 500, 620 * out(t / 2) + 60, 15, 0.45, 0.2), fill(k.c, "#fff"), burst(k.c, 960, 500, 430 * out(t / 2) + 30, 13, 0.5, 0.5), fill(k.c, "#ffe600");
  if (i) down(k.c, "連鎖衝突", 1660, 80, 230, { f: F.dela, c: "#ffe600", st: [[K.ink, 0.1]], h: 920 }), down(k.c, "しお味", 300, 180, 210, { f: F.reg, c: "#fff", st: [[K.ink, 0.1]] });
  tele(k);
});
each(41, [0, 8], (k, i) => {
  cosmos(k, k.e, k.e, mei.root, hand.root);
  spray(-1, [0, 0, 0]);
  const g = lerp(0.42, 0.1, io((k.e - 656) / 15));
  put(mei, [-0.95 - g, 0.1, 0], Math.PI / 2 - 0.35, 1, 0.42, 0);
  mei.pose({ eyes: "open", mouth: "x", armL: [-0.02, -0.17, 0.36], armR: [-0.1, -0.3, 0.05], lean: 0.05, pitch: -0.35, footL: [0.1, 0.1, -0.2], footR: [-0.1, 0.16, -0.32] });
  put(hand, [1.0 + g, 0.8, 0.1], 0, HS * 0.8, 0, -Math.PI / 2 - 0.12);
  hand.pose([[1.0, 0.2, 0.4], [0.05, 0, -0.1], [0.0, 0.7, 0.7], [-0.1, 0.9, 0.9], [-0.3, 1.0, 1.0]], { y: 0, lx: -0.2, ly: -0.8 });
  if (i) look([0.0, 1.02, 1.5 - k.v * 0.25], [0.02, 0.84, 0.1], 46, 0.04, k.p);
  else look([0, 0.95, 3.5 - k.v * 0.5], [0, 0.95, 0], 44, 0, k.p);
  k.g.view(SP.s, cam);
  tele(k);
});
shot(42, 0, (k) => {
  cosmos(k, k.e, k.e, mei.root, hand.root, ...five.map((h) => h.root));
  spray(k.e - 676, [0, 0.8, -2], 7);
  put(mei, [-1.3, 0.2, 0], 0.5, 1, 0, 0.5 - (k.e - 672) * 0.05);
  swim(mei, k.e);
  put(hand, [1.3, 0.2, -0.4], -0.4, HS, 0, -0.4 + (k.e - 672) * 0.05);
  hand.run(hold(k.e) / 5);
  five.forEach((h, n) => (put(h, [(n - 2) * 0.9, 1.9 - Math.abs(n - 2) * 0.3 + Math.sin(k.e * 0.1 + n) * 0.1, -1], 0, 1.6, 0, k.e * 0.1 + n), h.pose({ amp: 2, ph: k.e / 6, mo: 0.7 })));
  look([0, 0.9, 5.2 - k.v * 0.5], [0, 0.9, 0], 48, -k.v * 0.2, k.p);
  k.g.view(SP.s, cam);
  tele(k);
});
shot(43, 0, (k) => {
  const e = k.e;
  cosmos(k, e, e, mei.root, hand.root, ...five.map((h) => h.root));
  spray(e - 676, [0, 0.8, -2], 7);
  put(mei, [-1.3, 0.2, 0], 0.5, 1, 0, 0.5 - (e - 672) * 0.05);
  swim(mei, e, { eyes: k.p > 696 ? "blink" : "wide" });
  put(hand, [1.3, 0.2, -0.4], -0.4, HS, 0, -0.4 + (e - 672) * 0.05);
  hand.run(hold(e) / 5);
  five.forEach((h, n) => (put(h, [(n - 2) * 0.9, 1.9 - Math.abs(n - 2) * 0.3 + Math.sin(e * 0.1 + n) * 0.1, -1], 0, 1.6, 0, e * 0.1 + n), h.pose({ amp: 2, ph: e / 6, mo: 0.7 })));
  const z = clamp((k.p - 696) / 8);
  look([0, 0.9, 4.7 + z * 5], [0, 0.9, 0], 48, -0.2 - (e - 688) * 0.05, e);
  k.g.view(SP.s, cam);
  k.fx.fl = inn(z) * 0.9;
  k.fx.flash = "#0b2a48";
  tele(k);
});

const riders = [[0, 2.65], [1, 1.47], [2, 0.29], [3, -0.89], [4, -2.07]];
const NIGHT = "#0c4a5a";
let WET = [];
const ride = (k, o = [], c, r) => {
  WET = [c, r];
  on(BUS.s, ...five.map((h) => h.root), hand.root, mei.root, ...o);
  helmets(false);
  mood({ amb: "#e2f2ff", shade: "#6f8ad0", fog: NIGHT, at: [40, 130] });
  BUS.drive(k.e);
  const y = 2.68 + BUS.g.position.y, n = beat(k.e, 1);
  five.forEach((h, i) => {
    put(h, [[1.64, 0.46, -0.72, -1.66, -1.98][i], y - 0.02, [0.7, 0.7, 0.7, 0.86, 0.42][i]], 0.55 + 0.3 * Math.sin(n * 0.3 + i), 2.2);
    h.pose({ legs: 0, rz: 0.1 * Math.sin((k.e / 8) * Math.PI + i * 0.5), hop: 0.02 * Math.abs(Math.sin((k.e * Math.PI) / 8)), lx: Math.sin(n * 0.35 + i), ly: 0.2, mo: chantNow(k.p) ? 0.7 : 0 });
  });
  put(hand, [2.98, y - 0.5, 0.62], 0.4, 1.1);
  hand.stand({ lx: Math.sin(n * 0.4) * 0.7, bob: 0.03 });
  put(mei, [-3.05, y - 0.32, 0.66], 0.6, 0.92);
  mei.pose({ eyes: "angry", mouth: chantNow(k.p) ? mouth(k.p) : "x", brow: 0.6, armL: [0.1, -0.05, 0.3], armR: [-0.1, -0.05, 0.3] });
};
const blindFor = (k) => {
  const n = chantNow(k.p);
  if (k.p >= 768 && n) BUS.blind(["いらっしゃいませ".slice(0, [1, 3, 5, 6, 7, 8][n.i])][0], 1);
  else BUS.blind("N29 左手町ゆき");
};
const town = (k) => {
  BUS.wet(k.e, cam.position, ...WET);
  k.g.view(BUS.s, cam, undefined, NIGHT);
};
const swing = (k) => {
  k.fx.zoom += 0.02 * k.kick;
};
shot(44, 0, (k) => {
  ride(k, [], [0, 2.2, 5], 11);
  blindFor(k);
  look([0.6 - k.v * 1.6, 1.7, 10.4], [0.2 - k.v * 0.8, 2.1, 0], 38, 0, k.p);
  town(k);
  swing(k);
  k.fx.fl = Math.exp(-k.u * 0.9) * 0.9;
  k.fx.flash = "#0b2a48";
}, NIGHT);
each(45, [0, 8], (k, i) => {
  ride(k, [], i ? [4, 3, 3] : [6, 2, 2], 7);
  blindFor(k);
  if (i) look([4.4 - k.v * 0.6, 3.05, 4.0], [2.2 - k.v * 0.8, 3.0, 0.6], 46, -0.05, k.p);
  else look([8.6, 0.75, 3.6 - k.v * 0.5], [3.4, 2.2, 0], 52, -0.09, k.p);
  town(k);
  swing(k);
}, NIGHT);
each(46, [0, 6, 12], (k, i) => {
  ride(k, [], [0, 3, 3], 7);
  blindFor(k);
  const h = five[[1, 2, 4][i]], x = h.root.position.x;
  look([x + 0.3 - k.v * 0.2, 3.1, 2.9], [x, 3.02, 0.6], 42, [0.05, -0.05, 0.04][i], k.p);
  town(k);
  swing(k);
}, NIGHT);
each(47, [0, 8], (k, i) => {
  ride(k, [], i ? [-3, 3, 3] : [0, 2, 4], 8);
  blindFor(k);
  if (i) look([-2.2, 3.15, 2.7 - k.v * 0.3], [-3.05, 3.1, 0.6], 46, 0.06, k.p);
  else look([-6.8 + k.v, 0.4, 5.6], [0.6, 2.2, 0], 50, 0.07, k.p);
  town(k);
  swing(k);
  if (k.p >= 766) (k.fx.split = 0.8), (k.fx.dx = srnd(beat(k.p, 0.5), 1) * 0.02);
}, NIGHT);
each(48, [0, 8], (k, i) => {
  ride(k, [], [2, 2.4, 3], 5);
  blindFor(k);
  look([1.6 + (i ? 0.5 : -0.3), 1.85, 4.2 - k.v * 0.3 - (i ? 0.6 : 0)], [1.6, 2.24, 1.2], 44, i ? 0.08 : -0.06, k.p);
  town(k);
  swing(k);
}, NIGHT);
each(49, [0, 6, 11], (k, i) => {
  ride(k, [], [0, 3, 3], 8);
  blindFor(k);
  if (i === 0) look([5.6, 3.3, 3.4], [0, 2.9, 0.4], 48, 0.05, k.p);
  if (i === 1) look([3.7, 3.0, 2.7], [2.95, 3.05, 0.6], 46, -0.08, k.p);
  if (i === 2) look([9.2, 1.4, 1.5], [4.2, 2.1, 0], 44, 0.04, k.p);
  town(k);
  swing(k);
}, NIGHT);
shot(50, 0, (k) => {
  ride(k, [], [0, 2.6, 5], 12);
  blindFor(k);
  look([-1.5 + k.v * 3, 4.8, 9.4], [0, 2.2, 0], 40, 0.03, k.p);
  town(k);
  swing(k);
  chant(k.c, k.p, { y: 930, size: 200, cols: ["#ffb300"], f: F.dot });
}, NIGHT);
shot(51, 0, (k) => {
  ride(k, [], [2, 2.4, 3], 5);
  blindFor(k);
  look([1.6, 2.1, 4.0 - k.v * 0.8], [1.6, 2.24, 1.2], 42, -0.05 + k.v * 0.05, k.p);
  town(k);
  swing(k);
}, NIGHT);
shot(51, 12, (k) => {
  const c = k.c;
  rr(c, 610, 230, 700, 620, 70);
  fill(c, "#3a3f4e");
  line(c, "#5a6074", 12);
  rr(c, 690, 300, 540, 300, 36);
  fill(c, "#ff4d9d");
  text(c, "とまります", 960, 450, 104, { f: F.mur, c: "#fff" });
  disc(c, 960, 725, 78);
  fill(c, "#e8122b");
  line(c, "#7a0a1a", 12);
}, "#07060f");

const dusk = () => mood({ amb: "#c9c2f2", shade: "#8a86d6" });
const quiet = (k, ...o) => {
  on(S.s, ...o);
  helmets(false);
  open(0);
  roof(true);
  S.skyTo(0);
  S.lit(9);
  S.reg.visible = false;
  dusk();
};
const line5 = (lx = 0) => five.forEach((h, i) => (put(h, [CX - 0.24 + i * 0.12, CT, [-1.16, -0.92, 0.02, 0.24, 0.48][i]], Math.PI / 2 - 0.4, 0.95), h.pose({ legs: 0, lx, ly: -0.2 })));
shot(52, 0, (k) => {
  quiet(k, mei.root, hand.root, ...five.map((h) => h.root));
  put(mei, [-5.62, 0.12, -0.5], Math.PI / 2);
  mei.pose({ eyes: hold(k.e) % 13 === 11 ? "blink" : "open", mouth: "x", y: 0.5 + 0.006 * Math.sin(k.e * 0.3), armL: [0.12, -0.2, 0.24], armR: [-0.12, -0.2, 0.24] });
  put(hand, [-3.95, 0, -0.5], -Math.PI / 2, HS);
  hand.stand({ bob: 0.02, lx: 0, ly: 0.1 });
  line5();
  look([-4.77, 1.42, 2.5 - k.v * 0.15], [-4.77, 1.14, -0.5], 40, 0, k.p, 0.6);
  k.g.view(S.s, cam);
});
shot(52, 8, (k) => {
  quiet(k, mei.root, ...five.map((h) => h.root));
  put(mei, [-5.62, 0.12, -0.5], Math.PI / 2 - 0.1);
  mei.pose({ eyes: hold(k.e) % 21 === 17 ? "blink" : "open", mouth: mouth(k.p), roll: -0.09, brow: -0.35, armL: [0.1, -0.2, 0.24], armR: [-0.02, -0.04, 0.24], hintR: [-1, -0.5, 0] });
  line5(0.6);
  look([-4.02, 1.42, -0.32], [-5.62, 1.28, -0.46], 42 - k.v * 4, 0.02, k.p, 0.6);
  k.g.view(S.s, cam);
  const s = k.p < 844 ? "あの、" : k.p < 852 ? "お会計、" : "まだですよね";
  text(k.c, s, 960, 975, 96, { f: F.reg, c: "#fff", st: [[K.ink, 0.11]] });
});
shot(54, 4, (k) => {
  quiet(k, hand.root, ...five.map((h) => h.root));
  line5(-0.6);
  put(hand, [-3.95, 0, -0.5], -Math.PI / 2, HS);
  const n = Math.floor(k.u / 3);
  hand.stand({ bob: 0.02, lx: [-0.9, 0.9, -0.9, 0.2][n % 4], ly: [0, 0, 0.6, -0.5][n % 4] });
  look([-5.3, 1.25, -0.42], [-3.95, 1.05, -0.5], 48 - k.v * 5, 0.03, k.p, 0.6);
  k.g.view(S.s, cam);
  const c = k.c;
  for (const [x, y, s, t0] of [[640, 300, 1, 1], [1330, 250, 0.8, 4], [1250, 560, 1.1, 7]]) {
    const t = k.u - t0;
    if (t < 0) continue;
    const yy = y + t * t * 1.2;
    c.beginPath();
    c.moveTo(x, yy - 80 * s);
    c.quadraticCurveTo(x + 60 * s, yy + 20 * s, x, yy + 44 * s);
    c.quadraticCurveTo(x - 60 * s, yy + 20 * s, x, yy - 80 * s);
    fill(c, "#8fe0ff");
    line(c, K.ink, 10);
  }
});
shot(55, 0, (k) => {
  quiet(k, five[4].root);
  put(five[4], [CX + 0.02, CT, 0.1], Math.PI / 2 - 0.35, 1.2);
  const t = k.v, sh = inn(t);
  five[4].pose({ legs: 0, rz: srnd(hold(k.p, 2), 1) * 0.1 * sh, sq: 1 + 0.08 * sh, lx: 0, ly: 0.4, mo: sh * 0.9 });
  look([-4.05 - t * 0.28, 1.22, 0.42 - t * 0.1], [CX, 1.2, 0.1], 40, 0.12 * t, k.p);
  mood({ amb: `rgb(${Math.round(201 + 54 * t)},${Math.round(194 - 120 * t)},${Math.round(242 - 170 * t)})`, shade: "#8a86d6" });
  k.g.view(S.s, cam);
  k.fx.split = 0.5 * sh;
  k.fx.dx = srnd(hold(k.p, 2), 5) * 0.012 * sh;
  k.fx.fl = inn((k.p - 890) / 6) * 0.9;
  k.fx.flash = "#ff5a00";
});

const RED = "#2a0410";
const nave = (k, ...o) => {
  on(CH.s, ...o);
  helmets(false);
  mood({ sun: [0, 0.6, 0.8], shade: "#a03060", amb: "#fff1e6", fog: RED, at: [18, 60] });
  CH.sing(k.e, clamp(Math.max(level("voice", k.p), level("synth", k.p)) * 1.15), 1 + 0.25 * k.kick, 1);
};
const pray = (k) => {
  k.fx.zoom += 0.035 * k.kick + 0.015 * k.snare;
  k.fx.fl = Math.max(k.fx.fl, Math.exp(-k.u * 1.1) * (k.bar === 56 ? 0.9 : 0));
  k.fx.flash = "#ff5a00";
};
const conduct = (k, at, ry) => {
  const b = beat(k.e, 2) % 4, u = ease2((k.e / 2) % 1), P4 = [[0.18, -0.2, 0.24], [-0.05, -0.05, 0.3], [0.32, -0.02, 0.2], [0.16, 0.26, 0.2]], a = P4[(b + 3) % 4], z = P4[b], v = a.map((x, i) => lerp(x, z[i], u));
  put(mei, at, ry);
  mei.pose({ eyes: "blink", mouth: "o", armL: v, armR: [-v[0], v[1], v[2]], lean: 0.05, pitch: -0.1, side: 0.06 * Math.sin(k.e * 0.39) });
};
const ease2 = (u) => out(clamp(u * 1.6));
shot(56, 0, (k) => {
  nave(k, mei.root, hand.root);
  conduct(k, [0, 0.0, 2.3], Math.PI);
  put(hand, [2.4, 0, 2.4], Math.PI + 0.6, HS);
  hand.stand({ bob: 0.04 });
  look([0, 1.3 + k.v * 0.3, 9.2 - k.v * 1.2], [0, 3.1, -3], 52, 0, k.p);
  k.g.view(CH.s, cam, undefined, RED);
  pray(k);
}, RED);
shot(57, 0, (k) => {
  nave(k);
  look([-2.6 + k.v * 4.2, 1.25, 1.7], [-1.9 + k.v * 4.2, 1.15, -1.4], 48, 0.03, k.p);
  k.g.view(CH.s, cam, undefined, RED);
  pray(k);
}, RED);
shot(58, 0, (k) => {
  nave(k);
  look([0.8 - k.v * 0.4, 0.35, 3.6], [0, 4.0, -4], 64, -0.08 + k.v * 0.08, k.p);
  k.g.view(CH.s, cam, undefined, RED);
  pray(k);
}, RED);
shot(59, 0, (k) => {
  nave(k, mei.root);
  conduct(k, [0, 0.1, 1.9], 0);
  look([0.5 - k.v, 1.2, 4.3 - k.v * 0.4], [0, 1.25, 0], 46, 0.03, k.p);
  k.g.view(CH.s, cam, undefined, RED);
  pray(k);
  const c = k.c;
  c.save();
  c.translate(300, 330);
  c.rotate(-0.04);
  c.fillStyle = "#4a2a14";
  c.fillRect(-190, -210, 380, 420);
  c.strokeStyle = K.ink;
  c.lineWidth = 12;
  c.strokeRect(-190, -210, 380, 420);
  text(c, "讃油歌", 0, -120, 100, { f: F.reg, c: "#ffe9b8" });
  [["1", 0], ["1", 1], ["0", 2]].forEach(([s, i]) => ((c.fillStyle = "#fffdf5"), c.fillRect(-160 + i * 110, -30, 100, 160), text(c, s, -110 + i * 110, 52, 130, { c: K.kc })));
  c.restore();
}, RED);
shot(60, 0, (k) => {
  nave(k, ...tanks.map((h) => h.root), ...shadow([-2.2, -1.1, 0, 1.1, 2.2].map((x) => [x, 1.4, 0.5]), "#22030c"));
  tanks.forEach((h, i) => {
    put(h, [(i - 2) * 1.1, 0, 1.4], 0, 3);
    const w = Math.sin((k.e / 8) * Math.PI + i * 0.4);
    h.pose({ rz: 0.12 * w, hop: 0.02 * Math.abs(w), arms: 1.3, mo: clamp(Math.max(level("voice", k.p), level("synth", k.p)) * 1.2), lx: 0, ly: 0.8 });
  });
  look([0, 0.9, 5.8 - k.v * 0.7], [0, 1.15, 0], 44, 0, k.p);
  k.g.view(CH.s, cam, undefined, RED);
  pray(k);
}, RED);
shot(61, 0, (k) => {
  nave(k);
  look([3.4 - k.v * 1.6, 5.2, 3.6], [0, 0.7, -1.6], 48, 0.14 - k.v * 0.1, k.p);
  k.g.view(CH.s, cam, undefined, RED);
  pray(k);
}, RED);
each(62, [0, 4, 8, 12], (k, i) => {
  nave(k);
  const s = CH.seat[[3, 9, 6, 11][i]];
  look([s[0] + [0.3, -0.35, 0, 0.25][i], s[1] + 0.35, s[2] + 1.35 - k.v * 0.1], [s[0], s[1] + 0.42, s[2]], 46, [0.1, -0.12, 0.05, -0.08][i], k.p);
  k.g.view(CH.s, cam, undefined, RED);
  pray(k);
}, RED);
shot(63, 0, (k) => {
  nave(k, hand.root);
  put(hand, [0, 2.4 + k.v * 2.4, -2.2], 0, HS * 1.3, 0, Math.PI);
  tips(hand, 1, [0, 0, 0, 0, 0], { ly: 0.8 });
  look([0, 2.2 + k.v * 2, 6.4 - k.v * 3.6], [0, 3.4 + k.v * 1.5, -4], 52, k.v * 0.12, k.p);
  k.g.view(CH.s, cam, undefined, RED);
  pray(k);
  k.fx.split = 0.6 * inn(k.v);
  k.fx.fl = inn((k.p - 1018) / 6);
  k.fx.flash = "#ff5a00";
}, RED);
