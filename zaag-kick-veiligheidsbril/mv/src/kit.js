import * as T from "three";
import glyphs from "./glyphs.json";

export const C = { blue: "#0062b8", deep: "#003a75", night: "#0a2347", yellow: "#ffb800", red: "#d0121f", green: "#008a52", white: "#f6f5f1", black: "#17181a", wood: "#e6b374", steel: "#c9d0d6", brown: "#4a2a10", sky: "#8fc6ea" };
export const TAU = Math.PI * 2;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a, b, k) => a + (b - a) * k;
export const smooth = (x, a = 0, b = 1) => ((x = clamp((x - a) / (b - a))), x * x * (3 - 2 * x));
export const out3 = (x) => 1 - (1 - clamp(x)) ** 3;
export const in2 = (x) => clamp(x) ** 2;
export const back = (x) => ((x = clamp(x)), 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2);
export const rnd = (a, b = 0) => {
  const s = Math.sin(a * 127.1 + b * 311.7 + 1.3) * 43758.5453;
  return s - Math.floor(s);
};

export const U = { glare: { value: new T.Vector4(0, 0, 6, 0) } };
const cols = new Map();
export const col = (c) => {
  if (c.isColor) return c;
  if (!cols.has(c)) cols.set(c, new T.Color(c));
  return cols.get(c);
};
export const blend = (a, b, k) => new T.Color().lerpColors(col(a), col(b), clamp(k));

const NOISE = `
float h1(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 hexc(vec2 p){vec2 r=vec2(1.,1.7320508),h=r*.5,a=mod(p,r)-h,b=mod(p-h,r)-h;vec2 g=dot(a,a)<dot(b,b)?a:b;vec2 q=abs(g);return vec3(.5-max(dot(q,vec2(.5,.8660254)),q.x),p-g);}
`;
const V_HEAD = `
attribute vec4 iCut;attribute vec4 iOrg;
varying float vD;varying vec2 vLim;varying vec3 vCapN;varying vec3 vLoc;varying vec3 vWp;varying vec4 vOrg;varying float vNz;varying float vGlow;varying float vDet;`;
const V_BODY = `
{vec2 cd=vec2(cos(iCut.x),sin(iCut.x));vD=dot(position.xy,cd);vLim=iCut.yz;vGlow=iCut.w;
mat3 im=mat3(instanceMatrix);vec3 sc=vec3(length(im[0]),length(im[1]),length(im[2]));
vLoc=position*sc+iOrg.xyz;vOrg=iOrg;vNz=abs(normal.z);vDet=determinant(im);
vCapN=normalize((viewMatrix*vec4(mat3(modelMatrix)*im*vec3(cd,0.),0.)).xyz);
vWp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;}`;
const F_HEAD = `
varying float vD;varying vec2 vLim;varying vec3 vCapN;varying vec3 vLoc;varying vec3 vWp;varying vec4 vOrg;varying float vNz;varying float vGlow;varying float vDet;uniform vec4 uGlare;${NOISE}`;
const SURF = {
  enamel: `diffuseColor.rgb*=mix(.82,1.,smoothstep(.2,.6,vNz));`,
  sheet: `{vec3 hx=hexc(vLoc.xy*4.6);float hc=h1(vec3(floor(hx.yz*7.),3.));float aa=fwidth(vLoc.x)*4.6;
float ed=smoothstep(.0,.05+aa,hx.x);float vis=1.-smoothstep(.12,.4,aa);
diffuseColor.rgb*=mix(1.,mix(1.09,.97+.06*hc,ed),vis);
float gd=distance(vWp.xy,uGlare.xy)/uGlare.z;diffuseColor.rgb+=diffuseColor.rgb*uGlare.w*exp(-gd*gd)*mix(1.,.55+.9*hc,vis);
diffuseColor.rgb=mix(vec3(.62,.65,.68),diffuseColor.rgb,smoothstep(.3,.7,vNz));}`,
  wood: `{vec3 p=vLoc;float wb=ns(p*vec3(.22,.8,.8)+vOrg.w);
float r=length(vec2(p.y+2.1+vOrg.w*.7,p.z*1.1+1.7))+.42*wb;float q=fract(r*2.6);
float lt=smoothstep(.02,.5,q)*(1.-smoothstep(.93,1.,q));float fb=ns(p*vec3(1.1,34.,34.));
vec3 base=diffuseColor.rgb;diffuseColor.rgb=mix(base*vec3(.70,.60,.50),base*1.07,lt)*(.94+.12*fb);}`,
  steel: `{float br=ns(vec3(vLoc.x*1.2,vLoc.y*46.,1.));diffuseColor.rgb*=.86+.2*br;}`,
};
const CLIP = `if(vD<vLim.x||vD>vLim.y)discard;`;
const CAP = `if(vDet<0.)normal=-normal;if(gl_FrontFacing==(vDet<0.))normal=dot(vCapN,normalize(vViewPosition))<0.?-vCapN:vCapN;`;

