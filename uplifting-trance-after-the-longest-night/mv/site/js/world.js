import { program, bind, set, texture, target, depthTo, multisampled, quadVS, full, mesh, buffer } from "./gl.js";
import { maps, fan, TILE } from "./land.js";
import { swans, SPINE, STRIDE, SWAN_VS, SWAN_FS } from "./swan.js";
import { lookAt, perspective, mmul, rnd, TAU, clamp } from "./math.js";

const FAR = 60000, NORING = new Float32Array(160);
const VERT = `
uniform mat4 vp;uniform vec3 eye;uniform float flip;uniform float time;
const float SCALE=1.;
vec4 place(vec3 w){w.y*=flip;vec4 q=vp*vec4(w,1.);q.z=(2.*log2(max(q.w+1.,1e-6))/${Math.log2(FAR + 1).toFixed(6)}-1.)*q.w;return q;}
`;
const FRAG = `
uniform vec3 P[26];uniform vec3 eye;uniform vec3 light;uniform vec3 birdLight;uniform float ink[8];uniform vec4 fog;uniform float flip;uniform float time;
uniform sampler2D grain;uniform vec2 px;uniform vec4 seed;uniform vec4 glow;uniform float through;uniform float birdLine;
layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
float aa(float e,float x){float w=fwidth(x)*.75+1e-5;return smoothstep(e-w,e+w,x);}
vec4 grainAt(){return texture(grain,gl_FragCoord.xy*px*vec2(1.6,.9)+seed.xy);}
float cover(float a){if(a>=1.)return 1.;if(a<=0.)return 0.;float b=texture(grain,gl_FragCoord.xy*px*vec2(2.1,1.2)+seed.zw).z;return smoothstep(0.,.3,a*1.3-b*.98)*mix(.55,1.,a);}
vec3 tones(int i,float t,float a,float b){return mix(mix(P[i+2],P[i+1],aa(a,t)),P[i],aa(b,t));}
vec3 heaven(vec3 r){float e=r.y;vec3 c=mix(P[2],P[1],smoothstep(-.03,.2,e));c=mix(c,P[0],smoothstep(.13,.72,e));
float d=dot(r,glow.xyz);float g=exp(-(1.-d)*7.)*exp(-max(e,0.)*5.)+.6*exp(-(1.-d)*40.);c=mix(c,P[3],clamp(g*glow.w,0.,1.));return mix(c,P[0],smoothstep(-.10,-.75,e)*.85);}
vec3 haze(vec3 r){return mix(P[17],heaven(normalize(vec3(r.x,.015,r.z))),fog.w);}
float mist(vec3 w,float d){float a=1.-exp(-d*fog.x);float h=exp(-max(w.y-fog.z,0.)/fog.y);return clamp(a*(.32+.95*h),0.,1.)*ink[7];}
bool clipped(vec3 w){return flip<0.&&w.y<.0;}
void emit(vec3 c,float l,vec3 n,float d){o0=vec4(c,l);o1=vec4(n,log2(max(d,.05)));}
`;

const SKY_FS = `in vec2 uv;uniform mat4 cam;uniform vec4 disc;uniform vec4 discP;uniform vec4 bands;
void main(){vec2 q=uv*2.-1.;vec3 r=normalize(cam[2].xyz+cam[0].xyz*q.x*cam[0].w+cam[1].xyz*q.y*cam[1].w);r.y*=flip;
vec3 c=heaven(r);
float az=atan(r.x,r.z);
if(bands.x>0.){float n=texture(grain,vec2(az*.32+bands.y*.01,r.y*1.9+bands.z)).z*.62+texture(grain,vec2(az*1.1+bands.y*.02,r.y*7.+bands.z)).z*.38;
float m=aa(.545,n+.09*bands.x-abs(r.y-.16)*.28)*bands.x*smoothstep(.0,.05,r.y);c=mix(c,mix(P[12],heaven(r),.45),m*.75);
float m2=aa(.60,n+.09*bands.x-abs(r.y-.16)*.28)*bands.x*smoothstep(.0,.05,r.y);c=mix(c,mix(P[11],P[12],.55),m2*.6);}
c=mix(P[22],c,cover(ink[0])*step(.001,ink[0]));
vec3 dd=disc.xyz*vec3(1.,flip,1.);float df=dot(dd,cam[2].xyz);vec2 dq=vec2(dot(dd,cam[0].xyz),dot(dd,cam[1].xyz))/max(df,.02);vec2 de=q*vec2(cam[0].w,cam[1].w)-dq;float dr=tan(disc.w);
float a=df>.02?length(de)/dr*disc.w:9.;
float halo=(1.-smoothstep(disc.w,disc.w*3.4,a))*discP.y;c=mix(c,mix(c,P[19],.5),halo*ink[6]);
float in1=1.-aa(disc.w,a);vec3 dc=mix(P[19],P[3],discP.z*smoothstep(-1.,1.,-dot(de,normalize(vec2(cam[0].y,cam[1].y)*flip+1e-5))/dr));
c=mix(c,dc,in1*discP.x*cover(ink[6]));
emit(c,.0,vec3(0.,0.,0.),40000.);o1.w=in1*discP.x>.5?15.4:15.3;}`;

