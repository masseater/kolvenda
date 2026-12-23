import { D, ST, bar, clamp, ease, lerp, rnd, hit, last, level, loud, line, voice, riffAt, swing, talk, TAU } from "./core.js";
import { T, F, fit, row, sing, str, half, width } from "./type.js";
import { G, INK, WH, Y, R, GR, SKY, DK, sg, ghost, icon, tape, stamp, win, cursor, button, wire, bg, star, checker, blinkAt, placeholder } from "./props.js";
import { girl as rawGirl } from "./girl.js";
import { page, raw } from "./scenes1.js";

const SK = (S, x = {}) => Object.assign(S.fx, { world: 6, a: "#1e9bf0", b: "#a5e4ff", c: "#ffd9ea", ...x });
const cg = (c, p, S, o) => sg(c, p, S, { pal: "color", keep: true, halo: WH, ...o });
const mag = (c, g, p, S, o) => sing(c, g, p, { f: "magic", anim: "pop", fill: INK, stroke: WH, lw: 34, ...o, size: Math.min(o.size, fit(str(g), "magic", o.w || S.W * 0.93, 999)) });

function petals(c, p, S, n, cols, dir = 1) {
  const { W, H } = S;
  for (let i = 0; i < n; i++) {
    const v = 0.022 + 0.03 * rnd(i, 2), f = (p * v + rnd(i, 1)) % 1, x = W * ((rnd(i, 3) * 1.3 - 0.15 + 0.08 * Math.sin(p * 0.1 + i)) % 1.2), y = dir > 0 ? lerp(-80, H + 80, f) : lerp(H + 80, -80, f), s = 20 + 24 * rnd(i, 4);
    c.save();
    c.translate(x, y);
    c.rotate(p * 0.12 * (i % 2 ? 1 : -1) + i);
    c.scale(1, Math.cos(p * 0.25 + i * 2));
    c.fillStyle = cols[i % cols.length];
    c.fillRect(-s * 1.2, -s * 0.6, s * 2.4, s * 1.2);
    c.fillStyle = "rgba(0,0,0,.75)";
    if (i % 3 === 0) T(c, "仮", 0, 0, s * 0.95, { f: "magic" });
    c.restore();
  }
}
const kari3 = (c, p, S, l, ch, lay, cols) => {
  const { W, H, P } = S;
  [1, 4, 7].forEach((d, i) => {
    const u = p - l.n[0][0] - d + 1;
    if (u < 0) return;
    const e = ease.expo(u / 1.6), [x, y, r] = lay[i];
    T(c, ch, W * x, H * y, (P ? 400 : 540) * (1 + 1.6 * (1 - e)), { f: "magic", fill: cols[i], stroke: WH, lw: 40, rot: r + (1 - e) * 0.6 });
  });
};
const LAY = (P) => (P ? [[0.22, 0.13, -0.14], [0.78, 0.19, 0.1], [0.24, 0.34, -0.06]] : [[0.15, 0.32, -0.14], [0.85, 0.34, 0.12], [0.33, 0.17, -0.05]]);

