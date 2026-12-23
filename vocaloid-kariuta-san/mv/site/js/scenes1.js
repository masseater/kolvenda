import { D, ST, bar, clamp, ease, lerp, rnd, hit, last, level, loud, line, voice, riffAt, swing, talk, TAU } from "./core.js";
import { T, F, fit, row, sing, str, half, width } from "./type.js";
import { G, INK, WH, Y, R, GR, SKY, DK, sg, ghost, icon, tape, stamp, win, cursor, button, wire, bg, star, checker, blinkAt, placeholder } from "./props.js";
import { girl as rawGirl } from "./girl.js";

export const raw = (c, s, x, y, size, o = {}) => T(c, s, x, y, size, { f: "raw", align: "left", fill: "#000", ...o });

export function page(c, S, p, o = {}) {
  const { W, H, P } = S;
  bg(c, S, WH);
  const m = P ? 50 : 70, fs = P ? 40 : 34;
  raw(c, "仮歌さん（仮）", m, m + 34, P ? 84 : 78);
  if (o.strike) {
    c.strokeStyle = R;
    c.lineWidth = 12;
    c.lineCap = "round";
    const x0 = m + (P ? 84 : 78) * 4, x1 = x0 + (P ? 84 : 78) * 2.9;
    c.beginPath();
    c.moveTo(x0, m + 40);
    c.lineTo(lerp(x0, x1, ease.io(o.strike)), m + 26);
    c.stroke();
  }
  c.strokeStyle = "#999";
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(m, m + 96);
  c.lineTo(W - m, m + 96);
  c.stroke();
  const links = ["歌詞（未定）", "歌手（未定）", "映像（未定）"];
  let x = m;
  const ly = m + 140;
  links.forEach((s) => {
    raw(c, s, x, ly, fs, { fill: "#0000ee" });
    c.font = `${fs}px ${F.raw}`;
    const w = c.measureText(s).width;
    c.fillStyle = "#0000ee";
    c.fillRect(x, ly + fs * 0.52, w, 2);
    x += w + 34;
  });
  const bw = P ? W - m * 2 : Math.min(W - m * 2, (H - 430 - (o.short || 0)) * 1.78), bh = P ? bw * 0.95 : H - 430 - (o.short || 0);
  const bx = W / 2, by = m + 190 + bh / 2;
  return { m, fs, bx, by, bw, bh, ty: by + bh / 2 + (P ? 90 : 66) };
}
function field(c, x, y, w, h, s, ghosted, o = {}) {
  c.fillStyle = "#fff";
  c.fillRect(x - w / 2, y - h / 2, w, h);
  c.strokeStyle = "#767676";
  c.lineWidth = 3;
  c.strokeRect(x - w / 2, y - h / 2, w, h);
  if (ghosted) raw(c, ghosted, x - w / 2 + h * 0.3, y, h * 0.5, { fill: "#a5a5a5" });
  if (s) raw(c, s, x - w / 2 + h * 0.3, y, h * 0.56, o);
}

export function idle(c, p, S) {
  const q = page(c, S, p);
  wire(c, q.bx, q.by, q.bw, q.bh, {});
  c.save();
  c.beginPath();
  c.rect(q.bx - q.bw / 2 + 1, q.by - q.bh / 2 + 1, q.bw - 2, q.bh - 2);
  c.clip();
  const s = q.bh / 560;
  icon(c, { x: q.bx, y: q.by + q.bh * 0.5 - 330 * s + Math.sin(p * 0.12) * 3, s: s * 1.05, eyes: true, look: S.look, blink: blinkAt(p) });
  c.restore();
  raw(c, "※ここに映像が入ります。", q.bx, q.by - q.bh / 2 + q.fs * 1.1, q.fs, { align: "center", fill: "#555" });
  S.fx.grain = 0;
  S.btn = { x: q.bx, y: q.ty + (S.P ? 20 : 4) };
}

function dirline(c, S, k, y, fs) {
  if (k) raw(c, `監督「${k[3]}」`, S.W / 2, y, fs, { align: "center" });
}

