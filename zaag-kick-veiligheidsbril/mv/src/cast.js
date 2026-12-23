import * as T from "three";
import { C, G, TAU, box, clamp, col, def, disc, mix, poly, put, round, shape, slab, stadium } from "./kit.js";

const L = { torso: 1.75, up: 1.12, fore: 1.1, thigh: 1.45, shin: 1.45 };
export const LEG = L.thigh + L.shin;
def("torso", "enamel", slab(stadium(L.torso, 0.66, 0.5), 0.3, 0.05), 24);
def("up", "enamel", slab(stadium(L.up, 0.27, 0.25), 0.22, 0.04, 0, 9, 1), 48);
def("fore", "enamel", slab(stadium(L.fore, 0.25, 0.23), 0.22, 0.04, 0, 9, 1), 48);
def("thigh", "enamel", slab(stadium(L.thigh, 0.36, 0.31), 0.24, 0.045, 0, 9, 1), 48);
def("shin", "enamel", slab(stadium(L.shin, 0.31, 0.27), 0.24, 0.045, 0, 9, 1), 48);
def("head", "enamel", slab(disc(0.66), 0.3, 0.05, 0, 28), 24);

const goggles = (s) => {
  s.moveTo(-0.62, 0.2);
  s.lineTo(0.62, 0.2);
  s.quadraticCurveTo(0.74, 0.2, 0.72, 0.06);
  s.lineTo(0.68, -0.12);
  s.quadraticCurveTo(0.64, -0.3, 0.46, -0.3);
  s.lineTo(0.3, -0.3);
  s.quadraticCurveTo(0.16, -0.3, 0.1, -0.17);
  s.quadraticCurveTo(0, -0.02, -0.1, -0.17);
  s.quadraticCurveTo(-0.16, -0.3, -0.3, -0.3);
  s.lineTo(-0.46, -0.3);
  s.quadraticCurveTo(-0.64, -0.3, -0.68, -0.12);
  s.lineTo(-0.72, 0.06);
  s.quadraticCurveTo(-0.74, 0.2, -0.62, 0.2);
};
const lens = (k) => (s) => {
  s.moveTo(k * 0.1, 0.11);
  s.lineTo(k * 0.56, 0.11);
  s.quadraticCurveTo(k * 0.64, 0.11, k * 0.62, 0.02);
  s.lineTo(k * 0.59, -0.11);
  s.quadraticCurveTo(k * 0.56, -0.21, k * 0.45, -0.21);
  s.lineTo(k * 0.31, -0.21);
  s.quadraticCurveTo(k * 0.22, -0.21, k * 0.17, -0.12);
  s.lineTo(k * 0.05, 0.02);
  s.quadraticCurveTo(k * 0.03, 0.11, k * 0.1, 0.11);
};
def("gogFrame", "enamel", slab(poly(goggles), 0.16, 0.025, 0, 14), 12);
def("gogLens", "enamel", slab([...poly(lens(1)), ...poly(lens(-1))], 0.05, 0.008, 0.14, 14), 12);
def("gogShine", "enamel", slab([shape([[-0.5, 0.09], [-0.38, 0.09], [-0.48, -0.19], [-0.55, -0.12]]), shape([[0.14, 0.09], [0.26, 0.09], [0.16, -0.1], [0.08, 0.02]])], 0.02, 0, 0.19), 12);
def("gogSide", "enamel", slab(round(0.5, 0.5, 0.14, 0.5, -0.04), 0.2, 0.03, 0, 6, 1), 24);
def("gogSideLens", "enamel", slab(round(0.26, 0.3, 0.09, 0.56, -0.04), 0.04, 0.006, 0.19, 5, 1), 24);
def("strap", "enamel", slab(round(1.1, 0.17, 0.05, -0.08, -0.02), 0.05, 0.01, 0.29, 4, 1), 24);

export const gog = (frame = C.blue, glass = C.deep, shine = C.white) => {
  put("gogFrame", frame);
  put("gogLens", glass);
  put("gogShine", shine);
};

const limb = (name, x, y, a, z, c) =>
  G.at(() => {
    G.tr(x, y, z);
    G.rz(a);
    put(name, c);
  });
