import { D, LEN, barAt, tOf, smooth, clamp, lerp, rnd, hit, find } from "./time.js";
import { dist, distB, camera, HOME } from "./move.js";
import { Engine, lin } from "./gl.js";
import { buildAtlas, drawLed, LINES } from "./atlas.js";
import { build, paths, park, trains, REG, SLP, YT, HALT } from "./world.js";
import { drawHer, drawMist, ink } from "./her.js";

const PAL = [
  [0, "#04071c", "#101d52", 7, "#1c2a5c", "#10142c", "#8fa6ff", 0.1, 0.0017, 1, "#141a33"],
  [31.9, "#04071c", "#101d52", 7, "#1c2a5c", "#10142c", "#8fa6ff", 0.1, 0.0017, 1, "#141a33"],
  [33, "#050a2a", "#24429e", 6.2, "#26345f", "#121729", "#8fa6ff", 0.3, 0.0015, 1, "#0e1225"],
  [76, "#050a2a", "#24429e", 6.2, "#26345f", "#121729", "#8fa6ff", 0.3, 0.0015, 1, "#0e1225"],
  [82, "#040718", "#16235e", 7, "#1a2654", "#0c1128", "#8fa6ff", 0.08, 0.0018, 0.8, "#0e1330"],
  [83.8, "#b3170f", "#ff6a3a", 4.2, "#8c2a24", "#3a1016", "#ffb27a", 0.75, 0.0016, 0.9, "#3a1219"],
  [96, "#c01f13", "#ff7a42", 3.8, "#9c3427", "#42141a", "#ffb27a", 0.95, 0.0015, 0.8, "#40151b"],
  [104, "#c8281a", "#ff8a4c", 3.4, "#a8402f", "#4a1a1e", "#ffc08a", 1.15, 0.0015, 0.6, "#471a1e"],
  [111, "#d2442c", "#ffa968", 3.0, "#b06048", "#5a2c2a", "#ffd3a0", 1.35, 0.0014, 0.35, "#5a2f2b"],
  [116.5, "#8fb0cf", "#ffe2bd", 3.2, "#9fa8b8", "#7a706c", "#ffe6c4", 1.35, 0.0013, 0.08, "#8d8378"],
  [122, "#a9c4da", "#fff0d6", 3.0, "#b4bcc6", "#8f877f", "#fff0d8", 1.45, 0.0012, 0, "#a0968a"],
  [131, "#a9c4da", "#fff0d6", 3.0, "#b4bcc6", "#8f877f", "#fff0d8", 1.45, 0.0012, 0, "#a0968a"],
].map(([b, a, c, k, d, e, f, g, h, w, gr]) => [b, ...lin(a), ...lin(c), k, ...lin(d), ...lin(e), ...lin(f).map((v) => v * g), h, w, ...lin(gr)]);
const palette = (b) => {
  const i = clamp(find(PAL, b, (v) => v[0]), 0, PAL.length - 2), p = PAL[i], q = PAL[i + 1], u = clamp((b - p[0]) / (q[0] - p[0]));
  const v = p.map((x, j) => lerp(x, q[j], u)).slice(1), s = (a, n = 3) => v.slice(a, a + n);
  return { zen: s(0), hor: s(3), k: v[6], ambS: s(7), ambG: s(10), key: s(13), fog: v[16], win: v[17], ground: s(18) };
};
const TALK = [[D.ann[0][1], "まもなく3番線に"], [2.75, "快速特急"], [3.75, "車庫行きが"], [4.85, "まいります"], [6.3, "快速特急車庫"], [34.29, "黄色い線の内側へ"], [39.4, "快速特急車庫"], [41.43, "ドアが閉まります"], [44.3, "快速特急車庫"], [91.42, null], [114.29, "途中の駅には"], [118.55, "止まりません"], [120.6, "快速特急車庫"], [tOf(104), null], [tOf(108), "快速特急車庫"], [167.6, "終点　車庫"], [173.5, "ご乗車ありがとう"], [178.6, "車庫"]];
const lyric = (t) => {
  const i = find(D.line, t, (l) => l[0] - 0.03);
  if (i < 0) return null;
  const [s, m] = LINES[i % 16], n = D.line[i][3];
  return { s, a: m.map((k) => (t >= n[Math.min(k, n.length - 1)] - 0.02 ? 1 : 0)) };
};
const leds = (t) => {
  const b = barAt(t), sing = (b >= 63.98 && b < 80) || (b >= 103.98 && b < 108), l = sing && lyric(t);
  const i = find(TALK, t, (v) => v[0] - 0.02);
  return [l || { s: i < 0 ? "3番線" : TALK[i][1] || "" }, l || { s: "回送" }];
};
const face = (t) => {
  const b = barAt(t);
  const blink = [23.2, 25.1, 26.8, 66, 70.35, 72.2, 74.2, 78, 104.3, 107.45].reduce((a, k) => Math.max(a, 1 - clamp(Math.abs(b - k) / 0.075)), 0);
  let open = 0.07, look = [0.1, 0.8], smile = 0, mouth = 0, nod = 1, hand = null;
  if (b >= 63 && b < 100) {
    const up = smooth(69.28, 69.5, b), wr = smooth(74.9, 75.05, b) * (1 - smooth(75.7, 75.95, b));
    open = lerp(0.07, 1, up) - wr * 0.28;
    look = [lerp(0.1, 0, up) + clamp((distB(b) - dist(b)) * -0.5, -1, 1) * up - wr * 0.25, lerp(0.75, 0, up) + wr * 0.8];
    nod = 1 - up + wr * 0.5;
    smile = smooth(70.7, 71.1, b) * 0.45 * (1 - wr * 0.4);
    mouth = smooth(74.28, 74.42, b) * (1 - smooth(74.68, 74.82, b));
  } else if (b >= 100) {
    const wr = smooth(105.2, 105.36, b) * (1 - smooth(107.14, 107.3, b));
    open = 1 - wr * 0.3;
    look = [-0.3 * wr + 0.5 * wr * smooth(105.4, 107.1, b), wr * 0.85];
    nod = wr * 0.55;
    mouth = smooth(104.55, 104.7, b) * (1 - smooth(105.02, 105.14, b));
    smile = Math.max(wr * 0.35, smooth(107.25, 107.5, b));
  }
  const p = ink(b);
  if (p.lift > 0) hand = [lerp(700, p.at[0] + 222, p.lift), lerp(1190, p.at[1] + 48, p.lift)];
  return { open: open * (1 - blink) + 0.02, look, smile, mouth, nod, hand, back: b < 63.6 && b > 48 };
};
const mul = (a, b) => {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k];
  return o;
};
export class View {
  constructor(cv) {
    this.E = new Engine(cv);
    this.atlas = this.E.texture(buildAtlas());
    this.M = build(this.E);
    this.P = paths();
    park();
    this.led = this.E.texture(drawLed([{ s: "" }, { s: "" }]));
    this.herT = this.E.texture(drawHer(face(0)));
    this.mistT = this.E.texture(drawMist(110));
    this.sub = 8;
    this.shutter = 1 / 80;
  }
  dynamic(t) {
    const E = this.E, up = (k, c) => c && E.texture(c, this[k]);
    up("led", drawLed(leds(t)));
    const b = barAt(t);
    if ((b > 16 && b < 34) || (b > 55 && b < 81) || (b > 103 && b < 116.5)) up("herT", drawHer(face(t)));
    up("mistT", drawMist(b));
  }
  matrix(c, jx, jy) {
    const { w, h } = this.E, asp = w / h, r = Math.PI / 180;
    let f = Math.tan((c.fov * r) / 2);
    if (asp < 1.45) f *= 1.45 / Math.max(asp, 0.62);
    const inCar = Math.abs(c.x) < 1.6 || c.b > 15;
    const n = inCar ? 0.05 : 0.2, z = 3200;
    const pr = new Float32Array([1 / (f * asp), 0, 0, 0, 0, 1 / f, 0, 0, jx, jy, -(z + n) / (z - n), -1, 0, 0, (-2 * z * n) / (z - n), 0]);
    const y = c.yaw * r, p = c.pitch * r, o = c.roll * r;
    const F = [Math.sin(y) * Math.cos(p), Math.sin(p), -Math.cos(y) * Math.cos(p)];
    const R0 = [Math.cos(y), 0, Math.sin(y)];
    const U0 = [R0[1] * F[2] - R0[2] * F[1], R0[2] * F[0] - R0[0] * F[2], R0[0] * F[1] - R0[1] * F[0]];
    const R = R0.map((v, i) => v * Math.cos(o) + U0[i] * Math.sin(o)), U = U0.map((v, i) => v * Math.cos(o) - R0[i] * Math.sin(o));
    return mul(pr, new Float32Array([R[0], U[0], -F[0], 0, R[1], U[1], -F[1], 0, R[2], U[2], -F[2], 0, 0, 0, 0, 1]));
  }
  scene(t, jx, jy, u) {
    const { E, M, P } = this, gl = E.gl, c = camera(t), b = c.b, pal = palette(b), T = trains(t);
    u.uVP(this.matrix(c, jx, jy));
    u.uEye([c.x, c.y, c.d]);
    const calm = b > 63.6 && b < 82 || b > 104 && b < 108 || b > 117 ? 0.25 : 1;
    const top = c.pitch < -35 ? 0.2 : 1;
    const bend = b < 33 ? -0.00105 * (1 - smooth(31, 34, b)) : (Math.sin(b * 0.42 + 1.2) * 0.00055 + Math.sin(b * 0.19) * 0.00035) * smooth(33, 36, b) * calm * top * (1 - smooth(113, 118, b));
    u.uBend([bend, (b > 33 && b < 116 ? Math.sin(b * 0.31) * 0.00006 : 0) * top]);
    u.uSeg(P.seg);
    u.uTrk(P.trk);
    u.uSwing((Math.sin(t * 7.3) * 0.05 + Math.sin(t * 4.1) * 0.05) * smooth(31, 32, b) * (1 - smooth(122, 124, b)) + 0.01);
    u.uZen(pal.zen);
    u.uHor(pal.hor);
    u.uAmbS(pal.ambS);
    u.uAmbG(pal.ambG);
    u.uKey(pal.key);
    u.uSkyK(pal.k);
    u.uFog(pal.fog);
    u.uWin(pal.win);
    u.uTime(t);
    u.uPulse(hit("snare", t, 9) * (b > 36 && b < 100 ? 1 : 0));
    const rise = lerp(-1.6, 7.4, smooth(97, 116, b)) * (Math.PI / 180), az = -0.02;
    u.uSunD([Math.sin(az) * Math.cos(rise), Math.sin(rise), -Math.cos(az) * Math.cos(rise)]);
    u.uSunC(lin("#fff1cf").map((v) => v * 1.5));
    u.uSunR(b > 83 ? Math.cos(4.3 * (Math.PI / 180)) : 0);
    const inT = (d) => (d > REG.tA0 && d < REG.tA1) || (d > REG.tB0 && d < REG.tB1);
    u.uTa([T.A - 47.5, T.A + 105, T.la * (b > 114 ? 1 - smooth(114, 120, b) * 0.6 : 1), T.A]);
    u.uTb([T.B - 47.5, T.B + 105, T.B > -500 ? T.lb * (b > 114 ? 0.5 : 1) * (b > 63.05 && b < 64 ? T.la : 1) : 0, T.B]);
    u.uHead(b > 114 ? 0 : 1);
    u.uCab(c.d < T.A + 105.8 ? 1 : 0);
    const sweep = b < 4 ? -900 : b < 8 ? lerp(-140, 76, (Math.floor((b - 4) * 4 + 0.001) + 1) / 16) : 76;
    const st = [];
    for (const [d0, d1, x] of [[-150, Math.min(76, sweep), -5.1], [-150, Math.min(76, sweep), 8.7]]) st.push(d0, d1, sweep < -150 ? 0 : 1, x);
    for (const k of ["67.5", "80.5", "81.5"]) st.push(...(this.stops[k] ||= this.stopOf(+k)));
    st.push(1e8, 1e8, 0, 0);
    u.uSta(new Float32Array(st));
    u.uTun([REG.tA0, REG.tA1, REG.tB0, REG.tB1]);
    u.uLow([REG.river0, REG.river1, -0.22, 1, REG.via0, REG.via1, 0, 0, 1e8, 1e8, 0, 0]);
    u.uGnd([REG.yard + 30, REG.off0, REG.off1, smooth(111, 116, b)]);
    u.uBr([80, REG.br]);
    u.uAtlas(0);
    u.uDyn(1);
    u.uHer(2);
    u.uMist(3);
    [this.atlas, this.led, this.herT, this.mistT].forEach((x, i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, x);
    });
    const dir = Math.cos((c.yaw * Math.PI) / 180) * Math.cos((c.pitch * Math.PI) / 180);
    const vis = (m) => {
      const n = m.near ?? 60, f = m.far ?? 900;
      return dir > 0.62 ? [c.d - n, c.d + f] : dir < -0.62 ? [c.d - f, c.d + n] : [c.d - Math.max(n, f * 0.75), c.d + Math.max(n, f * 0.75)];
    };
    const see = (d, r = 14) => (dir > 0.62 ? d > c.d - r : dir < -0.62 ? d < c.d + r : true);
    const one = (x, y, d, p, tint = [1, 1, 1, 1], o = 0) => [x, y, d, p, 1, 1, 1, o, ...tint];
    const car = T.car.filter((x) => see(x[2])), nose = T.nose.filter((x) => see(x[2]));
    const full = (x) => c.y < 12 && Math.abs(x[2] - c.d) < (x[3] < 3 ? 45 : YT.indexOf(x[3]) < 5 ? 26 : 0);
    E.update(M.car, car.filter(full));
    E.update(M.carFar, car.filter((x) => !full(x)));
    E.update(M.nose, nose);
    E.update(M.fsign, T.fs.filter((x) => see(x[2])));
    E.update(M.panto, T.pa.filter((x) => see(x[2])));
    E.draw(M.car);
    E.draw(M.carFar);
    E.draw(M.nose);
    E.draw(M.fsign);
    E.draw(M.panto);
    const near = Math.floor(c.d / 4) * 4, slp = Math.floor(c.d / SLP) * SLP, wr = Math.floor(c.d / 19) * 19;
    const act = [0, 1, 2, ...(b > 108 ? YT : [])];
    const flip = dir < -0.3;
    const rows = (base, span) => act.map((i) => one(0, 0, flip ? base - Math.min(span, 110) : base, i));
    E.update(M.rails, rows(near, 200));
    E.update(M.sleepers, rows(slp, Math.round(108 / SLP) * SLP));
    E.update(M.wires, rows(wr, 171).filter((r) => r[3] < 3));
    for (const k of ["rails", "sleepers", "wires"]) if (k !== "wires" || b < 119) E.draw(M[k]);
    for (const k of ["platL", "platR", "plate1", "plate-1", "hang", "gantry", "glow", "shed", "bridge", "lamp", "post", "wall", "board", "deck", "pier", "truss", "hole", "mast", "neonL", "neonR", "flagL", "flagR", "bill", "tank", "tree", "house", "block"]) E.draw(M[k], ...vis(M[k]));
    const g = [...pal.ground, 1];
    E.update(M.ground, [one(0, 0, c.d, 11, g)]);
    E.update(M.low, [one(0, 0, c.d, 11, g)]);
    E.draw(M.ground);
    if (b > 60 && b < 104) E.draw(M.low);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE);
    gl.depthMask(false);
    gl.disable(gl.BLEND);
    this.sky(u, c, dir);
    gl.enable(gl.BLEND);
    const herOn = T.B > -500 && b > 16 && b < 116.5 && Math.abs(T.B - c.d) < 60;
    const l = T.lb * (b > 63.05 && b < 64 ? T.la : 1);
    if (herOn) {
      E.update(M.her, [one(-0.98, 1.75, T.B + 0.335, 1, [1, 1, 1, l])]);
      E.draw(M.her);
    }
    if (T.B > -500 && (b > 74 && b < 81 || b > 104 && b < 116 || b > 117)) {
      E.update(M.mist, [one(-1.355, 2.04, T.B + 0.327, 1, [1, 1, 1, 1])]);
      E.draw(M.mist);
    }
    if (c.x < 1.3 && c.x > -1.3 && b > 20 && b < 124.4 && !(b > 28.6 && b < 63.6)) {
      E.update(M.ghost, [one(1.36, 0, T.A + 0.33, 11, [1, 1, 1, 0.085 * T.la])]);
      E.draw(M.ghost);
    }
    gl.disable(gl.BLEND);
    gl.depthMask(true);
  }
  sky(u, c, dir) {
    const E = this.E, M = this.M;
    M.dome ||= this.makeDome();
    E.update(M.dome, [[c.x, c.y, c.d, 11, 1, 1, 1, 0, 1, 1, 1, 1]]);
    E.draw(M.dome);
  }
  makeDome() {
    const v = [], R = 2900, p = (a, e) => [Math.sin(a) * Math.cos(e) * R, Math.sin(e) * R, Math.cos(a) * Math.cos(e) * R];
    for (let i = 0; i < 24; i++) for (let j = -3; j < 8; j++) {
      const a = (i / 24) * 6.2832, a2 = ((i + 1) / 24) * 6.2832, e = (j / 8) * 1.5708, e2 = ((j + 1) / 8) * 1.5708;
      for (const q of [p(a, e), p(a2, e), p(a2, e2), p(a, e), p(a2, e2), p(a, e2)]) v.push(...q, 0, 1, 0, 1, 1, 1, 20, 0, 0);
    }
    return this.E.mesh({ v }, [[0, 0, 0, 11, 1, 1, 1, 0, 1, 1, 1, 1]], true);
  }
  stops = {};
  stopOf(k) {
    const t = camera(tOf(k)).d, [a, z] = HALT(k < 70);
    return [t - a, t + z, 1, 8.7];
  }
  draw(t, opt = {}) {
    const E = this.E, n = opt.sub || this.sub, b = barAt(t);
    this.dynamic(t);
    const HX = (i, p) => { let f = 1, r = 0; i++; while (i) { f /= p; r += f * (i % p); i = Math.floor(i / p); } return r - 0.5; };
    const fadeIn = opt.idle ? 0 : 1 - smooth(0, 0.7, t), out = smooth(LEN - 1.7, LEN - 0.3, t);
    E.frame(n, (i, m, u) => {
      const s = clamp(t - this.shutter * (i / m), 0, LEN);
      this.scene(s, (HX(i, 2) * 2) / E.w, (HX(i, 3) * 2) / E.h, u);
    }, { gain: 1.12, fade: Math.max(fadeIn, out), fadeTo: [0.004, 0.005, 0.012] });
  }
}
