import { paint, page } from "./gl.js";
export const C = { ink: "#17101f", cloth: "#fbf6e9", warm: "#efe3c8", lime: "#c4ef00", green: "#12a63f", deep: "#066b3a", yel: "#ffe100", org: "#ff7a00", red: "#ee1c25", pink: "#ff1f8f", rose: "#ff7ac0", wine: "#a3085a", blue: "#1747e0", sky: "#00b4ea", navy: "#14206b", aqua: "#7be3f2", grey: "#8c8798", dark: "#3a3346" };
let S = 1;
const rnd = () => ((S = (S * 16807) % 2147483647), S / 2147483647);
const seed = (n) => (S = (n * 7919 + 13) % 2147483647 || 1);
const arc = (out, x0, y0, rx, ry, big, sweep, x, y) => {
  const dx = (x0 - x) / 2, dy = (y0 - y) / 2, L = (dx * dx) / (rx * rx) + (dy * dy) / (ry * ry), g = L > 1 ? Math.sqrt(L) : 1;
  rx *= g;
  ry *= g;
  const q = Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * dy * dy - ry * ry * dx * dx) / (rx * rx * dy * dy + ry * ry * dx * dx))) * (big === sweep ? -1 : 1);
  const ax = (q * rx * dy) / ry, ay = (-q * ry * dx) / rx, cx = ax + (x0 + x) / 2, cy = ay + (y0 + y) / 2;
  const a = Math.atan2((dy - ay) / ry, (dx - ax) / rx), b = Math.atan2((-dy - ay) / ry, (-dx - ax) / rx);
  let d = b - a;
  if (sweep && d <= 0) d += 6.283185;
  if (!sweep && d >= 0) d -= 6.283185;
  for (let i = 1; i <= 36; i++) out.push([cx + Math.cos(a + (d * i) / 36) * rx, cy + Math.sin(a + (d * i) / 36) * ry]);
};
const ARGS = { M: 2, L: 2, Q: 4, C: 6, S: 4, A: 7, Z: 0 };
const outline = (d) => {
  const T = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g), subs = [];
  let i = 0, c = "", x = 0, y = 0, kx = 0, ky = 0, p = null;
  while (i < T.length) {
    if (/[a-zA-Z]/.test(T[i])) c = T[i++];
    const U = c.toUpperCase(), rel = c !== U, n = ARGS[U], v = T.slice(i, i + n).map(Number);
    i += n;
    if (rel) for (let j = 0; j < n; j++) v[j] += j % 2 ? y : x;
    if (U === "M") (p = [[v[0], v[1]]]), subs.push(p);
    else if (U === "L") p.push([v[0], v[1]]);
    else if (U === "Z") {
      p.closed = true;
      p.push([...p[0]]);
      continue;
    } else if (U === "A") arc(p, x, y, v[0], v[1], v[3], v[4], v[5], v[6]);
    else {
      const w = U === "S" ? [2 * x - kx, 2 * y - ky, ...v] : v, m = 14;
      for (let j = 1; j <= m; j++) {
        const t = j / m, s = 1 - t;
        p.push(U === "Q" ? [s * s * x + 2 * s * t * w[0] + t * t * w[2], s * s * y + 2 * s * t * w[1] + t * t * w[3]] : [s ** 3 * x + 3 * s * s * t * w[0] + 3 * s * t * t * w[2] + t ** 3 * w[4], s ** 3 * y + 3 * s * s * t * w[1] + 3 * s * t * t * w[3] + t ** 3 * w[5]]);
      }
      if (U !== "Q") (kx = w[2]), (ky = w[3]);
    }
    [x, y] = p[p.length - 1];
  }
  return subs;
};
const samples = (d, step) =>
  outline(d).map((p) => {
    const at = [0];
    for (let i = 1; i < p.length; i++) at.push(at[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
    const L = at[at.length - 1], n = Math.max(2, Math.ceil(L / step)), a = [];
    for (let i = 0, j = 1; i <= n; i++) {
      const s = (L * i) / n;
      while (j < p.length - 1 && at[j] < s) j++;
      const k = (s - at[j - 1]) / (at[j] - at[j - 1] || 1);
      a.push([p[j - 1][0] + (p[j][0] - p[j - 1][0]) * k, p[j - 1][1] + (p[j][1] - p[j - 1][1]) * k]);
    }
    a.closed = p.closed;
    return a;
  });
export const brush = (g, d, w, col = C.ink, taper = 0.5) => {
  g.fillStyle = col;
  for (const p of samples(d, Math.max(1.5, w * 0.55))) {
    const n = p.length, L = [], R = [];
    let a = rnd() * 9, b = rnd() * 9;
    for (let i = 0; i < n; i++) {
      const q = p[Math.max(0, i - 1)], r = p[Math.min(n - 1, i + 1)], dx = r[0] - q[0], dy = r[1] - q[1], m = Math.hypot(dx, dy) || 1, k = i / (n - 1);
      const end = p.closed ? 1 : Math.min(1, taper + (1 - taper) * Math.min(k, 1 - k) * 6);
      const ww = (w / 2) * end * (1 + 0.2 * Math.sin(a + i * 0.33) + 0.13 * Math.sin(b + i * 0.9));
      L.push([p[i][0] - (dy / m) * ww, p[i][1] + (dx / m) * ww]);
      R.push([p[i][0] + (dy / m) * ww, p[i][1] - (dx / m) * ww]);
    }
    g.beginPath();
    L.concat(R.reverse()).forEach((q, i) => (i ? g.lineTo(...q) : g.moveTo(...q)));
    g.closePath();
    g.fill();
    if (p.closed) {
      g.beginPath();
      g.arc(p[0][0], p[0][1], w * 0.52, 0, 7);
      g.fill();
    }
  }
};
const bbox = (d) => {
  const a = samples(d, 12).flat(), x = a.map((p) => p[0]), y = a.map((p) => p[1]);
  return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)];
};
const grad = (g, b, c, ang = 90) => {
  if (!Array.isArray(c)) return c;
  const a = (ang * Math.PI) / 180, cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, r = (Math.abs(Math.cos(a)) * (b[2] - b[0]) + Math.abs(Math.sin(a)) * (b[3] - b[1])) / 2;
  const G = g.createLinearGradient(cx - Math.cos(a) * r, cy - Math.sin(a) * r, cx + Math.cos(a) * r, cy + Math.sin(a) * r);
  c.forEach((k, i) => G.addColorStop(c.length < 2 ? 0 : i / (c.length - 1), k));
  return G;
};
export const shape = (g, d, o) => {
  const P = new Path2D(d);
  if (o.f) {
    g.fillStyle = grad(g, o.box || bbox(d), o.f, o.a);
    g.fill(P);
  }
  if (o.air || o.streak) {
    g.save();
    g.clip(P);
    if (o.air) {
      g.strokeStyle = o.air;
      g.lineJoin = "round";
      g.globalAlpha = 0.1;
      const m = o.aw || 26;
      for (let i = 1; i <= 7; i++) {
        g.lineWidth = (m * i) / 7;
        g.stroke(P);
      }
    }
    if (o.streak) {
      const b = bbox(d);
      g.globalAlpha = 0.16;
      for (let i = 0; i < o.streak; i++) {
        const y = b[1] + (b[3] - b[1]) * rnd();
        brush(g, `M${b[0]} ${y} C${b[0] + (b[2] - b[0]) * 0.3} ${y + 8 * (rnd() - 0.5)} ${b[0] + (b[2] - b[0]) * 0.6} ${y + 8 * (rnd() - 0.5)} ${b[2]} ${y}`, 2 + rnd() * 5, rnd() > 0.5 ? "#fff" : C.ink, 0.1);
      }
    }
    g.restore();
  }
  if (o.w) brush(g, d, o.w, o.ink || C.ink, o.taper);
};
const circ = (x, y, r, k = r) => `M${x - r} ${y} A${r} ${k} 0 1 1 ${x + r} ${y} A${r} ${k} 0 1 1 ${x - r} ${y} Z`;
const rect = (x, y, w, h, r = 0) => (r ? `M${x + r} ${y} L${x + w - r} ${y} Q${x + w} ${y} ${x + w} ${y + r} L${x + w} ${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} L${x + r} ${y + h} Q${x} ${y + h} ${x} ${y + h - r} L${x} ${y + r} Q${x} ${y} ${x + r} ${y} Z` : `M${x} ${y} L${x + w} ${y} L${x + w} ${y + h} L${x} ${y + h} Z`);
const F = '"Titan One"';
export const fit = (g, t, h, max) => {
  g.font = `${h}px ${F}`;
  const w = g.measureText(t).width;
  return w > max ? (h * max) / w : h;
};
export const letter = (g, t, x, y, h, o = {}) => {
  h = o.max ? fit(g, t, h, o.max) : h;
  g.save();
  g.font = `${h}px ${F}`;
  g.textAlign = o.align || "center";
  g.textBaseline = "alphabetic";
  g.lineJoin = "round";
  if (o.skew) g.transform(1, 0, o.skew, 1, -o.skew * y, 0);
  const k = h / 100;
  if (o.sh) {
    g.strokeStyle = g.fillStyle = o.sh;
    g.lineWidth = (o.o || 16) * k;
    for (let i = 1; i <= 8; i++) {
      g.strokeText(t, x + i * 1.1 * k, y + i * 1.3 * k);
      g.fillText(t, x + i * 1.1 * k, y + i * 1.3 * k);
    }
  }
  if (o.halo) {
    g.strokeStyle = o.halo;
    g.lineWidth = (o.hw || 30) * k;
    g.strokeText(t, x, y);
  }
  g.strokeStyle = o.ink || C.ink;
  g.lineWidth = (o.o || 16) * k;
  g.strokeText(t, x, y);
  g.fillStyle = grad(g, [x, y - h * 0.72, x, y], o.f || [C.yel, C.org], 90);
  g.fillText(t, x, y);
  if (o.shine) {
    g.save();
    g.globalCompositeOperation = "source-atop";
    g.restore();
    g.lineWidth = 2.6 * k;
    g.strokeStyle = o.shine;
    g.setLineDash([h * 0.34, h * 0.2]);
    g.globalAlpha = 0.9;
    g.strokeText(t, x - 1.2 * k, y - 1.2 * k);
  }
  g.restore();
  return h;
};
const hem = (g, w, h, c = C.cloth, line = C.ink, lw = 5) => {
  g.fillStyle = c;
  g.fillRect(0, 0, w, h);
  brush(g, rect(lw * 0.7, lw * 0.7, w - lw * 1.4, h - lw * 1.4), lw, line);
};
const eyes = (g, x, y, r, dx = 0, dy = 0) => {
  shape(g, circ(x, y, r), { f: "#fff", w: r * 0.28 });
  g.fillStyle = C.ink;
  g.beginPath();
  g.arc(x + dx * r, y + dy * r, r * 0.45, 0, 7);
  g.fill();
};

