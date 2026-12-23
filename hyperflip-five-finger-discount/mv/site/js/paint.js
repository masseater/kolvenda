import { tex } from "./gfx.js";
import { rnd, TAU, clamp } from "./core.js";
export const K = { ink: "#15102b", white: "#fffdf5", zf: "#ff5a00", ks: "#1f4bff", uk: "#00a368", tr: "#ffc800", kc: "#f0142e", pink: "#ff4d9d", night: "#141a4a", sky: "#35c6ff" };
export const STRIPE = [K.zf, K.ks, K.uk, K.tr, K.kc];
export const F = { dela: '"dela"', potta: '"potta"', dot: '"dot16"', reg: '"reggae"', mur: '"mur"', ramp: '"rampart"', bar: '"ean"' };

export function text(c, s, x, y, size, o = {}) {
  c.save();
  c.font = `${size}px ${o.f || F.dela}`;
  c.textAlign = o.a || "center";
  c.textBaseline = o.b || "middle";
  c.lineJoin = "round";
  if (o.kern) c.letterSpacing = `${o.kern * size}px`;
  c.translate(x, y);
  if (o.r) c.rotate(o.r);
  if (o.sx || o.sy) c.scale(o.sx || 1, o.sy || 1);
  if (o.skew) c.transform(1, 0, o.skew, 1, 0, 0);
  if (o.w) {
    const w = c.measureText(s).width;
    if (w > o.w) c.scale(o.w / w, o.squash ? 1 : o.w / w);
  }
  for (const [col, lw, dx = 0, dy = 0] of o.st || []) {
    c.strokeStyle = col;
    c.lineWidth = lw * size * 2;
    c.strokeText(s, dx * size, dy * size);
  }
  if (o.c !== null) {
    c.fillStyle = o.c || K.ink;
    c.fillText(s, 0, 0);
  }
  c.restore();
}
export function down(c, s, x, y, size, o = {}) {
  const n = [...s], step = size * (o.lh || 1.02), k = o.h ? Math.min(1, o.h / (n.length * step)) : 1;
  const layers = [...(o.st || []).map((v) => ({ ...o, c: null, st: [v] })), { ...o, st: [] }];
  for (const l of layers)
    n.forEach((ch, i) => {
      const yy = y + (i + 0.5) * step * k;
      const bar = "ー〜（）()…".includes(ch);
      text(c, ch, x + (("ゃゅょっぁぃぅぇぉャュョッァィゥェォ、。".includes(ch) && size * 0.1) || 0), yy, size * k, { ...l, w: 0, r: bar ? Math.PI / 2 : 0, ...(bar && ch === "ー" ? { sy: -1 } : {}) });
    });
}
export function burst(c, x, y, r, n = 18, k = 0.8, rot = 0) {
  c.beginPath();
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * TAU + rot, q = i % 2 ? r * k : r;
    c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q);
  }
  c.closePath();
}
export function rays(c, x, y, r, n, col, rot = 0) {
  c.fillStyle = col;
  c.beginPath();
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + rot;
    c.moveTo(x, y);
    c.arc(x, y, r, a, a + TAU / n / 2);
  }
  c.fill();
}
export const rr = (c, x, y, w, h, r) => (c.beginPath(), c.roundRect(x, y, w, h, r));
export const disc = (c, x, y, r, ry = r, rot = 0) => (c.beginPath(), c.ellipse(x, y, r, ry, rot, 0, TAU));
const fill = (c, col) => ((c.fillStyle = col), c.fill());
const line = (c, col, w) => ((c.strokeStyle = col), (c.lineWidth = w), (c.lineJoin = c.lineCap = "round"), c.stroke());

