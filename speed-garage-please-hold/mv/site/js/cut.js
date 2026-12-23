import { D, ST, END, SEC, clamp, lerp, smooth, outExpo, outBack, rnd, noise, hit, last, level, warpAt, orgAt, singAt, keyHit, lastKey, sayAt, sirenAt, tones, TAU, NUMBER, find } from "./song.js";
import { V, rot, xf } from "./gl.js";
import { pages, FULLCROP, box } from "./world.js";
import { P, header, corrupt, dance } from "./pages.js";
import { person, raster, fit, slotMove } from "./people.js";
import * as Q from "./sets.js";
import { K, R, G, Y, B, M, C, W, PW, PH } from "./tt.js";
let w = null;
export const attach = (x) => (w = x);
const SCY = 0.875, bar = (b, s = 0) => b * 16 + s, fr = (x) => x - Math.floor(x);
const ease = (t) => smooth(0, 1, t);
const NIGHT = { fog: [0.0008, 0, 0, 0.004], fogC: [0.075, 0.036, 0.0155], skyA: [0.105, 0.05, 0.021, 0.45], skyB: [0.006, 0.006, 0.011], near: 0.3, far: 6000 };
const DARK = { fog: [0.03, 0, 0, 0.25], fogC: [0.004, 0.0045, 0.006], skyA: [0.004, 0.0045, 0.006, 0], skyB: [0.0015, 0.0015, 0.002], near: 0.02, far: 60 };
const shake = (p, a) => [noise(p * 1.9, 31) * a, noise(p * 1.7, 37) * a, noise(p * 1.3, 41) * a * 0.5];
const kick = (p) => hit("kick", p, 0.75);
const paint = (i, fn) => {
  fn(pages[i]);
  return i;
};
const inRoom = (p, name, cam, o = {}) => {
  paint(0, (g) => (typeof name === "function" ? name(g) : P[name](g, o.pp ?? p, o.a ?? 0)));
  const a = w.avg(pages[0]), r = Q.room(p, { layer: 0, avg: a, sitter: 0, ...o });
  return { ...DARK, ...r, near: 0.004, fog: [0, 0, 0, 0], used: [0], cam, solids: r.solids, exp: o.exp ?? 1, ...o.F };
};
const face = (d, x = 0, y = 0, tx = 0, ty = 0, k = 1) => Q.roomCam([x, SCY + y, d], [tx, SCY + ty, 0], (0.2 / d) * k, (0.262 / d) * k);
const RIGS = (p, kind, cam, screen, o = {}) => {
  const used = new Set();
  const means = {};
  const scr = (i, c, r) => {
    const q = screen(i, c, r);
    if (q) used.add(q.layer);
    return q;
  };
  const g = Q.rig(p, kind, { ...o, screen: scr, amb: (q) => {
    const m = (means[q.layer] ??= w.mean(w.avg(pages[q.layer])));
    return V.mul(m, 2.6 * (q.bright ?? 1));
  } });
  let tot = [0, 0, 0], n = 0;
  for (const l of used) {
    tot = V.add(tot, means[l] || [0, 0, 0]);
    n++;
  }
  const am = V.mul(tot, 0.16 / Math.max(1, n));
  if (o.extra) o.extra(g);
  return { ...DARK, tvs: g.tvs, glows: g.glows, solids: g.solids, used: [...used], ground: [30, 0, 0, 0], wet: [0.13, 0.55, 26, 2.4], light: { uAmb: V.add([0.008, 0.008, 0.01], am), ...(o.lamps ? Q.lamps(o.lamps) : {}) }, cam, fog: [0.035, 0, 0, 0.2], fogC: V.add([0.003, 0.003, 0.004], V.mul(am, 0.5)), ...o.F };
};
const pump = (p, r = 0, dl = 0.35) => clamp(kick(p - r * dl) * 0.75 + level("warp", p - r * dl * 0.5) * 0.55);
const crop = (c, r, C0, R0, x0 = 0, y0 = 0, X = 1, Y0 = 1) => [x0 + (c / C0) * X, y0 + ((R0 - 1 - r) / R0) * Y0, X / C0, Y0 / R0];
const cam = (p, t, nh, nw, o = {}) => ({ p, t, nh, nw, ...o });
const beacon = (g, at, p, a, c) => {
  for (const q of [0, Math.PI]) {
    const an = p * 0.55 + q, d = [Math.cos(an), 0.02, Math.sin(an)];
    Q.beam(g.glows, at, V.add(at, V.mul(d, 7)), 0.05, 0.9, V.mul(c, a * 0.5), 1.2);
  }
  Q.glowPt(g.glows, at, 0.55, V.mul(c, a), 5);
};

