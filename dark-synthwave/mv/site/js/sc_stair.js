export default `
const float H=4.6,R1=2.3,R2=4.7,M=9.;
float hel(float y,float a){float v=y+a*H;return v-H*floor(v/H+.5);}
vec3 fig(vec3 p,out float n,out float fa){
  float r=length(p.xz),a=atan(p.x,p.z)/6.28318;
  fa=(floor(a*M)+.5)/M;
  float v=p.y+fa*H;float lv=floor(v/H+.35);
  n=floor(a*M)+lv*M;
  float an=(a-fa)*6.28318;
  return vec3(sin(an)*r,v-H*lv,3.35-cos(an)*r);
}
vec2 map(vec3 p){
  float r=length(p.xz),a=atan(p.x,p.z)/6.28318;
  float sa=(floor(a*36.)+.5)/36.;
  float ls=p.y+sa*H;ls-=H*floor(ls/H+.5);
  float ly=hel(p.y,a);
  float d=max(abs(ls+.16)-.16,max(R1-r,r-R2-.3));
  d=min(d,max(abs(ly+.55)-.24,abs(r-R1-.13)-.13));
  d*=.7;
  float m=5.;
  float ra=length(vec2(r-R1-.06,ly-1.02))-.055;
  float ba=fract(a*54.)-.5;
  ra=min(ra,max(length(vec2(r-R1-.06,ba*6.28318*R1/54.))-.022,abs(ly-.45)-.6));
  ra*=.75;
  if(ra<d){d=ra;m=6.;}
  float w=R2-r;
  if(w<d){d=w;m=7.;}
  float n,fa;vec3 q=fig(p,n,fa);
  vec2 f=figure(q,n,C);f.x=min(f.x*.95,max(3.14159/M*r-abs(q.x),0.)+.15);
  if(f.x<d){d=f.x;m=f.y;}
  return vec2(d,m);
}
NORMALFN
void glow(vec3 p,float st){float n,fa;vec3 q=fig(p,n,fa);vec3 l=q-vec3(0,2.1,0);HL+=u0.y*st*.04/(.12+dot(l,l));}
#define GLOW(p,st) glow(p,st);
void image(){
  vec3 rd;vec2 uv;ray(rd,uv);
  MARCH(120,60.,.85)
  vec3 p=ro+rd*t;
  o=vec4(dark+HL*u3.y,0.,length(uv)*30.,80.);
  if(hit){
    vec3 nn=nrm(p,.001*t+.0006);
    float r=length(p.xz),a=atan(p.x,p.z)/6.28318;
    float n,fa;vec3 q=fig(p,n,fa);
    float L=.02;
    for(int i=-1;i<2;i++){
      float b=fa+float(i)/M,an=b*6.28318;
      float yy=-b*H;yy+=H*floor((p.y-1.-yy)/H+.5);
      vec3 l=vec3(sin(an)*3.2,yy+2.1,cos(an)*3.2)-p;float d2=dot(l,l);
      L+=u0.y*1.05*sat(dot(nn,l)/sqrt(d2)*.75+.25)/(1.+d2*.42);
    }
    float fog=exp(-t*u2.w);
    float ph=h.y<5.5?r*9.:h.y<6.5?p.y*20.:p.y*10.;
    if(h.y>4.5){
      if(h.y>6.5){
        float an=(fract(a*18.)-.5)*6.28318*R2/18.;float ly=hel(p.y,a);
        float ar=max(arch(vec2(an,ly-.5),.42,1.9),-(ly-.5));
        L*=1.-.8*smoothstep(.04,-.04,ar);ph=p.y*10.+step(ar,0.)*.5;
      }
      o=vec4(mix(dark+u0.x,L,fog)+HL*.3*u3.y,0.,ph,t);
    }else{
      vec2 rr=vec2(sin(fa*6.28318),cos(fa*6.28318));
      vec3 nq=vec3(nn.x*rr.y-nn.z*rr.x,nn.y,-(nn.x*rr.x+nn.z*rr.y)),rq=vec3(rd.x*rr.y-rd.z*rr.x,rd.y,-(rd.x*rr.x+rd.z*rr.y));
      vec3 hd=headP(q,n,C);
      if(h.y<1.5)o=vec4(mix(dark,robeL(hd,nq,rq,u0.y,q.y),fog)+HL*.3*u3.y,0.,q.y*15.+atan(q.x,q.z)*2.2,t);
      else{o=lampShade(hd,nq,rq,h.y,u0.y,C,n,t);if(o.y<.5)o.x=mix(dark,o.x,fog);}
    }
  }
  for(int i=0;i<16;i++){
    vec4 e=nt[i];if(e.w<=.01)continue;
    float an=float(i)*2.399+e.x*.7;
    vec3 c=vec3(cos(an)*e.z,e.y,sin(an)*e.z)-ro;
    float tc=dot(c,rd);if(tc<2.4)continue;
    vec3 v=rd*tc-c;
    vec3 up=normalize(vec3(0,1,0)-rd*rd.y),rt=cross(rd,up);
    vec2 s=vec2(dot(v,rt),dot(v,up))/e.w;
    flamePut(fire(vec2(s.x,s.y*.5+.3),float(i),S*1.6),tc,1.6);
  }
}`;
