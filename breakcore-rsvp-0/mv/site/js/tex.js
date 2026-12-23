import * as T from "../lib/three.js";
import { rnd, TAU } from "./core.js";
export const C = { pink: "#f4aec0", ink: "#3d0715", red: "#c8102e", milk: "#fff6ef", yel: "#ffd23f" };
export const F = '"dela", sans-serif';
export const cv = (w, h, f) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  f(c.getContext("2d"), w, h);
  return c;
};
let aniso = 8;
export const setAniso = (n) => (aniso = Math.min(8, n));
export const tx = (w, h, f, o = {}) => {
  const t = new T.CanvasTexture(cv(w, h, f));
  t.colorSpace = o.data ? T.NoColorSpace : T.SRGBColorSpace;
  t.wrapS = t.wrapT = o.clamp ? T.ClampToEdgeWrapping : T.RepeatWrapping;
  if (o.rep) t.repeat.set(...o.rep);
  t.anisotropy = aniso;
  return t;
};
const grain = (g, w, h, n, a, s = 3) => {
  for (let i = 0; i < n; i++) {
    g.fillStyle = `rgba(${rnd(i, 1) > 0.5 ? "255,255,255" : "40,0,10"},${rnd(i, 2) * a})`;
    g.fillRect(rnd(i, 3) * w, rnd(i, 4) * h, 1 + rnd(i, 5) * s, 1 + rnd(i, 6) * s);
  }
};
export const noiseTex = (n = 256, oct = 4, seed = 0) => {
  const a = new Float32Array(n * n);
  for (let o = 0; o < oct; o++) {
    const k = 8 << o, v = (x, y) => rnd(((x + k) % k) + ((y + k) % k) * k, seed + o * 9);
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        const fx = (x / n) * k, fy = (y / n) * k, ix = fx | 0, iy = fy | 0, u = fx - ix, w = fy - iy, s = u * u * (3 - 2 * u), r = w * w * (3 - 2 * w);
        a[y * n + x] += ((v(ix, iy) * (1 - s) + v(ix + 1, iy) * s) * (1 - r) + (v(ix, iy + 1) * (1 - s) + v(ix + 1, iy + 1) * s) * r) / 2 ** (o + 1);
      }
  }
  return a;
};
export const bumpTex = (n, oct, seed, rep) => {
  const a = noiseTex(n, oct, seed);
  return tx(n, n, (g) => {
    const d = g.createImageData(n, n);
    for (let i = 0; i < n * n; i++) d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = a[i] * 255, (d.data[i * 4 + 3] = 255);
    g.putImageData(d, 0, 0);
  }, { data: true, rep });
};
export const wallpaper = () =>
  tx(1024, 1024, (g, w, h) => {
    g.fillStyle = C.pink;
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) {
      g.fillStyle = "#efa0b5";
      g.fillRect(i * 128, 0, 64, h);
      g.fillStyle = "#fbd3da";
      g.fillRect(i * 128 + 62, 0, 4, h);
      g.fillRect(i * 128 - 2, 0, 4, h);
    }
    for (let y = 0; y < 8; y++)
      for (let x = 0; x < 8; x++) {
        const X = x * 128 + 96, Y = y * 128 + (x % 2) * 64 + 32;
        g.strokeStyle = "#9d3a4d";
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(X - 10, Y + 12);
        g.quadraticCurveTo(X - 4, Y - 12, X + 6, Y - 20);
        g.quadraticCurveTo(X + 10, Y - 4, X + 12, Y + 8);
        g.stroke();
        for (const [a, b] of [[-11, 15], [12, 11]]) {
          g.fillStyle = C.red;
          g.beginPath();
          g.arc(X + a, Y + b, 8, 0, TAU);
          g.fill();
          g.fillStyle = "#ffd9de";
          g.fillRect(X + a - 4, Y + b - 4, 3, 3);
        }
      }
    grain(g, w, h, 9000, 0.05);
  });
export const cloth = () =>
  tx(512, 512, (g, w, h) => {
    g.fillStyle = C.milk;
    g.fillRect(0, 0, w, h);
    const s = 64;
    for (let i = 0; i < 8; i += 2) {
      g.fillStyle = "rgba(200,16,46,.5)";
      g.fillRect(i * s, 0, s, h);
      g.fillRect(0, i * s, w, s);
    }
    g.globalAlpha = 0.09;
    for (let i = 0; i < 256; i++) {
      g.fillStyle = i % 2 ? "#fff" : "#400";
      g.fillRect(i * 2, 0, 1, h);
      g.fillRect(0, i * 2, w, 1);
    }
  });
