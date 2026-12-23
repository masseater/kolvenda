import * as T from "../lib/three.js";
import { rnd, srnd, TAU, clamp, lerp } from "./core.js";
import * as X from "./tex.js";
const { C } = X;
const col = (c) => new T.Color(c);
export const scene = new T.Scene();
export const world = {};
const V = (x, y, z) => new T.Vector3(x, y, z);

const paint = (g, c) => {
  const k = col(c), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) k.toArray(a, i * 3);
  g.setAttribute("color", new T.BufferAttribute(a, 3));
  return g;
};
const at = (g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) => {
  g.applyMatrix4(new T.Matrix4().compose(V(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), Array.isArray(s) ? V(...s) : V(s, s, s)));
  return g;
};
const join = (a) => T.mergeGeometries(a.map((g) => (g.index ? g.toNonIndexed() : g)));
const surf = (nu, nv, f, uv = (u, v) => [u, v]) => {
  const p = [], t = [], ix = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) p.push(...f(i / nu, j / nv)), t.push(...uv(i / nu, j / nv));
  for (let j = 0; j < nv; j++)
    for (let i = 0; i < nu; i++) {
      const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1;
      ix.push(a, b, c, b, d, c);
    }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(t, 2));
  g.setIndex(ix);
  g.computeVertexNormals();
  return g;
};
const weld = (g, nu, nv) => {
  const n = g.attributes.normal;
  for (let j = 0; j <= nv; j++) {
    const a = j * (nu + 1), b = a + nu, v = V(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize();
    n.setXYZ(a, v.x, v.y, v.z);
    n.setXYZ(b, v.x, v.y, v.z);
  }
  return g;
};

const M4 = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), P = V(0, 0, 0), S = V(1, 1, 1), K = new T.Color();
class Pool {
  constructor(geo, mat, max, o = {}) {
    const m = (this.m = new T.InstancedMesh(geo, mat, max));
    m.castShadow = o.cast ?? true;
    m.receiveShadow = o.recv ?? true;
    m.frustumCulled = false;
    if (o.tint) m.instanceColor = new T.InstancedBufferAttribute(new Float32Array(max * 3).fill(1), 3);
    this.max = max;
    this.tint = o.tint;
    this.n = 0;
    scene.add(m);
  }
  add(x, y, z, rx = 0, ry = 0, rz = 0, s = 1, c) {
    if (this.n >= this.max) return;
    P.set(x, y, z);
    Q.setFromEuler(E.set(rx, ry, rz, "YXZ"));
    s.length ? S.set(s[0], s[1], s[2]) : S.setScalar(s);
    M4.compose(P, Q, S);
    this.mat(M4, c);
  }
  mat(m, c) {
    if (this.n >= this.max) return;
    if (G.on) m = MG.multiplyMatrices(G.m, m);
    m.toArray(this.m.instanceMatrix.array, this.n * 16);
    if (this.tint) K.set(c ?? 0xffffff).toArray(this.m.instanceColor.array, this.n * 3);
    this.n++;
  }
  begin() {
    this.n = 0;
  }
  end() {
    const m = this.m;
    m.count = this.n;
    m.visible = this.n > 0;
    if (!this.n) return;
    m.instanceMatrix.clearUpdateRanges();
    m.instanceMatrix.addUpdateRange(0, this.n * 16);
    m.instanceMatrix.needsUpdate = true;
    if (this.tint) {
      m.instanceColor.clearUpdateRanges();
      m.instanceColor.addUpdateRange(0, this.n * 3);
      m.instanceColor.needsUpdate = true;
    }
  }
}
const MG = new T.Matrix4();
export const G = { on: false, m: new T.Matrix4() };
export const grouped = (m, f) => {
  const o = G.on, k = G.m.clone();
  if (o) G.m.multiplyMatrices(k, m);
  else G.m.copy(m);
  G.on = true;
  f();
  G.on = o;
  G.m.copy(k);
};
export const mtx = (x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => new T.Matrix4().compose(V(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, "YXZ")), V(s, s, s));

export const props = {};
export const flameU = { t: { value: 0 }, amp: { value: 1 } };
export const cloths = {};

export function profile(w, y, drop, fold) {
  const h = w / 2, p = [];
  const fr = 7, a = [];
  for (let i = 0; i <= fr; i++) a.push([h + 0.012 + fold * 0.2 * (1 - i / fr), y - drop * (1 - i / fr), 1 - i / fr, 1]);
  a.push([h, y + 0.004, 0, 0], [h * 0.5, y + 0.005, 0, 0], [0, y + 0.005, 0, 0], [-h * 0.5, y + 0.005, 0, 0], [-h, y + 0.004, 0, 0]);
  for (let i = fr; i >= 0; i--) a.push([-h - 0.012 - fold * 0.2 * (1 - i / fr), y - drop * (1 - i / fr), 1 - i / fr, -1]);
  let v = 0;
  a.forEach((q, i) => {
    if (i) v += Math.hypot(q[0] - a[i - 1][0], q[1] - a[i - 1][1]);
    p.push([...q, v]);
  });
  return p;
}
export function strip(n, mat, w = 0.95, y = 0.74, drop = 0.3) {
  const pr = profile(w, y, drop, 0.1), m = pr.length, g = new T.BufferGeometry(), pos = new Float32Array((n + 1) * m * 3), nor = new Float32Array((n + 1) * m * 3), uv = new Float32Array((n + 1) * m * 2), ix = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < m - 1; j++) {
    const a = i * m + j, b = a + 1, c = a + m, d = c + 1;
    ix.push(a, b, c, b, d, c);
  }
  g.setAttribute("position", new T.BufferAttribute(pos, 3));
  g.setAttribute("normal", new T.BufferAttribute(nor, 3));
  g.setAttribute("uv", new T.BufferAttribute(uv, 2));
  g.setIndex(ix);
  const mesh = new T.Mesh(g, mat);
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  scene.add(mesh);
  const A = V(0, 0, 0), B = V(0, 0, 0), N = V(0, 0, 0);
  mesh.userData.shape = (x0, x1, f) => {
    for (let i = 0; i <= n; i++) {
      const x = lerp(x0, x1, i / n), fr = f(x);
      for (let j = 0; j < m; j++) {
        const [z, h, k, sd, v] = pr[j], wv = Math.sin(x * 23 + Math.sin(x * 5.3) * 2) * 0.035 * k ** 1.3;
        const o = (i * m + j) * 3;
        const X0 = fr[0], Y0 = fr[1], c = Math.cos(fr[2]), s = Math.sin(fr[2]);
        pos[o] = X0 - s * h;
        pos[o + 1] = Y0 + c * h;
        pos[o + 2] = z + wv * sd;
        uv[((o / 3) * 2)] = x / 0.62;
        uv[(o / 3) * 2 + 1] = v / 0.62;
      }
    }
    g.attributes.position.needsUpdate = g.attributes.uv.needsUpdate = true;
    g.computeVertexNormals();
  };
  return mesh;
}