function intro(p) {
  const b = p / 16;
  if (b < 2) {
    const on = smooth(0.5, 5, p), u = p / 32;
    const d = lerp(0.028, 0.05, ease(u)), x = lerp(-0.215, -0.02, ease(u)), y = lerp(0.162, 0.15, u);
    return inRoom(p, (g) => {
      P.index(g, p, 0);
      const n = Math.floor(clamp((p - 4) / 22) * 25);
      for (let r = Math.max(1, n); r < 25; r++) g.band(r, K);
      const num = p < 26 ? String(100 + (Math.floor(p * 2.4) % 34)).padStart(3, "0") : "134";
      header(g, p, "134");
      g.text(0, 8, "HOLDFAX " + num, p < 26 ? G : W);
    }, { ...face(d, x, y, x + 0.004, y - 0.002, 0.14), nw: 0.9 * (0.028 / d) }, { bright: on, exp: 1.1, F: { conv: 0.6, bloom: 0.2 } });
  }
  if (b < 4) {
    const u = (p - 32) / 32, k = lastKey(p), n = NUMBER.length;
    let q = 0;
    for (const e of D.tone) if (e[0] === "dtmf" && e[1] < 200 && p >= e[1]) q++;
    const ix = Math.max(0, q - 1), tx = (ix < 5 ? 10 + ix * 15 : 7 + (ix - 5) * 13) / 80 - 0.5, ty = ix < 5 ? 0.06 : -0.24;
    const e = D.tone.filter((t) => t[0] === "dtmf" && t[1] < 200)[Math.max(0, q - 1)], s = e ? outExpo((p - e[1]) / 1.6) : 1;
    const px = q > 1 ? ((ix - 1 < 5 ? 10 + (ix - 1) * 15 : 7 + (ix - 6) * 13) / 80 - 0.5) : tx, py = q > 1 ? (ix - 1 < 5 ? 0.06 : -0.24) : ty;
    const X = lerp(px, tx, s) * 0.476, Y0 = lerp(py, ty, s) * 0.36;
    const out = ease((p - 57) / 6);
    const d = lerp(0.17, 0.62, out);
    return inRoom(p, "dial", face(d, X * (1 - out), Y0 * (1 - out), X * (1 - out), Y0 * (1 - out), lerp(0.62, 0.98, out)), { F: { split: 0.004 * (k ? Math.exp(-k.u) : 0) } });
  }
  if (b < 6) {
    const u = (p - 64) / 32, r = tones("ring", p) ? 1 : 0;
    const e = ease(u), s = shake(p * 6, 0.004 * r);
    return inRoom(p, "ringing", Q.roomCam([lerp(1.3, 1.05, e), lerp(0.92, 0.78, e), lerp(0.98, 1.22, e)], [lerp(0.92, 0.42, e) + s[0], lerp(0.5, 0.66, e) + s[1], lerp(0.42, 0.1, e)], 0.34, 0.42), { a: 64 });
  }
  const u = (p - 96) / 32, e = ease(u);
  return inRoom(p, (g) => (p < 100 ? P.ringing(g, p) : P.index(g, p, 90)), Q.roomCam([lerp(0.1, -0.3, e), lerp(1.12, 1.34, e), lerp(2.35, 3.65, e)], [lerp(0.12, 0.08, e), lerp(0.98, 0.88, e), 0], 0.36, 0.42), { sitter: 1 });
}

function beatPart(p) {
  const b = p / 16, u2 = fr(b / 2), k = kick(p);
  if (b < 10) return inRoom(p, "title", face(0.62 - k * 0.012, 0, 0, 0, 0, lerp(0.98, 0.9, fr(b / 2))), { a: 128 });
  if (b < 12) return inRoom(p, (g) => (Math.floor(p / 8) & 1 ? P.stripes(g, p) : P.title(g, p, 128)), Q.roomCam([-1.25 + 0.4 * u2, 0.5, 1.5], [0.2, 0.78, -0.1], 0.42, 0.42), { jump: 0.6 });
  if (b < 14) return inRoom(p, (g) => P.queue(g, p, 192), face(0.6, 0, 0, 0, 0, 0.98));
  if (b < 16) {
    const e = ease((p - 236) / 6);
    return inRoom(p, (g) => P.queue(g, p, 192), face(lerp(0.36, 0.1, e), 0.13 * e, 0.09 * e, 0.135 * e, 0.112 * e, lerp(1, 0.62, e)));
  }
  if (b < 18) return inRoom(p, "keys", Q.roomCam([1.2 - 0.2 * u2, 0.8 - 0.06 * u2, 0.9], [0.84, 0.52, 0.36], 0.36, 0.42), { jump: 0.6 });
  if (b < 20) return inRoom(p, (g) => P.busy(g, p, 288), face(0.6, 0, 0, 0, 0, 0.98 - k * 0.02));
  if (b < 22) return inRoom(p, (g) => (Math.floor(b * 2) & 1 ? P.cone(g, p) : P.digit(g, p)), { ...Q.roomCam([-0.42 + 0.2 * u2, 0.78, 0.55], [0.03, 0.86, 0], 0.42, 0.42), roll: -0.12 }, { jump: 0.7 });
  const am = smooth(352, 384, p);
  return inRoom(p, (g) => P.wrong(g, p, 352, 0.12 + am * 0.5 * (0.4 + level("say", p))), face(lerp(0.62, 0.34, am), 0, 0, 0, 0, 0.98), { F: { snow: am * 0.35, split: 0.003 * am, conv: 1 + am * 5 } });
}
function build(p) {
  const b = p / 16, s = p - 384;
  if (b < 25) return inRoom(p, (g) => P.lips(g, p, { bg: K }), face(lerp(0.55, 0.42, ease(s / 16)), 0, 0, 0, 0, 0.98));
  if (b < 26) {
    const T = [0, 3, 6, 8, 10, 12, 14], i = T.filter((t) => fr(b) * 16 >= t).length - 1, z = [1, 0.8, 0.62, 0.48, 0.36, 0.26, 0.18][i];
    return inRoom(p, (g) => P.busy(g, p, 400), { ...face(0.6 * z, 0, 0.115 * (1 - z), 0, 0.115 * (1 - z), 0.98), roll: (i % 2 ? 1 : -1) * 0.02 * i });
  }
  if (b < 27) return inRoom(p, (g) => (fr(b) < 0.5 ? P.digit(g, p) : P.lips(g, p)), face(lerp(0.5, 0.3, fr(b)), 0, 0, 0, 0, 0.98), { F: { split: 0.004 * fr(b) } });
  const z = fr(b) * 16;
  return inRoom(p, z < 4 ? "clockface" : "hold", face(lerp(0.9, 1.0, ease(z / 16)), 0, 0, 0, 0, 1.25), { lights: 0, sun: 0.05, F: { exp: z < 14 ? 1 : z < 15.7 ? 0.6 : 0 } });
}
function first(p) {
  const b = p / 16, k = kick(p), wa = level("warp", p), sh = shake(p * 5, 0.006 * wa);
  if (b >= 35.45) return inRoom(p, (g) => {
    g.clear();
    g.big("3", 22, 8, 6, W);
    g.flush(1, 25);
    header(g, p);
  }, face(0.5, 0, 0, 0, 0, 0.9), { lights: 0 });
  const n = b >= 31.5 && b < 32 ? "1" : b >= 33.5 && b < 34 ? "2" : null;
  if (n) return inRoom(p, (g) => {
    g.clear();
    g.rect(0, 3, 80, 72, n === "1" ? Y : C);
    g.big(n, 22, 8, 6, K);
    g.flush(1, 25);
    header(g, p);
  }, face(0.6 - k * 0.03, 0, 0, 0, 0, 0.9));
  if (b < 30) return inRoom(p, (g) => P.solo(g, p, { i: Math.floor(b), move: b < 29 ? "gun" : "run", bg: b < 29 ? B : M }), face(0.6 - k * 0.02, sh[0], sh[1], 0, 0, 0.96), { jump: 0.4 });
  if (b < 32) return inRoom(p, (g) => P.cone(g, p), { ...Q.roomCam([0.62 - 0.25 * fr(b / 2), 0.4 + sh[1] * 3, 1.0], [0.08, 0.8 + sh[0] * 3, 0], 0.42, 0.42), roll: 0.07 }, { jump: 1.6, bulge: k * 0.4 });
  if (b < 34) return inRoom(p, (g) => P.crew(g, p, { i: 2 }), face(0.6 - k * 0.02, sh[0], sh[1], 0, 0, 0.96), { jump: 0.4 });
  return inRoom(p, (g) => P.solo(g, p, { i: 5, move: "skank" }), Q.roomCam([sh[0] * 4, 1.15, 1.55 - 0.5 * fr(b / 2)], [0, 0.86 + sh[1] * 3, 0], 0.36, 0.42), { jump: 1.6, sofa: false, bulge: k * 0.3, sitter: 0 });
}
function pull(p) {
  const s = p - 576;
  if (s < 20) {
    const t = lerp(567, 514, clamp(s / 19) ** 1.35), F = first(t);
    return { ...F, vhs: 1, split: 0.006 };
  }
  if (s < 36) return inRoom(p, "thanks", face(0.62, 0, 0, 0, 0, 1.0), { sitter: 1, F: { vhs: Math.exp(-(s - 20)) } });
  if (s < 48) return inRoom(p, (g) => P.digit(g, p, { inv: 1 }), face(0.5 - 0.02 * Math.floor(s - 36), 0, 0, 0, 0, 0.98));
  const u = (s - 48) / 16;
  return wallShot(p, u);
}
const LED = (g) => {
  for (let i = 0; i < g.tvs.length; i += 24) {
    const m = g.tvs.slice(i, i + 12), q = [0.305, -0.232, 0.03], P0 = [0, 4, 8].map((r) => m[r] * q[0] + m[r + 1] * q[1] + m[r + 2] * q[2] + m[r + 3]);
    Q.glowPt(g.glows, P0, 0.05, [0.5, 0.02, 0.01], 5);
  }
};
function wallShot(p, u) {
  const s = p - 624;
  paint(1, (g) => P.hold(g, p));
  return RIGS(p, "wall", cam([0, 0.8, lerp(3.4, 3.1, u)], [0, 1.7, 0], 0.5, 0.5), (i, c, r) => ({ layer: 1, bright: s > 7 && c === 4 && r === 2 ? 1 : 0 }), { cols: 11, rows: 7, extra: LED, F: { exp: 1.2 } });
}