const reach = (x0, y0, x1, y1, a, b, bend) => {
  const dx = x1 - x0, dy = y1 - y0, d = clamp(Math.hypot(dx, dy), Math.abs(a - b) + 0.02, a + b - 0.002), dir = Math.atan2(dy, dx) + Math.PI / 2;
  const p = Math.acos(clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1)) * bend, a0 = dir + p;
  const ex = x0 + Math.sin(a0) * a, ey = y0 - Math.cos(a0) * a;
  return [a0, ex, ey, Math.atan2(y0 + Math.sin(dir - Math.PI / 2) * d - ey, x0 + Math.cos(dir - Math.PI / 2) * d - ex) + Math.PI / 2];
};

export function man({ x = 0, y = LEG + 0.27, lean = 0, head = 0, look = 1, near, far, fl = [-0.6, 0.27], fr = [0.6, 0.27], elbow = -1, elbow2 = elbow, knee = 1, knee2 = knee, c = C.white, gogs = C.yellow, glass = C.black, front = false, hold }) {
  const sx = x - Math.sin(lean) * L.torso, sy = y + Math.cos(lean) * L.torso;
  const n = near || [sx + 0.5, sy - 1.9], f = far || [sx - 0.5, sy - 1.9];
  const shade = col(c).clone().multiplyScalar(0.93);
  const arm = (tx, ty, z, k, e) => {
    const [a, ex, ey, b] = reach(sx, sy - 0.12, tx, ty, L.up, L.fore, e);
    limb("up", sx, sy - 0.12, a, z, k);
    limb("fore", ex, ey, b, z + 0.02, k);
  };
  const leg = (tx, ty, z, k, e) => {
    const [a, ex, ey, b] = reach(x, y, tx, ty, L.thigh, L.shin, e);
    limb("thigh", x, y, a, z, k);
    limb("shin", ex, ey, b, z + 0.02, k);
  };
  arm(f[0], f[1], -0.62, shade, elbow2);
  leg(fl[0], fl[1], -0.46, shade, knee2);
  leg(fr[0], fr[1], -0.16, c, knee);
  limb("torso", sx, sy, lean, 0, c);
  G.at(() => {
    G.tr(sx, sy, 0.02);
    G.rz(lean * 0.6 + head);
    G.tr(0, 1.42, 0);
    put("head", c);
    if (gogs) {
      if (front) {
        G.tr(0, 0.04, 0.29);
        gog(gogs, glass);
      } else {
        G.sc(look, 1, 1);
        put("strap", gogs);
        G.tr(0, 0, 0.16);
        put("gogSide", gogs);
        put("gogSideLens", glass);
      }
    }
  });
  if (hold)
    G.at(() => {
      G.tr(n[0], n[1], 0.36);
      hold();
    });
  arm(n[0], n[1], 0.66, c, elbow);
  return [sx, sy];
}

const teethEdge = (x0, x1, n, h, y = 0) => {
  const p = [], s = (x1 - x0) / n;
  for (let i = 0; i < n; i++) p.push([x0 + i * s, y], [x0 + (i + 0.16) * s, y - h]);
  p.push([x1, y]);
  return p;
};
def("handBlade", "steel", slab(shape([...teethEdge(0.25, 4.9, 22, 0.24), [4.9, 0.52], [0.25, 1.18]]), 0.07, 0.008, 0, 1, 1), 12);
const grip = (s) => {
  s.moveTo(0.62, 1.28);
  s.lineTo(-0.42, 1.36);
  s.quadraticCurveTo(-1.02, 1.3, -0.96, 0.8);
  s.lineTo(-0.78, 0.02);
  s.quadraticCurveTo(-0.7, -0.34, -0.36, -0.34);
  s.lineTo(0.1, -0.28);
  s.quadraticCurveTo(0.42, -0.2, 0.46, 0.1);
  s.lineTo(0.62, 0.3);
  s.closePath?.();
};
const gripShape = poly(grip);
gripShape[0].holes.push(new T.Path(round(0.42, 0.86, 0.17, -0.28, 0.5).getPoints(8)));
def("handGrip", "enamel", slab(gripShape, 0.2, 0.04, 0, 6, 1), 12);
def("rivet", "steel", slab(disc(0.075), 0.04, 0.01, 0, 8, 1), 48);

export const handsaw = (grips = C.yellow) =>
  G.at(() => {
    G.tr(0.28, -0.5, 0);
    put("handBlade", C.steel);
    G.tr(0, 0, -0.065);
    put("handGrip", grips);
    for (const y of [0.42, 0.98])
      G.at(() => {
        G.tr(0.42, y, 0.19);
        put("rivet", C.steel);
      });
  });

