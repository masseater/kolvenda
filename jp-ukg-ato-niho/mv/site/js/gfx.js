import { HEAD, VS_G, FS_G, VS_F, FS_SKY, FS_BLUR, FS_TEX, FS_POST } from "./shaders.js";

export const M4 = {
  hitPoint(S, asp, p) {
    const m = M4.mul(M4.persp(S.fov, asp, 0.08, 260), M4.look(S.eye, S.at, S.roll || 0)), q = [0, 1, 2, 3].map((i) => m[i] * p[0] + m[4 + i] * p[1] + m[8 + i] * p[2] + m[12 + i]);
    return [0.5 + (0.5 * q[0]) / q[3], 0.5 - (0.5 * q[1]) / q[3], q[3]];
  },
  id: () => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
  mul(a, b) {
    const o = new Array(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    return o;
  },
  t: (x, y, z) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1],
  s: (x, y = x, z = x) => [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1],
  rx(a) {
    const c = Math.cos(a), s = Math.sin(a);
    return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1];
  },
  ry(a) {
    const c = Math.cos(a), s = Math.sin(a);
    return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1];
  },
  rz(a) {
    const c = Math.cos(a), s = Math.sin(a);
    return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  },
  chain: (...m) => m.reduce((a, b) => M4.mul(a, b)),
  persp(f, a, n, r) {
    const t = 1 / Math.tan(f / 2);
    return [t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (r + n) / (n - r), -1, 0, 0, (2 * r * n) / (n - r), 0];
  },
  look(e, c, roll = 0) {
    const n = (v) => ((v = v), Math.hypot(...v)) && v.map((q) => q / Math.hypot(...v));
    const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const z = n([e[0] - c[0], e[1] - c[1], e[2] - c[2]]);
    const up0 = Math.abs(z[1]) > 0.98 ? [0, 0, -1] : [0, 1, 0];
    let x = n(cr(up0, z)), y = cr(z, x);
    if (roll) {
      const cs = Math.cos(roll), sn = Math.sin(roll), X = x.map((v, i) => v * cs + y[i] * sn);
      y = y.map((v, i) => v * cs - x[i] * sn);
      x = X;
    }
    const d = (a) => -(a[0] * e[0] + a[1] * e[1] + a[2] * e[2]);
    return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, d(x), d(y), d(z), 1];
  },
  inv(m) {
    const [a, b, c, d, e, f, g, h, i, j, k, l, n, o, p, q] = m;
    const A = a * f - b * e, B = a * g - c * e, C = a * h - d * e, E = b * g - c * f, F = b * h - d * f, G = c * h - d * g, H = i * o - j * n, I = i * p - k * n, J = i * q - l * n, K = j * p - k * o, L = j * q - l * o, N = k * q - l * p;
    const t = 1 / (A * N - B * L + C * K + E * J - F * I + G * H);
    return [(f * N - g * L + h * K) * t, (c * L - b * N - d * K) * t, (o * G - p * F + q * E) * t, (k * F - j * G - l * E) * t, (g * J - e * N - h * I) * t, (a * N - c * J + d * I) * t, (p * C - n * G - q * B) * t, (i * G - k * C + l * B) * t, (e * L - f * J + h * H) * t, (b * J - a * L - d * H) * t, (n * F - o * C + q * A) * t, (j * C - i * F - l * A) * t, (f * I - e * K - g * H) * t, (a * K - b * I + c * H) * t, (o * B - n * E - p * A) * t, (i * E - j * B + k * A) * t];
  },
};

