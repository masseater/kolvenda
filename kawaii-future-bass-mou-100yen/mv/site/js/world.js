import * as T from "three";
import { D, C, clamp, lerp, ease, seg, sin, cos, PI, TAU, rnd, srnd, hit, last, stab, mouth, at } from "./core.js";
import { U, felt, furry, crowdMesh, ball, tint, M, merge, tube, mesh } from "./felt.js";
import { KINDS, animalGeo, makeRabbit, makePenguin, makeClaw } from "./cast.js";
import { makeMachine, makePile, makeRoom, makeStage, makeCoins, makeBlobs, makeArrow, makeBelt, makeTown, makeHomeWindow, makeCloud, HOME } from "./sets.js";
import { makeAtlas, makeLetters, makeOverlay, chars4, pop } from "./text.js";

export { HOME };
export function makeWorld(look) {
  const S = look.scene, atlas = makeAtlas();
  const w = { look, R: makeRabbit(), P: makePenguin(), K: makeClaw(), K2: makeClaw(), K3: makeClaw(), mc: makeMachine(), room: makeRoom(), stage: makeStage(), belt: makeBelt(), town: makeTown(), home: makeHomeWindow(), coins: makeCoins(), arrow: [makeArrow(), makeArrow()], letters: makeLetters(atlas), ov: makeOverlay(atlas) };
  w.pile = makePile();
  w.crowd = {};
  for (const k of KINDS) w.crowd[k] = crowdMesh(animalGeo(k), 44, { layers: look.mobile ? 0 : 5 });
  w.snow = makeBlobs(ball([0, 0, 0], 1, undefined, 0.3), felt(0xffffff, { fuzz: 0.4 }), 420);
  w.snow.g.castShadow = false;
  w.clouds = makeBlobs(makeCloud(), felt(0xfff6e8, { fuzz: 0.7, scale: 0.6 }), 40);
  w.prints = makeBlobs(ball([0, 0, 0], [1, 0.2, 1.3], undefined, 0.5), felt(0xb9c9cc, { fuzz: 0 }), 60);
  w.prints.g.castShadow = false;
  w.sticks = makeBlobs(tube([[0, -0.5, 0], [0, 0, 0.02], [0, 0.5, 0]], 0.09, 6, 8), felt(C.milk, { scale: 2 }), 90);
  w.singles = [w.R.root, w.P.root, w.K.root, w.K2.root, w.K3.root, w.mc.g, w.room.g, w.stage.g, w.belt.g, w.town.g, w.home.g, w.arrow[0].g, w.arrow[1].g];
  w.many = [w.coins, w.snow, w.clouds, w.prints, w.sticks, w.letters];
  w.tall = () => look.cam.aspect < 1.15;
  S.add(...w.singles, ...w.many.map((m) => m.g), ...KINDS.map((k) => w.crowd[k].g));
  w.begin = () => {
    for (const s of w.singles) s.visible = false;
    for (const m of w.many) m.begin();
    for (const k of KINDS) w.crowd[k].begin();
  };
  w.end = () => {
    for (const m of w.many) m.end();
    for (const k of KINDS) w.crowd[k].end();
  };
  const show = (o) => ((o.root || o.g).visible = true);

  w.put = (k, p, s = 1, r = [0, 0, 0], q = 0) => w.crowd[typeof k === "number" ? KINDS[((k % 6) + 6) % 6] : k].put(M(p, [s * (1 + q * 0.5), s * (1 - q), s * (1 + q * 0.5)], r));
  w.rabbit = (o) => (show(w.R), w.R.pose(o));
  w.penguin = (o) => (show(w.P), w.P.pose(o));
  w.claw = (o, k = w.K) => (show(k), k.pose(o));
  w.kid = (o) => w.penguin({ s: 2.9, r: [0, PI, 0], ...o, p: [o.x ?? 0, o.y ?? -7.5, o.z ?? 9.8] });
  w.stageOn = (c) => (show(w.stage), w.stage.color(c), (look.scene.background = bg.set(c)));
  w.arrowAt = (i, p, s, r, c) => {
    const a = w.arrow[i];
    show(a);
    a.g.position.set(...p);
    a.g.scale.setScalar(s);
    a.g.rotation.set(...r);
    a.color(c);
  };
  const tv = new T.Vector3();
  w.tip = (i, d = -1.1) => (w.P.root.updateMatrixWorld(true), tv.set(0, d, 0).applyMatrix4(w.P.fl[i].matrixWorld).toArray());
  const bg = new T.Color();
  w.dark = (c = C.deep) => (look.scene.background = bg.set(c));

  w.arcade = (q, { claw = [-4.3, 2.7, 7.8, 0.2], swing = 0, swingZ = 0, carry = 0, rabbit = {}, pile = true, hop = 0, bulb = 1, sign = 1, glass = 0.16, flap = 0, press = [0, 0], led = "100円で1回", ledO, room = 1, weak = 0, lit = 1, lamp = 1, strip = 1, mc = true, noR = false, bugs } = {}) => {
    if (mc) show(w.mc);
    show(w.room);
    w.room.set(room, q);
    w.dark(0x061a1d);
    w.mc.set({ claw, bulb, flap, press, signK: sign, strip, glass, lamp });
    w.mc.led.set(led, ledO);
    const L = 9.4 - claw[2], hx = claw[0] + sin(swing) * L, hy = 9.4 - cos(swing) * cos(swingZ) * L, hz = claw[1] + sin(swingZ) * L;
    if (mc) w.claw({ p: [hx, hy, hz], s: 1.15, open: claw[3], wire: L / 1.15 - 0.5, swing: [swing, -swingZ], lit, weak });
    if (!noR) {
      const d = 4.15;
      const rp = carry ? [hx + sin(swing) * d, hy - cos(swing) * d - (1 - carry) * 1.2, hz + sin(swingZ) * d] : HOME;
      w.rabbit({ p: rp, s: 0.95, r: [0, 0.06, carry ? swing : 0], ...rabbit });
    }
    if (pile) for (const o of w.pile) {
      if (typeof pile === "function" && !pile(o)) continue;
      const h = hop ? Math.max(0, sin(((q + (o.n % 2) * 4) / 8) * PI)) * hop : 0;
      w.put(o.k, [o.x, o.y + h, o.z], o.s, [o.r[0], o.r[1], o.r[2] + (hop ? sin((q / 8) * PI + o.n) * 0.12 * hop : 0)], hop ? (0.5 - h) * 0.1 : 0);
    }
  };
  w.stand = (line, q, { x = 0, y = 0, z = -5, s = 2, fill = C.tomato, out = C.milk, tilt = 0, w: W = 18, W: W2 = W, out2 = 1e9, bounce = 0, from = 0, to = 99, ry = 0 } = {}) => {
    const l = (Array.isArray(line) ? line : chars4(line)).slice(from, to), tall = w.tall() && l.length > 4;
    const adv = l.map((g) => (g.c === "100" ? 1.2 : g.small ? 0.8 : 0.96)), sum = (a) => a.reduce((k, v) => k + v, 0);
    const cut = tall ? Math.ceil(l.length / 2) : l.length, rows = [[0, cut], [cut, l.length]].filter(([a, b]) => b > a);
    s = Math.min(s, (tall ? W2 * 0.55 : W2) / Math.max(...rows.map(([a, b]) => sum(adv.slice(a, b)))));
    rows.forEach(([r0, r1], ri) => {
      let cx = (-sum(adv.slice(r0, r1)) * s) / 2;
      const yy = y + (rows.length - 1 - ri) * s * 1.22, zz = z - (rows.length - 1 - ri) * 0.5;
      for (let i = r0; i < r1; i++) {
        const g = l[i];
        cx += (adv[i] * s) / 2;
        const d = q - g.t;
        if (d >= 0) {
          const f = q >= out2 ? ease.in((q - out2) / 4) : 0, k = clamp(ease.spring(d / 5), 0, 1.3), a = (1 - k) * -1.5 + f * 1.5 + tilt;
          const b = bounce ? bounce * hit("kick", q, 0.5) * (i % 2 ? 1 : 0.4) : 0;
          const m = M([x + cx * cos(ry), yy + b, zz - cx * sin(ry)], 1, [0, ry, 0]).multiply(M([0, 0, 0], 1, [a, 0, srnd(i, g.t) * 0.05])).multiply(M([0, s * 0.6, 0], s));
          w.letters.put(g.c, m, fill, out);
        }
        cx += (adv[i] * s) / 2;
      }
    });
  };
  w.word = (str, q, t0, dt, o) => w.stand([...str].map((c, i) => ({ c, t: t0 + i * dt, small: "っゃゅょー".includes(c) && c !== "ー" })), q, o);
  w.flakes = (q, { at: [cx, cy, cz] = [0, 5, 0], n = 260, sp = 1, box = [40, 20, 30], size = 0.09, wind = 0.05 } = {}) => {
    for (let i = 0; i < n; i++) {
      const f = (rnd(i, 3) * box[1] + q * 0.075 * sp * (0.7 + rnd(i, 4) * 0.6)) % box[1];
      const x = ((((rnd(i, 1) * box[0] + q * wind + sin(q * 0.05 + i) * 0.6 - cx) % box[0]) + box[0]) % box[0]) + cx - box[0] / 2;
      w.snow.put([x, cy + box[1] / 2 - f, cz + (rnd(i, 2) - 0.5) * box[2]], size * (0.6 + rnd(i, 5) * 0.8));
    }
  };
  w.coinRain = (q, t0, { n = 60, at: [cx, cy, cz] = [0, 0, 0], box = [16, 14, 8], v = 0.55, s = 0.5, floor = -99 } = {}) => {
    for (let i = 0; i < n; i++) {
      const d = q - t0 - rnd(i, 1) * 10;
      if (d < 0) continue;
      const y0 = cy + box[1] / 2, y = floor > -99 ? Math.max(floor + 0.1, y0 - d * v * (0.8 + rnd(i, 2) * 0.5)) : y0 - ((d * v * (0.8 + rnd(i, 2) * 0.5)) % box[1]);
      const rest = floor > -99 && y <= floor + 0.11;
      w.coins.put([cx + srnd(i, 3) * box[0] * 0.5, y, cz + srnd(i, 4) * box[2] * 0.5], s, rest ? [0, i, 0] : [d * 0.35 + i, i, d * 0.21]);
    }
  };
  return w;
}