export function talk0(c, p, S) {
  const q = page(c, S, p);
  wire(c, q.bx, q.by, q.bw, q.bh, {});
  const s = q.bh / 560, k = talk(p);
  c.save();
  c.beginPath();
  c.rect(q.bx - q.bw / 2 + 1, q.by - q.bh / 2 + 1, q.bw - 2, q.bh - 2);
  c.clip();
  const says = k && k[0] === "k";
  icon(c, { x: q.bx, y: q.by + q.bh * 0.5 - (330 - (says ? 26 : 0)) * s, s: s * 1.05, eyes: true, look: [0, 0], blink: blinkAt(p) });
  c.restore();
  if (says) raw(c, "はーい", q.bx + 190 * s, q.by - 150 * s, q.fs * 1.8);
  if (k && k[0] === "d") dirline(c, S, k, q.ty, q.fs * 1.15);
  if (p >= 32) {
    const n = Math.floor((p - 32) / 4) + 1, u = (p - 32) % 4;
    c.fillStyle = "#fff";
    c.fillRect(q.bx - q.bw / 2 + 2, q.by - q.bh / 2 + 2, q.bw - 4, q.bh - 4);
    c.strokeStyle = "#000";
    c.lineWidth = 2;
    c.strokeRect(q.bx - q.bw / 2 + 1, q.by - q.bh / 2 + 1, q.bw - 2, q.bh - 2);
    if (u < 3.4) raw(c, String(5 - n), q.bx, q.by, q.bh * 0.8, { align: "center" });
  }
  S.fx.grain = 0;
}

export function demo(c, p0, S, opt = {}) {
  const { start = 48, stop = 106, end = 112, ln = null } = opt;
  let p = p0;
  if (p > stop) {
    const n = end - stop, t = (p - stop) / n;
    p = stop + n * (t - (t * t) / 2);
  }
  const slow = clamp((p0 - stop) / (end - stop));
  const p12 = Math.floor(p * 1.1) / 1.1;
  const q = page(c, S, p);
  const l = ln || (p < 80 ? line("demo", 0) : line("demo", 1));
  const s = q.bh / 560;
  c.fillStyle = "#fff";
  c.fillRect(q.bx - q.bw / 2, q.by - q.bh / 2, q.bw, q.bh);
  if (opt.many) {
    const nx = S.P ? 3 : 6, ny = 3, cw = q.bw / nx, ch = q.bh / ny, z = ch / 560;
    for (let i = 0; i < nx * ny; i++) {
      const x = q.bx - q.bw / 2 + ((i % nx) + 0.5) * cw, y = q.by - q.bh / 2 + (((i / nx) | 0) + 0.5) * ch, shown = i <= (p - start) * opt.many;
      c.save();
      c.beginPath();
      c.rect(x - cw / 2, y - ch / 2, cw, ch);
      c.clip();
      wire(c, x, y, cw, ch, { line: "#bbb", fill: "#fff" });
      if (shown) {
        const h = Math.abs(Math.sin((p12 / 4 + (i % 2) * 0.5) * Math.PI));
        rawGirl(c, { pal: "line", x, y: y + ch * 0.5 - (300 + h * 46) * z, s: z, face: "x", tilt: Math.sin((p12 / 8) * TAU + i) * 0.12, swing: swing(p12), sticker: 0 });
      }
      c.restore();
    }
  } else {
  c.save();
  c.beginPath();
  c.rect(q.bx - q.bw / 2, q.by - q.bh / 2, q.bw, q.bh);
  c.clip();
  const hop = Math.abs(Math.sin((p12 / 4) * Math.PI));
  for (let i = -3; i < 4; i++) {
    if (!i) continue;
    raw(c, "（仮）", q.bx + i * 230 * s + ((p12 * 14) % 230) * s, q.by - q.bh * 0.36 + (i % 2) * 30 * s, 54 * s, { align: "center", fill: "#bbb" });
  }
  for (const d of S.P ? [0] : [-1, 0, 1]) {
    c.save();
    c.translate(q.bx + d * 320 * s, q.by + q.bh * 0.5 - 300 * s - hop * 40 * s * (d ? 0.6 : 1));
    if (S.gone && !d) ghost(c, { s: s * 0.95 });
    else rawGirl(c, { pal: "line", s: s * (d ? 0.62 : 0.95), y: d ? 90 * s : 0, face: "x", tilt: Math.sin((p12 / 8) * TAU + d) * 0.12, swing: swing(p12), sticker: 0 });
    c.restore();
  }
  c.restore();
  }
  c.strokeStyle = "#000";
  c.lineWidth = 2;
  c.strokeRect(q.bx - q.bw / 2, q.by - q.bh / 2, q.bw, q.bh);
  const g = l.g.filter((k) => k[1] <= p);
  const n = l.g.length, txt = S.gone ? "" : g.map((k, i) => (k[3] && (!i || !g[i - 1][3]) && i ? "　" : "") + k[0]).join("");
  const fw = S.P ? S.W - q.m * 2 : q.bw, fh = S.P ? 92 : 80;
  field(c, q.bx, q.ty + (S.P ? 10 : 0), fw, fh, txt, txt ? null : S.gone ? "（歌がありません）" : "ここに歌詞が入ります");
  S.fx.grain = 0;
  if (slow > 0) {
    S.fx.rot = -slow * slow * 0.09;
    S.fx.dy = -slow * slow * 0.12;
    S.fx.desat = slow;
    S.fx.mosaic = 1 + slow * slow * 26;
  }
}