const material = (kind) => {
  const p = { enamel: { roughness: 0.42, metalness: 0 }, sheet: { roughness: 0.5, metalness: 0 }, wood: { roughness: 0.78, metalness: 0 }, steel: { roughness: 0.34, metalness: 0.75 } }[kind];
  const m = new T.MeshStandardMaterial({ color: "#fff", side: T.DoubleSide, envMapIntensity: { steel: 1.25, sheet: 0.16, wood: 0.22, enamel: 0.3 }[kind], ...p });
  m.shadowSide = T.DoubleSide;
  m.onBeforeCompile = (s) => {
    s.uniforms.uGlare = U.glare;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>" + V_HEAD).replace("#include <begin_vertex>", "#include <begin_vertex>" + V_BODY);
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", "#include <common>" + F_HEAD)
      .replace("#include <clipping_planes_fragment>", CLIP)
      .replace("#include <color_fragment>", "#include <color_fragment>\n" + SURF[kind])
      .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n" + CAP)
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vGlow;");
  };
  m.customProgramCacheKey = () => "zaag-" + kind;
  return m;
};
const depthMat = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, side: T.DoubleSide });
depthMat.onBeforeCompile = (s) => {
  s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 iCut;varying float vD;varying vec2 vLim;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvD=dot(position.xy,vec2(cos(iCut.x),sin(iCut.x)));vLim=iCut.yz;");
  s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vD;varying vec2 vLim;").replace("#include <clipping_planes_fragment>", CLIP);
};
depthMat.customProgramCacheKey = () => "zaag-depth";
const mats = { enamel: material("enamel"), sheet: material("sheet"), wood: material("wood"), steel: material("steel") };

export const scene = new T.Scene();
export const camera = new T.PerspectiveCamera(22, 16 / 9, 0.5, 400);
export const sun = new T.DirectionalLight("#fff", 2.1);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.02;
sun.shadow.radius = 2.2;
export const hemi = new T.HemisphereLight("#ffffff", "#c9d3e0", 0.62);
scene.add(sun, sun.target, hemi);

const NOCUT = [0, -1e4, 1e4];
class Batch {
  constructor(geo, kind, cap, cast) {
    this.src = geo;
    this.kind = kind;
    this.cast = cast;
    this.n = 0;
    this.make(cap);
  }
  make(cap) {
    const g = this.src.clone(), old = this.mesh;
    this.cap = cap;
    this.cut = new T.InstancedBufferAttribute(new Float32Array(cap * 4), 4).setUsage(T.DynamicDrawUsage);
    this.org = new T.InstancedBufferAttribute(new Float32Array(cap * 4), 4).setUsage(T.DynamicDrawUsage);
    g.setAttribute("iCut", this.cut);
    g.setAttribute("iOrg", this.org);
    const m = (this.mesh = new T.InstancedMesh(g, mats[this.kind], cap));
    m.instanceColor = new T.InstancedBufferAttribute(new Float32Array(cap * 3), 3).setUsage(T.DynamicDrawUsage);
    m.instanceMatrix.setUsage(T.DynamicDrawUsage);
    m.castShadow = this.cast;
    m.receiveShadow = true;
    m.frustumCulled = false;
    m.customDepthMaterial = depthMat;
    if (old) {
      m.instanceMatrix.array.set(old.instanceMatrix.array);
      m.instanceColor.array.set(old.instanceColor.array);
      this.cut.array.set(this.oldCut);
      this.org.array.set(this.oldOrg);
      scene.remove(old);
      old.geometry.dispose();
      old.dispose();
    }
    this.oldCut = this.cut.array;
    this.oldOrg = this.org.array;
    scene.add(m);
  }
  put(mtx, c, cut = NOCUT, org, glow = 0) {
    if (this.n >= this.cap) this.make(this.cap * 2);
    const i = this.n++, k = col(c);
    mtx.toArray(this.mesh.instanceMatrix.array, i * 16);
    k.toArray(this.mesh.instanceColor.array, i * 3);
    const a = this.cut.array, o = this.org.array;
    a[i * 4] = cut[0];
    a[i * 4 + 1] = cut[1];
    a[i * 4 + 2] = cut[2];
    a[i * 4 + 3] = glow;
    o[i * 4] = org ? org[0] : 0;
    o[i * 4 + 1] = org ? org[1] : 0;
    o[i * 4 + 2] = org ? org[2] : 0;
    o[i * 4 + 3] = org ? org[3] || 0 : 0;
  }
  flush() {
    const m = this.mesh;
    m.count = this.n;
    m.visible = this.n > 0;
    if (this.n) for (const a of [m.instanceMatrix, m.instanceColor, this.cut, this.org]) a.needsUpdate = true;
    this.n = 0;
  }
}
const batches = new Map();
export const def = (name, kind, geo, cap = 16, cast = true) => batches.set(name, new Batch(geo, kind, cap, cast));
export const has = (name) => batches.has(name);
export const flush = () => batches.forEach((b) => b.flush());

