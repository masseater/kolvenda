import { MAP } from "./core.js";
const HEAD = `#version 300 es
precision highp float;precision highp int;precision highp sampler2D;
`;
const SKY = `
uniform vec3 uSkyA,uSkyB,uBody,uB;uniform vec4 uSky;uniform float uMoon,uPx;
vec3 sky(vec3 d){
float a=acos(clamp(dot(d,uB),-1.,1.));
vec3 s1=normalize(cross(uB,vec3(0.,0.,1.))),s2=cross(s1,uB);
float x=dot(d,s1),y=dot(d,s2),th=atan(y,x);
vec3 c=uBody;
if(uMoon>0.){vec2 q=vec2(x,y)/uSky.x;float m=0.;
m=max(m,1.-smoothstep(.21,.23,length(q-vec2(-.32,.28))));m=max(m,1.-smoothstep(.13,.15,length(q-vec2(.26,.44))));m=max(m,1.-smoothstep(.27,.29,length(q-vec2(.24,-.22))));m=max(m,1.-smoothstep(.09,.11,length(q-vec2(-.42,-.3))));
c=mix(c,mix(uSkyA,uSkyB,.16),m*.55*uMoon);}
float R=uSky.x;
for(int i=0;i<9;i++){if(R>2.1)break;float f=float(i);
float w=R*(1.+(.035+.012*f)*sin(th*(2.+mod(f,3.))+f*1.9+uSky.w)+.018*sin(th*7.-f*2.3)+uSky.z*.05*(1.+f*.5));
float e=a-w,sw=R*.16+.02;
c*=1.-.30*smoothstep(-sw,0.,e)*step(e,0.);
vec3 k=mix(uSkyA,uSkyB,pow(min(1.,(f+.35)/7.6),.8));
k=mix(k,vec3(1.),.22*(1.-smoothstep(uPx*1.,uPx*2.6,e)));
c=mix(c,k,smoothstep(-uPx*.7,uPx*.7,e));
R*=uSky.y;R+=.03;}
return c;}
vec3 haze(vec3 d){float a=acos(clamp(dot(d,uB),-1.,1.)),f=log(max(a/(uSky.x+.05),.8))/log(uSky.y+.09);return mix(uSkyA,uSkyB,pow(clamp((f+.35)/7.6,0.,1.),.8));}
`;
const VQ = HEAD + `layout(location=0) in vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}`;
const FT = HEAD + SKY + `
in vec2 v;out vec4 o;
uniform sampler2D uH,uF,uN,uP;
uniform vec3 uEye,uR,uU,uFw,uInk[28],uL,uLit,uShade,uWat,uLens,uMag;
uniform vec2 uTan;uniform mat4 uVP;
uniform float uDz,uLev,uRelief,uFogD,uPhase,uWaveP,uMirror,uPrint,uEdge,uDens,uTrackA,uTrackW,uGlint,uTime,uFoam,uFine,uFold;uniform vec2 uFoldC;
uniform vec2 uTrack;uniform vec4 uRip[12],uBoat;uniform float uWake;uniform vec4 uLamp[2];uniform vec3 uLampC;
const vec2 WH=vec2(${MAP.W.toFixed(1)},${MAP.H.toFixed(1)});
float H(vec2 p){p.x=max(p.x,.03);return textureLod(uH,p/WH,0.).r;}
float HC(vec2 p){if(uFine<.5)return H(p);p.x=max(p.x,.03);vec2 S=vec2(${MAP.nx}.,${MAP.ny}.),u=p/WH*S-.5,i=floor(u),f=u-i;
vec2 w0=(1.-f)*(1.-f)*(1.-f)/6.,w1=(4.-6.*f*f+3.*f*f*f)/6.,w3=f*f*f/6.,w2=1.-w0-w1-w3,g0=w0+w1,g1=w2+w3,a=(i-.5+w1/g0)/S,b=(i+1.5+w3/g1)/S;
return g0.y*(g0.x*textureLod(uH,a,0.).r+g1.x*textureLod(uH,vec2(b.x,a.y),0.).r)+g1.y*(g0.x*textureLod(uH,vec2(a.x,b.y),0.).r+g1.x*textureLod(uH,b,0.).r);}
float h1(float n){return fract(sin(n*127.13)*43758.5453);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec4 fld(vec2 p){float ex=max(0.,-p.x);vec2 u=clamp(p/WH,vec2(.001),vec2(.999))*vec2(${MAP.fx}.,${MAP.fy}.)-.5;ivec2 i=ivec2(floor(u));vec2 f=u-floor(u);ivec2 m=ivec2(${MAP.fx - 1},${MAP.fy - 1});
#define G(x,y) texelFetch(uF,clamp(i+ivec2(x,y),ivec2(0),m),0)
vec4 r=mix(mix(G(0,0),G(1,0),f.x),mix(G(0,1),G(1,1),f.x),f.y);r.x+=ex;return r;}
float shadow(vec3 p){
vec2 L=uL.xy;float l=length(L);if(l<.02)return 0.;L/=l;float k=uL.z/l,o=0.;
float s=.05;for(int i=0;i<9;i++){float hz=floor(H(p.xy+L*s))*uDz;o=max(o,smoothstep(0.,.035+.10*s,hz-(p.z+s*k)-.012*uDz/.17));s=s*1.5+.02;}
return o;}
vec2 grad(vec2 p,float h){float e=.05;return vec2(HC(p+vec2(e,0.))-h,HC(p+vec2(0.,e))-h)/e;}
vec3 paper(vec3 c,vec2 p,float fp){float n=texture(uN,p*.9).r*.6+texture(uN,p*.23+.3).g*.4;return c*(1.+(n-.5)*.16);}
vec3 lamp(vec3 c,vec3 p,vec3 b){for(int i=0;i<2;i++){float d=length(p-uLamp[i].xyz);float g=uLamp[i].w*exp(-d*d*.16);g=floor(g*7.+.5)/7.;c+=b*uLampC*g;}return c;}
vec3 top(vec2 p,float k,float h,float fp,float under){
vec3 b=uInk[int(clamp(k+12.,0.,27.))];
vec2 g=grad(p,h);float gl=length(g)+1e-4,fr=h-k;
vec3 c=paper(b,p,fp);
if(uPrint>0.){vec4 pr=textureLod(uP,vec2(p.x/WH.x,1.-p.y/WH.y),max(0.,log2(fp*42.67)));c=mix(c,pr.rgb/max(pr.a,.001),pr.a*uPrint*step(0.,p.x)*step(p.x,WH.x)*step(0.,p.y)*step(p.y,WH.y));}
float ew=max(.018,fp*1.1),e=smoothstep(-.5,.5,(k-HC(p-g/gl*ew))/(gl*fp*1.2+1e-4));
c=mix(c,b*.52,e*(1.-uRelief)*.75);
c=mix(c,mix(b,vec3(1.),.62),e*uRelief*(.42+uEdge*.5)*(1.-under*.55));
float ao=clamp((HC(p+g/gl*.13)-k-1.)/(gl*.13),0.,1.);c*=1.-.30*ao*uRelief*(1.-smoothstep(.05,.4,fp));
return c;}
float lens(vec4 F,float N,float gs,float gp,float fp,out float sh){
float m=exp2(N),row=F.y*m,r=floor(row),sp=1./(m*gp),v=(fract(row)-.5)*sp;
float Lc=2.1,rr=h1(r+N*13.),u=F.x/Lc-uPhase*(.75+.5*rr)+rr*17.,c=floor(u),f=fract(u)*2.-1.;
float id=h2(vec2(r+N*31.,c)),on=step(1.-uDens,fract(id*7.13+rr));
float tw=uGlint*step(.72,h2(vec2(r*3.+c,floor(uTime*11.6))));
float wd=max(.012+.045*id*id,fp*.55)*(1.+tw*1.6),lw=wd*(1.-f*f*1.05),off=(id-.5)*sp*.5;
float d=abs(v-off)-lw,ds=abs(v-off+wd*.75)-lw;
sh=on*(1.-smoothstep(-fp,fp,ds));
return on*(1.-smoothstep(-fp*.7,fp*.7,d))*step(0.,lw);}
void main(){
vec3 rd=normalize(uFw+uR*v.x*uTan.x+uU*v.y*uTan.y),ro=uEye;
float zt=15.7*uDz,zw=uLev*uDz,t=0.;
if(ro.z>zt)t=rd.z<0.?(zt-ro.z)/rd.z:1e5;
float tw=rd.z<-1e-4?(zw-ro.z)/rd.z:1e5,tm=min(min(tw,150.),rd.z>0.?max((zt-ro.z)/rd.z,0.):1e5);
bool hit=false;float tp=t,cone=.85/max(.35,1.);
for(int i=0;i<96;i++){if(t>=tm)break;vec3 p=ro+rd*t;float h=H(p.xy);
float k=floor(h);if(p.z<=k*uDz&&(uFine<.5||p.z<=floor(HC(p.xy))*uDz)){hit=true;break;}
tp=t;t+=max(max((p.z-h*uDz)*cone,min((p.z-k*uDz)/max(-rd.z,.004),(k+1.-h)*uDz*cone)),.007+t*.0026);}
if(!hit&&tw<150.){vec3 p=ro+rd*tw;float h=floor(H(p.xy))*uDz;if(h>zw){hit=true;t=tw;tp=max(0.,tw-(15.7*uDz-zw)/max(-rd.z,.02));}}
vec3 P=vec3(0.),c;float T=1e5,mask=0.;
if(hit){
float a=tp,b=t;int nb=b-a>.2?16:7;for(int i=0;i<nb;i++){float m=(a+b)*.5;vec3 p=ro+rd*m;if(p.z<=floor(HC(p.xy))*uDz)b=m;else a=m;}
P=ro+rd*b;float h=HC(P.xy),k=floor(h);T=b;
float fp=T*uPx/max(.18,-rd.z);bool tp_=false;
if(rd.z<0.){float q=(k*uDz-ro.z)/rd.z;if(abs(q-b)<.02+T*.003){vec3 p=ro+rd*q;float h_=HC(p.xy);if(h_>=k-.02){P=p;h=max(h_,k);T=q;tp_=true;}}}
if(tp_){c=top(P.xy,k,h,fp,0.);
float s=shadow(P)*uRelief;c*=mix(uLit,uShade,s);
if(k<uLev+1.02&&uFoam>0.){float w=texture(uN,P.xy*.35+uTime*.004).r;c=mix(c,uWat,.22*uFoam*smoothstep(.35,.6,w));}
}else{vec2 g=grad(P.xy,h);vec2 n=-g/(length(g)+1e-4);vec3 b0=mix(uInk[int(clamp(k+12.,0.,27.))],vec3(1.),.18);
float lam=fract(P.z/uDz*4.);b0*=.93+.07*step(.5,lam);
float d=max(dot(n,normalize(uL.xy+1e-4)),0.);c=b0*mix(uShade,uLit,.12+.62*d);}
c=lamp(c,P,mix(vec3(1.),uInk[int(clamp(k+12.,0.,27.))],.5));
}else if(tw<150.){
T=tw;P=ro+rd*tw;float fp=T*uPx,fw=fp/max(.12,-rd.z);
float hs=HC(P.xy),d=uLev-hs;
vec3 rf=normalize(vec3(rd.xy*.72,rd.z-.32));float k0=floor(uLev-.001),kb=k0-9.;vec2 q=P.xy;
for(int j=0;j<9;j++){float z=(k0-float(j))*uDz;q=P.xy+rf.xy*(z-zw)/rf.z;if(H(q)>=k0-float(j)){kb=k0-float(j);break;}}
float hb=max(H(q),kb);
vec3 bed=top(q,kb,min(hb,kb+.999),fw,1.);
float sb=shadow(vec3(q,kb*uDz))*uRelief;bed*=mix(uLit,uShade,sb*.55);
float dl=uLev-kb,gz=pow(1.-abs(rd.z),4.);
float A=clamp(.26+.105*dl,0.,.82);A=mix(A,1.,gz*.75);
A=mix(A*.55,A,uRelief);
vec3 wc=paper(uWat,P.xy,fp);c=mix(bed,wc*mix(vec3(1.),uLit,.6),A);
vec2 g=grad(P.xy,hs);float gl=length(g)+1e-4;
vec4 F=fld(P.xy),F1=fld(P.xy+vec2(.19,0.)),F2=fld(P.xy+vec2(0.,.19));
float gp=length(vec2(F1.y-F.y,F2.y-F.y))/.19+1e-5,gs=length(vec2(F1.x-F.x,F2.x-F.x))/.19+1e-3;
float fpc=mix(fp,fw,.55),want=max(.34,fpc*13.),n=log2(1./(want*gp)),n0=floor(n),fr=n-n0,s0,s1;
float l0=lens(F,n0,gs,gp,fpc,s0)*(1.-smoothstep(.45,1.,fr)),l1=lens(F,n0+1.,gs,gp,fpc,s1)*smoothstep(0.,.55,fr);
float ls=max(l0,l1),sh=max(s0*(1.-smoothstep(.45,1.,fr)),s1*smoothstep(0.,.55,fr));
float sl=shadow(vec3(P.xy,zw))*uRelief;
float sd=sqrt(max(d,1e-4)),gd=gl/(2.*sd),q2=sd*2.6-uWaveP,wl=abs(fract(q2)-.5)/(2.6*gd);
float line=(1.-smoothstep(max(.013,fw*.5),max(.013,fw*.5)+fw,wl))*(1.-smoothstep(.5,2.6,d))*smoothstep(.02,.25,d)*(1.-smoothstep(.10,.5,fw));
c*=1.-.22*sh*(1.-uMirror)*smoothstep(0.,.22,d);
ls*=smoothstep(.0,.22,d);float crs=abs(dot(vec2(F.y-F2.y,F1.y-F.y),g))/(.19*gp*gl);ls*=smoothstep(3e-4,1.1e-3,gp)*(1.-smoothstep(.35,.75,crs)*smoothstep(1.2,3.5,gl));c=mix(c,uLens,ls*.86*(1.-uMirror*.9));
c=mix(c,mix(c,uLens,.62),line*uFoam);
float sw=max(.022,fw*.75);vec2 gd1=g/gl;float hu=HC(P.xy+gd1*sw),hd=HC(P.xy-gd1*sw),ga=gl*fw*1.2+1e-4;
#define PS(x) smoothstep(-.5,.5,(x)/ga)
float shore=max(PS(hu-k0-1.),PS(hu-uLev)*PS(uLev-hd));float dry=smoothstep(-fw*gl,fw*gl,-d);if(dry>0.){vec3 dc=top(P.xy,k0,clamp(hs,k0,k0+.999),fw,.6)*mix(vec3(1.),uWat,.22);c=mix(c,dc,dry);}
c*=mix(uLit,mix(vec3(1.),uShade,.72),sl)/mix(vec3(1.),uLit,.6);
c=mix(c,uLens,shore*(.55+.4*uFoam)*uRelief);
c=mix(c,uWat*.55,shore*(1.-uRelief)*.8);
if(uPrint>0.&&uRelief<1.){vec4 pr=textureLod(uP,vec2(P.x/WH.x,1.-P.y/WH.y),max(0.,log2(fw*42.67)));c=mix(c,pr.rgb/max(pr.a,.001),pr.a*(1.-uRelief)*.8*step(0.,P.x)*step(P.x,WH.x)*step(0.,P.y)*step(P.y,WH.y));}
float wet=1.-dry;if(uMirror>0.){vec3 rr=reflect(rd,vec3(0.,0.,1.));float wob=0.;for(int i=0;i<12;i++){if(uRip[i].w<=0.)continue;vec2 e=P.xy-uRip[i].xy;float r=length(e);wob+=uRip[i].w*exp(-pow((r-uRip[i].z)/.16,2.))*sin((r-uRip[i].z)*26.);}
rr=normalize(rr+vec3(0.,0.,wob*.22));c=mix(c,sky(rr)*vec3(.80,.86,.93),uMirror*(.55+.45*gz)*(1.-shore)*wet);mask=uMirror*(1.-shore)*wet;}
for(int i=0;i<12;i++){if(uRip[i].w<=0.)continue;float r=length(P.xy-uRip[i].xy);float w=max(.02,fw*.6);
float a=1.-smoothstep(w,w+fw,abs(r-uRip[i].z));a=max(a,.6*(1.-smoothstep(w,w+fw,abs(r-uRip[i].z*.62))));float shd=1.-smoothstep(0.,.14,abs(r-uRip[i].z-.07));c*=1.-.16*shd*uRip[i].w;c=mix(c,uLens,a*uRip[i].w);}
if(uWake>0.){vec2 e=P.xy-uBoat.xy;float al=-dot(e,uBoat.zw),ac=abs(dot(e,vec2(-uBoat.w,uBoat.z)));
float m=0.;for(int i=0;i<3;i++){float f=float(i),a0=al-f*.42+.38;if(a0>0.){float w=(.045-.010*f)*(1.-exp(-a0*3.))*exp(-a0*.30);m=max(m,(1.-smoothstep(w,w+fw,abs(ac-.10-a0*(.30+.05*f))))*exp(-a0*(.24+.12*f))*step(fract(a0*.9-uPhase*2.-f*.3),.78));}}
c=mix(c,uLens,m*uWake);}
if(uTrackA>0.){float w=max(uTrackW,fw*.9);float a=1.-smoothstep(w,w+fw,abs(F.w));a*=step(uTrack.x,F.z)*step(F.z,uTrack.y)*step(.32,fract(F.z*1.1));c=mix(c,uMag,a*uTrackA*step(0.,P.x));}
c=lamp(c,P,mix(uWat,vec3(1.),.35));
}
vec3 sk;
if(uFold>0.&&T<1e4){vec2 q=P.xy-uFoldC;float px=T*uPx,l=1e3,s=0.;
#define CR(d,f) {float e=(d);l=min(l,abs(e));s+=(f)*sign(e);}
CR(q.x,.35)CR(q.y,.5)CR((q.x+q.y)*.7071,.3)CR((q.x-q.y)*.7071,-.3)CR(abs(q.y)-11.5,.28)CR((abs(q.x)-23.-abs(q.y))*.7071,.22)
c*=1.+uFold*(.040*s-.16*exp(-l*l*2.2));c=mix(c,vec3(1.),uFold*.55*(1.-smoothstep(px*.6,px*1.7,l)));}
if(T<1e4){float f=1.-exp(-pow(T/uFogD,2.));if(f>.004){sk=haze(normalize(vec3(rd.xy,max(rd.z,.012))));c=mix(c,sk,f);}
vec4 q=uVP*vec4(P,1.);gl_FragDepth=clamp(q.z/q.w*.5+.5,0.,1.);
}else{c=sky(rd);gl_FragDepth=1.;}
o=vec4(c,mask);}`;
const VM = HEAD + `
layout(location=0) in vec3 aP;layout(location=1) in vec3 aB;layout(location=2) in float aM;
layout(location=3) in vec3 iP;layout(location=4) in vec3 iR;layout(location=5) in vec3 iS;layout(location=6) in vec3 iA;layout(location=7) in vec3 iB;layout(location=8) in vec3 iQ;
uniform mat4 uVP;uniform vec3 uL;uniform float uMode,uZw;
out vec3 w,b,cA,cB,l;flat out float m,em;
void main(){vec3 p=aP;m=aM;
if(aM>9.){float s=sign(p.y),y=abs(p.y),a=iQ.x,in_=min(y,.45),ou=max(y-.45,0.),a2=a*1.7-.35;p.y=s*(in_*cos(a)+ou*cos(a2));p.z+=in_*sin(a)+ou*sin(a2);}
l=p;p*=iS;
float cr=cos(iR.z),sr=sin(iR.z);p=vec3(p.x,p.y*cr-p.z*sr,p.y*sr+p.z*cr);
float cp=cos(iR.y),sp=sin(iR.y);p=vec3(p.x*cp-p.z*sp,p.y,p.x*sp+p.z*cp);
float cy=cos(iR.x),sy=sin(iR.x);p=vec3(p.x*cy-p.y*sy,p.x*sy+p.y*cy,p.z);
p+=iP;
if(uMode>1.5)p.z=2.*uZw-p.z;else if(uMode>.5){float h=max(p.z-iQ.z,0.);p.xy-=uL.xy/max(uL.z,.3)*h;p.z=iQ.z+.006;}
w=p;b=aB;cA=iA;cB=iB;em=iQ.y;gl_Position=uVP*vec4(p,1.);}`;
const FM = HEAD + SKY + `
in vec3 w,b,cA,cB,l;flat in float m,em;out vec4 o;
uniform vec3 uEye,uL,uLit,uShade,uLampC;uniform float uMode,uFogD,uRel;uniform sampler2D uN;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){
if(m>2.5&&m<3.5){float u=(fract(l.x*1.5+.5)-.5)/1.5;if(l.z<.62&&pow(u/.285,2.)+pow(max(l.z,0.)/.62,2.)<1.)discard;}
if(uMode>.5&&uMode<1.5){o=vec4(uShade*.55+.38,1.);return;}
vec3 n=normalize(cross(dFdx(w),dFdy(w))),vd=normalize(uEye-w);if(dot(n,vd)<0.)n=-n;
vec3 L=uL;if(uMode>1.5)L.z=-L.z;
float d=dot(n,L),lit=smoothstep(-.25,.75,d);if(d<0.)lit=max(lit,.22*-d);
vec3 c=(m>.5&&m<1.5)?cB:cA;float e=0.;
if(m>1.5&&m<2.5){vec2 g=vec2((abs(n.x*0.+l.x)<.499?l.x:l.y)*3.+1.5,l.z*3.4);vec2 f=fract(g);float on=step(.27,f.x)*step(f.x,.73)*step(.3,f.y)*step(f.y,.78)*step(.0,g.y);float k=step(h2(floor(g)+floor(w.xy*3.)),em);c=mix(c,mix(cA*.62,uLampC,k),on);e=on*k;}
if(m>3.5&&m<4.5){c=mix(cA,cB,step(.5,fract(l.z*2.5+.02)));}
if(m>4.5&&m<5.5){float q=sin(l.x*9.+sin(l.z*7.)*1.6)+sin(l.z*11.+l.x*3.);c=mix(cA,cB,.55*smoothstep(.55,.62,q));c=mix(c,cB*.8,.6*(1.-smoothstep(.0,.05,abs(q-.2))));}
if(m>5.5&&m<6.5){e=1.;c=mix(cB,uLampC,em);}
vec2 np=l.xz*.6+l.yx*.4;c*=1.+(texture(uN,np).r-.5)*.16;
if(m>2.5&&m<3.5){float u=(fract(l.x*1.5+.5)-.5)/1.5,q=sqrt(pow(u/.285,2.)+pow(max(l.z,0.)/.62,2.));float r=step(fract(l.z*11.),.09)+step(fract(l.x*7.+.5*step(.5,fract(l.z*5.5))),.05);c*=1.-.13*min(r,1.)*step(1.13,q);c=mix(c,vec3(1.),.45*(1.-smoothstep(1.09,1.11,q)));}
vec3 col=c*mix(uShade,uLit*1.03,.22+.78*lit);
vec3 fw=fwidth(b);vec3 q=b/max(fw,vec3(1e-5));float ed=1.-smoothstep(.5,1.7,min(min(q.x,q.y),q.z));
col=mix(col,mix(col,vec3(1.),.45),ed*(1.-e)*(1.-smoothstep(9.,30.,length(uEye-w))));
col=mix(col,c,e);
float T=length(uEye-w),f=1.-exp(-pow(T/uFogD,2.));if(f>.01)col=mix(col,haze(normalize(vec3(w.xy-uEye.xy,.4))),f*(1.-e*.7));
o=vec4(col*(uMode>1.5?vec3(.80,.86,.93):vec3(1.)),uMode>1.5?1.:0.);}`;
const VS = HEAD + `
layout(location=0) in vec2 a;layout(location=1) in vec3 iC;layout(location=2) in vec3 iX;layout(location=3) in vec3 iY;layout(location=4) in vec4 iK;layout(location=5) in vec4 iU;layout(location=6) in vec2 iT;
uniform mat4 uVP;uniform float uMode,uZw;out vec2 v;out vec2 uv;out vec4 k;out vec4 U;flat out vec2 T;out vec2 sz;
void main(){vec3 p=iC+iX*a.x+iY*a.y;if(uMode>1.5)p.z=2.*uZw-p.z;v=a;uv=mix(iU.xy,iU.zw,vec2(a.x*.5+.5,.5-a.y*.5));k=iK;U=iU;T=iT;sz=vec2(length(iX),length(iY));gl_Position=uVP*vec4(p,1.);}`;
const FS = HEAD + `
in vec2 v;in vec2 uv;in vec4 k;in vec4 U;flat in vec2 T;in vec2 sz;out vec4 o;uniform sampler2D uG,uN;uniform float uMode;
void main(){vec4 c=k;float a=k.a;
if(T.x<.5){float r=length(v),f=fwidth(r);a*=1.-smoothstep(1.-f*1.5,1.,r);float s=smoothstep(.0,.9,length(v-vec2(-.35,.35)));c.rgb=mix(c.rgb*.72,c.rgb,smoothstep(.55,1.05,1.75-length(v-vec2(-.55,.6))));}
else if(T.x<1.5){float A=sz.x/sz.y;vec2 p=vec2(v.x*A,v.y);float d=length(vec2(max(abs(p.x)-(A-1.),0.),p.y))-1.,f=fwidth(p.y);a*=1.-smoothstep(-f*1.2,0.,d);
c.rgb=mix(c.rgb,vec3(1.),.35*(1.-smoothstep(f*1.,f*2.4,-d))*step(0.,T.y));c.rgb*=1.+(texture(uN,p*.12+T.y).r-.5)*.10;}
else if(T.x<2.5){float g=texture(uG,uv).r,f=fwidth(g)*.8+.02;a*=smoothstep(.5-f,.5+f,g);c.rgb*=1.+(texture(uN,uv*3.).r-.5)*.14;}
else if(T.x<3.5){float x=v.x*.5+.5;float w=.05+.95*x;float y=abs(v.y)/w;a*=(1.-smoothstep(.9,1.,y))*(1.-floor(x*8.)/7.)*.95;}
else{a*=1.;}
if(a<.003)discard;o=vec4(c.rgb,a);if(uMode>1.5)o=vec4(c.rgb,a);}`;
const FP = HEAD + `
in vec2 v;out vec4 o;uniform sampler2D uC,uD;uniform vec2 uRes;uniform float uFocus,uAper,uNear,uFar,uTime,uGrain;uniform vec4 uFade;
float lin(float d){return uNear*uFar/(uFar-d*(uFar-uNear));}
float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
vec3 T(vec2 u){return texture(uC,u).rgb;}
void main(){vec2 u=v*.5+.5,p=1./uRes;vec3 c=T(u);
float z=lin(texture(uD,u).r),co=uAper>0.?clamp(uAper*abs(1./uFocus-1./z)*uRes.y,0.,uRes.y*.010):0.;
if(co>1.2){vec3 s=c;float w=1.;for(int i=0;i<14;i++){float f=float(i)+.5,r=sqrt(f/14.),a=f*2.39996;vec2 q=u+vec2(cos(a),sin(a))*r*co*p;float zz=lin(texture(uD,q).r),cc=clamp(uAper*abs(1./uFocus-1./zz)*uRes.y,0.,uRes.y*.010);float k=zz<z-.05*z?smoothstep(0.,1.,cc/(r*co+.5)):1.;s+=T(q)*k;w+=k;}c=s/w;}
else{vec3 a=T(u+vec2(-1.,-1.)*p),b=T(u+vec2(1.,-1.)*p),d=T(u+vec2(-1.,1.)*p),e=T(u+vec2(1.,1.)*p);
float la=lum(a),lb=lum(b),ld=lum(d),le=lum(e),lm=lum(c),mn=min(lm,min(min(la,lb),min(ld,le))),mx=max(lm,max(max(la,lb),max(ld,le)));
if(mx-mn>.045){vec2 dr=vec2(-((la+lb)-(ld+le)),(la+ld)-(lb+le));float rc=1./(min(abs(dr.x),abs(dr.y))+max((la+lb+ld+le)*.03125,.0078));dr=clamp(dr*rc,-8.,8.)*p;
vec3 r1=.5*(T(u+dr*(-.16667))+T(u+dr*.16667)),r2=r1*.5+.25*(T(u-dr*.5)+T(u+dr*.5));float l2=lum(r2);c=(l2<mn||l2>mx)?r1:r2;}}
float g=fract(sin(dot(gl_FragCoord.xy+fract(uTime*7.)*61.,vec2(12.9898,78.233)))*43758.5453);
c+=(g-.5)*uGrain;c=mix(c,uFade.rgb,uFade.a);o=vec4(c,1.);}`;

