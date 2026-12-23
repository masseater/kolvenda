import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { INK, mat } from "./gfx.js";

export { T, INK as I };
export const rb = (w, h, d, r = 0.1, s = 3) => new RoundedBoxGeometry(w, h, d, s, r);
export const box = (w, h, d) => new T.BoxGeometry(w, h, d);
export const cyl = (a, b, h, n = 32, o = false) => new T.CylinderGeometry(a, b, h, n, 1, o);
export const sph = (r, w = 24, h = 16) => new T.SphereGeometry(r, w, h);
export const tor = (R, r, a = Math.PI * 2, n = 32) => new T.TorusGeometry(R, r, 10, n, a);
export const cap = (r, l) => new T.CapsuleGeometry(r, l, 6, 16);
export const lathe = (p, n = 40) => new T.LatheGeometry(p.map((q) => new T.Vector2(q[0], q[1])), n);
export const lathes = (p, n = 48, k = 26) => new T.LatheGeometry(new T.SplineCurve(p.map((q) => new T.Vector2(q[0], q[1]))).getPoints(k).map((q) => new T.Vector2(Math.max(0, q.x), q.y)), n);
export const tube = (p, r, n = 24, c = false) => new T.TubeGeometry(new T.CatmullRomCurve3(p.map((q) => new T.Vector3(...q)), c), n, r, 8, c);
export const plane = (w, h) => new T.PlaneGeometry(w, h);
export const disc = (r, n = 40, a = 0, l = Math.PI * 2) => new T.CircleGeometry(r, n, a, l);
const rr = (P, x, y, w, h, r) => {
  const p = new P();
  p.moveTo(x + r, y).lineTo(x + w - r, y).quadraticCurveTo(x + w, y, x + w, y + r).lineTo(x + w, y + h - r).quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  p.lineTo(x + r, y + h).quadraticCurveTo(x, y + h, x, y + h - r).lineTo(x, y + r).quadraticCurveTo(x, y, x + r, y);
  return p;
};
export const frame = ([x, y, w, h, r], hole, d, b = 0.03) => {
  const s = rr(T.Shape, x, y, w, h, r);
  if (hole) s.holes.push(rr(T.Path, ...hole));
  return new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelSegments: 2, curveSegments: 6 });
};
export const shape = (pts, d = 0.05) => {
  const s = new T.Shape(pts.map((p) => new T.Vector2(p[0], p[1])));
  return d ? new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }) : new T.ShapeGeometry(s);
};
const m4 = new T.Matrix4(), eu = new T.Euler(), qu = new T.Quaternion(), v1 = new T.Vector3(), v2 = new T.Vector3();
export const M = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) => m4.compose(v1.set(x, y, z), qu.setFromEuler(eu.set(rx, ry, rz)), v2.set(sx, sy, sz));
let no = 0;
export function geo(list) {
  const out = list.map(([g, ink, p = [0, 0, 0], r = [0, 0, 0], s = 1, same]) => {
    g = g.index ? g.toNonIndexed() : g.clone();
    for (const k of Object.keys(g.attributes)) if (!["position", "normal", "uv"].includes(k)) g.deleteAttribute(k);
    g.morphAttributes = {};
    const k = Array.isArray(s) ? s : [s, s, s];
    g.applyMatrix4(M(p[0], p[1], p[2], r[0], r[1], r[2], k[0], k[1], k[2]));
    const n = g.attributes.position.count;
    if (!same) no += 3;
    g.setAttribute("aInk", new T.BufferAttribute(new Float32Array(n).fill(ink), 1));
    g.setAttribute("aOid", new T.BufferAttribute(new Float32Array(n).fill(no), 1));
    g.clearGroups();
    return g;
  });
  return mergeGeometries(out);
}
export const mk = (list, o = {}) => {
  const m = new T.Mesh(geo(list), o.m || mat(o));
  m.frustumCulled = false;
  if (o.nocast) m.layers.set(1);
  return m;
};
const hoseGeo = (() => {
  const g = new T.CylinderGeometry(1, 1, 1, 12, 26, true);
  g.translate(0, 0.5, 0);
  return g;
})();
export function hose(ink, r = 0.1, r2 = r) {
  const m = mk([[hoseGeo, ink]], { hose: true, side: T.DoubleSide }), u = m.material.uniforms;
  u.uR.value.set(r, r2);
  m.set = (a, b, c) => {
    u.uA.value.fromArray(a);
    u.uB.value.fromArray(b);
    u.uC.value.fromArray(c);
  };
  return m;
}
export class Pool {
  constructor(list, n, o = {}) {
    this.m = new T.InstancedMesh(geo(list), mat(o), n);
    this.m.frustumCulled = false;
    this.ink = new T.InstancedBufferAttribute(new Float32Array(n).fill(-1), 1);
    this.m.geometry.setAttribute("iInk", this.ink);
    if (o.nocast) this.m.layers.set(1);
    this.max = n;
    this.n = 0;
  }
  reset() {
    this.n = 0;
  }
  add(m, ink = -1) {
    if (this.n >= this.max) return;
    this.m.setMatrixAt(this.n, m);
    this.ink.array[this.n++] = ink;
  }
  end() {
    this.m.count = this.n;
    this.m.visible = this.n > 0;
    if (!this.n) return;
    this.m.instanceMatrix.needsUpdate = true;
    this.ink.needsUpdate = true;
  }
}

