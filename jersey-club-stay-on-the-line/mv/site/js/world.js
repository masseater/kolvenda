import { T, mat, U, c3, v3, Ribbon } from "./gfx.js";
import { full, kicks, find, rnd, clamp, D } from "./core.js";
export const H0 = 24, GAP = 1, SPAN = 40, POLE = 20;
export const W = { fan: 0, sway: 0, swayF: 1, amp: 1, hum: 0, p: 0, own: [] };
const CX = (i) => (rnd(i, 7) - 0.5) * 9;
export const wire = (w, x, p = W.p, out = [0, 0]) => {
  const u = (((x - POLE) / SPAN) % 1 + 1) % 1, b = 4 * u * (1 - u);
  let y = H0 + w * GAP - 0.55 * b, z = 0;
  const list = p < 192 || p > 1472 ? kicks : full, n = find(list, p + 0.001);
  for (let i = n; i >= 0 && i > n - 6; i--) {
    const k = list[i], d = p - k[0];
    if (d > 9) break;
    if (4 - k[2] !== w) continue;
    const dx = Math.abs(x - W.cx - CX(i)), e = Math.exp(-d * 0.42) * Math.exp(-(dx * dx) / (14 + d * 60));
    y += -Math.sin(d * 2.9 - dx * 0.16) * e * 0.3 * k[1] * W.amp * b ** 0.3;
  }
  for (const [t, ww, a, xc] of W.own) {
    const d = p - t;
    if (ww !== w || d < 0 || d > 12) continue;
    const dx = Math.abs(x - xc);
    y += -Math.sin(d * 3.4 - dx * 0.2) * Math.exp(-d * 0.38) * Math.exp(-(dx * dx) / (6 + d * 50)) * a * b ** 0.3;
  }
  if (W.hum) y += Math.sin(x * 2.1 + w * 1.7) * Math.sin(p * 9.1 + w) * 0.012 * W.hum;
  if (W.sway) {
    const a = Math.sin((p / 16) * Math.PI * 2 * W.swayF + w * 0.42 + x * 0.05) * W.sway;
    z += Math.sin(a) * 1.5 * b;
    y += (1 - Math.cos(a)) * 1.5 * b + Math.sin((p / 16) * Math.PI * 2 * W.swayF * 1.5 + x * 0.24 - w * 0.6) * 0.22 * W.sway * b;
  }
  if (W.fan) {
    y = H0 + 2 + (y - H0 - w) * 1;
    z -= (w - 2) * W.fan;
  }
  out[0] = y;
  out[1] = z;
  return out;
};
W.cx = 0;
const solid = (col, gloss = 0.2, o = {}) => mat({
  uniforms: { uCol: { value: c3(col) }, uG: { value: gloss } }, ...o,
  v: `varying vec3 vN,vW,vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=position;
#ifdef USE_INSTANCING
w=modelMatrix*instanceMatrix*vec4(position,1.);vN=mat3(modelMatrix)*mat3(instanceMatrix)*normal;
#else
vN=mat3(modelMatrix)*normal;
#endif
vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
  f: o.f || `varying vec3 vN,vW,vP;uniform vec3 uCol;uniform float uG;#ATM
void main(){vec3 n=normalize(vN),V=normalize(cameraPosition-vW);if(dot(n,V)<0.)n=-n;float g=.75+.5*vn(vP.xy*vec2(9.,1.3)+vP.z*7.);vec3 c=uCol*g*(mix(uHor*.2,air(vec3(0.,1.,0.)),.5+.5*n.y)*uAmb+uSunC*max(dot(n,uSun),0.));vec3 r=reflect(-V,n);c+=air(vec3(r.x,abs(r.y),r.z))*(uG+uWet*.25)*(.04+.6*pow(1.-max(dot(n,V),0.),4.));c+=uSunC*uG*pow(max(dot(r,uSun),0.),30.)*.8;gl_FragColor=pack(fog(c,vW));}`,
});
const merge = (list) => {
  const P = [], N = [], I = [];
  for (const [g, m] of list) {
    g.applyMatrix4(m);
    const o = P.length / 3, q = g.index ? g.index.array : [...Array(g.attributes.position.count).keys()];
    P.push(...g.attributes.position.array);
    N.push(...g.attributes.normal.array);
    for (const k of q) I.push(k + o);
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
  g.setAttribute("normal", new T.Float32BufferAttribute(N, 3));
  g.setIndex(I);
  return g;
};
const M = (x, y, z, rx = 0, ry = 0, rz = 0) => new T.Matrix4().compose(v3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), v3(1, 1, 1));
export function makeWorld(scene) {
  const wires = [...Array(5)].map(() => {
    const r = new Ribbon(560, "#0a0a0b");
    scene.add(r.mesh);
    return r;
  });
  const poles = new T.Group(), cyl = (a, b, h, n = 14) => new T.CylinderGeometry(a, b, h, n), box = (x, y, z) => new T.BoxGeometry(x, y, z);
  const wood = merge([[cyl(0.36, 0.52, 38), M(0, 19 - 1, -0.75)], [box(0.3, 0.34, 9), M(0, 35, -0.75)], [box(0.12, 3.6, 0.1), M(0.0, 33.4, 1.2, 0.72)], [box(0.12, 3.6, 0.1), M(0.0, 33.4, -2.7, -0.72)]]);
  const iron = merge([[cyl(0.62, 0.62, 2.1), M(0.1, 18.6, 0.55)], [cyl(0.66, 0.66, 0.12), M(0.1, 19.7, 0.55)], [box(0.16, 5.4, 0.12), M(0, H0 + 2, -0.32)], ...[0, 1, 2, 3, 4].map((w) => [box(0.1, 0.1, 0.5), M(0, H0 + w - 0.12, -0.1)])]);
  const china = merge([...[0, 1, 2, 3, 4].flatMap((w) => [[cyl(0.16, 0.13, 0.12), M(0, H0 + w + 0.07, 0)], [cyl(0.1, 0.1, 0.16), M(0, H0 + w - 0.04, 0)], [cyl(0.14, 0.17, 0.12), M(0, H0 + w - 0.15, 0)]]), ...[-4, -1.6, 2.6].flatMap((z) => [[cyl(0.17, 0.2, 0.2), M(0, 35.3, z)], [cyl(0.11, 0.17, 0.2), M(0, 35.5, z)]]), [cyl(0.1, 0.16, 0.5), M(0.1, 19.98, 0.55)]]);
  const add = (g, m) => {
    const k = new T.InstancedMesh(g, m, 18);
    for (let i = 0; i < 18; i++) k.setMatrixAt(i, new T.Matrix4().makeTranslation(POLE + (i - 9) * SPAN, 0, 0));
    k.frustumCulled = false;
    poles.add(k);
  };
  add(wood, solid("#4a3a2c", 0.1));
  add(iron, solid("#5a6064", 0.5));
  add(china, solid("#8c4a2e", 0.9));
  scene.add(poles);

  const ground = new T.Mesh(new T.PlaneGeometry(6000, 6000).rotateX(-Math.PI / 2), mat({
    uniforms: { uReed: { value: c3("#6b5a34") } },
    v: `varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    f: `varying vec3 vW;uniform vec3 uReed;#ATM
void main(){vec2 q=vW.xz*.012;float n=fbm(q+fbm(q*.6)*.8);float k=smoothstep(.40,.43,abs(n-.5)*2.+.24*fbm(q*3.));vec3 V=normalize(vW-cameraPosition);vec2 rp=vec2(vn(vW.xz*vec2(.5,2.)+uP*.12),vn(vW.xz*vec2(.6,2.2)-uP*.1))-.5;vec3 r=normalize(vec3(V.x+rp.x*.06,abs(V.y)+.02+rp.y*.05,V.z));vec3 wa=air(r)*(.35+.65*pow(1.-abs(V.y),3.));vec2 b=vW.xz*vec2(1.6,.35);float g=vn(b)*.6+vn(b*3.1)*.4;vec3 re=uReed*(.35+.9*g)*(air(vec3(0.,1.,0.))*uAmb*.8+uSunC*max(uSun.y,.08)*.8);gl_FragColor=pack(fog(mix(wa,re,k),vW));}`,
  }));
  scene.add(ground);

  const layer = (z, col, draw) => {
    const s = [];
    draw((x, w, h, y = 0) => s.push([x, y, w, h]), (pts) => s.push(pts));
    const P = [], I = [];
    for (const q of s) {
      const o = P.length / 3;
      if (typeof q[0] === "number") {
        const [x, y, w, h] = q;
        P.push(x, y, 0, x + w, y, 0, x + w, y + h, 0, x, y + h, 0);
        I.push(o, o + 1, o + 2, o, o + 2, o + 3);
      } else {
        for (const [x, y] of q) P.push(x, y, 0);
        for (let i = 2; i < q.length; i++) I.push(o, o + i - 1, o + i);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(P.map((_, i) => (i % 3 === 2 ? 1 : 0)), 3));
    g.setIndex(I);
    const m = new T.Mesh(g, solid(col, 0, { side: T.DoubleSide }));
    m.position.z = z;
    m.frustumCulled = false;
    scene.add(m);
    return m;
  };
  const line = (add, x0, y0, x1, y1, t) => {
    const l = Math.hypot(x1 - x0, y1 - y0) || 1, nx = (-(y1 - y0) / l) * t, ny = ((x1 - x0) / l) * t;
    add([[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]]);
  };
  layer(-1500, "#4b525c", (box) => {
    for (let i = 0; i < 230; i++) {
      const x = (i - 115) * 13 + rnd(i, 1) * 9, c = Math.exp(-(((x - 160) / 260) ** 2)) + 0.8 * Math.exp(-(((x + 520) / 170) ** 2));
      box(x, 8 + rnd(i, 2) * 14, 14 + c * 105 * (0.35 + 0.65 * rnd(i, 3)));
      if (rnd(i, 4) > 0.8) box(x + 5, 1.2, 40 + c * 120 * rnd(i, 3));
    }
    box(-548, 26, 178); box(-539, 8, 205); box(-535.6, 1.4, 245);
    box(182, 24, 120); box(186, 16, 142); box(190, 8, 158); box(193, 2, 190);
  });
  layer(-560, "#3b3d40", (box, poly) => {
    for (let i = 0; i < 42; i++) {
      const x = (i - 15) * 62 + rnd(i, 5) * 30, k = rnd(i, 6);
      if (k < 0.35) { box(x, 26, 13); box(x + 30, 20, 10); box(x + 8, 1, 20); }
      else if (k < 0.7) { box(x, 3, 52 + rnd(i, 8) * 26); box(x + 9, 2.2, 40 + rnd(i, 9) * 22); box(x - 4, 22, 9); }
      else {
        box(x, 1.6, 48); box(x + 16, 1.6, 48); box(x - 22, 62, 2, 46); line(poly, x + 8, 66, x - 22, 48, 0.5); line(poly, x + 8, 66, x + 40, 48, 0.5); line(poly, x, 48, x + 8, 66, 0.8); line(poly, x + 17, 48, x + 8, 66, 0.8);
      }
    }
    box(-900, 1800, 5);
  });
  layer(-300, "#26282a", (box, poly) => {
    for (let i = -26; i < 40; i++) {
      const x = i * 34, h = 21;
      box(x - 1.2, 2.4, h);
      box(x, 34, 1.5, h);
      if (Math.abs(i + 3) < 3 || Math.abs(i - 8) < 2 || Math.abs(i - 21) < 3 || Math.abs(i + 14) < 2) {
        for (let k = 0; k < 4; k++) {
          const a = x + k * 8.5, up = (q) => h + 1.5 + 11 * Math.sin(Math.PI * clamp((q - x) / 34)) + 2;
          line(poly, a, h + 1, a + 4.25, up(a + 4.25), 0.28);
          line(poly, a + 4.25, up(a + 4.25), a + 8.5, h + 1, 0.28);
          line(poly, a - 0.1, up(a), a + 8.6, up(a + 8.5), 0.42);
        }
      }
    }
  });
  const reed = merge([[new T.CylinderGeometry(0.012, 0.05, 1, 4, 1).translate(0, 0.5, 0), M(0, 0, 0)]]), head = merge([[new T.CapsuleGeometry(0.16, 0.9, 4, 8), M(0, 0, 0)]]);
  const nr = 1500, rm = new T.InstancedMesh(reed, solid("#8a7440", 0.05), nr), hm = new T.InstancedMesh(head, solid("#3d2413", 0.02), 420);
  const q = new T.Quaternion(), e = new T.Euler();
  for (let i = 0; i < nr; i++) {
    const x = (rnd(i, 1) - 0.5) * 90, z = 9 + rnd(i, 2) * 26, h = 7 + rnd(i, 3) * 8.5, lx = (rnd(i, 4) - 0.5) * 0.3 + 0.06, lz = (rnd(i, 5) - 0.5) * 0.25;
    q.setFromEuler(e.set(lz, 0, -lx));
    rm.setMatrixAt(i, new T.Matrix4().compose(v3(x, 0, z), q, v3(1.6, h, 1.6)));
    if (i < 420) hm.setMatrixAt(i, new T.Matrix4().compose(v3(0, h * 0.94, 0).applyQuaternion(q).add(v3(x, 0, z)), q, v3(1, 1, 1)));
  }
  rm.frustumCulled = hm.frustumCulled = false;
  scene.add(rm, hm);

  const nd = 260, drop = new T.InstancedMesh(new T.SphereGeometry(1, 12, 10), mat({
    v: `varying vec3 vN,vW;void main(){vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vN=mat3(instanceMatrix)*normal;vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    f: `varying vec3 vN,vW;#ATM
void main(){vec3 n=normalize(vN),V=normalize(cameraPosition-vW);vec3 r=refract(-V,n,.75);r.y=-r.y;vec3 c=air(vec3(r.x,abs(r.y),r.z))*(.25+.9*smoothstep(-.6,.8,n.y*-1.));vec3 q=reflect(-V,n);c+=uSunC*(pow(max(dot(q,uSun),0.),60.)*9.+pow(max(dot(normalize(vec3(-n.x,-n.y,n.z)),uSun),0.),20.)*1.4);c+=air(vec3(q.x,abs(q.y),q.z))*pow(1.-max(dot(n,V),0.),3.);gl_FragColor=pack(fog(c,vW));}`,
  }), nd);
  drop.frustumCulled = false;
  scene.add(drop);
  const rain = new T.InstancedMesh(new T.PlaneGeometry(1, 1), mat({
    side: T.DoubleSide, uniforms: { uRain: { value: 0 } },
    v: `varying vec3 vW;uniform float uRain;#ATM
void main(){float i=float(gl_InstanceID);vec3 r=vec3(h1(vec2(i,1.)),h1(vec2(i,2.)),h1(vec2(i,3.)));vec3 c=vec3((r.x-.5)*70.,0.,(r.z-.5)*50.);c.xz+=floor(cameraPosition.xz/10.)*10.;float s=1.5+r.y;c.y=cameraPosition.y+mod(r.y*40.-uP*s*3.2,40.)-20.;vec3 v=normalize(cameraPosition-c);vec3 t=normalize(vec3(.08,1.,0.));vec3 n=normalize(cross(t,v));float l=length(cameraPosition-c);vec3 w=c+t*position.y*1.3+n*position.x*max(.012,uPx*l*.7)*uRain*step(5.,l);vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
    f: `varying vec3 vW;#ATM
void main(){vec3 d=normalize(vW-cameraPosition);gl_FragColor=pack(fog(air(vec3(d.x,abs(d.y)+.2,d.z))*1.5+uSunC*.08,vW));}`,
  }), 900);
  rain.frustumCulled = false;
  scene.add(rain);
  const cars = new T.InstancedMesh(new T.CircleGeometry(1, 10), mat({
    uniforms: { uOn: { value: 0 } },
    v: `varying vec3 vC;uniform float uOn;#ATM
void main(){float i=float(gl_InstanceID);float a=h1(vec2(i,4.)),b=h1(vec2(i,9.));float dir=b>.5?1.:-1.;vec3 c;vC=b>.5?vec3(9.,1.1,.5):vec3(8.,7.,5.);float r=.55;
if(i<70.){c=vec3(mod(a*900.+dir*uP*(1.6+b)-cameraPosition.x+450.,900.)-450.+cameraPosition.x,23.5+(b>.5?.8:0.),-299.);}
else if(i<100.){c=vec3((a-.5)*1500.,30.+b*48.,-558.);vC=b>.6?vec3(9.,.7,.4)*step(.5,fract(uP/24.+a)):vec3(9.,5.,1.8);r=.8;}
else{c=vec3((a-.5)*2600.,6.+b*b*130.,-1498.);vC=vec3(5.,3.6,2.)*(.4+a);r=1.1;}
vec4 q=viewMatrix*vec4(c,1.);float l=length(q.xyz);q.xy+=position.xy*max(r,uPx*l*2.3)*uOn;gl_Position=projectionMatrix*q;}`,
    f: `varying vec3 vC;#ATM
void main(){gl_FragColor=pack(vC*.6);}`,
  }), 240);
  cars.frustumCulled = false;
  scene.add(cars);

  const o = [0, 0], m4 = new T.Matrix4(), WIDE = 170;
  return {
    wires, poles, ground, rain: rain.material.uniforms.uRain, cars: cars.material.uniforms.uOn, reeds: [rm, hm], drop,
    wires5(cx, rad, vis = 1, hide = -1) {
      for (let w = 0; w < 5; w++) {
        const r = wires[w];
        r.mesh.visible = vis > 0;
        for (let i = 0; i < r.n; i++) {
          const s = (i / (r.n - 1)) * 2 - 1, x = cx + Math.sign(s) * (Math.abs(s) * 34 + Math.abs(s) ** 4 * WIDE);
          wire(w, x, W.p, o);
          r.set(i, x, o[0] - rad, o[1], w === hide ? 0 : rad);
        }
        r.done();
      }
    },
    drops(on, cx, p, notes) {
      drop.visible = on;
      if (!on) return;
      let n = 0;
      const put = (x, y, z, r, st = 1) => n < nd && drop.setMatrixAt(n++, m4.makeScale(r / Math.sqrt(st), r * st, r / Math.sqrt(st)).setPosition(x, y, z));
      for (let i = 0; i < 150; i++) {
        const w = i % 5, x = cx + (rnd(i, 3) - 0.5) * 30 + Math.sin(p * 0.02 + i) * 0.1, r = 0.035 + rnd(i, 4) * 0.04;
        wire(w, x, p, o);
        put(x, o[0] - 0.06 - r * 0.9, o[1], r, 1.15);
      }
      for (let i = find(notes, p + 0.01), c = 0; i >= 0 && c < 60; i--, c++) {
        const [s, v, m] = notes[i], d = (p - s) * D.step;
        if (d > 1.6) break;
        const w = m >= 87 ? 4 : clamp(Math.round((m - 63) / 5), 0, 3), x = cx + (rnd(i, 11) - 0.5) * 15;
        wire(w, x, s, o);
        put(x, o[0] - 0.12 - 14 * d * d, o[1], 0.045 + 0.045 * v, 1 + Math.min(1, d * 2));
      }
      drop.count = n;
      drop.instanceMatrix.needsUpdate = true;
    },
  };
}
export { solid };
