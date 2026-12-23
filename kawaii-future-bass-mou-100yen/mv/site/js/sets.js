import * as T from "three";
import { C, clamp, lerp, sin, cos, PI, TAU, rnd, srnd } from "./core.js";
import { felt, ball, tube, rbox, cyl, cone, tint, merge, mesh, plastic, chrome, glow, crowdMesh, M } from "./felt.js";
import { KINDS, animalGeo, makeRabbit, makePenguin, makeClaw } from "./cast.js";

export const POP = '"pop",sans-serif', DOT = '"dot",monospace';
const canvas = (w, h, f) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  f(c.getContext("2d"), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};
const css = (c) => "#" + c.toString(16).padStart(6, "0");
const label = (x, s, cx, cy, size, fill, font = POP, line) => {
  x.font = `${size}px ${font}`;
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.lineJoin = "round";
  if (line) {
    x.strokeStyle = line[0];
    x.lineWidth = line[1];
    x.strokeText(s, cx, cy);
  }
  x.fillStyle = fill;
  x.fillText(s, cx, cy);
};
const sticker = (w, h, f, o = {}) => new T.MeshStandardMaterial({ map: canvas(w, h, f), roughness: 0.6, envMapIntensity: 0.4, ...o });
const quad = (w, h, p, r) => new T.PlaneGeometry(w, h).applyMatrix4(M(p, 1, r));
const tmp = new T.Matrix4(), col = new T.Color();

