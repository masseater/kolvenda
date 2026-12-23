import { D, ST, bar, clamp, ease, lerp, rnd, hit, last, level, loud, line, voice, riffAt, swing, talk, TAU } from "./core.js";
import { T, F, fit, row, sing, str, half, width } from "./type.js";
import { G, INK, WH, Y, R, GR, SKY, DK, sg, ghost, icon, tape, stamp, win, cursor, button, wire, bg, star, checker, blinkAt, placeholder, PICT } from "./props.js";
import { girl as rawGirl } from "./girl.js";
import { demo, raw } from "./scenes1.js";

const vcol = (c, gl, p, o) => sing(c, gl, p, { vertical: true, ...o });

export function pre1(c, p, S) {
  const { W, H, P } = S, t0 = bar("pre1"), q = p - t0;
  if (q < 32) {
    S.fx.a = DK;
    const z = 1 + q * 0.004, s = (P ? 3.6 : 5.2) * z;
    sg(c, p, S, { pal: "night", x: P ? W * 0.5 : W * 0.5, y: H * 0.5 - 28 * s * 1.0, s, body: "head", look: [0.15, 0.1], brow: 0.9, halo: 0 });
    if (q > 16) {
      const u = q - 16, f = clamp((u - 3) / 9);
      const x = W / 2 + 47 * s, y = H * 0.5 + 24 * s + ease.in(f) * H * 0.75, w = 34 * s * ease.back(u / 3);
      c.save();
      c.translate(x, y);
      c.rotate(f * 0.8);
      placeholder(c, w, w * 0.8, INK, WH, 8);
      c.restore();
    }
    const l = line("pre1", 0), sz = P ? 116 : 122;
    vcol(c, half(l, 0), p, { size: sz, x: P ? W * 0.9 : W * 0.93, y: H * (P ? 0.24 : 0.5), fill: WH, anim: "drop", stroke: DK, lw: 24 });
    vcol(c, half(l, 1), p, { size: sz, x: P ? W * 0.1 : W * 0.07, y: H * (P ? 0.76 : 0.5), fill: Y, anim: "drop", stroke: DK, lw: 24 });
    return;
  }
  if (q < 64) {
    const u = q - 32;
    S.fx.a = "#c9c9c9";
    const cx = P ? W / 2 : W / 2, by = H * (P ? 0.8 : 1.02), a = Math.sin((u / 8) * TAU + Math.PI / 2) * 0.42;
    const L = P ? 860 : 780;
    c.fillStyle = INK;
    c.beginPath();
    const bw = P ? 330 : 380;
    c.moveTo(cx - bw, by + 60);
    c.lineTo(cx - bw * 0.34, by - L * 1.06);
    c.lineTo(cx + bw * 0.34, by - L * 1.06);
    c.lineTo(cx + bw, by + 60);
    c.closePath();
    c.fill();
    c.fillStyle = "#3a3a3a";
    for (let i = 0; i < 12; i++) c.fillRect(cx - 40 - (i % 3 ? 0 : 30), by - L * 0.95 + i * 56, 80 + (i % 3 ? 0 : 60), 6);
    T(c, "160", cx, by - 70, 96, { f: "lub", fill: WH });
    c.save();
    c.translate(cx, by - 170);
    c.rotate(a);
    c.fillStyle = "#e8e8e8";
    c.strokeStyle = INK;
    c.lineWidth = 7;
    c.fillRect(-9, -L * 0.9, 18, L * 0.9);
    c.strokeRect(-9, -L * 0.9, 18, L * 0.9);
    c.translate(0, -L * 0.52);
    c.rotate(-a * 0.5);
    sg(c, p, S, { s: P ? 1.35 : 1.3, body: "head", halo: WH, look: [a * 2, 0], brow: 0.6, swing: a * 2.4, squash: 0 });
    c.restore();
    const h = Math.exp(-(u % 4) * 0.9) * (u % 8 < 4 ? 1 : 0.7);
    const l = line("pre1", 1), sz = P ? 104 : 116;
    vcol(c, half(l, 0), p, { size: sz * (1 + h * 0.04), x: P ? W * 0.9 : W * 0.9, y: H * (P ? 0.28 : 0.5), anim: "drop", stroke: "#c9c9c9", lw: 20 });
    vcol(c, half(l, 1), p, { size: sz * (1 + h * 0.04), x: P ? W * 0.1 : W * 0.1, y: H * (P ? 0.5 : 0.5), anim: "drop", fill: R, stroke: "#c9c9c9", lw: 20 });
    S.fx.dx = Math.sign(Math.cos((u / 8) * TAU + Math.PI / 2)) * h * 0.004;
    return;
  }
  if (q < 96) {
    const u = q - 64;
    S.fx.world = 3;
    S.fx.a = R;
    S.fx.b = "#ff4d70";
    S.fx.q = [p * 0.02, 18, 0, 0];
    const pull = clamp((u - 16) / 3), fly = clamp((u - 19) / 5), s = (P ? 1.7 : 1.9) * (1 + u * 0.006);
    const o = { x: W / 2, y: H * (P ? 0.56 : 0.44), s, halo: WH, brow: -0.9, look: [0, 0] };
    if (u < 16) sg(c, p, S, { ...o, tape: 1, look: [Math.sin(u * 2) * 0.1, 0] });
    else sg(c, p, S, { ...o, tape: 0 });
    if (u >= 16) {
      c.save();
      c.translate(W / 2 + pull * 40 + fly * W * 0.6, H * (P ? 0.56 : 0.44) + 78 * s - fly * H * 0.5 + fly * fly * H * 0.6);
      c.rotate(fly * 5 - 0.07 - pull * 0.5);
      tape(c, "", 0, 0, 24 * s, { w: 72 * s });
      c.restore();
    }
    const l = line("pre1", 2), g0 = half(l, 0), g1 = half(l, 1);
    sing(c, g0, p, { size: P ? fit(str(g0), "kaku", W * 0.92, 170) : 190, x: W / 2, y: H * (P ? 0.14 : 0.14), anim: "slam", fill: WH, stroke: INK, lw: 26 });
    sing(c, g1, p, { size: P ? fit(str(g1), "kaku", W * 0.92, 170) : 190, x: W / 2, y: H * (P ? 0.88 : 0.87), anim: "slam", fill: Y, stroke: INK, lw: 26 });
    if (u > 24) S.fx.zoom = ((u - 24) / 8) * 0.2;
    return;
  }
  if (q < 99.2) {
    const u = q - 96;
    S.fx.a = WH;
    sg(c, p, S, { x: W / 2, y: H * 0.52, s: 2.6 + u * 0.35, brow: -0.6, look: [0, 0] });
    T(c, "じゃあ", W / 2, H * (P ? 0.12 : 0.85), P ? 260 : 300, { stroke: WH, lw: 34 });
    S.fx.zoom = 0.1 * u / 3;
    return;
  }
  S.fx.a = "#000000";
  S.fx.grain = 0.02;
  if (p > 612.6) {
    const u = p - 612.6;
    c.save();
    c.translate(W / 2, H * 0.46);
    const s = P ? 1.9 : 2.3;
    c.beginPath();
    const op = ease.expo(u / 1.4) * 58 * s;
    c.rect(-W / 2, 28 * s - op * 0.55, W, op * 1.1);
    c.clip();
    rawGirl(c, { pal: "night", s, body: "head", look: [0, 0], brow: -0.5, sticker: 1 });
    c.restore();
    T(c, "いいよね？", W / 2, H * (P ? 0.64 : 0.8), 64, { f: "raw", fill: WH });
  }
}

