import { COMMON, TAIL } from "./glsl.js";
const VS = `#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`;

const PRINT = `#version 300 es
precision highp float;
uniform sampler2D A,TX;
uniform vec2 R,Q;
uniform vec3 cInk,cPlate,cPaper,cAcc;
uniform vec4 fx;
uniform vec4 tx;
uniform float boil,px,mis,neg;
out vec4 o;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float d1(float x){return abs(fract(x+.5)-.5)*2.;}
float cut(float ph,float w,float cov,float sp){
  float l=-log2(max(sp*w,1e-6)),k=floor(l),f=l-k,x=ph*exp2(k),aa=2.4*w*exp2(k);
  cov=clamp(cov,0.,1.);
  if(cov<.012)return 0.;
  if(cov>.988)return 1.;
  float c=cov/(1.+f);
  float a=smoothstep(c+aa*.5,c-aa*.5,d1(x)),b=smoothstep(c*f+aa*.5,c*f-aa*.5,d1(x+.5));
  return clamp(max(a,b*step(.02,c*f)),0.,1.);
}
void main(){
  vec2 fc=gl_FragCoord.xy,uv=fc/R,u=fc/px;
  vec2 wob=vec2(vn(u*.09+boil*17.),vn(u*.09+31.-boil*13.))-.5;
  vec2 q=uv+wob*1.5*px/R;
  vec4 s=texture(A,q);
  vec2 e=1.25/Q;
  vec4 n1=texture(A,q+vec2(e.x,0)),n2=texture(A,q-vec2(e.x,0)),n3=texture(A,q+vec2(0,e.y)),n4=texture(A,q-vec2(0,e.y));
  float zm=max(max(n1.w,n2.w),max(n3.w,n4.w)),zn=min(min(n1.w,n2.w),min(n3.w,n4.w)),zd=(zm-zn)/zm;
  float L=s.x,flatk=clamp(s.y,0.,1.),em=clamp(s.y-1.,0.,1.);
  float edge=smoothstep(.10,.22,zd);
  float rough=vn(u*.42+boil*3.)-.5,rough2=vn(u*.13)-.5;
  float ph=s.z,w=clamp(length(vec2(dFdx(ph),dFdy(ph))),1e-4,.5);
  L+=rough*.10+rough2*.08;
  float r1=1.-smoothstep(.46,.93,L),k1=1.-smoothstep(.04,.50,L);
  float red=cut(ph,w,r1+rough*.18*r1*(1.-r1)*4.,7.*px);
  vec4 sm1=texture(A,q+vec2(mis*px,-mis*.6*px)/R);
  float ink=cut(ph,w,k1+rough*.22*k1*(1.-k1)*4.,7.*px);
  float fr=smoothstep(.02,-.02,sm1.x-.70+rough2*.05),fi=smoothstep(.02,-.02,L-.30);
  red=mix(red,fr,flatk);ink=mix(ink,fi,flatk);
  ink=max(ink,edge*(1.-em)*(1.-flatk*.0));
  vec3 paper=cPaper,acc=mix(cPaper,cAcc,em*smoothstep(.55,.8,L));
  float t=texture(TX,uv+wob*1.2*px/R).r*tx.x*(tx.z>0.?smoothstep(tx.z*1.1,tx.z*.9,s.w):1.);
  float fib=vn(u*vec2(.9,.12))*.5+vn(u*vec2(.11,.8))*.5;
  float spk=smoothstep(.93,.97,vn(u*.31+7.))*step(.80-.2*fx.w,vn(u*.021+50.));
  float dry=smoothstep(.52,.9,fib)*.6;
  vec3 c=acc;
  c=mix(c,cPlate*(1.-.10*(fib-.5)),red*(1.-em)*(1.-spk*.7));
  float inkA=ink*(1.-em)*(1.-spk*.8)*(1.-dry*.16);
  c=mix(c,cInk,inkA);
  t=smoothstep(.4,.6,t+rough*.25);
  if(tx.y>.5)c=mix(c,tx.y>1.5?cInk:cPaper,t*(1.-spk*.9)*(1.-dry*.2));
  if(neg>.5){float g=dot(c,vec3(.3,.59,.11));vec3 inv=g>.55?cInk:(g<.14?cPaper:cPlate);c=inv;}
  c*=1.-.07*(fib-.5)-.05*(h2(fc+boil*91.)-.5);
  c=mix(c,cInk,fx.x);c=mix(c,cPaper,fx.y);
  vec2 v=uv-.5;c=mix(c,cInk,smoothstep(.62,1.02,length(v*vec2(1.05,1.15))+rough2*.12)*.75*fx.z);
  o=vec4(c,1);
}`;

