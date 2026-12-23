import * as T from "three";
import { mergeGeometries } from "three";
import { C } from "./core.js";

export const U = { boil: { value: 0 }, amb: { value: new T.Color(0.4, 0.4, 0.4) }, blush: { value: 0 }, snow: { value: 0 } };

const NOISE = `
uniform float uBoil;uniform vec3 uAmb;
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float ridge(vec3 p){float a=1.-abs(vn(p)*2.-1.);return a*a*a;}
float fibre(vec3 p){vec3 q=p+vec3(vn(p*3.),vn(p*3.+7.),vn(p*3.+13.))*.35;
return ridge(q*vec3(9.,46.,40.))*.4+ridge(q.yzx*vec3(9.,52.,44.)+5.)*.35+ridge(q.zxy*vec3(8.,38.,50.)+9.)*.25;}
vec3 bumpN(vec3 n,vec3 vp,float h,float k,float fd){vec3 dx=dFdx(vp),dy=dFdy(vp);vec3 r1=cross(dy,n),r2=cross(n,dx);float d=dot(dx,r1)*fd;
vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*n-k*g);}
`;
const FUZZ = `
{float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.2);
outgoingLight+=(diffuseColor.rgb*.8+.2)*fr*uK.z*(uAmb+dot(reflectedLight.directDiffuse,vec3(.5)));}
`;

function hook(m, key, vert, frag, uniforms) {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uBoil: U.boil, uAmb: U.amb }, uniforms);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\n" + vert.head).replace("#include <begin_vertex>", "#include <begin_vertex>\n" + vert.body);
    let f = s.fragmentShader.replace("#include <common>", "#include <common>\n" + frag.head + NOISE);
    f = f.replace("#include <color_fragment>", "#include <color_fragment>\n" + (frag.color || ""));
    f = f.replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n" + (frag.normal || ""));
    f = f.replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n" + (frag.rough || ""));
    s.fragmentShader = f.replace("#include <opaque_fragment>", (frag.out || "") + "\n#include <opaque_fragment>");
  };
  m.customProgramCacheKey = () => key;
  return m;
}
const std = (color, o) => new T.MeshStandardMaterial({ color, roughness: 0.95, metalness: 0, envMapIntensity: 0.35, ...o });

export function felt(color, { scale = 1, bump = 0.02, fuzz = 0.55, mottle = 0.22, ...o } = {}) {
  const inst = o.inst;
  delete o.inst;
  return hook(std(color, o), "felt" + (inst ? "i" : ""), { head: "varying vec3 vOP;", body: inst ? "vOP=position+vec3(float(gl_InstanceID)*3.7);" : "vOP=position;" }, {
    head: "varying vec3 vOP;uniform vec4 uK;",
    color: `vec3 fp=vOP*uK.x+uBoil*.021;float ffw=clamp(1.3-length(fwidth(fp))*26.,0.,1.);float fh=mix(.32,fibre(fp),ffw);
diffuseColor.rgb*=1.+uK.w*((fh-.32)*1.5+(vn(fp*2.3)-.5)*.5);`,
    normal: "normal=bumpN(normal,-vViewPosition,fh*ffw,uK.y,faceDirection);",
    out: FUZZ,
  }, { uK: { value: new T.Vector4(scale, bump, fuzz, mottle) } });
}