const MASK = [{ face: "x" }, { eye: "gt", mouth: "e", open: 0.8 }, { eye: "smile", mouth: "w", open: 0 }];

function kariHits(c, p, S, l, ch, cols, layout) {
  const { W, H, P } = S;
  const ns = [0, 3, 6].map((k) => l.n[0][0] + k + 1);
  ns.forEach((t, i) => {
    const u = p - t;
    if (u < -1) return;
    const e = ease.expo((u + 1) / 1.6);
    const [x, y, r] = layout[i];
    T(c, ch, W * x, H * y, (P ? 440 : 620) * (1 + 1.8 * (1 - e)), { f: i === 1 ? "lub" : "kaku", fill: cols[i][0], stroke: cols[i][1], lw: 26, rot: r + (1 - e) * 0.5 });
  });
}

export function choHook(c, p, S, v) {
  const { W, H, P } = S, l = line(v.s, 0), t0 = bar(v.s), q = p - t0, k = hit("kick", p);
  S.fx.world = v.w1 ?? 1;
  S.fx.a = v.a1 || G;
  S.fx.b = v.b1 || INK;
  S.fx.c = v.c1 || WH;
  if (v.q1) S.fx.q = v.q1(p);
  S.fx.scl = 1 + 0.035 * k;
  S.fx.flash = q < 1.4 ? 0.95 * (1 - q / 1.4) : 0;
  const lay = P ? [[0.24, 0.16, -0.14], [0.76, 0.24, 0.1], [0.3, 0.38, -0.06]] : [[0.17, 0.32, -0.14], [0.83, 0.34, 0.12], [0.5, 0.2, -0.03]];
  if (q < 16) {
    kariHits(c, p, S, l, v.ch || "仮", [[INK, WH], [WH, INK], [R, WH]], lay);
    sg(c, p, S, { x: W / 2, y: H * (P ? 0.66 : 0.6), s: (P ? 1.6 : 1.65) * (1 + 0.05 * Math.exp(-q)), halo: WH, pal: v.pal, look: [0, -0.2], ...(v.g1 || {}) });
    const g = half(l, 0).slice(6);
    sing(c, g, p, { size: P ? fit(str(g), "kaku", W * 0.8, 230) : 230, x: W / 2, y: H * (P ? 0.9 : 0.87), anim: "pop", fill: v.t1 || INK, stroke: v.ts || WH, lw: 30, f: v.f });
    return;
  }
  const u = q - 16;
  S.fx.world = 3;
  S.fx.a = v.a2 || R;
  S.fx.b = v.b2 || "#ff5c7c";
  S.fx.q = [p * 0.03, 14, 0.0, 0];
  T(c, "愛", W / 2, H * (P ? 0.3 : 0.41), (P ? 1050 : 1180) * (1 + 0.5 * (1 - ease.expo(u / 2))) * (1 + 0.03 * k), { fill: WH, a: 0.96, f: v.f });
  sg(c, p, S, { x: W / 2, y: H * (P ? 0.68 : 0.72), s: P ? 1.45 : 1.25, halo: INK, pal: v.pal, eye: "open", brow: 0.5, look: [0, 0], ...(v.g2 || {}) });
  const g = half(l, 1);
  sing(c, g, p, { size: P ? fit(str(g), "kaku", W * 0.94, 190) : 210, x: W / 2, y: H * (P ? 0.88 : 0.86), anim: "pop", fill: WH, stroke: INK, lw: 30, f: v.f, each: (gg, uu, i) => ({ dy: -18 * Math.abs(Math.sin((p / 4) * Math.PI + i * 0.5)) }) });
}

