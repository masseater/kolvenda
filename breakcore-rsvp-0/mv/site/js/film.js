import * as T from "../lib/three.js";
import { rnd, srnd, TAU, clamp, lerp, smooth, eo, wob } from "./core.js";
import { props as A, world as w, G, grouped, mtx, cloths, scene } from "./props.js";
import { C } from "./tex.js";

export const camera = new T.PerspectiveCamera(50, 16 / 9, 0.03, 90);
export const S = { aspect: 16 / 9, focus: 1 };
const v3 = (x, y, z) => new T.Vector3(x, y, z), UP = v3(0, 1, 0), tmp = v3(0, 0, 0), m4 = new T.Matrix4(), q4 = new T.Quaternion();
export const CONF = [C.red, C.milk, C.yel, C.pink, "#7a1028", "#ff8f6b"];
export const HATS = [C.red, C.yel, "#ff9db5", "#fff6ef"];
export const SEAT = ["#fff3e8", "#c8102e", "#f29bb0", "#6e1626"];

export function cam(px, py, pz, tx, ty, tz, fov = 50, roll = 0) {
  const k = clamp(1.62 / S.aspect, 1, 2.1);
  camera.fov = (Math.atan(Math.tan((fov * Math.PI) / 360) * k) * 360) / Math.PI;
  camera.aspect = S.aspect;
  camera.position.set(px, py, pz);
  camera.up.set(0, 1, 0);
  camera.lookAt(tx, ty, tz);
  if (roll) camera.rotateZ(roll);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  S.focus = tmp.set(px - tx, py - ty, pz - tz).length();
  S.tgt = [tx, ty, tz];
}
export function flash(k = 1, { ox = -0.24, oy = 0.3, col = "#fff1e6", amb = 0.26, env = 0.5, ang = 0.95, pen = 0.5 } = {}) {
  const L = w.L, f = L.flash;
  k *= 1.45;
  f.position.set(ox, oy, 0).applyMatrix4(camera.matrixWorld);
  f.target.position.set(...S.tgt);
  f.color.set(col);
  f.angle = ang;
  f.penumbra = pen;
  f.intensity = k * 3.4 * Math.max(0.05, S.focus ** 2);
  f.target.updateMatrixWorld();
  L.a.intensity = L.b.intensity = 0;
  L.hemi.color.set("#ffe2dc");
  L.hemi.groundColor.set("#8a3a40");
  L.hemi.intensity = amb;
  scene.environmentIntensity = env;
}
export function candle(px, py, pz, tx, ty, tz, k, { a, b, amb = 0.05, env = 0.08, col = "#ff9a52", ang = 1.25 } = {}) {
  const L = w.L, f = L.flash;
  f.position.set(px, py, pz);
  f.target.position.set(tx, ty, tz);
  f.target.updateMatrixWorld();
  f.color.set(col);
  f.angle = ang;
  f.penumbra = 1;
  f.intensity = k;
  L.a.intensity = L.b.intensity = 0;
  if (a) L.a.position.set(a[0], a[1], a[2]), (L.a.intensity = a[3]), L.a.color.set(a[4] || "#ff8a3c");
  if (b) L.b.position.set(b[0], b[1], b[2]), (L.b.intensity = b[3]), L.b.color.set(b[4] || "#ff8a3c");
  L.hemi.color.set("#ff9f90");
  L.hemi.groundColor.set("#2a0610");
  L.hemi.intensity = amb;
  scene.environmentIntensity = env;
}