const stack = [new T.Matrix4()], tmp = new T.Matrix4(), tmp2 = new T.Matrix4();
let top = 0;
const mul = (m) => stack[top].multiply(m);
export const G = {
  reset() {
    top = 0;
    stack[0].identity();
  },
  at(fn) {
    top++;
    (stack[top] ||= new T.Matrix4()).copy(stack[top - 1]);
    fn();
    top--;
  },
  tr: (x, y = 0, z = 0) => mul(tmp.makeTranslation(x, y, z)),
  rz: (a) => mul(tmp.makeRotationZ(a)),
  rx: (a) => mul(tmp.makeRotationX(a)),
  ry: (a) => mul(tmp.makeRotationY(a)),
  sc: (x, y = x, z = x) => mul(tmp.makeScale(x, y, z)),
  get m() {
    return stack[top];
  },
};
let glow = 0;
export const lit = (g, fn) => {
  const o = glow;
  glow = g;
  fn();
  glow = o;
};
export const put = (name, c, cut, org) => batches.get(name).put(stack[top], c, cut, org, glow);
export const box = (kind, x, y, z, w, h, d, c, org, rz = 0, cut) => {
  tmp.makeRotationZ(rz).setPosition(x, y, z).multiply(tmp2.makeScale(w, h, d)).premultiply(stack[top]);
  batches.get("box-" + kind).put(tmp, c, cut, org || [x, y, z, 0], glow);
};

export const shape = (pts) => new T.Shape(pts.map(([x, y]) => new T.Vector2(x, y)));
export const poly = (path) => {
  const s = new T.ShapePath();
  path(s);
  return s.toShapes();
};
export const slab = (shapes, d, bev = 0.03, z = 0, seg = 18, bs = 2) => {
  const g = new T.ExtrudeGeometry(shapes, { depth: d - 2 * bev, bevelEnabled: bev > 0, bevelThickness: bev, bevelSize: bev, bevelOffset: -bev, bevelSegments: bs, curveSegments: seg });
  g.translate(0, 0, z + bev);
  return g;
};
export const round = (w, h, r, x = 0, y = 0) => {
  const s = new T.Shape(), a = x - w / 2, b = y - h / 2;
  s.moveTo(a + r, b).lineTo(a + w - r, b).absarc(a + w - r, b + r, r, -Math.PI / 2, 0).lineTo(a + w, b + h - r).absarc(a + w - r, b + h - r, r, 0, Math.PI / 2).lineTo(a + r, b + h).absarc(a + r, b + h - r, r, Math.PI / 2, Math.PI).lineTo(a, b + r).absarc(a + r, b + r, r, Math.PI, Math.PI * 1.5);
  return s;
};
export const disc = (r, hole = 0, x = 0, y = 0) => {
  const s = new T.Shape().absarc(x, y, r, 0, TAU);
  if (hole) s.holes.push(new T.Path().absarc(x, y, hole, 0, TAU, true));
  return s;
};
export const stadium = (l, r, r2 = r) => {
  const s = new T.Shape(), a = Math.asin(clamp((r - r2) / l, -1, 1));
  s.absarc(0, 0, r, a, Math.PI - a).absarc(0, -l, r2, Math.PI - a, TAU + a);
  return s;
};