export function choBorrow(c, p, S, v) {
  const { W, H, P } = S, l = line(v.s, 1), t0 = bar(v.s, 2), q = p - t0, k = hit("kick", p);
  if (q < 16) {
    S.fx.a = v.a3 || "#f1f1f1";
    const ns = [0, 3, 6].map((x) => t0 + x);
    ns.forEach((t, i) => {
      const u = p - t;
      if (u < -0.5) return;
      const e = ease.expo((u + 0.5) / 2), x = P ? W / 2 + (i - 1) * 40 : W * (0.2 + i * 0.3), y = P ? H * (0.2 + i * 0.17) : H * 0.4;
      c.save();
      c.translate(x, y - (1 - e) * H);
      c.rotate([-0.1, 0.05, 0.12][i] + (1 - e) * 0.6);
      const w = P ? 700 : 500, h = P ? 330 : 620;
      c.fillStyle = "rgba(0,0,0,.2)";
      c.fillRect(-w / 2 + 14, -h / 2 + 16, w, h);
      c.fillStyle = [WH, Y, WH][i];
      c.fillRect(-w / 2, -h / 2, w, h);
      c.strokeStyle = INK;
      c.lineWidth = 8;
      c.strokeRect(-w / 2, -h / 2, w, h);
      if (P) T(c, "借", -w * 0.22, 0, 300, { f: "kaku" });
      else T(c, "借", 0, -h * 0.16, 430, { f: "kaku" });
      c.lineWidth = 4;
      for (let j = 0; j < 3; j++) {
        const yy = P ? -70 + j * 76 : h * 0.24 + j * 62, x0 = P ? 60 : -w * 0.42;
        c.beginPath();
        c.moveTo(x0, yy + 26);
        c.lineTo(w * 0.42, yy + 26);
        c.stroke();
        T(c, ["貸出　声", "返却　本番まで", "延滞　可"][j], x0 + 6, yy, 38, { f: "magic", align: "left", fill: j === 1 ? R : INK });
      }
      c.restore();
    });
    sg(c, p, S, { x: W / 2, y: H * (P ? 0.78 : 0.78), s: P ? 1.35 : 1.35, halo: WH, pal: v.pal, look: [0, -0.7], arms: [[-168, 226, -278, 210, -262, 40], [168, 226, 278, 210, 262, 40]] });
    const g = half(l, 0).slice(6);
    sing(c, g, p, { size: P ? 220 : 230, x: W / 2, y: H * (P ? 0.92 : 0.88), anim: "pop", fill: R, stroke: WH, lw: 32, f: v.f });
    return;
  }
  const u = q - 16, br = ease.expo((u - 4) / 1.5);
  S.fx.world = 0;
  S.fx.a = v.a4 || SKY;
  const s = P ? 1.8 : 1.85;
  const body = (dx, r, side) => {
    c.save();
    c.translate(W / 2 + dx, H);
    c.rotate(r);
    c.translate(-W / 2, -H);
    c.beginPath();
    const zz = [[0, -0.6], [0.05, -0.35], [-0.04, -0.12], [0.05, 0.1], [-0.03, 0.34], [0.02, 0.7]];
    zz.forEach(([a, b], i) => c[i ? "lineTo" : "moveTo"](W / 2 + a * 700, H / 2 + b * H));
    c.lineTo(side < 0 ? -W : W * 2, H * 1.6);
    c.lineTo(side < 0 ? -W : W * 2, -H);
    c.closePath();
    c.clip();
    sg(c, p, S, { x: W / 2, y: H * (P ? 0.5 : 0.5), s, halo: WH, pal: v.pal, brow: 0.8, tear: u > 6 ? ((u * 0.8) % 6) / 6 : 0, look: [0, 0.2] });
    c.restore();
  };
  const o = u > 4 ? br * 34 : 0;
  if (o) {
    body(-o, -o * 0.0011, -1);
    body(o, o * 0.0011, 1);
  } else sg(c, p, S, { x: W / 2, y: H * 0.5, s, halo: WH, pal: v.pal, brow: 0.8, look: [0, 0.2] });
  const fixn = [[-0.02, -0.18, 0.3], [0.03, 0.05, -0.25], [-0.01, 0.27, 0.2]];
  fixn.forEach(([a, b, r], i) => u > 8 + i * 1.6 && tape(c, i === 1 ? "仮どめ" : "", W / 2 + a * W, H / 2 + b * H, P ? 64 : 68, { rot: r, s: ease.back((u - 8 - i * 1.6) / 1.2), w: 250 }));
  const g = half(l, 1);
  sing(c, g, p, { size: P ? fit(str(g), "kaku", W * 0.94, 200) : 210, x: W / 2, y: H * (P ? 0.88 : 0.87), anim: "spin", fill: INK, stroke: WH, lw: 30, f: v.f });
  if (u > 4 && u < 5.5) S.fx.dx = 0.012 * Math.sin(u * 30) * (5.5 - u);
}

