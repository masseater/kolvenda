export default `
float gnd(vec2 p){
  float a=abs(p.y+.9);
  return .22*sin(p.x*.31)+.12*sin(p.x*.83+1.)-3.2*smoothstep(1.6,8.,a)+.5*vn(p*.35)*smoothstep(1.4,4.,a)+.05*vn(p*2.3);
}
const float SP=1.42;
vec3 walker(vec3 p,out float n,out float cx){
  float rw=p.z<-.9?1.:0.;
  float x=p.x-u0.x-rw*.6;
  float k=floor(x/SP+.5);
  cx=k*SP+u0.x+rw*.6;n=k*5.+rw*31.;
  float ph=u0.y*3.14159+k*1.9+rw;
  vec3 q=p-vec3(cx,gnd(vec2(cx,-1.8*rw))-.05+.055*abs(sin(ph)),-1.8*rw);
  q.xy=rot(.05+.035*sin(ph))*q.xy;
  return vec3(-q.z,q.y,q.x);
}
vec2 jack(vec3 p,float an,float cr){
  float bb=box(p-vec3(0,2.2,0),vec3(3.2,2.8,.9));
  if(bb>1.)return vec2(bb,9.);
  float d=box(p-vec3(0,.12,0),vec3(2.7,.12,.6));
  vec3 a=vec3(abs(p.x),p.y,abs(p.z));
  d=min(d,cap(a,vec3(1.0,.2,.5),vec3(.06,3.1,.10),.085));
  d=min(d,cap(a,vec3(.56,1.6,-.1),vec3(.56,1.6,.30),.05));
  vec3 q=p-vec3(0,3.25,0);q.xy=rot(an)*q.xy;
  d=min(d,box(q,vec3(2.25,.17,.11)));
  float r=length(q.xy);
  d=min(d,max(max(abs(r-2.42)-.20,abs(q.y+.05)-.80),max(abs(q.z)-.14,1.2-q.x)));
  float hx=cos(an)*2.62;
  d=min(d,cap(p,vec3(2.62,0,0),vec3(2.62,3.2-sin(an)*2.3,0),.025));
  vec3 g=p-vec3(-1.75,1.1,0);
  d=min(d,box(g+vec3(0,.45,0),vec3(.42,.5,.3)));
  vec2 ce=vec2(cos(cr),sin(cr))*.72;
  vec3 w=g;w.z=abs(w.z)-.42;w.xy=rot(cr)*w.xy;
  d=min(d,max(max(length(w.xy-vec2(.55,0))-.52,-w.x+.1),abs(w.z)-.07));
  vec3 tl=vec3(-2.15*cos(an),3.25+2.15*sin(an),0);
  vec3 c2=p;c2.z=abs(c2.z);
  d=min(d,cap(c2,vec3(-1.75-ce.x,1.1+ce.y*1.,.52),vec3(tl.xy,.1),.05));
  return vec2(d,9.);
}
vec3 jackP(vec3 p,out float k){
  k=floor(p.x/12.+.5);
  vec3 q=p-vec3(k*12.+3.,-3.0,-13.-2.*h1(k));
  q.xz=rot((h1(k+3.)-.5)*.9)*q.xz;
  return q/1.7;
}
vec2 jackM(vec3 p){
  float k;vec3 q=jackP(p,k);
  float a=u1.x*(mod(k,2.)*2.-1.);
  vec2 d=jack(q,a,u1.y+k*2.);
  d.x*=1.7;
  d.x=min(d.x,abs(abs(p.x-k*12.)-6.)+1.5);
  return d;
}
vec2 map(vec3 p){
  vec2 d=vec2((p.y-gnd(p.xz))*.62,0.);
  if(u1.z>.5&&abs(p.y-1.3)<2.6&&p.z>-3.4&&p.z<1.8){
    float n,cx;vec3 q=walker(p,n,cx);
    vec2 f=figure(q,n,C);f.x=min(f.x,max(SP*.5-abs(q.z),0.)+.14);
    if(f.x<d.x)d=f;
  }else if(u1.z>.5){float b=max(abs(p.y-1.3)-2.4,max(p.z-1.4,-3.-p.z));d.x=min(d.x,max(b,.2));}
  if(p.z<-6.){vec2 j=jackM(p);if(j.x<d.x)d=j;}
  else d.x=min(d.x,max(p.z+7.,.5));
  float sx=mod(p.x+8.,24.)-12.;
  float st=max(length(vec2(sx,p.z+20.))-.16,p.y-7.);
  if(p.z<-12.&&st<d.x)d=vec2(st,9.);
  return d;
}
NORMALFN
void glow(vec3 p,float st){
  if(u1.z<.5||p.z<-4.||p.z>3.)return;
  float n,cx;vec3 q=walker(p,n,cx);vec3 l=q-vec3(0,2.1,0);
  HL+=u1.w*st*.035/(.12+dot(l,l));}
#define GLOW(p,st) glow(p,st);
float tow(vec2 p,float w,float h,float s){return min(box2(p-vec2(0,h*.5),vec2(w,h*.5)),max(abs(p.x)*(s/w)*.12+(p.y-h-s)*.12*1.,h-p.y));}
float cath(vec2 p){
  float a=abs(p.x);
  float d=tow(vec2(a-3.1,p.y),1.,9.,6.);
  d=min(d,box2(p-vec2(0,3.),vec2(3.,3.)));
  d=min(d,max((a*1.2+p.y-9.6)*.6,5.9-p.y));
  d=min(d,tow(p-vec2(0,6.),.34,3.,6.));
  d=min(d,tow(vec2(a-5.2,p.y),.3,4.2,1.8));
  d=min(d,max(a-6.4,abs(p.y-1.2)-1.2));
  return d;
}
void image(){
  vec3 rd;vec2 uv;ray(rd,uv);
  MARCH(120,70.,.9)
  if(t>70.)hit=false;
  vec3 p=ro+rd*t;
  float el=rd.y/max(length(rd.xz),.01),az=atan(rd.x,-rd.z);
  vec2 cq=vec2(az*3.2+S*.012,el*8.5);
  float w1=fbm(cq+vec2(0,S*.01)),w2=fbm(cq*1.7+w1*2.2);
  float L=mix(.10,.62,smoothstep(.32,.72,w2))*u2.w+.30*smoothstep(.32,-.02,el)*u2.w+dark;
  o=vec4(L+HL,0.,el*46.+w2*9.+az*2.,90.);
  if(u0.w>.01){
    vec2 cp=vec2(az*26.+u3.x,el*26.+1.2)/u0.w;
    float d=cath(cp);
    float ro2=length(cp-vec2(0,6.4));
    o.x+=.9*u0.w*u3.y*exp(-max(d,0.)*.16)*.55;
    if(d<0.){
      float wn=max(arch(vec2(mod(cp.x+.5,1.)-.5,mod(cp.y,3.)-.5),.16,1.),-(mod(cp.y,3.)-.5));
      o=vec4(.02+.10*sat(cp.x*.2+.4),0.,cp.y*4.,85.);
      if(ro2<1.05||(wn<0.&&abs(cp.x)<4.))o=vec4(.9*u3.y,u3.y>.4?2.:0.,ro2*8.,85.);
    }
  }
  for(int i=-1;i<2;i++){
    float x=(floor((ro.x+(-20.-ro.z)/min(rd.z,-.05)*rd.x+8.)/24.)+float(i))*24.+4.;
    float tp=(-20.-ro.z)/min(rd.z,-.02);
    vec3 q=ro+rd*tp-vec3(x,6.7,-20.);
    float hh=u0.z*(.8+.4*h1(x));
    q.x-=q.y*.25;
    if(abs(q.x)<hh&&q.y>-.4&&q.y<hh*2.4&&rd.z<0.&&(!hit||tp<t)){o.w=89.;flamePut(fire(vec2(q.x/(hh*.42),q.y/hh/1.5),x,S*1.3),tp,1.15);}
  }
  if(!hit||(o.w<t))return;
  vec3 nn=nrm(p,.001*t+.0008);
  float fog=exp(-max(t-8.,0.)*.022);
  float fl=u0.z*.5;
  if(h.y<.5){
    float g=.03+.10*sat(nn.y)+u2.z*.4;
    if(u1.z>.5){float n,cx;walker(p,n,cx);vec2 l=vec2(p.x-cx,p.z+1.8*step(p.z,-.9));g+=u1.w*.75/(1.+dot(l,l)*1.4)*smoothstep(-1.6,0.,p.y);}
    g+=fl*.5*sat(dot(nn,normalize(vec3(0,.3,-1.))))+.18*vn(p.xz*1.3)*u2.w;
    o=vec4(mix(.34*u2.w,g,fog),0.,p.y*9.+p.z*2.2+vn(p.xz*.8)*3.,t);return;
  }
  if(h.y>8.5){
    float g=.03+.75*u2.x*pow(1.-sat(dot(nn,-rd)),2.)+.65*fl*sat(dot(nn,normalize(vec3(.5,.5,-.6))))+.55*u2.z*sat(dot(nn,normalize(vec3(-.6,.6,.5))));
    o=vec4(mix(.34*u2.w,g,fog),0.,(p.y+p.x*.4)*8.,t);return;
  }
  float n,cx;vec3 q=walker(p,n,cx);vec3 nq=vec3(-nn.z,nn.y,nn.x),rq=vec3(-rd.z,rd.y,rd.x);
  float lt=u1.w*(u3.z>.5?smoothstep(-.3,.3,u3.w-fract(sin(n*3.3)*9.1)):1.);
  vec3 hd=headP(q,n,C);
  if(h.y<1.5)o=vec4(robeL(hd,nq,rq,lt,q.y)+HL*.3,0.,q.y*15.+atan(q.x,q.z)*2.2,t);
  else o=lampShade(hd,nq,rq,h.y,lt,C,n,t);
}`;