function drop1(p) {
  const b = p / 16, k = kick(p), sh = shake(p * 4, 0.02 * level("warp", p)), u = fr(b / 2);
  const sir = sirenAt(p);
  if (b < 42) {
    paint(9, (g) => P.cone(g, p));
    const LT = "PLEASHOD", beat = Math.floor(p / 4);
    [...LT].forEach((ch, i) => paint(1 + i, (g) => {
      const top = i < 5, c0 = [R, Y, G, C, M][(i + beat) % 5], inv = (i + beat) % 2;
      g.clear();
      if (inv) g.rect(0, 0, 80, 75, c0);
      g.big(ch, 16, 2, 8, inv ? K : top ? W : c0);
      g.flush(0, 25);
    }));
    const e = outExpo((p - 640) / 10);
    return RIGS(p, "wall", cam([sh[0], 1.5 + sh[1], lerp(1.2, 3.5, e) - 0.5 * ease(b - 40.6)], [0, lerp(1.7, 2.1, e), 0], 0.52, 0.62), (i, c, r) => {
      const d = Math.hypot(c - 5.5, r - 3), ch = r === 4 && c > 2 && c < 9 ? "PLEASE"[c - 3] : r === 2 && c > 3 && c < 8 ? "HOLD"[c - 4] : null;
      return ch ? { layer: 1 + LT.indexOf(ch), bulge: pump(p, d) * 0.5 } : { layer: 9, bulge: pump(p, d) * 1.2 };
    }, { cols: 12, rows: 7, F: { split: 0.004 * k } });
  }
  if (b < 44) {
    [1, 2, 3, 4].forEach((l) => paint(l, (g) => P.solo(g, p, { i: l + (Math.floor(b) & 1), move: ["gun", "run", "skank", "step"][l - 1] })));
    return RIGS(p, "wall", { ...cam([lerp(-3.1, -1.4, u), 0.32, 1.25], [lerp(-0.6, 1.2, u), 1.25, -0.1], 0.55, 0.5), roll: -0.06 }, (i, c, r) => ({ layer: 1 + ((c + r * 2 + Math.floor(b * 2)) % 4), bulge: pump(p, Math.abs(c - 5)) * 0.6 }), { cols: 11, rows: 7, extra: (g) => sir && beacon(g, [0, 4.6, 0.4], p, sir, [1, 0.06, 0.03]) });
  }
  if (b < 46) {
    paint(1, (g) => P.solo(g, p, { i: 3, move: b < 45 ? "wave" : "low", bg: B }));
    paint(2, (g) => P.solo(g, p, { i: 4, move: "run", bg: M }));
    return RIGS(p, "wall", cam([sh[0] * 0.5, 1.95, lerp(4.0, 3.3, ease(u))], [0, 1.96, 0], 0.54, 0.45), (i, c, r) => (c > 2 && c < 10 ? { layer: 1, crop: crop(c - 3, r, 7, 6, 0, 0.04, 1, 0.96), bulge: pump(p, 0) * 0.35 } : { layer: 2, bulge: pump(p, Math.abs(c - 6)) * 0.8 }), { cols: 13, rows: 6, jit: 0.025 });
  }
  if (b < 48) {
    [1, 2].forEach((l) => paint(l, (g) => (l === 1 ? P.siren(g, p) : P.cone(g, p))));
    paint(3, (g) => P.stripes(g, p));
    const z = -(p - 736) * 0.17;
    return RIGS(p, "hall", { ...cam([Math.sin(p * 0.12) * 0.3, 1.25 + sh[1], z + 1], [Math.sin(p * 0.12 + 0.6) * 0.2, 1.35, z - 3], 0.62, 0.55), roll: 0.05 * Math.sin(p * 0.2) }, (i, c, r) => ({ layer: r === 1 || r === 3 ? (Math.floor(c / 2) + Math.floor(p / 4)) % 2 + 1 : r === 2 ? 3 : 2, bulge: pump(p, Math.abs((c >> 1) * 0.7 + z) * 0.5) }), { cols: 20, rows: 5, extra: (g) => sir && beacon(g, [0, 3.1, z - 5], p, sir, [1, 0.06, 0.03]) });
  }
  if (b < 50) {
    const i0 = find(D.stab, p), N = [];
    for (let j = 0; j < 6; j++) {
      const e = D.stab[Math.max(0, i0 - j)];
      paint(1 + j, (g) => {
        const c0 = [R, Y, G, C, M, W][((i0 - j) % 6 + 6) % 6], inv = j === 0 && p - e[0] < 1.6;
        g.clear();
        if (inv) g.rect(0, 0, 80, 75, c0);
        g.big(e[2], 22, 8, 6, inv ? K : c0);
        g.flush(0, 25);
      });
    }
    return RIGS(p, "pile", cam([Math.sin(p * 0.05) * 1.1, 0.75, 3.6 - 0.4 * u], [0, 1.28, 0], 0.46, 0.48), (i) => ({ layer: 1 + ((i * 5 + 2) % 12 % 6), bulge: pump(p, i * 0.1) * 0.5 }), { F: { wet: [0.2, 0.6, 26, 2.4] } });
  }
  if (b < 52) {
    paint(1, (g) => P.cone(g, p));
    paint(2, (g) => P.stripes(g, p, { dir: -1 }));
    paint(3, (g) => P.solo(g, p, { i: 2 }));
    const z = -(p - 800) * 0.13;
    return RIGS(p, "field", { ...cam([Math.sin(p * 0.08) * 1.4, 1.55, z + 0.6], [Math.sin(p * 0.08 + 0.4) * 1.2, 0.0, z - 1.9], 0.6, 0.5), roll: 0.1 * Math.sin(p * 0.1) }, (i, c, r) => ({ layer: 1 + ((c * 3 + r * 5 + Math.floor(p / 8)) % 3), bulge: pump(p, Math.hypot(c - 5, r - 5 + z)) }), { cols: 12, rows: 18 });
  }
  if (b < 54) {
    const lip = b >= 53.2;
    paint(1, (g) => (lip ? P.lips(g, p, { bg: B }) : P.crew(g, p, { i: 1, bars: 1 })));
    paint(2, (g) => P.crew(g, p, { i: 5, move: "gun" }));
    const a = lerp(-0.5, 0.5, u);
    return RIGS(p, "arc", cam([Math.sin(a) * 0.8, 1.35 + sh[1], 1.5], [Math.sin(-a * 1.6) * 2.4, 1.5, 0.2], 0.62, 0.5), (i, c, r) => (lip ? { layer: 1, crop: crop(c % 5, r, 5, 5), bulge: pump(p, 0) * 0.3 } : { layer: 1 + ((c + r) % 2), bulge: pump(p, Math.abs(c - 7)) * 0.6 }), { cols: 15, rows: 5 });
  }
  const stop = b >= 55.8;
  paint(1, (g) => P.lips(g, p, { bg: b < 55 ? M : K }));
  paint(2, (g) => P.solo(g, p, { i: 6, move: "run" }));
  paint(3, (g) => P.cone(g, p));
  return RIGS(p, "pile", cam([0.2 + sh[0], 1.25 + sh[1], lerp(2.9, 1.5, ease(fr(b / 2)))], [0.02, 1.3, 0], 0.46, 0.44), (i) => ({ layer: stop || b >= 55.36 ? 1 : 1 + (i % 3), bright: stop && i !== 0 ? 0 : 1, bulge: pump(p, i * 0.1) * 0.5 }), {});
}