export function knit(color, { cols = 40, rows = 20, mask = 0, alt = C.milk, bump = 0.045, fuzz = 0.5, ...o } = {}) {
  const masks = [
    "0.",
    "(max(step(length(vec2((abs(l.x)-.44)*1.,(l.y-.16)*1.05)),.5),step(length(vec2(l.x*.72,(l.y+.36)*1.15)),.6)))",
    "step(length(vec2(l.x*.86,(c.y-.4)*2.35)),1.)",
    "step(.5,fract(c.y*uKN.y/8.))",
    "step(.5,fract(c.x*uKN.x/6.))",
  ];
  return hook(std(color, o), "knit" + mask, { head: "varying vec2 vKU;varying vec3 vOP;", body: "vKU=uv;vOP=position;" }, {
    head: "varying vec2 vKU;varying vec3 vOP;uniform vec4 uK;uniform vec2 uKN;uniform vec3 uAlt;",
    color: `vec2 kk=vKU*uKN;float fx=fract(kk.x),sx=1.-abs(fx*2.-1.);float yy=kk.y+sx*.55;float ry=floor(yy),fy=fract(yy);
float ac=abs(sx-.5)*2.;float kfw=clamp(1.7-max(fwidth(kk.x),fwidth(kk.y))*2.2,0.,1.);
float ply=.5+.5*sin((fy*2.+sx*1.3)*6.283);
float kh=mix(.62,sqrt(max(0.,1.-ac*ac*.92))*(.55+.45*sqrt(max(0.,1.-pow(abs(fy*2.-1.),2.5))))+ply*.07,kfw);
vec2 c=vec2(floor(kk.x)+.5,ry+.2)/uKN;vec2 l=vec2((c.x-${mask === 1 ? ".25" : ".5"})*6.2832,(c.y-.5)*3.1416);
float km=${masks[mask]};diffuseColor.rgb=mix(diffuseColor.rgb,uAlt,km);
float kf=vn(vOP*vec3(60.)+uBoil*.5);diffuseColor.rgb*=mix(.38,1.12,kh)*(1.+(kf-.5)*.22);`,
    normal: "normal=bumpN(normal,-vViewPosition,kh+kf*.12*kfw,uK.y,faceDirection);",
    out: FUZZ,
  }, { uK: { value: new T.Vector4(1, bump, fuzz, 0) }, uKN: { value: new T.Vector2(cols, rows) }, uAlt: { value: new T.Color(alt) } });
}

export const LAYERS = { hero: 14, crowd: 5 };
function shell(color, { len = 0.1, dens = 22, fuzz = 0.35, vc = false, n = LAYERS.hero, bald = [] } = {}) {
  const mk = [...Array(5)].map((_, i) => new T.Vector4(...(bald[i] || [0, -99, 0, 0.1])));
  return hook(std(color, { vertexColors: vc }), "shell" + (vc ? "v" : ""), {
    head: "varying vec3 vOP;varying float vL,vM;uniform vec4 uF;uniform vec4 uM[5];",
    body: `float L=(mod(float(gl_InstanceID),uF.z)+1.)/uF.z;vL=L;vOP=position;float mk=1.;
for(int i=0;i<5;i++)mk=min(mk,smoothstep(uM[i].w*.75,uM[i].w*1.5,distance(position,uM[i].xyz)));vM=mk;
vec3 comb=vec3(sin(position.y*5.+position.z*3.),-1.1,cos(position.x*4.+position.y*2.));
transformed+=(objectNormal*L+comb*.34*L*L)*uF.x*mix(.1,1.,mk);`,
  }, {
    head: "varying vec3 vOP;varying float vL,vM;uniform vec4 uF;uniform vec4 uK;",
    color: `{vec3 g=vOP*uF.y+vec3(vn(vOP*5.),vn(vOP*5.+3.),vn(vOP*5.+9.))*2.4+vec3(vn(vOP*19.),vn(vOP*19.+3.),vn(vOP*19.+9.))*1.1;vec3 id=floor(g),f=fract(g)-.5;float r=h31(id),r2=h31(id+31.);
f+=(vec3(r,r2,h31(id+77.))-.5)*.36;
if(vL>mix(mix(1.1,.35,vM),1.1,r2)||length(f)>mix(1.2,.72*(1.-vL*.7),vM))discard;diffuseColor.rgb*=mix(mix(.94,.58,vM),1.1,vL)*(.92+.16*r);}`,
    out: FUZZ,
  }, { uF: { value: new T.Vector4(len, dens, n, 0) }, uM: { value: mk }, uK: { value: new T.Vector4(1, 0, fuzz, 0) } });
}
const ID = new T.Matrix4();
export function fur(geo, color, o = {}) {
  const n = o.n || LAYERS.hero, m = new T.InstancedMesh(geo, shell(color, { ...o, n }), n);
  for (let i = 0; i < n; i++) m.setMatrixAt(i, ID);
  m.receiveShadow = true;
  m.frustumCulled = false;
  return m;
}
export function furry(geo, color, o = {}) {
  const g = new T.Group(), base = new T.Mesh(geo, felt(color, { fuzz: 0.2 }));
  base.castShadow = base.receiveShadow = true;
  base.frustumCulled = false;
  base.material.color.multiplyScalar(0.8);
  g.add(base, fur(geo, color, o));
  return g;
}
export function crowdMesh(geo, max, { len = 0.07, dens = 20, layers = LAYERS.crowd } = {}) {
  const base = new T.InstancedMesh(geo, felt(0xffffff, { vertexColors: true, inst: true }), max);
  const sh = layers ? new T.InstancedMesh(geo, shell(0xffffff, { len, dens, vc: true, n: layers }), max * layers) : null;
  base.castShadow = base.receiveShadow = true;
  base.frustumCulled = false;
  const g = new T.Group();
  g.add(base);
  if (sh) {
    sh.receiveShadow = true;
    sh.frustumCulled = false;
    g.add(sh);
  }
  let n = 0, lite = false;
  return {
    g,
    lighten: () => (lite = true),
    begin: () => (n = 0),
    put(m) {
      if (n >= max) return;
      base.setMatrixAt(n, m);
      if (sh && !lite) for (let k = 0; k < layers; k++) sh.setMatrixAt(n * layers + k, m);
      n++;
    },
    end() {
      g.visible = n > 0;
      base.count = n;
      base.instanceMatrix.needsUpdate = true;
      if (sh) {
        sh.count = lite ? 0 : n * layers;
        sh.instanceMatrix.needsUpdate = true;
      }
    },
  };
}

