export const FULL = `in vec2 a0;out vec2 vUv;void main(){vUv=a0*.5+.5;gl_Position=vec4(a0,0.,1.);}`;
export const PAGE = `in vec2 vUv;out vec4 o;uniform usampler2DArray uCells;uniform sampler2D uFont;uniform int uLayer;uniform float uFlash;
vec3 pal(uint c){return c==8u?vec3(0.):vec3(float(c&1u),float((c>>1)&1u),float((c>>2)&1u));}
void main(){vec2 g=vec2(vUv.x*40.,vUv.y*25.);ivec2 c=ivec2(min(g,vec2(39.99,24.99)));vec2 f=g-vec2(c);
uvec4 q=texelFetch(uCells,ivec3(c,uLayer),0);uint fg=q.g&15u,bg=q.g>>4;float on;
if(q.r>=128u&&(q.b&16u)==0u){int b=int(f.y*3.)*2+int(f.x*2.);on=float(((q.r-128u)>>uint(b))&1u);
if((q.b&4u)>0u){vec2 s=fract(f*vec2(2.,3.));on*=step(.2,s.x)*step(s.y,.75);}}
else{if((q.b&1u)>0u)f.y*=.5;if((q.b&2u)>0u)f.y=.5+f.y*.5;ivec2 t=ivec2(int(q.r%16u)*12+int(f.x*12.),int(q.r>>4)*20+int(f.y*20.));on=texelFetch(uFont,t,0).r;if((q.b&8u)>0u)on*=uFlash;}
uint k=on>.5?fg:bg;o=vec4(pal(k),k==8u?0.:1.);}`;