const LAND_VS = `layout(location=0) in vec2 a;uniform vec4 sweep;uniform sampler2D land;out vec3 vW;out float vL;
void main(){float d=(exp(a.y*7.9)-1.)*sweep.z;float t=sweep.x+a.x*sweep.y;vec2 q=eye.xz+vec2(sin(t),cos(t))*d;
float l=max(0.,log2(max(d*7.9/420.,d*sweep.y*2./560.)/8.));vL=l;
float h=textureLod(land,q/${TILE}.,l).x;vW=vec3(q.x,h,q.y);gl_Position=place(vW);}`;
const LAND_FS = `in vec3 vW;in float vL;uniform sampler2D land;uniform vec4 woods;
float streak(vec3 w,vec3 n,float d){float s=log2(max(d,30.)*.0016);float f=fract(s);float b=exp2(floor(s));vec2 a=mix(vec2(w.x,w.y),vec2(w.z,w.y),step(abs(n.z),abs(n.x)));
float p=texture(grain,a*vec2(.012,.0016)/b).z,q=texture(grain,a*vec2(.012,.0016)/(b*2.)).z;return mix(p,q,f);}
void main(){if(clipped(vW))discard;if(vW.y<-1.5&&flip>0.)discard;
vec3 r=vW-eye;float d=length(r);vec4 h=texture(land,vW.xz/${TILE}.);vec3 n=normalize(vec3(-h.y,1.,-h.z));
float k=streak(vW,n,d)-.5;float f=mist(vW,d);
float t=dot(n,light)*.5+.5;t+=k*.42*smoothstep(1.,.8,n.y)+(n.y-.8)*.12;
vec3 c=tones(4,t,.43,.60);
float rk=aa(.5,smoothstep(.72,.5,n.y+k*.45)*smoothstep(80.,500.,vW.y));c=mix(c,mix(P[7],P[6],step(.58,t)*.5),rk*.85);
float tr=texture(grain,vW.xz*.0011).z*.6+texture(grain,vW.xz*.006).z*.4;
float up=smoothstep(woods.x,woods.x*.25,vW.y)*smoothstep(1.,7.,vW.y)*smoothstep(.55,.72,n.y);
float wd=aa(.5,tr*.75+up*.34-.02+k*.12)*step(.02,up)*woods.y;
float kl=0.;if(ink[1]<1.){float w1=fwidth(t)+1e-5;kl=max(1.-smoothstep(w1*.5,w1*1.4,abs(t-.43)),.8*(1.-smoothstep(w1*.4,w1*1.2,abs(t-.60))));kl*=1.-smoothstep(.05,.22,w1);float w2=fwidth(tr);kl=max(kl,(1.-smoothstep(.5,1.5,abs(tr*.75+up*.34-.02+k*.12-.5)/max(w2,1e-4)))*step(.02,up)*woods.y)*(1.-ink[1])*smoothstep(.3,.55,h.w*0.+texture(grain,vW.xz*.0031).z+.12);}
c=mix(c,mix(P[8],P[6],.28*step(.55,t)),wd*cover(ink[3]));
float shade=1.-c.r;c=mix(P[22],c,cover(ink[1]));c=mix(c,P[18],kl*.85);
c=mix(c,haze(normalize(r)),f);
emit(c,.62*(1.-f)*(1.-.5*wd),n,d);}`;

const CLOUD_VS = `layout(location=0) in vec2 a;uniform vec4 sweep;uniform sampler2D cloud;uniform vec4 sea;uniform vec4 hole;out vec3 vW;out vec3 vU;
void main(){float d=(exp(a.y*7.9)-1.)*sweep.z;float t=sweep.x+a.x*sweep.y;vec2 q=eye.xz+vec2(sin(t),cos(t))*d;
float s=max(d*7.9/420.,d*sweep.y*2./560.);vec2 w=vec2(time*4.,time*2.);
float l1=max(0.,log2(s/7.)),l2=max(0.,log2(s/22.));
float h=textureLod(cloud,(q+w)/5200.,l1).x*.62+textureLod(cloud,(q-w*.6)/23000.+.37,l2).x*.62;
float o=0.;if(hole.w>0.){float dd=length(q-hole.xy)/hole.z;o=hole.w*(1.-smoothstep(.55,1.05,dd+.35*(textureLod(cloud,q/9000.,l1).x-.4)));}
vU=vec3(h,o,s);vW=vec3(q.x,sea.x+sea.y*(h-.35)-o*sea.y*1.8,q.y);gl_Position=place(vW);}`;
const CLOUD_FS = `in vec3 vW;in vec3 vU;uniform sampler2D cloud;uniform vec4 sea;uniform float seaTone;
void main(){if(clipped(vW))discard;if(vU.y>.93)discard;vec3 r=vW-eye;float d=length(r);vec2 q=vW.xz,w=vec2(time*4.,time*2.);
vec4 a=texture(cloud,(q+w)/5200.),b=texture(cloud,(q-w*.6)/23000.+.37);
vec2 g=(a.yz/5200.*.62+b.yz/23000.*.62)*sea.y;vec3 n=normalize(vec3(-g.x,1.,-g.y));
float k=texture(grain,q*.0007).z-.5;
float cr=a.w*.72+b.w*.28;float near=smoothstep(2600.,300.,d);cr+=(texture(cloud,(q+w)/1900.).w-.45)*.22*near;
float t=(dot(n,light)*.5+.5)*.42+cr*.66+k*.10-light.y*.13-seaTone;
vec3 c=mix(P[13],P[12],smoothstep(.40,.50,t));c=mix(c,mix(P[11],P[12],.42),aa(.60,t));c=mix(c,P[11],aa(.69,t));
c=mix(P[22],c,cover(ink[5]));float f=clamp(1.-exp(-d*sea.z),0.,1.);c=mix(c,haze(normalize(r)),f);
emit(c,.55*(1.-f)*sea.w,n,d);}`;

