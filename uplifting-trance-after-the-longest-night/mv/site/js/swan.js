import { mesh } from "./gl.js";
import { TAU } from "./math.js";

const FLY = [[-0.62, 0.03, 0.012, 0.07], [-0.46, 0.01, 0.045, 0.078], [-0.28, -0.01, 0.1, 0.115], [-0.08, -0.02, 0.135, 0.145], [0.12, -0.02, 0.135, 0.14], [0.28, -0.005, 0.105, 0.105], [0.42, 0.02, 0.06, 0.06], [0.58, 0.045, 0.042, 0.042], [0.74, 0.06, 0.036, 0.036], [0.89, 0.07, 0.034, 0.034], [0.99, 0.078, 0.045, 0.036], [1.06, 0.07, 0.028, 0.026], [1.17, 0.05, 0.009, 0.017]];
const SWIM = [[-0.6, 0.17, 0.012, 0.06], [-0.46, 0.12, 0.06, 0.1], [-0.28, 0.07, 0.15, 0.18], [-0.08, 0.05, 0.19, 0.215], [0.12, 0.06, 0.18, 0.2], [0.28, 0.1, 0.13, 0.15], [0.36, 0.22, 0.075, 0.08], [0.335, 0.37, 0.05, 0.05], [0.3, 0.52, 0.042, 0.042], [0.315, 0.66, 0.038, 0.038], [0.385, 0.73, 0.047, 0.038], [0.455, 0.71, 0.03, 0.027], [0.565, 0.665, 0.009, 0.017]];
const REST = SWIM.map((p, i) => (i < 6 ? p : [[0.35, 0.21, 0.075, 0.08], [0.27, 0.35, 0.052, 0.052], [0.12, 0.38, 0.044, 0.044], [0, 0.34, 0.04, 0.04], [-0.09, 0.3, 0.046, 0.038], [-0.16, 0.285, 0.03, 0.027], [-0.25, 0.27, 0.009, 0.017]][i - 6]));
export const SPINE = new Float32Array([FLY, SWIM, REST].flat(2));
export const STRIDE = 17;

const D = Math.PI / 180;

function build(nb, nt, ns, nc, sec, pri, nl) {
  const a = [], b = [], c = [], ix = [];
  const grid = (rows, cols, at) => {
    const o = a.length / 4;
    for (let r = 0; r <= rows; r++)
      for (let q = 0; q <= cols; q++) {
        const [p, x, s] = at(r / rows, q / cols);
        a.push(...p);
        b.push(...x);
        c.push(s);
      }
    for (let r = 0; r < rows; r++)
      for (let q = 0; q < cols; q++) {
        const i = o + r * (cols + 1) + q, j = i + cols + 1;
        ix.push(i, j, i + 1, i + 1, j, j + 1);
      }
  };
  grid(nb, nt, (s, t) => [[0, s, t * TAU, 0], [0, 0, 0, 0], 0]);
  for (const side of [-1, 1]) {
    grid(ns, nc, (u, t) => [[1, u, t * TAU, 0], [0, 0, 0, 0], side]);
    const feather = (u, alpha, L, hw, order) => grid(nl, 2, (l, w) => [[2, u, l, w * 2 - 1], [alpha, L, hw, order], side]);
    for (let f = 0; f < sec; f++) {
      const k = sec > 1 ? f / (sec - 1) : 0;
      feather(0.02 + 0.56 * k, (-7 + 15 * k) * D, 0.235 + 0.02 * Math.sin(k * 3), (0.56 * 0.56) / sec, f * 0.0012);
    }
    for (let f = 0; f < pri; f++) {
      const k = f / (pri - 1);
      feather(0.6 + 0.4 * k, (13 + 62 * k ** 1.15) * D, 0.3 + 0.2 * Math.sin(k * 2.35), (0.45 - 0.13 * k) / pri, 0.016 + f * 0.0016);
    }
    grid(1, 3, (l, w) => [[3, l, w * TAU, 0], [0, 0, 0, 0], side]);
    grid(1, 1, (l, w) => [[4, l, w * 2 - 1, 0], [0, 0, 0, 0], side]);
  }
  return [[0, 4, new Float32Array(a)], [1, 4, new Float32Array(b)], [2, 1, new Float32Array(c)], new Uint16Array(ix)];
}

const INST = [[3, 3], [4, 3], [5, 3], [6, 4], [7, 4]];
export const swans = (gl) =>
  [[30, 14, 14, 10, 14, 10, 5], [10, 6, 5, 4, 5, 6, 2]].map((q) => {
    const [x, y, z, i] = build(...q);
    return mesh(gl, [x, y, z], i, INST);
  });

