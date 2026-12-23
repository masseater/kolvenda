import * as T from "../lib/three.js";
import { D, H, ST, KS, SN, rnd, srnd, TAU, clamp, lerp, smooth, lin, eo, ei, wob, lev, find, hitAt, noteAt, glide } from "./core.js";
import { props as A, world as w, grouped, mtx, cloths, scene, flameU } from "./props.js";
import { cam, camera, candle, flash, flame, party, photo, cakeAt, burst, stream, place, jig, S, HATS, SEAT, CONF, SHOTS } from "./film.js";
import { C } from "./tex.js";
import { shoot, post, R, V } from "./stage.js";
import { invTone } from "./post.js";

export const opt = { calm: false, rsvp: 0, sync: false };
const B = (b, s = 0) => b * 16 + s;
const WORDS = D.words.map((x) => ({ t: x[0], d: x[1], s: x[2].toUpperCase(), k: x[3] }));
const CH = D.chops.map((x) => ({ t: x[0], d: x[1], s: x[2].toUpperCase() }));
const wordAt = (a, p) => {
  const x = a[find(a, p + 1e-4, (q) => q.t)];
  return x && p < x.t + x.d ? x : null;
};
let NOW = 0;
const PINK = invTone(C.pink, 1.12);
const base = () => {
  S.one = !!opt.rsvp;
  w.plain.visible = false;
  w.quadU.flt.value.copy(PINK);
  w.longwall.visible = w.facade.visible = w.refl.visible = false;
  w.back.castShadow = w.frame.castShadow = w.curtain.castShadow = true;
  w.tables.forEach((t) => (t.visible = false));
  for (const k of ["room", "back", "left", "right", "front", "ceil", "floor", "wain", "win", "glass", "curtain", "banner", "clock", "door"]) w[k].visible = true;
  cloths.room.visible = true;
  scene.fog.near = 1e4;
  scene.fog.far = 2e4;
  R.setClearColor("#2a0610", 1);
  flameU.t.value = NOW * ST;
  flameU.amp.value = 1;
  const m = 19 * 60 + (NOW / 2656) * 299;
  w.hh.rotation.z = -(m / 720) * TAU;
  w.mh.rotation.z = -(m / 60) * TAU;
};
const go = (f, to) => shoot(() => (base(), f()), to);

const STEPX = 0.05, ROW = [], LAST = 14.45;
{
  const nm = { HAP: "HAPPY", BIRTH: "BIRTH", DAY: "DAY", TO: "TO", YOU: "YOU", DEAR: "DEAR" };
  for (const x of WORDS) if (x.k === 0 && x.t < 300 && nm[x.s]) ROW.push({ t: x.t, x: x.t === 288 ? LAST : x.t * STEPX, w: x.t === 288 ? "HOLE" : nm[x.s] });
  ROW.push({ t: 224, x: 224 * STEPX, w: "HOLE" });
  ROW.sort((a, b) => a.t - b.t);
}
const TITLE = 2.13;
const rowX = (p) => {
  if (p < 56) {
    const u = clamp((p - 30) / 26);
    return 2.15 + p * 0.0004 + 0.6276 * (u ** 3 * (1 - u / 2)) * 2;
  }
  if (p < 284) return p * STEPX;
  const u = Math.min(10, p - 284);
  return 14.2 + STEPX * (u - (u * u) / 20);
};
const YOU = WORDS.filter((x) => x.k === 2 && x.s === "YOU");
function row(p, idle) {
  const x = rowX(p) + 0.0, hol = p > 296;
  w.room.visible = false;
  cloths.room.visible = false;
  w.longwall.visible = true;
  const t = w.tables[0];
  t.visible = true;
  t.matrixAutoUpdate = true;
  t.userData.shape(x - 4, x + 4, (q) => [q, 0, 0]);
  let push = 0;
  if (hol) {
    const i = find(YOU, p, (q) => q.t);
    push = i < 0 ? 0 : (i + clamp((p - YOU[i].t) / YOU[i].d) * 0.45 + 0.55) / YOU.length;
  }
  const cz = 0.2, a = 0.42, hy = 0.747 + 0.0421, hz = cz + 0.0183, d = 1.0 * (0.05 / 1.0) ** push;
  const h0 = wob(p * 0.05) * 0.006;
  if (hol) {
    const k = smooth(0, 0.5, push), ny = lerp(0.2, Math.sin(a), k), nz = Math.sqrt(1 - ny * ny);
    cam(LAST, hy + ny * d + h0 * (1 - push), hz + nz * d, LAST, hy + 0.02 * (1 - push), hz, lerp(32, 40, push));
  } else cam(x + 0.02 + h0, 0.915 + h0, 0.98, x + 0.05, 0.835, 0, 33);
  let near = null, prev = null, sum = 0;
  const lit = (q) => (p < q ? 0 : 1 + 0.6 * Math.exp(-(p - q) * 0.7) - Math.exp(-(p - q) * 2));
  for (const c of ROW) {
    if (Math.abs(c.x - x) > 2.4) continue;
    const id = Math.round(c.x * 100), L = lit(c.t - 0.4), sx = 0.12;
    A.card[c.w].add(c.x, 0.747, cz, 0, srnd(id) * 0.1 * (c.w !== "HOLE"));
    if (c.w === "HOLE") A.quad.add(c.x, hy, hz - 0.003, -a, 0, 0, [0.12, 0.048, 1]);
    A.swirl.add(c.x + sx, 0.747, cz + 0.1, 0, id, 0, 1.15);
    A.candle.add(c.x + sx, 0.765, cz + 0.1, 0, id, 0, 1);
    A.wick.add(c.x + sx, 0.765, cz + 0.1);
    flame(c.x + sx, 0.765 + 0.1 + 0.026, cz + 0.1, 0.075, L);
    A.plate.add(c.x, 0.747, -0.04);
    A.hat.add(c.x, 0.758, -0.04, 0, id, 0, 1, HATS[id % 4]);
    A.pom.add(c.x, 0.758, -0.04, 0, id, 0, 1, C.milk);
    A.cup.add(c.x - 0.17, 0.747, -0.02, 0, id);
    A.juice.add(c.x - 0.17, 0.747, -0.02);
    A.fork.add(c.x + 0.16, 0.752, 0.05, -Math.PI / 2);
    if (c.w !== "BIRTH" && c.w !== "YOU") A.chair.add(c.x, 0, -0.72, 0, srnd(id, 3) * 0.12, 0, 1, SEAT[id % 4]);
    const g = Math.exp(-((c.x - x) ** 2) * 5) * L;
    sum += g;
    if (L > 0 && (!near || Math.abs(c.x - x) < Math.abs(near.x - x))) (prev = near), (near = c);
  }
  for (const q of [5.4, 8.62, 11.8]) if (Math.abs(q - x) < 2.4) A.chair.add(q, 0, -0.72, 0, 0.1, 0, 1, SEAT[(q * 10) & 3]), A.plate.add(q, 0.747, -0.04), A.hat.add(q, 0.758, -0.04, 0, 1, 0, 1, C.red), A.pom.add(q, 0.758, -0.04);
  const m = idle ? 40 : p, tl = lit(19);
  if (x < 4.6) {
    A.card.RSVP.add(TITLE - 0.045, 0.747, cz, 0, 0.05);
    A.swirl.add(TITLE + 0.115, 0.745, cz + 0.02, 0, 0, 0, 1.9);
    if (opt.rsvp) A.candle.add(TITLE + 0.115, 0.79, cz + 0.02, 0, 0, 0, [2.2, 1.12, 2.2]);
    else A.wax.add(TITLE + 0.115, 0.8, cz + 0.02, 0, 0.06, 0, 1.35, C.red);
    A.wick.add(TITLE + 0.115, 0.8 - 0.004, cz + 0.02);
    const on = idle ? 1 : tl;
    flame(TITLE + 0.115, 0.922, cz + 0.02, 0.085, on);
    A.chair.add(TITLE + 0.05, 0, -0.72, 0, 0.06, 0, 1, SEAT[1]);
    A.plate.add(TITLE + 0.03, 0.747, -0.08);
    A.hat.add(TITLE + 0.03, 0.758, -0.08, 0, 1, 0, 1, C.yel);
    A.pom.add(TITLE + 0.03, 0.758, -0.08);
    sum += on * Math.exp(-((TITLE - x) ** 2) * 3) * 1.1;
    if (!idle && p > 6 && p < 34) {
      const u = smooth(8, 18, p), o = smooth(22, 32, p), mx = TITLE + 0.115 + 0.34 * (1 - u) + 0.03 * u + o * 0.4, my = 0.93 + 0.12 * (1 - u) + o * 0.2, mz = cz + 0.06, l = p < 10 ? 0 : 1 + Math.exp(-(p - 10) * 0.7) * 1.4;
      A.candle.add(mx + 0.055, my - 0.022, mz, 0, 0, 1.15, [0.32, 0.7, 0.32]);
      flame(mx, my + 0.024, mz, 0.075, l * (1 - o));
      sum += l * (1 - o) * 0.7;
      if (!near) near = { x: mx - 0.12 };
    }
    near = !near || on > 0 && Math.abs(TITLE - x) < Math.abs(near.x - x) ? { x: TITLE } : near;
  }
  const f = 1 + wob(NOW * 0.9, 3) * 0.09, k = Math.min(1.6, sum) * f, nx = near ? near.x + 0.12 : x;
  w.quadU.gain.value = hol ? 1 : 0.8 * Math.min(1, 0.2 + k);
  candle(lerp(nx, x, 0.4), 0.96, 0.44, x - 0.05, 0.7, -0.9, 1.9 * k, { a: [nx, 0.94, cz + 0.13, 0.17 * k], b: [nx - 0.5, 0.97, cz + 0.12, 0.09 * k], amb: 0.03, env: 0.04, ang: 1.1 });
}

