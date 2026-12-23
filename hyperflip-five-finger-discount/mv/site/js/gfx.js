import * as T from "./three.js";
import { clamp } from "./core.js";
T.ColorManagement.enabled = false;

const VERT = `
in vec3 col;in float pid;
#ifdef TILE
in vec4 tile;
#endif
out vec3 vC,vN,vV;out vec2 vU;flat out float vI;out float vD;
void main(){
vec4 p=vec4(position,1.);vec3 n=normal;vI=pid;vC=col;vU=uv;
#ifdef USE_INSTANCING
p=instanceMatrix*p;n=mat3(instanceMatrix)*n;vI+=fract(float(gl_InstanceID)*.38196601)*.9+.03;
#ifdef USE_INSTANCING_COLOR
vC*=instanceColor;
#endif
#endif
#ifdef TILE
vU=tile.xy+uv*tile.zw;
#endif
vec4 m=modelViewMatrix*p;vN=normalMatrix*n;vV=-m.xyz;vD=-m.z;
gl_Position=projectionMatrix*m;}`;
const FRAG = `
precision highp float;
layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
in vec3 vC,vN,vV;in vec2 vU;flat in float vI;in float vD;
uniform sampler2D map;uniform vec3 sun,shade,fog,inner,tint,amb;uniform vec2 fogAt;uniform float glow,gloss,id,mapOn,cut,wrap,fogOn,ghost;
void main(){
vec3 b=vC*tint;
if(mapOn>.5){vec4 t=texture(map,vU);if(cut>.5&&t.a<.5)discard;b=cut>.5?t.rgb*tint:mix(b,t.rgb/max(t.a,.001)*tint,t.a);}
vec3 n=normalize(vN);
if(!gl_FrontFacing){n=-n;if(inner.x>=0.)b=inner;}
if(ghost>0.&&fract(dot(floor(gl_FragCoord.xy),vec2(.5,.25))+.125)<ghost)discard;
vec3 s=normalize((viewMatrix*vec4(sun,0.)).xyz);
float d=dot(n,s)+wrap;
float l=smoothstep(-.02,.02,d);
vec3 c=b*mix(shade,vec3(1.),l);
if(gloss>0.){vec3 h=normalize(s+normalize(vV));c=mix(c,vec3(1.),smoothstep(gloss,gloss+.006,dot(n,h))*.85);}
c=mix(c*amb,b,glow);
float f=smoothstep(fogAt.x,fogAt.y,vD)*fogOn;
c=mix(c,fog,f);
o0=vec4(c,max(max(clamp(d*.5+.5,0.,1.),glow),f));
o1=id>1.5?vec4(.5,.5,.998,vD):vec4(n.xy*.5+.5,fract(id+vI)*.99,vD);}`;

export const light = {
  sun: { value: new T.Vector3(0.4, 0.9, 0.5) },
  shade: { value: new T.Color(0.62, 0.6, 0.86) },
  amb: { value: new T.Color(1, 1, 1) },
  fog: { value: new T.Color(0, 0, 0) },
  fogAt: { value: new T.Vector2(20, 60) },
};
let ids = 0;
export function ink(o = {}) {
  const m = new T.ShaderMaterial({
    glslVersion: T.GLSL3,
    vertexShader: VERT,
    fragmentShader: FRAG,
    side: o.side ?? T.FrontSide,
    defines: o.tile ? { TILE: 1 } : {},
    uniforms: {
      ...light,
      map: { value: o.map || null },
      mapOn: { value: o.map ? 1 : 0 },
      cut: { value: o.cut ? 1 : 0 },
      glow: { value: o.glow || 0 },
      gloss: { value: o.gloss || 0 },
      wrap: { value: o.wrap || 0 },
      ghost: { value: 0 },
      fogOn: { value: o.fog ?? 1 },
      inner: { value: o.inner ? new T.Color(o.inner) : new T.Color(-1, -1, -1) },
      tint: { value: new T.Color(o.tint || "#fff") },
      id: { value: o.id ?? (ids = (ids + 0.61803) % 1) * 0.9 + 0.05 },
    },
  });
  if (o.back) m.polygonOffset = true, (m.polygonOffsetFactor = -2), (m.polygonOffsetUnits = -2);
  return m;
}