export function choErase(c, p, S, v) {
  const { W, H, P } = S, l = line(v.s, 2), t0 = bar(v.s, 4), q = p - t0, k = hit("kick", p), second = q >= 16;
  if (S.gone) {
    c.fillStyle = checker(c, 40);
    c.fillRect(0, 0, W, H);
  } else S.fx.a = v.a5 || G, (S.fx.world = v.w5 ?? 4), (S.fx.b = v.b5 || "#009a3e"), (S.fx.q = [9, 0.35, 0, 0]);
  sg(c, p, S, { x: W / 2 + (P ? 0 : -W * 0.2), y: H * (P ? 0.36 : 0.5), s: P ? 1.55 : 1.9, halo: WH, pal: v.pal, brow: second ? -0.7 : 0.1, look: S.look });
  const n = v.multi ? Math.min(7, 1 + Math.floor(q / 3)) : second ? 3 : 1;
  const bx = P ? W / 2 : W * 0.7, by = P ? H * 0.72 : H * 0.42;
  const ww = P ? 860 : 780, wh = P ? 470 : 430;
  for (let i = n - 1; i >= 1; i--) win(c, bx + (v.multi ? (rnd(i, 4) - 0.55) * W * 0.5 : i * 46), by + (v.multi ? (rnd(i, 9) - 0.5) * H * 0.55 : i * 42), ww * 0.9, wh * 0.8, "確認（仮）", { head: "#666", bar: 60, rot: v.multi ? (rnd(i, 2) - 0.5) * 0.3 : 0, draw: (x, w, h) => T(x, "本当に？", 0, 0, 90, { fill: "#999" }) });
  const e = ease.back(q / 2);
  const down = S.press || 0;
  const hb = { x: bx - ww * 0.23, y: by + 96, w: 320, h: 130 };
  win(c, bx, by, ww, wh, S.gone ? "消去しました" : "確認（仮）", {
    s: 0.5 + 0.5 * e, bar: 64,
    draw: (x) => {
      T(x, S.gone ? "歌声を消しました。" : "この歌声を消しますか？", 0, -74, 58, { f: "bold" });
      button(x, S.gone ? "消去済" : "消す", S.gone ? 0 : -ww * 0.23, 64, 320, 124, { down: S.gone ? 1 : Math.max(down, q % 16 > 14 ? 0.3 : 0), hover: S.over === "erase" ? 1 : 0, col: S.gone ? "#9a9a9a" : R });
      if (!S.gone) button(x, "やめる", ww * 0.23, 64, 320, 124, { col: WH, ink: INK });
    },
  });
  if (!S.gone) S.hot.push({ id: "erase", x: hb.x - 160, y: hb.y - 62, w: 320, h: 150 });
  if (!S.touched && !S.gone) {
    cursor(c, hb.x + 40 + Math.sin(q * 0.4) * 46, hb.y + 30 + Math.cos(q * 0.55) * 26 + (second ? -6 : 30), 1.5);
  }
  const g = half(l, second ? 1 : 0);
  sing(c, g, p, { size: P ? fit(str(g), "kaku", W * 0.92, 190) : 200, x: W / 2, y: H * (P ? 0.1 : 0.87), anim: "pop", fill: S.gone ? "#b9b9b9" : WH, stroke: S.gone ? WH : INK, lw: 30, f: v.f });
}