const cv = document.createElement("canvas"), cx = cv.getContext("2d", { willReadFrequently: true });
const texs = new Map();
export function textTex(str, font = "dela", px = 220) {
  const k = font + px + str;
  if (texs.has(k)) return texs.get(k);
  const c = document.createElement("canvas"), x = c.getContext("2d");
  x.font = `${px}px ${font}`;
  const w = Math.ceil(x.measureText(str).width + px * 0.12), h = Math.ceil(px * 1.24);
  c.width = w;
  c.height = h;
  x.font = `${px}px ${font}`;
  x.fillStyle = "#fff";
  x.textBaseline = "middle";
  x.fillText(str, px * 0.06, h * 0.52);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.NoColorSpace;
  t.generateMipmaps = true;
  t.minFilter = T.LinearMipmapLinearFilter;
  t.anisotropy = 4;
  const r = { t, a: w / h };
  texs.set(k, r);
  return r;
}
const leds = new Map();
export function ledTex(str) {
  if (leds.has(str)) return leds.get(str);
  cx.font = "16px dotg";
  const w = Math.max(1, Math.ceil(cx.measureText(str).width));
  cv.width = w;
  cv.height = 16;
  cx.font = "16px dotg";
  cx.textBaseline = "alphabetic";
  cx.fillStyle = "#fff";
  cx.fillText(str, 0, 14);
  const d = cx.getImageData(0, 0, w, 16).data, a = new Uint8Array(w * 16 * 4);
  for (let y = 0; y < 16; y++) for (let i = 0; i < w; i++) a[((15 - y) * w + i) * 4 + 3] = d[(y * w + i) * 4 + 3] > 110 ? 255 : 0;
  const t = new T.DataTexture(a, w, 16);
  t.needsUpdate = true;
  const r = { t, w };
  leds.set(str, r);
  return r;
}
export class Led {
  constructor(w, h, gx, gy) {
    this.m = mk([[plane(w, h), INK.OFF]], { kind: 2, grid: [gx, gy], flat: true });
    this.gx = gx;
    this.gy = gy;
  }
  set(str, off = null) {
    const t = ledTex(str || " "), u = this.m.material.uniforms;
    u.uTex.value = t.t;
    u.uOff.value.set(off ?? -Math.floor((this.gx - t.w) / 2), -Math.floor((this.gy - 16) / 2));
    return t.w;
  }
  scroll(str, u) {
    const w = ledTex(str).w;
    this.set(str, w <= this.gx ? null : -this.gx + (w + this.gx) * u);
  }
}
export class Txt {
  constructor(par, n, z = 0) {
    this.z = z;
    this.l = Array.from({ length: n }, () => {
      const f = mk([[plane(1, 1), INK.TYPE]], { kind: 1, flat: true, side: T.DoubleSide }), b = mk([[plane(1, 1), INK.BLACK]], { kind: 1, flat: true, side: T.DoubleSide });
      par.add(b, f);
      f.visible = b.visible = false;
      return { f, b };
    });
    this.n = 0;
  }
  reset() {
    this.n = 0;
  }
  put(str, x, y, z, h, o = {}) {
    const e = this.l[this.n++];
    if (!e) return;
    const { t, a } = textTex(str, o.font);
    const sx = o.sx ?? 1, sy = o.sy ?? 1, w = Math.min(h * a, o.max ? o.max / sx : 1e9), k = w / (h * a);
    for (const [m, i] of [[e.b, 0], [e.f, 1]]) {
      const d = i ? 0 : o.drop ?? 0.055;
      m.visible = i || (o.drop ?? 0.055) > 0;
      m.material.uniforms.uTex.value = t;
      const dx = d * h * k * 0.9, dz = (i ? 0 : -(o.dz ?? 0.02)) + this.n * 0.0008, co = Math.cos(o.ry || 0), si = Math.sin(o.ry || 0);
      m.position.set(x + dx * co + dz * si, y - d * h * k, z - dx * si + dz * co);
      m.rotation.set(o.rx || 0, o.ry || 0, o.rot || 0);
      m.scale.set(w * sx, h * k * sy, 1);
      const s = m.material.uniforms.uSwap.value;
      s.set(i ? INK.TYPE : INK.BLACK, i ? (o.ink ?? INK.TYPE) : (o.dink ?? INK.BLACK), -1, 0);
    }
    return w * sx;
  }
  end() {
    for (let i = this.n; i < this.l.length; i++) this.l[i].f.visible = this.l[i].b.visible = false;
  }
}
