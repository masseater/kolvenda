import * as T from "./three.min.js";
export { T };
const V3 = T.Vector3, M4 = T.Matrix4;
export const PAGE = 4096;
const pages = [], rects = {}, models = {}, live = new Map();
let cur = 0, RES = 1;
export const setRes = (r) => (RES = r);
export const page = (i) => {
  cur = i;
  if (!pages[i]) {
    const c = document.createElement("canvas");
    c.width = c.height = PAGE * RES;
    const g = c.getContext("2d");
    g.scale(RES, RES);
    pages[i] = { c, g, x: 0, y: 0, h: 0 };
  }
};
export const paint = (name, w, h, vw, vh, fn) => {
  const p = pages[cur], pad = 6;
  if (p.x + w + pad * 2 > PAGE) (p.x = 0), (p.y += p.h), (p.h = 0);
  if (p.y + h + pad * 2 > PAGE) throw new Error("atlas " + cur + " full at " + name);
  const x = p.x + pad, y = p.y + pad;
  p.x += w + pad * 2;
  p.h = Math.max(p.h, h + pad * 2);
  p.g.save();
  p.g.beginPath();
  p.g.rect(x, y, w, h);
  p.g.clip();
  p.g.translate(x, y);
  p.g.scale(w / vw, h / vh);
  fn(p.g, vw, vh);
  p.g.restore();
  rects[name] = { page: cur, u0: x / PAGE, v0: y / PAGE, u1: (x + w) / PAGE, v1: (y + h) / PAGE };
};
export const has = (n) => !!rects[n];
export const atlasCanvas = (i) => pages[i].c;

export class Build {
  constructor() {
    this.p = [];
    this.n = [];
    this.u = [];
    this.l = [];
    this.f = [];
    this.i = [];
    this.page = -1;
  }
  quad(tl, tr, br, bl, tex, o = {}) {
    const r = rects[tex];
    if (!r) throw new Error("no texture " + tex);
    if (this.page >= 0 && this.page !== r.page) throw new Error("page mix " + tex);
    this.page = r.page;
    const nx = o.nx || 1, ny = o.ny || 1, [su0, sv0, su1, sv1] = o.uv || [0, 0, 1, 1], base = this.p.length / 3;
    const a = new V3(...tl), b = new V3(...tr), c = new V3(...br), d = new V3(...bl);
    const W = (a.distanceTo(b) + d.distanceTo(c)) / 2, H = (a.distanceTo(d) + b.distanceTo(c)) / 2;
    const N = new V3().subVectors(b, a).cross(new V3().subVectors(d, a)).normalize().negate();
    for (let j = 0; j <= ny; j++)
      for (let i = 0; i <= nx; i++) {
        const s = i / nx, t = j / ny, q = a.clone().lerp(b, s).lerp(d.clone().lerp(c, s), t), m = N.clone();
        if (o.bend) {
          const an = (s - 0.5) * o.bend, rad = W / o.bend, ax = new V3().subVectors(b, a).normalize();
          q.addScaledVector(ax, Math.sin(an) * rad - (s - 0.5) * W).addScaledVector(N, (Math.cos(an) - 1) * rad);
          m.multiplyScalar(Math.cos(an)).addScaledVector(ax, Math.sin(an));
        }
        this.p.push(q.x, q.y, q.z);
        this.n.push(m.x, m.y, m.z);
        const us = su0 + (su1 - su0) * s, vs = sv0 + (sv1 - sv0) * t;
        this.u.push(r.u0 + (r.u1 - r.u0) * us, r.v0 + (r.v1 - r.v0) * vs);
        this.l.push(s, t, W, H);
        this.f.push(o.flap ? (o.pin === "side" ? s : o.pin === "none" ? 1 : t) * o.flap : 0);
      }
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; i++) {
        const k = base + j * (nx + 1) + i;
        this.i.push(k, k + nx + 1, k + 1, k + 1, k + nx + 1, k + nx + 2);
      }
    return this;
  }
  card(w, h, tex, o = {}) {
    const x = o.x || 0, y = o.y || 0, z = o.z || 0;
    return this.quad([x - w / 2, y + h, z], [x + w / 2, y + h, z], [x + w / 2, y, z], [x - w / 2, y, z], tex, o);
  }
  cross(w, h, tex, o = {}) {
    this.card(w, h, tex, o);
    return this.quad([0, h, w / 2], [0, h, -w / 2], [0, 0, -w / 2], [0, 0, w / 2], tex, o);
  }
  flat(w, d, tex, o = {}) {
    const x = o.x || 0, y = o.y || 0, z = o.z || 0;
    return this.quad([x - w / 2, y, z - d / 2], [x + w / 2, y, z - d / 2], [x + w / 2, y, z + d / 2], [x - w / 2, y, z + d / 2], tex, o);
  }
  box(w, h, d, side, top, o = {}) {
    const x = w / 2, z = d / 2, y = o.y || 0, H = y + h, a = o.alt || side;
    this.quad([-x, H, z], [x, H, z], [x, y, z], [-x, y, z], side, o);
    this.quad([x, H, -z], [-x, H, -z], [-x, y, -z], [x, y, -z], side, o);
    this.quad([x, H, z], [x, H, -z], [x, y, -z], [x, y, z], a, o);
    this.quad([-x, H, -z], [-x, H, z], [-x, y, z], [-x, y, -z], a, o);
    if (top) this.quad([-x, H, -z], [x, H, -z], [x, H, z], [-x, H, z], top);
    return this;
  }
  strip(ax, ay, bx, by, w, tex, front, o = {}) {
    const s = front ? w / 2 : -w / 2;
    return this.quad([ax, ay, s], [ax, ay, -s], [bx, by, -s], [bx, by, s], tex, o);
  }
  done(name, o = {}) {
    const g = new T.BufferGeometry(), F = (a, k) => new T.BufferAttribute(new Float32Array(a), k);
    g.setAttribute("position", F(this.p, 3));
    g.setAttribute("normal", F(this.n, 3));
    g.setAttribute("uv", F(this.u, 2));
    g.setAttribute("aL", F(this.l, 4));
    g.setAttribute("aF", F(this.f, 1));
    g.setIndex(this.i);
    models[name] = { g, page: this.page, max: o.max || 48, add: !!o.add };
  }
}
export const model = (name, fn, o) => {
  const b = new Build();
  fn(b);
  b.done(name, o);
};
export const hasModel = (n) => !!models[n];

