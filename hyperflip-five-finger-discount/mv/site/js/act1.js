import { shot, each } from "./table.js";
import { T, on, put, look, mood, shadow, cam, mei, hand, five, hold, beat, stride, bow, dance, jig, paper, E, proj } from "./rig.js";
import { D, clamp, lerp, out, inn, io, back, pop, rnd, srnd, TAU, last, hit, count, mouth, level, silent } from "./core.js";
import { K, F, STRIPE, HERO, text, down, burst, rays, disc, fill, line, rr, bars, handShape, say, dots, pricecard, star, receipt, wipe, speed, talking } from "./type.js";
import { buildStore } from "./store.js";

export const S = buildStore();
export const HS = 1.3;
export const CT = 0.99, CX = -4.9;
export const open = (t) => S.door.forEach((d, i) => (d.position.x = 4.78 + i * 1.6 + (i ? 1 : -1) * 1.35 * t));
export const roof = (v) => S.tops.forEach((x) => (x.visible = v));
export const tips = (h, sp = 1, fold = [0, 0, 0, 0, 0], o = {}) =>
  h.pose([[1.15, 0, -0.1], [0.34, 0, 0], [0.05, 0, 0], [-0.22, 0, 0], [-0.52, 0, 0]].map(([a, b, c], i) => [a * sp, b, lerp(c, -2.75, fold[i])]), { y: 0, ...o });
const V = new T.Vector3();
export const carry = (h, list, s = 1, o = () => ({})) => {
  h.root.updateMatrixWorld(true);
  list.forEach((x, i) => {
    h.fing[i].t.getWorldPosition(V);
    put(x, [V.x, V.y - 0.05 * s, V.z], h.root.rotation.y, s);
    x.pose({ legs: 1, arms: 1, ...o(i) });
  });
};
const store = (k, ...o) => {
  on(S.s, ...o);
  S.lit(9);
  S.skyTo(0);
  open(0);
  roof(true);
  S.reg.visible = true;
};
const go = (k, r, bg) => k.g.view(S.s, cam, r, bg);
const DARK = "#c4bca8";

shot(0, 0, (k) => {
  store(k, hand.root, ...shadow([[2.9, 12.4, 0.34, -0.03]], "#2b2e52"));
  S.lit(count("chime", 0, k.p + 0.05));
  put(hand, [2.9, -0.03, 12.4], Math.PI * (0.86 + 0.5 * io((k.u - 9) / 2)), HS);
  hand.stand({ bob: 0.06 * Math.sin(hold(k.e) * 0.8), lx: k.u > 9 ? 0.5 : -0.4, ly: 0.2 });
  look([lerp(-0.6, 1.2, k.v), 0.9, lerp(18.6, 16.2, out(k.v))], [0.9, 2.2, 6], 48, 0, k.p);
  go(k);
  text(k.c, "AM 3:05", 110, 940, 92, { f: F.dot, a: "left", c: "#fff" });
  text(k.c, "ファイブフィンガーマート 左手町店", 112, 1010, 40, { f: F.dot, a: "left", c: "#fff" });
});
shot(1, 0, (k) => {
  store(k, mei.root);
  S.reg.userData.show("いらっしゃいませ", "¥0");
  put(mei, [-5.75, 0.12, -0.5], Math.PI / 2 + 0.12);
  mei.pose({ eyes: hold(k.e) % 9 === 7 ? "blink" : "sleepy", mouth: mouth(k.p), roll: 0.1, pitch: 0.06, y: 0.5 + 0.008 * Math.sin(hold(k.e) * 0.7), armL: [0.2, -0.17, 0.26], armR: [-0.2, -0.17, 0.26] });
  look([-3.55, 1.5, -0.1 - k.v * 0.12], [-5.7, 1.32, -0.42], 38, -0.03, k.p);
  go(k);
  say(k.c, "いらっしゃいませえ", 1330, 830, 92, { u: k.u, tail: [-250, -190], r: -0.02 });
});
shot(1, 8, (k) => {
  store(k, hand.root, ...shadow([[5.55, 5.6 - k.v, 0.34]], DARK));
  open(back(clamp(k.u / 3)));
  put(hand, [5.55, 0, 6.5 - k.v * 1.7], Math.PI, HS);
  hand.run(hold(k.e) / 5, { lx: Math.sin(hold(k.e / 2) * 2) * 0.9 });
  look([5.2, 0.36, 3.5], [5.56, 1.02, 6], 64, 0.05, k.p);
  go(k);
});

