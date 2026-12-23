import { I, M, textTex } from "./kit.js";
import { FOODS, act, hakken, puffs } from "./actors.js";
import { D, END, PIEP, S16, age, at, back, clamp, deg, hit, idx, into, kick, mix, out, rnd, smooth, snap, spring } from "./song.js";
const PI = Math.PI, sin = Math.sin, cos = Math.cos;

const cd = (p) => { const s = Math.max(0, Math.ceil((at(200) - p) * S16 - 0.02)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
const cur = (a, p) => { const e = a[idx(a, p)]; return e && p < e[0] + e[1] ? e : null; };
const beepOn = (p) => { const k = kick(p).e, e = k && k[2] && p < k[0] + k[1] ? [k[0], k[1], k[2]] : cur(D.buzz, p); return e; };
const face = (p) => { const e = beepOn(p); return e ? (e[1] > 5 ? "ピーー" : "ピ!") : cd(p); };
const sq = (p, a = 0.2) => a * Math.exp(-kick(p).age / 0.055);
const hop = (p, h = 0.4) => { const k = kick(p); return k.e && k.n && k.n[0] - k.e[0] <= 6 ? 4 * h * k.u * (1 - k.u) : 0; };
const HU = [[0.35, 1.05, 0.2, -0.2, 0.2], [0.35, 1.05, 0.2, -0.2, 0.2]];
const BAT = [[0.1, 0.05, 1.1], [-0.35, 0.45, 0.95], [0.75, 0.45, 0.8], [0.3, 1.15, 0.55]];
const conduct = (p, k = 1) => {
  const f = p / 4, i = Math.floor(f), u = out((f - i) / 0.6), a = BAT[(i + 3) % 4], b = BAT[i % 4], q = [0, 1, 2].map((j) => mix(a[j], b[j], u) * k);
  return [[0.1 + q[0] * 0.5, q[1] * 0.9 + 0.1, q[2] * 0.85, -0.5, 0.1], [q[0], q[1], q[2], -0.5, 0.05]];
};
const T = (W, s, x, y, h, o = {}) => {
  const a = W.asp, max = o.max ?? a * 1.9, f = a < 1.1 && x && !o.fix ? h * clamp(a * 1.15, 0.3, 1) : h, w = Math.min(max, f * textTex(s).a), r = Math.max(0, a * 0.97 - w / 2);
  W.tx.put(s, clamp(x * a, -r, r), y, o.z ?? 0.1, f * (o.pop != null ? Math.max(0.001, back(o.pop)) : 1), { ...o, max });
};
const pips = (W, p, t0) => {
  const P = W.asp < 1.1, X = P ? [-0.66, 0, 0.66, 0] : [-0.8, -0.56, -0.32, 0.36];
  for (let i = 0; i < 4; i++) if (p >= t0 + i * 2) T(W, i === 3 ? "ピーー" : "ピ", X[i], P && i === 3 ? 0.5 : 0.72, P && i < 3 ? 0.24 : 0.32, { fix: true, pop: (p - t0 - i * 2) * S16 / 0.08, rot: [0.06, -0.05, 0.05, 0][i] });
};
const since = (p, b, s = 0) => (p - at(b, s)) * S16;
const oven = (W, c, o = {}) => {
  const { p } = c, F = W.F;
  F.pal = o.pal || "oven";
  F.sun = [0.2, 1, 0.75];
  F.shr = 3;
  F.sht = [-0.4, 1, 0];
  W.flr.visible = false;
  W.mg.pose({ on: 1, led: face(p), spin: p * 0.05, ...o.mg });
  W.mg.door.visible = false;
  const h = o.hop ?? 0.16;
  W.inOven({ p, y: 0.33 + hop(p, h), sq: sq(p, 0.22), ry: 0.22 * sin(p / 9), ...o.bt });
  W.look([-0.45 + (o.dx || 0), 1.12 + (o.dy || 0), 0.4 + (o.d || 3.1)], [-0.45 + (o.tx || 0), 0.98 + (o.ty || 0), 0], (o.fov || 28) * W.punch(p), o.roll || 0);
};
const kitchen = (W, pal) => {
  W.kit.visible = true;
  W.F.pal = pal;
  W.F.sht = [0, 1.5, 0];
  W.F.shr = 9;
  W.flr.visible = false;
  W.setClock(2.78 + W.p * S16 / 3600);
  if (pal === "night") W.F.sun = [-0.55, 0.8, 0.75];
};
const clutter = (W, p, k = 1) => {
  const h = hop(p, 0.13 * k);
  act.toaster(W.P, p, -3.6, h * 0.8, -0.9, 0.3, 1.05);
  act.kettle(W.P, p, 3.9, 0.55 + h * 0.6, -0.9, 0.2, 1.05);
  W.stove.visible = true;
  W.stove.position.set(3.9, 0, -0.9);
  for (let i = 0; i < 3; i++) act.shak(W.P, 0, -5.6 + i * 0.6, 0.2 + h * (0.6 + i * 0.4) - 0.62, -1.4 + i * 0.1, 0.01);
  W.P.blend.add(M(-6.2, h, -1.2, 0, 0.3, 0, 1.1));
  W.P.jar.add(M(-6.2, h + 0.55, -1.2, 0, 0.3, 0, 1.1));
  W.P.jarb.add(M(-6.2, h + 0.55, -1.2, 0, 0.3, 0, 1.1));
};
const mg = (W, c, o = {}) => {
  const { p, h } = c, d = o.dance ?? true;
  W.mg.pose({ led: face(p), on: 1, spin: p * 0.05, sq: sq(p, 0.14), ...(d ? { legs: h.feet, bob: h.bob, hands: h.hands, bry: h.yaw, brz: h.lean } : {}), ...o });
  if (o.bento !== false) W.inOven({ p, y: 0.33 + hop(p, 0.18), eye: 1.1, mouth: 0.5 + 0.4 * hit("kick", p, 0.07), brow: 0.6, ...o.bt });
};
const fountain = (W, p, t0, o, n = 60, per = 26, v = [0, 9, 5], sp = 3.4, s = 1) => {
  for (let i = 0; i < n; i++) {
    const ph = p + (i / n) * per, cyc = Math.floor(ph / per), birth = cyc * per - (i / n) * per;
    if (birth < t0) continue;
    const t = (p - birth) * S16, r = (k) => rnd(i * 13.7 + cyc * 5.3 + k) - 0.5;
    const x = o[0] + (v[0] + r(1) * sp * 2) * t, y = o[1] + (v[1] + r(2) * sp) * t - 6.5 * t * t, z = o[2] + (v[2] + r(3) * sp) * t;
    if (y < -3) continue;
    W.P["food" + (i % FOODS.length)].add(M(x, y, z, r(4) * 8 + t * 7 * r(5) * 2, r(6) * 8 + t * 5, r(7) * 6, s * (0.75 + rnd(i) * 0.5) * clamp(t * 9)));
  }
};
const jaja = (W, p, b, s0, y = 0, ink = I.TYPE, o = {}) => {
  const L = [["ジャ", 0], ["ジャ", 2], ["ジャ", 4], ["ジャーン", 6]], P0 = at(b, s0), A = W.asp < 1.1;
  const pos = A ? [[-0.6, 0.68, 0.24], [0, 0.55, 0.26], [0.6, 0.42, 0.28], [0, 0.14, 0.42]] : [[-0.72, 0.7, 0.4], [-0.24, 0.74, 0.44], [0.27, 0.7, 0.48], [0.06, 0.12, 0.84]];
  L.forEach(([t, d], i) => { const a = (p - P0 - d) * S16; if (a >= 0) T(W, t, pos[i][0], pos[i][1] + y, pos[i][2], { fix: true, pop: a / 0.1, ink, rot: [0.09, -0.07, 0.08, -0.04][i] + (i === 3 ? sin(p * 5) * 0.008 * Math.exp(-a) : 0), z: 0.1 + i * 0.05, ...o }); });
};
const SV = 0.62, SY = (n) => (n ? deg(n) - 49 : -1.2) * 0.36;
const path = (q) => { const k = kick(q), n = k.n || k.e, u = k.u; return [mix(k.e[0], n[0], u) * SV, mix(SY(k.e[2]), SY(n[2]), smooth(u)) + 4 * (0.26 + 0.06 * Math.min(6, n[0] - k.e[0])) * u * (1 - u), u, k]; };
const drift = (p) => { let s = 0; for (let i = -6; i <= 6; i++) s += path(Math.max(at(8), p + i * 1.3))[1]; return s / 13; };
const staff = (W, c, o = {}) => {
  const { p } = c, F = W.F, P = W.P, X = (q) => q * SV, S = o.s || 0.84;
  F.shr = 9;
  const [x, y, u, k] = path(p), a = k.e, hold = a[3], cy = clamp(drift(p), 0.2, 6);
  F.sht = [x, cy, 0];
  F.bg = o.bg || [2, 0, 0, 0.75];
  W.flr.visible = false;
  for (const g of [2, 4, 6, 8, 10]) W.line.add(M(x, g * 0.36, 0, 0, 0, 0, 90, 0.075, 0.075));
  for (let b = Math.floor((p - 60) / 16); b < p / 16 + 5; b++) W.line.add(M(X(b * 16) - 0.55, 2.16, 0, 0, 0, 0, 0.085, 2.95, 0.085), b % 8 === 0 && F.pal !== "fate" ? I.RED : -1);
  let nt = 0;
  for (let i = idx(D.kick, p); i >= 0 && D.kick[i][0] > p - 56; i--) {
    const e = D.kick[i], ag = (p - e[0]) * S16, s = mix(0.45, 1, back(ag / 0.08)), yy = SY(e[2]), xx = X(e[0]);
    if (e[2]) {
      P.note.add(M(xx, yy, 0.05, 0, 0, 0, 1.35 * s, 1.35 * (2 - s), 1.2), e[3] ? (F.pal === "fate" ? I.WHITE : I.RED) : -1);
      if (e[1] <= 2) P.flag.add(M(xx, yy, 0.05, 0, 0, 0, 1.35));
      for (let l = 0; l * 0.36 >= yy - 0.1; l -= 2) W.line.add(M(xx, l * 0.36, 0, 0, 0, 0, 1.0, 0.07, 0.07));
      for (let l = 12; l * 0.36 <= yy + 0.1; l += 2) W.line.add(M(xx, l * 0.36, 0, 0, 0, 0, 1.0, 0.07, 0.07));
      if (ag < 1.15 && nt < 10) {
        nt++;
        const f = 1 - smooth(ag, 0.9, 1.15);
        W.t3.put(e[3] ? "ピーー" : "ピ", xx - 0.15, yy + 1.75 + 0.8 * out(ag / 0.7), 0.1, (e[3] ? 1.3 : 1.05) * Math.max(0.01, back(ag / 0.09) * f), { ink: F.pal === "fate" || F.pal === "fin2" ? I.TYPE2 : I.TYPE, rot: 0.16 * (rnd(e[0]) - 0.5), ry: o.tr || 0 });
      }
    } else P.xn.add(M(xx, yy, 0.05, 0, 0, 0, s));
  }
  const pr = 1 - u, legs = [[0, -0.15 - 0.2 * u * pr * 4, 0.1 + 0.5 * u * pr * 4, -0.4 * pr], [0, 0.1 * u, -0.25 - 0.6 * u * pr * 4, 0.6 * u]];
  if (a[0] % 4) legs.reverse();
  mg(W, c, { dance: false, x, y: y + 0.16, z: 0.1, s: S, ry: o.ry ?? 0.42, legs, bob: -0.25 * Math.exp(-k.age / 0.05) + 0.05, hands: [[0.35, 0.4 + 0.5 * u, 0.4, -0.3, 0.2], [0.35, 0.9 - 0.5 * u, 0.4, -0.3, 0.2]], brz: -0.1 + 0.16 * u, st: hold ? 0.35 * Math.exp(-k.age / 0.5) : 0, ...o.mg });
  const bx = o.cam || [1.6, 0.6, 10.5], wg = o.mg?.wig ? 0.7 : 0.25;
  W.look([x + bx[0], cy + bx[1] + wg, bx[2] * (1 + wg * 0.18)], [x + (o.tx ?? 0.7), cy + (o.ty ?? 0.6) + wg, 0], (o.fov || 36) * W.punch(p, 0.025), o.roll || 0);
};
const crew = (W, c, o = {}) => {
  const { p } = c, k = o.kinds || ["toaster", "blend", "rice", "kettle"], X = o.x || [-5.0, -2.9, 2.9, 5.0];
  k.forEach((q, i) => q && W.dance(i, q, p, X[i], o.z ?? -0.6, (o.ry || 0) - X[i] * 0.03, 1.1, { h: hakken(p, o.can ? i : 0) }));
};
const night = (W, c) => {
  W.F.pal = "black";
  W.F.sun = [0.1, 1, 0.55];
};
const spot = (W, x, z, r = 2.6, top = 9, ink = I.CREAM) => {
  W.spot.visible = true;
  W.spot.position.set(x, 0.012, z);
  W.spot.scale.set(r, 1, r * 0.8);
};
const strips = (W, rows, p) => {
  const n = rows.length, gap = 2 / n;
  rows.forEach((r, i) => {
    const l = W.ledw[i], h = Math.min(0.4, gap * 0.94) / 0.4;
    l.m.visible = true;
    l.m.position.set(0, 1 - gap * (i + 0.5), 0.02);
    l.m.scale.set(h * (r.k || 1), h * (r.k || 1), 1);
    l.set(r.t, r.off);
  });
};

const S = [];
const add = (b, f) => S.push([at(b), f]);

add(0, (W, c) => {
  const { p } = c, op = smooth(p, 5, 8.5) * (1 - into(clamp((p - 27) / 3))) * 1.9, inn = back(clamp((p - 13) / 5));
  kitchen(W, "night");
  clutter(W, 0);
  const on = p > 5.5 && p < 30;
  W.mg.pose({ led: p % 16 < 10 ? "2:47" : "2 47", on, open: op, glow: 0.85, sq: 0.05 * Math.exp(-Math.abs(p - 30) / 1.5) * (p > 30 ? 1 : 0) });
  if (p > 13) W.inOven({ p, z: mix(2.6, 0, out(clamp((p - 13) / 7))), y: 0.33 + 0.5 * (1 - inn) + 0.1, eye: p > 27 ? 1.2 : 0.8, look: [p > 24 ? -1 : 0, 0], mouth: 0.2 });
  W.F.iris = [0, -0.15, mix(0, 1.6, out(p / 9)), 0];
  W.look([1.8 - p * 0.012, 2.5, 11.5 - p * 0.05], [0.1, 1.9, 0], 34);
});
add(1.75, (W, c) => {
  const { p } = c, a = [48, 52, 56, 64], i = a.filter((x) => p >= x).length, L = ["2:47", "3", "34", "3:49", "3:49"][i], g = i ? (p - a[i - 1]) * S16 : 9, near = Math.min(...a.map((x) => Math.abs(p - x)));
  kitchen(W, "night");
  const t = clamp((p - 36) / 8), r = out(t), press = Math.exp(-g / 0.09), idle = 1 - clamp(near / 3);
  const tx = i < 3 ? -0.78 + 0.24 * i : -0.55, ty = i < 3 ? -0.42 : -0.08;
  W.mg.pose({ led: L, on: p >= 64, glow: 0.8, btn: i === 4 ? press : 0, hands: t > 0 ? [[0.4, 0.2 * sin(p / 3), 0.3, 0, 0.3], [mix(0.1, tx, r), mix(-0.6, ty - 0.12, r), mix(0.2, 0.98 - 0.13 * press + 0.28 * (1 - idle), r), 0, 0.5]] : null });
  W.inOven({ p, eye: 1, look: [1, 0.4], mouth: 0.25, brow: 0.4 });
  if (i) puffs(W.P, 0, -9, 0, 0, 0, 9);
  W.look([2.2, 1.7, 5.6], [0.75, 1.15, 0.6], mix(38, 32, c.u));
  if (i === 4) T(W, "ピーー", -0.52, 0.52, 0.42, { pop: g / 0.1, ink: I.TYPE, rot: 0.06 });
});
add(4.5, (W, c) => {
  const { p } = c;
  kitchen(W, "night");
  clutter(W, 0);
  W.mg.pose({ led: "あたため、スタート", scroll: clamp((p - 73) / 21), on: 1, glow: 0.95, spin: p * 0.05, sq: 0.012 * sin(p * 3) });
  W.inOven({ p, ry: 0.3 * sin(p / 12), eye: 1.15, look: [sin(p / 5), 0], mouth: 0.3, brow: 0.7 });
  W.look([1.2, 1.6, 6.4], [0.3, 1.1, 0], mix(33, 29, c.u));
});
add(6, (W, c) => oven(W, c, { hop: 0, dy: 0.1, d: mix(3.4, 2.5, c.u), bt: { eye: mix(0.9, 1.25, c.u), look: [sin(c.p / 6), 0.2], mouth: 0.3, brow: 0.8, ry: 0.5 * sin(c.p / 10), y: 0.33 } }));
add(7.55, (W, c) => {
  const { p } = c, i = [122, 124, 126].filter((x) => p >= x).length;
  W.F.pal = "black";
  W.flr.visible = false;
  for (let q = 0; q < i; q++) { const g = (p - 122 - q * 2) * S16; T(W, "ピ", [-0.62, 0, 0.62][q], 0, W.asp < 1.1 ? 0.27 : 0.86, { fix: true, pop: g / 0.09, ink: I.TYPE2, dink: I.RED, rot: [0.08, -0.05, 0.07][q] }); }
  W.look([0, 0, 9], [0, 0, 0]);
});

add(8, (W, c) => {
  const { p, h } = c, P = W.asp < 1.1;
  W.F.bg = [1, 16, 0, 1];
  W.F.bo = [0, -0.18];
  mg(W, c, { dance: false, y: hop(p, 0.55), sq: sq(p, 0.3), led: cd(p), hands: [[0.45, 0.5 + 0.3 * sin(p), 0.2, 0, 0.3], [0.45, 0.5 - 0.3 * sin(p), 0.2, 0, 0.3]], bt: { eye: 1.3, pin: true, mouth: 0.9 } });
  const a = since(p, 8);
  W.look([1.6 * sin(p / 20), 1.9, 8.6], [0, P ? 1.4 : 2.05, 0], 36 * W.punch(p));
  T(W, "MAGNETRON", 0, P ? 0.6 : 0.66, 0.44, { pop: a / 0.12, sx: 1, rot: -0.02, max: W.asp * 1.84 });
  if (p >= 132) T(W, "No.5", P ? 0.3 : 0.62, P ? 0.36 : -0.62, 0.4, { pop: (p - 132) * S16 / 0.12, ink: I.TYPE2, rot: 0.06 });
});
add(10, (W, c) => {
  const { p } = c;
  kitchen(W, "day");
  clutter(W, p);
  mg(W, c, { dance: false, y: hop(p, 0.42), sq: sq(p, 0.28), rz: 0.05 * sin(p / 4 * PI), hands: [[0.35, 0.2 + hop(p, 0.8), 0.3, 0, 0.3], [0.35, 0.2 + hop(p, 0.8), 0.3, 0, 0.3]], bt: { eye: 1.25, pin: true, mouth: 0.9 } });
  W.look([-2.4 + c.u, 1.5, 9.2], [0, 1.7, 0], 36 * W.punch(p));
});
add(12, (W, c) => {
  const { p } = c, a = since(p, 12), k = p < 200 ? 1 : 0;
  W.F.bg = [6, 7, p / 60, 0.2];
  mg(W, c, { dance: false, legs: [[0, 0, 0], [0, 0, 0]], bob: mix(-0.9, 0.35, spring(a, 4, 5)), st: 0.35 * Math.exp(-a / 0.4), hands: [[0.3, 1.0, 0.2, 0, 0.1], [0.3, 1.0, 0.2, 0, 0.1]], led: a < 1 ? "ピーー" : cd(p) });
  W.look([0.4, 0.9, 9.5], [0, 2.1, 0], 36 * W.punch(p));
  if (a < 1.1) T(W, "ピーー", 0, 0.8, 0.36, { pop: a / 0.12, ink: I.TYPE });
});
add(13, (W, c) => {
  W.F.bg = [6, 7, c.p / 60, 0.2];
  mg(W, c);
  W.look([-1.6 + c.u * 3, 0.42, 4.2], [0, 0.62, 0], 40 * W.punch(c.p), 0.06);
});
add(14, (W, c) => {
  W.F.bg = [6, 7, c.p / 60, 0.2];
  mg(W, c);
  W.look([2.5, 1.2, 9.5], [0, 1.7, 0], 34 * W.punch(c.p), -0.04);
});
add(16, (W, c) => {
  const { p } = c;
  W.F.pal = "store";
  W.F.bg = [4, 5, p / 64, 0.6];
  act.toaster(W.P, p, 0, 0, 0, 0.35, 2.2);
  W.look([-1.0, 1.9, 9.5], [0, 2.7, 0], 38 * W.punch(p));
  const i = idx(D.clap, p), g = (p - D.clap[i]) * S16;
  if (i >= 0 && g < 0.42) T(W, "パン！", i % 2 ? 0.58 : -0.6, W.asp < 1.1 ? 0.45 : i % 2 ? 0.3 : -0.1, 0.42, { pop: g / 0.08, ink: I.RED, rot: i % 2 ? 0.1 : -0.1 });
});
add(17, (W, c) => {
  const { p } = c;
  W.F.pal = "store";
  W.F.bi = [I.TEAL, I.SKY];
  W.F.bg = [4, 5, p / 64, 0.6];
  W.flr.visible = false;
  for (const i of [0, 1]) act.shak(W.P, p, i ? 1.5 : -1.5, 0.7, 0, 3.4, i, true);
  W.look([0.5, 1.8, 9], [0, 1.9, 0], 32 * W.punch(p));
  const i = idx(D.hat, p), g = (p - D.hat[i]) * S16;
  if (g < 0.2) T(W, "シャ", [-0.75, 0.75, -0.66, 0.68][i % 4], [0.5, -0.45, -0.5, 0.52][i % 4], 0.3, { pop: g / 0.06, ink: I.WHITE, rot: i % 2 ? 0.1 : -0.1 });
});
add(18, (W, c) => {
  W.F.bg = [1, 16, c.p / 400, 1];
  W.F.bo = [0, -0.1];
  mg(W, c);
  crew(W, c, { kinds: ["toaster", "blend", "rice", "kettle"] });
  W.look([0, 1.3, 13], [0, 1.6, 0], 34 * W.punch(c.p));
});
add(20, (W, c) => {
  const a = since(c.p, 20);
  oven(W, c, { d: mix(2.6, 3.4, c.u), hop: 0.42, roll: 0.12 * sin(c.p / 4), bt: { eye: 1.3, pin: true, mouth: 1, brow: 1, rz: 0.35 * sin(c.p / 4 * PI), sweat: 0.4 } });
  if (a < 1.1) T(W, "ピーー", 0, 0.72, 0.32, { pop: a / 0.12, ink: I.TYPE2 });
});
add(21, (W, c) => {
  kitchen(W, "day");
  clutter(W, c.p, 2);
  mg(W, c);
  W.look([-3.4 + 1.2 * c.u, 0.9, 7.2], [0.2, 1.8, 0], 40 * W.punch(c.p), 0.07);
});
add(22, (W, c) => {
  W.F.bg = [6, 7, c.p / 60, 0.2];
  mg(W, c, { ry: -0.6 });
  W.look([0, 6.8, 7.0], [0, 1.0, 0], 38 * W.punch(c.p), 0.1);
});
add(23, (W, c) => {
  const { p } = c, i = Math.floor(c.q / 4);
  W.F.bg = [6, 7, p / 60, 0.2];
  mg(W, c, { sq: sq(p, 0.3) });
  W.look([[2, 1.4, 6], [-2, 1.2, 5], [1.2, 1.6, 4], [0.6, 1.9, 2.9]][i], [[0, 1.6, 0], [0, 1.8, 0], [0.5, 2.0, 0], [1.27, 2.35, 1]][i], 38 * W.punch(p, 0.06), [0.08, -0.08, 0.05, 0][i]);
});

const lamp = (W, c) => {
  kitchen(W, "night");
  W.setClock(3.0);
};
add(24, (W, c) => {
  const { p } = c, e = cur(D.buzz, p);
  lamp(W, c);
  clutter(W, 0);
  const g = e ? (p - e[0]) * S16 : 9;
  W.mg.pose({ led: e ? "ピ" : "・", on: 1, glow: 0.9, spin: p * 0.05, sq: e ? -0.05 * Math.exp(-g / 0.12) : 0, rz: 0.02 * sin(p / 16 * PI) });
  W.inOven({ p, ry: 0.2 * sin(p / 16), eye: 0.55, look: [0.6, 0.4], mouth: 0.15 });
  W.look([-1.5 + c.u * 1.6, 2.4, 13 - c.u * 2], [-0.6, 2.3, 0], 34);
  sing(W, p, 24);
});
const sing = (W, p, from) => {
  for (let i = idx(D.buzz, p); i >= 0; i--) {
    const e = D.buzz[i], a = (p - e[0]) * S16;
    if (e[0] < at(from) || a > 3.2) break;
    const s = back(a / 0.12) * (1 - smooth(a, 2.6, 3.2));
    W.P.note.add(M(1.5 + a * 1.55, 2.5 + (deg(e[2]) - 49) * 0.17 + 0.12 * sin(a * 4 + i), 0.6 - a * 0.2, 0, 0, 0.12 * sin(a * 3 + i), 0.72 * s), I.TYPE);
    if (e[1] <= 2) W.P.flag.add(M(1.5 + a * 1.55, 2.5 + (deg(e[2]) - 49) * 0.17 + 0.12 * sin(a * 4 + i), 0.6 - a * 0.2, 0, 0, 0.12 * sin(a * 3 + i), 0.72 * s), I.TYPE);
  }
};
add(27, (W, c) => {
  const { p } = c;
  lamp(W, c);
  W.mg.pose({ led: beepOn(p) ? "ピ" : "・", on: 1, glow: 0.9, spin: p * 0.05 });
  W.inOven({ p, eye: 0.7, look: [1, 0.6], mouth: 0.2, ry: 0.5 });
  W.look([4.4 - c.u, 1.5, 4.4], [1.0, 1.35, 0.6], 30);
  sing(W, p, 24);
});
add(28.5, (W, c) => {
  const { p } = c;
  lamp(W, c);
  clutter(W, 0);
  const w = smooth(c.q, 6, 10);
  W.dance(0, "toaster", 0, -3.6, -0.6, 0.6, 1.05, { h: { feet: [[0, 0, 0], [0, 0, 0]], bob: -0.75 + 0.35 * w, yaw: 0.3 * w, lean: 0.04 * sin(p / 8 * PI) * w, hands: [[0.25, -0.2, 0.3], [0.25, -0.2 + 0.7 * w, 0.4]] } });
  act.kettle(W.P, p, -1.2, 0, 0.5, 0.4 + PI, 0.9, "vc", 3);
  W.look([-1.8, 1.4, 6.2], [-2.9, 1.2, 0], mix(34, 30, c.u));
});
add(30, (W, c) => {
  const { p } = c;
  lamp(W, c);
  act.glasses(W.P, p, 0, 0, 0.6, 1.2);
  for (let i = 0; i < 5; i++) act.loaf(W.P, p, -3.2 + i * 1.6, 0, -1.3, 0.1, 1.15, i % 2 ? "vln" : "vla", i);
  W.look([0.8 - c.u * 1.4, 1.6, 7.4], [0, 1.15, -0.4], 32);
});
add(32, (W, c) => {
  const { p } = c, o = 2.0 * spring(since(p, 32), 1.4, 3.2);
  lamp(W, c);
  W.fr.pose(p, 0, 0, -1.2, 0, 1.0, o, D.vla);
  for (let i = 0; i < 3; i++) act.loaf(W.P, p, 2.4 + i * 1.1, 0, -0.6, -0.2, 1.2, "vln", i);
  const z = smooth(c.u, 0.35, 0.8);
  W.look([mix(1.2, 0.5, z), mix(2.5, 2.4, z), mix(8.8, 3.3, z)], [mix(0.5, 0.05, z), mix(2.1, 2.3, z), -1], 34);
});
add(34, (W, c) => {
  const { p } = c;
  lamp(W, c);
  for (let i = 0; i < 8; i++) act.loaf(W.P, p, -4.2 + i * 1.2, 0, -1 + i * 0.35, 0.5, 1.2, "vln", i);
  W.look([-3.4 + c.u * 1.2, 1.1, 4.6], [-1.0, 1.2, -0.5], 36, 0.03);
});
add(35.5, (W, c) => {
  const { p } = c;
  lamp(W, c);
  act.glasses(W.P, p, 0, 0, 1.2, 1.5);
  W.mg.pose({ z: -0.6, led: beepOn(p) ? "ピ" : "・", on: 1, glow: 0.9, hands: conduct(p, 0.8) });
  W.inOven({ p, eye: 0.9, mouth: 0.6 * hit("vln", p, 0.2) + 0.1 });
  W.look([-2.2 + c.u, 1.3, 7.2], [0, 1.25, 0], 33);
});
add(37, (W, c) => {
  const { p } = c;
  W.F.pal = "night";
  W.F.sun = [-0.4, 0.9, 0.7];
  W.orch(p, {});
  W.pod.visible = true;
  mg(W, c, { dance: false, y: 0.34, hands: conduct(p), stick: true, bt: { eye: 1, mouth: 0.6 } });
  W.look([5.5 - c.u * 4.5, 4.0 - c.u * 1.4, 12.5 - c.u * 3.5], [0, mix(2.0, 2.5, c.u), -3], 34);
});
add(40, (W, c) => {
  const { p } = c, u = (p - 640) / 128;
  kitchen(W, "day");
  W.stove.visible = true;
  W.stove.position.set(0, 0, 0);
  W.flame.forEach((f, i) => { f.visible = true; f.position.set(cos(i / 10 * PI * 2) * 0.62, 0.18, sin(i / 10 * PI * 2) * 0.62); f.scale.set(1.3, 0.8 + 0.5 * sin(p * 3 + i * 2) + u, 1.3); });
  act.kettle(W.P, p, 0, 0.55, 0, 0.35, 1.7, "vc", 0, 0.5 + u * 2);
  puffs(W.P, 1.7, 2.3, -0.5, 0.8, 1, ((p * S16) % 0.3), 1.2 + u, 4, Math.floor(p * S16 / 0.3) * 3);
  W.look([-1.4, 1.3, 6.4 - c.u], [0.3, 1.3, 0], 34, 0.03 * sin(p));
});
const heat = (W, p) => clamp((p - 640) / 144);
add(41.5, (W, c) => { const h = heat(W, c.p); oven(W, c, { d: mix(3.2, 2.7, c.u), hop: 0, bt: { y: 0.33, eye: 1.1, sweat: 1, mouth: 0.5, brow: 0.8, look: [sin(c.p / 3), 0.3], ry: 0.2 * sin(c.p / 6), x: -0.45 + 0.012 * sin(c.p * 5) } }); });
add(43, (W, c) => {
  const { p } = c;
  W.F.bg = [2, 0, 0, 0.8];
  for (let i = 0; i < 9; i++) act.loaf(W.P, p, -4.8 + i * 1.2, 0, 0, 0, 1.2, i % 2 ? "vla" : "vln", i);
  W.look([-2 + c.u * 4, 1.5, 7], [-1 + c.u * 3, 1.4, 0], 36, 0.05);
});
add(44, (W, c) => {
  const { p } = c, i = Math.floor(c.q / 8) % 4;
  W.F.bg = [2, 0, 0, 0.8];
  mg(W, c, { dance: false, sq: 0.03 * sin(p * 6), rz: 0.02 * sin(p * 5), hands: HU, bt: { eye: 1.2, sweat: 1, mouth: 0.8 } });
  W.look([[2.2, 1.6, 6], [-1.6, 1.3, 5], [2.4, 1.7, 4.4], [1.3, 1.6, 3.6]][i], [[0, 1.3, 0], [-0.3, 1.2, 0], [0.8, 1.3, 0], [1.27, 1.6, 1]][i], 36 - c.u * 4, [0.05, -0.05, 0.08, -0.03][i]);
});
add(46, (W, c) => {
  const { p } = c, u = c.u;
  W.F.bg = [5, 5, p / 10, 0];
  const z = mix(1, 2.1, into(u, 2));
  W.bt.pose({ p, y: 0, s: 2.6, eye: 1.28 + 0.1 * sin(p * 4), pin: u > 0.5, mouth: mix(0.4, 1.1, u), sweat: 1, brow: 1, rz: 0.03 * sin(p * 6) });
  W.look([0, 1.2, 8.5 / z], [0, 0.85, 0], 34, 0.04 * sin(p * 2));
});
add(48, (W, c) => {
  const { p } = c, L = ["お弁当、", "あたため", "ますか？"], t = [769, 776, 784], P = W.asp < 1.1;
  W.F.pal = "store";
  W.F.bg = [7, 3, 0.14, 1];
  L.forEach((s, i) => p >= t[i] && T(W, s, P ? 0 : [-0.34, 0.0, 0.3][i], [0.62, 0.0, -0.62][i], 0.62, { pop: (p - t[i]) * S16 / 0.1, ink: i === 1 ? I.RED : I.TYPE, rot: [0.03, -0.02, 0.03][i] }));
  W.flr.visible = false;
  W.look([0, 0, 9], [0, 0, 0]);
});
add(49.55, (W, c) => {
  const { p } = c, i = [794, 796, 798].filter((x) => p >= x).length;
  W.F.pal = "oven";
  W.flr.visible = false;
  W.bt.pose({ p, y: -0.55, s: 3.4, eye: 1.35, pin: true, mouth: [0.2, 0.5, 0.8, 1.1][i], sweat: 1, brow: 1 });
  W.look([0, 0.3, [9, 7.4, 6, 4.8][i]], [0, 0.3, 0], 34, [0, 0.05, -0.05, 0.07][i]);
  for (let q = 0; q < i; q++) T(W, "ピ", [-0.62, 0, 0.62][q], -0.7, W.asp < 1.1 ? 0.27 : 0.5, { fix: true, pop: (p - 794 - q * 2) * S16 / 0.08, ink: I.TYPE2, dink: I.BLACK, rot: [0.1, 0, -0.1][q] });
});

add(50, (W, c) => staff(W, c, { cam: [mix(3.0, 1.0, c.u), 0.9, mix(7.5, 10.5, out(c.u))] }));
add(53, (W, c) => {
  const { p } = c, a = since(p, 53, 4);
  W.F.bg = [1, 16, p / 200, 1];
  W.F.bo = [0, -0.15];
  mg(W, c, { hands: a > 0 && a < 0.6 ? HU : c.h.hands });
  crew(W, c, {});
  W.look([0, 1.0, 11.5], [0, 1.8, 0], 36 * W.punch(p));
  if (a > 0) T(W, "あたため！", 0, 0.68, 0.36, { pop: a / 0.1, rot: -0.03 });
});
add(54, (W, c) => staff(W, c, { cam: [6.6, 1.8, 6.2], tx: -1.0, ty: 0.7, fov: 42, ry: 0.95, tr: 0.7 }));
add(56, (W, c) => staff(W, c, { cam: [-1.5, -1.6, 8.2], tx: 0.8, ty: 0.9, fov: 42, roll: 0.05, ry: 0.1 }));
const chin = (W, c, b, o = {}) => {
  const { p } = c, a = since(p, b, 4);
  W.F.pal = o.pal || "store";
  W.F.bg = a > 0 ? [5, 3, a * 2.2, 0] : [0, 0, 0, 0];
  const r = a > 0 ? Math.exp(-a / 0.3) * sin(a * 60) * 0.12 : 0;
  mg(W, c, { dance: false, rz: r, y: a > 0 ? 0.5 * Math.exp(-a / 0.12) * 0.6 : 0, led: a > 0 ? "チン!" : cd(p), hands: a > 0 ? HU : [[0.2, -0.2, 0.3], [0.2, -0.2, 0.3]], bt: { eye: a > 0 ? 1.3 : 0.8, mouth: a > 0 ? 0.9 : 0.2 }, ...o.mg });
  W.look([0.6, 1.5, 8.5], [0, W.asp < 1.1 ? 1.5 : 1.75, 0], 36);
  if (a > 0) T(W, "チン！", 0, 0.62, 0.56, { pop: a / 0.1, rot: -0.04, ink: o.ink ?? I.RED });
};
add(57, (W, c) => chin(W, c, 57));
add(58, (W, c) => {
  W.F.bg = [1, 16, c.p / 200, 1];
  W.F.bo = [0, -0.12];
  mg(W, c);
  crew(W, c, { can: 1 });
  W.look([7 - c.u * 5, 1.1, 9.5], [0.2, 1.7, 0], 36 * W.punch(c.p), 0.04);
});
add(60, (W, c) => oven(W, c, { d: 2.7, hop: 0.45, roll: 0.15 * sin(c.p / 4), dx: 0.4 * sin(c.p / 8), bt: { eye: 1.3, pin: true, mouth: 1, brow: 1, sweat: 0.7, rz: 0.4 * sin(c.p / 4 * PI) } }));
add(61, (W, c) => {
  const { p } = c, a = since(p, 61, 4);
  W.F.bg = [4, 4, p / 40, 0.5];
  mg(W, c, { hands: a > 0 && a < 0.6 ? HU : c.h.hands });
  W.look([-2.4, 0.6, 6.5], [0, 2.0, 0], 42 * W.punch(p), 0.09);
  if (a > 0) T(W, "あたため！", 0, 0.7, 0.36, { pop: a / 0.1, rot: 0.03 });
});
add(62, (W, c) => staff(W, c, { cam: [1.5, 4.4, 8.0], ty: 0.4, tx: 0.7, fov: 38 }));
add(64, (W, c) => staff(W, c, { cam: [7.2, 0.9, 4.0], tx: -1.0, ty: 0.7, fov: 44, roll: -0.06, ry: 1.1, tr: 0.9 }));
add(65, (W, c) => chin(W, c, 65, { pal: "fin" }));

const duel = (W, c, b, side) => {
  const { p } = c, k = kick(p), hold = k.e[3], a = since(p, b), sg = side ? -1 : 1, z = W.asp < 1.1 ? 0.78 : 1;
  W.F.pal = side ? "fin2" : "fin";
  W.F.bg = [4, 3, p / 50, 0.35];
  const st = hold && a < 1.4 ? 0.55 * spring(a, 5, 3) : 0.12 * hit("kick", p);
  mg(W, c, { dance: false, x: -2.7 * sg * z, ry: 0.35 * sg, s: 1.05 * z, st, sq: hold ? 0 : sq(p, 0.2), hands: hold && a < 1 ? HU : [[0.4, 0.2, 0.5, -0.3], [0.4, 0.2, 0.5, -0.3]], rz: hold ? 0.02 * sin(p * 6) : 0, bt: { eye: 1.3, mouth: 1 } });
  const r = act.blend(W.P, p, 2.6 * sg * z, 0, 0, -0.3, 2.2 * z);
  W.look([0.8 * sin(p / 20), 1.5, 11.5], [0, 2.1, 0], 36 * W.punch(p));
  if (a > 0.28 && a < 1.3) T(W, "ピーー！", -0.5 * sg, z < 1 ? 0.52 : 0.72, 0.36, { pop: (a - 0.28) / 0.1, ink: side ? I.TYPE2 : I.TYPE, rot: 0.04 });
  if (r.on) T(W, ["ギュ", "ギャ", "ギュイ"][Math.floor(p / 3) % 3], 0.55 * sg, 0.7, 0.3 + 0.1 * r.ag, { pop: r.ag / 0.06, ink: I.ORANGE, rot: -0.08 });
};
for (const [i, b] of [66, 68, 70].entries()) add(b, (W, c) => duel(W, c, b, i % 2));
const grind = (W, c, o = {}) => {
  const { p } = c;
  W.F.pal = "fin";
  W.F.bg = [5, 3, p / 30, 0];
  const r = act.blend(W.P, p, 0, 0, 0, p / 20, 3.2);
  W.look([1.0, 1.2 + (o.dy || 0), 8.5], [0, 2.9, 0], 40 * W.punch(p), 0.07 * sin(p / 6));
  if (r.on) T(W, "ギュイーン", 0, -0.7, 0.34, { pop: r.ag / 0.08, ink: I.TYPE2, rot: 0.03 });
};
add(67, (W, c) => grind(W, c));
add(69, (W, c) => oven(W, c, { d: 2.8, hop: 0.4, roll: -0.1, bt: { eye: 1.35, pin: true, mouth: 1, sweat: 1, rz: 0.3 * sin(c.p / 3) } }));
add(71, (W, c) => grind(W, c, { dy: 3 }));
add(72, (W, c) => staff(W, c, { cam: [2.2, 3.2, 9], fov: 34, roll: 0.05 }));
add(73, (W, c) => {
  const { p } = c, n = Math.floor(c.q), P = W.asp < 1.1, C = P ? 3 : 6, R = P ? 6 : 3;
  W.F.bg = [0, 0, 0, 0];
  W.flr.visible = false;
  W.look([0, 0, 9], [0, 0, 0]);
  for (let i = 0; i <= Math.min(n, 15); i++) { const j = (i * 7) % (C * R), x = ((j % C) + 0.5) / C * 2 - 1, y = 1 - ((Math.floor(j / C) + 0.5) / R) * 2; T(W, "ピ", x * 0.94, y * 0.92, (P ? 0.36 : 0.62), { pop: (c.q - i) * S16 / 0.05, ink: [I.RED, I.BLACK, I.TEAL][i % 3], dink: i % 3 === 1 ? I.RED : I.BLACK, rot: (rnd(i) - 0.5) * 0.4 }); }
});
const tutti = (W, c, cam, tg, fov, o = {}) => {
  const { p } = c;
  W.F.bg = o.bg || [1, 18, p / 500, 1];
  W.F.bo = [0, 0.05];
  if (o.pal) W.F.pal = o.pal;
  W.orch(p, o);
  W.pod.visible = true;
  mg(W, c, { y: 0.34, ...o.mg });
  W.fr.pose(p, 9.4, 0, -2.6, -0.5, 1, 1.7, D.vla);
  W.look(cam, tg, fov * W.punch(p), o.roll || 0);
};
add(74, (W, c) => tutti(W, c, [mix(-5, 0, c.u), mix(2, 4, c.u), mix(9, 15, out(c.u))], [0, 2.4, -3], 36));
add(76, (W, c) => {
  const { p } = c;
  W.F.bg = [2, 0, 0, 0.7];
  for (let i = 0; i < 6; i++) act.kettle(W.P, p, -5 + i * 2, 0, -i % 2, 0.2, 1.2, "brs", i);
  act.toaster(W.P, p, -1.5, 0, 2.2, 0.3, 1.2);
  W.look([-3 + c.u * 3, 1.3, 8], [0, 1.4, 0], 38 * W.punch(p), 0.04);
});
add(77, (W, c) => oven(W, c, { d: 2.5, hop: 0.45, roll: 0.14 * sin(c.p / 4), bt: { eye: 1.35, pin: true, mouth: 1, sweat: 1, rz: 0.4 * sin(c.p / 4 * PI), ry: c.p / 6 } }));
add(78, (W, c) => { W.F.bg = [1, 16, c.p / 160, 1]; W.F.bo = [0, -0.12]; mg(W, c); crew(W, c, {}); W.look([0, 0.7, 10], [0, 1.7, 0], 38 * W.punch(c.p)); });
add(80, (W, c) => tutti(W, c, [mix(1, 0, c.u), mix(9, 3, c.u), mix(12, 9, c.u)], [0, 2, -2], 40, { roll: mix(0.2, 0, c.u) }));
add(81, (W, c) => {
  const { p } = c, a = since(p, 81, 8);
  if (a < 0) { W.F.bg = [0, 0, 0, 0]; mg(W, c, { dance: false, sq: 0.35 * Math.exp(-c.q / 2), y: 0, hands: HU, bt: { eye: 1.3, mouth: 1 } }); W.look([0.5, 1.4, 8.5], [0, 1.6, 0], 36); return; }
  chin(W, { ...c }, 81.25);
});

add(82, (W, c) => {
  const { p } = c;
  kitchen(W, "day");
  clutter(W, 0);
  W.mg.pose({ led: "あたためが、終わりました", scroll: clamp((p - 1316) / 27), on: p < 1322, glow: 0.4 });
  W.inOven({ p, eye: mix(0.5, 1.2, smooth(c.q, 6, 12)), look: [c.q > 18 ? -1 : 0, 0.3], mouth: c.q > 12 ? 0.55 : 0.2, ry: 0 });
  W.look([1.6, 1.7, mix(8.5, 6.2, smooth(c.u))], [0.2, 1.2, 0], 34);
});
const quiet = (W, c, o = {}) => {
  const { p } = c, e = cur(D.buzz, p), g = e ? (p - e[0]) * S16 : 9;
  W.F.pal = o.pal || "day";
  W.mg.pose({ x: o.x || 0, ry: o.ry || 0, led: face(p), on: 1, glow: 0.75, sq: e ? -0.08 * Math.exp(-g / 0.08) : 0, st: e && e[1] > 5 ? 0.12 * spring(g, 5, 3) : 0, hands: [[0.25, -0.3, 0.3], [0.25, e ? 0.7 : -0.3, 0.3, 0, 0]] });
  W.inOven({ p, ry: 0.15, eye: 0.9, look: [1, 0.2], mouth: 0.2, ...o.bt });
};
add(84, (W, c) => { quiet(W, c); W.look([0.6, 1.4, 7.6 - c.u], [0.3, 1.2, 0], 34); if (cur(D.buzz, c.p)) pips(W, c.p, 1354); });
add(86, (W, c) => { quiet(W, c); W.look([3.0, 1.5, 4.2 - c.u * 0.6], [1.0, 1.35, 0.8], 32); });
const answer = (b, pal, cam) => (W, c) => {
  const { p } = c;
  W.F.pal = pal;
  W.F.sun = [0.15, 0.55, 1];
  W.orch(p, {});
  W.look([cam[0], cam[1], cam[2] - c.u * 1.2], [0, 4.1, -4], 44 * (1 - 0.05 * hit("vln", p, 0.12)));
  jaja(W, p, b, 10, 0, I.TYPE2, { dink: I.BLACK });
};
add(88.5, answer(88, "fate", [-3, 1.2, 9.5]));
add(90, (W, c) => { quiet(W, c, { pal: "day", bt: { eye: 1.25, look: [1, 0], mouth: 0.6 } }); W.look([-0.6, 1.0, 6.4 - c.u], [0.3, 1.4, 0], 36); pips(W, c.p, 1450); });
add(92.5, answer(92, "fate", [3.4, 5.2, 9.5]));
add(94, (W, c) => {
  const { p } = c;
  W.F.pal = "black";
  quiet(W, c, { pal: "black", x: -2.9, ry: 0.6, bt: { look: [1, 0], eye: 1.1 } });
  const P = W.asp < 1.1;
  if (P) W.mg.g.position.x = -1.5;
  for (let i = 0; i < 4; i++) act.loaf(W.P, p, (P ? 1.4 : 1.9) + i * 1.15, 0, 0.4 - i * 0.6, -0.5, 1.6, "vln", i);
  W.look([0, 1.6, 10.5], [0, 1.6, 0], 34);
});
for (let k = 0; k < 7; k++) add(95 + k, (W, c) => {
  const { p } = c, b = 95 + k, v = k / 6;
  W.F.pal = "black";
  W.F.sun = [0.3, 0.8, 0.8];
  const P = W.P;
  W.tier.visible = k > 1;
  if (k % 2 === 0 || k === 5) {
    quiet(W, c, { pal: "black", ry: 0.25, bt: { eye: 1 + v * 0.3, mouth: 0.3 + v * 0.7, brow: v } });
    if (k > 1) W.orch(p, { low: false });
    W.look([2.4 - k * 0.5, 1.1 + 0.2 * k, 8.4 - k * 0.45], [0.2, 1.5 + v * 0.3, 0], 34, 0.02 * k);
  } else {
    W.orch(p, {});
    if (k === 1) W.look([-6.4 + c.u, 1.7, 0.6], [-3.6, 2.0, -4.2], 40);
    else W.look([2.6 - c.u, 3.3, 1.5], [0.4, 3.1, -7.4], 36, -0.03);
  }
});
add(102, (W, c) => {
  const { p } = c, u = (p - at(102)) / 96, g = smooth(u, 0, 1);
  W.F.pal = "fate";
  W.F.sun = [0.3, 0.9, 0.7];
  W.big.visible = true;
  W.big.position.set(0, 0.6, 0);
  W.stove.visible = true;
  W.stove.scale.setScalar(1.9);
  W.wig2.visible = true;
  W.wig2.position.set(0.05 * sin(p * 4), 2.2 + 0.7 * g, 0);
  W.wig2.scale.set(0.95 + 0.1 * g, 0.4 + 1.1 * g, 1.5);
  W.wig2.rotation.y = 0.15 * sin(p / 5);
  W.flame.forEach((f, i) => { f.visible = true; f.position.set(cos(i / 10 * PI * 2) * 1.5, 0.2, sin(i / 10 * PI * 2) * 1.5); f.scale.set(2, 1.4 + sin(p * 3 + i * 2) * 0.6 + g * 2, 2); });
  for (let i = 0; i < 5; i++) { const s = (p + i * 2.4) % 12; puffs(W.P, (i - 2) * 0.8, 3.2 + g, 0.6, 0, 1.4, s * S16, 1.7, 3, i * 7 + Math.floor((p + i * 2.4) / 12)); }
  W.look([mix(3, -2, c.u), 2.6 + 1.5 * c.u, 11 - c.u * 2], [0, 2.4 + 0.6 * g, 0], 36, 0.015 * sin(p * 2));
});
add(104.5, (W, c) => {
  const { p } = c, u = (p - at(104.5)) / 56, w = Math.round(mix(500, 2100, into(u, 1.4)) / 50) * 50;
  W.F.pal = "black";
  W.F.bg = [0, 0, 0, 0];
  mg(W, c, { dance: false, led: w + "W", rz: 0.02 * sin(p * 5) * (1 + u * 2), sq: 0.02 * sin(p * 7), hands: HU, glow: 1, bt: { eye: 1.3, pin: true, sweat: 1, mouth: 1 } });
  W.look([1.9 - u * 0.5, 1.6, mix(6.5, 2.6, into(u, 2))], [mix(0.3, 1.27, smooth(u)), mix(1.2, 1.55, smooth(u)), 0.6], 34, 0.03 * sin(p * 1.7));
});
add(108, (W, c) => {
  const { p } = c, a = since(p, 108, 3);
  W.F.pal = "black";
  W.flr.visible = false;
  W.look([0, 0, 9], [0, 0, 0]);
  if (a > 0) { T(W, "2100", 0, 0.2, W.asp < 1.1 ? 0.7 : 1.0, { pop: a / 0.14, ink: I.TYPE2, dink: I.RED }); if (a > 0.42) T(W, "ワット", 0, -0.56, 0.46, { pop: (a - 0.42) / 0.12, ink: I.TYPE, dink: I.TYPE2 }); }
});
add(109, (W, c) => {
  const { p } = c, i = [1754, 1756, 1758].filter((x) => p >= x).length, f = clamp((c.q - 2) / 6), land = c.q - 8;
  W.F.pal = "fate";
  W.back.visible = true;
  W.mg.pose({ led: "・", on: 0, wig: 1, wy: 7 * (1 - f * f), wz: 0.5 * (1 - f), sq: land > 0 ? 0.25 * Math.exp(-land / 1.4) : 0 });
  W.inOven({ p, eye: 1.2, look: [0, 1], mouth: 0.3 });
  W.look([0.5, 1.5, 9], [0, 1.9, 0], 34);
  for (let q = 0; q < i; q++) T(W, "ピ", [-0.76, 0.76, -0.76][q], [0.6, 0.55, -0.45][q], 0.46, { pop: (p - 1754 - q * 2) * S16 / 0.08, ink: I.TYPE2, rot: [0.1, -0.1, -0.08][q] });
});

const fate = (W, c, o = {}) => {
  const { p } = c, k = kick(p), long_ = k.e[3] && k.age < 1.0;
  W.F.pal = o.pal || "fate";
  W.F.sun = o.sun || [0.35, 0.75, 1];
  W.back.visible = o.back !== false;
  W.back.position.z = o.bz ?? -3.2;
  mg(W, c, { dance: false, wig: 1 + 0.1 * hit("kick", p), wz: 0.05 * sin(p / 4 * PI), stick: true, legs: o.legs === undefined ? [[0.1, 0, 0.1], [0.1, 0, 0.1]] : o.legs, bob: -0.12 * hit("kick", p, 0.08), hands: long_ ? [[0.5, 1.1, 0.35, -0.2, 0.2], [0.5, 1.1, 0.35, -0.2, 0.2]].map((h) => [h[0], h[1] + 0.05 * sin(p * 6), h[2], h[3], h[4]]) : conduct(p), sr: long_ ? [0.1, -0.5] : [0.55, -0.3], st: long_ ? 0.16 * Math.exp(-k.age / 0.6) : 0, bt: { eye: 1.3, pin: true, mouth: 0.9 }, ...o.mg });
};
add(110, (W, c) => { fate(W, c); W.look([0, 1.0, 9.6 - c.u * 0.6], [0, 2.35, 0], 38 * W.punch(c.p)); T(W, "ジャーン", 0, W.asp < 1.1 ? 0.7 : -0.7, 0.44, { pop: c.q * S16 / 0.1, ink: I.TYPE2 }); });
add(111, (W, c) => { W.F.pal = "fate"; W.orch(c.p, {}); W.look([-6 + c.u * 2, 1.4, 4.5], [-2, 2.0, -5], 40 * W.punch(c.p), 0.05); });
add(112, (W, c) => { fate(W, c, { mg: { ry: -0.5 } }); W.look([3.0, 0.5, 7.4], [0, 2.5, 0], 40 * W.punch(c.p), -0.07); T(W, "ジャーン", W.asp < 1.1 ? 0 : -0.45, W.asp < 1.1 ? 0.7 : -0.7, 0.44, { pop: c.q * S16 / 0.1, ink: I.TYPE2 }); });
add(113, (W, c) => { W.F.pal = "fate"; W.F.sun = [0.3, 0.7, 1]; for (const i of [0, 1, 2]) act.pot(W.P, c.p, (i - 1) * 2.3, 0, 0, 1.4, i); W.back.visible = true; W.back.position.z = -3; W.look([1.5 - c.u * 2, 1.7, 8], [0, 1.2, 0], 36 * W.punch(c.p)); });
add(114, (W, c) => { const { p } = c; W.F.pal = "fate"; W.orch(p, {}); W.pod.visible = true; fate(W, c, { back: false, mg: { y: 0.34, ry: PI, bento: false } }); W.look([3.4 - c.u * 1.6, 3.6, 8.2], [0, 2.4, -3], 40 * W.punch(p)); });
add(116, (W, c) => oven(W, c, { pal: "fate", d: 2.6, hop: 0.4, roll: 0.12 * sin(c.p / 4), bt: { eye: 1.35, pin: true, mouth: 1, sweat: 1, brow: 1, rz: 0.35 * sin(c.p / 4 * PI) } }));
add(117, (W, c) => { chin(W, c, 117, { pal: "fate", ink: I.TYPE2, mg: { wig: 1 } }); });
add(118, (W, c) => { fate(W, c, { mg: { ry: 0.45 } }); W.look([-1.6 + c.u, 2.4, 5.4], [0.1, 2.9, 0], 38 * W.punch(c.p, 0.05), 0.05); });
add(119, (W, c) => { W.F.pal = "fate"; W.back.visible = true; W.back.position.z = -2; for (let i = 0; i < 9; i++) act.loaf(W.P, c.p, -4.8 + i * 1.2, 0, 0, 0, 1.25, i % 2 ? "vla" : "vln", i); W.look([2.4 - c.u * 3, 1.2, 6.6], [0.6 - c.u, 1.4, 0], 38 * W.punch(c.p), -0.06); });
add(120, (W, c) => { fate(W, c, { bz: -5 }); W.look([0.8, 0.25, 5.4], [0, 2.9, 0], 52 * W.punch(c.p), 0.05); T(W, "ジャーーン", 0, W.asp < 1.1 ? 0.76 : -0.68, 0.46, { pop: c.q * S16 / 0.1, ink: I.TYPE2 }); });
add(121, (W, c) => { W.F.pal = "fate"; W.orch(c.p, {}); W.look([6 - c.u * 2, 2.6, 5], [2, 2.4, -6], 38 * W.punch(c.p), -0.05); });
add(122, (W, c) => { fate(W, c, { mg: { ry: 0.6 } }); W.look([-3.4, 1.6, 7.0], [0, 2.2, 0], 38 * W.punch(c.p), 0.04); });
add(123, (W, c) => { W.F.pal = "fate"; W.back.visible = true; W.back.position.z = -3; act.lids(W.P, c.p, 0, 2.2, 0, 2.4); act.pot(W.P, c.p, -3.6, 0, -0.6, 1.4, 1, false); act.pot(W.P, c.p, 3.6, 0, -0.6, 1.4, 2, false); act.toaster(W.P, c.p, 0, 0, -0.4, 0, 1.6); W.look([0, 1.6, 9], [0, 1.9, 0], 36 * W.punch(c.p)); });
add(124, (W, c) => staff(W, c, { cam: [1.5, 0.9, 9.0], mg: { wig: 1 }, ...((W.F.pal = "fate"), {}) }));

add(126, (W, c) => {
  const { p } = c, tw = p / 16 * PI * 2 * 0.5;
  W.F.pal = "ballet";
  W.F.bg = [6, 5, p / 200, 0.12];
  for (let i = 0; i < 7; i++) act.fish(W.P, p * 0 + 0, 0, -50, 0, 0, 1, i);
  mg(W, c, { dance: false, wig: 1, ry: tw, legs: [[0, 0, 0], [0.5, 0.62, 0.1, 0.4, 0.8]], bob: 0.22 + 0.08 * sin(p / 8 * PI), hands: [[0.15, 1.25, 0.1, 0, -0.2], [0.75, 0.55 + 0.1 * sin(p / 8), 0.1, 0, 0.9]], bt: { eye: 0.9, mouth: 0.3, brow: 0 } });
  for (const [i, x] of [-4.6, -3.2, 3.2, 4.6].entries()) W.P.food2.add(M(x, 0.62 + 0.12 * sin(p / 8 * PI + i), -0.8, 0, tw + i, 0.12 * sin(p / 8 * PI), 2.0));
  W.look([0, 1.6, 11], [0, 1.9, 0], 34);
});
add(128, (W, c) => {
  const { p } = c;
  W.F.pal = "ballet";
  W.F.bg = [6, 5, p / 200, 0.12];
  for (let i = 0; i < 6; i++) act.loaf(W.P, p, -4 + i * 1.6, 0, -0.5 * (i % 2), 0.1, 1.3, "vln", i);
  for (let i = 0; i < 5; i++) { const a = p / 26 + i * 1.256; W.P.fish.add(M(cos(a) * 4, 3.4 + 0.5 * sin(a * 2), sin(a) * 1.6, 0, -a - PI / 2, 0.2 * sin(p / 5 + i), 1)); }
  W.look([1.5 - c.u * 3, 1.9, 9.5], [0, 2.0, 0], 34);
});
add(130, (W, c) => oven(W, c, { pal: "ballet", d: 2.9, hop: 0.1, bt: { eye: 0.18, mouth: 0.4, brow: 0, sweat: 0, ry: mix(-1.1, 1.0, c.u), rz: 0.12 * sin(c.p / 8 * PI) } }));
add(131.5, (W, c) => {
  const { p } = c;
  W.F.pal = "ballet";
  W.F.bg = [6, 5, p / 200, 0.12];
  mg(W, c, { dance: false, wig: 1, x: mix(-3, 3, c.u), y: 1.6 * 4 * c.u * (1 - c.u), legs: [[0.5, 0.3, 0.9, -1], [0.3, 0.2, -1.1, 1.2]], hands: [[0.8, 0.7, 0.3, 0, 0.9], [0.8, 0.9, 0.3, 0, 0.9]], bry: 0.3, bt: { eye: 0.2, mouth: 0.5 } });
  W.look([0, 1.6, 11.5], [0, 2.3, 0], 34);
});
add(133, (W, c) => {
  const { p } = c, i = Math.floor(c.q / 4);
  W.F.pal = i < 2 ? "ballet" : "fate";
  mg(W, c, { dance: false, wig: 1, legs: [[0, 0, 0], [0, 0, 0]], hands: conduct(p), stick: true, bt: { eye: [0.2, 0.7, 1.2, 1.4][i], pin: i > 1, mouth: [0.3, 0.3, 0.6, 1][i] } });
  W.look([[1, 1.8, 7], [0, 1.9, 5.2], [-0.4, 1.95, 3.8], [-0.45, 1.95, 2.9]][i], [[0, 2, 0], [-0.2, 1.95, 0], [-0.45, 1.9, 0], [-0.45, 1.85, 0]][i], 36 * W.punch(p, 0.05));
});
add(134, (W, c) => tutti(W, c, [mix(6, 2, c.u), mix(1.2, 3, c.u), mix(9, 13, out(c.u))], [0, 2.4, -3], 36, { pal: "fate", bg: [1, 18, 0, 1], mg: { wig: 1 } }));
add(136, (W, c) => staff(W, c, { cam: [5.2, 0.4, 6.4], tx: 0.0, ty: 0.9, fov: 42, roll: 0.05, ry: 0.7, tr: 0.6, mg: { wig: 1 }, ...((W.F.pal = "fate"), {}) }));
add(137, (W, c) => {
  const { p } = c, a = since(p, 137, 4);
  W.F.pal = "fate";
  W.F.bg = [1, 16, 0, 1];
  mg(W, c, { wig: 1, hands: a > 0 && a < 0.6 ? HU : c.h.hands });
  crew(W, c, {});
  W.look([0, 0.9, 11.5], [0, 1.9, 0], 36 * W.punch(p));
  if (a > 0) T(W, "あたため！", 0, 0.7, 0.36, { pop: a / 0.1, rot: -0.03, ink: I.TYPE2 });
});
add(138, (W, c) => { W.F.pal = "fate"; W.F.bg = [5, 3, c.p / 30, 0]; act.blend(W.P, c.p, 0, 0, 0, c.p / 20, 3.2); W.look([-1.2, 1.0, 8.5], [0, 2.9, 0], 42 * W.punch(c.p), 0.1); });
add(139, (W, c) => { fate(W, c, { legs: c.h.feet, mg: { wig: 1, bry: c.h.yaw, bob: c.h.bob } }); W.look([2.2, 0.5, 6.4], [0, 2.3, 0], 44 * W.punch(c.p, 0.05), -0.06); });
add(140, (W, c) => tutti(W, c, [0, mix(8, 2.4, c.u), mix(10, 8, c.u)], [0, 2.4, -2], 42, { pal: "fate", bg: [1, 18, 0, 1], roll: mix(-0.25, 0, c.u), mg: { wig: 1 } }));
add(141, (W, c) => {
  const { p } = c, a = since(p, 141, 8);
  W.F.pal = "fate";
  W.back.visible = true;
  const fl = clamp((c.q - 5) / 9);
  mg(W, c, { dance: false, sq: 0.35 * Math.exp(-c.q / 2), wig: 1, wy: fl * 0.0, hands: HU, led: a > 0 ? "チン!" : cd(p), bt: { eye: 1.3, mouth: 1 } });
  W.look([0.4, 1.4, 9], [0, 1.9, 0], 36);
  if (a > 0) T(W, "チン！", 0, 0.62, 0.5, { pop: a / 0.1, ink: I.TYPE2 });
});

add(142, (W, c) => {
  const { p } = c;
  W.F.pal = "black";
  W.F.sun = [0.1, 1, 0.5];
  spot(W, 0, 0, 3.6);
  W.mg.pose({ led: "あたためが、終わりました", scroll: clamp((p - 2276) / 26), on: 1, glow: 0.7, wig: 1 });
  W.inOven({ p, eye: 1.1, look: [sin(p / 4), 0], mouth: 0.3, brow: 0.6 });
  W.look([0, 2.0, 12 - c.u * 2.5], [0, 1.7, 0], 34);
});
add(144, (W, c) => { const s = c.q % 16; oven(W, c, { pal: "black", hop: 0, d: 2.9, dx: 0.2, bt: { y: 0.33, eye: 1.2, look: [sin(c.p / 3), sin(c.p / 5)], mouth: 0.3, brow: 0.9, sweat: 0.5, ry: 0.5 * sin(c.p / 7) } }); });
const DOOR = "とびらを、開けてください";
const pound = (p) => [0, 1].map((i) => { const s = Math.max(0, sin(p * 0.95 + i * PI)); return [-0.32, 0.18 + 0.05 * s, 0.42 + 0.22 * s, -0.4, 0]; });
const plea = (W, c, o = {}) => {
  const { p } = c;
  W.F.pal = "black";
  W.F.sun = [0.2, 0.7, 1];
  const r = o.r || 0;
  W.mg.pose({ led: DOOR, scroll: clamp((p - o.a) / o.l), on: 1, glow: 0.9, sq: 0.01 * sin(p * 4) * (1 + r), rz: 0.012 * r * sin(p * 3), wig: 1 });
  W.inOven({ p, z: 0.34, y: 0.33, eye: 1.3, pin: true, look: [0, 0.2], mouth: 0.4 + 0.6 * Math.max(0, sin(p * 1.4)), brow: 1, sweat: 1, hands: pound(p * (1 + r * 0.4)) });
};
const VD = D.vox.filter((v) => v[2] === DOOR);
add(145, (W, c) => { plea(W, c, { a: VD[0][0], l: VD[0][1] }); W.look([0.4, 1.5, 6.8 - c.u * 0.8], [0.1, 1.2, 0], 34); });
add(147.5, (W, c) => { plea(W, c, { a: VD[1][0], l: VD[1][1], r: 0.5 }); W.look([-1.5, 1.2, 4.2 - c.u * 0.4], [-0.4, 1.1, 0], 36, 0.04); });
add(149.25, (W, c) => { plea(W, c, { a: VD[2][0], l: VD[2][1], r: 1 }); W.look([-0.45, 1.05, 3.4 - c.u * 0.3], [-0.45, 0.98, 0], 34, -0.04); });
const rowsOf = (p, n, k) => Array.from({ length: n }, (_, i) => ({ t: (DOOR + "　").repeat(6), off: Math.floor((p - at(150)) * (3 + (i % 3) * 1.4) * (i % 2 ? 1 : 1) + i * 57) }));
add(150.75, (W, c) => { W.F.pal = "black"; W.flr.visible = false; W.look([0, 0, 9], [0, 0, 0]); strips(W, rowsOf(c.p, W.asp < 1.1 ? 9 : 5), c.p); });
add(152, (W, c) => {
  const { p } = c, i = Math.floor(c.q / 8), g = (c.q % 8) * S16;
  plea(W, c, { a: 0, l: 1, r: 1.5 });
  W.mg.led.set("開けて");
  W.look([[2.2, 1.4, 6], [-2.4, 1.2, 5], [1.0, 1.1, 4], [-0.45, 1.05, 3.1]][i], [[0, 1.2, 0], [-0.3, 1.1, 0], [-0.3, 1.0, 0], [-0.45, 0.95, 0]][i], 36 * (1 - 0.05 * Math.exp(-g / 0.1)), [0.05, -0.06, 0.07, -0.05][i]);
  T(W, "開けて", [0.55, -0.55, 0.5, -0.5][i], [0.68, -0.66, 0.68, -0.68][i], 0.38 + i * 0.03, { pop: g / 0.09, ink: I.TYPE2, dink: I.RED, rot: [0.05, -0.05, 0.05, -0.05][i] });
});
add(154, (W, c) => {
  const { p } = c, n = Math.floor(c.q / 4), P = W.asp < 1.1;
  W.F.pal = "black";
  W.flr.visible = false;
  W.bt.pose({ p, y: -0.6, s: 3.2 + n * 0.12, eye: 1.35, pin: true, mouth: 0.4 + 0.7 * Math.max(0, sin(p * 1.5)), sweat: 1, brow: 1, rz: 0.03 * sin(p * 5) });
  W.look([0, 0.4, 9 - n * 0.4], [0, 0.4, 0], 34, 0.02 * sin(p * 2));
  for (let i = 0; i <= n; i++) { const x = P ? [-0.4, 0.4][i % 2] : [-0.7, 0.7, -0.05, 0.72, -0.72, 0.05, -0.66, 0.66][i], y = P ? 0.85 - Math.floor(i / 2) * 0.2 - (i > 3 ? 0.95 : 0) : [0.75, 0.7, 0.8, -0.72, -0.75, -0.8, 0.02, -0.05][i]; T(W, "開けて", x, y, P ? 0.16 : 0.27, { pop: (c.q - i * 4) * S16 / 0.08, ink: i % 2 ? I.YEL : I.TYPE2, dink: I.BLACK, rot: (rnd(i + 2) - 0.5) * 0.25 }); }
});
add(156, (W, c) => { const n = Math.floor(c.q / 2); W.F.pal = "black"; W.flr.visible = false; W.look([0, 0, 9], [0, 0, 0]); strips(W, Array.from({ length: 3 + Math.min(6, n) }, (_, i) => ({ t: "開けて！".repeat(26), off: Math.floor(c.p * (5 + (i % 3) * 2) + i * 41) % 640 })), c.p); });
add(157, (W, c) => {
  const { p } = c, i = [2522, 2524, 2526].filter((x) => p >= x).length;
  W.F.pal = "black";
  W.F.sun = [0.2, 0.7, 1];
  if (c.q < 8) { W.flr.visible = false; W.look([0, 0, 9], [0, 0, 0]); T(W, "開けて！", 0, 0, 0.95, { pop: c.q * S16 / 0.08, ink: I.TYPE2, dink: I.RED, max: W.asp * 1.86 }); return; }
  W.mg.pose({ led: ["・", "ピ", "ピピ", "ピピピ"][i], on: 1, glow: 1, wig: 1, sq: -0.03 * i, rz: 0 });
  W.inOven({ p, z: 0.34, y: 0.33, eye: 1.4, pin: true, mouth: 0.15, look: [0, 0], hands: [[-0.3, 0.2, 0.55], [-0.3, 0.2, 0.55]] });
  W.look([-0.2, 1.2, [7, 6, 5, 4.2][i]], [-0.2, 1.1, 0], 34);
});

const rays = (W, p, x, y, z) => {
  for (let i = 0; i < 9; i++) { const a = (i / 9) * PI * 2 + p / 60; W.P.soft.add(M(x + cos(a) * 9, y + sin(a) * 9, z, 0, 0, a, 15, 0.7 + 0.5 * (i % 2), 0.02), i % 2 ? I.CREAM : I.YEL); }
};
const party = (W, c, o = {}) => {
  const { p } = c, t0 = at(158);
  W.F.pal = o.pal || "fin";
  W.F.bg = o.bg || [1, 16, p / 300, 1];
  W.F.bo = o.bo || [0, -0.1];
  const g = since(p, 158);
  mg(W, c, { open: 2.1 * spring(g, 3, 5), wig: 1, glow: 1, bento: false, ...o.mg });
  if (o.food !== false) fountain(W, p, t0, [-0.4 + (o.mg?.x || 0), 2.1, 1.2], o.n || 70, 26, o.v || [0, 7.5, 4.5], 3.6, 1.15);
};
const hero = (W, c, x, z, s, o = {}) => { const { p } = c, h = hakken(p, o.off || 0); W.bt.pose({ p, x, z, s, legs: h.feet.map((f) => [f[0] * 0.7, f[1] * 0.7, f[2] * 0.7, f[3], f[4]]), bob: h.bob * 0.6, hands: h.hands.map((q) => [q[0] * 0.6, q[1] * 0.6, q[2] * 0.6, q[3], q[4]]), rz: h.lean, eye: 1.15, mouth: 0.5 + 0.5 * hit("kick", p, 0.08), char: clamp((p - at(170)) / 400) * 0.55, ...o }); };
add(158, (W, c) => { party(W, c, { bg: [1, 14, c.p / 90, 1], mg: { hands: HU } }); W.look([0.3, 1.3, mix(6.5, 10.5, out(c.u))], [0, 2.1, 0], 40 * W.punch(c.p), 0.04 * sin(c.p / 8)); });
add(160, (W, c) => { party(W, c, { food: false }); const u = clamp((c.q - 0) / 14), k = c.q; W.bt.pose({ p: c.p, x: mix(-0.45, 0.2, u), y: 1.2 + 4.4 * u - 3.4 * u * u, z: mix(0.5, 3.4, out(u)), s: mix(1, 1.7, u), rz: u * 6.28, eye: 1.3, mouth: 1, hands: [[0.3, 0.5, 0.2], [0.3, 0.5, 0.2]], legs: [[0.3, 0.2, 0.3, -0.5], [0.3, 0.3, 0, 0.5]] }); W.look([0.2, 1.7, 10], [0, 2.3, 0], 40 * W.punch(c.p)); });
const aita = (W, c, b, pal, x = 0) => {
  const { p } = c, a = since(p, b, 4);
  W.F.pal = pal;
  W.F.bg = [1, 16, p / 300, 1];
  W.F.bo = [0, -0.1];
  hero(W, c, 0, 0, 2.3, a > 0 && a < 0.9 ? { eye: 0.12, mouth: 1.1, hands: [[-0.1, 0.62, 0.15, 0, 0], [-0.1, 0.62, 0.15, 0, 0]], sq: 0.3 * Math.exp(-a / 0.12) } : {});
  W.look([0.6, 1.4, 10], [0, W.asp < 1.1 ? 1.6 : 1.9, 0], 36 * W.punch(p));
  if (a > 0) T(W, "あいた！", 0, 0.68, 0.5, { pop: a / 0.1, ink: pal === "fin2" ? I.TYPE2 : I.TYPE, rot: -0.03 });
};
add(161, (W, c) => aita(W, c, 161, "fin"));
add(162, (W, c) => { const { p } = c; W.F.pal = "fin2"; W.F.bg = [2, 0, 0, 0.8]; for (let i = 0; i < 5; i++) act.rice(W.P, p, (i - 2) * 1.75, 0, -(i % 2) * 1.2, -(i - 2) * 0.1, 1.25, i); W.look([-2 + c.u * 3, 1.5, 9.5], [0, 1.5, 0], 36 * W.punch(p), 0.04); });
add(163, (W, c) => { const { p } = c; W.F.pal = "fin"; W.F.bg = [6, 5, p / 100, 0.2]; for (let i = 0; i < 8; i++) act.fish(W.P, p, -4.2 + (i % 4) * 2.4, 1.6 + Math.floor(i / 4) * 1.6, -(i % 3) * 0.6, 0, 1.6, i); W.look([1, 2.2, 9.5], [0.6, 2.5, 0], 36 * W.punch(p), -0.05); });
add(164, (W, c) => { tutti(W, c, [mix(-7, 4, c.u), 3.2, 12], [0, 2.8, -3], 38, { pal: "fin", fin: true, fish: true, mg: { open: 2.1, wig: 1, bento: false } }); hero(W, c, 3.6, 1.6, 1.4); fountain(W, c.p, at(158), [-0.4, 2.4, 1.2], 50, 26, [0, 8, 3], 3.6); });
add(165, (W, c) => chin(W, c, 165, { pal: "fin2", ink: I.TYPE2, mg: { wig: 1, open: 2.1, bento: false } }));
add(166, (W, c) => { party(W, c, { pal: "fin", n: 40 }); hero(W, c, 2.7, 1.2, 1.5); crew(W, c, { x: [-5.4, -3.4, 4.9, 6.6], z: -1.2 }); W.look([0.4, 1.2, 12], [0.3, 2.0, 0], 36 * W.punch(c.p)); });
add(168, (W, c) => { W.F.pal = "fin2"; W.F.bg = [1, 16, c.p / 160, 1]; hero(W, c, 0, 0.6, 1.9); crew(W, c, { x: [-4.6, -2.6, 2.6, 4.6], can: 1 }); W.look([-3 + c.u * 4, 0.7, 9], [0, 1.5, 0], 38 * W.punch(c.p), 0.05); });
add(169, (W, c) => aita(W, c, 169, "fin2"));
add(170, (W, c) => { const { p } = c; W.F.pal = "fin"; W.F.bg = [1, 16, p / 160, 1]; party(W, c, { mg: { y: 0, ry: c.u * PI * 2 }, n: 40 }); W.look([0, 6.2, 8.4], [0, 1.6, 0], 40 * W.punch(p), 0.12); });
add(171, (W, c) => { const { p } = c; W.F.pal = "fin2"; W.F.bg = [4, 4, p / 40, 0.5]; for (let i = 0; i < 6; i++) act.kettle(W.P, p, -5 + i * 2, 0, -(i % 2), 0.2, 1.25, "brs", i); for (const i of [0, 1, 2]) act.pot(W.P, p, (i - 1) * 2.6, 0, 1.6, 1.0, i, false); W.look([2 - c.u * 3, 1.4, 9], [0, 1.4, 0], 38 * W.punch(p), -0.04); });
add(172, (W, c) => { tutti(W, c, [mix(6, -3, c.u), 1.6, 10.5], [0, 2.6, -3], 40, { pal: "fin", fin: true, fish: true, mg: { open: 2.1, wig: 1, bento: false } }); hero(W, c, -3.6, 1.8, 1.4); });
add(173, (W, c) => { W.F.pal = "fin2"; hero(W, c, 0, 0, 2.4, { eye: 1.3 }); W.F.bg = [5, 3, c.p / 20, 0]; W.look([0, 1.6, 8 - c.u * 2.5], [0, 1.7, 0], 36 * W.punch(c.p, 0.05), 0.1 * sin(c.p / 4)); });
const duo = (W, c, o) => {
  W.F.pal = o.pal;
  staff(W, c, { bg: [6, 4, c.p / 90, 0.16], ...o, mg: { wig: 1, open: 1.2, bento: false } });
  const { p } = c, [x, y, , k] = path(p - 5);
  W.bt.pose({ p, x: x - 0.1, y: y + 0.16, z: 0.35, s: 1.25, ry: o.ry ?? 0.42, legs: [[0, 0, 0.4 * k.u, -0.3], [0, 0.1, -0.4 * k.u, 0.4]], bob: -0.1, hands: [[0.2, 0.4, 0.2], [0.2, 0.4, 0.2]], eye: 1.2, mouth: 0.8, char: clamp((p - at(170)) / 400) * 0.55 });
};
add(174, (W, c) => duo(W, c, { pal: "fin", tx: -0.6, cam: [mix(2, -0.5, c.u), 0.9, 10] }));
add(177, (W, c) => aita(W, c, 177, "fin"));
add(178, (W, c) => duo(W, c, { pal: "fin2", cam: [5.8, 1.6, 6.6], tx: -1.4, ty: 0.7, fov: 42, ry: 0.85, tr: 0.6 }));
add(180, (W, c) => duo(W, c, { pal: "fin2", cam: [-2.6, -1.4, 8.6], tx: -0.6, ty: 0.9, fov: 42, roll: 0.06, ry: 0.05 }));
add(181, (W, c) => chin(W, c, 181, { pal: "fin", mg: { wig: 1, open: 2.1, bento: false } }));
add(182, (W, c) => { tutti(W, c, [mix(-8, 0, c.u), mix(1.4, 4.4, c.u), mix(9, 16, out(c.u))], [0, 3, -3], 38, { pal: "fin", fin: true, fish: true, mg: { open: 2.1, wig: 1, bento: false } }); hero(W, c, 3.6, 1.8, 1.5); fountain(W, c.p, at(158), [-0.4, 2.4, 1.2], 80, 26, [0, 9, 3], 4.4, 1.2); });
add(184, (W, c) => { W.F.pal = "fin2"; W.F.bg = [1, 16, c.p / 120, 1]; party(W, c, { pal: "fin2", n: 40 }); hero(W, c, 2.8, 1.0, 1.6); W.look([1.8, 0.5, 8], [0.8, 1.9, 0], 42 * W.punch(c.p, 0.05), -0.07); });
add(185, (W, c) => aita(W, c, 185, "fin2"));
add(186, (W, c) => { const a = c.u * PI * 0.9 - 1.2; tutti(W, c, [sin(a) * 14, 4.4, cos(a) * 14 - 2], [0, 2.6, -2.5], 38, { pal: "fin", fin: true, fish: true, mg: { open: 2.1, wig: 1, bento: false } }); hero(W, c, 3.4, 1.8, 1.5); fountain(W, c.p, at(158), [-0.4, 2.4, 1.2], 80, 26, [0, 9, 2], 4.4, 1.2); });
add(188, (W, c) => { party(W, c, { pal: "fin", n: 70 }); hero(W, c, 2.7, 1.2, 1.6); crew(W, c, { x: [-5.4, -3.4, 5.0, 6.8], z: -1.0 }); W.look([0, 1.6, mix(12, 7.5, c.u)], [0.4, 2.0, 0], 38 * W.punch(c.p, 0.05), 0.05 * sin(c.p / 4)); });

const CH = D.crash.filter((x) => x >= at(190));
const HITS = [190, 190.5, 191, 191.5, 192, 192.25, 192.5, 192.75, 193, 193.25, 193.5, 193.75, 194, 195, 195.5, 196, 196.5, 196.625, 196.75, 196.875, 197].map((b) => b * 16);
const pose = (W, c, o = {}) => {
  const { p } = c, g = age(HITS, p), s = 0.2 * Math.exp(-g / 0.07);
  W.F.pal = o.pal || "fin";
  W.F.bg = o.bg || [1, 18, 0, 1];
  W.orch(p, { fin: true, fish: true });
  W.pod.visible = true;
  W.mg.pose({ y: 0.34, led: cd(p), on: 1, wig: 1, open: 2.1, glow: 1, spin: p * 0.05, sq: s, legs: [[0.1, 0, 0.1], [0.1, 0, 0.1]], bob: -0.2 * Math.exp(-g / 0.1), hands: HU, stick: true });
  W.bt.pose({ p, x: 3.5, z: 1.6, s: 1.5, sq: s, legs: [[0, 0, 0], [0, 0, 0]], bob: -0.1, hands: [[0.25, 0.5, 0.1], [0.25, 0.5, 0.1]], eye: 1.2, mouth: 1, char: 0.55 + 0.3 * clamp((p - at(190)) / 128) });
  return g;
};
add(190, (W, c) => {
  const { p } = c, g = pose(W, c), i = Math.floor(c.q / 8), cl = i === 1 || i === 3 ? smooth(c.q % 8, 1, 8) : i === 2 ? 1 - out((c.q % 8) / 3) : 0;
  W.look([0, 3.2, 14.5], [0, 2.7, -2], 38 * (1 - 0.05 * Math.exp(-g / 0.08)));
  W.curtain(cl);
  if (cl < 0.6) T(W, "終", i === 2 ? 0.62 : -0.62, 0.5, 0.62, { pop: g / 0.09, ink: I.TYPE, rot: i === 2 ? 0.08 : -0.08 });
});
const BOW = [
  (W, p) => act.toaster(W.P, p, 0, 0, 0, 0.3, 2.2, 0, HITS), (W, p) => { for (let i = 0; i < 3; i++) act.kettle(W.P, p, -2.6 + i * 2.2, 0, 0, 0.2, 1.5, "brs", i); }, (W, p) => { for (let i = 0; i < 5; i++) act.loaf(W.P, p, -2.6 + i * 1.3, 0, 0, 0, 1.7, "vln", i); }, (W, p) => { for (let i = 0; i < 2; i++) act.pot(W.P, p, -1.6 + i * 3.2, 0, 0, 1.7, i); },
  (W, p) => { for (let i = 0; i < 4; i++) act.fish(W.P, p, -2.6 + (i % 2) * 3.4, 1.3 + Math.floor(i / 2) * 1.7, 0, 0, 2, i); }, (W, p) => { for (let i = 0; i < 3; i++) act.rice(W.P, p, (i - 1) * 2.3, 0, 0, 0, 1.6, i); }, (W, p) => W.fr.pose(p, 0, -0.8, -1, 0, 1.1, 2, D.vla), (W, p) => W.bt.pose({ p, s: 2.6, eye: 1.3, mouth: 1, char: 0.7, sq: 0.2 * Math.exp(-age(HITS, p) / 0.07), hands: [[0.2, 0.5, 0.1], [0.2, 0.5, 0.1]] }),
];
add(192, (W, c) => {
  const { p } = c, i = Math.floor(c.q / 4), g = age(HITS, p);
  W.F.pal = "day";
  W.F.bg = [1, 14, i * 0.03, 1];
  BOW[i](W, p);
  W.look([(i % 2 ? 0.8 : -0.8), 1.7, 9.2], [0, 1.9, 0], 36 * (1 - 0.06 * Math.exp(-g / 0.08)), i % 2 ? 0.04 : -0.04);
  T(W, "終", i % 2 ? 0.7 : -0.7, 0.55, 0.56, { pop: g / 0.08, rot: i % 2 ? 0.1 : -0.1 });
});
add(194, (W, c) => {
  const { p } = c, g = pose(W, c), a = c.q;
  W.look([0, 3.2, 14.5], [0, 2.7, -2], 38 * (1 - 0.05 * Math.exp(-g / 0.08)));
  W.curtain(smooth(a, 4, 13));
  if (a < 7) T(W, "終", 0, 0.35, 0.9, { pop: g / 0.09, ink: I.TYPE });
});
add(195, (W, c) => {
  const { p } = c, g = age(HITS, p), i = idx(HITS, p) - 13, x = [-3.6, 3.4, 0, -5, 4.6, -1.8, 2.4][clamp(i, 0, 6)] * (W.asp < 1.1 ? 0.42 : 1), up = Math.min(1, back(g / 0.07)) * (1 - smooth(g, 0.42, 0.56));
  W.F.pal = "fin";
  W.F.bg = [0, 0, 0, 0];
  W.F.sht = [0, 3, 3];
  W.curtain(1);
  W.mg.pose({ x, z: 3.9, y: -3.0 + 3.1 * up, s: 1.1, rz: i % 2 ? 0.12 : -0.12, led: "ジャン", on: 1, wig: 1, hands: HU, sq: 0.15 * Math.exp(-g / 0.06) });
  if (up > 0.02) W.inOven({ p, eye: 1.3, char: 0.75, mouth: 1 });
  W.look([0, 3.2, 14.5], [0, 2.7, -2], 38);
  if (up > 0.4) T(W, "まだ", clamp(x / 6, -0.6, 0.6), W.asp < 1.1 ? 0.45 : 0.6, 0.44, { pop: g / 0.08, ink: I.TYPE2, dink: I.BLACK, rot: i % 2 ? -0.08 : 0.08 });
});
add(197, (W, c) => {
  const { p } = c, g = pose(W, c, { bg: [1, 18, p / 200, 1] });
  W.curtain(1 - out(c.q / 6));
  fountain(W, p, at(197), [-0.4, 2.4, 1.2], 80, 26, [0, 9, 2.4], 4.6, 1.2);
  W.look([0, mix(3.2, 2.6, c.u), mix(15, 9.5, smooth(c.u))], [0, mix(2.7, 2.3, c.u), -1], 38 + 0.3 * sin(p * 3));
  T(W, "終", 0, W.asp < 1.1 ? 0.7 : 0.55, 0.7 * (1 + 0.1 * c.u), { pop: g / 0.1, ink: I.TYPE, rot: 0.02 * sin(p) });
  if (c.q > 33) W.F.iris = [0.16, 0.1, mix(1.8, 0, into(clamp((c.q - 33) / 12), 2)), 0];
});
add(199.9, (W, c) => {
  const { p } = c, a = since(p, 200), op = 1.9 * spring(Math.max(0, a - 0.35), 1.2, 4) * (a > 0.35 ? 1 : 0);
  kitchen(W, "night");
  clutter(W, 0);
  W.setClock(2.85);
  const ch = 1;
  W.mg.pose({ led: a < 0.5 ? "0:00" : "加熱しすぎです", scroll: a < 0.5 ? null : clamp((p - 3207) / 24), on: a > 0.35 ? 1 : 0, open: op, glow: 0.9, rz: 0.03 * Math.exp(-a / 0.3) * sin(a * 60) });
  W.inOven({ p: 0, char: 0.97, eye: a > 1.0 ? (Math.floor(a * 3) % 5 === 1 ? 0.1 : 0.9) : 0.1, look: [a > 1.5 ? 0.8 : 0, 0], mouth: 0.12, y: 0.33 });
  if (a > 0.4) for (let i = 0; i < 6; i++) { const l = 0.62, s = (a - 0.4 + i * 0.103) % l, n = Math.floor((a - 0.4 + i * 0.103) / l); puffs(W.P, -0.5 + rnd(i + n) * 0.8, 1.2, 0.9 + rnd(i) * 0.4, 0.3, 1.5, s, 1.6, 5, i * 11 + n * 3, I.SHELL); }
  W.look([0.9, 1.7, mix(8.6, 6.0, smooth(c.u))], [0.1, 1.45, 0], 34);
  if (a > 0 && a < 0.62) T(W, "チン", 0, 0.62, 0.5, { pop: a / 0.1, ink: I.TYPE });
  if (c.p > at(201.35)) W.F.iris = [W.asp < 1 ? 0 : -0.07, -0.1, mix(1.9, 0.0, into(clamp((c.p - at(201.35)) / 8.5), 1.3)), 0];
});
S.sort((a, b) => a[0] - b[0]);
export const CUTS = S.map((s) => s[0] / 16);

export function idle(W, t, o) {
  const p = t / S16, bob = sin(t * 5.2), i = Math.floor(t * 2) % 4;
  kitchen(W, o.over ? "day" : "night");
  W.grips.visible = false;
  clutter(W, 0);
  const s = o.failed ? "通信エラー、もう一度押してください" : o.want ? `予熱中 ${Math.round(o.frac * 100)}%` : o.over ? "加熱しすぎです。もう一回？" : "ボタンを押してください", say = o.failed || o.want || t % 9 > 3;
  W.mg.pose({ led: say ? s : i < 3 ? "2:47" : "2 47", scroll: say ? (o.want ? (t * 0.5) % 1 : ((t % 9) - 3) / 6) : null, on: !o.over, glow: 0.8, btn: o.press, sq: 0.05 * o.press, spin: o.want ? t * 1.5 : 0, hands: [[0.3, -0.3 + 0.03 * bob, 0.35, 0, 0.3], [mix(0.34, 0.22, o.hover) - 0.09 * o.press + 0.045 * bob * (1 - o.hover), -0.05, 1.05, 0.1, -1.25]] });
  W.inOven({ p: o.over ? 0 : p, char: o.over ? 0.97 : 0, eye: o.over ? 0.8 : 1, look: [mix(0.25 * sin(t * 0.8), 1, o.hover), 0.1], mouth: o.over ? 0.12 : 0.25, brow: o.hover * 0.8 });
  W.look([1.1, 1.7, 7.4], [W.asp < 1 ? 0.12 : 0.25, 1.35, 0], 34);
}
export function draw(W, p) {
  let i = S.length - 1;
  while (i > 0 && S[i][0] > p) i--;
  const a = S[i][0], z = S[i + 1]?.[0] ?? END;
  S[i][1](W, { p, b: p / 16, q: p - a, u: clamp((p - a) / (z - a)), h: hakken(p) });
}
