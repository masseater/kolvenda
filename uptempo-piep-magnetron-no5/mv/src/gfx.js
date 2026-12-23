import * as T from "three";

export const INK = Object.fromEntries("BG0 BG1 SHELL SHELL2 DARK CAV RED YEL WHITE BLACK CHL CHM CHD TEAL PINK GREEN BROWN BREAD ON OFF FLOOR FLOOR2 SKY CHAR ORANGE TYPE TYPE2 WALL WALL2 GOLD LINE CREAM".split(" ").map((k, i) => [k, i]));
const DAY = {
  BG0: "#ffcf2e", BG1: "#ffb400", SHELL: "#fffaf0", SHELL2: "#eadfc8", DARK: "#2c211b", CAV: "#f39a2d", RED: "#e5341d", YEL: "#ffd23e", WHITE: "#fffdf5", BLACK: "#231913",
  CHL: "#f6f3e8", CHM: "#a9bab6", CHD: "#3e4a49", TEAL: "#12958a", PINK: "#ff8fa0", GREEN: "#4f9f3c", BROWN: "#8b4a21", BREAD: "#eaa748", ON: "#ff6b35", OFF: "#43201a", FLOOR: "#fff0cd", FLOOR2: "#e5341d",
  SKY: "#7cc9cf", CHAR: "#2a2422", ORANGE: "#ff8a1f", TYPE: "#e5341d", TYPE2: "#fffdf5", WALL: "#ffdf70", WALL2: "#f3b91c", GOLD: "#ffc21a", LINE: "#20160f", CREAM: "#fdeec6",
  shade: "#f29a78",
};
export const PALS = {
  day: DAY,
  night: { ...DAY, BG0: "#12343a", BG1: "#0c262b", SHELL: "#a9c8bd", SHELL2: "#7ba195", DARK: "#0d1a1c", CAV: "#ffb13d", RED: "#c2402f", YEL: "#c9b45a", WHITE: "#cfe3d3", BLACK: "#0a1517", CHL: "#bcd6cc", CHM: "#4f7a78", CHD: "#143036", TEAL: "#1c7d79", PINK: "#b5797a", GREEN: "#3a7550", BROWN: "#5c4231", BREAD: "#a98c55", FLOOR: "#2b6160", FLOOR2: "#1c4a4c", SKY: "#f6e7a8", ORANGE: "#e08a35", TYPE: "#ffcf2e", TYPE2: "#f6e7a8", WALL: "#1f5054", WALL2: "#143c41", GOLD: "#e9b63a", LINE: "#061012", CREAM: "#b9c9a4", shade: "#5a8a98" },
  oven: { ...DAY, BG0: "#ef8a22", BG1: "#c95a12", SHELL: "#ffd79a", SHELL2: "#f0b466", DARK: "#3a1a0d", CAV: "#ffab3d", FLOOR: "#ffbe5a", FLOOR2: "#e06a17", WALL: "#ff9d2e", WALL2: "#d96a12", CHL: "#ffe9bd", CHM: "#e39a4a", CHD: "#7a3412", shade: "#d8683a" },
  fate: { ...DAY, BG0: "#d3200f", BG1: "#a81409", SHELL: "#fff6e2", SHELL2: "#e3d2b5", DARK: "#150e0b", CAV: "#ff5a1f", RED: "#d3200f", YEL: "#ffc21a", WHITE: "#fff6e2", BLACK: "#150e0b", CHL: "#fff6e2", CHM: "#c9b79c", CHD: "#2a1b15", TEAL: "#2a1b15", PINK: "#fff6e2", GREEN: "#2a1b15", BROWN: "#5e1509", BREAD: "#f0dcb4", FLOOR: "#150e0b", FLOOR2: "#fff6e2", SKY: "#fff6e2", TYPE: "#150e0b", TYPE2: "#fff6e2", WALL: "#d3200f", WALL2: "#a81409", LINE: "#0e0806", CREAM: "#f0dcb4", shade: "#8f3a2c" },
  black: { ...DAY, BG0: "#17100c", BG1: "#2c1a12", SHELL: "#fff6e2", SHELL2: "#d9c6a6", DARK: "#0d0806", CAV: "#ff5a1f", BLACK: "#0d0806", CHL: "#fff6e2", CHM: "#a08d74", CHD: "#2a1b15", TEAL: "#d3200f", PINK: "#fff6e2", GREEN: "#8a1509", BROWN: "#5e1509", BREAD: "#e8cf9c", FLOOR: "#2c1a12", FLOOR2: "#d3200f", SKY: "#fff6e2", TYPE: "#d3200f", WALL: "#241510", WALL2: "#17100c", LINE: "#0a0503", CREAM: "#e8cf9c", shade: "#8a5148" },
  ballet: { ...DAY, BG0: "#ffb3b0", BG1: "#ff8f94", FLOOR: "#ffe3cf", FLOOR2: "#ef5a5a", WALL: "#ffc9bd", WALL2: "#ff9f9c", SKY: "#fff2dc", TYPE: "#e5341d", shade: "#e88b9c" },
  fin: { ...DAY, BG0: "#23b5cf", BG1: "#57cfe0", FLOOR: "#ffd23e", FLOOR2: "#ff5f8a", WALL: "#23b5cf", WALL2: "#57cfe0", SKY: "#fffdf5", PINK: "#ff5f8a", TYPE: "#ff3d6e", TEAL: "#0d8f9f", shade: "#a8a7d8" },
  fin2: { ...DAY, BG0: "#ff5f8a", BG1: "#ff86a6", FLOOR: "#ffd23e", FLOOR2: "#23b5cf", WALL: "#ff5f8a", WALL2: "#ff86a6", SKY: "#fffdf5", PINK: "#ff9fc0", TYPE: "#fffdf5", TEAL: "#23b5cf", shade: "#e07fa8" },
  store: { ...DAY, BG0: "#fffaf0", BG1: "#dff1ea", FLOOR: "#e9f4ee", FLOOR2: "#12958a", WALL: "#fffaf0", WALL2: "#cfe7de", SKY: "#12958a", TYPE: "#12958a", shade: "#a9cfd0" },
};
const N = 32;
const buf = {};
for (const [k, v] of Object.entries(PALS)) {
  const a = new Float32Array(N * 3);
  for (const [i, j] of Object.entries(INK)) {
    const c = parseInt(v[i].slice(1), 16);
    a.set([(c >> 16) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255], j * 3);
  }
  const c = parseInt(v.shade.slice(1), 16);
  buf[k] = { a, s: [(c >> 16) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255] };
}

