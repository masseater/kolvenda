import { VS, FS, QVS, COPY, BLUR, POST } from "./shader.js";
export const lin = (h) => [1, 3, 5].map((i) => Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 2.2));
export class Geo {
  v = [];
  put(p, n, c, k, u) {
    this.v.push(p[0], p[1], p[2], n[0], n[1], n[2], c[0], c[1], c[2], k, u[0], u[1]);
  }
  quad(a, b, c, d, col, kind = 0, uv = null, nn = null) {
    const e = [0, 1, 2].map((i) => b[i] - a[i]), f = [0, 1, 2].map((i) => d[i] - a[i]);
    let n = nn || [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]];
    const l = Math.hypot(...n) || 1;
    n = n.map((x) => x / l);
    const u = uv || [[0, 0], [0, 0], [0, 0], [0, 0]];
    const P = [a, b, c, d];
    for (const i of [0, 1, 2, 0, 2, 3]) this.put(P[i], n, col, kind, typeof uv === "function" ? uv(P[i]) : u[i]);
    return this;
  }
  box(x0, x1, y0, y1, d0, d1, col, kind = 0, uv = null, skip = "") {
    const q = (n, ...p) => this.quad(...p, col, kind, uv, n);
    if (!skip.includes("l")) q([-1, 0, 0], [x0, y0, d0], [x0, y0, d1], [x0, y1, d1], [x0, y1, d0]);
    if (!skip.includes("r")) q([1, 0, 0], [x1, y0, d0], [x1, y0, d1], [x1, y1, d1], [x1, y1, d0]);
    if (!skip.includes("b")) q([0, -1, 0], [x0, y0, d0], [x1, y0, d0], [x1, y0, d1], [x0, y0, d1]);
    if (!skip.includes("t")) q([0, 1, 0], [x0, y1, d0], [x1, y1, d0], [x1, y1, d1], [x0, y1, d1]);
    if (!skip.includes("n")) q([0, 0, -1], [x0, y0, d0], [x1, y0, d0], [x1, y1, d0], [x0, y1, d0]);
    if (!skip.includes("f")) q([0, 0, 1], [x0, y0, d1], [x1, y0, d1], [x1, y1, d1], [x0, y1, d1]);
    return this;
  }
  tube(a, b, r, col, kind = 0, n = 6, uv = null) {
    const ax = [0, 1, 2].map((i) => b[i] - a[i]), l = Math.hypot(...ax), w = ax.map((x) => x / l);
    const h = Math.abs(w[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
    const cr = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]];
    let u = cr(w, h);
    const lu = Math.hypot(...u);
    u = u.map((x) => x / lu);
    const v = cr(w, u);
    const ring = (o, t) => [0, 1, 2].map((i) => o[i] + (u[i] * Math.cos(t) + v[i] * Math.sin(t)) * r);
    for (let i = 0; i < n; i++) {
      const s = (i / n) * 6.2832, t = ((i + 1) / n) * 6.2832, m = (s + t) / 2;
      this.quad(ring(a, s), ring(a, t), ring(b, t), ring(b, s), col, kind, uv, [0, 1, 2].map((j) => u[j] * Math.cos(m) + v[j] * Math.sin(m)));
    }
    return this;
  }
}
export class Engine {
  constructor(cv) {
    const gl = (this.gl = cv.getContext("webgl2", { antialias: false, alpha: false, depth: false, powerPreference: "high-performance", preserveDrawingBuffer: true }));
    if (!gl) throw new Error("webgl2");
    this.hdr = !!gl.getExtension("EXT_color_buffer_float") || !!gl.getExtension("EXT_color_buffer_half_float");
    gl.getExtension("OES_texture_float_linear");
    this.aniso = gl.getExtension("EXT_texture_filter_anisotropic");
    const sh = (t, s) => {
      const o = gl.createShader(t);
      gl.shaderSource(o, s);
      gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o));
      return o;
    };
    const prog = (v, f) => {
      const p = gl.createProgram();
      gl.attachShader(p, sh(gl.VERTEX_SHADER, v));
      gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f));
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
      const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < n; i++) {
        const a = gl.getActiveUniform(p, i), nm = a.name.replace("[0]", "");
        const loc = gl.getUniformLocation(p, a.name), ty = a.type;
        u[nm] = (x) => {
          if (ty === gl.FLOAT) gl.uniform1f(loc, x);
          else if (ty === gl.FLOAT_VEC2) gl.uniform2fv(loc, x);
          else if (ty === gl.FLOAT_VEC3) gl.uniform3fv(loc, x);
          else if (ty === gl.FLOAT_VEC4) gl.uniform4fv(loc, x);
          else if (ty === gl.FLOAT_MAT4) gl.uniformMatrix4fv(loc, false, x);
          else gl.uniform1i(loc, x);
        };
      }
      return { p, u };
    };
    this.main = prog(VS, FS);
    this.copy = prog(QVS, COPY);
    this.blur = prog(QVS, BLUR);
    this.post = prog(QVS, POST);
    this.none = gl.createVertexArray();
    this.w = this.h = 0;
  }
  mesh(geo, inst, dyn = false) {
    const gl = this.gl, vao = gl.createVertexArray(), vb = gl.createBuffer(), ib = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(geo.v), gl.STATIC_DRAW);
    [[0, 3, 0], [1, 3, 12], [2, 4, 24], [3, 2, 40]].forEach(([l, n, o]) => {
      gl.enableVertexAttribArray(l);
      gl.vertexAttribPointer(l, n, gl.FLOAT, false, 48, o);
    });
    for (const l of [4, 5, 6]) {
      gl.enableVertexAttribArray(l);
      gl.vertexAttribDivisor(l, 1);
    }
    if (!dyn) inst.sort((a, b) => a[2] - b[2]);
    const data = new Float32Array(inst.flat());
    gl.bindBuffer(gl.ARRAY_BUFFER, ib);
    gl.bufferData(gl.ARRAY_BUFFER, data, dyn ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW);
    return { vao, ib, n: geo.v.length / 12, count: inst.length, ds: inst.map((i) => i[2]), dyn, cap: inst.length };
  }
  update(m, inst) {
    const gl = this.gl;
    gl.bindBuffer(gl.ARRAY_BUFFER, m.ib);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, new Float32Array(inst.flat()));
    m.count = inst.length;
  }
  draw(m, d0 = -1e9, d1 = 1e9) {
    const gl = this.gl;
    let a = 0, b = m.count;
    if (!m.dyn) {
      const f = (x) => {
        let l = 0, h = m.ds.length;
        while (l < h) {
          const k = (l + h) >> 1;
          m.ds[k] < x ? (l = k + 1) : (h = k);
        }
        return l;
      };
      a = f(d0);
      b = f(d1);
    }
    if (b <= a) return;
    gl.bindVertexArray(m.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, m.ib);
    [4, 5, 6].forEach((l, i) => gl.vertexAttribPointer(l, 4, gl.FLOAT, false, 48, a * 48 + i * 16));
    gl.drawArraysInstanced(gl.TRIANGLES, 0, m.n, b - a);
  }
  texture(src, old, mip = true) {
    const gl = this.gl, t = old || gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE, src);
    if (!old) {
      for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      if (this.aniso && mip) gl.texParameterf(gl.TEXTURE_2D, this.aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    }
    if (mip) gl.generateMipmap(gl.TEXTURE_2D);
    return t;
  }
  target(w, h, depth) {
    const gl = this.gl, t = gl.createTexture(), f = gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, t);
    if (this.hdr) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    let r = null;
    if (depth) {
      r = gl.createRenderbuffer();
      gl.bindRenderbuffer(gl.RENDERBUFFER, r);
      gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT32F, w, h);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, r);
    }
    return { t, f, r, w, h };
  }
  size(w, h) {
    if (w === this.w && h === this.h) return;
    const gl = this.gl;
    for (const x of this.rts || []) {
      gl.deleteTexture(x.t);
      gl.deleteFramebuffer(x.f);
      if (x.r) gl.deleteRenderbuffer(x.r);
    }
    this.w = w;
    this.h = h;
    const q = (k) => [Math.max(2, Math.round(w / k)), Math.max(2, Math.round(h / k))];
    this.rts = [this.target(w, h, true), this.target(w, h), this.target(...q(4)), this.target(...q(4)), this.target(...q(12)), this.target(...q(12))];
  }
  pass(pr, dst, tex, set) {
    const gl = this.gl;
    gl.bindFramebuffer(gl.FRAMEBUFFER, dst ? dst.f : null);
    gl.viewport(0, 0, dst ? dst.w : gl.drawingBufferWidth, dst ? dst.h : gl.drawingBufferHeight);
    gl.useProgram(pr.p);
    gl.bindVertexArray(this.none);
    tex.forEach((t, i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, t);
    });
    set(pr.u);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  frame(n, scene, look) {
    const gl = this.gl, [A, ACC, q1, q2, s1, s2] = this.rts;
    gl.disable(gl.DITHER);
    for (let i = 0; i < n; i++) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, A.f);
      gl.viewport(0, 0, A.w, A.h);
      gl.enable(gl.DEPTH_TEST);
      gl.depthMask(true);
      gl.disable(gl.BLEND);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.useProgram(this.main.p);
      scene(i, n, this.main.u);
      gl.disable(gl.DEPTH_TEST);
      if (i === 0) gl.disable(gl.BLEND);
      else {
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE);
      }
      this.pass(this.copy, ACC, [A.t], (u) => (u.a(0), u.w(1 / n)));
    }
    gl.disable(gl.BLEND);
    const bl = (src, dst, x, y, w) => this.pass(this.blur, dst, [src.t], (u) => (u.a(0), u.s([x, y]), u.w(w)));
    bl(ACC, q1, 1 / q1.w, 0, 0.95);
    bl(q1, q2, 0, 1 / q1.h, 0);
    bl(q2, s1, 1 / s1.w, 0, 0);
    bl(s1, s2, 0, 1 / s1.h, 0);
    this.pass(this.post, null, [ACC.t, q2.t, s2.t], (u) => {
      u.a(0);
      u.b(1);
      u.c2(2);
      u.g(look.gain);
      u.f(look.fade);
      u.fc(look.fadeTo);
      u.px && u.px([1 / A.w, 1 / A.h]);
    });
  }
}
