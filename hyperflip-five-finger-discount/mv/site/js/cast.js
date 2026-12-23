import { T, Mold, ink, tex, place } from "./gfx.js";
import { K, F, STRIPE, text, disc, fill, line, rr, hero, bars } from "./paint.js";
import { TAU, clamp, lerp, rnd } from "./core.js";
const v3 = (a) => new T.Vector3(...a);
const UP = new T.Vector3(0, 1, 0), t1 = new T.Vector3(), t2 = new T.Vector3();
export function span(m, a, b) {
  t1.subVectors(b, a);
  const l = t1.length();
  m.position.addVectors(a, b).multiplyScalar(0.5);
  m.scale.set(1, l, 1);
  m.quaternion.setFromUnitVectors(UP, t1.divideScalar(l || 1));
}
export function bend(a, b, l1, l2, hint) {
  t1.subVectors(b, a);
  let d = t1.length();
  const m = (l1 + l2) * 0.999;
  if (d > m) b = a.clone().addScaledVector(t1, m / d), (d = m), t1.multiplyScalar(m / t1.length());
  d = Math.max(d, 0.001);
  const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  t1.divideScalar(d);
  t2.copy(hint).addScaledVector(t1, -hint.dot(t1)).normalize();
  return [a.clone().addScaledVector(t1, x).addScaledVector(t2, h), b];
}

