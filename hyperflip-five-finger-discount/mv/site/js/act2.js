import { shot, each } from "./table.js";
import { T, on, put, look, mood, shadow, cam, mei, hand, five, crew, hold, beat, stride, dance, jig, paper, leadHop } from "./rig.js";
import { D, clamp, lerp, out, inn, io, back, pop, rnd, srnd, TAU, last, hit, count, mouth, level } from "./core.js";
import { K, F, STRIPE, HERO, text, down, burst, disc, fill, line, rr, say, pricecard, star, chant, chantNow, wipe, speed, handShape } from "./type.js";
import { Mold, ink } from "./gfx.js";
import { googly } from "./cast.js";
import * as B from "./bg.js";
import { HS, tips, carry } from "./act1.js";

export const VS = new T.Scene();
export const punch = (k, z = 0.05) => {
  k.fx.zoom += z * k.kick + z * 0.5 * k.snare;
  k.fx.dy += 0.006 * k.snare * (beat(k.e, 1) % 2 ? 1 : -1);
};
export const smile = (k, o = {}) => ({ eyes: hold(k.e) % 16 === 9 ? "blink" : "open", mouth: k.snare > 0.4 ? "a" : "smile", ...o });
const chantMouth = (k) => {
  const n = chantNow(k.p);
  return n ? { い: "i", らっ: "a", しゃ: "a", ま: "a", せ: "e" }[n.ch] : "smile";
};
const RY = ["#ffe600", "#e8122b"];

const LOGO = [["FIVE", 960, 215, 400, K.zf], ["FIN", 340, 555, 330, K.ks], ["GER", 1590, 555, 330, K.uk]];
shot(20, 0, (k) => {
  const n = beat(k.e, 1);
  on(VS, hand.root);
  put(hand, [0, -0.58, 0], 0, HS * 1.1);
  hand.run(hold(k.e) / 8, { lx: Math.sin(n * 1.3) * 0.8, ly: 0.2, roll: Math.sin(n * 0.8) * 0.16 });
  look([0, 0.25, 3.6 - 0.2 * k.kick], [0, 0.2, 0], 40, 0.04 * Math.sin(k.e * 0.4), k.p);
  const t = hold(Math.min(k.u, 3.9), 4);
  k.g.view(VS, cam, undefined, paper(0, `logo${n}|${t}`, (x) => {
    x.drawImage(B.ray(8, RY[0], "#ffb800", 20, n * 0.05).image, 0, 0, 1920, 1080);
    LOGO.forEach(([s, px, py, z, col], i) => {
      const q = pop((t - (i ? 1.4 : -0.3)) / 4);
      if (q > 0) text(x, s, px, py, z * q, { c: col, w: i ? 540 : 1700, st: [[K.ink, 0.11, 0.02, 0.04], ["#fff", 0.07]], r: [-0.02, -0.06, 0.05][i] });
    });
  }));
  punch(k);
  k.fx.fl = Math.exp(-k.u * 1.6);
  const q = pop((k.u - 2.8) / 5);
  if (q > 0) text(k.c, "DISCOUNT", 960, 925, 310 * q, { c: K.kc, w: 1840, st: [[K.ink, 0.11, 0.02, 0.04], ["#fff", 0.07]], r: 0.015 });
}, "#ffe600");
shot(20, 8, (k) => {
  const n = beat(k.e, 1);
  on(VS, ...five.map((h) => h.root), hand.root);
  put(hand, [0, -0.35, -0.6], 0, HS * 1.3);
  tips(hand, 1, [0, 0, 0, 0, 0], { y: 0.7, lx: Math.sin(n) * 0.7 });
  put(hand, [0, -0.42, -0.5], 0, HS * 1.5, 0, Math.PI);
  tips(hand, 1.05, [0, 0, 0, 0, 0], { lx: Math.sin(n) * 0.7, ly: 0.2, roll: Math.sin(n * 0.8) * 0.1 });
  carry(hand, five, 1.5, (i) => ({ rz: srnd(i, n) * 0.25, arms: n % 2 ? 1.2 : 0.4, amp: 2, ph: n / 4 }));
  look([0, 0.4, 4.0 - 0.2 * k.kick], [0, 0.32, 0], 42, -0.05 * Math.sin(k.e * 0.4), k.p);
  k.g.view(VS, cam, undefined, B.ray(0, "#e8122b", "#ff5a00", 20, -n * 0.05));
  punch(k);
  text(k.c, "五本指割引", 960, 950, 300, { c: "#ffe600", w: 1800, st: [[K.ink, 0.1, 0.02, 0.04], ["#fff", 0.06]], r: -0.02 });
}, "#e8122b");