const NL = 24;
export const U = {
  uT: { value: 0 }, uBoil: { value: 0 }, uPass: { value: 0 }, uWeave: { value: null }, uPix: { value: 1 / PAGE },
  uSun: { value: new V3(0.4, 0.8, 0.5) }, uKey: { value: new T.Color() }, uShade: { value: new T.Color() }, uLampC: { value: new T.Color(1.16, 1.03, 0.8) },
  uFog: { value: new T.Color() }, uFogR: { value: new T.Vector2(80, 400) }, uShC: { value: new T.Vector4(0.2, 0.1, 0.35, 0.4) },
  uLP: { value: Array.from({ length: NL }, () => new T.Vector4()) }, uLC: { value: Array.from({ length: NL }, () => new V3()) }, uLN: { value: 0 },
  uSky: { value: [new T.Color(), new T.Color(), new T.Color()] }, uSunC: { value: new T.Color() }, uSunD: { value: new T.Vector4(0, 0.1, -1, 0.1) }, uRay: { value: new T.Vector4(0, 12, 0, 0) }, uRayC: { value: new T.Color() }, uStar: { value: 0 }, uIPV: { value: new M4() }, uEye: { value: new V3() },
  uRoad: { value: 1 }, uRoadW: { value: 9 }, uRoadC: { value: new T.Color() }, uSideC: { value: new T.Color() }, uLineC: { value: new T.Color() }, uScroll: { value: new T.Vector2() }, uWet: { value: 0 }, uLanes: { value: 2 }, uFloorA: { value: 1 },
};
const VERT = `
attribute vec4 aL; attribute float aF; attribute vec4 iA; attribute vec4 iC;
uniform float uT,uPass; uniform vec3 uSun,uEye; uniform vec4 uLP[${NL}]; uniform vec3 uLC[${NL}]; uniform int uLN;
varying vec2 vUv; varying vec4 vL; varying vec4 vA; varying vec4 vC; varying vec3 vN; varying vec3 vW; varying vec3 vP;
void main(){
  vec3 p=position; vec3 n=normal;
  if(aF>0.){
    float a=aL.x*aL.z*2.1+uT*6.3+iA.w*6.28, b=aL.y*aL.w*1.7-uT*4.1+iA.w*3.;
    float k=aF*(.35+iA.y);
    p+=normal*(sin(a)*.6+sin(b)*.4)*k*.16;
    n=normalize(normal+vec3(cos(a),cos(b)*.6,cos(a+b)*.5)*k*.28);
  }
  vec4 w=modelMatrix*instanceMatrix*vec4(p,1.);
  vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*n);
  vP=vec3(0.);
  if(uPass<.5||uPass>2.5) for(int i=0;i<${NL};i++){ if(i>=uLN)break; vec3 d=uLP[i].xyz-w.xyz; float q=dot(d,d); vP+=uLC[i]*uLP[i].w*(.35+.65*abs(dot(vN,d/sqrt(q+.01))))/(1.+q*.16); }
  if(uPass>.5&&uPass<1.5) w.y=-w.y;
  if(uPass>1.5&&uPass<2.5){ w.xz-=uSun.xz/max(uSun.y,.12)*max(w.y,0.); w.y=.015; }
  vW=w.xyz; vUv=uv; vL=aL; vA=iA; vC=iC;
  gl_Position=projectionMatrix*viewMatrix*w;
}`;
const FRAG = `
uniform sampler2D uAtlas,uWeave; uniform float uT,uBoil,uPass,uPix,uWet; uniform vec3 uSun,uKey,uShade,uLampC,uFog,uEye; uniform vec2 uFogR; uniform vec4 uShC;
varying vec2 vUv; varying vec4 vL; varying vec4 vA; varying vec4 vC; varying vec3 vN; varying vec3 vW; varying vec3 vP;
void main(){
  vec2 m=vL.xy*vL.zw;
  vec3 low=texture2D(uWeave,m*.31+vA.w*.37+uBoil*.17).rgb;
  vec2 j=(low.gb-.5)*uPix*7.;
  vec4 x=texture2D(uAtlas,vUv+j);
  float al=clamp((x.a-.5)/max(fwidth(x.a),.004)+.5,0.,1.);
  if(vC.w<1.){ float e=vL.x*.8+vL.y*.2+(low.g-.5)*.42; al*=step(e,vC.w*1.45-.22); }
  if(al<.03) discard;
  if(uPass>1.5&&uPass<2.5){ gl_FragColor=uShC; return; }
  vec3 p=x.rgb*vC.rgb;
  vec3 V=normalize(uEye-vW), N=normalize(vN); if(dot(N,V)<0.) N=-N;
  float weave=texture2D(uWeave,m*2.6).r;
  float d=dot(N,uSun);
  float lit=smoothstep(-.25,.8,d+(low.g-.5)*.5);
  vec3 c=p*mix(uShade,uKey,lit)+p*uKey*max(-d,0.)*.22;
  c+=p*vP*(1.-.85*min(abs(vA.x),1.));
  float lamp=vA.x;
  if(lamp>0.){
    vec2 q=vL.xy-vec2(.5,.52);
    float a=clamp(vL.z/max(vL.w,.01),.5,3.);
    float hs=exp(-(q.x*q.x*mix(5.,2.6,step(1.6,a))+q.y*q.y*5.));
    vec3 ink=p*uLampC*(.50+.50*hs)+p*smoothstep(.62,.9,min(p.r,p.g))*.16;
    c=mix(c,c*.35,min(lamp,1.))+(ink+p*p*hs*hs*.10)*lamp;
  }
  else if(lamp<0.) c=p*mix(vec3(.93,.90,.86),vec3(1.05,1.03,.97),lit)*-lamp;
  c*=1.+(weave-.5)*.2+(low.g-.5)*.12;
  c+=(p*1.1+.05*p.g)*vA.z;
  float f=smoothstep(uFogR.x,uFogR.y,distance(uEye,vW));
  c=mix(c,uFog,f);
  if(uPass>.5&&uPass<1.5){ c*=exp(-max(-vW.y,0.)*.22); }
  gl_FragColor=vec4(c,al);
}`;
const ADD = `
uniform sampler2D uAtlas; uniform float uPass;
varying vec2 vUv; varying vec4 vA; varying vec4 vC;
void main(){ vec4 x=texture2D(uAtlas,vUv); if(uPass>1.5&&uPass<2.5) discard; gl_FragColor=vec4(x.rgb*vC.rgb*x.a*vA.x,1.); }`;
const SKYV = `varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=vec4(position.xy,.99999,1.); }`;
const SKYF = `
uniform mat4 uIPV; uniform vec3 uSky[3]; uniform vec3 uSunC,uRayC,uEye; uniform vec4 uSunD,uRay; uniform float uStar,uT,uBoil; uniform sampler2D uWeave; varying vec2 vQ;
float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); }
void main(){
  vec4 w=uIPV*vec4(vQ,1.,1.); vec3 d=normalize(w.xyz/w.w-uEye);
  float az=atan(d.x,-d.z), el=asin(clamp(d.y,-1.,1.));
  vec3 n=texture2D(uWeave,vec2(az*.9,el*2.2)*.5+uBoil*.21).rgb, n2=texture2D(uWeave,vec2(az*.35,el*1.1)).rgb;
  float y=el+(n.g-.5)*.10+(n2.b-.5)*.12;
  vec3 c=mix(uSky[2],uSky[1],smoothstep(-.02,.24,y)); c=mix(c,uSky[0],smoothstep(.2,.85,y));
  vec3 sd=normalize(uSunD.xyz); float a0=atan(sd.x,-sd.z), e0=asin(sd.y);
  vec2 q=vec2((az-a0)*cos(el),el-e0); float r=length(q)+(n.g-.5)*.012, an=atan(q.y,q.x);
  if(uRay.x>0.){ float k=fract((an+uRay.z)/6.28318*uRay.y); float e=(n.b-.5)*.06; float s=smoothstep(.0,.012/max(r,.05),k+e)*smoothstep(.0,.012/max(r,.05),.5-k+e); c=mix(c,uRayC,s*uRay.x*smoothstep(uRay.w+.9,uSunD.w,r)); }
  if(uSunD.w>0.){ float s=smoothstep(.006,-.006,r-uSunD.w); vec3 sc=mix(uSunC*1.05,uSunC*vec3(1.,.72,.62),smoothstep(-uSunD.w,uSunD.w,-q.y+(n.g-.5)*.08)); c=mix(c,sc,s); }
  if(uStar>0.&&el>0.){ vec2 g=vec2(az*14.,el*16.),i=floor(g); float z=h(i); if(z>.80){ vec2 o=fract(g)-.5-vec2(h(i+3.)-.5,h(i+7.)-.5)*.6; float s=min(abs(o.x)+abs(o.y),max(abs(o.x),abs(o.y))*1.7); c=mix(c,vec3(1.,.95,.75),uStar*smoothstep(.10*z,.05*z,s)*(.6+.4*sin(uT*3.+z*90.))); } }
  c*=1.+(texture2D(uWeave,vec2(az,el)*9.).r-.5)*.09;
  gl_FragColor=vec4(c,1.);
}`;
const FLOORV = `varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
const FLOORF = `
uniform sampler2D uWeave; uniform float uRoad,uRoadW,uWet,uLanes,uBoil,uT,uFloorA; uniform vec3 uRoadC,uSideC,uLineC,uKey,uFog,uEye,uShade; uniform vec2 uScroll,uFogR; uniform vec4 uLP[${NL}]; uniform vec3 uLC[${NL}]; uniform int uLN; varying vec3 vW;
float band(float x,float a,float b,float w){ return smoothstep(a-w,a+w,x)*smoothstep(b+w,b-w,x); }
vec3 chk(vec2 p,float w){ vec2 f=fwidth(p)+.001; vec2 s=(abs(fract(p*.5)-.5)-.25)/(f*.5); s=clamp(s,-1.,1.); float k=s.x*s.y*.5+.5; k=mix(k,.5,smoothstep(.35,.9,max(f.x,f.y))); return mix(vec3(.08,.06,.10),vec3(.98,.97,.92),k); }
void roadway(inout vec3 c,vec2 p,float n){
  float H=uRoadW*.5,z=p.y+(n-.5)*.09,a=abs(z),w=fwidth(p.y)*.7+.01;
  float in_=smoothstep(H+w,H-w,a); c=mix(c,uRoadC*(.94+.12*texture2D(uWeave,p*vec2(.03,.21)).g),in_);
  c=mix(c,chk(vec2(p.x,(a-H)*2.9+.01),0.),band(a,H,H+.42,w));
  float lw=uRoadW/uLanes, li=z/lw+uLanes*.5, k=abs(fract(li+.5)-.5)*lw, inner=step(.5,li)*step(li,uLanes-.5);
  float dash=band(abs(fract(p.x/7.)-.5),-1.,.22,.01+fwidth(p.x)*.06);
  c=mix(c,uLineC,band(k,-1.,.075,w)*dash*inner*.95);
}
void main(){
  vec2 p=vW.xz+uScroll; float n=texture2D(uWeave,p*.13+uBoil*.13).g; vec3 c=uSideC*(.95+.1*texture2D(uWeave,p*.021).b);
  if(uRoad<.5){}
  else if(uRoad<1.5) roadway(c,p,n);
  else if(uRoad<2.5){
    float H=uRoadW*.5;
    if(abs(p.y)<abs(p.x)) roadway(c,p,n); else roadway(c,p.yx,n);
    float a=max(abs(p.x),abs(p.y)),b=min(abs(p.x),abs(p.y)),w=fwidth(p.x)+fwidth(p.y);
    if(a<H+6.&&b<H+.5){ c=mix(c,uRoadC,step(b,H)); if(a<H+.5) c=uRoadC*(.94+.12*texture2D(uWeave,p*.11).g);
      float z=(abs(p.y)<abs(p.x))?p.y:p.x; z+=(n-.5)*.1;
      c=mix(c,uLineC,band(a,H+1.4,H+4.4,.06+w)*band(abs(fract(z/1.3)-.5),-1.,.27,.03+w*.5)*step(b,H-.2));
      c=mix(c,uLineC,band(a,H+5.1,H+5.6,.05+w)*step(b,H-.2)); }
  }
  else if(uRoad<3.5){ float z=p.y+(n-.5)*.1,lw=uRoadW/uLanes,a=abs(z),w=fwidth(p.y)*.7+.01; c=uRoadC*(.94+.12*texture2D(uWeave,p*vec2(.03,.21)).g);
    float k=abs(fract(z/lw+.5)-.5)*lw; c=mix(c,uLineC,band(k,-1.,.07,w)*band(abs(fract(p.x/7.)-.5),-1.,.22,.01+fwidth(p.x)*.06)); }
  else { vec2 q=p; float r=length(q),an=atan(q.y,q.x)/6.28318; vec2 g=vec2(an*32.,log(r+.2)*5.1); c=mix(uSideC,uLineC,step(.5,fract(floor(g.x)*.5+floor(g.y)*.5))); c=mix(c,mix(uSideC,uLineC,.5),smoothstep(60.,140.,r)); }
  c*=1.+(texture2D(uWeave,p*.9).r-.5)*.10;
  vec3 l=vec3(0.); for(int i=0;i<${NL};i++){ if(i>=uLN)break; vec2 d=uLP[i].xz-vW.xz; l+=uLC[i]*uLP[i].w/(1.+dot(d,d)*.11+uLP[i].y*uLP[i].y*.05); }
  c=c*uKey+c*l*1.15+l*.035;
  float D=distance(uEye,vW); c=mix(c,uFog,smoothstep(uFogR.x,uFogR.y,D));
  float fr=pow(1.-clamp(normalize(uEye-vW).y,0.,1.),2.);
  gl_FragColor=vec4(c,uFloorA*(1.-uWet*(.12+.52*fr)*(.55+.9*texture2D(uWeave,p*.05).g)));
}`;
const POSTF = `
uniform sampler2D tA,tB,uWeave; uniform float uBloom,uAsp,uWipe,uWipeN,uFlash,uBoil,uDim; uniform vec3 uFlashC; varying vec2 vQ;
void main(){
  vec2 u=vQ*.5+.5; vec3 c=texture2D(tA,u).rgb; c+=texture2D(tB,u).rgb*uBloom;
  c=mix(c,uFlashC,uFlash);
  c*=uDim;
  float g=texture2D(uWeave,vec2(u.x*uAsp,u.y)*5.+uBoil*.37).r; c*=1.+(g-.5)*.05;
  if(uWipe>0.){ vec2 q=vec2(vQ.x*max(uAsp,1.),vQ.y*max(1./uAsp,1.))*uWipeN*.5; vec2 i=floor(q),f=abs(fract(q)-.5); float odd=mod(i.x+i.y,2.); float n=(texture2D(uWeave,q*.35).g-.5)*.10; float k=odd<.5?clamp(uWipe*2.,0.,1.):clamp(uWipe*2.-1.,0.,1.); float e=max(f.x,f.y)+n*step(k,.99); if(k>0.&&e<=k*.52+.001) c=odd<.5?vec3(.085,.06,.10):vec3(.97,.955,.90); }
  gl_FragColor=vec4(c,1.);
}`;
const BLURF = `uniform sampler2D tA; uniform vec2 uD; uniform float uTh; varying vec2 vQ; void main(){ vec2 u=vQ*.5+.5; vec3 c=vec3(0.); float s=0.; for(int i=-6;i<=6;i++){ float w=exp(-float(i*i)/14.); vec3 x=texture2D(tA,u+uD*float(i)).rgb; c+=max(x-uTh,0.)*w; s+=w; } gl_FragColor=vec4(c/s,1.); }`;

let ren, rt, b1, b2, W = 2, H = 2, sky, floor, post, blur, quadCam, SC = {}, mats = {}, floorMesh;
export const cam = new T.PerspectiveCamera(40, 1.7, 0.1, 900);
const sh = (vs, fs, u, o = {}) => new T.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms: u, ...o });
const weaveTex = () => {
  const n = 256, c = document.createElement("canvas");
  c.width = c.height = n;
  const g = c.getContext("2d"), im = g.createImageData(n, n);
  let s = 7;
  const rnd = () => ((s = (s * 16807) % 2147483647), s / 2147483647);
  const lat = (k) => Array.from({ length: k * k }, rnd);
  const noise = (L, k, x, y) => {
    const fx = (x / n) * k, fy = (y / n) * k, i = fx | 0, j = fy | 0, a = fx - i, b = fy - j, e = (t) => t * t * (3 - 2 * t), q = (p, r) => L[(r % k) * k + (p % k)];
    return (q(i, j) * (1 - e(a)) + q(i + 1, j) * e(a)) * (1 - e(b)) + (q(i, j + 1) * (1 - e(a)) + q(i + 1, j + 1) * e(a)) * e(b);
  };
  const L = [4, 8, 16, 32, 5, 10, 20, 40].map((k) => [lat(k), k]);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const i = (y * n + x) * 4, f = (o) => L.slice(o, o + 4).reduce((v, [l, k], z) => v + noise(l, k, x, y) * [0.5, 0.25, 0.15, 0.1][z], 0);
      const th = ((x >> 2) + (y >> 2)) & 1 ? Math.sin(((y & 3) / 3) * 3.14) : Math.sin(((x & 3) / 3) * 3.14);
      im.data[i] = 255 * (0.32 + 0.3 * th + 0.3 * rnd());
      im.data[i + 1] = 255 * f(0);
      im.data[i + 2] = 255 * f(4);
      im.data[i + 3] = 255;
    }
  g.putImageData(im, 0, 0);
  const t = new T.CanvasTexture(c);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.generateMipmaps = true;
  t.minFilter = T.LinearMipmapLinearFilter;
  return t;
};
const tri = () => {
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  return g;
};
const full = (m) => {
  const s = new T.Scene(), q = new T.Mesh(tri(), m);
  q.frustumCulled = false;
  s.add(q);
  return s;
};
export const P = { uBloom: { value: 0 }, uAsp: { value: 1 }, uWipe: { value: 0 }, uWipeN: { value: 4 }, uFlash: { value: 0 }, uFlashC: { value: new T.Color(1, 1, 1) }, uDim: { value: 1 } };
let floorMat;
export function boot(canvas) {
  ren = new T.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "high-performance" });
  ren.outputColorSpace = T.LinearSRGBColorSpace;
  T.ColorManagement.enabled = false;
  ren.autoClear = false;
  U.uWeave.value = weaveTex();
  U.uPix.value = 1 / PAGE;
  for (const k of ["main", "add", "top"]) SC[k] = new T.Scene();
  sky = full(sh(SKYV, SKYF, U, { depthTest: false, depthWrite: false }));
  floorMat = sh(FLOORV, FLOORF, U, { transparent: true, side: T.DoubleSide });
  floorMesh = new T.Mesh(new T.PlaneGeometry(1600, 1600).rotateX(-Math.PI / 2), floorMat);
  floorMesh.frustumCulled = false;
  floor = new T.Scene();
  floor.add(floorMesh);
  quadCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  post = full(sh(SKYV, POSTF, { tA: { value: null }, tB: { value: null }, uWeave: U.uWeave, uBoil: U.uBoil, ...P }, { depthTest: false, depthWrite: false }));
  blur = full(sh(SKYV, BLURF, { tA: { value: null }, uD: { value: new T.Vector2() }, uTh: { value: 0 } }, { depthTest: false, depthWrite: false }));
  pages.forEach((p, i) => {
    const t = new T.CanvasTexture(p.c);
    t.flipY = false;
    t.colorSpace = T.NoColorSpace;
    t.anisotropy = Math.min(8, ren.capabilities.getMaxAnisotropy());
    t.minFilter = T.LinearMipmapLinearFilter;
    t.onUpdate = () => { p.c.width = p.c.height = 1; };
    const u = { ...U, uAtlas: { value: t } };
    mats["m" + i] = sh(VERT, FRAG, u, { side: T.DoubleSide, alphaToCoverage: true });
    mats["s" + i] = sh(VERT, FRAG, u, { side: T.DoubleSide, transparent: true, depthTest: false, depthWrite: false, stencilWrite: true, stencilFunc: T.EqualStencilFunc, stencilRef: 0, stencilZPass: T.IncrementStencilOp });
    mats["a" + i] = sh(VERT, ADD, u, { side: T.DoubleSide, transparent: true, depthWrite: false, blending: T.AdditiveBlending, premultipliedAlpha: false });
  });
  return ren;
}
export function size(w, h, samples) {
  W = Math.max(2, w | 0);
  H = Math.max(2, h | 0);
  ren.setPixelRatio(1);
  ren.setSize(W, H, false);
  for (const x of [rt, b1, b2]) x && x.dispose();
  rt = new T.WebGLRenderTarget(W, H, { samples, stencilBuffer: true, depthBuffer: true, colorSpace: T.NoColorSpace, type: T.HalfFloatType });
  const q = [Math.max(2, W >> 2), Math.max(2, H >> 2)];
  b1 = new T.WebGLRenderTarget(...q, { depthBuffer: false, type: T.HalfFloatType });
  b2 = new T.WebGLRenderTarget(...q, { depthBuffer: false, type: T.HalfFloatType });
  P.uAsp.value = W / H;
}
export const aspect = () => W / H;

const mesh = (name, layer) => {
  const key = name + ":" + layer;
  let e = live.get(key);
  if (e) return e;
  const m = models[name];
  if (!m) throw new Error("no model " + name);
  const g = m.g.clone(), cap = m.max;
  const a = new T.InstancedBufferAttribute(new Float32Array(cap * 4), 4), c = new T.InstancedBufferAttribute(new Float32Array(cap * 4), 4);
  a.setUsage(T.DynamicDrawUsage);
  c.setUsage(T.DynamicDrawUsage);
  g.setAttribute("iA", a);
  g.setAttribute("iC", c);
  const o = new T.InstancedMesh(g, mats[(m.add ? "a" : "m") + m.page], cap);
  o.instanceMatrix.setUsage(T.DynamicDrawUsage);
  o.frustumCulled = false;
  o.count = 0;
  SC[m.add ? "add" : layer].add(o);
  e = { o, a, c, n: 0, cap, page: m.page, add: m.add };
  live.set(key, e);
  return e;
};
export const put = (name, M, o = {}) => {
  const e = mesh(name, o.top ? "top" : "main");
  if (e.n >= e.cap) return;
  const i = e.n++, q = i * 4;
  M.toArray(e.o.instanceMatrix.array, i * 16);
  e.a.array[q] = o.l || 0;
  e.a.array[q + 1] = o.s || 0;
  e.a.array[q + 2] = o.f || 0;
  e.a.array[q + 3] = o.p === undefined ? (i * 0.37) % 1 : o.p;
  const c = o.c;
  e.c.array[q] = c ? c[0] : 1;
  e.c.array[q + 1] = c ? c[1] : 1;
  e.c.array[q + 2] = c ? c[2] : 1;
  e.c.array[q + 3] = o.r === undefined ? 1 : o.r;
};
let nl = 0;
export const light = (x, y, z, c, p) => {
  if (nl >= NL || p <= 0) return;
  U.uLP.value[nl].set(x, y, z, p);
  U.uLC.value[nl++].set(c[0], c[1], c[2]);
};
export const mat = (x = 0, y = 0, z = 0, ry = 0, s = 1, rx = 0, rz = 0) => new M4().makeRotationFromEuler(new T.Euler(rx, ry, rz, "YXZ")).scale(Array.isArray(s) ? new V3(...s) : new V3(s, s, s)).setPosition(x, y, z);
export const mul = (a, b) => new M4().multiplyMatrices(a, b);
export const begin = () => {
  for (const e of live.values()) e.n = 0;
  nl = 0;
};
const swap = (pass) => {
  U.uPass.value = pass;
  for (const e of live.values()) if (!e.add) e.o.material = mats[(pass === 2 ? "s" : "m") + e.page];
};
export const stat = {};
export function view(rect, o = {}) {
  let tri = 0;
  for (const e of live.values()) {
    e.o.count = e.n;
    e.o.visible = e.n > 0;
    if (!e.n) continue;
    tri += (e.n * e.o.geometry.index.count) / 3;
    e.o.instanceMatrix.clearUpdateRanges();
    e.o.instanceMatrix.addUpdateRange(0, e.n * 16);
    e.o.instanceMatrix.needsUpdate = true;
    for (const x of [e.a, e.c]) {
      x.clearUpdateRanges();
      x.addUpdateRange(0, e.n * 4);
      x.needsUpdate = true;
    }
  }
  stat.tri = tri;
  U.uLN.value = nl;
  const [x, y, w, h] = rect || [0, 0, 1, 1], X = Math.round(x * W), Y = Math.round(y * H), w2 = Math.round(w * W), h2 = Math.round(h * H);
  rt.viewport.set(X, Y, w2, h2);
  rt.scissor.set(X, Y, w2, h2);
  rt.scissorTest = true;
  cam.aspect = w2 / h2;
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
  U.uIPV.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).invert();
  U.uEye.value.setFromMatrixPosition(cam.matrixWorld);
  ren.setRenderTarget(rt);
  ren.clear(true, true, true);
  ren.render(sky, cam);
  if (o.floor !== false) {
    if (U.uWet.value > 0) {
      swap(1);
      ren.render(SC.main, cam);
      ren.clearDepth();
    }
    floorMat.uniformsNeedUpdate = true;
    ren.render(floor, cam);
    if (U.uShC.value.w > 0.01) {
      swap(2);
      ren.render(SC.main, cam);
    }
  }
  swap(0);
  ren.render(SC.main, cam);
  ren.render(SC.add, cam);
  if (SC.top.children.some((c) => c.visible)) {
    ren.clearDepth();
    ren.render(SC.top, cam);
  }
}
export function finish() {
  const bm = blur.children[0].material, pm = post.children[0].material;
  if (P.uBloom.value > 0) {
    bm.uniforms.tA.value = rt.texture;
    bm.uniforms.uTh.value = 0.82;
    bm.uniforms.uD.value.set(1.6 / (W >> 2), 0);
    ren.setRenderTarget(b1);
    ren.render(blur, quadCam);
    bm.uniforms.tA.value = b1.texture;
    bm.uniforms.uTh.value = 0;
    bm.uniforms.uD.value.set(0, 1.6 / (H >> 2));
    ren.setRenderTarget(b2);
    ren.render(blur, quadCam);
  }
  pm.uniforms.tA.value = rt.texture;
  pm.uniforms.tB.value = b2.texture;
  ren.setRenderTarget(null);
  ren.render(post, quadCam);
}
export const compile = () => {};
