import { T, Mold, ink, tex, crowd, place } from "./gfx.js";
import { K, F, STRIPE, text, down, burst, rays, disc, fill, line, rr, handShape, HERO } from "./paint.js";
import { goods, stock, sign } from "./store.js";
import { rnd, srnd, TAU, clamp, lerp, out, back, last, D } from "./core.js";
import { swarm } from "./rig.js";

export const ORDER = [1, 5, 3, 6, 2, 4];
export function engineRoom() {
  const s = new T.Scene(), U = 2.4, N = 15, W = 1.75, g = new T.Group();
  const m = new Mold(), gl = new Mold(), list = [];
  for (let j = 0; j < N; j++) {
    const z = 3 - j * U;
    for (const q of [-1, 1]) {
      m.box(0.9, 3.2, 0.18, "#15102b", [q * (W + 0.45), 1.6, z + U / 2]).box(0.9, 0.45, U, "#15102b", [q * (W + 0.45), 2.95, z]).box(0.9, 0.3, U, "#15102b", [q * (W + 0.45), 0.15, z]).box(0.04, 0.1, U, "#ff5a00", [q * (W - 0.02), 2.78, z]);
      gl.box(0.05, 2.5, U, "#ff8a1f", [q * (W + 0.86), 1.5, z]);
      for (let t = 0; t < 4; t++) {
        m.box(0.6, 0.03, U - 0.2, "#fff1d6", [q * (W + 0.5), 0.34 + t * 0.6, z]);
        list.push(...stock([q * (W + 0.3), 0, z], [0, 1], 0, U - 0.25, 0.36 + t * 0.6, j * 10 + t + (q > 0 ? 500 : 0), ["pet", "can", "box", "cup"], (-q * Math.PI) / 2).map((x) => ({ ...x, s: 1.7 })));
      }
    }
    for (let i = 0; i < 4; i++) m.slab([[-W, 0], [0, 0.5], [W, 0], [W, 0.3], [0, 0.8], [-W, 0.3]], 0.02, i % 2 ? "#ff5a00" : "#15102b", [0, 0.0, z + U / 2 - i * 0.6 + 0.3], [-Math.PI / 2, 0, 0], 0, i === 0);
    gl.box(1.4, 0.05, 0.3, "#ffffff", [0, 3.3, z]);
  }
  m.box(20, 0.1, N * U + 4, "#ffd9b0", [0, 3.4, -N * U * 0.4]);
  g.add(m.mesh({}), gl.mesh({ glow: 1 }), goods(list));
  const base = new Mold().box(3.6, 0.1, N * U + 6, "#ff5a00", [0, -0.08, -N * U * 0.4]).mesh({});
  s.add(base);
  const at = tex(1024, 512, (c) => {
    for (let i = 0; i < 6; i++) {
      c.save();
      c.translate((i % 4) * 256, Math.floor(i / 4) * 256);
      c.fillStyle = "#fffdf5";
      c.fillRect(0, 0, 256, 256);
      c.fillStyle = "#ff5a00";
      c.fillRect(0, 0, 256, 34);
      c.fillRect(0, 222, 256, 34);
      text(c, String(i + 1), 128, 136, 170, { c: "#15102b", sx: 1.25 });
      c.restore();
    }
  });
  const dg = new Mold().box(1.0, 2.36, 0.07, "#fff", [0.5, 0, 0]).geo(), dl = [];
  for (let j = 0; j < N; j++) for (const q of [-1, 1]) for (const h of [0, 1]) {
    const n = ((j * 2 + (q > 0 ? 1 : 0)) % 6) + 1;
    dl.push({ at: [0, 0, 0], tile: [((n - 1) % 4) / 4 + 0.002, 1 - (Math.floor((n - 1) / 4) + 1) / 2 + 0.004, 0.246, 0.492], n, j, q, h });
  }
  const doors = crowd(dg, ink({ map: at, tile: 1 }), dl);
  g.add(doors);
  s.add(g);
  return {
    s, g, U,
    run(e, per = 2, speed = 0.55) {
      g.position.z = (e * speed) % (U * 3);
      const n = Math.floor(e / per), f = e / per - n;
      swarm(doors, (i) => {
        const d = dl[i];
        let o = 0;
        for (let b = 0; b < 3; b++) if (ORDER[(((n - b) % 6) + 6) % 6] === d.n) o = Math.max(o, b ? Math.max(0, 1 - (b + f - 1) * 0.75) : out(f * 4));
        const a = o * 1.9, z = 3 - d.j * U + (d.h ? U / 2 - 0.1 : -U / 2 + 0.1);
        return { at: [d.q * (W + 0.0), 1.55, z], rot: [0, (d.h ? Math.PI / 2 : -Math.PI / 2) + (d.h ? -1 : 1) * d.q * -a, 0], s: [1.08, 1, 1] };
      });
    },
  };
}

