const VS = `#version 300 es
in vec2 a;out vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0,1);}`;
const COMMON = `#version 300 es
precision highp float;in vec2 v;out vec4 o;
uniform vec2 R;uniform float t,beat;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n2(p);p=p*2.03+vec2(17.,9.);a*=.5;}return s;}
`;
const FS1 = COMMON + `
uniform sampler2D fg;uniform int world;uniform vec3 A,B,C;uniform vec4 q;
float xb(vec2 u,float w){vec2 d=min(u,1.-u);float e=min(d.x,d.y);float g=min(abs(u.x-u.y),abs(u.x+u.y-1.))*.7071;float aa=fwidth(e)*1.2+1e-4;return max(1.-smoothstep(w,w+aa,e),1.-smoothstep(w*.55,w*.55+aa,g));}
vec3 cloth(vec2 p){float f=fbm(vec2(p.x*1.6+.25*sin(p.y*1.3+t*.4),p.y*.35-t*.05)*2.2);float g=fbm(vec2(p.x*1.6+.25*sin(p.y*1.3+t*.4)+.012,p.y*.35-t*.05)*2.2);float s=(g-f)*22.;vec3 c=A*(1.+.13*clamp(s,-1.,1.));vec2 m=abs(fract(p*vec2(1.25,1.25)+.5)-.5);float cr=step(max(m.x,m.y),.055)*step(min(m.x,m.y),.011);return mix(c,A*.52,cr);}
vec3 floorw(vec2 p){float hz=q.y;vec3 c=A;float y=hz-p.y;if(y>0.){float z=.62/y;vec2 g=vec2(p.x*z*1.1+q.z,z*1.1+q.x);vec2 i=floor(g),f=fract(g);float k=h2(i);float l=xb(.08+.84*f,.045)*step(.0,1.);vec2 m=step(vec2(.06),f)*step(f,vec2(.94));float in_=m.x*m.y;vec3 tile=mix(B,C,step(1.-q.w,k));vec2 e=(f-.06)/.88;float ln=xb(clamp(e,0.,1.),.03);tile=mix(tile,A*.12,ln*in_);c=mix(A*.86,tile,in_);c=mix(c,A,smoothstep(3.,13.,z));}return c;}
vec3 rays(vec2 p){float a=atan(p.y,p.x)+q.x;float r=length(p);float n=q.y;float s=step(.5,fract(a/6.28318*n+q.z*r));vec3 c=mix(A,B,s);return c;}
vec3 dots(vec2 p){float r=length(p-q.zw);float s=q.x;vec2 g=mat2(.866,.5,-.5,.866)*p*s;vec2 f=fract(g)-.5;float w=clamp((r-q.y)*.9+.08*beat,0.,.75);float d=length(f);float aa=fwidth(d);return mix(A,B,1.-smoothstep(w,w+aa,d));}
vec3 checker(vec2 p){vec2 g=floor(p*q.x+q.zw);return mix(A,B,mod(g.x+g.y,2.));}
vec3 sky(vec2 p){float g=clamp(p.y*.55+.5,0.,1.);vec3 c=mix(B,A,g);vec2 s=p*vec2(.75,1.25)+vec2(t*.05,0.);float lay=0.;for(int i=0;i<3;i++){float fi=float(i);vec2 w=s*(1.7-fi*.42)+vec2(fi*7.3+t*(.02+.03*fi),fi*3.1);float f=fbm(w)+.16*fbm(w*4.)-.05;float base=.70-.07*fi+.20*clamp(p.y+.55-.12*fi,-.6,1.2);float m=smoothstep(base,base+.012,f);float sh=smoothstep(base+.05,base+.062,fbm(w+vec2(-.09,.14))+.16*fbm(w*4.)-.05);vec3 cl=mix(C,vec3(1.),sh);c=mix(c,cl,m);}return c;}
vec3 tunnel(vec2 p){float ar=q.z;p=mat2(cos(q.w),-sin(q.w),sin(q.w),cos(q.w))*p;vec2 a=abs(p*vec2(1./ar,1.));float r=max(a.x,a.y);float z=log(r+1e-3)*2.6-q.x;float i=floor(z),f=fract(z);vec3 c=mix(A,B,mod(i,2.));float k=h1(i+3.);if(k>1.-q.y)c=C;float e=min(f,1.-f);float aa=fwidth(z);c=mix(vec3(.07),c,smoothstep(.03,.03+aa,e));float dg=abs(a.x-a.y)/r;c=mix(vec3(.07),c,smoothstep(.012,.012+fwidth(dg),dg));return c;}
vec3 city(vec2 p){vec3 c=mix(A,B,clamp(.5-p.y*.6,0.,1.));for(int l=0;l<4;l++){float fl=float(l);float s=3.4-fl*.62;float x=p.x*s+fl*13.1+t*(.05+.07*fl);float i=floor(x);float f=fract(x);float h=-.12-.17*fl+.62*h1(i+fl*31.)*(1.-.14*fl);vec3 k=mix(B,C,(fl+1.)/4.);if(p.y<h&&f>.05&&f<.95){c=k;vec2 w=vec2((f-.05)/.9*4.,(h-p.y)*s*2.4);vec2 wi=floor(w),wf=fract(w);float on=step(.72-.1*q.x,h2(wi+i*7.+fl));if(wf.x>.2&&wf.x<.8&&wf.y>.25&&wf.y<.8)c=mix(k*.8,vec3(1.,.85,.0),on*step(.5,fl));}}vec2 m=p-vec2(.62,.58);float d=length(m);c=mix(c,vec3(.95),1.-smoothstep(.16,.163,d));return c;}
void main(){
vec2 p=(v*2.-1.)*vec2(R.x/min(R.x,R.y),R.y/min(R.x,R.y));
vec3 c=A;
if(world==1)c=cloth(p);else if(world==2)c=floorw(p);else if(world==3)c=rays(p);else if(world==4)c=dots(p);else if(world==5)c=checker(p);else if(world==6)c=sky(p);else if(world==7)c=tunnel(p);else if(world==8)c=city(p);
vec4 f=texture(fg,vec2(v.x,1.-v.y));
o=vec4(f.rgb+c*(1.-f.a),1.);}`;
const FS2 = COMMON + `
uniform sampler2D s;uniform float split,zoom,glitch,grain,flash,mosaic,desat,rot,scl;uniform vec2 off;
void main(){
vec2 as=vec2(R.x/R.y,1.);
vec2 u=(v-.5)*as;u=mat2(cos(rot),-sin(rot),sin(rot),cos(rot))*u/scl;u=u/as+.5+off;
if(glitch>0.){float r=floor(u.y*mix(8.,34.,h1(floor(t*24.))));float k=h1(r+floor(t*24.)*7.);if(k>1.-glitch*.6)u.x+=(h1(r*3.+floor(t*24.))-.5)*.32*glitch;}
if(mosaic>1.){vec2 g=R/mosaic;u=(floor(u*g)+.5)/g;}
vec3 c;
if(zoom>.001){c=vec3(0);for(int i=0;i<10;i++){float k=1.-zoom*(float(i)+h2(gl_FragCoord.xy))/10.;c+=texture(s,(u-.5)*k+.5).rgb;}c/=10.;}
else c=texture(s,u).rgb;
if(split>.0002){c.r=texture(s,u+vec2(split,0.)).r;c.b=texture(s,u-vec2(split,split*.4)).b;}
if(desat>0.)c=mix(c,vec3(dot(c,vec3(.3,.59,.11))),desat);
c+=(h2(gl_FragCoord.xy+fract(t)*91.)-.5)*grain;
c=mix(c,vec3(1.),flash);
o=vec4(c,1.);}`;

