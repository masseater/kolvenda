import * as T from "three";
import { C } from "./core.js";
import { U } from "./felt.js";

const VS = "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}";
const pass = (fragmentShader, uniforms, defines = {}) => new T.ShaderMaterial({ vertexShader: VS, fragmentShader, uniforms: Object.fromEntries(Object.entries(uniforms).map(([k, x]) => [k, { value: x }])), defines, depthTest: false, depthWrite: false });
const DEPTH = "uniform sampler2D tD;uniform vec2 uNF;float lin(vec2 u){float d=texture2D(tD,u).r;return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));}";

const AO = `varying vec2 v;uniform vec2 uTan,uPx;uniform float uR;${DEPTH}
vec3 pos(vec2 u){float z=lin(u);return vec3((u*2.-1.)*uTan*z,-z);}
void main(){vec3 p=pos(v);if(-p.z>90.){gl_FragColor=vec4(1.);return;}
vec3 dx1=pos(v+vec2(uPx.x,0.))-p,dx2=p-pos(v-vec2(uPx.x,0.)),dy1=pos(v+vec2(0.,uPx.y))-p,dy2=p-pos(v-vec2(0.,uPx.y));
vec3 dx=abs(dx1.z)<abs(dx2.z)?dx1:dx2,dy=abs(dy1.z)<abs(dy2.z)?dy1:dy2;vec3 n=normalize(cross(dx,dy));
float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283,o=0.;float R=clamp(uR/(-p.z)/uTan.y*.5,.004,.12);
for(int i=0;i<12;i++){float r=(float(i)+.5)/12.;float t=a+float(i)*2.39996;vec2 u=v+vec2(cos(t)*uTan.y/uTan.x,sin(t))*r*R;
vec3 d=pos(u)-p;float l=dot(d,d);o+=max(0.,dot(d,n)/sqrt(l+1e-5)-.22)*smoothstep(uR*uR*2.2,0.,l);}
gl_FragColor=vec4(vec3(max(0.,1.-o*.17)),1.);}`;

const DOF = `varying vec2 v;uniform sampler2D tC,tA;uniform vec2 uPx;uniform float uFoc,uAp,uMax,uAoK;${DEPTH}
float coc(float z){return clamp(abs(1./uFoc-1./z)*uAp,0.,uMax);}
vec3 src(vec2 u){vec3 c=min(texture2D(tC,u).rgb,vec3(6.));vec2 h=uPx*1.;float a=(texture2D(tA,u+h).r+texture2D(tA,u-h).r+texture2D(tA,u+vec2(h.x,-h.y)).r+texture2D(tA,u+vec2(-h.x,h.y)).r)*.25;
float l=max(c.r,max(c.g,c.b));a=mix(a,1.,smoothstep(1.2,2.,l));vec3 m=mix(vec3(a),pow(vec3(a),vec3(1.)/(c*.6+.45)),.6);return c*mix(vec3(1.),m,uAoK);}
void main(){float z=lin(v),c0=coc(z);vec3 s=src(v);float w=1.;float rs=uMax*uMax/float(TAPS)*.5;float r=rs,t=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283;
if(uMax>.5)for(int i=0;i<TAPS;i++){t+=2.39996323;if(r>uMax)break;vec2 u=v+vec2(cos(t),sin(t))*uPx*r;float zz=lin(u),c=coc(zz);if(zz>z)c=min(c,c0*2.);
float m=smoothstep(r-.5,r+.5,c);s+=mix(s/w,src(u),m);w+=1.;r+=rs/r;}
gl_FragColor=vec4(s/w,1.);}`;

const DOWN = `varying vec2 v;uniform sampler2D t;uniform vec2 uPx;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i/2,i-2*(i/2))*2.-1.;vec3 s=texture2D(t,v+o*uPx).rgb;c+=s*smoothstep(1.,2.2,max(s.r,max(s.g,s.b)));}gl_FragColor=vec4(c*.25,1.);}`;
const BLUR = `varying vec2 v;uniform sampler2D t;uniform vec2 uD;void main(){vec3 c=texture2D(t,v).rgb*.16;for(int i=1;i<7;i++){float f=float(i);float w=exp(-f*f*.09)*.16;c+=(texture2D(t,v+uD*f*1.6).rgb+texture2D(t,v-uD*f*1.6).rgb)*w;}gl_FragColor=vec4(c,1.);}`;
const COPY = `varying vec2 v;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,v);}`;

