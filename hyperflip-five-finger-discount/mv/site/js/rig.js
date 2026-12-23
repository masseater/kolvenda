import { T, Mold, ink, light, tex, engine, FX, place } from "./gfx.js";
import { D, clamp, lerp, back, out, io, pop, rnd, srnd, TAU, last, hit, mouth, level } from "./core.js";
import { makeClerk, makeHand, makeHero } from "./cast.js";
import { K } from "./paint.js";

export const mei = makeClerk(), hand = makeHand(), five = [0, 1, 2, 3, 4].map(makeHero);
export const crew = [...Array(6)].map(makeClerk), tanks = [...Array(5)].map(() => makeHero(4));
export const cam = new T.PerspectiveCamera(45, 16 / 9, 0.05, 400);

export const on = (scene, ...o) => {
  let g = scene.userData.dyn;
  if (!g) scene.add((g = scene.userData.dyn = new T.Group()));
  for (const x of [...g.children]) if (!o.includes(x)) g.remove(x);
  for (const x of o) {
    x.visible = true;
    if (x.parent !== g) g.add(x);
  }
};
export const put = (o, at = [0, 0, 0], ry = 0, s = 1, rx = 0, rz = 0) => {
  const r = o.root || o;
  r.position.set(...at);
  r.rotation.set(rx, ry, rz, "YXZ");
  Array.isArray(s) ? r.scale.set(...s) : r.scale.setScalar(s);
  return r;
};
export const look = (at, to, fov = 45, roll = 0, p = 0, j = 1) => {
  const d = Math.hypot(at[0] - to[0], at[1] - to[1], at[2] - to[2]) * 0.006 * j;
  cam.fov = fov;
  cam.position.set(at[0] + d * Math.sin(p * 0.31) * Math.cos(p * 0.123 + 1), at[1] + d * Math.sin(p * 0.27 + 2) * 0.8, at[2] + d * Math.sin(p * 0.19 + 4));
  cam.up.set(0, 1, 0);
  cam.lookAt(...to);
  cam.rotateZ(roll + Math.sin(p * 0.17) * 0.004 * j);
  cam.updateMatrixWorld();
  return cam;
};
export const mood = ({ sun = [0.4, 0.9, 0.5], shade = "#c3bdf0", amb = "#fff", fog = "#000", at = [80, 200] } = {}) => {
  light.sun.value.set(...sun);
  light.shade.value.set(shade);
  light.amb.value.set(amb);
  light.fog.value.set(fog);
  light.fogAt.value.set(...at);
};
const blobs = [...Array(24)].map(() => new T.Mesh(new Mold().add(new T.CircleGeometry(1, 28).rotateX(-Math.PI / 2), "#fff").geo(), ink({ wrap: 3, id: 0.5, back: 1 })));
export const shadow = (list, col = "#cdc4ae") => list.map(([x, z, r = 0.3, y = 0.006, rz = r * 0.7], i) => {
  const b = blobs[i];
  b.position.set(x, y, z);
  b.scale.set(r, 1, rz);
  b.material.uniforms.tint.value.set(col);
  return b;
});

const PV = new T.Vector3();
export const proj = (o) => {
  (o.isObject3D ? o.getWorldPosition(PV) : PV.set(...o)).project(cam);
  return [960 + PV.x * 960, 540 - PV.y * 540];
};
export const swarm = (m, f) => {
  const n = m.count;
  for (let i = 0; i < n; i++) {
    const x = f(i);
    m.setMatrixAt(i, x.m || place(x.at, x.rot, x.s));
  }
  m.instanceMatrix.needsUpdate = true;
};
export const beat = (e, n = 4) => Math.floor(e / n);
export const hold = (e, k = 1) => Math.floor(e * k + 1e-4) / k;
const ease = (u, w = 0.45) => back(clamp(u / w));