const cams = [
  (k) => look([-3.95, 1.3, -0.12 - k.v * 0.1], [-4.98, 1.2, -0.5], 44, 0.03, k.p),
  (k) => look([-4.86, 2.35 - k.v * 0.12, -0.5], [-4.94, 1, -0.5], 40, 0.16 - k.v * 0.05, k.p),
  (k) => look([-4.05, 1.2, -1.75 + k.v * 0.1], [-5.05, 1.2, 0.1], 46, -0.05, k.p),
  (k) => look([-6.55, 1.86, 0.28], [-4.3, 1.0, -0.72], 42, 0.02, k.p),
  (k) => look([-4.18 + k.v * 0.05, 1.08, -0.05], [-4.95, 1.17, -0.58], 40, -0.07, k.p),
];
for (let n = 0; n < 5; n++)
  shot(2 + n, 0, (k) => {
    const h = five[n], rest = five.slice(0, n), next = five[n + 1];
    store(k, mei.root, h.root, hand.root, ...rest.map((x) => x.root), ...(next ? [next.root] : []));
    S.reg.userData.show(HERO[n].jp, `¥${HERO[n].yen}`);
    put(mei, [-5.62, 0.12, -0.62 + [0.46, 0, 0.1, 0, 0.42][n]], Math.PI / 2);
    const push = hold(io((k.u - 9) / 4), 8), wob = Math.exp(-k.u * 0.5) * Math.sin(k.u * 2.2);
    put(h, [CX + 0.05, CT, -0.5 + push * 0.42], Math.PI / 2 + wob * 0.2);
    h.pose({ legs: 0, rz: wob * 0.1, sq: 1 - 0.1 * Math.exp(-k.u), lx: Math.sin(hold(k.e / 3)) * 0.8 });
    rest.forEach((x, i) => (put(x, [CX + 0.08 + (i % 2) * 0.14, CT, 0.05 + (n - i) * 0.2], Math.PI / 2 + srnd(i, 3) * 0.3), x.pose({ legs: 0, lx: 0.8 })));
    if (next) put(next, [CX + 0.05, CT, -1.05 + push * 0.14], Math.PI / 2 - 0.2), next.pose({ legs: 0, lx: -0.8 });
    put(hand, [-3.75, 0, -0.62], -Math.PI / 2, HS);
    hand.stand({ lx: Math.sin(hold(k.e / 3) * 1.7) * 0.9, ly: -0.2, bob: 0.05 * Math.sin(hold(k.e)) });
    mei.pose({ eyes: hold(k.e) % 14 === 12 ? "blink" : "sleepy", mouth: mouth(k.p), pitch: 0.24, roll: 0.05, yaw: 0.1, lean: 0.16, armL: [0.0, -0.15, 0.32], armR: [-0.02 - push * 0.2, -0.17, 0.33] });
    cams[n](k);
    go(k);
    const c = k.c, f = Math.exp(-k.u * 0.9);
    k.fx.fl = f * 0.3;
    k.fx.flash = "#ff2030";
    c.fillStyle = "#06231af2";
    c.fillRect(0, 850, 1920, 230);
    for (let i = 0; i < 5; i++) (c.fillStyle = i <= n ? HERO[i].col : "#0f4030"), c.fillRect(i * 384, 836, 384, 14);
    text(c, HERO[n].jp, 90, 965, 118, { f: F.dot, a: "left", c: "#7dffb0", w: 1180 });
    if (k.u >= 1) text(c, `¥${HERO[n].yen}`, 1830, 965, 168, { f: F.dot, a: "right", c: "#7dffb0" });
    if (k.u >= 4) star(c, 1660, 230, 170, `${"一二三四五"[n]}点`, { u: k.u - 4, bg: HERO[n].col, col: n === 3 ? K.ink : "#fff", r: 0.12, size: 0.6 });
  });
