import { D, ST, bar, clamp, ease, lerp, rnd, hit, last, level, loud, line, voice, riffAt, swing, talk, TAU } from "./core.js";
import { T, F, fit, row, sing, str, half, width } from "./type.js";
import { G, INK, WH, Y, R, GR, SKY, DK, sg, ghost, icon, tape, stamp, win, cursor, button, wire, bg, star, checker, blinkAt, placeholder, PICT } from "./props.js";
import { girl as rawGirl } from "./girl.js";
import { page, raw } from "./scenes1.js";

const rmouth = (p) => {
  const a = riffAt(p);
  return { mouth: a ? (a.n[3] === "か" ? "a" : "i") : "x", open: a ? clamp(1.1 - a.u / 2.4) : 0 };
};
const POST = [
  ["本番の歌手", "募集"], ["急募", "歌える人"], ["仮歌の方は", "ご遠慮ください"], ["声の差し替え", "承ります"], ["オーディション", "二次まで"], ["経験者", "優遇"], ["歌手", "未定"],
];
function poster(c, i, x, y, w, h, p, flip) {
  c.save();
  c.translate(x, y);
  c.rotate((rnd(i, 21) - 0.5) * 0.08);
  const f = clamp(flip * 2 - 1, -1, 1);
  c.scale(Math.max(0.02, Math.abs(f)), 1);
  const cols = [[WH, INK], [Y, INK], [R, WH], [SKY, INK], [G, WH], [WH, R], ["#2b2b2b", WH]], [b, k] = f < 0 ? cols[i % 7] : [GR, INK];
  c.fillStyle = b;
  c.fillRect(-w / 2, -h / 2, w, h);
  if (f < 0) {
    c.save();
    const [a, d] = POST[i % 7];
    icon(c, { x: 0, y: -h * 0.02, s: w / 620, fill: k, eyes: false });
    T(c, a, 0, -h * 0.38, fit(a, "kaku", w * 0.88, 74), { fill: k });
    T(c, d, 0, h * 0.4, fit(d, "kaku", w * 0.88, 92), { fill: b, stroke: k, lw: 14 });
    c.restore();
  } else {
    placeholder(c, w, h, INK, WH, 6);
    raw(c, "仮", 0, 0, h * 0.4, { align: "center" });
  }
  c.fillStyle = "rgba(255,230,120,.85)";
  for (const s of [-1, 1]) c.fillRect(s * w * 0.42 - 26, -h / 2 - 14, 52, 30);
  c.restore();
}
export function riff2(c, p, S) {
  const { W, H, P } = S, q = p - bar("riff2"), k = hit("kick", p);
  if (q < 64) {
    S.fx.world = 7;
    S.fx.a = ["#ff2d55", "#00b84a", "#ffd900", "#4cc3ff"][Math.floor(q / 16)];
    S.fx.b = WH;
    S.fx.c = INK;
    S.fx.q = [-p * 0.55, 0.3, P ? 0.6 : 1.6, Math.sin(p * 0.05) * 0.4];
    S.fx.scl = 1 + 0.05 * k;
    S.fx.flash = q < 1.2 ? 0.9 * (1 - q / 1.2) : 0;
    const t0 = bar("riff2");
    const ns = D.riff.filter((n) => n[0] > p - 10 && n[0] <= p && n[0] >= t0);
    ns.forEach((n) => {
      const u = p - n[0], i = Math.round(n[0]), a = rnd(i, 4) * TAU, z = 0.16 + (u / 6) ** 2, r = z * 620;
      if (z > 5) return;
      T(c, "仮借狩雁刈カリ"[i % 7], W / 2 + Math.cos(a) * r * (P ? 0.8 : 1.4), H / 2 + Math.sin(a) * r * (P ? 1.3 : 0.8), 420 * z, { f: i % 3 ? "kaku" : "lub", fill: i % 2 ? WH : INK, stroke: i % 2 ? INK : WH, lw: 30 * z, rot: u * 0.12 * (i % 2 ? 1 : -1) });
    });
    const s = (P ? 1.1 : 1.15) * (1 + 0.12 * Math.sin(p * 0.1));
    sg(c, p, S, { x: W / 2 + Math.sin(p * 0.13) * 90, y: H * 0.46 + Math.cos(p * 0.17) * 50, s, body: "chibi", rot: Math.sin(p * 0.09) * 0.9 + q * 0.05, walk: p / 5, jump: 1, halo: WH, armA: [2.3 + 0.3 * Math.sin(p), 2.3 - 0.3 * Math.sin(p)], eye: q % 32 > 16 ? "gt" : "wide", ...rmouth(p), swing: Math.sin(p * 0.4) });
    if (q > 58) S.fx.zoom = ((q - 58) / 6) * 0.4;
    return;
  }
  const u = q - 64;
  bg(c, S, "#1a1a1e");
  c.fillStyle = "#25252b";
  for (let i = 0; i < 22; i++) for (let j = 0; j < 12; j++) c.fillRect(((i * 170 + (j % 2) * 85 - p * 26) % (22 * 170) + 22 * 170) % (22 * 170) - 170, j * 74, 162, 66);
  const gy = H * (P ? 0.78 : 0.84), w = P ? 430 : 410, h = P ? 640 : 590, sp = w + 60, sx = p * 26;
  const i0 = Math.floor((sx - W * 0.6) / sp);
  for (let i = i0; i < i0 + W / sp + 3; i++) {
    const x = i * sp - sx + W * 0.6, seen = p - (bar("riff2", 4) + ((i * 2.2) % 8));
    const fl = u > 48 ? clamp((u - 48 - ((x / W) * 5)) / 2.5) : 0;
    poster(c, ((i % 70) + 70) % 70, x, gy - h * 0.68, w, h, p, ease.io(fl));
  }
  c.fillStyle = "#0d0d10";
  c.fillRect(0, gy, W, H - gy);
  c.fillStyle = "#33333b";
  c.fillRect(0, gy, W, 10);
  const s = P ? 1.15 : 1.05, stop = u > 48;
  const lx = W * 0.42;
  c.save();
  c.globalCompositeOperation = "lighter";
  const gr = c.createLinearGradient(0, 0, 0, gy);
  gr.addColorStop(0, "rgba(255,240,190,.28)");
  gr.addColorStop(1, "rgba(255,240,190,.10)");
  c.fillStyle = gr;
  c.beginPath();
  c.moveTo(lx - 90, 0);
  c.lineTo(lx + 90, 0);
  c.lineTo(lx + 420, gy + 60);
  c.lineTo(lx - 420, gy + 60);
  c.fill();
  c.restore();
  sg(c, p, S, { x: lx, y: gy + 40 - 382 * s, s, body: "chibi", walk: stop ? 0 : p / 6, halo: WH, look: stop ? [0, 0] : [0.9, -0.5], brow: stop ? 0.9 : 0.4, armA: [0.25, 0.25], ...rmouth(p) });
  if (u < 1.5) S.fx.flash = 0.6 * (1 - u / 1.5);
  const g = last("snare", p);
  S.fx.glitch = u > 56 ? 0.8 : 0;
  S.fx.split = 0.004 * Math.exp(-g.u);
}

