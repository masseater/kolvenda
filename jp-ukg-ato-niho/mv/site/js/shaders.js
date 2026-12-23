export const HEAD = `#version 300 es
precision highp float;precision highp int;precision highp sampler2D;
`;
export const NOISE = `
float h11(float n){return fract(sin(n*127.1)*43758.5453);}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h22(vec2 p){float n=h21(p);return vec2(n,h21(p+n*17.3+3.1));}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+vec2(17.,9.);a*=.5;}return s;}
`;
export const VS_G = HEAD + `
layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec2 aU;layout(location=3) in vec2 aM;
uniform mat4 VP,M;uniform float mir;uniform sampler2D mats;
out vec3 wp;out vec3 nw;out vec2 uv;flat out float rid;flat out vec4 iL,iS,pr;
void main(){vec4 w=M*vec4(aP,1.);wp=w.xyz;nw=mat3(M)*aN;uv=aU;rid=aM.y;int m=int(aM.x+.5);
iL=texelFetch(mats,ivec2(m,0),0);iS=texelFetch(mats,ivec2(m,1),0);pr=texelFetch(mats,ivec2(m,2),0);
w.y*=mir;gl_Position=VP*w;}`;
export const FS_G = HEAD + NOISE + `
in vec3 wp;in vec3 nw;in vec2 uv;flat in float rid;flat in vec4 iL,iS,pr;
layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;layout(location=2) out vec4 o2;
uniform vec3 eye,sun;uniform vec2 res;uniform float mir,ridO,time,rain,wet,key;
uniform sampler2D tex,rC,rE;uniform vec4 fogI;uniform vec2 fogP;
uniform vec4 red[6];uniform vec4 warm[6];uniform vec4 trn[2];uniform vec4 lampA;uniform vec4 tint;uniform vec4 amb;
float trainLight(vec3 p,vec3 n){float s=0.;for(int i=0;i<2;i++){vec4 t=trn[i];if(t.w<=0.)continue;
 float side=p.z-t.y,az=abs(side)-1.4;if(az<0.)continue;
 float u=(p.x-t.x)*t.z;if(u<-1.||u>t.w+1.)continue;
 float q=fract(u/2.5);float win=smoothstep(.04,.12,q)*smoothstep(.96,.86,q)*step(0.,u)*step(u,t.w);
 float soft=clamp(az/9.,0.,1.);win=mix(win,.72,soft*.8);
 float fall=1./(1.+az*az*.055);float low=smoothstep(4.6,.4,p.y);
 float nn=clamp(-sign(side)*n.z*.8+.35+n.y*.25,0.,1.);s+=win*fall*low*nn;}return s;}
void main(){
 if(mir<0.&&wp.y<.004)discard;
 int ty=int(pr.x+.5);vec3 n=normalize(nw);vec3 vd=eye-wp;float dist=length(vd);if(dot(n,vd)<0.&&ty!=2)n=-n;
 vec4 L=iL,S=iS;float lw=pr.y;vec2 em=vec2(0.);float rd=mod(rid+ridO,65000.);bool lit=true;
 if(ty==1||ty==3){vec4 t=texture(tex,uv);if(ty==3&&t.a>.99&&t.r>.99&&t.b>.99)discard;L=t;S=t+vec4(.10,0.,0.,.14);if(ty==3||iL.x>.5){float w=iS.x>.5?step(t.r,.3)*step(t.a,.12):step(.3,t.b)*step(t.r,.12)*step(t.a,.2);em.y=w*pr.z;if(w>.5)S=L;}}
 if(ty==10){S=L;em.y=pr.z;lit=false;}
 if(ty==11){S=L;em.x=pr.z;lit=false;}
 if(ty==4){vec4 t=texture(tex,uv);float a=t.r;if(a<.5)discard;}
 if(ty==7){float a=lampA[int(uv.x+.5)];L=mix(tint.a>=0.?tint:iL,vec4(0.,1.,.28,0.),a);S=L;em.x=a*pr.z;lit=false;}
 if(ty==8){L=mix(L,tint,tint.a>=0.?1.:0.);S=L;}
 if(ty==9){vec4 t=texture(tex,uv);float a=t.r;L=mix(iL,vec4(0.,1.,.25,0.),a*lampA[int(iS.x+.5)]);S=L;em.x=a*lampA[int(iS.x+.5)]*pr.z;lit=false;}
 if(ty==5){float f=uv.x*pr.w;float w=fwidth(f);float s=abs(fract(f)-.5)*2.;float ln=(1.-smoothstep(.10,.10+w*2.,1.-s))*clamp(1.-w*2.2,0.,1.);L.w=max(L.w,ln*.8);S.w=max(S.w,ln*.9);}
 float nl=dot(n,sun);float wob=(vn(wp.xy*3.+wp.z*2.)-.5)*.10;
 float k=smoothstep(-.04,.04,nl+wob);vec4 ink=lit?mix(S,L,k):L;
 if(ty==2){
  float pd=fbm(wp.xz*vec2(.55,.8)+3.7);float puddle=smoothstep(.50,.53,pd)*step(abs(wp.x),3.4);
  float gr=vn(wp.xz*38.)*.5+vn(wp.xz*9.)*.5;
  vec2 s=gl_FragCoord.xy/res;float graze=1.-abs(vd.y)/dist;
  float rp=0.;vec2 rn=vec2(0.);
  if(rain>.01)for(int i=0;i<2;i++){vec2 g=wp.xz*(1.6+float(i)*.9)+float(i)*7.7;vec2 c=floor(g);vec2 h=h22(c);float ph=fract(time*1.15+h.x*7.3+h.y*3.);float on=step(h21(c+floor(time*1.15+h.x*7.3+h.y*3.)),rain*.62);vec2 d=fract(g)-.5-(h-.5)*.4;float r=length(d);float R=ph*.42;float rg=smoothstep(.030,.012,abs(r-R))*(1.-ph)*on;rp=max(rp,rg);rn+=normalize(d+1e-4)*rg;}
  float am=mix(.020,.0045,puddle);float zz=vn(vec2(wp.x*1.4,wp.z*9.)+time*.12)-.5;float z2=vn(vec2(wp.x*5.,wp.z*30.))-.5;
  vec2 off=vec2((zz*1.6+z2*.8)*am*1.3,0.)+rn*.012;
  vec4 rc=vec4(0.);vec2 re=vec2(0.);float ws=0.;
  for(int i=0;i<6;i++){float f=(float(i)-2.5)/2.5;float w=1.-abs(f)*.6;vec2 q=s+off*(1.+f*.5)+vec2(0.,f*mix(.050,.004,puddle)*graze);rc+=texture(rC,q)*w;re+=texture(rE,q).xy*w;ws+=w;}rc/=ws;re/=ws;
  float fr=mix(.30,.92,pow(graze,3.));float mx=wet*mix(fr*mix(.55,.95,smoothstep(.35,.75,gr*.6+pd*.5)),.93,puddle);
  vec4 base=ink;base.w+=(step(.72,gr)*.10+step(gr,.22)*-.06);
  vec4 rr=rc;rr.x=min(1.,rr.x*.92+.06);rr.w=min(1.,rr.w+.05);
  ink=mix(base,rr,mx);em+=re*mx*.55;
  ink*=1.-rp*.55;lw=0.;
  float e=smoothstep(.5,.5+fwidth(pd)*1.6,pd)-smoothstep(.503+fwidth(pd)*.4,.506+fwidth(pd)*2.4,pd);ink.w=max(ink.w,clamp(e,0.,1.)*.35*step(abs(wp.x),3.4)*wet);
 }
 if(ty==12){float d1=vn(wp.xy*vec2(11.,15.)+wp.z*7.),d2=vn(wp.xy*vec2(27.,38.)+wp.z*17.);k=smoothstep(-.35,.6,nl);float q=step(.52,d1*.6+d2*.4+k*.28-.12);ink=mix(S,L,q);lw*=.6;}
 if(ty==13){float h1=vn(vec2(uv.x*64.,uv.y*2.6+rid)),h2=vn(vec2(uv.x*150.,uv.y*4.));float q=smoothstep(.70,.74,h1*.7+h2*.3)*smoothstep(.0,.25,uv.y)*smoothstep(1.,.7,uv.y)*step(.0,nl+.5);ink=mix(ink,vec4(.86,0.,0.,.42),q*.85);}
 vec4 own=ink;float bk=lit&&ty!=2?smoothstep(.6,8.,wp.y)*.34:0.;
 if(lit){ink=mix(ink,vec4(1.,ink.y*.75,ink.z*.55,1.),vec4(min(1.,amb.x+bk*amb.y),amb.y,amb.y,amb.w+bk*.35*amb.y));ink.x+=(1.-ink.x)*bk*.35*(1.-amb.y);}
 float wa=0.,ra=0.;
 for(int i=0;i<6;i++){vec4 l=warm[i];if(l.w<=0.)continue;vec3 d=l.xyz-wp;float r2=dot(d,d);wa+=l.w*clamp(dot(n,normalize(d))*.75+.25,0.,1.)/(1.+r2*.22);}
 for(int i=0;i<6;i++){vec4 l=red[i];if(l.w<=0.)continue;vec3 d=l.xyz-wp;float r2=dot(d,d);ra+=l.w*clamp(dot(n,normalize(d))*.85+.15,0.,1.)/(1.+r2*.30)*smoothstep(.12,.9,r2);}
 wa+=trainLight(wp,n);
 if(lit){
  float g=ty==2?1.:0.;
  float w1=mix(smoothstep(.16,.20,wa+wob*.4)*.55+smoothstep(.44,.50,wa+wob*.6)*.45,clamp(wa*1.25,0.,1.),g*.8);
  float r1=mix(smoothstep(.10,.60,ra+wob*.4),clamp(ra*1.25,0.,1.),g*.8);
  vec4 wi=vec4(own.x*.72,own.y,min(1.,own.z+.26*(1.-own.y)),own.w*.78),ri=vec4(own.x*.40,min(1.,max(own.y,.86)),min(1.,own.z+.12),own.w*.72);
  ink=mix(ink,wi,clamp(w1,0.,1.));ink=mix(ink,ri,clamp(r1*.88,0.,1.));
 }
 float f=1.-exp(-max(0.,dist-fogP.x)*fogP.y);f=floor(f*7.+.5+(vn(wp.xy*.3)-.5)*.5)/7.;f=mix(f,1.-exp(-max(0.,dist-fogP.x)*fogP.y),.5);
 if(ty!=2||dist>30.)ink=mix(ink,fogI,clamp(f*(1.-clamp(em.x+em.y,0.,1.)*.75),0.,1.));
 em*=mix(1.,.45,f);

 o0=clamp(ink,0.,1.);
 float dl=clamp(log2(1.+dist)/8.,0.,1.);
 o1=vec4(floor(mod(rd,256.))/255.,floor(rd/256.)/255.,dl,lw*clamp(26./dist,.12,1.));
 o2=vec4(clamp(em,0.,1.),0.,1.);
}`;
export const VS_F = HEAD + `layout(location=0) in vec2 a;out vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}`;
export const FS_SKY = HEAD + NOISE + `
in vec2 v;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;layout(location=2) out vec4 o2;
uniform mat4 IVP;uniform vec3 eye;uniform vec4 s0,s1,s2;uniform vec4 cl;uniform float mir,time;
void main(){vec4 a=IVP*vec4(v*2.-1.,1.,1.);vec3 d=normalize(a.xyz/a.w-eye);d.y*=mir;
 float e=d.y+(.012*(vn(d.xz*6.)-.5));vec4 c=mix(s0,s1,smoothstep(-.02,cl.x,e));c=mix(c,s2,smoothstep(cl.x,cl.y,e));
 float az=atan(d.x,-d.z);vec2 q=vec2(az*2.2+time*.004,e*11.);float n=fbm(q*vec2(1.,1.)+vec2(3.,cl.w));float n2=fbm(q*vec2(1.7,1.4)+vec2(9.,2.+cl.w));
 float b1=smoothstep(.54,.56,n)*smoothstep(.0,.06,e)*smoothstep(.75,.35,e);float b2=smoothstep(.60,.615,n2)*smoothstep(.02,.08,e)*smoothstep(.65,.3,e);
 c.x*=1.-b1*.22*cl.z;c.w*=1.-b1*.35*cl.z;c.x*=1.-b2*.20*cl.z;c.y*=1.+b2*.5*cl.z;
 o0=clamp(c,0.,1.);o1=vec4(0.,0.,1.,0.);o2=vec4(0.,0.,0.,1.);}`;
