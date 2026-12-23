import * as T from "three";
import { C, clamp, lerp, sin, PI } from "./core.js";
import { felt, knit, furry, fur, ball, tube, cyl, cone, rbox, tint, merge, mesh, plastic, chrome, M } from "./felt.js";

const bead = new T.MeshStandardMaterial({ color: 0x120c0a, roughness: 0.08, metalness: 0, envMapIntensity: 1.6 });
const thread = felt(0x4a2a24, { fuzz: 0.2, scale: 3 });
const group = (parent, p = [0, 0, 0]) => {
  const g = new T.Group();
  g.position.set(...p);
  parent.add(g);
  return g;
};
const lathe = (pts, n = 48) => {
  const c = new T.CatmullRomCurve3(pts.map(([r, y]) => new T.Vector3(r, y, 0)), false, "centripetal");
  return new T.LatheGeometry(c.getSpacedPoints(36).map((v) => new T.Vector2(Math.max(0, v.x), v.y)), n, PI);
};

export function makeRabbit() {
  const root = new T.Group(), sq = group(root);
  const F = { len: 0.12, dens: 27 };
  const body = group(sq);
  body.add(furry(merge([ball([0, 0.82, 0], [0.86, 0.84, 0.78]), ball([0, 0.62, 0.12], [0.8, 0.6, 0.72])]), C.milk, F));
  const tail = furry(ball([0, 0.5, -0.82], 0.3), C.milk, F);
  body.add(tail);
  const feet = [-1, 1].map((s) => {
    const f = group(sq, [s * 0.5, 0.28, 0.62]);
    f.add(furry(ball([0, 0, 0.1], [0.32, 0.36, 0.42]), C.milk, { ...F, bald: [[0, 0.04, 0.5, 0.24]] }));
    const pad = mesh(merge([ball([0, -0.04, 0.5], [0.17, 0.15, 0.06], undefined, 0.6), ...[-1, 0, 1].map((k) => ball([k * 0.13, 0.17 - Math.abs(k) * 0.04, 0.48], [0.058, 0.065, 0.05], undefined, 0.5))]), felt(C.pink, { fuzz: 0.4 }));
    f.add(pad);
    return f;
  });
  const arms = [-1, 1].map((s) => {
    const a = group(sq, [s * 0.66, 1.28, 0.22]);
    a.add(furry(ball([0, -0.34, 0], [0.22, 0.44, 0.24]), C.milk, F));
    return a;
  });
  const ribbon = group(sq, [0, 1.42, 0.62]);
  ribbon.add(mesh(merge([ball([-0.27, 0, 0], [0.27, 0.17, 0.09], [0, 0, 0.35]), ball([0.27, 0, 0], [0.27, 0.17, 0.09], [0, 0, -0.35]), ball([0, 0, 0.03], 0.1), tube([[-0.04, 0, 0], [-0.12, -0.2, 0.05], [-0.16, -0.38, 0.03]], 0.05, 10, 6), tube([[0.04, 0, 0], [0.12, -0.2, 0.05], [0.17, -0.36, 0.03]], 0.05, 10, 6)]), felt(C.custard)));
  const head = group(sq, [0, 1.5, 0]);
  head.add(furry(merge([ball([0, 0.62, 0], [1.1, 0.92, 0.95]), ball([0, 0.4, 0.42], [0.66, 0.44, 0.56])]), C.milk, { ...F, bald: [[-0.44, 0.67, 0.93, 0.2], [0.44, 0.67, 0.93, 0.2], [0, 0.56, 1.0, 0.15], [0, 0.42, 1.0, 0.21]] }));
  const blush = felt(C.pink, { fuzz: 0.5, mottle: 0.4 });
  head.add(mesh(merge([-1, 1].map((s) => ball([s * 0.74, 0.38, 0.7], [0.19, 0.125, 0.07], [0, s * 0.78, 0]))), blush));
  head.add(mesh(merge([ball([0, 0.56, 1.03], [0.115, 0.08, 0.07])]), felt(0xf2688f)));
  head.add(mesh(merge([tube([[0, 0.5, 1.06], [0, 0.43, 1.07]], 0.02, 4, 6), tube([[0, 0.43, 1.07], [-0.07, 0.37, 1.055], [-0.16, 0.4, 1.02]], 0.02, 10, 6), tube([[0, 0.43, 1.07], [0.07, 0.37, 1.055], [0.16, 0.4, 1.02]], 0.02, 10, 6)]), thread));
  const open = group(head), shut = group(head);
  for (const s of [-1, 1]) {
    open.add(mesh(ball([s * 0.44, 0.67, 0.93], [0.12, 0.135, 0.08], [0, s * 0.4, 0]), bead));
    shut.add(mesh(tube([[s * 0.58, 0.64, 0.92], [s * 0.45, 0.75, 1.0], [s * 0.31, 0.64, 1.01]], 0.028, 12, 6), thread));
  }
  const ears = [-1, 1].map((s) => {
    const segs = [];
    let par = group(head, [s * 0.42, 1.36, -0.05]);
    const len = 0.46, w = [0.2, 0.27, 0.24, 0.15];
    for (let i = 0; i < 3; i++) {
      const g = i ? group(par, [0, len, 0]) : par;
      const a = w[i], b = w[i + 1];
      const pts = i === 2 ? [[a, 0], [a * 0.95, len * 0.4], [b, len * 0.85], [0.001, len * 1.12]] : [[a * 0.92, -0.06], [(a + b) / 2 + 0.01, len * 0.5], [b * 0.96, len + 0.05]];
      const lg = lathe(pts, 24);
      lg.applyMatrix4(M([0, 0, 0], [1, 1, 0.52]));
      g.add(furry(lg, C.pink, { len: 0.085, dens: 30 }));
      const ig = lg.clone().applyMatrix4(M([0, 0.02, 0.085], [0.58, 0.96, 0.55]));
      g.add(mesh(ig, felt(0xe85f86, { fuzz: 0.5 })));
      segs.push(g);
      par = g;
    }
    return segs;
  });
  const tag = group(body, [0.82, 0.62, -0.1]);
  tag.add(mesh(rbox(0.05, 0.3, 0.24, 0.02, [0.06, 0, 0], [0, 0, -0.5]), felt(C.tomato)));
  return {
    root,
    pose({ p = [0, 0, 0], r = [0, 0, 0], s = 1, sq: k = 0, head: h = [0, 0, 0], ear = [0, 0], flop = 0, arm = [0.25, 0.25], fwd = [0, 0], foot = [0, 0], eye = "open", lean = 0 } = {}) {
      root.position.set(...p);
      root.rotation.set(...r);
      root.scale.setScalar(s);
      sq.scale.set(1 + k * 0.5, 1 - k, 1 + k * 0.5);
      sq.rotation.z = lean;
      head.rotation.set(...h);
      ears.forEach((g, i) => {
        const d = i ? -1 : 1, b = ear[i] ?? 0, f = Array.isArray(flop) ? flop[i] : flop;
        g[0].rotation.set(-0.12 + b * 0.35, 0, d * (0.16 + f * 0.7));
        g[1].rotation.set(-0.05 + b * 0.6, 0, d * f * 0.8);
        g[2].rotation.set(-0.05 + b * 0.75, 0, d * f * 0.75);
      });
      arms.forEach((a, i) => a.rotation.set(-fwd[i] - 0.25, 0, (i ? 1 : -1) * arm[i]));
      feet.forEach((f, i) => f.rotation.set(-0.25 + foot[i], (i ? 1 : -1) * 0.22, 0));
      open.visible = eye === "open";
      shut.visible = eye !== "open";
      shut.scale.y = 1;
      return root;
    },
  };
}