shot(7, 0, (k) => {
  store(k, mei.root, ...five.map((x) => x.root));
  const n = count("beep", 7 * 16, k.p);
  S.reg.userData.show("合計 5点", `¥${n ? [98, 203, 311, 422, 508, 633, 711][n - 1] : 0}`);
  put(mei, [-5.66, 0.12, 0.1], Math.PI / 2 + 0.1);
  mei.pose({ eyes: k.u > 5 ? "blink" : "sleepy", mouth: "x", pitch: 0.2 + 0.18 * io((k.u - 3) / 5), roll: 0.12, armL: [0.0, -0.15, 0.32], armR: [-0.1, -0.17, 0.33] });
  five.forEach((x, i) => (put(x, [CX + 0.12, CT, -0.28 - i * 0.27], Math.PI / 2), x.pose({ legs: 0, hop: Math.max(0, Math.sin((k.e - i * 0.7) * 1.4)) * 0.03 * (k.u > 3 ? 1 : 0), lx: -0.5 })));
  look([-3.7 - 0.2 * k.v, 1.5, 0.95 - k.v * 0.2], [-5.05, 1.28, -0.02], 46 - n * 1.6, 0.02 * n, k.p);
  go(k);
  text(k.c, `¥${n ? [98, 203, 311, 422, 508, 633, 711][n - 1] : 0}`, 1830, 940, 90 + n * 26, { f: F.dot, a: "right", c: "#7dffb0", st: [["#06231a", 0.12]] });
});
shot(7, 11, (k) => {
  store(k, hand.root, ...five.map((x) => x.root));
  const t = out(k.u / 2.4);
  put(hand, [-3.7, lerp(0.3, 1.52, t), -0.5], -Math.PI / 2 + Math.PI, HS, 0, Math.PI);
  tips(hand, 1, [0, 0, 0, 0, 0], { lx: Math.sin(hold(k.e) * 2) * 0.8, ly: 0.5, roll: Math.sin(hold(k.e) * 1.3) * 0.07 });
  carry(hand, five, 1, (i) => ({ rz: srnd(i, hold(k.e)) * 0.14, amp: 1, ph: k.e / 4 + i * 0.3, ry: 0 }));
  look([-2.0, 1.4, -0.35], [-3.7, 1.72, -0.5], 66 - k.v * 6, 0.05, k.p);
  go(k);
  if (k.u > 1) star(k.c, 330, 260, 210, "五本指\n割引", { u: k.u - 1, r: -0.16 });
});

