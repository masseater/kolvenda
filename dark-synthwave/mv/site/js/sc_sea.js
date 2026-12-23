export default `
vec2 cell(vec2 xz,out vec2 id){
  float row=clamp(floor(-xz.y/u0.y+.5),0.,u0.w);
  float off=mod(row,2.)*.5;
  float cx=clamp(floor(xz.x/u0.x-off+.5),-u0.z,u0.z);
  id=vec2(cx,row);
  return vec2((cx+off)*u0.x,-row*u0.y);
}
float idn(vec2 id){return id.x*7.+id.y*13.+3.;}
float up(vec2 id){
  float r=length(id*vec2(1.,1.4)),k=u1.x-r*.55-h1(idn(id))*1.1;
  return id==vec2(0)?1.:smoothstep(0.,1.4,k);
}
vec3 local(vec3 p,vec2 id,vec2 c){
  float n=idn(id);
  vec3 q=p-vec3(c.x+(h1(n)-.5)*.5,-2.75+1.95*up(id)+.03*sin(S*1.3+n),c.y+(h1(n+9.)-.5)*.5);
  if(id==vec2(0))q=p-vec3(c.x,-.80+.03*sin(S*1.3),c.y);
  q.xz=rot((h1(n+2.)-.5)*.6*step(.5,abs(id.x)+id.y)+u1.w)*q.xz;
  return q;
}
float wav(vec2 p){return (vn(p*.55+S*.10)+.5*vn(p*1.3-S*.16)-.75)*u3.x;}
vec2 map(vec3 p){
  vec2 d=vec2((p.y-wav(p.xz))*.8,0.);
  if(p.y<2.6){
    vec2 id,c=cell(p.xz,id);vec3 q=local(p,id,c);
    vec2 f=figure(q,idn(id),C);
    f.x=min(f.x,max(min(p.x-(c.x-u0.x*.5),c.x+u0.x*.5-p.x),0.)+.16);
    if(f.x<d.x)d=f;
  }else d.x=min(d.x,p.y-2.3);
  return d;
}
NORMALFN
void glow(vec3 p,float st){vec2 id,c=cell(p.xz,id);vec3 l=local(p,id,c)-vec3(0,2.1,0);HL+=up(id)*u1.y*st*.045/(.10+dot(l,l));}
#define GLOW(p,st) glow(p,st);
vec4 sky(vec3 rd){
  float el=rd.y/max(length(rd.xz),.01),az=atan(rd.x,-rd.z);
  float w=fbm(vec2(az*2.6+S*.01,el*7.));
  float w2=fbm(vec2(az*4.+w*2.,el*13.-w));
  float L=dark+.06+u2.w*(.42*smoothstep(.38,.74,w2)+.35*exp(-abs(el)*9.));
  float phs=el*54.+w2*7.;
  vec3 dd=normalize(vec3(u2.x,u2.y,-1.));
  float an=acos(clamp(dot(rd,dd),-1.,1.)),R=.115+u3.z;
  if(u2.z>.01){
    float sa=atan(rd.y-dd.y,rd.x-dd.x);
    float ry=.55+.45*vn(vec2(sa*9.,2.))+.25*vn(vec2(sa*31.,5.));
    float cor=u2.z*exp(-(an-R)*(7.5-2.*u3.y)/ry);
    if(an>R){L=max(L,cor*1.05);phs=mix(phs,an*170.,step(.12,cor));}
    if(an>R&&an<R+.007+.006*u3.y)return vec4(1.,2.,0.,90.);
    if(an<R)return vec4(-.1,1.,0.,88.);
  }
  vec4 r=vec4(L,0.,phs,90.);
  if(u1.z>.01){
    float hh=.03+.24*u1.z*(.6+.6*vn(vec2(az*2.1,S*.15)));
    vec2 fi=fire(vec2((fract(az*3.)-.5)*.6,el/hh),floor(az*3.)*.0+az*2.,S*.9);
    float n=vn(vec2(az*17.,el*13.-S*1.9))*.6+vn(vec2(az*43.,el*31.-S*3.1))*.4;
    float I=(1.-el/hh+(n-.5)*1.5)*smoothstep(-.02,.01,el)*smoothstep(0.,.25,u1.z);
    if(I>0.){float k=smoothstep(.42,.5,I);r=vec4(.34+.42*smoothstep(0.,.45,I)+.4*k,k*2.,az*60.+n*5.,87.);}
    else r.x+=u1.z*.42*exp(-max(el-hh,0.)*7.);
  }
  return r;
}
void image(){
  vec3 rd;vec2 uv;ray(rd,uv);
  MARCH(110,60.,.92)
  vec3 p=ro+rd*t;
  if(!hit&&rd.y<-.002){t=min(ro.y/-rd.y,400.);p=ro+rd*t;h=vec2(0);hit=true;}
  if(!hit){o=sky(rd);if(o.y<.5)o.x+=HL;return;}
  vec2 id,c=cell(p.xz,id);
  if(h.y<.5){
    float rr=length(p.xz-vec2(0.));
    float amp=0.;float sl=0.;
    for(int i=0;i<16;i++){
      vec4 e=nt[i];if(e.w<=0.)continue;
      vec2 v=p.xz-vec2(e.z,-.0);float r=length(v),x=r-e.x*2.0;
      float w=e.w*exp(-x*x*3.)*exp(-e.x*.30);
      amp+=w;sl+=w*sin(x*7.);
    }
    vec3 n=vec3(0,1,0);float ee=.03+.004*t;
    if(t<60.){float w0=wav(p.xz);n=normalize(vec3(w0-wav(p.xz+vec2(ee,0)),ee,w0-wav(p.xz+vec2(0,ee))));}
    vec2 rv=normalize(p.xz+.001);
    n=normalize(n+vec3(rv.x,0,rv.y)*sl*.22);
    vec3 rf=reflect(rd,n);rf.y=abs(rf.y);
    float L=.0;
    for(int i=-1;i<2;i++)for(int j=-1;j<3;j++){
      vec2 k=id+vec2(i,j);if(abs(k.x)>u0.z||k.y<0.||k.y>u0.w)continue;
      vec2 cc=vec2((k.x+mod(k.y,2.)*.5)*u0.x,-k.y*u0.y);
      float uu=up(k);vec3 l=vec3(cc.x,-.70+1.95*uu,cc.y)-p;
      if(k==vec2(0))l.y=1.28-p.y;
      float dl=length(l);l/=dl;
      vec3 a=vec3((rf.x-l.x)*2.2,(rf.y-l.y)*.55,(rf.z-l.z)*.8);
      L+=uu*u1.y*(1.15*exp(-dot(a,a)*26.)*smoothstep(12.,1.,dl)+.55/(1.+dl*dl*.75));
    }
    vec4 sk=sky(normalize(vec3(rf.x,max(rf.y,.012),rf.z)));
    L+=min(sk.x,.8)*.30*smoothstep(0.,.5,sk.x);
    L+=amp*(.34+u2.y*0.+.5*smoothstep(.4,1.,-rd.y))*smoothstep(-.2,.9,sin(rr*7.-S*6.)*.5+.5)*u1.y;
    float phs=rr*(4.6)+sl*1.1+vn(p.xz*.7+S*.1)*1.3;
    phs=mix(phs,p.z*1.2,smoothstep(20.,40.,t));
    o=vec4(L+HL*.2,0.,phs,t);
    return;
  }
  vec3 nn=nrm(p,.001*t+.0005);
  vec3 q=local(p,id,c);float n=idn(id),lt=u1.y*(id==vec2(0)?1.:smoothstep(.55,.9,up(id)));
  float a=(id==vec2(0)?0.:(h1(n+2.)-.5)*.6)+u1.w;
  vec3 nq=nn,rq=rd;nq.xz=rot(a)*nq.xz;rq.xz=rot(a)*rq.xz;
  vec3 hd=headP(q,n,C);
  if(h.y<1.5)o=vec4(robeL(hd,nq,rq,lt,q.y)+HL*.3,0.,q.y*15.+atan(q.x,q.z)*2.2,t);
  else o=lampShade(hd,nq,rq,h.y,lt,C,n,t);
}`;
