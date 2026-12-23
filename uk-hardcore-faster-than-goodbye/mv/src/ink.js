import * as T from "three";

const v3 = (h) => new T.Color(h).convertLinearToSRGB();
export const col = (h) => { const n = typeof h === "string" ? parseInt(h.slice(1), 16) : h; return new T.Vector3((n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255); };
const u = (value) => ({ value });
export const G = {
  uKey: u(new T.Vector3(0, 1, 0)), uLit: u(col("#ffffff")), uShd: u(col("#777788")),
  uMono: u(0), uM: u([col("#0d0b0a"), col("#4a2a04"), col("#d98200"), col("#ffc53a")]),
  uLamp: u(new T.Vector4(0, 18, 5.6, 1e6)), uLampX: u(3.7), uWin: u(0),
  uFog: u(new T.Vector4(20, 160, 1, 0)), uFogC: u(col("#223344")),
  uHop: u(new T.Vector4(0, 0, 0, 0)), uBeat: u(0), uStep: u(0),
  uSh: u(null), uSM: u(new T.Matrix4()), uShOn: u(1), uShPx: u(1 / 2048),
  uRim: u(new T.Vector4(1, 1, 1, 0)), uInk: u(col("#0b0a0c")), uCam: u(new T.Vector3()), uSea: u([col("#0b3a5a"), col("#1f86a8"), col("#e8fbff")]),
  uPxW: u(0.002),
};

const COMMON = `
uniform vec3 uKey,uLit,uShd,uFogC,uInk,uCam; uniform vec3 uM[4]; uniform vec3 uSea[3]; uniform vec4 uLamp,uFog,uHop,uRim; uniform float uMono,uLampX,uWin,uBeat,uStep,uShOn,uShPx;
uniform highp sampler2D uSh; uniform mat4 uSM;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
`;
const FRAG = `
precision highp float; precision highp int;
layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
in vec3 vP; in vec3 vN; in vec3 vR; in vec4 vC; flat in vec4 vA; in float vZ;
uniform mat4 uVN;
${COMMON}
#ifdef FIG
uniform vec3 uPal[16]; uniform vec4 uKeep; uniform sampler2D uFace; uniform float uTape; uniform vec3 uHi; uniform float uFlat; uniform float uFaceA; uniform vec4 uFigL;
#endif
float shade(vec3 p,vec3 n){
  if(uShOn<.5) return 1.;
  vec4 q=uSM*vec4(p+n*.02,1.); vec3 c=q.xyz*.5+.5;
  if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z>1.) return 1.;
  float s=0.; for(int i=0;i<4;i++){vec2 o=(vec2(float(i&1),float(i>>1))-.5)*uShPx*1.1; vec2 uv=c.xy+o; vec2 g=uv/uShPx-.5; vec2 f=fract(g); vec2 b=(floor(g)+.5)*uShPx;
   float z=c.z-.0011; vec4 h=vec4(texture(uSh,b).r,texture(uSh,b+vec2(uShPx,0)).r,texture(uSh,b+vec2(0,uShPx)).r,texture(uSh,b+uShPx).r); h=step(vec4(z),h); s+=mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
  return smoothstep(.42,.58,s*.25);
}
float light(vec3 p,vec3 n){
  float s=shade(p,n);
  if(uLamp.x<.5){float d=dot(n,uKey); return smoothstep(.0,.035,d)*s;}
  float k0=floor(p.z/uLamp.y+.5), a=0.;
  for(float i=-1.;i<2.;i++){float k=k0+i; float z=k*uLamp.y; float on=step(z,uLamp.w); float sx=mod(k,2.)<.5?1.:-1.; vec3 L=vec3(sx*uLampX,uLamp.z,z)-p; float d=length(L); L/=d; float w=max(0.,dot(n,L)+.12); a+=on*w*pow(max(L.y,.0),.45)*92./(10.+d*d);}
  float l=smoothstep(.27,.3,a)*.5+smoothstep(.78,.82,a)*.5; return l*mix(.0,1.,s);
}
vec3 tone(vec3 b,float l,float keep,vec3 p){
  vec3 day=b*mix(uShd,uLit,l);
  float v=dot(b,vec3(.3,.55,.15)); float s=v*(.17+.83*l);
  vec3 m=s>.6?uM[3]:s>.27?uM[2]:s>.085?uM[1]:uM[0];
  vec3 k=b*mix(vec3(.5,.42,.5),vec3(1.),l);
  return mix(day,mix(m,k,keep),uMono);
}
void main(){
  vec3 n=normalize(vN); vec3 V=normalize(uCam-vP); float px=vZ*fwidth(0.)+0.;
#ifdef HULL
  o0=vec4(uInk,0.); o1=vec4(0.,0.,vA.y,vZ); return;
#else
  if(!gl_FrontFacing) n=-n;
  vec3 b=vC.rgb; float keep=vC.a; float l; float id=vA.y; float line=1.; float w=fwidth(vR.y)+fwidth(vR.x)+fwidth(vR.z);
#ifdef FIG
  int slot=int(vA.x+.5); b=uPal[slot]; keep=slot==3?uKeep.x:slot==5?uKeep.y:slot==8?uKeep.z:uKeep.w;
  if(uFigL.w>.5) l=smoothstep(.0,.035,dot(n,uFigL.xyz)+(slot==1?.32:0.)); else { l=light(vP,n); if(uLamp.x>.5){ l=slot==3||slot==5?step(.4,l)*.75+.1:max(l,step(.1,dot(n,V))*.5); } }
  if(slot==1){ vec2 uv=(vR.xy-vec2(-.112,1.327))/vec2(.224,.224); if(vR.z>.0&&uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.){vec4 f=texture(uFace,vec2(uv.x,uv.y)); float g=smoothstep(.0,.03,vR.z); f*=g*uFaceA; b=mix(b,f.rgb/max(f.a,1e-3),f.a); keep=max(keep,f.a*.0);} }
  if(slot==2){ float r=hash(vec2(id,3.)); float s=dot(n,normalize(uKey*.6+V+vec3(0,.7,0))); float st=step(.955-.03*r+.02*sin(vR.y*300.+vR.x*200.),s); b=mix(b,uHi,st); }
  if(slot==3&&uTape>.5){ float ax=abs(vR.x); vec3 D=vec3(.6,-.8,0.); float g=dot(vec3(ax,vR.y,vR.z)-vec3(.13,1.215,-.012),D); bool arm=ax>.165&&g>.07; float band=arm?max(step(abs(g-.15),.017),step(abs(g-.325),.017)):step(abs(vR.y-1.03),.019);
    if(uTape<1.5){ if(arm){ float q=dot(vec3(ax,vR.y,vR.z)-vec3(.13,1.215,-.012),vec3(-.8,-.6,0.)); } if(band>.5){b=uPal[5];keep=uKeep.y;id+=50.;} else if(!arm&&vR.y>1.049&&vR.y<1.068){b=uPal[4];keep=uKeep.x;} } }
  if(slot==9){ if(vR.y<.008) b=uPal[8]; else if(abs(vR.y-.026)<.0025) b*=.6; }
  if(slot==0&&vR.y>.448&&vR.y<.492&&vR.x>0.&&vR.z>.0&&uTape==1.){ vec2 q=vec2(vR.x-.083,vR.y-.47); if(abs(q.x)<.034&&abs(q.y)<.0125){b=uPal[15]; if(abs(q.x)<.011) b=uPal[15]*.86; id+=70.;} }
#else
  int m=int(vA.x+.5); vec2 q=abs(vN.x)>.7?vR.zy:abs(vN.z)>.7?vR.xy:vR.xz; float near=1.-smoothstep(14.,46.,vZ); float glow=0.;
  if(m==1){ vec2 c=q/vec2(.225,.075); float r=floor(c.y); c.x+=mod(r,2.)*.5; vec2 f=fract(c); float on=step(.56,noise(floor(c)*.17+vA.z*9.)); float e=min(step(.06,f.x)*step(.13,f.y)+.0,1.); float t=hash(floor(c)+vA.y); b*=mix(1.,t>.8?.88:t<.12?1.12:1.,near*on); b*=mix(1.,.74,(1.-e)*on*near); }
  else if(m==2){ float t=noise(q*.7)+.5*noise(q*2.3); b*=t>1.02?1.08:1.; float cr=abs(noise(q*.35+7.)-.5); b*=mix(1.,.72,step(cr,.0025+.0)*near); }
  else if(m==3){ vec2 c=q/vec2(.9,.6); float r=floor(c.x); c.y+=mod(r,2.)*.5; vec2 f=fract(c); float e=step(.022,f.x)*step(.03,f.y); float t=hash(floor(c)); b*=t>.78?.93:t<.15?1.05:1.; b*=mix(1.,.72,(1.-e)*near); }
  else if(m==5){ vec2 c=vec2(vR.z,length(vR.xy-vec2(0.,0.)))/vec2(.32,.24); c.x+=mod(floor(c.y),2.)*.5; vec2 f=fract(c); float t=hash(floor(c)+vA.y); float e=step(.05,f.x)*step(.09,f.y); b*=t>.82?.9:t<.12?1.1:1.; b*=mix(1.,.74,(1.-e)*near); }
  else if(m==6){ float r=vA.z; float on=step(r,uWin); float d=fract((q.x+q.y)*.55+r*3.); vec3 gl=b*(d<.22||(d>.3&&d<.36)?1.7:1.); b=mix(gl,vec3(1.,.86,.45),on); glow=on; }
  else if(m==7){ float f=fract(q.x/.16); float t=hash(vec2(floor(q.x/.16),vA.y)); b*=t>.75?.9:t<.2?1.08:1.; b*=mix(1.,.6,(1.-step(.07,f))*near); }
  else if(m==8){ vec2 c=vP.xz; float t=uBeat*.12; float a=noise(c*vec2(.09,.35)+vec2(t,t*.6))+.5*noise(c*vec2(.3,1.1)-vec2(t*1.3,0.)); float sh=noise(vec2(c.y*.12,3.)); b=a>1.02?uSea[2]:a>.72?uSea[1]:uSea[0]; float sp=noise(c*vec2(.7,3.2)+t*2.); vec3 R=reflect(-V,vec3(0,1,0)); float g=max(0.,dot(normalize(R.xz),normalize(uKey.xz+1e-5))); if(g>.985-.05*sp&&sp>.45) b=mix(b,uSea[2],1.); o0=vec4(mix(b,uFogC,smoothstep(uFog.x*2.,uFog.y*2.4,vZ)*uFog.z),0.); o1=vec4(0.,1.,id,vZ); return; }
  else if(m==9){ float t=noise(q*vec2(.6,2.2)+2.*noise(q*.5)); b*=t>.68?.94:t<.3?1.04:1.; }
  else if(m==10){ float f=fract(q.x/.3); b=f<.5?b:mix(b,vec3(1.,.98,.92),.92); }
  else if(m==11){ float t=noise(q*3.); b*=t>.6?.86:1.; }
  else if(m==12){ float k=floor(vR.z/uLamp.y+.5); float on=uLamp.x*step(k*uLamp.y,uLamp.w); b=mix(b,vec3(1.,.93,.62),on); glow=on; }
  else if(m==14){ glow=1.; }
  else if(m==17){ vec3 r=normalize(vR); if(r.z>0.){ vec2 e=vec2((abs(r.x)-.27)/.085,(r.y-.3)/.2); float R=length(r.xy-vec2(0.,.12)); float a=atan(r.x,-(r.y-.12)); if(dot(e,e)<1.||(abs(R-.56)<.045&&abs(a)<1.05)||(length(vec2(abs(r.x)-.5,r.y+.17))<.085)) b=vec3(.05,.04,.06); } }
  else if(m==15){ float g=step(.5,fract((q.x+q.y)*1.2)); b=mix(b,vec3(.07),g); }
  else if(m==16){ vec2 c=floor(q/.5); b=mod(c.x+c.y,2.)<.5?b:b*.82; }
  l=m==17?step(.12,dot(n,normalize(V+vec3(.25,.8,0.)))):light(vP,n);
#ifdef TYPE
  l=max(l,vA.z>.5?.0:1.);
#endif
  if(glow>.5){ o0=vec4(b,1.); o1=vec4(normalize(mat3(uVN)*n).xy,id,vZ); return; }
#endif
  vec3 c=tone(b,l,keep,vP);
#ifdef FIG
  if(uMono<.5) c=b*mix(mix(uShd,vec3(.66,.6,.74),.45),mix(uLit,vec3(1.),.5),l);
#endif
#ifndef FIG
  if(int(vA.x+.5)==17) c=b*mix(vec3(1.,.62,.2),vec3(1.),l);
#endif
#ifdef TYPE
  if(vA.z<=.5&&keep>.5) c=mix(c,b,mix(.88,1.,uMono));
#endif
#ifdef FIG
  float r=1.-max(0.,dot(n,V)); if(slot!=1) c=mix(c,uRim.rgb,uRim.a*step(slot==3?.8:.66,r)*step(.0,dot(n,normalize(vec3(-uKey.x,.35,-uKey.z)))+.25)); c=mix(c,vec3(.09,.075,.1),step(.5,uFlat));
#endif
  float f=smoothstep(uFog.x,uFog.y,vZ)*uFog.z; f=mix(f,floor(f*5.+.5)/5.,.75); c=mix(c,uFogC,f);
  o0=vec4(c,line); vec3 vn=normalize(mat3(uVN)*n);
#ifdef FIG
  if(uFlat>.5) vn=vec3(0.,0.,1.); if(uFlat>.9){ id=99.; line=.5; o0.a=.5; }
#endif
 o1=vec4(vn.xy,id,vZ);
#endif
}`;
const TOWN_V = `
precision highp float;
in vec4 aMat; in vec4 aCol; in vec3 aPiv;
#ifdef TYPE
in vec2 aOn; uniform float uNow; uniform vec4 uRise;
#endif
out vec3 vP,vN,vR; out vec4 vC; flat out vec4 vA; out float vZ;
uniform vec4 uHop; uniform float uBeat;
uniform mat4 uVPx;
vec3 bend(vec3 p){
  float r=aMat.z/255.; float odd=step(.5,fract(r*7.3+.01)); float h=mix(uHop.x,uHop.y,odd); vec3 d=p-aPiv; if(aPiv.y>-50.){
    d.y*=1.+h*.16; d.xz*=1.-h*.05; d.y+=max(0.,h)*.35*(.6+r); float s=uHop.z*(r-.5)*2.; d.x+=s*d.y*.12;
    float f=uHop.w; if(f>0.){ float k=max(0.,f*(1.4)-r*.9); float a=k*(r-.5)*5.; float c=cos(a),q=sin(a); d.yz=mat2(c,q,-q,c)*d.yz; float b2=k*(fract(r*13.)-.5)*3.; c=cos(b2);q=sin(b2); d.xz=mat2(c,q,-q,c)*d.xz; d.y+=k*k*30.; d.x+=sign(aPiv.x)*k*8.; }
    p=aPiv+d; }
  return p; }
void main(){
  vec3 p=position; vC=aCol; vA=vec4(aMat.x,aMat.y,aMat.z/255.,aMat.w); vR=p; vN=normal;
#ifdef TYPE
  float t=uNow-aOn.x; float q=clamp(t/uRise.y,0.,1.); float j=q-1.; float e=1.+j*j*(2.2*j+1.2); e=t<0.?0.:e; vec3 d=p-aPiv; vA.z=aMat.z;
  if(uRise.x<.5){ d.y*=e; d.xz*=min(1.,q*3.+step(1.,q)); } else if(uRise.x<1.5){ d*=e; } else if(uRise.x<2.5){ float a=(1.-e)*1.6; float c=cos(a),s=sin(a); d.yz=mat2(c,s,-s,c)*d.yz; d*=step(0.,t); } else { d.y+=(1.-q)*(1.-q)*uRise.z; d*=step(0.,t); }
  float g=uNow-aOn.y; if(uRise.w>0.&&g>0.){ d.y-=g*g*uRise.w; d.x+=(fract(aOn.x*.37)-.5)*g*.2; }
  p=aPiv+d;
#else
  p=bend(p);
#endif
  vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vec4 mv=viewMatrix*w; vZ=-mv.z; gl_Position=projectionMatrix*mv;
}`;
const FIG_V = `
precision highp float;
in vec4 aP; in vec4 aN; in vec4 aB; in vec4 aW; uniform mat4 uB[27]; uniform float uPxW; uniform float uHull;
out vec3 vP,vN,vR; out vec4 vC; flat out vec4 vA; out float vZ;
void main(){
  vec3 r=aP.xyz/16000.; int slot=int(aP.w+.5); vec3 n=normalize(aN.xyz); vR=r; vC=vec4(1.); vA=vec4(aP.w,aN.w+100.,0.,0.);
  if(slot==1&&r.z>-.02){ vec3 q=(r-vec3(0.,1.45,-.02))/vec3(.108,.14,.12); n=normalize(mix(n,normalize(q),.88)); }
  ivec4 b=ivec4(aB+.5); vec4 w=aW/255.; mat4 M=uB[b.x]*w.x+uB[b.y]*w.y+uB[b.z]*w.z+uB[b.w]*w.w;
  vec4 p=M*vec4(r,1.); vec3 N=normalize(mat3(M)*n);
#ifdef HULL
  vec4 m=viewMatrix*p; float d=-m.z; float k=slot==1?.6:slot==10?.35:1.; p.xyz+=N*clamp(d*uPxW,.0012,.02)*k*uHull;
#endif
  vP=p.xyz; vN=N; vec4 mv=viewMatrix*p; vZ=-mv.z; gl_Position=projectionMatrix*mv;
#ifdef HULL
  vec4 h=mv; h.z-=clamp(d*uPxW,.0012,.02)*1.6; vec4 c2=projectionMatrix*h; gl_Position.z=c2.z/c2.w*gl_Position.w;
#endif
}`;
const DEPTH_F = `precision highp float; out vec4 o; void main(){ o=vec4(gl_FragCoord.z,0.,0.,1.); }`;

const mk = (vs, fs, uniforms, defines, extra = {}) => new T.ShaderMaterial({ glslVersion: T.GLSL3, vertexShader: vs, fragmentShader: fs, uniforms: { ...G, uVN: VN, ...uniforms }, defines, ...extra });
export const VN = u(new T.Matrix4());
export const townMat = mk(TOWN_V, FRAG, {}, {}, { side: T.DoubleSide });
export const townDepth = mk(TOWN_V, DEPTH_F, {}, {}, { side: T.DoubleSide });
export function typeMats(uniforms) { return [mk(TOWN_V, FRAG, uniforms, { TYPE: 1 }, { side: T.DoubleSide }), mk(TOWN_V, DEPTH_F, uniforms, { TYPE: 1 }, { side: T.DoubleSide })]; }
export function figMats(uniforms) {
  return { main: mk(FIG_V, FRAG, uniforms, { FIG: 1 }, { side: T.DoubleSide }), hull: mk(FIG_V, FRAG, uniforms, { FIG: 1, HULL: 1 }, { side: T.BackSide }), depth: mk(FIG_V, DEPTH_F, uniforms, { FIG: 1 }, { side: T.DoubleSide }) };
}

export const SKY = {
  uA: u(col("#0b1026")), uB: u(col("#16305a")), uC: u(col("#2f6f8f")), uSun: u(new T.Vector4(0, 0.1, 1, 0)), uSunC: u(col("#fff2c0")), uCl: u(col("#ffffff")), uCd: u(col("#88aacc")), uCov: u(0), uStar: u(0), uRay: u(new T.Vector4(0, 0, 0, 0)), uR1: u(col("#ffdc00")), uR2: u(col("#ff3d7f")), uInv: u(new T.Matrix4()), uSkyT: u(0), uHoriz: u(0),
};
const skyMat = new T.ShaderMaterial({
  glslVersion: T.GLSL3, depthTest: false, depthWrite: false, uniforms: { ...SKY, uCam: G.uCam },
  vertexShader: `out vec2 q; void main(){ q=position.xy; gl_Position=vec4(position.xy,1.,1.); }`,
  fragmentShader: `precision highp float; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1; in vec2 q;
uniform vec3 uA,uB,uC,uSunC,uCl,uCd,uCam,uR1,uR2; uniform vec4 uSun,uRay; uniform float uCov,uStar,uSkyT,uHoriz; uniform mat4 uInv;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*noise(p);p=p*2.03+7.1;a*=.5;}return s;}
float puff(vec2 p){ float d=0.; for(int k=0;k<2;k++){ vec2 g=floor(p),f=fract(p); for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){vec2 o=vec2(float(i),float(j)); vec2 c=g+o; float h=hash(c+float(k)*17.); vec2 r=o+vec2(hash(c+3.),hash(c+9.))-f; float R=.35+.5*h; d=max(d,1.-dot(r,r)/(R*R)); } p=p*1.9+4.; } return d; }
void main(){
  vec4 a=uInv*vec4(q,-1.,1.),b=uInv*vec4(q,1.,1.); vec3 d=normalize(b.xyz/b.w-a.xyz/a.w); float y=d.y-uHoriz;
  float g=clamp(y*1.7,0.,1.); float az=atan(d.x,d.z); float e=pow(g,.62); float st=9.; float eb=(floor(e*st+.5+.12*sin(az*5.+uSkyT*.05)))/st; e=mix(e,eb,.55);
  vec3 c=e<.45?mix(uC,uB,e/.45):mix(uB,uA,(e-.45)/.55);
  if(uStar>0.){ vec2 s=vec2(az*34.,d.y*60.); vec2 i=floor(s); vec2 f=fract(s)-.5; float h=hash(i); vec2 o=vec2(hash(i+5.),hash(i+11.))-.5; f-=o*.6; float r=.05+.09*fract(h*31.); float w=step(abs(f.x)+abs(f.y),r); if(h>.86&&y>.02) c=mix(c,vec3(1.,.96,.85),w*uStar); }
  if(uRay.x>0.){ vec3 s=normalize(uSun.xyz); vec3 r=normalize(cross(vec3(0,1,0),s)); vec3 up=cross(s,r); vec2 v=vec2(dot(d,r),dot(d,up))/max(.001,dot(d,s)+1.2); float an=atan(v.y,v.x)+uRay.y; float k=step(.5,fract(an/6.2831853*uRay.z)); vec3 rc=mix(uR1,uR2,k); c=mix(c,rc,uRay.x); }
  float sd=acos(clamp(dot(d,normalize(uSun.xyz)),-1.,1.)); if(uSun.w>0.){ c=mix(c,mix(c,uSunC,.35),step(sd,uSun.w*2.6)); c=mix(c,mix(c,uSunC,.5),step(sd,uSun.w*1.7)); c=mix(c,uSunC,step(sd,uSun.w)); }
  if(uCov>0.&&y>-.02){ float h=max(y,.0)+.09; vec2 p=d.xz/(max(y,0.)+.2)*1.15+vec2(uSkyT*.02,3.); vec2 w=vec2(fbm(p*1.3),fbm(p*1.3+9.)); float m=fbm(p*.55+3.); float th=1.-uCov; float k=puff(p*1.05+w*.35)*.75+m*.6; float m2=puff((p+vec2(.06,.16))*1.05+w*.35)*.75+m*.6; if(k>th+.42) c=(m2>th+.52)?uCl:uCd; }
  o0=vec4(c,1.); o1=vec4(0.,0.,0.,2000.);
}`,
});

const FS_V = `out vec2 vq; void main(){ vq=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`;
export const POST = { tC: u(null), tG: u(null), uRes: u(new T.Vector2()), uW: u(1.4), uInk: G.uInk, uFar: u(new T.Vector2(45, 150)), uFogC: G.uFogC, uEdge: u(1) };
const postMat = new T.ShaderMaterial({
  glslVersion: T.GLSL3, depthTest: false, depthWrite: false, uniforms: POST, vertexShader: FS_V,
  fragmentShader: `precision highp float; in vec2 vq; out vec4 o; uniform sampler2D tC,tG; uniform vec2 uRes,uFar; uniform float uW,uEdge; uniform vec3 uInk,uFogC;
void main(){ vec4 c=texture(tC,vq); vec4 g=texture(tG,vq); float e=0.; float zm=g.w; vec2 p=uW/uRes; bool fl=abs(c.a-.5)<.1;
  for(int i=0;i<8;i++){ float a=float(i)*.7853982; vec2 d=vec2(cos(a),sin(a)); vec4 h=texture(tG,vq+d*p); if(abs(texture(tC,vq+d*p).a-.5)<.1) fl=true; float z=min(g.w,h.w); float dz=abs(g.w-h.w)/z; float n=dot(g.xy-h.xy,g.xy-h.xy);
    float t=step(.5,abs(g.z-h.z))*.95+step(.075,dz)+step(.34,n); e=max(e,min(1.,t)*(i<4||true?1.:.7)); zm=min(zm,h.w); }
  float f=1.-smoothstep(uFar.x,uFar.y,zm); if(fl) e=0.; vec3 ink=mix(uFogC*.72,uInk,f); o=vec4(mix(c.rgb,ink,e*uEdge*(.35+.65*f)),1.); }`,
});
export const FINAL = { tA: u(null), tB: u(null), uRes: u(new T.Vector2()), uMode: u(new T.Vector4()), uFade: u(new T.Vector4(0, 0, 0, 0)), uLines: u(new T.Vector4(0, 0, 0, 0)), uLineC: u(col("#ffffff")), uInvert: u(0), uTick: u(0), uInvA: u(col("#ffdc00")), uInvB: u(col("#0b0a0c")), uAsp: u(1.78), uDiv: u(col("#ffdc00")) };
const finalMat = new T.ShaderMaterial({
  glslVersion: T.GLSL3, depthTest: false, depthWrite: false, uniforms: FINAL, vertexShader: FS_V,
  fragmentShader: `precision highp float; in vec2 vq; out vec4 o; uniform sampler2D tA,tB; uniform vec2 uRes; uniform vec4 uMode,uFade,uLines; uniform vec3 uLineC,uInvA,uInvB,uDiv; uniform float uInvert,uTick,uAsp;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
vec3 fx(sampler2D t,vec2 u){ vec2 p=1./uRes; vec3 m=texture(t,u).rgb; float M=lum(m),n=lum(texture(t,u+vec2(-1,-1)*p).rgb),e=lum(texture(t,u+vec2(1,-1)*p).rgb),s=lum(texture(t,u+vec2(-1,1)*p).rgb),w=lum(texture(t,u+vec2(1,1)*p).rgb);
 float mn=min(M,min(min(n,e),min(s,w))),mx=max(M,max(max(n,e),max(s,w))); if(mx-mn<max(.04,mx*.1)) return m; vec2 d=vec2(-((n+e)-(s+w)),(n+s)-(e+w)); float r=max((n+e+s+w)*.03125,.0078); float i=1./(min(abs(d.x),abs(d.y))+r); d=clamp(d*i,-8.,8.)*p;
 vec3 a=.5*(texture(t,u+d*(1./3.-.5)).rgb+texture(t,u+d*(2./3.-.5)).rgb); vec3 b=a*.5+.25*(texture(t,u-d*.5).rgb+texture(t,u+d*.5).rgb); float l=lum(b); return (l<mn||l>mx)?a:b; }
void main(){ vec3 c; vec2 q=(vq-.5)*vec2(uAsp,1.);
  if(uMode.x<.5) c=fx(tA,vq); else { float d; if(uMode.x<1.5) d=q.x+q.y*uMode.z-uMode.y; else if(uMode.x<2.5) d=q.y+q.x*uMode.z-uMode.y; else d=length(q-uMode.zw)-uMode.y; c=d<0.?fx(tA,vq):fx(tB,vq); float w=uMode.x>2.5?.012:.007; if(abs(d)<w) c=uDiv; if(abs(abs(d)-w)<.0022) c=vec3(.04); }
  if(uLines.x>0.){ if(uLines.w<.5){ vec2 r=q-vec2(uLines.y,uLines.z); float a=atan(r.y,r.x); float n=110.; float k=floor(a/6.2831853*n+.5); float h=hash(vec2(k,floor(uTick))); float h2=hash(vec2(k+9.,floor(uTick))); float da=abs(a/6.2831853*n-k); float R=length(r); float st=mix(.95,.42,uLines.x)+h2*.55; float w=clamp((R-st)*.55,0.,.42)*step(.52,h); c=mix(c,uLineC,step(da,w)*step(.001,w)); }
   else { float y=q.y+uLines.y*q.x; float k=floor(y*70.); float h=hash(vec2(k,floor(uTick*1.))); float x=fract(q.x*.35+h*7.+uTick*(.37+h)); float f=abs(fract(y*70.)-.5); float w=step(1.-.33*uLines.x,h)*step(x,.35+.4*h); c=mix(c,uLineC,w*step(f,.12+.3*sin(min(1.,x/(.35+.4*h))*3.14)*.8)); } }
  if(uInvert>.5){ float l=lum(c); c=l>.42?uInvB:uInvA; }
  c=mix(c,uFade.rgb,uFade.a); o=vec4(c,1.); }`,
});

export class Ink {
  constructor(canvas) {
    const r = (this.r = new T.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "high-performance", preserveDrawingBuffer: true }));
    r.autoClear = false; r.outputColorSpace = T.LinearSRGBColorSpace; r.info.autoReset = false;
    this.quad = new T.Mesh(new T.PlaneGeometry(2, 2), skyMat); this.quad.frustumCulled = false; this.qs = new T.Scene(); this.qs.add(this.quad); this.qc = new T.Camera();
    this.sh = new T.WebGLRenderTarget(2048, 2048, { type: T.FloatType, format: T.RedFormat, minFilter: T.NearestFilter, magFilter: T.NearestFilter });
    if (!r.extensions.has("EXT_color_buffer_float")) this.sh = new T.WebGLRenderTarget(2048, 2048, { type: T.HalfFloatType, minFilter: T.NearestFilter, magFilter: T.NearestFilter });
    G.uSh.value = this.sh.texture;
    this.sc = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
    this.views = [];
  }
  size(w, h, off) {
    if (!off && this.w === w && this.h === h) return;
    this.w = off ? 0 : w; this.h = h; if (!off) { this.r.setPixelRatio(1); this.r.setSize(w, h, false); }
    for (const v of [this.g, this.a, this.b]) v && v.dispose();
    this.g = new T.WebGLRenderTarget(w, h, { count: 2, minFilter: T.NearestFilter, magFilter: T.NearestFilter, type: T.HalfFloatType });
    this.g.textures[0].type = T.UnsignedByteType; this.g.textures[0].minFilter = this.g.textures[0].magFilter = T.LinearFilter;
    const o = { depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter };
    this.a = new T.WebGLRenderTarget(w, h, o); this.b = new T.WebGLRenderTarget(w, h, o);
    POST.uRes.value.set(w, h); FINAL.uRes.value.set(w, h); FINAL.uAsp.value = w / h;
  }
  pass(mat, target) { this.quad.material = mat; this.r.setRenderTarget(target); this.r.render(this.qs, this.qc); }
  shadow(scene, focus, span, dir) {
    const c = this.sc, d = dir.clone().normalize();
    c.left = -span; c.right = span; c.top = span; c.bottom = -span; c.near = 1; c.far = 120;
    c.up.set(0, 1, 0); if (Math.abs(d.y) > 0.98) c.up.set(0, 0, 1);
    c.position.copy(focus).addScaledVector(d, 60); c.lookAt(focus); c.updateProjectionMatrix(); c.updateMatrixWorld();
    G.uSM.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse);
    const swap = [];
    scene.traverseVisible((m) => { if (!m.isMesh) return; const u = m.userData; if (u.depth) { swap.push([m, m.material]); m.material = u.depth; } else { swap.push([m, m.material]); m.visible = false; } });
    G.uShOn.value = 0; this.r.setRenderTarget(this.sh); this.r.setClearColor(0xffffff, 1); this.r.clear(); this.r.render(scene, c);
    for (const [m, k] of swap) { m.material = k; m.visible = true; }
    G.uShOn.value = 1;
  }
  view(scene, cam, target, opt) {
    cam.updateMatrixWorld(); G.uCam.value.setFromMatrixPosition(cam.matrixWorld); VN.value.copy(cam.matrixWorldInverse);
    SKY.uInv.value.multiplyMatrices(cam.matrixWorld, cam.projectionMatrixInverse);
    G.uPxW.value = (Math.tan((cam.fov * Math.PI) / 360) * 2 / this.h) * Math.max(1.6, this.h / 1080 * 3.1) * (opt.weight || 1);
    if (opt.shadow !== 0) this.shadow(scene, opt.focus, opt.span || 14, G.uKey.value); else G.uShOn.value = 0;
    this.r.setRenderTarget(this.g); this.r.setClearColor(0, 1); this.r.clear(); this.pass(skyMat, this.g); this.r.render(scene, cam);
    POST.tC.value = this.g.textures[0]; POST.tG.value = this.g.textures[1]; POST.uW.value = Math.max(0.75, this.h / 1080 * 1.35) * (opt.line || 1);
    this.pass(postMat, target);
  }
  final() { FINAL.tA.value = this.a.texture; FINAL.tB.value = this.b.texture; this.pass(finalMat, null); }
}