export const SWAN_VS = `
layout(location=0) in vec4 a0;layout(location=1) in vec4 a1;layout(location=2) in float side;
layout(location=3) in vec3 iP;layout(location=4) in vec3 iF;layout(location=5) in vec3 iU;layout(location=6) in vec4 iA;layout(location=7) in vec4 iB;
uniform vec4 spine[39];uniform float mins;
out vec3 vN;out vec3 vW;out vec4 vC;flat out float vK;flat out vec4 vI;
const float PI=3.14159265;
vec4 cr(int o,float t){int i=clamp(int(floor(t)),0,11);float f=t-float(i);
vec4 a=spine[o+max(i-1,0)],b=spine[o+i],c=spine[o+i+1],d=spine[o+min(i+2,12)];
return b+.5*f*(c-a+f*(2.*a-5.*b+4.*c-d+f*(3.*(b-c)+d-a)));}
vec4 sp(float s,float pose){float t=s*12.;return pose<1.?mix(cr(0,t),cr(13,t),pose):mix(cr(13,t),cr(26,t),pose-1.);}
void main(){
float k=a0.x,phi=iA.x,amp=iA.y,open=iA.z,pose=iA.w;vec3 p,n;vK=k;vI=iB;vC=vec4(0);
if(k<.5){
vec4 c=sp(a0.y,pose),d=sp(min(a0.y+.01,1.),pose)-sp(max(a0.y-.01,0.),pose);vec2 t=normalize(d.xy+1e-6),q=vec2(-t.y,t.x);
float cs=cos(a0.z),sn=sin(a0.z);p=vec3(c.xy+q*c.z*cs,c.w*sn);n=normalize(vec3(q*cs/max(c.z,.004),sn/max(c.w,.004)));vC=vec4(a0.y,a0.z,0,0);
}else if(k<2.5){
float dn=2.*PI*phi,fold=amp*max(0.,-sin(dn));
float ta=mix(.09,.16+.65*cos(dn),amp),de=mix(-.09,-.27+.47*cos(dn-1.07),amp),th=ta+de;
float pa=-.2+.12*fold,ph=.2+.62*fold,tw=amp*.24*sin(dn);
vec3 Sa=vec3(-sin(pa),cos(pa)*sin(ta),cos(pa)*cos(ta)*side),Sh=vec3(-sin(ph),cos(ph)*sin(th),cos(ph)*cos(th)*side);
float u=a0.y,m=smoothstep(.48,.68,u);vec3 S=normalize(mix(Sa,Sh,m));
vec3 N=normalize(cross(vec3(-1,0,0),S)*-side);vec3 B=normalize(vec3(-1,0,0)*cos(tw)+N*sin(tw));B=normalize(B-S*dot(B,S));N=normalize(cross(B,S))*-side;if(dot(N,vec3(0,1,0))<0.&&abs(ta)<1.2)N=-N;
vec3 P=vec3(.2,.07,.075*side)+Sa*.52*min(u,.58)/.58+Sh*.36*max(u-.58,0.)/.42;
float c=mix(.31,.25,smoothstep(0.,.55,u))*(1.-.74*smoothstep(.58,1.,u));
float lx,an;
if(k<1.5){float v=.5-.5*cos(a0.z),up=sin(a0.z)>0.?1.:-1.;float th2=.05*sqrt(v+.002)*(1.-v)*c/.3*2.;
p=P+B*(v*c-.02)+N*(.09*c*sin(PI*v)+up*th2*.6);n=normalize(N*up*(v<.04?.3:1.)-B*.5*(.35-v));vC=vec4(u,v,up,c);lx=.26-.55*u;an=.12+v*1.1;}
else{float al=a1.x*(1.-.3*fold),l=a0.z,w=a0.w,L=a1.y,hw=a1.z;vec3 D=B*cos(al)+S*sin(al),W=normalize(cross(N,D));
float pr=l>.82?sqrt(max(0.,1.-pow((l-.82)/.18,2.))):mix(.75,1.,smoothstep(0.,.3,l));
float hand=smoothstep(.55,.7,u),bend=mix(.03,.10,hand)+amp*mix(.04,.24,hand)*sin(dn);
p=P+B*(.5*c)+D*l*L+W*w*hw*pr+N*(bend*l*l*L+a1.w-.012);n=normalize(N-D*2.*bend*l);vC=vec4(l,w,a1.w,u);lx=.22-.5*u-l*L*.86;an=.55+.5*u*(1.-l)+w*hw*2.4;}
if(open<1.){vec3 q=vec3(lx,.075+.2*cos(an)+.05*smoothstep(-.1,-.6,lx),side*.232*sin(an)*mix(.5,1.,smoothstep(.36,.06,lx))*(1.-.72*smoothstep(-.12,-.66,lx)));float e=open*open*(3.-2.*open);
p=mix(q,p,e);n=normalize(mix(vec3(0.,cos(an),side*sin(an)),n,e));}
}else{
float run=iB.y,rp=2.*PI*(iB.z+.25*(side+1.));
vec3 hip=vec3(-.16,-.07,.07*side),ft=mix(vec3(-.56,-.05,.045*side),vec3(-.1+.24*cos(rp),-.40+.13*max(0.,sin(rp)),.09*side),run);
if(pose>.5){ft=hip;}
vec3 d=normalize(ft-hip+1e-5),x=normalize(cross(d,vec3(0,0,1)));
if(k<3.5){p=mix(hip,ft,a0.y)+(x*cos(a0.z)+vec3(0,0,1)*sin(a0.z))*.011;n=x*cos(a0.z)+vec3(0,0,1)*sin(a0.z);}
else{vec3 t=mix(vec3(-1,0,0),vec3(.94,-.33,0),run);p=ft+t*a0.y*mix(.075,.13,run)*step(pose,.5)+vec3(0,0,1)*a0.z*(.012+.05*a0.y)*step(pose,.5);n=vec3(0,1,0);}
}
vec3 F=normalize(iF),R=normalize(cross(F,iU)),U=cross(R,F);
p.y+=-.045*amp*cos(2.*PI*(phi-.06));
vec3 w=iP+(F*p.x+U*p.y+R*p.z)*clamp(distance(eye*vec3(1.,flip,1.),iP)*mins,1.,2.6);
vN=F*n.x+U*n.y+R*n.z;vW=w;gl_Position=place(w);}`;