const lane = (k, i, rect, bg, o = {}) => {
  const x = 10 * (i + 1), h = five[i], l = leadHop(k.p, i);
  put(h, [x, 0, 0], 0, 1);
  jig(h, k.e + i * 2, { hop: 0.02 + l * 0.22, arms: l > 0.1 ? 1.3 : beat(k.e) % 2 ? 0.8 : 0.1, ly: l, ...o });
  look([x + (o.cx || 0), 0.27, (o.d || 1.35) - 0.08 * k.kick], [x, 0.23, 0], 40, o.roll || 0, k.p);
  k.g.view(VS, cam, rect, bg);
};
shot(21, 0, (k) => {
  on(VS, ...five.map((h) => h.root));
  five.forEach((h, i) => {
    const on1 = leadHop(k.p, i) > 0.05;
    lane(k, i, [i / 5, 0, 1 / 5, 1], B.ray(i, HERO[i].col, on1 ? "#ffffff" : "#ffffff55", 14, beat(k.e, 1) * 0.08, 480), { d: 1.7 });
  });
  k.c.fillStyle = K.ink;
  for (let i = 1; i < 5; i++) k.c.fillRect(i * 384 - 6, 0, 12, 1080);
  chant(k.c, k.p, { y: 930, size: 280 });
  punch(k, 0.03);
});
each(22, [0, 4, 8, 12], (k, i) => {
  on(VS, mei.root, ...shadow([[0, 0, 0.42]], ["#d8a800", "#1a3cc8", "#c81a6a", "#00865a"][i]));
  put(mei, [0, 0, 0], [0.1, -0.35, 0.3, 0][i]);
  dance(mei, k.e, [4, 5, 3, 6], smile(k, { eyes: ["open", "smile", "open", "open"][i] }));
  const v = [[[0.2, 0.7, 3.2], [0, 0.82, 0], 38], [[-1.0, 1.7, 1.9], [0, 0.95, 0], 44], [[0.5, 0.3, 1.9], [0, 0.95, 0], 50], [[0, 1.25, 1.75], [0, 1.1, 0], 46]][i];
  look(v[0], v[1], v[2], [0.04, -0.12, 0.1, 0][i], k.p);
  const n = beat(k.e, 1);
  k.g.view(VS, cam, undefined, [B.ray(0, "#ffc800", "#ffe600", 16, n * 0.06), B.check(1, "#1f4bff", "#35c6ff", 216, n * 40, n * 20), B.dots(2, "#ff4d9d", "#ffe600", 120, -0.1, n * 30), B.strip(3, n * 60)][i]);
  punch(k);
  const s = ["いつでも", "どこでも", "五本指", "0円！"][i];
  const x = [330, 1590, 330, 1560][i];
  down(k.c, s, x, 90, 210, { f: F.reg, c: ["#e8122b", "#fff", "#fff", "#fff"][i], st: [[K.ink, 0.11]], h: 900 });
});
shot(23, 0, (k) => {
  const n = beat(k.e, 1);
  on(VS, mei.root, hand.root, ...shadow([[0.62, 0, 0.42], [-0.62, 0, 0.4]], "#e0007a"));
  put(mei, [0.62, 0, 0], -0.25);
  dance(mei, k.e, [0, 1, 4, 5], smile(k, { mouth: chantMouth(k) }));
  put(hand, [-0.62, 0, 0], 0.25, HS);
  const m = beat(k.e) % 2 ? 1 : -1;
  hand.stand({ bob: 0.1 * Math.abs(Math.sin(n * 0.8)), roll: 0.18 * m * out(((k.e / 4) % 1) * 3), lx: m, ly: 0.2 });
  look([0, 0.85, 3.1 - 0.15 * k.kick], [0, 0.72, 0], 42, 0.05 * m, k.p);
  k.g.view(VS, cam, undefined, B.dots(0, "#ff4d9d", "#ff8ac0", 130, 0, n * 26));
  punch(k);
  if (k.u >= 12) (k.fx.grid = k.p % 16 >= 14 ? [4, 4] : [2, 2]), (k.fx.hue = 1.1), (k.fx.over = 0);
  chant(k.c, k.p, { y: 900, size: 270 });
});
const CELLS = [[40, 230, 560, 370], [620, 230, 560, 370], [1200, 230, 680, 370], [40, 620, 680, 400], [740, 620, 560, 400]];
shot(24, 0, (k) => {
  on(VS, ...five.map((h) => h.root), mei.root);
  k.g.back(B.flyer(7, 0));
  CELLS.forEach(([x, y, w, h], i) => lane(k, i, [x / 1920, 1 - (y + h) / 1080, w / 1920, h / 1080], i === 3 ? "#1b1f6b" : "#fffdf5", { d: 1.02, cx: 0.22 }));
  put(mei, [0, 0, 0], 0);
  dance(mei, k.e, [2, 3], smile(k, { mouth: chantMouth(k) }));
  look([0, 1.05, 1.9], [0, 1.0, 0], 42, 0, k.p);
  k.g.view(VS, cam, [1320 / 1920, 1 - 1020 / 1080, 560 / 1920, 400 / 1080], B.ray(6, "#ff4d9d", "#ff8ac0", 16, beat(k.e, 1) * 0.06));
  CELLS.concat([[1320, 620, 560, 400]]).forEach(([x, y, w, h], i) => {
    rr(k.c, x, y, w, h, 6);
    line(k.c, K.ink, 10);
    if (i < 5) pricecard(k.c, x + w - 130, y + h - 78, 0.5, i, { u: k.u - i * 1.5 + 1, r: srnd(i, 4) * 0.12 });
  });
  chant(k.c, k.p, { y: 960, size: 210 });
});
const wall = (k, y = 0) => B.pack(0, 5, 5, -0.12, Math.floor(k.e) * 96);
each(25, [0, 8], (k, i) => {
  on(VS, mei.root, hand.root, ...five.map((h) => h.root), ...shadow([[-0.95, 0, 0.4], [0.85, 0, 0.36]], "#0e0a20"));
  const a = Math.PI / 2 - 0.25;
  put(mei, [-0.95, 0, 0], a);
  stride(mei, hold(k.e) / 4, { eyes: "angry", mouth: chantMouth(k) === "smile" ? "grr" : chantMouth(k), brow: 1, extra: "v", armL: [0.1, 0.12, 0.34], armR: [-0.1, 0.1, 0.34] });
  put(hand, [0.85, 0, 0], a - 0.2, HS);
  hand.run(hold(k.e) / 4, { lx: -0.9, ly: 0.1 });
  five.forEach((h, n) => (put(h, [1.5 + n * 0.42, 0, 0.25 - (n % 2) * 0.4], a, 1.2), h.pose({ ph: k.e / 4 + n * 0.2, amp: 2, hop: Math.abs(Math.sin(k.e * 0.8 + n)) * 0.12, arms: 1.2 * Math.sin(k.e + n), rz: -0.12 })));
  if (i) look([1.0, 0.5, 2.4], [0.55, 0.72, 0], 50, -0.08, k.p);
  else look([0.45, 0.95, 3.7], [0.4, 0.66, 0], 42, 0.04, k.p);
  k.g.view(VS, cam, undefined, wall(k));
  punch(k);
  chant(k.c, k.p, { y: 940, size: 230, cols: ["#fff", "#ffe600"] });
});
shot(26, 0, (k) => {
  const all = [mei, ...crew.slice(0, 4)];
  on(VS, ...all.map((m) => m.root), ...five.map((h) => h.root), ...shadow([-1.7, -0.85, 0, 0.85, 1.7].map((x) => [x, -Math.abs(x) * 0.35, 0.38]), "#c79a00"));
  all.forEach((m, i) => {
    const x = [0, -0.85, 0.85, -1.7, 1.7][i];
    put(m, [x, 0, -Math.abs(x) * 0.35], 0);
    dance(m, k.e - (k.u > 8 ? Math.abs(x) * 1.2 : 0), [0, 1, 2, 6], smile(k, { mouth: chantMouth(k) }));
  });
  five.forEach((h, i) => (put(h, [(i - 2) * 0.62, 0, 0.75], 0, 0.95), jig(h, k.e + i * 4)));
  look([0.9 * Math.sin(k.e * 0.1), 1.35, 3.6 - 0.15 * k.kick], [0, 0.66, 0], 44, 0, k.p);
  k.g.view(VS, cam, undefined, B.ray(0, "#ffc800", "#ffe600", 22, beat(k.e, 1) * 0.04, 460));
  punch(k);
  chant(k.c, k.p, { y: 175, size: 230 });
});
each(27, [0, 4, 6, 8], (k, i) => {
  const h = five[[0, 4, 2, 1][i]], j = h.k, n = beat(k.e, 1);
  on(VS, h.root);
  put(h, [0, 0, 0], 0, 1);
  jig(h, k.e * 2, { mo: chantNow(k.p) ? 0.7 : 0.2, arms: n % 2 ? 1.3 : -0.2 });
  look([srnd(i, 3) * 0.25, 0.25, 0.72 - 0.05 * k.kick], [0, 0.23, 0], 46, srnd(i, 6) * 0.3, k.p);
  k.g.view(VS, cam, undefined, B.ray(0, HERO[j].col, "#ffffff66", 16, n * 0.1));
  punch(k, 0.08);
  if (i === 3) {
    const r = k.p % 16 - 8, g = r < 4 ? 2 : r < 6 ? 4 : 8;
    k.fx.grid = [g, g];
    k.fx.hue = 0.9;
    k.fx.inv = r > 6 ? 1 : 0;
  }
  if (i < 3) chant(k.c, k.p, { y: 900, size: 260 });
});

