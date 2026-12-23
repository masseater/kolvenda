import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const FIRE = [0, 4, 2, 5, 1, 3];
export const PHASE = [0, 480, 240, 600, 120, 360].map((d) => (d * Math.PI) / 180);
export const PITCH = 1.28;
export const R = 0.56;
export const L = 1.95;
export const BORE = 0.52;
export const DECK = R + L + 0.52;
export const X = (i) => (i - 2.5) * PITCH;

const lathe = (pts, seg = 96, a = 0, b = Math.PI * 2) => new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(p[0], p[1])), seg, a, b);
const alongX = (g) => g.rotateZ(-Math.PI / 2);

function webShape() {
  const s = new THREE.Shape();
  const cw = 0.92;
  const a = 1.02;
  s.absarc(0, 0, cw, -Math.PI / 2 - a, -Math.PI / 2 + a, false);
  s.bezierCurveTo(0.62, -0.12, 0.42, 0.18, 0.345, R - 0.02);
  s.absarc(0, R, 0.345, 0, Math.PI, false);
  s.bezierCurveTo(-0.42, 0.18, -0.62, -0.12, Math.cos(-Math.PI / 2 - a) * cw, Math.sin(-Math.PI / 2 - a) * cw);
  return s;
}

function extr(shape, depth, bevel, seg = 40, bs = 3) {
  const g = new THREE.ExtrudeGeometry(shape, { depth: depth - 2 * bevel, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: bs, curveSegments: seg });
  g.translate(0, 0, -depth / 2 + bevel);
  return g;
}

function rodGeometry() {
  const o = new THREE.Shape();
  o.moveTo(0.2, 0.3);
  o.bezierCurveTo(0.16, 0.6, 0.12, 1.2, 0.115, L - 0.2);
  o.absarc(0, L, 0.215, -1.0, Math.PI + 1.0, false);
  o.bezierCurveTo(-0.12, 1.2, -0.16, 0.6, -0.2, 0.3);
  o.absarc(0, 0, 0.385, Math.PI - 0.95, 2 * Math.PI + 0.95, false);
  const b = new THREE.Path();
  b.absarc(0, 0, 0.235, 0, Math.PI * 2, true);
  const c = new THREE.Path();
  c.absarc(0, L, 0.135, 0, Math.PI * 2, true);
  const p = new THREE.Path();
  p.moveTo(0.095, 0.52);
  p.lineTo(-0.095, 0.52);
  p.lineTo(-0.058, L - 0.34);
  p.lineTo(0.058, L - 0.34);
  p.closePath();
  o.holes.push(b, c, p);
  const rim = extr(o, 0.26, 0.018);
  const w = new THREE.Shape();
  w.moveTo(0.12, 0.45);
  w.lineTo(-0.12, 0.45);
  w.lineTo(-0.08, L - 0.3);
  w.lineTo(0.08, L - 0.3);
  const web = extr(w, 0.09, 0.005);
  const bolts = [];
  for (const s of [-1, 1]) {
    const g = new THREE.CylinderGeometry(0.052, 0.052, 0.62, 6);
    g.translate(s * 0.335, -0.02, 0);
    bolts.push(g.toNonIndexed());
    const h = new THREE.BoxGeometry(0.15, 0.36, 0.2);
    h.translate(s * 0.335, -0.02, 0);
    bolts.push(h.toNonIndexed());
  }
  return mergeGeometries([rim, web, ...bolts].map(clean)).rotateY(Math.PI / 2);
}

function clean(g) {
  const n = g.index ? g.toNonIndexed() : g;
  for (const k of Object.keys(n.attributes)) if (!['position', 'normal'].includes(k)) n.deleteAttribute(k);
  return n;
}

function pistonGeometry() {
  const r = BORE - 0.012;
  const t = 0.46;
  const g = 0.035;
  const p = [[0, t - 0.05], [r * 0.62, t - 0.05], [r * 0.7, t], [r - 0.02, t], [r, t - 0.02]];
  for (const y of [t - 0.09, t - 0.17, t - 0.25]) p.push([r, y], [r - g, y], [r - g, y - 0.035], [r, y - 0.035]);
  p.push([r, -0.32], [r - 0.02, -0.34], [r - 0.07, -0.34], [r - 0.07, 0.05], [0, 0.12]);
  return lathe(p.reverse(), 120);
}

function linerGeometry() {
  const i = BORE;
  const o = BORE + 0.075;
  const y0 = DECK - 1.72;
  const y1 = DECK;
  const pts = [[i, y0], [i, y1], [o + 0.05, y1], [o + 0.05, y1 - 0.08], [o, y1 - 0.08], [o, y0], [i, y0]];
  return lathe(pts.reverse(), 72, Math.PI * 0.5 + 0.02, Math.PI - 0.04);
}