const dead = (h, p) => p > h.t + h.d + 0.12;
const cols = (n) => (n <= 3 ? [n, 1] : n === 4 ? [2, 2] : n <= 6 ? [3, 2] : n <= 8 ? [4, 2] : n <= 10 ? [5, 2] : n <= 12 ? [4, 3] : n <= 16 ? [4, 4] : n <= 20 ? [5, 4] : n <= 24 ? [6, 4] : [8, 4]);
const sh = { key: -1, n: 0 };
const PANEL = (h) => {
  photo(h, 0.02);
};
function sheet(h, draw = PANEL) {
  const f = H[h.first], [cx, cy] = cols(h.n), last = Math.min(h.k, cx * cy - 1);
  if (sh.key !== h.first || sh.n > last + 1) (sh.key = h.first), (sh.n = 0);
  let m = opt.sync ? 99 : 2;
  while (sh.n <= last && m-- > 0) {
    const q = H[h.first + sh.n], a = S.aspect;
    S.aspect = (V.w / cx) / (V.h / cy);
    go(() => draw(q));
    S.aspect = a;
    post.cell(sh.n, cx, cy, sh.n === 0);
    sh.n++;
  }
}
const filmfx = (h) => ({ stamp: h.id + 1, vig: 0.26, px: h.crush ? 5 : 1, lv: h.crush ? 7 : 0 });
const still = { fade: 1, fcol: C.pink, grain: 0.05 };