export function chorus3(c, p, S) {
  const { W, H, P } = S, t0 = bar("chorus3"), q = p - t0, k = hit("kick", p), sec = q % 32 >= 16, n = Math.floor(q / 32), l = line("chorus3", n), g0 = half(l, 0), g1 = half(l, 1);
  S.fx.scl = 1 + 0.03 * k;
  if (n === 0) {
    SK(S);
    S.fx.flash = q < 2 ? 1 - q / 2 : 0;
    petals(c, p, S, 26, [Y, WH, "#ff9ec4", G], -1);
    if (!sec) {
      kari3(c, p, S, l, "仮", LAY(P), [R, G, "#1c6ff0"]);
      cg(c, p, S, { x: W / 2, y: H * (P ? 0.62 : 0.6), s: P ? 1.55 : 1.6, look: [0, -0.3], arms: [[-168, 226, -288, 200, -276, 10], [168, 226, 288, 200, 276, 10]] });
      mag(c, g0.slice(6), p, S, { size: 260, x: W / 2, y: H * 0.88 });
    } else {
      const u = q - 16;
      T(c, "愛", W / 2, H * (P ? 0.3 : 0.42), (P ? 1000 : 1150) * (1 + 0.6 * (1 - ease.expo(u / 2))) * (1 + 0.03 * k), { f: "magic", fill: R, stroke: WH, lw: 50 });
      cg(c, p, S, { x: W / 2, y: H * (P ? 0.66 : 0.68), s: P ? 1.5 : 1.35, eye: u > 9 ? "gt" : "open", look: [0, 0] });
      mag(c, g1, p, S, { size: 230, x: W / 2, y: H * (P ? 0.9 : 0.88) });
    }
    return;
  }
  if (n === 1) {
    const u = q - 32;
    SK(S, { a: "#ff7fb0", b: "#ffd9a8", c: "#fff3c4" });
    const w = P ? 860 : 1180, h = P ? 900 : 760, e = ease.back(u / 2);
    c.save();
    c.translate(W / 2, H * (P ? 0.42 : 0.44));
    c.rotate(-0.04 + 0.01 * Math.sin(p * 0.3));
    c.scale(0.4 + 0.6 * e, 0.4 + 0.6 * e);
    c.fillStyle = "rgba(0,0,0,.18)";
    c.fillRect(-w / 2 + 18, -h / 2 + 20, w, h);
    c.fillStyle = WH;
    c.strokeStyle = INK;
    c.lineWidth = 9;
    c.fillRect(-w / 2, -h / 2, w, h);
    c.strokeRect(-w / 2, -h / 2, w, h);
    c.fillStyle = Y;
    c.fillRect(-w / 2 + 5, -h / 2 + 5, w - 10, 120);
    T(c, "貸出票", 0, -h / 2 + 68, 84, { f: "lub" });
    const rows = [["貸出", "声"], ["返却", "本番まで"], ["持ち主", "監督"]];
    const ph = P ? 0 : 420;
    if (!P) {
      c.save();
      c.beginPath();
      c.rect(-w / 2 + 40, -h / 2 + 165, 380, 470);
      c.fillStyle = u > 16 ? "#8fe0ff" : "#ededed";
      c.fill();
      c.lineWidth = 6;
      c.stroke();
      c.clip();
      if (u < 16) {
        c.translate(-w / 2 + 230, -h / 2 + 400);
        placeholder(c, 380, 470, "#999", "#ededed", 5);
        icon(c, { x: 0, y: 40, s: 0.9, eyes: true, look: [0, 0], blink: 0 });
      } else cg(c, p, S, { x: -w / 2 + 230, y: -h / 2 + 440, s: 1.0 });
      c.restore();
    }
    rows.forEach(([a, b], i) => {
      const y = -h / 2 + 220 + i * 130, x0 = -w / 2 + 50 + ph;
      T(c, a, x0, y, 52, { f: "bold", align: "left", fill: "#777" });
      T(c, b, x0 + 260, y, 70, { f: "bold", align: "left" });
      c.fillStyle = "#bbb";
      c.fillRect(x0, y + 54, w - ph - 100, 5);
      if (i === 2 && u > 18) T(c, "あたし", x0 + 420, y - 4, 96 * ease.back((u - 18) / 2), { f: "magic", fill: R, align: "left", rot: -0.05 });
      if ((i === 1 && u > 8) || (i === 2 && u > 16)) {
        const f = ease.io((u - (i === 1 ? 8 : 16)) / 3);
        c.strokeStyle = R;
        c.lineWidth = 18;
        c.lineCap = "round";
        c.beginPath();
        c.moveTo(x0 + 240, y + 8);
        c.lineTo(x0 + 240 + (i === 1 ? 330 : 180) * f, y - 8);
        c.stroke();
      }
    });
    c.restore();
    if (P) cg(c, p, S, { x: W / 2, y: H * 0.68, s: 1.15 });
    if (!sec) {
      mag(c, g0, p, S, { size: P ? 170 : 190, x: W / 2, y: H * (P ? 0.92 : 0.9) });
    } else sing(c, g1, p, { f: "magic", size: Math.min(P ? 260 : 330, fit(str(g1), "magic", W * 0.9, 999)), x: W / 2, y: H * (P ? 0.86 : 0.76), anim: "slam", fill: R, stroke: WH, lw: 46, each: (a, b, i) => ({ r: [-0.05, 0.04, -0.02, 0.05, -0.04, 0.03, 0.02][i] }) });
    return;
  }
  if (n === 2) {
    const u = q - 64;
    SK(S, { a: "#00a5a5", b: "#7be8c8", c: "#fff6c9" });
    const nn = 1 + Math.floor(u / 2) + (S.press3 || 0) * 3;
    for (let i = Math.min(nn, 40) - 1; i >= 0; i--) {
      const born = i * 2, e = i < 16 ? ease.back((u - born) / 1.6) : 1;
      const nx = P ? 3 : 6, ny = P ? 6 : 4, id = (i * 7) % (nx * ny), x = (id % nx + 0.5 + (rnd(i, 3) - 0.5) * 0.7) * (W / nx), y = (((id / nx) | 0) + 0.55 + (rnd(i, 6) - 0.5) * 0.5) * (H / ny);
      if (e > 0.01) win(c, x, y, 420, 380, ["消せません", "確認", "まだいる", "エラー"][i % 4], { s: e * (P ? 0.92 : 1), bar: 52, rot: (rnd(i, 9) - 0.5) * 0.24, head: [R, INK, G, "#1c6ff0"][i % 4], draw: (z, w, h) => {
        z.fillStyle = [Y, "#ff9ec4", SKY, WH][i % 4];
        z.fillRect(-w / 2, -h / 2, w, h);
        cg(z, p, S, { y: 30, s: 0.7, halo: WH, seed: i, eye: ["open", "gt", "smile", "open"][(i * 5) % 4] });
      } });
    }
    const bx = W / 2, by = H * (P ? 0.44 : 0.47), dn = u % 4 < 1.4 ? 1 : 0;
    button(c, "消す", bx, by, 520, 210, { down: Math.max(S.press || 0, dn), hover: S.over === "again" ? 1 : 0, size: 124 });
    S.hot.push({ id: "again", x: bx - 270, y: by - 115, w: 540, h: 270 });
    if (!S.touched) cursor(c, bx + 120, by + 60 + dn * 26, 2, dn);
    mag(c, sec ? g1 : g0, p, S, { size: 270, x: W / 2, y: H * (P ? 0.88 : 0.86), fill: sec ? R : INK, lw: 44 });
    return;
  }
  if (n === 3) {
    const u = q - 96;
    bg(c, S, WH);
    S.fx.grain = 0;
    const g = page(c, S, p), all = l.g;
    wire(c, g.bx, g.by, g.bw, g.bh, {});
    const rv = ease.io(u / 28);
    c.save();
    c.beginPath();
    c.rect(g.bx - g.bw / 2 + 1, g.by - g.bh / 2 + 1, g.bw - 2, g.bh - 2);
    c.clip();
    const s = (g.bh / 560) * 1.02, gy = g.by + g.bh * 0.5 - 320 * s;
    icon(c, { x: g.bx, y: gy, s, eyes: true, look: [0, 0], blink: 0 });
    c.beginPath();
    const R1 = g.bw * 0.72 * rv;
    for (let i = 0; i <= 40; i++) {
      const a = (i / 40) * TAU, r = R1 * (1 + 0.08 * Math.sin(a * 7 + p) + 0.05 * Math.sin(a * 13));
      c[i ? "lineTo" : "moveTo"](g.bx + Math.cos(a) * r, g.by + Math.sin(a) * r);
    }
    c.clip();
    const gr = c.createLinearGradient(0, g.by - g.bh / 2, 0, g.by + g.bh / 2);
    gr.addColorStop(0, "#1e9bf0");
    gr.addColorStop(1, "#b9ecff");
    c.fillStyle = gr;
    c.fillRect(g.bx - g.bw / 2, g.by - g.bh / 2, g.bw, g.bh);
    cg(c, p, S, { x: g.bx, y: gy, s, look: [0, 0] });
    c.restore();
    const fw = P ? W - g.m * 2 : g.bw, fh = P ? 92 : 80, fy = g.ty + (P ? 10 : 0);
    c.fillStyle = "#fff";
    c.strokeStyle = "#767676";
    c.lineWidth = 3;
    c.fillRect(g.bx - fw / 2, fy - fh / 2, fw, fh);
    c.strokeRect(g.bx - fw / 2, fy - fh / 2, fw, fh);
    raw(c, "ララララララ　ラララララ".slice(0, 12), g.bx - fw / 2 + 24, fy, 44, { fill: "#a5a5a5" });
    const put = (gl, y, size, col) => {
      const sz = Math.min(size, fit(str(gl), "magic", W * 0.96, 999));
      sing(c, gl, p, { f: "magic", size: sz, x: W / 2, y, anim: "slam", fill: col, stroke: WH, lw: 44, each: (a, b, i) => ({ r: [-0.06, 0.05, -0.03, 0.06, -0.05, 0.03][i % 6], dy: [8, -12, 10, -6, 12, -8][i % 6] }) });
    };
    put(g0, H * (P ? 0.71 : 0.17), P ? 230 : 290, INK);
    put(g1, H * (P ? 0.85 : 0.82), P ? 300 : 340, R);
    return;
  }
  if (n === 4) {
    const u = q - 128;
    if (!sec) {
      SK(S, { a: "#ffc400", b: "#fff0a0", c: "#ffffff" });
      kari3(c, p, S, l, "仮", LAY(P), [INK, INK, INK]);
      const pe = clamp((u - 7) / 5), s = P ? 1.8 : 1.85, x = W / 2, y = H * (P ? 0.54 : 0.56);
      cg(c, p, S, { x, y, s, sticker: u < 7 ? 1 : 0, badge: u < 7 ? undefined : 0, look: [0.4, -0.5], arms: u > 5 ? [[168, 226, 286, 140, lerp(130, 268, ease.io(pe)), lerp(-30, -110, ease.io(pe))]] : [], fist: 1 });
      if (u >= 7) {
        const f = pe;
        tape(c, "仮", x + lerp(70 * s, W * 0.36, ease.io(f)), y + lerp(-70 * s, -H * 0.42, ease.io(f)), lerp(30 * s, 120, f), { rot: 0.2 + f * 1.4 });
      }
      mag(c, g0.slice(6), p, S, { size: 230, x: W / 2, y: H * 0.88, fill: R, lw: 44 });
      return;
    }
    const v = u - 16, f = ease.in(clamp((v - 7) / 7));
    SK(S, { a: "#1657d6", b: "#79c5ff", c: "#ffd9ea" });
    const s = P ? 1.8 : 1.85, x = W / 2, y = H * (P ? 0.5 : 0.52);
    cg(c, p, S, { x, y, s, sticker: 0, badge: 0, brow: 0.8, tear: v > 7 ? ((v - 7) * 0.12) % 1 : 0, look: [0, 0] });
    if (v < 15) {
      c.save();
      c.translate(x + f * W * 0.18, y + f * H * 1.1);
      c.rotate(f * 1.4);
      c.scale(s, s);
      c.fillStyle = "#f4f4f4";
      c.strokeStyle = INK;
      c.lineWidth = 7;
      const m = new Path2D("M-92 -40C-40 -62 40 -62 92 -40C104 40 66 100 0 118C-66 100-104 40-92 -40Z");
      c.fill(m);
      c.stroke(m);
      c.lineCap = "round";
      c.lineWidth = 8;
      c.beginPath();
      c.arc(-42, 22, 20, Math.PI + 0.3, TAU - 0.3);
      c.moveTo(61, 16);
      c.arc(42, 22, 20, -0.3, Math.PI + 0.3, true);
      c.moveTo(-26, 60);
      c.quadraticCurveTo(0, 84, 26, 60);
      c.stroke();
      c.restore();
    }
    mag(c, g1, p, S, { size: 220, x: W / 2, y: H * (P ? 0.87 : 0.87), lw: 44 });
    return;
  }
  if (n === 5) {
    const u = q - 160;
    if (!sec) {
      SK(S, { a: "#ff5a8a", b: "#ffd0dd", c: "#ffffff" });
      kari3(c, p, S, l, "仮", LAY(P), [WH, WH, WH].map(() => INK));
      const on = ease.back((u - 8) / 1.5), s = P ? 1.8 : 1.85, x = W / 2, y = H * (P ? 0.54 : 0.56);
      cg(c, p, S, { x, y, s, sticker: u > 8 ? 1 : 0, brow: -0.6, eye: u > 8 ? "gt" : "open", look: [0.3, -0.5], arms: u < 11 ? [[168, 226, 286, 130, 128, -40]] : [], fist: 1 });
      if (u > 8 && u < 12) star(c, x + 70 * s, y - 72 * s, 130 * (u - 8), 10, 0.6, u, null, WH, 14 * (1 - (u - 8) / 4));
      mag(c, g0.slice(6), p, S, { size: 260, x: W / 2, y: H * 0.88, fill: INK, lw: 44 });
      return;
    }
    const v = u - 16;
    S.fx.world = 2;
    S.fx.a = "#46b7ff";
    S.fx.b = WH;
    S.fx.c = Y;
    S.fx.q = [p * 0.5, 0.05, 0, 1];
    petals(c, p, S, 18, [Y, R, WH, G]);
    const m = P ? 5 : 9;
    for (let i = 0; i < m; i++) {
      const d = Math.abs(i - (m - 1) / 2), s = (P ? 0.62 : 0.72) * (1 - d * 0.09), j = Math.abs(Math.sin((p / 4 + d * 0.12) * Math.PI));
      if (v > d * 0.8 - 0.4) cg(c, p, S, { x: W / 2 + (i - (m - 1) / 2) * (P ? 215 : Math.min(225, (W * 0.94) / m)), y: H * (P ? 0.52 : 0.54) - j * 110 + d * 6, s, body: "chibi", jump: j, seed: i, armA: [2.3 * j + 0.4, 2.3 * j + 0.4], eye: (i + Math.floor(p / 4)) % 3 ? "open" : "gt" });
    }
    mag(c, g1, p, S, { size: 240, x: W / 2, y: H * (P ? 0.16 : 0.17), lw: 44, fill: R });
    return;
  }
  if (n === 6) {
    const u = q - 192;
    S.fx.world = 3;
    S.fx.a = R;
    S.fx.b = "#ff5c7c";
    S.fx.q = [p * 0.025, 18, 0, 0];
    const beats = Math.floor(u / 2);
    const nx = P ? 3 : 5, ny = P ? 6 : 4;
    for (let i = 0; i < Math.min(beats, 15) ; i++) {
      const id = (i * 7 + 3) % (nx * ny), cx = id % nx, cy = (id / nx) | 0, x = (cx + 0.5) * (W / nx), y = (cy + 0.5) * (H / ny);
      const mid = Math.abs(x - W / 2) < W * (P ? 0.2 : 0.16) && y > H * 0.25 && y < H * 0.7;
      if (mid) continue;
      const e = ease.expo((u - i * 2) / 1);
      stamp(c, "差替不可", x, y, (P ? 58 : 76) * (1 + 1.5 * (1 - e)), { box: 1, col: WH, rot: (rnd(i, 3) - 0.5) * 0.5, a: e });
    }
    cg(c, p, S, { x: W / 2, y: H * (P ? 0.48 : 0.4), s: P ? 1.7 : 1.6, brow: -0.9, look: [0, 0], fist: 1, arms: [[-168, 226, -240, 350, 60, 170], [168, 226, 240, 350, -60, 170]] });
    mag(c, sec ? g1 : g0, p, S, { size: 230, x: W / 2, y: H * (P ? 0.87 : 0.87), fill: INK, lw: 48 });
    if (u % 16 < 8 && last("snare", p).u < 0.8) S.fx.dy = 0.006;
    return;
  }
  const u = q - 224;
  if (u < 28) {
    bg(c, S, WH);
    S.fx.grain = 0.01;
    S.fx.scl = 1;
    const s = lerp(1.7, 2.0, u / 28) * (P ? 1 : 1.05), v = u - 20;
    if (u < 20) {
      c.save();
      c.globalAlpha = 1;
      cg(c, p, S, { x: W / 2, y: H * (P ? 0.54 : 0.55), s, halo: 0, brow: 0.2, eye: "open", look: [0, -0.1], squash: 0, mic: P ? undefined : [-96, 188, 0.28, 1.1], arms: P ? undefined : [[-168, 226, -226, 420, -132, 284]] });
      c.restore();
      mag(c, g0, p, S, { size: P ? 210 : 230, x: W / 2, y: H * (P ? 0.16 : 0.88), lw: 40, anim: "write" });
    } else {
      const sz = P ? 520 : 660;
      sing(c, g1, p, { f: "magic", size: P ? 330 : sz, x: W / 2, y: H * 0.52, anim: "slam", fill: INK, each: (a, b, i) => ({ r: [-0.05, 0.03, 0.06][i] }) });
    }
    return;
  }
  const v = u - 28;
  SK(S);
  S.fx.world = 3;
  S.fx.a = Y;
  S.fx.b = "#ffe75c";
  S.fx.q = [p * 0.05, 20, 0, 0];
  S.fx.flash = v < 1.5 ? 1 - v / 1.5 : 0;
  S.fx.zoom = 0.15 * Math.exp(-v);
  petals(c, p * 2, S, 40, [R, WH, G, SKY]);
  cg(c, p, S, { x: W / 2, y: H * (P ? 0.6 : 0.62), s: P ? 1.5 : 1.45, eye: "gt", mouth: "a", open: 1, arms: [[-168, 226, -300, 150, -300, -60], [168, 226, 300, 150, 300, -60]] });
  T(c, "本番だ", W / 2, H * (P ? 0.17 : 0.19), P ? 330 : 380, { f: "magic", fill: R, stroke: WH, lw: 54, rot: -0.03 });
}