const WATER_VS = `layout(location=0) in vec2 a;uniform vec4 sweep;out vec3 vW;
void main(){float d=(exp(a.y*7.9)-1.)*sweep.z;float t=sweep.x+a.x*sweep.y;vec2 q=eye.xz+vec2(sin(t),cos(t))*d;vW=vec3(q.x,0.,q.y);gl_Position=place(vW);}`;
const WATER_FS = `in vec3 vW;uniform sampler2D mirror;uniform vec4 rings[40];uniform float nring;uniform vec4 wave;uniform vec4 disc;uniform sampler2D land;
void main(){vec3 r=vW-eye;float d=length(r);r/=d;vec2 q=vW.xz;
if(texture(land,q/${TILE}.).x>1.5)discard;
float nz=texture(grain,q*vec2(.021,.024)*wave.x+vec2(time*.012,time*.007)).z*.6+texture(grain,q*vec2(.07,.083)*wave.x-vec2(time*.02,time*.011)).z*.4;
float far=texture(grain,q*vec2(.0016,.0021)+vec2(time*.0016,0.)).z;nz=mix(nz,far,smoothstep(60.,700.,d));
float rg=0.,gl=0.;vec2 push=vec2(0);
for(int i=0;i<40;i++){if(float(i)>=nring)break;vec4 g=rings[i];vec2 e=q-g.xy;float l=length(e),R=g.z*1.9+.12;float th=.02+.007*g.z+d*.0021;float a=g.w*exp(-g.z*.62);
if(abs(l-R)<1.4){float q1=abs(l-R)/th,q2=abs(l-R*.66)/(th*.7);float wq=fwidth(l)/th;float cut=.25+.75*smoothstep(.0,.35,a);float b=1.-smoothstep(cut-wq,cut+wq,q1)+(1.-smoothstep(cut*.8-wq,cut*.8+wq,q2))*step(.18,a);rg=max(rg,b*smoothstep(.03,.12,a)*mix(.22,1.,smoothstep(.05,.8,a))*smoothstep(.5,2.4,d));push+=e/max(l,.01)*exp(-q1*q1)*a;}}
vec2 u=gl_FragCoord.xy*px;u.y+=(nz-.5)*wave.y*(.35+.65*exp(-d*.006))+push.y*.012;u.x+=push.x*.012;
vec3 m=texture(mirror,clamp(u,.002,.998)).rgb;
float fr=clamp(.34+.66*pow(1.-max(-r.y,0.),2.4),0.,1.);
vec3 c=mix(P[9],m,fr*wave.z);
float lens=aa(.60,nz+.05*(1.-fr));c=mix(c,mix(P[9],c,.55),lens*.55);
vec3 rf=reflect(r,vec3(0,1,0));vec2 dz=normalize(disc.xz+1e-5),rz=normalize(rf.xz);
float path=smoothstep(.985,1.,dot(dz,rz))*wave.w;float go=max(-3.2,log2(d*.011)),gf=fract(go);vec2 gq=q*.05*wave.x/exp2(floor(go)),gm=vec2(time*.05,time*.03);
float gz=mix(texture(grain,gq+gm).z,texture(grain,gq*.5+gm+.37).z,smoothstep(.2,.8,gf));float gt=aa(.655-.115*path*smoothstep(3.,30.,d),gz);c=mix(c,P[10],gt*path*ink[6]);
c=mix(c,P[10],clamp(rg,0.,1.)*.95);
c=mix(P[22],c,cover(ink[2]));c=mix(c,P[10],clamp(rg*(1.-ink[2])*.0,0.,1.));if(ink[2]<1.)c=mix(c,P[18],clamp(rg,0.,1.)*(1.-ink[2])*.8);
float f=mist(vW,d);c=mix(c,haze(r),f);
emit(c,.5*(1.-f),vec3(0,1,0),d);}`;

const TREE_VS = `layout(location=0) in vec4 a;layout(location=1) in vec3 nn;layout(location=3) in vec4 iT;out vec3 vW;out vec3 vN;out vec2 vC;
void main(){float s=iT.w,c=cos(iT.x*3.1+iT.z),n=sin(iT.x*3.1+iT.z);vec3 q=vec3(a.x*c-a.z*n,a.y,a.x*n+a.z*c);vW=iT.xyz+q*vec3(s*.42,s,s*.42);vN=normalize(vec3(nn.x*c-nn.z*n,nn.y,nn.x*n+nn.z*c));vC=vec2(a.w,fract(iT.x*7.7+iT.z*3.3));gl_Position=place(vW);}`;
const TREE_FS = `in vec3 vW;in vec3 vN;in vec2 vC;
void main(){if(clipped(vW))discard;vec3 r=vW-eye;float d=length(r);vec3 n=normalize(vN);float t=dot(n,light)*.5+.5;float g=grainAt().z-.5;
vec3 c=mix(P[8],mix(P[8],P[6],.55),aa(.62,t+g*.2));float sn=aa(.5,vC.x+g*.35+(vC.y-.5)*.25-smoothstep(300.,1500.,d)*.4);vec3 s=mix(P[6],P[5],aa(.45,t));s=mix(s,P[4],aa(.66,t));c=mix(c,s,sn);
c=mix(P[22],c,cover(ink[3]));float f=mist(vW,d);c=mix(c,haze(normalize(r)),f);emit(c,.8*(1.-f),n,d);}`;

const SNOW_VS = `layout(location=0) in vec2 a;layout(location=3) in vec4 iS;uniform vec4 snow;uniform vec3 camR;uniform vec3 camU;uniform vec3 wind;out vec2 vQ;out float vA;
void main(){vec3 b=vec3(snow.y);vec3 w=iS.xyz*b+wind;w+=vec3(sin(time*1.3+iS.x*40.),0.,cos(time*1.1+iS.z*50.))*.25*snow.y*.02;vec3 r=mod(w-eye+b*.5,b)-b*.5;float s=(.55+iS.w*iS.w*1.5)*snow.z;
vec3 q=eye+r+(camR*a.x+camU*a.y)*s;vQ=a;float d=length(r);vA=step(iS.w*.999,snow.x)*smoothstep(snow.y*.5,snow.y*.36,d)*smoothstep(.4,1.4,d);gl_Position=place(q);if(vA<=0.)gl_Position=vec4(2,2,2,1);}`;
const SNOW_FS = `in vec2 vQ;in float vA;uniform float dim;void main(){float e=length(vQ);float w=fwidth(e);float r=vA*(dim>0.?.35+.65*dim:0.);if(r<.05)discard;float a=1.-smoothstep(r-w*1.5,r,e);o0=vec4(vec3(1.),a);o1=vec4(0);}`;