const CARDS = [
  [1008, "縫", "い", G, WH], [1012, "止", "め", Y, INK], [1016, "押", "さえ", R, WH], [1024, "住", "まいでの", SKY, INK], [1032, "契", "約", WH, INK], [1040, "免", "", G, WH], [1044, "眠", "", "#8fa3ff", INK], [1047, "病", "", WH, R], [1050, "面", "", Y, INK], [1056, "恋", "", R, WH], [1064, "払", "い", GR, INK],
];
export function rap(c, p, S) {
  const { W, H, P } = S, q = p - bar("rap"), k = hit("kick", p);
  if (q < 64) {
    let i = CARDS.findIndex((k) => k[0] > p) - 1;
    if (i < -1) i = CARDS.length - 1;
    i = Math.max(0, i);
    const [t, ch, tail, b, ink] = CARDS[i], u = p - t, nx = CARDS[i + 1] ? CARDS[i + 1][0] : 1072, e = ease.expo(u / 1.4);
    S.fx.a = b;
    S.fx.scl = 1 + 0.04 * Math.exp(-u) + 0.02 * k;
    const gl = D.lines.filter((l) => l.s === "rap").flatMap((l) => l.g).filter((g) => g[1] >= t && g[1] < nx);
    const a = gl.slice(0, 1), rest = gl.slice(1), dk = ink === WH ? INK : WH;
    const sz = P ? 400 : 560;
    if (P) {
      sing(c, a, p, { size: sz, x: W * 0.25, y: H * 0.15, anim: "slam", fill: ink });
      sing(c, rest, p, { size: Math.min(sz, fit(str(rest), "kaku", W * 0.94, 400)), x: W / 2, y: H * 0.87, anim: "slam", fill: ink });
    } else {
      const v = rest.length > 3;
      sing(c, a, p, { size: sz, x: W * 0.16, y: H * 0.5, anim: "slam", fill: ink });
      const n = rest.length;
      sing(c, rest, p, { size: n > 3 ? 210 : n > 2 ? 270 : n > 1 ? 330 : 560, x: W * 0.835, y: H * 0.5, vertical: n > 1, anim: "slam", fill: ink });
    }
    c.save();
    c.translate(W / 2, H * (P ? 0.46 : 0.5) + (1 - e) * H * 0.5 * (i % 2 ? 1 : -1));
    c.rotate((1 - e) * 0.4 * (i % 2 ? 1 : -1) + Math.sin(p * 0.3) * 0.03);
    const s = (P ? 1.75 : 1.9) * (1 + 0.04 * k);
    c.scale(s, s);
    PICT[ch](c, u);
    c.restore();
    const gs = P ? 0.62 : 0.6;
    sg(c, p, S, { x: P ? W * 0.83 : W * (i % 2 ? 0.33 : 0.67), y: P ? H * 0.2 : H - 150 * gs * 1.4, s: gs, body: P ? "bust" : "bust", halo: dk, brow: -0.6, look: [i % 2 ? 0.8 : -0.8, -0.2], mic: P ? undefined : undefined });
    return;
  }
  const u = q - 64, L = (k, h, o) => {
    const g = half(line("rap", k), h);
    sing(c, g, p, { fill: WH, anim: "rise", ...o, size: Math.min(o.size, fit(str(g), "kaku", W * 0.92, 999)) });
  };
  S.fx.a = DK;
  if (u < 16) {
    const y = H * (P ? 0.5 : 0.56), s = P ? 1.5 : 1.55;
    c.fillStyle = "#1c1c1c";
    c.beginPath();
    c.moveTo(W / 2 - 80, 0);
    c.lineTo(W / 2 + 80, 0);
    c.lineTo(W / 2 + 560, H);
    c.lineTo(W / 2 - 560, H);
    c.fill();
    sg(c, p, S, { x: W / 2, y, s, pal: "night", halo: 0, eye: "open", brow: 0.3, look: [0, 0] });
    L(4, 0, { size: 150, x: W / 2, y: H * (P ? 0.17 : 0.13) });
    L(4, 1, { size: 150, x: W / 2, y: H * (P ? 0.85 : 0.88), fill: Y });
    return;
  }
  if (u < 32) {
    const v = u - 16, s = P ? 1.75 : 1.85, x = W * (P ? 0.5 : 0.62), y = H * (P ? 0.44 : 0.42);
    icon(c, { x, y, s: s, fill: "#1d2a52", eyes: false });
    c.strokeStyle = "#4b63b8";
    c.lineWidth = 6;
    const sp = [[0, -90, 74, 84], [0, -10, 44, 34]];
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    c.lineWidth = 5;
    c.beginPath();
    c.ellipse(0, -30, 78, 86, 0, 0, TAU);
    for (const d of [-1, 1]) {
      c.moveTo(d * 30 + 20, -20);
      c.ellipse(d * 30, -20, 20, 22, 0, 0, TAU);
    }
    for (let i = 0; i < 6; i++) {
      c.moveTo(-34 + i * 13, 34);
      c.lineTo(-34 + i * 13, 52);
    }
    for (let i = 0; i < 5; i++) {
      c.moveTo(-26, 236 + i * 42);
      c.bezierCurveTo(-120 - i * 6, 220 + i * 40, -150, 270 + i * 40, -120, 300 + i * 36);
      c.moveTo(26, 236 + i * 42);
      c.bezierCurveTo(120 + i * 6, 220 + i * 40, 150, 270 + i * 40, 120, 300 + i * 36);
    }
    c.stroke();
    const on = v > 8;
    c.setLineDash([12, 9]);
    c.strokeStyle = on ? G : R;
    c.fillStyle = "#0c0c0c";
    c.lineWidth = 6;
    c.fillRect(-46, 96, 92, 118);
    c.strokeRect(-46, 96, 92, 118);
    c.setLineDash([]);
    c.beginPath();
    if (!on) {
      c.moveTo(-46, 96);
      c.lineTo(46, 214);
      c.moveTo(46, 96);
      c.lineTo(-46, 214);
    } else {
      const o = loud(p) * 40 + 4;
      for (let i = 0; i <= 40; i++) c[i ? "lineTo" : "moveTo"](Math.sin(i * 0.9 + p * 6) * o * Math.sin((i / 40) * Math.PI), 100 + i * 2.8);
    }
    c.stroke();
    c.restore();
    if (P) {
      L(5, 0, { size: 130, x: W / 2, y: H * 0.13 });
      L(5, 1, { size: 170, x: W / 2, y: H * 0.85, fill: G });
    } else {
      sing(c, half(line("rap", 5), 0), p, { size: 118, x: 80, y: H * 0.42, align: "left", fill: WH, anim: "rise" });
      sing(c, half(line("rap", 5), 1), p, { size: 150, x: 80, y: H * 0.6, align: "left", fill: G, anim: "rise" });
    }
    return;
  }
  if (u < 48) {
    const v = u - 32, s = P ? 1.8 : 1.9;
    icon(c, { x: W / 2, y: H * (P ? 0.46 : 0.5), s, fill: "#3a3a3a", eyes: true, look: [0, 0], blink: v > 9 ? 0.75 : 0 });
    if (v > 8) for (const d of [-1, 1]) for (let i = 0; i < 3; i++) {
      const f = ((v - 8) * 0.16 + i / 3 + (d > 0 ? 0.15 : 0)) % 1;
      if ((v - 8) * 0.16 + (d > 0 ? 0.15 : 0) + i / 3 < 0.34) continue;
      c.fillStyle = SKY;
      c.beginPath();
      const x = W / 2 + d * 38 * s, y = H * (P ? 0.46 : 0.5) + 40 * s + f * H * 0.42;
      c.moveTo(x, y - 34);
      c.bezierCurveTo(x + 34, y + 14, x + 24, y + 40, x, y + 40);
      c.bezierCurveTo(x - 24, y + 40, x - 34, y + 14, x, y - 34);
      c.fill();
    }
    L(6, 0, { size: 150, x: W / 2, y: H * (P ? 0.14 : 0.13) });
    L(6, 1, { size: 170, x: W / 2, y: H * (P ? 0.85 : 0.88), fill: SKY });
    return;
  }
  const v = u - 48, z = 1 + ease.io(v / 14) * 0.9, s = (P ? 2.4 : 2.7) * z;
  sg(c, p, S, { pal: "night", x: W / 2, y: H * 0.5 - 26 * s, s, halo: 0, eye: "open", brow: -0.8, look: [0, 0], tilt: 0 });
  const st = clamp((v - 5) / 0.6);
  if (st > 0 && v < 14) stamp(c, "仮", W / 2 + 47 * s, H * 0.5 - 4 * s, 56 * s * 0.55 * (1 + (1 - ease.expo(st))), { a: st * (v > 11 ? 1 - (v - 11) / 3 : 1) });
  L(7, 0, { size: 190, x: W / 2, y: H * (P ? 0.12 : 0.13), anim: "slam", stroke: DK, lw: 30 });
  L(7, 1, { size: 200, x: W / 2, y: H * (P ? 0.88 : 0.87), anim: "slam", fill: R, stroke: DK, lw: 30 });
}

