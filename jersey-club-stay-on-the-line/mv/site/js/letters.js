import { T, c3, mat, Ribbon } from "./gfx.js";
const G = await (await fetch(new URL("../glyphs.json", import.meta.url))).json();
const MAX = 40, tmp = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), P = new T.Vector3(), S = new T.Vector3();
const enamel = () => mat({
  uniforms: {},
  v: `attribute vec3 iCol;varying vec3 vN,vW,vC;void main(){vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vN=mat3(instanceMatrix)*normal;vW=w.xyz;vC=iCol;gl_Position=projectionMatrix*viewMatrix*w;}`,
  f: `varying vec3 vN,vW,vC;#ATM
void main(){vec3 n=normalize(vN),V=normalize(cameraPosition-vW);if(dot(n,V)<0.)n=-n;vec3 c=vC*(mix(uHor*.3,mix(air(vec3(0.,1.,0.)),uHor,.45),.5+.5*n.y)*uAmb+uSunC*max(dot(n,uSun),0.));vec3 r=reflect(-V,n);c+=air(vec3(r.x,abs(r.y),r.z))*(.022+.4*pow(1.-max(dot(n,V),0.),5.))*(1.+uWet);c+=uSunC*pow(max(dot(r,uSun),0.),40.)*.5;gl_FragColor=pack(fog(c,vW));}`,
});
export class Letters {
  constructor(scene) {
    this.m = {};
    for (const ch in G) {
      if (!G[ch][1].length) continue;
      const path = new T.ShapePath();
      let sub;
      for (const [o, ...a] of G[ch][1]) {
        if (o === "M") path.moveTo(...a);
        else if (o === "L") path.lineTo(...a);
        else if (o === "C" && a.length) path.bezierCurveTo(...a);
        else if (o === "Q") {
          for (let i = 0; i < a.length - 2; i += 2) {
            const lastp = i + 4 >= a.length, x = lastp ? a[i + 2] : (a[i] + a[i + 2]) / 2, y = lastp ? a[i + 3] : (a[i + 1] + a[i + 3]) / 2;
            path.quadraticCurveTo(a[i], a[i + 1], x, y);
          }
        }
      }
      const area = (s) => T.ShapeUtils.area(s.getPoints(6)), subs = path.subPaths, big = subs.reduce((a, b) => (Math.abs(area(a)) > Math.abs(area(b)) ? a : b)), sg = Math.sign(area(big));
      const outs = subs.filter((s) => Math.sign(area(s)) === sg).map((s) => new T.Shape(s.getPoints(6))), holes = subs.filter((s) => Math.sign(area(s)) !== sg);
      for (const h of holes) {
        const pt = h.getPoints(6), own = outs.find((o) => o.getPoints().some(() => true) && inside(pt[0], o.getPoints())) || outs[0];
        own.holes.push(new T.Path(pt));
      }
      const g = new T.ExtrudeGeometry(outs, { depth: 0.13, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.01, bevelSegments: 1, curveSegments: 6 });
      g.translate(-G[ch][0] / 2, 0, -0.065);
      const col = new T.InstancedBufferAttribute(new Float32Array(MAX * 3), 3);
      g.setAttribute("iCol", col);
      const k = new T.InstancedMesh(g, enamel(), MAX);
      k.frustumCulled = false;
      k.count = 0;
      scene.add(k);
      this.m[ch] = k;
    }
  }
  clear() {
    for (const k in this.m) this.m[k].count = 0;
  }
  put(ch, x, y, z, s, o = {}) {
    const k = this.m[ch];
    if (!k || k.count >= MAX) return;
    q.setFromEuler(e.set(o.rx || 0, o.ry || 0, o.rz || 0));
    tmp.compose(P.set(x, y, z), q, S.set(s * (o.sx || 1), s * (o.sy || 1), s));
    k.setMatrixAt(k.count, tmp);
    const c = o.col || BLACK;
    k.geometry.attributes.iCol.setXYZ(k.count, c.x, c.y, c.z);
    k.count++;
  }
  width(t, s = 1) {
    let w = 0;
    for (const c of t) w += c === " " ? 0.26 : G[c] ? G[c][0] : 0;
    return w * s;
  }
  each(t, x, s, f) {
    let i = 0;
    for (const c of t) {
      const w = (c === " " ? 0.26 : G[c] ? G[c][0] : 0) * s;
      if (c !== " ") f(c, x + w / 2, i);
      x += w;
      i++;
    }
    return x;
  }
  done() {
    for (const k in this.m) {
      const m = this.m[k];
      m.visible = m.count > 0;
      if (m.count) {
        m.instanceMatrix.needsUpdate = true;
        m.geometry.attributes.iCol.needsUpdate = true;
      }
    }
  }
}
const inside = (p, s) => {
  let r = false;
  for (let i = 0, j = s.length - 1; i < s.length; j = i++) if (s[i].y > p.y !== s[j].y > p.y && p.x < ((s[j].x - s[i].x) * (p.y - s[i].y)) / (s[j].y - s[i].y) + s[i].x) r = !r;
  return r;
};
export const BLACK = c3("#0d0e10"), WHITE = c3("#f1efe9"), RED = c3("#d5140f"), YEL = c3("#f2b01e");