const M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), V = new T.Vector3(), S = new T.Vector3();
export const place = (at = [0, 0, 0], rot = [0, 0, 0], s = 1) => {
  const k = Array.isArray(s) ? s : [s, s, s];
  return new T.Matrix4().compose(V.set(...at), Q.setFromEuler(E.set(...rot)), S.set(...k));
};
export class Mold {
  constructor() {
    this.parts = [];
    this.n = 0;
  }
  add(g, col = "#fff", at, rot, s, own = true) {
    g = g.index ? g : (g.setIndex([...Array(g.attributes.position.count).keys()]), g);
    g.applyMatrix4(place(at, rot, s));
    const k = g.attributes.position.count, c = new T.Color(col), a = new Float32Array(k * 3), p = new Float32Array(k);
    if (own) this.n++;
    for (let i = 0; i < k; i++) c.toArray(a, i * 3), (p[i] = (this.n * 0.0731) % 1);
    g.setAttribute("col", new T.BufferAttribute(a, 3));
    g.setAttribute("pid", new T.BufferAttribute(p, 1));
    for (const x of Object.keys(g.attributes)) if (!["position", "normal", "uv", "col", "pid"].includes(x)) g.deleteAttribute(x);
    this.parts.push(g);
    return this;
  }
  box(w, h, d, col, at, rot, r = 0, own) {
    return this.add(r ? new T.RoundedBoxGeometry(w, h, d, 3, r) : new T.BoxGeometry(w, h, d), col, at, rot, 1, own);
  }
  cyl(r0, r1, h, col, at, rot, n = 24, own) {
    return this.add(new T.CylinderGeometry(r0, r1, h, n), col, at, rot, 1, own);
  }
  ball(r, col, at, s = 1, own, rot) {
    return this.add(new T.SphereGeometry(r, 28, 18), col, at, rot, s, own);
  }
  caps(r, l, col, at, rot, own) {
    return this.add(new T.CapsuleGeometry(r, l, 6, 16), col, at, rot, 1, own);
  }
  lathe(pts, col, at, rot, n = 32, own) {
    return this.add(new T.LatheGeometry(pts.map((p) => new T.Vector2(...p)), n), col, at, rot, 1, own);
  }
  slab(pts, d, col, at, rot, bevel = 0, own) {
    const s = pts instanceof T.Shape ? pts : new T.Shape(pts.map((p) => new T.Vector2(...p)));
    const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 14 });
    g.translate(0, 0, -d / 2);
    return this.add(g, col, at, rot, 1, own);
  }
  geo() {
    return T.mergeGeometries(this.parts);
  }
  mesh(o) {
    return new T.Mesh(this.geo(), o instanceof T.Material ? o : ink(o));
  }
}
export const plain = (g, col = "#fff") => new Mold().add(g, col).geo();
export function crowd(geo, mat, list) {
  const m = new T.InstancedMesh(geo, mat, list.length);
  m.frustumCulled = false;
  list.forEach((x, i) => {
    m.setMatrixAt(i, x.m || place(x.at, x.rot, x.s));
    if (x.c) m.setColorAt(i, new T.Color(x.c));
  });
  if (list[0]?.tile) {
    geo.setAttribute("tile", new T.InstancedBufferAttribute(Float32Array.from(list.flatMap((x) => x.tile)), 4));
  }
  return m;
}
export function tex(w, h, draw, o = {}) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const x = c.getContext("2d");
  draw(x, w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.NoColorSpace;
  t.anisotropy = 8;
  t.premultiplyAlpha = true;
  t.generateMipmaps = true;
  t.minFilter = T.LinearMipmapLinearFilter;
  if (o.repeat) t.wrapS = t.wrapT = T.RepeatWrapping;
  t.redraw = (f) => (f(x, w, h), (t.needsUpdate = true));
  return t;
}
export const sky = (stops, w = 8) => tex(w, 256, (c, x, h) => {
  const g = c.createLinearGradient(0, 0, 0, h);
  stops.forEach(([k, v]) => g.addColorStop(k, v));
  c.fillStyle = g;
  c.fillRect(0, 0, x, h);
});

