import * as T from "three";
const S = 1024;
const LOOK = { mina: { iris: "#ffb400", dark: "#7a2b00", lite: "#fff08a", ink: "#1a0f16", brow: "#1c1620" }, jo: { iris: "#38b487", dark: "#0d4a44", lite: "#c8ffd8", ink: "#2a130c", brow: "#6b2a14" } };
export const CALM = { open: 1, smile: 0, gx: 0, gy: 0, by: 0, ba: 0, m: "flat", mo: 0, mw: 1, blush: 0.25, tear: 0, sweat: 0, small: 0 };
export class Face {
  constructor(kind) {
    this.L = LOOK[kind]; this.c = document.createElement("canvas"); this.c.width = this.c.height = S; this.g = this.c.getContext("2d");
    this.tex = new T.CanvasTexture(this.c); this.tex.colorSpace = T.NoColorSpace; this.tex.premultiplyAlpha = true; this.tex.generateMipmaps = true; this.tex.minFilter = T.LinearMipmapLinearFilter; this.tex.anisotropy = 4;
    this.key = ""; this.set(CALM);
  }
  set(e) {
    e = { ...CALM, ...e };
    const q = (v, n) => Math.round(v * n) / n;
    e.open = q(e.open, 8); e.gx = q(e.gx, 8); e.gy = q(e.gy, 8); e.by = q(e.by, 6); e.ba = q(e.ba, 8); e.mo = q(e.mo, 5); e.blush = q(e.blush, 4); e.tear = q(e.tear, 12); e.sweat = q(e.sweat, 12); e.small = q(e.small, 6);
    const k = JSON.stringify(e);
    if (k === this.key) return;
    this.key = k; this.draw(e); this.tex.needsUpdate = true;
  }
  draw(e) {
    const g = this.g, L = this.L;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, S, S); g.lineCap = "round"; g.lineJoin = "round"; g.scale(S / 512, S / 512);
    if (e.blush > 0) for (const s of [-1, 1]) { g.globalAlpha = 1; g.strokeStyle = "#f0605f"; g.lineWidth = 4.6; for (let i = 0; i < 3; i++) { g.globalAlpha = Math.min(1, e.blush * 1.4); g.beginPath(); g.moveTo(256 + s * (118 + i * 13) + 5, 330); g.lineTo(256 + s * (118 + i * 13) - 5, 346); g.stroke(); } g.globalAlpha = 1; }
    for (const s of [-1, 1]) this.eye(256 + s * 92, 262, s, e);
    g.strokeStyle = L.ink; g.lineWidth = 4; g.beginPath(); g.moveTo(258, 326); g.lineTo(263, 336); g.lineTo(255, 338); g.stroke();
    this.mouth(256, 396, e);
    for (const s of [-1, 1]) {
      g.save(); g.translate(256 + s * 92, 176 - e.by * 16); g.rotate(s * (0.1 - e.ba * 0.42)); g.fillStyle = L.brow; g.beginPath(); g.moveTo(-s * 40, 6); g.quadraticCurveTo(0, -13, s * 46, 3); g.quadraticCurveTo(0, -1, -s * 40, 13); g.closePath(); g.fill(); g.restore();
    }
    if (e.sweat > 0) for (const [x, y, z] of [[404, 236, 1], [116, 300, 0.8], [392, 372, 0.7]]) { const k = (e.sweat + z * 0.37) % 1; g.fillStyle = "#dff6ff"; g.strokeStyle = L.ink; g.lineWidth = 3; const yy = y + k * 46; g.beginPath(); g.moveTo(x, yy - 15 * z); g.quadraticCurveTo(x + 10 * z, yy + 4, x, yy + 9 * z); g.quadraticCurveTo(x - 10 * z, yy + 4, x, yy - 15 * z); g.fill(); g.stroke(); }
  }
  eye(cx, cy, s, e) {
    const g = this.g, L = this.L, w = 47, h = 51 * Math.min(1.12, e.open);
    g.save(); g.translate(cx, cy + 3); g.scale(1.14, 1.16);
    if (e.open < 0.2 || e.smile > 0.6) {
      const up = e.smile > 0.6; g.strokeStyle = L.ink; g.lineWidth = 11; g.beginPath();
      if (up) { g.moveTo(-w, 16); g.quadraticCurveTo(0, -38, w, 14); } else { g.moveTo(-w, 6); g.quadraticCurveTo(0, 32, w, 6); }
      g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(s * w, up ? 14 : 6); g.lineTo(s * (w + 13), up ? 8 : 3); g.stroke(); g.restore(); if (e.tear > 0) this.tear(cx, cy + 14, s, e.tear); return;
    }
    const top = -h * 0.86 + 6, bot = h * 0.8;
    const shape = () => { g.beginPath(); g.moveTo(-s * w, h * 0.12); g.bezierCurveTo(-s * w * 0.8, top, s * w * 0.35, top - 8, s * w * 0.98, -h * 0.22); g.bezierCurveTo(s * w * 1.02, bot * 0.6, s * w * 0.5, bot, 0, bot); g.bezierCurveTo(-s * w * 0.6, bot, -s * w * 0.92, bot * 0.6, -s * w, h * 0.12); g.closePath(); };
    shape(); g.fillStyle = "#fffdf6"; g.fill(); g.save(); shape(); g.clip();
    const ix = e.gx * 15 - s * 3, iy = e.gy * 13 + 1, rw = 30 * (1 - e.small * 0.35), rh = 43 * (1 - e.small * 0.35);
    g.fillStyle = "#c9c4d6"; g.beginPath(); g.ellipse(0, top - 2, w * 1.3, h * 0.5, 0, 0, 7); g.fill();
    g.fillStyle = L.ink; g.beginPath(); g.ellipse(ix, iy, rw + 3, rh + 3, 0, 0, 7); g.fill();
    g.save(); g.beginPath(); g.ellipse(ix, iy, rw - 1.5, rh - 1.5, 0, 0, 7); g.clip();
    g.fillStyle = L.iris; g.fillRect(ix - 50, iy - 60, 100, 120);
    g.fillStyle = L.dark; g.beginPath(); g.ellipse(ix, iy - rh * 0.62, rw * 1.35, rh * 0.82, 0, 0, 7); g.fill();
    g.fillStyle = L.lite; g.beginPath(); g.ellipse(ix, iy + rh * 0.72, rw * 0.72, rh * 0.3, 0, 0, 7); g.fill();
    g.fillStyle = L.ink; g.beginPath(); g.ellipse(ix, iy + 1, rw * 0.42, rh * 0.42, 0, 0, 7); g.fill(); g.restore();
    g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(ix - 10, iy - 17, 10.5, 12.5, -0.3, 0, 7); g.fill(); g.beginPath(); g.ellipse(ix + 13, iy + 16, 5, 6, 0, 0, 7); g.fill();
    if (e.tear > 0) { g.fillStyle = "#e6fbff"; g.beginPath(); g.ellipse(0, bot + 3, w * 0.8, 11 * Math.min(1, e.tear * 3), 0, 0, 7); g.fill(); }
    g.restore();
    g.fillStyle = L.ink; g.beginPath(); g.moveTo(-s * (w + 3), h * 0.17); g.bezierCurveTo(-s * w * 0.86, top - 7, s * w * 0.35, top - 19, s * w * 1.02, -h * 0.3); g.lineTo(s * (w + 17), -h * 0.46 - 2); g.lineTo(s * (w + 8), -h * 0.12); g.lineTo(s * (w + 13), h * 0.02); g.lineTo(s * w * 0.95, -h * 0.02); g.bezierCurveTo(s * w * 0.4, top + 3, -s * w * 0.6, top + 7, -s * (w + 3), h * 0.17); g.closePath(); g.fill();
    g.strokeStyle = L.ink; g.lineWidth = 3.6; g.beginPath(); g.moveTo(s * w * 0.98, bot * 0.2); g.quadraticCurveTo(s * w * 0.72, bot * 0.98, -s * 6, bot + 1); g.stroke();
    g.lineWidth = 3; g.beginPath(); g.moveTo(-s * w * 0.6, top - 9); g.quadraticCurveTo(s * w * 0.1, top - 24, s * w * 0.8, top + 3); g.stroke();
    g.restore();
    if (e.tear > 0.34) this.tear(cx - s * 4, cy + bot, s, e.tear);
  }
  tear(x, y, s, t) { const g = this.g, l = 20 + 92 * Math.min(1, (t - 0.3) * 1.6); g.strokeStyle = "#bfeeff"; g.lineWidth = 11; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + s * 13, y + l * 0.5, x + s * 6, y + l); g.stroke(); g.strokeStyle = "#ffffff"; g.lineWidth = 4; g.stroke(); }
  mouth(x, y, e) {
    const g = this.g, L = this.L; g.save(); g.translate(x, y); g.scale(1.28, 1.28); g.translate(-x, -y); g.strokeStyle = L.ink; g.lineWidth = 5; const o = e.mo, w = 1 * e.mw;
    const cav = (a, b, r) => { g.fillStyle = "#6a1522"; g.beginPath(); a(); g.closePath(); g.fill(); g.save(); g.beginPath(); a(); g.closePath(); g.clip(); g.fillStyle = "#ff7f7a"; g.beginPath(); g.ellipse(x, y + r * 1.05, b * 0.72, r * 0.62, 0, 0, 7); g.fill(); g.restore(); g.beginPath(); a(); g.closePath(); g.stroke(); };
    if (e.m === "flat" || (o < 0.12 && "aiueo".includes(e.m))) { g.beginPath(); g.moveTo(x - 17 * w, y); g.quadraticCurveTo(x, y + 4, x + 17 * w, y); g.stroke(); }
    else if (e.m === "frown") { g.beginPath(); g.moveTo(x - 20 * w, y + 5); g.quadraticCurveTo(x, y - 9, x + 20 * w, y + 5); g.stroke(); }
    else if (e.m === "wave") { g.beginPath(); g.moveTo(x - 24, y + 2); g.quadraticCurveTo(x - 12, y - 9, x, y); g.quadraticCurveTo(x + 12, y + 9, x + 24, y - 2); g.stroke(); }
    else if (e.m === "smile") { g.beginPath(); g.moveTo(x - 25 * w, y - 5); g.quadraticCurveTo(x, y + 17, x + 25 * w, y - 5); g.stroke(); }
    else if (e.m === "grin") { const a = () => { g.moveTo(x - 34, y - 11); g.quadraticCurveTo(x, y - 3, x + 34, y - 11); g.quadraticCurveTo(x + 24, y + 26 + 14 * o, x, y + 28 + 16 * o); g.quadraticCurveTo(x - 24, y + 26 + 14 * o, x - 34, y - 11); }; cav(a, 34, 26 + 16 * o); g.save(); g.beginPath(); a(); g.clip(); g.fillStyle = "#fffdf6"; g.beginPath(); g.moveTo(x - 34, y - 14); g.quadraticCurveTo(x, y - 6, x + 34, y - 14); g.lineTo(x + 28, y - 1); g.quadraticCurveTo(x, y + 7, x - 28, y - 1); g.fill(); g.restore(); g.beginPath(); a(); g.closePath(); g.stroke(); }
    else if (e.m === "grit") { const a = () => { g.moveTo(x - 28, y - 9); g.quadraticCurveTo(x, y - 14, x + 28, y - 9); g.quadraticCurveTo(x + 31, y + 10, x + 24, y + 13); g.quadraticCurveTo(x, y + 8, x - 24, y + 13); g.quadraticCurveTo(x - 31, y + 10, x - 28, y - 9); }; g.fillStyle = "#fffdf6"; g.beginPath(); a(); g.closePath(); g.fill(); g.stroke(); g.lineWidth = 3; g.beginPath(); g.moveTo(x - 27, y + 1); g.quadraticCurveTo(x, y - 3, x + 27, y + 1); for (const i of [-13, 0, 13]) { g.moveTo(x + i, y - 11); g.lineTo(x + i, y + 10); } g.stroke(); }
    else {
      const [bw, bh, tq] = { a: [25, 34, 0.2], i: [30, 15, 0.1], u: [15, 14, 0.6], e: [28, 23, 0.15], o: [18, 29, 0.6], pant: [22, 26, 0.3] }[e.m] || [20, 20, 0.3], W = bw * w * (0.75 + 0.25 * o), R = bh * (0.35 + 0.65 * o);
      cav(() => { g.moveTo(x - W, y - R * 0.35 * (1 - tq)); g.bezierCurveTo(x - W * 0.6, y - R * (0.35 + tq * 0.8), x + W * 0.6, y - R * (0.35 + tq * 0.8), x + W, y - R * 0.35 * (1 - tq)); g.bezierCurveTo(x + W * 1.02, y + R * 0.7, x + W * 0.55, y + R, x, y + R); g.bezierCurveTo(x - W * 0.55, y + R, x - W * 1.02, y + R * 0.7, x - W, y - R * 0.35 * (1 - tq)); }, W, R);
    }
    g.restore();
  }
}