const BEHIND = `uniform mat4 cam;uniform vec4 disc;uniform vec4 discP;float open(vec3 v){vec3 a=normalize(v),b=disc.xyz*vec3(1.,flip,1.);float fa=dot(a,cam[2].xyz),fb=dot(b,cam[2].xyz);if(fb<.02||fa<.02||discP.x<.5)return 1.;vec2 p=vec2(dot(a,cam[0].xyz),dot(a,cam[1].xyz))/fa-vec2(dot(b,cam[0].xyz),dot(b,cam[1].xyz))/fb;float e=length(p)/tan(disc.w);return smoothstep(.985,1.015,e);}`;
const STAR_VS = `layout(location=0) in vec2 a;layout(location=3) in vec4 iS;layout(location=4) in vec2 iT;uniform vec3 camR;uniform vec3 camU;out vec2 vQ;out float vA;out float vK;out vec3 vD;
void main(){vec3 q=eye+iS.xyz*20000.+(camR*a.x+camU*a.y)*iS.w*20000.;vQ=a;vA=iT.x;vK=iT.y;vD=iS.xyz*vec3(1.,flip,1.);vec3 w=q;w.y=eye.y+(q.y-eye.y);if(flip<0.){w=eye*vec3(1.,-1.,1.)+iS.xyz*20000.+(camR*vec3(1,-1,1)*a.x+camU*vec3(1,-1,1)*a.y)*iS.w*20000.;}gl_Position=place(w);}`;
const STAR_FS = `in vec2 vQ;in float vA;in float vK;in vec3 vD;${BEHIND}void main(){float e=length(vQ);float w=fwidth(e);float s=vK>.5?pow(sqrt(abs(vQ.x))+sqrt(abs(vQ.y)),2.)*.98:e;float a=(1.-smoothstep(1.-w*1.5,1.,s))*vA*open(vD);o0=vec4(1.,.55,0.,a);o1=vec4(0);}`;

const SPARK_VS = `layout(location=0) in vec2 a;layout(location=3) in vec4 iS;layout(location=4) in vec4 iT;uniform vec3 camR;uniform vec3 camU;out vec2 vQ;out float vA;out float vK;
void main(){vec3 v=normalize(iS.xyz-eye);float L=length(iT.xyz);vec3 x=L>1e-4?iT.xyz/L:camR;vec3 y=normalize(cross(v,x)+camU*1e-4);float s=abs(iS.w);vec3 q=iS.xyz+x*a.x*(L>1e-4?L:s)+y*a.y*s;vQ=a;vK=L>1e-4?1.:0.;vA=iT.w*smoothstep(s*mix(12.,24.,vK),s*mix(30.,70.,vK),length(iS.xyz-eye));gl_Position=place(q);}`;
const SPARK_FS = `in vec2 vQ;in float vA;in float vK;uniform vec4 sparkC;void main(){float s=vK>.5?abs(vQ.y)/max(1e-3,pow(1.-vQ.x*vQ.x,1.4)):length(vQ);float w=fwidth(s);float r=vK>.5?1.:sqrt(vA);float a=(1.-smoothstep(r-min(w*1.5,.9),r,s))*(vK>.5?vA:1.);if(a<.004||r<.05)discard;o0=vec4(mix(vec3(1.,.4,0.),P[int(sparkC.x)],sparkC.y),a);o1=vec4(0);}`;

const VEIL_VS = `layout(location=0) in vec4 a;layout(location=1) in vec4 b;out vec4 vA;out vec4 vB;out vec3 vD;void main(){vA=a;vB=b;vD=a.xyz*vec3(1.,flip,1.);vec3 w=eye+a.xyz;if(flip<0.)w=eye*vec3(1.,-1.,1.)+a.xyz;gl_Position=place(w);}`;
const VEIL_FS = `in vec4 vA;in vec4 vB;in vec3 vD;uniform vec4 veil;${BEHIND}
void main(){float v=vA.w,x=vB.x;float n=texture(grain,vec2(x*.9+time*.004,.21+v*.02)).z*.5+texture(grain,vec2(x*3.3-time*.007,.63+v*.03)).z*.5;
float foot=smoothstep(0.,.05+.05*n,v);float body=pow(max(0.,1.-v),1.35+n*1.2);
float rays=smoothstep(.28,.72,n+.25*(1.-v));float a=foot*body*mix(.45,1.,rays)*vB.y;
vec3 c=mix(P[20],P[21],smoothstep(.1,.75,v+(n-.5)*.4));float rim=smoothstep(.02,.05,v)*(1.-smoothstep(.07,.17,v));c=mix(c,vec3(0.,0.,1.),rim*.8*vB.z);
o0=vec4(c,clamp(a*veil.x*1.35+rim*vB.z*.5*vB.y,0.,1.)*open(vD));o1=vec4(0);}`;

