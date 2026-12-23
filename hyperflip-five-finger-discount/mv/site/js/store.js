import { T, Mold, ink, tex, crowd, place, sky } from "./gfx.js";
import { K, F, STRIPE, text, down, burst, rays, disc, fill, line, rr, sheet, cell, GOODS, handShape, bars, HERO, good } from "./paint.js";
import { pillow } from "./cast.js";
import { rnd, TAU } from "./core.js";

const halfCan = (r0, r1, h, n = 12) => {
  const a = new T.CylinderGeometry(r0, r1, h, n, 1, true, -Math.PI / 2, Math.PI), b = new T.CylinderGeometry(r0, r1, h, n, 1, true, Math.PI / 2, Math.PI);
  const cap = new T.CircleGeometry(r0, n * 2);
  cap.rotateX(-Math.PI / 2);
  cap.translate(0, h / 2, 0);
  for (let i = 0; i < cap.attributes.uv.count; i++) cap.attributes.uv.setXY(i, 0.02, 0.98);
  return new Mold().add(a, "#fff").add(b, "#fff", undefined, undefined, 1, false).add(cap, "#d8dde6").geo();
};
export const shapes = {
  box: () => new Mold().add(new T.BoxGeometry(0.17, 0.2, 0.09), "#fff").geo(),
  can: () => halfCan(0.036, 0.036, 0.13),
  cup: () => halfCan(0.062, 0.048, 0.12),
  bag: () => new Mold().add(pillow(0.18, 0.23, 0.09), "#fff").geo(),
  pet: () => {
    const g = halfCan(0.034, 0.034, 0.15);
    const t = new T.LatheGeometry([[0.034, 0.075], [0.03, 0.1], [0.014, 0.125], [0.014, 0.14]].map((p) => new T.Vector2(...p)), 14), c = new T.CylinderGeometry(0.016, 0.016, 0.022, 12);
    c.translate(0, 0.148, 0);
    for (const q of [t, c]) for (let i = 0; i < q.attributes.uv.count; i++) q.attributes.uv.setXY(i, 0.05, 0.95);
    return T.mergeGeometries([g, new Mold().add(t, "#e8f6ff").geo(), new Mold().add(c, "#fff").geo()]);
  },
};
export const SIZE = { box: [0.18, 0.2], can: [0.078, 0.13], cup: [0.13, 0.12], bag: [0.19, 0.23], pet: [0.074, 0.15] };
export function goods(list, o = {}) {
  const g = new T.Group(), by = {};
  for (const x of list) (by[x.k] ||= []).push(x);
  for (const k in by) {
    const m = crowd(shapes[k](), ink({ map: sheet(), tile: 1, ...o }), by[k].map((x) => ({ ...x, tile: cell(x.i) })));
    m.userData.list = by[k];
    g.add(m);
  }
  return g;
}
export function stock(o, d, n, len, y, seed, kinds, dir) {
  const r = [];
  let u = -len / 2 + 0.06, j = 0;
  while (u < len / 2 - 0.12) {
    const k = kinds[Math.floor(rnd(j, seed) * kinds.length)], [w, h] = SIZE[k], f = 2 + Math.floor(rnd(j, seed + 1) * 4), i = Math.floor(rnd(j, seed + 2) * GOODS.length);
    for (let q = 0; q < f && u < len / 2 - w; q++, u += w)
      if (rnd(j * 9 + q, seed + 5) > 0.05) r.push({ k, i, at: [o[0] + d[0] * (u + w / 2), y + h / 2, o[2] + d[1] * (u + w / 2)], rot: [0, dir + (rnd(j + q, seed + 7) - 0.5) * 0.16, 0] });
    u += 0.01;
    j++;
  }
  return r;
}
export const sign = (w, h, W, H, draw, o = {}) => {
  const m = new T.Mesh(new Mold().add(new T.PlaneGeometry(w, h), "#fff").geo(), ink({ map: tex(W, H, draw), side: T.DoubleSide, ...o }));
  return m;
};
const put = (g, m, at, rot = [0, 0, 0]) => (m.position.set(...at), m.rotation.set(...rot), g.add(m), m);
const stripes = (c, x, y, w, h) => STRIPE.forEach((s, i) => ((c.fillStyle = s), c.fillRect(x, y + (i * h) / 5, w, h / 5 + 1)));

