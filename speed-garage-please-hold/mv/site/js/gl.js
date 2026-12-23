export const V = {
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  norm: (a) => {
    const l = Math.hypot(...a) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
  },
  mix: (a, b, t) => a.map((v, i) => v + (b[i] - v) * t),
};
export const mul4 = (a, b) => {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
  return o;
};
export const persp = (th, asp, n, f) => new Float32Array([1 / (th * asp), 0, 0, 0, 0, 1 / th, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, (2 * f * n) / (n - f), 0]);
export const view = (e, t, roll = 0) => {
  const z = V.norm(V.sub(e, t)), x0 = V.norm(V.cross([0, 1, 0], z)), y0 = V.cross(z, x0), c = Math.cos(roll), s = Math.sin(roll);
  const x = V.add(V.mul(x0, c), V.mul(y0, s)), y = V.add(V.mul(y0, c), V.mul(x0, -s));
  return { m: new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -V.dot(x, e), -V.dot(y, e), -V.dot(z, e), 1]), x, y, z };
};
export const rot = (ry = 0, rx = 0, rz = 0) => {
  const [a, b] = [Math.cos(ry), Math.sin(ry)], [c, d] = [Math.cos(rx), Math.sin(rx)], [e, f] = [Math.cos(rz), Math.sin(rz)];
  return [a * e + b * d * f, -a * f + b * d * e, b * c, c * f, c * e, -d, -b * e + a * d * f, b * f + a * d * e, a * c];
};
export const xf = (p, r, s = 1) => [r[0] * s, r[1] * s, r[2] * s, p[0], r[3] * s, r[4] * s, r[5] * s, p[1], r[6] * s, r[7] * s, r[8] * s, p[2]];
export const apply = (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2] + m[3], m[4] * v[0] + m[5] * v[1] + m[6] * v[2] + m[7], m[8] * v[0] + m[9] * v[1] + m[10] * v[2] + m[11]];
export const comp = (a, b) => {
  const o = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) o.push(a[r * 4] * b[c] + a[r * 4 + 1] * b[4 + c] + a[r * 4 + 2] * b[8 + c] + (c === 3 ? a[r * 4 + 3] : 0));
  return o;
};

export function kit(cv) {
  const gl = cv.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance", preserveDrawingBuffer: false });
  if (!gl) return null;
  const HF = !!(gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"));
  gl.getExtension("OES_texture_float_linear");
  const sh = (t, s) => {
    const o = gl.createShader(t);
    gl.shaderSource(o, "#version 300 es\nprecision highp float;precision highp int;precision highp sampler2DArray;precision highp usampler2DArray;\n" + s);
    gl.compileShader(o);
    return o;
  };
  const prog = (vs, fs, attr = []) => {
    const p = gl.createProgram(), a = sh(gl.VERTEX_SHADER, vs), b = sh(gl.FRAGMENT_SHADER, fs);
    gl.attachShader(p, a);
    gl.attachShader(p, b);
    attr.forEach((n, i) => gl.bindAttribLocation(p, i, n));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error([gl.getProgramInfoLog(p), gl.getShaderInfoLog(a), gl.getShaderInfoLog(b)].join("\n"));
    const u = {};
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
      const q = gl.getActiveUniform(p, i), n = q.name.replace("[0]", "");
      u[n] = { l: gl.getUniformLocation(p, q.name), t: q.type };
    }
    const set = (n, v) => {
      const q = u[n];
      if (!q) return;
      const l = q.l;
      switch (q.t) {
        case gl.FLOAT: return typeof v === "number" ? gl.uniform1f(l, v) : gl.uniform1fv(l, v);
        case gl.FLOAT_VEC2: return gl.uniform2fv(l, v);
        case gl.FLOAT_VEC3: return gl.uniform3fv(l, v);
        case gl.FLOAT_VEC4: return gl.uniform4fv(l, v);
        case gl.FLOAT_MAT4: return gl.uniformMatrix4fv(l, false, v);
        default: return gl.uniform1i(l, v);
      }
    };
    return { p, set, use: (o = {}) => (gl.useProgram(p), Object.entries(o).forEach(([k, v]) => set(k, v))) };
  };
  const mesh = (data, sizes, idx, inst = []) => {
    const vao = gl.createVertexArray(), vb = gl.createBuffer(), stride = sizes.reduce((a, b) => a + b, 0) * 4;
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    let off = 0, k = 0;
    for (const s of sizes) {
      gl.enableVertexAttribArray(k);
      gl.vertexAttribPointer(k++, s, gl.FLOAT, false, stride, off);
      off += s * 4;
    }
    const ib = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(idx), gl.STATIC_DRAW);
    const jb = gl.createBuffer(), n = inst.reduce((a, b) => a + b, 0);
    if (n) {
      gl.bindBuffer(gl.ARRAY_BUFFER, jb);
      let o = 0;
      for (const s of inst) {
        gl.enableVertexAttribArray(k);
        gl.vertexAttribPointer(k, s, gl.FLOAT, false, n * 4, o);
        gl.vertexAttribDivisor(k++, 1);
        o += s * 4;
      }
    }
    gl.bindVertexArray(null);
    return {
      n, draw(list) {
        gl.bindVertexArray(vao);
        if (n) {
          if (!list.length) return;
          gl.bindBuffer(gl.ARRAY_BUFFER, jb);
          gl.bufferData(gl.ARRAY_BUFFER, list instanceof Float32Array ? list : new Float32Array(list), gl.DYNAMIC_DRAW);
          gl.drawElementsInstanced(gl.TRIANGLES, idx.length, gl.UNSIGNED_INT, 0, list.length / n);
        } else gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_INT, 0);
      },
    };
  };
  const target = (w, h, o = {}) => {
    const t = gl.createTexture(), f = gl.createFramebuffer(), hdr = HF && o.hdr !== false;
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texStorage2D(gl.TEXTURE_2D, 1, hdr ? gl.RGBA16F : gl.RGBA8, w, h);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    let ms = null, rc, rd;
    if (o.depth) {
      const s = Math.min(o.samples || 0, gl.getInternalformatParameter(gl.RENDERBUFFER, hdr ? gl.RGBA16F : gl.RGBA8, gl.SAMPLES)[0] || 0);
      rd = gl.createRenderbuffer();
      if (s > 1) {
        ms = gl.createFramebuffer();
        rc = gl.createRenderbuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, ms);
        gl.bindRenderbuffer(gl.RENDERBUFFER, rc);
        gl.renderbufferStorageMultisample(gl.RENDERBUFFER, s, hdr ? gl.RGBA16F : gl.RGBA8, w, h);
        gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, rc);
        gl.bindRenderbuffer(gl.RENDERBUFFER, rd);
        gl.renderbufferStorageMultisample(gl.RENDERBUFFER, s, gl.DEPTH_COMPONENT24, w, h);
      } else {
        gl.bindRenderbuffer(gl.RENDERBUFFER, rd);
        gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h);
      }
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rd);
    }
    return {
      t, w, h,
      bind() {
        gl.bindFramebuffer(gl.FRAMEBUFFER, ms || f);
        gl.viewport(0, 0, w, h);
      },
      resolve() {
        if (!ms) return;
        gl.bindFramebuffer(gl.READ_FRAMEBUFFER, ms);
        gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, f);
        gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
      },
      free() {
        gl.deleteTexture(t);
        gl.deleteFramebuffer(f);
        if (ms) gl.deleteFramebuffer(ms);
        if (rc) gl.deleteRenderbuffer(rc);
        if (rd) gl.deleteRenderbuffer(rd);
      },
    };
  };
  const quad = mesh([-1, -1, 3, -1, -1, 3], [2], [0, 1, 2]);
  const bindTex = (i, t, arr) => {
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(arr ? gl.TEXTURE_2D_ARRAY : gl.TEXTURE_2D, t);
  };
  return { gl, prog, mesh, target, quad, bindTex, HF };
}