const COMMON = `
uniform float uT;uniform vec3 uCam;uniform vec4 uFog;uniform vec3 uFog2;
float h1(float n){return fract(sin(n*127.1+74.7)*43758.5453);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.5+vn(p*2.03+7.)*.25+vn(p*4.1+3.)*.125+vn(p*8.3)*.0625;}
vec3 fog(vec3 c,vec3 p){float d=length(p-uCam),hh=exp(-max(p.y,0.)*uFog.w);return mix(uFog2*(.35+.65*hh),c,exp(-d*uFog.x*(.35+.65*hh)));}
`;
const LIGHT = `
uniform vec4 uLp[12];uniform vec3 uLc[12];uniform int uNL;uniform vec3 uAmb;uniform vec3 uTv[12];uniform vec4 uTvP;uniform vec2 uTvS;uniform vec3 uSunC;uniform vec3 uRoom;uniform float uTvE;
vec3 lit(vec3 p,vec3 n,vec3 v,vec3 alb,float gl){vec3 c=alb*uAmb*(.6+.4*n.y);vec3 r=reflect(-v,n);
for(int i=0;i<uNL;i++){vec3 l=uLp[i].xyz-p;float d=dot(l,l);l/=sqrt(d);float a=1./(1.+d/(uLp[i].w*uLp[i].w));c+=uLc[i]*a*(alb*max(dot(n,l),0.)+gl*pow(max(dot(r,l),0.),24.));}
if(uTvE>0.){for(int i=0;i<12;i++){vec2 g=(vec2(float(i%4),float(i/4))+.5)/vec2(4.,3.)-.5;vec3 q=uTvP.xyz+vec3(g.x*uTvS.x*2.,-g.y*uTvS.y*2.,0.);vec3 l=q-p;float d=dot(l,l);l/=sqrt(d);float a=max(-l.z,0.)/(d+.03);
c+=uTv[i]*uTvE*a*.017*(alb*max(dot(n,l),0.)+gl*2.*pow(max(dot(r,l),0.),16.));}}
if(uSunC.r>0.){vec3 s=normalize(vec3(.34,.10,1.));float t=(uRoom.z+4.-p.z)/s.z;vec3 w=p+s*t-uRoom;float m=0.;
if(t>0.){vec2 e=vec2(abs(w.x)-1.1,abs(w.y-1.5)-.6);m=smoothstep(.03,-.03,max(e.x,e.y))*smoothstep(.015,.035,abs(abs(w.x)-.38))*smoothstep(.01,.03,abs(w.y-1.72));
vec3 bn=(uRoom+vec3(-.335,.55,-.42)-p)/s,bx=(uRoom+vec3(.335,1.13,.02)-p)/s;vec3 lo=min(bn,bx),hi=max(bn,bx);if(max(max(lo.x,lo.y),lo.z)<min(min(hi.x,hi.y),hi.z)&&min(min(hi.x,hi.y),hi.z)>.01)m=0.;}
c+=alb*uSunC*m*max(dot(n,s),0.);}
return c;}
`;
export const SOLID_V = `in vec3 a0,a1;in vec4 a2,a3,a4,a5,a6;out vec3 vP,vN,vL;flat out vec4 vC;flat out vec4 vS;uniform mat4 uVP;
void main(){vec3 h=a5.xyz;float r=min(a5.w,min(h.x,min(h.y,h.z)));vec3 l=a0*(h-r)+a1*r;vL=l;vec4 q=vec4(l,1.);vP=vec3(dot(a2,q),dot(a3,q),dot(a4,q));vN=normalize(vec3(dot(a2.xyz,a1),dot(a3.xyz,a1),dot(a4.xyz,a1)));vC=a6;vS=a5;gl_Position=uVP*vec4(vP,1.);}`;
export const SOLID_F = COMMON + LIGHT + `in vec3 vP,vN,vL;flat in vec4 vC,vS;out vec4 o;uniform float uClip;uniform float uBlink;
void main(){if(vP.y<uClip)discard;vec3 n=normalize(vN),v=normalize(uCam-vP);vec3 alb=vC.rgb;float gl=.05;int m=int(vC.a+.5);vec3 em=vec3(0.);
if(m==1){float s=vP.x*3.2;float d=smoothstep(.46,.5,abs(fract(vP.x*2.6)-.5));vec2 q=vec2(fract(vP.x*5.2)-.5,fract(vP.y*4.+.5*floor(vP.x*5.2))-.5);float f=smoothstep(.17,.14,length(q*vec2(1.,1.3)))-smoothstep(.09,.06,length(q*vec2(1.,1.3)));alb=mix(alb,alb*vec3(.62,.66,.7),f*.75+d*.5);alb*=.85+.3*fbm(vP.xy*3.);gl=.01;}
if(m==2){alb*=.55+.9*vn(vP.xz*160.)*vn(vP.xz*60.);vec2 q=abs(fract(vP.xz*1.7)-.5);alb*=q.x+q.y<.32?1.5:1.;gl=0.;}
if(m==3){n=normalize(n+vec3(cos(vP.x*52.+sin(vP.y*1.5))*.8,0.,0.));alb*=.75+.25*sin(vP.x*52.);gl=.0;}
if(m==4){float g=fbm(vec2(vL.x*3.,vL.y*40.));alb*=.6+.7*g;gl=.12;}
if(m==5){gl=.35;}
if(m==6){em=alb*2.5;}
if(m==7){vec2 q=vL.xy/vS.xy;em=vec3(.1,1.,.75)*uBlink*step(abs(q.y),.7)*1.6;alb=vec3(.02);}
if(m==8){vec3 q=vL/vS.xyz;vec2 u=abs(n.x)>.5?vec2(q.z,q.y):vec2(q.x,q.y);vec2 g=vec2(u.x*1.5+1.5,u.y*4.+4.);vec2 f=abs(fract(g)-.5);bool pane=f.x<.43&&f.y<.44&&abs(u.x)<.86&&abs(u.y)<.96&&abs(n.y)<.3;
if(pane){float per=smoothstep(.34,.26,abs(u.x+.1-v.x*.4))*smoothstep(.52,.44,u.y);per=max(per,smoothstep(.2,.15,length(vec2(u.x+.1-v.x*.4,(u.y-.6)*2.3))));em=mix(vec3(1.,.74,.36)*(.75+.35*u.y),vec3(.02,.01,.006),per)*vC.r;alb=vec3(.02);gl=.4;}else gl=.2;}
if(m==9){float t=step(.72,h1(floor(vL.x*70.)+floor(vL.y*40.)*3.));em=mix(vec3(1.15,1.08,.9),vec3(.05,.03,.02),step(.62,h1(floor(vL.x*26.)+floor(vL.z*26.)*7.+3.))*step(abs(vL.y),.022))*vC.r*.9;alb=vec3(.02);}
vec3 c=lit(vP,n,v,alb,gl)+em;if(vS.w<0.)c=em;o=vec4(fog(c,vP),1.);}`;