const KARI = ["仮", "借", "狩", "雁", "刈", "カ", "リ", "仮"];
export function riff1(c, p, S) {
  const { W, H, P } = S, q = p - bar("riff1"), k = hit("kick", p);
  S.fx.world = 1;
  S.fx.a = G;
  S.fx.scl = 1 + 0.03 * k;
  if (q < 32 || (q >= 64 && q < 80)) {
    const b = Math.floor(q / 16), n0 = bar("riff1") + b * 16;
    const ns = D.riff.filter((n) => n[0] >= n0 && n[0] < n0 + 16);
    ns.forEach((n, i) => {
      const u = p - n[0];
      if (u < 0) return;
      const x = W * lerp(0.08, 0.92, i / (ns.length - 1)), y = H * lerp(P ? 0.42 : 0.66, 0.16, (n[2] - 66) / 14);
      const sz = (P ? 250 : 330) * (1 + 1.6 * (1 - ease.expo(u / 1.5)));
      const inv = (i + b) % 2;
      T(c, KARI[(i + b * 3) % 8], x, y, sz, { f: i % 3 === 2 ? "lub" : "kaku", fill: inv ? WH : INK, stroke: inv ? INK : WH, lw: 16, rot: (rnd(i, b) - 0.5) * 0.35 * (1 + 3 * (1 - ease.expo(u / 2))) });
    });
    const a = riffAt(p);
    sg(c, p, S, { x: W / 2, y: H * (P ? 0.72 : 0.68) + 60 * (1 - ease.expo(q / 4)), s: P ? 1.7 : 1.75, halo: WH, mouth: a ? (a.n[3] === "か" ? "a" : "i") : "x", open: a ? clamp(1.1 - a.u / 2.4) : 0 });
    S.fx.zoom = 0.16 * Math.exp(-q * 0.7);
    S.fx.flash = q < 1.2 ? 0.9 * (1 - q / 1.2) : 0;
    return;
  }
  if (q < 64) {
    S.fx.world = 0;
    S.fx.a = Y;
    const u = q - 32, cs = ["仮", "歌", "さ", "ん"];
    const beat = Math.floor(u / 2);
    const cell = P ? [W / 2, H / 2] : [W / 4, H];
    cs.forEach((s, i) => {
      const t0 = i * 2, v = u - t0;
      if (v < 0) return;
      const x = P ? (i % 2) * cell[0] : i * cell[0], y = P ? ((i / 2) | 0) * cell[1] : 0;
      const on = Math.floor(u / 4) % 4 === i && u >= 8;
      c.fillStyle = on ? INK : i % 2 ? Y : WH;
      c.fillRect(x, y, cell[0] + 1, cell[1] + 1);
      c.save();
      c.beginPath();
      c.rect(x, y, cell[0], cell[1]);
      c.clip();
      const e = ease.expo(v / 2.4);
      T(c, s, x + cell[0] / 2, y + cell[1] / 2 + (1 - e) * cell[1] * (i % 2 ? 1 : -1), Math.min(cell[0] * 0.98, cell[1] * 0.9), { f: "lub", fill: on ? Y : INK, sy: P ? 1.25 : 1.75 });
      c.restore();
    });
    c.fillStyle = INK;
    if (!P) for (let i = 1; i < 4; i++) c.fillRect((W * i) / 4 - 4, 0, 8, H);
    else {
      c.fillRect(W / 2 - 4, 0, 8, H);
      c.fillRect(0, H / 2 - 4, W, 8);
    }
    if (u > 14) {
      const e = ease.back((u - 14) / 3), a = riffAt(p);
      sg(c, p, S, { x: W / 2, y: H + 500 - e * (P ? 760 : 700), s: P ? 1.35 : 1.25, halo: WH, mouth: a ? (a.n[3] === "か" ? "a" : "i") : "x", open: a ? clamp(1.1 - a.u / 2.4) : 0, eye: u > 24 ? "gt" : "open" });
    }
    return;
  }
  const u = q - 80;
  const lv = q < 80 ? 0 : Math.min(3, Math.floor(u / 8) % 4);
  if (q < 112) {
    const n = [1, 2, 4, 6][lv], rows = P ? [1, 2, 4, 6][lv] : [1, 1, 2, 2][lv], cols = Math.ceil(n / rows);
    const cw = W / cols, ch = H / rows;
    const pal = [[G, INK], [WH, INK], [INK, WH], [Y, INK], [R, WH], [GR, INK]];
    const a = riffAt(p);
    for (let i = 0; i < n; i++) {
      const x = (i % cols) * cw, y = ((i / cols) | 0) * ch, [b, f] = pal[(i + lv * 2 + (Math.floor(u / 4) % 2)) % 6];
      c.save();
      c.beginPath();
      c.rect(x, y, cw, ch);
      c.clip();
      c.fillStyle = b;
      c.fillRect(x, y, cw, ch);
      const ks = a ? KARI[(a.i + i) % 8] : "仮";
      T(c, ks, x + cw / 2, y + ch / 2, Math.max(cw, ch) * 0.9 * (1 + 0.15 * (a ? Math.exp(-a.u) : 0)), { f: "kaku", fill: f, a: 1 });
      const s = Math.min(cw / 420, ch / 470);
      sg(c, p, S, { x: x + cw / 2, y: y + ch - 260 * s, s, halo: b === WH ? INK : WH, seed: i, mouth: a ? (a.n[3] === "か" ? "a" : "i") : "x", open: a ? clamp(1.1 - a.u / 2.4) : 0, eye: ["open", "gt", "smile", "open", "wide", "gt"][(i + lv) % 6], look: [Math.sin(i * 2 + p * 0.3), 0] });
      c.restore();
    }
    c.fillStyle = INK;
    for (let i = 1; i < cols; i++) c.fillRect(i * cw - 5, 0, 10, H);
    for (let i = 1; i < rows; i++) c.fillRect(0, i * ch - 5, W, 10);
    return;
  }
  const w = q - 112;
  S.fx.world = 1;
  S.fx.a = G;
  S.fx.scl = 1 + 0.04 * k;
  const a = riffAt(p);
  sg(c, p, S, { x: P ? W / 2 : W * 0.72, y: H * (P ? 0.7 : 0.5), s: P ? 1.6 : 1.75, halo: WH, tilt: 0.08, mouth: a ? (a.n[3] === "か" ? "a" : "i") : "x", open: a ? clamp(1.1 - a.u / 2.4) : 0, mic: [-96, 188, 0.28, 1.1], arms: [[-168, 226, -226, 420, -132, 284]] });
  const cr = [["歌　No.7（VOICEVOX）", 0], ["詞・曲・映像　Claude", 2], ["監督の声　玄野武宏（VOICEVOX）", 4], ["本番の歌手　未定", 6]];
  cr.forEach(([s, t], i) => {
    const e = ease.back((w - t) / 1.6);
    if (w > t) tape(c, s, P ? W / 2 : W * 0.29, (P ? H * 0.14 : H * 0.24) + i * (P ? 130 : 150), P ? 52 : 50, { rot: [-0.05, 0.035, -0.02, 0.05][i], s: e, col: i === 3 ? R : i % 2 ? WH : Y, ink: i === 3 ? WH : INK });
  });
  if (w > 10) S.fx.zoom = ((w - 10) / 6) * 0.35;
}

