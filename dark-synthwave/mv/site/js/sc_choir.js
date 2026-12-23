export default `
vec2 cell(vec2 xz,out vec2 id){
  float row=clamp(floor(-xz.y/u0.y+.5),0.,u0.w);
  float off=mod(row,2.)*.5;
  float cx=clamp(floor(xz.x/u0.x-off+.5),-u0.z,u0.z);
  id=vec2(cx,row);
  return vec2((cx+off)*u0.x,-row*u0.y);
}
float litOf(vec2 id){
  if(u1.x<.5)return u1.y;
  float k=id.x+4.;
  if(id.y>.5||k<0.||k>7.5)return u1.y;
  return max(u1.y,lit[int(k)]);
}
float idn(vec2 id){return id.x*7.+id.y*13.+3.;}
float bob(vec2 id){
  if(u3.x<.001)return 0.;
  return u3.x*lit[int(mod(id.x+id.y*3.+32.,8.))];
}
vec3 local(vec3 p,vec2 id,vec2 c,out float s){
  float n=idn(id),w=1.-u3.w;
  vec3 q=p-vec3(c.x+(h1(n)-.5)*.16*w,id.y*u1.z+((h1(n+4.)-.5)*.16-.06)*w+bob(id),c.y+(h1(n+9.)-.5)*.2*w);
  q.xz=rot((h1(n+2.)-.5)*.5*w+u1.w)*q.xz;
  s=mix(1.,.94+.14*h1(n+6.),w);
  return q/s;
}
vec2 map(vec3 p){
  vec2 id,c=cell(p.xz,id);
  float s;vec3 q=local(p,id,c,s);
  float n=idn(id);
  vec2 d=figure(q,n,C*(.75+.25*sin(S*5.+n)));d.x*=s;
  float sd=min(min(p.x-(c.x-u0.x*.5),c.x+u0.x*.5-p.x),99.);
  d.x=min(d.x,max(sd,.0)+.12);
  float f=p.y+.02;
  if(u1.z>.01){float z=-p.z/u0.y+.5;float k=clamp(floor(z),0.,u0.w);f=min(p.y-k*u1.z,box2(vec2(p.z+(k+.5)*u0.y,p.y-(k+1.)*u1.z*.5),vec2(.0,u1.z*.5*step(k+.5,u0.w))));}
  if(f<d.x)d=vec2(f,0.);
  return d;
}
NORMALFN
void glow(vec3 p,float st){vec2 id,c=cell(p.xz,id);float lt=litOf(id);vec3 l=p-vec3(c.x,id.y*u1.z+2.1+bob(id),c.y);HL+=lt*st*.05/(.10+dot(l,l));}
#define GLOW(p,st) glow(p,st);
void image(){
  vec3 rd;vec2 uv;ray(rd,uv);
  MARCH(110,40.,.9)
  HL*=u3.y;
  o=vec4(dark+HL,0.,uv.y*52.+vn(uv*3.)*2.,60.);
  if(!hit){return;}
  vec3 p=ro+rd*t;
  vec2 id,c=cell(p.xz,id);
  float n=idn(id),lt=litOf(id),sg=C*(.75+.25*sin(S*5.+n)),s;
  vec3 nn=nrm(p,.0012*t+.0004);
  vec3 q=local(p,id,c,s);
  vec3 hd=headP(q,n,sg);
  float fog=exp(-t*u2.w);
  if(h.y<.5){
    vec3 lp=vec3(c.x,id.y*u1.z+1.8,c.y);
    float g=lt*1.1/(1.+dot(p-lp,p-lp)*.55);
    o=vec4(mix(dark,g+.03,fog)+HL*.5,0.,p.z*9.+p.x*1.5,t);return;
  }
  if(h.y<1.5){
    o=vec4(mix(dark,robeL(hd,nn,rd,lt,q.y),fog)+HL*.35,0.,q.y*15.+atan(q.x,q.z)*2.2,t);return;
  }
  o=lampShade(hd,nn,rd,h.y,lt,sg,n,t);
  if(o.y<.5)o.x=mix(dark,o.x,mix(fog,1.,.6))+HL*.2;
}`;