export function mouthRoom() {
  const s = new T.Scene(), m = new Mold();
  s.add(new T.Mesh(new Mold().add(new T.SphereGeometry(6, 40, 28), "#fff").geo(), ink({ side: T.BackSide, tint: "#a3123a", wrap: 0.4 })));
  for (const v of [1, -1]) for (let i = 0; i < 11; i++) {
    const a = ((i - 5) / 11) * 2.5, r = 3.4;
    m.box(0.78, v > 0 ? 1.1 : 0.9, 0.36, "#fffdf5", [Math.sin(a) * r, v * (1.95 - Math.abs(a) * 0.5), -Math.cos(a) * r * 0.75], [0, -a, 0], 0.16);
  }
  for (const v of [1, -1]) m.add(new T.TorusGeometry(3.4, 0.5, 14, 48, Math.PI), "#d8285a", [0, v * 2.6, 0], [Math.PI / 2, 0, Math.PI], [1, 0.75, 1]);
  s.add(m.mesh({ gloss: 0.985 }));
  const tongue = new Mold().ball(2.1, "#ff7a9c", [0, 0, 0], [1, 0.38, 1.5]).mesh({ gloss: 0.985 });
  tongue.position.set(0, -1.9, 0.9);
  const hole = new T.Mesh(new Mold().add(new T.CircleGeometry(4, 40), "#fff").geo(), ink({ glow: 1, tint: "#ff8a1f" }));
  hole.position.set(0, 0, -4.2);
  s.add(tongue, hole);
  return { s, tongue, hole };
}

const bagShape = () => {
  const s = new T.Shape();
  s.moveTo(-0.32, -0.42);
  s.quadraticCurveTo(0, -0.48, 0.32, -0.42);
  s.quadraticCurveTo(0.42, -0.1, 0.3, 0.14);
  s.lineTo(0.27, 0.5);
  s.quadraticCurveTo(0.21, 0.56, 0.15, 0.5);
  s.quadraticCurveTo(0.14, 0.2, 0, 0.17);
  s.quadraticCurveTo(-0.14, 0.2, -0.15, 0.5);
  s.quadraticCurveTo(-0.21, 0.56, -0.27, 0.5);
  s.lineTo(-0.3, 0.14);
  s.quadraticCurveTo(-0.42, -0.1, -0.32, -0.42);
  return s;
};
const bagGeo = () => {
  const m = new Mold().slab(bagShape(), 0.2, "#fffdf5", undefined, undefined, 0.05);
  STRIPE.forEach((c, i) => m.slab([[-0.34, 0], [0.34, 0], [0.34, 0.026], [-0.34, 0.026]], 0.31, c, [0, -0.34 + i * 0.027, 0], undefined, 0, i === 0));
  return m.geo();
};
const mark = () => tex(256, 256, (c) => {
  c.clearRect(0, 0, 256, 256);
  handShape(c, 128, 150, 100);
});
export function bagSky() {
  const s = new T.Scene(), N = 46;
  const bl = [...Array(N)].map(() => ({ at: [0, 0, 0] }));
  const bags = crowd(bagGeo(), ink({ gloss: 0.99 }), bl);
  const logo = crowd(new Mold().add(new T.PlaneGeometry(0.34, 0.34), "#fff", [0, -0.07, 0.156]).geo(), ink({ map: mark(), cut: 1 }), bl);
  const rb = new Mold();
  for (let i = 0; i < 5; i++) {
    const g = new T.PlaneGeometry(0.06, 1.1, 1, 14), p = g.attributes.position;
    for (let k = 0; k < p.count; k++) p.setZ(k, Math.sin(p.getY(k) * 9 + i) * 0.05), p.setX(k, p.getX(k) + Math.sin(p.getY(k) * 6 + i * 2) * 0.04);
    g.computeVertexNormals();
    rb.add(g, STRIPE[i], [-0.22 + i * 0.11, -0.98 - (i % 2) * 0.12, 0]);
  }
  const legs = crowd(rb.geo(), ink({ side: T.DoubleSide }), bl);
  s.add(bags, legs, logo);
  return {
    s,
    float(e, kick, own = []) {
      const f = (i) => {
        if (own[i]) return own[i];
        const z = -1.5 - rnd(i, 1) * 13, w = 2.2 - z * 0.62, y = ((rnd(i, 2) * 12 + e * 0.05 * (0.6 + rnd(i, 3))) % 12) - 5;
        const b = Math.max(0, Math.sin(((e / 4 + rnd(i, 4)) % 1) * Math.PI)) * 0.2;
        return { at: [srnd(i, 5) * w, y, z], rot: [0.1, srnd(i, 6) * 0.7, Math.sin(e * 0.1 + i) * 0.16], s: [1.15 * (1 + b * 0.5), 1.15 * (1.08 - b), 1.15 * (1 + b * 0.5)] };
      };
      swarm(bags, f);
      swarm(logo, f);
      swarm(legs, f);
    },
  };
}