export function verseRoll(c, p, S) {
  const { W, H, P } = S, V0 = bar("verse1");
  const ks = P ? 62 : 64, sx = P ? 74 : 92, px = P ? W * 0.3 : W * 0.32;
  const cam = lerp(66, 66, 0), yOf = (m) => H * (P ? 0.62 : 0.66) - (m - cam) * ks;
  const X = (t) => px + (t - p) * sx;
  const bk = [1, 3, 6, 8, 10];
  for (let m = 40; m < 100; m++) {
    const y = yOf(m);
    if (y < -ks || y > H + ks) continue;
    c.fillStyle = bk.includes(m % 12) ? "#d2d2d2" : "#e6e6e6";
    c.fillRect(0, y - ks / 2, W, ks - 2);
  }
  for (let t = Math.floor(p) - 8; t < p + W / sx; t++) {
    if (t % 4) continue;
    c.fillStyle = t % 16 ? "rgba(0,0,0,.12)" : "rgba(0,0,0,.45)";
    c.fillRect(X(t) - (t % 16 ? 1 : 2), 0, t % 16 ? 2 : 4, H);
  }
  const L = [0, 1].map((k) => line("verse1", k)), N = L.flatMap((l) => l.n);
  N.forEach((n) => {
    const x = X(n[0]), w = n[1] * sx - 8, y = yOf(n[2]);
    if (x + w < -50 || x > W + 50) return;
    const lala = n[4] === "ら" && n[0] > V0 + 40, on = p >= n[0], act = on && p < n[0] + n[1];
    c.save();
    c.translate(x, y + (act ? 8 * Math.exp(-(p - n[0])) : 0));
    if (lala) {
      c.setLineDash([12, 9]);
      c.fillStyle = act ? "#fff" : "#f7f7f7";
      c.strokeStyle = "#7d7d7d";
    } else {
      c.fillStyle = act ? Y : on ? G : WH;
      c.strokeStyle = INK;
    }
    c.lineWidth = 5;
    c.fillRect(0, -ks / 2 + 3, w, ks - 8);
    c.strokeRect(0, -ks / 2 + 3, w, ks - 8);
    c.restore();
    T(c, n[4], x + Math.min(w / 2, 46), y + (act ? 8 * Math.exp(-(p - n[0])) : 0), ks * 0.6, { fill: lala ? "#8a8a8a" : INK });
  });
  let i = N.findIndex((n) => n[0] > p) - 1;
  if (i < -1) i = N.length - 1;
  const cur = N[Math.max(0, i)], nx = N[i + 1];
  let y = yOf(cur[2]) - ks / 2, j = 0;
  if (nx && i >= 0) {
    const gap = nx[0] - cur[0], u = clamp((p - cur[0]) / gap);
    const ju = clamp((u - (gap > 3 ? 1 - 2 / gap : 0.15)) / (gap > 3 ? 2 / gap : 0.85));
    y = lerp(yOf(cur[2]), yOf(nx[2]), ease.io(ju)) - ks / 2 - Math.sin(ju * Math.PI) * 74;
    j = Math.sin(ju * Math.PI);
  } else if (i < 0) y = yOf(N[0][2]) - ks / 2 - 900 * (1 - clamp((p - V0 + 1.5) / 1.5));
  if (i >= 0 && p > cur[0] + cur[1]) {
    c.strokeStyle = INK;
    c.lineWidth = 6;
    c.setLineDash([10, 12]);
    c.beginPath();
    c.moveTo(X(cur[0] + cur[1]), yOf(cur[2]) - ks / 2 + 6);
    c.lineTo(px + 40, yOf(cur[2]) - ks / 2 + 6);
    c.stroke();
    c.setLineDash([]);
  }
  c.fillStyle = R;
  c.fillRect(px - 3, 0, 6, H);
  const s = P ? 0.72 : 0.78;
  sg(c, p, S, { x: px, y: y - 382 * s, s, body: "chibi", walk: j > 0.02 ? 0.12 : p / 8, jump: j, halo: WH, armA: [0.4 + j * 1.8, 0.4 + j * 1.8], look: [0.7, 0.1] });
  c.fillStyle = "#fff";
  const kw = P ? 96 : 130;
  for (let m = 40; m < 100; m++) {
    const yy = yOf(m), b = bk.includes(m % 12);
    c.fillStyle = b ? INK : cur && cur[2] === m && p < cur[0] + cur[1] ? Y : "#fff";
    c.fillRect(0, yy - ks / 2, b ? kw * 0.62 : kw, ks - 2);
    if (m % 12 === 0) T(c, "C" + (m / 12 - 1), kw - 10, yy, 24, { f: "bold", align: "right", fill: "#888" });
  }
  c.fillStyle = INK;
  c.fillRect(kw, 0, 5, H);
  const l = p < V0 + 31 ? L[0] : L[1];
  [0, 1].forEach((h) => {
    const g = half(l, h), sz = P ? fit(str(g), "kaku", W * 0.8, 120) : fit(str(g), "kaku", W * 0.5, 128);
    sing(c, g, p, { size: sz, x: P ? W / 2 : W * 0.45 + h * 60, y: (P ? H * 0.1 : H * 0.12) + h * sz * 1.18, align: P ? "center" : "left", anim: "drop", stroke: WH, lw: 18 });
  });
  S.fx.world = 0;
  S.fx.a = "#e6e6e6";
}

