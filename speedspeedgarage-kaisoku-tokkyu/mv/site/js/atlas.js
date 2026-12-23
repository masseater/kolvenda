export const RED = "#d8261b", BLUE = "#1f3fae", CREAM = "#f3e9d2", INK = "#0d1020";
export const LINES = [
  ["夜を抜け", [0, 2, 3, 4]], ["ネオンごと", [0, 1, 2, 3, 4]], ["飛び越えて", [0, 1, 2, 3, 4]], ["止まらない", [0, 1, 2, 3, 4]],
  ["窓の中", [0, 2, 3]], ["君の顔", [0, 2, 3]], ["流れてゆく", [0, 2, 3, 4, 4]], ["ままで", [0, 1, 2]],
  ["切り替えて", [0, 1, 2, 3, 4]], ["ポイントを", [0, 1, 2, 3, 4]], ["もう一度", [0, 1, 2, 4]], ["止まらない", [0, 1, 2, 3, 4]],
  ["走るほど", [0, 2, 3, 4]], ["遠くなる", [0, 2, 3, 4]], ["次の駅は", [0, 2, 3, 4]], ["ないよ", [0, 1, 2]],
];
const W = 2048, H = 4096;
const mk = (w, h) => Object.assign(document.createElement("canvas"), { width: w, height: h });
const cv = mk(W, H), g = cv.getContext("2d");
export const rect = {};
let cx = 0, cy = 0, row = 0;
const cell = (name, w, h, f) => {
  if (cx + w > W) (cx = 0), (cy += row + 8), (row = 0);
  g.save();
  g.translate(cx, cy);
  g.beginPath();
  g.rect(0, 0, w, h);
  g.clip();
  f(w, h);
  g.restore();
  rect[name] = [(cx + 1) / W, (cy + h - 1) / H, (cx + w - 1) / W, (cy + 1) / H];
  cx += w + 8;
  row = Math.max(row, h);
};
const font = (s, w = 800) => (g.font = `${w} ${s}px mp, sans-serif`);
const text = (s, x, y, size, col, { w = 800, a = "center", max = 1e9, sp = 0 } = {}) => {
  g.fillStyle = col;
  g.strokeStyle = col;
  g.lineJoin = "round";
  g.textAlign = a;
  g.textBaseline = "alphabetic";
  g.letterSpacing = sp + "px";
  font(size, w);
  const k = Math.min(1, max / g.measureText(s).width);
  g.save();
  g.translate(x, y + size * 0.37);
  g.scale(k, 1);
  g.fillText(s, 0, 0);
  g.lineWidth = size * 0.03;
  g.strokeText(s, 0, 0);
  g.restore();
  g.letterSpacing = "0px";
};
const fill = (c, x, y, w, h) => ((g.fillStyle = c), g.fillRect(x, y, w, h));
const dotc = mk(256, 16), dg = dotc.getContext("2d", { willReadFrequently: true });
export const dots = (c, s, x, y, cols, px, col, dim, shift = 0, alpha = null) => {
  dg.clearRect(0, 0, 256, 16);
  dg.font = "16px dot";
  dg.textBaseline = "alphabetic";
  dg.fillStyle = "#fff";
  const wd = [...s].length * 16, x0 = Math.floor((cols - wd) / 2) + shift;
  [...s].forEach((ch, i) => (!alpha || alpha[i] > 0) && dg.fillText(ch, x0 + i * 16, 14));
  const im = dg.getImageData(0, 0, cols, 16).data;
  for (let j = 0; j < 16; j++)
    for (let i = 0; i < cols; i++) {
      const on = im[(j * cols + i) * 4 + 3] > 110;
      c.fillStyle = on ? col : dim;
      c.beginPath();
      c.arc(x + (i + 0.5) * px, y + (j + 0.5) * px, px * (on ? 0.43 : 0.3), 0, 7);
      c.fill();
    }
};
const NAMES = [["今夜", "こんや", "", "途中"], ["途中", "とちゅう", "今夜", "寄道"], ["寄道", "よりみち", "途中", "約束"], ["約束", "やくそく", "寄道", "昨日"], ["昨日", "きのう", "約束", "車庫"], ["車庫", "しゃこ", "昨日", ""]];
const NEON = [["喫茶", RED, CREAM], ["麻雀", "#f6f0e0", BLUE], ["サウナ", BLUE, "#ffffff"], ["質", "#f2b61a", INK], ["ホテル", "#f6f0e0", RED], ["歯科", "#f6f0e0", "#1c6f5a"], ["酒場", INK, "#ff8a3c"], ["ビリヤード", "#1c6f5a", CREAM], ["薬", RED, "#ffffff"], ["カラオケ", "#f2b61a", RED], ["銭湯", BLUE, CREAM], ["中華", RED, "#f2b61a"]];
export const NEONS = NEON.map((n) => n[0]);
export const KANA = "か い そ く と っ きゅ う ま り せ ん しゃ こ ゆ き".split(" ");
const ADS = [
  (w, h) => (fill(BLUE, 0, 0, w, h), text("KESSLER", w / 2, h * 0.42, 76, CREAM, { w: 900, max: w * 0.86 }), text("連鎖する衝突", w / 2, h * 0.75, 34, CREAM)),
  (w, h) => (fill("#ffffff", 0, 0, w, h), fill(INK, 24, 24, w * 0.4, h - 48), text("仮歌さん", w * 0.72, h * 0.38, 50, INK, { max: w * 0.46 }), text("募集中", w * 0.72, h * 0.72, 40, RED)),
  (w, h) => (fill("#f2b61a", 0, 0, w, h), text("もう100円", w / 2, h * 0.5, 84, INK, { w: 900, max: w * 0.88 })),
  (w, h) => (fill(RED, 0, 0, w, h), text("1-5-3-6-2-4", w / 2, h * 0.4, 68, CREAM, { w: 900, max: w * 0.88 }), text("点火順序の講習会", w / 2, h * 0.76, 32, CREAM)),
  (w, h) => (fill(CREAM, 0, 0, w, h), text("あと二歩", w / 2, h * 0.42, 86, "#1c6f5a", { w: 900, max: w * 0.88 }), text("歩きやすい靴", w / 2, h * 0.79, 32, INK)),
  (w, h) => (fill(INK, 0, 0, w, h), text("444人待ち", w / 2, h * 0.5, 80, CREAM, { w: 900, max: w * 0.88 })),
];
export const buildAtlas = () => {
  g.clearRect(0, 0, W, H);
  LINES.forEach(([s], i) => i !== 11 && cell("L" + i, 1008, 212, (w, h) => {
    fill(i < 8 ? CREAM : INK, 0, 0, w, h);
    g.strokeStyle = i < 8 ? INK : CREAM;
    g.lineWidth = 6;
    g.strokeRect(13, 13, w - 26, h - 26);
    text(s, w / 2, h / 2, 150, i < 8 ? INK : CREAM, { w: 900, sp: 16, max: w - 90 });
  }));
  rect.L11 = rect.L3;
  NAMES.forEach(([n, k, p, q], i) => cell("S" + i, 640, 330, (w, h) => {
    fill("#f7f4ea", 0, 0, w, h);
    text(n, w / 2, 92, 124, INK, { w: 900, sp: 26 });
    text(k, w / 2, 182, 38, INK, { sp: 6 });
    fill(RED, 0, 222, w, 26);
    fill(INK, w / 2 - 15, 222, 30, 26);
    text(p, 28, 288, 40, INK, { a: "left" });
    text(q, w - 28, 288, 40, INK, { a: "right" });
  }));
  cell("front", 960, 128, (w, h) => (fill("#07070a", 0, 0, w, h), dots(g, "快速特急車庫", 0, 0, 120, 8, "#ffb45e", "#15110e")));
  cell("dead", 960, 128, (w, h) => (fill("#07070a", 0, 0, w, h), dots(g, "回送", 0, 0, 120, 8, "#ffb45e", "#15110e")));
  NEON.forEach(([s, bg, fg]) => cell("N" + s, 160, 640, (w, h) => {
    fill(bg, 0, 0, w, h);
    g.strokeStyle = fg;
    g.lineWidth = 7;
    g.strokeRect(12, 12, w - 24, h - 24);
    const c = [...s.replace(/ー/g, "｜")], st = Math.min(150, (h - 60) / c.length);
    c.forEach((ch, i) => text(ch, w / 2, h / 2 + (i - (c.length - 1) / 2) * st, Math.min(st * 0.86, 122), fg, { w: 900 }));
  }));
  KANA.forEach((s) => cell("K" + s, 160, 160, (w, h) => {
    fill("#f7f4ea", 0, 0, w, h);
    g.strokeStyle = INK;
    g.lineWidth = 8;
    g.strokeRect(4, 4, w - 8, h - 8);
    text(s, w / 2, h / 2, [...s].length > 1 ? 82 : 118, INK, { w: 900, max: 136 });
  }));
  ADS.forEach((f, i) => cell("A" + i, 400, 260, f));
  cell("care", 128, 128, (w, h) => {
    g.fillStyle = "#f2b61a";
    g.beginPath();
    g.arc(64, 64, 60, 0, 7);
    g.fill();
    text("ゆびに", 64, 48, 30, INK);
    text("注意", 64, 84, 34, INK);
  });
  cell("dot", 256, 256, (w, h) => {
    fill("#e9a90c", 0, 0, w, h);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      g.fillStyle = "#b97f04";
      g.beginPath();
      g.arc(34 + i * 64, 36 + j * 64, 19, 0, 7);
      g.fill();
      g.fillStyle = "#ffcb3d";
      g.beginPath();
      g.arc(32 + i * 64, 32 + j * 64, 17, 0, 7);
      g.fill();
    }
  });
  cell("lane", 420, 130, (w, h) => (fill(INK, 0, 0, w, h), text("3", 66, h / 2, 96, CREAM, { w: 900 }), text("番線 車庫方面", 122, h / 2, 42, CREAM, { a: "left" })));
  return cv;
};
const led = mk(1280, 256), lg = led.getContext("2d");
let ledKey = "";
export const drawLed = (rows) => {
  const key = JSON.stringify(rows);
  if (key === ledKey) return null;
  ledKey = key;
  lg.fillStyle = "#060608";
  lg.fillRect(0, 0, 1280, 256);
  rows.forEach((r, i) => {
    lg.save();
    lg.beginPath();
    lg.rect(0, i * 128, 1280, 128);
    lg.clip();
    dots(lg, r.s, 0, i * 128, 160, 8, r.c || "#ffb45e", "#17120f", r.x || 0, r.a);
    lg.restore();
  });
  return led;
};