function cutGeometry() {
  const i = BORE;
  const o = BORE + 0.075;
  const y0 = DECK - 1.72;
  const y1 = DECK;
  const g = [];
  for (const s of [-1, 1]) {
    const h = new THREE.Shape();
    [[i, y0], [i, y1], [o + 0.05, y1], [o + 0.05, y1 - 0.08], [o, y1 - 0.08], [o, y0]].forEach(([x, y], k) => (k ? h.lineTo(x * s, y) : h.moveTo(x * s, y)));
    const c = clean(new THREE.ShapeGeometry(h));
    const n = c.attributes.normal;
    for (let k = 0; k < n.count; k++) n.setXYZ(k, 0, 0, 1);
    c.translate(0, 0, 0.003 - Math.sin(0.02) * o);
    g.push(c);
  }
  return mergeGeometries(g);
}

function valveGeometry() {
  return lathe([[0, 0], [0.185, 0], [0.19, 0.02], [0.15, 0.055], [0.045, 0.14], [0.028, 0.3], [0.028, 1.12], [0, 1.12]], 40);
}

function springGeometry() {
  class H extends THREE.Curve {
    getPoint(t) {
      const a = t * Math.PI * 2 * 6;
      return new THREE.Vector3(Math.cos(a) * 0.095, t, Math.sin(a) * 0.095);
    }
  }
  return new THREE.TubeGeometry(new H(), 120, 0.017, 6, false);
}

function camGeometry() {
  const s = new THREE.Shape();
  const b = 0.12;
  const n = 0.055;
  const h = 0.2;
  s.absarc(0, 0, b, Math.PI, Math.PI * 2, false);
  s.bezierCurveTo(b, 0.07, n + 0.03, h - 0.02, n, h);
  s.absarc(0, h, n, 0, Math.PI, false);
  s.bezierCurveTo(-n - 0.03, h - 0.02, -b, 0.07, -b, 0);
  return extr(s, 0.12, 0.008, 18, 1).rotateY(Math.PI / 2);
}

function flywheelGeometry() {
  const s = new THREE.Shape();
  const teeth = 96;
  const r0 = 1.32;
  const r1 = 1.39;
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const d = (Math.PI * 2) / teeth;
    for (const [k, r] of [[0, r0], [0.22, r0], [0.36, r1], [0.62, r1], [0.76, r0]]) {
      const x = Math.cos(a + d * k) * r;
      const y = Math.sin(a + d * k) * r;
      i === 0 && k === 0 ? s.moveTo(x, y) : s.lineTo(x, y);
    }
  }
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const h = new THREE.Path();
    h.absarc(Math.cos(a) * 0.84, Math.sin(a) * 0.84, 0.2, 0, Math.PI * 2, true);
    s.holes.push(h);
  }
  const g = clean(extr(s, 0.2, 0.012, 32));
  const bolts = [g];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const c = clean(new THREE.CylinderGeometry(0.06, 0.06, 0.34, 6).rotateX(Math.PI / 2));
    c.translate(Math.cos(a) * 0.36, Math.sin(a) * 0.36, 0);
    bolts.push(c);
  }
  const hub = clean(new THREE.CylinderGeometry(0.5, 0.5, 0.27, 72).rotateX(Math.PI / 2));
  bolts.push(hub);
  return mergeGeometries(bolts).rotateY(Math.PI / 2);
}

export const pistonY = (a) => R * Math.cos(a) + Math.sqrt(L * L - (R * Math.sin(a)) ** 2);

export function camLift(theta, phase, center) {
  let d = ((theta - phase - center) / 2) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  const w = 1.02;
  return Math.abs(d) < w ? 0.5 * (1 + Math.cos((d / w) * Math.PI)) * 0.2 : 0;
}

