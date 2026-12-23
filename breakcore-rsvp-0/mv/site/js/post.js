import * as T from "../lib/three.js";
import * as X from "./tex.js";
const VS = `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const tri = new T.BufferGeometry();
tri.setAttribute("position", new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
tri.setAttribute("uv", new T.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
const ortho = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), qs = new T.Scene(), quad = new T.Mesh(tri);
quad.frustumCulled = false;
qs.add(quad);
const pass = (fragmentShader, uniforms) => new T.ShaderMaterial({ vertexShader: VS, fragmentShader, uniforms, depthTest: false, depthWrite: false });

const tone = (x) => {
  x = Math.max(x - 0.004, 0);
  const y = Math.min(1, Math.max(0, (x * (x * 1.9 + 0.24)) / (x * (x * 1.72 + 0.72) + 0.13)));
  return y + (y * y * (3 - 2 * y) - y) * 0.4;
};
export const invTone = (c, k = 1) => {
  const q = new T.Color(c);
  for (const i of "rgb") {
    let a = 0, b = 12;
    for (let n = 0; n < 40; n++) tone((a + b) / 2) < q[i] ? (a = (a + b) / 2) : (b = (a + b) / 2);
    q[i] = a / k;
  }
  return q;
};
export function makePost(R, tier) {
  const rt = (o) => new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, ...o });
  const depthed = () => {
    const t = rt({ samples: tier ? 4 : 2 });
    t.depthTexture = new T.DepthTexture(4, 4, T.UnsignedIntType);
    return t;
  };
  const A = depthed(), B = rt({ samples: tier ? 4 : 2 }), Sh = rt({ depthBuffer: false }), b0 = rt({ depthBuffer: false }), b1 = rt({ depthBuffer: false });
  const words = Object.fromEntries(["HAP", "PY", "HAPPY", "BIRTH", "DAY", "TO", "YOU", "DEAR", "BOX"].map((s) => [s, X.tx(1024, 420, (g, w, h) => {
    if (s === "BOX") {
      g.fillStyle = "#fff";
      return g.fillRect(4, 4, w - 8, h - 8);
    }
    let z = 420;
    g.font = `${z}px ${X.F}`;
    const m = g.measureText(s);
    g.save();
    g.translate(w / 2, h * 0.5);
    g.scale(Math.min(3.2, (w * 0.985) / m.width), (h * 0.97) / (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent));
    g.textAlign = "center";
    g.fillStyle = "#fff";
    g.fillText(s, 0, (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
    g.restore();
  }, { clamp: true, data: true })]));
  const blur = pass(`varying vec2 v;uniform sampler2D t;uniform vec2 d;uniform float pre;void main(){vec3 c=vec3(0.);float w=0.;for(int i=-6;i<=6;i++){float g=exp(-float(i*i)/14.);vec3 s=texture2D(t,v+d*float(i)).rgb;if(pre>0.)s=min(s,vec3(9.));c+=s*g;w+=g;}gl_FragColor=vec4(c/w,1.);}`, { t: { value: null }, d: { value: new T.Vector2() }, pre: { value: 0 } });
  const copy = pass(`varying vec2 v;uniform sampler2D t;uniform float gut;uniform vec2 res;void main(){vec2 e=min(v,1.-v)*res;vec3 c=texture2D(t,v).rgb;gl_FragColor=vec4(mix(vec3(.95,.88,.82)*1.3,c,step(gut,min(e.x,e.y))),1.);}`, { t: { value: null }, gut: { value: 0 }, res: { value: new T.Vector2() } });
  const U = {
    t: { value: null }, bl: { value: null }, dep: { value: null }, wd: { value: null }, tB: { value: null },
    res: { value: new T.Vector2(1, 1) }, time: { value: 0 }, px: { value: 1 }, lv: { value: 0 }, strips: { value: 1 }, slip: { value: 0 }, ab: { value: 0 }, exp: { value: 1 },
    grain: { value: 0.06 }, vig: { value: 0.35 }, hal: { value: 0.12 }, fade: { value: 0 }, fcol: { value: new T.Color() }, dof: { value: new T.Vector2(0, 1) }, nf: { value: new T.Vector2(0.03, 90) },
    wm: { value: 0 }, wcol: { value: new T.Color() }, wbg: { value: new T.Color() }, wt: { value: new T.Vector4(0, 0, 1, 1) }, zoom: { value: new T.Vector4(0, 0, 1, 0) }, stamp: { value: -1 }, duo: { value: 0 }, d0: { value: new T.Color("#2a0610") }, d1: { value: new T.Color("#c8102e") }, d2: { value: new T.Color("#fff6ef") }, warp: { value: 0 }, asp: { value: 1.78 }, sat: { value: 1 },
  };
  const fin = pass(`