const TY = 0.747;
let J = null, M = 0, FL = null;
export const place = (pool, id, x, y, z, rx, ry, rz, s, c, h = 0.03, lay = 0) => {
  let X = x, Y = y, Z = z, a = rx, b = ry, d = rz;
  if (J) {
    const t = J.t - rnd(id, 1) * 0.02 - (J.wave ? Math.abs(x - J.wave[0]) * J.wave[1] : 0);
    if (t > 0) {
      const u = J.a * (0.7 + 0.65 * rnd(id, 2)), q = Math.max(0, u * t - 4.9 * t * t);
      Y += q;
      X += srnd(id, 3) * q * 0.5;
      Z += srnd(id, 4) * q * 0.5;
      a += srnd(id, 5) * q * 5;
      b += srnd(id, 6) * q * 5;
      d += srnd(id, 7) * q * 5;
    }
  }
  if (FL) {
    const t = FL.t, k = smooth(0, 1, t * 0.5 - rnd(id, 8) * 0.7), im = FL.im;
    Y += k * (0.25 + 0.95 * rnd(id, 9)) + wob(t * 0.5, id) * 0.06 * k;
    X += k * (srnd(id, 10) * 0.35 + (X - 0) * 0.16) + wob(t * 0.4, id + 5) * 0.08 * k;
    Z += k * (srnd(id, 11) * 0.45 + Z * 0.5) + wob(t * 0.45, id + 9) * 0.08 * k;
    a += k * (srnd(id, 12) * t * 0.5 + im * srnd(id, 15) * 0.5);
    b += k * (srnd(id, 13) * t * 0.5 + im * srnd(id, 16) * 0.5);
    d += k * (srnd(id, 14) * t * 0.5 + im * srnd(id, 17) * 0.5);
  }
  if (M > 0) {
    const k = clamp(M * 1.5 - rnd(id, 20) * 0.5), e = k * k * (3 - 2 * k), up = Math.sin(e * Math.PI) * 0.5 * (M < 1 ? 1 : 0);
    X += srnd(id, 21) * 0.22 * e;
    Z += srnd(id, 22) * 0.1 * e;
    Y += up + (lay ? h * e : 0);
    if (lay) (a += (Math.PI / 2 + 0.06) * e), (b += rnd(id, 23) * TAU * e);
    else (b += srnd(id, 24) * 1.4 * e), (a += srnd(id, 25) * 0.12 * e);
  }
  pool.add(X, Y, Z, a, b, d, s, c);
};
export const flame = (x, y, z, s, on = 1) => on > 0.02 && A.flame.add(x, y + 0.3 * s * (on - 1), z, 0, 0, 0, s * on);

export function cakeAt(x, y, z, o = {}) {
  const { boom = 0, s = 1, lit = 1, id = 900, eaten = 0, zero = 1, num = "#c8102e", mess = 0 } = o, e = boom ? (1 - Math.exp(-5 * boom)) / 5 : 0, g = boom * boom * 3.2;
  if (!boom && !o.bare) A.plate.add(x, y - 0.012, z, 0, 0, 0, [1.75 * s, 0.8, 1.75 * s]);
  for (let i = 0; i < 8; i++) {
    if (i < eaten) continue;
    const a = ((i + 0.5) / 8) * TAU, v = 2.4 + rnd(id + i) * 2.6, d = e * v + mess * 0.09 * rnd(id + i, 7), h = e * (2.6 + 3.4 * rnd(id + i, 1)) - g;
    const wx = x + Math.sin(a) * d, wy = Math.max(y, y + h), wz = z + Math.cos(a) * d, r = boom * 9;
    const rx = srnd(id + i, 2) * r + mess * srnd(id + i, 8) * 0.3, rz = srnd(id + i, 3) * r + mess * srnd(id + i, 9) * 0.25;
    A.wedge.add(wx, wy, wz, rx, a, rz, s);
    A.cut.add(wx, wy, wz, rx, a, rz, s);
    const kk = boom ? 1 : 0;
    for (let j = 0; j < 2; j++) {
      const b = ((i + 0.25 + j * 0.5) / 8) * TAU, q = kk * e * (2.5 + rnd(id + i * 2 + j, 4) * 5), R = 0.135 * s;
      const px = x + Math.sin(b) * (R + q) + mess * srnd(i * 2 + j, 5) * 0.03, pz = z + Math.cos(b) * (R + q) + mess * srnd(i * 2 + j, 6) * 0.03, py = y + 0.115 * s + kk * (e * (3 + 5 * rnd(id + i * 2 + j, 5)) - g);
      const t = boom * srnd(i + j, 6) * 16;
      if (j) A.berry.add(px, py + 0.022 * s, pz, t, 0, t * 0.7 + mess * srnd(i, 4), s), A.leaf.add(px, py + 0.022 * s, pz, t, 0, t * 0.7 + mess * srnd(i, 4), s);
      else A.swirl.add(px, py, pz, t, b, 0, s * 1.05);
    }
  }
  if (boom) {
    for (let i = 0; i < 90; i++) {
      const a = rnd(i, 31) * TAU, v = 1 + rnd(i, 32) * 8, h = 1.5 + rnd(i, 33) * 8, r = (0.003 + 0.013 * rnd(i, 34) ** 3) * s;
      A.drop.add(x + Math.sin(a) * e * v, y + 0.08 + e * h - g, z + Math.cos(a) * e * v, 0, a, 0, [r, r * (1 + rnd(i, 35)), r], i % 4 ? "#fff6ee" : "#d3122c");
    }
  }
  const cy = y + 0.112 * s + (boom ? e * 5.5 - g : 0), cr = boom * 5;
  if (zero) {
    if (S.one) A.candle.add(x, cy - 0.005, z, cr * 0.6, 0, cr, [2.2 * s, 1.06 * s, 2.2 * s]);
    else A.wax.add(x, cy, z, cr * 0.6, o.turn || 0, cr, 1.35 * s, num);
    A.wick.add(x, cy - 0.004 * s, z, cr * 0.6, 0, cr, s);
    if (!boom) flame(x, cy + 0.118 * s, z, 0.075 * s, lit);
  }
  return cy + 0.09 * s;
}

