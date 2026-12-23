import { V, mul4, persp, view, rot, xf, comp, apply, kit, roundBox, loft, patch } from "./gl.js";
import * as S from "./shaders.js";
import { atlas } from "./font.js";
import { Page } from "./tt.js";
import { rnd, clamp, lerp, TAU, noise } from "./song.js";
export const NL = 12;
export const pages = Array.from({ length: NL }, () => new Page());
const TVSEC = [[0.16, 0.13, 0.03, -0.42], [0.2, 0.17, 0.04, -0.4], [0.3, 0.25, 0.04, -0.1], [0.332, 0.286, 0.025, -0.06], [0.335, 0.29, 0.025, 0.005], [0.326, 0.281, 0.022, 0.02], [0.268, 0.206, 0.03, 0.018, 0.035], [0.255, 0.193, 0.035, -0.012, 0.035]];
const avg = (pg) => {
  const o = new Float32Array(36);
  for (let r = 0; r < 25; r++)
    for (let c = 0; c < 40; c++) {
      const k = (r * 40 + c) * 4, ch = pg.cells[k], fg = pg.cells[k + 1] & 15, bg = pg.cells[k + 1] >> 4;
      let f = 0.25;
      if (ch === 32) f = 0;
      else if (ch >= 128) {
        f = 0;
        for (let b = ch - 128; b; b >>= 1) f += (b & 1) / 6;
      }
      const g = (Math.min(2, Math.floor(r / 8.34)) * 4 + Math.floor(c / 10)) * 3;
      for (let i = 0; i < 3; i++) o[g + i] += ((((fg === 8 ? 0 : fg) >> i) & 1) * f + (((bg === 8 ? 0 : bg) >> i) & 1) * (1 - f)) / 83;
    }
  return o;
};
const mean = (a) => [0, 1, 2].map((i) => {
  let s = 0;
  for (let k = i; k < 36; k += 3) s += a[k];
  return s / 12;
});
const zero = { uNL: 0, uLp: new Float32Array(48), uLc: new Float32Array(36), uAmb: [0, 0, 0], uTv: new Float32Array(36), uTvP: [0, 0, 0, 0], uTvS: [0.25, 0.19], uSunC: [0, 0, 0], uRoom: [0, 0, 0], uTvE: 0 };