const half = document.createElement("canvas");
half.width = 1280;
half.height = 720;
const bread = () => {
  const c = half.getContext("2d");
  c.drawImage(B.pic(17), 0, 0, 640, 720, 0, 0, 640, 720);
  c.drawImage(B.pic(18), 640, 0, 640, 720, 640, 0, 640, 720);
  c.fillStyle = "#ff4d4d";
  c.fillRect(0, 0, 640, 720);
  c.fillStyle = "#2d6bff";
  c.fillRect(640, 0, 640, 720);
  for (const [i, x] of [[17, 40], [18, 680]]) c.drawImage(B.pic(i), 320, 0, 640, 720, x - 40, 0, 640, 720);
  return half;
};
let breadReady;
const ART4 = [() => B.pic(0), () => B.pic(26), () => B.pic(9), () => (breadReady ||= bread())];
for (let b = 0; b < 4; b++)
  each(28 + b, [0, 2, 4, 6, 8, 10, 12, 14], (k, i) => {
    const c = k.c, bar = 28 + b, pat = D.cuts.find((x) => x[0] === bar)[2], es = Math.floor(k.e - bar * 16), n = beat(k.q, 1), im = ART4[b]();
    const who = [mei, hand, five[1], five[4]][(i + b) % 4];
    on(VS, who.root);
    put(who, [0, 0, 0], srnd(i, b) * 0.4, who === mei ? 1 : who === hand ? HS : 3.4);
    if (who === mei) dance(mei, k.q * 2, [6, 3, 4, 5], { eyes: i % 2 ? "angry" : "wide", mouth: i % 2 ? "scream" : "o" });
    else if (who === hand) hand.run(k.q / 3, { lx: srnd(n, 1), ly: srnd(n, 2) });
    else jig(who, k.q * 3, { mo: 1, arms: srnd(n, 4) * 1.4 });
    look([srnd(i, 3) * 0.5, 1.05 + srnd(i, 4) * 0.3, 1.7 - (k.u % 1) * 0.12], [0, who === mei ? 1.08 : 0.8, 0], 52, srnd(i, 5) * 0.35, k.p);
    k.g.view(VS, cam, undefined, B.ray(0, STRIPE[(i + b) % 5], i % 2 ? "#ffffff88" : "#15102b", 12, n * 0.14));
    const fillTo = clamp(es, -1, 15);
    let held = 0;
    for (let j = 0; j <= fillTo; j++) {
      const v = parseInt(pat[j], 16), s = Number.isNaN(v) ? (held + 1) % 16 : v, y = j === fillTo ? -Math.exp(-(k.e % 1) * 4) * 90 * (j % 2 ? 1 : -1) : srnd(j, b + 3) * 26 * k.snare;
      held = s;
      c.drawImage(im, s * 80, 0, 80, 720, j * 120, y, 121, 1080);
      if (s !== j) (c.fillStyle = K.ink), c.fillRect(j * 120 - 2, 0, 4, 1080);
    }
    if (b === 2 && es >= 8) k.fx.inv = es < 12 ? 1 : 0;
    k.fx.zoom = 0.1 * k.kick;
    k.fx.rot = 0.05 * k.snare * (n % 2 ? 1 : -1);
    k.fx.split = 0.7 * k.snare;
    k.fx.over = 0;
    if (k.p >= 508) (k.fx.inv = 1), (k.fx.glitch = 0.5), (k.fx.seed = Math.floor(k.p * 2));
  });