const POST = `
precision highp float;
layout(location=0) out vec4 o;in vec2 u;
uniform sampler2D A,B,O;uniform vec2 px,grid;uniform vec3 inkc,flash;uniform vec2 lineAt,shake;
uniform float line,tone,zoom,rot,split,inv,mono,cctv,mosaic,glitch,fl,time,seed,asp,over,poster,hue,ovz;
float h1(float n){return fract(sin(n*127.1+74.7)*43758.5453);}
vec3 spin(vec3 c,float a){const vec3 k=vec3(.57735);return c*cos(a)+cross(k,c)*sin(a)+k*dot(k,c)*(1.-cos(a));}
vec2 lens(vec2 p){
p-=.5;p.x*=asp;float s=sin(rot),c=cos(rot);p=mat2(c,-s,s,c)*p;p.x/=asp;p/=1.+zoom;p+=shake;
if(cctv>0.)p*=1.+cctv*.10*dot(p,p);
return p+.5;}
vec3 pic(vec2 q){
vec2 k=q;if(mosaic>1.){vec2 m=mosaic*px;k=(floor(q/m)+.5)*m;}
vec4 c=texture(A,k);vec4 g=texture(B,q);
vec3 b=c.rgb;
if(tone>0.){
float a=.785;vec2 f=mat2(cos(a),-sin(a),sin(a),cos(a))*(q/px)/7.;
float r=length(fract(f)-.5);float w=smoothstep(.62,.5,c.a)*.52;
b=mix(b,b*b*vec3(.92,.86,1.),smoothstep(w+.05,w-.05,r)*step(.001,w)*tone);}
if(line>0.&&mosaic<=1.){
float e=0.,dm=g.a,w8=0.,far=smoothstep(lineAt.x,lineAt.y,g.a),ln=line*mix(1.,.6,far);
for(int i=0;i<8;i++){float t=float(i)*.7853982;vec2 d=vec2(cos(t),sin(t))*px*ln;vec4 n=texture(B,q+d);
dm=min(dm,n.a);
float di=step(.012,abs(n.b-g.b))*(1.-.75*far);
float dd=smoothstep(.05,.12,abs(n.a-g.a)/min(n.a,g.a));
float dn=smoothstep(.34,.6,length(n.rg-g.rg));
w8+=max(max(di,dd),dn*.8);}
e=smoothstep(.3,2.4,w8);
e*=1.-.7*smoothstep(lineAt.x,lineAt.y,dm);e*=1.-smoothstep(lineAt.y*2.,lineAt.y*5.,dm);
b=mix(b,mix(inkc,b*.3,.25),e);}
return b;}
void main(){
vec2 q=u;float cell=0.;
if(grid.x>1.||grid.y>1.){vec2 g=q*grid;vec2 id=floor(g);cell=id.x+id.y*grid.x;q=fract(g);
float f=mod(id.x+id.y,2.);if(f>.5)q.x=1.-q.x;}
if(glitch>0.){float r=floor(q.y*18.);float k=floor(time*12.);
q.x+=(h1(r+k*7.+seed)-.5)*step(1.-glitch*.55,h1(r*3.1+k+seed))*.35*glitch;
float b=floor(q.y*5.)+floor(q.x*7.)*9.;if(h1(b+k*3.7)<glitch*.16)q+=vec2(h1(b+k)-.5,h1(b+k+9.)-.5)*.3;}
vec2 l=lens(q);
vec3 c;
if(split>0.){vec2 d=(l-.5)*split*.06+vec2(split*.006,0.);c=vec3(pic(l+d).r,pic(l).g,pic(l-d).b);}else c=pic(l);
if(cctv>0.&&(l.x<0.||l.x>1.||l.y<0.||l.y>1.))c=vec3(0.);
vec4 t=texture(O,mix(l,(q-.5)/(1.+ovz)+.5,over));
if(split>0.){vec2 d=vec2(split*.008,0.);vec2 lq=mix(l,(q-.5)/(1.+ovz)+.5,over);vec4 r=texture(O,lq+d),bb=texture(O,lq-d);t=vec4(r.r,t.g,bb.b,max(t.a,max(r.a,bb.a)));}
c=c*(1.-t.a)+t.rgb;
if(cell>0.)c=spin(c,cell*hue);else if(hue<0.)c=spin(c,-hue);
if(mono>0.)c=mix(c,mix(vec3(.09,.08,.33),vec3(1.,.98,.92),smoothstep(0.,.95,dot(c,vec3(.3,.59,.11)))),mono);
if(poster>1.)c=floor(c*poster+.5)/poster;
if(cctv>0.){float y=dot(c,vec3(.3,.59,.11));vec3 v=vec3(.78,1.,.86)*pow(y,1.15);v*=.86+.14*sin(q.y*900.);v+=(h1(q.x*917.+q.y*311.+time)-.5)*.12;c=mix(c,v,cctv);}
if(inv>0.)c=mix(c,1.-c,inv);
c=mix(c,flash,fl);
o=vec4(clamp(c,0.,1.),1.);}`;

export const FX = () => ({ line: 1.5, lineAt: [2.5, 14], tone: 0.55, zoom: 0, rot: 0, dx: 0, dy: 0, split: 0, inv: 0, mono: 0, cctv: 0, mosaic: 0, glitch: 0, fl: 0, flash: "#ffffff", grid: [1, 1], hue: 0, poster: 0, seed: 0, over: 1, ovz: 0, inkc: "#15102b" });