const AX = 0.2;
const runz = (q) => 3.2 - ((q * 0.42) % 6.2);
const lift = (k) => {
  const t = clamp((k.p - 128) / 88);
  k.fx.mono = 0.9 * (1 - io(t * 1.15));
  const a = lerp(0.55, 1, io(t * 1.2));
  mood({ amb: `rgb(${Math.round(a * 235)},${Math.round(a * 240)},255)`, shade: "#a9a3e6" });
  k.fx.zoom += 0.05 * k.kick * (0.4 + t);
};
const grabbed = (k) => {
  const n = count("beep", 128, k.p) % 5, b = last("beep", k.p);
  if (k.p >= 128 && b.u < 3 && b.n[0] >= 128) star(k.c, 1700, 880, 120, "+1", { u: b.u * 2, bg: STRIPE[n], r: 0.1, size: 0.9 });
};
each(8, [0, 8], (k, i) => {
  store(k, hand.root, ...shadow([[AX, runz(k.q), 0.36]], DARK));
  put(hand, [AX + Math.sin(hold(k.q) * 0.7) * 0.2, 0, runz(k.q)], i ? 0 : Math.PI, HS);
  hand.run(hold(k.q) / 4, { lx: Math.sin(hold(k.q)) });
  const z = runz(k.q);
  if (i) look([AX - 0.45, 0.35, z + 2.1], [AX, 0.95, z], 58, 0.07, k.p);
  else look([AX + 0.1, 1.25, z + 2.3], [AX, 0.9, z - 1], 62, -0.03, k.p);
  lift(k);
  go(k);
  grabbed(k);
});
each(9, [0, 4, 8, 12], (k, i) => {
  const h = five[i], z = [1.4, -0.6, -2.2, 0.4][i], d = i % 2 ? 1 : -1, y = [0.88, 0.52, 1.24, 0.88][i];
  store(k, hand.root, h.root);
  const t = out(k.u / 2);
  const x = AX + d * lerp(1.2, 0.72, t);
  put(h, [x, y + 0.06 * t, z + 0.12], (-d * Math.PI) / 5, 1.25);
  h.pose({ legs: 1, amp: 2, ph: k.e / 3, arms: Math.sin(hold(k.e) * 2) * 1.2, rz: Math.sin(hold(k.e) * 2) * 0.2, lx: Math.sin(hold(k.e) * 3), ly: 0.6 });
  put(hand, [AX + d * lerp(-0.25, 0.22, t), y + 0.16, z + 0.02], 0, HS * 0.6, 0, (d * Math.PI) / 2);
  tips(hand, 0.95 - 0.5 * t, [0, 0, 0, 0, 0], { lx: 0, ly: -0.9 });
  look([AX - d * 0.3, y + 0.34, z + 1.3], [AX + d * 0.42, y + 0.2, z - 0.05], 54, d * 0.08, k.p);
  lift(k);
  go(k);
  grabbed(k);
});
shot(10, 0, (k) => {
  store(k, hand.root, mei.root, ...shadow([[AX, 0, 0.36]], DARK));
  const z = runz(k.q);
  put(hand, [AX, 0, z], 0, HS);
  hand.run(hold(k.q) / 4, { lx: 0.2, ly: 0.4 });
  put(mei, [-5.62, 0.12, 1.6], Math.PI / 2 + 0.3);
  mei.pose({ eyes: "blink", pitch: 0.4 });
  look([-1.1 + k.v * 0.1, 0.55, z + 0.3], [AX + 0.9, 0.85, z - 0.4], 74, 0.12, k.p);
  lift(k);
  go(k);
  grabbed(k);
});
shot(11, 0, (k) => {
  store(k, hand.root, mei.root, ...five.map((x) => x.root));
  roof(false);
  const path = (t) => {
    const P = [[5.5, 4.6], [3.6, 4.6], [3.6, -4.4], [0.2, -4.4], [0.2, 4.4], [-3, 4.4], [-3, -4.4], [0.2, -4.4], [0.2, 4.4], [3.6, 4.4]];
    const i = clamp(Math.floor(t), 0, P.length - 2), f = clamp(t - i);
    return [lerp(P[i][0], P[i + 1][0], f), lerp(P[i][1], P[i + 1][1], f), Math.atan2(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1])];
  };
  const m = path(hold(k.q - 176) * 0.5);
  put(hand, [m[0], 0, m[1]], m[2], HS * 1.6);
  hand.run(hold(k.q) / 4);
  five.forEach((x, i) => {
    const a = path(hold(k.q - 176) * 0.5 - 0.28 * (i + 1));
    put(x, [a[0], 0, a[1]], a[2], 2.1);
    jig(x, k.e + i);
  });
  put(mei, [-5.9, 0.12, -1.5], Math.PI / 2, 1.3);
  mei.pose({ eyes: "blink", pitch: 0.4 });
  look([0.3, 15.5, 7.5], [0, 0, 0.5], 42, Math.sin(k.e * 0.1) * 0.04, k.p);
  lift(k);
  go(k);
  grabbed(k);
}, "#ffe600");
const cc = [
  [[-7.3, 2.75, 5.3], [0, 0.6, -1]], [[7.3, 2.75, -4.2], [0.5, 0.5, 1]], [[-3.4, 2.75, 3.5], [-5.6, 0.9, -0.8]], [[0.2, 2.75, 5.2], [0.2, 0.3, 0]],
];
shot(12, 0, (k) => {
  store(k, hand.root, mei.root);
  const z = runz(k.q);
  put(hand, [AX, 0, z], Math.PI, HS);
  hand.run(hold(k.q) / 4);
  put(mei, [-5.62, 0.12, -0.6], Math.PI / 2);
  mei.pose({ eyes: "sleepy", pitch: 0.3 + 0.1 * Math.sin(k.e * 0.3) });
  mood({ amb: "#dfe6ff" });
  cc.forEach(([a, b], i) => {
    look(a, b, 70, 0, k.p, 0.3);
    go(k, [(i % 2) / 2, i < 2 ? 0.5 : 0, 0.5, 0.5]);
  });
  const c = k.c;
  k.fx.cctv = 0.92;
  k.fx.over = 0;
  c.fillStyle = "#000";
  c.fillRect(955, 0, 10, 1080);
  c.fillRect(0, 535, 1920, 10);
  for (let i = 0; i < 4; i++) text(c, `CAM 0${i + 1}`, 60 + (i % 2) * 965, 70 + (i >> 1) * 540, 46, { f: F.dot, a: "left", c: "#fff" });
  text(c, `03:05:${String(31 + Math.floor(k.u / 6)).padStart(2, "0")}`, 1860, 1020, 46, { f: F.dot, a: "right", c: "#fff" });
  if (beat(k.e, 2) % 2) disc(c, 1500, 1020, 14), fill(c, "#fff");
  text(c, "録画中", 1530, 1022, 40, { f: F.dot, a: "left", c: "#fff" });
});
each(13, [0, 8], (k, i) => {
  store(k, hand.root, mei.root, ...five.map((x) => x.root));
  const z = runz(k.q) * 0.5;
  put(hand, [AX, 0, z], 0, HS);
  hand.run(hold(k.q) / 4, { lx: Math.sin(hold(k.q)) * 0.7 });
  five.forEach((x, n) => (put(x, [AX + [-0.78, -0.5, 0.52, 0.8, 0.05][n], 0, z - [0.15, 0.7, 0.1, 0.75, 1.4][n]], 0, 1.35), x.pose({ ph: k.q / 4 + n * 0.2, amp: 2, hop: Math.abs(Math.sin(k.q * 0.8 + n)) * 0.1, arms: Math.sin(hold(k.q) + n) * 1.3, rz: Math.sin(hold(k.q) + n) * 0.14 })));
  put(mei, [-5.62, 0.12, 0], Math.PI / 2);
  mei.pose({ eyes: "sleepy" });
  if (i) look([AX + 0.7, 0.28, z + 1.55], [AX - 0.1, 0.85, z - 0.6], 66, -0.1, k.p);
  else look([AX, 0.9, z + 2.2], [AX, 0.75, z - 1], 55, 0.04, k.p);
  lift(k);
  go(k);
  grabbed(k);
});
each(14, [0, 3, 6, 9, 12, 14], (k, i) => {
  if (i === 5) {
    store(k, mei.root);
    put(mei, [-5.62, 0.12, -0.6], Math.PI / 2);
    mei.pose({ eyes: "wide", mouth: "x", brow: -0.4 });
    look([-4.3, 1.36, -0.6], [-5.62, 1.27, -0.6], 34 - k.u * 3, 0, k.p);
  } else {
    const h = five[i];
    store(k, h.root);
    put(h, [AX, 0.6, 1], 0, 1);
    h.pose({ rz: srnd(i, 1) * 0.3, arms: 1.2, amp: 2, ph: k.e / 3, lx: Math.sin(hold(k.e * 2) * 2), ly: 0.4 });
    look([AX + srnd(i, 2) * 0.3, 0.72, 1.62], [AX, 0.78, 1], 48 - k.u * 3, srnd(i, 4) * 0.25, k.p);
  }
  lift(k);
  go(k);
  if (i < 5) grabbed(k);
});
shot(15, 0, (k) => {
  store(k, hand.root, mei.root);
  const n = beat(k.q, 4) % 4;
  put(hand, [AX, 0, 3.6], 0.1, HS);
  hand.stand({ lx: Math.sin(hold(k.q) * 1.4), ly: 0, bob: 0.05 });
  put(mei, [-5.62, 0.12, 0], Math.PI / 2);
  mei.pose({ eyes: "open" });
  const d = [2.4, 1.6, 1.0, 0.62][n] - (k.q % 4) * 0.04;
  look([AX + 0.1, 1.05, 3.6 + d], [AX, 1.05, 3.6], 48, [0.06, -0.08, 0.1, 0][n], k.p);
  lift(k);
  k.fx.split = 0.5 * clamp((k.p - 248) / 8);
  k.fx.dx = srnd(hold(k.p, 2), 1) * 0.012 * clamp((k.p - 248) / 8);
  go(k);
}, null);