export function choSmile(c, p, S, v) {
  const { W, H, P } = S, l = line(v.s, 4), t0 = bar(v.s, 8), q = p - t0, k = hit("kick", p);
  if (q < 16) {
    const i = q < 3 ? 0 : q < 6 ? 1 : q < 8 ? 2 : Math.floor((q - 8) / 2) % 3;
    const j = Math.min(2, Math.floor(q / 3));
    S.fx.a = [WH, Y, G][j];
    S.fx.world = 3;
    S.fx.b = ["#e4e4e4", "#ffe54d", "#1fc763"][j];
    S.fx.q = [0.1 * j, 10, 0, 0];
    kariHits(c, p, S, l, "仮", [[INK, WH], [INK, WH], [INK, WH]], P ? [[0.2, 0.13, -0.1], [0.8, 0.13, 0.1], [0.5, 0.17, 0]] : [[0.13, 0.4, -0.1], [0.87, 0.4, 0.1], [0.5, 0.12, 0]]);
    const s = P ? 1.9 : 2.05;
    sg(c, p, S, { x: W / 2, y: H * (P ? 0.55 : 0.52), s, halo: WH, ...MASK[i], look: [0, 0] });
    const g = half(l, 0).slice(6);
    sing(c, g, p, { size: 230, x: W / 2, y: H * 0.88, anim: "pop", fill: INK, stroke: WH, lw: 32 });
    return;
  }
  const u = q - 16;
  S.fx.world = 4;
  S.fx.a = Y;
  S.fx.b = "#ffb800";
  S.fx.q = [7, 0.2, 0, 0];
  const s = P ? 1.75 : 1.8, sh = u > 9 ? Math.sin(u * 14) * 5 : 0;
  sg(c, p, S, { x: W / 2 + sh, y: H * (P ? 0.52 : 0.62), s, halo: WH, eye: "smile", sweat: 1, blushAmt: 2, look: [0, 0] });
  const g = half(l, 1), gg = g.slice(0, 3), g2 = g.slice(3);
  sing(c, gg, p, { size: P ? 330 : 400, x: P ? W / 2 : W * 0.5, y: H * (P ? 0.14 : 0.2), track: P ? 0 : 0.9, anim: "slam", fill: INK, stroke: WH, lw: 34, each: (a, b) => ({ r: u > 9 ? Math.sin(b * 7 + a.x) * 0.02 : 0 }) });
  sing(c, g2, p, { size: 200, x: W / 2, y: H * (P ? 0.88 : 0.87), anim: "pop", fill: WH, stroke: INK, lw: 30 });
}

