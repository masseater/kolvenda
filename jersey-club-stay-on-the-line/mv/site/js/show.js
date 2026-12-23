import { T, U, v3, makeSky, makeFrame, Ribbon } from "./gfx.js";
import { D, ST, END, TAU, clamp, lerp, smooth, ease, rnd, noise, find, last, hit, level, full, kicks } from "./core.js";
import { Birds } from "./bird.js";
import { makeWorld, wire, W, H0, POLE, SPAN } from "./world.js";
import { Letters, BLACK, WHITE, RED, YEL, script, spline, CLEF } from "./letters.js";
import { makeFlock, FORMS } from "./flock.js";
import { ENV, blend, apply } from "./env.js";
import { dance, beat, crowd, notes, noteBird, X } from "./cast.js";

const BAR = 16, MID = H0 + 1.46, WORDS = ["please", "stay", "on", "the", "line"], KS = [0, 4, 8, 11, 14], TRI = [0, 4, 8, 10.6667, 13.3333];
export function makeShow(canvas) {
  let over = null;
  const F = makeFrame(canvas), scene = new T.Scene(), cam = new T.PerspectiveCamera(20, 16 / 9, 0.3, 4000);
  scene.add(makeSky());
  const world = makeWorld(scene), B = new Birds(260), L = new Letters(scene), fl = makeFlock(scene);
  scene.add(B.mesh);
  const pen = new Ribbon(1500, "#0a0a0b"), pen2 = new Ribbon(60, "#0a0a0b"), pen3 = new Ribbon(60, "#0a0a0b");
  scene.add(pen.mesh, pen2.mesh, pen3.mesh);
  let aspect = 16 / 9, calm = false, detail = 1;
  const S = script(WORDS), o = [0, 0], cp = v3(0, 0, 0), ct = v3(0, 0, 0);
  const lead = { id: 999, w: 2, x: 0, s: 1.06, white: 1 };

  const view = (c, x, y, z, tx, ty, tz, fov, q = {}) => {
    const h = (q.hand ?? 1) * (calm ? 0.25 : 1), d = Math.hypot(x - tx, y - ty, z - tz), t = c.t, punch = calm || q.punch === 0 ? 0 : Math.exp(-c.k.u * 1.3) * (q.punch ?? 1) * c.k.v;
    const a = 0.0016 * h * d * Math.tan((fov * Math.PI) / 360) * 6;
    cp.set(x + noise(t * 0.7, 31) * a * 2, y + noise(t * 0.8, 32) * a * 2, z);
    ct.set(tx + (noise(t * 0.9, 33) + 0.35 * noise(t * 5.3, 36)) * a, ty + (noise(t * 1.0, 34) + 0.35 * noise(t * 6.1, 37)) * a, tz);
    const base = Math.tan((fov * Math.PI) / 360) * (1 - 0.022 * punch), keep = q.keep ?? 0.62, need = (base * (16 / 9) * keep) / aspect;
    cam.fov = (Math.atan(Math.max(base, need)) * 360) / Math.PI;
    cam.up.set(0, 1, 0);
    cam.position.copy(cp);
    cam.lookAt(ct);
    if (q.roll) cam.rotateZ(q.roll);
    cam.rotateZ(noise(t * 0.6, 35) * 0.0035 * h);
    cam.aspect = aspect;
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    F.lens.uFocus.value = q.focus ?? d;
    F.lens.uAp.value = q.ap ?? 0.5;
    c.half = Math.tan((cam.fov * Math.PI) / 360) * d;
  };
  const sunAt = (dx, dy, r) => {
    const d = v3(dx, dy, -1).normalize().transformDirection(cam.matrixWorld);
    over = { d, r };
  };
  const yw = (w, x, p) => wire(w, x, p, o)[0];
  const say = (t, cx, y, z, s, q = {}) => {
    const w = L.width(t, s);
    L.each(t, cx - w / 2, s, (ch, x, i) => {
      const f = q.f ? q.f(i, x) : {};
      L.put(ch, x + (f.x || 0), y + (f.y || 0), z + (f.z || 0), s * (f.s ?? 1), { col: q.col, ry: q.ry, ...f });
    });
    return w;
  };
  const stand = (t, w, cx, s, u, p, q = {}) => {
    if (u < -0.6) return;
    const d = clamp((u + 0.6) / 0.6), k = u < 0 ? 0 : Math.exp(-u * 1.1);
    const W0 = L.width(t, s);
    L.each(t, cx - W0 / 2, s, (ch, x, i) => {
      const hop = q.hop ? Math.max(0, Math.sin(clamp((u - i * 0.18) / 2.4) * Math.PI)) * q.hop : 0;
      wire(w, x, p, o);
      L.put(ch, x, o[0] + (1 - d) ** 2 * 6 + hop, o[1] + (q.z || 0), s, { col: q.col, sy: 1 - 0.38 * k * Math.cos(u * 3.4), sx: 1 + 0.16 * k * Math.cos(u * 3.4), rz: 0.05 * k * Math.sin(u * 5 + i) });
    });
  };
  const stairs = (c, p0, q = {}) => {
    const s = q.s ?? 1.5, col = q.col, gap = q.gap ?? 0.35, ks = q.ks || KS, wd = WORDS.map((t) => L.width(t, s)), tot = wd.reduce((a, b) => a + b, 0) + gap * 4;
    let x = (q.x ?? 0) - tot / 2;
    const at = [];
    WORDS.forEach((t, i) => {
      const cx = x + wd[i] / 2;
      at.push([x, x + wd[i]]);
      stand(t, q.up ? i : 4 - i, cx, s, c.p - p0 - ks[i], c.p, { col: Array.isArray(col) ? col[i] : col, z: q.z, hop: q.hop });
      x += wd[i] + gap;
    });
    return at;
  };
  const put = (b, p, st, m) => {
    const q = dance(b, p, st);
    B.put(m ? { ...q, ...m(q, b) } : q);
  };
  const people = (c, st, keep, m, p = c.p) => {
    for (const b of crowd) if (keep(b)) put(c.wh && b.id === c.wh ? { ...b, white: 1 } : b, p, { alt: 1, ...st }, m);
  };
  const away = (b, u, dir = 1, sp = 1) => {
    const r = rnd(b.id, 61), r2 = rnd(b.id, 62), t = Math.max(0, u), a = smooth(0, 1.6, t);
    return { x: b.x + dir * (0.45 * t + 0.03 * t * t) * (0.7 + 0.6 * r) * sp, y: b.y + (0.34 * t + 0.018 * t * t) * (0.7 + 0.5 * r2), z: b.z + (r - 0.6) * 0.5 * t * sp, yaw: lerp(b.yaw, dir * 1.45 + (r - 0.5) * 0.5, a), pitch: lerp(b.pitch, 0.5, a), open: Math.max(b.open, a), flap: lerp(b.flap, Math.sin(t * (4.6 + r) + r * 6) * 0.95, a), sq: lerp(b.sq, 1, a), roll: lerp(b.roll, 0, a), ep: lerp(b.ep, 0.6, a) };
  };
  const cursive = (c, w, p0, words, { s = 0.78, x0 = 0, lift = 0.5, z = 0, r = 0.075 } = {}) => {
    const st = x0 - (S.w * s) / 2, n = S.line.length;
    let k = -1, f = 0;
    for (let i = 0; i < 5; i++) {
      const a = p0 + words[i][0], b = words[i][1];
      if (c.p >= a) (k = i), (f = clamp((c.p - a) / b));
    }
    const at = k < 0 ? S.marks[0][0] * 0 : k === 0 ? lerp(0, S.marks[0][1], f) : lerp(S.marks[k - 1][1], S.marks[k][1], f), q = Math.min(n - 1, at), qi = Math.floor(q);
    let j = 0;
    const pt = (i) => {
      const [lx, ly] = S.line[i], x = st + lx * s;
      wire(w, x, c.p, o);
      const wob = Math.sin(c.p * 0.9 + lx * 1.1) * 0.03 * c.sing;
      return [x, o[0] + (ly * s + lift) * smooth(-1.2, -0.2, lx) * smooth(S.w + 1.2, S.w + 0.2, lx) + wob, o[1] + z + Math.sin(i * 0.35) * 0.03];
    };
    for (let i = 0; i < 160; i++) {
      const x = st - 1.2 * s - (160 - i) * 0.55;
      wire(w, x, c.p, o);
      pen.set(j++, x, o[0], o[1], 0.045);
    }
    let e = null;
    if (k >= 0) for (let i = 0; i <= qi; i++) pen.set(j++, ...(e = pt(i)), lerp(0.045, r, smooth(0, 12, i)));
    if (k >= 0 && qi < n - 1) {
      const a = e, b = pt(qi + 1), g = q - qi;
      e = a.map((v, i) => lerp(v, b[i], g));
      pen.set(j++, ...e, r);
    }
    const ex = e ? e[0] : st - 1.2 * s;
    if (e && qi < n - 8) for (let i = 1; i <= 14; i++) {
      const u = i / 14, x = ex + u * 1.9;
      wire(w, x, c.p, o);
      pen.set(j++, x, lerp(e[1], o[0], smooth(0, 1, u)), lerp(e[2], o[1], u), lerp(r, 0.045, u));
    }
    const rx = e ? pen.pos[(j - 1) * 6] : ex;
    for (let i = 1; i <= 200; i++) {
      const x = rx + i * 0.5;
      wire(w, x, c.p, o);
      pen.set(j++, x, o[0], o[1], 0.045);
    }
    pen.done(j);
    pen.mesh.visible = true;
    c.hide = w;
    const dots = [[pen2, 0, 0.62], [pen3, 1, 0.9]];
    const list = S.ext.map((v) => v), ti = [];
    WORDS.forEach((wd, i) => [...wd].forEach((ch) => (ch === "t" || ch === "i") && ti.push(i)));
    list.forEach((v, i) => {
      const m = extra[i], g = ti[i], done = g < k || (g === k && f > 0.86);
      m.mesh.visible = done;
      if (!done) return;
      v.forEach(([lx, ly], h) => {
        const x = st + lx * s;
        wire(w, x, c.p, o);
        m.set(h, x, o[0] + ly * s + lift, o[1] + z + 0.03, r * (ti.length && WORDS[g].includes("i") ? 1.25 : 1));
      });
      m.done(v.length);
    });
    return { x: ex, y: e ? e[1] : yw(w, ex, c.p), k, f, st, w: S.w * s };
  };
  const extra = S.ext.map(() => {
    const r = new Ribbon(40, "#0a0a0b");
    scene.add(r.mesh);
    r.mesh.visible = false;
    return r;
  });
  const flock = (q) => {
    fl.mesh.visible = true;
    const u = fl.u;
    if (q.ahead) {
      const [dx, dy, d] = q.ahead, a = v3(dx, dy, -1).multiplyScalar(d).applyMatrix4(cam.matrixWorld);
      q = { ...q, at: [a.x, a.y, a.z] };
    }
    u.uA.value = Math.max(0, FORMS.indexOf(q.a ?? "bird"));
    u.uB.value = Math.max(0, FORMS.indexOf(q.b ?? q.a ?? "bird"));
    u.uMix.value = q.m ?? 0;
    u.uFree.value = q.free ?? 0;
    u.uFor.value.set(...(q.at || [0, 60, -90]));
    u.uCen.value.set(...(q.cen || q.at || [0, 60, -90]));
    u.uS.value = q.s ?? 30;
    u.uSize.value = q.size ?? 1;
    u.uRoll.value = q.roll ?? 0;
    u.uFlap.value = q.flap ?? 0;
    u.uAmt.value = (q.amt ?? 1) * detail;
    u.uBig.value = q.big ?? 1;
  };
  const wordFlock = (c, p0, q, list = WORDS, ks = KS) => {
    const u = c.p - p0;
    let i = 0;
    while (i < 4 && u >= ks[i + 1] - 0.9) i++;
    const m = i === 0 ? 1 : ease.out((u - ks[i] + 0.9) / 1.8), pop = Math.exp(-Math.max(0, u - ks[i]) * 0.9);
    flock({ a: list[Math.max(0, i - 1)], b: list[i], m, ...q, s: (q.s ?? 30) * (1 + 0.07 * pop) });
  };

  const staff = (c, q = {}) => {
    const x = X(c.p) + (q.dx ?? 2.4), z = 57;
    view(c, x, MID + 0.2, z, x, MID + 0.2, 0, 9.2, { keep: 0.52, ap: 0.25, punch: 0.3, ...q });
  };
  const lyrics = (c, a, b, q = {}) => {
    let end = -1e9;
    for (const [s, dur, w, , ps] of D.lyric) {
      if (s < a || s >= b) continue;
      const sz = q.s ?? 0.92, wd = L.width(w, sz), x = Math.max(X(s), end + 0.3 * sz);
      end = x + wd;
      const u = c.p - s;
      if (u < -0.4) continue;
      const k = Math.exp(-Math.max(0, u) * 0.55), drop = u < 0 ? 0 : 1;
      if (!drop) continue;
      L.each(w, x, sz, (ch, lx, i) => {
        const v = Math.max(0, u - i * 0.12), sw = Math.exp(-v * 0.32) * Math.cos(v * 1.5);
        wire(0, lx, c.p, o);
        const h = 0.74 * sz;
        L.put(ch, lx + Math.sin(sw * 0.7) * h * 0.5, o[0] - h - 0.06, o[1] + 0.1, sz, { rx: sw * 1.1, col: BLACK });
      });
    }
  };
  const pluck = (s, w, a, x) => W.own.push([s, w, a, x]);
  const hops = (c, a, b) => {
    const g = 4, i = Math.floor(c.p / g), f = c.p / g - i, x = lerp(X(i * g), X((i + 1) * g), ease.io(clamp(f / 0.62))) + (a || 0), air = Math.sin(Math.PI * clamp(f / 0.62));
    wire(b, x, c.p, o);
    return { x, y: o[0] + 0.42 * air, z: o[1], yaw: 1.25 - 0.25 * noise(c.p * 0.08, 3), sq: 1 - 0.16 * Math.exp(-Math.max(0, f - 0.62) * 14) * (f > 0.62) + 0.06 * air, open: 0.45 * air, flap: 0.5 * Math.sin(f * 20), hp: -0.1, tail: 0.3 * air, s: 1.1, white: 1, beak: clamp(level("phone", c.p) * 1.4), pitch: 0.1 * air };
  };
  const listen = (c, b = {}) => ({ ...dance({ ...lead, ...b }, c.p, { still: 1, yaw: 0, talk: 1, look: 0.8, face: b.face ?? 0.25, loose: 0, hey: 0 }), ...(b.m || {}) });

  const shot = [];
  const at = (b, fn, opt = {}) => shot.push({ s: b * BAR, fn, ...opt });

  const DIGPOS = [2, 1, 1, 2, 3, 3, 0, 1, 2, 0];
  at(0, (c) => {
    c.env = ENV.fog;
    const pp = c.p < 4 ? 14 : c.p < 24 ? 14 + (c.p - 4) ** 2 / 40 : c.p;
    D.dial.forEach(([s, d], i) => {
      const u = c.p - s, w = DIGPOS[i], x = X(s);
      if (u < -0.6) return;
      pluck(s, w, 0.34, x);
      stand(String(d), w, x, 1.55, u, c.p);
    });
    if (c.p > 44) {
      const land = 57, f = clamp((c.p - 46) / 11), e = 1 - (1 - f) ** 2.2, wx = X(58) + 0.6, x = wx + (1 - e) * 13;
      pluck(land, 0, 0.3, wx);
      wire(0, wx, c.p, o);
      const a = 1 - smooth(land - 0.2, land + 1.4, c.p);
      B.put({ x, y: o[0] + (1 - e) * 6 + Math.sin(f * 3.1) * 0.5, z: (1 - e) * 5, yaw: lerp(0.35, -1.3, a), pitch: 0.62 * a, open: a, flap: Math.sin(c.p * 4.2) * a, white: 1, s: 1.1, sq: 1 - 0.2 * Math.exp(-Math.max(0, c.p - land) * 1.4) * (c.p > land), beak: clamp(level("phone", c.p) * 1.5), hp: -0.15 * level("phone", c.p), tail: a * 0.7, hy: 0.2 * noise(c.p * 0.2, 4) });
    }
    clef(c, X(14) - 4.4, ease.io(c.p / 14));
    const TT = "Stay on the Line", tw = L.width(TT, 1.15);
    L.each(TT, X(14) - 2.4, 1.15, (ch, x) => {
      wire(4, x, c.p, o);
      L.put(ch, x, o[0] + 0.02, o[1] + 0.1, 1.15);
    });
    staff({ ...c, p: pp }, { dx: lerp(1.9, 2.4, smooth(8, 24, c.p)), keep: lerp(0.86, 0.52, smooth(8, 26, c.p)) });
    lyrics(c, 48, 64);
  });
  const clef = (c, x, f, k = 1) => {
    const n = Math.max(2, Math.floor(CLEF.length * f));
    for (let i = 0; i < n; i++) clefR.set(i, x + CLEF[i][0] * 1.05, H0 - 0.35 + CLEF[i][1] * k, 0.1 + Math.sin(i * 0.12) * 0.06, 0.05 + 0.055 * Math.abs(Math.sin(i * 0.05)));
    clefR.done(n);
    clefR.mesh.visible = f > 0.01;
  };
  const clefR = new Ribbon(CLEF.length + 2, "#0a0a0b");
  scene.add(clefR.mesh);
  const hold = (c) => {
    for (const n of notes) {
      if (n.s > c.p + 16 || n.s < c.p - 46) continue;
      pluck(n.s, n.w, 0.22, n.x);
      const b = noteBird(n, c.p);
      if (b) B.put(b);
    }
    B.put(hops(c, 0, 0));
    lyrics(c, 64, 192);
  };
  at(4, (c) => {
    c.env = blend(ENV.fog, ENV.haze, 0.25 * c.f);
    hold(c);
    staff(c);
  });
  at(8, (c) => {
    const k = ease.io(c.f * 1.05), a = 0.92 * k, x = X(c.p) + 2.4 - 1.2 * k, d = lerp(57, 17, k), fov = (Math.atan((4.6 * lerp(1, 0.92, k)) / d) * 360) / Math.PI;
    c.env = blend(ENV.fog, ENV.haze, 0.25 + 0.75 * smooth(0, 0.8, c.f));
    hold(c);
    view(c, x - Math.sin(a) * d, MID + 0.2 + 1.3 * k, Math.cos(a) * d, x, MID + 0.2 - 0.2 * k, 0, fov, { keep: 0.52, ap: lerp(0.25, 0.42, k), punch: 0.4 });
  });

  const still = { still: 1, yaw: 0.25, look: 1, loose: 2.4, hey: 0 };
  const chopIdx = (p) => {
    const i = find(D.words, p + 0.01), w = D.words[i];
    return w && w[3] && p < w[0] + 1.2 ? i : -1;
  };
  at(12, (c) => {
    c.env = ENV.haze;
    people(c, still, (b) => Math.abs(b.x) > 0.8 || b.w !== 2);
    const i = chopIdx(c.p);
    B.put(listen(c));
    if (i < 0) {
      const g = c.p < 208 ? c.l / 16 : (c.l - 16) / 8, side = c.p < 208 ? 1 : -1;
      view(c, side * (5.5 - 1.2 * g), MID + 1.1, 9 - 1.6 * g, 0, MID + 0.42, 0, 11, { ap: 0.85, punch: 0 });
      return;
    }
    const n = Math.max(0, Math.floor((c.p < 208 ? c.l - 10 : c.l - 24) + 0.01)), j = ((n >> 1) + (c.p < 208 ? 0 : 3)) % 7, u = c.p - D.words[i][0];
    W.hum = 3;
    const V = [[-2.6, MID + 0.75, 1.5, 0.05, MID + 0.68, 0.1, 7], [-7, MID + 2.7, 3.2, 1, MID + 0.5, 0, 15], [0.4, MID + 0.72, 1.8, 0.03, MID + 0.72, 0.2, 6], [2.6, MID + 0.5, 6.2, 0, MID + 0.42, 0, 10], [18.7, MID + 1.3, 5.2, 20, MID + 0.02, 0, 16], [5.4, MID + 1.6, 2.6, -1, MID + 0.5, 0, 15], [-0.9, MID + 0.7, 2.6, 0, MID + 0.66, 0.1, 9]][j].map((v, k) => (k === 6 ? v * (n & 1 ? 0.84 : 1) : v));
    view(c, ...V, { ap: 0.9, hand: 3, roll: (rnd(n >> 1, 3) - 0.5) * 0.14, punch: 0 });
  });
  at(14, (c) => {
    c.env = ENV.haze;
    people(c, { ...still, face: 0, yaw: 0.05, loose: 0.6, look: 0.1 }, (b) => (b.w === 2 && Math.abs(b.x) > 0.8) || b.w < 2 || b.w === 4 || (b.w === 3 && Math.abs(b.x) > 6.4));
    B.put(listen(c, { face: 0 }));
    const z = lerp(26, 10.5, ease.io(c.f));
    view(c, 0, MID + 0.25, z, 0, MID + 0.22, 0, 18, { ap: 0.55, punch: 0, keep: lerp(0.9, 0.62, ease.io(c.f)) });
    const say4 = D.lyric.filter((w) => w[0] >= 224 && w[0] < 240), ww = say4.map((w) => L.width(w[2], 0.95)), tot = ww.reduce((a, b) => a + b, 0) + 0.9;
    let x = -tot / 2;
    say4.forEach((w, i) => {
      if (c.p >= w[0] - 0.1) stand(w[2], 3, x + ww[i] / 2, 0.95, c.p - w[0], c.p, { z: 0.35 });
      x += ww[i] + 0.3;
    });
  }, { len: 16 });
  at(15, (c) => {
    c.env = ENV.haze;
    const s = c.l, j = s < 4 ? 0 : s < 8 ? 1 : s < 12 ? 2 : 3;
    people(c, { ...still, face: 0, yaw: 0, loose: 0.2, look: 0 }, (b) => Math.abs(b.x) > 0.8 || b.w !== 2);
    B.put(listen(c, { face: 0, m: { hy: 0 } }));
    const d = [7.4, 5.4, 2.7, 1.35][j], y = MID + [0.4, 0.46, 0.68, 0.71][j];
    view(c, 0.02 + (j === 3 ? 0.5 : 0), y, d - (s % 4) * 0.05 * d, j === 3 ? 0.07 : 0, y, 0.2, 14, { ap: 0.6, punch: 0, hand: 1 + j, keep: 0.45 });
    if (s >= 4 && s < 12) stand("press", 2, 0, 0.42, s - 4, c.p, { z: 0.4 });
    if (s >= 12) L.put("1", 0.62, MID + 0.5, -0.9, 0.5);
  });

  const NOON = (c) => (c.env = ENV.noon);
  const RED_ = (c) => (c.env = ENV.red);
  const GOLD = (c) => (c.env = ENV.gold);
  const thin = (b) => b.r > 0.34 || b.white;
  const clearOf = (bx, w) => (b) => (b.r > 0.38 || b.id === 66) && !bx.some(([x0, x1], i) => b.w === w(i) && b.x > x0 - 0.45 && b.x < x1 + 0.45);

  const Stairs = (q = {}) => (c) => {
    q.env(c);
    c.wh = 66;
    const m = q.mir ? -1 : 1, bx = stairs(c, c.s0, { s: 1.62, gap: 0.3, up: q.up, col: q.col, hop: 0 });
    people(c, { y: q.y ?? 0, ...(q.st || {}) }, clearOf(bx, (i) => (q.up ? i : 4 - i)));
    const g = c.f;
    q.cam ? q.cam(c, g) : view(c, m * lerp(-7, -4, g), MID - 3.4, 34 - 1.5 * g, 0, MID + 0.35, 0, 17.2, { keep: 0.97, ap: 0.4 });
  };
  const TRIO = [{ id: 501, w: 2, x: -1.35, s: 1 }, { id: 502, w: 2, x: 0, s: 1.06 }, { id: 503, w: 2, x: 1.35, s: 1 }];
  const Trio = (q = {}) => (c) => {
    q.env(c);
    const st = { y: q.y ?? 1, hop: 0.75, wing: q.wing ?? 0, step: 0.34, squeak: 1, ...(q.st || {}) };
    for (const b of TRIO) put(q.white && b.id === 502 ? { ...b, white: 1 } : b, c.p, st);
    people(c, { wave: 0.4, y: 0 }, (b) => (b.w === 4 || b.w === (q.low ?? 0)) && b.r > 0.3 && Math.abs(b.x) < 12);
    const g = c.f, V = q.v || [lerp(-2.4, -1.2, g), MID + 0.2, 9.4, 0, MID + 0.5, 0, 17];
    view(c, ...(typeof V === "function" ? V(g, c) : V), { ap: 0.75, keep: 0.6, ...(q.o || {}) });
    if (q.after) q.after(c);
  };
  const Giant = (q = {}) => (c) => {
    q.env(c);
    const u = c.l % 16;
    let i = 0;
    while (i < 4 && u >= KS[i + 1]) i++;
    const v = u - KS[i], sz = [5.0, 6.4, 8.4, 7.4, 6.6][i] * (q.k ?? 1), pop = Math.exp(-v * 1.6), cols = q.cols || [BLACK, RED, WHITE, YEL, RED];
    say(WORDS[i], 0, MID - 2.6 - sz * 0.02, q.z ?? -3.2, sz, { col: cols[i], f: (k) => ({ s: 1 + 0.05 * pop, y: Math.abs(Math.sin(clamp((v - k * 0.16) / 2.2) * Math.PI)) * 0.5, ry: 0.5 * pop * (i & 1 ? 1 : -1) }) });
    people(c, { y: 1, wing: 0.7, ...(q.st || {}) }, (b) => (q.rows || [0, 2]).includes(b.w) && Math.abs(b.x) < 14 && (Math.round(b.x) & 1) === 0);
    const g = c.f;
    view(c, [3, -4, 0, 5, -2][i] + v * 0.12, MID - 1.6 + i * 0.35, 25, 0, MID + 0.2, -1, 21, { ap: 0.35, keep: 0.8, roll: [0.02, -0.03, 0, 0.03, -0.02][i], ...(q.o || {}) });
  };
  const Count = (q = {}) => (c) => {
    q.env(c);
    const u = c.l % 16;
    for (let i = 0; i < 5; i++) {
      const v = u - KS[i], x = (i - 2) * 2.35;
      if (v < -2.6) continue;
      const w = q.flat ? 2 : 4 - i, f = clamp((v + 2.6) / 2.6), land = (1 - f) ** 1.6;
      pluck(c.s0 + KS[i], w, 0.35, x);
      const b = dance({ id: 520 + i, w, x, s: 1.08, white: q.white === i }, c.p, { y: 2, hop: v < 0 ? 0 : 0.8 });
      B.put({ ...b, y: b.y + land * 5, x: b.x + land * 2.5, open: Math.max(b.open, v < 0 ? 1 : 1 - smooth(0, 1.2, v)), flap: v < 1 ? Math.sin(c.p * 4.4 + i) * 0.9 : b.flap, ep: Math.max(b.ep, Math.exp(-Math.max(0, v) * 0.4)), beak: Math.max(b.beak, Math.exp(-Math.max(0, v) * 0.8)) });
      if (v > -0.6 && !q.nodig) stand(String(i + 1), q.flat ? 1 : 3 - i < 0 ? 0 : 3 - i, x + (q.flat ? 0 : 3 - i < 0 ? 1.15 : 0), 1.2, v, c.p, { col: q.col ? q.col[i] : BLACK, z: 0.25 });
    }
    const g = c.f;
    q.cam ? q.cam(c, g) : view(c, lerp(-4.5, -1.5, g), MID - 2.4, 19, 0.2, MID + 0.35, 0, 18.5, { ap: 0.45, keep: 0.9 });
    if (q.after) q.after(c);
  };
  const Along = (q = {}) => (c) => {
    q.env(c);
    people(c, { wave: 0.9, y: 3, yaw: 0.6, face: 0.9, wing: 0.4, squeak: 1, ...(q.st || {}) }, (b) => b.w === 2 || b.w === 3 || b.w === 1 || (q.all && b.w !== 2));
    const g = c.f, m = q.mir ? -1 : 1;
    view(c, m * lerp(12.5, 9, g), MID + 0.75, 2.4, m * -9, MID + 0.55 + (q.ty || 0), -0.2, 24, { ap: 0.75, focus: 7, keep: 0.55, roll: m * 0.05, ...(q.o || {}) });
    if (q.after) q.after(c);
  };
  const Reeds = (q = {}) => (c) => {
    q.env(c);
    people(c, { wave: 0.25, y: 0, wing: 0.9, ...(q.st || {}) }, (b) => Math.abs(b.x) < 16 && (b.w + Math.round(b.x)) % 2 === 0);
    const g = c.f;
    view(c, lerp(-9, -6, g), 9.5, 44, 0, MID - 2.2, 0, 20, { ap: 0.55, focus: 47, keep: 0.62, ...(q.o || {}) });
    if (q.after) q.after(c);
  };
  const Top = (q = {}) => (c) => {
    q.env(c);
    W.fan = 1.7;
    c.nopole = 1;
    c.wh = 66;
    people(c, { spin: 1, y: 2, wing: 1, wave: 0.2, alt: 0, ...(q.st || {}) }, (b) => Math.abs(b.x) < 12 && (b.r > 0.45 || b.id === 66));
    const g = c.f;
    view(c, lerp(-1.5, 1.5, g), MID + 19, 1.2, 0, MID, 0, 31, { ap: 0.25, keep: 0.62, roll: lerp(-0.16, 0.08, g), ...(q.o || {}) });
  };
  const Rows = (q = {}) => (c) => {
    q.env(c);
    c.wh = 66;
    people(c, { y: q.y ?? 0, wing: 0, ...(q.st || {}) }, (b) => b.w > 0 && Math.abs(b.x) < 9 && (Math.round(b.x / 0.98 + 0.5) + b.w) % 2 === 0 || b.id === 66);
    const g = c.f;
    view(c, lerp(-3.4, -1.4, g) * (q.mir ? -1 : 1), MID - 0.8, 14.5, q.tx ?? 0, MID + 0.55, 0, 19, { ap: 0.55, keep: 0.6, ...(q.o || {}) });
    if (q.after) q.after(c);
  };
  const Stutter = (q = {}) => (c) => {
    q.env(c);
    const i = Math.floor(c.l + 0.001), v = c.l - i, fz = c.l < 14 ? c.s0 + 9.2 : c.p;
    const n = Math.min(i, 13), z = 15 * 0.86 ** n;
    const p = c.l < 14 ? c.s0 - 14 + (n % 2 ? 1.7 : 2.3) : c.p;
    people(c, { y: q.y ?? 2, wing: 1, hop: 1.4, hey: 1 }, (b) => Math.abs(b.x) < 11 && (b.w !== 2 || Math.abs(b.x) > 0.75), null, p);
    const b = dance({ ...lead, white: q.white ?? 0 }, p, { y: 2, wing: 1, hop: 1.6 });
    const fl2 = n % 2 ? 1 : -1;
    if (c.l >= 14) B.put(listen(c, { face: 0, m: { hy: 0, beak: 0, white: q.white } }));
    else B.put({ ...b, yaw: (n % 3 - 1) * 0.9, ep: 1, open: 1, flap: fl2 * 0.6, beak: 0.9, tail: 0.9, y: b.y + 0.12 });
    const word = q.word || "hold";
    if (c.l < 14) say(word[n % 4], 0, MID - 2.2, -2.6, 9, { col: [RED, WHITE, YEL, BLACK][n % 4], f: () => ({ x: (n % 4 - 1.5) * 4.6 }) });
    view(c, (n % 2 ? 1 : -1) * z * 0.12, MID + 0.5, z - v * 0.25, 0, MID + 0.62, 0, 22, { ap: 0.45, punch: 0, hand: 1.6, keep: 0.6, roll: (n % 2 ? 1 : -1) * 0.012 * n });
    if (c.l >= 14) view(c, 0.12, MID + 0.6, 2.2 - (c.l - 14) * 0.35, 0, MID + 0.66, 0.1, 22, { ap: 0.4, punch: 0 });
  };

  at(16, Stairs({ env: NOON, col: [BLACK, BLACK, BLACK, BLACK, RED] }));
  at(17, Trio({ env: NOON, white: 1 }));
  at(18, Giant({ env: NOON }));
  at(19, Count({ env: NOON }));
  at(20, Along({ env: NOON }));
  at(20.5, Reeds({ env: NOON }));
  at(21, Trio({ env: NOON, y: 3, v: (g) => [lerp(4.4, 3, g), MID + 1.5, 7.4, 0, MID + 0.45, 0, 19], wing: 0.8 }));
  at(22, Top({ env: NOON }));
  at(23, (c) => {
    NOON(c);
    const fall = smooth(4, 6.4, c.l), r = Math.PI * ease.io(clamp((c.l - 3.6) / 2.6));
    people(c, { y: 0, hop: c.l < 4 ? 1 : 0, hey: 0, look: 1 }, (b) => Math.abs(b.x) < 12 && (Math.round(b.x) + b.w) % 2 === 0, (b, s) => ({ pitch: b.pitch, open: Math.max(b.open, 0.5 * fall * (1 - smooth(6, 8, c.l))) }));
    for (const [s, , w] of D.lyric) {
      if (s < 368 || s >= 384) continue;
      const big = w === "wrong";
      if (c.p >= s) say(w, 0, MID + (big ? 0.9 : 3.0), 2.2, big ? 3.4 : 2.2, { col: big ? RED : BLACK, f: (i, x) => ({ rz: Math.PI, x: -2 * x, s: 1 + 0.2 * Math.exp(-(c.p - s) * 1.5) }) });
    }
    view(c, 3 * (1 - fall), MID + 0.4, 25 - c.l * 0.35, 0, MID + 0.3, 0, 21, { roll: r, ap: 0.35, keep: 0.75, punch: 0.5, hand: 1.5 });
  });
  at(24, Rows({ env: NOON }));
  at(25, Trio({ env: NOON, y: 2, v: (g) => [lerp(-1.6, 0.6, g), MID + 0.35, 7.2, 0, MID + 0.5, 0, 19], st: { step: 0.15 } }));
  at(26, Giant({ env: NOON, cols: [RED, WHITE, BLACK, WHITE, RED], rows: [1, 3], o: { roll: 0 } }));
  at(27, Count({ env: NOON, flat: 1, white: 4, col: [BLACK, BLACK, BLACK, BLACK, RED], cam: (c, g) => view(c, lerp(-7.5, -5.5, g), MID + 0.5, 13.5, 0.2, MID + 0.1, 0, 24, { ap: 0.6, keep: 0.85 }) }));
  at(28, Along({ env: NOON, mir: 1 }));
  at(28.5, Top({ env: NOON }));
  at(29, Trio({ env: NOON, y: 1, wing: 1, white: 1, v: (g) => [lerp(-3.4, -2.6, g), MID - 1.1, 7, 0, MID + 0.6, 0, 19] }));
  at(30, Stairs({ env: NOON, up: 1, col: [WHITE, WHITE, WHITE, WHITE, RED], y: 3, cam: (c, g) => view(c, lerp(6, 3.5, g), MID + 3.4, 34, 0, MID + 0.35, 0, 17.2, { keep: 0.97, ap: 0.4 }) }));
  at(31, Stutter({ env: NOON, white: 1 }));

  const SAND = (c) => {
    c.env = blend(ENV.noon, ENV.sand, smooth(0, 6, c.p - 512));
    W.sway = 0.62 * smooth(0, 10, c.p - 510);
    W.swayF = 1;
  };
  const hangers = (c, st, keep, amp = 1) => people(c, { y: 3, hop: 0.7, wave: 0.12, wing: 0.55, ...st }, keep, (b, s) => {
    const a = Math.sin((c.p / 16) * TAU * W.swayF + s.w * 0.42 + s.x * 0.05) * W.sway;
    return { roll: b.roll + 0.1 * Math.sin(c.p * 0.39 + s.x * 0.3), pitch: b.pitch - a * 0.34 * amp, open: Math.max(b.open, 0.35 * Math.abs(a)), flap: b.flap + a * 0.5 };
  });
  at(32, (c) => {
    SAND(c);
    hangers(c, {}, (b) => Math.abs(b.x) < 15 && (Math.round(b.x) + b.w) % 2 === 0);
    view(c, lerp(-13, -9, c.f), MID + 1.8, 20, 0.5, MID - 0.3, 0, 23, { ap: 0.5, keep: 0.6 });
  });
  at(33, (c) => {
    SAND(c);
    const i = chopIdx(c.p);
    hangers(c, { squeak: 1 }, (b) => Math.abs(b.x) < 9 && b.w > 0 && (Math.round(b.x) + b.w) % 2 === 0);
    if (i >= 0) {
      const k = c.p - D.words[i][0], n = i % 6;
      say("busy", 0, MID - 1.7, -3, 5.6, { col: [BLACK, RED, WHITE][n % 3], f: (h) => ({ x: (rnd(i * 5 + h, 4) - 0.5) * 1.3, y: (rnd(i * 5 + h, 5) - 0.5) * 1.6, rz: (rnd(i * 5 + h, 6) - 0.5) * 0.5 * Math.exp(-k) }) });
    }
    view(c, lerp(4, 2, c.f), MID - 0.5, 17, 0, MID + 0.1, 0, 25, { ap: 0.5, keep: 0.7, roll: i >= 0 ? (rnd(i, 8) - 0.5) * 0.12 : 0 });
  });
  at(34, (c) => {
    SAND(c);
    hangers(c, { wing: 1 }, (b) => Math.abs(b.x) < 14 && (Math.round(b.x) + b.w) % 2 === 0);
    view(c, lerp(10, 7.5, c.f), MID + 0.8, 3.6, -8, MID + 0.2, -0.2, 27, { ap: 0.75, focus: 8, keep: 0.55, roll: -0.06 });
  });
  at(35, Count({ env: SAND, flat: 1, col: [WHITE, WHITE, WHITE, WHITE, RED], cam: (c, g) => view(c, lerp(6, 4, g), MID + 1.4, 15, 0.2, MID + 0.1, 0, 23, { ap: 0.55, keep: 0.86 }) }));
  const TriWords = (row, camf) => (c) => {
    SAND(c);
    W.sway = 0.85;
    let k = 0;
    const u = c.l;
    while (k < 4 && u >= TRI[k + 1]) k++;
    const wd = WORDS.map((t) => L.width(t, 1.36)), tot = wd.reduce((a, b) => a + b, 0) + 1.4;
    let x = -tot / 2;
    const bx = [];
    WORDS.forEach((t, i) => {
      const v = u - TRI[i], cx = x + wd[i] / 2;
      bx.push([x, x + wd[i]]);
      if (v > -0.4) L.each(t, x, 1.36, (ch, lx, h) => {
        wire(row, lx, c.p, o);
        const a = Math.sin((c.p / 16) * TAU + row * 0.42 + lx * 0.05) * 0.85, q = Math.exp(-Math.max(0, v - h * 0.1) * 0.5) * Math.cos((v - h * 0.1) * 1.6), rx = -a * 0.7 + q * 1.0, hh = 0.76 * 1.36;
        L.put(ch, lx, o[0] - Math.cos(rx) * hh - 0.05, o[1] - Math.sin(rx) * hh, 1.36, { rx, col: i === 4 ? RED : WHITE });
      });
      x += wd[i] + 0.35;
    });
    hangers(c, {}, (b) => b.w !== row - 1 && b.w !== row - 2 + (row === 4 ? 9 : 0) && (Math.round(b.x) + b.w) % 2 === 0 && Math.abs(b.x) < 16);
    camf(c, c.f);
  };
  at(36, TriWords(4, (c, g) => view(c, lerp(-6, -4, g), MID + 1, 31, 0, MID + 0.3, 0, 16.6, { keep: 0.97, ap: 0.45 })));
  at(37, TriWords(2, (c, g) => view(c, lerp(-7, 1, g), MID - 0.6, 17, lerp(-3.4, 3.4, g), MID - 0.1, 0, 25, { keep: 0.6, ap: 0.6 })));
  at(38, TriWords(4, (c, g) => view(c, lerp(8, 6, g), MID - 3.4, 31, 0, MID + 0.3, 0, 17, { keep: 0.97, ap: 0.45, roll: 0.05 })));
  at(39, (c) => {
    c.env = blend(ENV.sand, ENV.night, smooth(6, 15, c.l));
    W.sway = 1.05 * (1 - smooth(5, 15, c.l));
    people(c, { y: 3, hop: 0.6 }, (b) => Math.abs(b.x) < 15 && (Math.round(b.x) + b.w) % 2 === 0, (b, s) => away(b, c.l - 0.6 - rnd(s.id, 41) * 5 - (s.x + 15) * 0.12, 1, 0.9));
    const t = [0, 2.667, 5.333];
    for (let i = 0; i < 3; i++) if (c.l >= t[i]) say("hold", (i - 1) * 6.6, MID - 0.4, -2, 2.5, { col: i === 2 ? RED : BLACK, f: (h) => ({ s: 1 + 0.25 * Math.exp(-(c.l - t[i]) * 1.6), x: Math.max(0, c.l - 8 - h * 0.15 + i * 0.5) ** 2 * 0.7, y: Math.max(0, c.l - 8 - h * 0.2) * 0.35, rz: -Math.max(0, c.l - 8 - h * 0.2) * 0.35 }) });
    view(c, lerp(-3, -1, c.f), MID - 0.2, 26, 0, MID + 0.6, 0, 23, { ap: 0.4, keep: 0.94 });
  });

  const NIGHT = (c) => {
    c.env = ENV.night;
    c.rain = 1;
    c.cars = 1;
    c.drops = 1;
  };
  const wet = (c, b = {}) => ({ ...listen(c, b), hp: 0.12 - 0.3 * clamp(level("phone", c.p) + level("sing", c.p)) + 0.08 * hit(D.hold, c.p, 0.3), sq: 0.94 });
  const hang = (c, a, b, w, cx, sz, col = WHITE, gap = 0.36, drop = null) => {
    const list = D.lyric.filter((q) => q[0] >= a && q[0] < b), wd = list.map((q) => L.width(q[2], sz)), tot = wd.reduce((x, y) => x + y, 0) + gap * sz * (list.length - 1);
    let x = cx - tot / 2, nth = 0;
    list.forEach((q, i) => {
      const v = c.p - q[0];
      if (v > 0) L.each(q[2], x, sz, (ch, lx, h) => {
        const u = Math.max(0, v - h * 0.12), rx = Math.exp(-u * 0.4) * Math.cos(u * 1.4);
        wire(w, lx, c.p, o);
        L.put(ch, lx, o[0] - 0.76 * sz - 0.05 + (drop ? drop(nth++) : 0), o[1] + 0.05, sz, { rx, col });
      });
      x += wd[i] + gap * sz;
    });
  };
  at(40, (c) => {
    NIGHT(c);
    view(c, lerp(-2.2, 1.0, c.f), MID - 0.06, 3.4, lerp(-1.6, 1.4, c.f), MID + 0.06, 0, 13, { ap: 1.0, punch: 0, keep: 0.6 });
  });
  at(41.25, (c) => {
    NIGHT(c);
    B.put(wet(c, { x: 0.4, face: -0.4 }));
    hang(c, 656, 688, 1, 0, 0.62);
    const k = ease.io((c.l - 14) / 28);
    view(c, lerp(-1.6, -0.4, c.f), MID + lerp(2.5, 1.5, k), lerp(15.5, 7, k), lerp(0, 0.2, k), MID + lerp(-0.1, 0.36, k), 0, 18, { ap: lerp(0.6, 0.9, k), punch: 0, keep: lerp(0.95, 0.6, k) });
  });
  at(44, (c) => {
    NIGHT(c);
    B.put(wet(c, { x: 0, face: 0.35 }));
    hang(c, 720, 740, 1, 0, 0.98);
    view(c, lerp(-3, 0, c.f), MID + 3, lerp(28, 23, c.f), 0, MID - 0.1, 0, 20, { ap: 0.42, punch: 0, keep: 0.92 });
  });
  at(46, (c) => {
    NIGHT(c);
    const g = c.f;
    B.put(wet(c, { x: 0, face: -0.7, m: {} }));
    view(c, lerp(-14, -9.5, g), MID + 1.2, 6, 0, MID + 0.4, 0, 9, { ap: 1.0, punch: 0, keep: 0.6 });
  });
  const sung = (b) => D.sing.filter((s) => s[4] === b).map((s) => [s[0] - b * BAR, Math.min(s[1], 8)]);
  const first = (b) => {
    const a = D.sing.filter((s) => s[4] === b || s[4] === b + 1).slice(0, 5);
    return a.map((s, i) => [s[0] - b * BAR, i === 4 ? 5 : a[i + 1][0] - s[0]]);
  };
  const Sing = (b0, w, camf, q = {}) => (c) => {
    q.env(c);
    const r = cursive(c, w, b0 * BAR, first(b0), q.cur);
    const wx = q.wx ?? 0, bw = q.bw ?? 1;
    if (q.back) people(c, { y: 0, wave: 0.15, ...(q.st || {}) }, q.back);
    const b = dance({ ...lead, w: bw, x: wx }, c.p, { sing: 1, y: 1, yaw: 0.35, face: q.face ?? 0.2, hop: q.hop ?? 0.35, hey: 0, loose: 0 });
    B.put({ ...b, ep: 0, hp: b.hp - 0.12 * c.sing });
    camf(c, r);
    if (q.after) q.after(c, r);
  };
  at(48, Sing(48, 3, (c, r) => view(c, lerp(-4, 1, c.f), MID + 0.3, 32, 0.1, MID + 0.9, 0, 20.4, { ap: 0.42, punch: 0.4, keep: 0.95 }), { env: NIGHT, wx: -4.5, bw: 2, cur: { lift: 0.25 } }));
  at(50, Sing(50, 3, (c, r) => {
    const x = lerp(r.x, 0, smooth(20, 26, c.l)), k = smooth(19, 28, c.l);
    view(c, x - 2.6 * (1 - k), MID + 1.1, lerp(9.5, 32, k), x, MID + 1.35, 0, lerp(21, 20.4, k), { ap: lerp(0.75, 0.42, k), punch: 0.4, keep: lerp(0.62, 0.95, k) });
  }, { env: NIGHT, wx: 3.9, bw: 2, cur: { lift: 0.25 }, after: (c) => {} }));

  const RUNX = (p) => {
    const u = clamp((p - 832) / 46);
    return 760 * (u * u * 0.55 + u * 0.45 * smooth(0, 1, u));
  };
  at(52, (c) => {
    c.env = blend(ENV.night, ENV.dawn, smooth(0, 34, c.l));
    c.rain = 1 - smooth(0, 10, c.l);
    c.cars = 1 - smooth(8, 30, c.l);
    const x = RUNX(c.p), v = 1;
    c.cx = x + 12;
    for (let i = 0; i < 12; i++) {
      const r = rnd(i, 71), b = i === 0, q = b ? 0 : 1, lag = noise(c.p * 0.06 + i * 3.3, 6) * 1.8;
      B.put({ x: x + 7 + q * ((r - 0.35) * 13) + lag * q, y: MID + 2.3 + q * (rnd(i, 72) * 4.4 - 3.0) + 0.3 * Math.sin(c.p * 0.5 + i), z: q * (rnd(i, 73) * 5 - 3.2) - 0.8, yaw: 1.45, pitch: 0.95, roll: 0.12 * Math.sin(c.p * 0.31 + i * 2), open: 1, flap: Math.sin(c.p * 4.4 + r * 6) * 0.95, white: b ? 1 : 0, ep: 0.5, tail: 0.35, s: 1.05 });
    }
    for (const [s, m] of D.run) {
      if (s > c.p + 9 || s < c.p - 5) continue;
      const nx = RUNX(s) + 8.5, w = clamp(Math.round((m - 76) / 4), 0, 4), u = c.p - s;
      pluck(s, w, 0.3, nx);
      wire(w, nx, c.p, o);
      const b = { id: Math.floor(s * 10), x: nx, y: o[0], z: o[1], yaw: -0.5, s: 1, pitch: 0, open: 0, flap: 0, sq: 1, roll: 0, ep: 0, beak: u > 0 ? 0.8 : 0 };
      B.put(u > 0 ? { ...b, ...away(b, u * 1.4, 1, 2) } : b);
    }
    view(c, x - 4, MID + 2.7, 7.5, x + 9.5, MID + 0.9, 0, 44, { ap: 0.28, punch: 0, hand: 2.5, keep: 0.55, focus: 13, roll: -0.05 });
    sunAt(0.42, -0.12);
  });
  at(54, (c) => {
    c.env = blend(ENV.dawn, ENV.red, 0.6);
    const t = D.run.map((r) => r[0]), i = find(t, c.p + 0.01), hi = i >= 0 ? D.run[i][1] : 80, odd = i & 1, u = i >= 0 ? c.p - t[i] : 9;
    for (const s of [-1, 1]) {
      const me = (s > 0) === !!odd, b = dance({ id: 540 + s, w: 2, x: s * 0.95, s: 1.05, white: s < 0 }, c.p, { still: 1, yaw: 0, hey: 0, loose: 0, face: -s * 0.75 });
      const k = me ? Math.exp(-u * 1.6) : 0;
      B.put({ ...b, beak: k, ep: s > 0 ? k : 0, y: b.y + 0.16 * k, sq: 1 + 0.1 * k, hp: -0.3 * k, tail: k * 0.6, open: 0.35 * k });
    }
    view(c, 0, MID + 0.2, lerp(9.5, 7.5, c.f), 0, MID + 0.5, 0, 17, { ap: 0.8, punch: 0, keep: 0.55 });
    sunAt(0.0, 0.012, 0.07);
  });
  at(55, (c) => {
    c.env = ENV.red;
    B.put(listen(c, { face: 0.5 }));
    const list = D.lyric.filter((w) => w[0] >= 880 && w[0] < 896), sz = 1.15, wd = list.map((w) => L.width(w[2], sz)), tot = wd.reduce((a, b) => a + b, 0) + 0.45 * (list.length - 1);
    let x = -tot / 2;
    list.forEach((w, i) => {
      if (c.p >= w[0]) stand(w[2], 0, x + wd[i] / 2, sz, c.p - w[0], c.p);
      x += wd[i] + 0.45;
    });
    view(c, 0, MID - 0.6, lerp(62, 56, c.f), 0, MID + 0.1, 0, 9.4, { ap: 0.35, punch: 0, keep: 0.72, hand: 0.5 });
    sunAt(0.0, 0.012, 0.052);
  });

  const Sun = (dx, dy, r) => (c) => sunAt(dx, dy, r);
  const redCam = (c, x, y, z, ty, fov, q = {}) => {
    view(c, x, y, z, q.tx ?? 0, ty, 0, fov, { ap: 0.4, ...q });
    sunAt(q.sx ?? 0, q.sy ?? 0, q.r ?? 0.05);
  };
  at(56, Stairs({ env: RED_, col: [BLACK, BLACK, BLACK, BLACK, BLACK], cam: (c, g) => redCam(c, lerp(-7, -3, g), MID - 4, 62, MID + 0.3, 9.4, { keep: 0.96, r: 0.058, sy: 0.01 }) }));
  at(57, Trio({ env: RED_, white: 1, y: 1, wing: 0.9, v: [-1.2, MID - 0.6, 9, 0, MID + 0.55, 0, 17], after: Sun(0.03, 0.03, 0.085) }));
  at(58, Giant({ env: RED_, cols: [BLACK, WHITE, BLACK, WHITE, BLACK], rows: [0, 2, 4], o: { ap: 0.3 } }));
  at(59, Count({ env: RED_, flat: 1, white: 2, nodig: 0, cam: (c, g) => redCam(c, lerp(-3, 3, g), MID - 2, 52, MID + 0.35, 9.6, { keep: 0.8, r: 0.066, sy: 0.008 }) }));
  at(60, Along({ env: RED_, after: Sun(-0.08, 0.05, 0.075) }));
  at(60.5, Reeds({ env: RED_, after: Sun(0.02, 0.05, 0.08) }));
  at(61, Trio({ env: RED_, y: 3, wing: 1, v: (g) => [lerp(3.2, 2.2, g), MID - 0.9, 7.6, 0, MID + 0.6, 0, 19], after: Sun(-0.06, 0.06, 0.1) }));
  at(62, (c) => {
    RED_(c);
    people(c, { y: 0, wing: 0.6 }, (b) => Math.abs(b.x) < 17);
    redCam(c, lerp(-10, -4, c.f), MID - 6, 54, MID + 3.4, 17, { keep: 0.6, r: 0.07, sy: -0.02 });
    flock({ free: 1, cen: [0, 72, -120], big: 1.15, size: 0.75 });
  });
  at(63, (c) => {
    RED_(c);
    const fz = Math.min(c.p, c.s0 + 6.4), k = ease.io(clamp((c.l - 5.2) / 9.5));
    c.freeze = fz;
    people(c, { y: 0, wing: 1, hop: 2, hey: 0 }, (b) => Math.abs(b.x) < 10 && (Math.round(b.x) + b.w) % 2 === 0, (b, s) => ({ y: b.y + 0.35 * rnd(s.id, 81) * smooth(4, 6, fz - c.s0), open: Math.max(b.open, smooth(4, 6, fz - c.s0) * (0.4 + 0.6 * rnd(s.id, 82))), flap: (rnd(s.id, 83) - 0.3) * 1.5, ep: 1 }), fz);
    const a = lerp(-0.9, 1.0, k), d = lerp(15, 11, k);
    view(c, Math.sin(a) * d, MID + 0.6 - 1.2 * Math.sin(k * Math.PI), Math.cos(a) * d, 0, MID + 0.3, 0, 30, { ap: 0.35, punch: 0, keep: 0.62, hand: 0.6 });
    over = { d: v3(0, 0.06, -1).normalize(), r: 0.12 };
  });
  const redSing = (b0, camf, q = {}) => Sing(b0, 3, camf, { env: RED_, wx: q.wx ?? -4.6, bw: 2, cur: { lift: 0.3, r: 0.085 }, back: (b) => (b.w < 2 || (b.w === 2 && Math.abs(b.x - (q.wx ?? -4.6)) > 1)) && Math.abs(b.x) < 16 && b.r > 0.42, st: { hop: 0.7 }, hop: 0.6, ...q });
  at(64, redSing(64, (c) => redCam(c, lerp(-4, 3, c.f), MID - 1.6, 58, MID + 1.0, 11.2, { keep: 0.95, r: 0.062, sy: 0.012 })));
  at(66, redSing(66, (c, r) => {
    const k = smooth(18, 26, c.l), x = lerp(r.x, 0, k);
    redCam(c, x - 2 * (1 - k), MID + 0.2, lerp(17, 56, k), MID + lerp(1.3, 1, k), lerp(17, 11.6, k), { tx: x, keep: lerp(0.6, 0.95, k), r: 0.07, ap: lerp(0.7, 0.4, k) });
  }, { wx: 4.4 }));
  at(68, (c) => {
    RED_(c);
    const bx = stairs(c, c.s0, { s: 1.62, gap: 0.3, up: 1, col: BLACK });
    people(c, { y: 3 }, clearOf(bx, (i) => i));
    redCam(c, lerp(6, 3, c.f), MID - 5, 60, MID + 1.6, 11.5, { keep: 0.96, r: 0.055, sy: 0.03 });
    flock({ free: 1, cen: [lerp(-25, 25, c.f), 62, -110], big: 0.9, size: 0.7 });
  });
  at(69, Trio({ env: RED_, y: 2, wing: 1, white: 1, v: (g) => [lerp(-0.5, 0.5, g), MID - 1.4, 6.6, 0, MID + 0.7, 0, 20], after: Sun(0, 0.02, 0.12) }));
  at(70, (c) => {
    RED_(c);
    people(c, { y: 0, wing: 1, wave: 0.3 }, (b) => Math.abs(b.x) < 18);
    c.reed = 1;
    view(c, lerp(-6, -4, c.f), 8.5, 60, 0, MID + 2, 0, 19, { ap: 0.45, focus: 63, keep: 0.6 });
    sunAt(0.02, 0.0, 0.085);
    flock({ free: 1, cen: [10, 74, -100], big: 1.2, size: 0.8 });
  });
  at(71, Stutter({ env: RED_, white: 1, word: "line" }));

  const sky = (c) => ((c.wh = 66), people(c, { y: 0, wing: 0.7, wave: 0.12 }, (b) => Math.abs(b.x) < 19 && (b.r > 0.3 || b.id === 66)));
  const Sky = (p0f, q = {}) => (c) => {
    GOLD(c);
    sky(c);
    const g = c.f, m = q.mir ? -1 : 1;
    view(c, m * lerp(-7, -3, g), 15.5, 46, 0, MID + 4.6, 0, 24, { ap: 0.1, focus: 48, keep: 0.94, ...(q.o || {}) });
    p0f(c);
  };
  const words72 = (b) => first(b).map((w) => w[0]);
  at(72, Sky((c) => wordFlock(c, 72 * BAR, { ahead: [0, 0.085, 140], s: 36, size: 1.0 }, WORDS, words72(72))), { len: 24 });
  at(73.5, (c) => {
    GOLD(c);
    const l = c.p - 73 * BAR;
    const b = dance({ ...lead }, c.p, { sing: 1, y: 1, hop: 0.8, wing: 0.6 });
    B.put({ ...b, ep: 0 });
    people(c, { y: 1, hop: 0.7 }, (q) => q.w !== 2 && Math.abs(q.x) < 11 && q.r > 0.42 || (q.w === 2 && Math.abs(q.x) > 1 && Math.abs(q.x) < 11));
    view(c, lerp(-4.4, -3.4, c.f), MID - 0.7, 8.6, 0.2, MID + 0.55, 0, 21, { ap: 0.65, keep: 0.58 });
  });
  at(74, Sing(74, 3, (c, r) => {
    const k = smooth(17, 25, c.l), x = lerp(r.x, 0, k);
    view(c, x - 3 * (1 - k), MID - 0.2, lerp(15, 33, k), x, MID + lerp(1.2, 1.9, k), 0, lerp(21, 19, k), { ap: lerp(0.6, 0.3, k), keep: lerp(0.6, 0.94, k) });
  }, { env: GOLD, wx: -5.8, bw: 2, hop: 0.8, cur: { lift: 0.3, r: 0.085 }, back: (b) => (b.w < 2 || (b.w === 2 && Math.abs(b.x + 5.8) > 1)) && Math.abs(b.x) < 17 && b.r > 0.5, st: { hop: 0.6 }, after: (c) => c.l > 16 && flock({ free: 1, cen: [0, 60, -90], big: 0.9, size: 0.8 }) }));
  at(76, Sky((c) => wordFlock(c, 76 * BAR, { ahead: [0, 0.085, 140], s: 36, size: 1.0 }), { mir: 1, o: {} }));
  at(77, Trio({ env: GOLD, y: 1, white: 1, wing: 1, v: (g) => [lerp(-3, -2, g), MID - 0.6, 7.8, 0, MID + 0.55, 0, 19] }));
  at(78, Giant({ env: GOLD, cols: [RED, BLACK, WHITE, BLACK, RED], rows: [0, 2, 4] }));
  at(79, Stutter({ env: GOLD, white: 1, word: "line" }));
  at(80, (c) => {
    GOLD(c);
    sky(c);
    view(c, lerp(-5, 4, c.f), 14, 50, 0, MID + 7.5, 0, 28, { ap: 0.1, focus: 52, keep: 0.72 });
    const r = 0.44 * Math.sin((c.l / 8) * Math.PI + 0.2) * smooth(0, 6, c.l);
    flock({ a: "bell", b: "bell", m: 1, free: 1 - ease.out((c.l + 3) / 5), ahead: [0, 0.08, 125], cen: [0, 70, -80], s: 40, roll: r, size: 0.95 });
  });
  at(82, (c) => {
    GOLD(c);
    sky(c);
    view(c, lerp(8, -2, c.f), 13, 50, 0, MID + 7.5, 0, 28, { ap: 0.1, focus: 52, keep: 0.8 });
    const b = beat(c.p), fp = Math.cos((c.p / 4) * Math.PI);
    flock({ a: "bell", b: "bird", m: ease.io(c.l / 4), ahead: [lerp(-0.06, 0.08, c.f), 0.125, 125], s: 37, flap: 0.6 * fp, size: 0.95, free: ease.in((c.l - 27) / 5) });
  });
  at(84, Stairs({ env: GOLD, col: [WHITE, WHITE, WHITE, WHITE, RED], y: 1, st: { wing: 0.6 } }));
  at(85, Along({ env: GOLD, st: { hey: 1, wing: 0.8 } }));
  at(85.5, Trio({ env: GOLD, y: 2, white: 1, wing: 1, v: (g) => [lerp(2, 1.2, g), MID + 0.3, 6.6, 0, MID + 0.55, 0, 20] }));
  at(86, Sky((c) => wordFlock(c, 86 * BAR, { ahead: [0, 0.085, 140], s: 36, size: 1.0 })));
  at(87, Sky((c) => {
    wordFlock(c, 87 * BAR, { ahead: [0, 0.085, 140], s: 44, size: 1.0 }, ["1", "2", "3", "4", "5"]);
  }, { mir: 1 }));

  const LEAVE = (c, rows, bx) => {
    for (const b of crowd) {
      if (b.r < 0.25 || (bx && Math.abs(b.x - (-5.4 + (4 - b.w) * 3.1)) < L.width(WORDS[4 - b.w], 1.3) / 2 + 0.45)) continue;
      if (b.w === 2 && Math.abs(b.x) < 0.8) continue;
      const t0 = rows(b) + rnd(b.id, 51) * 1.6 + (b.x + 19) * 0.05, u = c.p - t0, d = dance(b, Math.min(c.p, t0), { y: 0, wing: 0.4 });
      if (u > 26) continue;
      B.put(u > 0 ? { ...d, ...away(d, u, 1, 1) } : d);
    }
  };
  at(88, (c) => {
    GOLD(c);
    LEAVE(c, (b) => 88 * BAR + KS[4 - b.w] + (Math.floor(b.id / 5) % 2) * 16, 1);
    put({ ...lead }, c.p, { y: 0, hop: 0.6 }, () => ({ ep: 0 }));
    view(c, lerp(-10, -4, c.f), MID - 3, 33, 1.5, MID + 1.6, 0, 22, { ap: 0.16, keep: 0.7 });
    flock({ free: 1, cen: [45, 66, -100], big: 1.0, size: 0.85, amt: 0.35 + 0.65 * c.f });
    WORDS.forEach((t, i) => c.p - 1408 - KS[i] > -0.5 && c.l < 32 && stand(t, 4 - i, -5.4 + i * 3.1, 1.3, c.p - 1408 - KS[i], c.p, { col: i === 4 ? RED : WHITE, z: 0.3 }));
  });
  at(90, (c) => {
    c.env = blend(ENV.gold, ENV.end, smooth(4, 34, c.l));
    LEAVE(c, (b) => 88 * BAR + KS[4 - b.w] + (Math.floor(b.id / 5) % 2) * 16, 1);
    put({ ...lead }, c.p, { y: 0, hop: 0.45, yaw: 0.6 }, () => ({ ep: 0 }));
    const k = ease.io(c.f);
    view(c, lerp(-9, 0, k), MID + lerp(1.4, 0, k), lerp(13, 24, k), lerp(0.5, 0, k), MID + lerp(1.5, 0.6, k), 0, 24, { ap: lerp(0.2, 0.4, k), keep: 0.6 });
    flock({ free: 1, cen: [lerp(40, 150, c.f), lerp(66, 90, c.f), lerp(-100, -420, c.f)], big: 1, size: 0.85 });
  });
  at(92, (c) => {
    c.env = ENV.end;
    const s0 = 92 * BAR, px = (s) => (s - s0) * 0.62 - 2;
    let end = -1e9;
    for (const [s, , w] of D.lyric) {
      if (s < s0 || s >= 1520) continue;
      const sz = 0.92, x = Math.max(px(s), end + 0.3), u = c.p - s;
      end = x + L.width(w, sz);
      if (u > 0) L.each(w, x, sz, (ch, lx, i) => {
        const v = Math.max(0, u - i * 0.12), sw = Math.exp(-v * 0.32) * Math.cos(v * 1.5);
        wire(0, lx, c.p, o);
        L.put(ch, lx, o[0] - 0.74 * sz - 0.06, o[1] + 0.1, sz, { rx: sw * 1.1 });
      });
    }
    const i = Math.floor(c.p / 4), f = c.p / 4 - i, x = lerp(px(i * 4), px(i * 4 + 4), ease.io(clamp(f / 0.62))), air = Math.sin(Math.PI * clamp(f / 0.62)), cx = px(c.p) + 2.2;
    wire(2, x, c.p, o);
    B.put({ x, y: o[0] + 0.42 * air, z: o[1], yaw: 1.2, open: 0.45 * air, flap: 0.5 * Math.sin(f * 20) * air, sq: 1 - 0.14 * Math.exp(-Math.max(0, f - 0.62) * 14) * (f > 0.62), s: 1.12, white: 1, beak: clamp(level("phone", c.p) * 1.3), hp: -0.12 * level("phone", c.p) });
    view(c, cx, MID + 0.2, 57, cx, MID + 0.2, 0, 9.2, { keep: 0.52, ap: 0.25, punch: 0.25 });
  });
  at(95, (c) => {
    c.env = ENV.end;
    const v = level("phone", c.p);
    wire(2, 0, c.p, o);
    B.put({ x: 0, y: o[0], z: o[1], yaw: lerp(0.9, 0.12, ease.io((c.l - 13) / 5)), s: 1.12, white: 1, beak: clamp(v * 1.4), hp: -0.14 * v, hy: 0.6 * noise((c.p + c.idle / ST) * 0.07, 8) * (1 - smooth(1540, 1546, c.p) + (c.idle > 0 ? smooth(0.5, 2, c.idle) : 0)), sq: 1 - 0.03 * Math.sin(c.p * 0.5) });
    hang(c, 1520, 1540, 0, 0, 0.86, BLACK, 0.02, (i) => -6 * Math.max(0, c.idle - 0.25 - i * 0.09) ** 2);
    view(c, 0, MID + 0.1, lerp(52, 41, ease.io(c.f)), 0, MID + 0.1, 0, 9.4, { keep: 0.6, ap: 0.25, punch: 0, hand: 0.6 });
  });
  shot.forEach((s, i) => (s.end = shot[i + 1] ? shot[i + 1].s : END));
  const starts = shot.map((s) => s.s);

  const render = (p, idle = 0) => {
    p = clamp(p, 0, END - 0.001);
    const i = Math.max(0, find(starts, p + 0.0005)), q = shot[i], c = { p, idle, t: p * ST + idle, s0: q.s, l: p - q.s, f: (p - q.s) / (q.end - q.s), k: beat(p, p > 128 && p < 192 ? kicks : full), sing: level("sing", p), rain: 0, cars: 0, drops: 0, hide: -1, cx: 0, fade: 0, fan: 0 };
    if (c.k.i < 0) c.k = { u: 99, v: 0 };
    Object.assign(W, { fan: 0, sway: 0, swayF: 1, amp: 1, hum: 0.3, own: [], cx: 0, p });
    B.clear();
    L.clear();
    fl.mesh.visible = pen.mesh.visible = pen2.mesh.visible = pen3.mesh.visible = clefR.mesh.visible = false;
    extra.forEach((e) => (e.mesh.visible = false));
    U.uP.value = p;
    fl.u.uTm.value = p * ST + idle;
    over = null;
    q.fn(c);
    W.p = c.freeze ?? p;
    apply(c.env, F.fin);
    if (over) {
      U.uSun.value.copy(over.d);
      if (over.r) U.uDisk.value = over.r;
    }
    const mid = c.cx || cam.position.x * 0.5 + ct.x * 0.5;
    world.poles.position.x = Math.round(mid / SPAN) * SPAN;
    world.poles.visible = !c.nopole;
    world.wires5(mid, 0.045, 1, c.hide);
    world.rain.value = c.rain;
    world.cars.value = c.cars;
    world.drops(!!c.drops, ct.x, p, D.hold);
    B.done();
    L.done();
    F.fin.uSeed.value = Math.floor((p * ST + idle) * 24) % 997;
    F.fin.uFade.value = c.fade;
    F.fin.uFadeC.value.set(0.86, 0.83, 0.77);
    F.draw(scene, cam);
    return i;
  };
  return {
    render, F, shot,
    size(w, h, d = 1) {
      aspect = w / h;
      detail = d;
      F.size(w, h);
    },
    calm: (v) => (calm = v),
  };
}