for (const k of ["enamel", "sheet", "wood", "steel"]) def("box-" + k, k, new T.BoxGeometry(1, 1, 1), 64);
def("log", "wood", new T.CylinderGeometry(1, 1, 1, 72).rotateZ(Math.PI / 2), 6);
def("bark", "enamel", new T.CylinderGeometry(1.035, 1.035, 1, 72, 1, true).rotateZ(Math.PI / 2), 6);
def("wall", "sheet", new T.PlaneGeometry(1, 1), 2, false);

const glyphGeo = (ch) => {
  const sp = new T.ShapePath();
  const cs = glyphs[ch].c.filter(([t, x, y], i, all) => {
    if (t !== "L" || all[i + 1]?.[0] !== "Z") return true;
    const m = all.slice(0, i).findLast((k) => k[0] === "M");
    return Math.hypot(m[1] - x, m[2] - y) > 1e-4;
  });
  for (const [t, ...a] of cs) {
    if (t === "M") sp.moveTo(a[0], a[1]);
    else if (t === "L") sp.lineTo(a[0], a[1]);
    else if (t === "Q") sp.quadraticCurveTo(...a);
    else if (t === "C") sp.bezierCurveTo(...a);
  }
  const jp = ch.charCodeAt(0) > 0x2ff;
  return slab(sp.toShapes(true), jp ? 0.05 : 0.14, 0, 0, 8);
};
export const glyph = (ch) => {
  const n = "g-" + ch;
  if (!has(n) && glyphs[ch].c.length) def(n, "enamel", glyphGeo(ch), 6);
  return n;
};
export const width = (s, sp = 0) => [...s].reduce((a, c) => a + glyphs[c].w + sp, -sp);
export const CAPH = 0.7;
export const word = (s, size, c, { align = 0.5, sp = 0, cut, each } = {}) => {
  let x = -width(s, sp) * align, i = 0;
  for (const ch of s) {
    const w = glyphs[ch].w, x0 = x, k = i++;
    if (glyphs[ch].c.length) {
      const n = glyph(ch), cc = cut && [cut[0], cut[1] / size - x0 * Math.cos(cut[0]), cut[2] / size - x0 * Math.cos(cut[0])];
      G.at(() => {
        G.sc(size);
        G.tr(x0);
        if (each) each(k, w);
        put(n, typeof c === "function" ? c(k) : c, cc);
      });
    }
    x += w + sp;
  }
};
export const pieces = (kerfs, fn) => {
  const k = [-1e3, ...kerfs, 1e3];
  for (let i = 0; i + 1 < k.length; i++) fn(i, k[i], k[i + 1]);
};

export const wall = (c, { x = 0, y = 0, z = -1.2, rz = 0, glow: g = 0 } = {}) => {
  tmp.makeRotationZ(rz).setPosition(x, y, z).multiply(tmp2.makeScale(140, 90, 1));
  batches.get("wall").put(tmp, c, undefined, [0, 0, 0, 0], g);
};

export function studio(renderer) {
  const s = new T.Scene(), g = new T.BoxGeometry(1, 1, 1), p = new T.PMREMGenerator(renderer);
  s.background = new T.Color("#3c4148");
  for (const [x, y, z, w, h, d, v] of [[-6, 7, 7, 7, 3, 0.2, 7], [7, 2, 6, 1.4, 9, 0.2, 5], [0, -8, 3, 16, 0.2, 8, 0.7], [0, 0, 12, 1, 8, 0.2, 2.2], [-9, -1, 2, 0.2, 6, 3, 2.5]]) {
    const m = new T.Mesh(g, new T.MeshBasicMaterial({ color: new T.Color(v, v, v), side: T.DoubleSide }));
    m.position.set(x, y, z);
    m.scale.set(w, h, d);
    s.add(m);
  }
  scene.environment = p.fromScene(s, 0.03).texture;
}