export const TV_V = `in vec3 a0,a1;in float a2;in vec4 a3,a4,a5,a6,a7,a8;out vec3 vP,vN,vL;flat out float vS;flat out vec4 vA,vAmb;uniform mat4 uVP;
void main(){vL=a0;vec4 q=vec4(a0,1.);vP=vec3(dot(a3,q),dot(a4,q),dot(a5,q));vN=normalize(vec3(dot(a3.xyz,a1),dot(a4.xyz,a1),dot(a5.xyz,a1)));vS=a2;vA=a6;vAmb=a8;gl_Position=uVP*vec4(vP,1.);}`;
export const CRT = `uniform sampler2DArray uPages;uniform float uConv;uniform float uSnow;
vec3 pg(vec2 q,float l){return textureGrad(uPages,vec3(q,l),dFdx(q)*.8,dFdy(q)*.8).rgb;}
vec3 crt(vec2 uv,vec4 a,vec4 crop){vec2 p=(uv-.5)*vec2(1.10,1.09)+.5;vec2 q=crop.xy+p*crop.zw;vec2 px=vec2(1./480.,0.)*crop.z;float cv=uConv*length(uv-.5);
vec3 c=vec3(pg(q-px*cv*1.6,a.x).r,pg(q,a.x).g,pg(q+px*cv*1.6,a.x).b)*.6+pg(q-px*.8,a.x)*.2+pg(q+px*.8,a.x)*.2;
float in0=step(crop.x,q.x)*step(q.x,crop.x+crop.z)*step(crop.y,q.y)*step(q.y,crop.y+crop.w);
if(crop.z>.99)c*=in0;
float y=p.y*250.*crop.w,wy=fwidth(y),sc=.5+.5*cos(6.2832*y);c*=mix(1.,.5+.72*sc,1.-smoothstep(.2,.5,wy));
float x=uv.x*430.,wx=fwidth(x);float yy=uv.y*330.+step(.5,fract(x*.5))*.5;vec3 k=vec3(fract(x),fract(x-.333),fract(x-.667));vec3 mk=smoothstep(.42,.2,abs(k-.5+.0)*1.55);mk*=smoothstep(.5,.38,abs(fract(yy)-.5));float vm=1.-smoothstep(.12,.45,wx);c=mix(c,c*mk*3.1,vm);
return c;}`;
export const SCREEN_V = `in vec2 a0;in vec4 a1,a2,a3,a4,a5,a6;out vec3 vP,vN;out vec2 vU;flat out vec4 vA,vCrop,vAmb;uniform mat4 uVP;
void main(){vec2 e=a0;float b=.03+a4.z*.13;vec2 k=e*(1.-.0*e.yx*e.yx);float r=dot(e,e);float z=-.02+.03*(1.-r*.5)+a4.z*.13*pow(max(1.-r*.62,0.),1.6);vec3 l=vec3(k.x*.262,k.y*.2+.035,z);vec4 q=vec4(l,1.);
vec3 n=normalize(vec3(e.x*(.09+a4.z*.7),e.y*(.09+a4.z*.7),1.));vP=vec3(dot(a1,q),dot(a2,q),dot(a3,q));vN=normalize(vec3(dot(a1.xyz,n),dot(a2.xyz,n),dot(a3.xyz,n)));vU=vec2(e.x*.5+.5,.5-e.y*.5);vA=a4;vCrop=a5;vAmb=a6;gl_Position=uVP*vec4(vP,1.);}`;
export const SCREEN_F = COMMON + CRT + `in vec3 vP,vN;in vec2 vU;flat in vec4 vA,vCrop,vAmb;out vec4 o;uniform float uClip;uniform vec4 uOff;uniform vec4 uGlass;uniform sampler2D uSky;uniform float uFire;
void main(){if(vP.y<uClip)discard;vec2 u=vU;vec3 c=vec3(0.);float on=vA.y;
if(uOff.x>0.){float k=uOff.x;vec2 d=u-.5;float sy=mix(1.,.004,smoothstep(0.,.35,k)),sx=mix(1.,.01,smoothstep(.3,.75,k));vec2 w=d/vec2(sx,sy);float ins=step(max(abs(w.x),abs(w.y)),.5);vec3 t=textureLod(uPages,vec3(w+.5,vA.x),2.).rgb;c=mix(t,vec3(1.),smoothstep(.1,.4,k))*ins*(1.+k*6.);c+=vec3(.8,.9,1.)*exp(-dot(d*vec2(1.33,1.),d*vec2(1.33,1.))*mix(200.,9000.,k))*uOff.y*3.;on=1.;}
else c=crt(u,vA,vCrop);
if(uSnow>0.){float s=h2(floor(u*vec2(300.,220.))+floor(uT*7.)*13.7);c=mix(c,vec3(s*s*1.1),uSnow*step(h2(vec2(floor(u.y*36.),floor(uT*5.))),uSnow*1.2));}
vec2 g=abs(u-.5)*2.;float edge=smoothstep(1.02,.93,pow(pow(g.x,14.)+pow(g.y,14.),1./14.));
float vig=1.-.32*dot(u-.5,u-.5)*2.;vec3 v=normalize(uCam-vP),n=normalize(vN),r=reflect(-v,n);float fr=.035+.5*pow(1.-max(dot(n,v),0.),4.);
vec3 e=c*on*2.1*vig*edge+vec3(.010,.011,.012)*edge;
vec3 env=vAmb.rgb*.35;if(uGlass.a>0.){vec3 rr=r;float t=(uGlass.z-vP.z)/max(rr.z,.02);vec2 w=(vP+rr*t).xy-uGlass.xy;vec2 q=vec2(abs(w.x)-1.1,abs(w.y)-.6);float m=smoothstep(.05,-.05,max(q.x,q.y))*smoothstep(.01,.03,abs(abs(w.x)-.38))*smoothstep(.01,.03,abs(w.y-.22));env+=m*(uFire>0.?vec3(.06,.035,.02)+texture(uSky,w*vec2(.42,.78)+.5).rgb*uFire:vec3(1.,.45,.1)*.6*uGlass.a);}
e+=env*fr*edge;o=vec4(fog(e,vP),1.);}`;
export const TV_F = COMMON + LIGHT + `uniform sampler2DArray uPages;in vec3 vP,vN,vL;flat in float vS;flat in vec4 vA,vAmb;out vec4 o;uniform float uClip;
void main(){if(vP.y<uClip)discard;vec3 n=normalize(vN),v=normalize(uCam-vP);vec3 alb=vec3(.042,.042,.047);float gl=.06;vec3 em=vec3(0.);
bool front=vS>4.5&&vS<6.5;
if(front&&vL.y<-.185){float x=abs(vL.x);if(x>.09&&x<.29&&vL.y<-.2&&vL.y>-.262){alb*=smoothstep(.3,.5,abs(fract(vL.y*110.)-.5)*2.)*.8+.2;}
if(x<.075&&vL.y<-.215&&vL.y>-.245){float b=smoothstep(.42,.36,abs(fract(vL.x*46.)-.5));alb=mix(alb,vec3(.09),b);}
float d=length(vL.xy-vec2(.305,-.232));em+=vec3(1.4,.05,.02)*smoothstep(.0055,.0035,d)*2.;}
vec2 c=vec2(clamp(vL.x,-.25,.25),clamp(vL.y-.035,-.19,.19));float d=length(vL.xy-vec2(0.,.035)-c);
vec3 glow=textureLod(uPages,vec3(.5+c.x*1.9,.5-c.y*2.4,vA.x),6.).rgb*vA.y;
if(vS>4.5)em+=glow*(alb*6.+.03)*exp(-d*34.)*(vS>5.5?2.2:.9);
vec3 q=lit(vP,n,v,alb,gl)+em+alb*vAmb.rgb*(1.+.6*n.z);float fr=pow(1.-max(dot(n,v),0.),4.);q+=vAmb.rgb*fr*.22;o=vec4(fog(q,vP),1.);}`;