const POST_FS = `in vec2 uv;out vec4 o;uniform sampler2D col;uniform sampler2D nd;uniform sampler2D grain;uniform sampler2D title;uniform sampler2D cells;
uniform vec3 P[26];uniform vec2 res;uniform vec4 reg;uniform vec4 seed;uniform vec4 sheet;uniform vec4 ichi;uniform vec4 spat;uniform vec4 keyl;uniform vec3 desk;uniform vec4 neg;uniform vec4 fall;uniform vec4 seam;uniform vec4 glint;
float h1(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float unit(){return res.x<res.y?res.x/760.:res.y/1080.;}
float sweep(vec2 u){vec2 a=(u-.5)*vec2(res.x/res.y,1.);float d=dot(a,vec2(.84,.54))-glint.x;return exp(-d*d*4.2);}
vec3 ramp3(vec3 a,vec3 b,vec3 c,float v){return mix(mix(a,b,smoothstep(0.,.55,v)),c,smoothstep(.55,1.05,v));}
vec3 gold(float v){return ramp3(vec3(.20,.095,.02),vec3(.80,.53,.17),vec3(1.,.875,.50),v);}
vec3 silver(float v){return ramp3(vec3(.13,.15,.18),vec3(.60,.65,.69),vec3(.96,.98,.97),v);}
vec3 lacquer(vec3 c,vec2 u,float b){float g=texture(grain,u*vec2(res.x/res.y,1.)*.7).z;return c*(.72+.62*b)+vec3(.046,.042,.040)*b*(.75+.5*g)*(.5+u.y*.7);}
vec3 makie(vec3 m,vec2 u,float rel,vec3 lac,float shine){
float k=unit(),b=sweep(u);vec2 p=u*res/k;m=clamp(m,0.,1.);
float eg=min(m.r,min(m.g,m.b));m-=eg;float d=clamp(m.r+m.g,0.,1.),sv=m.g/(m.r+m.g+1e-4);
float s=max(1.55,1./k);vec2 id=floor(p/s);float h=h1(id*.73+1.7),h2=h1(id*.91+17.3);
float dd=pow(d,1.22);float fine=smoothstep(h-.07,h+.07,dd*1.14-.07)*step(.004,d);
vec2 q=p/5.6,i2=floor(q),f=fract(q)-.5,j=vec2(h1(i2+3.1),h1(i2+5.7))-.5;float r=.15+.30*h1(i2+7.9),h3=h1(i2+11.3);
float fl=(1.-smoothstep(r-.14,r,length((f-j*.45)*vec2(1.,1.+.5*h3))))*step(h1(i2+19.7),d*1.25)*(1.-smoothstep(.3,.62,d));
float cov=clamp(max(mix(dd*.95,fine,.80-.42*d),fl*.95),0.,1.);
float tw=.5+.5*sin(glint.y*1.7+h3*40.);
float v=.50+.12*d+.30*b+(h2-.45)*.56*(1.-.5*d)+.24*rel+fl*(tw*.6-.12)+shine;
vec3 c=lacquer(lac,u,b);
c=mix(c,mix(gold(v),silver(v),sv),cov);
vec4 e=texture(cells,p/1080.*1.15);float ph=e.r*.62+dot(u-.5,vec2(.9,1.7))+glint.y*.035+b*.25;
vec3 ir=vec3(.36,.62,.64)+vec3(.36,.30,.34)*cos(6.2832*(ph+vec3(.02,.36,.60)));ir=mix(ir,vec3(.86,.93,.90),.16+.22*b)*(.66+.5*e.b);
float cs=smoothstep(e.a-.10,e.a+.10,m.b*1.25-.10)*smoothstep(.0,.12,e.g);c=mix(c,ir,cs*.97);
vec4 y=texture(cells,p/1080.*2.6+.37);float ct=.14+.34*y.a,ce=smoothstep(ct-.06,ct+.06,eg);
vec3 ec=mix(vec3(.47,.50,.52),vec3(.97,.93,.84),smoothstep(.45,.96,eg))*(.85+.12*y.b+.14*rel+.10*b)*mix(1.,.72+.28*smoothstep(.0,.16,y.g),.8);
return mix(c,ec,ce);}
float key(vec2 u,vec2 e){vec4 c=texture(nd,u);vec4 a=texture(nd,u+vec2(e.x,0)),b=texture(nd,u-vec2(e.x,0)),d=texture(nd,u+vec2(0,e.y)),f=texture(nd,u-vec2(0,e.y));
float z=max(abs(a.w+b.w-2.*c.w),abs(d.w+f.w-2.*c.w));float n=max(length(a.xyz-b.xyz),length(d.xyz-f.xyz));
return max(smoothstep(.028,.10,z),smoothstep(.55,1.15,n)*.8);}
vec3 picture(vec2 u,vec3 lac){
vec2 q=1./res;float k=unit();
vec4 g=texture(grain,u*res/k*vec2(.00085,.00085)+.3);
vec4 c=texture(col,u+reg.xy*q*k*.35);
vec2 e=q*k*(.8+.7*g.z)*keyl.y;float w=max(c.a,max(texture(col,u+vec2(e.x,0)).a,texture(col,u-vec2(0,e.y)).a));
float ln=key(u,e)*w*keyl.x*smoothstep(.10,.34,g.z+.18);
vec3 im=c.rgb;vec4 N=texture(nd,u);
float up=smoothstep(ichi.x,1.02,u.y+(g.z-.5)*.05);float dsc=smoothstep(15.33,15.38,N.w);im*=1.-up*up*ichi.y*(1.-dsc);
float dn=smoothstep(ichi.z,-.02,u.y+(g.z-.5)*.05);im*=1.-dn*dn*ichi.w;
float sun=dsc*step(.01,P[25].r);
if(neg.x>0.){float m=clamp(ln*neg.w+neg.y*smoothstep(.42,.78,dot(im,vec3(.33))),0.,1.);im=mix(im,vec3(m),neg.x);ln*=1.-neg.x;}
if(spat.x>0.){float s=0.;for(int i=0;i<3;i++){float n=float(5+i*9);vec2 p=u*vec2(res.x/res.y,1.)*n+float(i)*7.3+spat.y;vec2 id=floor(p);vec2 f=fract(p)-.5;vec2 j=vec2(h1(id),h1(id+9.1))-.5;float r=pow(h1(id+3.7),5.)*.23*min(spat.x,1.);float dd=length(f-j*.5);s=max(s,1.-smoothstep(r-.02*n/14.,r,dd));}im=mix(im,vec3(1.,.4,0.),s*step(.02,spat.x));}
im=mix(im,fall.rgb,fall.w);ln*=1.-fall.w;sun*=1.-fall.w;
float rel=dot(N.xyz,normalize(vec3(.35,.8,.45)))*min(1.,dot(N.xyz,N.xyz)*2.);
float b=sweep(u);vec3 r=makie(im,u,rel*.5,lac,dsc*(.16+.10*b));
r=mix(r,P[25]*(.82+.5*b)+vec3(.05)*b,sun);
float dl=clamp(max(im.r+im.g,im.b),0.,1.);
vec3 lc=mix(mix(gold(.62+.35*b+.2*(g.x-.5)),silver(.62+.35*b),clamp(P[18].g-P[18].r*.5,0.,1.)),lac*.55,smoothstep(.34,.62,dl));
return mix(r,lc,ln);}
float slab(vec2 p,vec2 h,float r){vec2 q=abs(p)-h+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
void main(){vec2 u=uv;float s=sheet.x;vec3 c,lac=P[24];float b=sweep(u);
if(s<=.0005){c=picture(u,lac);}
else{vec2 ih=vec2(mix(.5,sheet.y,s),mix(.5,sheet.z,s)),ic=vec2(.5,.5+sheet.w*s);
vec2 ph=vec2(mix(.56,min(.5,sheet.y+(.5-sheet.z)*.62*res.y/res.x),s),mix(.56,.47,s));float fr=max(1.,res.y/760.);
float di=slab((u-ic)*res,ih*res,0.),dp=slab((u-.5)*res,ph*res,14.*fr);
vec2 z=(u-.5)/ph;float t=texture(title,z*.5+.5).a;float gr=texture(grain,u*vec2(res.x/res.y,1.)*2.3).z;
vec3 blk=vec3(.022,.019,.019);vec3 m=lacquer(blk,u,b);
m=mix(m,gold(.56+.4*b+.5*(h1(floor(gl_FragCoord.xy))-.5)),t);
float edge=smoothstep(-3.6*fr,-.4*fr,dp);m=mix(m,gold(.34+.55*b+.3*u.y),edge*.9);
float sh=1.-smoothstep(-8.*fr,30.*fr,slab((u-.5-vec2(.003,-.012))*res,ph*res,14.*fr));
vec3 dk=desk*(.62+.75*b+.16*(gr-.5))+vec3(.07,.05,.04)*b*b;dk*=1.-.72*sh;
c=mix(m,picture(clamp((u-ic)/ih*.5+.5,0.,1.),lac),clamp(.5-di,0.,1.));
c=mix(c,gold(.60+.4*b),(1.-smoothstep(fr*.6,fr*1.3,abs(di+fr)))*.95*smoothstep(0.,.2,s));
c=mix(dk,c,clamp(.5-dp,0.,1.));}
if(seam.w>0.){float sx=(uv.x-.5)/max(seam.y,1e-3);float sy=abs(uv.y-seam.x)*res.y/max(1.,seam.z*res.y*max(0.,1.-sx*sx));c=mix(c,vec3(1.,.36,.16),(1.-smoothstep(.7,1.2,sy))*step(abs(sx),1.)*seam.w);}
c+=(h1(gl_FragCoord.xy*.37+2.)-.5)*.010;o=vec4(c,1.);}`;