const ORG = [
  [56, "football", 0.6, [0, 0], 0], [58, "weather", 0.52, [0.02, 0], 0], [60, "holiday", 0.6, [0, 0.0], 0], [62, "stars", 0.5, [-0.03, 0.02], 0.02], [64, "sing", 0.6, [0, 0], 0], [66, "quiz", 0.56, [0, 0], 0], [68, "sing2", 0.6, [0, 0], 0], [70, "recipe", 0.6, [0, 0], 0],
];
function organ(p) {
  const b = p / 16, i = Math.min(7, Math.floor((b - 56) / 2)), [a, n, d, [x, y], rl] = ORG[i], u = (b - a) / 2, o = orgAt(p), e = o && !o.off ? Math.exp(-o.u * 0.8) : 0;
  const roll = (g) => {
    const s = p - a * 16;
    if (s < 1.6) {
      for (let r = 1 + Math.floor((s / 1.6) * 24); r < 25; r++) g.band(r, K);
      header(g, p, String(100 + (Math.floor(s * 97) % 799)));
    }
  };
  const draw = (g) => {
    if (n === "sing") {
      const s = singAt(p);
      P.keys(g, p);
      if (s) {
        g.clear();
        g.rect(0, 3, 80, 72, [B, M, R, G, B, M][s.i % 6]);
        g.big(s.e[2], 22, 8, 6, s.u < 0.8 ? W : Y);
        g.flush(1, 25);
        header(g, p);
      }
    } else if (n === "sing2") P.crew(g, p, { n: 3, i: Math.floor(b / 1) % 4, size: 58, floor: B });
    else P[n](g, p, a * 16);
    if (b >= 71.5) P.listings(g, p);
    roll(g);
  };
  const wide = i === 3 || i === 6;
  const side = i % 2 ? 1 : -1;
  const c = wide ? { ...Q.roomCam([side * lerp(0.5, 0.35, u), 0.9, 0.72 - e * 0.01], [side * 0.03, 0.87, 0], 0.32, 0.4), roll: side * 0.05 } : { ...face(d + 0.02 - 0.05 * u - e * 0.006, x * u, y * u, x * u, y * u, 1.02), roll: rl };
  return inRoom(p, draw, c, { jump: 0.25, sitter: 0, sofa: false });
}