export const FS_BLUR = HEAD + `in vec2 v;out vec4 o;uniform sampler2D s;uniform vec2 d;void main(){vec4 c=texture(s,v)*.196;c+=(texture(s,v+d*1.41)+texture(s,v-d*1.41))*.175;c+=(texture(s,v+d*3.29)+texture(s,v-d*3.29))*.121;c+=(texture(s,v+d*5.18)+texture(s,v-d*5.18))*.065;c+=(texture(s,v+d*7.06)+texture(s,v-d*7.06))*.041;o=c;}`;
export const FS_TEX = HEAD + NOISE + `in vec2 v;out vec4 o;
float per(vec2 p,vec2 r){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
#define Q(a) h21(mod(i+a,r))
 return mix(mix(Q(vec2(0,0)),Q(vec2(1,0)),f.x),mix(Q(vec2(0,1)),Q(vec2(1,1)),f.x),f.y);}
float pf(vec2 u,vec2 r){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*per(u*r,r);r*=2.;a*=.5;}return s;}
void main(){vec2 u=v;
 float w=pf(u,vec2(2.,3.));float gy=u.y*26.+w*7.5;float ring=abs(fract(gy)-.5)*2.;float fine=pf(u+vec2(0.,w*.05),vec2(3.,160.));
 float wood=.55*smoothstep(.1,.95,ring)+.45*fine;
 float bar=0.;for(int i=0;i<9;i++){vec2 c=h22(vec2(float(i),3.));vec2 d=abs(u-c);d=min(d,1.-d);vec2 sd=u-c;sd-=floor(sd+.5);float r=length(sd);float R=.10+.16*h11(float(i)+5.);float an=atan(sd.y,sd.x);float a=smoothstep(R,R*.6,r)*smoothstep(.02,.05,r);bar+=a*(.5+.5*sin((r*420.+sin(an*3.+float(i))*3.)))*step(.45,per(vec2(an*.95+3.,r*40.),vec2(6.,40.)));}
 float fib=pf(u,vec2(90.,24.))*.5+pf(u.yx+.3,vec2(70.,20.))*.5;float sp=pf(u,vec2(220.));
 o=vec4(wood,clamp(bar,0.,1.),fib,sp);}`;