export const seat = (i) => {
  const s = i < 6 ? -1 : 1, k = i % 6;
  return [-1.6 + k * 0.64, s];
};
export function party(o = {}) {
  const { jump = 0, tau = 0, wave = null, chairs = 0, cake = {}, noCake, mess = 0, float = null, room = true, table = true, seats = 12, chairN = 12, hats = 1, cards = 1, balloons = 1, zero = 1, gifts = 1, poppers = 1, phone = 1, forks = 1, hop = null } = o;
  w.room.visible = room;
  cloths.room.visible = table;
  J = jump ? { a: jump, t: tau, wave } : null;
  M = mess;
  FL = float;
  for (let i = 0; i < 12; i++) {
    const [x, s] = seat(i), id = i * 10;
    if (i < seats) {
      place(A.plate, id, x, TY, s * 0.29, 0, 0, 0, 1);
      place(A.cup, id + 1, x + 0.19, TY, s * 0.19, 0, i, 0, 1, null, 0.036, 1);
      if (!jump && !mess && !float) A.juice.add(x + 0.19, TY, s * 0.19);
      if (hats) {
        const c = HATS[(i * 5 + 1) % 4], J0 = J;
        place(A.hat, id + 2, x, TY + 0.012, s * 0.29, 0, i * 2, 0, 1, c, 0.05, 1);
        place(A.pom, id + 2, x, TY + 0.012, s * 0.29, 0, i * 2, 0, 1, i % 2 ? C.milk : C.yel, 0.05, 1);
        J = J0;
      }
      if (cards) place(A.card.HOLE, id + 3, x - 0.02, TY, s * 0.11, 0, 0, 0, 1);
      if (forks) place(A.fork, id + 4, x - 0.15, TY + 0.004, s * 0.36, s < 0 ? Math.PI / 2 : -Math.PI / 2, 0, 0, 1);
    }
    if (i < chairN) {
      const c = SEAT[(i * 3 + (i > 5 ? 1 : 0)) % 4], ry = s < 0 ? 0 : Math.PI, z = s * 0.82;
      if (hop) {
        const q = Math.max(0, hop[0] * (0.6 + 0.8 * rnd(i, 41)) * hop[1] - 4.9 * hop[1] ** 2);
        A.chair.add(x + srnd(i, 42) * q * 0.4, q, z + s * q * 0.3, srnd(i, 43) * q * 2.4, ry + srnd(i, 44) * q * 2, srnd(i, 45) * q * 2.4, 1, c);
      } else if (mess > 0 && rnd(i, 46) > 0.35 && i !== o.keep) {
        const e = smooth(0, 1, clamp(mess * 1.5 - rnd(i, 47) * 0.5)), k = e * (Math.PI / 2 - 0.12);
        A.chair.add(x + srnd(i, 48) * 0.2 * e, 0.235 * e + Math.sin(e * Math.PI) * 0.3 * (mess < 1), z + s * (0.42 + 0.25 * rnd(i, 49)) * e, -k, ry + srnd(i, 50) * 0.9 * e, 0, 1, c);
      } else if (float) place(A.chair, 300 + i, x, 0, z, 0, ry, 0, 1, c);
      else A.chair.add(x, 0, z, 0, ry + srnd(i, 51) * 0.1, 0, 1, c);
    }
  }
  if (!noCake) {
    if (float) {
      const k = smooth(0, 1, float.t * 0.35), y = TY + 0.5 * k + wob(float.t * 0.5, 2) * 0.05;
      grouped(mtx(0, y, 0, wob(float.t * 0.3, 4) * 0.35 * k, float.t * 0.12, wob(float.t * 0.3, 8) * 0.35 * k), () => cakeAt(0, 0, 0, { ...cake }));
      const [fx, fy, fz] = [0, y, 0];
      S.cake = [fx, fy, fz];
    } else {
      const t = tau - 0.01, q = J && t > 0 ? Math.max(0, jump * 0.8 * t - 4.9 * t * t) : 0;
      cakeAt(0, TY + 0.014 + q, 0, { mess, ...cake });
    }
  }
  if (gifts)
    for (const [i, x, z, r, s] of [[0, -0.98, 0.02, 0.4, 1], [1, 1.0, -0.03, -0.3, 0.85]]) {
      if (o.gift === i) A.gift.add(x, TY, z, 0, r, 0, s);
      else place(A.gift, 500 + i, x, TY, z, 0, r, 0, s), place(A.lid, 500 + i, x, TY + 0.122 * s * 1, z, 0, r, 0, s);
    }
  if (poppers) for (let i = 0; i < 3; i++) place(A.popper, 520 + i, -0.42 + i * 0.92, TY + 0.03, i % 2 ? 0.05 : -0.05, Math.PI / 2, i * 2.2, 0, 1, C.milk, 0);
  if (phone) place(A.phone, 540, 0.62, TY, 0.43, 0, 0.5, 0, 1), place(A.screen, 540, 0.62, TY, 0.43, 0, 0.5, 0, 1);
  if (balloons)
    for (let i = 0; i < 9; i++) {
      const L = i < 5, bx = (L ? -2.62 : 2.55) + srnd(i, 61) * 0.3, bz = (L ? -1.25 : -1.3) + srnd(i, 62) * 0.24, by = 1.5 + rnd(i, 63) * 0.75 + (float ? smooth(0, 1, float.t * 0.2) * 0.2 : 0);
      A.balloon.add(bx, by, bz, srnd(i, 64) * 0.2, i, srnd(i, 65) * 0.25, 1, [C.red, "#ffb3c4", C.milk, C.yel, "#8d1230"][i % 5]);
      A.string.add(bx, by - 0.18, bz, 0, 0, 0, [1, by - 0.2, 1]);
    }
  if (zero) {
    const z = o.zeroAt || [-0.02, 1.52, -1.42, 0, 0, 0, 1.15];
    A.zero.add(...z.slice(0, 6), z[6]);
    if (!o.zeroAt) A.string.add(-0.02, 1.52 - 0.44, -1.42, 0, 0, 0, [1.4, 1.1, 1]);
  }
  J = FL = null;
  M = 0;
}
export const jig = (m) => (J = m);

