import { MATS } from "./build.js";
import { buildWorld, sideTex, frontTex, vendTex, arrowTex, POS } from "./world.js";
import { buildPeople, pose, stand, faceTex } from "./figure.js";
import { Plate, F } from "./plate.js";
import { M4 } from "./gfx.js";
import { clamp, lerp, mix3, hit, T, ST, BAR, voice } from "./core.js";

const { t: TR, s: SC, rx, ry, rz, chain } = M4;
export const V = 40 / BAR;
export const INKS = {
  night: { T0: [0.055, 0.185, 0.445], T1: [0.86, 0.235, 0.13], T2: [0.97, 0.80, 0.42], T3: [0.115, 0.115, 0.155], paper: [0.955, 0.925, 0.845] },
  deep: { T0: [0.035, 0.150, 0.40], T1: [0.87, 0.235, 0.12], T2: [0.98, 0.79, 0.36], T3: [0.085, 0.085, 0.13], paper: [0.955, 0.925, 0.845] },
  teal: { T0: [0.055, 0.245, 0.375], T1: [0.86, 0.235, 0.13], T2: [0.96, 0.79, 0.40], T3: [0.095, 0.115, 0.145], paper: [0.950, 0.930, 0.845] },
  glow: { T0: [0.105, 0.145, 0.385], T1: [0.86, 0.255, 0.17], T2: [0.98, 0.78, 0.38], T3: [0.105, 0.085, 0.145], paper: [0.960, 0.920, 0.845] },
  dawn: { T0: [0.27, 0.52, 0.60], T1: [0.87, 0.25, 0.15], T2: [0.97, 0.83, 0.45], T3: [0.20, 0.19, 0.22], paper: [0.965, 0.940, 0.870] },
};
const SKY = {
  night: { sky: [[0.46, 0.0, 0.10, 0.02], [0.80, 0, 0, 0.14], [0.97, 0, 0, 0.56]], cloud: [0.16, 0.60, 1.1, 0], sun: [-0.45, 0.62, 0.64], fogI: [0.60, 0, 0.06, 0.05], fogP: [9, 0.022], amb: [0.46, 0.6, 0, 0.09] },
  deep: { sky: [[0.42, 0.0, 0.06, 0.0], [0.80, 0, 0, 0.12], [0.98, 0, 0, 0.74]], cloud: [0.13, 0.52, 1.2, 7], sun: [-0.45, 0.62, 0.64], fogI: [0.58, 0, 0.04, 0.04], fogP: [10, 0.024], amb: [0.44, 0.6, 0, 0.12] },
  teal: { sky: [[0.40, 0.0, 0.20, 0.0], [0.72, 0, 0.06, 0.10], [0.96, 0, 0, 0.58]], cloud: [0.16, 0.6, 1.1, 11], sun: [0.45, 0.62, 0.64], fogI: [0.55, 0, 0.12, 0.04], fogP: [9, 0.022], amb: [0.42, 0.6, 0, 0.10] },
  glow: { sky: [[0.22, 0.46, 0.30, 0.0], [0.66, 0.26, 0.04, 0.06], [0.98, 0.04, 0, 0.62]], cloud: [0.13, 0.55, 1.2, 15], sun: [-0.45, 0.62, 0.64], fogI: [0.44, 0.34, 0.16, 0.03], fogP: [10, 0.020], amb: [0.44, 0.6, 0, 0.13] },
  rain: { sky: [[0.72, 0, 0, 0.16], [0.86, 0, 0, 0.30], [0.96, 0, 0, 0.50]], cloud: [0.2, 0.7, 0.8, 3], sun: [0.45, 0.62, 0.64], fogI: [0.74, 0, 0, 0.18], fogP: [7, 0.034], amb: [0.48, 0.65, 0, 0.11] },
  dawn: { sky: [[0.02, 0.03, 0.42, 0], [0.16, 0.02, 0.10, 0], [0.52, 0, 0, 0]], cloud: [0.14, 0.7, 0.8, 5], sun: [0.40, 0.38, -0.82], fogI: [0.14, 0.02, 0.14, 0], fogP: [7, 0.026], amb: [0, 0, 0, 0] },
};
const mixSky = (a, b, k) => ({ sky: a.sky.map((v, i) => mix3(v, b.sky[i], k)), cloud: mix3(a.cloud, b.cloud, k), sun: mix3(a.sun, b.sun, k), fogI: mix3(a.fogI, b.fogI, k), fogP: mix3(a.fogP, b.fogP, k), amb: mix3(a.amb, b.amb, k) });
const mixInk = (a, b, k) => Object.fromEntries(Object.keys(a).map((q) => [q, mix3(a[q], b[q], k)]));