export function buildEngine(mat) {
  const root = new THREE.Group();
  const crank = new THREE.Group();
  root.add(crank);
  const web = extr(webShape(), 0.17, 0.02, 44, 2).rotateY(Math.PI / 2);
  const parts = { pistons: [], rods: [], liners: [], valves: [], springs: [], cams: [], webs: [], root, crank, chambers: [] };
  const all = [];
  parts.all = all;
  const add = (p, g, m, name, cyl = -1) => {
    const o = new THREE.Mesh(g, Array.isArray(m) ? m[cyl] : m);
    o.kind = name;
    o.cyl = cyl;
    all.push(o);
    o.castShadow = o.receiveShadow = true;
    o.name = name;
    p.add(o);
    return o;
  };
  const mainJ = alongX(new THREE.CylinderGeometry(0.25, 0.25, 0.44, 64));
  const pinJ = alongX(new THREE.CylinderGeometry(0.225, 0.225, 0.36, 64));
  const pg = pistonGeometry();
  const rg = rodGeometry();
  const lg = linerGeometry();
  const kg = cutGeometry();
  const vg = valveGeometry();
  const sg = springGeometry();
  const cg = camGeometry();
  const wp = alongX(new THREE.CylinderGeometry(0.13, 0.13, 0.84, 40));
  for (let i = 0; i < 6; i++) {
    const x = X(i);
    const a = -PHASE[i];
    for (const s of [-1, 1]) {
      const w = add(crank, web, mat.crank, 'web', i);
      w.position.x = x + s * 0.255;
      w.rotation.x = a;
      parts.webs.push(w);
    }
    const pj = add(crank, pinJ, mat.journal, 'pin', i);
    pj.position.set(x, R * Math.cos(a), R * Math.sin(a));
    const rod = add(root, rg, mat.rod, 'rod', i);
    rod.position.x = x;
    parts.rods.push(rod);
    const p = new THREE.Group();
    p.position.x = x;
    root.add(p);
    add(p, pg, mat.piston, 'piston', i);
    add(p, wp, mat.journal, 'wrist', i);
    parts.pistons.push(p);
    const l = new THREE.Group();
    root.add(l);
    add(l, lg, mat.liner, 'liner', i);
    add(l, kg, mat.cut, 'cut', i);
    l.position.x = x;
    parts.liners.push(l);
    parts.chambers.push(new THREE.Vector3(x, DECK - 0.02, 0));
    for (const [z, kind] of [[-0.24, 0], [0.24, 1]]) {
      for (const dx of [-0.21, 0.21]) {
        const v = add(root, vg, mat.valve, 'valve', i);
        v.position.set(x + dx, DECK + 0.02, z);
        v.userData = { cyl: i, kind };
        const s = add(root, sg, mat.spring, 'spring', i);
        s.position.set(x + dx, DECK + 0.62, z);
        s.userData = v.userData;
        const c = add(root, cg, mat.crank, 'cam', i);
        c.position.set(x + dx, DECK + 1.34, z);
        c.userData = v.userData;
        parts.valves.push(v);
        parts.springs.push(s);
        parts.cams.push(c);
      }
    }
  }
  for (let i = 0; i <= 6; i++) {
    const m = add(crank, mainJ, mat.journal, 'main');
    m.position.x = X(i) - PITCH / 2;
  }
  parts.camshafts = [-0.24, 0.24].map((z) => {
    const s = add(root, alongX(new THREE.CylinderGeometry(0.062, 0.062, PITCH * 6.2, 32)), mat.journal, 'camshaft');
    s.position.set(0, DECK + 1.34, z);
    return s;
  });
  const fw = add(crank, flywheelGeometry(), mat.crank, 'flywheel');
  fw.position.x = X(5) + PITCH * 0.86;
  parts.flywheel = fw;
  parts.set = (theta, ex = [0, 0, 0, 0, 0, 0], push = [0, 0, 0, 0, 0, 0]) => {
    const m = ex.reduce((a, b) => a + b, 0) / 6;
    crank.rotation.x = theta;
    crank.position.y = -m * 1.5;
    for (let i = 0; i < 6; i++) {
      const a = theta - PHASE[i];
      const e = ex[i];
      const k = Math.min(1, e * 6);
      const y = pistonY(a);
      parts.pistons[i].position.y = y + e * 1.6 - push[i];
      const cy = R * Math.cos(a);
      const cz = R * Math.sin(a);
      parts.rods[i].position.y = cy + e * 0.1 - (e - m) * 1.5;
      parts.rods[i].position.z = cz * (1 - k);
      parts.rods[i].rotation.x = Math.atan2(-cz, y - cy) * (1 - k);
      parts.liners[i].position.y = e * 2.3;
      parts.chambers[i].y = DECK - 0.02 + e * 2.3;
    }
    const C = [(470 * Math.PI) / 180, (250 * Math.PI) / 180];
    parts.valves.forEach((v, k) => {
      const { cyl, kind } = v.userData;
      const e = ex[cyl];
      const lift = camLift(theta, PHASE[cyl], C[kind]) * (1 - Math.min(1, e * 6));
      v.position.y = DECK + 0.02 - lift + e * 3.1;
      parts.springs[k].position.y = DECK + 0.6 + e * 3.9;
      parts.springs[k].scale.y = 0.5 - lift;
      parts.cams[k].position.y = DECK + 1.34 + m * 4.6;
      parts.cams[k].rotation.x = Math.PI + (theta - PHASE[cyl] - C[kind]) / 2;
    });
    parts.camshafts.forEach((c) => (c.position.y = DECK + 1.34 + m * 4.6));
  };
  return parts;
}