export function makeGL(cv) {
  const g = cv.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "high-performance" });
  if (!g) return null;
  const sh = (t, s) => {
    const x = g.createShader(t);
    g.shaderSource(x, s);
    g.compileShader(x);
    if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(x));
    return x;
  };
  const prog = (fs) => {
    const p = g.createProgram();
    g.attachShader(p, sh(g.VERTEX_SHADER, VS));
    g.attachShader(p, sh(g.FRAGMENT_SHADER, fs));
    g.bindAttribLocation(p, 0, "a");
    g.linkProgram(p);
    if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p));
    const u = {}, n = g.getProgramParameter(p, g.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) {
      const k = g.getActiveUniform(p, i).name;
      u[k] = g.getUniformLocation(p, k);
    }
    return { p, u };
  };
  const p1 = prog(FS1), p2 = prog(FS2);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
  g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  g.enableVertexAttribArray(0);
  g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  const tex = () => {
    const x = g.createTexture();
    g.bindTexture(g.TEXTURE_2D, x);
    for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.MIRRORED_REPEAT], [g.TEXTURE_WRAP_T, g.MIRRORED_REPEAT]]) g.texParameteri(g.TEXTURE_2D, k, v);
    return x;
  };
  const tf = tex(), tb = tex(), fb = g.createFramebuffer();
  let w = 0, h = 0;
  const rgb = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16) / 255);
  return (src, fx, t, beat) => {
    if (cv.width !== src.width || cv.height !== src.height || w !== src.width || h !== src.height) {
      w = cv.width = src.width;
      h = cv.height = src.height;
      g.bindTexture(g.TEXTURE_2D, tb);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, w, h, 0, g.RGBA, g.UNSIGNED_BYTE, null);
      g.bindFramebuffer(g.FRAMEBUFFER, fb);
      g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, tb, 0);
    }
    g.viewport(0, 0, w, h);
    g.bindTexture(g.TEXTURE_2D, tf);
    g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, src);
    g.bindFramebuffer(g.FRAMEBUFFER, fb);
    g.useProgram(p1.p);
    let u = p1.u;
    g.uniform2f(u.R, w, h);
    g.uniform1f(u.t, t);
    g.uniform1f(u.beat, beat);
    g.uniform1i(u.world, fx.world);
    g.uniform3fv(u.A, rgb(fx.a));
    g.uniform3fv(u.B, rgb(fx.b));
    g.uniform3fv(u.C, rgb(fx.c));
    g.uniform4fv(u.q, fx.q);
    g.drawArrays(g.TRIANGLES, 0, 3);
    g.bindFramebuffer(g.FRAMEBUFFER, null);
    g.bindTexture(g.TEXTURE_2D, tb);
    g.useProgram(p2.p);
    u = p2.u;
    g.uniform2f(u.R, w, h);
    g.uniform1f(u.t, t);
    for (const k of ["split", "zoom", "glitch", "grain", "flash", "mosaic", "desat", "rot", "scl"]) g.uniform1f(u[k], fx[k]);
    g.uniform2f(u.off, fx.dx, fx.dy);
    g.drawArrays(g.TRIANGLES, 0, 3);
  };
}