export const boardArt = (c, w, h) => {
  c.fillStyle = K.white;
  c.fillRect(0, 0, w, h);
  stripes(c, 0, h * 0.72, w, h * 0.28);
  handShape(c, h * 0.42, h * 0.42, h * 0.3);
  text(c, "ファイブフィンガーマート", w * 0.53, h * 0.37, h * 0.42, { c: K.ink, w: w * 0.78 });
};
const POPS = [
  (c, w, h) => {
    c.fillStyle = "#ffe600";
    c.fillRect(0, 0, w, h);
    rays(c, w / 2, h / 2, w, 18, "#ffd000");
    text(c, "本日", w * 0.2, h * 0.3, h * 0.28, { f: F.potta, c: "#e8122b" });
    text(c, "0円", w * 0.6, h * 0.54, h * 0.78, { c: "#e8122b", st: [["#fff", 0.07]] });
  },
  (c, w, h) => {
    c.fillStyle = "#e8122b";
    c.fillRect(0, 0, w, h);
    text(c, "五本指割引", w / 2, h * 0.36, h * 0.42, { c: "#fff", w: w * 0.9 });
    text(c, "ただいま実施中", w / 2, h * 0.76, h * 0.24, { f: F.potta, c: "#ffe600", w: w * 0.86 });
  },
  (c, w, h) => {
    c.fillStyle = "#1f4bff";
    c.fillRect(0, 0, w, h);
    text(c, "防犯カメラ作動中", w / 2, h * 0.42, h * 0.34, { f: F.mur, c: "#fff", w: w * 0.9 });
    text(c, "たぶん", w / 2, h * 0.8, h * 0.2, { f: F.potta, c: "#ffe600" });
  },
  (c, w, h) => {
    c.fillStyle = "#fffdf5";
    c.fillRect(0, 0, w, h);
    text(c, "音楽コーナー", w / 2, h * 0.4, h * 0.36, { f: F.reg, c: "#ff4d9d", w: w * 0.88 });
    text(c, "1小節 1点かぎり", w / 2, h * 0.78, h * 0.2, { f: F.mur, c: K.ink, w: w * 0.8 });
  },
];
export const popArt = (i) => POPS[i % POPS.length];

export function register() {
  const g = new T.Group();
  g.add(new Mold().box(0.42, 0.08, 0.42, "#343a4a", [0, 0.04, 0], [0, 0, 0], 0.015).box(0.06, 0.22, 0.06, "#343a4a", [-0.05, 0.18, 0]).box(0.04, 0.26, 0.38, "#1c2030", [-0.09, 0.36, 0], [0, 0, 0.25], 0.012).box(0.035, 0.12, 0.3, "#1c2030", [0.12, 0.4, 0], [0, 0, 0], 0.01).cyl(0.012, 0.012, 0.3, "#343a4a", [0.1, 0.22, 0.05]).mesh({ gloss: 0.985 }));
  const lcd = tex(512, 192, () => {});
  const m = new T.Mesh(new Mold().add(new T.PlaneGeometry(0.28, 0.105), "#fff").geo(), ink({ map: lcd, glow: 1 }));
  put(g, m, [0.139, 0.4, 0], [0, Math.PI / 2, 0]);
  let was = "";
  g.userData.show = (a, b, col = "#7dffb0") => {
    if (was === a + b + col) return;
    was = a + b + col;
    lcd.redraw((c, w, h) => {
      c.fillStyle = "#06231a";
      c.fillRect(0, 0, w, h);
      text(c, a, 18, h * 0.3, h * 0.3, { f: F.dot, a: "left", c: col, w: w * 0.93 });
      text(c, b, w - 18, h * 0.7, h * 0.4, { f: F.dot, a: "right", c: col, w: w * 0.93 });
    });
  };
  g.userData.show("いらっしゃいませ", "¥0");
  return g;
}

