import * as THREE from 'three';
import { buildEngine, X, DECK } from './engine.js';

export const W = 1920;
export const H = 1080;
const lit = 'directLight.visible=directLight.visible&&dot(geometryNormal,directLight.direction)>0.;';
THREE.ShaderChunk.lights_fragment_begin = THREE.ShaderChunk.lights_fragment_begin
  .replace(/RE_Direct\(/g, 'if(directLight.visible)RE_Direct(')
  .replace(/(get(?:Point|Spot)LightInfo\( (?:point|spot)Light, geometryPosition, directLight \);)/g, '$1' + lit);
const V = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const quadGeo = new THREE.PlaneGeometry(2, 2);

export class Look {
  constructor(canvas, scale = 1) {
    this.w = W * scale;
    this.h = H * scale;
    const r = (this.r = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' }));
    r.setPixelRatio(1);
    r.setSize(this.w, this.h, false);
    r.toneMapping = THREE.NoToneMapping;
    r.outputColorSpace = THREE.LinearSRGBColorSpace;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    this.quad = new THREE.Mesh(quadGeo);
    this.qs = new THREE.Scene();
    this.qs.add(this.quad);
    this.steelMats();
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0.0006, 0.0007, 0.0009);
    this.e = buildEngine(this.mat);
    this.scene.add(this.e.root);
    this.lights();
    this.lineMats();
    this.targets();
    this.pcam = new THREE.PerspectiveCamera(30, W / H, 0.1, 60);
    this.ocam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 60);
  }

  studio(list) {
    const s = new THREE.Scene();
    s.background = new THREE.Color(0);
    for (const [w, h, x, y, z, i, col] of list) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(i), side: THREE.DoubleSide }));
      m.position.set(x, y, z);
      m.lookAt(0, 0, 0);
      s.add(m);
    }
    return new THREE.PMREMGenerator(this.r).fromScene(s, 0.01).texture;
  }

  steelMats() {
    const env = this.studio([
      [0.5, 14, -9, 4, 7, 10, '#dfe8ff'],
      [12, 0.3, 0, 11, 3, 16, '#ffffff'],
      [0.3, 10, 10, 2, 5, 6, '#cfdcff'],
      [3, 3, 6, 6, -9, 1.8, '#9fb4d8'],
      [16, 0.5, 0, -3, 11, 1.1, '#aebfe0'],
      [0.6, 9, 3, 1, 11, 2.2, '#dfe8ff'],
    ]);
    this.mats = [];
    const n = 64;
    const px = new Uint8Array(n * n * n * 4);
    let q = 20261222;
    for (let k = 0; k < px.length; k++) {
      q = (Math.imul(q, 1664525) + 1013904223) >>> 0;
      px[k] = q >>> 24;
    }
    const tx = new THREE.Data3DTexture(px, n, n, n);
    tx.wrapS = tx.wrapT = tx.wrapR = THREE.RepeatWrapping;
    tx.minFilter = tx.magFilter = THREE.LinearFilter;
    tx.unpackAlignment = 1;
    tx.needsUpdate = true;
    const N = 'uniform mediump sampler3D nt;vec4 ns(vec3 x){return texture(nt,x/64.);}';
    const M = (color, metalness, roughness, d = {}) => {
      const m = new THREE.MeshStandardMaterial({ color, metalness, roughness, envMap: env, envMapIntensity: 1, side: d.side ?? THREE.FrontSide });
      const un = { uH: { value: 0 } };
      m.userData.h = un.uH;
      m.onBeforeCompile = (s) => {
        s.uniforms.uH = un.uH;
        s.uniforms.nt = { value: tx };
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 op;').replace('#include <begin_vertex>', '#include <begin_vertex>\nop=position;');
        let f = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 op;uniform float uH;${N}`);
        if (d.cast)
          f = f
            .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nvec4 n1=ns(op*70.);float nz=ns(op*34.).x*.6+n1.w*.4;roughnessFactor=clamp(roughnessFactor+(nz-.5)*.34,.08,1.);')
            .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\nvec3 dn=n1.xyz-.5;normal=normalize(normal+dn*${d.cast.toFixed(3)});`);
        if (d.turn)
          f = f
            .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nfloat nz=ns(op*vec3(9.,160.,9.)).x;roughnessFactor=clamp(roughnessFactor+(nz-.5)*.22,.06,1.);')
            .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\nnormal=normalize(normal+(viewMatrix*vec4(0.,1.,0.,0.)).xyz*(ns(vec3(op.y*170.,1.,(op.x+op.z)*2.)).y-.5)*${d.turn.toFixed(3)});`);
        if (d.hot)
          f = f.replace(
            '#include <emissivemap_fragment>',
            `float T=uH*${d.hot[2].toFixed(3)}*smoothstep(${d.hot[0].toFixed(3)},${d.hot[1].toFixed(3)},op.y);T*=.7+.3*abs(dot(normalize(vNormal),normalize(vViewPosition)));T*=(.88+.24*ns(op*6.).x)*(.83+.24*smoothstep(.34,.64,ns(op*23.).y*.5+ns(op*57.).z*.5));totalEmissiveRadiance+=vec3(1.,.022,0.)*pow(T,1.8)*1.5+vec3(1.,.27,.015)*pow(T,5.)*2.8;`,
          );
        if (d.hot) f = f.replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nfloat ox=1.-.82*smoothstep(.12,.7,T);reflectedLight.indirectSpecular*=ox;reflectedLight.directSpecular*=ox;');
        if (metalness === 1) f = f.replace('#include <lights_fragment_maps>', THREE.ShaderChunk.lights_fragment_maps.replace('irradiance += getIBLIrradiance( geometryNormal );', ''));
        s.fragmentShader = f;
      };
      m.customProgramCacheKey = () => JSON.stringify([d.cast, d.turn, d.hot, d.side]);
      this.mats.push(m);
      return m;
    };
    const six = (f) => Array.from({ length: 6 }, f);
    this.mat = {
      crank: M('#a9afb6', 1, 0.33, { cast: 0.13 }),
      journal: M('#e6e8ea', 1, 0.12, { cast: 0.015 }),
      rod: M('#8d939a', 1, 0.38, { cast: 0.17 }),
      piston: six(() => M('#c0c4c9', 1, 0.24, { turn: 0.13, hot: [-0.25, 0.5, 1] })),
      liner: six(() => M('#5f646b', 1, 0.42, { turn: 0.09, side: THREE.DoubleSide, hot: [DECK - 1.15, DECK + 0.1, 0.62] })),
      cut: M('#8c0f08', 0, 0.55),
      valve: six(() => M('#c8ccd0', 1, 0.2, { cast: 0.02, hot: [0.42, -0.05, 0.66] })),
      spring: M('#666b72', 1, 0.28),
    };
  }

  lights() {
    const s = this.scene;
    const spot = (col, x, y, z, tx, ty, tz, ang, shadow) => {
      const l = new THREE.SpotLight(col, 0, 40, ang, 0.5, 1.6);
      l.position.set(x, y, z);
      l.target.position.set(tx, ty, tz);
      if (shadow) {
        l.castShadow = true;
        l.shadow.mapSize.set(2048, 2048);
        l.shadow.bias = -0.0008;
        l.shadow.camera.near = 3;
        l.shadow.camera.far = 30;
      }
      s.add(l, l.target);
      return l;
    };
    this.key = spot('#dfe7ff', -8, 9, 9, 0, 1.2, 0, 0.34, true);
    this.back = spot('#ffffff', 5, 7, -9, 0, 2.6, 0, 0.5, false);
    this.side = spot('#eef3ff', 10, 1.2, 4, 3, 0.8, 0, 0.4, false);
    this.low = new THREE.PointLight('#ff2a0a', 0, 9, 1.6);
    this.low.position.set(0, -2.4, 2.2);
    s.add(this.low);
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const x = c.getContext('2d');
    const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, 'rgba(255,240,205,1)');
    g.addColorStop(0.2, 'rgba(255,160,60,.8)');
    g.addColorStop(0.55, 'rgba(255,66,8,.24)');
    g.addColorStop(1, 'rgba(255,40,0,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 256, 256);
    const tx = new THREE.CanvasTexture(c);
    this.fl = [0, 1].map((k) => {
      const l = new THREE.PointLight('#ff6a1c', 0, 7.5, 1.6);
      if (k === 0) {
        l.castShadow = true;
        l.shadow.mapSize.set(512, 512);
        l.shadow.bias = -0.006;
        l.shadow.camera.near = 0.05;
        l.shadow.camera.far = 7;
      }
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, blending: THREE.AdditiveBlending, depthWrite: false }));
      s.add(l, sp);
      return { l, sp };
    });
  }

  lineMats() {
    const N = 256;
    this.tab = new Float32Array(N * 4);
    this.tabTex = new THREE.DataTexture(this.tab, N, 1, THREE.RGBAFormat, THREE.FloatType);
    const z = [THREE.FrontSide, THREE.DoubleSide].map((side) => new THREE.MeshBasicMaterial({ side, colorWrite: false }));
    this.e.all.forEach((m, i) => {
      m.lid = i + 1;
      m.sm = m.material;
      m.zm = z[m.material.side === THREE.DoubleSide ? 1 : 0];
      m.lm = new THREE.ShaderMaterial({
        side: THREE.DoubleSide,
        uniforms: { id: { value: i + 1 } },
        vertexShader: 'varying vec3 n;varying float z;void main(){n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);z=-p.z;gl_Position=projectionMatrix*p;}',
        fragmentShader: 'varying vec3 n;varying float z;uniform float id;void main(){vec3 m=normalize(n)*(gl_FrontFacing?1.:-1.);gl_FragColor=vec4(m.xy,id,z);}',
      });
    });
  }

  targets() {
    const h = THREE.HalfFloatType;
    const w = this.w;
    const h0 = this.h;
    const T = (x, y, o = {}) => new THREE.WebGLRenderTarget(x, y, { type: h, ...o });
    this.hdr = T(w, h0, { samples: 4, depthTexture: new THREE.DepthTexture(w, h0) });
    this.half = T(w / 2, h0 / 2);
    this.q1 = T(w / 4, h0 / 4);
    this.q2 = T(w / 4, h0 / 4);
    this.s1 = T(w / 16, Math.ceil(h0 / 16));
    this.s2 = T(w / 16, Math.ceil(h0 / 16));
    this.gbuf = T(w * 2, h0 * 2, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
    const S = (uniforms, fragmentShader) => new THREE.ShaderMaterial({ uniforms, vertexShader: V, fragmentShader: 'varying vec2 u;' + fragmentShader, depthTest: false, depthWrite: false });
    const t = (v = null) => ({ value: v });
    this.mDof = S(
      { c: t(this.hdr.texture), d: t(this.hdr.depthTexture), nf: t(new THREE.Vector2()), foc: t(5), ap: t(0) },
      `uniform sampler2D c,d;uniform vec2 nf;uniform float foc,ap;float z(vec2 p){float x=texture2D(d,p).r*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-x*(nf.y-nf.x));}
      float coc(float z){return clamp(ap*abs(z-foc)/z,0.,14.);}
      void main(){float z0=z(u),r0=coc(z0);vec3 a=min(texture2D(c,u).rgb,vec3(30.));float w=1.,mx=r0;if(ap>0.){for(int i=1;i<34;i++){float fi=float(i),r=sqrt(fi/33.)*14.,th=fi*2.39996;vec2 o=vec2(cos(th),sin(th))*r/vec2(${W}.,${H}.);vec2 p=u+o;float zi=z(p),ri=coc(zi);if(zi>z0)ri=min(ri,r0*2.);float k=smoothstep(r-1.5,r+.5,ri);a+=min(texture2D(c,p).rgb,vec3(30.))*k;w+=k;mx=max(mx,ri*k);}}gl_FragColor=vec4(a/w,mx);}`,
    );
    this.mBright = S({ c: t(this.half.texture) }, 'uniform sampler2D c;void main(){vec3 x=texture2D(c,u).rgb;float l=max(x.r,max(x.g,x.b));gl_FragColor=vec4(x*smoothstep(.8,2.4,l),1.);}');
    this.mBlur = S({ c: t(), o: t(new THREE.Vector2()) }, 'uniform sampler2D c;uniform vec2 o;void main(){vec4 a=vec4(0.);float w=0.;for(int i=-8;i<=8;i++){float g=exp(-float(i*i)/28.);a+=texture2D(c,u+o*float(i))*g;w+=g;}gl_FragColor=a/w;}');
    this.mOut = S(
      { c: t(this.hdr.texture), h: t(this.half.texture), b1: t(this.q1.texture), b2: t(this.s1.texture), ex: t(1), ap: t(0), sd: t(0) },
      `uniform sampler2D c,h,b1,b2;uniform float ex,ap,sd;vec3 rrt(vec3 v){vec3 a=v*(v+.0245786)-.000090537;vec3 b=v*(.983729*v+.4329510)+.238081;return a/b;}
      vec3 aces(vec3 c){const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777);const mat3 B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);return clamp(B*rrt(A*(c/.6)),0.,1.);}
      float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+sd)*43758.5453);}
      void main(){vec3 a=texture2D(c,u).rgb;if(ap>0.){vec2 q0=vec2(1.)/vec2(textureSize(h,0));vec4 d=.25*(texture2D(h,u+q0*vec2(.5,.5))+texture2D(h,u+q0*vec2(-.5,.5))+texture2D(h,u+q0*vec2(.5,-.5))+texture2D(h,u-q0*.5));a=mix(a,d.rgb,smoothstep(.8,2.4,d.a));}
      a+=texture2D(b1,u).rgb*.10+texture2D(b2,u).rgb*.13;vec2 q=u-.5;a*=1.-dot(q,q)*.55;a=aces(a*ex);a=mix(a*12.92,1.055*pow(max(a,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,a));
      a+=(hh(gl_FragCoord.xy)+hh(gl_FragCoord.xy+17.)-1.)/255.;gl_FragColor=vec4(a,1.);}`,
    );
    this.over = document.createElement('canvas');
    this.over.width = W;
    this.over.height = H;
    this.octx = this.over.getContext('2d');
    this.otex = new THREE.CanvasTexture(this.over);
    this.otex.minFilter = THREE.LinearFilter;
    this.otex.generateMipmaps = false;
    this.mLine = S(
      { g: t(this.gbuf.texture), tb: t(this.tabTex), ov: t(this.otex), px: t(new THREE.Vector2(0.5 / w, 0.5 / h0)), ink: t(new THREE.Color()), paper: t(new THREE.Color()), zt: t(0.11), sd: t(0) },
      `uniform sampler2D g,tb,ov;uniform vec2 px;uniform vec3 ink,paper;uniform float zt,sd;
      vec4 T(float id){return texture2D(tb,vec2((id+.5)/256.,.5));}
      vec4 one(vec2 p){vec4 c=texture2D(g,p);vec4 t=c.z>.5?T(c.z):vec4(paper,1.2);bool cut=t.a>=10.;float w=cut?t.a-10.:t.a;float m=0.;
      for(int i=0;i<4;i++){vec2 d=i==0?vec2(1,0):i==1?vec2(0,1):i==2?vec2(.707,.707):vec2(.707,-.707);vec4 A=texture2D(g,p+d*px*w),B=texture2D(g,p-d*px*w);
      if(abs(A.z-B.z)>.5)m=1.;else{A=texture2D(g,p+d*px*1.2);B=texture2D(g,p-d*px*1.2);m=max(m,smoothstep(zt*.8,zt*1.35,abs(A.w+B.w-2.*c.w)));if(!cut)m=max(m,smoothstep(.3,.52,length(A.xy-B.xy)));}}
      if(cut&&mod(gl_FragCoord.x+gl_FragCoord.y,11.)<1.7)m=max(m,.85);return vec4(t.rgb,m);}
      void main(){vec3 a=vec3(0.);for(int x=0;x<2;x++)for(int y=0;y<2;y++){vec4 s=one(u+(vec2(x,y)-.5)*px);a+=mix(s.rgb,ink,s.a);}a*=.25;vec4 o=texture2D(ov,u);a=a*(1.-o.a)+o.rgb;gl_FragColor=vec4(a,1.);}`,
    );
  }

  pass(m, rt) {
    this.quad.material = m;
    this.r.setRenderTarget(rt);
    this.r.render(this.qs, quadCam);
  }

  swap(k) {
    if (this.now === k) return;
    this.now = k;
    this.e.all.forEach((m) => (m.material = k === 'L' ? m.lm : m.sm));
  }

  scenePass(cam) {
    const r = this.r;
    const bg = this.scene.background;
    r.setRenderTarget(this.hdr);
    r.shadowMap.autoUpdate = false;
    this.fl.forEach((f) => (f.sp.visible = false));
    this.e.all.forEach((m) => (m.material = m.zm));
    r.render(this.scene, cam);
    this.e.all.forEach((m) => (m.material = m.sm));
    this.fl.forEach((f) => (f.sp.visible = true));
    r.shadowMap.autoUpdate = true;
    this.scene.background = null;
    r.autoClear = false;
    r.render(this.scene, cam);
    r.autoClear = true;
    this.scene.background = bg;
  }

  steel(o) {
    this.swap('S');
    const cam = this.pcam;
    this.scenePass(cam);
    this.mDof.uniforms.nf.value.set(cam.near, cam.far);
    this.mDof.uniforms.foc.value = o.focus;
    this.mDof.uniforms.ap.value = o.ap;
    this.pass(this.mDof, this.half);
    this.pass(this.mBright, this.q1);
    const blur = (a, b, w, h, k) => {
      for (let i = 0; i < k; i++) {
        this.mBlur.uniforms.c.value = a.texture;
        this.mBlur.uniforms.o.value.set(1 / w, 0);
        this.pass(this.mBlur, b);
        this.mBlur.uniforms.c.value = b.texture;
        this.mBlur.uniforms.o.value.set(0, 1 / h);
        this.pass(this.mBlur, a);
      }
    };
    blur(this.q1, this.q2, this.w / 4, this.h / 4, 1);
    this.mBlur.uniforms.c.value = this.q1.texture;
    this.mBlur.uniforms.o.value.set(1 / this.w, 0);
    this.pass(this.mBlur, this.s1);
    blur(this.s1, this.s2, this.w / 16, this.h / 16, 1);
    this.mOut.uniforms.ex.value = o.ex;
    this.mOut.uniforms.ap.value = o.ap;
    this.mOut.uniforms.sd.value = o.seed;
    this.pass(this.mOut, null);
  }

  line(cam, o) {
    this.swap('L');
    const bg = this.scene.background;
    this.scene.background = null;
    this.r.setRenderTarget(this.gbuf);
    this.r.setClearColor(0x000000, 0);
    this.r.clear();
    const auto = this.r.shadowMap.autoUpdate;
    this.r.shadowMap.autoUpdate = false;
    this.r.render(this.scene, cam);
    this.r.shadowMap.autoUpdate = auto;
    this.scene.background = bg;
    this.tabTex.needsUpdate = true;
    this.otex.needsUpdate = true;
    this.mLine.uniforms.ink.value.setRGB(...o.ink);
    this.mLine.uniforms.paper.value.setRGB(...o.paper);
    this.pass(this.mLine, null);
  }
}
export { X, DECK, THREE };