const K = {
  p: [1.2, [[0.16, 0.45], [0.38, 1.02], [0.42, 0.6], [0.36, -0.3], [0.28, -0.98], [0.3, -0.5], [0.44, 0.45], [0.66, 0.93], [0.98, 0.86], [1.06, 0.48], [0.88, 0.08], [0.6, 0.0], [0.52, 0.12], [0.8, 0.02]]],
  l: [0.72, [[0.2, 0.5], [0.5, 1.35], [0.54, 1.92], [0.4, 2.02], [0.28, 1.6], [0.25, 0.7], [0.3, 0.16], [0.48, 0.0]]],
  e: [0.82, [[0.24, 0.32], [0.55, 0.66], [0.52, 0.96], [0.32, 1.0], [0.18, 0.62], [0.26, 0.14], [0.5, 0.0]]],
  a: [1.22, [[0.26, 0.5], [0.62, 0.95], [0.86, 0.9], [0.5, 1.02], [0.2, 0.7], [0.18, 0.24], [0.4, 0.0], [0.68, 0.24], [0.86, 0.84], [0.87, 0.96], [0.84, 0.4], [0.9, 0.05], [1.02, 0.02]]],
  s: [0.86, [[0.24, 0.45], [0.46, 1.1], [0.52, 0.8], [0.66, 0.4], [0.58, 0.06], [0.34, 0.0], [0.24, 0.12], [0.5, 0.0]]],
  t: [0.78, [[0.2, 0.55], [0.4, 1.3], [0.45, 1.62], [0.38, 0.9], [0.36, 0.25], [0.5, 0.0]]],
  y: [1.2, [[0.16, 0.7], [0.28, 0.98], [0.28, 0.45], [0.42, 0.04], [0.68, 0.24], [0.86, 0.92], [0.86, 0.4], [0.76, -0.6], [0.56, -1.02], [0.42, -0.8], [0.62, -0.32]]],
  o: [1.0, [[0.22, 0.5], [0.52, 0.98], [0.3, 0.9], [0.16, 0.46], [0.34, 0.02], [0.64, 0.14], [0.76, 0.62], [0.58, 1.0], [0.62, 0.86], [0.84, 0.82]]],
  n: [1.24, [[0.16, 0.66], [0.28, 1.0], [0.32, 0.6], [0.3, 0.02], [0.4, 0.55], [0.66, 0.98], [0.84, 0.82], [0.84, 0.3], [0.96, 0.0]]],
  h: [1.24, [[0.22, 0.6], [0.48, 1.6], [0.46, 2.0], [0.32, 1.8], [0.28, 0.8], [0.28, 0.02], [0.4, 0.55], [0.66, 0.98], [0.84, 0.82], [0.84, 0.3], [0.96, 0.0]]],
  i: [0.6, [[0.18, 0.62], [0.28, 0.98], [0.28, 0.4], [0.4, 0.0]]],
};
const cat = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3);
export const spline = (pts, n) => {
  const o = [];
  for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < n; k++) o.push([0, 1].map((c) => cat(pts[Math.max(0, i - 1)][c], pts[i][c], pts[i + 1][c], pts[Math.min(pts.length - 1, i + 2)][c], k / n)));
  o.push(pts.at(-1));
  return o;
};
export function script(words, gap = 1.5) {
  const pts = [[-1.2, 0]], marks = [], ext = [];
  let x = 0;
  for (const w of words) {
    const a = pts.length;
    for (const ch of w) {
      if (ch === "i") ext.push([[x + 0.36, 1.42], [x + 0.4, 1.5], [x + 0.37, 1.55]]);
      if (ch === "t") ext.push([[x + 0.12, 1.08], [x + 0.45, 1.16], [x + 0.8, 1.14]]);
      for (const [px, py] of K[ch][1]) pts.push([x + px, py]);
      x += K[ch][0];
    }
    marks.push([a, pts.length - 1, x]);
    pts.push([x + gap * 0.45, 0.0]);
    x += gap;
  }
  pts.push([x + 1.2, 0]);
  const n = 7, line = spline(pts, n);
  return { line, ext: ext.map((q) => spline(q, 5)), marks: marks.map(([a, b, r]) => [a * n, b * n, r]), w: x };
}
export const CLEF = spline([[0.18, 0.62], [-0.32, 0.8], [-0.34, 1.45], [0.22, 1.78], [0.86, 1.35], [0.72, 0.42], [0, 0.02], [-0.86, 0.42], [-1.06, 1.42], [-0.6, 2.5], [0.16, 3.4], [0.56, 4.5], [0.34, 5.5], [0.02, 5.1], [-0.1, 4.0], [0.12, 2.0], [0.42, -0.2], [0.34, -1.1], [-0.12, -1.42], [-0.56, -1.1], [-0.4, -0.78], [-0.16, -0.96]], 9);