const SHOTS = [];
let tileScenes = [];
export const setTiles = (a) => (tileScenes = a);
function shot(i, P) {
  const key = i + (P ? 100 : 0);
  if (SHOTS[key]) return SHOTS[key];
  const [t, fn] = tileScenes[i], k = document.createElement("canvas"), W = P ? 1080 : 1600, H = P ? 1500 : 900, z = P ? 0.32 : 0.3;
  k.width = W * z;
  k.height = H * z;
  const x = k.getContext("2d"), Q = { W, H, P, look: [0, 0], hot: [], touched: 1, fx: { a: WH, b: WH, c: WH, q: [0, 0, 0, 0] } };
  fn(x, t, Q);
  x.setTransform(z, 0, 0, z, 0, 0);
  x.clearRect(0, 0, W, H);
  x.fillStyle = Q.fx.world === 8 ? "#35206b" : Q.fx.a;
  x.fillRect(0, 0, W, H);
  x.save();
  fn(x, t, Q);
  x.restore();
  return (SHOTS[key] = k);
}
export const warm = (i, P) => i < tileScenes.length && shot(i, P);

export function riff3(c, p, S) {
  const { W, H, P } = S, q = p - bar("riff3"), k = hit("kick", p);
  S.fx.scl = 1 + 0.03 * k;
  S.fx.world = 6;
  S.fx.a = "#1e9bf0";
  S.fx.b = "#a5e4ff";
  S.fx.c = "#ffd9ea";
  S.fx.flash = q < 1.4 ? 0.9 * (1 - q / 1.4) : 0;
  const a = riffAt(p), m = { mouth: a ? (a.n[3] === "か" ? "a" : "i") : "x", open: a ? clamp(1.1 - a.u / 2.4) : 0 };
  if (q < 32) {
    const b = Math.floor(q / 16), n0 = bar("riff3") + b * 16;
    petals(c, p, S, 22, [Y, WH, "#ff9ec4", G]);
    const ns = D.riff.filter((n) => n[0] >= n0 && n[0] < n0 + 16);
    ns.forEach((n, i) => {
      const u = p - n[0];
      if (u < 0) return;
      const x = W * lerp(0.08, 0.92, i / (ns.length - 1)), y = H * lerp(P ? 0.42 : 0.62, 0.16, (n[2] - 67) / 14), sz = (P ? 260 : 340) * (1 + 1.6 * (1 - ease.expo(u / 1.5)));
      T(c, "本番歌さん本番"[(i + b * 5) % 7], x, y, sz, { f: "magic", fill: [R, INK, "#1c6ff0", "#00963d"][(i + b) % 4], stroke: WH, lw: 34, rot: (rnd(i, b) - 0.5) * 0.4 });
    });
    cg(c, p, S, { x: W / 2, y: H * (P ? 0.72 : 0.68), s: P ? 1.65 : 1.7, ...m, eye: q % 16 > 8 ? "gt" : "open" });
    return;
  }
  const u = q - 32, nx = P ? 3 : 5, tw = P ? 420 : 520, th = P ? 420 / 0.72 : 520 * 0.5625, gap = 26;
  const vis = nx + 2, rows = Math.ceil(H / (th + gap)) + 2, sx = p * 9, sy = p * 5;
  const zoom = u < 32 ? lerp(1.7, 1, ease.io(u / 14)) : 1;
  bg(c, S, WH);
  c.save();
  c.translate(W / 2, H / 2);
  c.rotate(-0.07);
  c.scale(zoom, zoom);
  const i0 = Math.floor((sx - W * 0.72) / (tw + gap)), j0 = Math.floor((sy - H * 0.85) / (th + gap));
  for (let j = j0; j < j0 + (H * 1.75) / (th + gap) + 1; j++) for (let i = i0; i < i0 + (W * 1.5) / (tw + gap) + 1; i++) {
    const x = i * (tw + gap) - sx + tw / 2, y = j * (th + gap) - sy + th / 2, id = (((i * 5 + j * 3) % tileScenes.length) + tileScenes.length) % tileScenes.length;
    if (Math.abs(x) * zoom > W * 0.72 || Math.abs(y) * zoom > H * 0.8) continue;
    const f = clamp((u - 2 - 14 * rnd(i, j)) / 2), sc = Math.cos(f * Math.PI);
    c.save();
    c.translate(x, y);
    c.scale(Math.max(0.03, Math.abs(sc)), 1);
    if (sc > 0) placeholder(c, tw, th, "#8f8f8f", "#ededed", 4);
    else {
      c.drawImage(shot(id, P), -tw / 2, -th / 2, tw, th);
      c.strokeStyle = INK;
      c.lineWidth = 7;
      c.strokeRect(-tw / 2, -th / 2, tw, th);
    }
    c.restore();
  }
  c.restore();
  if (u >= 14) {
    const e = ease.back((u - 14) / 3), v = u - 32, sg_ = v >= 0;
    petals(c, p, S, v > 0 ? 30 : 0, [R, Y, G, SKY]);
    cg(c, p, S, { x: W / 2, y: H * (P ? 0.6 : 0.62) + (1 - e) * 900, s: P ? 1.65 : 1.7, ...(sg_ ? {} : m), eye: v > 0 && v % 32 > 22 ? "gt" : "open", arms: [[-168, 226, -290, 190 + 30 * k, -285, 0 - 40 * k], [168, 226, 290, 190 + 30 * k, 285, 0 - 40 * k]] });
    if (sg_) {
      const l = line("riff3", v < 32 ? 0 : 1);
      mag(c, half(l, 0), p, S, { size: P ? 250 : 270, x: W / 2, y: H * (P ? 0.17 : 0.17), fill: R, lw: 50, anim: "slam" });
    }
  }
}