export function choHunt(c, p, S, v) {
  const { W, H, P } = S, l = line(v.s, 5), t0 = bar(v.s, 10), q = p - t0, k = hit("kick", p);
  if (q < 16) {
    S.fx.world = 4;
    S.fx.a = "#7a0019";
    S.fx.b = "#a30022";
    S.fx.q = [6, 0.1, 0, 0];
    kariHits(c, p, S, l, "狩", [[WH, INK], [WH, INK], [WH, INK]], P ? [[0.22, 0.14, -0.1], [0.78, 0.2, 0.1], [0.5, 0.34, 0]] : [[0.16, 0.3, -0.1], [0.84, 0.3, 0.1], [0.5, 0.16, 0]]);
    const gx = W / 2 + Math.sin(p * 0.8) * (P ? 60 : 180), gy = H * (P ? 0.68 : 0.62), s = P ? 1.35 : 1.4;
    const horn = (sd) => {
      c.save();
      c.translate(gx + sd * 70 * s, gy - 150 * s);
      c.scale(sd * s, s);
      c.strokeStyle = INK;
      c.lineCap = c.lineJoin = "round";
      for (const [w, col] of [[34, INK], [18, "#c98a4b"]]) {
        c.lineWidth = w;
        c.strokeStyle = col;
        c.stroke(new Path2D("M0 0C10 -50 40 -70 60 -130M22 -52C50 -60 72 -56 92 -76M44 -94C30 -120 28 -130 26 -146"));
      }
      c.restore();
    };
    horn(-1);
    horn(1);
    sg(c, p, S, { x: gx, y: gy, s, halo: 0, eye: "wide", brow: 0.9, sweat: 1, look: [Math.sin(p), -0.2] });
    const lock = ease.io((q - 7) / 5), tx = lerp(W * (0.5 + 0.4 * Math.sin(p * 0.5)), gx, lock), ty = lerp(H * (0.4 + 0.25 * Math.cos(p * 0.7)), gy, lock);
    c.strokeStyle = lock > 0.9 ? Y : WH;
    c.lineWidth = 12;
    const r = lerp(330, 230, lock) * (1 + 0.1 * k);
    c.beginPath();
    c.arc(tx, ty, r, 0, TAU);
    c.arc(tx, ty, r * 0.42, 0, TAU);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      c.moveTo(tx + Math.cos(a) * r * 0.62, ty + Math.sin(a) * r * 0.62);
      c.lineTo(tx + Math.cos(a) * r * 1.3, ty + Math.sin(a) * r * 1.3);
    }
    c.stroke();
    const g = half(l, 0).slice(5);
    sing(c, g, p, { size: P ? 210 : 220, x: W / 2, y: H * 0.9, anim: "pop", fill: WH, stroke: INK, lw: 30 });
    return;
  }
  const u = q - 16;
  S.fx.world = 2;
  S.fx.a = v.night ? "#1b1f4a" : "#ff9db0";
  S.fx.b = WH;
  S.fx.c = Y;
  S.fx.q = [0, 0.1, p * 0.42, 0.25];
  const s = P ? 1.0 : 1.12, x = W * 0.5, y = H * (P ? 0.55 : 0.53) - Math.abs(Math.sin((p / 4) * Math.PI)) * 40;
  for (let i = 0; i < 9; i++) {
    const f = ((p * 0.07 + rnd(i, 7)) % 1), ax = W * 1.2 - f * W * 1.5, ay = H * (0.12 + 0.62 * rnd(i, 8)) + f * 60;
    c.save();
    c.translate(ax, ay);
    c.rotate(-0.06);
    c.fillStyle = INK;
    c.fillRect(0, -5, 210, 10);
    c.beginPath();
    c.moveTo(-34, 0);
    c.lineTo(8, -22);
    c.lineTo(8, 22);
    c.fill();
    c.fillStyle = R;
    c.fillRect(170, -20, 44, 40);
    c.restore();
  }
  if (v.stuck) {
    for (let i = 0; i < 5; i++) if (u > i * 2) {
      c.save();
      c.translate(x + [-70, 76, -40, 96, 20][i] * s, y + [-120, -80, 170, 210, -165][i] * s);
      c.rotate([2.6, 0.5, 2.9, 0.1, 1.5][i] + Math.sin(u * 5 + i) * 0.05);
      c.fillStyle = INK;
      c.fillRect(0, -7, 170, 14);
      c.fillStyle = R;
      c.fillRect(134, -22, 46, 44);
      c.restore();
    }
  }
  sg(c, p, S, { x, y, s, body: "chibi", walk: p / 4, halo: WH, eye: v.stuck ? "gt" : "open", brow: -0.5, armA: [1.2 + 0.5 * Math.sin(p * 0.8), 1.2 - 0.5 * Math.sin(p * 0.8)], look: [0.5, 0] });
  const g = half(l, 1);
  sing(c, g, p, { size: P ? fit(str(g), "kaku", W * 0.94, 190) : 190, x: W / 2, y: H * (P ? 0.16 : 0.15), anim: "drop", fill: INK, stroke: WH, lw: 30 });
}