export const planks = () =>
  tx(1024, 1024, (g, w, h) => {
    for (let i = 0; i < 8; i++) {
      const y = i * 128;
      for (let k = 0, x = -rnd(i) * 500; x < w; k++) {
        const L = 420 + rnd(i, k + 3) * 300, v = rnd(i * 7 + k, 5);
        g.fillStyle = `rgb(${118 + v * 34},${58 + v * 22},${48 + v * 16})`;
        g.fillRect(x, y, L, 126);
        g.strokeStyle = "rgba(60,16,14,.28)";
        for (let j = 0; j < 11; j++) {
          g.lineWidth = 1 + rnd(j, i + k) * 2;
          const Y = y + 8 + j * 11 + rnd(j, k) * 6;
          g.beginPath();
          g.moveTo(x, Y);
          g.bezierCurveTo(x + L * 0.3, Y + srn(j, i) * 9, x + L * 0.6, Y - srn(j, k) * 9, x + L, Y);
          g.stroke();
        }
        g.fillStyle = "#2a0b0c";
        g.fillRect(x + L - 2, y, 3, 128);
        x += L;
      }
      g.fillStyle = "#2a0b0c";
      g.fillRect(0, y + 125, w, 3);
    }
    grain(g, w, h, 5000, 0.08);
  }, { rep: [3, 2] });
const srn = (a, b) => rnd(a, b) * 2 - 1;
export const stripes = (cols, n, slant = 0, w = 256, h = 256) =>
  tx(w, h, (g) => {
    const s = w / n;
    for (let i = -n; i < n * 2; i++) {
      g.fillStyle = cols[((i % cols.length) + cols.length) % cols.length];
      g.beginPath();
      g.moveTo(i * s, 0);
      g.lineTo((i + 1) * s + 0.6, 0);
      g.lineTo((i + 1) * s + slant * w + 0.6, h);
      g.lineTo(i * s + slant * w, h);
      g.fill();
    }
  });
export const dots = (bg, fg, n, r) =>
  tx(512, 256, (g, w, h) => {
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    g.fillStyle = fg;
    const s = w / n;
    for (let y = -1; y < h / s + 1; y++)
      for (let x = -1; x <= n; x++) {
        g.beginPath();
        g.arc((x + (y & 1 ? 0.5 : 0)) * s, (y + 0.5) * s * 0.9, r * s, 0, TAU);
        g.fill();
      }
  });
export const plateTex = () =>
  tx(64, 512, (g, w, h) => {
    g.fillStyle = "#fffaf6";
    g.fillRect(0, 0, w, h);
    g.fillStyle = C.red;
    g.fillRect(0, h * 0.1, w, h * 0.022);
    g.fillRect(0, h * 0.145, w, h * 0.008);
  });
export const word = (s, { w = 512, h = 300, bg = "#fffaf3", fg = C.ink, size = 0.56, font = F, pad = 0.86 } = {}) =>
  tx(w, h, (g) => {
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    let z = h * size;
    g.font = `${z}px ${font}`;
    const m = g.measureText(s).width;
    if (m > w * pad) z *= (w * pad) / m;
    g.font = `${z}px ${font}`;
    g.textAlign = "center";
    g.fillStyle = fg;
    g.fillText(s, w / 2, h / 2 + z * 0.36);
    grain(g, w, h, 1400, 0.035);
  }, { clamp: true });
export const berryTex = () =>
  tx(256, 256, (g, w, h) => {
    const l = g.createLinearGradient(0, 0, 0, h);
    l.addColorStop(0, "#ffb7a8");
    l.addColorStop(0.16, "#e51c2e");
    l.addColorStop(1, "#b80720");
    g.fillStyle = l;
    g.fillRect(0, 0, w, h);
    for (let y = 1; y < 9; y++)
      for (let x = 0; x < 12; x++) {
        g.fillStyle = "#ffdc8a";
        g.beginPath();
        g.ellipse((x + (y & 1) / 2) * (w / 12) + 6, y * 28, 2.6, 5, 0, 0, TAU);
        g.fill();
      }
  });
