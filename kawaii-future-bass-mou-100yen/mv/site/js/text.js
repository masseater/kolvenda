import * as T from "three";
import { D, C, clamp, ease, rnd, srnd } from "./core.js";
import { U, M } from "./felt.js";
import { POP } from "./sets.js";

const units = [...D.lines.flatMap((l) => l.g.map((g) => g[0])), ...D.calls.map((c) => c[0]), ...D.chops.map((c) => c[0])];
const small = new Set("ぁぃぅぇぉっゃゅょゎァィゥェォッャュョ");
export const split = (s) => (s === "100" ? ["100"] : [...s]);
const set = new Set(["100", ..."もう100円ざんねんとれたーのっせ!！?？、。→←↑↓×〇やだあいまだストップみぎひだりおくてまえそこ"]);
for (const u of units) for (const c of split(u)) set.add(c);
const chars = [...set], N = 11, CELL = 224, idx = new Map(chars.map((c, i) => [c, i]));
if (chars.length > N * N) console.warn("atlas", chars.length);
const EM = 0.62;

export function makeAtlas() {
  const cv = document.createElement("canvas");
  cv.width = cv.height = N * CELL;
  const x = cv.getContext("2d");
  x.fillStyle = "#000";
  x.fillRect(0, 0, cv.width, cv.height);
  x.globalCompositeOperation = "lighter";
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.lineJoin = x.lineCap = "round";
  chars.forEach((c, i) => {
    const cx = ((i % N) + 0.5) * CELL, cy = (Math.floor(i / N) + 0.5) * CELL, px = CELL * EM;
    x.save();
    x.beginPath();
    x.rect(cx - CELL / 2, cy - CELL / 2, CELL, CELL);
    x.clip();
    x.translate(cx, cy + px * 0.03);
    if (c === "100") x.scale(0.52, 1);
    x.font = `${px}px ${POP}`;
    x.fillStyle = "#f00";
    x.fillText(c, 0, 0);
    x.strokeStyle = "#0f0";
    x.lineWidth = px * 0.3;
    x.strokeText(c, 0, 0);
    x.fillStyle = "#0f0";
    x.fillText(c, 0, 0);
    x.restore();
    x.save();
    x.beginPath();
    x.rect(cx - CELL / 2, cy - CELL / 2, CELL, CELL);
    x.clip();
    x.translate(cx, cy + px * 0.03);
    if (c === "100") x.scale(0.52, 1);
    x.font = `${px}px ${POP}`;
    x.strokeStyle = "#00f";
    x.lineWidth = px * 0.036;
    x.setLineDash([px * 0.075, px * 0.075]);
    x.strokeText(c, 0, 0);
    x.restore();
  });
  const t = new T.CanvasTexture(cv);
  t.colorSpace = T.NoColorSpace;
  t.anisotropy = 4;
  return t;
}
const uvOf = (c) => {
  const i = idx.get(c) ?? 0;
  return [(i % N) / N, 1 - (Math.floor(i / N) + 1) / N];
};
export const has = (c) => idx.has(c);