const LANE = [["ドラム", "#111111"], ["ベース", "#5b5b5b"], ["ピアノ", "#8a8a8a"], ["歌（仮）", G], ["コーラス", "#a9a9a9"], ["ギター", "#c2c2c2"]];
export function verseDaw(c, p, S) {
  const { W, H, P } = S, V = bar("verse1", 4), q = p - V;
  bg(c, S, "#dcdcdc");
  const n = LANE.length, top = P ? H * 0.3 : 210, lh = (P ? H * 0.5 : H - top - 60) / n, hw = P ? 170 : 230;
  const gx0 = lerp(W * 0.42, W * 0.4, 0), gx1 = P ? W * 0.93 : W * 0.86;
  LANE.forEach(([s, col], i) => {
    const y = top + i * lh;
    c.fillStyle = i % 2 ? "#cfcfcf" : "#d7d7d7";
    c.fillRect(0, y, W, lh - 4);
    const cl = [[hw + 20, gx0 - hw - 30], [gx1 + 16, W - gx1 + 40]];
    cl.forEach(([x, w], j) => {
      c.fillStyle = col;
      c.fillRect(x, y + 8, w, lh - 20);
      c.fillStyle = i > 3 || i === 2 ? INK : "rgba(255,255,255,.7)";
      for (let k = 0; k < w / 9 - 1; k++) {
        const h = (lh - 40) * (0.12 + 0.8 * rnd(k + j * 99, i) * (i === 0 ? (k % 4 === 0 ? 1 : 0.35) : 0.7));
        c.fillRect(x + 8 + k * 9, y + lh / 2 - h / 2 - 2, 4, h);
      }
    });
    c.fillStyle = INK;
    c.fillRect(0, y, hw, lh - 4);
    T(c, s, 22, y + lh / 2, P ? 34 : 42, { f: "bold", fill: WH, align: "left" });
  });
  const gy = top - 14, gh = n * lh + 20;
  c.fillStyle = "#fff";
  c.fillRect(gx0, gy, gx1 - gx0, gh);
  c.setLineDash([26, 18]);
  c.lineDashOffset = -p * 6;
  c.strokeStyle = "#777";
  c.lineWidth = 7;
  c.strokeRect(gx0, gy, gx1 - gx0, gh);
  c.setLineDash([]);
  T(c, "サビ（空き）", (gx0 + gx1) / 2, gy + 70, P ? 54 : 64, { f: "raw", fill: "#777" });
  const mx = (gx0 + gx1) / 2;
  if (q < 32) {
    sg(c, p, S, { x: mx, y: gy + gh - (P ? 330 : 380) * 0.95, s: P ? 0.9 : 1.02, body: "chibi", walk: 0, armA: [0.2, 0.2], look: [0, 0.8], tear: q > 6 ? ((q - 6) % 8) / 8 : 0, brow: 0.8 });
    const x = lerp(hw, W, q / 32);
    c.fillStyle = R;
    c.fillRect(x - 3, gy - 40, 6, gh + 80);
  } else {
    const u = q - 32, st = Math.floor(u / 4), a = ease.io(((u % 4) / 4) * 1.6), pr = clamp((st + a) / 6.2);
    const x = lerp(W * 1.5, mx + (P ? 170 : 250), pr), s = lerp(1.6, 2.7, pr), bob = Math.abs(Math.sin((u / 4) * Math.PI)) * 24;
    sg(c, p, S, { x: mx - (P ? 120 : 160) * pr, y: gy + gh - (P ? 330 : 380) * 0.95, s: P ? 0.9 : 1.02, body: "chibi", look: [1, -0.9], brow: 0.9, eye: "wide", sweat: 1, armA: [0.2, 0.2], mouth: "o", open: u > 3 ? 0.4 : 0 });
    c.save();
    c.globalAlpha = 0.96;
    icon(c, { x, y: H * 0.52 - bob, s, fill: DK, eyes: u > 14, look: [-0.6, 0.4], blink: 0 });
    c.restore();
    tape(c, "本番", x, H * (P ? 0.72 : 0.84) - bob * 0.5, 40 * s, { col: R, ink: WH, rot: -0.06 });
    if (u % 4 < 0.8 && st > 0) S.fx.dy = 0.012 * (1 - (u % 4) / 0.8);
  }
  const l = line("verse1", q < 32 ? 2 : 3), g0 = half(l, 0), g1 = half(l, 1);
  const sz = P ? fit(str(g1.length > g0.length ? g1 : g0), "kaku", W * 0.86, 130) : 120;
  sing(c, g0, p, { size: sz, x: 60, y: P ? H * 0.1 : 104, align: "left", anim: "rise", stroke: WH, lw: 18 });
  sing(c, g1, p, { size: sz, x: P ? 60 : W - 60, y: P ? H * 0.1 + sz * 1.2 : 104, align: P ? "left" : "right", anim: "rise", stroke: WH, lw: 18, fill: R });
}