function estateFrame(p, c, paintWin, o = {}) {
  const S = { solids: [], glows: [] };
  Q.winClear(w);
  paintWin && paintWin();
  const L = Q.street(S, p, -84, 84, 16, 8);
  if (o.kiosk !== 0) Q.kiosk(S, [-14, 0, 38], o.kiosk ?? 1);
  if (o.masts !== false) for (const x of [-60, 5, 58]) {
    box(S.solids, [x, 176, -8], [0.18, 8, 0.18], 0.05, [0.05, 0.05, 0.05]);
    Q.glowPt(S.glows, [x, 184.4, -8], 2.4, V.mul([1, 0.04, 0.02], 0.35 + 0.65 * (Math.floor(p / 8) & 1)), 5);
  }
  if (o.park !== 0) Q.parkInto(S.solids);
  Q.lightsFar(S.glows, 0.8);
  if (o.extra) o.extra(S);
  return { ...NIGHT, facs: Q.estate(o), solids: S.solids, glows: S.glows, win: 1, used: [], ground: [5000, 0, 0, 0], wet: [0.02, 0.09, 1.2, 0], light: { uAmb: [0.01, 0.008, 0.007], ...Q.lamps([...L, { p: [-14, 1.6, 39], r: 1.4, c: [1.4, 1.0, 0.5] }]) }, cam: c, house: 0.5, sod: 1, gain: 1.5, ...o.F };
}
const lineY = (d) => (0.14 * d) / (1 + d / 40);
const lamp = (S, a) => a > 0 && Q.glowPt(S.glows, V.add(Q.ROOM, [0, 1.4, 4.4]), 7, [0.03 * a, 0.75 * a, 0.08 * a], 5);
function breakPart(p) {
  const s = p - 1152, u = s / 224;
  const e = ease(clamp(u)) * 0.35 + clamp(u) * 0.65, d = 0.6 * Math.exp(e * Math.log(330 / 0.6));
  const hero = Q.ROOM, die = clamp((p - 1376) / 12), h0 = lerp(0, 1, smooth(0.45, 1, u));
  const y = SCY + lineY(d), c = { p: [hero[0] + Math.sin(u * 2.2) * d * 0.05 * smooth(0.5, 1, u), hero[1] + y, hero[2] + d], t: [hero[0], hero[1] + SCY, hero[2]], nh: lerp(0.33, 0.42, smooth(0, 0.6, u)), nw: lerp(0.43, 0.34, smooth(0, 0.6, u)) };
  const pad = [M, B, C, R, M, B, C, G];
  const paintWin = () => {
    if (d < 3) return;
    const ch = Math.floor((p - 1184) / 32), col = pad[((ch % 8) + 8) % 8], q = singAt(p), aL = clamp((p - 1312) / 48);
    for (let y0 = 0; y0 < 60; y0++) for (let x = 0; x < 48; x++) {
      const r = rnd(x, y0), dd = Math.hypot((x - 24) * 1.29, y0 - 30);
      if (x === 24 && y0 === 30) {
        Q.winPut(w, x, y0, G, 1);
        continue;
      }
      let a = 0, cc = col;
      if (r < 0.2 + 0.5 * h0 && p > 1184) {
        const wv = 0.55 + 0.45 * Math.sin(dd * 0.35 - p * 0.18);
        a = (0.22 + 0.5 * wv * wv) * smooth(1184, 1230, p) * (0.5 + 0.5 * h0);
        cc = r < 0.1 ? Y : col;
      }
      if (p >= 1312 && r > 1 - aL * 0.5) {
        const k = keyHit(NUMBER[Math.floor(rnd(x, y0 + 5) * 11)], p, 0.7);
        if (k > 0.2) [a, cc] = [k, W];
      }
      if (die > 0 && rnd(x, y0 + 70) < die * 1.02) a = 0;
      if (a > 0) Q.winPut(w, x, y0, cc, a);
    }
  };
  const F = estateFrame(p, c, paintWin, { extra: (S) => lamp(S, die), F: { house: lerp(0.45, 0.35, u) * (1 - die), near: Math.min(0.3, d * 0.2) } });
  paint(0, (g) => {
    P.hold(g, p);
    if (sayAt(p) && p < 1190) corrupt(g, p, 0.25 * level("say", p));
  });
  const r = Q.room(p, { layer: 0, avg: w.avg(pages[0]), sitter: 1, lights: 1 });
  if (d < 90) {
    F.solids = r.solids.concat(F.solids);
    F.glows = r.glows.concat(F.glows);
    F.tvs = r.tvs;
    F.used = [0];
    F.hole = r.hole;
    F.glass = r.glass;
    F.light = d < 6.5 ? r.light : { ...r.light, uAmb: [0.012, 0.01, 0.01] };
  }
  const near = 1 - smooth(4, 14, d);
  F.fog = [lerp(0.0008, 0, near), 0, 0, 0.004];
  F.exp = lerp(1.15, 1, near);
  if (p > 1392) {
    F.cam = { ...c, zoom: lerp(1, 0.9, ease((p - 1392) / 16)) };
  }
  F.halo = 0.3;
  if (d <= 60) delete F.ground;
  return F;
}
const winText = (s, x, y, sc, c, a = 1, map) => {
  const g = pages[10];
  g.clear();
  g.big(s, 0, 0, sc, c || W);
  const W0 = g.bigW(s, sc), H0 = 9 * sc;
  for (let j = 0; j < H0; j++) for (let i = 0; i < Math.min(80, W0); i++) if (g.sx[j * PW + i]) Q.winPut(w, x + i, y + H0 - 1 - j, map ? map(i, j) : c, a);
};
const bgWin = (f) => {
  for (let y = 0; y < 60; y++) for (let x = 0; x < 48; x++) {
    const q = f(x, y);
    if (q) Q.winPut(w, x, y, q[0], q[1]);
  }
};
const giant = (p, mv, i, o = {}) => {
  const b = Math.floor((p / 4) * 8) / 8, f = { ...fit(i), ...o.fit }, S = person(mv, b, f);
  Q.winBlit(w, 0, 0, 48, 60, S.map(([a, c, r, s, q]) => [a, c, r + 0.026, s + 0.026, 0]), o.x ?? 24, 59, o.size ?? 52, o.flip ?? 1, () => 0, 0);
  Q.winBlit(w, 0, 0, 48, 60, S, o.x ?? 24, 59, o.size ?? 52, o.flip ?? 1);
};
function drop2(p) {
  const b = p / 16, k = kick(p), wa = warpAt(p), wl = level("warp", p), wb = level("wob", p), sir = sirenAt(p), u = fr(b / 2), sh = shake(p * 4, 0.5 * wl);
  const BL = (x, y, z) => ({ blue: [x, y, z, p * 0.55 * 1.0] });
  const rays = (c1, sp = 0.25) => bgWin((x, y) => {
    const d = Math.abs((x - 23.5) * 1.29 + Math.sin(y * 0.16 + p * 0.5) * wl * 9 * (0.5 + wb));
    return Math.floor(d / 6 - p * sp) & 1 ? [c1, 0.62] : null;
  });
  const nowOn = [90, 94, 98, 102].some((q) => p >= q * 16 && p < q * 16 + 5.5), busy = [89, 93, 97, 101].some((q) => p >= q * 16 + 13 && p < q * 16 + 16);
  const words = () => {
    if (nowOn) {
      bgWin(() => [Y, 1]);
      winText("NOW", 5, 22, 2, 0, 0, () => 0);
      return true;
    }
    if (busy) {
      const h = p % 16 >= 15 ? 1 : 0;
      bgWin((x, y) => ((y >> 2) + h) & 1 ? [R, 0.5] : null);
      winText("BUSY", 10, 25, 1, W);
      return true;
    }
    return false;
  };
  if (b < 90) {
    const e = outExpo((p - 1408) / 12);
    return estateFrame(p, cam([sh[0], lerp(60, 34, e) + sh[1], lerp(120, 215, e) - 20 * u], [0, lerp(84, 74, e), 0], 0.47, 0.42), () => words() || (rays(B), giant(p, "gun", 0)), { F: { split: 0.003 * k, house: 0.15 } });
  }
  if (b < 92) return estateFrame(p, { ...cam([-19.5 + u * 2.5, 1.5, 45.5], [-2, 27 + u * 8, 0], 0.72, 0.5), roll: 0.05 }, () => words() || (rays(R, 0.1), giant(p, "run", 2)), { F: { house: 0.15, near: 0.1, ...(sir > 0.02 ? BL(30, 3, 30) : {}) }, extra: (S) => sir && Q.glowPt(S.glows, [30, 3, 30], 6 * sir, [0.1, 0.3, 1.4], 4) });
  if (b < 94) {
    const v = u;
    return estateFrame(p, { ...cam([lerp(-110, 40, v), 70 + sh[1], 62], [lerp(-75, 62, v), 80, 0], 0.62, 0.5), roll: -0.09 }, () => words() || bgWin((x, y) => {
      const q = p - Math.abs(x - 23.5) * 0.12, h = 6 + 54 * ((level("loud", q) + level("loud", q - 1) + level("loud", q - 2) + level("loud", q - 3)) / 4) ** 1.6 * (0.45 + 0.55 * Math.sin(x * 0.6 + p * 0.14) ** 2);
      return y < h ? [y > h - 3 ? W : y > 38 ? R : y > 22 ? Y : G, 0.95] : null;
    }), { F: { house: 0.12 } });
  }
  if (b < 96) {
    const stop = b >= 95.87;
    return estateFrame(p, cam([lerp(60, 22, ease(u)) + sh[0], 48, 175], [0, 80, 0], 0.5, 0.42), () => {
      if (stop || words()) return;
      rays(M);
      giant(p, "skank", 4, { x: 13, size: 40 });
      giant(p, "wave", 3, { x: 35, size: 40, flip: -1 });
      if (b >= 94.87) bgWin((x, y) => (rnd(Math.floor(y / 3), Math.floor(p)) < level("say", p) * 0.42 ? [1 + Math.floor(rnd(x + Math.floor(p * 2) * 7, y) * 7), 1] : null));
    }, { F: { house: 0.12, split: b >= 94.87 ? 0.006 : 0.002 * k } });
  }
  if (b < 98) {
    const y = lerp(150, 58, ease(u) * 0.4 + u * 0.6);
    return estateFrame(p, { ...cam([-8 + sh[0], y + 34, 30], [4, y - 26, 0], 0.7, 0.5), roll: 0.35 - 0.3 * u }, () => words() || bgWin((x, yy) => {
      const c = wa ? [R, Y, G, C, M, B][wa.e[2] % 6] : B;
      return Math.floor((yy + p * 2.2 + Math.abs(x - 23.5) * (0.5 + wb)) / 5) & 1 ? [c, 0.95] : null;
    }), { F: { house: 0.1 } });
  }
  if (b < 100) {
    const st = b >= 99.62;
    return estateFrame(p, cam([-17.6 + u * 1.2, 1.25, 43.2 - u * 0.6], [-12.2, 2.9, 30], 0.44, 0.42), () => !st && (words() || (rays(G), giant(p, "low", 5))), { F: { house: 0.12, near: 0.1, split: 0.002 * k } });
  }
  if (b < 102) {
    const key = lastKey(p);
    return estateFrame(p, cam([sh[0], 78 + sh[1], 170 - 15 * u], [0, 80, 0], 0.5, 0.36), () => {
      if (words() || !key) return;
      const c0 = [R, Y, G, C, M, W][key.i % 6], inv = key.u < 1.4;
      if (inv) bgWin(() => [c0, 0.8]);
      winText(key.n, 6, 3, 6, c0, inv ? 0 : 1, inv ? () => 0 : null);
    }, { F: { house: 0.1, split: 0.004 * Math.exp(-(key ? key.u : 9)) } });
  }
  const stop = b >= 103.8;
  return estateFrame(p, cam([lerp(10, 130, ease(u)), lerp(60, 118, ease(u)), lerp(170, 330, ease(u))], [lerp(0, -20, u), lerp(78, 70, u), 0], 0.48, 0.42), () => {
    if (stop) return Q.winPut(w, 24, 30, G, 1);
    if (words()) return;
    rays(C);
    giant(p, "gun", 1, { x: 24 });
  }, { extra: (S) => lamp(S, stop ? 1 : 0), F: { house: stop ? 0 : 0.15 } });
}