export const FS_POST = HEAD + NOISE + `
in vec2 v;out vec4 o;
uniform sampler2D g0,g1,e1,e2,pt,ovC,ovK,pm;uniform vec2 res;uniform vec4 pic;uniform float time,seed,beat,lineW,bleed,rainA,keyA,ichi,shake,gloom,slope,inv,desk;
uniform vec4 gain,wipe,reg,ovP;uniform vec3 T0,T1,T2,T3,paper;uniform vec4 flat4;uniform float flatA,ovA,zoomB,fadeP;uniform vec2 zc;
vec2 px;
float dens(float a,float w,float f){return a;}
vec4 G(vec2 u){return texture(g0,clamp(u,.001,.999));}
float idd(vec4 a,vec4 b){return step(.0015,abs(a.r-b.r)+abs(a.g-b.g));}
float reveal(float w,vec2 u,float s){if(w>=1.)return 1.;if(w<=0.)return 0.;float d=u.x*.55+(1.-u.y)*.45;float n=fbm(u*vec2(5.,9.)+s)*.34+vn(u*vec2(90.,14.)+s)*.10;return smoothstep(0.,.06,w*1.55-d-n);}
void main(){
 vec2 fr=v*res;vec2 u=(v-pic.xy)/pic.zw;vec4 pg=texture(pt,fr/1450.+.13);float fib=pg.z,spk=pg.w;
 vec3 pap=paper*(.965+.07*fib)*(1.-.05*smoothstep(.62,.8,spk));
 vec2 ed=step(.0001,pic.x+pic.y)*vec2(vn(vec2(fr.y*.05,3.))-.5,vn(vec2(fr.x*.05,9.))-.5)*2.2/res;vec2 ue=(v+ed-pic.xy)/pic.zw;
 float inside=step(0.,ue.x)*step(ue.x,1.)*step(0.,ue.y)*step(ue.y,1.);
 px=1./(res*pic.zw);float S=res.y*pic.w/1080.;
 vec2 as=vec2(res.x*pic.z/(res.y*pic.w),1.);vec2 w1=(vec2(vn(u*as*34.+seed),vn(u*as*34.+seed+40.))-.5)*2.6*S*px+(vec2(vn(u*as*140.+seed),vn(u*as*140.+seed+9.))-.5)*1.1*S*px;
 vec2 uu=u;if(zoomB!=0.)uu=zc+(u-zc)*(1.-zoomB);
 if(bleed>0.){vec2 f=vec2(fbm(u*as*5.+vec2(time*.10,seed)),fbm(u*as*5.+vec2(seed+9.,time*.09)))-.5;vec2 f2=vec2(fbm(u*as*19.+3.),fbm(u*as*19.+31.))-.5;uu+=(f*.16+f2*.045)*bleed/as;}
 vec2 R0=reg.xy*S*px,R1=reg.zw*S*px;
 vec2 ub=uu+w1+R0,ur=uu+w1*.8+R1,uy=uu+w1*.9-R1*.7+R0*.3,uk=uu+w1*.6;
 vec4 ink;
 if(bleed>.02){vec4 a=vec4(0.);for(int i=0;i<8;i++){float an=float(i)*2.4;float r=sqrt((float(i)+.5)/8.)*bleed*30.*S;vec2 q=vec2(cos(an),sin(an))*r*px*(.5+vn(u*as*24.+float(i)));a.x+=G(ub+q).x;a.y+=G(ur+q*1.5).y;a.z+=G(uy+q*1.3).z;a.w+=G(uk+q*.8).w;}ink=a/8.;}
 else ink=vec4(G(ub).x,G(ur).y,G(uy).z,G(uk).w);
 vec4 c=texture(g1,uk);float lw=lineW*S*(.72+.75*vn(u*as*22.+seed*.3));float ek=0.,wt=0.;
 for(int i=0;i<8;i++){float a=float(i)*.7854+.39;vec2 q=uk+vec2(cos(a),sin(a))*px*lw;vec4 t=texture(g1,q);float l=t.b<c.b?t.a:c.a;float d=idd(t,c)*max(l,0.);ek+=d;}
 ek=smoothstep(.6,2.6,ek)*keyA*mix(1.,.62,smoothstep(.35,.75,c.b));ek*=.80+.35*smoothstep(.3,.6,vn(u*as*60.+seed));ek=min(ek,.94);
 vec2 g=texture(e1,uu).xy*.9+texture(e2,uu).xy*1.15;g=1.-exp(-g*1.5);
 ink.x*=1.-clamp(g.x*.80+g.y*.62,0.,.95);ink.w*=1.-clamp(g.x*.55+g.y*.55,0.,.9);ink.y=max(ink.y,min(1.,ink.y+g.x*.78));ink.z=min(1.,ink.z+g.y*.42+g.x*.10);
 ink=mix(ink,flat4,flatA);ek*=1.-flatA;
 float rn=0.;
 if(rainA>.003){for(int i=0;i<4;i++){float fi=float(i);float sc=70.+fi*46.;vec2 q=u*as;q.x+=q.y*(slope+.012*fi);float ci=floor(q.x*sc);float h=h11(ci+fi*91.+3.);float sp=(2.1+h*1.3)*(1.-fi*.12);float y=q.y*(.72+fi*.22)+time*sp+h*17.;float cy=floor(y);float on=step(h21(vec2(ci,cy+fi*13.)),rainA*(.17+.05*fi));float ln=.16+.40*h21(vec2(cy,ci));float fy=fract(y);float dx=abs(fract(q.x*sc)-.5)/sc*res.y*pic.w;float th=(1.25-fi*.18)*S;rn=max(rn,on*step(fy,ln)*smoothstep(th+.6,th-.35,dx)*(.95-fi*.17));}}
 ink=mix(ink,ink*vec4(.34,.5,.5,.22),rn);ek*=1.-rn*.8;
 float tp=smoothstep(1.-ichi*.42,1.,u.y+(vn(vec2(u.x*3.,seed))-.5)*.03);ink.x=min(1.,ink.x+tp*.55);ink.w=min(1.,ink.w+tp*.50*step(.001,ichi));
 vec4 rv=vec4(reveal(wipe.x,u,1.),reveal(wipe.y,u,5.),reveal(wipe.z,u,11.),reveal(wipe.w,u,23.));
 ink*=rv*gain*inside;ek*=rv.w*gain.w*inside;
 vec2 oq=(v-ovP.xy)/ovP.zw,op=1./(res*ovP.zw)*S;vec2 ow=w1/px*op*.45,ovb=oq+ow+reg.xy*op,ovr=oq+ow+reg.zw*op,ovy=oq+ow+(reg.xy*.3-reg.zw*.7)*op,ovk=oq+ow*.7;float oin=step(0.,oq.x)*step(oq.x,1.)*step(0.,oq.y)*step(oq.y,1.);
 vec4 oc=vec4(texture(ovC,ovr).r,texture(ovC,ovy).g,texture(ovC,ovb).b,0.)*oin;float oa=texture(ovC,ovk).a*oin;vec3 oa3=vec3(texture(ovC,ovr).a,texture(ovC,ovy).a,texture(ovC,ovb).a)*oin;oc*=vec4(gain.y,gain.z,gain.x,1.);
 ink.y=ink.y*(1.-oa3.x*ovA)+oc.x*ovA;ink.z=ink.z*(1.-oa3.y*ovA)+oc.y*ovA;ink.x=ink.x*(1.-oa3.z*ovA)+oc.z*ovA;ink.w=ink.w*(1.-oa*ovA)+texture(ovK,ovk).a*oin*ovA;ek*=1.-oa*ovA;
 if(flatA>.5)ink=mix(ink,ink*vec4(.45,.62,.62,.35),rn*.8);
 ink.w=max(ink.w,ek);
 if(inv>0.){ink=mix(ink,vec4(1.-ink.x*.9,ink.y,ink.z*.5,max(0.,.75-ink.w)),inv);}
 vec2 ps=fr/(1250.*max(S,.45));
 vec4 pa=texture(pt,ps+seed*.37),pb=texture(pt,ps.yx*.83+seed*.71+.2),pc=texture(pt,ps*1.21+seed*.13+.6),pd=texture(pt,ps*.93+seed*.59+.4);
 ink.x*=1.-(.13*(1.-pa.x)+.035*pa.y+.10*smoothstep(.5,.85,pa.w))*smoothstep(.1,.5,ink.x);
 ink.y*=1.-(.14*(1.-pc.x)+.10*smoothstep(.55,.85,pc.w));
 ink.z*=1.-(.16*(1.-pb.x)+.08*pb.w);
 ink.w*=1.-(.13*(1.-pd.x)+.05*pa.y*step(ek,.5)+.10*smoothstep(.55,.85,pd.w));
 ink=clamp(ink+(fib-.5)*.05*step(.02,ink),0.,1.);
 float gl0=mix(1.,.86,gloom);
 vec3 col=pap;col*=mix(vec3(1.),T0,pow(ink.x,1.15));col*=mix(vec3(1.),T2,ink.z);col*=mix(vec3(1.),T1,ink.y);col*=mix(vec3(1.),T3,pow(ink.w,1.1));
 float em=(texture(pt,(fr+vec2(1.2,1.2))/1450.+.13).z-fib)*.55;col*=1.+em*.18;
 float mg=1.-inside;vec2 q=(v-(pic.xy+pic.zw*.5));float edge=smoothstep(0.,.0035,min(min(u.x,1.-u.x)*pic.z*res.x/res.y,min(u.y,1.-u.y)*pic.w));col*=mix(.90,1.,mix(1.,edge,inside*step(.001,pic.x+pic.y)));
 col=mix(col,pap*vec3(.03,.035,.06),fadeP);
 col+=(h21(fr+time)-.5)/255.;o=vec4(col,1.);}`;