const FILES = [[384, "仮"], [388, "仮_最新"], [400, "仮_最新_最終"], [406, "仮_最新_最終_最終"], [416, "仮_最新_最終_最終_最終"], [420, "仮_最新_最終_最終_最終の二"]];
export function verseFiles(c, p, S) {
  const { W, H, P } = S, q = p - bar("verse1", 8);
  S.fx.a = Y;
  const wW = P ? 640 : 700, wH = P ? 560 : 520;
  const pos = P ? [[0.42, 0.42], [0.6, 0.55], [0.4, 0.68], [0.62, 0.38], [0.44, 0.52], [0.5, 0.6]] : [[0.27, 0.45], [0.68, 0.36], [0.36, 0.66], [0.74, 0.63], [0.5, 0.4], [0.5, 0.56]];
  const face = [{}, { eye: "smile" }, { eye: "gt", brow: -0.5 }, { eye: "wide", brow: 0.9, sweat: 1 }, { eye: "open", brow: -0.9, mouth: "f" }, { eye: "gt", sweat: 1 }];
  FILES.forEach(([t, n], i) => {
    const u = p - t;
    if (u < 0) return;
    const e = ease.back(u / 1.6), top = !FILES[i + 1] || p < FILES[i + 1][0];
    win(c, W * pos[i][0], H * pos[i][1], wW * (1 + i * 0.04), wH, n + ".wav", {
      s: 0.4 + 0.6 * e, rot: (rnd(i, 5) - 0.5) * 0.16, head: top ? INK : "#777", bar: 58,
      draw: (x, w, h) => {
        x.fillStyle = [G, WH, R, SKY, WH, G][i];
        x.fillRect(-w / 2, -h / 2, w, h);
        sg(x, p, S, { y: 20, s: 0.94, seed: i * 3, look: [0, 0], ...face[i] });
      },
    });
  });
  const l = line("verse1", p < 400 ? 4 : 5);
  if (p < 400) {
    const g = half(l, 0), sz = fit(str(g), "kaku", W * 0.86, 210);
    sing(c, g, p, { size: sz, x: W / 2, y: p < 384 ? H * (P ? 0.2 : 0.42) : H * (P ? 0.12 : 0.1), anim: "slam", each: () => ({ a: p < 384 ? 1 : 1 }), stroke: p < 384 ? null : WH, lw: 20 });
    if (p < 384) {
      const e = ease.expo(q / 3);
      T(c, "｜", W / 2 + width(str(g.filter((x) => x[1] <= p)), "kaku", sz) / 2 + 20, H * (P ? 0.2 : 0.42), sz * 0.9, { fill: Math.floor(p / 2) % 2 ? INK : "#00000000" });
      raw(c, "名前を付けて保存", W / 2, H * (P ? 0.3 : 0.62), 54, { align: "center" });
      c.fillStyle = INK;
      c.fillRect(W / 2 - (W * 0.43) * e, H * (P ? 0.255 : 0.54), W * 0.86 * e, 8);
    } else sing(c, half(l, 1), p, { size: P ? 260 : 300, x: W / 2, y: H * (P ? 0.88 : 0.84), anim: "slam", stroke: WH, lw: 26 });
  } else {
    [0, 1].forEach((h) => {
      const g = half(l, h), sz = P ? fit(str(g), "kaku", W * 0.94, 260) : h ? 280 : 210;
      sing(c, g, p, { size: sz, x: W / 2, y: h ? H * (P ? 0.88 : 0.82) : H * (P ? 0.14 : 0.17), anim: "slam", stroke: WH, lw: 26, fill: h ? R : INK });
    });
  }
}

