export default `
float cone(vec2 p,float w,float h){return max(dot(vec2(p.x-w*(1.-p.y/h),0.),vec2(h/sqrt(h*h+w*w),0.)),-p.y);}
float oct(vec2 p){p=abs(p);return max(max(p.x,p.y),(p.x+p.y)*.7071);}
vec3 mourn(vec3 p,out float n){
  float rw=p.z>10.4?1.:0.,x=p.x+rw*.8,k=floor(x/1.6+.5);n=k*3.+rw*11.;
  vec3 q=p-vec3(k*1.6-rw*.8+(h1(n)-.5)*.3,-.35+(h1(n+4.)-.5)*.2,9.6+rw*1.5);
  q.xz=-q.xz;q.xz=rot((h1(n+2.)-.5)*.6)*q.xz;return q;
}
vec2 map(vec3 p){
  float ax=abs(p.x);
  float nv=max(max(ax-2.1,abs(p.z+6.)-6.),p.y-7.);
  float rf=max(max((ax*1.35+p.y-10.1)*.6,abs(p.z+6.)-6.),6.9-p.y);
  float d=min(nv,rf),m=5.;
  if(rf<=d)m=7.;
  vec3 q=vec3(ax-3.2,p.y,p.z+.3);
  float tw=box(q-vec3(0,5.6,0),vec3(1.15,5.6,1.25));
  tw=min(tw,box(q-vec3(0,4.6,0),vec3(1.24,.09,1.34)));
  tw=min(tw,box(q-vec3(0,8.1,0),vec3(1.24,.09,1.34)));
  tw=min(tw,box(q-vec3(0,11.2,0),vec3(1.27,.14,1.37)));
  vec3 bq=vec3(abs(q.x)-1.08,q.y,abs(q.z)-1.18);
  tw=min(tw,box(bq-vec3(0,5.6,0),vec3(.17,5.7,.17)));
  tw=min(tw,cone(vec2(oct(bq.xz),bq.y-11.3),.24,1.9));
  float sp=cone(vec2(oct(q.xz),q.y-11.2),.98,7.8);
  tw=min(tw,sp);
  if(tw<d){d=tw;m=6.;}
  float fl=cone(vec2(oct(vec2(p.x,p.z+6.5)),p.y-8.6),.42,7.);
  if(fl<d){d=fl;m=6.;}
  if(p.z<-1.){
    float z=mod(p.z,2.2)-1.1;
    float bt=max(max(abs(z)-.17,abs(ax-4.1)-.34),p.y-5.2);
    bt=min(bt,cone(vec2(oct(vec2(ax-4.1,z)),p.y-5.2),.3,1.6));
    float ar=max(max(abs(z)-.12,abs(length(vec2(ax-4.1,p.y-3.4))-2.9)-.16),max(ax-4.1,3.4-p.y));
    float ai=max(max(ax-3.6,abs(p.z+6.3)-5.4),p.y+ax*.5-4.9);
    bt=min(bt,min(ar,ai));bt=max(bt,p.z+1.3);bt=max(bt,-p.z-12.);
    if(bt<d){d=bt;m=5.;}
  }else d=min(d,max(p.z+1.6,.3));
  float hl=p.y+.06*p.z*step(0.,p.z)*0.+.25-.22*vn(p.xz*.8);
  if(hl<d){d=hl;m=0.;}
  if(u1.y>.5){
    float b=max(abs(p.z-10.35)-1.5,p.y-2.7);
    if(b<.3){float n;vec3 q=mourn(p,n);vec2 f=figure(q,n,C);f.x=min(f.x,max(.8-abs(q.x),0.)+.16);if(f.x<d)return f;}
    else d=min(d,b);
  }
  return vec2(d,m);
}
NORMALFN
#define GLOW(p,st)
float con(float x){
  float tt=x/u0.z,h=u0.w;
  for(int i=0;i<16;i++){
    vec4 e=nt[i];if(e.w<=0.)continue;
    float s=e.x-T;
    h=mix(h,e.z,smoothstep(s-.6,s+.6,tt)*step(tt,.6));
  }
  return h;
}
void wall(vec3 rd,float z,float sc,float lv,float sd,float mel){
  if(rd.z>-.01)return;
  float tp=(z-ro.z)/rd.z;if(tp<0.||tp>o.w)return;
  vec3 q=ro+rd*tp;
  float hh=lv;
  if(mel>.5)hh*=con(q.x-u1.x);
  hh*=.75+.5*vn(vec2(q.x*.35+sd*3.,S*.25));
  float y=(q.y+.4)/hh,x=q.x/sc;
  if(y>2.||y<-.2)return;
  x+=(vn(vec2(x*.9+sd,y*2.1-S*1.0))-.5)*1.1*max(y,0.);
  float n=vn(vec2(x*1.5+sd*3.,y*1.5-S*1.7))*.60+vn(vec2(x*3.7+sd,y*3.1-S*3.))*.28+vn(vec2(x*8.,y*6.-S*4.6))*.12;
  float I=1.-y*1.05+(n-.5)*1.9*smoothstep(-.05,.5,y);
  float cr=abs(fract(x*1.5+n*1.8)-.5);
  I-=smoothstep(.10,.0,cr)*.22*smoothstep(.1,.6,y);
  flamePut(vec2(I*.9,x*11.+n*7.),tp,1.);
}
void image(){
  vec3 rd;vec2 uv;ray(rd,uv);
  MARCH(120,90.,.86)
  vec3 p=ro+rd*t;
  float el=rd.y/max(length(rd.xz),.01),az=atan(rd.x,-rd.z);
  vec2 cq=vec2(az*2.2+el*.6,el*2.1-S*.05);
  float a=fbm(cq*1.5),b=fbm(cq*2.6+a*3.4+vec2(0,-S*.07));
  float smk=smoothstep(.46,.66,b+.12*smoothstep(.2,1.3,el)-.10*u3.x);
  float L=mix(1.02,.30,smk*u2.w);
  o=vec4(L,0.,(cq.y*9.+b*13.+a*5.),95.);
  if(hit&&h.y>.5&&h.y<4.5){
    float n;vec3 q=mourn(p,n);vec3 nn=nrm(p,.001*t+.0006);float an=(h1(n+2.)-.5)*.6;
    vec3 nq=vec3(-nn.x,nn.y,-nn.z),rq=vec3(-rd.x,rd.y,-rd.z);nq.xz=rot(an)*nq.xz;rq.xz=rot(an)*rq.xz;
    vec3 hd=headP(q,n,C);
    if(h.y<1.5)o=vec4(robeL(hd,nq,rq,.55,q.y)+.8*u0.x*pow(1.-sat(dot(nn,-rd)),2.5)*sat(.4-nn.z),0.,q.y*15.+atan(q.x,q.z)*2.2,t);
    else o=lampShade(hd,nq,rq,h.y,1.,C,n,t);
  }else if(hit){
    vec3 nn=nrm(p,.001*t+.001);
    float g=.05+u2.z*sat(dot(nn,normalize(vec3(-.55,.45,.7))))+.75*u0.x*sat(-nn.y*.3+.45+.4*nn.z)*exp(-max(p.y,0.)*.16)*(.75+.35*K);
    float phs=p.y*8.5;
    bool win=false;
    if(h.y<.5){phs=p.z*4.+p.x*.6+vn(p.xz)*2.;g=.10+.5*u0.x*exp(-dot(p.xz,p.xz)*.006);}
    else if(h.y>6.5)phs=(p.y-abs(p.x)*.5)*9.;
    else{
      float ax=abs(p.x);
      if(nn.z>.6&&p.z>-1.6){
        if(ax<2.0){
          float r=length(p.xy-vec2(0,6.1)),an=atan(p.y-6.1,p.x);
          float s=abs(fract(an/6.28318*12.)-.5);
          if(r<1.35&&r>.28&&min(s*r*.5,abs(r-.85)*.7)>.035)win=true;
          if(r>1.35&&r<1.6)g*=.3;
          float po=max(arch(p.xy,.85,1.7),-p.y);if(po<0.)win=true;else if(po<.26)g*=.25+.75*step(.5,fract(po*11.));
        }
        vec2 w=vec2(ax-3.2,p.y);
        for(int i=0;i<3;i++){float y0=i==0?1.:i==1?5.2:8.7;vec2 v=vec2(abs(w.x)-.42,w.y-y0);if(max(arch(v,.27,1.5),-v.y)<0.)win=true;}
      }else if(abs(nn.x)>.6){
        vec2 v=vec2(mod(p.z,2.2)-1.1,p.y-5.);v.x=abs(abs(v.x)-1.1);
        if(p.z<-1.8&&ax<2.4&&max(arch(v,.42,.9),-v.y)<0.)win=true;
        for(int i=1;i<3;i++){float y0=i==1?5.2:8.7;vec2 w=vec2(abs(p.z+.3)-.45,p.y-y0);if(ax>2.&&p.z>-1.6&&max(arch(w,.27,1.5),-w.y)<0.)win=true;}
      }
    }
    if(win&&u0.y>.05){float fl=.72+.28*vn(vec2(p.x*2.+p.z*2.,p.y*2.-S*5.));o=vec4(u0.y*fl*1.15,u0.y>.4?2.:0.,p.y*9.,t);}
    else{float f=1.-exp(-max(t-14.,0.)*.012);o=vec4(mix(win?.0:g,.6,f*u3.y),0.,phs,t);}
  }
  wall(rd,-13.5,2.6,8.*u0.x,1.,0.);
  wall(rd,-2.5,1.6,5.2*u0.x,5.,0.);
  wall(rd,1.6,1.25,1.*u0.x,2.,1.);
  wall(rd,4.4,1.0,1.5*u0.x,3.,0.);
}`;