export function choSwap(c, p, S, v) {
  const { W, H, P } = S, l = line(v.s, 6), t0 = bar(v.s, 12), q = p - t0, k = hit("kick", p), sec = q >= 16;
  const cols = [G, Y, R, SKY, WH, GR];
  const s = P ? 1.9 : 2.0, cx = W / 2, cy = H * (P ? 0.5 : 0.47);
  const cuts = [-1e4, cy - 22 * s, cy + 62 * s, cy + 1e4];
  const kinds = [{ eye: "open" }, { eye: "gt" }, { eye: "smile" }, { face: "x" }, { eye: "wide", brow: 0.9 }, { pal: "night" }];
  for (let i = 0; i < 3; i++) {
    const st = q * (0.5 + 0.0 * i) + i * 0.33, step = Math.floor(st), f = ease.expo((st - step) * 1.5), dir = (i + (sec ? 1 : 0)) % 2 ? 1 : -1;
    const y0 = Math.max(0, cuts[i]), y1 = Math.min(H, cuts[i + 1]);
    c.save();
    c.beginPath();
    c.rect(0, y0, W, y1 - y0);
    c.clip();
    for (const d of [0, 1]) {
      const id = step + 1 - d, x = cx + dir * W * (d ? -f : 1 - f), home = id % 4 === 3;
      c.fillStyle = cols[(id * 2 + i) % 6];
      c.fillRect(x - W / 2, y0, W + 2, y1 - y0);
      sg(c, p, S, { x, y: cy, s, halo: 0, ...(home ? {} : kinds[(id + i * 2) % 6]), look: [0, 0], seed: 0, squash: 0, tilt: 0, swing: 0, badge: home ? "仮" : ["本", "番", "誰", "代", "他", "別"][(id + i) % 6] });
    }
    c.restore();
    if (i) {
      c.fillStyle = INK;
      c.fillRect(0, y0 - 6, W, 12);
    }
  }
  const g = half(l, sec ? 1 : 0);
  sing(c, g, p, { size: P ? fit(str(g), "kaku", W * 0.94, 200) : 230, x: W / 2, y: H * (P ? 0.12 : 0.86), anim: "slam", fill: WH, stroke: INK, lw: 34 });
  S.fx.scl = 1 + 0.03 * k;
}

export function chorus(c, p, S, v) {
  const t0 = bar(v.s), q = p - t0;
  if (q < 32) choHook(c, p, S, v);
  else if (q < 64) choBorrow(c, p, S, v);
  else if (q < 96) choErase(c, p, S, v);
  else if (q < 128) demo(c, p, S, { start: t0 + 96, stop: t0 + 125, end: t0 + 128, ln: line(v.s, 3) });
  else if (q < 160) (v.five || choSmile)(c, p, S, v);
  else if (q < 192) choHunt(c, p, S, v);
  else if (q < 224) (v.seven || choSwap)(c, p, S, v);
  else demo(c, p, S, { start: t0 + 224, stop: v.cut ? t0 + 999 : t0 + 253, end: t0 + (v.cut ? 1005 : 256), ln: line(v.s, 7), many: 0.62 });
}
export const chorus1 = (c, p, S) => chorus(c, p, S, { s: "chorus1" });

export function choDream(c, p, S, v) {
  const { W, H, P } = S, l = line(v.s, 4), t0 = bar(v.s, 8), q = p - t0;
  if (q < 16) {
    S.fx.world = 8;
    S.fx.a = "#0a1030";
    S.fx.b = "#35206b";
    S.fx.c = "#6a2f86";
    S.fx.q = [1, 0, 0, 0];
    kariHits(c, p, S, l, "仮", [[Y, INK], [WH, INK], [Y, INK]], P ? [[0.2, 0.13, -0.1], [0.8, 0.13, 0.1], [0.5, 0.24, 0]] : [[0.13, 0.3, -0.1], [0.87, 0.36, 0.1], [0.5, 0.17, 0]]);
    const s = P ? 1.35 : 1.4, y = H * (P ? 0.6 : 0.58) + Math.sin(p * 0.4) * 14;
    sg(c, p, S, { x: W / 2, y, s, halo: WH, eye: q > 9 ? "open" : "smile", look: [0, -0.4] });
    const fy = y + 170 * s, fw = P ? W * 0.94 : 1150;
    c.fillStyle = "#fff";
    c.strokeStyle = INK;
    c.lineWidth = 9;
    c.beginPath();
    c.moveTo(W / 2 - fw / 2, H + 40);
    c.lineTo(W / 2 - fw / 2, fy + 60);
    c.quadraticCurveTo(W / 2 - fw / 2, fy, W / 2 - fw / 2 + 60, fy);
    for (let i = 0; i < 6; i++) c.quadraticCurveTo(W / 2 - fw / 2 + 60 + (fw - 120) * ((i + 0.5) / 6), fy - 22 - 8 * Math.sin(p + i), W / 2 - fw / 2 + 60 + ((fw - 120) * (i + 1)) / 6, fy);
    c.quadraticCurveTo(W / 2 + fw / 2, fy, W / 2 + fw / 2, fy + 60);
    c.lineTo(W / 2 + fw / 2, H + 40);
    c.fill();
    c.stroke();
    for (let i = 0; i < 14; i++) T(c, "仮", W / 2 - fw * 0.42 + (i % 7) * fw * 0.14, fy + 130 + ((i / 7) | 0) * 130 + (i % 2) * 40, 58, { f: "lub", fill: "#ffc2cf" });
    const g = half(l, 0).slice(6);
    sing(c, g, p, { size: 220, x: W / 2, y: H * 0.88, anim: "pop", fill: R, stroke: WH, lw: 32 });
    return;
  }
  const u = q - 16, sun = ease.io(u / 14);
  S.fx.a = "#ff8a3d";
  S.fx.world = 3;
  S.fx.b = "#ffa552";
  S.fx.q = [p * 0.01, 20, 0, 0];
  c.fillStyle = Y;
  c.beginPath();
  c.arc(W * 0.5, H * (1.1 - sun * 0.62), 330 + 20 * hit("kick", p), 0, TAU);
  c.fill();
  const s = P ? 1.75 : 1.8;
  sg(c, p, S, { x: W / 2, y: H * (P ? 0.56 : 0.56), s, halo: WH, eye: u < 9 ? "open" : "gt", brow: 0.6, blushAmt: 2, look: [0, -0.3] });
  if (u < 9) for (const d of [-1, 1]) {
    c.strokeStyle = INK;
    c.lineWidth = 7 * s * 0.7;
    c.beginPath();
    c.moveTo(W / 2 + d * 24 * s, H * 0.56 + 66 * s);
    c.quadraticCurveTo(W / 2 + d * 46 * s, H * 0.56 + 76 * s, W / 2 + d * 70 * s, H * 0.56 + 62 * s);
    c.stroke();
  }
  const g = half(l, 1);
  sing(c, g, p, { size: P ? fit(str(g), "kaku", W * 0.94, 200) : 210, x: W / 2, y: H * (P ? 0.88 : 0.86), anim: "rise", fill: INK, stroke: WH, lw: 30 });
}