export const FAC_V = `in vec3 a0,a1;in vec4 a2,a3,a4;out vec3 vP;flat out vec3 vN;flat out vec4 vA,vB,vO;uniform mat4 uVP;void main(){vec3 h=a3.xyz;vec3 s=vec3(sign(a0.x),step(0.,a0.y),sign(a0.z));float c=cos(a2.w),d=sin(a2.w);vec3 l=vec3(s.x*h.x,s.y*h.y,(s.z-1.)*h.z);vP=a2.xyz+vec3(c*l.x+d*l.z,l.y,-d*l.x+c*l.z);vec3 n=a1;vec3 an=abs(n);n=an.x>an.y&&an.x>an.z?vec3(sign(n.x),0,0):an.y>an.z?vec3(0,sign(n.y),0):vec3(0,0,sign(n.z));vN=n;vO=a2;vA=vec4(h,a3.w);vB=a4;gl_Position=uVP*vec4(vP,1.);}`;
export const FAC_F = COMMON + `in vec3 vP;flat in vec3 vN;flat in vec4 vA,vB,vO;out vec4 o;uniform sampler2D uWin;uniform vec4 uHole;uniform float uClip,uHouse,uSod,uGain;uniform vec4 uBlue;uniform float uHalo;
const vec2 CS=vec2(3.6,2.8);
vec3 pal(float i){float c=floor(i);return vec3(mod(c,2.),mod(floor(c/2.),2.),floor(c/4.));}
void main(){if(vP.y<uClip)discard;float c=cos(vO.w),s=sin(vO.w);vec3 d=vP-vO.xyz;vec3 l=vec3(c*d.x-s*d.z,d.y,s*d.x+c*d.z);vec3 rd=vP-uCam;float dist=length(rd);rd/=dist;vec3 r=vec3(c*rd.x-s*rd.z,rd.y,s*rd.x+c*rd.z);
float seed=vA.w;vec3 col;float sod=uSod*(.10+1.2*exp(-l.y*.075));vec3 sodc=vec3(1.,.47,.13);
if(abs(vN.y)>.5){col=vec3(.012)+sodc*.004;o=vec4(fog(col,vP),1.);return;}
bool side=abs(vN.x)>.5;vec2 u=side?vec2(l.z+vA.z*2.,l.y):vec2(l.x+vA.x,l.y);vec3 ray=side?vec3(r.z,r.y,-r.x*vN.x):vec3(r.x*vN.z,r.y,-r.z*vN.z);if(!side&&vN.z<0.)u.x=2.*vA.x-u.x;
vec2 g=u/CS,id=floor(g),f=fract(g);vec2 fw=fwidth(g);float w=max(fw.x,fw.y);
vec2 ps=u;float stain=fbm(ps*vec2(.5,.09)+seed*7.)*.7+fbm(ps*1.7)*.4;vec3 conc=vec3(.17,.165,.155)*(.45+.8*stain);
float seam=smoothstep(.0,.012+fw.x,min(f.x,1.-f.x))*smoothstep(.0,.014+fw.y,min(f.y,1.-f.y));conc*=mix(.55,1.,seam);
float slab=smoothstep(.10+fw.y,.10,f.y);conc*=1.+.5*slab;
bool blank=side&&(id.x<1.||abs(id.x-floor(vA.z*2./CS.x)*.5)<1.2);
vec2 a=vec2(.18,.30),b=vec2(.82,.77);vec2 aa=fw*.7+.002;float wx=smoothstep(a.x-aa.x,a.x+aa.x,f.x)*smoothstep(b.x+aa.x,b.x-aa.x,f.x),wy=smoothstep(a.y-aa.y,a.y+aa.y,f.y)*smoothstep(b.y+aa.y,b.y-aa.y,f.y);float win=wx*wy;if(w>.6)win=mix(win,.30,smoothstep(.6,1.2,w));if(blank)win=0.;
if(uHole.z>0.&&!side&&vN.z>0.&&id==uHole.xy&&f.x>a.x&&f.x<b.x&&f.y>a.y&&f.y<b.y&&seed<.5)discard;
float h=h2(id+seed*17.3+(side?91.:0.)),h_=h2(id*1.7+seed*3.1+5.);vec3 e=vec3(0.);float tv=0.;
if(vB.x>=0.&&!side&&vN.z>0.){vec4 t=texelFetch(uWin,ivec2(vB.xy+id),0);e=t.rgb*t.a*uGain;tv=t.a;}
float hs=uHouse*(tv>.0?0.:1.);
if(hs>0.){vec3 k=vec3(0.);if(h<.16)k=vec3(1.,.58,.24)*(.25+.5*h_);else if(h<.16+.5*uHouse){float q=floor(uT*.25*(1.+floor(h_*3.))+h_*40.);k=pal(1.+floor(h2(vec2(q,h_*91.))*7.))*(.35+.3*h_);}e+=k*min(uHouse*1.6,1.);}
vec3 ins=vec3(0.);float near=1.-smoothstep(.16,.4,w);
vec2 wp=(f-.5)*CS;vec3 bx=vec3(1.75,1.35,4.);vec3 po=vec3(wp.x,wp.y,0.);vec3 iv=1./max(abs(ray),vec3(1e-4));vec3 tt=vec3((ray.x>0.?bx.x-po.x:bx.x+po.x)*iv.x,(ray.y>0.?bx.y-po.y:bx.y+po.y)*iv.y,bx.z*iv.z);float t=min(tt.x,min(tt.y,tt.z));vec3 q=po+vec3(ray.xy,-abs(ray.z))*t;
float back=step(tt.z,min(tt.x,tt.y));vec3 src=vec3((h_-.5)*2.,-.6,-3.);vec3 lv=src-q;float fall=1./(1.+dot(lv,lv)*.35);vec3 nn=back>.5?vec3(0,0,1):tt.x<tt.y?vec3(-sign(ray.x),0,0):vec3(0,-sign(ray.y),0);
float sh=fall*(.35+.9*max(dot(normalize(lv),nn),0.))*1.7;float set=back*smoothstep(.36,.30,abs(q.x-src.x))*smoothstep(.29,.24,abs(q.y+.55));
float cur=smoothstep(.0,.03,abs(f.x-.5)-(.12+.24*h2(id+3.3+seed)));float net=.5+.5*sin(wp.x*70.);
vec3 inn=e*(sh*.9+set*2.6);inn=mix(inn,e*.34*(.7+.3*net)*(1.-abs(f.y-.4)),cur);
ins=mix(e*.75,inn,near);float mul=mix(1.,smoothstep(.008,.02,abs(abs(f.x-.5)-.105))*smoothstep(.01,.02,abs(f.y-.62)),near);ins*=mul;
float fr=.03+.5*pow(1.-abs(ray.z),4.);ins+=vec3(.02,.012,.008)*fr*3.+sodc*sod*.012;
vec2 dd=max(abs(f-vec2(.5,.535))-vec2(.32,.235),0.)*CS;float halo=exp(-length(dd)*3.4);
if(uHole.z>0.&&!side&&vN.z>0.&&id==uHole.xy&&seed<.5)halo*=uHalo;col=conc*(vec3(.012,.011,.013)+sodc*sod*.16+e*halo*.42);
if(uBlue.a>0.){vec3 bl=uBlue.xyz-vP;float bd=length(bl);float an=atan(bl.x,bl.z)+uBlue.a;float bm=pow(max(cos(an),0.),18.)+pow(max(-cos(an),0.),18.);col+=conc*vec3(.05,.2,1.)*bm*16./(1.+bd*bd*.0009);}
col=mix(col,ins,win);o=vec4(fog(col,vP),1.);}`;

