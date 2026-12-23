import * as T from "./three.module.js";
T.ColorManagement.enabled = false;
const v3 = (x, y, z) => new T.Vector3(x, y, z);
const c3 = (h) => {
  const n = parseInt(h.slice(1), 16);
  return v3(...[n >> 16, (n >> 8) & 255, n & 255].map((v) => (v / 255) ** 2.2));
};
export const U = {
  uP: { value: 0 }, uPx: { value: 0.001 }, uSun: { value: v3(0, 0.3, -1).normalize() }, uSunC: { value: v3(1, 1, 1) }, uZen: { value: v3(0.3, 0.4, 0.6) }, uHor: { value: v3(0.8, 0.8, 0.8) }, uAmb: { value: 1 }, uFog: { value: 0.004 },
  uGlow: { value: v3(0.2, 0.3, 1) }, uCloud: { value: new T.Vector4(0.5, 0.5, 0, 1) }, uCloudL: { value: v3(1, 1, 1) }, uCloudD: { value: v3(0.5, 0.5, 0.5) }, uWind: { value: 0 }, uDisk: { value: 0.02 }, uDiskI: { value: 4 }, uWet: { value: 0 }, uStar: { value: 0 },
};
export const ATM = `
uniform float uDiskI,uP,uPx,uAmb,uFog,uWind,uDisk,uWet,uStar;uniform vec3 uSun,uSunC,uZen,uHor,uGlow,uCloudL,uCloudD;uniform vec4 uCloud;
float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
vec3 air(vec3 d){float h=max(d.y,0.);vec3 c=mix(uHor,uZen,1.-exp(-h*3.2));float s=max(dot(d,uSun),0.);c+=uSunC*(pow(s,5.)*uGlow.x*.25+pow(s,40.)*uGlow.y*.5+pow(s,420.)*uGlow.z);return c;}
vec3 fog(vec3 c,vec3 w){vec3 d=w-cameraPosition;float l=length(d);float f=1.-exp(-pow(l*uFog,1.25));return mix(c,air(normalize(vec3(d.x,max(d.y,l*.01),d.z))),f);}
vec4 pack(vec3 c){c=max(c,0.);return vec4(c/(1.+max(c.r,max(c.g,c.b))),1.);}`;
const UNP = `vec3 unp(vec3 c){return c/max(1.-max(c.r,max(c.g,c.b)),.02);}`;
export const mat = ({ v, f, uniforms = {}, ...o }) => new T.ShaderMaterial({ ...o, uniforms: { ...U, ...uniforms }, vertexShader: v.replace("#ATM", ATM), fragmentShader: f.replace("#ATM", ATM) });