export function microwave() {
  const s = new T.Scene(), dot = tex(512, 512, (c) => {
    c.fillStyle = "#ffb03a";
    c.fillRect(0, 0, 512, 512);
    c.fillStyle = "#f08a10";
    for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) disc(c, 16 + i * 32, 16 + j * 32, 7), c.fill();
  }, { repeat: 1 });
  const room = new T.BoxGeometry(9, 5, 7);
  room.setIndex([...room.index.array].filter((_, i) => i < 24 || i > 29));
  s.add(new T.Mesh(new Mold().add(room, "#fff", [0, 2.5, 0]).geo(), ink({ map: dot, side: T.BackSide, glow: 0.35 })));
  s.add(new Mold().box(2.2, 0.1, 1.1, "#fff7c0", [0, 4.96, -0.6]).mesh({ glow: 1 }));
  const t = new T.Group(), m = new Mold();
  m.cyl(2.9, 2.9, 0.12, "#dff4ff", [0, 0.16, 0], undefined, 64).cyl(0.5, 0.6, 0.12, "#c9ced8", [0, 0.06, 0]);
  m.box(3.8, 0.5, 2.6, "#15102b", [0, 0.48, 0], undefined, 0.12).box(3.86, 0.08, 2.66, "#e8122b", [0, 0.72, 0], undefined, 0.03);
  m.box(1.75, 0.34, 2.3, "#fffdf5", [-0.92, 0.72, 0], undefined, 0.15).ball(0.24, "#e8122b", [-0.92, 0.95, 0.1], [1, 0.8, 1]);
  for (let i = 0; i < 26; i++) m.box(0.05, 0.03, 0.05, "#15102b", [-0.92 + srnd(i, 1) * 0.7, 0.9, srnd(i, 2) * 0.95]);
  for (let i = 0; i < 3; i++) m.box(0.5, 0.34, 0.3, "#ffd400", [0.42, 0.82, -0.9 + i * 0.34], [0, 0.1, 0], 0.07);
  m.box(0.95, 0.2, 0.75, "#ff8a5a", [1.25, 0.82, -0.7], [0.1, 0.3, 0.05], 0.08).box(0.95, 0.05, 0.1, "#ffd0b8", [1.25, 0.93, -0.6], [0.1, 0.3, 0.05]).box(0.95, 0.05, 0.1, "#ffd0b8", [1.25, 0.93, -0.85], [0.1, 0.3, 0.05]);
  for (const [x, z] of [[0.45, 0.45], [0.75, 0.75], [0.4, 0.95]]) {
    m.cyl(0.09, 0.11, 0.3, "#8ad04a", [x, 0.78, z]);
    for (let k = 0; k < 5; k++) m.ball(0.14, "#1f9a4a", [x + Math.cos(k * 1.26) * 0.12, 0.98, z + Math.sin(k * 1.26) * 0.12], 1, k === 0);
    m.ball(0.15, "#1f9a4a", [x, 1.06, z], 1, false);
  }
  for (const [x, z, r] of [[1.35, 0.3, 0.2], [1.3, 0.85, 0.4]]) for (let k = 0; k < 6; k++) m.ball(0.17 - k * 0.012, k % 2 ? "#ff7a3a" : "#ffb08a", [x + Math.cos(r + k * 0.55) * 0.3, 0.86, z + Math.sin(r + k * 0.55) * 0.24]);
  t.add(m.mesh({ gloss: 0.985 }));
  s.add(t);
  const door = new T.Group(), fr = new Mold();
  fr.box(9, 1, 0.2, "#23283a", [0, 0.5, 3.4]).box(9, 1, 0.2, "#23283a", [0, 4.5, 3.4]).box(1.3, 5, 0.2, "#23283a", [-3.9, 2.5, 3.4]).box(1.3, 5, 0.2, "#23283a", [3.9, 2.5, 3.4]);
  for (let i = 1; i < 9; i++) fr.box(0.035, 3.1, 0.05, "#23283a", [-3.3 + i * 0.73, 2.5, 3.4]);
  for (let i = 1; i < 5; i++) fr.box(6.6, 0.035, 0.05, "#23283a", [0, 1 + i * 0.6, 3.4]);
  door.add(fr.mesh({}));
  s.add(door);
  return { s, t, door };
}