varying vec2 v;
uniform sampler2D t,bl,dep,wd,tB;uniform vec2 res,dof,nf;uniform float time,px,lv,strips,slip,ab,exp,grain,vig,hal,fade,wm,stamp,duo,warp,asp,sat;uniform vec3 fcol,wcol,wbg,d0,d1,d2;uniform vec4 wt,zoom;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float dz(vec2 p){float z=texture2D(dep,p).r*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}
float coc(vec2 p){float z=dz(p);return clamp(abs(z-dof.y)/z*dof.x,0.,1.);}
vec3 src(vec2 p){
  if(dof.x<=0.)return texture2D(t,p).rgb;
  float c0=coc(p),z0=dz(p);vec3 a=texture2D(t,p).rgb;float w=1.;float R=.02;vec2 fc=floor(p*res);float ig=6.2832*fract(52.9829189*fract(dot(fc,vec2(.06711056,.00583715))));
  for(int i=0;i<22;i++){float f=float(i)+.5;float r=sqrt(f/22.);float th=f*2.39996+ig;vec2 o=vec2(cos(th),sin(th)*asp)*r*R;float c=coc(p+o);float z=dz(p+o);float k=(z<z0-.05?c:max(c0*.999,min(c,c0)));float g=smoothstep(r-.12,r+.02,k)*min(1.,max(0.,k-.06)*12.);vec3 s=min(texture2D(t,p+o).rgb,vec3(7.));a+=s*g*(1.+dot(s,vec3(.2)));w+=g*(1.+dot(s,vec3(.2)));}
  return a/w;}
float bar(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;float k=clamp(dot(q,d)/dot(d,d),0.,1.);return smoothstep(.115,.075,length(q-d*k));}
float digit(vec2 p,float n){int d=int(n+.5);float s=0.;vec2 A=vec2(.18,1.),B=vec2(.82,1.),C=vec2(.18,.5),D=vec2(.82,.5),E=vec2(.18,0.),F=vec2(.82,0.);float g=.1;
 if(d!=1&&d!=4)s=max(s,bar(p,A+vec2(g,0),B-vec2(g,0)));
 if(d!=0&&d!=1&&d!=7)s=max(s,bar(p,C+vec2(g,0),D-vec2(g,0)));
 if(d!=1&&d!=4&&d!=7)s=max(s,bar(p,E+vec2(g,0),F-vec2(g,0)));
 if(d!=1&&d!=2&&d!=3&&d!=7)s=max(s,bar(p,A-vec2(0,g),C+vec2(0,g)));
 if(d!=5&&d!=6)s=max(s,bar(p,B-vec2(0,g),D+vec2(0,g)));
 if(d==0||d==2||d==6||d==8)s=max(s,bar(p,C-vec2(0,g),E+vec2(0,g)));
 if(d!=2)s=max(s,bar(p,D-vec2(0,g),F+vec2(0,g)));return s;}