const oven = () => {
  const g = new T.Group(), W = 1.0, H = 0.62;
  const face = (up) => {
    const m = new Mold().box(W * 0.74, H * 0.44, 0.05, "#23283a", [0, (up * H * 0.44) / 2, 0], [0, 0, 0], 0.012).box(W * 0.6, H * 0.26, 0.052, "#3d4766", [0, up * H * 0.24, 0.004]);
    for (let i = 0; i < 6; i++) m.add(new T.ConeGeometry(0.045, 0.12, 4), "#fffdf5", [-W * 0.29 + i * W * 0.116, up * (H * 0.44 + 0.04), 0], [up > 0 ? 0 : Math.PI, 0.78, 0]);
    return m.mesh({});
  };
  const col = STRIPE[oven.n++ % 5];
  g.add(new Mold().box(W, 0.06, 0.5, "#fffdf5", [0, H / 2, 0]).box(W, 0.06, 0.5, "#fffdf5", [0, -H / 2, 0]).box(0.05, H, 0.5, "#fffdf5", [-W / 2 + 0.025, 0, 0]).box(0.21, H, 0.5, "#fffdf5", [W / 2 - 0.105, 0, 0]).box(W, H, 0.03, "#8a0f1e", [0, 0, -0.24]).box(0.15, 0.13, 0.02, "#06231a", [W / 2 - 0.105, 0.17, 0.25]).cyl(0.045, 0.045, 0.04, col, [W / 2 - 0.105, -0.02, 0.26], [Math.PI / 2, 0, 0]).cyl(0.045, 0.045, 0.04, col, [W / 2 - 0.105, -0.16, 0.26], [Math.PI / 2, 0, 0]).mesh({}));
  g.add(new Mold().ball(0.2, "#ff6a8a", [-0.1, -0.24, 0.02], [1.1, 0.35, 1]).box(0.7, 0.5, 0.01, "#ff7a00", [-0.1, 0, -0.22]).mesh({ glow: 0.5 }));
  const up = face(-1), lo = face(1);
  up.position.set(-0.1, H / 2 - 0.03, 0.25);
  lo.position.set(-0.1, -H / 2 + 0.03, 0.25);
  const e = googly(0.12, 0.15);
  e.g.position.set(-0.08, H / 2 + 0.12, 0.12);
  g.add(up, lo, e.g);
  g.userData = { up, lo, e };
  return g;
};
oven.n = 0;
const OS = new T.Scene(), OV = [];
for (let r = 0; r < 4; r++) for (let q = 0; q < 6; q++) {
  const o = oven();
  o.position.set((q - 2.5) * 1.14 + (r % 2) * 0.3, r * 0.94 + 0.35, 0);
  OV.push(o);
  OS.add(o);
}
OS.add(new Mold().box(9, 5, 0.1, "#5a1fd0", [0, 2, -0.35]).box(9, 0.1, 6, "#ff4d9d", [0, -0.06, 2.6]).mesh({}));
export const chew = (k, only = -1) => {
  const l = last("growl", k.e), a = l.u < l.n[1] ? lerp(l.n[2], l.n[3], clamp(l.u / l.n[1])) : 0, n = beat(k.e, 1);
  OV.forEach((o, i) => {
    const w = only < 0 ? (i + l.i) % 3 === 0 : i === only, t = hold(w ? 0.25 + a * 0.75 : 0.05 + 0.12 * k.kick, 12) * (l.u < l.n[1] || !w ? 1 : 0.1);
    o.userData.up.rotation.x = -t * 1.5;
    o.userData.lo.rotation.x = t * 1.5;
    o.userData.e.look(Math.sin(n * 0.7 + i), w ? 0.4 : -0.3);
    o.rotation.z = w ? srnd(n, i) * 0.09 * a : 0;
    o.scale.setScalar(w ? 1 + 0.12 * a : 1);
  });
  return a;
};
const ovenShot = (k, i) => {
  on(OS, ...(i ? [] : [mei.root, hand.root]), ...(i ? [] : shadow([[-0.6, 2, 0.4], [0.6, 2, 0.36]], "#d0307a")));
  if (!i) {
    put(mei, [-0.6, 0, 2], 0.1);
    dance(mei, k.e, [2, 6, 2, 3], smile(k, { mouth: chantMouth(k) }));
    put(hand, [0.62, 0, 2], -0.1, HS);
    hand.stand({ bob: 0.1 * Math.abs(Math.sin(hold(k.e) * 0.8)), lx: -0.7 });
    chew(k);
    look([0, 0.95, 5.4], [0, 1.1, 0], 44, 0, k.p);
  } else {
    const t = [8, 15, 10, 13][i - 1], o = OV[t].position, a = chew(k, t);
    const s = i % 2 ? 1 : -1;
    look([o.x + s * 0.55, o.y - 0.1 + 0.2 * s, 1.75 - 0.25 * a], [o.x - 0.04, o.y + 0.03, 0], 44, s * (0.06 + 0.12 * a), k.p);
    k.fx.split = 0.5 * a;
  }
  k.g.view(OS, cam);
  punch(k);
  if (i) {
    const l = last("growl", k.e);
    if (l.u < l.n[1]) text(k.c, ["グワ", "ギャ", "ゴワ", "ガウ"][l.i % 4], i % 2 ? 1560 : 360, i > 2 ? 230 : 860, 260 + 90 * level("synth", k.p), { f: F.ramp, c: "#ffe600", r: i % 2 ? 0.12 : -0.12, st: [[K.ink, 0.06]] });
  } else chant(k.c, k.p, { y: 950, size: 200 });
};
for (const b of [32, 33, 34]) each(b, [0, 6, 8, 11, 14], ovenShot);
shot(35, 0, (k) => {
  on(OS, ...(k.u >= 4 ? [mei.root] : []));
  chew(k);
  const t = clamp((k.p - 564) / 12);
  if (k.u >= 4) {
    put(mei, [0.55, lerp(-0.9, 0.05, back(clamp((k.p - 564) / 2.5))), 3.4], -0.18);
    mei.pose({ eyes: "open", mouth: mouth(k.p), roll: -0.16, brow: -0.3, armR: [-0.1, 0.02, 0.26], hintR: [-1, -0.4, 0] });
  }
  look([0, 1.15, 5.4], [0, 1.15, 0], 44, 0, k.e);
  k.g.view(OS, cam);
  punch(k);
  k.fx.rot = -0.1 * out(t);
  k.fx.mono = k.u >= 4 ? 0 : 0;
  k.fx.zoom += 0.12 * out(t);
  if (k.u >= 4) say(k.c, "お客様？", 520, 330, 170, { u: k.p - 564, tail: [360, 230], r: -0.05 });
}, "#5a1fd0");
