export default `
const float SP=.74;
float ph(float k){return 5.2+2.6*abs(sin(k*.39))+.006*k*k+1.1*exp(-k*k*.12);}
vec2 map(vec3 p){
  float d=p.y,m=0.;
  float k=clamp(floor(p.x/SP+.5),-24.,24.),x=p.x-k*SP,H=ph(k);
  float r=length(vec2(x,p.z));
  float R=.285;
  float pi=max(r-R,max(p.y-H,2.7-p.y));
  pi=max(pi,-(length(vec2(r,max(p.y-H+.5,0.)*0.))-.235+step(p.y,H-.6)*9.));
  pi=min(pi,max((r-mix(.09,R,sat((p.y-1.7)/1.)))*.9,max(p.y-2.71,1.65-p.y)));
  float mo=box(vec3(x,p.y-3.05,p.z-.27),vec3(.15,.17,.13));
  pi=max(pi,-mo);
  float rg=length(vec2(r-R,p.y-H+.12))-.035;
  pi=min(pi,rg);
  if(pi<d){d=pi;m=6.;}
  float k2=floor((p.x-SP*.5)/SP+.5),x2=p.x-SP*.5-k2*SP,H2=ph(k2)+3.1+.8*sin(k2*1.1);
  float p2=max(length(vec2(x2,p.z+1.1))-.33,p.y-H2);
  if(p2<d){d=p2;m=7.;}
  float ca=box(p-vec3(0,.85,-.1),vec3(19.,.80,.72));
  ca=min(ca,box(p-vec3(0,1.62,-.1),vec3(19.1,.09,.82)));
  if(ca<d){d=ca;m=5.;}
  float bk=p.z+2.6;if(bk<d){d=bk;m=8.;}
  float cs=box(p-vec3(u0.x,.62,2.5),vec3(1.0,.62,.34));
  cs=min(cs,box(p-vec3(u0.x,1.28,2.36),vec3(.9,.10,.20)));
  if(cs<d){d=cs;m=9.;}
  vec3 q=p-vec3(u0.x,.0,3.75);q.xz=-q.xz;
  q.yz=rot(.10+.06*u0.y)*q.yz;
  vec2 f=figure(q,4.,.4);
  if(f.x<d){d=f.x;m=f.y;}
  return vec2(d,m);
}
NORMALFN
#define GLOW(p,st)
void image(){
  vec3 rd;vec2 uv;ray(rd,uv);
  MARCH(130,60.,.95)
  vec3 p=ro+rd*t;
  o=vec4(dark,0.,uv.y*50.,60.);
  if(hit){
    vec3 nn=nrm(p,.001*t+.0006);float fg=exp(-max(t-9.,0.)*.055);
    float L=.03+.42*u2.z*sat(dot(nn,normalize(vec3(-.7,.35,.6))))+.20*u2.x*pow(1.-sat(dot(nn,-rd)),2.);
    for(int i=0;i<16;i++){
      vec4 e=nt[i];if(e.w<=0.)continue;
      float k=e.x;vec3 l=vec3(k*SP,ph(k)+.8*e.y,.35)-p;float d2=dot(l,l);
      L+=e.y*.62*sat(dot(nn,l)/sqrt(d2)*.8+.2)/(1.+d2*.26);
    }
    float phs=p.y*13.;
    if(h.y<.5)phs=p.z*9.;
    if(h.y>4.5&&h.y<5.5){
      float s=mod(p.x,1.48)-.74;float a=max(arch(vec2(s,p.y-.18),.52,.55),.18-p.y);
      if(nn.z>.6&&a<0.)L*=.25;phs=nn.y>.6?p.z*14.:p.y*12.;
    }
    if(h.y>7.5&&h.y<8.5){L*=.5;phs=p.y*7.;}
    if(h.y>5.5&&h.y<7.5){L+=u2.y*pow(sat(dot(reflect(rd,nn),normalize(vec3(-.5,.25,.8)))),6.);phs=p.y*12.+nn.x*1.4;}
    if(h.y<4.5&&h.y>.5){
      vec3 q=p-vec3(u0.x,.0,3.75);q.xz=-q.xz;q.yz=rot(.10+.06*u0.y)*q.yz;
      vec3 nq=vec3(-nn.x,nn.y,-nn.z),rq=vec3(-rd.x,rd.y,-rd.z);vec3 hd=headP(q,4.,.4);
      if(h.y<1.5)o=vec4(robeL(hd,nq,rq,u0.z,q.y)+L*.8,0.,q.y*15.+atan(q.x,q.z)*2.2,t);
      else{o=lampShade(hd,nq,rq,h.y,u0.z,.4,4.,t);if(o.y<.5)o.x+=L*.5;}
    }else o=vec4(mix(dark,L,fg),0.,phs,t);
  }
  for(int i=0;i<16;i++){
    vec4 e=nt[i];if(e.w<=0.||e.y<.02)continue;
    float k=e.x,tp=(.34-ro.z)/rd.z;
    if(tp<0.)continue;
    vec3 q=ro+rd*tp;float hh=(1.7+3.1*e.z)*e.y,w=.46+.16*e.y;
    vec2 b=vec2(q.x-k*SP,q.y-ph(k)+.12);
    if(b.y<-.2||b.y>hh*1.9||abs(b.x)>w*3.5)continue;
    flamePut(fire(vec2(b.x/(w*(1.+.6*smoothstep(0.,.5,b.y/hh))),b.y/hh),k,S*2.2),tp,1.3);
  }
}`;
