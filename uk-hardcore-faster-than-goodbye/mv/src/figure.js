import * as T from "three";
import meta from "./figures.json";
import { figMats, col } from "./ink.js";
import { Face } from "./face.js";

export const BI = Object.fromEntries(meta.bones.map((b, i) => [b, i]));
const N = meta.bones.length;
const PARENT = { spine: "hips", chest: "spine", neck: "chest", head: "neck", armL: "chest", foreL: "armL", handL: "foreL", armR: "chest", foreR: "armR", handR: "foreR", thighL: "hips", shinL: "thighL", footL: "shinL", toeL: "footL", thighR: "hips", shinR: "thighR", footR: "shinR", toeR: "footR", laceL: "footL", laceR: "footR" };
const XP = { mina: { x0: "head", x1: "head", x2: "head", x3: "chest", x4: "hips", x5: "chest" }, jo: { x0: "head", x1: "x0", x2: "x1", x3: "hips", x4: "hips", x5: "chest" } };
const ORDER = ["hips", "spine", "chest", "neck", "head", "armL", "foreL", "handL", "armR", "foreR", "handR", "thighL", "shinL", "footL", "toeL", "thighR", "shinR", "footR", "toeR", "x0", "x1", "x2", "x3", "x4", "x5", "laceL", "laceR"];
export const LOOK = {
  mina: ["#ffdcc4", "#ffdcc4", "#1c1620", "#ff2f7a", "#14121a", "#fff36b", "#1b1a26", "#f6f3ea", "#ffd400", "#fbf6e8", "#f4f0e6", "#ffd400", "#ffffff", "#333333", "#222222", "#f0b48a"],
  jo: ["#f7cfae", "#f7cfae", "#8a3a1e", "#efe2c4", "#d8c08f", "#ffffff", "#28304d", "#e8e4da", "#f3efe4", "#e2573a", "#f3efe4", "#333333", "#d9492f", "#1f8a78", "#176a5e", "#cccccc"],
};
const e = new T.Euler(), q1 = new T.Quaternion(), q2 = new T.Quaternion(), m1 = new T.Matrix4(), m2 = new T.Matrix4(), va = new T.Vector3(), vb = new T.Vector3(), vc = new T.Vector3(), vd = new T.Vector3();
const D0 = { 1: new T.Vector3(0.6, -0.8, 0), [-1]: new T.Vector3(-0.6, -0.8, 0) };
const basis = (d, h, out) => { vc.copy(h).addScaledVector(d, -h.dot(d)).normalize(); vd.crossVectors(d, vc); return out.makeBasis(d, vc, vd); };
const restArm = { 1: basis(D0[1], new T.Vector3(-0.8, -0.6, 0), new T.Matrix4()).transpose(), [-1]: basis(D0[-1], new T.Vector3(-0.8, 0.6, 0), new T.Matrix4()).transpose() };

let blob;
export const load = async (url) => { const r = await fetch(url); if (!r.ok) throw new Error(url + " " + r.status); blob = Uint8Array.from(atob((await r.json()).b), (c) => c.charCodeAt(0)).buffer; };

