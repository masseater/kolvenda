export default `
const float ZE=58.;
float litOf(float k,float sd){float a=u0.x-(k+.5*step(0.,sd));return smoothstep(0.,.35,a)*(.75+.25*smoothstep(1.4,.3,a)+.25*K*smoothstep(3.,0.,abs(a-1.)));}
vec3 fig(vec3 p,out float k,out float sd){
  sd=p.x<0.?-1.:1.;
  k=floor((-p.z+1.2)/2.4);
  float fz=-p.z-k*2.4;
  return vec3(-fz*sd,p.y,2.25-abs(p.x)).xyz;
}
vec2 map(vec3 p){
  float ax=abs(p.x),za=mod(p.z,4.8)-2.4,zz=mod(p.z+2.4,4.8)-2.4;
  float op=arch(vec2(za,p.y),1.72,3.9);
  float wall=max(abs(ax-3.75)-.32,-op);
  wall=min(wall,max(abs(ax-3.42)-.07,abs(p.y-6.9)-.10));
  vec2 cp=abs(vec2(ax-3.5,zz));if(cp.y>cp.x)cp=cp.yx;
  float cc=min(length(cp)-.42,length(cp-vec2(.46,0))-.13);
  float capt=smoothstep(.22,0.,abs(p.y-3.95))*.09+smoothstep(.5,0.,p.y)*.14;
  cc=max(cc-capt,p.y-12.);
  float vx=arch(p.xy,3.45,8.8),vz=arch(vec2(za,p.y),2.25,9.8);
  float iv=min(vx,vz);
  float ce=-iv;
  ce=min(ce,max(-iv-.13,abs(ax*.652-abs(za))*.84-.10));
  ce=min(ce,max(-vx-.2,abs(zz)-.16));
  ce=max(ce,8.4-p.y);
  float ai=min(7.2-ax,max(3.9-ax,6.2-p.y));
  float d=min(min(wall,cc),min(ce,ai));
  float m=5.;
  if(cc<=d)m=6.;
  if(ce<=d)m=7.;
  float e=p.z+ZE;
  if(e<d){d=e;m=8.;}
  if(p.y<d){d=p.y;m=0.;}
  if(u0.w>.5){
    float k,sd;vec3 q=fig(p,k,sd);
    if(k>=0.&&k<23.){
      vec2 f=figure(q,k*2.+sd,C);
      f.x=min(f.x,max(1.2-abs(q.x),0.)+.15);
      if(f.x<d){d=f.x;m=f.y;}
    }
  }
  return vec2(d,m);
}
NORMALFN
void glow(vec3 p,float st){if(u0.w<.5)return;float k,sd;vec3 q=fig(p,k,sd);HL+=litOf(k,sd)*st*.035/(.10+dot(q-vec3(0,2.1,0),q-vec3(0,2.1,0)));}
#define GLOW(p,st) glow(p,st);
float rose(vec2 p,out float gl){
  float r=length(p),a=atan(p.y,p.x);
  float s=abs(fract(a/6.2832*12.)-.5);
  float sp=(.5-s)*6.2832/12.*r;
  float d=min(abs(r-1.05)-.07,abs(r-2.95)-.16);
  d=min(d,max(sp-.05,max(1.05-r,r-2.9)));
  vec2 q=vec2(r-2.25,(fract(a/6.2832*12.+.5)-.5)*6.2832/12.*r);
  d=min(d,abs(length(q)-.44)-.05);
  gl=smoothstep(3.1,2.9,r);
  return d;
}
void image(){
  vec3 rd;vec2 uv;ray(rd,uv);
  MARCH(120,80.,.92)
  vec3 p=ro+rd*t;
  float fg=1.-exp(-t*.022);
  o=vec4(dark,0.,uv.y*50.,70.);
  if(!hit)return;
  vec3 nn=nrm(p,.001*t+.0005);
  float L=.02,k0=floor((-p.z+1.2)/2.4);
  for(int i=-1;i<2;i++)for(int j=0;j<2;j++){
    float k=k0+float(i),sd=j==0?-1.:1.;
    if(k<0.||u0.w<.5)continue;
    vec3 l=vec3(sd*2.0,2.1,-k*2.4)-p;float d2=dot(l,l);
    L+=litOf(k,sd)*.95*sat(dot(nn,l)/sqrt(d2)*.8+.2)/(1.+d2*.34);
  }
  float back=u0.z*exp(-(p.z+ZE)*.030);
  L+=back*(.75*sat(dot(nn,normalize(vec3(-p.x*.02,.12,-1.))))+.10);
  float win=u0.y*(.35+.65*vn(vec2(floor(p.z/4.8)*3.1,1.)));
  L+=win*.28*sat(dot(nn,normalize(vec3(p.x>0.?-.75:.75,.5,.1))))*smoothstep(1.,6.,p.y+2.);
  float phase=p.y*13.;
  if(h.y<.5){phase=p.z*7.+p.x*.5;vec2 tl=abs(fract(p.xz*.8)-.5);L*=.75+.25*step(.04,min(.5-tl.x,.5-tl.y));L+=back*.35*smoothstep(1.8,0.,abs(p.x));}
  else if(h.y<4.5){
    float k,sd;vec3 q=fig(p,k,sd);float n=k*2.+sd,lt=litOf(k,sd);
    vec3 nq=vec3(nn.z*sd,nn.y,-nn.x*sd);vec3 rq=vec3(rd.z*sd,rd.y,-rd.x*sd);
    vec3 hd=headP(q,n,C);
    if(h.y<1.5)o=vec4(robeL(hd,nq,rq,lt,q.y)+back*.5*sat(-nn.z)+HL*.25,0.,q.y*15.+atan(q.x,q.z)*2.2,t);
    else o=lampShade(hd,nq,rq,h.y,lt,C,n,t);
    if(o.y<.5)o.x=mix(o.x,u0.z*.42,fg*.6);
    return;
  }
  else if(h.y<5.5){
    float za=mod(p.z,4.8)-2.4;
    vec2 wp=vec2(abs(za)-.72,p.y-7.5);
    float cl=max(arch(wp,.46,1.5),-wp.y);
    vec2 w2=vec2(za,p.y);
    if(abs(p.x)>5.){cl=max(arch(w2-vec2(0,1.6),1.0,1.9),1.6-p.y);}
    if(cl<0.&&abs(nn.x)>.6){
      float lead=min(abs(fract(p.y*1.6+p.z*1.1)-.5),abs(fract(p.y*1.6-p.z*1.1)-.5));
      float wl=win*1.5*step(.05,lead);
      o=vec4(mix(wl,u0.z*.4,fg*.4),wl>.5?2.:0.,p.y*16.,t);return;
    }
    L*=1.-.6*smoothstep(.16,.0,cl);
  }
  else if(h.y<6.5){phase=p.y*12.+p.z*.3;}
  else if(h.y<7.5){phase=(p.x*sign(p.x)+p.y)*8.;}
  else{
    float gl;vec2 rp=p.xy-vec2(0,7.6);float d=rose(rp,gl);
    float po=max(arch(p.xy,1.5,2.8),-p.y);
    float rr=length(rp);
    if(gl>.5&&d>0.){o=vec4(u0.z*(.70+.35*vn(vec2(floor(atan(rp.y,rp.x)*1.91),floor(rr*1.2)))+.3*K),u0.z>.35?2.:0.,rr*14.,t);return;}
    phase=rr*9.;L=.05+u0.z*.32*smoothstep(4.6,2.9,rr)+L*.6;
    if(po<0.)L=.0;
  }
  L=mix(L,u0.z*.42,fg*smoothstep(.0,.6,u0.z));
  o=vec4(L+HL*.3,0.,phase,t);
}`;