const FC = new Map();
const SKIN = "#ffd9b8", HAIR = "#23285e", INNER = "#ff5fa8";
function eye(c, x, s, kind) {
  c.save();
  c.translate(x, 300);
  c.scale(s, 1);
  const iris = (h) => {
    const g = c.createLinearGradient(0, -h, 0, h);
    g.addColorStop(0, "#1a1440");
    g.addColorStop(0.55, "#3a2f9a");
    g.addColorStop(1, "#ff6fb5");
    disc(c, 2, 4, 37, h);
    fill(c, g);
    disc(c, 2, 0, 15, h * 0.42);
    fill(c, "#0c0824");
    disc(c, -11, -h * 0.42, 11, 14);
    fill(c, "#fff");
    disc(c, 14, h * 0.45, 6, 7);
    fill(c, "#ffe3f2");
  };
  const lash = (y, w = 15) => {
    c.beginPath();
    c.moveTo(-48, y + 24);
    c.quadraticCurveTo(-34, y - 12, 4, y - 14);
    c.quadraticCurveTo(40, y - 12, 54, y + 18);
    c.lineTo(66, y + 8);
    line(c, K.ink, w);
  };
  if (kind === "open" || kind === "up") {
    disc(c, 2, 2, 47, 62);
    fill(c, "#fff");
    iris(56);
    lash(-52);
    c.beginPath();
    c.arc(0, 38, 34, 0.9, 2.2);
    line(c, "#8a4a5a", 5);
  }
  if (kind === "sleepy") {
    disc(c, 2, 2, 47, 60);
    fill(c, "#fff");
    iris(54);
    c.beginPath();
    c.rect(-70, -90, 150, 92);
    fill(c, SKIN);
    c.beginPath();
    c.moveTo(-50, 6);
    c.lineTo(58, -2);
    line(c, K.ink, 15);
    c.beginPath();
    c.moveTo(-34, -30);
    c.quadraticCurveTo(0, -42, 40, -32);
    line(c, "#d99a86", 6);
    c.beginPath();
    c.moveTo(-34, 76);
    c.quadraticCurveTo(4, 92, 42, 72);
    line(c, "#b58aa8", 9);
  }
  if (kind === "angry") {
    disc(c, 2, 6, 46, 54);
    fill(c, "#fff");
    disc(c, -2, 10, 17, 22);
    fill(c, "#e0103a");
    disc(c, -6, 4, 6, 7);
    fill(c, "#fff");
    c.beginPath();
    c.moveTo(-80, -90);
    c.lineTo(80, -90);
    c.lineTo(80, -56);
    c.lineTo(-60, 6);
    fill(c, SKIN);
    c.beginPath();
    c.moveTo(-54, 6);
    c.lineTo(62, -48);
    line(c, K.ink, 18);
  }
  if (kind === "wide") {
    disc(c, 0, 0, 56, 62);
    fill(c, "#fff");
    line(c, K.ink, 12);
    disc(c, 0, 0, 9, 11);
    fill(c, K.ink);
  }
  if (kind === "smile" || kind === "blink") {
    c.beginPath();
    if (kind === "smile") c.moveTo(-46, 22), c.quadraticCurveTo(2, -56, 50, 22);
    else c.moveTo(-48, 6), c.quadraticCurveTo(2, 42, 54, 2);
    line(c, K.ink, 16);
  }
  c.restore();
}
const MOUTH = {
  x: (c) => (c.beginPath(), c.moveTo(236, 418), c.quadraticCurveTo(256, 426, 276, 416), line(c, K.ink, 8)),
  smile: (c) => (c.beginPath(), c.moveTo(208, 402), c.quadraticCurveTo(256, 452, 304, 402), line(c, K.ink, 9)),
  n: (c) => (c.beginPath(), c.moveTo(222, 416), c.quadraticCurveTo(239, 430, 256, 416), c.quadraticCurveTo(273, 430, 290, 416), line(c, K.ink, 8)),
  grr: (c) => {
    rr(c, 198, 390, 116, 50, 14);
    fill(c, "#fff");
    line(c, K.ink, 9);
    c.beginPath();
    c.moveTo(200, 415);
    c.lineTo(312, 415);
    for (const x of [222, 245, 268, 291]) c.moveTo(x, 392), c.lineTo(x, 438);
    line(c, K.ink, 5);
  },
};
const hole = (c, x, y, w, h, t = 1) => {
  c.save();
  c.beginPath();
  c.moveTo(x - w, y - h * 0.7);
  c.quadraticCurveTo(x, y - h, x + w, y - h * 0.7);
  c.quadraticCurveTo(x + w * 0.9, y + h, x, y + h);
  c.quadraticCurveTo(x - w * 0.9, y + h, x - w, y - h * 0.7);
  c.closePath();
  fill(c, "#8a1030");
  c.clip();
  if (t) {
    c.fillStyle = "#fff";
    c.fillRect(x - w, y - h * 1.1, w * 2, h * 0.5);
  }
  disc(c, x, y + h * 0.95, w * 0.72, h * 0.62);
  fill(c, "#ff7a94");
  c.restore();
  c.beginPath();
  c.moveTo(x - w, y - h * 0.7);
  c.quadraticCurveTo(x, y - h, x + w, y - h * 0.7);
  c.quadraticCurveTo(x + w * 0.9, y + h, x, y + h);
  c.quadraticCurveTo(x - w * 0.9, y + h, x - w, y - h * 0.7);
  c.closePath();
  line(c, K.ink, 9);
};
Object.assign(MOUTH, {
  a: (c) => hole(c, 256, 418, 50, 42),
  e: (c) => hole(c, 256, 414, 48, 27),
  i: (c) => {
    rr(c, 206, 400, 100, 28, 14);
    fill(c, "#fff");
    line(c, K.ink, 9);
  },
  o: (c) => hole(c, 256, 418, 28, 32, 0),
  u: (c) => hole(c, 256, 416, 16, 17, 0),
  scream: (c) => hole(c, 256, 420, 84, 74),
});
export function face(eyes, mouth, brow = 0, extra = "") {
  const key = [eyes, mouth, brow, extra].join();
  if (!FC.has(key))
    FC.set(key, tex(512, 512, (c) => {
      c.clearRect(0, 0, 512, 512);
      for (const x of [104, 408]) {
        disc(c, x, 382, 40, 22);
        fill(c, "#ff9a94aa");
      }
      eye(c, 160, -1, eyes);
      eye(c, 352, 1, eyes);
      const by = eyes === "sleepy" ? 226 : 206;
      for (const s of [-1, 1]) {
        c.beginPath();
        c.moveTo(256 + s * 58, by + brow * 34);
        c.quadraticCurveTo(256 + s * 96, by - 16 - brow * 4, 256 + s * 140, by + 6 - brow * 26);
        line(c, HAIR, 12);
      }
      (MOUTH[mouth] || MOUTH.x)(c);
      if (extra.includes("s"))
        for (const [x, y, k] of [[430, 214, 1], [78, 250, 0.7]]) {
          c.beginPath();
          c.moveTo(x, y - 34 * k);
          c.quadraticCurveTo(x + 24 * k, y + 8 * k, x, y + 18 * k);
          c.quadraticCurveTo(x - 24 * k, y + 8 * k, x, y - 34 * k);
          fill(c, "#8fe0ff");
          line(c, K.ink, 6);
        }
      if (extra.includes("v")) {
        c.beginPath();
        for (const [a, b, d, e] of [[404, 130, 420, 158], [420, 158, 448, 150], [414, 184, 430, 176], [430, 176, 446, 196]]) c.moveTo(a, b), c.lineTo(d, e);
        line(c, "#e0103a", 11);
      }
    }));
  return FC.get(key);
}