export function handShape(c, x, y, s, fold = [0, 0, 0, 0, 0], cols = STRIPE, palm = K.white, edge = K.ink) {
  const f = [
    [-0.62, 0.12, -0.95, 0.5, 0.115],
    [-0.31, -0.28, -0.13, 0.62, 0.11],
    [-0.07, -0.36, -0.02, 0.7, 0.115],
    [0.17, -0.33, 0.09, 0.64, 0.11],
    [0.39, -0.2, 0.24, 0.5, 0.095],
  ];
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  c.lineCap = "round";
  const strokes = (extra, col) => {
    f.forEach(([fx, fy, a, l, w], i) => {
      const L = l * (1 - 0.72 * fold[i]);
      const bx = i ? fx * 0.94 : -0.3, by = i ? 0.1 : 0.42;
      c.strokeStyle = col || cols[i % cols.length];
      c.lineWidth = (w + extra) * 2;
      c.beginPath();
      c.moveTo(bx, by);
      c.lineTo(fx + Math.sin(a) * L * (i ? 1 : 0.35), fy - Math.cos(a) * L * (i ? 1 : 0.35));
      c.stroke();
    });
  };
  const pal = (e) => rr(c, -0.42 - e, -0.18 - e, 0.92 + e * 2, 0.95 + e * 2, 0.3 + e);
  strokes(0.045, edge);
  pal(0.045);
  c.fillStyle = edge;
  c.fill();
  strokes(0);
  pal(0);
  c.fillStyle = palm;
  c.fill();
  c.restore();
}
export function logo(c, x, y, s) {
  handShape(c, x, y, s);
}