export function world(cv) {
  const k = kit(cv);
  if (!k) return null;
  const { gl } = k;
  const solidP = k.prog(S.SOLID_V, S.SOLID_F, ["a0", "a1", "a2", "a3", "a4", "a5", "a6"]);
  const tvP = k.prog(S.TV_V, S.TV_F, ["a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8"]);
  const scP = k.prog(S.SCREEN_V, S.SCREEN_F, ["a0", "a1", "a2", "a3", "a4", "a5", "a6"]);
  const faP = k.prog(S.FAC_V, S.FAC_F, ["a0", "a1", "a2", "a3", "a4"]);
  const grP = k.prog(S.GROUND_V, S.GROUND_F, ["a0"]), skP = k.prog(S.FULL, S.SKY_F, ["a0"]), glP = k.prog(S.GLOW_V, S.GLOW_F, ["a0", "a1", "a2", "a3"]);
  const pgP = k.prog(S.FULL, S.PAGE, ["a0"]), dnP = k.prog(S.FULL, S.DOWN_F, ["a0"]), upP = k.prog(S.FULL, S.UP_F, ["a0"]), poP = k.prog(S.FULL, S.POST_F, ["a0"]), fiP = k.prog(S.FULL, S.FIRE_F, ["a0"]);
  const rb = roundBox(), solid = k.mesh(rb.d, [3, 3], rb.ix, [4, 4, 4, 4, 4]), fac = k.mesh(rb.d, [3, 3], rb.ix, [4, 4, 4]);
  const lo = loft(TVSEC), tv = k.mesh(lo.d, [3, 3, 1], lo.ix, [4, 4, 4, 4, 4, 4]);
  const pt = patch(20), scr = k.mesh(pt.d, [2], pt.ix, [4, 4, 4, 4, 4, 4]);
  const glow = k.mesh([-1, -1, 1, -1, -1, 1, 1, 1], [2], [0, 1, 2, 1, 3, 2], [4, 4, 4]), plane = k.mesh([-1, -1, 1, -1, -1, 1, 1, 1], [2], [0, 1, 2, 1, 3, 2]);
  const at = atlas(), font = gl.createTexture();
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.bindTexture(gl.TEXTURE_2D, font);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, at.w, at.h, 0, gl.RED, gl.UNSIGNED_BYTE, at.data);
  const near = (t) => {
    for (const n of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(t, n, gl.NEAREST);
    for (const n of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(t, n, gl.CLAMP_TO_EDGE);
  };
  near(gl.TEXTURE_2D);
  const cells = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D_ARRAY, cells);
  gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 1, gl.RGBA8UI, 40, 25, NL);
  near(gl.TEXTURE_2D_ARRAY);
  const PWX = 480, PHX = 500, ptex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D_ARRAY, ptex);
  gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 9, gl.RGBA8, PWX, PHX, NL);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  for (const n of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D_ARRAY, n, gl.CLAMP_TO_EDGE);
  const an = gl.getExtension("EXT_texture_filter_anisotropic");
  if (an) gl.texParameterf(gl.TEXTURE_2D_ARRAY, an.TEXTURE_MAX_ANISOTROPY_EXT, 8);
  const pfb = pages.map((_, i) => {
    const f = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, ptex, 0, i);
    return f;
  });
  const WX = 256, WY = 64, win = gl.createTexture(), winB = new Uint8Array(WX * WY * 4);
  gl.bindTexture(gl.TEXTURE_2D, win);
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, WX, WY);
  near(gl.TEXTURE_2D);
  const fire = k.target(256, 128, { hdr: false });
  let main = null, ref = null, bl = [], W = 0, H = 0;
  const size = (w, h) => {
    if (w === W && h === H) return;
    W = w;
    H = h;
    [main, ref, ...bl].forEach((t) => t && t.free());
    main = k.target(w, h, { depth: true, samples: 4 });
    ref = k.target(Math.max(2, w >> 1), Math.max(2, h >> 1), { depth: true });
    bl = [];
    for (let i = 0, a = w, b = h; i < 6; i++) {
      a = Math.max(2, a >> 1);
      b = Math.max(2, b >> 1);
      bl.push(k.target(a, b), k.target(a, b));
    }
  };
  const full = (p, u) => {
    p.use(u);
    k.quad.draw();
  };
  const scene = (F, vw, vp, cam, clip, w, h, th, asp, mirror) => {
    const L = { ...zero, ...F.light }, base = { uVP: vp, uCam: cam, uT: F.t, uFog: F.fog, uFog2: F.fogC, uClip: clip };
    gl.disable(gl.BLEND);
    gl.depthMask(false);
    gl.disable(gl.DEPTH_TEST);
    const sy = mirror ? -1 : 1;
    full(skP, { ...base, uX: [vw.x[0], vw.x[1] * sy, vw.x[2]], uY: [vw.y[0], vw.y[1] * sy, vw.y[2]], uZ: [vw.z[0], vw.z[1] * sy, vw.z[2]], uTan: [th * asp, th], uSkyA: F.skyA, uSkyB: F.skyB, uSkyG: F.skyG ?? [0, 0, 0, 0] });
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    if (F.solids && F.solids.length) {
      solidP.use({ ...base, ...L, uBlink: F.blink ?? 1 });
      solid.draw(F.solids);
    }
    if (F.tvs && F.tvs.length) {
      k.bindTex(0, ptex, true);
      tvP.use({ ...base, ...L, uPages: 0 });
      tv.draw(F.tvs);
      k.bindTex(1, fire.t);
      scP.use({ ...base, uPages: 0, uSky: 1, uConv: F.conv ?? 1, uSnow: F.snow ?? 0, uOff: F.off ?? [0, 0, 0, 0], uGlass: F.glass ?? [0, 0, 0, 0], uFire: F.fire ?? 0 });
      scr.draw(F.tvs);
    }
    if (F.facs && F.facs.length) {
      k.bindTex(0, win);
      faP.use({ ...base, uWin: 0, uHole: F.hole ?? [0, 0, 0, 0], uHouse: F.house ?? 1, uSod: F.sod ?? 1, uGain: F.gain ?? 1.6, uBlue: F.blue ?? [0, 0, 0, 0], uHalo: F.halo ?? 1 });
      fac.draw(F.facs);
    }
    if (F.ground && !mirror) {
      k.bindTex(0, ref.t);
      grP.use({ ...base, ...L, uRef: 0, uRes: [w, h], uG: F.ground, uWet: F.wet, uBlue: F.blue ?? [0, 0, 0, 0] });
      plane.draw();
    }
    if (F.glows && F.glows.length) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      gl.depthMask(false);
      glP.use({ uVP: vp, uCam: cam, uX: vw.x, uY: [vw.y[0], vw.y[1], vw.y[2]] });
      glow.draw(F.glows);
      gl.depthMask(true);
      gl.disable(gl.BLEND);
    }
  };
  const render = (F) => {
    const asp = W / H, th = Math.max(F.cam.nh, F.cam.nw / asp) * (F.cam.zoom ?? 1);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    if (F.fire) {
      fire.bind();
      full(fiP, { uB: F.bursts.b, uBc: F.bursts.c });
    }
    k.bindTex(0, cells, true);
    k.bindTex(1, font);
    const used = [...new Set(F.used)];
    for (const i of used) gl.texSubImage3D((gl.activeTexture(gl.TEXTURE0), gl.TEXTURE_2D_ARRAY), 0, 0, 0, i, 40, 25, 1, gl.RGBA_INTEGER, gl.UNSIGNED_BYTE, pages[i].cells);
    gl.viewport(0, 0, PWX, PHX);
    pgP.use({ uCells: 0, uFont: 1, uFlash: F.flash ?? 1 });
    for (const i of used) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, pfb[i]);
      pgP.set("uLayer", i);
      k.quad.draw();
    }
    k.bindTex(0, ptex, true);
    gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
    if (F.win) {
      k.bindTex(0, win);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, WX, WY, gl.RGBA, gl.UNSIGNED_BYTE, winB);
    }
    const c = F.cam, vw = view(c.p, c.t, c.roll || 0), P = persp(th, asp, F.near ?? 0.01, F.far ?? 60);
    if (F.ground) {
      ref.bind();
      gl.clearColor(0, 0, 0, 1);
      gl.depthMask(true);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const m = mul4(vw.m, new Float32Array([1, 0, 0, 0, 0, -1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]));
      scene(F, vw, mul4(P, m), [c.p[0], -c.p[1], c.p[2]], 0.0, ref.w, ref.h, th, asp, true);
    }
    main.bind();
    gl.clearColor(0, 0, 0, 1);
    gl.depthMask(true);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    scene(F, vw, mul4(P, vw.m), c.p, -1e9, W, H, th, asp, false);
    main.resolve();
    gl.disable(gl.DEPTH_TEST);
    let src = main;
    for (let i = 0; i < 6; i++) {
      const d = bl[i * 2];
      d.bind();
      k.bindTex(0, src.t);
      full(dnP, { uA: 0, uPx: [1 / src.w, 1 / src.h], uTh: i ? 0 : 0.75 });
      src = d;
    }
    for (let i = 4; i >= 0; i--) {
      const d = bl[i * 2 + 1];
      d.bind();
      k.bindTex(0, src.t);
      k.bindTex(1, bl[i * 2].t);
      full(upP, { uA: 0, uB: 1, uPx: [1 / src.w, 1 / src.h], uK: 0.92 });
      src = d;
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, cv.width, cv.height);
    k.bindTex(0, main.t);
    k.bindTex(1, src.t);
    k.bindTex(2, ptex, true);
    const sw = Math.min(0.96, 1.25 / asp), sh = (sw * asp) / 1.333;
    full(poP, { uA: 0, uB: 1, uPages: 2, uT: F.t, uBloom: F.bloom ?? 0.16, uVhs: F.vhs ?? 0, uSplit: F.split ?? 0, uGrain: F.grain ?? 0.045, uExp: F.exp ?? 1, uSubA: F.subA ?? 0, uFade: F.fade ?? 1, uInv: 0, uRes: [cv.width, cv.height], uSub: [0.5 - sw / 2, asp < 1 ? 0.84 - sh * 0.92 : 1 - sh * 0.985, sw, sh] });
  };
  return { render, size, winB, WX, WY, gl, avg, mean };
}

export const sol = (o, m, h, r, c, mat = 0) => o.push(...m, h[0], h[1], h[2], r, c[0], c[1], c[2], mat);
export const box = (o, p, h, r, c, mat = 0, R = null) => sol(o, xf(p, R || rot()), h, r, c, mat);
export const seg = (o, a, b, r, c, mat = 0) => {
  const d = V.sub(b, a), l = Math.hypot(...d), y = V.norm(d), x = V.norm(V.cross(Math.abs(y[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0], y)), z = V.cross(x, y), m = V.mul(V.add(a, b), 0.5);
  sol(o, [x[0], y[0], z[0], m[0], x[1], y[1], z[1], m[1], x[2], y[2], z[2], m[2]], [r, l / 2 + r, r], r, c, mat);
};
export const tvInst = (o, m, layer, bright, bulge, crop, amb) => o.push(...m, layer, bright, bulge, 0, ...crop, ...amb, 0);
export const FULLCROP = [0, 0, 1, 1];
