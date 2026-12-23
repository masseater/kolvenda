import { T, I, M, Led, Pool, Txt, box, cap, cyl, disc, frame, lathes, mk, plane, rb, shape, sph, tor, tube } from "./kit.js";
import { mat } from "./gfx.js";
import { Bento, Fridge, Limbs, Magne, act, makeProps } from "./actors.js";
import { D, clamp, hit, kick, mix, out, rnd, smooth } from "./song.js";
const PI = Math.PI;

export function makeWorld(cam) {
  const scene = new T.Scene(), over = new T.Scene();
  const W = { scene, over, cam, asp: 16 / 9 };
  W.mg = new Magne();
  W.mg2 = null;
  W.bt = new Bento();
  W.fr = new Fridge();
  scene.add(W.mg.g, W.bt.g, W.fr.g);
  W.P = makeProps(scene);
  Object.defineProperty(W.P, "W", { value: W, enumerable: false });
  W.rigs = Array.from({ length: 4 }, () => {
    const g = new T.Group(), l = new Limbs(g, { hip: 0.3, leg: 1.2, sh: 0.7, armL: 1.1, sz: 0.1 });
    scene.add(g);
    return { g, l };
  });

  const k = new T.Group();
  const wall = mk([[plane(30, 12), I.WALL, [0, 5.4, -2.6]]], { kind: 4, grid: [44, 17.6], nocast: true });
  k.add(wall);
  k.add(mk([
    [box(30, 0.3, 6), I.FLOOR, [0, -0.15, 0.4]], [box(30, 6, 5.6), I.FLOOR2, [0, -3.32, 0.4]], [box(30, 0.12, 0.05), I.CREAM, [0, 0.35, -2.56]],
    ...[-9, -6, -3, 0, 3, 6, 9].map((x) => [rb(2.8, 2.6, 0.08, 0.06), I.FLOOR2, [x, -1.9, 3.2]]),
  ]));
  W.grips = mk([-9, -6, -3, 0, 3, 6, 9].map((x) => [rb(0.7, 0.09, 0.1, 0.03), I.CHM, [x, -0.95, 3.3]]));
  k.add(W.grips);
  W.kwin = mk([[frame([-1.7, -1.35, 3.4, 2.7, 0.06], [-1.5, -1.15, 3.0, 2.3, 0.04], 0.14, 0.02), I.CREAM], [box(0.09, 2.4, 0.12), I.CREAM, [0, 0, 0.06]], [box(3.1, 0.09, 0.12), I.CREAM, [0, 0, 0.06]], [plane(3.1, 2.4), I.BG1, [0, 0, 0.02]], [disc(0.42), I.SKY, [0.72, 0.5, 0.04]], [box(3.8, 0.12, 0.5), I.CREAM, [0, -1.42, 0.2]]]);
  W.kwin.position.set(-4.7, 3.9, -2.55);
  k.add(W.kwin);
  k.add(mk([[box(5.2, 0.12, 1.0), I.BREAD, [4.6, 3.3, -2.1]], [shape([[0, 0], [0.7, 0], [0, -0.6]], 0.08), I.BREAD, [2.6, 3.24, -2.5], [0, -PI / 2, 0]], [shape([[0, 0], [0.7, 0], [0, -0.6]], 0.08), I.BREAD, [6.6, 3.24, -2.5], [0, -PI / 2, 0]],
    ...[0, 1, 2, 3].map((i) => [cyl(0.24, 0.24, 0.62 + 0.1 * (i % 2), 20), [I.RED, I.TEAL, I.YEL, I.CREAM][i], [2.9 + i * 0.62, 3.7 + 0.05 * (i % 2), -2.1]]),
    [cyl(0.42, 0.3, 0.3, 24), I.CREAM, [5.8, 3.52, -2.1]], [cyl(0.42, 0.3, 0.3, 24), I.PINK, [5.8, 3.68, -2.1]],
    [cyl(0.03, 0.03, 4.6, 8), I.CHM, [4.6, 2.75, -2.4], [0, 0, PI / 2]],
    ...[0, 1, 2].flatMap((i) => [[cyl(0.035, 0.035, 1.0, 8), I.CHM, [3.4 + i * 0.8, 2.2, -2.35]], [sph(0.2, 18, 10), I.CHM, [3.4 + i * 0.8, 1.62, -2.3], [0, 0, 0], [1, 1, 0.5]]]),
  ]));
  W.clock = new T.Group();
  W.clock.position.set(0.4, 5.15, -2.5);
  const hand = (w, l, i) => { const m = mk([[box(w, l, 0.03), i, [0, l / 2 - 0.08, 0]]], { flat: true }); m.position.z = 0.16; W.clock.add(m); return m; };
  W.clock.add(mk([[cyl(0.78, 0.78, 0.14, 40), I.RED, [0, 0, 0.04], [PI / 2, 0, 0]], [cyl(0.66, 0.66, 0.16, 40), I.WHITE, [0, 0, 0.05], [PI / 2, 0, 0]], ...Array.from({ length: 12 }, (_, i) => [box(0.035, i % 3 ? 0.08 : 0.15, 0.02), I.BLACK, [Math.sin((i * PI) / 6) * 0.55, Math.cos((i * PI) / 6) * 0.55, 0.14], [0, 0, (-i * PI) / 6]])]));
  W.hh = [hand(0.06, 0.4, I.BLACK), hand(0.045, 0.56, I.BLACK), hand(0.02, 0.6, I.RED)];
  k.add(W.clock);
  W.kit = k;

  const s = new T.Group();
  s.add(mk([[plane(160, 160), I.BG0, [0, -0.002, 0], [-PI / 2, 0, 0]]], { nocast: true }));
  W.flr = s;
  const tr = new T.Group();
  tr.add(mk([[box(17, 0.9, 2.2), I.FLOOR, [0, 0.45, -3.8]], [box(19, 1.8, 2.2), I.FLOOR, [0, 0.9, -6.0]], [box(21, 2.7, 2.2), I.FLOOR, [0, 1.35, -8.2]],
    ...[0, 1, 2].flatMap((i) => [[box(17 + 2 * i, 0.16, 0.06), I.FLOOR2, [0, 0.9 * (i + 1) - 0.1, -2.68 - 2.2 * i]]])]));
  W.tier = tr;
  W.pod = mk([[rb(5.0, 0.34, 3.2, 0.12), I.BREAD, [0, 0.17, 0]], [cyl(0.16, 0.16, 0.36, 20), I.BROWN, [2.1, 0.17, -1.1]], [box(4.4, 0.02, 0.03), I.BROWN, [-0.1, 0.345, 0.6]], [box(3.8, 0.02, 0.03), I.BROWN, [0.2, 0.345, 1.0]], [box(4.0, 0.02, 0.03), I.BROWN, [0, 0.345, -0.4]]]);

  W.line = new Pool([[box(1, 1, 1), I.LINE]], 60, { flat: true });
  W.fold = new Pool([[cyl(0.5, 0.5, 1, 14, true), I.RED]], 64, { side: T.DoubleSide });
  W.trim = new Pool([[cyl(0.52, 0.52, 1, 14, true), I.GOLD]], 64, { side: T.DoubleSide });
  W.back = mk([[plane(160, 90), I.BG0, [0, 20, 0]]], { nocast: true });
  W.wig2 = new T.Mesh(W.mg.wig.geometry, mat());
  W.wig2.frustumCulled = false;
  scene.add(W.back, W.wig2);
  scene.add(k, s, tr, W.pod, W.line.m, W.fold.m, W.trim.m);

  W.cone = mk([[new T.ConeGeometry(1, 1, 40, 1, true), I.CREAM, [0, -0.5, 0]]], { flat: true, nocast: true, side: T.DoubleSide });
  W.spot = mk([[disc(1, 60), I.CREAM, [0, 0, 0], [-PI / 2, 0, 0]]], { nocast: true });
  W.flame = Array.from({ length: 10 }, () => mk([[lathes([[0, 0], [0.07, 0.04], [0.1, 0.12], [0.06, 0.25], [0, 0.42]], 16, 14), I.ORANGE], [lathes([[0, 0], [0.05, 0.03], [0.06, 0.08], [0.03, 0.15], [0, 0.24]], 14, 12), I.GOLD, [0, 0.01, 0.07]]], { flat: true, nocast: true, blob: true }));
  W.stove = mk([[cyl(0.95, 1.05, 0.2, 30), I.CHD, [0, 0.1, 0]], [tor(0.72, 0.06), I.BLACK, [0, 0.24, 0], [PI / 2, 0, 0]], ...[0, 1, 2, 3].map((i) => [box(1.7, 0.06, 0.07), I.BLACK, [0, 0.52, 0], [0, (i * PI) / 4, 0]])]);
  W.big = mk([[cyl(1.9, 1.75, 1.9, 48, true), I.CHM, [0, 0.95, 0]], [tor(1.9, 0.07, PI * 2, 48), I.CHM, [0, 1.9, 0], [PI / 2, 0, 0]], [disc(1.88, 48), I.CREAM, [0, 1.7, 0], [-PI / 2, 0, 0]], [cap(0.12, 0.6), I.BLACK, [2.2, 1.5, 0], [PI / 2, 0, 0]], [cap(0.12, 0.6), I.BLACK, [-2.2, 1.5, 0], [PI / 2, 0, 0]]], { side: T.DoubleSide });
  scene.add(W.cone, W.spot, W.stove, W.big, ...W.flame);

  W.t3 = new Txt(scene, 14);
  W.tx = new Txt(over, 40);
  W.ledw = Array.from({ length: 9 }, () => new Led(8, 0.4, 360, 18));
  W.ledw.forEach((l) => over.add(l.m));
  W.hq = new Pool([[plane(1, 1), I.BG0]], 60, { flat: true, side: T.DoubleSide });
  over.add(W.hq.m);
  W.all = [W.back, W.wig2, k, s, tr, W.pod, W.cone, W.spot, W.stove, W.big, ...W.flame, W.mg.g, W.bt.g, W.fr.g, ...W.rigs.map((r) => r.g), ...W.ledw.map((l) => l.m)];
  W.pools = [...Object.values(W.P), W.line, W.fold, W.trim, W.hq];

  const F0 = () => ({ pal: "day", bg: [0, 8, 0, 1], bi: [I.BG0, I.BG1], bo: [0, 0], mis: [1.6, -1.1], line: 1, iris: [0, 0, 9, 0], irisInk: I.BLACK, sun: [0.45, 0.9, 0.62], shr: 11, sht: [0, 1, -2], tick: 0 });
  const v = new T.Vector3();
  W.begin = (p) => {
    for (const o of W.all) o.visible = false;
    for (const q of W.pools) q.reset();
    W.t3.reset();
    W.tx.reset();
    W.F = F0();
    W.F.tick = (Math.floor(p / 2) % 64) / 64;
    W.p = p;
    W.grips.visible = true;
    W.flr.visible = true;
    W.flr.position.set(0, 0, 0);
    W.tier.position.set(0, 0, 0);
    W.pod.position.set(0, 0, 0);
    W.back.position.set(0, 0, -6);
    W.stove.position.set(0, 0, 0);
    W.stove.scale.setScalar(1);
    W.wig2.position.set(0, 0, 0);
    W.wig2.rotation.set(0, 0, 0);
    W.wig2.scale.setScalar(1);
    W.mg.shine.visible = W.mg.glass.visible = true;
    W.mg.door.visible = true;
    if (W.bt.g.parent !== scene) scene.add(W.bt.g);
    W.mg.door.children[1].visible = true;
  };
  W.end = () => {
    for (const q of W.pools) q.end();
    W.t3.end();
    W.tx.end();
  };
  W.look = (pos, tg, fov = 34, roll = 0, jit = 1) => {
    if (W.calm) jit = roll = 0;
    const p = W.p, a = W.asp, f = (fov * PI) / 180, j = (n) => (Math.sin(p * 0.19 + n * 4) + Math.sin(p * 0.43 + n * 9) * 0.5) * 0.012 * jit;
    const base = Math.tan(f / 2) * (a < 1.6 ? Math.pow(1.6 / a, a < 1 ? 0.78 : 0.9) : 1);
    cam.fov = (2 * Math.atan(base) * 180) / PI;
    cam.position.set(pos[0] + j(1) * Math.max(1, Math.abs(pos[2]) * 0.3), pos[1] + j(2) * 1.4, pos[2] + j(3));
    cam.up.set(0, 1, 0);
    cam.lookAt(v.set(tg[0] + j(4), tg[1] + j(5), tg[2]));
    cam.rotateZ(roll + j(6) * 0.25);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
  };
  W.punch = (p, a = 0.035) => (W.calm ? 1 : 1 - a * Math.exp(-kick(p).age / 0.075));
  W.inOven = (o) => {
    if (W.bt.g.parent !== W.mg.r) W.mg.r.add(W.bt.g);
    W.bt.pose({ x: -0.45, y: 0.33, z: 0.0, s: 0.98, ...o });
  };
  W.setClock = (h) => {
    W.hh[0].rotation.z = (-h / 12) * PI * 2;
    W.hh[1].rotation.z = -(h % 1) * PI * 2;
    W.hh[2].rotation.z = -Math.floor((h * 3600) % 60) / 60 * PI * 2;
  };
  W.dance = (i, kind, p, x, z, ry, s = 1, o = {}) => {
    const r = W.rigs[i], h = o.h, L = 0.78 + h.bob, y = o.y || 0;
    r.g.visible = true;
    r.g.position.set(x, y, z);
    r.g.rotation.set(0, ry + h.yaw * 0.6, h.lean);
    r.g.scale.setScalar(s);
    const w = { toaster: [0.42, 0.72, 0.5], blend: [0.26, 0.48, 0.35], rice: [0.4, 0.68, 0.4], kettle: [0.3, 0.6, 0.35] }[kind];
    r.l.o.hip = w[0];
    r.l.o.sh = w[1];
    r.l.legs(true, L + 0.05, h.feet, w[0], 0.8);
    r.l.arms(true, L + w[2], h.hands.map((q) => [q[0] * 0.8, q[1] * 0.8, q[2] * 0.8, q[3], q[4]]), 0.8);
    const yy = y + L * s, rr = ry + h.yaw * 0.6;
    if (kind === "toaster") act.toaster(W.P, p, x, yy, z, rr, s, i);
    if (kind === "blend") act.blend(W.P, p, x, yy, z, rr, s);
    if (kind === "rice") act.rice(W.P, p, x, yy, z, rr, s, i);
    if (kind === "kettle") act.kettle(W.P, p, x, yy, z, rr, s, "brs", i);
  };
  W.orch = (p, o = {}) => {
    const P = W.P, { fin = false, low = true, y = 0 } = o;
    W.tier.visible = true;
    for (let i = 0; i < 6; i++) {
      act.loaf(P, p, -7 + i * 1.05, 0.9 + y, -3.7, 0.25 - i * 0.05, 0.98, "vln", i);
      act.loaf(P, p, 7 - i * 1.05, 0.9 + y, -3.7, -0.25 + i * 0.05, 0.98, "vla", i + 6);
    }
    for (let i = 0; i < 6; i++) act.kettle(P, p, (i < 3 ? -5.9 + i * 1.75 : 2.4 + (i - 3) * 1.75), 1.8 + y, -6.0, i < 3 ? -0.55 : PI + 0.55, 0.98, "brs", i);
    for (let i = 0; i < 3; i++) act.pot(P, p, (i - 1) * 2.0, 2.7 + y, -8.2, 0.98, i);
    act.lids(P, p, 5.0, 3.9 + y, -8.2, 1);
    if (fin) for (const [i, x] of [-7.6, -4.6, 4.6, 7.6].entries()) act.rice(P, p, x, (Math.abs(x) > 5 ? 2.7 : 2.7) + y, -8.0, x < 0 ? 0.2 : -0.2, 1.1, i);
    if (low) for (const [i, x] of [4.5, 5.7].entries()) act.loaf(P, p, x, y, -1.7 + i * 0.5, -0.35, 1.5, "vc", i + 12);
    if (low) act.toaster(P, p, -4.9, y, -1.2, 0.4, 1.15);
    if (low) for (const i of [0, 1]) act.shak(P, p, -6.7 + i * 0.7, 0.3 + y, -1.3, 1.3, i);
    if (o.fish) for (let i = 0; i < 7; i++) act.fish(P, p, (i - 3) * 2.1, 6.3 - Math.abs(i - 3) * 0.35 + y, -5.2, i < 3 ? 0.2 : i > 3 ? PI - 0.2 : 0, 0.9, i);
  };
  W.curtain = (c, z = 3.2, h = W.asp < 1.1 ? 24 : 8.5) => {
    const n = 14;
    for (const s of [-1, 1]) for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n, wdt = mix(0.42, 0.86, c), x = s * (10.8 - (n - 1 - i) * 0 - mix(3.6, 10.9, c) * (1 - t) - 0), xx = s * mix(11.6 - 3.4 * (1 - t), 11.6 - 11.7 * (1 - t), c);
      W.fold.add(M(xx, h / 2 + 0.1, z + (i % 2) * 0.22, 0, 0, 0, wdt * 1.25, h, 0.9), -1);
      W.trim.add(M(xx, 0.32, z + (i % 2) * 0.22, 0, 0, 0, wdt * 1.25, 0.32, 0.9), -1);
    }
  };
  W.quad = (x, y, w, h, ink, rot = 0, z = 0) => W.hq.add(M(x, y, z, 0, 0, rot, w, h, 1), ink);
  return W;
}