export function cardTunnel() {
  const s = new T.Scene(), RN = 30, PN = 14, R = 3.3;
  const at = tex(2048, 1024, (c) => {
    for (let i = 0; i < 8; i++) {
      c.save();
      c.translate((i % 4) * 512, (i >> 2) * 512);
      const col = i < 5 ? STRIPE[i] : ["#ff4d9d", "#35c6ff", "#15102b"][i - 5];
      c.fillStyle = col;
      c.fillRect(0, 0, 512, 512);
      c.fillStyle = "#fffdf5";
      c.fillRect(0, 300, 512, 212);
      handShape(c, 110, 160, 86, undefined, i < 5 ? [K.white] : STRIPE);
      text(c, "ポイント", 330, 110, 86, { c: "#fff", w: 330 });
      text(c, "カード", 330, 210, 86, { c: "#fff", w: 280 });
      for (let k = 0; k < 10; k++) {
        disc(c, 62 + (k % 5) * 97, 356 + (k > 4 ? 100 : 0), 38);
        line(c, col, 6);
        if (k <= i + 1) handShape(c, 62 + (k % 5) * 97, 362 + (k > 4 ? 100 : 0), 26, undefined, ["#e8122b"], "#e8122b", "#e8122b");
      }
      c.restore();
    }
  });
  const list = [];
  for (let r = 0; r < RN; r++) for (let i = 0; i < PN; i++) {
    const n = (r * 3 + i * 5) % 8;
    list.push({ at: [0, 0, 0], tile: [(n % 4) / 4 + 0.002, 1 - ((n >> 2) + 1) / 2 + 0.003, 0.246, 0.494], r, i });
  }
  const m = crowd(new Mold().box(1.35, 0.85, 0.03, "#fff").geo(), ink({ map: at, tile: 1, wrap: 0.35 }), list);
  s.add(m);
  return {
    s,
    fly(e, kick) {
      const go = e * 0.36;
      swarm(m, (n) => {
        const { r, i } = list[n], z = 4 - ((((r * 1.25 - go) % (RN * 1.25)) + RN * 1.25) % (RN * 1.25)), a = (i / PN) * TAU + r * 0.12 + e * 0.012, bx = Math.sin(z * 0.16 + e * 0.05) * z * 0.05, by = Math.cos(z * 0.13 + e * 0.04) * z * 0.04;
        const f = Math.max(0, 1 - Math.abs(((e * 0.9) % 40) - (4 - z)) * 0.3) * Math.PI;
        return { m: M1.makeTranslation(Math.cos(a) * R + bx, Math.sin(a) * R + by, z).multiply(M2.makeRotationZ(a + Math.PI / 2)).multiply(M3.makeRotationX(Math.PI / 2 - 0.6)).multiply(M4.makeRotationY(f)) };
      });
    },
  };
}
const M1 = new T.Matrix4(), M2 = new T.Matrix4(), M3 = new T.Matrix4(), M4 = new T.Matrix4();