shot(16, 0, (k) => {
  store(k, hand.root);
  put(hand, [AX, 0, 3.6], 0.1, HS);
  hand.stand({ lx: 0, ly: 0 });
  look([AX + 0.1, 1.05, 4.12], [AX, 1.05, 3.6], 48, 0, k.p);
  go(k);
  k.fx.mono = 1;
});
shot(16, 2, (k) => {
  store(k, mei.root);
  const n = count("snare", 258, k.p);
  put(mei, [-3.5, 0, 0.4], Math.PI / 2 - 0.1);
  mei.pose({ eyes: "open", mouth: mouth(k.p), roll: -0.2, yaw: -0.05, brow: -0.2, lean: 0.1, armR: [-0.1, 0.02, 0.26], armL: [0.1, -0.3, 0.06], hintR: [-1, -0.4, 0] });
  look([-1.6 - n * 0.24, 1.3, 0.3], [-3.5, 1.24 - n * 0.03, 0.36], 44, 0.05 * n, k.p);
  go(k);
  say(k.c, "お客様？", 1420, 240, 150, { u: k.u, tail: [-330, 220], r: 0.04 });
});
shot(17, 0, (k) => {
  const n = count("snare", 272, k.p + 0.01) - 1;
  store(k, mei.root, hand.root);
  put(mei, [-3.5, 0, 0.4], 0);
  mei.pose({ eyes: n < 4 ? "open" : "angry", mouth: n < 4 ? "x" : "grr", brow: n < 4 ? 0 : 1, extra: n > 5 ? "v" : "", yaw: 0.12 });
  put(hand, [0.6, 0, 0.4], 0, HS);
  hand.stand({ lx: n % 2 ? -0.9 : 0.9, ly: 0.1 });
  const z = 0.13 * n;
  look([-3.42, 1.2, 2.0 - z], [-3.5, 1.17, 0.4], 38, 0.05, k.p);
  go(k, [0, 0.5, 1, 0.5], "#ff5a00");
  look([0.5, 1.02, 2.0 - z], [0.6, 1.02, 0.4], 38, -0.05, k.p);
  go(k, [0, 0, 1, 0.5], "#1f4bff");
  k.c.fillStyle = K.ink;
  k.c.save();
  k.c.translate(960, 540);
  k.c.rotate(-0.06 + n * 0.012);
  k.c.fillRect(-1100, -16, 2200, 32);
  k.c.restore();
});
const flipHand = (k, x = 0, s = HS * 1.25) => put(hand, [x, -0.22, 0], 0, s, 0, Math.PI);
const VS = new T.Scene();
shot(18, 0, (k) => {
  const p = k.p - 288, c = k.c;
  on(VS, hand.root);
  flipHand(k);
  const fo = [0, 1, 2, 3, 4].map((i) => clamp((p - 13 - (4 - i) * 1.9) / 1.2));
  const wig = p > 6.5 && p < 13 ? 1 : 0;
  tips(hand, 1 + 0.1 * Math.sin(hold(k.p) * 2) * wig, fo.map((f, i) => clamp(f + wig * 0.18 * (1 + Math.sin(k.p * 2.4 + i * 1.2)))), { ly: 0.4, lx: 0, roll: 0.05 * Math.sin(hold(k.p)) });
  look([0, 0.2, 4 - 0.05 * p], [0, 0.0, 0], 40, 0, k.p);
  const col = ["#ffe600", "#35c6ff", "#ff4d9d", "#ffe600", "#ff5a00"][beat(k.p, 4) % 5];
  k.g.view(VS, cam, [0, 0, 1, 1], paper(0, `tag${beat(k.p, 1)}`, (x) => {
    x.fillStyle = col;
    x.fillRect(0, 0, 1920, 1080);
    rays(x, 960, 520, 1300, 18, "#ffffff66", beat(k.p, 1) * 0.06);
  }, 960, 540));
  if (p < 6.5) for (let i = 0; i < 5; i++) if (p > i * 1.2) {
    const [x, y] = proj(hand.fing[i].t);
    text(c, String(i + 1), x + (i ? 0 : -60), y - (i ? 40 : 70), 190, { c: STRIPE[i], st: [[K.ink, 0.12], ["#fff", 0.06]], r: srnd(i, 2) * 0.2 });
  }
  const w = p < 6.5 ? ["ファイブ", 0] : p < 11.5 ? ["フィンガー", 6.5] : ["ディスカウント", 11.5];
  const z = pop((p - w[1]) / 4);
  text(c, w[0], 960, 930, 230 * (0.6 + 0.4 * z), { c: "#fff", st: [[K.ink, 0.13, 0.03, 0.06], [K.ink, 0.13]], w: 1840, r: -0.03 });
}, "#ffe600");
shot(19, 8, (k) => {
  const c = k.c;
  on(VS, hand.root);
  put(hand, [-1.5 - k.u * 0.16, -0.98, 0], -Math.PI / 2 + 0.35, HS * 0.62);
  hand.run(hold(k.u) / 6, { lx: -0.5, ly: 0.3 });
  look([0, 0, 4.6], [0, 0, 0], 32, 0, 0);
  k.g.view(VS, cam);
  const t = clamp(k.u / 0.6), z = lerp(2.2, 1, inn(t));
  if (k.u > 0.1) {
    c.save();
    c.translate(1060, 470);
    c.rotate(-0.09);
    c.scale(z, z);
    c.fillStyle = "#0000001f";
    c.fillRect(-610, -285, 1240, 600);
    c.fillStyle = "#e8122b";
    c.fillRect(-620, -300, 1240, 600);
    text(c, "五本指割引", 0, -165, 170, { c: "#ffe600", w: 1140 });
    text(c, "-¥711", 0, 92, 330, { c: "#fff", w: 1140 });
    c.restore();
  }
}, "#fffdf5");