export const U = { uPass: { value: 0 }, uSun: { value: new T.Vector3(0.4, 0.8, 0.5) }, uSM: { value: null }, uLVP: { value: new T.Matrix4() }, uTick: { value: 0 } };
const VS = `
in float aInk; in float aOid;
out vec3 vN,vW,vL; out vec2 vUv; flat out float vInk,vO;
uniform float uOid;
#ifdef HOSE
uniform vec3 uA,uB,uC; uniform vec2 uR;
#endif
#ifdef USE_INSTANCING
in float iInk;
#endif
void main(){
vec3 P=position,N=normal;
#ifdef HOSE
float v=P.y; vec3 a=mix(uA,uB,v),b=mix(uB,uC,v),c=mix(a,b,v),t=normalize(b-a+vec3(1e-5,2e-5,1e-5));
vec3 s=normalize(cross(t,abs(t.z)>.9?vec3(0,1,0):vec3(0,0,1))),q=cross(s,t);
N=s*P.x+q*P.z; P=c+N*mix(uR.x,uR.y,v);
#endif
vL=P; mat4 M=modelMatrix; vInk=aInk; vO=aOid+uOid;
#ifdef USE_INSTANCING
M=M*instanceMatrix; vO+=float(gl_InstanceID)*13.; if(iInk>=0.) vInk=iInk;
#endif
vec4 w=M*vec4(P,1.); vW=w.xyz; vN=transpose(inverse(mat3(M)))*N; vUv=uv;
gl_Position=projectionMatrix*viewMatrix*w;
}`;
const FS = `
precision highp float;
in vec3 vN,vW,vL; in vec2 vUv; flat in float vInk,vO;
layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
uniform int uPass,uKind; uniform sampler2D uTex,uSM; uniform vec2 uGrid,uOff; uniform vec3 uSun; uniform mat4 uLVP;
uniform float uFlat,uGlow,uChar,uTick,uBlob; uniform vec4 uSwap;
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){
float k=vInk,flt=uFlat,L=1.,id=vO;
if(uKind==1){ if(texture(uTex,vUv).a<.5) discard; }
if(uKind==3){ vec2 q=vUv*uGrid; float f=max(fwidth(q.x),fwidth(q.y)); if(f>.2||length(fract(q)-.5)>.2) discard; flt=.75; }
if(uPass==1){ o0=vec4(0.); o1=vec4(0.); return; }
if(k==uSwap.x) k=uSwap.y; if(k==uSwap.z) k=uSwap.w;
if(uKind==2){
 vec2 q=vUv*uGrid; vec2 c=floor(q); vec2 sz=vec2(textureSize(uTex,0)); vec2 tx=vec2(c.x+floor(uOff.x),c.y+floor(uOff.y));
 bool on=tx.x>=0.&&tx.x<sz.x&&tx.y>=0.&&tx.y<sz.y&&texelFetch(uTex,ivec2(tx),0).a>.5;
 float f=max(fwidth(q.x),fwidth(q.y)); float d=length(fract(q)-.5);
 k=on?${INK.ON}.:${INK.OFF}.; if(f<.34&&d>.43) k=${INK.DARK}.; else if(f>=.34&&!on) k=${INK.DARK}.;
 flt=1.;
}
if(uKind==4){ vec2 q=fract(vUv*uGrid+uOff); float f=max(fwidth(vUv.x*uGrid.x),fwidth(vUv.y*uGrid.y)); if(f<.3&&(q.x<.05||q.y<.05*uGrid.y/uGrid.x)) k=${INK.WALL2}.; }
if(uKind==5){ vec2 q=floor(vUv*uGrid+uOff); if(mod(q.x+q.y,2.)<1.) k=${INK.FLOOR2}.; }
if(uKind==6){ if(fract(vUv.x*uGrid.x+vUv.y*uGrid.y+uOff.x)<.5) k=${INK.FLOOR2}.; }
if(uChar>0.){ float c=ns(vL*3.1)*.62+ns(vL*7.7)*.38; if(c<uChar*1.15-.05){ id+=61.; k=${INK.CHAR}.; if(c>uChar*1.15-.12&&uChar<.98) k=${INK.ON}.; } }
vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N;
vec3 V=normalize(cameraPosition-vW);
vec4 lp=uLVP*vec4(vW+N*.03,1.); vec3 lc=lp.xyz/lp.w*.5+.5; float s=1.; if(k==0.) id=0.;
if(lc.x>0.&&lc.x<1.&&lc.y>0.&&lc.y<1.&&lc.z<1.){ s=0.; for(int i=0;i<4;i++){ vec2 o=(vec2(float(i&1),float(i>>1))-.5)/2048.*1.6; s+=step(lc.z-.0012,texture(uSM,lc.xy+o).r)*.25; } }
if(k==${INK.CHM}.){ vec3 R=reflect(-V,N); float y=R.y+R.x*.18; k=y>.66?${INK.CHL}.:y>.3?${INK.CHM}.:y>-.12?${INK.CHL}.:y>-.34?${INK.CHD}.:${INK.CHM}.; s=max(s,.45); }
float d=dot(N,uSun); L=.1+.9*smoothstep(-.12,.5,d)*s; L=max(L,uGlow); if(flt>.5) L=1.; if(uKind==3) L=1.;
if(k==${INK.ON}.) L=1.;
vec3 n=normalize(mat3(viewMatrix)*N);
if(uBlob>1.5) flt=.75; else if(uBlob>.5){ id=7.; n=vec3(0.,0.,1.); }
o0=vec4(k/255.,L,fract(id*.61803398),flt); o1=vec4(n*.5+.5,1.);
}`;
let OID = 0;
export function mat(o = {}) {
  const m = new T.ShaderMaterial({
    glslVersion: T.GLSL3, vertexShader: VS, fragmentShader: FS, side: o.side ?? T.FrontSide,
    uniforms: {
      ...U, uKind: { value: o.kind || 0 }, uTex: { value: o.tex || null }, uGrid: { value: new T.Vector2(...(o.grid || [1, 1])) }, uOff: { value: new T.Vector2() }, uFlat: { value: o.flat ? 1 : 0 }, uGlow: { value: o.glow || 0 },
      uChar: { value: 0 }, uBlob: { value: o.mark ? 2 : o.blob ? 1 : 0 }, uSwap: { value: new T.Vector4(-1, 0, -1, 0) }, uOid: { value: (OID += 17) }, uA: { value: new T.Vector3() }, uB: { value: new T.Vector3() }, uC: { value: new T.Vector3() }, uR: { value: new T.Vector2(0.1, 0.1) },
    },
  });
  if (o.hose) m.defines = { HOSE: 1 };
  return m;
}
const QV = `out vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }`;
const CS = `
precision highp float; in vec2 u; out vec4 o;
uniform sampler2D t0,t1,tD; uniform vec3 uPal[${N}],uShade; uniform vec2 uRes,uMis,uBgO; uniform float uPx,uNear,uFar,uDot,uTick,uLineK; uniform vec4 uBg; uniform vec2 uBi;
float Z(vec2 p){ return 1./uNear-texture(tD,p).r*(1./uNear-1./uFar); }
float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float n2(vec2 x){ vec2 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
vec3 pal(float k){ return uPal[int(k*255.+.5)]; }
float dots(vec2 p,float a,float c){ float s=sin(a),k=cos(a); p=mat2(k,-s,s,k)*p/c; return length(fract(p)-.5); }
vec3 bg(vec2 p){
 vec3 a=uPal[int(uBi.x)],b=uPal[int(uBi.y)]; vec2 q=(p-.5)*uRes/uRes.y-uBgO; float t=0.; int k=int(uBg.x);
 if(k==1) t=step(.5,fract(atan(q.y,q.x)/6.2831853*uBg.y+uBg.z));
 else if(k==2){ float g=clamp((q.y*uBg.w+.5),0.,1.); t=step(dots(p*uRes,.5,uDot*2.4),sqrt(1.-g)*.72); }
 else if(k==3){ vec2 g=fract(q*uBg.y+vec2(uBg.z,0.)); t=step(min(g.x,g.y),.045); }
 else if(k==4) t=step(.5,fract((q.x+q.y*uBg.w)*uBg.y+uBg.z));
 else if(k==5) t=step(.5,fract(length(q)*uBg.y-uBg.z));
 else if(k==6){ vec2 g=q*uBg.y; g.x+=.5*mod(floor(g.y),2.)+uBg.z; t=step(length(fract(g)-.5),uBg.w); }
 else if(k==7) t=step(fract(q.y*uBg.y+uBg.z),.5);
 return mix(a,b,t);
}
void main(){
 vec2 e=1./uRes, px=u*uRes;
 vec2 w=(vec2(n2(px/uPx*.045+uTick*7.),n2(px/uPx*.045+uTick*7.+91.))-.5)*uPx*1.1;
 vec2 ul=u+w*e, uc=u+uMis*uPx*e;
 vec4 c=texture(t0,uc); vec3 col=c.r==0.?bg(uc):pal(c.r);
 vec2 us=u-uMis*uPx*.7*e; vec4 cs=texture(t0,us);
 float L=c.r==0.&&cs.r==0.&&cs.a<.5&&texture(tD,us).r>=1.?1.:cs.g;
 float dk=clamp((.78-L)/.5,0.,1.); float t=dk>=1.?1.:step(dots(px,.62,uDot),sqrt(dk)*.7);
 if(dk<=0.) t=0.;
 if(c.a<.5) col=mix(col,col*uShade,t);
 float z0=Z(ul); vec4 a0=texture(t0,ul); bool mk=abs(a0.a-.75)<.1; vec3 n0=texture(t1,ul).xyz*2.-1.; float E=0.,F=0.;
 for(int i=0;i<4;i++){
  vec2 d=i==0?vec2(1,0):i==1?vec2(0,1):i==2?vec2(.7,.7):vec2(.7,-.7);
  vec2 r=d*uPx*1.5*e; float za=Z(ul+r),zb=Z(ul-r); vec4 ga=texture(t0,ul+r),gb=texture(t0,ul-r); if(mk||abs(ga.a-.75)<.1||abs(gb.a-.75)<.1) continue; E=max(E,smoothstep(.012,.03,abs(za+zb-2.*z0)/z0)*step(.001,ga.r+gb.r+a0.r));
  float ia=ga.b,ib=gb.b; if(abs(ia-ib)>.003) E=1.;
  vec2 q=d*uPx*.85*e; vec3 na=texture(t1,ul+q).xyz*2.-1.,nb=texture(t1,ul-q).xyz*2.-1.; F=max(F,smoothstep(.3,.55,1.-dot(na,nb))*step(.001,ga.r+gb.r+a0.r));
 }
 float ln=max(E,F)*uLineK; col=mix(col,uPal[${INK.LINE}],clamp(ln,0.,1.));
 o=vec4(col,1.);
}`;
const FSF = `
precision highp float; in vec2 u; out vec4 o; uniform sampler2D t; uniform vec2 uRes; uniform float uPx,uTick,uGrain; uniform vec4 uIris; uniform vec3 uIC,uIL;
float h2(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
void main(){
 vec3 c=texture(t,u).rgb; vec2 q=(u-.5)*uRes/uRes.y; float d=length(q-uIris.xy);
 float w=1.5/uRes.y;
 c=mix(c,uIL,smoothstep(uIris.z-w,uIris.z+w,d)*(1.-smoothstep(uIris.z+.012-w,uIris.z+.012+w,d))*step(uIris.z,3.));
 c=mix(c,uIC,smoothstep(uIris.z+.012-w,uIris.z+.012+w,d));
 vec2 g=floor(u*uRes/uPx/1.4); float k=floor(uTick*64.); float n=h2(g+k*37.),m=h2(floor(g/2.)+k*53.+7.);
 c+=(n-.5)*.045*uGrain; c=mix(c,mix(c,vec3(1.,.985,.94),.55),step(.9992,m)*uGrain);
 o=vec4(c,1.);
}`;