const D8 = [
  { armL: [0.24, 0.3, 0.06], armR: [-0.3, -0.12, 0.18], side: 0.12, roll: 0.12, footL: [0.16, 0.05, 0], hintL: [1, 0, -0.3] },
  { armL: [0.3, -0.12, 0.18], armR: [-0.24, 0.3, 0.06], side: -0.12, roll: -0.12, footR: [-0.16, 0.05, 0], hintR: [-1, 0, -0.3] },
  { armL: [0.12, 0.05, 0.32], armR: [-0.12, 0.05, 0.32], lean: 0.12, pitch: -0.05, squash: 0.94 },
  { armL: [0.3, 0.22, 0], armR: [-0.3, 0.22, 0], lean: -0.1, pitch: -0.12, squash: 1.05, y: 0.53 },
  { armL: [0.36, 0.02, 0.04], armR: [0.12, -0.02, 0.26], twist: 0.35, side: 0.08, footL: [0.2, 0.05, 0.02] },
  { armL: [-0.12, -0.02, 0.26], armR: [-0.36, 0.02, 0.04], twist: -0.35, side: -0.08, footR: [-0.2, 0.05, 0.02] },
  { armL: [0.02, 0.34, 0.1], armR: [-0.02, 0.34, 0.1], hintL: [1, 0, 0], hintR: [-1, 0, 0], squash: 1.06, y: 0.54 },
  { armL: [0.17, -0.2, 0.14], armR: [-0.17, -0.2, 0.14], hintL: [1, 0.2, -0.4], hintR: [-1, 0.2, -0.4], squash: 0.9, y: 0.45, footL: [0.17, 0.05, 0], footR: [-0.17, 0.05, 0] },
];
const REST = { y: 0.5, lean: 0, twist: 0, side: 0, yaw: 0, pitch: 0, roll: 0, squash: 1, armL: [0.14, -0.34, 0.06], armR: [-0.14, -0.34, 0.06], footL: [0.1, 0.05, 0], footR: [-0.1, 0.05, 0], hintL: [0.5, -0.6, -0.8], hintR: [-0.5, -0.6, -0.8], pitchL: 0, pitchR: 0 };
export const blend = (a, b, t) => {
  const r = {};
  for (const k in REST) {
    const x = a[k] ?? REST[k], y = b[k] ?? REST[k];
    r[k] = Array.isArray(x) ? x.map((v, i) => lerp(v, y[i], t)) : lerp(x, y, t);
  }
  return r;
};
export const dance = (c, e, seq = [0, 1, 0, 1, 2, 3, 4, 5], o = {}, per = 4) => {
  const i = Math.floor(e / per), u = (e / per) % 1, n = seq.length;
  const a = D8[seq[(((i - 1) % n) + n) % n]], b = D8[seq[((i % n) + n) % n]], q = blend(a, b, ease(hold(u, 4) + 0.12, 0.5));
  q.squash *= 1 - 0.07 * Math.exp(-u * 6);
  c.pose({ ...q, eyes: "open", ...o });
};
export const stride = (c, ph, o = {}) => {
  const s = Math.sin(ph * TAU), k = Math.cos(ph * TAU);
  c.pose({
    y: 0.5 + Math.abs(k) * 0.06, lean: 0.34, twist: s * 0.3, pitch: -0.25,
    armL: [0.12, -0.12 + Math.max(0, -s) * 0.12, -s * 0.3], armR: [-0.12, -0.12 + Math.max(0, s) * 0.12, s * 0.3], hintL: [0.4, -0.5, -1], hintR: [-0.4, -0.5, -1],
    footL: [0.08, 0.06 + Math.max(0, k) * 0.2, s * 0.34], footR: [-0.08, 0.06 + Math.max(0, -k) * 0.2, -s * 0.34], pitchL: 0.5 - k * 0.5, pitchR: 0.5 + k * 0.5, ...o,
  });
};
export const bow = (c, t, o = {}) => c.pose({ lean: lerp(0, 1.15, t), pitch: lerp(0, 0.25, t), y: 0.5, z: -0.06 * t, armL: lerp3([0.04, -0.34, 0.12], [-0.1, -0.3, 0.2], t), armR: lerp3([-0.04, -0.34, 0.12], [0.1, -0.3, 0.2], t), eyes: t > 0.4 ? "blink" : "smile", ...o });
const lerp3 = (a, b, t) => a.map((x, i) => lerp(x, b[i], t));

export const jig = (h, e, o = {}) => {
  const k = h.k ?? 0, u = (e / 4) % 1, b = beat(e) + k;
  h.pose({ ph: e / 8, amp: 1, hop: Math.abs(Math.sin(Math.PI * hold(u, 4))) * 0.09, rz: (b % 2 ? 1 : -1) * 0.16 * out(u * 3), sq: 1 - 0.12 * Math.exp(-u * 7), arms: b % 2 ? 1.1 : 0.2, lx: Math.sin(b), ly: 0.2, ...o });
};
export const leadHop = (p, i) => {
  const l = last("lead", p);
  if (l.i < 0 || l.u > l.n[1] + 2) return 0;
  const at = Math.round(clamp((l.n[2] - 78) / 22) * 4);
  return at === i ? Math.sin(Math.PI * clamp(l.u / Math.max(2, l.n[1]))) : 0;
};

let eng, W = 0, H = 0;
export const setup = (canvas) => (eng = engine(canvas));
export const E = () => eng;
const slots = [];
export const paper = (slot, key, draw, w = 1280, h = 720) => {
  const id = `${slot}|${w}|${h}`;
  const s = (slots[id] ||= { t: tex(w, h, () => {}), key: null });
  if (s.key !== key) {
    s.key = key;
    s.t.redraw((c) => {
      c.save();
      c.clearRect(0, 0, w, h);
      c.scale(w / 1920, w / 1920);
      draw(c, 1920, (1920 * h) / w);
      c.restore();
    });
  }
  return s.t;
};
export { T, light, D, FX, K, level, mouth, hit, last, pop, rnd, srnd, io };