export function burst(o, d, spread, tau, n, seed = 0, speed = 9, { drag = 3.4, size = 1, floor = 0.01, g = 0.9 } = {}) {
  const D = v3(...d).normalize(), R = v3(D.z, D.x, D.y).cross(D).normalize(), U = R.clone().cross(D), e = (1 - Math.exp(-drag * tau)) / drag;
  for (let i = 0; i < n; i++) {
    const a = rnd(i, seed + 1) * TAU, r = Math.sqrt(rnd(i, seed + 2)) * spread, s = speed * (0.18 + 0.9 * rnd(i, seed + 3)) * e, cx = Math.cos(a) * r, cy = Math.sin(a) * r;
    const y = o[1] + (D.y + R.y * cx + U.y * cy) * s - g * tau * tau;
    A.paper.add(o[0] + (D.x + R.x * cx + U.x * cy) * s, Math.max(floor, y), o[2] + (D.z + R.z * cx + U.z * cy) * s, rnd(i, seed + 4) * 9 + tau * (6 + 14 * rnd(i, seed + 5)), rnd(i, seed + 6) * 9 + tau * 7, rnd(i, seed + 7) * 9, size * (0.7 + 0.8 * rnd(i, seed + 8)), CONF[(rnd(i, seed + 9) * CONF.length) | 0]);
  }
}
export function stream(o, d, spread, tau, n, seed = 0, len = 1.3) {
  const e = 1 - Math.exp(-7 * tau);
  for (let i = 0; i < n; i++) {
    const a = rnd(i, seed + 21) * TAU, r = spread * (0.3 + 0.7 * rnd(i, seed + 22)), D = v3(d[0] + Math.cos(a) * r, d[1] + Math.sin(a) * r * 0.8, d[2] + Math.sin(a + 1) * r).normalize(), L = len * (0.5 + 0.6 * rnd(i, seed + 23)) * e;
    q4.setFromUnitVectors(UP, D);
    m4.compose(tmp.set(...o), q4, v3(0.6 + 0.5 * rnd(i, 5), Math.max(0.01, L), 0.6 + 0.5 * rnd(i, 5)));
    A.stream.mat(m4, CONF[i % 4]);
  }
}
export const splash = (x, y, z, tau, seed = 0, n = 34, k = 1) => {
  for (let i = 0; i < n; i++) {
    const a = rnd(i, seed + 1) * TAU, u = (1.1 + rnd(i, seed + 2) * 1.9) * k, r = rnd(i, seed + 3) * 0.55 * k, t = tau, s = 0.002 + 0.0085 * rnd(i, seed + 4) ** 2.6;
    A.drop.add(x + Math.cos(a) * r * t + Math.cos(a) * 0.02, y + u * t - 4.9 * t * t, z + Math.sin(a) * r * t + Math.sin(a) * 0.02, 0, 0, 0, [s, s * (1 + u * 0.4 * (1 - t * 2)), s], "#b80a24");
  }
  const h = Math.max(0, 1.7 * k * tau - 4.9 * tau * tau);
  A.drop.add(x, y + h * 0.7, z, 0, 0, 0, [0.013, 0.016 + h * 0.16, 0.013], "#b80a24");
};
const popAt = (x, y, z, d, c) => {
  q4.setFromUnitVectors(UP, v3(...d).normalize());
  m4.compose(tmp.set(x, y, z), q4, v3(1, 1, 1));
  A.popper.mat(m4, c || "#ffffff");
};