export function makeGfx(canvas) {
  const R = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance", alpha: false, stencil: false });
  R.outputColorSpace = T.LinearSRGBColorSpace;
  R.autoClear = false;
  R.info.autoReset = false;
  const near = 0.12, far = 140;
  const cam = new T.PerspectiveCamera(35, 16 / 9, near, far);
  cam.layers.enable(1);
  const hud = new T.OrthographicCamera(-1, 1, 1, -1, -1, 1000);
  const sun = new T.OrthographicCamera(-9, 9, 9, -9, 0.5, 60);
  const sm = new T.WebGLRenderTarget(2048, 2048, { minFilter: T.NearestFilter, magFilter: T.NearestFilter });
  sm.depthTexture = new T.DepthTexture(2048, 2048, T.UnsignedIntType);
  const tiny = new T.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
  tiny.needsUpdate = true;
  let gb, post, W = 0, H = 0;
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2));
  quad.frustumCulled = false;
  const qs = new T.Scene().add(quad), qc = new T.Camera();
  const sh = (fs, uniforms) => new T.ShaderMaterial({ glslVersion: T.GLSL3, vertexShader: QV, fragmentShader: fs, depthTest: false, depthWrite: false, uniforms });
  const V = (v) => ({ value: v });
  const comp = sh(CS, { t0: V(null), t1: V(null), tD: V(null), uPal: V(buf.day.a), uShade: V(new T.Vector3()), uRes: V(new T.Vector2()), uMis: V(new T.Vector2()), uBgO: V(new T.Vector2()), uPx: V(1), uNear: V(near), uFar: V(far), uDot: V(8), uTick: U.uTick, uLineK: V(1), uBg: V(new T.Vector4()), uBi: V(new T.Vector2(0, 1)) });
  const fin = sh(FSF, { t: V(null), uRes: V(new T.Vector2()), uPx: V(1), uTick: U.uTick, uGrain: V(1), uIris: V(new T.Vector4(0, 0, 9, 0)), uIC: V(new T.Vector3()), uIL: V(new T.Vector3()) });
  function size(w, h, ss) {
    R.setPixelRatio(1);
    R.setSize(w, h, false);
    W = Math.round(w * ss);
    H = Math.round(h * ss);
    gb?.dispose();
    gb?.depthTexture?.dispose();
    post?.dispose();
    gb = new T.WebGLRenderTarget(W, H, { count: 2, minFilter: T.NearestFilter, magFilter: T.NearestFilter, generateMipmaps: false });
    gb.depthTexture = new T.DepthTexture(W, H, T.UnsignedIntType);
    post = new T.WebGLRenderTarget(W, H, { minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false });
    cam.aspect = w / h;
    hud.left = -w / h;
    hud.right = w / h;
    hud.updateProjectionMatrix();
    comp.uniforms.uRes.value.set(W, H);
    comp.uniforms.uPx.value = (Math.min(H, W / 1.2) / 1080) * 1.25;
    comp.uniforms.uDot.value = (Math.min(H, W / 1.2) / 1080) * 9;
    fin.uniforms.uRes.value.set(w, h);
    fin.uniforms.uPx.value = Math.max(1, Math.min(h, w / 1.2) / 1080);
    const v = new T.Vector2(w, h);
    return v;
  }
  const pv = new T.Vector3();
  function render(scene, over, f) {
    R.info.reset();
    U.uTick.value = f.tick;
    const pb = buf[f.pal];
    comp.uniforms.uPal.value = pb.a;
    comp.uniforms.uShade.value.fromArray(pb.s);
    comp.uniforms.uBg.value.fromArray(f.bg);
    comp.uniforms.uBi.value.set(f.bi[0], f.bi[1]);
    comp.uniforms.uBgO.value.fromArray(f.bo);
    comp.uniforms.uMis.value.fromArray(f.mis);
    comp.uniforms.uLineK.value = f.line;
    fin.uniforms.uIris.value.fromArray(f.iris);
    fin.uniforms.uIC.value.fromArray(pb.a, f.irisInk * 3);
    fin.uniforms.uIL.value.fromArray(pb.a, INK.WHITE * 3);
    U.uSun.value.fromArray(f.sun).normalize();
    const r = f.shr;
    Object.assign(sun, { left: -r, right: r, top: r, bottom: -r });
    pv.fromArray(f.sht);
    sun.position.copy(U.uSun.value).multiplyScalar(28).add(pv);
    sun.up.set(0, 1, 0.01);
    sun.lookAt(pv);
    sun.updateMatrixWorld();
    sun.updateProjectionMatrix();
    U.uLVP.value.multiplyMatrices(sun.projectionMatrix, sun.matrixWorldInverse);
    U.uPass.value = 1;
    U.uSM.value = tiny;
    R.setRenderTarget(sm);
    R.setClearColor(0, 0);
    R.clear();
    R.render(scene, sun);
    U.uPass.value = 0;
    U.uSM.value = sm.depthTexture;
    R.setRenderTarget(gb);
    R.setClearColor(0, 0);
    R.clear();
    R.render(scene, cam);
    if (over.visible) R.render(over, hud);
    comp.uniforms.t0.value = gb.textures[0];
    comp.uniforms.t1.value = gb.textures[1];
    comp.uniforms.tD.value = gb.depthTexture;
    quad.material = comp;
    R.setRenderTarget(post);
    R.render(qs, qc);
    fin.uniforms.t.value = post.texture;
    quad.material = fin;
    R.setRenderTarget(null);
    R.render(qs, qc);
  }
  return { R, cam, hud, size, render, get calls() { return R.info.render.calls; }, get tris() { return R.info.render.triangles; } };
}