export function makeLetters(atlas, max = 40) {
  const LAY = 6, geo = new T.PlaneGeometry(1 / EM, 1 / EM), n = max * LAY;
  const aUV = new T.InstancedBufferAttribute(new Float32Array(n * 2), 2), aF = new T.InstancedBufferAttribute(new Float32Array(n * 3), 3), aO = new T.InstancedBufferAttribute(new Float32Array(n * 3), 3);
  geo.setAttribute("aUV", aUV);
  geo.setAttribute("aF", aF);
  geo.setAttribute("aO", aO);
  const vh = `attribute vec2 aUV;attribute vec3 aF,aO;varying vec2 vA,vQ;varying vec3 vF,vO;varying float vK;`;
  const vb = `vK=mod(float(gl_InstanceID),${LAY}.);vQ=uv;vA=aUV+uv/${N}.;vF=aF;vO=aO;transformed.z+=(vK-2.5)*.05;`;
  const mat = new T.MeshStandardMaterial({ roughness: 0.95, envMapIntensity: 0.35, side: T.DoubleSide });
  const inj = (s, body, head = "") => {
    s.uniforms.tA = { value: atlas };
    s.uniforms.uBoil = U.boil;
    s.vertexShader = vh + "\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n" + vb);
    s.fragmentShader = "uniform sampler2D tA;uniform float uBoil;varying vec2 vA,vQ;varying vec3 vF,vO;varying float vK;" + head + "\n" + s.fragmentShader.replace("#include <map_fragment>", body);
  };
  const noise = "float hh(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}";
  mat.onBeforeCompile = (s) => inj(s, `vec3 at=texture2D(tA,vA).rgb;if(at.g<.5)discard;float nz=nn(vA*900.+uBoil)*.5+nn(vA.yx*vec2(300.,1900.))*.5;
vec3 lc=vO*(.86+.2*nz)*(vK<4.5?.72:1.);if(vK>4.5){lc=mix(lc,vF*(.84+.24*nz),smoothstep(.4,.6,at.r));lc=mix(lc,vO*.55,smoothstep(.3,.7,at.b)*.0);lc*=1.-.35*smoothstep(.5,.75,at.g)*(1.-smoothstep(.75,1.,at.g));vec3 th=mix(vF,vO,step(.5,at.r));lc=mix(lc,vO*1.08,smoothstep(.35,.65,at.b));}
diffuseColor.rgb=lc;`, noise);
  mat.customProgramCacheKey = () => "letters";
  const dm = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, side: T.DoubleSide });
  dm.onBeforeCompile = (s) => inj(s, "if(texture2D(tA,vA).g<.5)discard;");
  dm.customProgramCacheKey = () => "lettersD";
  const im = new T.InstancedMesh(geo, mat, n);
  im.customDepthMaterial = dm;
  im.castShadow = im.receiveShadow = true;
  im.frustumCulled = false;
  const cf = new T.Color(), co = new T.Color();
  let k = 0;
  return {
    g: im,
    begin: () => (k = 0),
    put(c, m, fill = C.tomato, out = C.milk) {
      if (k >= max || !idx.has(c)) return;
      const [u, v] = uvOf(c);
      cf.set(fill);
      co.set(out);
      for (let j = 0; j < LAY; j++) {
        const i = k * LAY + j;
        im.setMatrixAt(i, m);
        aUV.setXY(i, u, v);
        aF.setXYZ(i, cf.r, cf.g, cf.b);
        aO.setXYZ(i, co.r, co.g, co.b);
      }
      k++;
    },
    end() {
      im.count = k * LAY;
      im.visible = k > 0;
      im.instanceMatrix.needsUpdate = aUV.needsUpdate = aF.needsUpdate = aO.needsUpdate = true;
    },
  };
}

export function makeOverlay(atlas, max = 64) {
  const g = new T.InstancedBufferGeometry(), q = new T.PlaneGeometry(1 / EM, 1 / EM);
  g.index = q.index;
  g.setAttribute("position", q.attributes.position);
  g.setAttribute("uv", q.attributes.uv);
  const mk = (n, k) => {
    const a = new T.InstancedBufferAttribute(new Float32Array(max * k), k);
    a.setUsage(T.DynamicDrawUsage);
    g.setAttribute(n, a);
    return a;
  };
  const aP = mk("aP", 4), aS = mk("aS", 4), aF = mk("aF", 3), aO = mk("aO", 3);
  const mat = new T.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false,
    uniforms: { t: { value: atlas }, uA: { value: 1 }, uB: U.boil },
    vertexShader: `attribute vec4 aP,aS;attribute vec3 aF,aO;uniform float uA;varying vec2 v,q;varying vec3 f,o;varying float a,sd;void main(){float c=cos(aP.w),s=sin(aP.w);vec2 p=position.xy*vec2(aS.x,1.)*aP.z;p=mat2(c,s,-s,c)*p+aP.xy;q=uv;v=aS.zw+uv/${N}.;f=aF;o=aO;a=aS.y;gl_Position=vec4(p.x*2./uA,p.y*2.,0.,1.);}`,
    fragmentShader: `varying vec2 v,q;varying vec3 f,o;varying float a;uniform sampler2D t;uniform float uB;float hh(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 m=texture2D(t,v).rgb;vec2 so=vec2(-.028,.04)/${N}.;float sh=0.;for(int i=0;i<4;i++)sh+=texture2D(t,v+so*(.5+.35*float(i))).g*.25;
float n=nn(v*vec2(420.,1500.)+uB)*.5+nn(v*vec2(1700.,380.))*.5;float e=smoothstep(.42,.6,m.g);
vec2 d=vec2(1.5/${N * CELL}.);float hx=texture2D(t,v+vec2(d.x*2.,-d.y*2.)).g+texture2D(t,v+vec2(d.x*2.,-d.y*2.)).r-texture2D(t,v-vec2(d.x*2.,-d.y*2.)).g-texture2D(t,v-vec2(d.x*2.,-d.y*2.)).r;
vec3 c=mix(o,f,smoothstep(.4,.6,m.r));c=mix(c,o*.98,smoothstep(.35,.6,m.b)*smoothstep(.2,.5,m.g));c*=.8+.3*n;c*=1.+.28*hx;
float al=max(e,sh*.42);gl_FragColor=vec4(mix(vec3(.01,.02,.025),c,e/max(al,.001)),al*a);}`,
  });
  const sc = new T.Scene(), m = new T.Mesh(g, mat), cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), cf = new T.Color(), co = new T.Color();
  m.frustumCulled = false;
  sc.add(m);
  let k = 0;
  const o = {
    asp: 16 / 9,
    begin: () => (k = 0),
    get n() {
      return k;
    },
    put(c, x, y, s, { rot = 0, fill = C.tomato, out = C.milk, a = 1, sx = 1 } = {}) {
      if (k >= max || s <= 0 || !idx.has(c)) return;
      const [u, v] = uvOf(c);
      aP.setXYZW(k, x, y, s, rot);
      aS.setXYZW(k, sx, a, u, v);
      cf.set(fill);
      co.set(out);
      aF.setXYZ(k, cf.r, cf.g, cf.b);
      aO.setXYZ(k, co.r, co.g, co.b);
      k++;
    },
    render(r, target) {
      if (!k) return;
      g.instanceCount = k;
      for (const a of [aP, aS, aF, aO]) a.needsUpdate = true;
      mat.uniforms.uA.value = o.asp;
      r.setRenderTarget(target);
      const ac = r.autoClear;
      r.autoClear = false;
      r.render(sc, cam);
      r.autoClear = ac;
    },
  };
  return o;
}