export function makePenguin() {
  const root = new T.Group(), sq = group(root);
  const navy = { cols: 52, rows: 24 };
  const body = group(sq);
  const bg = lathe([[0.001, 0.1], [0.6, 0.12], [1.0, 0.55], [1.06, 1.0], [0.93, 1.5], [0.7, 1.95], [0.5, 2.15]]);
  body.add(mesh(bg, knit(C.navy, { ...navy, mask: 2 })));
  body.add(mesh(cone(0.26, 0.5, [0, 0.36, -1.02], [-2.1, 0, 0]), knit(C.navy, { cols: 16, rows: 6 })));
  const orange = felt(0xf5a623, { fuzz: 0.4 });
  const feet = [-1, 1].map((s) => {
    const f = group(sq, [s * 0.46, 0.1, 0.35]);
    f.add(mesh(merge([ball([0, 0, 0.12], [0.3, 0.12, 0.4]), ...[-1, 0, 1].map((k) => ball([k * 0.17, 0, 0.45 - Math.abs(k) * 0.05], [0.115, 0.1, 0.16], undefined, 0.6))]), orange));
    return f;
  });
  const fl = [-1, 1].map((s) => {
    const o = group(sq, [s * 0.8, 1.72, 0]);
    const g = lathe([[0.001, 0.12], [0.2, 0.02], [0.27, -0.35], [0.24, -0.75], [0.13, -1.05], [0.001, -1.15]].reverse(), 28);
    g.applyMatrix4(M([0, 0, 0], [0.42, 1, 1]));
    o.add(mesh(g, knit(C.navy, { cols: 18, rows: 14 })));
    return o;
  });
  const head = group(sq, [0, 2.02, 0]);
  head.add(mesh(new T.SphereGeometry(1, 56, 40).applyMatrix4(M([0, 0.52, 0], [1.05, 0.92, 0.98])), knit(C.navy, { cols: 54, rows: 26, mask: 1 })));
  const tuft = mesh(merge([0, 1, 2].map((k) => tube([[(k - 1) * 0.04, 1.4, 0], [(k - 1) * 0.1, 1.56, 0.02], [(k - 1) * 0.19, 1.66 - Math.abs(k - 1) * 0.05, -0.03]], 0.035, 8, 6))), felt(C.navy, { scale: 2 }));
  head.add(tuft);
  const beakU = group(head, [0, 0.42, 0.93]), beakL = group(head, [0, 0.39, 0.93]);
  beakU.add(mesh(new T.SphereGeometry(1, 24, 14, 0, PI * 2, 0, PI / 2).applyMatrix4(M([0, 0, 0.06], [0.23, 0.17, 0.3])), orange));
  beakL.add(mesh(new T.SphereGeometry(1, 24, 14, 0, PI * 2, PI / 2, PI / 2).applyMatrix4(M([0, 0, 0.05], [0.2, 0.13, 0.27])), felt(0xe48f14, { fuzz: 0.3 })));
  const inMouth = mesh(ball([0, 0.4, 0.95], [0.17, 0.09, 0.17]), felt(0x7a1f22, { fuzz: 0 }), false);
  head.add(inMouth);
  const E = { open: group(head), shut: group(head), happy: group(head), sad: group(head), wide: group(head) };
  for (const s of [-1, 1]) {
    const x = s * 0.4;
    E.open.add(mesh(ball([x, 0.66, 0.9], [0.115, 0.13, 0.08], [0, s * 0.38, 0]), bead));
    E.wide.add(mesh(ball([x, 0.68, 0.9], [0.145, 0.165, 0.09], [0, s * 0.38, 0]), bead));
    E.shut.add(mesh(tube([[x - 0.13, 0.65, 0.93 - (s < 0 ? 0.05 : -0.01)], [x, 0.61, 0.97], [x + 0.13, 0.65, 0.93 - (s > 0 ? 0.05 : -0.01)]], 0.028, 12, 6), thread));
    E.happy.add(mesh(tube([[x - 0.14, 0.61, 0.93 - (s < 0 ? 0.05 : -0.01)], [x, 0.75, 0.95], [x + 0.14, 0.61, 0.93 - (s > 0 ? 0.05 : -0.01)]], 0.03, 12, 6), thread));
    E.sad.add(mesh(ball([x, 0.62, 0.92], [0.105, 0.115, 0.08], [0, s * 0.38, 0]), bead));
    E.sad.add(mesh(tube([[x - s * 0.13, 0.87, 0.93], [x + s * 0.02, 0.85, 0.92], [x + s * 0.15, 0.79, 0.86]], 0.026, 10, 6), felt(C.navy, { scale: 3 })));
  }
  const cheeks = mesh(merge([-1, 1].map((s) => ball([s * 0.68, 0.42, 0.79], [0.16, 0.11, 0.05], [0, s * 0.7, 0]))), felt(C.pink, { fuzz: 0.5 }));
  head.add(cheeks);
  const tears = mesh(merge([-1, 1].map((s) => ball([s * 0.5, 0.45, 0.93], [0.055, 0.085, 0.05]))), new T.MeshStandardMaterial({ color: 0x9fdcf0, roughness: 0.05, envMapIntensity: 1.5 }));
  head.add(tears);
  const ring = new T.TorusGeometry(0.6, 0.2, 14, 56).applyMatrix4(M([0, 0, 0], [1.08, 1.05, 1], [PI / 2, 0, 0]));
  const scarf = group(sq, [0, 1.98, 0]);
  scarf.add(mesh(ring, knit(C.custard, { cols: 60, rows: 12, bump: 0.05 })));
  const strip = (l) => new T.BoxGeometry(0.42, l, 0.12, 6, 8, 2).applyMatrix4(M([0, -l / 2, 0]));
  const t1 = group(scarf, [0.32, -0.05, 0.62]), t2 = group(t1, [0, -0.5, 0]);
  const sm = knit(C.custard, { cols: 7, rows: 8, bump: 0.05 });
  t1.add(mesh(strip(0.52), sm));
  t2.add(mesh(strip(0.5), sm));
  t2.add(mesh(merge([-2, -1, 0, 1, 2].map((k) => tube([[k * 0.08, -0.48, 0], [k * 0.085, -0.58, 0.01], [k * 0.09, -0.68, 0]], 0.028, 5, 5))), felt(C.custard, { scale: 2 })));
  const purse = group(sq, [-0.72, 0.95, 0.72]);
  const pf = group(purse);
  pf.add(mesh(merge([ball([0, -0.22, 0], [0.34, 0.28, 0.16])]), felt(C.tomato)));
  pf.add(mesh(merge([new T.TorusGeometry(0.24, 0.035, 8, 24, PI).applyMatrix4(M([0, -0.06, 0], [1, 0.55, 1])), ball([-0.045, 0.11, 0], 0.055, undefined, 0.5), ball([0.045, 0.11, 0], 0.055, undefined, 0.5)]), chrome(0xf0c25a, 0.25)));
  const strap = mesh(tube([[-0.72, 0.95, 0.74], [-0.3, 1.45, 0.86], [0.3, 1.85, 0.66], [0.62, 1.98, 0.1], [0.3, 1.9, -0.6], [-0.4, 1.4, -0.95], [-0.95, 1.05, -0.3], [-0.9, 0.95, 0.4], [-0.72, 0.95, 0.74]], 0.032, 60, 6), felt(0xb8301f));
  sq.add(strap);
  return {
    root, fl, head, purse,
    pose({ p = [0, 0, 0], r = [0, 0, 0], s = 1, sq: k = 0, head: h = [0, 0, 0], up = [0.15, 0.15], fwd = [0, 0], foot = [0, 0], eye = "open", beak = 0, blush = 0, tear = false, tail = 0, lean = 0, purse: pu = 0, bag = true } = {}) {
      root.position.set(...p);
      root.rotation.set(...r);
      root.scale.setScalar(s);
      sq.scale.set(1 + k * 0.5, 1 - k, 1 + k * 0.5);
      sq.rotation.z = lean;
      head.rotation.set(...h);
      fl.forEach((g, i) => {
        const d = i ? 1 : -1;
        g.rotation.set(-fwd[i], 0, d * up[i], "ZXY");
      });
      feet.forEach((g, i) => {
        g.rotation.x = -foot[i] * 0.7;
        g.position.y = 0.1 + Math.max(0, foot[i]) * 0.35;
        g.position.z = 0.35 + foot[i] * 0.3;
      });
      for (const n in E) E[n].visible = n === eye;
      beakU.rotation.x = -beak * 0.32;
      beakL.rotation.x = beak * 0.75;
      inMouth.visible = beak > 0.08;
      inMouth.scale.set(1.2, 0.6 + beak * 1.5, 1.05);
      inMouth.position.set(0, 0.4 * (1 - 0.6 - beak * 1.5) - beak * 0.045, -0.06);
      cheeks.visible = blush > 0.02;
      cheeks.scale.setScalar(1);
      tears.visible = !!tear;
      if (tear) tears.position.y = -(typeof tear === "number" ? tear : 0);
      t1.rotation.set(-0.25 - tail * 0.6, 0.15, 0.05);
      t2.rotation.set(0.2 - tail * 0.8, 0, 0);
      pf.rotation.set(0.1, 0.35, pu);
      purse.visible = strap.visible = bag;
      return root;
    },
  };
}