function hairShell(R) {
  const N = 240, V = 16, pos = [], idx = [], uv = [];
  const tri = (x) => Math.abs(((x % 1) + 1) % 1 - 0.5) * 2;
  const edge = (a) => {
    const t = Math.abs(a);
    const z = tri(a / 0.36 + 0.5);
    if (t < 0.86) return lerp(0.1, -0.035, z ** 0.8) * (R / 0.33) + t * 0.03;
    if (t < 1.36) return lerp(0.02, -0.3, Math.sin(((t - 0.86) / 0.5) * Math.PI * 0.62) ** 0.7);
    return -0.2 - 0.06 * tri(a / 0.42);
  };
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * TAU - Math.PI, y1 = edge(a), am = y1 > 0 ? Math.acos(y1 / R) : Math.PI / 2 - y1 / R;
    for (let j = 0; j <= V; j++) {
      const t = (j / V) * am, z = tri(a / 0.36 + 0.5), ridge = 1 + 0.035 * z * Math.min(1, t);
      let r, y;
      if (t < Math.PI / 2) (r = R * Math.sin(t)), (y = R * Math.cos(t));
      else (y = -(t - Math.PI / 2) * R), (r = R * (1 + 0.1 * Math.sin(Math.min(1, -y / 0.28) * 2.6)));
      pos.push(Math.sin(a) * r * ridge * 1.02, y * 1.02 + 0.012, Math.cos(a) * r * ridge * 0.99);
      uv.push(0, 0);
      if (i < N && j < V) {
        const k = i * (V + 1) + j;
        idx.push(k, k + 1, k + V + 1, k + 1, k + V + 2, k + V + 1);
      }
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export function makeClerk() {
  const root = new T.Group(), hip = new T.Group(), tor = new T.Group(), head = new T.Group();
  root.add(hip);
  hip.add(tor);
  tor.add(head);
  const hg = new T.SphereGeometry(0.3, 48, 36), hp = hg.attributes.position, hu = hg.attributes.uv;
  for (let i = 0; i < hp.count; i++) {
    let x = hp.getX(i), y = hp.getY(i), z = hp.getZ(i);
    const k = y < 0 ? 1 - 0.2 * (y / 0.3) ** 2 : 1;
    x *= 1.03 * k;
    z *= 0.95 * k;
    y *= 0.95;
    hp.setXYZ(i, x, y, z);
    if (z > 0) hu.setXY(i, x / 0.6 + 0.5, y / 0.6 + 0.5);
    else hu.setXY(i, 0.01, 0.99);
  }
  hg.computeVertexNormals();
  const skin = ink({ map: face("sleepy", "x"), wrap: 0.32 });
  const hm = new T.Mesh(new Mold().add(hg, SKIN).geo(), skin);
  const hair = new Mold().add(hairShell(0.335), HAIR).mesh({ side: T.DoubleSide, inner: INNER, gloss: 0.978 });
  const clip = new Mold();
  STRIPE.forEach((c, i) => clip.box(0.018, 0.075, 0.02, c, [0.2 + i * 0.019, 0.135 - i * 0.012, 0.275 - i * 0.014], [-0.4, 0.65, -0.3], 0.004, i === 0));
  const aho = new Mold().add(new T.TubeGeometry(new T.CatmullRomCurve3([[0, 0.3, 0], [0.02, 0.42, 0.02], [0.11, 0.46, 0.05], [0.16, 0.41, 0.07]].map(v3)), 14, 0.013, 6), HAIR).mesh({});
  head.add(hm, hair, clip.mesh({}), aho);
  head.position.y = 0.66;

  const body = new Mold(), W = "#fffdf5";
  const ring = (y0, y1, r0, r1, c, own = false) => body.lathe([[r0, y0], [r1, y1]], c, [0, 0, 0], [0, 0, 0], 32, own);
  body.lathe([[0.001, -0.02], [0.17, -0.02], [0.185, 0.0], [0.182, 0.13]], W, [0, 0, 0], [0, 0, 0], 32, true);
  STRIPE.forEach((c, i) => ring(0.13 + i * 0.022, 0.152 + i * 0.022, 0.182 - i * 0.003, 0.179 - i * 0.003, c));
  body.lathe([[0.167, 0.24], [0.158, 0.31], [0.135, 0.36], [0.08, 0.39], [0.001, 0.395]], W, [0, 0, 0], [0, 0, 0], 32, false);
  body.lathe([[0.1, 0.355], [0.105, 0.4], [0.07, 0.405]], K.ks, [0, 0, 0], [0, 0, 0], 32, true);
  body.box(0.012, 0.36, 0.01, K.ink, [0, 0.17, 0.182], [-0.09, 0, 0], 0, true);
  const bm = body.mesh({ wrap: 0.12 });
  bm.scale.z = 0.84;
  const tag = new T.Mesh(new Mold().add(new T.PlaneGeometry(0.105, 0.066), "#fff").geo(), ink({ glow: 0.7, map: tex(256, 160, (c) => {
    c.fillStyle = "#fff";
    c.fillRect(0, 0, 256, 160);
    c.fillStyle = "#ffd400";
    c.fillRect(0, 0, 256, 58);
    text(c, "研修中", 128, 31, 48, { f: F.mur });
    text(c, "メイ", 128, 112, 78, { f: F.mur });
  }) }));
  tag.position.set(0.09, 0.285, 0.145);
  tag.rotation.set(-0.2, 0.42, 0);
  tor.add(bm, tag);

  const seg = (r0, r1, c, o = {}) => new Mold().cyl(r1, r0, 1, c).mesh({ wrap: 0.1, ...o });
  const ball = (r, c, id) => new Mold().ball(r, c).mesh({ wrap: 0.1, id });
  const PANT = "#2a2f63", SHOE = "#ffd400";
  const arm = () => {
    const id = rnd(root.children.length + 3), o = { up: seg(0.058, 0.052, W, { id }), lo: seg(0.042, 0.036, SKIN, { id: id + 0.3 }), j: ball(0.054, W, id), s: ball(0.062, W, id), cuff: new Mold().cyl(0.056, 0.058, 0.05, K.ks).mesh({ wrap: 0.1 }), hand: miniHand() };
    root.add(...Object.values(o));
    return o;
  };
  const leg = () => {
    const id = rnd(root.children.length + 5), o = { up: seg(0.085, 0.07, PANT, { id }), lo: seg(0.07, 0.06, PANT, { id }), j: ball(0.071, PANT, id), foot: new Mold().ball(0.075, SHOE, [0, 0.02, 0.035], [0.95, 0.72, 1.55]).box(0.13, 0.03, 0.225, "#fff", [0, -0.028, 0.037], [0, 0, 0], 0.012).mesh({ gloss: 0.985 }) };
    root.add(...Object.values(o));
    return o;
  };
  const aL = arm(), aR = arm(), lL = leg(), lR = leg();
  const hold = new T.Group();
  root.add(hold);
  const api = {
    root, head, tor, hold, skin,
    pose(o = {}) {
      const { y = 0.5, x = 0, z = 0, lean = 0, twist = 0, side = 0, yaw = 0, pitch = 0, roll = 0, eyes = "open", mouth = "x", brow = 0, extra = "", squash = 1, big = 1 } = o;
      hip.position.set(x, y, z);
      tor.rotation.set(lean, twist, side, "YXZ");
      tor.scale.set(1 / Math.sqrt(squash), squash, 1 / Math.sqrt(squash));
      head.rotation.set(pitch, yaw, roll, "YXZ");
      head.scale.setScalar(big);
      skin.uniforms.map.value = face(eyes, mouth, brow, extra);
      root.updateMatrixWorld(true);
      const inv = root.matrixWorld.clone().invert();
      for (const [a, s, t] of [[aL, 1, o.armL || [0.1, -0.36, 0.04]], [aR, -1, o.armR || [-0.1, -0.36, 0.04]]]) {
        const sh = v3([s * 0.155, 0.325, 0]).applyMatrix4(tor.matrixWorld).applyMatrix4(inv);
        const to = sh.clone().add(v3(t));
        const h = v3(s > 0 ? o.hintL || [0.5, -0.6, -0.8] : o.hintR || [-0.5, -0.6, -0.8]);
        const [el, wr] = bend(sh, to, 0.19, 0.21, h);
        span(a.up, sh, el);
        span(a.lo, el, wr);
        a.j.position.copy(el);
        a.s.position.copy(sh);
        a.cuff.position.copy(el).lerp(wr, 0.12);
        a.cuff.quaternion.copy(a.lo.quaternion);
        a.hand.position.copy(wr);
        a.hand.quaternion.copy(a.lo.quaternion);
        a.hand.rotateY((s > 0 ? o.palmL : o.palmR) ?? (s > 0 ? 0 : Math.PI));
        a.hand.scale.set(s, 1, 1);
      }
      for (const [l, s, t, pt] of [[lL, 1, o.footL || [0.09, 0.05, 0], o.pitchL || 0], [lR, -1, o.footR || [-0.09, 0.05, 0], o.pitchR || 0]]) {
        const hj = new T.Vector3(x + s * 0.082, y - 0.01, z);
        const [kn, an] = bend(hj, v3([t[0], t[1] + 0.06, t[2]]), 0.215, 0.225, v3([s * 0.12, 0, 1]));
        span(l.up, hj, kn);
        span(l.lo, kn, an);
        l.j.position.copy(kn);
        l.foot.position.copy(an).add(t1.set(0, -0.045, 0));
        l.foot.rotation.set(pt, s * 0.12, 0);
      }
    },
  };
  api.pose();
  return api;
}
function miniHand() {
  const m = new Mold();
  m.ball(0.043, SKIN, [0, 0.045, 0], [1, 1.1, 0.62], true);
  for (const [x, a, l] of [[-0.028, 0.18, 0.05], [-0.009, 0.05, 0.06], [0.011, -0.06, 0.057], [0.03, -0.2, 0.045]]) m.caps(0.0115, l, SKIN, [x - Math.sin(a) * 0.035, 0.1, 0], [0, 0, a], false);
  m.caps(0.0125, 0.04, SKIN, [-0.05, 0.055, 0.008], [0.2, 0, 0.75], false);
  return m.mesh({ wrap: 0.25 });
}

export function makeHand() {
  const root = new T.Group(), palm = new T.Group();
  root.add(palm);
  const W = "#fffdf5";
  const p0 = new T.Shape();
  p0.moveTo(-0.2, -0.2);
  p0.quadraticCurveTo(0, -0.27, 0.2, -0.2);
  p0.bezierCurveTo(0.27, -0.12, 0.24, 0.08, 0.15, 0.25);
  p0.lineTo(-0.13, 0.25);
  p0.bezierCurveTo(-0.2, 0.1, -0.24, -0.05, -0.2, -0.2);
  const m = new Mold().slab(p0, 0.06, W, [0, 0, 0], [0, 0, 0], 0.05, true).ball(0.11, W, [0.16, -0.02, 0.05], [1, 1.5, 0.8], false);
  m.cyl(0.115, 0.13, 0.12, W, [0.01, 0.29, 0], [0, 0, 0], 28, false).cyl(0.2, 0.17, 0.13, K.ink, [0.01, 0.38, 0], [0, 0, 0], 28, true).cyl(0.205, 0.205, 0.03, "#ffd400", [0.01, 0.45, 0], [0, 0, 0], 28, true);
  const body = m.mesh({ wrap: 0.1, gloss: 0.985 });
  palm.add(body);
  const L = [[0.2, 0.17], [0.27, 0.24], [0.29, 0.25], [0.27, 0.24], [0.22, 0.19]];
  const base = [[0.2, 0.06, 0.04], [0.172, -0.2, 0], [0.06, -0.235, 0], [-0.055, -0.235, 0], [-0.165, -0.205, 0]];
  const fing = L.map(([a, b], i) => {
    const id = i * 0.17 + 0.09, r = i === 0 ? 0.07 : i === 4 ? 0.056 : 0.064, c = STRIPE[i];
    const o = { a: new Mold().cyl(r * 0.96, r, 1, c, undefined, undefined, 18).mesh({ id }), b: new Mold().cyl(r * 0.88, r * 0.95, 1, c, undefined, undefined, 18).mesh({ id }), j: new Mold().ball(r * 0.97, c).mesh({ id }), k: new Mold().ball(r * 1.03, c).mesh({ id }), t: new Mold().ball(r * 0.92, c).mesh({ id }) };
    palm.add(...Object.values(o));
    return { ...o, l: [a, b], base: v3(base[i]) };
  });
  const eyes = googly(0.075, 0.1);
  eyes.g.position.set(0, 0.06, 0.1);
  palm.add(eyes.g);
  const api = {
    root, palm, eyes, fing,
    pose(f, o = {}) {
      palm.position.set(o.x || 0, o.y ?? 0.7, o.z || 0);
      palm.rotation.set(o.pitch || 0, o.yaw || 0, o.roll || 0, "YXZ");
      fing.forEach((g, i) => {
        const [sx, sw, cu] = f[i];
        const d1 = v3([Math.sin(sx), -Math.cos(sx) * Math.cos(sw), Math.cos(sx) * Math.sin(sw)]);
        const d2 = v3([Math.sin(sx) * Math.cos(cu), -Math.cos(sx) * Math.cos(sw + cu), Math.cos(sx) * Math.sin(sw + cu)]);
        const k = g.base.clone().addScaledVector(d1, g.l[0]), e = k.clone().addScaledVector(d2, g.l[1]);
        span(g.a, g.base, k);
        span(g.b, k, e);
        g.k.position.copy(g.base);
        g.j.position.copy(k);
        g.t.position.copy(e);
      });
      eyes.look(o.lx || 0, o.ly || 0);
      eyes.g.visible = o.eyes !== false;
    },
    run(ph, o = {}) {
      const s = Math.sin(ph * TAU), c = Math.cos(ph * TAU);
      const leg = (q) => [0, Math.sin(q) * 0.85 + 0.1, -0.35 - Math.max(0, Math.cos(q)) * 1.0];
      const a = leg(ph * TAU), b = leg(ph * TAU + Math.PI);
      api.pose([[1.25 + s * 0.2, 0.3, 0.5], [0.12, a[1], a[2]], [-0.02, b[1], b[2]], [-0.75, 0.6 + c * 0.3, 0.9], [-1.15 - s * 0.2, 0.3, 0.5]], { y: 0.74 + Math.abs(c) * 0.1, pitch: 0.22, roll: s * 0.09, ...o });
    },
    stand(o = {}) {
      const b = o.bob || 0;
      api.pose([[1.05, 0.2, 0.3], [0.16, 0.12 + b, -0.24 - b * 2], [-0.12, 0.12 + b, -0.24 - b * 2], [-0.7, 0.5, 0.6], [-1.05, 0.2, 0.3]], { y: 0.765 - b * 0.14, ...o });
    },
  };
  api.stand();
  return api;
}

export function googly(r, gap) {
  const g = new T.Group(), pu = [];
  for (const s of [-1, 1]) {
    const w = new Mold().ball(r, "#fff", [s * gap, 0, 0], [1, 1.12, 0.45]).mesh({ glow: 0.6 });
    const p = new Mold().ball(r * 0.52, K.ink, [0, 0, 0], [1, 1.1, 0.5]).mesh({ gloss: 0.96 });
    p.userData.x = s * gap;
    g.add(w, p);
    pu.push(p);
  }
  return {
    g,
    look(x, y) {
      for (const p of pu) p.position.set(p.userData.x + x * r * 0.42, y * r * 0.46, r * 0.36);
    },
  };
}

const pillow = (w, h, d) => {
  const N = 26, pos = [], uv = [], idx = [];
  for (const s of [1, -1]) {
    const o = pos.length / 3;
    for (let j = 0; j <= N; j++)
      for (let i = 0; i <= N; i++) {
        const x = (i / N) * 2 - 1, y = (j / N) * 2 - 1, c = Math.abs(y) > 0.9 ? 0 : (1 - (Math.abs(y) / 0.9) ** 2.4) ** 0.6 * (1 - Math.abs(x) ** 3) ** 0.55;
        const cr = 1 - 0.05 * (1 - Math.abs(y) ** 4) - 0.02 * Math.sin(y * 9) * (1 - Math.abs(y));
        pos.push((x * w * cr) / 2, (y * h) / 2, (s * c * d) / 2 + s * 0.001);
        uv.push(s > 0 ? i / N : 1 - i / N, j / N);
        if (i < N && j < N) {
          const k = o + j * (N + 1) + i;
          s > 0 ? idx.push(k, k + 1, k + N + 1, k + 1, k + N + 2, k + N + 1) : idx.push(k, k + N + 1, k + 1, k + 1, k + N + 1, k + N + 2);
        }
      }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
};
export { pillow };
const art = [];
export const heroArt = (k) => (art[k] ||= tex(k === 3 ? 1024 : 768, k === 3 ? 512 : 1024, (c, w, h) => hero(c, k, w, h)));
const quad = (w, h, at, map, rot, cut) => {
  const m = new T.Mesh(new Mold().add(new T.PlaneGeometry(w, h), "#fff").geo(), ink({ map, back: 1, cut }));
  m.position.set(...at);
  if (rot) m.rotation.set(...rot);
  return m;
};
export function heroBody(k) {
  const g = new T.Group(), a = heroArt(k);
  if (k === 0) {
    g.add(new Mold().box(0.21, 0.28, 0.12, "#16121c", [0, 0, 0], [0, 0, 0], 0.012).cyl(0.03, 0.03, 0.035, K.zf, [0.062, 0.155, 0]).box(0.09, 0.016, 0.022, "#dfe3ea", [-0.035, 0.18, 0], [0, 0, 0], 0.005).box(0.014, 0.04, 0.02, "#dfe3ea", [-0.075, 0.16, 0], [0, 0, 0], 0, false).box(0.014, 0.04, 0.02, "#dfe3ea", [0.005, 0.16, 0], [0, 0, 0], 0, false).mesh({ gloss: 0.97 }));
    g.add(quad(0.196, 0.266, [0, 0, 0.0608], a), quad(0.196, 0.266, [0, 0, -0.0608], a, [0, Math.PI, 0]));
  }
  if (k === 1) g.add(new T.Mesh(new Mold().add(pillow(0.25, 0.33, 0.12), "#fff").geo(), ink({ map: a, gloss: 0.975 })));
  if (k === 2) {
    g.add(new Mold().box(0.15, 0.22, 0.15, "#fbf1d6", [0, -0.03, 0]).slab([[-0.075, 0], [0.075, 0], [0.003, 0.075], [-0.003, 0.075]], 0.15, K.uk, [0, 0.08, 0], [0, Math.PI / 2, 0]).box(0.15, 0.03, 0.008, "#fbf1d6", [0, 0.166, 0]).mesh({}));
    g.add(quad(0.15, 0.22, [0, -0.03, 0.0758], a), quad(0.15, 0.22, [0, -0.03, -0.0758], a, [0, Math.PI, 0]), quad(0.15, 0.22, [0.0758, -0.03, 0], a, [0, Math.PI / 2, 0]), quad(0.15, 0.22, [-0.0758, -0.03, 0], a, [0, -Math.PI / 2, 0]));
  }
  if (k === 3) {
    g.add(new Mold().lathe([[0.001, -0.15], [0.058, -0.15], [0.066, -0.135], [0.066, 0.06], [0.055, 0.095], [0.028, 0.125], [0.026, 0.14]], "#ffd95a").cyl(0.031, 0.031, 0.034, K.zf, [0, 0.155, 0]).mesh({ gloss: 0.965 }));
    const l = new T.Mesh(new Mold().add(new T.CylinderGeometry(0.0675, 0.0675, 0.17, 40, 1, true, Math.PI / 4), "#fff").geo(), ink({ map: a, gloss: 0.985 }));
    l.position.y = -0.045;
    g.add(l);
  }
  if (k === 4) {
    g.add(new Mold().box(0.24, 0.27, 0.13, K.kc, [0, -0.02, 0], [0, 0, 0], 0.028).box(0.03, 0.05, 0.05, K.kc, [-0.03, 0.13, 0], [0, 0, 0], 0.01, false).box(0.03, 0.05, 0.05, K.kc, [0.095, 0.13, 0], [0, 0, 0], 0.01, false).box(0.155, 0.026, 0.05, K.kc, [0.033, 0.158, 0], [0, 0, 0], 0.012, false).cyl(0.032, 0.032, 0.034, "#fffdf5", [-0.082, 0.13, 0]).cyl(0.018, 0.018, 0.02, "#fffdf5", [0.07, 0.12, 0.045]).mesh({ gloss: 0.975, wrap: 0.05 }));
    g.add(quad(0.19, 0.22, [0, -0.02, 0.0658], a, null, 1), quad(0.19, 0.22, [0, -0.02, -0.0658], a, [0, Math.PI, 0], 1));
  }
  return g;
}
export const HH = [0.14, 0.165, 0.14, 0.15, 0.155], HD = [0.062, 0.062, 0.078, 0.069, 0.067];
export function makeHero(k) {
  const root = new T.Group(), tilt = new T.Group(), body = heroBody(k), limbs = new T.Group(), id = 0.4 + k * 0.11;
  tilt.add(body);
  root.add(tilt, limbs);
  const eyes = googly(0.03, 0.036);
  eyes.g.position.set(0, HH[k] * [0.3, 0.42, 0.34, 0.2, 0.62][k], HD[k]);
  const gob = new Mold().ball(0.022, "#5a0a1e", [0, 0, 0], [1.25, 1, 0.3]).mesh({ glow: 0.5 });
  tilt.add(eyes.g, gob);
  const leg = [-1, 1].map(() => {
    const s = new Mold().cyl(0.009, 0.009, 1, K.ink, undefined, undefined, 10).mesh({ id }), f = new Mold().ball(0.026, "#fffdf5", [0, 0, 0.01], [1, 0.72, 1.45]).mesh({});
    limbs.add(s, f);
    return [s, f];
  });
  const arm = [-1, 1].map(() => {
    const s = new Mold().cyl(0.008, 0.008, 1, K.ink, undefined, undefined, 10).mesh({ id }), f = new Mold().ball(0.022, "#fffdf5").mesh({});
    limbs.add(s, f);
    return [s, f];
  });
  const api = {
    root, tilt, body, eyes, k,
    pose(o = {}) {
      const { legs = 1, ph = 0, amp = 0, hop = 0, rz = 0, rx = 0, ry = 0, sq = 1, arms = 0.2, lx = 0, ly = 0, eye = true, mo = 0 } = o;
      const H = legs ? 0.07 : 0, y = HH[k] * sq + H + hop;
      tilt.position.set(0, y, 0);
      tilt.rotation.set(rx, ry, rz);
      tilt.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq));
      eyes.g.visible = eye;
      gob.visible = mo > 0.02;
      gob.position.set(0, eyes.g.position.y - 0.055 - mo * 0.012, HD[k] + 0.004);
      gob.scale.set(1.1 - mo * 0.3, 0.25 + mo * 1.2, 1);
      eyes.look(lx, ly);
      limbs.visible = !!legs;
      if (!legs) return;
      [-1, 1].forEach((s, i) => {
        const q = ph * TAU + (i ? Math.PI : 0), z = Math.sin(q) * amp * 0.09, l = Math.max(0, Math.cos(q)) * amp * 0.05;
        const a = new T.Vector3(s * 0.045 + Math.sin(rz) * 0.05, hop + H + 0.02, 0), b = new T.Vector3(s * 0.05, 0.02 + l + hop * 0.6, z);
        span(leg[i][0], a, b);
        leg[i][1].position.copy(b);
        const W = [0.1, 0.115, 0.075, 0.062, 0.115][k], sh = new T.Vector3(s * W, 0, 0).applyEuler(tilt.rotation).add(tilt.position), e = sh.clone().add(new T.Vector3(s * 0.075, arms * 0.13 + Math.sin(q) * amp * 0.03, 0.02));
        span(arm[i][0], sh, e);
        arm[i][1].position.copy(e);
      });
    },
  };
  api.pose();
  return api;
}