world.quadU = { tex: { value: null }, res: { value: new T.Vector2(1, 1) }, mixv: { value: 0 }, gain: { value: 1 }, flt: { value: new T.Color(C.pink) } };
world.quadMat = new T.ShaderMaterial({
  uniforms: world.quadU, side: T.DoubleSide,
  vertexShader: `void main(){gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
  fragmentShader: `uniform sampler2D tex;uniform vec2 res;uniform float mixv,gain;uniform vec3 flt;void main(){gl_FragColor=vec4(mix(flt,texture2D(tex,gl_FragCoord.xy/res).rgb,mixv)*gain,1.);}`,
});
world.paneMat = new T.ShaderMaterial({
  vertexShader: `varying vec2 v;varying vec3 c;varying float k;void main(){v=uv;c=instanceColor;k=fract(sin(instanceMatrix[3].x*12.7+instanceMatrix[3].y*78.2)*43758.5);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
  fragmentShader: `varying vec2 v;varying vec3 c;varying float k;void main(){vec2 p=v;float cur=step(abs(p.x-.5),mix(.5,.16,fract(k*7.)));float fold=.82+.18*sin(p.x*90.);vec3 q=c*mix(fold*.62,1.,cur);q*=.55+.75*exp(-dot((p-vec2(.3+.4*k,.8))*vec2(1.4,1.),(p-vec2(.3+.4*k,.8))*vec2(1.4,1.))*6.);float h=step(length((p-vec2(.25+.5*fract(k*3.),.36))*vec2(1.5,1.)),.1)+step(abs(p.x-(.25+.5*fract(k*3.))),.12)*step(p.y,.28);q*=1.-.72*clamp(h,0.,1.)*step(.45,fract(k*11.))*cur;float f=step(.03,p.x)*step(p.x,.97)*step(.03,p.y)*step(p.y,.97)*step(.012,abs(p.x-.5));gl_FragColor=vec4(q*mix(.12,1.,f),1.);}`,
});

export function build(tier) {
  const std = (o) => new T.MeshStandardMaterial({ roughness: 0.7, ...o });
  const paper = X.bumpTex(256, 5, 3), wrinkle = X.bumpTex(256, 4, 9), cream = X.bumpTex(128, 3, 5, [3, 1]);
  const vc = std({ vertexColors: true, roughness: 0.55 });

  const chair = [];
  const box = (w, h, d, r = 0.008) => new T.RoundedBoxGeometry(w, h, d, 2, r);
  const cyl = (a, b, h, n = 10) => new T.CylinderGeometry(a, b, h, n, 1);
  chair.push(at(box(0.42, 0.035, 0.4, 0.015), 0, 0.445, 0));
  for (const x of [-1, 1]) {
    chair.push(at(cyl(0.017, 0.013, 0.44), x * 0.175, 0.22, 0.165, 0.05, 0, -x * 0.05), at(cyl(0.017, 0.013, 0.44), x * 0.175, 0.22, -0.165, -0.08, 0, -x * 0.05));
    chair.push(at(cyl(0.014, 0.018, 0.46), x * 0.185, 0.67, -0.205, -0.13, 0, 0));
    chair.push(at(cyl(0.009, 0.009, 0.32), x * 0.185, 0.2, 0, Math.PI / 2, 0, 0));
  }
  chair.push(at(surf(12, 3, (u, v) => [(u - 0.5) * 0.4, 0.8 + v * 0.1, -0.245 - Math.sin(u * Math.PI) * 0.04 - v * 0.012]), 0, 0, 0), at(surf(12, 3, (u, v) => [(0.5 - u) * 0.4, 0.8 + v * 0.1, -0.263 - Math.sin(u * Math.PI) * 0.04 - v * 0.012]), 0, 0, 0));
  for (const x of [-0.09, 0, 0.09]) chair.push(at(cyl(0.007, 0.007, 0.36), x, 0.64, -0.212 - (x ? 0.008 : 0.014), -0.14, 0, 0));
  props.chair = new Pool(join(chair), std({ roughness: 0.38, side: T.DoubleSide }), 260, { tint: 1 });

  const lathe = (pts, n = 40) => new T.LatheGeometry(pts.map((p) => new T.Vector2(...p)), n);
  const plate = lathe([[0.001, 0], [0.07, 0], [0.074, 0.006], [0.098, 0.014], [0.122, 0.022], [0.123, 0.025], [0.097, 0.018], [0.072, 0.009], [0.001, 0.008]].reverse());
  const pt = X.plateTex();
  props.plate = new Pool(plate, std({ map: pt, roughness: 0.16, side: T.DoubleSide }), 160);
  const shard = new T.LatheGeometry([[0.001, 0], [0.074, 0.004], [0.123, 0.025], [0.097, 0.018], [0.072, 0.01], [0.001, 0.008]].reverse().map((p) => new T.Vector2(...p)), 5, 0, TAU / 9);
  props.shard = new Pool(shard, std({ map: pt, roughness: 0.16, side: T.DoubleSide }), 80);
  props.cup = new Pool(lathe([[0.024, 0.002], [0.027, 0], [0.0365, 0.088], [0.039, 0.09], [0.0355, 0.0895], [0.0258, 0.004], [0.001, 0.004]], 32), std({ map: X.dots(C.milk, C.red, 8, 0.24), roughness: 0.6, side: T.DoubleSide }), 160);
  props.juice = new Pool(at(new T.CircleGeometry(0.0335, 24), 0, 0.066, 0, -Math.PI / 2), std({ color: "#a30a1e", roughness: 0.06 }), 160, { cast: false });
  props.drop = new Pool(new T.SphereGeometry(1, 14, 10), std({ roughness: 0.05 }), 420, { tint: 1 });
  props.hat = new Pool(at(new T.ConeGeometry(0.068, 0.17, 36, 1, true), 0, 0.085, 0), std({ map: X.stripes(["#ffffff", "#8d8d8d"], 8, 0.5), roughness: 0.45, side: T.DoubleSide }), 160, { tint: 1 });
  const pom = new T.IcosahedronGeometry(0.02, 3), pp = pom.attributes.position;
  for (let i = 0; i < pp.count; i++) {
    const v = V(pp.getX(i), pp.getY(i), pp.getZ(i)), k = 1 + 0.28 * Math.sin(v.x * 900) * Math.sin(v.y * 870) * Math.sin(v.z * 910);
    pp.setXYZ(i, v.x * k, v.y * k + 0.172, v.z * k);
  }
  pom.computeVertexNormals();
  props.pom = new Pool(pom, std({ roughness: 1 }), 160, { tint: 1 });

  const card = (hole) => {
    const w = 0.15, h = 0.09, a = 0.42, s = new T.Shape([[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]].map((p) => new T.Vector2(...p)));
    if (hole) s.holes.push(new T.Path([[-0.057, 0.024], [-0.057, 0.066], [0.057, 0.066], [0.057, 0.024]].map((p) => new T.Vector2(...p))));
    const f = () => {
      const g = new T.ExtrudeGeometry(s, { depth: 0.0008, bevelEnabled: false }), p = g.attributes.position, u = g.attributes.uv;
      for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h);
      return g;
    };
    const y = Math.cos(a) * h, z = Math.sin(a) * h;
    return join([at(f(), 0, 0, z, -a), at(f(), 0, 0, -z, -a, Math.PI, 0)].map((g) => g.index ? g.toNonIndexed() : g)).translate(0, 0.001, 0);
  };
  props.card = {};
  for (const w of ["HAPPY", "BIRTH", "DAY", "TO", "YOU", "DEAR", "RSVP"]) props.card[w] = new Pool(card(false), std({ map: X.word(w), bumpMap: paper, bumpScale: 0.3, side: T.DoubleSide }), 24);
  props.card.HOLE = new Pool(card(true), std({ color: "#fffaf3", bumpMap: paper, bumpScale: 0.3, side: T.DoubleSide }), 160);

  const f = new T.Shape();
  f.moveTo(-0.004, 0);
  f.lineTo(-0.0032, 0.1);
  f.quadraticCurveTo(-0.012, 0.115, -0.012, 0.13);
  for (let i = 0; i < 4; i++) {
    const x = -0.012 + i * 0.00667;
    f.lineTo(x + 0.0003, 0.172);
    f.lineTo(x + 0.0036, 0.172);
    if (i < 3) f.lineTo(x + 0.0042, 0.137), f.lineTo(x + 0.0064, 0.137);
  }
  f.lineTo(0.012, 0.13);
  f.quadraticCurveTo(0.012, 0.115, 0.0032, 0.1);
  f.lineTo(0.004, 0);
  const fk = new T.ExtrudeGeometry(f, { depth: 0.0016, bevelEnabled: true, bevelSize: 0.0005, bevelThickness: 0.0005, bevelSegments: 1, curveSegments: 6 }), fp = fk.attributes.position;
  for (let i = 0; i < fp.count; i++) fp.setZ(i, fp.getZ(i) + Math.sin(clamp(fp.getY(i) / 0.172) * Math.PI * 1.6) * 0.006);
  fk.computeVertexNormals();
  props.fork = new Pool(fk, std({ color: "#e8e2de", metalness: 1, roughness: 0.2 }), 160);

  const R = 0.165, HH = 0.115, seg = TAU / 8;
  const top = surf(10, 7, (u, v) => {
    const r = v * R, a = (0.5 - u) * seg;
    return [Math.sin(a) * r, HH + 0.003 * Math.sin(r * 160 + a * 5) - (v > 0.93 ? (v - 0.93) * 0.09 : 0), Math.cos(a) * r];
  }), side = surf(10, 8, (u, v) => {
    const a = (0.5 - u) * seg, r = R + 0.0022 * Math.sin(v * 38) + 0.001 * Math.sin(a * 60);
    return [Math.sin(a) * r, (1 - v) * HH - (v < 0.02 ? 0.006 : 0), Math.cos(a) * r];
  });
  props.wedge = new Pool(join([top, side]), std({ color: "#fff8f0", roughness: 0.55, bumpMap: cream, bumpScale: 0.6, side: T.DoubleSide }), 48);
  const cutf = (s) => surf(1, 1, (u, v) => [Math.sin(s * seg / 2) * R * 0.985 * v, HH * 0.985 * u, Math.cos(s * seg / 2) * R * 0.985 * v], (u, v) => [v, u]);
  props.cut = new Pool(join([cutf(1), cutf(-1)]), std({ map: X.spongeTex(), roughness: 0.95, side: T.DoubleSide }), 48);
  const sw = surf(40, 14, (u, v) => {
    const a = -u * TAU, r = 0.021 * (1 - v) ** 0.75 * (1 + 0.2 * Math.cos(a * 7)), t = a + v * 2.6;
    return [Math.cos(t) * r, v * 0.034, Math.sin(t) * r];
  });
  props.swirl = new Pool(weld(sw, 40, 14), std({ color: "#fffaf4", roughness: 0.5 }), 160);
  const be = weld(surf(24, 16, (u, v) => {
    const a = u * TAU, p = v * Math.PI, r = Math.sin(p) * 0.019 * (1.12 - 0.42 * v), y = Math.cos(p) * 0.023;
    return [Math.cos(-a) * r, y, Math.sin(-a) * r];
  }), 24, 16);
  props.berry = new Pool(be, std({ map: X.berryTex(), roughness: 0.22 }), 160);
  const lf = [];
  for (let i = 0; i < 7; i++) lf.push(at(new T.ConeGeometry(0.004, 0.019, 4), 0, 0, 0.01, Math.PI / 2 - 0.25, 0, 0, [1, 1, 0.4])), lf.at(-1).rotateY((i / 7) * TAU);
  props.leaf = new Pool(join(lf).translate(0, 0.021, 0), std({ color: "#2f7d36", roughness: 0.6 }), 160);

  const cd = surf(20, 16, (u, v) => {
    const a = -u * TAU, r = 0.0052 * (1 + 0.1 * Math.cos(a * 3 + v * 26));
    return [Math.cos(a) * r, v * 0.085, Math.sin(a) * r];
  }, (u, v) => [u + v * 1.0, v]);
  const capg = at(new T.CircleGeometry(0.0052, 16), 0, 0.085, 0, -Math.PI / 2);
  props.candle = new Pool(join([weld(cd, 20, 16), capg]), std({ map: X.stripes([C.red, C.milk], 4, 0, 256, 32), roughness: 0.4 }), 80);
  props.wick = new Pool(at(cyl(0.0008, 0.0008, 0.01, 6), 0, 0.09, 0), std({ color: "#1a0a0a" }), 80);
  const flame = new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: flameU,
    vertexShader: `varying vec2 v;varying float k;uniform float t;void main(){v=uv;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float s=length(instanceMatrix[0].xyz);k=instanceMatrix[3].x*31.+instanceMatrix[3].z*17.;c.xy+=vec2(position.x,position.y)*s;gl_Position=projectionMatrix*c;}`,
    fragmentShader: `varying vec2 v;varying float k;uniform float t,amp;void main(){vec2 p=vec2((v.x-.5)*2.,v.y);float w=sin(t*9.+k)*.05+sin(t*23.+k*2.)*.025;p.x+=w*p.y*p.y*3.;float y=(p.y-.3)/.45;float r=.17*sqrt(max(0.,1.-y))*smoothstep(-.22,.35,y);float d=abs(p.x)-r;float a=smoothstep(.035,-.05,d)*step(-.22,y)*step(y,1.);float c=smoothstep(.0,-.1,d);vec3 q=mix(vec3(1.,.32,.05),vec3(1.,.86,.45),c)*(1.2+c*3.4);q=mix(vec3(.12,.2,.75),q,smoothstep(-.15,.22,y));float g=exp(-dot((p-vec2(0.,.42))*vec2(1.,1.1),(p-vec2(0.,.42))*vec2(1.,1.1))*7.)*smoothstep(1.,.55,abs(p.x))*smoothstep(0.,.2,v.y)*smoothstep(1.,.8,v.y);gl_FragColor=vec4((q*a+vec3(1.,.36,.12)*g*.22)*amp,1.);}`,
  });
  props.flame = new Pool(new T.PlaneGeometry(1, 1), flame, 80, { cast: false, recv: false });
  props.flame.m.renderOrder = 5;

  props.puff = new Pool(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    vertexShader: `varying vec2 v;varying vec3 c;void main(){v=uv-.5;c=instanceColor;vec4 q=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);q.x+=position.x*length(instanceMatrix[0].xyz);q.y+=position.y*length(instanceMatrix[1].xyz);gl_Position=projectionMatrix*q;}`,
    fragmentShader: `varying vec2 v;varying vec3 c;void main(){float d=dot(v,v)*4.;gl_FragColor=vec4(c*exp(-d*5.)*smoothstep(1.,.6,d),1.);}`,
  }), 200, { cast: false, recv: false, tint: 1 });
  props.puff.m.renderOrder = 6;
  props.popper = new Pool(join([paint(at(new T.CylinderGeometry(0.034, 0.012, 0.09, 24, 1, true), 0, 0.075, 0), "#ffffff"), paint(at(new T.CylinderGeometry(0.0125, 0.008, 0.03, 16), 0, 0.016, 0), "#ffffff"), paint(at(new T.TorusGeometry(0.034, 0.002, 6, 24), 0, 0.12, 0, Math.PI / 2), C.yel), paint(at(cyl(0.0012, 0.0012, 0.07, 5), 0, -0.03, 0), "#ffffff")]), std({ map: X.stripes([C.red, C.milk, C.pink, C.milk], 8, 0.3), vertexColors: true, roughness: 0.4, side: T.DoubleSide }), 24, { tint: 1 });
  props.paper = new Pool(new T.PlaneGeometry(0.013, 0.022), std({ roughness: 0.42, side: T.DoubleSide }), tier ? 1100 : 600, { tint: 1 });
  const st = surf(150, 1, (u, v) => {
    const a = u * TAU * 7;
    return [Math.cos(a) * 0.03, u + v * 0.013, Math.sin(a) * 0.03];
  });
  props.stream = new Pool(st, std({ roughness: 0.5, side: T.DoubleSide }), 40, { tint: 1 });
  const ba = weld(surf(36, 26, (u, v) => {
    const a = -u * TAU, p = v * Math.PI, r = Math.sin(p) * 0.13 * (1 - 0.13 * (v > 0.5 ? (v - 0.5) * 2 : 0)), y = Math.cos(p) * (v > 0.5 ? 0.165 : 0.142);
    return [Math.cos(a) * r, y, Math.sin(a) * r];
  }), 36, 26);
  props.balloon = new Pool(join([ba, at(new T.ConeGeometry(0.014, 0.022, 14), 0, -0.172, 0)]), std({ roughness: 0.1, side: T.DoubleSide }), 90, { tint: 1 });
  props.string = new Pool(at(cyl(0.001, 0.001, 1, 5), 0, -0.5, 0), std({ color: C.milk }), 90, { cast: false });

  const Zn = 220, Zm = 26;
  const zero = surf(Zn, Zm, (u, v) => {
    const a = u * TAU, b = v * TAU, c = Math.cos(a), s = Math.sin(a), q = (x) => Math.sign(x) * Math.abs(x) ** 0.86;
    const cx = q(c) * 0.17, cy = q(s) * 0.29, nx = c / 0.17, ny = s / 0.29, l = Math.hypot(nx, ny), ed = Math.abs(Math.cos(b)), wr = Math.sin(a * 46 + Math.sin(a * 9) * 3) * 0.5 + Math.sin(a * 71 + 2) * 0.35;
    const io = Math.cos(b), w = (io * 0.098 + Math.sign(io) * Math.max(0, ed - 0.9) * 0.08) * (1 + 0.02 * wr * ed ** 3), d = Math.sign(Math.sin(b)) * Math.abs(Math.sin(b)) ** 0.72 * 0.088 * (1 + 0.16 * wr * ed ** 2);
    return [cx + (nx / l) * w, cy + (ny / l) * w, d];
  }, (u, v) => [u * 6, v * 2]);
  weld(zero, Zn, Zm);
  const zl = surf(110, 14, (u, v) => {
    const a = u * TAU, b = v * TAU, c = Math.cos(a), s = Math.sin(a), q = (x) => Math.sign(x) * Math.abs(x) ** 0.86;
    const nx = c / 0.17, ny = s / 0.29, l = Math.hypot(nx, ny), ed = Math.abs(Math.cos(b)), wr = Math.sin(a * 46 + Math.sin(a * 9) * 3), w = Math.cos(b) * 0.1, d = Math.sign(Math.sin(b)) * Math.abs(Math.sin(b)) ** 0.72 * 0.088 * (1 + 0.14 * wr * ed ** 2);
    return [q(c) * 0.17 + (nx / l) * w, q(s) * 0.29 + (ny / l) * w, d];
  }, (u, v) => [u * 6, v * 2]);
  weld(zl, 110, 14);
  props.zeroLo = new Pool(zl, std({ color: "#ffc53a", metalness: 1, roughness: 0.17, bumpMap: wrinkle, bumpScale: 0.6, side: T.DoubleSide }), 170, { tint: 1 });
  props.wax = new Pool(zero.clone().scale(0.09, 0.09, 0.075).translate(0, 0.035, 0), std({ color: C.red, roughness: 0.35 }), 12, { tint: 1 });
  props.zero = new Pool(zero, std({ color: "#ffc53a", metalness: 1, roughness: 0.17, bumpMap: wrinkle, bumpScale: 0.6, side: T.DoubleSide }), 60, { tint: 1 });

  props.quad = new Pool(new T.PlaneGeometry(1, 1), world.quadMat, 16, { cast: false, recv: false });
  props.pane = new Pool(new T.PlaneGeometry(1, 1), world.paneMat, 700, { cast: false, recv: false, tint: 1 });

  const rib = (w, h, d) => [paint(box(w * 1.012, h, 0.03, 0.002), "#fff6ef"), paint(box(0.03, h, d * 1.012, 0.002), "#fff6ef")];
  props.gift = new Pool(at(join([paint(box(0.2, 0.13, 0.2, 0.004), C.red), ...rib(0.2, 0.1302, 0.2)]), 0, 0.065, 0), vc, 24);
  const bow = [];
  for (const s of [-1, 1]) for (const r of [0, 1.1]) bow.push(paint(at(new T.TorusGeometry(0.026, 0.0055, 6, 18), s * 0.03, 0.062, 0, 0, r, s * 0.5, [1.2, 0.8, 1.9]), "#fff6ef"));
  props.lid = new Pool(join([paint(at(box(0.212, 0.034, 0.212, 0.004), 0, 0.017, 0), C.red), ...rib(0.212, 0.0345, 0.212).map((g) => at(g, 0, 0.0172, 0)), ...bow]), vc, 24);

  const foot = (sx) => {
    const L = 0.235, wd = (z) => 0.037 * (0.8 + 0.32 * Math.sin(clamp(z * 1.15 - 0.1) * Math.PI)) * Math.min(1, Math.sqrt(1 - ((z - 0.5) * 2) ** 8)), hh = (z) => lerp(0.06, 0.036, clamp((z - 0.35) / 0.3)) * Math.sqrt(1 - ((z - 0.5) * 2) ** 6);
    const up = surf(28, 24, (u, v) => {
      const a = u * Math.PI, z = v * 0.998 + 0.001;
      return [Math.cos(a) * wd(z) + sx * 0.006 * z, 0.012 + Math.sin(a) ** 0.7 * hh(z), (z - 0.5) * L];
    });
    const so = surf(28, 24, (u, v) => {
      const a = u * Math.PI, z = v * 0.998 + 0.001;
      return [Math.cos(a) * wd(z) * 1.06 + sx * 0.006 * z, (u === 0 || u === 1) ? 0 : 0.013, (z - 0.5) * L * 1.02];
    });
    const op = at(new T.CircleGeometry(1, 24), sx * 0.001, 0.0735, -0.055, -Math.PI / 2 + 0.12, 0, 0, [0.026, 0.045, 1]);
    const strap = at(new T.TorusGeometry(0.036, 0.005, 6, 24, Math.PI), sx * 0.002, 0.02, 0.006, -0.1, 0, 0, [1.02, 1.05, 1.6]);
    return [paint(up, C.red), paint(so, "#3a1010"), paint(op, "#200408"), paint(strap, C.red)];
  };
  props.shoe = new Pool(join([...foot(1).map((g) => at(g, 0.05, 0, 0)), ...foot(-1).map((g) => at(g, -0.05, 0, 0.012, 0, 0.12))]), std({ vertexColors: true, roughness: 0.16, side: T.DoubleSide }), 4);

  const phone = join([at(box(0.074, 0.009, 0.15, 0.004), 0, 0.0045, 0)]);
  props.phone = new Pool(phone, std({ color: "#241014", roughness: 0.3 }), 4);
  const scr = new T.MeshBasicMaterial({ map: X.phoneTex(0), toneMapped: false });
  props.screen = new Pool(at(new T.PlaneGeometry(0.068, 0.142), 0, 0.0094, 0, -Math.PI / 2), scr, 4, { cast: false, recv: false });
  world.setRsvp = (n) => {
    scr.map = X.phoneTex(n);
    scr.needsUpdate = true;
  };

  const sk = "#e9b092", tw = 0.17;
  const fine = (pts, n) => new T.SplineCurve(pts.map((q) => new T.Vector2(...q))).getSpacedPoints(n).map((q) => [Math.max(0.001, q.x), q.y]);
  const knit = (g, a, b, n) => {
    const p = g.attributes.position, c = new Float32Array(p.count * 3), A = new T.Color(a), B = new T.Color(b);
    for (let i = 0; i < p.count; i++) (Math.floor((p.getY(i) + 3) * n) % 2 ? A : B).toArray(c, i * 3);
    g.setAttribute("color", new T.BufferAttribute(c, 3));
    return g;
  };
  const sleeve = (g, a, b) => {
    const p = g.attributes.position, c = new Float32Array(p.count * 3), A = new T.Color(a), B = new T.Color(b);
    for (let i = 0; i < p.count; i++) (Math.floor(Math.floor(i / 17) / 9) % 2 ? B : A).toArray(c, i * 3);
    g.setAttribute("color", new T.BufferAttribute(c, 3));
    return g;
  };
  const tube = (pts, r0, r1) => {
    const g = new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((q) => V(...q)), false, "centripetal"), 96, 1, 16), c = new T.CatmullRomCurve3(pts.map((q) => V(...q)), false, "centripetal"), p = g.attributes.position, o = V(0, 0, 0);
    for (let i = 0; i <= 96; i++) {
      c.getPointAt(i / 96, o);
      const r = lerp(r0, r1, i / 96);
      for (let j = 0; j <= 16; j++) {
        const k = i * 17 + j;
        p.setXYZ(k, o.x + (p.getX(k) - o.x) * r, o.y + (p.getY(k) - o.y) * r, o.z + (p.getZ(k) - o.z) * r);
      }
    }
    g.computeVertexNormals();
    return g;
  };
  const body = (a, b, arms) => {
    const out = [];
    out.push(knit(at(lathe(fine([[0.19, -0.35], [0.175, -0.1], [0.165, 0.06], [0.178, 0.24], [0.2, 0.38], [0.192, 0.45], [0.15, 0.505], [0.085, 0.54], [0.062, 0.56], [0.058, 0.585], [0.001, 0.59]], 260), 40), 0, 0, 0, 0, 0, 0, [1, 1, 0.64]), a, b, 17));
    out.push(paint(at(cyl(0.042, 0.048, 0.12, 20), 0, 0.6, 0), sk));
    out.push(paint(at(new T.SphereGeometry(0.098, 32, 26), 0, 0.71, 0.006, 0, 0, 0, [0.9, 1.14, 1]), sk));
    out.push(paint(at(new T.SphereGeometry(0.108, 32, 26, 0, TAU, 0, 1.75), 0, 0.725, -0.012, -0.5, 0, 0, [1, 1.12, 1.02]), "#2a0d10"));
    out.push(paint(at(new T.SphereGeometry(0.1, 28, 22), 0, 0.675, -0.04, 0, 0, 0, [1.1, 1.4, 0.8]), "#2a0d10"));
    for (const s of [-1, 1]) {
      const q = arms.map(([x, y, z]) => [x * s, y, z]);
      out.push(knit(at(new T.SphereGeometry(0.062, 20, 16), q[0][0], q[0][1], q[0][2]), a, a, 17), sleeve(tube(q, 0.06, 0.04), a, b));
      out.push(paint(at(new T.SphereGeometry(0.04, 18, 14), q.at(-1)[0], q.at(-1)[1], q.at(-1)[2], 0, 0, 0, [0.85, 1.15, 0.95]), sk));
    }
    return out;
  };
  const pr = body("#c8102e", "#fff1e4", [[0.17, 0.44, 0], [0.265, 0.3, 0.05], [0.235, 0.27, 0.15], [0.13, 0.5, 0.18], [0.064, 0.645, 0.155]]);
  pr.push(paint(at(box(0.12, 0.07, 0.04, 0.012), 0, 0.69, 0.145), "#2b2226"), paint(at(cyl(0.024, 0.026, 0.03, 20), -0.005, 0.685, 0.175, Math.PI / 2), "#17100f"));
  const guest = body("#ffd23f", "#ffd23f", [[0.17, 0.44, 0], [0.24, 0.24, 0.02], [0.22, 0.02, 0.06], [0.1, -0.1, 0.15]]);
  for (const s of [-1, 1]) guest.push(paint(at(new T.SphereGeometry(0.008, 12, 10), s * 0.033, 0.722, 0.0985), "#200408"), paint(at(new T.SphereGeometry(0.018, 14, 10), s * 0.052, 0.688, 0.076, 0, 0, 0, [1, 0.7, 0.5]), "#ee7f7a"));
  guest.push(paint(at(new T.TorusGeometry(0.022, 0.0032, 8, 20, 2.2), 0, 0.686, 0.099, -0.1, 0, Math.PI + 0.47), "#8d1230"));
  props.guest = new Pool(join(guest), std({ vertexColors: true, roughness: 0.75, side: T.DoubleSide }), 2);
  props.person = new Pool(join(pr), std({ vertexColors: true, roughness: 0.75, side: T.DoubleSide }), 4);

  const ct = X.cloth();
  const cm = std({ map: ct, roughness: 0.85, bumpMap: paper, bumpScale: 0.4, side: T.DoubleSide });
  cloths.room = strip(120, cm);
  cloths.room.userData.shape(-2.05, 2.05, (x) => [x, 0, 0]);
  const endp = profile(0.95, 0.74, 0.3, 0.1);
  for (const s of [-1, 1]) {
    const g = surf(30, 8, (u, v) => [s * (2.05 + 0.012 + 0.02 * v + Math.sin(u * 21) * 0.03 * v), 0.744 - v * 0.3, (u - 0.5) * (0.98 + v * 0.06) * s], (u, v) => [u * 1.55, v * 0.48]);
    const m = new T.Mesh(g, cm);
    m.castShadow = m.receiveShadow = true;
    cloths.room.add(m);
  }
  const under = [];
  for (const x of [-1.8, 0, 1.8]) for (const z of [-0.36, 0.36]) under.push(at(cyl(0.03, 0.022, 0.72, 12), x, 0.36, z));
  const tl = new T.Mesh(join(under), std({ color: "#7a3a30", roughness: 0.5 }));
  tl.castShadow = tl.receiveShadow = true;
  cloths.room.add(tl);
  cloths.long = strip(tier ? 420 : 260, cm);
  cloths.long.visible = false;

  const room = (world.room = new T.Group());
  scene.add(room);
  const wall = X.wallpaper(), wm = (rx, ry) => {
    const t = wall.clone();
    t.repeat.set(rx, ry);
    return std({ map: t, roughness: 0.9, side: T.DoubleSide });
  };
  const add = (g, m, o = room) => {
    const k = new T.Mesh(g, m);
    k.castShadow = k.receiveShadow = true;
    o.add(k);
    return k;
  };
  const W = 6.4, D0 = -1.75, D1 = 3.2, HT = 2.5;
  const floor = add(at(new T.PlaneGeometry(W, D1 - D0), 0, 0, (D0 + D1) / 2, -Math.PI / 2), std({ map: X.planks(), roughness: 0.42 }));
  world.floor = floor;
  const wx = 1.55, ww = 0.72, wy0 = 0.98, wy1 = 2.12;
  const ws = new T.Shape([[-W / 2, 0], [W / 2, 0], [W / 2, HT], [-W / 2, HT]].map((p) => new T.Vector2(...p)));
  ws.holes.push(new T.Path([[wx - ww, wy0], [wx - ww, wy1], [wx + ww, wy1], [wx + ww, wy0]].map((p) => new T.Vector2(...p))));
  const wg = new T.ShapeGeometry(ws), wu = wg.attributes.uv;
  for (let i = 0; i < wu.count; i++) wu.setXY(i, wu.getX(i) / 1.25, wu.getY(i) / 1.25);
  world.back = add(wg.translate(0, 0, D0), wm(1, 1));
  world.left = add(at(new T.PlaneGeometry(D1 - D0, HT), -W / 2, HT / 2, (D0 + D1) / 2, 0, Math.PI / 2), wm((D1 - D0) / 1.25, 2));
  world.right = add(at(new T.PlaneGeometry(D1 - D0, HT), W / 2, HT / 2, (D0 + D1) / 2, 0, -Math.PI / 2), wm((D1 - D0) / 1.25, 2));
  world.front = add(at(new T.PlaneGeometry(W, HT), 0, HT / 2, D1, 0, Math.PI), wm(W / 1.25, 2));
  world.ceil = add(at(new T.PlaneGeometry(W, D1 - D0), 0, HT, (D0 + D1) / 2, Math.PI / 2), std({ color: "#f6dcd8", roughness: 1 }));
  const wd = std({ color: "#fff4ea", roughness: 0.45 });
  const wain = (world.wain = add(join([at(box(W, 0.1, 0.02), 0, 0.05, D0 + 0.012), at(box(D1 - D0, 0.1, 0.02), -W / 2 + 0.012, 0.05, (D0 + D1) / 2, 0, Math.PI / 2), at(box(D1 - D0, 0.1, 0.02), W / 2 - 0.012, 0.05, (D0 + D1) / 2, 0, Math.PI / 2)]), wd));
  const win = (world.win = new T.Group());
  room.add(win);
  const fr = [];
  for (const [x, y, w, h] of [[wx - ww, 1.55, 0.06, 1.2], [wx + ww, 1.55, 0.06, 1.2], [wx, wy1, 1.5, 0.06], [wx, wy0, 1.56, 0.07], [wx, 1.55, 0.04, 1.14]]) fr.push(at(box(w, h, 0.07, 0.006), x, y, D0));
  world.frame = add(join(fr), wd, win);
  world.glass = add(at(new T.PlaneGeometry(ww * 2, wy1 - wy0), wx, (wy0 + wy1) / 2, D0 - 0.015), std({ map: X.night(), roughness: 0.35, envMapIntensity: 0.15 }), win);
  world.glass.castShadow = false;
  world.refl = new T.Mesh(at(new T.PlaneGeometry(ww * 2, wy1 - wy0), wx, (wy0 + wy1) / 2, D0 - 0.05, 0, Math.PI), new T.MeshBasicMaterial({ map: X.night(), transparent: true, blending: T.AdditiveBlending, depthWrite: false, color: new T.Color(0.5, 0.42, 0.55) }));
  world.refl.visible = false;
  room.add(world.refl);
  const cu = [];
  for (const s of [-1, 1]) cu.push(at(surf(60, 1, (u, v) => [(u - 0.5) * 0.42, -v * 1.42, Math.sin(u * 44) * 0.03 + 0.09]), wx + s * 0.86, 2.24, D0));
  world.curtain = add(join(cu), std({ color: C.red, roughness: 0.95, side: T.DoubleSide }), win);
  add(at(cyl(0.012, 0.012, 2.3, 12), wx, 2.25, D0 + 0.09, 0, 0, Math.PI / 2), std({ color: C.yel, metalness: 1, roughness: 0.3 }), win);

  const bn = (world.banner = new T.Group());
  room.add(bn);
  const fl = [], n = 13, bx = (i) => -2.75 + i * 0.262, by = (i) => 2.12 - Math.sin(((i + 0.5) / n) * Math.PI) * 0.2;
  for (let i = 0; i < n; i++) {
    const s = new T.Shape([[-0.105, 0], [-0.105, -0.17], [0, -0.26], [0.105, -0.17], [0.105, 0]].map((p) => new T.Vector2(...p))), g = new T.ShapeGeometry(s), p = g.attributes.position, u = g.attributes.uv;
    for (let k = 0; k < p.count; k++) u.setXY(k, (i + (p.getX(k) + 0.105) / 0.21) / n, 1 + p.getY(k) / 0.26);
    fl.push(at(g, bx(i), by(i), D0 + 0.035 + rnd(i) * 0.02, -0.05 + srnd(i) * 0.05, srnd(i, 2) * 0.14, Math.cos(((i + 0.5) / n) * Math.PI) * -0.12));
  }
  add(join(fl), std({ map: X.flagTex(), roughness: 0.7, side: T.DoubleSide }), bn);
  const cp = new T.CatmullRomCurve3([...Array(15)].map((_, i) => V(bx(i - 1), by(i - 1) + 0.004, D0 + 0.03)));
  add(new T.TubeGeometry(cp, 60, 0.003, 5), std({ color: C.milk }), bn);

  const ck = (world.clock = new T.Group());
  ck.position.set(2.88, 1.78, D0 + 0.03);
  room.add(ck);
  add(at(cyl(0.17, 0.17, 0.05, 48), 0, 0, 0, Math.PI / 2), std({ color: C.red, roughness: 0.3 }), ck);
  add(at(new T.CircleGeometry(0.15, 48), 0, 0, 0.0262), std({ map: X.clockTex(), roughness: 0.5 }), ck);
  const hand = (l, w) => add(at(box(w, l, 0.004, 0.001), 0, l / 2 - 0.015, 0), std({ color: C.ink }), ck);
  world.hh = hand(0.085, 0.011);
  world.mh = hand(0.128, 0.007);
  world.hh.position.z = 0.032;
  world.mh.position.z = 0.038;

  const dr = (world.door = new T.Group());
  room.add(dr);
  add(join([at(box(0.05, 2.05, 0.86, 0.004), W / 2 - 0.02, 1.02, 2.1), at(box(0.02, 0.8, 0.6, 0.02), W / 2 - 0.045, 1.5, 2.1), at(box(0.02, 0.62, 0.6, 0.02), W / 2 - 0.045, 0.55, 2.1)]), wd, dr);
  add(at(new T.SphereGeometry(0.032, 20, 16), W / 2 - 0.1, 0.98, 1.77), std({ color: C.yel, metalness: 1, roughness: 0.2 }), dr);
  add(at(box(0.5, 0.012, 0.8, 0.005), W / 2 - 0.42, 0.006, 2.1), std({ color: C.ink, roughness: 1, bumpMap: paper, bumpScale: 2 }), dr);

  const lw = (world.longwall = new T.Mesh(at(new T.PlaneGeometry(26, 2.5), 9, 1.25, -1.62), wm(26 / 1.25, 2)));
  lw.receiveShadow = true;
  lw.visible = false;
  scene.add(lw);
  const fs = new T.Shape([[-60, -40], [60, -40], [60, 40], [-60, 40]].map((p) => new T.Vector2(...p)));
  fs.holes.push(new T.Path([[wx - ww, wy0], [wx - ww, wy1], [wx + ww, wy1], [wx + ww, wy0]].map((p) => new T.Vector2(...p))));
  const fa = (world.facade = new T.Mesh(at(new T.ShapeGeometry(fs), 0, 0, D0 - 0.09), std({ map: X.facade(), roughness: 0.95, side: T.DoubleSide })));
  fa.geometry.attributes.uv.array.forEach((_, i, a) => (a[i] = (a[i] - (i % 2 ? 0.1 : 0.1)) / 2.9));
  fa.visible = false;
  scene.add(fa);
  const pl = (world.plain = new T.Mesh(new T.PlaneGeometry(60, 40), std({ color: C.pink, roughness: 0.9 })));
  pl.receiveShadow = true;
  pl.visible = false;
  scene.add(pl);
  world.tables = [cloths.long];
  for (let i = 1; i < 4; i++) {
    const m = new T.Mesh(cloths.long.geometry, cm);
    m.frustumCulled = m.visible = m.matrixAutoUpdate = false;
    m.castShadow = m.receiveShadow = true;
    scene.add(m);
    world.tables.push(m);
  }
  scene.fog = new T.Fog("#2a0610", 1e4, 2e4);
  const L = (world.L = {});
  L.flash = new T.SpotLight("#fff3ea", 0, 0, 0.9, 0.45, 2);
  L.flash.castShadow = true;
  L.flash.shadow.mapSize.setScalar(tier ? 2048 : 1024);
  L.flash.shadow.camera.near = 0.05;
  L.flash.shadow.camera.far = 14;
  L.flash.shadow.bias = -0.0004;
  L.flash.shadow.normalBias = 0.004;
  L.flash.shadow.radius = 1.6;
  scene.add(L.flash, L.flash.target);
  L.a = new T.PointLight("#ff9a4a", 0, 0, 2);
  L.b = new T.PointLight("#ff9a4a", 0, 0, 2);
  L.hemi = new T.HemisphereLight("#ffd9d0", "#5a1420", 0);
  scene.add(L.a, L.b, L.hemi);
}
const pools = () => Object.values(props).flatMap((p) => (p instanceof Pool ? [p] : Object.values(p)));
let all = null;
export const begin = () => (all ??= pools()).forEach((p) => p.begin());
export const end = () => all.forEach((p) => p.end());
export const envScene = () => {
  const s = new T.Scene(), b = (w, h, x, y, z, c, k) => {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  s.add(new T.Mesh(new T.BoxGeometry(12, 8, 12), new T.MeshBasicMaterial({ color: "#7c4450", side: T.BackSide })));
  b(5, 2, 0, 3.6, 1, "#fff0e4", 5);
  b(1.2, 3.4, -5.4, 0.5, 2, "#ffd8d0", 6);
  b(1.2, 3.4, 5.4, 0.4, 3, "#ffe9dd", 4);
  b(2.4, 1.4, 1, 0.5, 5.6, "#ffffff", 8);
  b(9, 3, 0, -3.7, 0, "#5a1a1c", 1);
  return s;
};