export function makeSky() {
  const m = new T.Mesh(new T.PlaneGeometry(2, 2), mat({
    depthTest: false, depthWrite: false, uniforms: { uInv: { value: new T.Matrix4() } },
    v: `varying vec3 vD;uniform mat4 uInv;void main(){vec4 a=uInv*vec4(position.xy,1.,1.);vD=a.xyz/a.w-cameraPosition;gl_Position=vec4(position.xy,1.,1.);}`,
    f: `varying vec3 vD;#ATM
void main(){vec3 d=normalize(vD);vec3 c=air(d);float s=dot(d,uSun);
if(uStar>0.&&d.y>0.){vec2 q=vec2(atan(d.x,-d.z),d.y)*170.;float r=h1(floor(q));vec2 f=fract(q)-.5;c+=uStar*step(.985,r)*smoothstep(.16,.02,length(f))*vec3(.8,.9,1.)*(.3+r*8.-7.9);}
float disk=smoothstep(cos(uDisk),cos(uDisk*.985),s)*step(.0001,uDisk);c+=uSunC*disk*uDiskI;
if(uCloud.x>0.&&d.y>.004){vec2 q=d.xz/(d.y+.09)*uCloud.w+vec2(uP*.004+uCloud.z,uCloud.z*.7);float n=fbm(q*1.3+fbm(q*.7)*.9);float k=smoothstep(1.-uCloud.x,1.-uCloud.x+uCloud.y,n);float e=fbm(q*1.3+uSun.xz*.35+fbm(q*.7)*.9);float lit=clamp((n-e)*2.2+.55,0.,1.);vec3 cc=mix(uCloudD,uCloudL,lit)+uSunC*pow(max(s,0.),12.)*(1.-k)*.6;k*=1.-disk*.0;c=mix(c,cc,k*smoothstep(.004,.12,d.y)*.94);}
gl_FragColor=pack(c);}`,
  }));
  m.frustumCulled = false;
  m.renderOrder = -10;
  m.onBeforeRender = (r, s, cam) => m.material.uniforms.uInv.value.copy(cam.projectionMatrixInverse).premultiply(cam.matrixWorld);
  return m;
}
export class Ribbon {
  constructor(n, col = "#0b0c0e", gloss = 1) {
    this.n = n;
    this.pos = new Float32Array(n * 6);
    this.tan = new Float32Array(n * 6);
    this.wid = new Float32Array(n * 2);
    const side = new Float32Array(n * 2), idx = [];
    for (let i = 0; i < n; i++) {
      side[i * 2] = 1;
      side[i * 2 + 1] = -1;
      if (i) idx.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2, i * 2 - 1, i * 2 + 1);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.BufferAttribute(this.pos, 3).setUsage(T.DynamicDrawUsage));
    g.setAttribute("tan", new T.BufferAttribute(this.tan, 3).setUsage(T.DynamicDrawUsage));
    g.setAttribute("wid", new T.BufferAttribute(this.wid, 1).setUsage(T.DynamicDrawUsage));
    g.setAttribute("side", new T.BufferAttribute(side, 1));
    g.setIndex(idx);
    this.mesh = new T.Mesh(g, mat({
      side: T.DoubleSide, uniforms: { uCol: { value: c3(col) }, uGloss: { value: gloss } },
      v: `attribute vec3 tan;attribute float wid,side;varying float vS;varying vec3 vW,vN,vV;#ATM
void main(){vec4 w=modelMatrix*vec4(position,1.);vec3 v=cameraPosition-w.xyz;float l=length(v);v/=l;vec3 t=normalize(tan+vec3(1e-5,0,0));vec3 n=normalize(cross(t,v));float r=wid>0.?max(wid,uPx*l*.6):0.;w.xyz+=n*side*r;vS=side;vN=n;vV=v;vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
      f: `varying float vS;varying vec3 vW,vN,vV;uniform vec3 uCol;uniform float uGloss;#ATM
void main(){vec3 n=normalize(vN*vS+vV*sqrt(max(0.,1.-vS*vS)));vec3 r=reflect(-vV,n);float nl=max(dot(n,uSun),0.);vec3 c=uCol*(air(vec3(0,1,0))*uAmb*(.5+.5*n.y)+uSunC*nl);c+=air(vec3(r.x,abs(r.y),r.z))*(.05+.5*pow(1.-max(dot(n,vV),0.),3.))*uGloss*(.35+uWet);c+=uSunC*pow(max(dot(r,uSun),0.),24.)*(.5+uWet*.35)*uGloss;gl_FragColor=pack(fog(c,vW));}`,
    }));
    this.mesh.frustumCulled = false;
  }
  set(i, x, y, z, r) {
    const k = i * 6, a = this.pos;
    a[k] = a[k + 3] = x;
    a[k + 1] = a[k + 4] = y;
    a[k + 2] = a[k + 5] = z;
    this.wid[i * 2] = this.wid[i * 2 + 1] = r;
  }
  done(n = this.n) {
    const a = this.pos, t = this.tan;
    for (let i = 0; i < n; i++) {
      const p = Math.max(0, i - 1) * 6, q = Math.min(n - 1, i + 1) * 6, k = i * 6;
      for (let j = 0; j < 3; j++) t[k + j] = t[k + 3 + j] = a[q + j] - a[p + j];
    }
    const g = this.mesh.geometry;
    g.setDrawRange(0, Math.max(0, n - 1) * 6);
    for (const k of ["position", "tan", "wid"]) g.attributes[k].needsUpdate = true;
  }
}
export function makeFrame(canvas) {
  const R = new T.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "high-performance" });
  R.outputColorSpace = T.LinearSRGBColorSpace;
  R.autoClear = false;
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2)), qs = new T.Scene(), qc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  quad.frustumCulled = false;
  qs.add(quad);
  const vs = `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`;
  const opt = { type: T.HalfFloatType, minFilter: T.LinearFilter, magFilter: T.LinearFilter };
  const main = new T.WebGLRenderTarget(4, 4, { ...opt, samples: 4, depthTexture: new T.DepthTexture(4, 4) });
  const half = new T.WebGLRenderTarget(4, 4, { ...opt, depthBuffer: false }), half2 = new T.WebGLRenderTarget(4, 4, { ...opt, depthBuffer: false }), glow = new T.WebGLRenderTarget(4, 4, { ...opt, depthBuffer: false, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter });
  main.depthTexture.type = T.UnsignedIntType;
  const lens = { uNear: { value: 0.1 }, uFar: { value: 1 }, uFocus: { value: 20 }, uAp: { value: 0.5 }, uRes: { value: new T.Vector2() } };
  const COC = `uniform float uNear,uFar,uFocus,uAp;uniform vec2 uRes;float lin(float z){return uNear*uFar/(uFar-z*(uFar-uNear));}float coc(float z){float d=lin(z);return clamp(uAp*(d-uFocus)/d,-1.,1.);}`;
  const blur = new T.ShaderMaterial({
    uniforms: { ...lens, a: { value: main.texture }, z: { value: main.depthTexture } }, vertexShader: vs, depthTest: false, depthWrite: false,
    fragmentShader: `varying vec2 v;uniform sampler2D a,z;${COC}${UNP}
void main(){float R=uRes.y*.021,j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832;float c0=coc(texture2D(z,v).x);vec3 s=unp(texture2D(a,v).rgb);float w=1.,m=max(-c0,0.);vec2 px=1./uRes;
for(int i=1;i<44;i++){float r=sqrt(float(i)/44.);float t=float(i)*2.39996+j;vec2 q=v+vec2(cos(t),sin(t))*r*R*px;float c=coc(texture2D(z,q).x);float k=c>c0+.02?min(abs(c),abs(c0)*2.+.02):abs(c);float g=smoothstep(r-.12,r+.02,k);vec3 e=unp(texture2D(a,q).rgb);s+=e*g;w+=g;if(c<0.)m=max(m,k*g);}
gl_FragColor=vec4(s/w,m);}`,
  });
  const fill = new T.ShaderMaterial({
    uniforms: { ...lens, a: { value: half.texture }, z: { value: main.depthTexture } }, vertexShader: vs, depthTest: false, depthWrite: false,
    fragmentShader: `varying vec2 v;uniform sampler2D a,z;${COC}
void main(){vec4 s=texture2D(a,v);float k=max(abs(coc(texture2D(z,v).x)),s.a),R=uRes.y*.021*.27*k;float w=1.;vec2 px=1./uRes;
for(int i=1;i<17;i++){float r=sqrt(float(i)/16.);float t=float(i)*2.39996;vec2 q=v+vec2(cos(t),sin(t))*r*R*px;vec4 e=texture2D(a,q);float g=step(.02,k)*smoothstep(0.,.3*k+.001,max(abs(coc(texture2D(z,q).x)),e.a));s+=e*g;w+=g;}
gl_FragColor=s/w;}`,
  });
  const copy = new T.ShaderMaterial({ uniforms: { a: { value: half2.texture } }, vertexShader: vs, depthTest: false, depthWrite: false, fragmentShader: `varying vec2 v;uniform sampler2D a;void main(){vec3 c=texture2D(a,v).rgb;gl_FragColor=vec4(max(c-.0,0.),1.);}` });
  const fin = new T.ShaderMaterial({
    uniforms: { ...lens, a: { value: main.texture }, z: { value: main.depthTexture }, b: { value: half2.texture }, g: { value: glow.texture }, uExp: { value: 1 }, uSat: { value: 1 }, uSeed: { value: 0 }, uFade: { value: 0 }, uFadeC: { value: v3(0, 0, 0) }, uWeave: { value: new T.Vector2() }, uGrain: { value: 0.045 }, uBars: { value: 0 }, uHal: { value: 0.1 } },
    vertexShader: vs, depthTest: false, depthWrite: false,
    fragmentShader: `varying vec2 v;uniform sampler2D a,z,b,g;uniform float uExp,uSat,uSeed,uFade,uGrain,uBars,uHal;uniform vec3 uFadeC;uniform vec2 uWeave;${COC}${UNP}
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 film(vec3 x){x*=uExp;vec3 y=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);return clamp(y,0.,1.);}
void main(){vec2 u=v+uWeave;vec4 bl=texture2D(b,u);vec2 e=1.2/uRes;float k=coc(texture2D(z,u).x);for(int i=0;i<4;i++){vec2 o=i<2?vec2(float(i*2-1),0.):vec2(0.,float(i*2-5));k=min(k,max(coc(texture2D(z,u+o*e).x),0.));}float m=smoothstep(.03,.16,max(bl.a,k));vec3 c=mix(unp(texture2D(a,u).rgb),bl.rgb,m);
vec3 hl=textureLod(g,u,3.).rgb*.5+textureLod(g,u,5.).rgb*.5;c+=max(hl-c*.6,0.)*vec3(1.25,.9,.7)*uHal;
vec2 q=(v-.5)*vec2(1.,.8);c*=1.-dot(q,q)*.42;c=film(c);c=pow(c,vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,uSat);
vec2 gp=floor(v*uRes/max(1.,uRes.y/900.));float n=h(gp+uSeed*vec2(37.,91.))+h(gp*.5+uSeed*vec2(11.,57.))-1.;c+=n*uGrain*(1.-.55*l)*(.35+l);
c=mix(c,uFadeC,uFade);c*=step(abs(v.y-.5),.5-uBars);gl_FragColor=vec4(c,1.);}`,
  });
  const pass = (m, t) => {
    quad.material = m;
    R.setRenderTarget(t);
    R.render(qs, qc);
  };
  return {
    R, fin: fin.uniforms, lens,
    size(w, h) {
      R.setPixelRatio(1);
      R.setSize(w, h, false);
      main.setSize(w, h);
      half.setSize(w >> 1, h >> 1);
      half2.setSize(w >> 1, h >> 1);
      glow.setSize(w >> 2, h >> 2);
      lens.uRes.value.set(w, h);
    },
    draw(scene, cam) {
      lens.uNear.value = cam.near;
      lens.uFar.value = cam.far;
      U.uPx.value = (2 * Math.tan((cam.fov * Math.PI) / 360)) / lens.uRes.value.y;
      R.setRenderTarget(main);
      R.clear();
      R.render(scene, cam);
      pass(blur, half);
      pass(fill, half2);
      pass(copy, glow);
      pass(fin, null);
    },
  };
}
export { T, v3, c3 };