export const LONG = 9.4;
def("longBlade", "steel", slab(shape([...teethEdge(-LONG / 2, LONG / 2, 34, 0.3), [LONG / 2, 0.5], [0, 0.95], [-LONG / 2, 0.5]]), 0.08, 0.01), 4);
def("longGrip", "wood", slab(stadium(1.5, 0.15), 0.3, 0.05), 8);
export const longsaw = () => {
  put("longBlade", C.steel);
  for (const k of [-1, 1])
    G.at(() => {
      G.tr((k * LONG) / 2, 1.6, -0.1);
      put("longGrip", C.wood);
    });
};

const bladeShape = (n, r, h) => {
  const p = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU, b = ((i + 0.72) / n) * TAU, c = ((i + 0.8) / n) * TAU;
    p.push([Math.cos(a) * (r - h), Math.sin(a) * (r - h)], [Math.cos(b) * (r - h * 0.25), Math.sin(b) * (r - h * 0.25)], [Math.cos(c) * r, Math.sin(c) * r], [Math.cos(c) * (r - h * 0.9), Math.sin(c) * (r - h * 0.9)]);
  }
  const s = shape(p);
  s.holes.push(new T.Path().absarc(0, 0, r * 0.12, 0, TAU, true));
  for (let i = 0; i < 4; i++) s.holes.push(new T.Path().absarc(Math.cos((i * TAU) / 4) * r * 0.52, Math.sin((i * TAU) / 4) * r * 0.52, r * 0.07, 0, TAU, true));
  return s;
};
for (const n of [8, 16, 24]) def("disc" + n, "steel", slab(bladeShape(n, 1, n === 8 ? 0.3 : n === 16 ? 0.18 : 0.13), 0.05, 0.006, 0, 10), 8);

def("csBody", "enamel", slab([round(1.9, 1.15, 0.3, 0, 0)], 0.42, 0.06), 6);
const loop = round(1.7, 0.95, 0.4, 0.1, 0.72);
loop.holes.push(new T.Path(round(1.3, 0.55, 0.24, 0.1, 0.72).getPoints(8)));
def("csGrip", "enamel", slab(loop, 0.2, 0.04), 6);
def("csBar", "steel", slab(stadium(3.5, 0.32), 0.08, 0.01), 6);
def("csCord", "enamel", slab(round(0.5, 0.16, 0.08), 0.16, 0.03), 6);
export const chainsaw = (run, body = C.yellow) => {
  G.at(() => {
    G.tr(1, -0.05, 0.1);
    G.rz(Math.PI / 2);
    put("csBar", C.steel);
  });
  const len = 3.5, r = 0.36, per = 2 * len + TAU * r, n = 30;
  for (let i = 0; i < n; i++) {
    const s = ((((i + run) / n) % 1) + 1) % 1 * per;
    let x, y, a;
    if (s < len) [x, y, a] = [s, r, 0];
    else if (s < len + Math.PI * r) [x, y, a] = [len + Math.sin((s - len) / r) * r, Math.cos((s - len) / r) * r, -(s - len) / r];
    else if (s < 2 * len + Math.PI * r) [x, y, a] = [2 * len + Math.PI * r - s, -r, Math.PI];
    else [x, y, a] = [-Math.sin((s - 2 * len - Math.PI * r) / r) * r, -Math.cos((s - 2 * len - Math.PI * r) / r) * r, Math.PI - (s - 2 * len - Math.PI * r) / r];
    box("enamel", 1 + x, -0.05 + y, 0.14, i % 2 ? 0.2 : 0.14, i % 2 ? 0.16 : 0.09, 0.14, C.black, null, a);
  }
  put("csGrip", C.black);
  put("csBody", body);
  G.at(() => {
    G.tr(-0.25, 0, 0.4);
    G.sc(0.36, 0.36, 0.5);
    put("head", C.black);
  });
};