export function buildStore() {
  const s = new T.Scene(), X = 8, Z = 6, H = 3;
  const floor = tex(1024, 768, (c, w, h) => {
    c.fillStyle = "#f3efe2";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 16; i++) for (let j = 0; j < 12; j++) if ((i + j) % 2) (c.fillStyle = "#e6e1d2"), c.fillRect(i * 64, j * 64, 64, 64);
    c.fillStyle = "#ffffff";
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) rr(c, 60 + i * 256, 60 + j * 190, 26, 120, 12), fill(c, "#ffffff");
  });
  const f = new T.Mesh(new Mold().add(new T.PlaneGeometry(X * 2, Z * 2).rotateX(-Math.PI / 2), "#fff").geo(), ink({ map: floor }));
  s.add(f);
  const wall = new Mold();
  wall.box(X * 2, H, 0.1, "#fbf7ec", [0, H / 2, -Z - 0.05]).box(0.1, H, Z * 2, "#fbf7ec", [-X - 0.05, H / 2, 0]).box(0.1, H, Z * 2, "#fbf7ec", [X + 0.05, H / 2, 0]);
  wall.box(X * 2, 0.6, 0.12, "#fbf7ec", [0, H - 0.3, Z]).box(4, 0.5, 0.12, "#fbf7ec", [-6, 0.25, Z]).box(8.2, 0.4, 0.12, "#fbf7ec", [0, 0.2, Z]);
  for (const x of [-8, -4.1, -0.2, 3.9, 7.4]) wall.box(0.12, H, 0.14, "#c9ced8", [x, H / 2, Z]);
  wall.box(1, H, 0.12, "#fbf7ec", [7.6, H / 2, Z]);
  STRIPE.forEach((c, i) => {
    wall.box(X * 2, 0.06, 0.02, c, [0, 2.72 - i * 0.06, -Z + 0.01], undefined, 0, i === 0).box(0.02, 0.06, Z * 2, c, [-X + 0.01, 2.72 - i * 0.06, 0], undefined, 0, false).box(0.02, 0.06, Z * 2, c, [X - 0.01, 2.72 - i * 0.06, 0], undefined, 0, false);
  });
  s.add(wall.mesh({}));
  const wall0 = new Mold().box(X * 2, 0.08, Z * 2, "#e9e6dc", [0, H + 0.04, 0]).mesh({});
  s.add(wall0);
  const tubes = new Mold();
  for (const x of [-6, -3.3, 0, 3.4, 6.4]) for (const z of [-3.6, 0, 3.6]) tubes.box(0.34, 0.05, 2.4, "#ffffff", [x, H - 0.03, z]);
  const lamp = tubes.mesh({ glow: 1 }), tubes0 = lamp;
  s.add(lamp);

  const st = new Mold(), list = [];
  for (const [n, x] of [-1.5, 1.9, 5.3].entries()) {
    st.box(0.86, 0.12, 7, "#3a4152", [x, 0.06, -0.2]).box(0.05, 1.5, 7, "#dfe3ea", [x, 0.8, -0.2]).box(0.9, 1.6, 0.06, "#dfe3ea", [x, 0.8, 3.32]).box(0.9, 1.6, 0.06, "#dfe3ea", [x, 0.8, -3.72]);
    for (let t = 0; t < 4; t++) {
      const y = 0.16 + t * 0.36, w = 0.42 - t * 0.03;
      for (const q of [-1, 1]) {
        st.box(w, 0.025, 6.94, "#f4f5f8", [x + (q * w) / 2, y - 0.012, -0.2]).box(0.012, 0.05, 6.94, STRIPE[(n * 2 + t + (q > 0 ? 1 : 0)) % 5], [x + q * (w + 0.004), y - 0.012, -0.2]);
        list.push(...stock([x + q * (w - 0.08), 0, -0.2], [0, 1], 0, 6.9, y, n * 100 + t * 10 + q + 1, t < 1 ? ["box", "bag"] : t < 2 ? ["cup", "bag", "box"] : ["box", "bag", "cup", "can"], (q * Math.PI) / 2));
      }
    }
  }
  st.box(10.6, 2.35, 0.7, "#252b3b", [2.6, 1.18, -5.62]);
  s.add(st.mesh({}));
  const inside = new Mold();
  for (let i = 0; i < 9; i++) inside.box(1.06, 2.0, 0.02, "#eafcff", [-2.1 + i * 1.17, 1.22, -5.262]);
  s.add(inside.mesh({ glow: 0.75 }));
  const fr = new Mold();
  for (let i = 0; i < 9; i++) {
    const x = -2.1 + i * 1.17;
    for (let t = 0; t < 5; t++) {
      fr.box(1.04, 0.02, 0.2, "#b9c4d4", [x, 0.27 + t * 0.38, -5.16]);
      list.push(...stock([x, 0, -5.12], [1, 0], 0, 1.06, 0.28 + t * 0.38, 900 + i * 10 + t, i < 5 ? ["pet", "can"] : ["cup", "box", "can"], 0));
    }
    fr.box(0.05, 2.1, 0.06, "#aab4c6", [x - 0.555, 1.22, -4.98]).box(0.05, 2.1, 0.06, "#aab4c6", [x + 0.555, 1.22, -4.98]).box(1.16, 0.06, 0.06, "#aab4c6", [x, 2.26, -4.98]).box(1.16, 0.06, 0.06, "#aab4c6", [x, 0.19, -4.98]).box(0.03, 0.5, 0.05, "#fff", [x + 0.48, 1.2, -4.93]);
  }
  s.add(fr.mesh({}));
  const box = goods(list);
  s.add(box);

  const ct = new Mold();
  ct.box(0.8, 0.95, 6, "#fbf7ec", [-4.9, 0.475, -0.4], [0, 0, 0], 0.02).box(0.92, 0.05, 6.1, "#dcae74", [-4.9, 0.965, -0.4]);
  STRIPE.forEach((c, i) => ct.box(0.01, 0.07, 6, c, [-4.495, 0.72 - i * 0.07, -0.4], undefined, 0, i === 0));
  ct.box(0.5, 2.3, 5.6, "#8a5a34", [-7.7, 1.15, -0.6]);
  s.add(ct.mesh({}));
  const smoke = [];
  for (let r = 0; r < 7; r++) for (let k = 0; k < 28; k++) smoke.push({ at: [-7.43, 0.55 + r * 0.25, -3.2 + k * 0.19], c: ["#fff", "#e8122b", "#1f4bff", "#ffd400", "#0b8a4a", "#fff", "#c9ced8"][Math.floor(rnd(k, r) * 7)] });
  s.add(crowd(new Mold().box(0.05, 0.2, 0.15, "#fff").box(0.052, 0.07, 0.152, "#8a7a5a", [0, -0.05, 0]).geo(), ink({}), smoke));
  const reg = register();
  reg.position.set(-4.95, 0.99, 0.6);
  s.add(reg);
  const hot = new Mold().box(0.5, 0.05, 1.1, "#c9ced8", [-4.9, 1.02, -1.8]).box(0.5, 0.05, 1.1, "#c9ced8", [-4.9, 1.5, -1.8]).box(0.04, 0.48, 0.04, "#c9ced8", [-4.68, 1.26, -1.27]).box(0.04, 0.48, 0.04, "#c9ced8", [-4.68, 1.26, -2.33]).box(0.02, 0.46, 1.1, "#ffcf5a", [-5.13, 1.26, -1.8]);
  for (let i = 0; i < 12; i++) hot.ball(0.07, ["#c9792b", "#e0a040", "#a8561a"][i % 3], [-4.85 + (i % 2) * 0.14, 1.1, -2.2 + (i >> 1) * 0.16], [1, 0.7, 1.1]);
  s.add(hot.mesh({}));

  const mag = new Mold().box(4, 0.9, 0.36, "#c9ced8", [-2.1, 0.45, 5.6]);
  s.add(mag.mesh({}));
  const mags = [];
  for (let i = 0; i < 15; i++) for (let r = 0; r < 2; r++) mags.push({ k: "box", i: (i * 7 + r * 3) % 40, at: [-3.95 + i * 0.26, 0.62 + r * 0.32, 5.4 + r * 0.1], rot: [-0.35, Math.PI, 0], s: [1.35, 1.5, 0.15] });
  s.add(goods(mags));

  [[-1.5, 0], [1.9, 1], [5.3, 3], [-3.4, 2]].forEach(([x, i]) => {
    for (const z of [1.6, -2.2]) put(s, sign(1.5, 0.58, 512, 200, popArt(i), { glow: 0.35 }), [x, 2.44, z]);
  });

  const door = [new T.Group(), new T.Group()];
  door.forEach((d, i) => {
    d.add(new Mold().box(1.55, 0.09, 0.05, "#dfe3ea", [0, 0.06, 0]).box(1.55, 0.09, 0.05, "#dfe3ea", [0, 2.36, 0]).box(0.08, 2.36, 0.05, "#dfe3ea", [-0.74, 1.2, 0]).box(0.08, 2.36, 0.05, "#dfe3ea", [0.74, 1.2, 0]).mesh({}));
    STRIPE.forEach((c, k) => d.add(new Mold().box(1.4, 0.035, 0.01, c, [0, 1.12 - k * 0.035, 0]).mesh({ id: 0.3 })));
    d.position.set(4.78 + i * 1.6, 0, 6.02);
    s.add(d);
  });
  const out = new T.Group();
  s.add(out);
  const lot = new Mold().box(80, 0.02, 50, "#3b3f66", [0, -0.05, 31]).box(17.5, 0.12, 1.5, "#8d92b0", [0, 0.02, 6.9]);
  for (let i = 0; i < 6; i++) lot.box(0.12, 0.01, 4.4, "#f0f0ff", [-7 + i * 2.8, -0.035, 10.4]);
  lot.box(80, 0.01, 0.2, "#f0f0ff", [0, -0.035, 17]).box(80, 0.02, 7, "#2b2e52", [0, -0.034, 21]);
  for (let i = -8; i < 9; i++) lot.box(2, 0.01, 0.16, "#f0f0ff", [i * 4.6, -0.02, 21]);
  for (const x of [-1.4, 4.2]) lot.box(1.6, 0.14, 0.18, "#d8dbe8", [x, 0.03, 8.6]);
  out.add(lot.mesh({}));
  const pole = new Mold();
  for (const x of [-22, -9.5, 11.5, 24]) pole.cyl(0.13, 0.17, 9, "#6d7194", [x, 4.5, 16.5]).box(2.2, 0.14, 0.14, "#6d7194", [x, 8.1, 16.5]).box(1.6, 0.14, 0.14, "#6d7194", [x, 7.4, 16.5]).cyl(0.28, 0.28, 0.8, "#8d92b0", [x + 0.5, 7, 16.5]);
  for (let k = 0; k < 4; k++) for (const [a, b] of [[-22, -9.5], [-9.5, 11.5], [11.5, 24]]) pole.add(new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(a + (k - 1.5) * 0.6, 8.2 - (k % 2) * 0.7, 16.5), new T.Vector3((a + b) / 2, 7 - (k % 2) * 0.7, 16.5), new T.Vector3(b + (k - 1.5) * 0.6, 8.2 - (k % 2) * 0.7, 16.5)), 14, 0.018, 5), "#1a1c3c");
  out.add(pole.mesh({}));
  const shell = new Mold().box(17, 0.24, 13, "#dfe3ea", [0, 3.95, 0.1]).box(17, 0.95, 0.3, "#fffdf5", [0, 3.45, 6.35]).box(0.3, 0.95, 13, "#fffdf5", [-8.4, 3.45, 0]).box(0.3, 0.95, 13, "#fffdf5", [8.4, 3.45, 0]);
  out.add(shell.mesh({ glow: 0.2 }));
  const bt = tex(2048, 128, () => {});
  let litN = -1;
  const lit = (n) => {
    if (n === litN) return;
    litN = n;
    bt.redraw((c, w, h) => {
      const off = "#c9c6dc";
      c.fillStyle = K.white;
      c.fillRect(0, 0, w, h);
      STRIPE.forEach((x, i) => ((c.fillStyle = n > i ? x : off), c.fillRect(0, h * 0.7 + i * h * 0.06, w, h * 0.06 + 1)));
      handShape(c, 560, h * 0.4, h * 0.27, undefined, STRIPE.map((x, i) => (n > i ? x : off)));
      text(c, "ファイブフィンガーマート", w / 2 + 50, h * 0.37, h * 0.5, { c: K.ink });
      text(c, "24h", w * 0.9, h * 0.37, h * 0.44, { c: K.kc });
    });
  };
  lit(9);
  const bd = new T.Mesh(new Mold().add(new T.PlaneGeometry(17, 0.95), "#fff").geo(), ink({ map: bt, glow: 1 }));
  put(out, bd, [0, 3.45, 6.51]);
  const tower = new Mold().cyl(0.12, 0.14, 6, "#8d92b0", [-12.5, 3, 11]).box(2.6, 2.6, 0.4, K.white, [-12.5, 6.6, 11]);
  out.add(tower.mesh({ glow: 0.2 }));
  put(out, sign(2.5, 2.5, 512, 512, (c, w) => {
    c.fillStyle = K.white;
    c.fillRect(0, 0, w, w);
    handShape(c, w / 2, w * 0.42, w * 0.38);
    stripes(c, 0, w * 0.88, w, w * 0.12);
  }, { glow: 1 }), [-12.5, 6.6, 11.21]);
  const houses = [];
  for (let i = 0; i < 26; i++) houses.push({ at: [-40 + i * 3.2 + rnd(i, 4), 1.5 + rnd(i, 1) * 1.6, 29 + rnd(i, 2) * 6], s: [2.8 + rnd(i, 3), 3 + rnd(i, 1) * 3.2, 3], c: ["#3d3f78", "#34376a", "#47437f", "#2f3566"][i % 4] });
  out.add(crowd(new Mold().box(1, 1, 1, "#fff").geo(), ink({}), houses));
  const wins = [];
  houses.forEach((h, i) => {
    for (let k = 0; k < 4; k++) if (rnd(i * 5 + k, 8) > 0.55) wins.push({ at: [h.at[0] + ((k % 2) - 0.5) * 1.2, h.at[1] - 0.3 + (k >> 1) * 1.1, h.at[2] - 1.52], s: [0.5, 0.5, 0.02] });
  });
  out.add(crowd(new Mold().box(1, 1, 1, "#ffe08a").geo(), ink({ glow: 1 }), wins));
  const dome = new T.Mesh(new Mold().add(new T.SphereGeometry(85, 24, 16), "#fff").geo(), ink({ map: sky([[0, "#0b0e3a"], [0.44, "#25297a"], [0.52, "#5a4aa8"], [1, "#5a4aa8"]]), side: T.BackSide, glow: 1, fog: 0 }));
  s.add(dome);
  return { s, lamp, door, reg, lit, tops: [wall0, tubes0, out, dome],  goods: box, out, dome, skyTo: (() => {
    const night = dome.material.uniforms.map.value, dawn = sky([[0, "#2a3a9a"], [0.36, "#8a7ad8"], [0.45, "#ff9a8a"], [0.5, "#ffe08a"], [1, "#ffe08a"]]);
    return (d) => (dome.material.uniforms.map.value = d ? dawn : night);
  })() };
}