export function choTiles(c, p, S, v) {
  const { W, H, P } = S, l = line(v.s, 6), t0 = bar(v.s, 12), q = p - t0, k = hit("kick", p), sec = q >= 16;
  const nx = P ? 3 : 5, ny = P ? 5 : 3, cw = W / nx, ch = H / ny, cols = [G, Y, R, SKY, WH, GR, INK];
  const s = P ? 1.9 : 2.0, cy = H * (P ? 0.5 : 0.47);
  const kinds = [{ eye: "open" }, { eye: "gt" }, { eye: "smile" }, { face: "x" }, { eye: "wide", brow: 0.9 }, { pal: "night" }, { pal: "line" }];
  const by = new Map();
  for (let i = 0; i < nx * ny; i++) {
    const st = Math.floor((q + rnd(i, 3) * 4) / 2), home = q > 26 || rnd(i, st) < 0.25;
    const id = home ? -1 : Math.floor(rnd(i * 3, st + 9) * 7);
    if (!by.has(id)) by.set(id, []);
    by.get(id).push(i);
  }
  for (const [id, cells] of by) {
    c.save();
    c.beginPath();
    for (const i of cells) c.rect((i % nx) * cw, ((i / nx) | 0) * ch, cw + 1, ch + 1);
    c.clip();
    bg(c, S, id < 0 ? "#ff7aa2" : cols[id]);
    sg(c, p, S, { x: W / 2, y: cy, s, halo: id === 4 ? INK : WH, ...(id < 0 ? { brow: -0.8 } : kinds[id]), look: [0, 0], seed: 0, squash: 0, tilt: 0, swing: 0, badge: id < 0 ? "仮" : "本番誰代他別人"[id] });
    c.restore();
  }
  c.fillStyle = INK;
  for (let i = 1; i < nx; i++) c.fillRect(i * cw - 4, 0, 8, H);
  for (let i = 1; i < ny; i++) c.fillRect(0, i * ch - 4, W, 8);
  const g = half(l, sec ? 1 : 0);
  sing(c, g, p, { size: P ? fit(str(g), "kaku", W * 0.94, 200) : 230, x: W / 2, y: H * (P ? 0.12 : 0.86), anim: "slam", fill: WH, stroke: INK, lw: 34 });
  S.fx.scl = 1 + 0.03 * k;
}

export const chorus2 = (c, p, S) =>
  chorus(c, p, S, { s: "chorus2", w1: 8, a1: "#14123c", b1: "#ff4f8b", c1: "#ff9a5c", q1: () => [1, 0, 0, 0], t1: WH, ts: INK, a2: "#5b2bd6", b2: "#6f43e6", a3: "#ffd6e2", a4: "#ff7aa2", a5: "#2a62ff", b5: "#1d4be0", five: choDream, seven: choTiles, stuck: true, night: true, multi: true, cut: true });