export function versePitch(c, p, S) {
  const { W, H, P } = S, l = line("verse1", 6), t0 = bar("verse1", 12), q = p - t0;
  bg(c, S, DK);
  c.strokeStyle = "#1f2f25";
  c.lineWidth = 2;
  for (let i = 0; i < 30; i++) {
    c.beginPath();
    c.moveTo(0, i * 64);
    c.lineTo(W, i * 64);
    c.stroke();
  }
  const fix = ease.io((q - 17) / 7), sz = P ? 96 : 118;
  const an = [];
  l.g.forEach((g) => {
    const x0 = lerp(P ? 70 : 110, W - (P ? 90 : 130), (g[1] - t0) / 26), k = an[an.length - 1];
    an.push([g[1], Math.max(x0, k ? k[1] + sz * 0.94 : 0)]);
  });
  const over = Math.max(0, an[an.length - 1][1] - (W - sz * 0.7));
  an.forEach((k, i) => (k[1] -= (over * i) / (an.length - 1)));
  const X = (t) => {
    let i = an.findIndex((k) => k[0] > t);
    if (i < 0) return an[an.length - 1][1] + (t - an[an.length - 1][0]) * 18;
    if (!i) return an[0][1] - 40;
    return lerp(an[i - 1][1], an[i][1], (t - an[i - 1][0]) / (an[i][0] - an[i - 1][0]));
  };
  const yo = H * (P ? 0.36 : 0.36), Yn = (m) => yo - (m - 71) * (P ? 40 : 44) * (1 - fix * 0.94);
  const wob = (t) => Math.sin(t * 5.1) * 26 * (1 - fix) + Math.sin(t * 1.7 + 1) * 18 * (1 - fix);
  c.lineCap = c.lineJoin = "round";
  c.strokeStyle = G;
  c.lineWidth = 14;
  c.beginPath();
  let pen = 0;
  for (let t = t0; t < Math.min(p, t0 + 28); t += 0.12) {
    const n = [...l.n].reverse().find((k) => k[0] <= t);
    if (!n || t > n[0] + n[1] + 0.2) {
      pen = 0;
      continue;
    }
    const y = Yn(n[2]) + wob(t);
    c[pen ? "lineTo" : "moveTo"](X(t), y);
    pen = 1;
  }
  c.stroke();
  l.g.forEach((g, i) => {
    const u = p - g[1];
    if (u < 0) return;
    const n = l.n.find((k) => k[0] >= g[1]) || l.n[0];
    T(c, g[0], an[i][1] + sz * 0.1, Yn(n[2]) - sz * 0.95, sz * (1 + 0.6 * (1 - ease.expo(u / 2))), { fill: WH, rot: wob(g[1]) * 0.006 });
  });
  const br = X(t0 + 13.4), sn = q > 16 ? clamp((q - 16) / 2.6) : 0;
  c.save();
  c.translate(br, yo + 40 + sn * sn * 900);
  c.rotate(sn * 1.4);
  c.strokeStyle = R;
  c.lineWidth = 16;
  c.beginPath();
  c.moveTo(-34, -40);
  c.lineTo(0, 34);
  c.lineTo(34, -40);
  c.stroke();
  T(c, "息", 0, 86, 54, { fill: R });
  c.restore();
  sg(c, p, S, { x: W / 2, y: H * (P ? 0.72 : 0.8), s: P ? 1.35 : 1.15, pal: "night", halo: "#2e2e2e", brow: fix > 0.4 ? 0.1 : 0.8, look: [clamp((br - W / 2) / W) * 1.5, -0.8], eye: q > 16 && q < 21 ? "wide" : "open" });
  if (q > 9) {
    const e = ease.io((q - 9) / 6), dr = clamp((q - 17) / 9);
    cursor(c, q < 16 ? lerp(W * 1.1, br + 20, e) : lerp(br, W * 0.93, ease.io(dr)), q < 16 ? lerp(H * 1.1, yo + 50, e) : yo + 40, 1.7, q > 15.4 && q < 17 ? 1 : 0);
  }
}