export const GROUND_V = `in vec2 a0;out vec3 vP;uniform mat4 uVP;uniform vec4 uG;void main(){vP=vec3(a0.x*uG.x+uG.y,0.,a0.y*uG.x+uG.z);gl_Position=uVP*vec4(vP,1.);}`;
export const GROUND_F = COMMON + LIGHT + `in vec3 vP;out vec4 o;uniform sampler2D uRef;uniform vec2 uRes;uniform vec4 uWet;uniform vec4 uBlue;
void main(){vec3 v=normalize(uCam-vP);float dist=length(uCam-vP);float pud=smoothstep(.40,.62,fbm(vP.xz*uWet.y)+uWet.x);float gr=vn(vP.xz*uWet.z)*.5+vn(vP.xz*uWet.z*3.1)*.5;
vec3 n=normalize(vec3((vn(vP.xz*uWet.z*1.3)-.5)*.35*(1.-pud*.92),1.,(vn(vP.xz*uWet.z*1.3+9.)-.5)*.35*(1.-pud*.92)));
vec2 s=gl_FragCoord.xy/uRes;float rough=mix(1.,.16,pud);vec3 rf=vec3(0.);float ws=0.;for(int i=0;i<9;i++){float k=(float(i)-4.)/4.;vec2 q=s+vec2(n.x*.05,n.z*.05+k*.055*rough)+vec2((h2(gl_FragCoord.xy+float(i))-.5)*.012*rough,0.);float w=exp(-k*k*2.);rf+=texture(uRef,q).rgb*w;ws+=w;}rf/=ws;
float fr=.04+.96*pow(1.-max(v.y,0.),5.);fr=mix(fr*.55,min(fr*1.1+.05,1.),pud);vec3 alb=vec3(.045,.044,.045)*(.5+gr)*(1.-pud*.5);
if(uWet.w>0.){vec2 g=abs(fract(vP.xz/uWet.w)-.5);alb*=1.-.5*smoothstep(.485,.497,max(g.x,g.y));}
vec3 c=lit(vP,n,v,alb,.04)+rf*fr*1.25;if(uBlue.a>0.){vec3 bl=uBlue.xyz-vP;float an=atan(bl.x,bl.z)+uBlue.a;float bm=pow(max(cos(an),0.),14.)+pow(max(-cos(an),0.),14.);c+=vec3(.05,.2,1.)*bm*(.6*gr+.2)*1.6/(1.+dot(bl,bl)*.006);}
o=vec4(fog(c,vP),1.);}`;
export const SKY_F = `in vec2 vUv;out vec4 o;` + COMMON + `uniform vec3 uX,uY,uZ;uniform vec2 uTan;uniform vec4 uSkyA;uniform vec3 uSkyB;uniform float uFire;uniform sampler2D uSky;uniform vec4 uSkyG;
void main(){vec2 q=(vUv*2.-1.)*uTan;vec3 d=normalize(uX*q.x+uY*q.y-uZ);float h=max(d.y,0.);vec3 c=mix(uSkyB,uSkyA.rgb,exp(-h*5.));if(uSkyA.a>0.){vec2 p=d.xz/(d.y+.12);float cl=fbm(p*1.3+uT*.004)*.9+fbm(p*4.)*.25;c+=uSkyA.rgb*smoothstep(.42,.95,cl)*uSkyA.a*exp(-h*1.4);float az=(d.x/max(-d.z,.05)-uSkyG.w)*1.6;c+=uSkyG.rgb*(.15+smoothstep(.3,.8,cl))*exp(-az*az)*exp(-(h-.32)*(h-.32)*9.)*step(d.z,0.);}
o=vec4(c,1.);}`;
export const GLOW_V = `in vec2 a0;in vec4 a1,a2,a3;out vec2 vQ;out vec4 vC;out float vK;uniform mat4 uVP;uniform vec3 uCam,uX,uY;void main(){vec3 A=a1.xyz,B=a2.xyz,ax=B-A;float L=length(ax);vec3 p;vec2 q=a0;if(L<.0005){p=A+uX*q.x*a1.w+uY*q.y*a1.w;vK=0.;}else{float t=q.y*.5+.5;vec3 m=mix(A,B,t);vec3 sd=normalize(cross(ax,uCam-m));p=m+sd*q.x*mix(a1.w,a2.w,t);vK=1.;}vQ=q;vC=a3;gl_Position=uVP*vec4(p,1.);}`;
export const GLOW_F = `in vec2 vQ;in vec4 vC;in float vK;out vec4 o;void main(){float a;if(vK<.5){float r=length(vQ);a=(exp(-r*r*vC.a)-exp(-vC.a));a+=smoothstep(.16,.10,r)*2.*step(4.,vC.a);}else{float t=vQ.y*.5+.5;a=pow(max(1.-abs(vQ.x),0.),1.5)*pow(1.-t,vC.a)*smoothstep(0.,.02,t);}o=vec4(vC.rgb*max(a,0.),0.);}`;
export const DOWN_F = `in vec2 vUv;out vec4 o;uniform sampler2D uA;uniform vec2 uPx;uniform float uTh;void main(){vec3 c=texture(uA,vUv).rgb*4.;c+=texture(uA,vUv+uPx*vec2(1,1)).rgb+texture(uA,vUv+uPx*vec2(-1,1)).rgb+texture(uA,vUv+uPx*vec2(1,-1)).rgb+texture(uA,vUv+uPx*vec2(-1,-1)).rgb;c/=8.;if(uTh>0.){float l=max(c.r,max(c.g,c.b));c=min(c,vec3(12.))*smoothstep(uTh*.4,uTh*1.6,l);}o=vec4(c,1.);}`;
export const UP_F = `in vec2 vUv;out vec4 o;uniform sampler2D uA,uB;uniform vec2 uPx;uniform float uK;void main(){vec3 c=texture(uA,vUv).rgb*4.;c+=(texture(uA,vUv+uPx*vec2(1,0)).rgb+texture(uA,vUv+uPx*vec2(-1,0)).rgb+texture(uA,vUv+uPx*vec2(0,1)).rgb+texture(uA,vUv+uPx*vec2(0,-1)).rgb)*2.;c+=texture(uA,vUv+uPx*vec2(1,1)).rgb+texture(uA,vUv+uPx*vec2(-1,1)).rgb+texture(uA,vUv+uPx*vec2(1,-1)).rgb+texture(uA,vUv+uPx*vec2(-1,-1)).rgb;o=vec4(texture(uB,vUv).rgb+c/16.*uK,1.);}`;
export const POST_F = `in vec2 vUv;out vec4 o;uniform sampler2D uA,uB;uniform sampler2DArray uPages;uniform float uT,uBloom,uVhs,uSplit,uGrain,uExp,uSubA,uFade,uInv;uniform vec2 uRes;uniform vec4 uSub;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec3 tm(vec3 x){x=max(x,0.);float m=max(x.r,max(x.g,x.b));vec3 y=x/(1.+m*.42);float k=smoothstep(1.,6.,m);y=mix(y,vec3(dot(y,vec3(.33))),k*.35);return clamp(y*1.32,0.,1.);}
void main(){vec2 u=vUv;float ln=floor(u.y*240.);
if(uVhs>0.){float b=fract(uT*.21);float d=abs(fract(u.y-b+.5)-.5);float tr=smoothstep(.09,.0,d)+smoothstep(.05,.0,abs(fract(u.y-b*2.3+.5)-.5));u.x+=(h2(vec2(ln,floor(uT*6.)))-.5)*.09*tr*uVhs+sin(u.y*9.+uT)*.004*uVhs;u.y+=(h2(vec2(floor(uT*3.),1.))-.5)*.012*uVhs;}
vec2 c0=u-.5;vec2 s=c0*uSplit;vec3 c=vec3(texture(uA,u+s).r,texture(uA,u).g,texture(uA,u-s).b);vec3 bl=texture(uB,u).rgb;c+=bl*uBloom;
if(uVhs>0.){float b=fract(uT*.21);float d=abs(fract(u.y-b+.5)-.5);float n=h2(vec2(floor(u.x*160.),ln+floor(uT*9.)*7.));c=mix(c,vec3(dot(c,vec3(.33))),.25*uVhs);c+=step(.93-.35*smoothstep(.07,.0,d),n)*smoothstep(.11,.0,d)*uVhs*1.1;}
c*=1.-dot(c0,c0)*.55;c=tm(c*uExp);c=pow(c,vec3(1./1.9));
if(uSubA>0.){vec2 q=(vec2(vUv.x,1.-vUv.y)-uSub.xy)/uSub.zw;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){vec4 t=textureGrad(uPages,vec3(q,11.),dFdx(q),dFdy(q));c=mix(c,t.rgb*.94,t.a*uSubA);}}
c+=(h2(gl_FragCoord.xy+fract(uT)*91.)-.5)*uGrain*(1.-.5*c);c=mix(c,1.-c,uInv);o=vec4(c*uFade,1.);}`;
export const FIRE_F = `in vec2 vUv;out vec4 o;uniform vec4 uB[6];uniform vec4 uBc[6];float h(float n){return fract(sin(n*127.1+74.7)*43758.5453);}
void main(){vec2 p=(vUv-.5)*vec2(2.2,1.2);vec3 c=vec3(.008,.009,.02)*(1.2-vUv.y);for(int b=0;b<6;b++){float f=uB[b].z;if(f<=0.)continue;vec2 o0=uB[b].xy;vec3 cl=uBc[b].rgb;float s=uBc[b].a;
if(f<.2){float y=mix(-.7,o0.y,1.-pow(1.-f/.2,2.));vec2 q=(p-vec2(o0.x,y))*vec2(1.,.35);c+=vec3(1.,.7,.35)*.00045/(dot(q,q)+.00012);}
else{float g=(f-.2)/.8,R=uB[b].w;c+=cl*exp(-dot(p-o0,p-o0)*9.)*.5*exp(-g*9.);for(int i=0;i<44;i++){float u=h(s+float(i)*1.31)*2.-1.,a=h(s+float(i)*2.17)*6.283,k=sqrt(1.-u*u);float r=R*(1.-pow(1.-g,3.2));vec2 q=p-o0-vec2(cos(a)*k,u)*r+vec2(0.,g*g*.16);float tw=.6+.4*sin(g*70.+float(i));c+=mix(vec3(1.),cl,smoothstep(0.,.25,g))*.0005/(dot(q,q)+.00009)*pow(1.-g,1.5)*tw;}}}
o=vec4(min(c,vec3(1.)),1.);}`;