export const SHOTS = {
  K0: (t, v) => (cam(-2.35, 1.0 + v * 0.1, 0.1 + v * 0.3, 0.2, 0.93, 0, 66, 0.05 * v), party({ jump: 2.5, tau: t }), flash(0.32)),
  K16: (t, v) => (cam(-0.35 + v * 0.7, 0.98, 1.32, -0.3 + v * 0.5, 0.92, 0.1, 46, v * 0.06), party({ jump: 2.3, tau: t }), [-0.77, -0.13, 0.51].forEach((x, i) => splash(x, TY + 0.07, 0.19, t, i * 5, 30, 0.95)), flash(0.95)),
  K32: (t, v) => (cam(0.02, 2.42, 0.02 + v * 0.08, 0, 0.75, 0, 58, v * 0.5), party({ jump: 2.9, tau: t, balloons: 0, zero: 0 }), flash(0.62, { oy: 0.3 })),
  K42: (t, v) => (cam(-1.9 + v * 0.4, 0.14, 2.3, 0.1, 0.62, 0, 62, v * 0.05), party({ jump: 2.2, tau: t, hop: [2.0, t] }), flash(0.55)),
  K18: (t, v) => (cam(0.35 + v * 0.3, 1.02, 0.82, 0, 0.89, 0, 36, v * 0.08), party({ jump: 2.0, tau: t }), flash(1.0)),
  K34: (t, v) => (cam(2.5, 2.25, 2.7, -0.35, 0.78, -0.2, 54, v * 0.03), party({ jump: 2.6, tau: t, hop: [1.7, t] }), flash(0.72)),
  k11: (t, v) => (cam(0.38 + v * 0.05, 0.93, 0.62, 0.51, 0.87, 0.19, 34, v * 0.1), party({ jump: 1.3, tau: t }), splash(0.51, TY + 0.075, 0.19, t, 3, 60, 1.05), flash(1.1)),
  k27: (t, v) => (cam(-0.6, 0.86, 0.88, -0.32, 0.9, 0.1, 44, 0.2 * v), party({ jump: 3.0, tau: t }), flash(1.0)),
  k50: (t, v) => (cam(-1.7 + v * 0.3, 0.55, 2.35, -1.3, 0.55, 0.8, 46, 0.06), party({ hop: [2.6, t] }), flash(0.8)),
  k51: (t, v) => (cam(1.75, 0.92, 0.62, 0.6, 0.98, 0.2, 48, -0.08), party({ jump: 2.7, tau: t }), flash(0.72)),
  S4: (t, v) => {
    const y = v * 0.9;
    cam(Math.sin(y) * 2.25, 1.2 + 0.25 * Math.abs(v), Math.cos(y) * 2.05, 0, 1.18, -0.1, 58, v * 0.12);
    party({});
    [[-0.9, 0.86, 0, -0.35, 1, 0.45], [0.05, 0.98, 0.1, 0.1, 1, 0.9], [0.95, 0.86, 0, 0.5, 1, 0.3]].forEach((p, i) => {
      popAt(p[0], p[1], p[2], p.slice(3));
      const o = [p[0] + p[3] * 0.1, p[1] + 0.12, p[2] + p[5] * 0.1];
      burst(o, p.slice(3), 0.55, t, 300, i * 40, 11);
      stream(o, p.slice(3), 0.5, t, 7, i * 9, 1.25);
    });
    flash(0.5);
  },
  S20: (t, v) => (cam(0.42 * v + 0.12, 1.02 + 0.16 * Math.abs(v), 0.98, 0, 0.99, 0, 56, v * 0.14), party({ cake: { boom: t * 0.9 }, jump: 0.8, tau: t }), flash(0.95)),
  S52: (t, v) => {
    cam(-0.98 + v * 0.55, 1.06, 1.08, -0.98, 1.06, 0, 50, -v * 0.1);
    party({ gift: 0 });
    const h = 0.5 * (1 - Math.exp(-6 * t));
    A.lid.add(-0.98 + 0.25 * h, TY + 0.15 + h * 1.3, -0.05, t * 7, 0.4, t * 5);
    A.zero.add(-0.98, TY + 0.1 + h * 0.72, 0.02, 0.1, 0.5 * v + t * 1.6, 0.14 * v, 0.25 + 0.42 * (1 - Math.exp(-9 * t)));
    burst([-0.98, TY + 0.12, 0], [0, 1, 0.15], 0.75, t, 480, 5, 9);
    stream([-0.98, TY + 0.12, 0], [0, 1, 0.2], 0.7, t, 9, 3, 1.0);
    flash(0.75);
  },
  S36: (t, v) => {
    cam(-1.98, 0.97, 0.52 + v * 0.1, 0.2, 0.86, 0.16, 46, 0.05);
    party({ jump: 0.9, tau: t });
    for (let i = 0; i < 6; i++) splash(-1.41 + i * 0.64, TY + 0.07, 0.19, t, i * 7, 44, 1.15), splash(-1.41 + i * 0.64, TY + 0.07, -0.19, t, i * 7 + 3, 20, 1.1);
    flash(0.42);
  },
  S46: (t, v) => (cam(0.2, 1.28, 2.3, 0, 1.32, 0, 54, v * 0.06), party({ zeroAt: [0.0, 1.38, -1.1 + 3.6 * (1 - Math.exp(-6 * t)), 0.12, 0.35 * v + t, 0.1, 1.25] }), flash(0.55)),
  S62: (t, v) => (cam(0.5 + v, 0.3, 2.95, 0, 1.05, -0.2, 64, v * 0.05), party({ hop: [4.6, t], jump: 1.4, tau: t }), flash(0.55)),
  s12: (t, v) => {
    cam(0.05, 1.75, 0.72, 0, 1.0, 0.05, 44, v * 0.2);
    party({ cards: 0 });
    for (let i = 0; i < 18; i++) {
      const q = Math.max(0, (2 + rnd(i, 3) * 1.6) * t - 4.9 * t * t);
      A.card.HOLE.add(srnd(i, 4) * 0.7, 0.8 + q * 1.3, srnd(i, 5) * 0.4, rnd(i, 6) * 6 + t * 5, rnd(i, 7) * 6, rnd(i, 8) * 6, 1);
    }
    flash(0.95);
  },
  s28: (t, v) => {
    cam(-1.55, 1.25, 0.9, -2.35, 1.65, -1.1, 50, 0.1 * v);
    party({ balloons: 0 });
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TAU * 3, e = 1.6 * (1 - Math.exp(-6 * t)), y = srnd(i, 5);
      A.balloon.add(-2.3 + Math.cos(a) * e * 0.6, 1.6 + y * e * 0.7, -0.95 + Math.sin(a) * e * 0.5, a, a, 0, 0.9 + rnd(i) * 0.3, [C.red, "#ffb3c4", C.milk, C.yel][i % 4]);
    }
    flash(0.8);
  },
  g7: (t, v) => (cam(-0.62, 0.98, 0.5, -0.98, 0.72, -0.82, 40, 0), party(), flash(0.9)),
  g9: (t, v) => (cam(-2.35, 0.98, -1.12, 1.2, 0.55, -0.72, 44, 0), party(), flash(0.3)),
  g23: (t, v) => (cam(-0.32 + v * 0.1, 1.03, 0.78, -0.32, 0.83, 0.29, 34, v * 0.08), party(), flash(1.0)),
  g25: (t, v) => (cam(0.34, 0.86, 0.47, 0.3, 0.793, 0.11, 24, v * 0.05), party(), flash(1.2)),
  g39: (t, v) => (cam(2.15, 0.62, 1.55, 2.68, 0.03, 2.05, 34, 0.04), party(), A.shoe.add(2.68, 0.012, 2.05, 0, -1.9, 0), flash(1.0)),
  g41: (t, v) => (cam(0.6, 1.08, 0.66, 0.63, 0.75, 0.43, 32, 0.1 + v * 0.05), party(), flash(0.8)),
  g49: (t, v) => (cam(2.5, 1.7, -0.45, 2.86, 1.78, -1.72, 26, v * 0.05), party(), flash(0.85)),
  g55: (t, v) => (cam(0.72, 0.92, 0.5, 0.51, 0.79, 0.19, 28, 0), party(), flash(1.1)),
  g57: (t, v) => (cam(0.95, 1.5, 0.35, 1.55, 1.52, -1.75, 40, 0), party(), A.puff.add(1.26, 1.51, -1.7, 0, 0, 0, 0.55, "#fff3e0"), A.puff.add(1.26, 1.51, -1.7, 0, 0, 0, 0.12, "#ffffff"), flash(0.75)),
  h6: (t, v) => (cam(-0.25, 0.83, 0.62, -0.47, 0.752, 0.29, 24, 0.3), party(), flash(1.15)),
  h8: (t, v) => (cam(0.1, 0.99, 0.42, 0, 0.93, 0, 24, 0), party(), flash(1.15)),
  h22: (t, v) => (cam(-0.12, 0.95, 0.34, -0.06, 0.885, 0.1, 26, 0.12), party(), flash(1.2)),
  h24: (t, v) => (cam(-1.6 + v * 0.5, 1.6, -0.55, -1.75 + v * 0.5, 1.88, -1.72, 42, 0.04), party(), flash(0.9)),
  h30: (t, v) => (cam(-0.12, 1.42, -0.45, -0.02, 1.52, -1.42, 34, -0.06), party(), flash(0.85)),
  h38: (t, v) => (cam(-0.72, 0.98, 0.42, -0.97, 0.85, 0.02, 30, 0.08), party(), flash(1.1)),
  h40: (t, v) => (cam(-1.1, 0.4, 2.2, -0.7, 0, 1.5, 40, 0.1), party(), burst([-0.7, 0.02, 1.5], [0, 1, 0], 6, 3, 260, 77, 5), flash(0.9)),
  h44: (t, v) => (cam(-0.4, 0.2, 1.75, -0.32, 0.32, 0.8, 38, 0), party(), flash(0.95)),
  h54: (t, v) => (cam(-1.75, 1.55, -0.25, -2.55, 1.85, -1.25, 38, 0.05), party(), flash(0.85)),
  h56: (t, v) => (cam(1.95, 1.12, 0.95, 1.6, 0.72, 0.4, 36, -0.1), party(), flash(1.0)),
  C58: (t, v) => {
    cam(1.15, 0.42, 2.42, 0.85, 0.1, 1.55, 42, v * 0.1);
    party();
    const e = (1 - Math.exp(-5 * t)) / 5;
    for (let i = 0; i < 27; i++) {
      const a = (i / 9) * TAU + rnd(i) * 0.4, u = 1.5 + rnd(i, 2) * 4.5, h = Math.max(0, (0.6 + rnd(i, 3) * 2.6) * t - 4.9 * t * t);
      A.shard.add(0.85 + Math.cos(a) * u * e * 0.9, 0.01 + h, 1.55 + Math.sin(a) * u * e * 0.9, srnd(i, 5) * h * 20, -a, srnd(i, 6) * h * 20, 0.7 + 0.5 * rnd(i, 7));
    }
    for (let i = 0; i < 70; i++) {
      const a = rnd(i, 8) * TAU, u = rnd(i, 9) * 8, r = 0.0015 + 0.004 * rnd(i, 10) ** 2;
      A.drop.add(0.85 + Math.cos(a) * u * e, 0.01 + Math.max(0, rnd(i, 11) * 3 * t - 4.9 * t * t), 1.55 + Math.sin(a) * u * e, 0, 0, 0, r, "#fff6ee");
    }
    flash(1.0);
  },
};
export const shotName = (h) => h.c + h.i;
export function photo(h, u, o = {}) {
  const r = 2 ** (h.semi / 12), f = h.n > 1 ? h.id - h.k : h.id, v = srnd(f, 91) * (h.c === "S" ? 1 : 0.8);
  const tau = o.tau ?? (h.rev ? 0.3 - u * 1.2 : 0.075 + (h.n > 2 ? (h.k / h.n) * 0.22 : 0) + u * r * 0.85);
  SHOTS[shotName(h)](Math.max(0.005, tau), v, h);
  if (o.orbit) {
    const p = camera.position, [x, y, z] = S.tgt, a = o.orbit, dx = p.x - x, dz = p.z - z, k = o.dist ?? 1;
    const f0 = camera.fov;
    cam(x + (dx * Math.cos(a) - dz * Math.sin(a)) * k, y + (p.y - y) * k + (o.lift || 0), z + (dx * Math.sin(a) + dz * Math.cos(a)) * k, x, y, z, 50, o.roll || 0);
    camera.fov = f0;
    camera.updateProjectionMatrix();
    flash(o.k ?? 0.7);
  }
  const zm = (o.zoom ?? 1) * (h.n > 1 ? 1 + 0.34 * (h.k / h.n) : 1) * (1 + u * 0.18);
  if (zm !== 1) (camera.zoom = zm), camera.updateProjectionMatrix(), (camera.zoom = 1);
}
