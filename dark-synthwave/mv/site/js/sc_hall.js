export default `
const float R0=6.2,G=1.75,TI=.95;
float rowOf(float r){return clamp(floor((r-R0)/G+.5),0.,u0.x-1.);}
vec3 fig(vec3 p,out float n,out float row,out float hw){
  float r=length(p.xz),a=atan(p.x,-p.z);
  row=rowOf(r);float rad=R0+row*G;
  float c=floor(6.28318*rad/1.34),sa=6.28318/c;
  float lim=floor(2.35/sa);
  float id=clamp(floor(a/sa+.5),-lim,lim);
  n=id*3.+row*17.;
  float an=a-id*sa;hw=sa*.5*r-abs(an)*r;
  float tl=(h1(n+2.)-.5)*.3;
  vec3 q=vec3(-sin(an)*r,p.y-row*TI-lit[int(mod(id+row*3.+64.,8.))]*u3.x,rad+(h1(n+7.)-.5)*.2-cos(an)*r);
  q.xz=rot(tl)*q.xz;
  return q;
}
vec2 map(vec3 p){
  float r=length(p.xz);
  float row=floor((r-R0)/G+.5);row=clamp(row,-1.,u0.x-1.);
  float edge=(row+.5)*G+R0-r;
  float fl=min(p.y-max(row,0.)*TI,row<u0.x-1.?length(vec2(max(edge,0.),max(p.y-(row+1.)*TI,0.))):99.);
  vec2 d=vec2(fl,0.);
  float RW=R0+u0.x*G-.2;
  float w=RW-r;
  float a=atan(p.x,-p.z);
  float s=(fract(a/6.28318*22.)-.5)*6.28318/22.*RW;
  float col=length(vec2(s,w))-.34;col=min(col,length(vec2(abs(s)-.36,w-.12))-.12);
  if(w<d.x)d=vec2(w,7.);
  if(col<d.x)d=vec2(col,6.);
  float bowl=max(abs(length(vec2(r,(p.y-1.1)*1.3))-1.25)-.09,p.y-1.1);
  bowl=min(bowl,max(r-.34-.35*smoothstep(.4,0.,p.y),p.y-.4));
  if(bowl<d.x)d=vec2(bowl,9.);
  if(r>R0-1.2){
    float n,rw,hw;vec3 q=fig(p,n,rw,hw);
    vec2 f=figure(q,n,C*(.75+.25*sin(S*5.+n)));f.x=min(f.x,max(hw,0.)+.13);
    if(f.x<d.x)d=f;
  }else d.x=min(d.x,max(R0-1.-r,.15));
  return d;
}
NORMALFN
void glow(vec3 p,float st){
  float r=length(p.xz);if(r<R0-1.4)return;
  float n,rw,hw;vec3 q=fig(p,n,rw,hw);vec3 l=q-vec3(0,2.1,0);HL+=u1.x*st*.03/(.12+dot(l,l));}
#define GLOW(p,st) glow(p,st);
void image(){
  vec3 rd;vec2 uv;ray(rd,uv);
  MARCH(120,50.,.88)
  vec3 p=ro+rd*t;
  o=vec4(dark+HL*u3.y,0.,uv.y*50.,60.);
  vec3 py=vec3(0,2.6,0);
  if(hit){
    vec3 nn=nrm(p,.001*t+.0006);
    float r=length(p.xz),a=atan(p.x,-p.z);
    vec3 lp=py-p;float ld=length(lp);
    float pl=u1.y*(.78+.30*K)*sat(dot(nn,lp/ld)*.9+.1)/(1.+ld*ld*.035);
    float n,row,hw;vec3 q=fig(p,n,row,hw);
    if(h.y<.5||h.y>4.5){
      vec3 l=vec3(0,2.1,0)-q;
      float L=.02+pl*.8+u1.x*.6/(1.+dot(l,l)*.7);
      float ph=h.y<.5?(nn.y>.5?r*8.:p.y*12.):p.y*10.;
      if(h.y>6.5&&h.y<8.){
        float RW=R0+u0.x*G-.2,s=(fract(a/6.28318*22.)-.5)*6.28318/22.*RW;
        float y0=u0.x*TI+1.8;
        float ar=max(arch(vec2(s,p.y-y0),.62,3.6),y0-p.y);
        float tr=min(abs(s),abs(length(vec2(s,p.y-y0-4.1))-.42));
        if(ar<0.){
          float wl=u3.z*(.55+.6*vn(vec2(floor(a*3.5)*2.7,floor((p.y-y0)*1.4))))*step(.045,tr);
          o=vec4(wl,wl>.5?2.:0.,p.y*14.,t);
        }else o=vec4(L*(1.-smoothstep(.12,0.,ar)*.8)*smoothstep(16.,7.,p.y),0.,ph,t);
      }else o=vec4(L*smoothstep(17.,8.,p.y)+HL*.25*u3.y,0.,ph,t);
    }else{
      float ca=a-0.;vec2 e=vec2(sin(a),-cos(a));
      vec3 nq=vec3(-(nn.x*-e.y+nn.z*e.x),nn.y,-(nn.x*e.x+nn.z*e.y)),rq=vec3(-(rd.x*-e.y+rd.z*e.x),rd.y,-(rd.x*e.x+rd.z*e.y));
      float sg=C*(.75+.25*sin(S*5.+n));vec3 hd=headP(q,n,sg);
      if(h.y<1.5)o=vec4(robeL(hd,nq,rq,u1.x,q.y)+pl*.42*smoothstep(0.,.9,h1(n)+.5)+HL*.2*u3.y,0.,q.y*15.+atan(q.x,q.z)*2.2,t);
      else{o=lampShade(hd,nq,rq,h.y,u1.x,sg,n,t);if(o.y<.5)o.x+=pl*.3;}
    }
  }
  if(u1.z>.01){
    float Rr=u1.w,aa=dot(rd.xz,rd.xz),bb=dot(ro.xz,rd.xz),cc=dot(ro.xz,ro.xz)-Rr*Rr,ds=bb*bb-aa*cc;
    if(ds>0.){
      float tr=(-bb+sqrt(ds))/aa;vec3 q=ro+rd*tr;
      float a=atan(q.x,-q.z);
      float tt=(a-u2.y)/u2.x,d=9.,py2=0.;
      for(int i=0;i<16;i++){
        vec4 e=nt[i];if(e.w<=0.)continue;
        float s0=e.x,s1=e.y;
        float dx=max(max(s0-tt,tt-s1),0.)*u2.x*Rr,dy=q.y-e.z;
        dy=dy>0.?dy*.42:dy*1.3;
        d=min(d,length(vec2(dx,dy)));
        if(i>0&&nt[i-1].w>0.){float y0=nt[i-1].z;float yy=clamp(q.y,min(y0,e.z),max(y0,e.z));d=min(d,length(vec2((s0-tt)*u2.x*Rr,q.y-yy))+.05);}
      }
      float fd=smoothstep(-46.,-6.,tt)*u1.z;
      float n=vn(vec2(q.y*2.2-S*4.,a*Rr*1.6))*.65+vn(vec2(q.y*5.-S*7.,a*Rr*4.))*.35;
      float I=(.27+.16*K+.20*exp(min(tt,0.)*.35))*fd-max(tt,0.)*.25+(n-.5)*.42-d;
      flamePut(vec2(I*2.6,a*Rr*7.+n*2.),tr,1.);
    }
  }
  if(u1.y>.01){
    vec3 f=normalize(vec3(ta.x-ro.x,0,ta.z-ro.z));
    vec3 c=-ro;float tp=dot(c,f)/dot(rd,f);
    if(tp>0.&&tp<o.w){
      vec3 q=ro+rd*tp;vec2 b=vec2(dot(q,vec3(-f.z,0,f.x)),q.y-1.);
      float hh=u1.y*(2.9+.7*K);
      if(b.y>-.3&&b.y<hh*1.8&&abs(b.x)<2.6)flamePut(fire(vec2(b.x/1.35,b.y/hh),3.,S*1.1),tp,1.1);
    }
  }
}`;