function treeMesh() {
  const a = [], b = [], ix = [], tiers = 5, sides = 7;
  for (let t = 0; t < tiers; t++) {
    const y0 = 0.1 + t * 0.17, y1 = y0 + 0.34, r = 0.5 * (1 - t / (tiers + 0.6)) ** 0.85;
    for (let s = 0; s < sides; s++) {
      const o = a.length / 4, w = [0, 0.5, 1].map((k) => ((s + k) / sides) * TAU + t * 0.6), jag = 0.74;
      const p = [[Math.sin(w[0]) * r * jag, y0 + 0.055, Math.cos(w[0]) * r * jag], [Math.sin(w[1]) * r, y0, Math.cos(w[1]) * r], [Math.sin(w[2]) * r * jag, y0 + 0.055, Math.cos(w[2]) * r * jag], [0, Math.min(1, y1), 0]];
      p.forEach((q, i) => {
        a.push(...q, i === 3 ? 1 : i === 1 ? 0.12 : 0.3);
        b.push(Math.sin(w[Math.min(i, 2)]) * 0.8, 0.6, Math.cos(w[Math.min(i, 2)]) * 0.8);
      });
      ix.push(o, o + 1, o + 3, o + 1, o + 2, o + 3);
    }
  }
  return [[[0, 4, new Float32Array(a)], [1, 3, new Float32Array(b)]], new Uint16Array(ix)];
}

