const HEAD = `#version 300 es
precision highp float;precision highp int;
`;
const DEFORM = `
uniform vec4 uWave;
float wave(vec3 p,float m){return m>6.5&&m<7.5?uWave.z*sin(uWave.x*p.x+uWave.y*p.z-uWave.w):0.;}
vec3 waveN(vec3 n,vec3 p,float m){if(m<6.5||m>7.5||uWave.z==0.)return n;float c=uWave.z*cos(uWave.x*p.x+uWave.y*p.z-uWave.w);return normalize(vec3(-c*uWave.x,1.,-c*uWave.y));}`;

export const SOLID_V = `${HEAD}${DEFORM}
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec3 aH;
layout(location=3)in vec4 r0;layout(location=4)in vec4 r1;layout(location=5)in vec4 r2;
layout(location=6)in vec4 aC;layout(location=7)in vec4 aD;layout(location=8)in vec4 aE;
uniform mat4 uVP;uniform vec4 uLine;
out vec3 vP;out vec3 vN;out vec3 vL;flat out vec4 vC;flat out vec4 vD;flat out vec4 vE;
vec3 rot(vec3 n){return normalize(vec3(dot(cross(r1.xyz,r2.xyz),n),dot(cross(r2.xyz,r0.xyz),n),dot(cross(r0.xyz,r1.xyz),n))+1e-9);}
void main(){
  vec4 q=vec4(aP,1.);vec3 w=vec3(dot(r0,q),dot(r1,q),dot(r2,q));
  vec3 n=waveN(rot(aN),w,aE.y);vP=w;vP.y+=wave(w,aE.y);vN=n;vL=aP;vC=aC;vD=aD;vE=aE;
  gl_Position=uVP*vec4(vP,1.);
  if(uLine.x>0.){
    vec3 h=rot(aH);vec4 c=uVP*vec4(vP+h*.01,1.);
    vec2 d=(c.xy/max(c.w,.001)-gl_Position.xy/max(gl_Position.w,.001))*uLine.yz;
    float k=uLine.x*aE.x*clamp(uLine.w/max(gl_Position.w,.001),.16,1.5);
    float l=length(d);
    gl_Position.xy+=(l>1e-6?d/l:vec2(0.))*k*2./uLine.yz*max(gl_Position.w,.001);
    gl_Position.z+=.0006*gl_Position.w;
  }
}`;

export const LIGHT = `
uniform vec3 uSun;uniform vec3 uEye;uniform vec3 uShade;uniform vec3 uGround;uniform mat4 uSM;uniform float uShOn;
uniform highp sampler2DShadow uShadow;
float shade(vec3 p,vec3 n){
  float nl=dot(n,uSun),w=max(fwidth(nl),.004),l=smoothstep(-w,w,nl-.02);
  if(uShOn>0.&&l>0.){
    vec4 q=uSM*vec4(p+n*uShOn,1.);vec3 s=q.xyz*.5+.5;
    if(all(greaterThan(s,vec3(0.)))&&all(lessThan(s,vec3(1.)))){
      vec2 t=.6/vec2(textureSize(uShadow,0));s.z-=.0012;
      float a=(texture(uShadow,s+vec3(t.x,t.y,0))+texture(uShadow,s+vec3(-t.x,t.y,0))+texture(uShadow,s+vec3(t.x,-t.y,0))+texture(uShadow,s+vec3(-t.x,-t.y,0)))*.25;
      l=min(l,smoothstep(.3,.7,a));
    }
  }
  return l;
}`;