const N = 48;
const bg = new T.BoxGeometry(1, 1, 0.07, N, 1, 1);
export const bowBlade = new T.Mesh(bg, new T.MeshStandardMaterial({ color: "#dfe6ea", metalness: 0.75, roughness: 0.3, envMapIntensity: 1.5, side: T.DoubleSide }));
bowBlade.castShadow = true;
bowBlade.frustumCulled = false;
bowBlade.visible = false;
const rest = bg.attributes.position.array.slice();
export function bendBlade(m, len, k1, k2, trem) {
  const p = bg.attributes.position, path = [[0, 0, 0]];
  let a = 0, x = 0, y = 0;
  for (let i = 1; i <= N; i++) {
    const u = i / N;
    a += ((mix(k1, k2, u * u * (3 - 2 * u)) + trem * Math.sin(u * 5)) / N);
    x += (Math.cos(a) * len) / N;
    y += (Math.sin(a) * len) / N;
    path.push([x, y, a]);
  }
  for (let i = 0; i < p.count; i++) {
    const u = rest[i * 3] + 0.5, [px, py, pa] = path[Math.round(u * N)], h = mix(1.25, 0.55, u) * (rest[i * 3 + 1] + 0.5) * 0.8;
    p.setXYZ(i, px - Math.sin(pa) * h, py + Math.cos(pa) * h, rest[i * 3 + 2]);
  }
  p.needsUpdate = true;
  bg.computeVertexNormals();
  bowBlade.matrixAutoUpdate = false;
  bowBlade.matrix.copy(m);
  bowBlade.matrixWorldNeedsUpdate = true;
  bowBlade.visible = true;
  return path;
}

const HN = 260, hg = new T.BufferGeometry(), hp = new Float32Array((HN + 1) * 12), hn = new Float32Array((HN + 1) * 12), hi = [];
for (let i = 0; i < HN; i++) {
  const a = i * 4;
  hi.push(a, a + 4, a + 1, a + 1, a + 4, a + 5, a + 2, a + 6, a + 3, a + 3, a + 6, a + 7);
}
hg.setAttribute("position", new T.BufferAttribute(hp, 3).setUsage(T.DynamicDrawUsage));
hg.setAttribute("normal", new T.BufferAttribute(hn, 3).setUsage(T.DynamicDrawUsage));
hg.setIndex(hi);
export const hill = new T.Mesh(hg, new T.MeshStandardMaterial({ color: C.red, roughness: 0.5, envMapIntensity: 0.3, side: T.DoubleSide }));
hill.receiveShadow = true;
hill.frustumCulled = false;
export function setHill(Y, x0, x1, zf) {
  for (let i = 0; i <= HN; i++) {
    const x = mix(x0, x1, i / HN), y = Y(x), d = (Y(x + 0.02) - Y(x - 0.02)) / 0.04, l = Math.hypot(d, 1);
    hp.set([x, y - 14, zf, x, y, zf, x, y, zf, x, y, -1.1], i * 12);
    hn.set([0, 0, 1, 0, 0, 1, -d / l, 1 / l, 0, -d / l, 1 / l, 0], i * 12);
  }
  hg.attributes.position.needsUpdate = hg.attributes.normal.needsUpdate = true;
  hill.visible = true;
}

