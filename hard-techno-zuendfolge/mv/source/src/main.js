import { boot, render, SHOTS, dbg } from './mv.js';
import { BAR } from './music.js';
const cv = document.getElementById('gl');
const scale = +(new URLSearchParams(location.search).get('s') ?? 1);
const [w, h] = [1920 * scale, 1080 * scale];
const px = new Uint8Array(w * h * 4);
window.SHOTS = SHOTS;
window.BAR = BAR;
window.dbg = dbg;
window.go = boot(cv, scale).then(() => true);
window.frame = async (t, n, url) => {
  render(t, n);
  const gl = cv.getContext('webgl2');
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
  await fetch(url, { method: 'POST', body: new Blob([px]) });
};