export function makeGfx(canvas) {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: "high-performance", preserveDrawingBuffer: false });
  if (!gl) return null;
  const sh = (t, s) => {
    const o = gl.createShader(t);
    gl.shaderSource(o, s);
    gl.compileShader(o);
    return o;
  };
  const prog = (v, f) => {
    const p = gl.createProgram(), a = sh(gl.VERTEX_SHADER, v), b = sh(gl.FRAGMENT_SHADER, f);
    gl.attachShader(p, a);
    gl.attachShader(p, b);
    gl.linkProgram(p);
    return { p, a, b, u: {} };
  };
  const fin = (P) => {
    if (!gl.getProgramParameter(P.p, gl.LINK_STATUS)) throw new Error("shader " + (gl.getShaderInfoLog(P.a) || "") + (gl.getShaderInfoLog(P.b) || "") + gl.getProgramInfoLog(P.p));
    const n = gl.getProgramParameter(P.p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) {
      const a = gl.getActiveUniform(P.p, i), k = a.name.replace("[0]", "");
      P.u[k] = gl.getUniformLocation(P.p, a.name);
    }
    return P;
  };
  const pr = { g: prog(VS_G, FS_G), sky: prog(VS_F, FS_SKY), blur: prog(VS_F, FS_BLUR), tex: prog(VS_F, FS_TEX), post: prog(VS_F, FS_POST) };
  for (const k in pr) fin(pr[k]);
  const tri = gl.createVertexArray();
  gl.bindVertexArray(tri);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const tex = (w, h, filt = gl.LINEAR, wrap = gl.CLAMP_TO_EDGE, data = null, ifmt = gl.RGBA8, fmt = gl.RGBA, type = gl.UNSIGNED_BYTE) => {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, ifmt, w, h, 0, fmt, type, data);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filt);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filt === gl.NEAREST ? gl.NEAREST : gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
    return t;
  };
  const fbo = (w, h, n, depth, ms = 0) => {
    const f = gl.createFramebuffer(), t = [], rb = [];
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    for (let i = 0; i < n; i++) {
      if (ms) {
        const r = gl.createRenderbuffer();
        gl.bindRenderbuffer(gl.RENDERBUFFER, r);
        gl.renderbufferStorageMultisample(gl.RENDERBUFFER, ms, gl.RGBA8, w, h);
        gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.RENDERBUFFER, r);
        rb.push(r);
      } else {
        const x = tex(w, h);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, x, 0);
        t.push(x);
      }
    }
    if (depth) {
      const r = gl.createRenderbuffer();
      gl.bindRenderbuffer(gl.RENDERBUFFER, r);
      ms ? gl.renderbufferStorageMultisample(gl.RENDERBUFFER, ms, gl.DEPTH_COMPONENT24, w, h) : gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, r);
      rb.push(r);
    }
    gl.drawBuffers([...Array(n)].map((_, i) => gl.COLOR_ATTACHMENT0 + i));
    return { f, t, w, h, n, del() {
      gl.deleteFramebuffer(f);
      t.forEach((q) => gl.deleteTexture(q));
      rb.forEach((q) => gl.deleteRenderbuffer(q));
    } };
  };
  const paperTex = (() => {
    const o = fbo(1024, 1024, 1, false);
    gl.viewport(0, 0, 1024, 1024);
    gl.useProgram(pr.tex.p);
    gl.bindVertexArray(tri);
    gl.disable(gl.DEPTH_TEST);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindTexture(gl.TEXTURE_2D, o.t[0]);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    return o.t[0];
  })();
  const blank = tex(1, 1, gl.LINEAR, gl.CLAMP_TO_EDGE, new Uint8Array(4));
  let matTex, F = null;
  const G = {
    gl, M4, blank,
    setMats(arr) {
      const n = arr.length, d = new Float32Array(n * 3 * 4);
      arr.forEach((m, i) => {
        d.set(m.lit, i * 4);
        d.set(m.shade, (n + i) * 4);
        d.set([m.type || 0, m.line ?? 1, m.em ?? 0.8, m.k ?? 0], (2 * n + i) * 4);
      });
      matTex = tex(n, 3, gl.NEAREST, gl.CLAMP_TO_EDGE, d, gl.RGBA32F, gl.RGBA, gl.FLOAT);
    },
    mesh(v, i) {
      const a = gl.createVertexArray();
      gl.bindVertexArray(a);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
      [[3, 0], [3, 12], [2, 24], [2, 32]].forEach(([n, o], k) => {
        gl.enableVertexAttribArray(k);
        gl.vertexAttribPointer(k, n, gl.FLOAT, false, 40, o);
      });
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(i), gl.STATIC_DRAW);
      return { a, n: i.length };
    },
    texture(src, { mip = true, wrap = gl.CLAMP_TO_EDGE, near = false } = {}) {
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      if (src.data && !src.getContext) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, src.width, src.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, src.data);
      else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, src);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      if (mip) gl.generateMipmap(gl.TEXTURE_2D);
      const an = gl.getExtension("EXT_texture_filter_anisotropic");
      if (an && mip) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, near ? gl.NEAREST : mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, near ? gl.NEAREST : gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
      return t;
    },
    ink(cC, cK) {
      const w = cC.width, h = cC.height, a = cC.getContext("2d").getImageData(0, 0, w, h).data, k = cK && cK.getContext("2d").getImageData(0, 0, w, h).data, o = new Uint8Array(w * h * 4);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const s = (y * w + x) * 4, q = ((h - 1 - y) * w + x) * 4;
        o[q] = a[s + 2];
        o[q + 1] = a[s];
        o[q + 2] = a[s + 1];
        o[q + 3] = k ? k[s + 3] : 0;
      }
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, o);
      gl.generateMipmap(gl.TEXTURE_2D);
      const an = gl.getExtension("EXT_texture_filter_anisotropic");
      if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return t;
    },
    size(w, h, pw, ph, ms) {
      if (F) [F.ms, F.g, F.r, F.b1, F.b2, F.b3, F.b4].forEach((f) => f && f.del());
      const smp = ms ? Math.min(ms, gl.getParameter(gl.MAX_SAMPLES)) : 0;
      const q = (n, d) => Math.max(8, Math.round(n / d));
      F = { w, h, pw, ph, ms: smp ? fbo(pw, ph, 3, true, smp) : null, g: fbo(pw, ph, 3, !smp), r: fbo(q(pw, 2), q(ph, 2), 3, true), b1: fbo(q(pw, 4), q(ph, 4), 1), b2: fbo(q(pw, 4), q(ph, 4), 1), b3: fbo(q(pw, 14), q(ph, 14), 1), b4: fbo(q(pw, 14), q(ph, 14), 1) };
    },
    overlay(slot, cv) {
      const k = slot ? "oK" : "oC";
      if (!G[k]) {
        G[k] = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, G[k]);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      }
      gl.bindTexture(gl.TEXTURE_2D, G[k]);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, cv);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    },
    frame(list, S) {
      const asp = S.asp || F.pw / F.ph, V = M4.look(S.eye, S.at, S.roll || 0), P = M4.persp(S.fov, asp, S.near || 0.08, 260);
      const VP = M4.mul(P, V), IVP = M4.inv(VP);
      const bindT = (n, t, u) => {
        gl.activeTexture(gl.TEXTURE0 + n);
        gl.bindTexture(gl.TEXTURE_2D, t);
        if (u) gl.uniform1i(u, n);
      };
      const pass = (f, mir) => {
        gl.bindFramebuffer(gl.FRAMEBUFFER, f.f);
        gl.viewport(0, 0, f.w, f.h);
        gl.disable(gl.BLEND);
        gl.disable(gl.CULL_FACE);
        gl.disable(gl.DEPTH_TEST);
        gl.clear(gl.DEPTH_BUFFER_BIT);
        let q = pr.sky;
        gl.useProgram(q.p);
        gl.bindVertexArray(tri);
        gl.uniformMatrix4fv(q.u.IVP, false, IVP);
        gl.uniform3fv(q.u.eye, S.eye);
        gl.uniform1f(q.u.mir, mir);
        gl.uniform1f(q.u.time, S.t);
        gl.uniform4fv(q.u.s0, S.sky[0]);
        gl.uniform4fv(q.u.s1, S.sky[1]);
        gl.uniform4fv(q.u.s2, S.sky[2]);
        gl.uniform4fv(q.u.cl, S.cloud);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.enable(gl.DEPTH_TEST);
        gl.depthFunc(gl.LEQUAL);
        q = pr.g;
        const u = q.u;
        gl.useProgram(q.p);
        gl.uniformMatrix4fv(u.VP, false, VP);
        gl.uniform3fv(u.eye, S.eye);
        gl.uniform3fv(u.sun, S.sun);
        gl.uniform2f(u.res, f.w, f.h);
        gl.uniform1f(u.mir, mir);
        gl.uniform1f(u.time, S.t);
        gl.uniform1f(u.rain, S.rain);
        gl.uniform1f(u.wet, S.wet);
        gl.uniform4fv(u.amb, S.amb);
        gl.uniform4fv(u.fogI, S.fogI);
        gl.uniform2fv(u.fogP, S.fogP);
        gl.uniform4fv(u.red, S.red);
        gl.uniform4fv(u.warm, S.warm);
        gl.uniform4fv(u.trn, S.trn);
        gl.uniform4fv(u.lampA, S.lampA);
        bindT(0, matTex, u.mats);
        bindT(1, blank, u.tex);
        bindT(2, mir < 0 ? blank : F.r.t[0], u.rC);
        bindT(3, mir < 0 ? blank : F.r.t[2], u.rE);
        for (const it of list) {
          if (it.ground && mir < 0) continue;
          if (it.noMir && mir < 0) continue;
          gl.uniformMatrix4fv(u.M, false, it.m || I4);
          gl.uniform1f(u.ridO, it.rid || 0);
          gl.uniform4fv(u.tint, it.tint || NOT);
          bindT(1, it.tex || blank);
          gl.bindVertexArray(it.g.a);
          gl.drawElements(gl.TRIANGLES, it.g.n, gl.UNSIGNED_INT, 0);
        }
      };
      if (S.wet > 0.01) pass(F.r, -1);
      pass(F.ms || F.g, 1);
      if (F.ms) {
        gl.bindFramebuffer(gl.READ_FRAMEBUFFER, F.ms.f);
        gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, F.g.f);
        for (let i = 0; i < 3; i++) {
          gl.readBuffer(gl.COLOR_ATTACHMENT0 + i);
          gl.drawBuffers([0, 1, 2].map((k) => (k === i ? gl.COLOR_ATTACHMENT0 + i : gl.NONE)));
          gl.blitFramebuffer(0, 0, F.pw, F.ph, 0, 0, F.pw, F.ph, gl.COLOR_BUFFER_BIT, gl.NEAREST);
        }
        gl.drawBuffers([0, 1, 2].map((i) => gl.COLOR_ATTACHMENT0 + i));
        gl.readBuffer(gl.COLOR_ATTACHMENT0);
      }
      gl.disable(gl.DEPTH_TEST);
      gl.bindVertexArray(tri);
      const bl = pr.blur;
      gl.useProgram(bl.p);
      const go = (src, dst, dx, dy) => {
        gl.bindFramebuffer(gl.FRAMEBUFFER, dst.f);
        gl.viewport(0, 0, dst.w, dst.h);
        bindT(0, src, bl.u.s);
        gl.uniform2f(bl.u.d, dx / dst.w, dy / dst.h);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
      go(F.g.t[2], F.b1, 1, 0);
      go(F.b1.t[0], F.b2, 0, 1);
      go(F.b2.t[0], F.b1, 2, 0);
      go(F.b1.t[0], F.b2, 0, 2);
      go(F.b2.t[0], F.b3, 1, 0);
      go(F.b3.t[0], F.b4, 0, 1);
      go(F.b4.t[0], F.b3, 2, 0);
      go(F.b3.t[0], F.b4, 0, 2);
      const p = pr.post, U = p.u;
      gl.useProgram(p.p);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, F.w, F.h);
      bindT(0, F.g.t[0], U.g0);
      bindT(1, F.g.t[1], U.g1);
      bindT(2, F.b2.t[0], U.e1);
      bindT(3, F.b4.t[0], U.e2);
      bindT(4, paperTex, U.pt);
      bindT(5, G.oC || blank, U.ovC);
      bindT(6, G.oK || blank, U.ovK);
      gl.uniform2f(U.res, F.w, F.h);
      const X = S.post;
      for (const k in X) {
        const l = U[k], w = X[k];
        if (l === undefined) continue;
        if (typeof w === "number") gl.uniform1f(l, w);
        else gl[`uniform${w.length}fv`](l, w);
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    get F() {
      return F;
    },
  };
  const I4 = M4.id(), NOT = [0, 0, 0, -1];
  return G;
}