const K = 0x1a1210;
const eyes = (x, y, z, r = 0.09) => [-1, 1].map((s) => tint(ball([s * x, y, z], [r, r * 1.12, r * 0.7], undefined, 0.45), K));
const B = (c, p, s, r, d = 0.62) => tint(ball(p, s, r, d), c);
export const animals = {
  bear: () => { const a = 0xb87a3d, b = 0xf0cf98; return [B(a, [0, 0.8, 0], [0.85, 0.85, 0.75]), B(a, [0, 2.05, 0], [1.0, 0.9, 0.9], undefined, 0.8), B(a, [-0.72, 2.72, 0], [0.33, 0.33, 0.2]), B(a, [0.72, 2.72, 0], [0.33, 0.33, 0.2]), B(b, [-0.72, 2.72, 0.12], [0.2, 0.2, 0.14]), B(b, [0.72, 2.72, 0.12], [0.2, 0.2, 0.14]), B(b, [0, 1.82, 0.74], [0.42, 0.32, 0.3]), B(K, [0, 1.95, 1.03], [0.12, 0.085, 0.07], undefined, 0.45), B(b, [0, 0.8, 0.35], [0.58, 0.6, 0.46]), ...[-1, 1].flatMap((s) => [B(a, [s * 0.5, 0.25, 0.65], [0.32, 0.33, 0.42]), B(a, [s * 0.85, 1.15, 0.25], [0.22, 0.42, 0.24], [0.3, 0, s * 0.4])]), ...eyes(0.4, 2.15, 0.83)]; },
  frog: () => { const a = 0x5d9f4e, b = 0xe9efb0; return [B(a, [0, 0.75, 0], [0.9, 0.8, 0.8]), B(b, [0, 0.72, 0.32], [0.62, 0.6, 0.55]), B(a, [0, 1.85, 0.05], [1.15, 0.78, 0.92], undefined, 0.8), ...[-1, 1].flatMap((s) => [B(a, [s * 0.55, 2.5, 0.15], [0.36, 0.36, 0.34]), B(0xfff6e6, [s * 0.56, 2.52, 0.33], [0.25, 0.25, 0.2]), B(K, [s * 0.55, 2.52, 0.5], [0.12, 0.14, 0.07], undefined, 0.45), B(a, [s * 0.75, 0.22, 0.5], [0.4, 0.24, 0.5]), B(a, [s * 0.85, 1.05, 0.35], [0.18, 0.4, 0.2], [0.4, 0, s * 0.4]), B(0xf0928a, [s * 0.8, 1.7, 0.66], [0.17, 0.1, 0.09])]), tint(tube([[-0.45, 1.72, 0.93], [0, 1.6, 1.0], [0.45, 1.72, 0.93]], 0.03, 12, 5), 0x24401f)]; },
  chick: () => { const a = 0xffc93c; return [B(a, [0, 1.05, 0], [1.05, 1.08, 1.0], undefined, 0.85), B(0xf08a24, [0, 1.2, 1.05], [0.17, 0.11, 0.17]), ...[-1, 1].flatMap((s) => [B(a, [s * 1.0, 0.95, 0], [0.18, 0.4, 0.36], [0, 0, s * 0.35]), B(0xf08a24, [s * 0.35, 0.08, 0.35], [0.24, 0.1, 0.34])]), B(a, [0, 2.15, 0], [0.1, 0.22, 0.1], [0, 0, 0.3]), ...eyes(0.4, 1.42, 0.86)]; },
  cat: () => { const a = 0x5b7f86, b = 0xfff1dc; return [B(a, [0, 0.75, 0], [0.78, 0.8, 0.7]), B(a, [0, 1.95, 0], [1.05, 0.86, 0.88], undefined, 0.8), ...[-1, 1].flatMap((s) => [tint(cone(0.36, 0.6, [s * 0.66, 2.72, 0], [0, 0, -s * 0.28]), a), tint(cone(0.2, 0.36, [s * 0.655, 2.68, 0.17], [0, 0, -s * 0.28]), 0xf2a08c), B(b, [s * 0.18, 1.72, 0.8], [0.25, 0.19, 0.18]), B(a, [s * 0.42, 0.22, 0.6], [0.27, 0.25, 0.42]), B(a, [s * 0.74, 1.1, 0.28], [0.19, 0.4, 0.22], [0.35, 0, s * 0.35])]), B(0xe8412f, [0, 1.84, 0.95], [0.09, 0.06, 0.06], undefined, 0.45), B(b, [0, 0.8, 0.3], [0.5, 0.55, 0.45]), tint(tube([[0, 0.4, -0.7], [0.5, 0.5, -1.0], [0.8, 1.0, -0.95], [0.7, 1.5, -0.85]], 0.13, 20, 8), a), ...eyes(0.45, 2.04, 0.79)]; },
  octo: () => { const a = 0xe8412f; return [B(a, [0, 1.45, 0], [1.0, 1.05, 0.95], undefined, 0.85), ...[...Array(8)].map((_, i) => { const t = (i / 8) * PI * 2 + 0.39; return tint(tube([[sin(t) * 0.45, 0.65, Math.cos(t) * 0.45], [sin(t) * 0.8, 0.28, Math.cos(t) * 0.8], [sin(t) * 1.15, 0.16, Math.cos(t) * 1.15], [sin(t) * 1.3, 0.36, Math.cos(t) * 1.3]], 0.2, 12, 8), a); }), tint(new T.TorusGeometry(0.15, 0.07, 8, 18).applyMatrix4(M([0, 1.12, 0.98])), 0xffb199), ...eyes(0.36, 1.5, 0.87, 0.1)]; },
  seal: () => { const a = 0xe8eef0; return [B(a, [0, 0.72, -0.1], [0.95, 0.72, 1.15], undefined, 0.8), B(a, [0, 1.4, 0.55], [0.85, 0.75, 0.78], undefined, 0.8), ...[-1, 1].flatMap((s) => [B(a, [s * 0.95, 0.3, 0.3], [0.45, 0.12, 0.28], [0, s * 0.4, -s * 0.35]), B(a, [s * 0.32, 0.45, -1.3], [0.24, 0.12, 0.42], [0, -s * 0.4, 0]), B(0xffffff, [s * 0.15, 1.2, 1.25], [0.2, 0.16, 0.14])]), B(K, [0, 1.36, 1.36], [0.1, 0.07, 0.06], undefined, 0.45), ...eyes(0.34, 1.52, 1.17, 0.11)]; },
};
export const KINDS = Object.keys(animals);
export const animalGeo = (k) => merge(animals[k]());