export function riceField() {
  const s = new T.Scene();
  const ground = new Mold().box(80, 0.4, 60, "#fffdf5", [0, -0.24, -14]).mesh({ id: 2 });
  const gr = [...Array(1500)].map((_, i) => ({ at: [srnd(i, 1) * 14, -0.02 + rnd(i, 2) * 0.03, 4.6 - rnd(i, 3) ** 1.4 * 22], rot: [0, rnd(i, 4) * 6, srnd(i, 5) * 0.4], s: 0.8 + rnd(i, 6) * 0.7 }));
  s.add(ground, crowd(new Mold().ball(0.065, "#fffdf5", undefined, [2.2, 0.8, 0.9]).geo(), ink({ wrap: 0.1, id: 2 }), gr));
  const ume = new Mold().ball(4.6, "#e8122b", undefined, [1, 0.86, 1]).mesh({ gloss: 0.985 });
  ume.position.set(0, 0.6, -13);
  s.add(ume);
  const P = 14, blank = [...Array(P * 2)].map(() => ({ at: [0, 0, 0] }));
  const st = crowd(new Mold().cyl(0.16, 0.07, 7, "#e0a45a", [0, 3.5, 0], undefined, 12).cyl(0.165, 0.15, 1.6, "#e8122b", [0, 6.0, 0], undefined, 12).cyl(0.166, 0.163, 0.2, "#ffd400", [0, 5.1, 0], undefined, 12).geo(), ink({}), blank);
  s.add(st);
  return {
    s, ume,
    drop(e, from, spot) {
      const l = last("kick", e);
      swarm(st, (i) => {
        const n = l.i - (i >> 1), k = D.kick[n];
        if (!k || k[0] < from) return { at: [0, -50, 0] };
        const u = e - k[0], [x, z] = spot(n), q = i & 1 ? 1 : -1, y = u < 0.7 ? lerp(5, -0.5, (u / 0.7) ** 2) : -0.5, w = Math.exp(-(u - 0.7) * 0.5) * Math.sin((u - 0.7) * 3) * 0.06 * (u > 0.7);
        return { at: [x + q * 0.16, y, z], rot: [srnd(n, 5) * 0.15, 0, q * -0.05 + srnd(n, 4) * 0.22 + w] };
      });
    },
  };
}