export const SOLID_F = `${HEAD}${LIGHT}
in vec3 vP;in vec3 vN;in vec3 vL;flat in vec4 vC;flat in vec4 vD;flat in vec4 vE;
uniform vec4 uLine;uniform vec3 uInk;uniform float uT;
out vec4 o;
float aa(float d){float w=fwidth(d);return smoothstep(-w,w,d);}
void main(){
  if(uLine.x>0.){o=vec4(vD.a>1.5?vD.rgb:uInk,1.);return;}
  int m=int(vE.y+.5);vec3 c=vC.rgb,n=normalize(vN),v=normalize(uEye-vP);
  if(m==1){
    vec3 d=normalize(vL),g=normalize(vec3(vE.z,vE.w,1.));
    float a=acos(clamp(dot(d,g),-1.,1.)),lid=vD.a;
    vec3 e=mix(vec3(.985,.975,.94),vD.rgb,aa(.62-a));
    e=mix(e,vec3(.05,.045,.05),aa(.34-a));
    vec3 k=normalize(g+vec3(-.34,.42,0.));e=mix(e,vec3(1.),aa(.17-acos(clamp(dot(d,k),-1.,1.))));
    float up=d.y-(lid*2.1-1.05),dn=(-d.y)-(lid*1.6-.55);
    float cl=max(aa(up),aa(dn));
    e=mix(e,vC.rgb,cl);
    float l=shade(vP,n);o=vec4(mix(e*uShade,e,max(l,.55*(1.-cl))),1.);
    return;
  }
  if(m==2){float s=aa(sin(vL.x*vE.z+vE.w)*.5);c=mix(c,vD.rgb,s);}
  if(m==3){vec2 q=vL.xz;float r=length(q);float h=1e3;
    for(int i=0;i<10;i++){float t=radians(vE.z+58.+30.*float(i));h=min(h,length(q-vE.w*vec2(cos(t),-sin(t))));}
    float rr=vE.w*.262;if(h<rr)discard;
    c=mix(c,vD.rgb,1.-smoothstep(rr*1.10,rr*1.10+fwidth(h),h));
  }
  if(m==4){float l=shade(vP,n);o=vec4(mix(vD.rgb,c,l),1.);return;}
  if(m==5){o=vec4(c,1.);return;}
  if(m==6){vec2 q=vP.xz*vE.z;float s=aa(sin(q.x*3.14159)*sin(q.y*3.14159)*.3);c=mix(c,vD.rgb,s);float l=shade(vP,n);o=vec4(mix(c*uShade,c,l),1.);return;}
  if(m==7){float s=aa(sin(vP.z*vE.z+vE.w)*.5);c=mix(c,vD.rgb,s);float l=shade(vP,n);o=vec4(mix(c*uShade,c,l),1.);return;}
  if(m==8){float r=length(vP.xz-vD.xy);c=mix(c,uGround,aa(sin(r*vE.z-vE.w)*.5));float l=shade(vP,n);o=vec4(mix(c*uShade,c,l),1.);return;}
  float l=shade(vP,n);
  vec3 col=mix(c*uShade,c,l);
  float g=vC.a;
  if(g>0.){
    vec3 r=reflect(-v,n);float hl=dot(r,uSun);
    float rim=1.-dot(n,v);
    float band=aa(r.y-.02)*aa(.34-r.y)*aa(rim-.16);
    col=mix(col,mix(c,uGround,.55),band*g*.75);
    col=mix(col,vec3(1.,.99,.96),aa(hl-(1.-.055*g))*l);
  }
  o=vec4(col,1.);
}`;

export const DEPTH_F = `${HEAD}
in vec3 vL;flat in vec4 vE;
void main(){if(int(vE.y+.5)==3){vec2 q=vL.xz;for(int i=0;i<10;i++){float t=radians(vE.z+58.+30.*float(i));if(length(q-vE.w*vec2(cos(t),-sin(t)))<vE.w*.262)discard;}}}`;