export function makeLed() {
  const cv = document.createElement("canvas");
  cv.width = 128;
  cv.height = 20;
  const x = cv.getContext("2d", { willReadFrequently: true }), tex = new T.CanvasTexture(cv);
  tex.minFilter = tex.magFilter = T.NearestFilter;
  tex.generateMipmaps = false;
  const mat = new T.ShaderMaterial({
    uniforms: { t: { value: tex }, on: { value: 1 }, c: { value: new T.Color(0xff5a2c) } },
    vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec2 v;uniform sampler2D t;uniform float on;uniform vec3 c;void main(){vec2 g=v*vec2(128.,20.);vec2 f=fract(g)-.5;
float a=texture2D(t,(floor(g)+.5)/vec2(128.,20.)).r;float w=fwidth(g.x);float d=mix(smoothstep(.46,.3,length(f)),.55,clamp(w*1.6-.4,0.,1.));
gl_FragColor=vec4(vec3(.012,.012,.014)+c*(a*on*2.6+.02)*d,1.);}`,
  });
  let cur = null;
  return {
    mat,
    set(s, { x: ox = 0, inv = false, bars = 0 } = {}) {
      const key = s + "|" + Math.round(ox) + inv + bars;
      if (key === cur) return;
      cur = key;
      x.fillStyle = "#000";
      x.fillRect(0, 0, 128, 20);
      x.font = `16px ${DOT}`;
      x.textBaseline = "middle";
      x.textAlign = "center";
      x.fillStyle = "#fff";
      x.fillText(s, 64 + Math.round(ox), 10);
      if (bars) for (let i = 0; i < 128; i += 8) x.fillRect(i, 20 - Math.round(20 * clamp(bars * (0.4 + rnd(i, Math.round(bars * 99))))), 6, 20);
      const d = x.getImageData(0, 0, 128, 20);
      for (let i = 0; i < d.data.length; i += 4) {
        let v = d.data[i] > 110 ? 255 : 0;
        if (inv) v = 255 - v;
        d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
      }
      x.putImageData(d, 0, 0);
      tex.needsUpdate = true;
    },
  };
}

export const BOX = { x: 6, z: 4.2, top: 10.4, floor: -7.5 };
export const HOME = [1.3, 0.35, 1.9];
export function makeMachine() {
  const g = new T.Group(), red = plastic(C.tomato), milk = plastic(C.milk), dark = plastic(0x14292c, { roughness: 0.7 }), ch = chrome();
  g.add(mesh(rbox(13.6, 7.4, 9.9, 0.4, [0, -3.75, 0]), red));
  g.add(mesh(merge([rbox(13.75, 0.45, 10.05, 0.12, [0, -0.35, 0]), rbox(13.75, 0.35, 10.05, 0.1, [0, -6.9, 0])]), milk));
  g.add(mesh(merge([-1, 1].flatMap((a) => [-1, 1].map((b) => rbox(0.55, 10.8, 0.55, 0.14, [a * 6.45, 5.2, b * 4.65])))), milk));
  g.add(mesh(rbox(13.6, 4.4, 9.9, 0.4, [0, 12.6, 0]), red));
  const wall = mesh(quad(12.4, 10.6, [0, 5.2, -4.35]), felt(0x1c666a, { scale: 0.8, fuzz: 0.1 }));
  g.add(wall);
  const dots = [];
  for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) dots.push(new T.CircleGeometry(0.2, 18).applyMatrix4(M([(i - 4) * 1.42 + (j % 2) * 0.71 - 0.35, 0.9 + j * 1.45, -4.32])));
  g.add(mesh(merge(dots), felt(C.custard, { scale: 1.5, fuzz: 0.1 }), false));
  g.add(mesh(quad(12.6, 9, [0, 0.01, 0], [-PI / 2, 0, 0]), felt(0xd9cfae, { scale: 0.8, fuzz: 0.1 })));
  const hole = new T.Mesh(quad(3.3, 3.1, [-4.4, 0.03, 2.7], [-PI / 2, 0, 0]), new T.MeshBasicMaterial({ color: 0x020606 }));
  g.add(hole);
  g.add(mesh(merge([rbox(3.5, 0.14, 0.14, 0.05, [-4.4, 1.5, 1.08]), rbox(0.14, 0.14, 3.3, 0.05, [-2.7, 1.5, 2.7]), rbox(0.14, 1.5, 0.14, 0.05, [-2.7, 0.75, 1.08]), rbox(0.14, 1.5, 0.14, 0.05, [-2.7, 0.75, 4.25])]), milk));
  const acry = new T.MeshStandardMaterial({ color: 0xbfe8e6, transparent: true, opacity: 0.16, roughness: 0.05, envMapIntensity: 1.2, depthWrite: false, side: T.DoubleSide });
  g.add(new T.Mesh(merge([quad(3.4, 1.45, [-4.4, 0.75, 1.08]), quad(3.2, 1.45, [-2.7, 0.75, 2.7], [0, PI / 2, 0])]), acry));
  const strips = new T.Mesh(merge([rbox(12, 0.12, 0.2, 0.04, [0, 10.25, 4.2]), rbox(12, 0.12, 0.2, 0.04, [0, 10.25, -4.2]), rbox(0.14, 10, 0.14, 0.04, [-6.12, 5.1, -4.2]), rbox(0.14, 10, 0.14, 0.04, [6.12, 5.1, -4.2])]), glow(0xfff0cf, 2.4));
  g.add(strips);
  const streak = canvas(512, 512, (x, w, h) => {
    x.fillStyle = "#000";
    x.fillRect(0, 0, w, h);
    x.filter = "blur(3px)";
    for (const [a, b, o] of [[-40, 90, 0.5], [90, 24, 0.35], [330, 150, 0.4], [520, 30, 0.3]]) {
      const gr = x.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, `rgba(255,255,255,${o})`);
      gr.addColorStop(1, "rgba(255,255,255,0)");
      x.fillStyle = gr;
      x.beginPath();
      x.moveTo(a, 0);
      x.lineTo(a + b, 0);
      x.lineTo(a + b - 260, h);
      x.lineTo(a - 260, h);
      x.fill();
    }
  });
  const glassM = new T.MeshBasicMaterial({ map: streak, transparent: true, opacity: 0.16, blending: T.AdditiveBlending, depthWrite: false });
  const glass = new T.Group();
  glass.add(new T.Mesh(quad(12.4, 10.6, [0, 5.1, 4.62]), glassM));
  glass.add(new T.Mesh(quad(8.8, 10.6, [-6.45, 5.1, 0], [0, -PI / 2, 0]), glassM), new T.Mesh(quad(8.8, 10.6, [6.45, 5.1, 0], [0, PI / 2, 0]), glassM));
  g.add(glass);
  const sign = new T.Mesh(quad(12.4, 2.55, [0, 13.35, 5.02]), new T.MeshBasicMaterial({
    map: canvas(1536, 316, (x, w, h) => {
      x.fillStyle = css(C.milk);
      x.fillRect(0, 0, w, h);
      x.fillStyle = css(C.custard);
      for (let i = -2; i < 26; i += 2) {
        x.beginPath();
        x.moveTo(i * 64, 0);
        x.lineTo(i * 64 + 64, 0);
        x.lineTo(i * 64 - 26, h);
        x.lineTo(i * 64 - 90, h);
        x.fill();
      }
      label(x, "もう100円", w / 2, h / 2 + 8, 212, css(C.tomato), POP, [css(C.milk), 44]);
    }),
  }));
  g.add(sign);
  g.add(mesh(merge([rbox(12.9, 0.22, 0.3, 0.08, [0, 14.72, 5]), rbox(12.9, 0.22, 0.3, 0.08, [0, 11.98, 5]), rbox(0.22, 2.9, 0.3, 0.08, [-6.4, 13.35, 5]), rbox(0.22, 2.9, 0.3, 0.08, [6.4, 13.35, 5])]), milk));
  const bp = [];
  for (let i = 0; i < 15; i++) bp.push([lerp(-6.4, 6.4, i / 14), 14.72]);
  for (let i = 1; i < 4; i++) bp.push([6.4, lerp(14.72, 11.98, i / 4)]);
  for (let i = 0; i < 15; i++) bp.push([lerp(6.4, -6.4, i / 14), 11.98]);
  for (let i = 1; i < 4; i++) bp.push([-6.4, lerp(11.98, 14.72, i / 4)]);
  const bulbs = new T.InstancedMesh(new T.SphereGeometry(0.17, 14, 10), new T.MeshBasicMaterial({ color: 0xffffff }), bp.length);
  bp.forEach(([x, y], i) => bulbs.setMatrixAt(i, M([x, y, 5.2])));
  bulbs.instanceColor = new T.InstancedBufferAttribute(new Float32Array(bp.length * 3), 3);
  g.add(bulbs);
  const led = makeLed();
  g.add(new T.Mesh(quad(8.6, 1.34, [0, 11.12, 5.02]), led.mat));
  g.add(mesh(rbox(9, 1.6, 0.2, 0.1, [0, 11.12, 4.9]), dark));
  const panel = new T.Group();
  panel.position.set(-0.3, -3.0, 5.7);
  panel.rotation.x = 0.32;
  g.add(panel);
  panel.add(mesh(rbox(8.0, 0.8, 2.5, 0.25), milk));
  panel.add(mesh(rbox(7.4, 0.06, 2.0, 0.02, [0, 0.41, 0]), felt(C.teal, { fuzz: 0.1 })));
  const btn = [[-1.2, C.tomato, "→"], [1.5, C.custard, "↑"]].map(([x, c, s]) => {
    const b = new T.Group();
    b.position.set(x, 0.44, 0);
    b.add(mesh(cyl(0.82, 0.88, 0.22, [0, 0.05, 0]), ch));
    const cap = mesh(new T.SphereGeometry(0.72, 32, 12, 0, TAU, 0, PI / 2).applyMatrix4(M([0, 0.14, 0], [1, 0.55, 1])), new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.25, roughness: 0.25, envMapIntensity: 0.8 }));
    b.add(cap);
    const ic = new T.Mesh(quad(0.9, 0.9, [0, 0.45, -1.0 + 1.0], [-PI / 2, 0, 0]), new T.MeshBasicMaterial({ map: canvas(128, 128, (k) => label(k, s, 64, 68, 110, "#fff")), transparent: true, alphaTest: 0.2 }));
    ic.position.y = 0.09;
    cap.add(ic);
    panel.add(b);
    return cap;
  });
  const coinBox = new T.Group();
  coinBox.position.set(5.1, -3.35, 5.0);
  g.add(coinBox);
  coinBox.add(mesh(rbox(2.3, 3.2, 0.5, 0.15), chrome(0xc9d2d2, 0.38)));
  coinBox.add(mesh(rbox(1.0, 0.5, 0.3, 0.08, [0, 0.75, 0.3]), dark));
  coinBox.add(new T.Mesh(rbox(0.62, 0.13, 0.06, 0.02, [0, 0.75, 0.46]), new T.MeshBasicMaterial({ color: 0x000000 })));
  coinBox.add(new T.Mesh(quad(1.5, 0.75, [0, 1.32 - 0.02, 0.262]), sticker(256, 128, (x, w, h) => {
    x.fillStyle = css(C.tomato);
    x.fillRect(0, 0, w, h);
    label(x, "1回 100円", w / 2, h / 2 + 4, 46, css(C.milk));
  })));
  coinBox.add(mesh(rbox(1.3, 0.75, 0.14, 0.08, [0, -0.85, 0.24]), dark));
  const lampBtn = new T.Mesh(cyl(0.2, 0.2, 0.12, [0, 0.05, 0.3], [PI / 2, 0, 0]), glow(C.custard, 1.6));
  coinBox.add(lampBtn);
  const door = new T.Group();
  door.position.set(-4.2, -5.25, 4.97);
  g.add(door);
  door.add(mesh(merge([rbox(4.4, 0.35, 0.4, 0.1, [0, 1.5, 0]), rbox(4.4, 0.35, 0.4, 0.1, [0, -1.5, 0]), rbox(0.35, 3.2, 0.4, 0.1, [-2.05, 0, 0]), rbox(0.35, 3.2, 0.4, 0.1, [2.05, 0, 0])]), milk));
  door.add(new T.Mesh(quad(3.9, 2.8, [0, 0, 0.0]), new T.MeshBasicMaterial({ color: 0x061416 })));
  const flap = new T.Group();
  flap.position.set(0, 1.32, 0.1);
  door.add(flap);
  flap.add(mesh(rbox(3.7, 2.6, 0.08, 0.04, [0, -1.3, 0]), new T.MeshStandardMaterial({ color: 0xffc93c, transparent: true, opacity: 0.82, roughness: 0.2, envMapIntensity: 0.9 }), false));
  const fl = new T.Mesh(quad(2.6, 0.9, [0, -1.3, 0.05]), new T.MeshBasicMaterial({ transparent: true, map: canvas(384, 132, (x) => label(x, "とりだし口", 192, 70, 62, css(C.tomato))) }));
  flap.add(fl);
  const rail = chrome(0xb9c4c4, 0.3);
  g.add(mesh(merge([rbox(12.6, 0.24, 0.24, 0.05, [0, 10.05, 3.9]), rbox(12.6, 0.24, 0.24, 0.05, [0, 10.05, -3.9])]), rail));
  const bridge = mesh(merge([rbox(0.24, 0.2, 8.2, 0.05, [-0.35, 9.82, 0]), rbox(0.24, 0.2, 8.2, 0.05, [0.35, 9.82, 0])]), rail);
  const trolley = mesh(merge([rbox(1.5, 0.5, 1.3, 0.12, [0, 9.62, 0])]), milk);
  g.add(bridge, trolley);
  return {
    g, led, glass, bulbs, btn, flap, sign, strips, glassM, door, coinBox, trolley, bridge,
    set({ claw = null, bulb = 1, flap: fa = 0, press = [0, 0], signK = 1, strip = 1, glass: gl = 0.16, lamp = 1 } = {}) {
      if (claw) {
        bridge.position.x = claw[0];
        trolley.position.set(claw[0], 0, claw[1]);
      }
      for (let i = 0; i < bulbs.count; i++) {
        const v = typeof bulb === "function" ? bulb(i, bulbs.count) : bulb;
        bulbs.setColorAt(i, col.set(0xffd27a).multiplyScalar(0.12 + v * 3.2));
      }
      bulbs.instanceColor.needsUpdate = true;
      flap.rotation.x = -fa;
      btn.forEach((b, i) => {
        b.position.y = -press[i] * 0.16;
        b.material.emissiveIntensity = 0.18 + press[i] * 1.6;
      });
      sign.material.color.setScalar(0.08 + signK * 1.15);
      strips.material.color.set(0xfff0cf).multiplyScalar(strip * 2.4);
      glassM.opacity = gl;
      glass.visible = gl > 0;
      lampBtn.material.color.set(C.custard).multiplyScalar(0.2 + lamp * 2);
      led.mat.uniforms.on.value = signK > 0.05 ? 1 : 0;
    },
  };
}

export function makePile() {
  const l = [];
  let n = 0;
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) {
    const x = -5 + i * 2.05 + srnd(n, 1) * 0.35, z = -3.2 + j * 2.05 + srnd(n, 2) * 0.3;
    n++;
    if (x < -2.2 && z > 0.1) continue;
    if (Math.hypot(x - HOME[0], z - HOME[2]) < 1.75) continue;
    l.push({ k: Math.floor(rnd(n, 3) * 6), x, y: 0.05, z, s: 0.74 + rnd(n, 4) * 0.12, r: [srnd(n, 5) * 0.18, srnd(n, 6) * 0.7, srnd(n, 7) * 0.22], n });
  }
  for (const [x, y, z, k] of [[-3.8, 1.75, -2.6, 0], [-1.4, 1.7, -3.0, 4], [1.1, 1.75, -2.5, 5], [3.4, 1.7, -2.9, 2], [4.9, 1.75, -1.6, 1], [-0.2, 3.1, -3.3, 3], [2.4, 3.0, -3.2, 0]]) {
    n++;
    l.push({ k, x, y, z, s: 0.78, r: [srnd(n, 5) * 0.3, srnd(n, 6) * 0.8, srnd(n, 7) * 0.4], n });
  }
  return l;
}

export function makeRoom() {
  const g = new T.Group();
  const tile = canvas(512, 512, (x) => {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      x.fillStyle = (i + j) % 2 ? "#123f43" : "#d8cfae";
      x.fillRect(i * 128, j * 128, 128, 128);
      for (let k = 0; k < 26; k++) {
        x.fillStyle = ["#e8412f", "#ffc93c", "#0f3b3f", "#fff1dc"][Math.floor(rnd(k, i * 4 + j) * 4)];
        x.globalAlpha = 0.5;
        x.beginPath();
        x.arc(i * 128 + rnd(k, i + 9 * j + 50) * 128, j * 128 + rnd(k, i + 9 * j + 90) * 128, 1.5 + rnd(k, 7) * 3, 0, TAU);
        x.fill();
        x.globalAlpha = 1;
      }
    }
  });
  tile.wrapS = tile.wrapT = T.RepeatWrapping;
  tile.repeat.set(9, 9);
  const fl = mesh(new T.PlaneGeometry(110, 110).applyMatrix4(M([0, -7.5, 10], 1, [-PI / 2, 0, 0])), new T.MeshStandardMaterial({ map: tile, roughness: 0.32, envMapIntensity: 0.35 }));
  g.add(fl);
  g.add(mesh(quad(130, 40, [0, 10, -26]), felt(0x0e3438, { scale: 0.3, fuzz: 0 }), false));
  const spots = [[-21, -11, 0.25, C.custard], [21, -12, -0.22, 0x3b8f8a], [-37, -8, 0.5, C.tomato], [37, -8, -0.5, C.custard], [-33, 16, 1.4, 0x3b8f8a], [34, 17, -1.45, C.tomato], [-32, 36, 2.0, C.custard], [33, 38, -2.0, 0x3b8f8a], [-13, 66, 2.9, C.tomato], [13, 67, 3.3, C.custard]];
  let si = 0;
  for (const c of [C.custard, 0x3b8f8a, C.tomato]) {
    const L = spots.filter((s) => s[3] === c), b = [], w = [], s2 = [];
    for (const [x, z, r] of L) {
      const m = M([x, -7.5, z], 1, [0, r, 0]);
      b.push(...[rbox(12, 7.5, 9, 0.4, [0, 3.75, 0]), rbox(12, 4, 9, 0.4, [0, 19, 0]), rbox(0.6, 11, 0.6, 0.1, [-5.6, 12, 4.1]), rbox(0.6, 11, 0.6, 0.1, [5.6, 12, 4.1])].map((q) => q.applyMatrix4(m)));
      w.push(quad(11, 10, [0, 12.2, -3.5]).applyMatrix4(m));
      const n = "とれとれ,ぬいぐるみ,カプセル,おかし".split(",")[(si++) % 4];
      g.add(new T.Mesh(quad(9.6, 2.2, [0, 19.3, 4.55]).applyMatrix4(m), new T.MeshBasicMaterial({ map: canvas(512, 118, (x, W, H) => {
        x.fillStyle = css(c === C.custard ? C.milk : C.custard);
        x.fillRect(0, 0, W, H);
        label(x, n, W / 2, H / 2 + 4, 84, css(c === C.tomato ? C.teal : C.tomato));
      }) })));
      for (let i = 0; i < 22; i++) s2.push(tint(ball([-4.6 + (i % 7) * 1.5 + srnd(i, x) * 0.4, 8.3 + Math.floor(i / 7) * 1.3, -1.8 + (i % 3) * 1.6], 0.95 + rnd(i, z) * 0.3, undefined, 0.35), [C.tomato, C.milk, C.custard, 0x5d9f4e, 0x5b7f86, 0xb87a3d][Math.floor(rnd(i, x + z) * 6)]).applyMatrix4(m));
    }
    g.add(mesh(merge(b), plastic(c)));
    g.add(new T.Mesh(merge(w), glow(c === C.tomato ? 0xb8553a : c === C.custard ? 0xc08c3a : 0x3a9a92, 1)));
    g.add(mesh(merge(s2), felt(0xffffff, { vertexColors: true, scale: 0.6 }), false));
  }
  const n = 90, bulbs = new T.InstancedMesh(new T.SphereGeometry(0.24, 10, 8), new T.MeshBasicMaterial({ color: 0xffffff }), n);
  bulbs.instanceColor = new T.InstancedBufferAttribute(new Float32Array(n * 3), 3);
  for (let i = 0; i < n; i++) {
    const row = i % 3, u = Math.floor(i / 3) / 29;
    bulbs.setMatrixAt(i, M([lerp(-50, 50, u), 17 + row * 1.5 - sin(((u * 5) % 1) * PI) * 2.2, [-15, 24, 40][row]]));
  }
  g.add(bulbs);
  return {
    g,
    set(k = 1, p = 0) {
      for (let i = 0; i < n; i++) bulbs.setColorAt(i, col.set([C.custard, C.tomato, 0xfff1dc][i % 3]).multiplyScalar((0.25 + 1.6 * ((Math.floor(i / 3) + Math.floor(p / 4)) % 2)) * k));
      bulbs.instanceColor.needsUpdate = true;
    },
  };
}

export function makeStage() {
  const g = new T.Group(), geo = new T.PlaneGeometry(220, 150, 1, 90), a = geo.attributes.position, R = 9, back = -16;
  for (let i = 0; i < a.count; i++) {
    const z0 = back + R, z = -15 - a.getY(i);
    if (z > z0) a.setXYZ(i, a.getX(i), 0, z);
    else {
      const arc = z0 - z, th = arc / R;
      if (th < PI / 2) a.setXYZ(i, a.getX(i), R - R * cos(th), z0 - R * sin(th));
      else a.setXYZ(i, a.getX(i), R + (arc - (R * PI) / 2), back);
    }
  }
  geo.computeVertexNormals();
  const mat = felt(C.custard, { scale: 0.35, fuzz: 0, mottle: 0.05, bump: 0.008, side: T.DoubleSide });
  const m = mesh(geo, mat, false);
  g.add(m);
  return { g, color: (c) => mat.color.set(c) };
}

export function makeCoins(max = 160) {
  const face = canvas(256, 256, (x) => {
    x.fillStyle = "#9a9a9a";
    x.fillRect(0, 0, 256, 256);
    x.strokeStyle = "#fff";
    x.lineWidth = 12;
    x.beginPath();
    x.arc(128, 128, 116, 0, TAU);
    x.stroke();
    x.lineWidth = 3;
    x.beginPath();
    x.arc(128, 128, 100, 0, TAU);
    x.stroke();
    label(x, "100", 128, 134, 98, "#fff");
  });
  face.colorSpace = T.NoColorSpace;
  const side = chrome(0xcfd8d8, 0.28), top = new T.MeshStandardMaterial({ color: 0xdde4e2, metalness: 1, roughness: 0.3, envMapIntensity: 1.2, bumpMap: face, bumpScale: 6, map: face });
  top.color.multiplyScalar(1.5);
  const geo = new T.CylinderGeometry(1, 1, 0.16, 40);
  const im = new T.InstancedMesh(geo, [side, top, top], max);
  im.castShadow = im.receiveShadow = true;
  im.frustumCulled = false;
  let n = 0;
  return {
    g: im,
    begin: () => (n = 0),
    put: (p, s, r) => n < max && im.setMatrixAt(n++, M(p, s, r)),
    end() {
      im.count = n;
      im.visible = n > 0;
      im.instanceMatrix.needsUpdate = true;
    },
  };
}

export function makeBlobs(geo, mat, max) {
  const im = new T.InstancedMesh(geo, mat, max);
  im.castShadow = im.receiveShadow = true;
  im.frustumCulled = false;
  let n = 0;
  return {
    g: im,
    begin: () => (n = 0),
    put: (p, s = 1, r) => n < max && im.setMatrixAt(n++, M(p, s, r)),
    end() {
      im.count = n;
      im.visible = n > 0;
      im.instanceMatrix.needsUpdate = true;
    },
  };
}

export function makeArrow() {
  const s = new T.Shape([[-1.5, -0.5], [0.1, -0.5], [0.1, -1.15], [1.5, 0], [0.1, 1.15], [0.1, 0.5], [-1.5, 0.5]].map((v) => new T.Vector2(...v)));
  const geo = new T.ExtrudeGeometry(s, { depth: 0.35, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.1, bevelSegments: 3 }).translate(0, 0, -0.17);
  const st = [], pts = [[-1.38, -0.4], [0.2, -0.4], [0.2, -0.85], [1.3, 0], [0.2, 0.85], [0.2, 0.4], [-1.38, 0.4], [-1.38, -0.4]];
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[i + 1], L = Math.hypot(bx - ax, by - ay), k = Math.max(1, Math.round(L / 0.2));
    for (let j = 0; j < k; j++) st.push(tube([[lerp(ax, bx, (j + 0.2) / k), lerp(ay, by, (j + 0.2) / k), 0.29], [lerp(ax, bx, (j + 0.5) / k), lerp(ay, by, (j + 0.5) / k), 0.32], [lerp(ax, bx, (j + 0.8) / k), lerp(ay, by, (j + 0.8) / k), 0.29]], 0.03, 4, 5));
  }
  const g = new T.Group(), body = felt(C.tomato), th = felt(C.milk, { scale: 3 });
  g.add(mesh(geo, body), mesh(merge(st), th));
  return { g, color: (c) => body.color.set(c) };
}

export function makeBelt() {
  const g = new T.Group(), n = 60;
  g.add(mesh(merge([rbox(64, 0.5, 0.35, 0.1, [0, 0.95, 1.95]), rbox(64, 0.5, 0.35, 0.1, [0, 0.95, -1.95])]), plastic(C.milk)));
  g.add(mesh(rbox(64, 0.9, 3.4, 0.2, [0, 0.3, 0]), plastic(C.teal)));
  g.add(mesh(merge([...Array(16)].map((_, i) => cyl(0.28, 0.28, 0.12, [-30 + i * 4, 0.95, 2.18], [PI / 2, 0, 0]))), chrome()));
  const slats = makeBlobs(rbox(0.98, 0.14, 3.6, 0.05), felt(0x24494c, { fuzz: 0.1 }), n);
  g.add(slats.g);
  const press = new T.Group();
  press.add(mesh(rbox(2.8, 0.9, 3.0, 0.3, [0, 0, 0]), felt(C.tomato, { scale: 0.8 })), mesh(cyl(0.42, 0.42, 12, [0, 6.3, 0]), chrome()), mesh(rbox(3.1, 0.3, 3.3, 0.1, [0, 0.55, 0]), plastic(C.milk)));
  g.add(press);
  return {
    g, press,
    roll(x) {
      slats.begin();
      for (let i = 0; i < n; i++) slats.put([((((i * 1.07 + x) % 64.2) + 64.2) % 64.2) - 32.1, 1.12, 0]);
      slats.end();
    },
  };
}

export function makeTown() {
  const g = new T.Group();
  const snow = mesh(new T.PlaneGeometry(260, 200, 90, 70).applyMatrix4(M([0, 0, -40], 1, [-PI / 2, 0, 0])), felt(0xf3f1ea, { scale: 0.6, fuzz: 0.1, mottle: 0.1 }), false);
  const a = snow.geometry.attributes.position;
  for (let i = 0; i < a.count; i++) {
    const x = a.getX(i), z = a.getZ(i);
    if (z < -6.5) a.setY(i, clamp((-6.5 - z) / 14) * (1.8 + 1.5 * sin(x * 0.11) + 1.1 * sin(z * 0.17 + x * 0.05)));
    else a.setY(i, 0.06 * sin(x * 0.7) * cos(z * 0.9));
  }
  snow.geometry.computeVertexNormals();
  g.add(snow);
  const cols = [0xd9503c, 0xe8b23a, 0x2f6d70, 0xe9dcc0, 0x7d9a86], walls = cols.map(() => []), roofs = [], win = [], frames = [], sn = [];
  const house = (x, y, z, w, h, d, r, k, c) => {
    const m = M([x, y, z], 1, [0, r, 0]);
    walls[c].push(rbox(w, h, d, 0.12, [0, h / 2, 0]).applyMatrix4(m));
    const rh = w * 0.42, sh = new T.Shape([[-w / 2 - 0.45, 0], [w / 2 + 0.45, 0], [0, rh]].map((v) => new T.Vector2(...v)));
    roofs.push(new T.ExtrudeGeometry(sh, { depth: d + 0.7, bevelEnabled: false }).applyMatrix4(M([0, h, -d / 2 - 0.35])).applyMatrix4(m));
    for (const s of [-1, 1]) {
      const L = Math.hypot(w / 2 + 0.6, rh);
      sn.push(rbox(L, 0.34, d + 1.0, 0.16, [0, 0, 0]).applyMatrix4(M([s * (w / 4 + 0.16), h + rh / 2 + 0.12, 0], 1, [0, 0, -s * Math.atan2(rh, w / 2 + 0.45)])).applyMatrix4(m));
    }
    for (let i = 0; i < Math.max(1, Math.floor(w / 2.2)); i++) for (let j = 0; j < Math.max(1, Math.floor(h / 2.6)); j++) {
      const wx = (i - (Math.floor(w / 2.2) - 1) / 2) * 1.9, wy = 1.7 + j * 2.3;
      if (rnd(k, i * 3 + j) > 0.25) win.push(quad(0.95, 1.1, [wx, wy, d / 2 + 0.03]).applyMatrix4(m));
      frames.push(rbox(1.15, 0.12, 0.14, 0.04, [wx, wy - 0.6, d / 2 + 0.05]).applyMatrix4(m), rbox(0.08, 1.1, 0.1, 0.03, [wx, wy, d / 2 + 0.05]).applyMatrix4(m), rbox(0.95, 0.08, 0.1, 0.03, [wx, wy, d / 2 + 0.05]).applyMatrix4(m));
    }
  };
  let k = 0;
  for (let i = 0; i < 26; i++) {
    const w = 4 + rnd(i, 1) * 3, h = 3.6 + rnd(i, 2) * 4;
    house(-90 + i * 7.2 + srnd(i, 3), 0.4, -11 - rnd(i, 4) * 3, w, h, 5, srnd(i, 5) * 0.12, k++, Math.floor(rnd(i, 6) * 5));
  }
  for (let i = 0; i < 40; i++) house(-110 + i * 5.6 + srnd(i, 13) * 2, 2.2, -24 - rnd(i, 14) * 34, 4 + rnd(i, 11) * 3, 4 + rnd(i, 12) * 5, 5, srnd(i, 15) * 0.4, k++, Math.floor(rnd(i, 16) * 5));
  walls.forEach((w, i) => g.add(mesh(merge(w), felt(cols[i], { scale: 0.6, fuzz: 0.15 }))));
  g.add(mesh(merge(roofs), felt(0x5a3a30, { scale: 0.6, fuzz: 0.15 })), mesh(merge(sn), felt(0xf6f4ee, { scale: 0.7, fuzz: 0.35 })), mesh(merge(frames), felt(C.milk, { scale: 1, fuzz: 0.1 }), false));
  const winM = glow(0xffc46a, 1.8);
  g.add(new T.Mesh(merge(win), winM));
  const poles = [], lamps = [], trees = [], caps = [];
  for (let i = 0; i < 16; i++) {
    const x = -84 + i * 11;
    poles.push(cyl(0.1, 0.14, 6, [x, 3, -5.6], undefined, 12), tube([[x, 5.9, -5.6], [x, 6.4, -5.3], [x, 6.4, -4.6]], 0.08, 10, 8));
    lamps.push(ball([x, 6.15, -4.5], [0.34, 0.3, 0.34], undefined, 0.6));
    const tx = x + 4.6 + srnd(i, 21) * 1.5, tz = -7.4 - rnd(i, 22);
    for (let j = 0; j < 3; j++) {
      trees.push(cone(1.3 - j * 0.32, 1.7, [tx, 1.4 + j * 1.0, tz], undefined, 14));
      caps.push(cone(0.72 - j * 0.16, 0.7, [tx, 2.02 + j * 1.0, tz], undefined, 12));
    }
  }
  g.add(mesh(merge(poles), plastic(0x1a2c30)), new T.Mesh(merge(lamps), glow(0xffd58a, 2.6)), mesh(merge(trees), felt(0x2f5d47, { scale: 1 })), mesh(merge(caps), felt(0xf6f4ee, { scale: 1 })));
  const sky = new T.Mesh(new T.SphereGeometry(150, 24, 16), new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false,
    uniforms: { a: { value: new T.Color(0x0b2a35) }, b: { value: new T.Color(0x1d4c55) }, c: { value: new T.Color(0x3a6a68) } },
    vertexShader: "varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: "varying vec3 v;uniform vec3 a,b,c;void main(){float y=v.y;gl_FragColor=vec4(y>.18?mix(b,a,smoothstep(.18,.75,y)):mix(c,b,smoothstep(-.02,.18,y)),1.);}",
  }));
  g.add(sky);
  const moonS = new T.Shape();
  moonS.absarc(0, 0, 3, 0.6, TAU - 0.6, false);
  moonS.quadraticCurveTo(-0.6, 0, 3 * cos(0.6), 3 * sin(0.6));
  const moon = new T.Mesh(new T.ExtrudeGeometry(moonS, { depth: 0.5, bevelSize: 0.2, bevelThickness: 0.2 }), felt(C.custard, { scale: 0.5 }));
  moon.material.emissive.set(0xffc93c);
  moon.material.emissiveIntensity = 0.55;
  g.add(moon);
  const starG = [];
  for (let i = 0; i < 60; i++) {
    const r = 0.35 + rnd(i, 31) * 0.35, pts = [...Array(10)].map((_, j) => new T.Vector2(sin((j / 10) * TAU) * (j % 2 ? r * 0.5 : r), cos((j / 10) * TAU) * (j % 2 ? r * 0.5 : r)));
    starG.push(new T.ExtrudeGeometry(new T.Shape(pts), { depth: 0.12, bevelEnabled: false }).applyMatrix4(M([-95 + rnd(i, 32) * 190, 20 + rnd(i, 33) * 34, -62 - rnd(i, 34) * 20], 1, [0, 0, srnd(i, 35)])));
  }
  const stars = new T.Mesh(merge(starG), felt(C.milk, { scale: 1 }));
  stars.material.emissive.set(0xfff1dc);
  stars.material.emissiveIntensity = 0.5;
  g.add(stars);
  const night = [0x071d28, 0x12404b, 0x2c6467], dawn = [0x4f9fa6, 0xf2c489, 0xff9d6c];
  const ca = new T.Color(), cb = new T.Color();
  return {
    g, moon, snow,
    set({ dawn: d = 0, lit = 1, moonAt = [-26, 27, -58], starK = 1 } = {}) {
      ["a", "b", "c"].forEach((n, i) => sky.material.uniforms[n].value.copy(ca.set(night[i])).lerp(cb.set(dawn[i]), d));
      winM.color.set(0xffc46a).multiplyScalar(0.25 + lit * 1.7);
      moon.position.set(...moonAt);
      moon.visible = d < 0.9;
      stars.visible = d < 0.5 && starK > 0;
    },
  };
}

export function makeHomeWindow() {
  const g = new T.Group();
  const wall = new T.Shape([[-30, -8], [30, -8], [30, 24], [-30, 24]].map((v) => new T.Vector2(...v)));
  wall.holes.push(new T.Path([[-3.6, 0], [-3.6, 6], [3.6, 6], [3.6, 0]].map((v) => new T.Vector2(...v))));
  g.add(mesh(new T.ExtrudeGeometry(wall, { depth: 0.7, bevelEnabled: false }).translate(0, 0, -0.7), felt(0xc24a38, { scale: 0.6, fuzz: 0.1 })));
  const br = [];
  for (let j = 0; j < 22; j++) for (let i = 0; i < 20; i++) {
    const x = -19 + i * 2 + (j % 2), y = -7 + j * 1.0;
    if (Math.abs(x) < 5.1 && y > -1.2 && y < 7.2) continue;
    if (rnd(i, j) > 0.5) br.push(rbox(1.75, 0.78, 0.14, 0.06, [x, y, 0.02]));
  }
  g.add(mesh(merge(br), felt(0xd65f48, { scale: 0.8, fuzz: 0.2 })));
  g.add(mesh(merge([rbox(8, 0.5, 1.0, 0.12, [0, -0.2, 0.1]), rbox(7.8, 0.4, 0.5, 0.1, [0, 6.2, 0]), rbox(0.4, 6.4, 0.5, 0.1, [-3.75, 3, 0]), rbox(0.4, 6.4, 0.5, 0.1, [3.75, 3, 0]), rbox(0.2, 6, 0.24, 0.06, [0, 3, -0.2])]), plastic(C.milk)));
  g.add(mesh(rbox(8.2, 0.34, 1.1, 0.17, [0, 0.12, 0.15]), felt(0xf6f4ee, { fuzz: 0.4 })));
  g.add(mesh(quad(20, 14, [0, 3, -7]), felt(0xf0b65a, { scale: 0.5, fuzz: 0 })));
  g.add(mesh(quad(20, 8, [0, 0.02, -4], [-PI / 2, 0, 0]), felt(0x9a5b34, { scale: 0.6 })));
  const cur = [];
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) cur.push(cyl(0.26, 0.34, 6.2, [s * (3.4 - i * 0.36), 3, -0.75], undefined, 14));
  g.add(mesh(merge(cur), felt(0x2f7f7c, { scale: 0.8 })));
  g.add(new T.Mesh(ball([2.0, 5.0, -4.5], [0.9, 0.7, 0.9], undefined, 0.7), glow(0xffe0a0, 2.2)));
  g.add(mesh(rbox(3.4, 3.4, 0.25, 0.08, [-2.2, 4.0, -6.8]), plastic(C.tomato)));
  g.add(mesh(quad(2.8, 2.8, [-2.2, 4.0, -6.65]), felt(C.milk, { fuzz: 0 }), false));
  return { g };
}

export function makeCloud() {
  const l = [];
  for (let i = 0; i < 9; i++) l.push(ball([-2.4 + i * 0.6 + srnd(i, 1) * 0.2, rnd(i, 2) * 0.6 - Math.abs(i - 4) * 0.13, srnd(i, 3) * 0.6], 0.75 + rnd(i, 4) * 0.4 - Math.abs(i - 4) * 0.07, undefined, 0.55));
  return merge(l.map((x) => tint(x, 0xfff6e8)));
}
export { crowdMesh, animalGeo, KINDS, makeRabbit, makePenguin, makeClaw, tmp };