export function friesCity() {
  const s = new T.Scene(), boxes = [], fries = [];
  s.add(new Mold().box(90, 0.1, 90, "#c40a22", [0, -0.05, -20]).box(2.6, 0.02, 90, "#ffe600", [0, 0.01, -20]).mesh({}));
  for (let r = 0; r < 9; r++) for (const q of [-1, 1]) for (let c = 0; c < 3; c++) {
    const x = q * (2.9 + c * 2.6) + srnd(r * 7 + c, 1) * 0.3, z = 1 - r * 2.9, h = 1.3 + rnd(r + c * 9, 2) * 0.8 + c * 0.5;
    boxes.push({ at: [x, 0, z], s: [1, h, 1], rot: [0, srnd(r + c, 3) * 0.15, 0] });
    for (let i = 0; i < 16; i++) fries.push({ at: [x - 0.72 + (i % 6) * 0.29, h * 1.0 + 0.2 + rnd(i + r * 31 + c * 7, 4) * 1.1 * (1 + c * 0.5), z - 0.32 + Math.floor(i / 6) * 0.3], rot: [srnd(i + r, 5) * 0.12, rnd(i, 6), srnd(i * 3 + r + c, 7) * 0.16], s: [1, 1.4 + c * 0.5, 1], n: r * 40 + c * 17 + i });
  }
  const carton = new Mold().slab([[-0.78, 0], [0.78, 0], [0.98, 1.15], [0.4, 0.95], [0, 0.9], [-0.4, 0.95], [-0.98, 1.15]], 0.06, "#e8122b", [0, 0, 0.55]).slab([[-0.78, 0], [0.78, 0], [0.98, 1.3], [-0.98, 1.3]], 0.06, "#e8122b", [0, 0, -0.55]).box(0.06, 1.1, 1.1, "#c40a22", [-0.86, 0.55, 0], [0, 0, 0.17]).box(0.06, 1.1, 1.1, "#c40a22", [0.86, 0.55, 0], [0, 0, -0.17]);
  for (let i = 0; i < 4; i++) carton.box(0.16, 0.8, 0.02, "#ffffff", [-0.54 + i * 0.36, 0.42, 0.595], undefined, 0, i === 0);
  s.add(crowd(carton.geo(), ink({}), boxes));
  const f = crowd(new Mold().box(0.2, 1.6, 0.2, "#ffd23a").geo(), ink({}), fries);
  s.add(f);
  return {
    s,
    pump(kick, e) {
      swarm(f, (i) => {
        const x = fries[i], j = kick * 0.35 * rnd(x.n, Math.floor(e / 4));
        return { at: [x.at[0], x.at[1] + j, x.at[2]], rot: x.rot, s: x.s };
      });
    },
  };
}

export function agePanel() {
  const s = new T.Scene(), t = tex(1280, 800, () => {});
  s.add(new Mold().box(4.3, 2.8, 0.24, "#23283a", [0, 1.9, 0], undefined, 0.1).box(0.5, 0.8, 0.4, "#23283a", [0, 0.3, -0.1]).box(2, 0.12, 1.4, "#23283a", [0, 0.03, 0], undefined, 0.05).box(4.0, 0.08, 0.02, "#ff4d9d", [0, 3.18, 0.125]).mesh({ gloss: 0.985 }));
  const m = new T.Mesh(new Mold().add(new T.PlaneGeometry(4, 2.5), "#fff").geo(), ink({ map: t, glow: 1 }));
  m.position.set(0, 1.88, 0.125);
  s.add(m);
  let was = "";
  const Qs = [["20歳以上ですか？", "はい", "いいえ"], ["あなたは手ですか？", "はい", "手です"], ["指は何本ですか？", "5本", "五本"], ["お会計しましたか？", "はい", "はい"], ["本当ですか？", "はい", "はい"], ["もう一度お願いします", "はい", "OK"]];
  return {
    s,
    ask(n, down) {
      const key = `${n}|${down}`;
      if (key === was) return;
      was = key;
      const [q, a, b] = Qs[((n % 6) + 6) % 6];
      t.redraw((c, w, h) => {
        c.fillStyle = "#fffdf5";
        c.fillRect(0, 0, w, h);
        c.fillStyle = STRIPE[((n % 5) + 5) % 5];
        c.fillRect(0, 0, w, 130);
        text(c, "年齢確認", w / 2, 68, 84, { c: "#fff" });
        text(c, q, w / 2, 280, 120, { f: F.mur, w: w * 0.92 });
        [[a, 340, "#e8122b"], [b, 940, "#1f4bff"]].forEach(([s, x, col], i) => {
          const d = down && !i ? 14 : 0;
          rr(c, x - 250, 440 + 16, 500, 260, 40);
          fill(c, K.ink);
          rr(c, x - 250, 440 + d, 500, 260, 40);
          fill(c, down && !i ? "#ffe600" : col);
          line(c, K.ink, 10);
          text(c, s, x, 572 + d, 140, { c: down && !i ? K.ink : "#fff", w: 440 });
        });
      });
    },
  };
}