function mark(G, w, h, f) {
  const c = Object.assign(document.createElement("canvas"), { width: w, height: h }), x = c.getContext("2d");
  x.fillStyle = "#000";
  x.fillRect(0, 0, w, h);
  x.fillStyle = x.strokeStyle = "#fff";
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.lineCap = x.lineJoin = "round";
  f(x, w, h);
  return c;
}
const worn = (x, w, h, n, s) => {
  x.fillStyle = "#000";
  for (let i = 0; i < n; i++) {
    const a = Math.sin(i * 91.7 + s) * 43758.5, b = Math.sin(i * 57.3 + s * 3) * 24634.6, q = a - Math.floor(a), r = b - Math.floor(b);
    x.beginPath();
    x.ellipse(q * w, r * h, 1 + ((i * 7) % 5) * 0.7, 1 + ((i * 3) % 7) * 1.1, i, 0, 7);
    x.fill();
  }
};
export function makeStage(G) {
  G.setMats(MATS);
  const W = buildWorld(G), P = buildPeople(G);
  const X = {
    side: [0, 1, 2].map((v) => sideTex(G, v)),
    head: frontTex(G, "あと二歩", false),
    tail: frontTex(G, "あと二歩", true),
    vend: vendTex(G),
    face: faceTex(G),
    arrow: arrowTex(G),
    tome: G.texture(mark(G, 384, 768, (x, w, h) => {
      x.font = `230px ${F.go}`;
      [..."止まれ"].forEach((c, i) => {
        x.save();
        x.translate(w / 2, h * (0.17 + i * 0.33));
        x.scale(1.45, 1.05);
        x.fillText(c, 0, 0);
        x.restore();
      });
      worn(x, w, h, 900, 2);
    })),
    niho: [..."あと二歩"].map((c, i) => G.texture(mark(G, 384, 256, (x, w, h) => {
      x.font = `230px ${F.go}`;
      x.translate(w / 2, h * 0.53);
      x.scale(1.5, 1.02);
      x.fillText(c, 0, 0);
      x.setTransform(1, 0, 0, 1, 0, 0);
      worn(x, w, h, 220, 5 + i);
    }))),
    dot: G.texture(mark(G, 128, 128, (x) => {
      x.beginPath();
      x.ellipse(64, 64, 52, 50, 0, 0, 7);
      x.fill();
    })),
    foot: ["L", "R"].map((k) => G.texture(mark(G, 128, 288, (x) => {
      if (k === "L") x.setTransform(-1, 0, 0, 1, 128, 0);
      x.beginPath();
      x.moveTo(30, 60);
      x.bezierCurveTo(30, 10, 92, 0, 104, 56);
      x.bezierCurveTo(112, 104, 96, 140, 92, 172);
      x.lineTo(40, 172);
      x.bezierCurveTo(40, 132, 26, 104, 30, 60);
      x.fill();
      x.beginPath();
      x.roundRect(40, 190, 52, 82, [8, 8, 26, 26]);
      x.fill();
      x.fillStyle = "#000";
      for (let i = 0; i < 6; i++) x.fillRect(22, 44 + i * 21, 92, 6);
    }))),
  };
  const wetRing = Object.assign(document.createElement("canvas"), { width: 256, height: 256 });
  const base = (o = {}) => ({ eye: [0, 1.6, 12], at: [0, 1.5, 0], roll: 0, fov: 0.7, near: 0.08, shift: null, day: 0, storm: 0, rain: 0.4, wet: 0.62, alarm: 1, arm: 1, arrows: [1, 0], trains: [], boy: null, girl: null, umb: [], marks: [], hide: {}, lampK: 1, post: {}, warmK: 1, ...o });
  const trainX = (t0, dir, t, v = V, x0 = 0) => x0 + dir * v * (t - t0);

  function lamps(t) {
    const b = t / (4 * ST), i = Math.floor(b + 0.02), u = b - i, e = i % 2 === 0 ? 0 : 1, a = [0, 0];
    a[e] = u < 0.86 ? 1 : 1 - (u - 0.86) / 0.14;
    a[1 - e] = u < 0.16 ? 0.55 * (1 - u / 0.16) : 0;
    return a;
  }
  function render(S, t) {
    const L = [], add = (g, m, o) => L.push({ g, m, ...o });
    const lm = lamps(t).map((v) => v * S.alarm);
    const la = S.lamp || lm;
    const lampA = [la[0], la[1], S.arrows[0] * S.alarm, S.arrows[1] * S.alarm];
    const H = S.hide;
    if (S.lensOnly) add(W.lens, TR(POS.mastN[0], 0, POS.mastN[1]), { tint: [0.0, 0.10, 0.02, 0] });
    if (!H.ground) add(W.ground, null, { ground: true });
    if (!H.world) {
      add(W.static);
      for (const M of [TR(POS.mastN[0], 0, POS.mastN[1]), chain(TR(POS.mastF[0], 0, POS.mastF[1]), ry(Math.PI))]) {
        add(W.lens, M);
        add(W.arrows, M, { tex: X.arrow });
      }
      add(W.vend, chain(TR(-3.72, 0.13, 7.0 + 2.1), M4.id()), { tex: X.vend });
      const up = (1 - S.arm) * 1.42;
      add(W.arm, chain(TR(POS.armN[0], 0.98, POS.armN[1]), rz(up)), { rid: 5000 });
      add(W.arm, chain(TR(POS.armF[0], 0.98, POS.armF[1]), ry(Math.PI), rz(up)), { rid: 5100 });
      if (S.alarm > 0) {
        add(W.armL, chain(TR(POS.armN[0], 0.98, POS.armN[1]), rz(up)), { rid: 5000 });
        add(W.armL, chain(TR(POS.armF[0], 0.98, POS.armF[1]), ry(Math.PI), rz(up)), { rid: 5100 });
      }
      if (S.niho) S.niho.forEach((k, i) => k > 0 && add(k > 1 ? W.redmark : W.decal, chain(TR(0, 0.012, 8.55 + 1.62 * i), SC(2.5 * Math.min(1, k), 1, 1.72 * Math.min(1, k))), { tex: X.niho[i], noMir: true }));
      else add(W.decal, chain(TR(0, 0.012, 11.0), SC(2.1, 1, 4.4)), { tex: X.tome, noMir: true });
      add(W.decal, chain(TR(0, 0.012, -11.0), ry(Math.PI), SC(2.1, 1, 4.4)), { tex: X.tome, noMir: true });
    }
    const trn = [0, 0, 0, 0, 0, 0, 0, 0], red = [], warm = [];
    S.trains.forEach((q, j) => {
      const n = q.n, gp = 20 + (q.gap || 0), z = q.dir < 0 ? POS.zN : POS.zF, d = q.dir;
      if (Math.abs(q.x) > 900) return;
      for (let i = 0; i < n; i++) {
        const hx = q.x - d * gp * i, lo = d > 0 ? hx - 20 : hx, hi = d > 0 ? hx : hx + 20;
        if (hi < -120 || lo > 120) continue;
        const M = d > 0 ? TR(hx, 0, z) : chain(TR(hx, 0, z), ry(Math.PI)), r = 6000 + j * 9000 + (i % 12) * 700;
        const g = i === 0 ? W.carH : i === n - 1 ? W.carT : W.car;
        add(g, M, { rid: r, tex: X.side[(i + (q.v || 0)) % 3] });
        if (i === 0) add(W.faceH, M, { rid: r, tex: X.head });
        if (i === n - 1) add(W.faceT, M, { rid: r, tex: X.tail });
      }
      if (j < 2) trn.splice(j * 4, 4, q.x, z, -d, n * gp);
    });
    const put = (Fg, f, rid) => {
      const sd = f.side ?? 1, ak = sd ? "R" : "L";
      const p = { ...(f.pose || stand(rid, t)) }, M = chain(TR(f.x || 0, f.y || 0, f.z || 0), ry(f.yaw || 0), SC(f.s || 1));
      if (f.umb) p["grip" + ak] = 1;
      const r = pose(Fg, p, M, L, rid, f.hideBody);
      if (f.umb) {
        if (f.tip) {
          const h = r.hands[sd], a = f.tip, dx = [h[12] - a[0], h[13] - a[1], h[14] - a[2]], l = Math.hypot(...dx), y = dx.map((v) => v / l), zz = [0, -y[2], y[1]], zl = Math.hypot(...zz), z = zz.map((v) => v / zl), xx = [y[1] * z[2] - y[2] * z[1], y[2] * z[0] - y[0] * z[2], y[0] * z[1] - y[1] * z[0]];
          add(P.umb.closed, [...xx, 0, ...y.map((v) => (v * l) / 0.83), 0, ...z, 0, ...a, 1], { rid: 4000 });
          return r;
        }
        const h = r.hands[sd], g = f.umb === "open" ? P.umb.open : P.umb.closed, at = [h[12], h[13], h[14]];
        const m = chain(TR(...at), ry((f.yaw || 0) + (f.uy || 0)), rx(f.tilt || 0), rz(f.roll || 0), TR(0, f.umb === "open" ? 0.50 : -0.79, 0));
        add(g, m, { rid: f.umb === "open" ? 4100 : 4000 });
        r.umb = m;
      }
      return r;
    };
    const out = {};
    if (S.boy) out.boy = put(P.boy, { yaw: Math.PI, ...S.boy }, 40000);
    if (S.girl && !S.girl.pose?.tex) {
      const v = S.girl.sing ? voice(t) : { m: "x" }, bl = (t * 0.37 + 0.3) % 1 < 0.035, e = S.girl.eye ?? 2;
      S.girl.pose = { ...(S.girl.pose || stand(3, t)), tex: { eye: X.face.eyes[bl ? 0 : e], lip: X.face.lips[v.m] || X.face.lips.x } };
      out.girl = put(P.girl, S.girl, 42000);
    }
    for (const u of S.umb) add(u.open ? P.umb.open : P.umb.closed, u.m, { rid: 4200 });
    for (const m of S.marks) {
      const g = m.k === "wet" ? W.wetmark : m.k === "red" ? W.redmark : W.decal;
      add(g, chain(TR(m.x, m.y ?? 0.014, m.z), ry(m.r || 0), SC(m.sx, 1, m.sz ?? m.sx)), { tex: m.tex, noMir: true, rid: 45000 });
    }
    for (const [mp, s] of [[POS.mastN, 1], [POS.mastF, -1]]) for (const k of [0, 1]) red.push(mp[0] + (k ? 1 : -1) * POS.lampX * s, POS.lampY, mp[1] + 0.3 * s, la[k] * 0.62 * S.lampK);
    red.push(...(S.red2 || [0, 0, 0, 0, 0, 0, 0, 0]));
    const nk = (1 - S.day) * S.warmK;
    warm.push(2.25, 5.1, 8.4, 1.5 * nk, -2.3, 5.1, -9.2, 1.5 * nk, -3.0, 1.0, 9.1, 0.8 * nk);
    warm.push(...(S.warm2 || [0, 0, 0, 0]), 0, 0, 0, 0, 0, 0, 0, 0);
    const md = S.mood || "night";
    let sk = mixSky(SKY[md], SKY.rain, S.storm);
    sk = mixSky(sk, SKY.dawn, S.day);
    const n = Math.hypot(...sk.sun);
    const ik = mixInk(mixInk(INKS[md], INKS.night, S.storm), INKS.dawn, S.day);
    if (S.ambK !== undefined) sk.amb = [sk.amb[0] * S.ambK, sk.amb[1], 0, sk.amb[3] * S.ambK];
    return { L, S: { ...S, t, ...sk, sun: (S.sun || sk.sun).map((v) => v / n), fogP: S.fogP || sk.fogP, red, warm: warm.slice(0, 24), trn, lampA, ink: ik }, out };
  }
  const at = (S, p) => M4.hitPoint(S, S.asp || 16 / 9, p);
  return { W, P, X, at, base, render, trainX, lamps, wetRing };
}
export { POS, chain, TR, SC, rx, ry, rz, lerp, clamp, hit, T };