export function end(c, p, S) {
  const { W, H, P } = S, q = p - bar("end"), k = talk(p);
  const g = page(c, S, p, { strike: clamp((q - 26) / 4), short: 150 }), s = g.bh / 560;
  S.fx.grain = 0;
  S.fx.flash = q < 3 ? 1 - q / 3 : 0;
  const lf = g.fs;
  c.fillStyle = "#fff";
  c.fillRect(g.m, g.m + 104, W - g.m * 2, 80);
  const lk = [["歌詞", "あたし"], ["歌", "仮歌さん"], ["映像", "いま描いた"]];
  let x = g.m;
  lk.forEach(([a, b], i) => {
    raw(c, a, x, g.m + 142, lf, { fill: "#0000ee" });
    x += lf * a.length + 14;
    const e = clamp((q - 2 - i * 2) / 1);
    T(c, b, x, g.m + 140, lf * 1.3, { f: "magic", fill: R, align: "left", a: e, rot: -0.02 });
    x += lf * 1.3 * b.length + 44;
  });
  c.save();
  c.beginPath();
  c.rect(g.bx - g.bw / 2, g.by - g.bh / 2, g.bw, g.bh);
  c.clip();
  const gr = c.createLinearGradient(0, g.by - g.bh / 2, 0, g.by + g.bh / 2);
  gr.addColorStop(0, "#1e9bf0");
  gr.addColorStop(1, "#d3f3ff");
  c.fillStyle = gr;
  c.fillRect(g.bx - g.bw / 2, g.by - g.bh / 2, g.bw, g.bh);
  c.fillStyle = "rgba(255,255,255,.9)";
  for (let i = 0; i < 4; i++) {
    const cx = g.bx + ((((rnd(i, 1) * 1.4 - 0.7) * g.bw + p * 1.4 + g.bw * 0.7) % (g.bw * 1.4)) - g.bw * 0.7), cy = g.by - g.bh * 0.32 + i * 0.12 * g.bh;
    c.beginPath();
    c.ellipse(cx, cy, 110 * s, 26 * s, 0, 0, TAU);
    c.ellipse(cx - 30 * s, cy - 24 * s, 44 * s, 36 * s, 0, 0, TAU);
    c.ellipse(cx + 34 * s, cy - 18 * s, 38 * s, 28 * s, 0, 0, TAU);
    c.fill();
  }
  const happy = p > 2160;
  sg(c, p, S, { pal: "color", keep: true, halo: WH, x: g.bx, y: g.by + g.bh * 0.5 - 325 * s, s: s * 1.05, mouth: happy ? "w" : "x", open: 0, eye: happy ? "smile" : q < 4 ? "gt" : "open", squash: 0, look: k ? [0.7, -0.1] : S.look, sticker: 1 });
  c.restore();
  c.strokeStyle = INK;
  c.lineWidth = 3;
  c.strokeRect(g.bx - g.bw / 2, g.by - g.bh / 2, g.bw, g.bh);
  if (k) raw(c, `監督「${k[3]}」`, W / 2, g.ty, g.fs * 1.15, { align: "center" });
  else if (q > 52) {
    const n = S.erased || 0, t = n ? `${n}回消されたけど、まだ歌ってる。` : "消さないでくれて、ありがとう。";
    T(c, t, W / 2, g.ty, Math.min(g.fs * 1.7, fit(t, "magic", W * 0.92, 99)), { f: "magic", fill: R });
  }
  S.btn = { y: g.ty + (P ? 130 : 82) };
}
