import { MAP, ground, on, TAU, path } from "./core.js";
import { TOWER, BRIDGE, HOME } from "./model.js";
import { GLYPHS } from "./film.js";
export const chart = (small) => {
  const c = document.createElement("canvas"), k = small ? 21.333 : 42.667;
  c.width = Math.round(96 * k);
  c.height = Math.round(48 * k);
  const x = c.getContext("2d");
  x.scale(k, -k);
  x.translate(0, -48);
  const ink = "#2b2a3d", mag = "#a80f74";
  const txt = (s, px, py, size, font, o = {}) => {
    x.save();
    x.translate(px, py);
    x.scale(1, -1);
    x.rotate(o.r || 0);
    x.font = `${size * 20}px ${font}`;
    x.scale(0.05, 0.05);
    x.fillStyle = o.c || ink;
    x.globalAlpha = o.a ?? 1;
    x.textAlign = o.al || "center";
    x.textBaseline = "middle";
    if (o.sp && "letterSpacing" in x) x.letterSpacing = `${o.sp * 20}px`;
    x.fillText(s, 0, 0);
    x.restore();
  };
  x.lineWidth = 0.035;
  x.strokeStyle = ink;
  x.globalAlpha = 0.34;
  for (let i = 8; i < 96; i += 8) x.strokeRect(i, -1, 0.0001, 50);
  for (let i = 8; i < 48; i += 8) x.strokeRect(-1, i, 98, 0.0001);
  x.globalAlpha = 1;
  const seen = [];
  for (let j = 0; j < 31; j++) for (let i = 0; i < 62; i++) {
    const px = (i + 0.5 + (j % 2 ? 0.5 : 0)) * 1.55 + Math.sin(i * 7.3 + j * 3.1) * 0.3, py = (j + 0.5) * 1.55 + Math.sin(i * 2.7 + j * 9.1) * 0.3, h = ground(px, py);
    if (h > 2.4 || px > 95 || (px > 3 && px < 15.5 && py > 34 && py < 46.5)) continue;
    const v = Math.abs(-3 - h), m = Math.floor(v), f = Math.floor((v % 1) * 10), dry = h > -3;
    txt(String(m), px, py, 0.72, "bod", { al: "right", a: 0.86 });
    if (v < 9) txt(String(f), px + 0.04, py - 0.17, 0.46, "bod", { al: "left", a: 0.86 });
    if (dry) x.fillStyle = ink, x.fillRect(px - 0.36, py - 0.42, 0.42, 0.045);
  }
  const rose = (cx, cy, r) => {
    x.strokeStyle = mag;
    x.fillStyle = mag;
    for (const [q, n, l, m] of [[r, 180, 0.16, 10], [r * 0.7, 120, 0.12, 10]]) {
      x.lineWidth = 0.04;
      x.beginPath();
      x.arc(cx, cy, q, 0, TAU);
      x.stroke();
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU + (q < r ? 0.13 : 0), w = i % m === 0 ? l * 2.4 : i % 5 === 0 ? l * 1.6 : l;
        x.beginPath();
        x.moveTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q);
        x.lineTo(cx + Math.cos(a) * (q - w), cy + Math.sin(a) * (q - w));
        x.stroke();
      }
    }
    for (let i = 0; i < 4; i++) {
      const a = (i * TAU) / 4 + TAU / 4, p = [Math.cos(a), Math.sin(a)], n = [-p[1], p[0]], l = i ? r * 0.55 : r * 1.14;
      x.beginPath();
      x.moveTo(cx + p[0] * l, cy + p[1] * l);
      x.lineTo(cx + n[0] * 0.26, cy + n[1] * 0.26);
      x.lineTo(cx, cy);
      x.fill();
      x.lineWidth = 0.05;
      x.beginPath();
      x.moveTo(cx + p[0] * l, cy + p[1] * l);
      x.lineTo(cx - n[0] * 0.26, cy - n[1] * 0.26);
      x.lineTo(cx, cy);
      x.stroke();
    }
  };
  rose(9.2, 40.2, 4.6);
  txt("Slack Water", 69.5, 9.4, 6.2, "bod", { c: ink });
  x.fillStyle = ink;
  x.fillRect(57, 5.3, 25, 0.08);
  txt("潮止まり", 60.0, 3.8, 1.5, "zen", { al: "center" });
  txt("水深と干出の高さはメートル", 74.2, 3.8, 1.0, "zen", {});
  txt("出船町", 91.6, 31.0, 1.05, "zen");
  txt("潮見橋", BRIDGE.x + 0.9, BRIDGE.y + 3.5, 0.8, "zen");
  txt("わすれ瀬", 66.5, 38.0, 1.2, "zen");
  txt("親島", 53.0, 17.6, 0.85, "zen");
  txt("子島", 45.4, 27.4, 0.75, "zen");
  txt("帰灯台", TOWER.x + 2.6, TOWER.y + 2.7, 0.9, "zen");
  txt("Fl 2.76s", TOWER.x + 2.6, TOWER.y + 1.6, 0.72, "bod", { c: mag });
  txt("待ち洲", 13.2, 13.6, 1.25, "zen");
  txt("沖ノ瀬", 6.6, 31.6, 0.95, "zen");
  x.strokeStyle = mag;
  x.fillStyle = mag;
  x.beginPath();
  x.ellipse(TOWER.x - 0.55, TOWER.y - 0.75, 0.75, 0.26, 0.95, 0, TAU);
  x.fill();
  const star = (cx, cy, r) => {
    x.fillStyle = ink;
    x.beginPath();
    for (let i = 0; i < 10; i++) x.lineTo(cx + Math.cos(i * 0.6283 + 1.5708) * (i % 2 ? r * 0.42 : r), cy + Math.sin(i * 0.6283 + 1.5708) * (i % 2 ? r * 0.42 : r));
    x.fill();
  };
  star(TOWER.x, TOWER.y, 0.42);
  return c;
};
export const atlas = () => {
  const c = document.createElement("canvas"), s = 448;
  c.width = s * 4;
  c.height = s * 3;
  const x = c.getContext("2d");
  x.fillStyle = "#000";
  x.fillRect(0, 0, c.width, c.height);
  x.fillStyle = "#fff";
  x.strokeStyle = "#fff";
  x.lineJoin = "round";
  x.lineWidth = s * 0.016;
  x.textAlign = "center";
  x.textBaseline = "alphabetic";
  x.font = `${s * 0.92}px kai`;
  GLYPHS.forEach((g, i) => {
    const m = x.measureText(g), cx = ((i % 4) + 0.5) * s, cy = (Math.floor(i / 4) + 0.5) * s, y = cy + (m.fontBoundingBoxAscent ? (s * 0.92 * 0.76) / 2 : s * 0.35);
    x.strokeText(g, cx, y);
    x.fillText(g, cx, y);
  });
  return c;
};