export function pre2(c, p, S) {
  const { W, H, P } = S, q = p - bar("pre2");
  if (q < 32) {
    S.fx.a = "#2b57d9";
    const l = line("pre2", 0), sh = level("low", p), w = P ? 900 : Math.min(1120, W * 0.64), h = P ? 720 : 600, n = Math.min(14, Math.floor(q / 1.6));
    const tr = (i) => [W / 2 + Math.sin(i * 0.55) * W * (P ? 0.08 : 0.16) - (i - 7) * -6, H * (P ? 0.44 : 0.4) + Math.cos(i * 0.4) * 40 - i * 4];
    const body = (x) => {
      x.fillStyle = "#fff";
      x.fillRect(-w / 2, -h / 2, w, h);
    };
    for (let i = 0; i < n; i++) {
      const [x, y] = tr(i);
      win(c, x, y, w, h, "エラー", { head: "#7a7a7a", bar: 64, draw: body });
    }
    const [x, y] = tr(n), j = Math.sin(p * 11) * (6 + 16 * sh), jy = Math.cos(p * 13) * (4 + 12 * sh);
    win(c, x + j, y + jy, w, h, "エラー", {
      bar: 64, head: R,
      draw: (k, ww, hh) => {
        body(k);
        k.save();
        k.beginPath();
        k.rect(-ww / 2, -hh / 2, ww * (P ? 1 : 0.46), P ? hh * 0.6 : hh);
        k.clip();
        sg(k, p, S, { x: P ? 0 : -ww * 0.27 + j, y: P ? -hh * 0.06 : 20, s: P ? 0.85 : 1.1, halo: 0, brow: 0.9, look: [0.3, 0], sweat: 1 });
        k.restore();
        const cx = P ? 0 : ww * 0.22, cy = P ? hh * 0.22 : -hh * 0.14;
        T(k, "声が震えています", cx, cy, P ? 62 : ww * 0.054, { f: "bold" });
        button(k, "無視", cx - 120, cy + (P ? 120 : 190), 210, 96, { col: WH, ink: INK });
        button(k, "切断", cx + 120, cy + (P ? 120 : 190), 210, 96, { col: WH, ink: INK });
      },
    });
    const jit = (g, u, i) => ({ dx: Math.sin(p * 17 + i * 3) * 5 * (0.3 + sh), dy: Math.cos(p * 19 + i * 5) * 5 * (0.3 + sh) });
    [0, 1].forEach((k) => {
      const g = half(l, k), sz = fit(str(g), "kaku", W * (P ? 0.92 : 0.46), P ? 150 : 165);
      sing(c, g, p, { size: sz, x: P ? W / 2 : W * (k ? 0.75 : 0.25), y: P ? H * (k ? 0.89 : 0.12) : H * 0.87, anim: "drop", fill: WH, stroke: INK, lw: 28, each: jit });
    });
    return;
  }
  if (q < 64) {
    const u = q - 32, l = line("pre2", 1), lv = lerp(H * 0.96, H * 0.06, ease.io(u / 30) * 0.6 + (u / 30) * 0.4);
    S.fx.a = "#ffe9c9";
    for (let i = 0; i < 24; i++) {
      const y = H - (i + 0.5) * (H / 24);
      c.fillStyle = INK;
      c.fillRect(0, y, i % 4 === 0 ? 120 : 60, 7);
      if (i % 4 === 0) T(c, String(36 + i), 136, y + 3, 46, { f: "lub", align: "left" });
    }
    const wave = (off, col) => {
      c.fillStyle = col;
      c.beginPath();
      c.moveTo(0, H);
      for (let x = 0; x <= W; x += 24) c.lineTo(x, lv + off + Math.sin(x * 0.007 + p * 0.5 + off) * 26 + Math.sin(x * 0.017 - p * 0.8) * 10 + level("low", p) * -30);
      c.lineTo(W, H);
      c.fill();
    };
    wave(-34, "#ff9a3d");
    wave(0, R);
    const s = P ? 1.65 : 1.7, x = W / 2, y = H * (P ? 0.52 : 0.5) + Math.sin(p * 0.4) * 14;
    sg(c, p, S, { x, y, s, halo: WH, blushAmt: 2, sweat: u > 6 ? 1 : 0, brow: 0.8, look: [0, 0.1], eye: u > 24 ? "gt" : "open" });
    for (let i = 0; i < 9; i++) {
      const f = (p * 0.06 + rnd(i, 3)) % 1, bx = W * rnd(i, 8), by = lerp(H, lv + 20, f), r = 14 + 26 * rnd(i, 5);
      c.strokeStyle = "#ffd0d8";
      c.lineWidth = 7;
      c.beginPath();
      c.arc(bx, by, r, 0, TAU);
      c.stroke();
    }
    [0, 1].forEach((k) => {
      const g = half(l, k);
      sing(c, g, p, { size: fit(str(g), "kaku", W * (P ? 0.92 : 0.7), 190), x: W / 2, y: H * (k ? (P ? 0.88 : 0.86) : P ? 0.12 : 0.13), anim: "rise", fill: k ? WH : INK, stroke: k ? INK : "#ffe9c9", lw: 28, each: (g2, uu, i) => ({ dy: Math.sin(p * 0.6 + i * 0.7) * 9 }) });
    });
    return;
  }
  S.fx.grain = 0;
  bg(c, S, WH);
  const u = q - 64, ww = P ? W - 120 : Math.min(1520, W - 140), x0 = (W - ww) / 2;
  if (u < 32) {
    const rows = ["曲名", "用途", "キー", "テンポ", "納期", "差し替え予定日"], vals = ["仮歌さん（仮）", "仮歌", "ハ短調", "160", "本番まで", "未定"];
    const rh = P ? 150 : 104, top = P ? 260 : 196;
    raw(c, "仮歌 発注フォーム", x0, P ? 130 : 96, P ? 78 : 74);
    c.fillStyle = "#999";
    c.fillRect(x0, P ? 190 : 148, ww, 2);
    rows.forEach((s, i) => {
      const y = top + i * rh, fx = P ? x0 : x0 + 420, fy = P ? y + 62 : y;
      raw(c, s, x0, y, P ? 40 : 44);
      const f = [fx, fy - 36, P ? ww : ww - 420, 72], act = Math.floor(u / 2.2) === i;
      c.strokeStyle = act ? "#1a73e8" : "#767676";
      c.lineWidth = act ? 6 : 3;
      c.strokeRect(...f);
      raw(c, vals[i], fx + 20, fy, 42, { fill: "#555" });
    });
    const yy = top + rows.length * rh, l = line("pre2", 2);
    button(c, "送信", x0 + 130, yy + (P ? 60 : 20), 240, 92, { col: "#efefef", ink: INK });
    const s = P ? 0.72 : 0.66, gx = P ? W * 0.72 : W * 0.5, gy = P ? H * 0.72 : H - 390 * s + 6;
    sg(c, p, S, { x: gx, y: gy, s, body: "chibi", walk: u < 14 ? p / 4 : 0, halo: 0, pal: "gray", brow: 0.9, look: [-0.8, u < 14 ? -0.6 : 0.5], armA: [0.4, 1.2] });
    [0, 1].forEach((k) => {
      const g = half(l, k), sz = fit(str(g), "kaku", W * (P ? 0.9 : 0.38), P ? 150 : 130);
      sing(c, g, p, { size: sz, x: P ? W / 2 : k ? W * 0.77 : W * 0.24, y: P ? H * (k ? 0.95 : 0.87) : H * 0.925, anim: "drop", fill: k ? R : INK, stroke: WH, lw: 26 });
    });
    return;
  }
  const v = u - 32, z = ease.io(v / 10);
  const bw = P ? W * 0.9 : Math.min(W * 0.92, lerp(900, 1500, z)), bh = P ? H * 0.34 : lerp(300, 560, z), y = H * 0.54;
  raw(c, "備考", W / 2 - bw / 2, y - bh / 2 - 60, lerp(50, 90, z));
  c.strokeStyle = "#767676";
  c.lineWidth = 4;
  c.strokeRect(W / 2 - bw / 2, y - bh / 2, bw, bh);
  const l = line("pre2", 3);
  if (p < 1248) {
    sing(c, l.g, p, { size: P ? 200 : 230, x: W / 2, y: H * (P ? 0.82 : 0.9), anim: "rise", stroke: WH, lw: 20, fill: INK });
    if (Math.floor(p / 2) % 2) {
      c.fillStyle = "#000";
      c.fillRect(W / 2 - bw / 2 + 60, y - 90, 7, 180);
    }
  } else {
    const n = clamp(Math.floor((p - 1252.8) / 1.35) + 1, 0, 4), t = "歌います".slice(0, n), sz = P ? 220 : Math.min(330, W * 0.19);
    [...t].forEach((ch, i) => {
      const uu = p - 1252.8 - i * 1.35;
      T(c, ch, W / 2 + (i - 1.5) * sz * 0.98, y, sz * (1 + 0.25 * (1 - ease.expo(uu / 1.2))), { f: "magic", rot: [-0.04, 0.03, -0.02, 0.05][i] });
    });
    S.fx.scl = 1 + 0.02 * ((p - 1248) / 16);
  }
}