export function verseErase(c, p, S) {
  const { W, H, P } = S, t0 = bar("verse1", 14), q = p - t0;
  c.fillStyle = checker(c, 34);
  c.fillRect(0, 0, W, H);
  const k = q < 16 ? 0 : clamp((q - 16) / 13), n = 9, e = k * n, r = H / n;
  c.save();
  c.beginPath();
  const row_ = Math.floor(e), fx = e - row_;
  c.rect(0, 0, W, H - (row_ + 1) * r);
  const dir = row_ % 2;
  c.rect(dir ? 0 : W * fx, H - (row_ + 1) * r - 1, W * (1 - fx), r + 2);
  c.clip();
  c.fillStyle = q < 16 ? R : R;
  c.fillRect(0, 0, W, H);
  T(c, "上手", W * (P ? 0.5 : 0.5), H * (P ? 0.2 : 0.46), P ? 480 : 820, { fill: "#d9123c" });
  sg(c, p, S, { x: W / 2, y: H * (P ? 0.52 : 0.46), s: P ? 1.75 : 1.7, halo: WH, eye: q < 16 ? "smile" : "open", brow: q < 16 ? 0.4 : 0.9, look: q < 16 ? undefined : [0, 0.7] });
  c.restore();
  const l = line("verse1", 7), g0 = half(l, 0), g1 = half(l, 1);
  if (q < 16) sing(c, g0, p, { size: P ? fit(str(g0), "kaku", W * 0.9, 200) : 200, x: W / 2, y: H * (P ? 0.86 : 0.85), anim: "rise", fill: WH, stroke: INK, lw: 26 });
  else {
    sing(c, g1, p, { size: P ? fit(str(g1), "kaku", W * 0.9, 230) : 240, x: W / 2, y: H * (P ? 0.86 : 0.84), anim: "pop", fill: INK, stroke: WH, lw: 26 });
    const y = H - (row_ + 0.5) * r, x = dir ? W * (1 - fx) : W * fx;
    if (k < 1) {
      c.save();
      c.translate(x, y);
      c.rotate(-0.3);
      c.fillStyle = "#fff";
      c.strokeStyle = INK;
      c.lineWidth = 9;
      c.fillRect(-90, -r * 0.5, 180, r);
      c.strokeRect(-90, -r * 0.5, 180, r);
      c.fillStyle = "#2a6bff";
      c.fillRect(-40, -r * 0.5, 130, r);
      c.strokeRect(-40, -r * 0.5, 130, r);
      c.restore();
    }
  }
}

export function verse1(c, p, S) {
  const q = p - bar("verse1");
  if (q < 64) verseRoll(c, p, S);
  else if (q < 128) verseDaw(c, p, S);
  else if (q < 192) verseFiles(c, p, S);
  else if (q < 224) versePitch(c, p, S);
  else verseErase(c, p, S);
}
