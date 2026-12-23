export function context(canvas) {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: "high-performance", preserveDrawingBuffer: false });
  if (!gl) throw new Error("webgl2");
  if (!gl.getExtension("EXT_color_buffer_float") && !gl.getExtension("EXT_color_buffer_half_float")) throw new Error("float target");
  gl.getExtension("OES_texture_float_linear");
  return gl;
}

const HEAD = "#version 300 es\nprecision highp float;\nprecision highp int;\nprecision highp sampler2D;\n";

export function program(gl, vs, fs, name) {
  const make = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, HEAD + src);
    gl.compileShader(s);
    return s;
  };
  const v = make(gl.VERTEX_SHADER, vs), f = make(gl.FRAGMENT_SHADER, fs), p = gl.createProgram();
  gl.attachShader(p, v);
  gl.attachShader(p, f);
  gl.linkProgram(p);
  const o = { p, u: null };
  o.finish = () => {
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(`${name}: ${gl.getShaderInfoLog(v)}${gl.getShaderInfoLog(f)}${gl.getProgramInfoLog(p)}`);
    o.u = {};
    const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) {
      const a = gl.getActiveUniform(p, i), key = a.name.replace("[0]", "");
      o.u[key] = { l: gl.getUniformLocation(p, a.name), t: a.type, n: a.size };
    }
    return o;
  };
  return o;
}

export function bind(gl, prog, values, textures = {}) {
  gl.useProgram(prog.p);
  set(gl, prog, values);
  let i = 0;
  for (const k in textures) {
    const u = prog.u[k];
    if (!u || !textures[k]) continue;
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, textures[k]);
    gl.uniform1i(u.l, i++);
  }
}

export function set(gl, prog, values) {
  for (const k in values) {
    const u = prog.u[k], v = values[k];
    if (!u || v === undefined) continue;
    switch (u.t) {
      case gl.FLOAT:
        u.n > 1 ? gl.uniform1fv(u.l, v) : gl.uniform1f(u.l, v);
        break;
      case gl.INT:
      case gl.BOOL:
        gl.uniform1i(u.l, v);
        break;
      case gl.FLOAT_VEC2:
        gl.uniform2fv(u.l, v);
        break;
      case gl.FLOAT_VEC3:
        gl.uniform3fv(u.l, v);
        break;
      case gl.FLOAT_VEC4:
        gl.uniform4fv(u.l, v);
        break;
      case gl.FLOAT_MAT4:
        gl.uniformMatrix4fv(u.l, false, v);
        break;
    }
  }
}

export function texture(gl, w, h, fmt, { filter = gl.LINEAR, wrap = gl.CLAMP_TO_EDGE, mips = false } = {}) {
  const t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  const [internal, format, type] = { rgba8: [gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE], rgba16f: [gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT] }[fmt];
  gl.texStorage2D(gl.TEXTURE_2D, mips ? Math.floor(Math.log2(Math.max(w, h))) + 1 : 1, internal, w, h);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
  return t;
}

export function target(gl, texes, w, h) {
  const f = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, f);
  texes.forEach((t, i) => gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t, 0));
  gl.drawBuffers(texes.map((_, i) => gl.COLOR_ATTACHMENT0 + i));
  return { f, w, h };
}

export function depthTo(gl, fb, samples = 0) {
  const r = gl.createRenderbuffer();
  gl.bindRenderbuffer(gl.RENDERBUFFER, r);
  samples ? gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, gl.DEPTH_COMPONENT24, fb.w, fb.h) : gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, fb.w, fb.h);
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb.f);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, r);
  fb.d = r;
  return fb;
}

export function multisampled(gl, w, h, samples) {
  const f = gl.createFramebuffer(), rb = [gl.RGBA8, gl.RGBA16F].map((fmt, i) => {
    const r = gl.createRenderbuffer();
    gl.bindRenderbuffer(gl.RENDERBUFFER, r);
    gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, fmt, w, h);
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.RENDERBUFFER, r);
    return r;
  });
  gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
  const o = depthTo(gl, { f, w, h }, samples);
  o.rb = rb;
  return o;
}

export function buffer(gl, data, kind = gl.ARRAY_BUFFER, usage = gl.STATIC_DRAW) {
  const b = gl.createBuffer();
  gl.bindBuffer(kind, b);
  gl.bufferData(kind, data, usage);
  return b;
}

export function mesh(gl, attrs, index, instanced = []) {
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  for (const [loc, size, data] of attrs) {
    buffer(gl, data);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
  }
  let inst = null;
  if (instanced.length) {
    inst = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, inst);
    const stride = instanced.reduce((s, [, n]) => s + n, 0) * 4;
    let off = 0;
    for (const [loc, size] of instanced) {
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride, off);
      gl.vertexAttribDivisor(loc, 1);
      off += size * 4;
    }
  }
  let count = 0, type = 0;
  if (index) {
    buffer(gl, index, gl.ELEMENT_ARRAY_BUFFER);
    count = index.length;
    type = index instanceof Uint32Array ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT;
  }
  gl.bindVertexArray(null);
  return {
    count, inst,
    fill(data) {
      gl.bindBuffer(gl.ARRAY_BUFFER, inst);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
    },
    draw(n = 0) {
      gl.bindVertexArray(vao);
      n ? gl.drawElementsInstanced(gl.TRIANGLES, count, type, 0, n) : gl.drawElements(gl.TRIANGLES, count, type, 0);
    },
  };
}

export const quadVS = "out vec2 uv;void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(uv*2.-1.,0.,1.);}";
export function full(gl) {
  gl.bindVertexArray(null);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}