export function engine(canvas) {
  const R = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance", preserveDrawingBuffer: true });
  R.outputColorSpace = T.LinearSRGBColorSpace;
  R.autoClear = false;
  R.setPixelRatio(1);
  let rt, W = 0, H = 0;
  const flat = document.createElement("canvas"), ov = new T.CanvasTexture(flat);
  Object.assign(ov, { colorSpace: T.NoColorSpace, generateMipmaps: false, minFilter: T.LinearFilter, premultiplyAlpha: true });
  const U = Object.fromEntries(["A", "B", "O", "px", "grid", "inkc", "flash", "lineAt", "shake", "line", "tone", "zoom", "rot", "split", "inv", "mono", "cctv", "mosaic", "glitch", "fl", "time", "seed", "asp", "over", "poster", "hue", "ovz"].map((k) => [k, { value: 0 }]));
  U.px.value = new T.Vector2();
  U.grid.value = new T.Vector2(1, 1);
  U.lineAt.value = new T.Vector2();
  U.shake.value = new T.Vector2();
  U.inkc.value = new T.Color();
  U.flash.value = new T.Color();
  U.O.value = ov;
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ glslVersion: T.GLSL3, uniforms: U, depthTest: false, depthWrite: false, vertexShader: "out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}", fragmentShader: POST }));
  quad.frustumCulled = false;
  const qs = new T.Scene().add(quad), qc = new T.Camera();
  const clear = new T.Color();
  const bm = ink({ glow: 1, fog: 0, id: 0.5 }), bs = new T.Scene(), bc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1000);
  bs.add(new T.Mesh(new Mold().add(new T.PlaneGeometry(2, 2), "#fff").geo(), bm));
  bs.children[0].position.z = -900;
  return {
    R, flat,
    c: flat.getContext("2d"),
    size(w, h) {
      if (w === W && h === H) return;
      W = w;
      H = h;
      R.setSize(w, h, false);
      flat.width = w;
      flat.height = h;
      ov.dispose();
      rt?.dispose();
      rt = new T.WebGLRenderTarget(w, h, { count: 2, samples: 4, minFilter: T.LinearFilter, magFilter: T.LinearFilter });
      rt.textures[1].type = T.HalfFloatType;
      rt.textures[1].minFilter = rt.textures[1].magFilter = T.NearestFilter;
      rt.textures.forEach((t) => ((t.colorSpace = T.NoColorSpace), (t.wrapS = t.wrapT = T.MirroredRepeatWrapping)));
    },
    begin(bg) {
      R.setRenderTarget(rt);
      R.setScissorTest(false);
      R.setViewport(0, 0, W, H);
      R.setClearColor(clear.set("#000"), 1);
      R.clear();
      if (bg) this.back(bg);
    },
    rect(r) {
      const x = Math.round(r[0] * W), y = Math.round(r[1] * H), w = Math.round((r[0] + r[2]) * W) - x, h = Math.round((r[1] + r[3]) * H) - y;
      rt.viewport.set(x, y, w, h);
      rt.scissor.set(x, y, w, h);
      rt.scissorTest = true;
      R.setRenderTarget(rt);
      return w / h;
    },
    back(bg, r = [0, 0, 1, 1]) {
      this.rect(r);
      const u = bm.uniforms;
      u.mapOn.value = bg.isTexture ? 1 : 0;
      u.map.value = bg.isTexture ? bg : null;
      u.tint.value.set(bg.isTexture ? "#fff" : bg);
      R.render(bs, bc);
      R.clearDepth();
    },
    view(scene, cam, r = [0, 0, 1, 1], bg) {
      if (bg) this.back(bg, r);
      cam.aspect = this.rect(r);
      cam.updateProjectionMatrix();
      R.clearDepth();
      R.render(scene, cam);
    },
    finish(f, time) {
      for (const k of ["tone", "zoom", "rot", "split", "inv", "mono", "cctv", "mosaic", "glitch", "fl", "seed", "over", "poster", "hue", "ovz"]) U[k].value = f[k];
      U.line.value = f.line * (H / 1080) + (f.line ? 0.25 : 0);
      U.mosaic.value = f.mosaic * (H / 1080);
      U.lineAt.value.set(...f.lineAt);
      U.shake.value.set(f.dx, f.dy);
      U.grid.value.set(...f.grid);
      U.inkc.value.set(f.inkc);
      U.flash.value.set(f.flash);
      U.px.value.set(1 / W, 1 / H);
      U.asp.value = W / H;
      U.time.value = time;
      U.A.value = rt.textures[0];
      U.B.value = rt.textures[1];
      ov.needsUpdate = true;
      rt.scissorTest = false;
      R.setRenderTarget(null);
      R.setViewport(0, 0, W, H);
      R.render(qs, qc);
    },
  };
}
export { T, clamp };