const PAL = [0x07191c, 0x0f3b3f, 0x2f7f7c, 0x1d2a52, 0xe8412f, 0xf08a24, 0xffc93c, 0xfff1dc, 0xff8fb1, 0x5a2a20, 0x8fc7c4, 0xb87a3d, 0x5d9f4e, 0xcdbfa6];
const pal = PAL.map((h) => {
  const c = new T.Color(h).convertLinearToSRGB();
  return new T.Vector3(c.r, c.g, c.b);
});
const FINAL = `varying vec2 v;uniform sampler2D t,tB;uniform vec2 uRes,uOff;uniform float uExp,uPix,uPal,uDesat,uGrain,uSeed,uZoom,uRot,uFade,uVig,uBloom,uMask;uniform vec4 uFlash;uniform vec3 uTint;uniform vec3 uP[14];
vec3 neutral(vec3 c){float x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<.76)return c;float n=1.-.0576/(p+.24-.76);c*=n/p;return mix(c,vec3(n),1.-1./(.15*(p-n)+1.));}
vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(.0031)),vec3(1./2.4))-.055,step(vec3(.0031308),c));}
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float bay(vec2 p){p=mod(p,4.);float a=mod(p.x,2.)*2.+mod(p.x+p.y,2.)*3.;a=mod(a,4.);float b=mod(floor(p.x*.5),2.)*2.+mod(floor(p.x*.5)+floor(p.y*.5),2.)*3.;b=mod(b,4.);return (a*4.+b+.5)/16.;}
void main(){vec2 as=vec2(uRes.x/uRes.y,1.);vec2 u=(v-.5)*as;float c=cos(uRot),s=sin(uRot);u=mat2(c,-s,s,c)*u/uZoom;u=u/as+.5+uOff;
vec2 cell=vec2(0.);float mask=1.;
if(uPix>0.){vec2 g=vec2(floor(uPix*as.x),uPix);cell=floor(u*g);vec2 f=fract(u*g)-.5;u=(cell+.5)/g;mask=mix(1.,smoothstep(.62,.36,max(abs(f.x),abs(f.y))),uMask);}
vec3 k=texture2D(t,u).rgb+texture2D(tB,u).rgb*uBloom;k*=uExp*uTint;k=srgb(clamp(neutral(k),0.,1.));
float l=dot(k,vec3(.299,.587,.114));k=mix(k,vec3(l)*vec3(.93,1.,1.02),uDesat);
if(uPal>0.){vec3 q=k*1.06+(bay(cell)-.5)*.13;float bd=9.;vec3 b=q;for(int i=0;i<14;i++){vec3 d=(q-uP[i])*vec3(.9,1.2,.8);float e=dot(d,d);if(e<bd){bd=e;b=uP[i];}}k=mix(k,b,uPal);}
k*=mask;k=mix(k,uFlash.rgb,uFlash.a);
vec2 e=(v-.5)*vec2(1.,.9);k*=1.-uVig*dot(e,e)*1.5;
float n=(h(gl_FragCoord.xy+uSeed*37.7)-.5);k+=n*uGrain*(1.-.5*l);k*=uFade;gl_FragColor=vec4(k,1.);}`;

