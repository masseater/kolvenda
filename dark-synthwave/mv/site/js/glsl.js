export const COMMON = `#version 300 es
precision highp float;
uniform vec2 R;
uniform vec3 ro,ta;
uniform float fov,roll,T,S,K,N,B,C,Lv,Lp,dark;
uniform vec4 u0,u1,u2,u3;
uniform vec4 nt[16];
uniform float lit[16];
out vec4 oo;
vec4 o;
#define sat(x) clamp(x,0.,1.)
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.;a*=.5;}return s;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
float box(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
float box2(vec2 p,vec2 b){vec2 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,q.y),0.);}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 pa=p-a,ba=b-a;return length(pa-ba*sat(dot(pa,ba)/dot(ba,ba)))-r;}
float cyl(vec3 p,float r,float h){vec2 d=vec2(length(p.xz)-r,abs(p.y)-h);return min(max(d.x,d.y),0.)+length(max(d,0.));}
vec2 lamp(vec3 p){
  float r=length(p.xz),ax=abs(p.x),y=p.y;
  float bb=max(max(r-.36,y-1.04),-.02-y);
  if(bb>.25)return vec2(bb,2.);
  float tank=max(r-.215+.13*smoothstep(.10,.17,y),abs(y-.085)-.085)*.8;
  tank=max(tank,-(length(vec2(r-.232,y-.05))-.026));
  float ca=atan(p.x,p.z);
  float hood=max(r-mix(.185,.045,smoothstep(.79,.93,y))-.008*step(0.,sin(ca*16.)),abs(y-.86)-.07)*.7;
  float vent=max(r-.085,abs(y-.74)-.07);
  float plate=max(r-.135,abs(y-.665)-.015);
  float knob=length(vec3(r,y-.945,0.))-.03;
  float m=min(min(min(tank,hood),min(vent,plate)),knob);
  vec2 q=vec2(ax,y);
  vec2 A=vec2(.17,.06),B=vec2(.29,.17),C=vec2(.29,.58),E=vec2(.08,.76);
  #define SG(a,b) length(q-a-(b-a)*sat(dot(q-a,b-a)/dot(b-a,b-a)))
  float tb=smin(smin(SG(A,B),SG(B,C),.05),SG(C,E),.05);
  m=min(m,length(vec2(tb,p.z))-.019);
  float bail=max(length(vec2(length((q-vec2(0,.58))*vec2(1.,.72))-.31,p.z))-.010,.58-y);
  vec3 g=(p-vec3(0,.41,0))/vec3(.205,.265,.205);
  float gl=(length(g)-1.)*.2;
  gl=max(gl,abs(y-.41)-.24);
  vec2 o=vec2(m,2.);
  if(bail<o.x)o=vec2(bail,3.);
  if(gl<o.x)o=vec2(gl,4.);
  return o;
}
#define HEADY 1.66
vec3 headP(vec3 p,float id,float sing){
  float sw=(h1(id*3.7)-.5)*.07+.028*sin(T*.3927+id*2.1);
  p.xy=rot(sw*sat(p.y*.6))*p.xy;
  vec3 q=p-vec3(0,HEADY,0);
  q.yz=rot(-.05-.20*sing+(h1(id*5.1)-.5)*.10)*q.yz;
  q.xy=rot((h1(id*9.3)-.5)*.16)*q.xy;
  return q/1.08;
}
vec2 figure(vec3 p,float id,float sing){
  float bb=max(length(p.xz)-.66,abs(p.y-1.3)-1.45);
  if(bb>.4)return vec2(bb,1.);
  vec3 q=headP(p,id,sing);
  float sw=(h1(id*3.7)-.5)*.07+.028*sin(T*.3927+id*2.1);
  p.xy=rot(sw*sat(p.y*.6))*p.xy;
  p.z*=1.12;
  float y=p.y,r=length(p.xz),a=atan(p.x,p.z);
  float f=1.-abs(sin(a*4.+id*1.7+sin(y*1.5+id)*.55)),f2=1.-abs(sin(a*9.+id*3.1-y*.7));
  float dn=1.-.8*sat(y/1.5);
  float rr=mix(.50,.21,pow(sat(y/1.6),.7))+(.085*f*f+.03*f2-.04)*dn+.05*smoothstep(.16,0.,y);
  float body=max((r-rr)*.55,max(-y,y-1.62));
  float cy=sat((1.67-y)/.62);
  float cr=.095+.285*pow(cy,.62)+(.024*f2+.018*f)*cy;
  float hem=1.07+.06*cos(a*2.)+.03*f2;
  float cape=max((r-cr)*.6,max(y-1.67,(hem-y)*.8));
  body=min(body,cape);
  float col=length(vec2(r-.125,(y-1.655)*.9))-.042;
  body=smin(body,col,.025);
  vec2 l=lamp(q);
  l.x*=1.08;
  return body<l.x?vec2(body,1.):l;
}
float flame(vec2 f,float h,float id){
  float y=(f.y+.16)/h;
  float lean=(vn(vec2(S*2.6+id*7.,y*1.4))-.5)*.10*smoothstep(0.,1.2,y);
  float w=.092*pow(sat(y),.45)*pow(sat(1.-y),.72)*1.9;
  w*=.82+.32*vn(vec2(y*2.4-S*3.4,id*3.));
  return abs(f.x-lean)-w+step(1.,y)*.1+step(y,0.)*.1;
}
vec4 lampShade(vec3 q,vec3 n,vec3 rd,float m,float lt,float sing,float id,float t){
  vec3 c=vec3(0,.40,0);
  if(m<3.5){
    vec3 l=c-q;float d=length(l);
    float g=lt*(.25+.75*sat(dot(n,l/d)))*.62*smoothstep(.62,.16,d);
    float sp=pow(sat(dot(n,normalize(vec3(-.55,.5,.68)))),5.);
    return vec4(.03+g+(.22+.62*lt)*sp+.35*sat(n.y)*lt,0.,m<2.5?q.y*62.:atan(q.y-.55,q.x)*22.,t);
  }
  vec3 up=vec3(0,1,0),rt=normalize(cross(rd,up));
  vec2 f=vec2(dot(q-c,rt),q.y-c.y);
  float fr=abs(dot(n,rd));
  float h=mix(.11,.43,sat(lt*(.55+.5*sing)))*(.94+.12*vn(vec2(S*5.,id)));
  float fd=flame(f,h,id);
  float a=.17*smoothstep(.35,.0,length(f*vec2(1.,.8)))+.36*smoothstep(.10,.0,fd);
  float L=.05+lt*(.34+a)+.25*pow(1.-fr,3.)*(.3+lt);
  float hl=smoothstep(.018,.0,abs(length(f+vec2(-.02,.0))-.165))*smoothstep(.02,.06,-f.x)*smoothstep(.17,.05,abs(f.y-.03));
  float wick=box2(f+vec2(0,.19),vec2(.045,.05));
  float core=length((f+vec2(0,.115))*vec2(1.5,1.))-.028;
  float on=step(.05,lt);
  if(fd<0.&&on>.5){
    float k=smoothstep(-.006,.006,core);
    return vec4(mix(.45,1.,k),1.+k,0.,t);
  }
  if(wick<0.)return vec4(.02,0.,q.y*60.,t);
  L=max(L,hl*(.25+.8*lt));
  return vec4(L,0.,length(f+vec2(0.,.06))*78.,t);
}
float HL=0.;
float arch(vec2 p,float w,float h){p.x=abs(p.x);float r=w*1.7;return p.y<h?p.x-w:length(vec2(p.x+r-w,p.y-h))-r;}
vec2 fire(vec2 p,float s,float t){
  float y=p.y;
  p.x+=(vn(vec2(p.x*1.3+s,y*1.7-t*1.1))-.5)*.8*max(y,0.);
  float n=vn(vec2(p.x*3.4+s*3.,y*1.4-t*1.9))*.62+vn(vec2(p.x*8.+s,y*2.8-t*3.2))*.38;
  float I=1.-pow(abs(p.x),1.7)*(1.+max(y,0.))-y*1.12+(n-.5)*1.7*smoothstep(-.1,.45,y);
  return vec2(I*smoothstep(-.12,.04,y),p.x*17.+vn(p*4.)*1.5);
}
bool flamePut(vec2 fi,float t,float hot){
  if(fi.x<=0.||t>=o.w)return false;
  float k=smoothstep(.34,.42,fi.x*hot);
  o=vec4(.32+.42*smoothstep(0.,.4,fi.x*hot)+.4*k,k*2.,fi.y,t);
  return true;
}
void ray(out vec3 rd,out vec2 uv){
  uv=(gl_FragCoord.xy*2.-R)/min(R.y,R.x*.75);
  uv=rot(roll)*uv;
  vec3 f=normalize(ta-ro),r=normalize(cross(f,vec3(0,1,0)));
  rd=normalize(f*fov+r*uv.x+cross(r,f)*uv.y);
}
#define ZERO min(int(T),0)
#define NORMALFN vec3 nrm(vec3 p,float e){vec3 n=vec3(0);for(int i=ZERO;i<4;i++){vec3 k=.5773*(2.*vec3((((i+3)>>1)&1),((i>>1)&1),(i&1))-1.);n+=k*map(p+k*e).x;}return normalize(n);}
#define MARCH(N,TM,K) float t=.04;vec2 h;bool hit=false;for(int i=ZERO;i<N;i++){vec3 p=ro+rd*t;h=map(p);if(h.x<.0009*t+.0004){hit=true;break;}float st=h.x*K;t+=st;GLOW(p,st) if(t>TM)break;}
float robeL(vec3 hd,vec3 nn,vec3 rd,float lt,float y){
  vec3 l=vec3(0,.36,.16)-hd;float dl=length(l);l/=dl;
  float L=lt*1.25*sat(dot(nn,vec3(0,.9,.45)))/(1.+dl*dl*1.1);
  float rim=pow(1.-sat(dot(nn,-rd)),2.6);
  L+=u2.x*rim*sat(dot(nn,normalize(vec3(u2.y,.35,-.2)))+.25)*1.4;
  L+=u2.z*sat(dot(nn,normalize(vec3(-.5,.6,.6))));
  return L*(.72+.28*smoothstep(0.,1.3,y));
}
`;
export const TAIL = `
void main(){image();oo=vec4(o.xyz,1./max(o.w,.01));}`;