export const rooster = (g) => {
  const tail = [["M96 150 C40 150 6 110 10 58 C22 84 44 92 66 92 C44 70 40 36 60 8 C64 44 84 62 104 78 C100 48 116 24 138 14 C130 48 134 82 146 112 Z", [C.green, C.blue]], ["M100 156 C58 160 20 146 8 112 C36 130 66 124 108 126 Z", [C.sky, C.navy]]];
  for (const [d, f] of tail) shape(g, d, { f, a: 40, w: 6, air: C.navy });
  brush(g, "M108 118 C80 104 62 78 58 40", 4, C.aqua);
  brush(g, "M112 134 C72 132 44 118 24 88", 4, C.lime);
  shape(g, "M88 120 C96 92 140 96 170 100 C196 92 200 62 214 44 C232 34 252 44 256 62 C258 88 252 120 238 148 C222 184 176 196 140 184 C108 174 86 150 88 120 Z", { f: [C.org, C.red], a: 60, w: 7, air: C.wine });
  shape(g, "M206 52 C190 78 188 100 176 116 C190 112 194 122 200 130 C206 118 214 124 220 134 C226 120 234 124 242 132 C250 112 256 86 254 64 C246 44 222 38 206 52 Z", { f: [C.yel, C.org], w: 5 });
  shape(g, "M112 126 C128 112 160 114 176 128 C186 144 172 160 158 156 C160 166 140 172 132 162 C122 164 112 150 112 126 Z", { f: [C.lime, C.green], a: 20, w: 5 });
  for (const d of ["M126 132 C136 146 146 150 152 150", "M140 126 C152 140 162 144 170 142"]) brush(g, d, 4);
  shape(g, "M206 44 C200 26 208 14 218 26 C218 6 234 4 236 22 C244 6 260 12 254 30 C264 24 270 38 258 48 C240 40 222 38 206 44 Z", { f: [C.pink, C.red], w: 6 });
  shape(g, "M254 54 L286 66 L256 76 Z", { f: C.yel, w: 5 });
  shape(g, "M250 78 C264 82 264 104 252 106 C242 100 242 86 250 78 Z", { f: C.red, w: 5 });
  eyes(g, 238, 58, 9, 0.25, 0);
  for (const x of [140, 176]) brush(g, `M${x} 186 L${x + 6} 224 M${x + 6} 222 L${x - 14} 232 M${x + 6} 222 L${x + 26} 234 M${x + 6} 222 L${x + 8} 238`, 8, C.org, 0.8), brush(g, `M${x} 186 L${x + 6} 224`, 3, C.ink);
};
export const catfish = (g) => {
  shape(g, "M36 122 C14 96 6 60 16 40 C34 58 52 78 66 98 C54 130 40 160 14 178 C10 160 20 140 36 122 Z", { f: [C.wine, C.pink], a: 30, w: 6 });
  shape(g, "M96 82 C120 50 168 46 196 70 L178 92 L108 100 Z", { f: [C.org, C.pink], w: 6 });
  shape(g, "M100 150 C120 184 150 186 176 168 L168 144 Z", { f: [C.pink, C.org], w: 6 });
  shape(g, "M48 116 C84 84 140 74 200 78 C246 80 284 96 286 122 C288 150 246 166 200 164 C140 164 88 152 48 116 Z", { f: [C.wine, C.pink, C.rose], a: 90, w: 7, air: C.wine });
  shape(g, "M70 122 C120 134 190 148 262 146 C240 160 150 164 96 142 Z", { f: [C.cloth, C.yel] });
  shape(g, "M206 128 C196 150 178 160 162 160 C166 146 178 132 196 122 Z", { f: [C.yel, C.org], w: 5 });
  brush(g, "M284 132 C268 142 250 142 236 134", 5);
  for (const d of ["M282 116 C300 96 316 104 318 82", "M284 124 C304 118 318 128 330 112", "M280 138 C296 152 312 146 322 164", "M272 144 C282 164 296 166 298 184"]) brush(g, d, 5, C.ink, 0.25);
  for (let i = 0; i < 9; i++) brush(g, `M${88 + i * 13} ${104 - i * 1.4} q6 5 0 11`, 3, C.rose);
  eyes(g, 250, 104, 11, 0.2, 0.1);
};
const plateArt = (g, w, h, bg, a, b) => {
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);
  brush(g, rect(5, 5, w - 10, h - 10, 8), 6, "#111", 1);
  g.fillStyle = "#111";
  g.textAlign = "center";
  g.font = `${h * 0.64}px ${F}`;
  g.fillText(a, w / 2, h * 0.63, w * 0.88);
  g.font = `${h * 0.22}px ${F}`;
  g.fillText(b, w / 2, h * 0.89);
};
const glass = (g, d, dusk) => {
  shape(g, d, { f: dusk || ["#dff6ff", "#79c4e8"], a: 60, w: 6 });
  g.save();
  g.clip(new Path2D(d));
  const b = bbox(d), w = b[2] - b[0];
  g.globalAlpha = 0.85;
  brush(g, `M${b[0] + w * 0.18} ${b[3]} L${b[0] + w * 0.42} ${b[1]}`, 9, "#fff");
  brush(g, `M${b[0] + w * 0.32} ${b[3]} L${b[0] + w * 0.54} ${b[1]}`, 4, "#fff");
  g.restore();
};
const heSide = (g) => {
  const body = "M8 164 L8 100 Q8 90 18 88 L34 30 Q38 17 54 17 L262 15 Q276 15 283 27 L317 84 L412 95 Q431 98 432 118 L433 164 L392 166 Q386 124 350 124 Q314 124 308 166 L134 166 Q128 124 92 124 Q56 124 50 166 Z";
  shape(g, body, { f: [C.sky, C.blue], a: 90, w: 8, air: C.navy, aw: 34 });
  shape(g, "M10 118 L432 112 L432 128 L394 130 Q376 116 350 116 Q322 116 310 136 L132 138 Q118 116 92 116 Q64 116 52 138 L10 138 Z", { f: C.cloth, w: 3 });
  g.save();
  g.clip(new Path2D(body));
  for (let i = 0; i < 40; i++) {
    g.fillStyle = i % 2 ? C.ink : C.cloth;
    g.fillRect(8 + i * 11, 106, 11, 9);
  }
  g.restore();
  glass(g, "M52 82 L62 36 L118 34 L118 82 Z");
  glass(g, "M130 82 L130 34 L198 33 L198 82 Z");
  glass(g, "M210 82 L210 33 L258 32 L290 84 Z");
  for (const d of ["M124 28 L124 160", "M204 28 L204 160", "M304 88 L300 150"]) brush(g, d, 4);
  for (const x of [168, 246]) brush(g, `M${x} 98 l20 -1`, 7);
  g.save();
  g.translate(142, 36);
  g.scale(0.52, 0.52);
  g.restore();
  shape(g, "M10 146 L48 146 L48 158 L10 158 Z", { f: C.dark, w: 3 });
};
const sheSide = (g) => {
  const body = "M8 160 L8 84 Q10 30 34 22 Q48 16 70 16 L208 16 Q234 16 250 34 L284 82 Q330 86 346 108 Q354 122 353 160 L324 162 Q318 122 284 122 Q250 122 244 162 L116 162 Q110 122 76 122 Q42 122 36 162 Z";
  shape(g, body, { f: [C.rose, C.pink, C.wine], a: 90, w: 8, air: C.wine, aw: 30 });
  g.save();
  g.clip(new Path2D(body));
  shape(g, "M8 104 C80 92 140 116 210 104 S330 100 360 112 L360 126 C300 116 260 124 210 122 S90 112 8 124 Z", { f: [C.yel, C.org], a: 0, w: 4 });
  g.restore();
  glass(g, "M26 80 Q28 40 46 34 L104 32 L104 80 Z");
  glass(g, "M116 80 L116 32 L176 32 L176 80 Z");
  glass(g, "M188 80 L188 32 L212 32 Q228 34 238 46 L262 82 Z");
  for (const d of ["M110 26 L110 156", "M182 26 L182 156", "M268 86 L262 148"]) brush(g, d, 4);
  for (const x of [148, 222]) brush(g, `M${x} 94 l18 -1`, 7);
  for (const [x, y] of [[140, 138], [160, 146], [180, 138], [200, 146], [220, 138]]) {
    g.fillStyle = C.yel;
    for (let i = 0; i < 5; i++) g.beginPath(), g.arc(x + 6 * Math.cos(i * 1.257), y + 6 * Math.sin(i * 1.257), 4, 0, 7), g.fill();
    g.fillStyle = C.red;
    g.beginPath(), g.arc(x, y, 3.4, 0, 7), g.fill();
  }
};
const heFront = (g) => {
  shape(g, rect(3, 3, 164, 70, 8), { f: [C.sky, C.blue], w: 6, air: C.navy });
  shape(g, "M44 14 L126 14 L122 40 L48 40 Z", { f: C.ink, w: 4 });
  for (let i = 0; i < 6; i++) brush(g, `M${52 + i * 13} 18 l1 19`, 4, C.cloth);
  shape(g, rect(2, 50, 166, 20, 6), { f: [C.cloth, C.grey], w: 5 });
};
const sheFront = (g) => {
  shape(g, rect(3, 3, 154, 78, 20), { f: [C.pink, C.wine], w: 6, air: C.wine });
  shape(g, "M50 44 Q80 62 110 44 Q104 60 80 62 Q56 60 50 44 Z", { f: C.cloth, w: 5 });
  shape(g, rect(4, 62, 152, 17, 8), { f: [C.yel, C.org], w: 5 });
};
const ws = (g, w, h, c) => {
  shape(g, rect(2, 2, w - 4, h - 4, 8), { f: c, w: 5 });
  glass(g, `M16 ${h - 10} L22 12 L${w - 22} 12 L${w - 16} ${h - 10} Z`);
};
const rear = (g, w, h, c, d) => {
  shape(g, rect(3, 3, w - 6, h - 6, 12), { f: c, w: 6, air: d });
  glass(g, `M20 ${h * 0.42} L28 14 L${w - 28} 14 L${w - 20} ${h * 0.42} Z`);
  for (const x of [10, w - 30]) shape(g, rect(x, h * 0.5, 20, h * 0.2, 4), { f: [C.red, C.org], w: 4 });
  shape(g, rect(3, h * 0.8, w - 6, h * 0.16, 5), { f: [C.cloth, C.grey], w: 4 });
};
const roofArt = (g, w, h, c, fn) => {
  shape(g, rect(3, 3, w - 6, h - 6, 14), { f: c, a: 0, w: 6 });
  fn && fn();
};
const carSide = (g, w, c, kind) => {
  const d = {
    van: `M8 160 L8 52 Q8 24 34 22 L${w - 70} 22 Q${w - 50} 22 ${w - 40} 40 L${w - 18} 88 Q${w - 8} 98 ${w - 8} 118 L${w - 8} 160 L${w - 40} 162 Q${w - 46} 126 ${w - 76} 126 Q${w - 106} 126 ${w - 112} 162 L112 162 Q106 126 76 126 Q46 126 40 162 Z`,
    sedan: `M8 160 L8 100 Q12 88 40 86 L82 84 L112 48 Q120 38 138 38 L238 38 Q252 38 262 50 L292 86 L${w - 30} 94 Q${w - 8} 98 ${w - 8} 120 L${w - 8} 160 L${w - 48} 162 Q${w - 54} 126 ${w - 86} 126 Q${w - 118} 126 ${w - 124} 162 L124 162 Q118 126 86 126 Q54 126 48 162 Z`,
    bus: `M8 168 L8 24 Q8 10 24 10 L${w - 24} 10 Q${w - 8} 10 ${w - 8} 24 L${w - 8} 168 L${w - 110} 170 Q${w - 116} 132 ${w - 146} 132 Q${w - 176} 132 ${w - 182} 170 L172 170 Q166 132 136 132 Q106 132 100 170 Z`,
    bajaj: `M8 150 L10 100 Q14 60 30 46 Q60 26 120 30 Q148 32 160 52 L184 96 Q204 100 204 124 L200 146 L176 150 Q170 122 152 122 L104 124 L96 154 Q90 122 62 122 Q36 122 34 154 Z`,
  }[kind];
  shape(g, d, { f: c, a: 90, w: 7, air: C.ink, aw: 16 });
  if (kind === "van") for (const [x, k] of [[26, 62], [98, 62], [170, 58]]) glass(g, rect(x, 36, k, 50, 6));
  if (kind === "van") glass(g, `M${w - 100} 86 L${w - 100} 36 L${w - 76} 36 L${w - 46} 86 Z`);
  if (kind === "sedan") glass(g, "M104 84 L126 52 L178 50 L178 84 Z"), glass(g, "M190 84 L190 50 L238 50 L272 86 Z"), brush(g, "M184 42 L184 156 M276 90 L272 150", 4);
  if (kind === "bus") for (let i = 0; i < 7; i++) glass(g, rect(24 + (i * (w - 60)) / 7, 28, (w - 60) / 7 - 9, 56, 5));
  if (kind === "bus") shape(g, rect(10, 98, w - 20, 16), { f: C.yel, w: 3 });
  if (kind === "bajaj") shape(g, "M44 92 L52 56 L104 52 L108 92 Z", { f: C.dark, w: 5 }), glass(g, "M120 92 L118 50 L144 54 L166 94 Z");
  if (kind === "van" || kind === "sedan") brush(g, `M12 112 L${w - 12} 110`, 7, C.cloth);
};
const wheel = (g) => {
  shape(g, circ(50, 50, 44), { f: C.dark, w: 9 });
  shape(g, circ(50, 50, 25), { f: [C.cloth, C.grey], w: 5 });
  for (let i = 0; i < 5; i++) brush(g, `M50 50 L${50 + 23 * Math.cos(i * 1.257)} ${50 + 23 * Math.sin(i * 1.257)}`, 6, C.ink, 1);
};
const facade = (g, w, h, o) => {
  hem(g, w, h, o.f[0], C.ink, 8);
  shape(g, rect(5, 5, w - 10, h - 10), { f: o.f, w: 8, air: o.air || C.ink, aw: 18 });
  const nx = o.nx, ny = o.ny, top = o.top || 24, bot = o.shop ? h - 128 : h - 20, cw = (w - 30) / nx, ch = (bot - top) / ny;
  for (let j = 0; j < ny; j++)
    for (let i = 0; i < nx; i++) {
      const on = rnd() > 0.35, x = 15 + i * cw + cw * 0.14, y = top + j * ch + ch * 0.16;
      shape(g, rect(x, y, cw * 0.72, ch * 0.64), { f: on ? [C.cloth, "#ffd873"] : ["#4a5a8c", "#2b2c5a"], w: 5 });
      if (o.bars) brush(g, `M${x + cw * 0.36} ${y} l0 ${ch * 0.64} M${x} ${y + ch * 0.32} l${cw * 0.72} 0`, 3);
      if (o.cloth && rnd() > 0.55) shape(g, rect(x + 3, y + ch * 0.5, cw * 0.2, ch * 0.34), { f: [C.red, C.yel, C.pink, C.sky][(rnd() * 4) | 0], w: 3 }), shape(g, rect(x + cw * 0.3, y + ch * 0.5, cw * 0.22, ch * 0.26), { f: [C.lime, C.cloth, C.org][(rnd() * 3) | 0], w: 3 });
    }
  if (o.shop) {
    const y = h - 122;
    shape(g, rect(14, y + 44, w - 28, 74), { f: ["#ffe9a8", "#ffb347"], w: 5 });
    for (let i = 0; i < 4; i++) shape(g, rect(26 + (i * (w - 60)) / 4, y + 78, (w - 60) / 4 - 8, 36), { f: [C.red, C.green, C.blue, C.org][i], w: 4 });
    const n = 8;
    for (let i = 0; i < n; i++) shape(g, `M${8 + ((w - 16) * i) / n} ${y + 34} l${(w - 16) / n} 0 l0 16 q${-(w - 16) / n / 2} 16 ${-(w - 16) / n} 0 Z`, { f: i % 2 ? C.cloth : o.awn, w: 4 });
    hemSign(g, 10, y - 12, w - 20, 48, o.shop, o.sf);
  }
};
const hemSign = (g, x, y, w, h, t, f) => {
  shape(g, rect(x, y, w, h), { f: C.cloth, w: 5 });
  letter(g, t, x + w / 2, y + h * 0.78, h * 0.86, { f, o: 14, max: w * 0.9 });
};
const limb = (g, d, w, c) => {
  g.lineCap = g.lineJoin = "round";
  const p = new Path2D(d);
  g.strokeStyle = C.ink;
  g.lineWidth = w + 9;
  g.stroke(p);
  g.strokeStyle = c;
  g.lineWidth = w;
  g.stroke(p);
};
const person = (g, i, pose) => {
  seed(i + 40);
  const skin = ["#c98a5a", "#b57446", "#dba06f", "#a5653c"][i % 4], tops = [[C.pink, C.org], [C.sky, C.blue], [C.lime, C.green], [C.yel, C.org], [C.red, C.wine], [C.cloth, C.aqua]][i % 6], leg = [C.navy, C.dark, C.wine, C.deep][(i * 3) % 4];
  const s = pose ? 1 : -1, hx = 80 + s * 5;
  limb(g, pose ? "M70 200 L56 250 L62 300" : "M70 200 L62 252 L48 298", 18, leg);
  limb(g, pose ? "M90 200 L102 250 L114 296" : "M90 200 L100 250 L96 300", 18, leg);
  if (i % 3 === 1) shape(g, "M56 184 L104 184 L116 268 L46 268 Z", { f: [C.org, C.wine, C.org], w: 6 }), [0, 1, 2, 3].forEach((k) => brush(g, `M${54 - k * 1.5} ${200 + k * 18} L${108 + k * 1.5} ${200 + k * 18}`, 4, C.yel));
  const aL = pose ? "M58 122 L30 92 L40 44" : "M58 122 L26 128 L14 84", aR = pose ? "M102 122 L136 112 L146 70" : "M102 122 L128 88 L120 40";
  limb(g, aL, 13, skin);
  limb(g, aR, 13, skin);
  shape(g, "M54 108 Q80 98 106 108 L110 200 Q80 210 50 200 Z", { f: tops, w: 7 });
  if (i % 2) for (let k = 0; k < 4; k++) brush(g, `M54 ${126 + k * 18} L106 ${126 + k * 18}`, 5, C.cloth);
  shape(g, circ(hx, 70, 26, 29), { f: skin, w: 7 });
  const hair = i % 5;
  if (hair === 0) shape(g, `M${hx - 30} 74 Q${hx - 34} 34 ${hx} 34 Q${hx + 34} 34 ${hx + 30} 74 Q${hx + 20} 52 ${hx} 54 Q${hx - 18} 52 ${hx - 30} 74 Z`, { f: C.ink });
  if (hair === 1) shape(g, `M${hx - 30} 60 L${hx - 26} 30 L${hx + 26} 30 L${hx + 30} 60 Z`, { f: [C.ink, C.dark], w: 4 });
  if (hair === 2) shape(g, `M${hx} 36 Q${hx + 36} 36 ${hx + 32} 86 Q${hx + 40} 118 ${hx} 122 Q${hx - 40} 118 ${hx - 32} 86 Q${hx - 36} 36 ${hx} 36 Z M${hx} 52 Q${hx - 22} 52 ${hx - 20} 74 Q${hx - 16} 96 ${hx} 96 Q${hx + 16} 96 ${hx + 20} 74 Q${hx + 22} 52 ${hx} 52 Z`, { w: 0 }), g.save(), (g.fillStyle = [C.lime, C.rose, C.sky, C.yel][i % 4]), g.fill(new Path2D(`M${hx} 36 Q${hx + 36} 36 ${hx + 32} 86 Q${hx + 40} 118 ${hx} 122 Q${hx - 40} 118 ${hx - 32} 86 Q${hx - 36} 36 ${hx} 36 Z M${hx} 52 Q${hx - 22} 52 ${hx - 20} 74 Q${hx - 16} 96 ${hx} 96 Q${hx + 16} 96 ${hx + 20} 74 Q${hx + 22} 52 ${hx} 52 Z`), "evenodd"), g.restore(), brush(g, `M${hx} 36 Q${hx + 36} 36 ${hx + 32} 86 Q${hx + 40} 118 ${hx} 122 Q${hx - 40} 118 ${hx - 32} 86 Q${hx - 36} 36 ${hx} 36 Z`, 6);
  if (hair === 3) shape(g, `M${hx - 32} 66 Q${hx - 28} 34 ${hx} 34 Q${hx + 28} 34 ${hx + 32} 60 L${hx + 50} 62 L${hx + 48} 70 L${hx - 32} 70 Z`, { f: [C.red, C.wine], w: 5 });
  if (hair === 4) shape(g, `M${hx - 28} 92 Q${hx - 40} 30 ${hx} 32 Q${hx + 40} 30 ${hx + 28} 92 L${hx + 36} 120 L${hx + 18} 112 Q${hx + 26} 58 ${hx} 56 Q${hx - 26} 58 ${hx - 18} 112 L${hx - 36} 120 Z`, { f: C.ink });
  for (const k of [-9, 9]) brush(g, `M${hx + k - 5} 72 q5 -6 10 0`, 4);
  shape(g, `M${hx - 9} 82 Q${hx} 98 ${hx + 9} 82 Z`, { f: C.cloth, w: 3 });
};
const ondelBody = (g, m) => {
  const c = m ? [C.red, C.wine] : [C.lime, C.green];
  shape(g, "M40 36 Q110 6 180 36 L204 292 Q110 316 16 292 Z", { f: c, w: 9, air: C.ink, aw: 30 });
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 6; i++) {
      const y = 206 + j * 32, w = 164 + j * 12, x = 110 - w / 2 + ((i + 0.5) * w) / 6;
      shape(g, `M${x} ${y - 14} L${x + 13} ${y} L${x} ${y + 14} L${x - 13} ${y} Z`, { f: [C.yel, C.org, C.cloth][(i + j) % 3], w: 3 });
    }
  shape(g, "M34 100 L160 26 L186 44 L188 62 L30 152 Z", { f: m ? [C.yel, C.org] : [C.pink, C.wine], w: 7 });
  for (let i = 0; i < 6; i++) shape(g, circ(56 + i * 22, 118 - i * 13.4, 7), { f: m ? C.green : C.yel, w: 3 });
  shape(g, "M70 28 Q110 74 150 28 L160 44 Q110 104 60 44 Z", { f: [C.yel, C.org], w: 6 });
  for (let i = 0; i < 5; i++) shape(g, circ(76 + i * 17, 50 + 17 * Math.sin(((i + 0.5) / 5) * 3.14), 6), { f: [C.red, C.sky, C.green][i % 3], w: 3 });
  shape(g, "M26 176 Q110 200 194 176 L196 196 Q110 220 24 196 Z", { f: C.ink });
  for (let i = 0; i < 9; i++) shape(g, rect(34 + i * 18, 184 + 8 * Math.sin(((i + 0.5) / 9) * 3.14), 9, 11), { f: C.yel });
  for (const s of [-1, 1]) shape(g, `M${110 + s * 76} 46 Q${110 + s * 106} 90 ${110 + s * 100} 170 L${110 + s * 78} 172 Q${110 + s * 84} 100 ${110 + s * 66} 66 Z`, { f: m ? [C.sky, C.blue] : [C.org, C.red], w: 7 }), shape(g, circ(110 + s * 90, 182, 13), { f: m ? "#d8392c" : "#fff3e0", w: 5 });
};
const ondelHead = (g, m) => {
  const cx = 150;
  seed(m ? 5 : 9);
  for (let i = 0; i < 34; i++) {
    const a = -Math.PI * (0.03 + (0.94 * i) / 33), r = 118 + rnd() * 26, x = cx + Math.cos(a) * r, y = 150 + Math.sin(a) * r;
    brush(g, `M${cx + Math.cos(a) * 50} ${150 + Math.sin(a) * 50} L${x} ${y}`, 4, C.ink, 1);
    const col = [C.pink, C.yel, C.lime, C.sky, C.org, C.red][i % 6];
    for (let k = 0; k < 6; k++) {
      const f = 0.56 + k * 0.088, px = cx + Math.cos(a) * r * f, py = 150 + Math.sin(a) * r * f, n = a + Math.PI / 2;
      brush(g, `M${px - Math.cos(n) * 9} ${py - Math.sin(n) * 9} L${px + Math.cos(n) * 9} ${py + Math.sin(n) * 9}`, 6, col, 0.5);
    }
  }
  const skin = m ? ["#ff4a35", "#c3101a"] : ["#fffaf0", "#ffe3cf"];
  shape(g, "M76 168 Q76 88 150 88 Q224 88 224 168 Q224 238 188 268 Q150 292 112 268 Q76 238 76 168 Z", { f: skin, w: 9, air: m ? C.wine : C.rose, aw: 26 });
  for (const s of [-1, 1]) shape(g, `M${cx + s * 72} 168 q${s * 26} -8 ${s * 22} 26 q${-s * 4} 24 ${-s * 20} 16 Z`, { f: skin, w: 6 }), shape(g, circ(cx + s * 88, 216, 9), { f: C.yel, w: 4 });
  shape(g, "M72 142 Q74 92 104 104 Q112 62 150 54 Q188 62 196 104 Q226 92 228 142 Q150 104 72 142 Z", { f: [C.yel, C.org], w: 8 });
  for (let i = 0; i < 5; i++) shape(g, circ(98 + i * 26, 116 - 8 * Math.sin(((i + 0.5) / 5) * 3.14), 8), { f: [C.red, C.green, C.blue, C.green, C.red][i], w: 4 });
  for (const s of [-1, 1]) {
    const x = cx + s * 33;
    if (m) {
      brush(g, `M${x - s * 24} 158 Q${x} 132 ${x + s * 30} 146`, 14, C.ink, 0.3);
      eyes(g, x, 176, 19, -s * 0.15, 0.1);
    } else {
      brush(g, `M${x - s * 18} 158 Q${x} 142 ${x + s * 24} 156`, 7, C.ink, 0.2);
      shape(g, `M${x - 22} 180 Q${x} 158 ${x + 22} 180 Q${x} 196 ${x - 22} 180 Z`, { f: "#fff", w: 6 });
      g.fillStyle = C.ink;
      g.beginPath();
      g.arc(x, 179, 9, 0, 7);
      g.fill();
      for (const k of [0, 1, 2]) brush(g, `M${x + s * (12 + k * 5)} ${170 + k * 4} l${s * 11} ${-9 + k * 3}`, 4);
      shape(g, circ(cx + s * 52, 212, 13, 10), { f: "#ff9db8" });
    }
  }
  shape(g, "M150 186 Q138 206 138 214 Q150 224 162 214 Q162 206 150 186 Z", { f: m ? ["#ff6a4a", "#b80e18"] : ["#fff", "#ffd2b8"], w: 5 });
  if (m) {
    shape(g, "M150 226 C132 214 108 220 96 240 C116 232 130 240 150 236 C170 240 184 232 204 240 C192 220 168 214 150 226 Z", { f: C.ink });
    shape(g, "M122 246 Q150 258 178 246 Q172 268 150 270 Q128 268 122 246 Z", { f: C.cloth, w: 5 });
    for (const x of [136, 150, 164]) brush(g, `M${x} 250 l0 16`, 3);
  } else shape(g, "M128 240 Q140 230 150 237 Q160 230 172 240 Q160 260 150 260 Q140 260 128 240 Z", { f: [C.red, C.wine], w: 5 });
};
const palm = (g) => {
  shape(g, "M108 330 C112 250 104 180 92 112 L110 108 C124 180 132 260 132 330 Z", { f: ["#b98a4a", "#6d4a22"], w: 6 });
  for (let i = 0; i < 9; i++) brush(g, `M${98 + i * 3} ${136 + i * 21} l24 5`, 4);
  [[-88, 30], [-70, -30], [-34, -74], [14, -84], [58, -62], [92, -14], [96, 44], [-94, 76], [52, 70]].forEach(([x, y], i) => {
    const X = 102 + x, Y = 104 + y, n = Math.hypot(x, y), a = -y / n, b = x / n;
    shape(g, `M102 104 Q${102 + x * 0.5 + a * 28} ${104 + y * 0.5 + b * 28 - 22} ${X} ${Y} Q${102 + x * 0.55 - a * 8} ${104 + y * 0.55 - b * 8 - 2} 102 104 Z`, { f: i % 2 ? [C.lime, C.green] : [C.green, C.deep], w: 5 });
  });
  for (const [x, y] of [[92, 116], [108, 122], [118, 112]]) shape(g, circ(x, y, 10), { f: [C.org, "#9a4a10"], w: 4 });
};
const banana = (g) => {
  for (const [x, y, c] of [[20, 60, 0], [48, 14, 1], [104, 6, 0], [160, 30, 1], [186, 84, 0], [80, 40, 1], [140, 60, 1]]) shape(g, `M102 196 C${(x + 102) / 2 - 30} ${(y + 196) / 2 - 10} ${x - 14} ${y + 40} ${x} ${y} C${x + 34} ${y + 30} ${(x + 102) / 2 + 30} ${(y + 196) / 2} 102 196 Z`, { f: c ? [C.lime, C.green] : [C.green, C.deep], w: 5 }), brush(g, `M102 190 Q${(x + 102) / 2} ${(y + 196) / 2 - 8} ${x + 3} ${y + 8}`, 3);
};
const sheet = (g, w, h, day, name, word, f) => {
  hem(g, w, h, C.cloth, C.ink, 8);
  shape(g, rect(6, 6, w - 12, 64), { f: f, w: 7 });
  letter(g, "DESEMBER", w / 2, 54, 46, { f: [C.cloth, C.cloth], o: 12 });
  letter(g, day, w / 2, 282, 250, { f, o: 14, sh: C.yel });
  letter(g, name, w / 2, 344, 46, { f: [C.ink, C.ink], ink: C.cloth, o: 1 });
  letter(g, word, w / 2, 412, 66, { f: [C.cloth, C.cloth], ink: f[1], o: 22 });
};
const speaker = (g) => {
  brush(g, "M210 400 L210 250", 16);
  shape(g, "M120 180 L250 110 L250 280 L120 220 Z", { f: [C.sky, C.blue], w: 8, air: C.navy });
  shape(g, "M250 90 Q286 196 250 302 L330 344 Q372 196 330 50 Z", { f: [C.yel, C.org], w: 9 });
  shape(g, "M330 50 Q300 196 330 344 Q374 196 330 50 Z", { f: [C.org, C.red], w: 8 });
  shape(g, rect(84, 172, 44, 56, 8), { f: C.dark, w: 7 });
};
const noOdd = (g) => {
  shape(g, circ(200, 200, 176), { f: C.red, w: 9 });
  shape(g, circ(200, 200, 132), { f: C.cloth, w: 6 });
  letter(g, "1 3", 200, 190, 118, { f: [C.sky, C.blue], o: 13, halo: C.cloth, hw: 26 });
  letter(g, "5 7", 200, 298, 118, { f: [C.sky, C.blue], o: 13, halo: C.cloth, hw: 26 });
  g.save();
  g.translate(200, 200);
  g.rotate(-0.78);
  shape(g, rect(-146, -14, 292, 28), { f: C.red, w: 7 });
  g.restore();
};
export const words = (list) => {
  page(2);
  const F2 = { she: [C.pink, C.wine], he: [C.sky, C.blue], both: [C.yel, C.org] };
  for (const [w, who] of list) {
    const len = 0.5 + w.length * 0.86, W = Math.round(len * 100);
    paint(`w:${who}:${w}`, W, 176, W, 176, (g) => {
      hem(g, W, 176, C.cloth, C.ink, 7);
      brush(g, `M10 158 L${W - 10} 156`, 9, F2[who][0]);
      brush(g, `M10 17 L${W - 10} 18`, 9, F2[who][0]);
      letter(g, w.toUpperCase().replace(",", ""), W / 2, 131, 118, { f: F2[who], o: 13, max: W - 50, sh: who === "both" ? C.pink : C.yel });
    });
  }
};
export const NUM = { odd: [C.aqua, C.sky, C.blue], even: [C.rose, C.pink, C.wine] };
const glyph = (name, ch, w, h, f, o = {}) => paint(name, w, h, w, h, (g) => letter(g, ch, w / 2 - 6, h * (ch === "J" ? 0.78 : 0.86), h * (ch === "J" ? 0.86 : 0.98), { f, o: 15, halo: C.cloth, hw: 26, sh: o.sh, max: w * 0.8 }));
export function build() {
  page(0);
  seed(3);
  paint("cloth", 64, 64, 64, 64, (g, w, h) => (g.fillStyle = C.cloth, g.fillRect(0, 0, w, h)));
  paint("ink", 32, 32, 32, 32, (g, w, h) => (g.fillStyle = C.ink, g.fillRect(0, 0, w, h)));
  paint("he_side", 1100, 500, 440, 200, heSide);
  paint("she_side", 900, 475, 360, 190, sheSide);
  paint("he_front", 510, 228, 170, 76, heFront);
  paint("she_front", 480, 252, 160, 84, sheFront);
  paint("he_ws", 510, 250, 170, 84, (g, w, h) => ws(g, w, h, C.blue));
  paint("she_ws", 480, 250, 160, 84, (g, w, h) => ws(g, w, h, C.wine));
  paint("he_rear", 510, 450, 170, 150, (g, w, h) => rear(g, w, h, [C.sky, C.blue], C.navy));
  paint("she_rear", 480, 420, 160, 140, (g, w, h) => rear(g, w, h, [C.rose, C.pink], C.wine));
  paint("he_hood", 340, 340, 170, 110, (g, w, h) => roofArt(g, w, h, [C.blue, C.sky]));
  paint("she_hood", 320, 220, 160, 80, (g, w, h) => roofArt(g, w, h, [C.wine, C.pink]));
  paint("he_roof", 640, 460, 250, 170, (g, w, h) => roofArt(g, w, h, [C.blue, C.sky], () => (g.save(), g.translate(22, 2), g.scale(0.72, 0.68), rooster(g), g.restore())));
  paint("she_roof", 560, 440, 220, 160, (g, w, h) => roofArt(g, w, h, [C.yel, C.org], () => (g.save(), g.translate(10, 4), g.scale(0.6, 0.72), catfish(g), g.restore())));
  paint("plate_he", 440, 130, 440, 130, (g, w, h) => plateArt(g, w, h, "#fdfdf8", "B 1357 GJL", "12·26"));
  paint("plate_she", 440, 130, 440, 130, (g, w, h) => plateArt(g, w, h, "#ffc80a", "B 2468 GNP", "12·26"));
  paint("eye", 128, 128, 100, 100, (g) => shape(g, circ(50, 50, 42), { f: ["#ffffff", "#fff6cf"], w: 10 }));
  paint("pupil", 96, 96, 100, 100, (g) => (g.fillStyle = C.ink, g.beginPath(), g.arc(50, 50, 40, 0, 7), g.fill(), g.fillStyle = "#fff", g.beginPath(), g.arc(66, 34, 12, 0, 7), g.fill()));
  paint("lid_he", 128, 72, 100, 56, (g) => shape(g, "M2 52 A48 48 0 0 1 98 52 Z", { f: [C.sky, C.blue], w: 9 }));
  paint("lid_she", 168, 100, 130, 76, (g) => (shape(g, "M14 72 A50 50 0 0 1 114 72 Z", { f: [C.rose, C.pink], w: 9 }), [["M104 40 L122 20", 0], ["M112 54 L129 40", 0], ["M92 30 L104 8", 0]].forEach(([d]) => brush(g, d, 8, C.ink, 0.6))));
  paint("wheel", 200, 200, 100, 100, wheel);
  const cs = [[C.lime, C.green], [C.yel, C.org], [C.cloth, C.aqua], [C.red, C.wine], [C.org, C.red], ["#d9c2ff", "#6b3fd1"]];
  cs.forEach((c, i) => {
    paint("van" + i, 540, 320, 320, 190, (g, w) => carSide(g, w, c, "van"));
    paint("sedan" + i, 640, 320, 380, 190, (g, w) => carSide(g, w, c, "sedan"));
    paint("roof" + i, 280, 180, 220, 150, (g, w, h) => roofArt(g, w, h, [c[1], c[0]], () => brush(g, `M30 40 L${w - 30} 40 M30 ${h - 40} L${w - 30} ${h - 40}`, 5)));
    paint("nose" + i, 220, 110, 160, 80, (g) => (shape(g, rect(3, 3, 154, 74, 12), { f: c, w: 6 }), shape(g, rect(50, 18, 60, 22), { f: C.ink }), shape(g, rect(4, 54, 152, 20, 6), { f: [C.cloth, C.grey], w: 4 }), [26, 134].forEach((x) => shape(g, circ(x, 30, 15), { f: ["#fff", C.yel], w: 5 }))));
    paint("tail" + i, 220, 150, 160, 110, (g, w, h) => rear(g, w, h, c, C.ink));
    paint("glassf" + i, 200, 100, 160, 80, (g, w, h) => ws(g, w, h, c[1]));
  });
  paint("bajaj", 420, 320, 210, 160, (g, w) => carSide(g, w, [C.org, C.red], "bajaj"));
  paint("bus", 1060, 180 * 2, 940, 180, (g, w) => carSide(g, w, [C.red, C.wine], "bus"));
  [[0, "WARTEG", [C.lime, C.green], C.green, ["#ffe57a", C.org]], [1, "PULSA", [C.yel, C.org], C.red, ["#c9f6ff", "#45b8e8"]], [2, "BAKSO", [C.org, C.red], C.pink, ["#ffd1e6", "#ff6bb0"]], [3, "KOPI", [C.sky, C.blue], C.blue, ["#e9ffb0", "#94d61e"]], [4, "MARTABAK", [C.pink, C.wine], C.org, ["#fff3d0", "#ffbe55"]], [5, "TAMBAL BAN", [C.yel, C.org], C.sky, ["#e3d6ff", "#a184f0"]]].forEach(([i, t, sf, awn, f]) => paint("ruko" + i, 300, 400, 300, 400, (g, w, h) => (seed(i + 20), facade(g, w, h, { f, nx: 3, ny: 2 + (i % 2), shop: t, sf, awn, bars: i % 2 === 0, cloth: i % 3 === 0 }))));
  [[C.cloth, C.aqua], ["#ffd34d", C.org], ["#ffb0d8", C.pink], [C.aqua, C.sky], ["#e8ff8a", C.lime], ["#d6c4ff", "#8a5cf0"]].forEach((f, i) => paint("tower" + i, 260, 620, 260, 620, (g, w, h) => (seed(i + 60), facade(g, w, h, { f, nx: 4 + (i % 2), ny: 11 + (i % 3) * 2 }))));
  paint("top", 64, 64, 64, 64, (g, w, h) => (hem(g, w, h, C.warm, C.ink, 5)));
  paint("palm", 300, 440, 220, 330, palm);
  paint("banana", 300, 290, 206, 200, banana);
  page(2);
  for (let i = 0; i < 10; i++) for (const p of [0, 1]) paint(`man${i}${p}`, 180, 350, 160, 310, (g) => person(g, i, p));
  for (const m of [0, 1]) {
    paint("ondel" + m, 620, 880, 220, 312, (g) => ondelBody(g, m));
    paint("mask" + m, 820, 820, 300, 290, (g) => ondelHead(g, m));
  }
  page(1);
  paint("rooster", 900, 740, 292, 240, rooster);
  paint("catfish", 960, 640, 336, 220, catfish);
  paint("s_speaker", 620, 660, 400, 426, speaker);
  paint("s_22", 560, 640, 372, 426, (g, w, h) => sheet(g, w, h, "22", "SELASA", "GENAP", [C.pink, C.wine]));
  paint("s_23", 560, 640, 372, 426, (g, w, h) => sheet(g, w, h, "23", "RABU", "GANJIL", [C.sky, C.blue]));
  paint("s_no", 640, 640, 400, 400, noOdd);
  for (let i = 0; i < 10; i++) glyph("n" + i, "" + i, 330, 400, i % 2 ? NUM.odd : NUM.even, { sh: i % 2 ? C.navy : C.wine });
  [..."GANJIL"].forEach((c, i) => glyph("ga" + i, c, c === "I" ? 190 : 330, 400, [C.aqua, C.sky, C.blue], { sh: C.navy }));
  [..."GENAP"].forEach((c, i) => glyph("ge" + i, c, 330, 400, [C.yel, C.pink, C.wine], { sh: C.wine }));
  for (let i = 0; i < 10; i++) paint("t" + i, 150, 210, 150, 210, (g) => letter(g, "" + i, 75, 176, 190, { f: [C.org, C.red], ink: "#5a0710", o: 8 }));
  for (const [k, f] of [["tin0", [C.sky, C.blue]], ["tin1", [C.pink, C.wine]]])
    paint(k, 420, 260, 420, 260, (g) => {
      const p = Array.from({ length: 22 }, (_, i) => {
        const a = (i / 22) * 6.283, r = i % 2 ? 0.76 : 1;
        return `${i ? "L" : "M"}${210 + Math.cos(a) * 200 * r} ${130 + Math.sin(a) * 122 * r}`;
      }).join(" ") + " Z";
      shape(g, p, { f: C.cloth, w: 9 });
      letter(g, "TIN!", 206, 174, 128, { f, o: 14, sh: C.yel });
    });
  paint("monas", 330, 1000, 165, 500, (g) => {
    shape(g, "M30 452 L135 452 L150 496 L15 496 Z", { f: [C.warm, C.grey], w: 5 });
    shape(g, "M20 392 L145 392 Q126 432 104 440 L104 452 L61 452 L61 440 Q39 432 20 392 Z", { f: [C.cloth, "#d8c8a0"], w: 6 });
    shape(g, "M66 392 L75 74 L90 74 L99 392 Z", { f: [C.cloth, "#fff", C.warm], a: 0, w: 6 });
    shape(g, "M62 74 L103 74 L98 60 L67 60 Z", { f: C.warm, w: 5 });
    shape(g, "M70 60 C54 44 72 36 70 18 C82 28 80 12 88 4 C88 22 104 30 96 46 C98 52 96 58 94 60 Z", { f: [C.yel, C.org], w: 5 });
  });
  paint("light_box", 200, 520, 100, 260, (g, w, h) => {
    shape(g, rect(5, 5, 90, 250, 14), { f: [C.dark, C.ink], w: 7 });
    [46, 130, 214].forEach((y) => shape(g, circ(50, y, 34), { f: "#2a2333", w: 6, ink: "#0b0710" }));
  });
  [["lt0", ["#ff6a5a", C.red]], ["lt1", ["#fff07a", C.org]], ["lt2", ["#b9ff6a", C.green]]].forEach(([k, f]) => paint(k, 150, 150, 100, 100, (g) => shape(g, circ(50, 50, 44), { f, w: 6 })));
  paint("timer", 420, 260, 210, 130, (g, w, h) => shape(g, rect(5, 5, w - 10, h - 10, 10), { f: [C.dark, C.ink], w: 7 }));
  paint("star", 220, 220, 100, 100, (g) => shape(g, Array.from({ length: 16 }, (_, i) => `${i ? "L" : "M"}${50 + Math.cos((i * Math.PI) / 8) * (i % 2 ? 20 : 47)} ${50 + Math.sin((i * Math.PI) / 8) * (i % 2 ? 20 : 47)}`).join(" ") + "Z", { f: "#fff" }));
  paint("beam", 256, 128, 256, 128, (g, w, h) => {
    for (let i = 0; i < 24; i++) {
      const k = i / 24, G = g.createLinearGradient(0, 0, w, 0);
      G.addColorStop(0, "rgba(255,244,200,0)");
      G.addColorStop(0.07, "rgba(255,244,200,.11)");
      G.addColorStop(1, "rgba(255,244,200,0)");
      g.fillStyle = G;
      g.beginPath();
      g.moveTo(0, h / 2 - 8);
      g.lineTo(w, h / 2 - 62 * (1 - k * 0.8));
      g.lineTo(w, h / 2 + 62 * (1 - k * 0.8));
      g.lineTo(0, h / 2 + 8);
      g.fill();
    }
  });
  paint("glow", 256, 256, 256, 256, (g) => {
    const G = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    [[0, 0.9], [0.18, 0.5], [0.45, 0.16], [0.75, 0.04], [1, 0]].forEach(([a, b]) => G.addColorStop(a, `rgba(255,255,255,${b})`));
    g.fillStyle = G;
    g.fillRect(0, 0, 256, 256);
  });
  paint("flag", 120, 420, 60, 210, (g) => {
    shape(g, "M4 4 Q50 20 54 80 Q56 150 30 206 Q18 180 4 176 Z", { f: "#ffffff", w: 5 });
    brush(g, "M10 30 Q40 50 44 110 M10 80 Q30 100 34 150", 6, "#d9d2d9");
  });
  paint("bulb", 90, 120, 60, 80, (g) => (shape(g, rect(22, 4, 16, 18), { f: C.dark, w: 4 }), shape(g, circ(30, 48, 23, 26), { f: ["#fffbe0", "#ffe08a"], w: 5 })));
  paint("post", 90, 300, 30, 100, (g, w, h) => {
    for (let i = 0; i < 5; i++) shape(g, rect(3, 1 + i * 20, 24, 20), { f: i % 2 ? C.ink : C.cloth });
    brush(g, rect(3, 2, 24, 96), 4);
  });
  paint("bar", 600, 40, 300, 20, (g, w, h) => {
    for (let i = 0; i < 12; i++) shape(g, rect(i * 25, 2, 25, 16), { f: i % 2 ? C.red : C.cloth });
    brush(g, rect(2, 2, 296, 16), 3);
  });
  paint("cloud", 500, 240, 250, 120, (g) => shape(g, "M30 96 Q4 92 14 70 Q26 54 48 62 Q52 28 88 34 Q108 6 142 26 Q176 14 186 46 Q222 40 232 70 Q240 98 206 98 Z", { f: [C.cloth, C.aqua], w: 6 }));
  paint("tent", 2000, 560, 1000, 280, (g, w, h) => {
    hem(g, w, h, C.cloth, C.red, 10);
    brush(g, rect(18, 18, w - 36, h - 36), 4, C.green);
    g.save(), g.translate(28, 28), g.scale(0.86, 0.92), rooster(g), g.restore();
    g.save(), g.translate(700, 38), g.scale(0.82, 0.92), catfish(g), g.restore();
    letter(g, "GANJIL", 490, 118, 112, { f: [C.aqua, C.blue], o: 13, sh: C.yel, max: 400 });
    letter(g, "GENAP", 490, 222, 122, { f: [C.yel, C.pink], o: 13, sh: C.wine, max: 400 });
    letter(g, "AYAM", 160, 262, 34, { f: [C.org, C.red], ink: C.cloth, o: 4 });
    letter(g, "LELE", 842, 262, 34, { f: [C.green, C.deep], ink: C.cloth, o: 4 });
  });
  paint("tentside", 300, 400, 150, 200, (g, w, h) => {
    for (let i = 0; i < 5; i++) shape(g, rect(i * 30, 0, 30, h), { f: i % 2 ? C.org : C.blue });
    brush(g, rect(3, 3, w - 6, h - 6), 5);
  });
  paint("stripe", 128, 128, 64, 64, (g) => [0, 1, 2, 3].forEach((i) => (g.fillStyle = (i % 2) ? C.ink : C.cloth, g.fillRect(i % 2 * 32, (i >> 1) * 32, 32, 32), g.fillStyle = (i >> 1) ^ (i % 2) ? C.ink : C.cloth, g.fillRect(i % 2 * 32, (i >> 1) * 32, 32, 32))));
  paint("tube", 300, 24, 300, 24, (g, w, h) => (shape(g, rect(2, 4, w - 4, 16, 8), { f: "#ffffff", w: 3 })));
  paint("shutter", 96, 96, 48, 48, (g) => (g.fillStyle = "#fff", g.fillRect(0, 0, 48, 48), brush(g, rect(2, 2, 44, 44), 3)));
}
