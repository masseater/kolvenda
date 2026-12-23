import { T, mat, v3 } from "./gfx.js";
import { rnd } from "./core.js";
const NX = 128, NY = 56, N = NX * NY;
export const FORMS = ["please", "stay", "on", "the", "line", "1", "2", "3", "4", "5", "bell", "bird", "clapper"];
const bird = (c) => {
  c.beginPath();
  c.moveTo(500, 205);
  c.bezierCurveTo(470, 150, 430, 140, 400, 165);
  c.bezierCurveTo(360, 70, 250, 20, 90, 10);
  c.bezierCurveTo(150, 60, 190, 120, 235, 190);
  c.bezierCurveTo(170, 205, 90, 230, 20, 285);
  c.bezierCurveTo(110, 280, 190, 275, 255, 262);
  c.bezierCurveTo(215, 330, 215, 390, 250, 470);
  c.bezierCurveTo(300, 380, 370, 320, 415, 248);
  c.bezierCurveTo(445, 250, 470, 235, 470, 218);
  c.closePath();
  c.fill();
};
const bell = (c) => {
  c.beginPath();
  c.moveTo(256, 30);
  c.bezierCurveTo(330, 30, 372, 90, 380, 180);
  c.bezierCurveTo(388, 290, 410, 340, 460, 385);
  c.lineTo(460, 412);
  c.lineTo(52, 412);
  c.lineTo(52, 385);
  c.bezierCurveTo(102, 340, 124, 290, 132, 180);
  c.bezierCurveTo(140, 90, 182, 30, 256, 30);
  c.fill();
  c.fillRect(240, 0, 32, 40);
};
export function makeFlock(scene) {
  const data = new Float32Array(N * FORMS.length * 4);
  FORMS.forEach((f, k) => {
    const cv = document.createElement("canvas"), word = /^[a-z]+$/.test(f) && !["bell", "bird", "clapper"].includes(f), W = word ? 1024 : 512, H = word ? 400 : 512;
    cv.width = W;
    cv.height = H;
    const c = cv.getContext("2d", { willReadFrequently: true });
    let sx = 1, base = H / 2;
    if (f === "bell") bell(c);
    else if (f === "bird") bird(c);
    else if (f === "clapper") {
      c.beginPath();
      c.arc(256, 440, 46, 0, 7);
      c.fill();
    } else {
      c.font = `900 ${word ? 300 : 480}px over`;
      c.textAlign = "center";
      c.fillText(f, W / 2, word ? 270 : 420);
    }
    const im = c.getImageData(0, 0, W, H).data, pts = [];
    let area = 0;
    for (let i = 3; i < im.length; i += 16) area += im[i] > 128;
    const st = Math.sqrt((area * 4) / N) * 0.985;
    for (let y = 0; y < H; y += st) for (let x = 0; x < W; x += st) {
      const jx = x + (rnd(x * 3 + y, 1) - 0.5) * st * 0.7 + ((y / st) & 1) * st * 0.5, jy = y + (rnd(x + y * 7, 2) - 0.5) * st * 0.7;
      if (im[(Math.min(H - 1, Math.max(0, Math.round(jy))) * W + Math.min(W - 1, Math.max(0, Math.round(jx)))) * 4 + 3] > 128) pts.push([(jx - W / 2) / 512, (H / 2 - jy) / 512]);
    }
    while (pts.length < N) pts.push(pts[Math.floor(rnd(pts.length, 5) * pts.length)].map((v, i) => v + (rnd(pts.length, 6 + i) - 0.5) * 0.02));
    for (let i = pts.length - 1; i > 0; i--) {
      const j = Math.floor(rnd(i, 9) * (i + 1));
      [pts[i], pts[j]] = [pts[j], pts[i]];
    }
    pts.length = N;
    pts.map((q) => [q, q[0] + (rnd(q[0] * 999, 3) - 0.5) * 0.25]).sort((a, b) => a[1] - b[1]).forEach(([q], i) => data.set([q[0], q[1], (rnd(i, 4) - 0.5) * 0.12, rnd(i, k)], (k * N + i) * 4));
  });
  const tex = new T.DataArrayTexture(data, NX, NY, FORMS.length);
  tex.type = T.FloatType;
  tex.format = T.RGBAFormat;
  tex.minFilter = tex.magFilter = T.NearestFilter;
  tex.needsUpdate = true;
  const P = [], w = [], tri = (a) => a.forEach(([x, y, z, k]) => (P.push(x, y, z), w.push(k)));
  for (const s of [1, -1]) {
    tri([[0.05 * s, 0, 0.2, 0], [0.5 * s, 0, 0.1, 0.5], [0.05 * s, 0, -0.12, 0]]);
    tri([[0.5 * s, 0, 0.1, 0.5], [0.98 * s, 0, -0.16, 1], [0.05 * s, 0, -0.12, 0]]);
    tri([[0, 0.05, 0.52, 0], [0.1 * s, 0, 0.1, 0], [0, 0.02, -0.3, 0]]);
    tri([[0, -0.08, 0.1, 0], [0.1 * s, 0, 0.1, 0], [0, 0.02, -0.3, 0]]);
    tri([[0, 0.02, -0.24, 0], [0.13 * s, 0, -0.62, 0], [0, 0, -0.62, 0]]);
  }
  const g = new T.InstancedBufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
  g.setAttribute("w", new T.Float32BufferAttribute(w, 1));
  g.instanceCount = N;
  const uni = { uT: { value: tex }, uA: { value: 0 }, uB: { value: 0 }, uMix: { value: 0 }, uFree: { value: 1 }, uCen: { value: v3(0, 60, -90) }, uFor: { value: v3(0, 60, -90) }, uS: { value: 30 }, uSize: { value: 1 }, uRoll: { value: 0 }, uFlap: { value: 0 }, uAmt: { value: 1 }, uTm: { value: 0 }, uBig: { value: 1 } };
  const m = new T.Mesh(g, mat({
    side: T.DoubleSide, uniforms: uni,
    v: `precision highp sampler2DArray;attribute float w;varying vec3 vW,vN;uniform sampler2DArray uT;uniform float uA,uB,uMix,uFree,uS,uSize,uRoll,uFlap,uAmt,uTm,uBig;uniform vec3 uCen,uFor;#ATM
vec3 r3(float i){return vec3(h1(vec2(i,1.7)),h1(vec2(i,5.3)),h1(vec2(i,9.1)));}
vec3 form(float k,ivec2 t){vec4 q=texelFetch(uT,ivec3(t,int(k)),0);vec3 a=q.xyz;if(uFlap!=0.){float d=a.y-.05;a.y+=abs(d)*d*uFlap*2.2*step(.0,abs(d)-.12);}float c=cos(uRoll),s=sin(uRoll);vec2 o=vec2(0.,.42);a.xy=mat2(c,s,-s,c)*(a.xy-o)+o;return a;}
vec3 free(vec3 r,float t){vec3 o=(r-.5)*vec3(2.,2.,2.);o=normalize(o+1e-3)*pow(length(r-.5)*1.6,.6);float a=t*.55+o.y*1.6+sin(t*.31+o.x*2.)*.9;o.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*o.xz;float b=sin(t*.43+o.x*1.7)*.8;o.xy=mat2(cos(b),sin(b),-sin(b),cos(b))*o.xy;vec3 s=vec3(1.5+.5*sin(t*.37),.52+.22*sin(t*.9+o.x*2.4),.9);vec3 q=o*s;q.y+=.32*sin(q.x*2.3-t*1.3)+.12*sin(q.z*4.+t*1.9);return q*uBig*24.;}
vec3 at(float t,vec3 r,ivec2 x){float dl=h1(r.xy*91.);float m=clamp(uMix*1.45-dl*.45,0.,1.);m=m*m*(3.-2.*m);vec3 a=mix(form(uA,x),form(uB,x),m);a+=normalize(r-.5)*sin(3.1416*m)*.10;vec3 q=uFor+a*uS;q+=(vec3(sin(t*5.+r.x*40.),sin(t*6.1+r.y*40.),sin(t*4.3+r.z*40.)))*.22;vec3 f=uCen+free(r,t);float e=clamp(uFree*1.5-dl*.5,0.,1.);e=e*e*(3.-2.*e);return mix(q,f,e);}
void main(){int id=gl_InstanceID;ivec2 x=ivec2(id%${NX},id/${NX});vec3 r=r3(float(id));vec3 a=at(uTm,r,x),b=at(uTm+.06,r,x);vec3 d=b-a;d=normalize(d*vec3(1.,.6,1.)+vec3(.05,0.,.01));vec3 up=vec3(0.,1.,0.);vec3 sd=normalize(cross(up,d));up=cross(d,sd);float sz=uSize*step(h1(vec2(float(id),77.)),uAmt);float l=length(a-cameraPosition);sz*=max(1.,uPx*l*1.15/max(uSize,.01));
float fl=sin(uTm*(15.+r.z*5.)+r.x*40.)*.85+.12;vec3 p=position;float sp=abs(p.x);p.x*=mix(1.,cos(fl),w>0.?1.:0.);p.y+=w*sin(fl)*.62;vec3 q=a+(sd*p.x+up*p.y+d*p.z)*sz;vW=q;vN=normalize(up+sd*sign(p.x)*w*sin(fl));gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,
    f: `varying vec3 vW,vN;#ATM
void main(){vec3 n=normalize(vN),V=normalize(cameraPosition-vW);if(dot(n,V)<0.)n=-n;vec3 c=vec3(.011,.011,.013)*(air(vec3(0.,1.,0.))*uAmb+uSunC*max(dot(n,uSun),0.));vec3 r=reflect(-V,n);c+=air(vec3(r.x,abs(r.y),r.z))*.02;gl_FragColor=pack(fog(c,vW));}`,
  }));
  m.frustumCulled = false;
  scene.add(m);
  return { mesh: m, u: Object.fromEntries(Object.entries(uni).map(([k, v]) => [k, v])) };
}