export async function world(gl, assets) {
  const progs = {};
  const add = (k, v, f) => (progs[k] = program(gl, v === quadVS ? quadVS : VERT + v, k === "post" ? f : FRAG + f, k));
  add("sky", quadVS, SKY_FS);
  add("land", LAND_VS, LAND_FS);
  add("cloud", CLOUD_VS, CLOUD_FS);
  add("water", WATER_VS, WATER_FS);
  add("tree", TREE_VS, TREE_FS);
  add("swan", SWAN_VS, SWAN_FS);
  add("snow", SNOW_VS, SNOW_FS);
  add("star", STAR_VS, STAR_FS);
  add("veil", VEIL_VS, VEIL_FS);
  add("spark", SPARK_VS, SPARK_FS);
  add("post", quadVS, POST_FS);
  const map = await maps(gl, assets.land);
  for (const k in progs) progs[k].finish();
  const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
  if (aniso) for (const t of [map.land, map.cloud, map.grain]) {
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
  }
  const q0 = assets.detail || 1, planes = [q0, q0 * 0.6].map((q) => fan(gl, Math.round(560 * q), Math.round(420 * q))), pond = fan(gl, 48, 90), birds = swans(gl);
  const quad = [[0, 2, new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1])]], qi = new Uint16Array([0, 1, 2, 0, 2, 3]);
  const flakes = mesh(gl, quad, qi, [[3, 4]]), stars = mesh(gl, quad, qi, [[3, 4], [4, 2]]), sparks = mesh(gl, quad, qi, [[3, 4], [4, 4]]);
  const NS = 7000;
  flakes.fill(new Float32Array(NS * 4).map((_, i) => rnd(i, 5)));
  const tree = mesh(gl, ...treeMesh(), [[3, 4]]);
  const veilA = buffer(gl, new Float32Array(8), gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW), veilV = gl.createVertexArray();
  gl.bindVertexArray(veilV);
  gl.bindBuffer(gl.ARRAY_BUFFER, veilA);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 32, 0);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 16);
  gl.bindVertexArray(null);

  let trees = 0, groveKey = "";
  const grove = (key, cx, cz, r, count) => {
    if (key === groveKey) return;
    groveKey = key;
    const d = [];
    for (let i = 0; i < count * 6 && d.length < count * 4; i++) {
      const a = rnd(i, 71) * TAU, q = Math.sqrt(rnd(i, 72)) * r, x = cx + Math.sin(a) * q, z = cz + Math.cos(a) * q, y = map.ground(x, z);
      if (y < 2.2 || y > 420 || Math.abs(map.ground(x + 8, z) - y) > 9 || Math.abs(map.ground(x, z + 8) - y) > 9) continue;
      const clump = Math.sin(x * 0.011 + Math.sin(z * 0.017) * 2) * Math.sin(z * 0.013 + 1.7) + rnd(i, 74) * 0.8;
      if (clump < 0.25) continue;
      d.push(x, y - 1, z, 14 + rnd(i, 73) ** 2 * 26);
    }
    trees = d.length / 4;
    tree.fill(new Float32Array(d));
  };

  let W = 0, H = 0, ms = null, res = null, mir = null, colT, ndT, mirT, titleT = null;
  const free = () => {
    if (!ms) return;
    for (const f of [ms, res, mir]) {
      gl.deleteFramebuffer(f.f);
      if (f.d) gl.deleteRenderbuffer(f.d);
      (f.rb || []).forEach((r) => gl.deleteRenderbuffer(r));
    }
    [colT, ndT, mirT, mir.n].forEach((t) => gl.deleteTexture(t));
  };
  const size = (w, h, samples = 4) => {
    if (w === W && h === H) return;
    free();
    W = w;
    H = h;
    ms = multisampled(gl, w, h, Math.min(samples, gl.getParameter(gl.MAX_SAMPLES)));
    colT = texture(gl, w, h, "rgba8");
    ndT = texture(gl, w, h, "rgba16f");
    res = target(gl, [colT, ndT], w, h);
    const mw = Math.max(2, w >> 1), mh = Math.max(2, h >> 1);
    mirT = texture(gl, mw, mh, "rgba8");
    const nT = texture(gl, mw, mh, "rgba16f", { filter: gl.NEAREST });
    mir = depthTo(gl, target(gl, [mirT, nT], mw, mh));
    mir.n = nT;
  };
  const reset = () => ((W = 0), (H = 0));
  const caption = (canvas) => {
    if (titleT) gl.deleteTexture(titleT);
    titleT = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, titleT);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  };

  const near = new Float32Array(STRIDE * 64), many = new Float32Array(STRIDE * 1600);
  function draw(S, out) {
    const asp = out.w / out.h, V = lookAt(S.eye, S.target, S.up || [0, 1, 0], S.roll || 0);
    const fov = asp < 1 ? 2 * Math.atan(Math.tan(S.fov / 2) * Math.min(1.5, 0.62 + 0.38 / asp)) : S.fov;
    const pr = perspective(fov, asp, 0.1, FAR), vp = mmul(pr, V.m), ty = Math.tan(fov / 2), tx = ty * asp;
    const pitch = Math.asin(clamp(V.f[1], -1, 1)), yaw = Math.atan2(V.f[0], V.f[2]);
    const half = Math.min(Math.PI, Math.atan(Math.hypot(tx, ty)) * 1.12 / Math.max(0.12, Math.cos(Math.min(1.45, Math.abs(pitch) + Math.atan(ty) * 0.75))) + 0.06);
    const steep = Math.abs(pitch) + Math.atan(ty) > 1.25;
    const cam = new Float32Array([...V.r, tx, ...V.u, ty, ...V.f, 0, 0, 0, 0, 1]);
    let nn = 0, nm = 0;
    for (const b of S.birds) {
      const d = Math.hypot(b[0] - S.eye[0], b[1] - S.eye[1], b[2] - S.eye[2]);
      if (d < 46 / ty * 0.6 && nn < 64) near.set(b, STRIDE * nn++);
      else if (nm < 1600) many.set(b, STRIDE * nm++);
    }
    if (nn) birds[0].fill(near.subarray(0, nn * STRIDE));
    if (nm) birds[1].fill(many.subarray(0, nm * STRIDE));
    if (S.stars && S.stars.length) stars.fill(new Float32Array(S.stars));
    if (S.sparks && S.sparks.length) sparks.fill(new Float32Array(S.sparks));
    if (S.veil) {
      gl.bindBuffer(gl.ARRAY_BUFFER, veilA);
      gl.bufferData(gl.ARRAY_BUFFER, S.veil.data, gl.DYNAMIC_DRAW);
    }
    if (S.grove) grove(...S.grove);
    const common = {
      vp, eye: S.eye, time: S.time, P: S.pal, light: S.light, birdLight: S.birdLight || S.light, ink: S.ink, fog: S.fog, seed: S.seed, glow: S.glow, through: S.through || 0, birdLine: S.birdLine ?? 1,
      cam, disc: S.disc, discP: S.discP, bands: S.bands || [0, 0, 0, 0], sweep: [yaw, steep ? Math.PI : half, S.nearRing || 12, 0], woods: S.woods || [420, 1, 0, 0],
      sea: S.sea || [0, 0, 0, 0], seaTone: S.seaTone || 0, mins: (8 * 2 * ty) / 1080 / 2.4, hole: S.hole || [0, 0, 1, 0], spine: SPINE, camR: V.r, camU: V.u, snow: S.snow || [0, 1, 1, 0], wind: S.wind || [0, 0, 0], dim: S.snowDim ?? 1,
      veil: S.veil ? S.veil.p : [0, 0, 0, 0], wave: S.wave || [1, 0.05, 1, 1], rings: S.ringData || NORING, nring: S.nring || 0, sparkC: S.sparkC || [22, 0, 0, 0],
    };
    const tex = { grain: map.grain, land: map.land, cloud: map.cloud };
    const pass = (flip, w, h) => {
      gl.viewport(0, 0, w, h);
      gl.disable(gl.BLEND);
      gl.disable(gl.CULL_FACE);
      gl.enable(gl.DEPTH_TEST);
      gl.depthMask(true);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      const v = { ...common, flip, px: [1 / w, 1 / h] };
      gl.depthMask(false);
      gl.disable(gl.DEPTH_TEST);
      bind(gl, progs.sky, v, tex);
      full(gl);
      gl.enable(gl.DEPTH_TEST);
      const soft = () => {
        gl.depthMask(false);
        gl.enable(gl.BLEND);
        gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE);
      };
      if (S.stars && S.stars.length) {
        soft();
        bind(gl, progs.star, v, tex);
        stars.draw(S.stars.length / 6);
      }
      if (S.veil) {
        soft();
        bind(gl, progs.veil, v, tex);
        gl.bindVertexArray(veilV);
        for (const [a, n] of S.veil.runs) gl.drawArrays(gl.TRIANGLE_STRIP, a, n);
      }
      gl.disable(gl.BLEND);
      gl.depthMask(true);
      if (S.landOn !== false) {
        bind(gl, progs.land, v, tex);
        planes[flip < 0 || self.lite ? 1 : 0].draw();
        if (S.grove && trees) {
          bind(gl, progs.tree, v, tex);
          tree.draw(trees);
        }
      }
      if (S.sea && S.sea[1] > 0) {
        bind(gl, progs.cloud, v, tex);
        planes[flip < 0 || self.lite ? 1 : 0].draw();
      }
      if (nn + nm) {
        bind(gl, progs.swan, v, tex);
        if (nn) birds[0].draw(nn);
        if (nm) birds[1].draw(nm);
      }
      if (flip > 0 && S.lake) {
        bind(gl, progs.water, v, { ...tex, mirror: mirT });
        pond.draw();
      }
      if (flip > 0 && S.sparks && S.sparks.length) {
        soft();
        bind(gl, progs.spark, v, tex);
        sparks.draw(S.sparks.length / 8);
        gl.disable(gl.BLEND);
        gl.depthMask(true);
      }
      if (flip > 0 && S.snow && S.snow[0] > 0) {
        soft();
        bind(gl, progs.snow, v, tex);
        flakes.draw(NS);
        gl.disable(gl.BLEND);
        gl.depthMask(true);
      }
    };
    if (S.lake) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, mir.f);
      pass(-1, mir.w, mir.h);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, ms.f);
    pass(1, W, H);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, ms.f);
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, res.f);
    for (const i of [0, 1]) {
      gl.readBuffer(gl.COLOR_ATTACHMENT0 + i);
      gl.drawBuffers(i ? [gl.NONE, gl.COLOR_ATTACHMENT1] : [gl.COLOR_ATTACHMENT0, gl.NONE]);
      gl.blitFramebuffer(0, 0, W, H, 0, 0, W, H, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    }
    gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, out.w, out.h);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    bind(gl, progs.post, { P: S.pal, res: [out.w, out.h], reg: S.reg || [0, 0, 0, 0], seed: S.seed, sheet: S.sheet || [0, 0.36, 0.36, 0], ichi: S.ichi || [0.7, 0, 0.2, 0], spat: S.spat || [0, 0, 0, 0], keyl: S.key ? [S.key[0], S.key[1], 0, 0] : [0.8, 1, 0, 0], glint: [Math.sin(S.time * 0.19 + 0.6) * 0.75, S.time, 0, 0], desk: S.desk || [0.34, 0.05, 0.03], neg: S.neg || [0, 0, 0, 0], fall: S.fall || [0, 0, 0, 0], seam: S.seam || [0, 0, 0, 0] }, { col: colT, nd: ndT, grain: map.grain, cells: map.cells, title: titleT });
    full(gl);
  }
  const self = { size, reset, draw, caption, ground: map.ground, lite: false };
  return self;
}
