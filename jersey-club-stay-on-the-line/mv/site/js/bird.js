import { T, mat, U, v3 } from "./gfx.js";
const RING = [[0.15, -0.325, 0.012, 0.01], [0.175, -0.28, 0.05, 0.036], [0.235, -0.19, 0.092, 0.08], [0.31, -0.09, 0.13, 0.128], [0.385, 0, 0.15, 0.156], [0.455, 0.06, 0.15, 0.156], [0.525, 0.1, 0.13, 0.136], [0.59, 0.128, 0.104, 0.11], [0.64, 0.15, 0.09, 0.096], [0.684, 0.18, 0.09, 0.09], [0.706, 0.218, 0.084, 0.08], [0.702, 0.262, 0.064, 0.058], [0.692, 0.296, 0.036, 0.034], [0.688, 0.306, 0, 0]];
const cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
function build(ns, na) {
  const P = [], N = [], Q = [], UV = [], I = [];
  const add = (p, n, part, w, u, v) => (P.push(...p), N.push(...n), Q.push(part, w), UV.push(u, v), P.length / 3 - 1);
  const grid = (a, b, f) => {
    const s = P.length / 3;
    for (let i = 0; i <= a; i++) for (let j = 0; j <= b; j++) f(i / a, j / b);
    for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) {
      const k = s + i * (b + 1) + j;
      I.push(k, k + 1, k + b + 1, k + 1, k + b + 2, k + b + 1);
    }
  };
  const R = RING.length - 1, at = (t) => {
    const x = Math.min(R - 1e-6, t * R), i = Math.floor(x), f = x - i, g = (k) => RING[Math.max(0, Math.min(R, k))];
    return [0, 1, 2, 3].map((c) => Math.max(c > 1 ? 0.0004 : -9, cr(g(i - 1)[c], g(i)[c], g(i + 1)[c], g(i + 2)[c], f)));
  };
  grid(ns, na, (t, a) => {
    const c = at(t), e = at(Math.min(1, t + 0.01)), b = at(Math.max(0, t - 0.01)), th = a * Math.PI * 2;
    let ty = e[0] - b[0], tz = e[1] - b[1];
    const l = Math.hypot(ty, tz) || 1;
    ty /= l;
    tz /= l;
    const s = Math.sin(th), k = Math.cos(th), sl = (e[2] - b[2]) / l;
    const ny = tz * k, nz = -ty * k, n = v3(s, ny - ty * sl, nz - tz * sl).normalize();
    const w = Math.max(0, Math.min(1, (t - 0.5) / 0.14));
    add([s * c[2], c[0] + ny * c[3], c[1] + nz * c[3]], [n.x, n.y, n.z], 0, w * w * (3 - 2 * w), t, a);
  });
  for (const [part, y0, sg] of [[2, 0.689, 1], [3, 0.6885, -1]])
    grid(6, 14, (t, a) => {
      const th = a * Math.PI * 2, r = 0.037 * (1 - t) ** 0.8, k = Math.cos(th), s = Math.sin(th), hy = Math.sign(k) === sg ? 0.9 : 0.06;
      add([s * r, y0 + k * r * hy - t * 0.012, 0.283 + t * (sg > 0 ? 0.165 : 0.15)], [s, k, 0.25], part, 1, t, a);
    });
  grid(8, 10, (a, t) => add([a * 2 - 1, 0, t], [0, 1, 0], 4, 0, a * 2 - 1, t));
  for (const s of [1, -1]) grid(14, 7, (u, v) => add([s, u, v], [s, 0, 0], 5, 0, u, v));
  for (const s of [1, -1]) {
    grid(3, 5, (t, a) => {
      const th = a * Math.PI * 2, r = 0.0125;
      add([s * 0.05 + Math.cos(th) * r, t * 0.24, Math.sin(th) * r - t * 0.03], [Math.cos(th), 0, Math.sin(th)], 7, 0, t, a);
    });
    for (const k of [-1, 0, 1, 2]) grid(2, 4, (t, a) => {
      const th = a * Math.PI * 2, r = 0.01 * (1 - t * 0.5), z = k === 2 ? -t * 0.07 : t * 0.09;
      add([s * 0.05 + (k === 2 ? 0 : k * t * 0.035) + Math.cos(th) * r, 0.012 - t * t * 0.03 + Math.sin(th) * r, z], [Math.cos(th), Math.sin(th), 0], 7, 0, t, a);
    });
    grid(12, 18, (t, a) => {
      const th = a * Math.PI * 2, ph = t * Math.PI, r = 0.0165, n = [Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th)];
      add([s * 0.075 + n[0] * r, 0.712 + n[1] * r, 0.236 + n[2] * r], n, 8, 1, t, a);
    });
  }
  return { P, N, Q, UV, I };
}
const V = `attribute vec2 part;attribute vec2 st;attribute vec3 iPos;attribute vec4 iRot,iA,iB;
varying vec3 vN,vW,vL;varying vec2 vU;varying float vPart,vEp,vWhite,vOpen;#ATM
mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1,0,0,0,c,s,0,-s,c);}
mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}
mat3 rz(float a){float c=cos(a),s=sin(a);return mat3(c,s,0,-s,c,0,0,0,1);}
vec3 wing(float s,float u,float v,float o,float fl,float ep){
float w=.205*sin(3.1416*min(u*.86+.13,1.))*(1.-.35*u);vec3 a=mix(vec3(s*.138,.475,.135),vec3(s*.045,.165,-.47),u);a.y+=(v-.42)*w*1.25;a.z+=(v-.42)*w*.5;a.x+=s*(.052*sin(3.1416*min(u*1.1,1.))*(1.-pow(abs(v*2.-.9),2.)*.9)+.012);a.x+=s*ep*.05*(1.-u)*(1.-v*.4);a.z+=ep*.05*(1.-u);
float sp=.1+u*.86;float le=.12+.17*smoothstep(0.,.42,u)-.40*pow(max(u-.36,0.)/.64,1.5);float c=mix(.33,.30,u)+.07*sin(3.14*min(u*1.6,1.));c*=1.-.86*pow(max(u-.45,0.)/.55,1.7);vec3 b=vec3(s*sp,.5+.045*sin(3.14*v)*(1.-u*.7)-.05*u*u,le-v*c-.10*u*u*v);
float g=fl*(.55+.75*u);float cg=cos(g),sg=sin(g);b.x=s*(.1+(sp-.1)*cg);b.y+=(sp-.1)*sg;b.z-=abs(sg)*.05*u;return mix(a,b,o);}
void main(){int k=int(part.x+.5);vec3 p=position,n=normal;float o=iA.x,ep=iA.w,sq=iB.z;vPart=part.x;vU=st;vEp=ep;vWhite=step(.5,iB.w>=1.?1.:0.);float spread=fract(iB.w);vOpen=o;
if(k==4){float a=.95+spread*.35+o*.3;float s=position.x,t=position.z;float x=s*(.03+t*(.035+spread*.2));float l=t*(.42-.05*s*s*(1.+spread*2.));p=vec3(x,.17-l*sin(a)*.72+.035*t*(1.-s*s)*3.,-.285-l*cos(a)*1.05-l*.35);n=normalize(vec3(s*.4,.75,-.55));}
if(k==5){float s=position.x;p=wing(s,st.x,st.y,o,iA.y,ep);vec3 du=wing(s,st.x+.03,st.y,o,iA.y,ep)-p,dv=wing(s,st.x,st.y+.06,o,iA.y,ep)-p;n=normalize(cross(du,dv))*s;}
if(part.y>0.){vec3 c=vec3(0.,.6,.14);if(k==2||k==3){float a=iA.z*(k==2?-.34:.42);vec3 h=vec3(0.,.69,.28);p=rx(a)*(p-h)+h;}
mat3 m=ry(iB.x*part.y)*rx(iB.y*part.y);p=m*(p-c)+c;n=m*n;}
float fly=o*step(1.5,abs(iRot.y)+1.5-0.);
float bp=iRot.y;if(k!=7){vec3 c=vec3(0.,.36,0.);mat3 m=rx(bp);p=m*(p-c)+c;n=m*n;}else{p.y=mix(p.y,.3+p.y*.25,smoothstep(.35,.9,bp));p.z-=smoothstep(.35,.9,bp)*.12;}
p.y*=sq;p.xz*=1./sqrt(max(sq,.3));mat3 m=ry(iRot.x)*rz(iRot.z);vL=p;p=m*(p*iRot.w);n=m*n;p+=iPos;#OUT
vN=n;vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
const F = `varying vec3 vN,vW,vL;varying vec2 vU;varying float vPart,vEp,vWhite,vOpen;#ATM
void main(){int k=int(vPart+.5);vec3 V=normalize(cameraPosition-vW);vec3 n=normalize(vN);if(!gl_FrontFacing&&(k==4||k==5))n=-n;if(dot(n,V)<-.2&&k!=4&&k!=5)n=-n;
vec3 al=vec3(.0105,.011,.0135),sh=vec3(.2,.225,.26);float gl=1.,tr=0.;
if(k==5){float u=vU.x,v=vU.y;float gap=abs(fract(u*13.)-.5)*2.;if(v>1.-(.05+.34*smoothstep(.55,1.,u))*pow(gap,4.)*smoothstep(.7,1.,vOpen))discard;
float fe=smoothstep(.86,1.,abs(fract(u*(vOpen>.5?13.:8.)+v*(vOpen>.5?0.:2.4))-.5)*2.);al*=1.-.5*fe;gl=.75-.5*fe;n=normalize(n+vec3(0.,.25*fe-.1*sin(v*9.),0.));tr=.35*vOpen;
float r=.13+.25*vEp;float w=length(vec2((u-.03)/max(r,.02),(v-.32)/(.36+.22*vEp)));float ed=length(vec2((u-.05)/(r+.075),(v-.24)/(.5+.2*vEp)));float g=vn(vU*vec2(60.,40.))*.12;
float a1=1.-smoothstep(-1.,1.,(ed+g-1.)/fwidth(ed+g)),a2=(1.-smoothstep(-1.,1.,(w+g-1.)/fwidth(w+g)))*step(.02,vEp);al=mix(al,vec3(.82,.52,.13),a1);sh=mix(sh,vec3(.1),a1);al=mix(al,vec3(.74,.028,.012),a2);sh=mix(sh,vec3(.12,.02,.02),a2);gl=mix(gl,.3,max(a1,a2));tr=mix(tr,.25,a2);}
else if(k==4){float fe=smoothstep(.8,1.,abs(fract(vU.x*4.5)-.5)*2.);al*=1.-.4*fe;gl=.6;tr=.3;}
else if(k==0){vec2 q=vec2(vU.y*44.,vU.x*70.);float f=vn(q)+.5*vn(q*2.1);if(vU.x>.925)al=vec3(.13,.02,.016);n=normalize(n+(vec3(vn(q+3.),vn(q+9.),vn(q+17.))-.5)*.2);al*=.7+.4*f;}
else if(k==2||k==3){al=vec3(.03,.03,.034);sh=vec3(.3);gl=.8;}
else if(k==7){al=vec3(.022,.02,.02);gl=.4;}
else if(k==8){al=vec3(.012,.007,.005);sh=vec3(.32);gl=1.3;}
if(vWhite>.5&&((k==0&&vU.x<.925)||k==4||k==5)){if(k!=5||al.r<.1){float s=k==5?gl:1.;al=vec3(.80,.79,.76)*(.8+.25*s);sh=vec3(.16);gl=.25;tr=.5;}}if(vWhite>.5&&(k==2||k==3))al=vec3(.3,.22,.16);
float nl=dot(n,uSun);vec3 up=air(normalize(vec3(n.x*.3,abs(n.y)*.7+.35,n.z*.3)));vec3 gr=uHor*.18;up=mix(up,uHor,.4);up=mix(vec3(dot(up,vec3(.3,.5,.2))),up,.55);vec3 c=al*(mix(gr,up,.5+.5*n.y)*uAmb+uSunC*max(nl,0.)*1.1);
vec3 r=reflect(-V,n);float fr=pow(1.-max(dot(n,V),0.),4.);vec3 sk=air(vec3(r.x,abs(r.y),r.z));sk=mix(gr,sk,smoothstep(-.35,.3,r.y));c+=sk*sh*gl*(.16+.55*fr)*mix(1.,.8,vWhite);
vec3 H=normalize(V+uSun);c+=uSunC*sh*gl*pow(max(dot(n,H),0.),k==8?160.:(26.+uWet*50.))*(k==8?5.:.55+uWet);
float back=max(dot(-V,uSun),0.);c+=uSunC*back*(pow(1.-max(dot(n,V),0.),3.)*.3*(al*6.+.05)+tr*back*(al*1.6+vec3(.03,.016,.006)));
gl_FragColor=pack(fog(c,vW));}`;
export class Birds {
  constructor(max) {
    const g = new T.InstancedBufferGeometry(), b = build(30, 20);
    g.setAttribute("position", new T.Float32BufferAttribute(b.P, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(b.N, 3));
    g.setAttribute("part", new T.Float32BufferAttribute(b.Q, 2));
    g.setAttribute("st", new T.Float32BufferAttribute(b.UV, 2));
    g.setIndex(b.I);
    this.a = Object.fromEntries([["iPos", 3], ["iRot", 4], ["iA", 4], ["iB", 4]].map(([k, n]) => {
      const t = new T.InstancedBufferAttribute(new Float32Array(max * n), n).setUsage(T.DynamicDrawUsage);
      g.setAttribute(k, t);
      return [k, t];
    }));
    this.g = g;
    this.max = max;
    this.n = 0;
    this.mesh = new T.Mesh(g, mat({ side: T.DoubleSide, v: V.replace("#OUT", ""), f: F }));
    this.mesh.frustumCulled = false;
  }
  clear() {
    this.n = 0;
  }
  put(b) {
    if (this.n >= this.max) return;
    const i = this.n++, a = this.a;
    a.iPos.setXYZ(i, b.x, b.y, b.z);
    a.iRot.setXYZW(i, b.yaw || 0, b.pitch || 0, b.roll || 0, b.s || 1);
    a.iA.setXYZW(i, b.open || 0, b.flap || 0, b.beak || 0, b.ep || 0);
    a.iB.setXYZW(i, b.hy || 0, b.hp || 0, b.sq || 1, (b.white ? 1 : 0) + Math.min(0.99, b.tail || 0));
  }
  done() {
    this.g.instanceCount = this.n;
    for (const k in this.a) this.a[k].needsUpdate = true;
  }
}