export function render(P, o = {}) {
  let fx = {}, sheeted = false;
  const film = (h, u, q = {}) => {
    go(() => photo(h, u * ST, q));
    return { ...filmfx(h), ab: h.throw ? 0.012 * Math.exp(-u * 0.4) : 0 };
  };
  const at = (p) => {
    NOW = p;
    const b = p / 16;
    if (b < 20) {
      let vis = p > 200 && p < 256 ? 1 : p > 268 ? 1 : 0;
      w.quadU.mixv.value = 0;
      if (vis && p >= 192) {
        const h = hitAt(p);
        go(() => photo(h, (p - h.t) * ST), post.B);
        w.quadU.mixv.value = smooth(200, 216, p);
      }
      go(() => row(p, o.idle));
      const push = clamp((p - 296) / 22);
      return { dof: [1.0 * (1 - push), p > 296 ? S.focus : 0.8], vig: 0.7 * (1 - push), exp: 1.3 - 0.3 * push, grain: 0.06 };
    }
    if (b < 52) return drop1(p, b, film);
    if (b < 68) return half(p, b);
    if (b < 84) return tunnel(p, b);
    if (b < 92) return zeros(p, b);
    if (b < 100) return peak(p, b, film);
    if (b < 120) return hole(p, b);
    if (b < 136) return blaze(p, b);
    if (b < 144) return erase(p, b);
    if (b < 152) return cut(p, b);
    return end(p, b);
  };
  const sheetIf = (h, min = 3, draw) => {
    if (h.n < min) return false;
    sheet(h, draw);
    sheeted = true;
    return true;
  };
  const cur = (p) => {
    const q = opt.calm ? Math.floor(p / 8) * 8 + 0.01 : p, h = hitAt(q);
    return opt.calm ? [{ ...h, n: 1, k: 0 }, (p - q) * 0.2] : [h, p - h.t];
  };

  function drop1(p, b, film) {
    const [h, u] = cur(p), blk = ((b - 20) / 4) | 0;
    if (!opt.calm && dead(h, p)) return still;
    const wd = wordAt(CH, p);
    if (blk === 1) {
      if (sheetIf(h)) return filmfx(h);
      const f = film(h, u);
      return wd ? { ...f, wm: 1, word: wd.s, wcol: C.milk, wt: [0, 0, 0.98, wd.s === "BIRTH" ? 0.5 : 0.72] } : f;
    }
    if (blk === 2) {
      if (b >= 31) {
        if (h.throw) return go(() => (SHOTS.g7(0, 0), camera.position)), { stamp: h.id + 1, vig: 0.3 + 0.3 * lin(0, 2, u), sat: 1 - 0.0 };
        return sheetIf(h), filmfx(h);
      }
      const kind = ["S4", "S20", "S52"][(b | 0) - 28], i = H.indexOf(H[h.first]) - find(H, B(b | 0) - 1e-3, (q) => q.t), dir = (b | 0) % 2 ? -1 : 1;
      go(() => photo({ ...h, c: "S", i: +kind.slice(1), n: 1, id: 5 }, 0, { tau: 0.2 + (h.k / h.n) * 0.05, orbit: dir * (i * 0.27 + (h.k / h.n) * 0.2 + u * 0.012) - 0.6, dist: 0.95, lift: 0.1 * Math.sin(i), k: 0.72 }));
      return filmfx(h);
    }
    if (blk === 3) {
      const f = film(h, u);
      return wd ? { ...f, wm: 2, word: wd.s, wbg: C.pink, wt: [0, 0, 1.0, 0.92] } : f;
    }
    if (blk === 4) {
      const t = (p - B(36)) / 64, a = -1.1 + t * 2.7, k = h.c === "K" || h.c === "k";
      go(() => {
        cam(Math.sin(a) * 1.95, 1.02 + 0.42 * Math.sin(t * 8), Math.cos(a) * 1.6, Math.sin(a * 0.7) * 0.5, 0.98, 0, 74, Math.sin(t * 9) * 0.28);
        party({ jump: k ? 2.7 : 0.9, tau: 0.06 + u * ST });
        if (h.c === "S") {
          const s = (h.first % 3) - 1, o = [s * 0.95, 0.9, 0], d = [s * 0.4, 1, 0.3];
          burst(o, d, 0.8, 0.08 + (h.k / h.n) * 0.2 + u * ST, 560, h.first % 50, 11, { size: 1.3 });
          stream(o, d, 0.5, 0.08 + (h.k / h.n) * 0.2 + u * ST, 9, h.first % 9);
        }
        const side = [[-1.5, 0.5], [1.5, 0.5], [0, 1.4], [-0.9, -0.5], [0.9, -0.5]][h.first % 5];
        S.focus = 1.7;
        flash(0.8, { ox: side[0] * 1.4, oy: side[1] * 1.3, amb: 0.16 });
      });
      return filmfx(h);
    }
    const name = p >= B(46) && p < B(47, 8) ? { wm: 1, word: "BOX", wcol: C.pink, wt: [0, 0.03, 0.36, 0.62] } : {};
    if (sheetIf(h, blk === 5 ? 2 : 3)) return { ...filmfx(h), ...name };
    const f = Object.assign(film(h, u, blk === 6 ? { zoom: 1.12 } : {}), name);
    if (blk === 7) f.view = [0, 0, 1.02, Math.PI + (h.first % 2 ? 0.06 : -0.06)];
    return f;
  }

  function half(p, b) {
    const t = (p - B(52)) * ST, i = find(SN, p, (q) => q), im = i + eo((p - SN[i]) / 5), kk = Math.exp(-(p - KS[find(KS, p, (q) => q)]) / 5);
    const out = b >= 60, u = (p - B(60)) / 128;
    go(() => {
      const fl = { t: t + 0.6, im };
      if (!out) {
        const a = 0.75 - t * 0.115, r = 2.55 - 0.05 * t;
        cam(Math.sin(a) * r, 1.05 + t * 0.045, Math.cos(a) * r, 0, 1.12, -0.1, 52, 0.12 * Math.sin(t * 0.35));
        party({ float: fl, zeroAt: [0.1 + Math.sin(t * 0.4) * 0.3, 1.62 + Math.sin(t * 0.7) * 0.1, -0.95, 0.1, t * 0.4, 0.15 * Math.sin(t), 1.15], cake: { lit: 1 } });
      } else {
        const z = u < 0.34 ? lerp(-0.85, -2.1, smooth(0, 0.34, u)) : -2.1 - 30 * ((u - 0.34) / 0.66) ** 2.1, k = smooth(0, 0.3, u), y = 1.5 + (u > 0.34 ? 2.6 * ((u - 0.34) / 0.66) ** 1.7 : 0);
        cam(lerp(0.6, 1.55, k), y, z, lerp(-0.1, 1.55, smooth(0, 0.6, u)), lerp(1.05, y + 0.1, smooth(0.2, 0.7, u)), z + 4, lerp(62, 50, u), 0.08 * (1 - k));
        const q = clamp((u - 0.12) / 0.88);
        party({ float: fl, zeroAt: [1.55 + Math.sin(q * 5) * 0.45, 1.45 + 11 * q ** 2, -1.2 - 9.5 * q ** 1.3, 0.1, t * 0.5, 0.2 * Math.sin(t), 1.0], cake: { lit: 1 } });
        w.glass.visible = false;
        w.facade.visible = true;
        const off = smooth(0.52, 0.985, u);
        for (let j = -5; j <= 8; j++) for (let n = -11; n <= 11; n++) {
          if (!j && !n) continue;
          const id = (j + 9) * 40 + n + 20, on = rnd(id, 4) < 0.62 && rnd(id, 5) > off, c = [["#ffb56b", 1.1], ["#ffd9a0", 1.3], ["#ff7d6b", 0.9], ["#ffe9cf", 1.2]][id % 4];
          A.pane.add(1.55 + n * 2.9, 1.55 + j * 2.9, -1.86, 0, Math.PI, 0, [1.44, 1.14, 1], new T.Color(on ? c[0] : "#1a0610").multiplyScalar(on ? c[1] : 0.5));
        }
        for (let i = 0; i < 22; i++) {
          const v = clamp((u - 0.16 - rnd(i, 2) * 0.3) / 0.7);
          if (v > 0) A.balloon.add(1.55 + srnd(i, 3) * 1.6 * (0.3 + v), 1.4 + v * (4 + 7 * rnd(i, 4)), -1.6 - v * (3 + 8 * rnd(i, 5)), 0.1 * srnd(i), i, 0.15 * Math.sin(t + i), 1, [C.red, "#ffb3c4", C.milk, C.yel][i % 4]);
        }
      }
      for (let i = 0; i < 260; i++) A.paper.add(srnd(i, 1) * 2.8 + wob(t * 0.3, i) * 0.1, 0.3 + rnd(i, 2) * 2.1 + wob(t * 0.25, i + 3) * 0.12, srnd(i, 3) * 1.6 + 0.2, rnd(i, 4) * 6 + t * srnd(i, 5) + im * 0.5, rnd(i, 6) * 6 + t * srnd(i, 7), 0, 1, CONF[i % 6]);
      const c = S.cake || [0, 1.2, 0];
      const far = out ? smooth(0.3, 0.5, u) : 0;
      candle(2.9, 2.9, -4.4, -0.3, 0.85, 0.3, 190 * (1 + kk * 0.25) * (1 - far * 0.93), { col: "#c3b6ff", ang: 0.62, amb: lerp(0.2, 0.5, far), env: 0.24, a: [c[0], c[1] + 0.26, c[2], 1.0 * (1 + wob(p, 2) * 0.1)], b: out ? [1.3, 1.5, 0.2, 0.3 + 26 * far, "#ff9f86"] : [-1.8, 1.9, 1.6, 0.35, "#ff8a7a"] });
      w.L.hemi.color.set("#b7a2e6");
      w.L.hemi.groundColor.set("#5a1c34");
    });
    return { exp: 1.45, vig: 0.42, hal: 0.2, ab: 0.003, dof: out ? [0, 1] : [0.35, 2.4], fade: b > 67.72 ? 1 : 0, fcol: "#2a0610" };
  }

  const SEATM = 0.64, lead = D.mel.lead;
  const wave = (x) => {
    const s = x / SEATM;
    let y = 0;
    for (let i = -3; i <= 3; i++) y += glide(lead, s + i * 1.1, 4);
    return (y / 7 - 78) * 0.085;
  };
  function ride(p, four, q = {}) {
    const [h, u] = cur(p), r = opt.calm ? 1 : 2 ** (h.semi / 12), t0 = opt.calm ? p : H[h.first].t;
    const X = opt.calm ? p * SEATM : (t0 + (h.rev ? h.d - u : u * r)) * SEATM + (h.k / Math.max(1, h.n)) * 0.5, y0 = wave(X), ax = 1.5, K = h.c === "K" || h.c === "k";
    w.room.visible = cloths.room.visible = false;
    scene.fog.near = 3;
    scene.fog.far = four ? 15 : 17;
    scene.fog.color.set("#2a0610");
    const T0 = w.tables[0];
    T0.matrixAutoUpdate = false;
    T0.userData.shape(X - 1.5, X + 19, (x) => [x, wave(x), 0]);
    const n = four ? 4 : 1, tl = u * ST + 0.05;
    const y = four ? y0 + ax : y0 + 0.74 + 0.5, look = 3.4, roll = (h.first % 2 ? 1 : -1) * 0.05 + (four ? (p - B(76)) * 0.012 : 0) + (q.roll || 0);
    cam(X, y, four ? 0 : (h.c === "S" ? 0.18 : 0) * (h.first % 2 ? 1 : -1), X + look, four ? wave(X + look) + ax : wave(X + look) + 0.74 + 0.16, 0, four ? 92 : 80, roll);
    for (let j = 0; j < n; j++) {
      const m = new T.Matrix4().makeTranslation(0, y0 + ax, 0).multiply(new T.Matrix4().makeRotationX((j * TAU) / 4)).multiply(new T.Matrix4().makeTranslation(0, -y0 - ax, 0));
      w.tables[j].visible = true;
      w.tables[j].matrix.copy(m);
      w.tables[j].matrixWorldNeedsUpdate = true;
      const items = () => {
        const i0 = Math.floor(X / SEATM) - 1, N = four ? 21 : 27;
        for (let i = i0; i < i0 + N; i++) {
          const x = (i + 0.5) * SEATM, yy = wave(x), gate = Math.abs(((x / (16 * SEATM) + 0.5) % 1) - 0.5) * 16 < 1.2;
          const dl = (x - X) * 0.028;
          jig(K ? { a: 2.6, t: tl - dl } : null);
          for (const s of [-1, 1]) {
            const id = ((i % 97) * 2 + (s > 0)) * 7 + j * 50;
            place(A.plate, id, x, yy + 0.747, s * 0.29, 0, 0, 0, 1);
            place(A.cup, id + 1, x + 0.2, yy + 0.747, s * 0.17, 0, i, 0, 1);
            place(A.hat, id + 2, x, yy + 0.759, s * 0.29, 0, i, 0, 1, HATS[(i + (s > 0) + j) & 3]);
            place(A.pom, id + 2, x, yy + 0.759, s * 0.29, 0, i, 0, 1, C.milk);
            if (!four) place(A.card.HOLE, id + 3, x - 0.05, yy + 0.747, s * 0.1, 0, Math.PI / 2, 0, 1);
            if (!gate) A.chair.add(x, yy + (K ? Math.max(0, 1.5 * (tl - dl) - 4.9 * (tl - dl) ** 2) * (tl > dl) : 0), s * 0.82, 0, s < 0 ? 0 : Math.PI, 0, 1, SEAT[(i * 3 + (s > 0) * 2 + j) & 3]);
          }
          if (i % 5 === 2) A.candle.add(x + 0.3, yy + 0.747, 0, 0, 0, 0, 1.6), A.wick.add(x + 0.3, yy + 0.747 + 0.054, 0, 0, 0, 0, 1), flame(x + 0.3, yy + 0.747 + 0.19, 0, 0.13);
          jig(null);
        }
      };
      j ? grouped(m, items) : items();
    }
    const g0 = Math.ceil((X - 0.5) / (16 * SEATM));
    for (let g = g0; g < g0 + 2; g++) {
      const x = g * 16 * SEATM, yy = wave(x);
      A.zero.add(x, four ? yy + ax : yy + 1.5, 0, 0, Math.PI / 2, 0, four ? 6.4 : 5.6);
    }
    if (h.c === "S") {
      const t = 0.05 + (h.k / h.n) * 0.16 + u * ST, x = X + 2.3;
      for (const s of [-1, 1]) burst([x, wave(x) + (four ? ax : 0.8), s * (four ? 0.9 : 0.75)], [-0.35, 0.8, -s * 0.4], 0.7, t, 260, h.first % 40, 9, { floor: -99 }), stream([x, wave(x) + 0.8, s * 0.75], [-0.2, 1, -s * 0.5], 0.5, t, 5, h.first % 11);
    }
    const sd = [[-0.7, 0.35], [0.7, 0.35], [0, 0.6], [0.5, -0.25]][h.first % 4];
    S.focus = 1.9;
    flash(1.15, { ox: K ? 0 : sd[0], oy: K ? 0.45 : sd[1], ang: 1.15, amb: 0.3, env: 0.45 });
    return h;
  }
  function tunnel(p, b) {
    let h;
    go(() => (h = ride(p, b >= 76)));
    if (!opt.calm && dead(h, p)) return still;
    const f = { ...filmfx(h), stamp: -1, warp: b >= 76 ? 0.12 : 0.05, vig: 0.3, exp: 1.1 };
    if (h.n > 2 && !opt.calm) f.view = [0, 0, 1 + 0.45 * (h.k / h.n), (h.first % 2 ? 1 : -1) * 0.25 * (h.k / h.n)];
    const wd = wordAt(CH, p);
    if (wd) Object.assign(f, { wm: 1, word: wd.s, wcol: C.milk, wt: [0, 0, 0.98, 0.72] });
    return f;
  }

  function zeros(p) {
    const [h, u] = cur(p), re = lev("reese", p), i = find(SN, p, (q) => q), im = i + eo((p - SN[i]) / 3.2), ik = find(KS, p, (q) => q), kk = Math.exp(-(p - KS[ik]) / 2.4), t = (p - B(84)) / 128;
    go(() => {
      w.room.visible = cloths.room.visible = false;
      R.setClearColor("#eb8fa6", 1);
      w.plain.visible = true;
      w.plain.position.set(0, 0, -0.55);
      const A2 = t < 0.5, q = A2 ? t * 2 : t * 2 - 1, px = 0.62, py = 0.86;
      if (A2) cam(-2.6 + q * 3.4, 0.35 - q * 0.6, 1.75 - 0.18 * kk, -1.2 + q * 3.2, 0.05, -0.1, 52, -0.16 + 0.1 * q);
      else cam(0.31 + 0.2 * Math.sin(q * 4), 0.1, 0.95 + 3.6 * q ** 1.6 - 0.16 * kk, 0.31, 0, 0, 48, -0.35 * q + im * 0.0);
      for (let y = -3; y <= 3; y++) for (let x = -7; x <= 8; x++) {
        const d = Math.hypot(x, y * 1.4), k = i + eo((p - SN[i] - d * 0.35) / 3.4), g = (x + y) & 1, br = re * Math.sin(p * 1.6 + d * 1.3);
        A.zeroLo.add(x * px, y * py, 0.12 * kk, 0, k * Math.PI * (g ? 1 : -1) * 0.5 + 0.0, 0, [1 + 0.14 * br, 1 - 0.1 * br, 1 + 1.1 * re * Math.abs(br)], g ? "#ffffff" : "#ff7f97");
      }
      if (h.c === "S") burst([camera.position.x * 0.6, -0.2, 0.3], [0, 0.6, 0.8], 1.2, 0.05 + (h.k / h.n) * 0.2 + u * ST, 420, h.first % 60, 8, { floor: -99, size: 1.4 });
      S.focus = 1.9;
      flash(0.95, { ox: h.first % 2 ? 1.5 : -1.5, oy: 1.1, ang: 1.25, amb: 0.4, env: 1.0 });
    });
    if (!opt.calm && dead(h, p)) return still;
    const f = { px: h.crush ? 5 : 1, lv: h.crush ? 7 : 0, vig: 0.16, hal: 0.05 };
    const wd = wordAt(CH, p);
    if (wd) Object.assign(f, { wm: 1, word: wd.s, wcol: C.ink, wt: [0, 0, 1, wd.d > 5 ? 0.95 : 0.6] });
    return f;
  }

  function peak(p, b, film) {
    const [h, u] = cur(p);
    if (!opt.calm && dead(h, p)) return { fade: 1, fcol: "#2a0610" };
    const bar = b | 0;
    if (bar === 99) {
      sheetIf(h, 2, (q) => photo({ ...q, c: "S", i: 20, n: 1, id: q.first }, 0, { tau: 0.05 + (q.t - B(99)) * 0.018, zoom: 1 }));
      if (sheeted) return { ...filmfx(h), duo: lin(4, 14, p - B(99)), px: 1 + 8 * lin(8, 15, p - B(99)) };
    }
    if (sheetIf(h, 5)) return filmfx(h);
    const k = h.c === "K" || h.c === "k" ? 0 : h.c === "S" ? 1 : 2;
    if (k === 0) {
      go(() => ride(p, true));
      return { warp: 0.12, vig: 0.3, exp: 1.1 };
    }
    if (k === 2 && (bar + (h.first % 3)) % 2) return zeros(B(84) + ((h.t * 7.3) % 120) + u, 84);
    return film(h, u, { zoom: 1.08 });
  }

  function hole(p, b) {
    const seg = b < 112 ? ((b - 100) / 4) | 0 : 3, s0 = B(100 + seg * 4), r = p - s0, h = hitAt(p), amen = h.t >= B(100) && p < h.t + Math.max(h.d, 1.2);
    const f = 1 + wob(p * 0.9, 3) * 0.1;
    if (seg < 3) {
      const q = r >= 32 && r < 56 ? 1 : amen ? 1 : 0, keep = [2, 4, 1][seg], cx = -1.6 + keep * 0.64;
      if (amen) go(() => photo(h, (p - h.t) * ST), post.B);
      w.quadU.mixv.value = amen ? 1 : 0;
      w.quadU.gain.value = amen ? 0.9 : 0.62;
      const t = r / 64;
      go(() => {
        if (seg === 0) cam(cx - 0.35 + t * 0.12, 1.22, 0.78 - t * 0.12, cx + 0.03, 0.93, -0.6, 42, 0.02);
        if (seg === 1) cam(-0.6 + t * 0.2, 1.08, 1.05, cx, 0.92, -0.75, 40, -0.02);
        if (seg === 2) cam(cx + 0.12, 1.12, 0.62 - t * 0.35, cx, 0.95, -0.85, 46, 0);
        party({ mess: 1, keep, zeroAt: [-2.35, 0.5, -1.1, 0.35, 0.5, 1.25, 1.15] });
        burst([0, 0.75, 0], [0, 1, 0], 6, 4, 320, 7, 5, { floor: 0.752 });
        if (q) {
          const c = camera.position, a = Math.atan2(c.x - cx, c.z + 0.8);
          A.quad.add(cx, 0.94, -0.78, 0, a, 0, [0.4, 0.78, 1]);
        }
        const k = 6.4 * f;
        candle(lerp(0, cx, 0.35), 1.1, 0.16, cx, 0.8, -0.95, k * 0.55, { a: [0, 1.02, 0.03, 0.4 * f], b: [cx, 1.1, 0.5, 0.07], amb: 0.045, env: 0.05, ang: 0.95 });
      });
      return { dof: [0.45, seg === 2 ? 1.3 : 1.65], exp: 1.12, vig: 0.68, grain: 0.06 };
    }
    const m = 1 - smooth(6, 100, r), k = smooth(0, 110, r), to = WORDS.filter((x) => x.k === 2 && x.s === "TO"), ti = find(to, p, (x) => x.t), z = ti < 0 ? 0 : (ti + 1) / to.length;
    const kk = Math.exp(-(p - KS[find(KS, p, (q) => q)]) / 3);
    go(() => {
      const a = 1.0 - k * 1.0, R0 = lerp(3.0, 0.62, k ** 1.2) * 0.17 ** (z ** 1.15), y = lerp(1.9, 1.02, k), ty = lerp(0.8, 0.93, k);
      cam(Math.sin(a) * R0, ty + (y - ty) * (R0 / lerp(3.0, 0.62, k)), Math.cos(a) * R0, 0, ty, 0, 48, 0.02 * Math.sin(r * 0.1));
      party({ mess: m, jump: m < 0.02 ? 0 : 0, cake: { lit: 1 + 0.5 * z } });
      burst([0, 0.75, 0], [0, 1, 0], 6 * m + 0.01, 4 * m + 0.001, m > 0.02 ? 320 : 0, 7, 5, { floor: 0.752 });
      candle(lerp(0, Math.sin(a) * 0.3, k), 1.12 + 0.5 * k, 0.12, 0, 0.8, lerp(-0.95, -0.2, k), (6 - 2.5 * z + 3 * k + kk * 1.5) * f, { a: [0.05, 1.04, 0.08, 0.5 * f], b: [0.3, 1.8, 1.5, 0.6 * k + 0.05], amb: 0.07 + 0.2 * k, env: 0.06 + 0.2 * k, ang: 1.35 });
    });
    if (p > B(119, 15.4)) return { fade: 1, fcol: "#2a0610" };
    const wd = wordAt(WORDS, p), o = { dof: [0.35, S.focus], exp: 1.3, vig: 0.5, grain: 0.06 };
    if (wd && wd.k === 2 && wd.d < 3.4 && !opt.calm) Object.assign(o, { wm: 1, word: "TO", wcol: C.yel, wt: [ti % 2 ? 0.27 : -0.27, ti % 4 < 2 ? 0.24 : -0.24, 0.4, 0.4] });
    return o;
  }

  const ANG = [[0, 1.28, 2.75, 0, 0.86, -0.1, 54], [-2.4, 1.1, 0.95, 0.2, 0.86, -0.2, 58], [2.35, 1.6, 1.5, -0.2, 0.8, -0.2, 52], [0.02, 2.44, 0.5, 0, 0.7, 0, 62], [0, 0.42, 2.7, 0, 0.95, -0.4, 60], [-1.0, 1.0, 0.42, 0.7, 0.95, -0.9, 60], [1.2, 1.05, -1.45, -0.5, 0.85, 0.6, 60], [2.62, 1.0, -0.1, -0.5, 0.86, 0, 56]];
  const TH = D.mel.theme;
  const ORDER = [0, 6, 1, 7, 2, 8, 3, 9, 4, 10, 5, 11];
  function fires(p, gone = 0, hit) {
    const nt = noteAt(TH, p), sg = lev("singer", p), on = nt && nt.on ? ORDER[clamp(Math.round((nt.m - 72) * 0.78), 0, 11)] : -1;
    let ax = [0, 1.4, 0];
    for (let i = 0; i < 12; i++) {
      const o = ORDER.indexOf(i);
      if (o < gone) continue;
      const x = -1.6 + (i % 6) * 0.64, z = (i < 6 ? -1 : 1) * 0.82, big = i === on ? 0.75 + 1.1 * sg + 0.35 * Math.exp(-nt.u * 0.8) : 0, s = 1.05 + 0.1 * Math.sin(p * 1.9 + i * 2) + big;
      flame(x, 0.44 + s * 0.3, z, s);
      if (i === on) ax = [x, 1.1, z * 0.8];
    }
    return [ax, sg, on, nt];
  }
  function blaze(p, b) {
    const [h, u] = cur(p), key = H[h.first], strong = find(H, key.t, (q) => q.t);
    let nt, sg;
    const cut = opt.calm ? Math.floor(p / 16) : key.id;
    const v = ANG[(h.c === "K" || h.c === "k" ? cut % 3 : 3 + (cut % 5)) % 8], K = h.c === "K" || h.c === "k", roll = h.c === "S" ? 1 : 0;
    const calmV = opt.calm ? ANG[cut % 5] : v;
    if (h.n > 11 && !opt.calm) {
      sheetIf(h, 12, (q) => photo({ ...q, c: "S", i: [4, 20, 52][q.first % 3], n: 1, id: q.first }, 0, { tau: 0.05 + (q.k / q.n) * 0.4 }));
      return { ...filmfx(h), duo: 1, duoc: ["#2a0610", "#e8231c", "#ffe08a"] };
    }
    go(() => {
      cam(...calmV, (cut % 2 ? 1 : -1) * 0.05);
      const pop = roll && h.n < 3 ? 0.06 + u * ST : 0;
      party({ jump: K ? 2.4 : 0, tau: 0.05 + u * ST, cake: h.c === "S" && key.id % 4 === 0 ? { boom: 0.1 + u * ST + (h.k / h.n) * 0.2 } : {}, balloons: 0 });
      let r;
      [r, sg, , nt] = fires(p);
      if (pop) burst([0, 0.95, 0], [0, 1, 0.2], 0.9, pop, 420, cut % 50, 10);
      candle(r[0] * 0.9, 1.75, r[2] * 0.6, -r[0] * 0.3, 0.6, -r[2] * 0.5, 3.5 + 6 * sg, { col: "#ff8a3c", ang: 1.45, amb: 0.1, env: 0.13, a: [r[0], 1.15, r[2], 1.1 + 2.4 * sg, "#ff5a1c"], b: [camera.position.x * 0.5, 1.35, camera.position.z * 0.6, 0.55, "#ff9a5a"] });
      camera.zoom = (1 + 0.3 * (h.k / Math.max(1, h.n - 1) || 0)) * (1 + u * 0.012);
      camera.updateProjectionMatrix();
      camera.zoom = 1;
    });
    const nn = nt ? Math.round(5 * 2 ** ((nt.m - 74) / 12)) : 5;
    return { exp: 1.25, hal: 0.3, vig: 0.45, ab: 0.004 + (K ? 0.006 : 0), strips: !K && !opt.calm && sg > 0.18 && nt && nt.on && h.c !== "h" ? nn : 1, slip: h.id + clamp(u / Math.max(0.5, h.d)) * 0.9, px: h.crush ? 4 : 1, stamp: -1 };
  }

  const GONE = { balloons: 24, banner: 25, clock: 25, zero: 26, seats: 27, gifts: 27, win: 28, door: 28, left: 29, right: 29, front: 29, ceil: 29, wain: 30, back: 30, floor: 31, table: 32 };
  function erase(p, b) {
    const n = Math.floor((p - B(136)) / 4 + 1e-6), u = p - B(136) - n * 4, g = n + 1;
    const wd = wordAt(WORDS, p);
    go(() => {
      const v = ANG[[0, 4, 2, 0, 1, 7][opt.calm ? (n / 8) | 0 : n % 6]], q = lin(20, 31, n);
      cam(lerp(v[0], 0.3, q * 0.7), lerp(v[1], 1.2, q), lerp(v[2], 1.6, q * 0.7), 0, 0.88, 0, lerp(v[6], 50, q), (n % 2 ? 1 : -1) * 0.07 * Math.exp(-u));
      const left = Math.max(0, 24 - g);
      const hide = (k) => g >= GONE[k];
      party({ jump: 2.8 * !hide("seats"), tau: 0.03 + u * ST, chairN: g < 12 ? 12 : left, seats: hide("seats") ? 0 : 12, balloons: !hide("balloons"), zero: !hide("zero"), gifts: !hide("gifts"), poppers: !hide("gifts"), phone: 0, table: !hide("table"), hop: [2.4 * !hide("seats"), 0.03 + u * ST], cake: { lit: 1 } });
      for (const k of ["banner", "clock", "win", "door", "left", "right", "front", "ceil", "wain", "back", "floor"]) w[k].visible = !hide(k);
      const [r, sg] = fires(p, Math.min(12, g));
      const fl = lin(4, 14, n);
      flash(lerp(0.4, 0.8, fl), { amb: 0.3, env: 0.4, oy: 0.35 });
      w.L.a.position.set(r[0], 1.2, r[2]);
      w.L.a.color.set("#ff7a2c");
      w.L.a.intensity = (5 + 4 * sg) * (1 - fl);
    });
    const z = Math.exp(-u * 1.1);
    const f = { view: [0, 0, 1 + 0.28 * z, 0], ab: 0.022 * z, duo: 0.9 * z, duoc: ["#2a0610", "#c8102e", "#fff6ef"], exp: 1.15, hal: 0.15, stamp: -1 };
    if (wd && wd.k === 1 && !opt.calm) Object.assign(f, { wm: 3, word: wd.s, wcol: C.milk, wbg: C.red, wt: [0, 0, 1.02, wd.d > 6 ? 1.0 : 0.7] });
    return f;
  }
  function cut(p, b) {
    const r = p - B(144), i = find(D.edit, r, (e) => e[0]), [d, src, ln, rep, p0, p1] = D.edit[i], k = Math.floor((r - d) / ln), e = r - d - k * ln, bar = clamp((b | 0) - 144, 0, 7);
    if (k >= rep) return { fade: 1, fcol: "#2a0610" };
    const sm = p0 + (p1 - p0) * (rep > 1 ? k / (rep - 1) : e / ln), q = [2, 3, 5, 6, 9, 12, 16, 22][bar];
    const f = opt.calm ? at(src + (r % 8) * 0.3) : at(src + e * 2 ** (sm / 12));
    NOW = p;
    return { ...f, stamp: -1, px: 1 + q * 0.95, lv: Math.max(2, Math.round(11 / (1 + bar * 0.45))), view: [srnd(k, i) * 0.04, 0, 2 ** (Math.max(sm, -10) / 26), 0], sat: 1, wm: 0, duo: bar > 5 ? 1 : f.duo || 0, duoc: ["#2a0610", "#c8102e", "#fff6ef"], ab: 0 };
  }
  function end(p, b) {
    const bl = B(156, 6.6), t = (p - bl) * ST;
    if (b < 158) {
      const pu = smooth(B(152, 2), B(156, 6), p), wind = smooth(B(156, 2.6), bl, p), lit = p < bl ? 1 - 0.35 * wind + 0.05 * wob(p, 2) : 0, a = smooth(B(152, 1), B(153, 4), p);
      go(() => {
        cam(0.1 - 0.06 * pu, lerp(1.06, 1.0, pu), lerp(1.15, 0.62, pu), 0.02, lerp(0.89, 0.925, pu), 0, 34);
        w.room.visible = cloths.room.visible = false;
        cakeAt(0, 0.761, 0, { lit: lit * (1 - 0.4 * wind) });
        if (p >= bl)
          for (let i = 0; i < 90; i++) {
            const v = i * 0.03, g = t - v;
            if (g < 0) continue;
            const y = 0.978 + g * 0.17, x = Math.sin(g * 2.6 + v * 1.1) * 0.02 * g + Math.sin(g * 5.1 + v * 2) * 0.008 * g, s = 0.012 + g * 0.026;
            A.puff.add(x, y, 0, 0, 0, 0, s, new T.Color("#ffb9c4").multiplyScalar(0.085 * Math.exp(-g * 0.9)));
          }
        const k = lit * a;
        candle(0.12, 1.2, 0.35, 0, 0.8, -0.05, 1.5 * k + 0.05, { a: [0.03, 1.02, 0.05, 0.3 * k], b: [-0.5, 1.5, -0.7, 0.16, "#b9a8ff"], amb: 0.02, env: 0.03 + 0.04 * k, ang: 1.2 });
      });
      return { dof: [0.7, S.focus], exp: 1.3 * lerp(0.02, 1, a), vig: 0.55, grain: 0.07 };
    }
    if (b < 161.25) {
      const r = (p - B(158)) * ST;
      go(() => {
        cam(1.62, 1.5, -3.32 + r * 0.03, 1.52, 1.5, -0.35, 37);
        party({ cards: 1, mess: 0, cake: { lit: 0 } });
        w.glass.visible = false;
        w.refl.visible = true;
        w.back.castShadow = w.frame.castShadow = w.curtain.castShadow = false;
        const px = 1.2;
        A.person.add(px, 0.8, -0.42, 0, Math.PI, 0, 1);
        A.hat.add(px, 1.6, -0.395, -0.12, 0.4, 0, 1.12, C.red);
        A.pom.add(px, 1.6, -0.395, -0.12, 0.4, 0, 1.12, C.yel);
        if (opt.rsvp) A.guest.add(1.86, 0.74, -0.48, 0, Math.PI - 0.16, 0, 0.98), A.hat.add(1.865, 1.52, -0.455, -0.1, 0.4, 0.08, 1.12, C.yel), A.pom.add(1.865, 1.52, -0.455, -0.1, 0.4, 0.08, 1.12, C.red);
        S.focus = 2.2;
        flash(0.34, { ox: -0.35, oy: 0.3, amb: 0.1, env: 0.12, ang: 0.8 });
        const k = 0.2 + 0.8 * Math.exp(-r * 1.1), fx = px + 0.02, fy = 1.5, fz = -0.66;
        A.puff.add(fx, fy, fz, 0, 0, 0, 1.1, new T.Color("#ff9f86").multiplyScalar(0.4 * k));
        A.puff.add(fx, fy, fz, 0, 0, 0, 0.36, new T.Color("#fff1dc").multiplyScalar(2.6 * k));
        A.puff.add(fx, fy, fz, 0, 0, 0, 0.17, new T.Color("#ffffff").multiplyScalar(14 * k));
        A.puff.add(fx, fy, fz, 0, 0, 0, [2.6, 0.02, 1], new T.Color("#ffd6c0").multiplyScalar(2.2 * k));
      });
      return { stamp: H.length + 1, vig: 0.42, hal: 0.2, exp: 1.2 + 0.9 * Math.exp(-r * 5), grain: 0.07 };
    }
    const r = (p - B(161.25)) * ST;
    go(() => {
      cam(0.6 - 0.012 * r, 1.13 - r * 0.012, 0.57, 0.628, 0.745, 0.42, 30, 0.42);
      party({ cake: { lit: 0 }, balloons: 0, forks: 0 });
      candle(0.66, 0.95, 0.42, 0.5, 0.74, 0.1, 0.16, { col: "#ffe9e4", a: [0.62, 0.83, 0.43, 0.05, "#fff0ea"], b: [1.6, 1.6, -1.2, 0.5, "#a99be8"], amb: 0.035, env: 0.05, ang: 1.3 });
    });
    return { dof: [0.6, S.focus], exp: 1.5, vig: 0.5, grain: 0.06, fade: lin(164.6, 166, b) * 0.0 };
  }

  fx = at(P) || {};
  if (opt.calm) Object.assign(fx, { ab: 0, strips: 1, grain: 0.03, lv: 0, duo: 0 });
  fx.time = P * 0.37 % 97;
  post.render(fx, sheeted);
}