export const L = {
  arc: (o = {}) => ({ k: [[-4, 9, 13], 0xffe2b8, 1.9], h: [0x8fb4b0, 0x6a4632, 0.95], r: [[7, 7, -9], 0x7fd0d0, 1.1], a: [[1, 8.6, 3.2], 0xffe6bd, 95], b: [[0, 3, 16], 0xffb070, 45], at: [0, 2, 1], size: 12, env: 0.62, ...o }),
  dim: (o = {}) => ({ k: [[-5, 9, 9], 0x9fc4d8, 0.75], h: [0x2f5a66, 0x140a0c, 0.55], r: [[8, 6, -9], 0x8fd8ff, 0.9], a: [[1, 8.6, 3.2], 0xffe6bd, 0], b: [[-9, 4, 15], 0xff9a58, 60], at: [0, 1, 4], size: 12, env: 0.3, ...o }),
  st: (o = {}) => ({ k: [[-7, 11, 9], 0xfff0dc, 3.1], h: [0xfff6e8, 0x8a5a3a, 1.15], r: [[7, 7, -9], 0xdff2ff, 1.5], at: [0, 2, 0], size: 13, env: 0.85, ...o }),
  low: (o = {}) => ({ k: [[8, 4.5, 8], 0xffd9a8, 3.4], h: [0xffe8d0, 0x7a3a30, 0.8], r: [[-9, 5, -7], 0xbfe6ff, 1.8], at: [0, 2, 0], size: 13, env: 0.7, ...o }),
  top: (o = {}) => ({ k: [[-3, 14, 3], 0xfff4e6, 3.3], h: [0xfff6e8, 0x9a6a4a, 1.0], r: [[7, 5, -5], 0xdff2ff, 0.8], at: [0, 0, 0], size: 13, env: 0.8, ...o }),
  night: (o = {}) => ({ k: [[-8, 13, 9], 0x8ab8d8, 0.55], h: [0x2f6478, 0x16262c, 0.6], r: [[9, 5, -8], 0x8fd8e6, 0.8], a: [[0, 6, -4], 0xffc070, 60], b: [[11, 6, -4], 0xffc070, 60], at: [0, 2, 0], size: 14, env: 0.34, ...o }),
  dawn: (o = {}) => ({ k: [[11, 4.6, -2], 0xffc089, 3.6], h: [0xcfe6e6, 0xf0a878, 1.2], r: [[-9, 6, 8], 0xbfe0ea, 1.2], at: [0, 2, 0], size: 14, env: 0.8, ...o }),
};
export const bop = (q, ph = 0, h = 0.5) => {
  const b = (((q + ph) % 4) + 4) % 4 / 4;
  return { y: Math.abs(sin(PI * b)) * h, sq: 0.2 * Math.exp(-b * 5) - 0.05 * sin(PI * b), rz: 0.16 * sin((PI * (q + ph)) / 8), n: Math.floor((q + ph) / 4) };
};
export const walk = (q, k = 1) => {
  const s = sin((q * PI * k) / 4);
  return { foot: [Math.max(0, s), Math.max(0, -s)], lean: s * 0.13, y: Math.abs(cos((q * PI * k) / 4)) * 0.16 };
};
export const moves = (q, l, dur = 5) => l.reduce((a, [t, d]) => a + d * ease.io((q - t) / dur), 0);
export { T, D, C, clamp, lerp, ease, seg, sin, cos, PI, TAU, rnd, srnd, hit, last, stab, mouth, at, U, tint, merge, mesh, furry, pop };