const RIFF = D.sing.filter((e) => e[0] >= 104 * 16 && e[0] < 108 * 16).slice(0, 11).map((e) => e[0] - 104 * 16);
const FCOL = [Y, C, G, M, R, W, Y, C, G, M, R];
function cityFrame(p, c, o = {}) {
  const S = { solids: [], glows: [] }, bar4 = Math.floor((p - 1664) / 64), s = (p - 1664) % 64, cyc = (p - 1664) % 32;
  Q.winClear(w);
  const fade = o.fade ?? 1;
  Q.CITY.forEach((t, i) => {
    const a = RIFF[i], v = cyc - a;
    let e = o.all ? 1 : 0;
    if (!o.all) {
      const u0 = v >= 0 ? v : s >= 32 || bar4 > 0 ? v + 32 : 99;
      e = v >= 0 ? 0.55 + 0.45 * Math.exp(-v * 0.25) : u0 < 99 ? 0.35 : 0;
    }
    const col = FCOL[(i + bar4) % 11], flash = !o.all && v >= 0 && v < 2.2;
    const y0 = t.ny - 27;
    if (flash) for (let y = 0; y < t.ny; y++) for (let x = 0; x < 14; x++) Q.winPut(w, t.wx + x, y, col, 0.9);
    if (e > 0) winText(t.n, t.wx + 1, y0, 2, flash ? 0 : col, flash ? 0 : e * fade, flash ? () => 0 : null);
    const top = [t.x, t.ny * 2.8, t.z - 6];
    box(S.solids, [top[0], top[1] + 7, top[2]], [0.25, 7, 0.25], 0.05, [0.05, 0.05, 0.05]);
    Q.glowPt(S.glows, [top[0], top[1] + 14.4, top[2]], 3.4, V.mul([1, 0.05, 0.02], 0.4 + 0.6 * ((Math.floor(p / 8) + i) & 1)), 5);
    if (!o.nobeam && v >= 0 && v < 10) {
      const q = Math.exp(-v * 0.28), rgb = [col & 1, (col >> 1) & 1, (col >> 2) & 1];
      Q.beam(S.glows, [top[0], top[1], top[2]], [top[0] + (i - 5) * 9, top[1] + 420, top[2] - 60], 5, 34, V.mul(rgb, 0.42 * q), 1.5);
    }
  });
  let sg = [0, 0, 0, 0];
  if (!o.all && !o.nobeam) for (let i = 0; i < 11; i++) {
    const v = cyc - RIFF[i], n = i < 10 ? RIFF[i + 1] - RIFF[i] : 99;
    if (v >= 0 && v < n) {
      const col = FCOL[(i + bar4) % 11], a = 0.16 * Math.exp(-v * 0.16);
      sg = [(col & 1) * a, ((col >> 1) & 1) * a, ((col >> 2) & 1) * a, clamp((Q.CITY[i].x - c.p[0]) / Math.max(80, c.p[2] - Q.CITY[i].z), -1.2, 1.2)];
    }
  }
  Q.lightsFar(S.glows, 0.8, 1.4, -60);
  for (let i = 0; i < 34; i++) Q.glowPt(S.glows, [lerp(-420, 420, i / 33), 7, 98 + 60 * ((i / 33 - 0.5) * 2) ** 2], 4.2, [0.62, 0.27, 0.055], 6);
  return { ...NIGHT, facs: Q.city(), solids: S.solids, glows: S.glows, win: 1, used: [], skyG: sg, ground: [6000, 0, 0, 0], wet: [0.62, 0.02, 0.35, 0], light: { uAmb: [0.008, 0.006, 0.006] }, cam: c, house: 0.3 * (o.house ?? 1), sod: 0.9, gain: 2.5, fog: [0.00055, 0, 0, 0.004], bloom: 0.22, ...o.F };
}
function peak(p) {
  const b = p / 16, k = kick(p), sh = shake(p * 3, 0.9 * level("warp", p)), u4 = fr((b - 104) / 4);
  const F = { split: 0.002 * k };
  if (b < 108) {
    const e = outExpo((p - 1664) / 14);
    return cityFrame(p, cam([sh[0], lerp(90, 26, e) + sh[1], lerp(440, 560, e) - 24 * u4], [0, lerp(70, 88, e), 0], 0.36, 0.74), { F });
  }
  if (b < 112) {
    const x = lerp(-520, 330, u4), z = lerp(330, 190, Math.sin(u4 * Math.PI));
    return cityFrame(p, { ...cam([x, 70 + 20 * Math.sin(u4 * 5) + sh[1], z], [x + 190, 74, 10], 0.52, 0.5), roll: 0.08 * Math.sin(u4 * 6) }, { F });
  }
  if (b < 116) {
    const a = lerp(-0.75, 0.75, u4), stop = b >= 111.87 && b < 112;
    return cityFrame(p, cam([Math.sin(a) * 430, 250 - 60 * u4, Math.cos(a) * 400 + 90], [0, 60, 20], 0.46, 0.8), { F });
  }
  const e = ease(u4);
  return cityFrame(p, cam([0, lerp(3.2, 12, e), lerp(470, 640, e)], [0, lerp(92, 84, e), 0], lerp(0.4, 0.34, e), lerp(0.7, 0.68, e)), { F });
}
function outro(p) {
  const s = p - 1920;
  if (s < 96) {
    const u = s / 96, e = ease(u) * 0.5 + u * 0.5, d = 560 * Math.exp(e * Math.log(0.95 / 560));
    const hero = Q.ROOM, c = { p: [hero[0] + d * 0.12 * (1 - u), hero[1] + SCY + lineY(d), hero[2] + d], t: [hero[0], hero[1] + SCY, hero[2]], nh: lerp(0.42, 0.34, u), nw: lerp(0.4, 0.42, u), roll: 0.05 * Math.sin(u * 5) };
    const F = estateFrame(p, c, () => {
      const off = smooth(8, 80, s);
      if (d > 5) bgWin((x, y) => {
        if (x === 24 && y === 30) return [Y, 1];
        const r = rnd(x, y);
        return r > off * 1.05 && r < 0.72 ? [[Y, C, G, M, R, W][Math.floor(rnd(x + 3, y) * 6)], 0.55 * (0.4 + 0.6 * Math.abs(Math.sin(p / 4 * Math.PI + r * 30)))] : null;
      });
    }, { F: { house: 0.3 * (1 - u), halo: 0.3, near: Math.min(0.3, d * 0.2), exp: 1.1 } });
    paint(0, (g) => P.busy(g, p, 1920));
    if (d < 90) {
      const r = Q.room(p, { layer: 0, avg: w.avg(pages[0]), sitter: 0, crown: 1, lights: 1 });
      F.solids = r.solids.concat(F.solids);
      F.glows = r.glows.concat(F.glows);
      F.tvs = r.tvs;
      F.used = [0];
      F.hole = r.hole;
      F.glass = r.glass;
      F.light = r.light;
      F.fog = [0, 0, 0, 0.008];
    }
    if (d < 60) delete F.ground;
    return F;
  }
  if (s < 160) {
    const u = (s - 96) / 64, b = p / 16;
    return inRoom(p, (g) => (b < 126.5 ? P.index(g, p, 2000) : P.queue(g, p, 2024)), Q.roomCam([lerp(-0.7, 0.55, ease(u)), lerp(0.7, 1.15, ease(u)), lerp(1.4, 2.0, u)], [0.1, 0.8, -0.1], 0.38, 0.42), {});
  }
  const u = (p - 2080) / 32, off = p >= 2109 ? clamp((p - 2109) / 5) : 0, dot = p >= 2109 ? Math.exp(-(p - 2109) * 0.13) : 0;
  return inRoom(p, p < 2085 ? (g) => P.listings(g, p) : "bye", face(lerp(1.05, 0.95, ease(u)), 0, 0, 0, 0, 1.15), { sitter: 0, sofa: false, bright: off ? 0.0 : 1, lights: p >= 2109 ? 0 : 1, sun: 0.22, F: { off: off ? [Math.max(0.001, off), dot, 0, 0] : undefined } });
}
const bursts = (t) => {
  const b = new Float32Array(24), c = new Float32Array(24), glow = [0, 0, 0];
  for (let i = 0; i < 6; i++) {
    const per = 2.7 + i * 0.37, u = t + i * 0.83, k = Math.floor(u / per), f = t < i * 0.35 ? 0 : fr(u / per), s = i * 37 + k * 11, col = [R, G, Y, B, M, C, W, Y][Math.floor(rnd(s, 1) * 8)];
    const rgb = [col & 1 ? 1 : 0.12, col & 2 ? 0.9 : 0.1, col & 4 ? 1 : 0.1];
    b.set([(rnd(s, 2) - 0.5) * 1.6, (rnd(s, 3) - 0.15) * 0.55, f, 0.24 + 0.24 * rnd(s, 4)], i * 4);
    c.set([...rgb, rnd(s, 5) * 90], i * 4);
    if (f > 0.2) {
      const g = Math.exp(-(f - 0.2) * per * 1.9);
      for (let q = 0; q < 3; q++) glow[q] += rgb[q] * g * 0.5;
    }
  }
  return { b, c, glow };
};
export function after(p, t) {
  const f = bursts(t), r = inRoom(p, "bye", face(0.95, 0, 0, 0, 0, 1.15), { sitter: 0, sofa: false, bright: 0, lights: 0, sun: 0.22, F: { fire: 5, bursts: f } });
  r.glass = V.add(Q.ROOM, [0, 1.3, 2.3]).concat(1);
  r.light.uTvE = 0;
  r.light.uSunC = V.add(r.light.uSunC, V.mul(f.glow, 0.9));
  r.light.uAmb = V.add(r.light.uAmb, V.mul(f.glow, 0.05));
  r.used = [];
  r.t = t * 3;
  return r;
}
export function idle(t) {
  const p = 128 + ((t / D.step / 2) % 64);
  return { ...inRoom(p, "title", Q.roomCam([0.55 * Math.sin(t * 0.11), 1.02 + 0.05 * Math.sin(t * 0.17), 1.75], [0.05 * Math.sin(t * 0.11), 0.76, 0], 0.32, 0.34), { a: 128 }), t: t * 3 };
}
export function frame(p) {
  const b = p / 16;
  const f = b < 8 ? intro : b < 24 ? beatPart : b < 28 ? build : b < 36 ? first : b < 40 ? pull : b < 56 ? drop1 : b < 72 ? organ : b < 88 ? breakPart : b < 104 ? drop2 : b < 120 ? peak : outro;
  const F = f(p);
  F.t = p * 0.35;
  F.flash = fr(p / 8) < 0.62 ? 1 : 0;
  const s = sayAt(p), mc = b >= 48 && b < 53;
  if (s && !mc) {
    P.subs(pages[11], p);
    F.used = [...F.used, 11];
    F.subA = 1;
  }
  return F;
}