export const SWAN_FS = `
in vec3 vN;in vec3 vW;in vec4 vC;flat in float vK;flat in vec4 vI;
void main(){
if(clipped(vW))discard;
vec3 V=normalize(eye-vW),n=normalize(vN);float dist=length(eye-vW);
if(vK>.5&&vK<2.5){if(dot(n,V)<0.)n=-n;}
float t=dot(n,birdLight)*.5+.5;t=t*.82+.14*(n.y*.5+.5);
float thin=vK>1.5&&vK<2.5?1.:0.;
float back=thin*max(0.,-dot(n,light))*max(0.,dot(-V,light)*.5+.5);
float g=grainAt().z-.5;t+=g*.10;
vec3 c=tones(14,t,.40,.63);
c=mix(c,P[3],through*smoothstep(.12,.5,back));
if(vK<.5){float s=vC.x,th=vC.y;
float yel=smoothstep(.868,.874,s-.02*cos(th))*step(-2.,cos(th));
float blk=smoothstep(.915,.921,s+.022*cos(th));
vec3 bill=mix(vec3(1.,.1,0.),vec3(0.),blk);c=mix(c,mix(bill,P[16],.25*(1.-t)),yel*ink[4]);
vec2 e=vec2((s-.842)*12.,abs(sin(th))>.0?acos(clamp(cos(th),-1.,1.))-1.18:9.);float ey=length(e*vec2(1.,.55));c=mix(vec3(0.),c,aa(.085,ey));
}
if(vK>.5&&vK<1.5){float r=fract(vC.y*4.5+.5*step(.5,fract(vC.x*9.)));float w=fwidth(vC.y*4.5);c=mix(c,P[15],.55*(1.-aa(.10,r))*clamp(1.4-w*3.,0.,1.)*step(.2,vC.y));}
if(thin>.5){float w=fwidth(vC.y);float ed=smoothstep(.72-w,.80,vC.y);c=mix(c,P[16],ed*clamp(1.3-w*1.6,0.,1.)*.75);float sh=smoothstep(-w-.05,0.,-abs(vC.y+.15)+.05);c=mix(c,P[15],sh*clamp(1.-w*4.,0.,1.)*.5);c=mix(c,P[15],.35*(1.-smoothstep(.0,.45,vC.x)));}
if(vK>2.5)c=vec3(.1,0.,0.);
if(vK<2.5)c=mix(P[22],c,cover(ink[4]));
float f=mist(vW,dist);c=mix(c,haze(-V),f*.8);
emit(c,mix(1.,.35,f)*birdLine*mix(1.,.6,smoothstep(8.,50.,dist)),n,dist);}`;