const e = new T.Euler(), q = new T.Quaternion();
export const M = (p = [0, 0, 0], s = 1, r = [0, 0, 0]) => new T.Matrix4().compose(new T.Vector3(...p), q.setFromEuler(e.set(...r)), Array.isArray(s) ? new T.Vector3(...s) : new T.Vector3(s, s, s));
const clean = (g) => {
  g = g.index ? g.toNonIndexed() : g;
  for (const k of Object.keys(g.attributes)) if (!["position", "normal", "uv", "color"].includes(k)) g.deleteAttribute(k);
  return g;
};
export const ball = (p, s, r, d = 1) => new T.SphereGeometry(1, Math.round(32 * d), Math.round(22 * d)).applyMatrix4(M(p, s, r));
export const tube = (pts, r, seg = 24, rs = 8) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), seg, r, rs);
export const rbox = (w, h, d, r = 0.1, p = [0, 0, 0], rot) => new T.RoundedBoxGeometry(w, h, d, 3, r).applyMatrix4(M(p, 1, rot));
export const cyl = (a, b, h, p = [0, 0, 0], rot, n = 32) => new T.CylinderGeometry(a, b, h, n).applyMatrix4(M(p, 1, rot));
export const cone = (r, h, p, rot, n = 24) => new T.ConeGeometry(r, h, n).applyMatrix4(M(p, 1, rot));
export const tint = (g, c) => {
  g = clean(g);
  const k = new T.Color(c), a = new Float32Array(g.attributes.position.count * 3);
  for (let i = 0; i < a.length; i += 3) k.toArray(a, i);
  g.setAttribute("color", new T.BufferAttribute(a, 3));
  return g;
};
export const merge = (l) => mergeGeometries(l.map(clean));
export const mesh = (geo, mat, cast = true) => {
  const m = new T.Mesh(geo, mat);
  m.castShadow = cast;
  m.receiveShadow = true;
  return m;
};
export const plastic = (color, o = {}) => new T.MeshStandardMaterial({ color, roughness: 0.38, metalness: 0, envMapIntensity: 0.7, ...o });
export const chrome = (color = 0xdfe6e6, r = 0.18) => new T.MeshStandardMaterial({ color, roughness: r, metalness: 1, envMapIntensity: 1.25 });
export const glow = (color, k = 1) => {
  const m = new T.MeshBasicMaterial({ color });
  m.color.multiplyScalar(k);
  return m;
};