vec3 tone(vec3 x){x*=exp;x=max(x-.004,0.);vec3 y=(x*(x*1.9+.24))/(x*(x*1.72+.72)+.13);y=clamp(y,0.,1.);return mix(y,y*y*(3.-2.*y),.4);}
void main(){
  vec2 p=v;
  if(px>1.){vec2 c=res/(px*res.y/540.);p=(floor(p*c)+.5)/c;}
  vec2 q=p-.5;float cr=cos(zoom.w),sr=sin(zoom.w);q.x*=asp;q=mat2(cr,-sr,sr,cr)*q;q.x/=asp;q=q/zoom.z+zoom.xy;
  float r2=dot(q*vec2(asp,1.),q*vec2(asp,1.));q*=1.+warp*r2;p=q+.5;
  float sid=0.;
  if(strips>1.){float y=p.y*strips;sid=floor(y);float f=fract(y);float off=(h21(vec2(sid,floor(slip)))-.5);p.y=(f+strips*.5-.5)/strips+off*.05*min(1.,strips/8.);p.y=clamp(p.y+ (sid/strips-.5)*.16,0.,1.);p.x=p.x+off*.16*fract(slip+.0001)*2.;}
  p=1.-abs(1.-mod(p,2.));
  vec3 c;
  if(ab>0.){vec2 d=(p-.5)*ab;c=vec3(texture2D(t,p+d).r,texture2D(t,p).g,texture2D(t,p-d).b);}else c=src(p);
  vec3 b=texture2D(bl,p).rgb;c+=b*b/(1.+b)*vec3(1.,.34,.22)*hal*2.2+b*hal*.35;
  vec2 e=(v-.5);c*=1.-vig*smoothstep(.12,.62,dot(e,e)*1.6);
  if(stamp>=0.){vec2 s=vec2((v.x-1.)*asp+.1157,v.y-.062)/(.036*min(1.,.4+asp*.6));s.x+=3.*.95;float a=0.;for(int i=0;i<4;i++){vec2 k=s-vec2(float(i)*.95,0.);if(k.x>-.1&&k.x<1.1){float dv=pow(10.,float(3-i));a=max(a,digit(k,mod(floor(stamp/dv),10.)));}}c=mix(c,vec3(1.7,.42,.05)*1.5,a*.92);}
  c=tone(c);
  if(duo>0.){float l=dot(c,vec3(.34,.5,.16));l=smoothstep(.02,.92,l);vec3 k=l<.5?mix(d0,d1,l*2.):mix(d1,d2,l*2.-1.);c=mix(c,k,duo);}
  c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,sat);
  if(wm>0.){vec2 k=(v-.5-wt.xy)/wt.zw+.5;float a=k.x>0.&&k.x<1.&&k.y>0.&&k.y<1.?texture2D(wd,k).a:0.;float m=smoothstep(.4,.6,a);if(wm<1.5)c=mix(c,wcol,m);else if(wm<2.5)c=mix(wbg,c,m);else{float l=smoothstep(.05,.85,dot(c,vec3(.34,.5,.16)));c=mix(c,l<.5?mix(wcol,wbg,l*2.):mix(wbg,d0,l*2.-1.),m);}}
  if(lv>0.)c=floor(c*lv+.5)/lv;
  float n=h21(floor(v*res/max(1.,res.y/760.))+fract(time*vec2(7.13,3.71))*91.);c=mix(c,fcol,fade);
  c=clamp(c,0.,1.);
  c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
  float gl=dot(c,vec3(.33));c+=(n-.5)*grain*1.5*(.35+2.6*gl*(1.-gl));
  gl_FragColor=vec4(c,1.);
}`, U);
  const flat = invTone("#f4aec0");
  const draw = (m, to) => {
    quad.material = m;
    R.setRenderTarget(to);
    R.render(qs, ortho);
  };
  const base = { px: 1, lv: 0, strips: 1, slip: 0, ab: 0, exp: 1, grain: 0.055, vig: 0.3, hal: 0.1, fade: 0, wm: 0, stamp: -1, duo: 0, warp: 0, sat: 1 };
  return {
    A, B, Sh, words, U,
    size(w, h) {
      A.setSize(w, h);
      Sh.setSize(w, h);
      B.setSize(Math.round(w * 0.6), Math.round(h * 0.6));
      const k = Math.max(2, Math.round(h / 270));
      b0.setSize(Math.round(w / k), Math.round(h / k));
      b1.setSize(b0.width, b0.height);
      U.res.value.set(w, h);
      U.asp.value = w / h;
    },
    cell(i, cols, rows, clear) {
      const W = Sh.width, Hh = Sh.height, w = W / cols, h = Hh / rows;
      R.setRenderTarget(Sh);
      if (clear) {
        R.setClearColor(flat, 1);
        R.clear();
        R.setClearColor("#2a0610", 1);
      }
      copy.uniforms.t.value = A.texture;
      copy.uniforms.gut.value = Math.max(1.5, Hh * 0.004);
      copy.uniforms.res.value.set(w, h);
      Sh.viewport.set((i % cols) * w, Hh - h * (1 + ((i / cols) | 0)), w, h);
      Sh.scissor.copy(Sh.viewport);
      Sh.scissorTest = true;
      draw(copy, Sh);
      Sh.viewport.set(0, 0, W, Hh);
      Sh.scissorTest = false;
    },
    render(fx, sheet) {
      const s = sheet ? Sh : A;
      for (const k in base) U[k].value = fx[k] ?? base[k];
      U.zoom.value.set(...(fx.view || [0, 0, 1, 0]));
      U.dof.value.set(...(fx.dof && !sheet ? fx.dof : [0, 1]));
      if (sheet) (U.vig.value = 0), (U.hal.value = 0.03);
      if (fx.fcol) U.fcol.value.set(fx.fcol);
      if (fx.duoc) U.d0.value.set(fx.duoc[0]), U.d1.value.set(fx.duoc[1]), U.d2.value.set(fx.duoc[2]);
      if (fx.word) {
        U.wd.value = words[fx.word];
        U.wcol.value.set(fx.wcol || "#fff6ef");
        U.wbg.value.set(fx.wbg || "#f4aec0");
        U.wt.value.set(...(fx.wt || [0, 0, 0.96, 0.62]));
      }
      U.time.value = fx.time || 0;
      blur.uniforms.t.value = s.texture;
      blur.uniforms.pre.value = 1;
      blur.uniforms.d.value.set(1.3 / b0.width, 0);
      draw(blur, b1);
      blur.uniforms.pre.value = 0;
      blur.uniforms.t.value = b1.texture;
      blur.uniforms.d.value.set(0, 1.3 / b0.height);
      draw(blur, b0);
      U.t.value = s.texture;
      U.bl.value = b0.texture;
      U.dep.value = A.depthTexture;
      U.tB.value = B.texture;
      draw(fin, null);
    },
  };
}
