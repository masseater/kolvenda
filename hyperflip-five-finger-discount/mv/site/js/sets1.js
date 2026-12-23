import { T, Mold, ink, tex, crowd, sky, place } from "./gfx.js";
import { K, F, STRIPE, text, down, burst, rays, disc, fill, line, rr, handShape, cell, sheet, GOODS } from "./paint.js";
import { shapes, goods } from "./store.js";
import { heroArt, heroBody } from "./cast.js";
import { rnd, srnd, TAU, clamp, lerp } from "./core.js";
import { swarm } from "./rig.js";

export const flakes = (kinds, n, seed) => {
  const list = [...Array(n)].map((_, i) => ({ k: kinds[Math.floor(rnd(i, seed) * kinds.length)], i: Math.floor(rnd(i, seed + 1) * 40), at: [0, 0, 0], n: i }));
  const g = goods(list);
  g.userData.move = (f) => g.children.forEach((m) => swarm(m, (j) => f(m.userData.list[j].n)));
  return g;
};
export const bowl = (r) => {
  const g = new T.Group();
  g.add(new Mold().ball(r, "#bfe8ff").mesh({ side: T.BackSide, glow: 1, id: 0.2 }));
  g.add(new Mold().add(new T.TorusGeometry(r * 0.74, r * 0.1, 10, 40), "#fffdf5", [0, -r * 0.7, 0], [Math.PI / 2, 0, 0]).mesh({}));
  const h = new Mold();
  h.add(new T.TorusGeometry(r * 0.86, r * 0.035, 6, 20, 0.9), "#ffffff", [0, 0, 0], [0, 0, 1.9]);
  const m = h.mesh({ glow: 1 });
  m.position.z = r * 0.55;
  g.add(m);
  return g;
};

export function space() {
  const s = new T.Scene();
  const dome = new T.Mesh(new Mold().add(new T.SphereGeometry(150, 32, 20), "#fff").geo(), ink({ side: T.BackSide, glow: 1, fog: 0, map: tex(2048, 1024, (c, w, h) => {
    c.fillStyle = "#101a72";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) disc(c, rnd(i, 1) * w, h * (0.3 + rnd(i, 2) * 0.4), 60 + rnd(i, 3) * 130, 30 + rnd(i, 4) * 40, srnd(i, 5)), fill(c, i % 2 ? "#1a2a9a" : "#0c1258");
    for (let i = 0; i < 900; i++) disc(c, rnd(i, 6) * w, rnd(i, 7) * h, 0.8 + rnd(i, 8) ** 6 * 3), fill(c, i % 9 ? "#fff" : "#ffe08a");
    for (let i = 0; i < 40; i++) burst(c, rnd(i, 9) * w, h * (0.15 + rnd(i, 10) * 0.7), 6 + rnd(i, 11) * 8, 4, 0.25), fill(c, "#fff");
  }) }));
  const pl = new T.Mesh(new Mold().add(new T.SphereGeometry(7, 48, 32), "#fff").geo(), ink({ map: tex(1024, 512, (c, w, h) => {
    c.fillStyle = "#ffcf5a";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 9; i++) (c.fillStyle = i % 2 ? "#ffb938" : "#ffe08a"), c.fillRect(0, h * (0.1 + i * 0.09), w, h * 0.04);
    for (let i = 0; i < 70; i++) disc(c, rnd(i, 1) * w, rnd(i, 2) * h, 4 + rnd(i, 3) * 16, 3 + rnd(i, 3) * 9), fill(c, "#e09a2a");
  }) }));
  pl.position.set(0, -2, -26);
  const ring = new T.Group();
  const list = [...Array(620)].map((_, i) => {
    const a = rnd(i, 1) * TAU, r = 10 + rnd(i, 2) * 6.5;
    return { k: ["box", "can", "cup", "bag", "pet"][i % 5], i: Math.floor(rnd(i, 3) * 40), at: [Math.cos(a) * r, srnd(i, 4) * 0.35, Math.sin(a) * r], rot: [rnd(i, 5) * 6, rnd(i, 6) * 6, 0], s: 2.6 + rnd(i, 7) * 2 };
  });
  ring.add(goods(list));
  const tilt = new T.Group();
  tilt.add(ring);
  tilt.position.copy(pl.position);
  tilt.rotation.set(0.3, 0, -0.3);
  const near = flakes(["box", "can", "cup", "bag", "pet"], 90, 3);
  near.traverse((m) => (m.frustumCulled = false));
  const saddle = new T.CircleGeometry(0.11, 24), q = saddle.attributes.position;
  for (let i = 0; i < q.count; i++) q.setZ(i, (q.getX(i) ** 2 - q.getY(i) ** 2) * 4);
  saddle.computeVertexNormals();
  const chips = crowd(new Mold().add(saddle, "#ffd35a").geo(), ink({ side: T.DoubleSide, inner: "#ffb938" }), [...Array(110)].map(() => ({ at: [0, 0, 0] })));
  s.add(dome, pl, tilt, near, chips);
  return { s, pl, ring, tilt, near, chips, dome };
}

