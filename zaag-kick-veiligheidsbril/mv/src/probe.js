import { stage } from "./render.js";
const c = document.createElement("canvas");
document.body.append(c);
const s = stage(c);
window.go = (t, w, h, idle) => {
  s.size(w, h, 1);
  s.frame(t, idle);
  return c.toDataURL("image/jpeg", 0.88);
};
window.scan = (a, b, fps) => {
  const W = 128, H = 72, gl = s.renderer.getContext(), px = new Uint8Array(W * H * 4), out = [], lin = Float32Array.from({ length: 256 }, (_, i) => (i / 255 <= 0.04045 ? i / 255 / 12.92 : ((i / 255 + 0.055) / 1.055) ** 2.4));
  s.size(W, H, 1);
  for (let k = a; k < b; k++) {
    s.frame(k / fps);
    gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, px);
    const cell = new Float32Array(16 * 9), red = new Float32Array(16 * 9);
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const i = (y * W + x) * 4, c = (y >> 3) * 16 + (x >> 3), R = lin[px[i]], G = lin[px[i + 1]], B = lin[px[i + 2]];
        cell[c] += (0.2126 * R + 0.7152 * G + 0.0722 * B) / 64;
        red[c] += (R + G + B > 0 && R / (R + G + B) >= 0.8 ? Math.max(0, R - G - B) : 0) / 64;
      }
    out.push([Array.from(cell, (v) => +v.toFixed(3)), Array.from(red, (v) => +v.toFixed(3)), s.renderer.info.render.triangles, s.renderer.info.render.calls]);
  }
  return out;
};
window.ready = true;