export const CORD_V = `${HEAD}${DEFORM}
layout(location=0)in vec2 aT;
layout(location=3)in vec4 r0;layout(location=4)in vec4 r1;layout(location=5)in vec4 r2;
layout(location=6)in vec4 aC;layout(location=7)in vec4 aD;layout(location=8)in vec4 aE;
uniform mat4 uVP;uniform vec4 uLine;
out vec3 vP;out vec3 vN;out vec3 vL;flat out vec4 vC;flat out vec4 vD;flat out vec4 vE;
vec3 path(float t){
  if(aE.w>.5){
    float s=aD.x+t*aE.x;
    return r0.xyz+vec3(r1.x*sin(s*r2.x),r1.y*sin(s*r2.y+1.3),r1.z*cos(s*r2.z))+vec3(0.,aC.w*sin(aD.y*t-aD.z),0.);
  }
  vec3 a=r0.xyz,b=r1.xyz,c=r2.xyz;float u=1.-t;
  vec3 p=u*u*a+2.*u*t*c+t*t*b;
  float e=sin(3.14159*t);
  return p+vec3(aE.y*cos(aD.y*t-aD.z),1.,aE.z*sin(aD.y*t-aD.z*.7))*vec3(e,aC.w*sin(aD.y*t-aD.z)*e,e);
}
vec3 coil(float t){
  vec3 p=path(t),q=normalize(path(t+.004)-path(t-.004)+1e-6);
  vec3 h=abs(q.y)>.9?vec3(1,0,0):vec3(0,1,0),x=normalize(cross(h,q)),y=cross(q,x);
  float a=6.28318*r2.w*t,r=r0.w*smoothstep(0.,.05,t)*smoothstep(1.,.95,t);
  return p+r*(cos(a)*x+sin(a)*y);
}
void main(){
  float t=aT.x,e=.12/max(r2.w,3.);
  vec3 p=coil(t),q=normalize(coil(t+e)-coil(t-e)+1e-6);
  vec3 h=abs(q.y)>.95?vec3(1,0,0):vec3(0,1,0),x=normalize(cross(h,q)),y=cross(q,x);
  vec3 n=cos(aT.y)*x+sin(aT.y)*y;
  float w=r1.w*(uLine.x>0.?1.:1.);
  vec3 g=p+n*w;vN=n;vP=g;vL=vec3(0.);vC=vec4(aC.rgb,aD.w);vD=vec4(uLine.x>0.?vec3(0.):vec3(0.),0.);vE=vec4(1.,0.,0.,0.);
  gl_Position=uVP*vec4(vP,1.);
  if(uLine.x>0.){
    vec4 c=uVP*vec4(vP+vN*.01,1.);vec2 d=(c.xy/max(c.w,.001)-gl_Position.xy/max(gl_Position.w,.001))*uLine.yz;float l=length(d);
    gl_Position.xy+=(l>1e-6?d/l:vec2(0.))*uLine.x*clamp(uLine.w/max(gl_Position.w,.001),.16,1.5)*2./uLine.yz*max(gl_Position.w,.001);
    gl_Position.z+=.0006*gl_Position.w;
  }
}`;

export const TYPE_V = `${HEAD}
layout(location=0)in vec2 aT;uniform mat4 uVP;uniform vec4 uR0;uniform vec4 uR1;uniform vec4 uR2;uniform vec4 uBox;out vec2 vT;
void main(){vec4 q=vec4(uBox.xy+aT*uBox.zw,0.,1.);vT=vec2(aT.x,1.-aT.y);gl_Position=uVP*vec4(dot(uR0,q),dot(uR1,q),dot(uR2,q),1.);}`;
export const TYPE_F = `${HEAD}
in vec2 vT;uniform sampler2D uX;uniform vec4 uC;uniform vec4 uK;uniform vec4 uClip;out vec4 o;
void main(){vec2 t=texture(uX,vT).rg;if(vT.x<uClip.x||vT.x>uClip.z||vT.y<uClip.y||vT.y>uClip.w)discard;float k=t.g*uK.a;float a=max(t.r,k)*uC.a;if(a<.01)discard;vec3 c=mix(uK.rgb,uC.rgb,uK.a>0.?t.r:1.);o=vec4(c*a,a);}`;

export const QUAD_V = `${HEAD}
out vec2 vU;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);vU=p*.5+.5;gl_Position=vec4(p,1.,1.);}`;