export const chars4 = (l) => {
  const r = [];
  l.g.forEach(([s, t], i) => split(s).forEach((c, j) => r.push({ c, t: t + j * 0.35, u: i, small: small.has(c) })));
  return r;
};
export const pop = (d, sp = 3) => (d < 0 ? 0 : ease.spring(d / sp / 1.2));
export function column(ov, list, p, { x = 0.62, y = 0.36, s = 0.092, fill = C.tomato, out = C.milk, end = 1e9, gap = 1.02 } = {}) {
  const max = ov.asp / 2 - 0.07;
  x = clamp(x, -max, max);
  let cy = y;
  const k = ov.asp < 1 ? 0.62 : 1;
  s = Math.min(s * k, (y + 0.44) / (gap * list.reduce((a, g) => a + (g.small ? 0.8 : 1), 0)));
  list.forEach((g, i) => {
    const h = g.small ? 0.8 : 1, d = p - g.t;
    cy -= (s * gap * h) / 2;
    if (d >= 0) {
      const q = p < end ? 1 : clamp(1 - (p - end - i * 0.12) / 1.2);
      const dash = g.c === "ー";
      ov.put(g.c, x + (g.small ? s * 0.12 : 0) + srnd(i, 3) * s * 0.03, cy + (1 - pop(d)) * s * 0.4, s * (0.4 + 0.6 * pop(d)) * q, { rot: (dash ? -Math.PI / 2 : 0) + srnd(i, g.t) * 0.05, fill, out });
    }
    cy -= (s * gap * h) / 2;
  });
}
export function row(ov, list, p, { x = 0, y = -0.32, s = 0.13, w = 1.5, fill = C.tomato, out = C.milk, end = 1e9, wave = 0 } = {}) {
  const adv = list.map((g) => (g.c === "100" ? 1.2 : g.small ? 0.78 : 0.94)), tot = adv.reduce((a, b) => a + b, 0), W = Math.min(w, ov.asp * 0.92);
  s = Math.min(s, W / tot);
  const room = Math.max(0, ov.asp / 2 - 0.03 - (tot * s) / 2);
  let cx = clamp(x, -room, room) - (tot * s) / 2;
  list.forEach((g, i) => {
    const d = p - g.t;
    cx += (adv[i] * s) / 2;
    if (d >= 0) {
      const q = p < end ? 1 : clamp(1 - (p - end - i * 0.1) / 1.2);
      ov.put(g.c, cx, y + (1 - pop(d)) * -s * 0.5 + wave * s * 0.08 * Math.sin(p * 0.8 + i), s * (0.35 + 0.65 * pop(d)) * q, { rot: srnd(i, g.t) * 0.07, fill, out });
    }
    cx += (adv[i] * s) / 2;
  });
}
export { M, rnd };