export function engine(cv) {
  const g = cv.getContext("webgl2", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "high-performance" });
  if (!g) return null;
  const sh = (t, s) => {
    const x = g.createShader(t);
    g.shaderSource(x, s);
    g.compileShader(x);
    return x;
  };
  const prog = (vs, fs) => {
    const p = g.createProgram(), a = sh(g.VERTEX_SHADER, vs), b = sh(g.FRAGMENT_SHADER, fs);
    g.attachShader(p, a);
    g.attachShader(p, b);
    g.linkProgram(p);
    if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error([g.getShaderInfoLog(a), g.getShaderInfoLog(b), g.getProgramInfoLog(p)].join("\n"));
    const u = {}, n = g.getProgramParameter(p, g.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) {
      const q = g.getActiveUniform(p, i);
      u[q.name.replace("[0]", "")] = { l: g.getUniformLocation(p, q.name), t: q.type, n: q.size };
    }
    return { p, u };
  };
  const PT = prog(VQ, FT), PM = prog(VM, FM), PS = prog(VS, FS), PP = prog(VQ, FP);
  let unit = 0;
  const set = (P, o) => {
    for (const k in P.u) {
      const v = o[k], { l, t } = P.u[k];
      if (v === undefined) continue;
      if (t === g.FLOAT) g.uniform1f(l, v);
      else if (t === g.FLOAT_VEC2) g.uniform2fv(l, v);
      else if (t === g.FLOAT_VEC3) g.uniform3fv(l, v);
      else if (t === g.FLOAT_VEC4) g.uniform4fv(l, v);
      else if (t === g.FLOAT_MAT4) g.uniformMatrix4fv(l, false, v);
      else if (t === g.SAMPLER_2D) {
        g.activeTexture(g.TEXTURE0 + unit);
        g.bindTexture(g.TEXTURE_2D, v);
        g.uniform1i(l, unit++);
      }
    }
    unit = 0;
  };
  const par = (min, mag, s, t = s) => {
    for (const [k, v] of [[g.TEXTURE_MIN_FILTER, min], [g.TEXTURE_MAG_FILTER, mag], [g.TEXTURE_WRAP_S, s], [g.TEXTURE_WRAP_T, t]]) g.texParameteri(g.TEXTURE_2D, k, v);
  };
  const tex = (f) => {
    const x = g.createTexture();
    g.activeTexture(g.TEXTURE0);
    g.bindTexture(g.TEXTURE_2D, x);
    f();
    return x;
  };
  const uH = tex(() => {
    g.pixelStorei(g.UNPACK_ALIGNMENT, 2);
    g.texImage2D(g.TEXTURE_2D, 0, g.R16F, MAP.nx, MAP.ny, 0, g.RED, g.HALF_FLOAT, MAP.h16);
    par(g.LINEAR, g.LINEAR, g.MIRRORED_REPEAT);
  });
  g.pixelStorei(g.UNPACK_ALIGNMENT, 4);
  const uF = tex(() => {
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA32F, MAP.fx, MAP.fy, 0, g.RGBA, g.FLOAT, MAP.F);
    par(g.NEAREST, g.NEAREST, g.CLAMP_TO_EDGE);
  });
  const uN = tex(() => {
    const n = 256, a = new Uint8Array(n * n * 4), r = (x, y, s) => ((Math.sin((x & (s - 1)) * 127.1 + (y & (s - 1)) * 311.7 + s * 7.7) * 43758.5453) % 1 + 1) % 1;
    const vn = (x, y, s) => {
      const c = n / s, u = x / c, w = y / c, i = Math.floor(u), j = Math.floor(w), f = u - i, h = w - j, a1 = f * f * (3 - 2 * f), b1 = h * h * (3 - 2 * h);
      return (r(i, j, s) * (1 - a1) + r(i + 1, j, s) * a1) * (1 - b1) + (r(i, j + 1, s) * (1 - a1) + r(i + 1, j + 1, s) * a1) * b1;
    };
    for (let y = 0, i = 0; y < n; y++) for (let x = 0; x < n; x++, i += 4) {
      a[i] = 255 * (vn(x, y, 128) * 0.35 + vn(x, y, 32) * 0.3 + vn(x, (y * 4) & 255, 64) * 0.35);
      a[i + 1] = 255 * (vn(x, y, 16) * 0.6 + vn(x, y, 64) * 0.4);
      a[i + 3] = 255;
    }
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, n, n, 0, g.RGBA, g.UNSIGNED_BYTE, a);
    g.generateMipmap(g.TEXTURE_2D);
    par(g.LINEAR_MIPMAP_LINEAR, g.LINEAR, g.REPEAT);
  });
  const fromCanvas = (c, mip) => tex(() => {
    g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, c);
    g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    if (mip) g.generateMipmap(g.TEXTURE_2D);
    par(mip ? g.LINEAR_MIPMAP_LINEAR : g.LINEAR, g.LINEAR, g.CLAMP_TO_EDGE);
  });
  const quad = g.createBuffer(), vq = g.createVertexArray();
  g.bindVertexArray(vq);
  g.bindBuffer(g.ARRAY_BUFFER, quad);
  g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW);
  g.enableVertexAttribArray(0);
  g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  const inst = (sizes, base) => {
    const b = g.createBuffer(), st = sizes.reduce((x, y) => x + y) * 4;
    g.bindBuffer(g.ARRAY_BUFFER, b);
    let o = 0;
    sizes.forEach((n, i) => {
      g.enableVertexAttribArray(base + i);
      g.vertexAttribPointer(base + i, n, g.FLOAT, false, st, o);
      g.vertexAttribDivisor(base + i, 1);
      o += n * 4;
    });
    return b;
  };
  const vs = g.createVertexArray();
  g.bindVertexArray(vs);
  g.bindBuffer(g.ARRAY_BUFFER, quad);
  g.enableVertexAttribArray(0);
  g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  const sb = inst([3, 3, 3, 4, 4, 2], 1);
  const mesh = (v) => {
    const a = g.createVertexArray(), b = g.createBuffer();
    g.bindVertexArray(a);
    g.bindBuffer(g.ARRAY_BUFFER, b);
    g.bufferData(g.ARRAY_BUFFER, new Float32Array(v), g.STATIC_DRAW);
    [[0, 3, 0], [1, 3, 12], [2, 1, 24]].forEach(([i, n, o]) => {
      g.enableVertexAttribArray(i);
      g.vertexAttribPointer(i, n, g.FLOAT, false, 28, o);
    });
    return { a, n: v.length / 7, i: inst([3, 3, 3, 3, 3, 3], 3) };
  };
  let w = 0, h = 0, fb, tc, td;
  const size = (W, H) => {
    if (W === w && H === h) return;
    w = cv.width = W;
    h = cv.height = H;
    if (fb) [tc, td].forEach((x) => g.deleteTexture(x)), g.deleteFramebuffer(fb);
    tc = tex(() => {
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, w, h, 0, g.RGBA, g.UNSIGNED_BYTE, null);
      par(g.LINEAR, g.LINEAR, g.CLAMP_TO_EDGE);
    });
    td = tex(() => {
      g.texImage2D(g.TEXTURE_2D, 0, g.DEPTH24_STENCIL8, w, h, 0, g.DEPTH_STENCIL, g.UNSIGNED_INT_24_8, null);
      par(g.NEAREST, g.NEAREST, g.CLAMP_TO_EDGE);
    });
    fb = g.createFramebuffer();
    g.bindFramebuffer(g.FRAMEBUFFER, fb);
    g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, tc, 0);
    g.framebufferTexture2D(g.FRAMEBUFFER, g.DEPTH_STENCIL_ATTACHMENT, g.TEXTURE_2D, td, 0);
  };
  const sprites = (list, u) => {
    if (!list.length) return;
    g.useProgram(PS.p);
    set(PS, { ...u, uN });
    g.bindVertexArray(vs);
    g.bindBuffer(g.ARRAY_BUFFER, sb);
    g.bufferData(g.ARRAY_BUFFER, new Float32Array(list.flat()), g.DYNAMIC_DRAW);
    g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, list.length);
  };
  return {
    g, mesh, fromCanvas, size,
    draw(u, meshes, sp) {
      Object.assign(u, { uH, uF, uN });
      g.bindFramebuffer(g.FRAMEBUFFER, fb);
      g.viewport(0, 0, w, h);
      g.disable(g.BLEND);
      g.enable(g.DEPTH_TEST);
      g.depthFunc(g.ALWAYS);
      g.depthMask(true);
      g.stencilMask(255);
      g.clearStencil(0);
      g.clear(g.STENCIL_BUFFER_BIT);
      g.useProgram(PT.p);
      set(PT, u);
      g.bindVertexArray(vq);
      g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
      const live = meshes.filter((m) => m.list.length);
      g.useProgram(PM.p);
      set(PM, { ...u, uMode: 0 });
      for (const m of live) {
        g.bindBuffer(g.ARRAY_BUFFER, m.mesh.i);
        g.bufferData(g.ARRAY_BUFFER, new Float32Array(m.list.flat()), g.DYNAMIC_DRAW);
      }
      const run = (mode, f = () => true) => {
        g.uniform1f(PM.u.uMode.l, mode);
        for (const m of live) {
          if (!f(m)) continue;
          g.bindVertexArray(m.mesh.a);
          g.drawArraysInstanced(g.TRIANGLES, 0, m.mesh.n, m.list.length);
        }
      };
      if (u.uMirror > 0.02) {
        g.depthFunc(g.ALWAYS);
        g.depthMask(false);
        g.enable(g.BLEND);
        g.blendFuncSeparate(g.DST_ALPHA, g.ONE_MINUS_DST_ALPHA, g.ZERO, g.ONE);
        sprites(sp.sky.filter((s) => s[17] < 0.5 || s[17] > 3.5), { ...u, uMode: 2 });
        g.useProgram(PM.p);
        set(PM, { ...u, uMode: 2 });
        run(2);
        g.disable(g.BLEND);
        g.depthMask(true);
      }
      g.depthFunc(g.LEQUAL);
      g.enable(g.BLEND);
      g.depthMask(false);
      g.blendFuncSeparate(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA, g.ZERO, g.ONE);
      sprites(sp.sky, { ...u, uMode: 0 });
      g.useProgram(PM.p);
      set(PM, { ...u, uMode: 1 });
      g.enable(g.STENCIL_TEST);
      g.stencilFunc(g.EQUAL, 0, 255);
      g.stencilOp(g.KEEP, g.KEEP, g.INCR);
      g.blendFuncSeparate(g.DST_COLOR, g.ZERO, g.ZERO, g.ONE);
      run(1, (m) => m.shadow !== false);
      g.disable(g.STENCIL_TEST);
      g.blendFuncSeparate(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA, g.ZERO, g.ONE);
      g.disable(g.BLEND);
      g.depthMask(true);
      g.useProgram(PM.p);
      set(PM, { ...u, uMode: 0 });
      run(0);
      g.enable(g.BLEND);
      g.depthMask(false);
      sprites(sp.world, { ...u, uMode: 0 });
      if (sp.text.length) {
        g.disable(g.DEPTH_TEST);
        sprites(sp.text, { ...u, uMode: 0 });
        g.enable(g.DEPTH_TEST);
        g.disable(g.BLEND);
        g.useProgram(PM.p);
        set(PM, { ...u, uMode: 0 });
        for (const m of live) {
          const e = u.uEye, near = m.hero ? m.list : m.list.filter((i) => (i[0] - e[0]) ** 2 + (i[1] - e[1]) ** 2 + (i[2] - e[2]) ** 2 < 3);
          if (!near.length) continue;
          g.bindBuffer(g.ARRAY_BUFFER, m.mesh.i);
          g.bufferData(g.ARRAY_BUFFER, new Float32Array(near.flat()), g.DYNAMIC_DRAW);
          g.bindVertexArray(m.mesh.a);
          g.drawArraysInstanced(g.TRIANGLES, 0, m.mesh.n, near.length);
        }
        g.enable(g.BLEND);
      }
      g.disable(g.DEPTH_TEST);
      sprites(sp.over, { ...u, uMode: 0, uVP: u.uOver });
      g.bindFramebuffer(g.FRAMEBUFFER, null);
      g.viewport(0, 0, w, h);
      g.disable(g.BLEND);
      g.useProgram(PP.p);
      set(PP, { ...u, uC: tc, uD: td, uRes: [w, h] });
      g.bindVertexArray(vq);
      g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
    },
  };
}