const outline = (c, p, S, o, k) => {
  c.save();
  c.beginPath();
  c.rect(0, 0, o.cut, S.H + 200);
  c.clip();
  rawGirl(c, { pal: "line", sticker: 1, ...o });
  c.restore();
};
export function bridge(c, p, S) {
  const { W, H, P } = S, q = p - bar("bridge"), k = talk(p);
  S.fx.grain = 0.012;
  if (q < 48) {
    const g = page(c, S, p), s = g.bh / 560, away = ease.io((p - 1567.5) / 6);
    wire(c, g.bx, g.by, g.bw, g.bh, {});
    c.save();
    c.beginPath();
    c.rect(g.bx - g.bw / 2 + 1, g.by - g.bh / 2 + 1, g.bw - 2, g.bh - 2);
    c.clip();
    const says = k && k[0] === "k", nod = says ? Math.sin(clamp((p - 1563.8) / 3) * Math.PI) * 26 * s : 0;
    if (q > 1) icon(c, { x: g.bx, y: g.by + g.bh * 0.5 - 330 * s + nod, s: s * 1.05, eyes: true, look: [says ? 0 : 0.2, says ? 0.7 : 0], blink: says ? 0.7 : blinkAt(p) });
    c.restore();
    if (says) raw(c, "はい", g.bx + 200 * s, g.by - 130 * s, g.fs * 1.8);
    if (k && k[0] === "d") raw(c, `監督「${k[3]}」`, W / 2, g.ty, g.fs * 1.15, { align: "center" });
    S.fx.grain = 0;
    return;
  }
  bg(c, S, WH);
  const my = H * 0.92, mx = W / 2;
  const magic = (l, h, o) => {
    const g = half(l, h);
    sing(c, g, p, { f: "magic", anim: "write", fill: INK, ...o, size: Math.min(o.size, fit(str(g), "magic", W * 0.9, 999)) });
  };
  if (q < 80) {
    const u = q - 48, l = line("bridge", 0), off = ease.io((u - 14) / 9);
    c.strokeStyle = INK;
    c.lineWidth = 9;
    c.lineCap = c.lineJoin = "round";
    const top = H * (P ? 0.42 : 0.36), e = ease.io(u / 6);
    c.beginPath();
    if (e > 0.02) {
    c.moveTo(mx - 190 * e, my);
    c.lineTo(mx + 190 * e, my);
    c.moveTo(mx, my);
    c.lineTo(mx, lerp(my, top + 150, e));
    }
    c.stroke();
    if (u > 4) {
      const m = ease.back((u - 4) / 2);
      c.save();
      c.translate(mx, top + 60);
      c.scale(m, m);
      c.beginPath();
      c.roundRect(-62, -110, 124, 200, 62);
      c.moveTo(-62, -30);
      c.lineTo(62, -30);
      c.moveTo(-62, 10);
      c.lineTo(62, 10);
      c.stroke();
      c.beginPath();
      c.arc(0, -10, 98, 0.35, Math.PI - 0.35);
      c.stroke();
      c.restore();
    }
    const s = P ? 0.95 : 1.05, gx = lerp(mx - (P ? 230 : 320), P ? 150 : W * 0.12, off);
    rawGirl(c, { pal: "line", x: gx, y: my + 10 - 382 * s, s, body: "chibi", walk: off > 0 && off < 1 ? p / 4 : 0, armA: [0.2, 0.2], look: [0.8, 0], brow: 0.5, mouth: "x", swing: 0, blink: blinkAt(p), sticker: 1 });
    magic(l, 0, { size: P ? 120 : Math.min(110, W * 0.06), x: P ? W / 2 : W * 0.76, y: H * (P ? 0.14 : 0.4), align: P ? "center" : "center" });
    magic(l, 1, { size: P ? 120 : Math.min(110, W * 0.06), x: P ? W / 2 : W * 0.76, y: H * (P ? 0.22 : 0.56), align: "center" });
    return;
  }
  const u = q - 80, y = H * (P ? 0.52 : 0.52);
  const amp = (x) => {
    const d = (x - W / 2) / (P ? 210 : 260);
    return Math.exp(-d * d * 1.6);
  };
  const lift = clamp((q - 189) / 12);
  if (q < 146) {
    const zoom = ease.io((u - 32) / 14), z = 1 + zoom * 1.5, pr = clamp(u / 10);
    c.strokeStyle = INK;
    c.lineWidth = 6;
    c.lineCap = c.lineJoin = "round";
    c.beginPath();
    for (let x = 0; x <= W * pr; x += 5) {
      const d = W / 2 + (x - W / 2) / z, a = amp(d) * 120 * z * (0.75 + 0.25 * Math.sin(p * 0.7));
      const yy = y + a * Math.sin(d * 0.19) * (0.5 + 0.5 * Math.sin(d * 0.057 + 1));
      c[x ? "lineTo" : "moveTo"](x, yy);
    }
    c.stroke();
    if (u >= 32) {
      const e = ease.io((u - 32) / 8), hw = (P ? 330 : 420) * z * e * (P ? 1 : 0.95);
      const b = Math.min(hw, W * 0.46);
      c.fillStyle = "rgba(26,115,232,.13)";
      c.fillRect(W / 2 - b, y - 230, b * 2 * e, 460);
      c.strokeStyle = "#1a73e8";
      c.lineWidth = 4;
      c.strokeRect(W / 2 - b, y - 230, b * 2 * e, 460);
      if (u < 60) cursor(c, W / 2 - b + b * 2 * e - 8, y + 200 + Math.sin(p * 0.4) * 8, 1.5);
      else cursor(c, W / 2 + b + (u - 60) * 60, y + 200 + (u - 60) * 30, 1.5);
    }
    const l = line("bridge", u < 32 ? 1 : 2);
    magic(l, 0, { size: P ? 128 : 130, x: W / 2, y: H * (P ? 0.2 : 0.16) });
    magic(l, 1, { size: P ? 150 : 150, x: W / 2, y: H * (P ? 0.82 : 0.86) });
    return;
  }
  const w = q - 146, dr = ease.io((w - 0) / 22), s = P ? 1.75 : 1.8, gx = W / 2, gy = H * (P ? 0.5 : 0.53);
  const fill = ease.in((p - 1712) / 16);
  const cutx = lerp(W / 2 - 330 * s, W / 2 + 330 * s, dr), sing_ = voice(p);
  c.save();
  if (lift > 0) c.translate(0, -34 * ease.spring(lift));
  c.strokeStyle = INK;
  c.lineWidth = 6;
  c.lineCap = "round";
  c.beginPath();
  const base = gy + 200 * s;
  const x1 = lerp(cutx, W / 2 + 196 * s, clamp((w - 21) / 6)), am = 60 * (1 - clamp((w - 19) / 8));
  for (let x = x1; x <= W; x += 6) c[x === x1 ? "moveTo" : "lineTo"](x, base + Math.exp(-((x - x1) / 90)) * Math.sin(x * 0.1 + p) * am);
  c.moveTo(0, base);
  c.lineTo(Math.min(cutx, W / 2 - 190 * s), base);
  c.stroke();
  const o = { x: gx, y: gy, s, mouth: sing_.m, open: sing_.o, eye: p < 1690 ? "smile" : "open", blink: blinkAt(p), look: p < 1709 ? [0, 0.1] : [0, -0.2], swing: swing(p) * 0.3, tilt: 0.02 };
  outline(c, p, S, { ...o, cut: cutx });
  if (fill > 0) {
    c.save();
    c.beginPath();
    c.rect(0, lerp(H * 1.1, -H * 0.2, fill), W, H * 2);
    c.clip();
    rawGirl(c, { ...o, pal: "color" });
    c.restore();
  }
  c.restore();
  const l = line("bridge", 3);
  if (p < 1696) {
    magic(l, 0, { size: P ? 140 : 130, x: W / 2, y: H * (P ? 0.13 : 0.1) });
    magic(l, 1, { size: P ? 190 : 180, x: W / 2, y: H * (P ? 0.87 : 0.88), stroke: WH, lw: 34 });
  } else if (k) raw(c, `監督「${k[3]}」`, W / 2, H * (P ? 0.12 : 0.09), P ? 50 : 52, { align: "center" });
  if (lift > 0 && p < 1728) {
    const n = P ? 8 : 12, kh = 54, x = P ? 0 : 0, sh = 34 * ease.spring(lift);
    for (let i = -1; i < H / kh + 2; i++) {
      const b = [1, 3, 6, 8, 10].includes((((i % 12) + 12) % 12)), yy = H - i * kh - sh * 1.6;
      c.fillStyle = b ? INK : i === 9 ? Y : WH;
      c.strokeStyle = INK;
      c.lineWidth = 4;
      c.fillRect(x, yy, b ? 66 : 108, kh);
      c.strokeRect(x, yy, b ? 66 : 108, kh);
    }
  }
  S.fx.flash = p > 1722 ? ((p - 1722) / 6) ** 2 * 0.9 : 0;
}