export function roundBox() {
  const d = [], ix = [], N = 3;
  for (let f = 0; f < 6; f++) {
    const a = f >> 1, s = f & 1 ? 1 : -1, b = (a + 1) % 3, c = (a + 2) % 3, base = d.length / 6;
    const u = [];
    for (let i = 0; i <= N; i++) u.push([-1, Math.tan((-1 + i / N) * (Math.PI / 4))]);
    for (let i = 0; i <= N; i++) u.push([1, Math.tan((i / N) * (Math.PI / 4))]);
    for (const [cy, y] of u)
      for (const [cx, x] of u) {
        const n = [0, 0, 0], q = [0, 0, 0];
        n[a] = s;
        n[b] = x;
        n[c] = y;
        q[a] = s;
        q[b] = cx;
        q[c] = cy;
        const l = Math.hypot(...n);
        d.push(...q, n[0] / l, n[1] / l, n[2] / l);
      }
    const m = u.length;
    for (let j = 0; j < m - 1; j++) for (let i = 0; i < m - 1; i++) {
      const o = base + j * m + i;
      ix.push(o, o + 1, o + m, o + 1, o + m + 1, o + m);
    }
  }
  return { d, ix };
}
export function loft(sec, cap = true) {
  const d = [], ix = [], Q = 6;
  const ring = ([w, h, r, z, cy = 0]) => {
    const o = [];
    for (let k = 0; k < 4; k++) {
      const sx = [1, -1, -1, 1][k], sy = [1, 1, -1, -1][k];
      for (let i = 0; i <= Q; i++) {
        const a = (k + i / Q) * (Math.PI / 2);
        o.push([sx * (w - r) + Math.cos(a) * r, sy * (h - r) + Math.sin(a) * r + cy, z, Math.cos(a), Math.sin(a)]);
      }
    }
    return o;
  };
  const R = sec.map(ring), m = R[0].length;
  for (let s = 0; s < sec.length - 1; s++) {
    const A = R[s], B = R[s + 1], base = d.length / 7;
    for (let i = 0; i <= m; i++) {
      const a = A[i % m], b = B[i % m], e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], t = [-(a[4] + b[4]) / 2, (a[3] + b[3]) / 2, 0];
      const n = [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]], l = Math.hypot(...n) || 1;
      for (const p of [a, b]) d.push(p[0], p[1], p[2], n[0] / l, n[1] / l, n[2] / l, s);
    }
    for (let i = 0; i < m; i++) {
      const o = base + i * 2;
      ix.push(o, o + 1, o + 2, o + 1, o + 3, o + 2);
    }
  }
  if (cap) {
    const base = d.length / 7, A = R[0];
    d.push(0, 0, sec[0][3], 0, 0, -1, 99);
    for (const p of A) d.push(p[0], p[1], p[2], 0, 0, -1, 99);
    for (let i = 0; i < m; i++) ix.push(base, base + 1 + ((i + 1) % m), base + 1 + i);
  }
  return { d, ix };
}
export function patch(n = 20) {
  const d = [], ix = [];
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) d.push((i / n) * 2 - 1, (j / n) * 2 - 1);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const o = j * (n + 1) + i;
    ix.push(o, o + 1, o + n + 1, o + 1, o + n + 2, o + n + 1);
  }
  return { d, ix };
}