export const BACK_F = `${HEAD}
in vec2 vU;uniform int uMode;uniform vec3 uA;uniform vec3 uB;uniform vec3 uCc;uniform vec4 uP;uniform vec2 uRes;uniform vec2 uAt;out vec4 o;
float aa(float d){float w=max(fwidth(d),1e-4);return smoothstep(-w*.75,w*.75,d);}
void main(){
  vec2 p=(vU*2.-1.-uAt)*uRes/min(uRes.x,uRes.y);vec3 c=uA;float r=length(p),a=atan(p.y,p.x);
  if(uMode==1)c=mix(uA,uB,aa(sin(log(r+.02)*uP.x+a*uP.y-uP.z)-uP.w));
  if(uMode==2)c=mix(uA,uB,aa(sin(r*uP.x-uP.z+uP.y*sin(a*6.))-uP.w));
  if(uMode==3){float x=log(r+1e-3)*uP.x-uP.z,y=a/6.28318*uP.y+uP.w*log(r+1e-3);float f=sin(x*3.14159)*sin(y*6.28318);c=mix(uA,uB,aa(f*min(1.,r*6.)));}
  if(uMode==4){float y=p.y*uP.x+uP.y*sin(p.x*2.1+uP.z)+uP.y*.6*sin(p.x*3.7-uP.z*1.3+1.);c=mix(uA,uB,aa(sin(y*3.14159)-uP.w));}
  if(uMode==5){vec2 g=p*uP.x;vec2 i=floor(g);if(mod(i.y,2.)>.5)g.x+=.5;vec2 f=fract(g)-.5;vec2 ce=(floor(g)+.5)/uP.x;float s=uP.y+uP.w*sin(length(ce)*6.-uP.z);c=mix(uA,uB,aa(s-length(f)));}
  if(uMode==6){float k=floor((vU.x+uP.z)*uP.x);k=mod(k,3.);c=k<.5?uA:k<1.5?uB:uCc;}
  if(uMode==7){float y=vU.y;c=mix(uA,uB,aa(uP.x-y));}
  o=vec4(c,1.);
}`;

export const POST_F = `${HEAD}
in vec2 vU;uniform sampler2D uX;uniform vec2 uRes;uniform vec4 uHole;uniform vec4 uKal;uniform vec4 uZoom;uniform vec4 uTone;uniform vec4 uCut;uniform vec3 uInk;uniform vec3 uPaper;uniform float uFade;out vec4 o;
float aa(float d,float w){return smoothstep(-w,w,d);}
float luma(vec3 c){return dot(c,vec3(.299,.587,.114));}
void main(){
  float s=min(uRes.x,uRes.y);vec2 p=(vU*2.-1.)*uRes/s;
  vec2 q=p;
  float cz=cos(uZoom.w),sz=sin(uZoom.w);q=mat2(cz,sz,-sz,cz)*(q/uZoom.x);
  if(uKal.x>.5){
    float r=length(q),a=atan(q.y,q.x)+uKal.y,k=6.28318/uKal.x;a=mod(a,k);a=abs(a-k*.5);
    vec2 f=vec2(cos(a+uKal.w),sin(a+uKal.w))*r;q=mix(q,f,uKal.z);
  }
  if(uCut.x>.5){float b=floor((vU.y)*uCut.x);q.x+=(fract(sin(b*91.7+uCut.y)*437.5)-.5)*uCut.z;}
  q+=uZoom.yz;
  vec2 u=q*s/uRes*.5+.5;u=abs(mod(u+1.,2.)-1.);
  vec3 c=texture(uX,u).rgb;
  if(uTone.x>0.){
    vec2 g=mat2(.866,.5,-.5,.866)*(vU*uRes)/uTone.y;vec2 f=fract(g)-.5;
    float l=luma(c),d=length(f)-.72*sqrt(clamp(1.-l,0.,1.));
    vec3 t=l>.93?uPaper:l<.07?uInk:mix(uInk,uPaper,aa(d,.9/uTone.y));
    c=mix(c,t,uTone.x);
  }
  if(uHole.x>0.){
    vec2 h=(p-vec2(0.,uHole.w))/uHole.y;float r=length(h),k=clamp(floor(r+.5),0.,3.),d=1e3;
    for(int j=-1;j<=1;j++){float kk=clamp(k+float(j),0.,3.);float n=max(1.,6.*kk),a=atan(h.y,h.x),t=(floor(a/6.28318*n+.5))/n*6.28318;d=min(d,length(h-kk*vec2(cos(t),sin(t))));}
    float w=1.5/(uHole.y*s*.5),e=d-uHole.x;
    vec3 rim=mix(uInk,uPaper,.20);
    vec3 m=mix(rim,uInk,aa(e-.035,w));
    c=mix(c,m,aa(e,w));
  }
  o=vec4(mix(c,uInk,uFade),1.);
}`;