export class Figure {
  constructor(kind) {
    this.kind = kind;
    const f = meta.figs[kind], g = new T.BufferGeometry(), a = f.at;
    g.setAttribute("aP", new T.BufferAttribute(new Int16Array(blob, a.P, f.n * 4), 4)); g.setAttribute("aN", new T.BufferAttribute(new Int8Array(blob, a.N, f.n * 4), 4));
    g.setAttribute("aB", new T.BufferAttribute(new Uint8Array(blob, a.A, f.n * 4), 4)); g.setAttribute("aW", new T.BufferAttribute(new Uint8Array(blob, a.W, f.n * 4), 4));
    g.setAttribute("position", g.getAttribute("aP")); g.setIndex(new T.BufferAttribute(new Uint16Array(blob, a.I, f.t), 1));
    this.J = Object.fromEntries(Object.entries(f.joints).map(([k, p]) => [k, new T.Vector3(...p)]));
    this.face = new Face(kind);
    this.B = Array.from({ length: N }, () => new T.Matrix4());
    this.W = Object.fromEntries(ORDER.map((k) => [k, { q: new T.Quaternion(), p: new T.Vector3() }]));
    this.u = { uB: { value: this.B }, uPal: { value: LOOK[kind].map(col) }, uKeep: { value: new T.Vector4(1, 1, 1, 0) }, uFace: { value: this.face.tex }, uTape: { value: kind === "mina" ? 1 : 0 }, uHi: { value: col(kind === "mina" ? "#5a4a78" : "#d9753a") }, uHull: { value: 1 }, uFlat: { value: 0 }, uFaceA: { value: 1 }, uFigL: { value: new T.Vector4(0, 1, 0, 0) } };
    this.pal0 = LOOK[kind].map(col); this.tk = null;
    this.keep0 = kind === "mina" ? [1, 1, 1, 0] : [0, 0, 0, 0]; this.u.uKeep.value.set(...this.keep0);
    const M = figMats(this.u);
    this.obj = new T.Group();
    this.mesh = new T.Mesh(g, M.main); this.hull = new T.Mesh(g, M.hull); this.mesh.userData.depth = M.depth;
    for (const m of [this.mesh, this.hull]) { m.frustumCulled = false; m.matrixAutoUpdate = false; this.obj.add(m); }
    this.scale = kind === "jo" ? 1.055 : 1;
    this.PAR = { ...PARENT, ...XP[kind] };
  }
  // P: pose parameters. Angles in radians, feet as ankle targets in the root frame (metres, before figure scale).
  apply(P) {
    const J = this.J, W = this.W, s = this.scale;
    const rootQ = new T.Quaternion().setFromEuler(e.set(P.pitch || 0, P.yaw || 0, P.roll || 0, "YXZ"));
    const root = new T.Vector3(P.x, P.y || 0, P.z);
    const L = {};
    const set = (k, x, y, z, o = "YXZ") => { L[k] = new T.Quaternion().setFromEuler(e.set(x, y, z, o)); };
    set("hips", P.hipX, P.hipY, P.hipZ); set("spine", P.spX, P.spY, P.spZ); set("chest", P.chX, P.chY, P.chZ); set("neck", P.nkX * 0.5, P.nkY * 0.4, P.nkZ * 0.4); set("head", P.nkX * 0.5, P.nkY * 0.6, P.nkZ * 0.6);
    const hp = new T.Vector3(P.hx || 0, P.hy, P.hz || 0);
    const place = (k) => {
      const w = W[k], pa = this.PAR[k];
      if (!pa) { w.q.copy(L[k]); w.p.copy(hp); return; }
      const b = W[pa]; w.q.copy(b.q).multiply(L[k] || q1.identity()); w.p.copy(J[k]).sub(J[pa]).applyQuaternion(b.q).add(b.p);
    };
    for (const k of ["hips", "spine", "chest", "neck", "head"]) place(k);
    for (const sd of [1, -1]) {
      const S = sd > 0 ? "L" : "R", ar = P["ar" + S];
      const sw = ar[0], ab = ar[1], tw = ar[2], el = ar[3];
      const d = va.set(sd * Math.sin(ab), -Math.cos(ab) * Math.cos(sw), Math.cos(ab) * Math.sin(sw)).normalize();
      const fwd = vb.set(0, Math.sin(sw), Math.cos(sw)); const h = new T.Vector3().crossVectors(d, fwd).normalize(); h.applyAxisAngle(d, -sd * tw);
      const da = d.clone(); basis(da, h, m1); m2.multiplyMatrices(m1, restArm[sd]); L["arm" + S] = new T.Quaternion().setFromRotationMatrix(m2);
      const h0 = new T.Vector3(-0.8, sd * -0.6, 0); L["fore" + S] = new T.Quaternion().setFromAxisAngle(h0, el);
      L["hand" + S] = new T.Quaternion().setFromAxisAngle(h0, ar[4] || 0.15);
      place("arm" + S); place("fore" + S); place("hand" + S);
      if (P["ha" + S]) this.reach(S, sd, P["ha" + S], P.pole || 0);
      const ft = P["ft" + S];
      const hipW = va.copy(J["thigh" + S]).sub(J.hips).applyQuaternion(W.hips.q).add(W.hips.p).clone();
      const tgt = new T.Vector3(sd * 0.086 + (ft[3] || 0), ft[1], ft[0]);
      const l1 = J["thigh" + S].distanceTo(J["shin" + S]), l2 = J["shin" + S].distanceTo(J["foot" + S]);
      const to = tgt.clone().sub(hipW); let r = to.length(); const mx = (l1 + l2) * 0.9985; if (r > mx) { to.multiplyScalar(mx / r); r = mx; tgt.copy(hipW).add(to); }
      const dir = to.clone().normalize(), pole = new T.Vector3(sd * (ft[4] ?? 0.12), 0.15, 1); pole.addScaledVector(dir, -pole.dot(dir)).normalize();
      const c = Math.min(1, Math.max(-1, (l1 * l1 + r * r - l2 * l2) / (2 * l1 * r))), a = Math.acos(c);
      const kd = dir.clone().multiplyScalar(Math.cos(a)).addScaledVector(pole, Math.sin(a));
      const knee = hipW.clone().addScaledVector(kd, l1), sd2 = tgt.clone().sub(knee).normalize();
      const hx = new T.Vector3().crossVectors(dir, pole).normalize().negate();
      const seg = (k, child, dd, pos) => { const r0 = J[child].clone().sub(J[k]).normalize(); basis(r0, vb.set(1, 0, 0), m1); const inv = m1.clone().transpose(); basis(dd, hx, m2); m2.multiply(inv); W[k].q.setFromRotationMatrix(m2); W[k].p.copy(pos); };
      seg("thigh" + S, "shin" + S, kd, hipW); seg("shin" + S, "foot" + S, sd2, knee);
      W["foot" + S].q.setFromEuler(e.set(ft[2], sd * (ft[5] ?? 0.06) + P.hipY * 0.3, 0, "YXZ")); W["foot" + S].p.copy(knee).addScaledVector(sd2, l2);
      L["toe" + S] = new T.Quaternion().setFromEuler(e.set(-Math.max(0, Math.min(0.9, ft[2])) * (ft[6] ?? 1), 0, 0)); place("toe" + S);
      const lc = P.lace || [0, 0, 0]; L["lace" + S] = new T.Quaternion().setFromEuler(e.set(lc[0], lc[1] * sd, lc[2])); place("lace" + S);
    }
    const X = P.x_ || {};
    for (const k of ["x0", "x1", "x2", "x3", "x4", "x5"]) { const v = X[k]; L[k] = v ? new T.Quaternion().setFromEuler(e.set(v[0], v[1], v[2])) : new T.Quaternion(); place(k); }
    const RS = new T.Matrix4().compose(root, rootQ, vd.set(s, s, s).clone());
    for (let i = 0; i < N; i++) { const k = meta.bones[i], w = W[k]; m1.makeRotationFromQuaternion(w.q); m2.makeTranslation(-J[k].x, -J[k].y, -J[k].z); this.B[i].makeTranslation(w.p.x, w.p.y, w.p.z).multiply(m1).multiply(m2).premultiply(RS); }
    this.root = RS;
    return this;
  }
  reach(S, sd, t, pole) {
    const J = this.J, W = this.W, A = "arm" + S, F = "fore" + S, H = "hand" + S;
    const o = W[A].p, l1 = J[A].distanceTo(J[F]), l2 = J[F].distanceTo(J[H]);
    const inv = this.root ? null : null; const tgt = new T.Vector3(...t), to = tgt.clone().sub(o); let r = to.length(); const mx = (l1 + l2) * 0.998; if (r > mx) { to.multiplyScalar(mx / r); r = mx; }
    const dir = to.clone().normalize(), p = new T.Vector3(sd * 0.35, -1, -0.35 + pole); p.addScaledVector(dir, -p.dot(dir)).normalize();
    const c = Math.min(1, Math.max(-1, (l1 * l1 + r * r - l2 * l2) / (2 * l1 * r))), a = Math.acos(c);
    const d1 = dir.clone().multiplyScalar(Math.cos(a)).addScaledVector(p, Math.sin(a)), el = o.clone().addScaledVector(d1, l1), d2 = o.clone().add(to).sub(el).normalize();
    const h = new T.Vector3().crossVectors(d1, d2).normalize();
    basis(d1, h, m1); W[A].q.setFromRotationMatrix(m2.multiplyMatrices(m1, restArm[sd])); basis(d2, h, m1); W[F].q.setFromRotationMatrix(m2.multiplyMatrices(m1, restArm[sd])); W[F].p.copy(el); W[H].q.copy(W[F].q); W[H].p.copy(o).add(to);
  }
  tint(h) { if (h === this.tk) return; this.tk = h; const p = this.u.uPal.value; for (let i = 0; i < 16; i++) p[i].copy(h ? col(h) : this.pal0[i]); this.u.uTape.value = h ? 0 : this.kind === "mina" ? 1 : 0; this.u.uHi.value.copy(col(h || (this.kind === "mina" ? "#5a4a78" : "#d9753a"))); this.face.mute = !!h; this.u.uFaceA.value = h ? 0 : 1; }
  bone(k, out = new T.Vector3()) { return out.copy(this.J[k]).applyMatrix4(this.B[BI[k]]); }
  at(k, rest) { return new T.Vector3(...rest).applyMatrix4(this.B[BI[k]]); }
}