const ART = {
  bowl(c, s, a, b) {
    c.beginPath();
    c.arc(0, 0, s, 0, Math.PI);
    fill(c, a);
    line(c, K.ink, s * 0.07);
    disc(c, 0, 0, s, s * 0.3);
    fill(c, b);
    line(c, K.ink, s * 0.07);
    for (let i = 0; i < 5; i++) {
      c.beginPath();
      c.moveTo(-s * 0.7 + i * s * 0.34, -s * 0.08);
      c.bezierCurveTo(-s * 0.5 + i * s * 0.34, s * 0.16, -s * 0.6 + i * s * 0.34, -s * 0.2, -s * 0.3 + i * s * 0.3, s * 0.1);
      line(c, "#fff0b0", s * 0.09);
    }
    disc(c, s * 0.45, -s * 0.05, s * 0.24, s * 0.13);
    fill(c, K.white);
    disc(c, s * 0.45, -s * 0.05, s * 0.11, s * 0.06);
    fill(c, "#ff9a00");
    for (const k of [-0.4, 0, 0.4]) {
      c.beginPath();
      c.moveTo(k * s, -s * 0.5);
      c.bezierCurveTo((k + 0.2) * s, -s * 0.7, (k - 0.2) * s, -s * 0.85, k * s, -s * 1.1);
      line(c, K.white, s * 0.08);
    }
  },
  round(c, s, a, b) {
    disc(c, 0, 0, s);
    fill(c, a);
    line(c, K.ink, s * 0.07);
    c.beginPath();
    c.arc(0, 0, s * 0.72, -2.6, -1.2);
    line(c, b, s * 0.14);
  },
  lemon(c, s, a, b) {
    disc(c, 0, 0, s);
    fill(c, a);
    line(c, K.ink, s * 0.07);
    disc(c, 0, 0, s * 0.82);
    fill(c, K.white);
    for (let i = 0; i < 8; i++) {
      const t = (i / 8) * TAU;
      c.beginPath();
      c.moveTo(Math.cos(t) * s * 0.1, Math.sin(t) * s * 0.1);
      c.arc(0, 0, s * 0.74, t - 0.31, t + 0.31);
      c.closePath();
      fill(c, b);
    }
  },
  onigiri(c, s, a) {
    c.beginPath();
    c.moveTo(0, -s);
    c.quadraticCurveTo(s * 0.35, -s, s * 0.6, -s * 0.4);
    c.lineTo(s * 0.98, s * 0.45);
    c.quadraticCurveTo(s, s * 0.8, s * 0.6, s * 0.8);
    c.lineTo(-s * 0.6, s * 0.8);
    c.quadraticCurveTo(-s, s * 0.8, -s * 0.98, s * 0.45);
    c.lineTo(-s * 0.6, -s * 0.4);
    c.quadraticCurveTo(-s * 0.35, -s, 0, -s);
    fill(c, K.white);
    line(c, K.ink, s * 0.07);
    c.fillStyle = "#1d2a1c";
    c.fillRect(-s * 0.34, s * 0.12, s * 0.68, s * 0.68);
    disc(c, 0, -s * 0.3, s * 0.17);
    fill(c, a);
  },
  drop(c, s, a, b) {
    c.beginPath();
    c.moveTo(0, -s * 1.15);
    c.bezierCurveTo(s * 0.3, -s * 0.5, s * 0.85, -s * 0.1, s * 0.85, s * 0.3);
    c.arc(0, s * 0.3, s * 0.85, 0, Math.PI);
    c.bezierCurveTo(-s * 0.85, -s * 0.1, -s * 0.3, -s * 0.5, 0, -s * 1.15);
    fill(c, a);
    line(c, K.ink, s * 0.07);
    c.beginPath();
    c.arc(0, s * 0.3, s * 0.55, 1.9, 2.9);
    line(c, b, s * 0.13);
  },
  wave(c, s, a, b) {
    for (let k = 0; k < 3; k++) {
      c.beginPath();
      for (let i = 0; i <= 40; i++) c.lineTo(-s * 1.3 + (i / 40) * s * 2.6, (k - 1) * s * 0.55 + Math.sin((i / 40) * TAU * 2) * s * 0.24);
      line(c, K.ink, s * 0.34);
      line(c, k % 2 ? b : a, s * 0.2);
    }
  },
  choco(c, s, a, b) {
    c.save();
    c.rotate(-0.25);
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 2; j++) {
        rr(c, -s + i * s * 0.68, -s * 0.66 + j * s * 0.68, s * 0.64, s * 0.64, s * 0.08);
        fill(c, a);
        line(c, K.ink, s * 0.06);
        rr(c, -s * 0.88 + i * s * 0.68, -s * 0.54 + j * s * 0.68, s * 0.4, s * 0.4, s * 0.05);
        fill(c, b);
      }
    c.restore();
  },
  toast(c, s, a, b) {
    rr(c, -s * 0.8, -s * 0.55, s * 1.6, s * 1.35, s * 0.18);
    fill(c, a);
    line(c, K.ink, s * 0.07);
    disc(c, -s * 0.42, -s * 0.5, s * 0.48, s * 0.42);
    fill(c, a);
    disc(c, s * 0.42, -s * 0.5, s * 0.48, s * 0.42);
    fill(c, a);
    rr(c, -s * 0.6, -s * 0.4, s * 1.2, s * 1.0, s * 0.12);
    fill(c, b);
  },
  bean(c, s, a, b) {
    for (const [x, y, r] of [[-0.5, 0.2, 0.3], [0.35, -0.3, -0.5], [0.45, 0.45, 0.9], [-0.25, -0.5, 1.4]]) {
      disc(c, x * s, y * s, s * 0.42, s * 0.29, r);
      fill(c, a);
      line(c, K.ink, s * 0.06);
      disc(c, (x - 0.08) * s, (y - 0.08) * s, s * 0.13, s * 0.06, r);
      fill(c, b);
    }
  },
  pud(c, s, a, b) {
    c.beginPath();
    c.moveTo(-s * 0.55, -s * 0.5);
    c.lineTo(s * 0.55, -s * 0.5);
    c.lineTo(s * 0.85, s * 0.6);
    c.lineTo(-s * 0.85, s * 0.6);
    c.closePath();
    fill(c, a);
    line(c, K.ink, s * 0.07);
    c.beginPath();
    c.moveTo(-s * 0.55, -s * 0.5);
    c.lineTo(s * 0.55, -s * 0.5);
    c.lineTo(s * 0.66, -s * 0.08);
    c.quadraticCurveTo(s * 0.4, s * 0.16, s * 0.2, -s * 0.05);
    c.quadraticCurveTo(-s * 0.1, s * 0.3, -s * 0.3, -s * 0.02);
    c.quadraticCurveTo(-s * 0.5, s * 0.1, -s * 0.66, -s * 0.08);
    c.closePath();
    fill(c, b);
    disc(c, 0, s * 0.62, s * 1.05, s * 0.16);
    line(c, K.ink, s * 0.07);
  },
};
export const GOODS = [
  ["あー麺", "#e8122b", "#ffd400", "bowl", "#fff", "#ffb020"], ["サイドチェ飲", "#1f4bff", "#fffdf5", "wave", "#35c6ff", "#fff"], ["BPM茶", "#0b8a4a", "#e9f56b", "drop", "#c8e04a", "#fff"], ["808プリン", "#ffcf3a", "#6b2a00", "pud", "#ffe27a", "#8a3a00"],
  ["重低音カレー", "#3a1200", "#ffb400", "bowl", "#fff", "#b35a00"], ["ハイハッ糖", "#ffe9f3", "#ff2d7e", "round", "#ffd1e3", "#fff"], ["キック豆", "#7a4a12", "#ffe9a8", "bean", "#d99a3a", "#fff"], ["無音ガム", "#fffdf5", "#15102b", "", "", ""],
  ["ディレイのど飴", "#ff7a00", "#fffdf5", "round", "#ffcf3a", "#fff"], ["歪みソース", "#15102b", "#ff3b1f", "wave", "#ff3b1f", "#ffd400"], ["デチュー煮", "#c4e8ff", "#16309a", "pud", "#ff8f5a", "#c43a12"], ["裏拍せんべい", "#f2d6a2", "#5a1f00", "round", "#c9792b", "#ffe0a0"],
  ["ワブ昆布", "#0e3b2e", "#b6f06a", "wave", "#2aa06a", "#b6f06a"], ["サンプリングのり弁", "#1d2a1c", "#fffdf5", "onigiri", "#f0142e", ""], ["ループ大福", "#ffc4d8", "#8a0f3c", "round", "#fffdf5", "#ffc4d8"], ["休符クッキー", "#9a5a1e", "#fff3d6", "round", "#d99a4e", "#fff"],
  ["テープ醤油", "#5a0f0f", "#ffe08a", "drop", "#2a0a0a", "#ff8a5a"], ["左パン", "#ff4d4d", "#fffdf5", "toast", "#c9792b", "#ffe9b8"], ["右パン", "#2d6bff", "#fffdf5", "toast", "#c9792b", "#ffe9b8"], ["ステレオ牛乳", "#e4f4ff", "#1f4bff", "drop", "#fffdf5", "#bfe4ff"],
  ["位相コーラ", "#d1001f", "#fffdf5", "round", "#3a0a0a", "#fff"], ["低域ゼリー", "#4a1f8a", "#d9c2ff", "pud", "#8a4ae0", "#c79bff"], ["高域ソーダ", "#00b7e6", "#fffdf5", "lemon", "#7fe6ff", "#d6f8ff"], ["クリップ注意", "#ffd400", "#15102b", "wave", "#15102b", "#ff3b1f"],
  ["コンプレッ酢", "#f7f1c8", "#9a7a00", "drop", "#e8d25a", "#fff"], ["ノイズナッツ", "#2b2b2b", "#e8e8e8", "bean", "#e0a45a", "#fff"], ["グリッチョコ", "#45170a", "#00ffc8", "choco", "#7a3216", "#9a4a26"], ["フィルター珈琲", "#2a1a12", "#e8c48a", "drop", "#5a3018", "#e8c48a"],
  ["三連ヨーグルト", "#ffffff", "#0077d9", "pud", "#ffffff", "#9ad2ff"], ["アシッドレモン", "#fff14a", "#0b8a4a", "lemon", "#ffe000", "#ffe84a"], ["半音チーズ", "#ffb300", "#8a2a00", "round", "#ffd95a", "#fff"], ["ミュート餅", "#e8e4da", "#8a8478", "round", "#ffffff", "#e8e4da"],
  ["バスドラム缶", "#c2410c", "#fffdf5", "round", "#ffb347", "#fff"], ["転調ゼリー", "#ff5fa2", "#fffdf5", "pud", "#ffb0d0", "#ff2d7e"], ["シン蜜", "#ffb000", "#4a1f00", "drop", "#ffd95a", "#fff"], ["残響昆布茶", "#1c4a3a", "#e6e0a8", "wave", "#7ac29a", "#e6e0a8"],
  ["早送りうどん", "#fffdf5", "#e8122b", "bowl", "#e8122b", "#ffe9a8"], ["ミックス粉", "#ffe9c9", "#c2410c", "choco", "#f0c27a", "#ffe0b0"], ["ゼロ円水", "#dff6ff", "#0090d0", "drop", "#8adfff", "#fff"], ["マスターど〜なつ", "#ff9ac1", "#5a1f00", "round", "#c9792b", "#ff9ac1"],
];
export function good(c, i, w, h) {
  const [name, a, b, art, x, y] = GOODS[i % GOODS.length], v = i % 5, s = Math.min(w, h);
  c.save();
  c.beginPath();
  c.rect(0, 0, w, h);
  c.clip();
  c.fillStyle = a;
  c.fillRect(0, 0, w, h);
  c.save();
  c.globalAlpha = 0.28;
  if (v === 0) rays(c, w / 2, h * 0.62, w * 1.2, 14, b);
  if (v === 1) for (let k = 0; k < 9; k++) (c.fillStyle = b), c.fillRect(0, k * h * 0.13, w, h * 0.055);
  if (v === 2) for (let k = 0; k < 40; k++) disc(c, ((k % 7) + (Math.floor(k / 7) % 2) / 2) * w * 0.17, Math.floor(k / 7) * h * 0.19, w * 0.035), fill(c, b);
  if (v === 3) {
    c.globalAlpha = 1;
    c.fillStyle = b;
    c.beginPath();
    c.moveTo(0, h * 0.7);
    c.quadraticCurveTo(w / 2, h * 0.5, w, h * 0.72);
    c.lineTo(w, h);
    c.lineTo(0, h);
    c.fill();
  }
  c.restore();
  const n = [...name].length, edge = a === "#fffdf5" || a === "#ffffff" ? K.ink : a;
  const vert = n <= 5 && i % 3 === 1;
  if (art) {
    c.save();
    c.translate(vert ? w * 0.34 : w * 0.5, h * 0.66);
    ART[art](c, s * (vert ? 0.23 : 0.25), x, y);
    c.restore();
  }
  const f = [F.dela, F.potta, F.reg, F.dela, F.mur][(i * 3) % 5];
  const st = [[b === "#fffdf5" ? K.ink : K.white, 0.1], [edge, 0.05]];
  if (!art) text(c, name, w / 2, h / 2, s * 0.19, { f: F.mur, c: b, w: w * 0.8 });
  else if (vert) down(c, name, w * 0.79, h * 0.05, s * 0.25, { f, c: b, st, h: h * 0.9 });
  else if (n > 5) {
    const cut = { サンプリングのり弁: 6, 重低音カレー: 3, "マスターど〜なつ": 4, 裏拍せんべい: 2, 早送りうどん: 3, フィルター珈琲: 5, バスドラム缶: 3, ステレオ牛乳: 4, クリップ注意: 4, アシッドレモン: 4, 三連ヨーグルト: 2, サイドチェ飲: 3, コンプレッ酢: 5, グリッチョコ: 6, ノイズナッツ: 3, ディレイのど飴: 4, 休符クッキー: 2, 残響昆布茶: 2 }[name] || Math.ceil(n / 2);
    if (cut >= n) text(c, name, w / 2, h * 0.2, s * 0.3, { f, c: b, st, w: w * 0.92 });
    else {
      text(c, [...name].slice(0, cut).join(""), w * 0.5, h * 0.14, s * 0.2, { f, c: b, st, w: w * 0.92 });
      text(c, [...name].slice(cut).join(""), w * 0.5, h * 0.34, s * 0.21, { f, c: b, st, w: w * 0.92 });
    }
  } else text(c, name, w / 2, h * 0.22, s * 0.28, { f, c: b, st, w: w * 0.9 });
  if (i % 4 === 2) {
    burst(c, w * 0.84, h * 0.86, s * 0.14, 14, 0.82);
    fill(c, "#ffef3a");
    text(c, "新", w * 0.84, h * 0.865, s * 0.13, { f: F.mur, c: "#e8122b" });
  }
  c.restore();
}
export const SHEET = 8;
let sheetTex;
export const sheet = () => (sheetTex ||= tex(2048, 2048, (c, w) => {
  const s = w / SHEET;
  for (let i = 0; i < SHEET * SHEET; i++) {
    c.save();
    c.translate((i % SHEET) * s, Math.floor(i / SHEET) * s);
    good(c, i, s, s);
    c.restore();
  }
}));
export const cell = (i) => {
  const k = i % (SHEET * SHEET), s = 1 / SHEET, e = 0.004;
  return [(k % SHEET) * s + e, 1 - (Math.floor(k / SHEET) + 1) * s + e, s - 2 * e, s - 2 * e];
};