export function engine(cv, scenes) {
  const gl = cv.getContext("webgl2", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "high-performance", preserveDrawingBuffer: true });
  if (!gl) throw new Error("webgl2");
  const flt = gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float");
  if (!flt) throw new Error("float target");
  const par = gl.getExtension("KHR_parallel_shader_compile");
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const sh = (t, s) => {
    const x = gl.createShader(t);
    gl.shaderSource(x, s);
    gl.compileShader(x);
    return x;
  };
  const vs = sh(gl.VERTEX_SHADER, VS);
  const make = (src, name) => {
    const p = gl.createProgram(), f = sh(gl.FRAGMENT_SHADER, src);
    gl.attachShader(p, vs);
    gl.attachShader(p, f);
    gl.linkProgram(p);
    return { p, f, src, name, loc: null };
  };
  const done = (x) => !par || gl.getProgramParameter(x.p, par.COMPLETION_STATUS_KHR);
  const ready = (x) => {
    if (x.loc) return x;
    if (!gl.getProgramParameter(x.p, gl.LINK_STATUS)) throw new Error(x.name + " " + gl.getShaderInfoLog(x.f) + gl.getProgramInfoLog(x.p));
    x.loc = {};
    const n = gl.getProgramParameter(x.p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) {
      const a = gl.getActiveUniform(x.p, i), k = a.name.replace("[0]", "");
      x.loc[k] = [gl.getUniformLocation(x.p, a.name), a.type];
    }
    return x;
  };
  const F = { [gl.FLOAT]: "uniform1fv", [gl.FLOAT_VEC2]: "uniform2fv", [gl.FLOAT_VEC3]: "uniform3fv", [gl.FLOAT_VEC4]: "uniform4fv" };
  const use = (x, U) => {
    ready(x);
    gl.useProgram(x.p);
    for (const k in x.loc) {
      const [l, t] = x.loc[k], v = U[k];
      if (v === undefined) continue;
      if (t === gl.SAMPLER_2D) gl.uniform1i(l, v);
      else gl[F[t]](l, typeof v === "number" ? [v] : v);
    }
  };
  const progs = {};
  for (const k in scenes) progs[k] = make(COMMON + scenes[k] + TAIL, k);
  const print = make(PRINT, "print");
  const tex = gl.createTexture(), fb = gl.createFramebuffer(), txt = gl.createTexture();
  let W = 0, H = 0, w = 0, h = 0;
  const par2 = (t, f) => {
    gl.bindTexture(gl.TEXTURE_2D, t);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, f);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, f);
  };
  par2(txt, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 1, 1, 0, gl.RED, gl.UNSIGNED_BYTE, new Uint8Array([0]));
  return {
    gl,
    size(a, b, q) {
      W = cv.width = Math.round(a);
      H = cv.height = Math.round(b);
      w = Math.max(2, Math.round(a * q));
      h = Math.max(2, Math.round(b * q));
      par2(tex, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    },
    step() {
      const a = [print, ...Object.values(progs)], i = a.findIndex((x) => !x.warm);
      if (i < 0) return 1;
      const x = a[i];
      if (done(x)) {
        ready(x);
        if (x !== print) {
          gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
          gl.viewport(0, 0, 4, 4);
          use(x, { R: [4, 4], ro: [0, 2, 6], ta: [0, 2, 0], fov: 1.5, u0: [1.3, 1.4, 2, 2] });
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        }
        x.warm = true;
      }
      return a.filter((y) => y.warm).length / a.length;
    },
    has: (name) => !!progs[name].warm && !!print.warm,
    text(c) {
      par2(txt, gl.LINEAR);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    },
    scene(name, U) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.viewport(0, 0, w, h);
      use(progs[name], { ...U, R: [w, h] });
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    print(U) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, W, H);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, txt);
      gl.activeTexture(gl.TEXTURE0);
      use(print, { ...U, R: [W, H], Q: [w, h], A: 0, TX: 1 });
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