export function makeClaw() {
  const root = new T.Group();
  const ch = chrome(), red = plastic(C.tomato), milk = plastic(C.milk);
  const wireG = new T.CylinderGeometry(0.06, 0.06, 1, 10).applyMatrix4(M([0, 0.5, 0]));
  const wire = mesh(wireG, chrome(0x9aa6a6, 0.35));
  root.add(wire);
  const hub = group(root);
  hub.add(mesh(new T.LatheGeometry([[0.001, 0.35], [0.22, 0.34], [0.26, 0.16], [0.75, 0.02], [0.95, -0.25], [0.98, -0.5]].map((v) => new T.Vector2(...v)).reverse(), 40), red));
  hub.add(mesh(cyl(0.99, 0.99, 0.2, [0, -0.6, 0], undefined, 40), milk));
  hub.add(mesh(new T.LatheGeometry([[0.98, -0.7], [0.9, -0.95], [0.6, -1.08], [0.001, -1.1]].map((v) => new T.Vector2(...v)).reverse(), 40), red));
  hub.add(mesh(cyl(0.16, 0.2, 0.3, [0, 0.42, 0]), ch));
  const lamps = [...Array(8)].map((_, i) => {
    const a = (i / 8) * PI * 2 + PI / 8, m = new T.Mesh(ball([sin(a) * 0.99, -0.6, Math.cos(a) * 0.99], 0.075, undefined, 0.4), new T.MeshBasicMaterial({ color: 0xffffff }));
    hub.add(m);
    return m;
  });
  const path = [[0, 0.1], [0.75, -0.35], [1.12, -1.0], [1.12, -1.75], [0.78, -2.3], [0.3, -2.62]];
  const cv = new T.CatmullRomCurve3(path.map(([x, y]) => new T.Vector3(x, y, 0))), N = 40, th = 0.075, L = [], R = [];
  for (let i = 0; i <= N; i++) {
    const p = cv.getPoint(i / N), t = cv.getTangent(i / N);
    L.push(new T.Vector2(p.x - t.y * th, p.y + t.x * th));
    R.push(new T.Vector2(p.x + t.y * th, p.y - t.x * th));
  }
  const ag = new T.ExtrudeGeometry(new T.Shape([...L, ...R.reverse()]), { depth: 0.42, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 2, steps: 1, curveSegments: 2 });
  ag.translate(0, 0, -0.21);
  const arms = [-1, 1].map((s) => {
    const a = group(hub, [s * 0.42, -0.95, 0]), f = group(a);
    f.scale.x = s;
    f.add(mesh(ag, ch));
    f.add(mesh(cyl(0.19, 0.19, 0.56, [0, 0.02, 0], [PI / 2, 0, 0]), milk));
    f.add(mesh(ball([0.36, -2.6, 0], [0.17, 0.12, 0.27], [0, 0, 0.6]), felt(C.tomato, { fuzz: 0.2 })));
    f.add(mesh(cyl(0.06, 0.06, 0.6, [1.12, -1.2, 0], [PI / 2, 0, 0]), chrome(0x888f8f, 0.4)));
    return a;
  });
  if (ch.side !== undefined) ch.side = T.DoubleSide;
  return {
    root,
    pose({ p = [0, 0, 0], s = 1, open = 0.3, wire: w = 6, swing = [0, 0], turn = 0, lit = 1, weak = 0 } = {}) {
      root.position.set(...p);
      root.scale.setScalar(s);
      wire.scale.y = w;
      wire.position.y = 0.5;
      root.rotation.set(swing[1], 0, swing[0]);
      hub.rotation.y = turn;
      arms.forEach((a, i) => (a.rotation.z = (i ? 1 : -1) * (lerp(-0.12, 0.62, open) + weak * (i ? 0.08 : -0.02))));
      lamps.forEach((l, i) => {
        const v = typeof lit === "function" ? lit(i) : lit;
        l.material.color.set(C.custard).multiplyScalar(0.15 + v * 2.2);
      });
      return root;
    },
  };
}
export const sit = (y = 0, seed = 0) => ({ p: [0, y, 0], head: [0, 0, sin(seed) * 0.05] });
export { clamp };