export function makeLook(cv) {
  const r = new T.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: "high-performance", alpha: false });
  r.shadowMap.enabled = true;
  r.shadowMap.type = T.PCFShadowMap;
  r.toneMapping = T.NoToneMapping;
  r.outputColorSpace = T.LinearSRGBColorSpace;
  r.autoClear = true;
  const mobile = matchMedia("(pointer:coarse)").matches && Math.min(screen.width, screen.height) < 900;
  const scene = new T.Scene();
  scene.background = new T.Color(C.deep);
  const env = new T.Scene();
  const box = (c, k, p, s, side = T.FrontSide) => {
    const m = new T.Mesh(new T.BoxGeometry(...s), new T.MeshBasicMaterial({ color: c, side }));
    m.material.color.multiplyScalar(k);
    m.position.set(...p);
    env.add(m);
  };
  box(0x8f9893, 1, [0, 0, 0], [40, 40, 40], T.BackSide);
  box(0xfff0d8, 9, [-9, 13, 8], [8, 0.2, 6]);
  box(0xbfe6ff, 4.5, [15, 4, 2], [0.2, 8, 8]);
  box(0xffffff, 5, [-6, 4, 17], [3, 9, 0.2]);
  box(0x1a2224, 1, [5, 2, 17], [9, 10, 0.2]);
  box(0xffb48a, 1.6, [0, -15, 6], [16, 0.2, 9]);
  box(0x162022, 1, [0, 4, -17], [18, 8, 0.2]);
  const pm = new T.PMREMGenerator(r);
  scene.environment = pm.fromScene(env, 0.03).texture;
  pm.dispose();
  const hemi = new T.HemisphereLight(0xffffff, 0x553322, 1), key = new T.DirectionalLight(0xffffff, 3), rim = new T.DirectionalLight(0xffffff, 1), p1 = new T.PointLight(0xffffff, 0, 60, 1.6), p2 = new T.PointLight(0xffffff, 0, 60, 1.6);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(mobile ? 1024 : 2048);
  key.shadow.radius = 4;
  key.shadow.normalBias = 0.035;
  key.shadow.bias = -0.0004;
  scene.add(hemi, key, key.target, rim, rim.target, p1, p2);
  const v3 = new T.Vector3();
  const lights = ({ k = [[-6, 10, 9], 0xfff0dc, 3], h = [0xfff4e2, 0x7a4a30, 1], r: rr = [[6, 6, -8], 0xcfeaff, 1.6], a = [[0, 9, 0], 0xffffff, 0], b = [[0, 0, 0], 0xffffff, 0], at = [0, 0, 0], size = 9, env: e = 1 } = {}) => {
    key.target.position.set(...at);
    key.position.set(...k[0]).setLength(40).add(key.target.position);
    key.color.set(k[1]);
    key.intensity = k[2];
    const c = key.shadow.camera;
    if (c.right !== size) {
      Object.assign(c, { left: -size, right: size, top: size, bottom: -size, near: 1, far: 90 });
      c.updateProjectionMatrix();
    }
    hemi.color.set(h[0]);
    hemi.groundColor.set(h[1]);
    hemi.intensity = h[2];
    rim.target.position.set(...at);
    rim.position.set(...rr[0]).add(rim.target.position);
    rim.color.set(rr[1]);
    rim.intensity = rr[2];
    p1.position.set(...a[0]);
    p1.color.set(a[1]);
    p1.intensity = a[2];
    p2.position.set(...b[0]);
    p2.color.set(b[1]);
    p2.intensity = b[2];
    scene.environmentIntensity = e;
    U.amb.value.set(h[0]).multiplyScalar(0.32 * h[2] + 0.04 * k[2]);
  };
  const cam = new T.PerspectiveCamera(30, 16 / 9, 0.3, 320);
  const half = { type: T.HalfFloatType, depthBuffer: false };
  const A = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: mobile ? 2 : 4 });
  A.depthTexture = new T.DepthTexture(4, 4, T.UnsignedIntType);
  const O = new T.WebGLRenderTarget(4, 4, { depthBuffer: false }), B = new T.WebGLRenderTarget(4, 4, half), F = new T.WebGLRenderTarget(4, 4, half), S1 = new T.WebGLRenderTarget(4, 4, half), S2 = new T.WebGLRenderTarget(4, 4, half);
  const V = () => new T.Vector2();
  const nf = new T.Vector2(cam.near, cam.far);
  const ao = pass(AO, { tD: A.depthTexture, uNF: nf, uTan: V(), uPx: V(), uR: 0.9 });
  const dof = pass(DOF, { tC: A.texture, tA: O.texture, tD: A.depthTexture, uNF: nf, uPx: V(), uFoc: 10, uAp: 0, uMax: 0, uAoK: 1 }, { TAPS: mobile ? 26 : 48 });
  const down = pass(DOWN, { t: B.texture, uPx: V() }), blur = pass(BLUR, { t: null, uD: V() }), copy = pass(COPY, { t: null });
  const fin = pass(FINAL, { t: F.texture, tB: S1.texture, uRes: V(), uOff: V(), uExp: 1, uPix: 0, uPal: 0, uMask: 0, uDesat: 0, uGrain: 0.05, uSeed: 0, uZoom: 1, uRot: 0, uFade: 1, uVig: 0.25, uBloom: 0.5, uFlash: new T.Vector4(), uTint: new T.Vector3(1, 1, 1), uP: pal });
  const fs = new T.Mesh(new T.PlaneGeometry(2, 2), copy), fsS = new T.Scene(), fsC = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  fs.frustumCulled = false;
  fsS.add(fs);
  const run = (m, to) => {
    fs.material = m;
    r.setRenderTarget(to);
    r.render(fsS, fsC);
  };
  let w = 4, h = 4;
  const look = {
    r, scene, cam, lights, mobile, fin: fin.uniforms, hdr: F,
    size(W, H, k) {
      w = Math.max(16, Math.round(W * k));
      h = Math.max(16, Math.round(H * k));
      r.setPixelRatio(1);
      r.setSize(w, h, false);
      A.setSize(w, h);
      B.setSize(w, h);
      F.setSize(w, h);
      O.setSize(w >> 1, h >> 1);
      S1.setSize(w >> 2, h >> 2);
      S2.setSize(w >> 2, h >> 2);
      cam.aspect = w / h;
      ao.uniforms.uPx.value.set(2 / w, 2 / h);
      dof.uniforms.uPx.value.set(1 / w, 1 / h);
      down.uniforms.uPx.value.set(1 / w, 1 / h);
      fin.uniforms.uRes.value.set(w, h);
      return [w, h];
    },
    aim(p, l, f, roll = 0, near = 0.3) {
      cam.near = near;
      nf.x = near;
      const k = Math.max(1, 1.02 / cam.aspect);
      cam.fov = (Math.atan(Math.tan((f * Math.PI) / 360) * k) * 360) / Math.PI;
      cam.position.set(...p);
      cam.up.set(0, 1, 0);
      cam.lookAt(v3.set(...l));
      cam.rotateZ(roll);
      cam.updateProjectionMatrix();
    },
    draw3d({ focus = 10, ap = 1, aoR = 0.9, aoK = 1 } = {}) {
      r.setRenderTarget(A);
      r.render(scene, cam);
      const t = Math.tan((cam.fov * Math.PI) / 360);
      ao.uniforms.uTan.value.set(t * cam.aspect, t);
      ao.uniforms.uR.value = aoR;
      run(ao, O);
      const d = dof.uniforms, px = h / 1080;
      d.uFoc.value = focus;
      d.uMax.value = ap > 0 ? 22 * px : 0;
      d.uAp.value = (ap * 60 * h) / 1080 / Math.tan((cam.fov * Math.PI) / 360) * 0.6;
      d.uAoK.value = aoK;
      run(dof, B);
      run(down, S1);
      for (let i = 0; i < 2; i++) {
        blur.uniforms.t.value = S1.texture;
        blur.uniforms.uD.value.set((1 + i) / S1.width, 0);
        run(blur, S2);
        blur.uniforms.t.value = S2.texture;
        blur.uniforms.uD.value.set(0, (1 + i) / S1.height);
        run(blur, S1);
      }
    },
    finish(overlay) {
      copy.uniforms.t.value = B.texture;
      run(copy, F);
      if (overlay) overlay(r, F);
      run(fin, null);
    },
  };
  return look;
}