export const spongeTex = () =>
  tx(256, 256, (g, w, h) => {
    g.fillStyle = "#f6cf83";
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1500; i++) {
      g.fillStyle = `rgba(${rnd(i) > 0.5 ? "190,120,50" : "255,236,180"},.35)`;
      g.beginPath();
      g.arc(rnd(i, 1) * w, rnd(i, 2) * h, rnd(i, 3) * 3, 0, TAU);
      g.fill();
    }
    for (const y of [0, 0.42]) {
      g.fillStyle = "#fffaf2";
      g.fillRect(0, y * h, w, h * (y ? 0.16 : 0.09));
    }
    for (let i = 0; i < 6; i++) {
      g.fillStyle = "#d31a30";
      g.beginPath();
      g.ellipse(18 + i * 44, h * 0.5, 17, 12, 0.2, 0, TAU);
      g.fill();
      g.fillStyle = "#ffc3b8";
      g.beginPath();
      g.ellipse(18 + i * 44, h * 0.5, 7, 5, 0.2, 0, TAU);
      g.fill();
    }
  });
export const phoneTex = (n) =>
  tx(400, 800, (g, w, h) => {
    g.fillStyle = "#fffaf6";
    g.fillRect(0, 0, w, h);
    g.fillStyle = C.red;
    g.fillRect(0, 0, w, 150);
    g.fillStyle = "#fff";
    g.font = '56px "kaku", sans-serif';
    g.textAlign = "center";
    g.fillText("誕生日会", w / 2, 108);
    g.fillStyle = C.ink;
    [["出席", n], ["欠席", 0], ["返事なし", 12 - n]].forEach(([a, b], i) => {
      const y = 270 + i * 180;
      g.textAlign = "left";
      g.font = '46px "kaku", sans-serif';
      g.fillText(a, 34, y);
      g.textAlign = "right";
      g.font = `96px ${F}`;
      g.fillText(b, w - 34, y + 18);
      g.fillStyle = "#e9c9cc";
      g.fillRect(34, y + 56, w - 68, 3);
      g.fillStyle = C.ink;
    });
  }, { clamp: true });
export const flagTex = () => {
  const s = "HAPPYBIRTHDAY";
  return tx(1664, 160, (g, w, h) => {
    [...s].forEach((c, i) => {
      g.fillStyle = [C.red, "#fff6ef", C.yel, C.ink][i % 4];
      g.fillRect(i * 128, 0, 128, h);
      g.fillStyle = [C.milk, C.red, C.ink, C.pink][i % 4];
      g.font = `74px ${F}`;
      g.textAlign = "center";
      g.fillText(c, i * 128 + 64, 82);
    });
  }, { clamp: true });
};
export const clockTex = () =>
  tx(512, 512, (g, w) => {
    g.fillStyle = "#fffaf3";
    g.fillRect(0, 0, w, w);
    g.translate(256, 256);
    g.fillStyle = C.ink;
    g.textAlign = "center";
    g.font = `52px ${F}`;
    for (let i = 1; i <= 12; i++) {
      const a = (i / 12) * TAU;
      g.fillText(i, Math.sin(a) * 182, -Math.cos(a) * 182 + 19);
    }
    for (let i = 0; i < 60; i++) {
      g.save();
      g.rotate((i / 60) * TAU);
      g.fillRect(-2, -240, i % 5 ? 3 : 7, 14);
      g.restore();
    }
  }, { clamp: true });

export const night = () =>
  tx(1024, 800, (g, w, h) => {
    const l = g.createLinearGradient(0, 0, 0, h);
    l.addColorStop(0, "#05020a");
    l.addColorStop(1, "#2a0b1c");
    g.fillStyle = l;
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) {
      const x = rnd(i, 1) * w, y = h * (0.62 + 0.36 * rnd(i, 2)), r = 5 + rnd(i, 3) * 11;
      g.fillStyle = ["#ffcf7a", "#ff8a5c", "#ffe6c4", "#ff5a6e"][i % 4];
      g.globalAlpha = 0.2 + 0.5 * rnd(i, 4);
      g.beginPath();
      g.arc(x, y, r, 0, TAU);
      g.fill();
    }
  }, { clamp: true });

export const facade = () =>
  tx(512, 512, (g, w, h) => {
    g.fillStyle = "#6b2c3a";
    g.fillRect(0, 0, w, h);
    for (let y = 0; y < 32; y++)
      for (let x = -1; x < 16; x++) {
        const v = rnd(x + 1, y);
        g.fillStyle = `rgb(${96 + v * 30},${40 + v * 14},${50 + v * 16})`;
        g.fillRect(x * 32 + (y & 1) * 16 + 1, y * 16 + 1, 30, 14);
      }
    g.fillStyle = "#b98c86";
    g.fillRect(0, 0, w, 20);
    g.fillStyle = "#2c0c16";
    g.fillRect(0, 20, w, 6);
  });