const triShape = (r, rr) => {
  const s = new T.Shape(), v = [90, 210, 330].map((d) => [Math.cos((d * Math.PI) / 180) * (r - 2 * rr), Math.sin((d * Math.PI) / 180) * (r - 2 * rr)]);
  v.forEach(([x, y], i) => s.absarc(x, y, rr, ((30 + i * 120) * Math.PI) / 180, ((150 + i * 120) * Math.PI) / 180));
  return s;
};
def("s-disc", "sheet", slab(disc(1), 0.1, 0.015, 0, 64), 16);
def("s-rim", "enamel", slab(disc(1.07), 0.08, 0.015, 0, 64), 16);
def("s-tri", "sheet", slab(triShape(1.3, 0.13), 0.1, 0.015, 0, 14), 16);
const border = triShape(1.22, 0.11);
border.holes.push(new T.Path(triShape(0.92, 0.07).getPoints(14)));
def("s-triB", "enamel", slab(border, 0.03, 0, 0.1, 14), 16);
def("s-bang", "enamel", slab([shape([[-0.11, 0.42], [0.11, 0.42], [0.06, -0.1], [-0.06, -0.1]]), disc(0.095, 0, 0, -0.27)], 0.03, 0, 0.1), 16);
def("s-bolt", "enamel", slab(shape([[0.12, 0.5], [-0.16, 0.02], [0.02, 0.05], [-0.1, -0.24], [-0.17, -0.2], [-0.07, -0.42], [0.1, -0.22], [0.02, -0.23], [0.18, 0.18], [0, 0.14]]), 0.03, 0, 0.1), 16);
def("s-blade", "enamel", slab(bladeShape(8, 0.42, 0.13), 0.03, 0, 0.1), 16);
const bar = [[-0.72, 0.12], [0.72, 0.12], [0.72, -0.12], [-0.72, -0.12]].map(([x, y]) => [(x + y) * Math.SQRT1_2, (y - x) * Math.SQRT1_2]);
def("s-ring", "enamel", slab([disc(0.98, 0.76), shape(bar)], 0.03, 0, 0.14, 48), 16);
def("s-stop", "enamel", slab(round(1.3, 0.36, 0.02), 0.03, 0, 0.1), 16);
def("s-saw", "enamel", slab([shape([...teethEdge(-0.36, 0.62, 7, 0.1, -0.12), [0.62, 0], [-0.36, 0.16]]), (() => {
  const g = round(0.34, 0.42, 0.1, -0.46, 0.04);
  g.holes.push(new T.Path(round(0.14, 0.22, 0.05, -0.48, 0.04).getPoints(6)));
  return g;
})()], 0.03, 0, 0.1), 16);
def("s-face", "enamel", slab([disc(0.42, 0, 0, 0.12), (() => {
  const s = new T.Shape();
  s.moveTo(-0.62, -0.72).quadraticCurveTo(-0.6, -0.36, -0.2, -0.38).lineTo(0.2, -0.38).quadraticCurveTo(0.6, -0.36, 0.62, -0.72).quadraticCurveTo(0.3, -0.93, 0, -0.93).quadraticCurveTo(-0.3, -0.93, -0.62, -0.72);
  return s;
})()], 0.03, 0, 0.1, 32), 16);
def("s-gog", "enamel", slab(poly(goggles).map((s) => shape(s.getPoints(8).map((p) => [p.x * 0.6, p.y * 0.6 + 0.15]))), 0.03, 0, 0.14), 16);
def("s-ears", "enamel", slab([round(0.16, 0.34, 0.07, -0.43, 0.08), round(0.16, 0.34, 0.07, 0.43, 0.08), (() => {
  const s = new T.Shape();
  s.absarc(0, 0.14, 0.56, 0, Math.PI).absarc(0, 0.14, 0.48, Math.PI, 0, true);
  return s;
})()], 0.03, 0, 0.14, 24), 16);
def("s-cup", "enamel", slab([shape([[-0.36, 0.3], [0.26, 0.3], [0.16, -0.42], [-0.26, -0.42]]), (() => {
  const s = disc(0.2, 0.11, 0.28, 0.04);
  return s;
})()], 0.03, 0, 0.1), 16);

const KIND = {
  bril: (k) => (put("s-rim", C.white, k), put("s-disc", C.blue, k), put("s-face", C.white, k), put("s-gog", C.blue, k)),
  oor: (k) => (put("s-rim", C.white, k), put("s-disc", C.blue, k), put("s-face", C.white, k), put("s-ears", C.blue, k)),
  let: (k) => (put("s-tri", C.yellow, k), put("s-triB", C.black, k), put("s-bang", C.black, k)),
  bolt: (k) => (put("s-tri", C.yellow, k), put("s-triB", C.black, k), put("s-bolt", C.black, k)),
  blade: (k) => (put("s-tri", C.yellow, k), put("s-triB", C.black, k), put("s-blade", C.black, k)),
  nosaw: (k) => (put("s-disc", C.white, k), put("s-saw", C.black, k), put("s-ring", C.red, k)),
  nocup: (k) => (put("s-disc", C.white, k), put("s-cup", C.black, k), put("s-ring", C.red, k)),
  stop: (k) => (put("s-rim", C.white, k), put("s-disc", C.red, k), put("s-stop", C.white, k)),
  blank: (k) => (put("s-rim", C.white, k), put("s-disc", C.blue, k)),
};
export const SIGNS = ["let", "nosaw", "bril", "bolt", "stop", "oor", "blade", "nocup"];
export const sign = (kind, cut) => KIND[kind](cut);

const plates = new Map();
export const plate = (w, h, c, r = 0.18, cut) => {
  const n = `p-${w}-${h}-${r}`;
  if (!plates.has(n)) {
    def(n, "sheet", slab(round(w, h, r), 0.12, 0.018), 6);
    plates.set(n, 1);
  }
  put(n, c, cut);
};
export const screws = (w, h, d = 0.12) => {
  for (const [a, b] of [[-1, 1], [1, 1], [-1, -1], [1, -1]])
    G.at(() => {
      G.tr((a * w) / 2, (b * h) / 2, d);
      put("rivet", C.steel);
    });
};
export const cup = (c = C.white) =>
  G.at(() => {
    G.sc(0.9, 0.9, 3);
    put("s-cup", c);
  });