export function bus() {
  const s = new T.Scene(), g = new T.Group(), G = "#00a368", D = "#007a50", L = 8.4, Z = 1.2;
  const b = new Mold();
  const side = (z) => {
    b.box(L, 0.75, 0.08, G, [0, 0.78, z]).box(L, 0.6, 0.08, G, [0, 2.22, z]).box(L, 0.3, 0.08, G, [0, 3.6, z]).box(L, 0.06, 0.1, "#fbf1d6", [0, 1.17, z]).box(L, 0.06, 0.1, "#fbf1d6", [0, 2.52, z]);
    for (let i = 0; i < 8; i++) b.box(0.1, 2.6, 0.09, D, [-L / 2 + 0.05 + i * ((L - 0.1) / 7), 2.4, z]);
  };
  side(Z);
  side(-Z);
  b.box(L, 0.12, 2.4, D, [0, 0.42, 0]).box(L, 0.1, 2.4, "#fbf1d6", [0, 2.18, 0]).box(L, 0.12, 2.48, G, [0, 3.78, 0], [0, 0, 0], 0.03);
  for (const x of [L / 2, -L / 2]) b.box(0.08, 0.75, 2.4, G, [x, 0.78, 0]).box(0.08, 0.6, 2.4, G, [x, 2.22, 0]).box(0.08, 0.3, 2.4, G, [x, 3.6, 0]).box(0.09, 2.6, 0.12, D, [x, 2.4, 1.14]).box(0.09, 2.6, 0.12, D, [x, 2.4, -1.14]);
  for (let i = 0; i < 6; i++) for (const y of [0.5, 2.24]) for (const z of [-0.62, 0.62]) b.box(0.42, 0.16, 0.86, "#1f4bff", [-3.1 + i * 1.18, y + 0.36, z], [0, 0, 0], 0.03).box(0.12, 0.66, 0.86, "#1f4bff", [-3.32 + i * 1.18, y + 0.62, z], [0, 0, 0], 0.04);
  for (const x of [-2, 0, 2]) b.cyl(0.02, 0.02, 1.4, "#ffc800", [x, 2.95, 0.12]);
  for (const x of [-2.7, 2.7]) for (const z of [1.16, -1.16]) b.cyl(0.62, 0.62, 0.2, "#0b1030", [x, 0.52, z], [Math.PI / 2, 0, 0], 28);
  g.add(b.mesh({ gloss: 0.99 }));
  const lit = new Mold().box(L - 0.2, 0.04, 2.2, "#fffbe0", [0, 3.68, 0]).box(L - 0.2, 0.04, 2.2, "#fffbe0", [0, 2.1, 0]).box(0.05, 0.24, 0.34, "#fff7c0", [L / 2 + 0.05, 0.8, 0.85]).box(0.05, 0.24, 0.34, "#fff7c0", [L / 2 + 0.05, 0.8, -0.85]).box(0.05, 0.2, 0.2, "#ff2030", [-L / 2 - 0.05, 0.8, 0.95]);
  g.add(lit.mesh({ glow: 1 }));
  const wheels = [];
  for (const x of [-2.7, 2.7]) {
    const w = new Mold().cyl(0.5, 0.5, 0.22, "#15102b", [0, 0, 0], [Math.PI / 2, 0, 0], 28).cyl(0.26, 0.26, 0.24, "#fbf1d6", [0, 0, 0], [Math.PI / 2, 0, 0], 20);
    for (let i = 0; i < 5; i++) w.cyl(0.04, 0.04, 0.26, "#15102b", [Math.cos((i / 5) * TAU) * 0.16, Math.sin((i / 5) * TAU) * 0.16, 0], [Math.PI / 2, 0, 0], 8);
    const m = w.mesh({});
    m.position.set(x, 0.5, 1.2);
    wheels.push(m);
    g.add(m);
  }
  const bt = tex(1024, 200, () => {}), mk = (w, h) => new T.Mesh(new Mold().add(new T.PlaneGeometry(w, h), "#fff").geo(), ink({ map: bt, glow: 1 }));
  const b1 = mk(2.6, 0.5), b2 = mk(2.05, 0.4);
  b1.position.set(1.6, 2.22, 1.27);
  b2.position.set(L / 2 + 0.06, 2.22, 0);
  b2.rotation.y = Math.PI / 2;
  g.add(b1, b2);
  let was = "";
  const blind = (t, big = 0) => {
    if (t + big === was) return;
    was = t + big;
    bt.redraw((c, w, h) => {
      c.fillStyle = "#0c0a18";
      c.fillRect(0, 0, w, h);
      text(c, t, w / 2, h * 0.53, h * (big ? 0.95 : 0.72), { f: F.dot, c: "#ffb300", w: w * 0.95 });
    });
  };
  blind("N29 左手町ゆき");
  s.add(g);
  const road = new Mold().box(120, 0.1, 9, "#0d2a48", [0, -0.05, 1.5]).box(120, 0.24, 30, "#12395a", [0, 0.02, -18]).box(120, 0.12, 0.3, "#5a86a8", [0, 0.05, -3]);
  s.add(road.mesh({}));
  const roll = new T.Group();
  const dash = new Mold();
  for (let i = -8; i < 9; i++) dash.box(2.4, 0.02, 0.16, "#cfe8ff", [i * 6, 0.01, 3.4]);
  for (let i = 0; i < 30; i++) dash.box(1.2 + rnd(i, 1) * 2.4, 0.012, 0.07, ["#ffb300", "#7fe6ff", "#ff5fa8"][i % 3], [srnd(i, 2) * 48, 0.012, -1 + rnd(i, 3) * 6]);
  roll.add(dash.mesh({ glow: 1 }));
  s.add(roll);
  const lay = [0, 1].map((n) => {
    const q = new T.Group(), hs = [], ws = [];
    for (let i = 0; i < 34; i++) {
      const w = 2.6 + rnd(i, n) * 2, h = (n ? 9 : 5) + rnd(i, n + 2) * (n ? 9 : 5), x = -51 + i * 3.4, z = n ? -24 : -10;
      hs.push({ at: [x, h / 2, z], s: [w, h, 3], c: (n ? ["#1b4a78", "#1f5588"] : ["#123a5c", "#0f3050", "#16456b"])[i % (n ? 2 : 3)] });
      for (let r = 0; r < h / 1.5 - 1; r++) for (let k = 0; k < 3; k++) if (rnd(i * 31 + r * 5 + k, n + 7) > 0.45) ws.push({ at: [x + (k - 1) * w * 0.29, 1.4 + r * 1.5, z + 1.52], s: [w * 0.17, 0.75, 0.04], c: ["#ffd95a", "#ffb347", "#9fe8ff"][Math.floor(rnd(i + r * 3 + k, 9) * 3)] });
    }
    q.add(crowd(new Mold().box(1, 1, 1, "#fff").geo(), ink({}), hs), crowd(new Mold().box(1, 1, 1, "#fff").geo(), ink({ glow: 1 }), ws));
    s.add(q);
    return q;
  });
  const lamps = new T.Group(), lm = new Mold(), lg = new Mold();
  for (let i = -4; i < 5; i++) lm.cyl(0.07, 0.09, 6, "#5a86a8", [i * 11, 3, -3.4]).box(0.1, 0.1, 1.4, "#5a86a8", [i * 11, 6, -2.8]), lg.box(0.3, 0.14, 0.7, "#fff3c0", [i * 11, 5.92, -2.3]);
  lamps.add(lm.mesh({}), lg.mesh({ glow: 1 }));
  s.add(lamps);
  const rain = crowd(new Mold().box(0.014, 0.8, 0.014, "#bfe6ff").geo(), ink({ glow: 1, id: 0.5 }), [...Array(260)].map(() => ({ at: [0, 0, 0] })));
  s.add(rain);
  return {
    s, g, blind,
    drive(e) {
      const x = e * 0.75;
      roll.position.x = -((x % 6) + 0);
      lay[0].position.x = -((x * 0.5) % 34);
      lay[1].position.x = -((x * 0.22) % 34);
      lamps.position.x = -(x % 11);
      wheels.forEach((w) => (w.rotation.z = -x / 0.5));
      g.position.y = 0.03 * Math.abs(Math.sin(e * 0.785));
    },
    wet(e, eye, c = [0, 2, 3], r = 9) {
      swarm(rain, (i) => {
        const t = (rnd(i, 3) + e * 0.11 * (1 + rnd(i, 4) * 0.3)) % 1;
        const x = c[0] + srnd(i, 1) * r + (1 - t) * 1.6, z = c[2] + srnd(i, 2) * r * 0.5;
        return { at: [x, Math.hypot(x - eye.x, z - eye.z) < 2.4 ? -60 : c[1] + r * 0.6 - t * r * 1.2, z], rot: [0, 0, 0.16] };
      });
    },
  };
}