export function hero(c, k, w, h) {
  c.save();
  if (k === 0) {
    c.fillStyle = "#16121c";
    c.fillRect(0, 0, w, h);
    c.fillStyle = K.zf;
    c.fillRect(0, h * 0.36, w, h * 0.3);
    for (let i = -2; i < 14; i++) {
      c.beginPath();
      c.moveTo(i * w * 0.1, h);
      c.lineTo(i * w * 0.1 + w * 0.05, h);
      c.lineTo(i * w * 0.1 + w * 0.12, h * 0.92);
      c.lineTo(i * w * 0.1 + w * 0.07, h * 0.92);
      fill(c, K.zf);
    }
    text(c, "ZÜNDFOLGE", w / 2, h * 0.13, h * 0.115, { c: K.white, w: w * 0.88, squash: 1 });
    text(c, "点火順序オイル", w / 2, h * 0.27, h * 0.08, { f: F.mur, c: K.zf, w: w * 0.84 });
    text(c, "153624", w / 2, h * 0.515, h * 0.25, { c: "#16121c", w: w * 0.92, squash: 1 });
    text(c, "155 BPM / 直列6気筒用", w / 2, h * 0.74, h * 0.055, { f: F.mur, c: K.white, w: w * 0.84 });
    text(c, "4 L", w * 0.5, h * 0.84, h * 0.08, { c: K.white });
  }
  if (k === 1) {
    c.fillStyle = K.ks;
    c.fillRect(0, 0, w, h);
    rays(c, w / 2, h * 0.6, w, 20, "#123ad8");
    for (let i = 0; i < 30; i++) disc(c, rnd(i, 1) * w, rnd(i, 2) * h, w * 0.006 + rnd(i, 3) * w * 0.006), fill(c, K.white);
    disc(c, w / 2, h * 0.66, w * 0.25);
    fill(c, "#ffcf5a");
    line(c, K.ink, w * 0.014);
    c.beginPath();
    c.arc(w / 2, h * 0.66, w * 0.19, 2.6, 4.1);
    line(c, K.white, w * 0.025);
    for (const r of [0.42, 0.34]) {
      c.beginPath();
      c.ellipse(w / 2, h * 0.66, w * r, w * r * 0.34, -0.35, -0.35, 3.5);
      line(c, r > 0.4 ? K.white : "#8fd0ff", w * 0.022);
    }
    for (let i = 0; i < 9; i++) {
      const a = -0.2 + i * 0.42, X = Math.cos(a) * w * 0.42, Y = Math.sin(a) * w * 0.143, r = -0.35;
      c.save();
      c.translate(w / 2 + X * Math.cos(r) - Y * Math.sin(r), h * 0.66 + X * Math.sin(r) + Y * Math.cos(r));
      c.rotate(i * 1.3);
      c.fillStyle = i % 2 ? "#ffcf5a" : K.white;
      c.strokeStyle = K.ink;
      c.lineWidth = w * 0.008;
      c.fillRect(-w * 0.025, -w * 0.016, w * 0.05, w * 0.032);
      c.strokeRect(-w * 0.025, -w * 0.016, w * 0.05, w * 0.032);
      c.restore();
    }
    text(c, "KESSLER", w / 2, h * 0.17, h * 0.15, { c: K.white, w: w * 0.86, squash: 1, st: [[K.ink, 0.07]] });
    text(c, "ケスラーチップス", w / 2, h * 0.315, h * 0.08, { f: F.reg, c: "#ffef3a", w: w * 0.84, st: [[K.ink, 0.09]] });
    text(c, "連鎖衝突しお味  174g", w / 2, h * 0.93, h * 0.045, { f: F.mur, c: K.white, w: w * 0.84 });
  }
  if (k === 2) {
    c.fillStyle = "#fbf1d6";
    c.fillRect(0, 0, w, h);
    c.fillStyle = K.uk;
    c.fillRect(0, 0, w, h * 0.3);
    c.fillRect(0, h * 0.9, w, h * 0.1);
    text(c, "N29", w / 2, h * 0.17, h * 0.21, { c: "#fbf1d6", w: w * 0.86 });
    c.save();
    c.translate(w * 0.5, h * 0.6);
    const s = w * 0.0042;
    c.scale(s, s);
    rr(c, -88, -62, 176, 118, 14);
    fill(c, K.uk);
    line(c, K.ink, 6);
    for (let r = 0; r < 2; r++)
      for (let i = 0; i < 5; i++) {
        rr(c, -78 + i * 32, -50 + r * 50, 26, 28, 4);
        fill(c, i === 2 ? "#ffef9a" : "#ffe08a");
        line(c, K.ink, 4);
      }
    for (const x of [-50, 50]) {
      disc(c, x, 58, 19);
      fill(c, K.ink);
      disc(c, x, 58, 8);
      fill(c, "#fbf1d6");
    }
    c.restore();
    text(c, "ナイトバス", w / 2, h * 0.375, h * 0.07, { f: F.potta, c: "#0a5a3c", w: w * 0.86 });
    text(c, "ミルクティー", w / 2, h * 0.82, h * 0.085, { f: F.potta, c: "#8a4a1a", w: w * 0.86 });
    text(c, "134 ml増量", w / 2, h * 0.95, h * 0.045, { f: F.mur, c: "#fbf1d6", w: w * 0.8 });
  }
  if (k === 3) {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#1b1f6b");
    g.addColorStop(0.4, "#ff5a7a");
    g.addColorStop(0.72, "#ffc800");
    g.addColorStop(1, "#ffe98a");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    for (let r = 0; r < 2; r++) {
      const x = w * (0.25 + r * 0.5);
      disc(c, x, h * 0.74, w * 0.12);
      fill(c, K.white);
      rays(c, x, h * 0.74, w * 0.2, 16, "#fffdf588");
      down(c, "冬至ゆず", x, h * 0.06, w * 0.13, { f: F.reg, c: K.white, st: [["#1b1f6b", 0.12]], h: h * 0.6 });
      text(c, "After the Longest Night", x, h * 0.93, h * 0.05, { f: F.mur, c: "#1b1f6b", w: w * 0.42 });
    }
  }
  if (k === 4) {
    c.clearRect(0, 0, w, h);
    text(c, "灯油", w / 2, h * 0.52, w * 0.44, { f: F.dela, c: K.white, w: w * 0.92 });
    text(c, "KEROSENE", w / 2, h * 0.77, h * 0.1, { c: K.white, w: w * 0.86, squash: 1 });
    text(c, "CHOIR", w / 2, h * 0.89, h * 0.1, { c: "#ffd400", w: w * 0.86, squash: 1 });
  }
  c.restore();
}
export const HERO = [
  { name: "ZÜNDFOLGE 153624", jp: "点火順序オイル", yen: 155, col: K.zf },
  { name: "KESSLER", jp: "ケスラーチップス", yen: 174, col: K.ks },
  { name: "N29", jp: "ナイトバスミルクティー", yen: 134, col: K.uk },
  { name: "After the Longest Night", jp: "冬至ゆず", yen: 138, col: K.tr },
  { name: "Kerosene Choir", jp: "灯油", yen: 110, col: K.kc },
];

export function bars(c, x, y, w, h, seed = 185, col = K.ink) {
  c.fillStyle = col;
  let k = 0, u = 0;
  const v = [];
  while (u < 95) {
    const a = 1 + Math.floor(rnd(k, seed) * 3), b = 1 + Math.floor(rnd(k, seed + 9) * 2.4);
    v.push([u, a]);
    u += a + b;
    k++;
  }
  for (const [a, b] of v) c.fillRect(x + (a / 95) * w, y, (b / 95) * w, h);
}
export { fill, line, ART };