const glass = (c, w, h) => {
  const arch = () => {
    c.beginPath();
    c.moveTo(w * 0.06, h);
    c.lineTo(w * 0.06, h * 0.42);
    c.quadraticCurveTo(w * 0.1, h * 0.14, w / 2, h * 0.02);
    c.quadraticCurveTo(w * 0.9, h * 0.14, w * 0.94, h * 0.42);
    c.lineTo(w * 0.94, h);
    c.closePath();
  };
  c.save();
  arch();
  c.clip();
  const cx = w / 2, cy = h * 0.52;
  for (let r = 7; r > 0; r--)
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * TAU, b = ((i + 1) / 20) * TAU, R = r * w * 0.14;
      c.beginPath();
      c.moveTo(cx, cy);
      c.arc(cx, cy, R, a, b);
      c.closePath();
      fill(c, ["#ff3b1f", "#ff8a00", "#ffc800", "#c4082a", "#ff5a5a", "#7a0a2a", "#ffe27a"][Math.floor(rnd(i + r * 20, 5) * 7)]);
      line(c, "#12030a", 9);
    }
  disc(c, cx, cy - w * 0.03, w * 0.36);
  fill(c, "#fff1b8");
  line(c, "#12030a", 14);
  handShape(c, cx, cy + w * 0.02, w * 0.3, undefined, STRIPE, "#fffdf5", "#12030a");
  for (let i = 0; i < 5; i++) {
    rr(c, w * (0.1 + i * 0.165), h * 0.86, w * 0.14, h * 0.1, 8);
    fill(c, STRIPE[i]);
    line(c, "#12030a", 10);
  }
  c.restore();
  arch();
  line(c, "#ffb347", 30);
};
export function choir() {
  const s = new T.Scene(), R = "#5c0a1c", N = 13, ROW = 5;
  const m = new Mold().box(30, 0.2, 30, "#3a0614", [0, -0.1, 4]).box(3, 0.02, 20, "#e8122b", [0, 0.01, 8]).box(30, 14, 0.4, "#4a0818", [0, 7, -5]);
  for (let r = 0; r < ROW; r++) m.box(11, 0.36, 0.8, r % 2 ? "#7a1026" : "#6a0c20", [0, 0.18 + r * 0.36, -0.6 - r * 0.8]);
  for (const q of [-1, 1]) for (let i = 0; i < 5; i++) {
    const x = q * 6.4, z = -3 + i * 3.4;
    m.cyl(0.42, 0.42, 9, R, [x, 4.5, z], [0, 0, 0], 20).box(1.2, 0.4, 1.2, "#8a1a30", [x, 0.2, z]).box(1.2, 0.4, 1.2, "#8a1a30", [x, 8.8, z]);
  }
  s.add(m.mesh({}));
  const win = new T.Mesh(new Mold().add(new T.PlaneGeometry(5.6, 8.4), "#fff").geo(), ink({ map: tex(1024, 1536, glass), glow: 1, cut: 1 }));
  win.position.set(0, 6.1, -4.7);
  s.add(win);
  const seat = [];
  for (let r = 0; r < ROW; r++) for (let i = 0; i < N; i++) seat.push([(i - (N - 1) / 2) * 0.78 + (r % 2 ? 0.2 : -0.2), 0.36 + r * 0.36, -0.6 - r * 0.8]);
  const blank = seat.map(() => ({ at: [0, 0, 0] }));
  const T0 = 2.35;
  const body = crowd(new Mold().box(0.24, 0.27, 0.13, K.kc, [0, 0, 0], [0, 0, 0], 0.028).box(0.03, 0.05, 0.05, K.kc, [-0.03, 0.15, 0], [0, 0, 0], 0.01, false).box(0.03, 0.05, 0.05, K.kc, [0.095, 0.15, 0], [0, 0, 0], 0.01, false).box(0.155, 0.026, 0.05, K.kc, [0.033, 0.178, 0], [0, 0, 0], 0.012, false).cyl(0.032, 0.032, 0.034, "#fffdf5", [-0.082, 0.15, 0]).geo(), ink({ gloss: 0.98 }), blank);
  const eye = new Mold();
  for (const q of [-1, 1]) eye.ball(0.034, "#fff", [q * 0.042, 0.06, 0.064], [1, 1.12, 0.45]).ball(0.017, K.ink, [q * 0.042 + 0.002, 0.064, 0.077], [1, 1.1, 0.5]);
  const eyes = crowd(eye.geo(), ink({ glow: 0.6 }), blank);
  const mou = crowd(new Mold().ball(0.036, "#3a0010", [0, 0, 0], [1, 1, 0.3]).geo(), ink({ glow: 0.4 }), blank);
  const fl = crowd(new Mold().lathe([[0.001, 0], [0.05, 0.05], [0.055, 0.1], [0.03, 0.18], [0.001, 0.27]], "#ff7a00", undefined, undefined, 14).lathe([[0.001, 0.02], [0.028, 0.05], [0.03, 0.09], [0.001, 0.17]], "#ffe600", [0, 0, 0.034], undefined, 12).geo(), ink({ glow: 1 }), blank);
  s.add(body, eyes, mou, fl);
  const V = new T.Vector3(), Q = new T.Quaternion(), E = new T.Euler();
  return {
    s, win, seat,
    sing(e, open, fire = 1, wave = 0) {
      const st = Math.floor(e * 2) / 2;
      const f = (i, off, sc) => {
        const [x, y, z] = seat[i], sw = Math.sin(st * 0.3927 + (wave ? x * 0.8 : 0)) * 0.14, b = Math.abs(Math.sin(st * 0.3927 + (wave ? x * 0.8 : 0))) * 0.1;
        V.set(...off).multiplyScalar(T0).applyQuaternion(Q.setFromEuler(E.set(0, 0, -sw)));
        return { at: [x + V.x, y + 0.33 + b + V.y, z + V.z], rot: [0, 0, -sw], s: sc };
      };
      swarm(body, (i) => f(i, [0, 0, 0], T0));
      swarm(eyes, (i) => f(i, [0, 0, 0], T0));
      swarm(mou, (i) => f(i, [0, -0.045, 0.066], [T0 * (1 - open * 0.25), T0 * (0.2 + open * 1.25 * (0.75 + 0.25 * rnd(i, 4))), T0]));
      swarm(fl, (i) => f(i, [-0.082, 0.17, 0], [T0 * fire * (0.9 + 0.2 * rnd(i, st)), T0 * fire * (0.75 + 0.5 * rnd(i, st + 0.3)), T0 * fire]));
    },
  };
}
