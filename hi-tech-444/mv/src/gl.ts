import { type M, type V, persp, ortho, look, mul4, add, unit, clamp, trs } from "./math.ts";
import { type Geo, hull } from "./mesh.ts";
import * as sh from "./shaders.ts";

const STRIDE = 24;
export type C3 = V;
export interface Look {
  gloss?: number;
  line?: number;
  mode?: number;
  c2?: C3;
  k?: number;
  p?: number;
  q?: number;
}
class Bag {
  a: Float32Array;
  n = 0;
  constructor(size = 64) {
    this.a = new Float32Array(size * STRIDE);
  }
  room() {
    if ((this.n + 1) * STRIDE > this.a.length) {
      const b = new Float32Array(this.a.length * 2);
      b.set(this.a);
      this.a = b;
    }
    return this.n++ * STRIDE;
  }
}
export interface Mesh {
  geo: Geo;
  bag: Bag;
  vao?: WebGLVertexArrayObject;
  buf?: WebGLBuffer;
  count: number;
  cast: boolean;
}
const meshes: Mesh[] = [];
export function mesh(geo: Geo, cast = true): Mesh {
  const m: Mesh = { geo, bag: new Bag(), count: geo.i.length, cast };
  meshes.push(m);
  return m;
}

export interface Word {
  tex: WebGLTexture | null;
  w: number;
  h: number;
  cv: HTMLCanvasElement;
}
const words = new Map<string, Word>();
const SIZE = 200;
export function word(text: string, stroke = 26, face = "dela"): Word {
  const key = `${face}|${stroke}|${text}`, old = words.get(key);
  if (old) return old;
  const cv = document.createElement("canvas"), c = cv.getContext("2d")!;
  c.font = `${SIZE}px ${face}`;
  const lines = text.split("\n"), pad = stroke + 8, lh = SIZE * 1.08;
  const w = Math.max(...lines.map((l) => c.measureText(l).width));
  cv.width = Math.ceil(w + pad * 2);
  cv.height = Math.ceil(lh * lines.length + pad * 2);
  c.font = `${SIZE}px ${face}`;
  c.textBaseline = "middle";
  c.textAlign = "center";
  c.lineJoin = "round";
  c.fillStyle = "#000";
  c.fillRect(0, 0, cv.width, cv.height);
  lines.forEach((l, k) => {
    const y = pad + lh * (k + 0.5) + SIZE * 0.03;
    if (stroke) {
      c.strokeStyle = "#0f0";
      c.lineWidth = stroke * 2;
      c.strokeText(l, cv.width / 2, y);
    }
    c.fillStyle = "#ff0";
    c.fillText(l, cv.width / 2, y);
  });
  const o: Word = { tex: null, w: cv.width / SIZE, h: cv.height / SIZE, cv };
  words.set(key, o);
  return o;
}

interface TypeCall {
  word: Word;
  m: M;
  flat: boolean;
  c: C3;
  a: number;
  k: C3 | null;
  clip: [number, number, number, number];
  over: boolean;
}
interface BarCall {
  x: number;
  y: number;
  w: number;
  h: number;
  c: C3;
  rot: number;
}

export class Frame {
  eye: V = [0, 2, 8];
  to: V = [0, 1, 0];
  roll = 0;
  fov = 0.6;
  orth = 0;
  portrait = 0.62;
  sun: V = unit([-0.5, 0.9, 0.55]);
  focus: V = [0, 0, 0];
  reach = 8;
  shadow = true;
  shade: C3 = [0.62, 0.6, 0.66];
  ground: C3 = [1, 1, 1];
  ink: C3 = [0.07, 0.06, 0.065];
  paper: C3 = [0.97, 0.945, 0.885];
  line = 3.4;
  far = 12;
  wave: [number, number, number, number] = [0, 0, 0, 0];
  back = { mode: 0, a: [1, 1, 1] as C3, b: [0, 0, 0] as C3, c: [0, 0, 0] as C3, p: [0, 0, 0, 0], at: [0, 0] };
  hole = 0;
  holeAt = 0;
  holeSize = 0.29;
  kal = [0, 0, 1, 0];
  zoom = 1;
  shift = [0, 0];
  spin = 0;
  tone = 0;
  dots = 7;
  cut = [0, 0, 0];
  fade = 0;
  types: TypeCall[] = [];
  bars: BarCall[] = [];
  W = 1920;
  H = 1080;
  constructor(W: number, H: number) {
    this.W = W;
    this.H = H;
  }
  put(m: Mesh, t: M, c: C3, l?: Look) {
    const b = m.bag, o = b.room(), a = b.a;
    a.set(t, o);
    a[o + 12] = c[0];
    a[o + 13] = c[1];
    a[o + 14] = c[2];
    a[o + 15] = l?.gloss || 0;
    const d = l?.c2;
    a[o + 16] = d ? d[0] : 0;
    a[o + 17] = d ? d[1] : 0;
    a[o + 18] = d ? d[2] : 0;
    a[o + 19] = l?.k ?? 0;
    a[o + 20] = l?.line ?? 1;
    a[o + 21] = l?.mode || 0;
    a[o + 22] = l?.p || 0;
    a[o + 23] = l?.q || 0;
  }
  cord(a: V, b: V, sag: V, c: C3, o: { r?: number; w?: number; turns?: number; amp?: number; freq?: number; phase?: number; side?: number; fine?: boolean; gloss?: number } = {}) {
    const g = (o.fine === false ? coarse : fine).bag, k = g.room(), t = g.a;
    t.set([a[0], a[1], a[2], o.r ?? 0.05, b[0], b[1], b[2], o.w ?? 0.018, (a[0] + b[0]) / 2 + sag[0], (a[1] + b[1]) / 2 + sag[1], (a[2] + b[2]) / 2 + sag[2], o.turns ?? 24, c[0], c[1], c[2], o.amp || 0, 0, o.freq || 0, o.phase || 0, o.gloss || 0, 1, o.side || 0, o.side || 0, 0], k);
  }
  snake(center: V, size: V, freq: V, c: C3, o: { r?: number; w?: number; turns?: number; from?: number; long?: number; amp?: number; freq?: number; phase?: number; gloss?: number } = {}) {
    const g = fine.bag, k = g.room(), t = g.a;
    t.set([center[0], center[1], center[2], o.r ?? 0.2, size[0], size[1], size[2], o.w ?? 0.07, freq[0], freq[1], freq[2], o.turns ?? 40, c[0], c[1], c[2], o.amp || 0, o.from || 0, o.freq || 0, o.phase || 0, o.gloss || 0, o.long ?? 3, 0, 0, 1], k);
  }
  type(s: string, m: M, c: C3, o: { a?: number; k?: C3 | null; stroke?: number; clip?: [number, number, number, number]; over?: boolean } = {}) {
    this.types.push({ word: word(s, o.k ? o.stroke ?? 26 : 0), m, flat: false, c, a: o.a ?? 1, k: o.k || null, clip: o.clip || [0, 0, 1, 1], over: !!o.over });
  }
  label(s: string, x: number, y: number, size: number, c: C3, o: { a?: number; k?: C3 | null; stroke?: number; rot?: number; sx?: number; clip?: [number, number, number, number]; align?: number } = {}) {
    const w = word(s, o.k ? o.stroke ?? 26 : 0), al = o.align ?? 0;
    this.types.push({ word: w, m: trs(x - al * (w.w - 0.08) * size * 0.5 * (o.sx ?? 1), y, 0, 0, 0, o.rot || 0, size * (o.sx ?? 1), size, 1), flat: true, c, a: o.a ?? 1, k: o.k || null, clip: o.clip || [0, 0, 1, 1], over: true });
  }
  measure(s: string) {
    return word(s, 0).w - 0.08;
  }
  bar(x: number, y: number, w: number, h: number, c: C3, rot = 0) {
    this.bars.push({ x, y, w, h, c, rot });
  }
}

function rope(n: number, s: number): Mesh & { ring: number[]; tri: number[] } {
  const ring: number[] = [], tri: number[] = [];
  for (let a = 0; a <= n; a++) for (let b = 0; b <= s; b++) ring.push(a / n, (b / s) * Math.PI * 2);
  for (let a = 0; a < n; a++)
    for (let b = 0; b < s; b++) {
      const k = a * (s + 1) + b;
      tri.push(k, k + 1, k + s + 2, k, k + s + 2, k + s + 1);
    }
  return { geo: { p: [], n: [], i: [] }, bag: new Bag(), count: tri.length, cast: true, ring, tri };
}
const fine = rope(900, 6), coarse = rope(72, 4);
export const stat = () => {
  const all = [...meshes, fine, coarse], o = [all.reduce((a, m) => a + m.bag.n, 0), all.reduce((a, m) => a + (m.bag.n * m.count) / 3, 0), fine.bag.n + coarse.bag.n];
  for (const m of all) m.bag.n = 0;
  return o;
};
export function wipe(F: Frame) {
  for (const m of [...meshes, fine, coarse]) m.bag.n = 0;
  F.types = [];
  F.bars = [];
}

export function renderer(cv: HTMLCanvasElement) {
  const ctx = cv.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance", preserveDrawingBuffer: false });
  if (!ctx) throw new Error("webgl2");
  const gl = ctx;
  const prog = (v: string, f: string) => {
    const p = gl.createProgram()!;
    for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]] as [number, string][]) {
      const x = gl.createShader(t)!;
      gl.shaderSource(x, s);
      gl.compileShader(x);
      if (!gl.getShaderParameter(x, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(`${gl.getShaderInfoLog(x)}`);
      gl.attachShader(p, x);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(`${gl.getProgramInfoLog(p)}`);
    const u: Record<string, WebGLUniformLocation> = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0;
    for (let i = 0; i < n; i++) {
      const k = gl.getActiveUniform(p, i)!.name;
      u[k] = gl.getUniformLocation(p, k)!;
    }
    return { p, u };
  };
  const P = {
    solid: prog(sh.SOLID_V, sh.SOLID_F),
    depth: prog(sh.SOLID_V, sh.DEPTH_F),
    cord: prog(sh.CORD_V, sh.SOLID_F),
    cordDepth: prog(sh.CORD_V, sh.DEPTH_F),
    type: prog(sh.TYPE_V, sh.TYPE_F),
    back: prog(sh.QUAD_V, sh.BACK_F),
    post: prog(sh.QUAD_V, sh.POST_F),
  };
  const inst = (buf: WebGLBuffer) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    for (let k = 0; k < 6; k++) {
      gl.enableVertexAttribArray(3 + k);
      gl.vertexAttribPointer(3 + k, 4, gl.FLOAT, false, STRIDE * 4, k * 16);
      gl.vertexAttribDivisor(3 + k, 1);
    }
  };
  const load = (m: Mesh) => {
    m.vao = gl.createVertexArray()!;
    gl.bindVertexArray(m.vao);
    const h = hull(m.geo);
    [m.geo.p, m.geo.n, h].forEach((d, k) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(k);
      gl.vertexAttribPointer(k, 3, gl.FLOAT, false, 0, 0);
    });
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(m.geo.i), gl.STATIC_DRAW);
    m.buf = gl.createBuffer()!;
    inst(m.buf);
    gl.bindVertexArray(null);
  };
  const loadRope = (m: ReturnType<typeof rope>) => {
    m.vao = gl.createVertexArray()!;
    gl.bindVertexArray(m.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(m.ring), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(m.tri), gl.STATIC_DRAW);
    m.buf = gl.createBuffer()!;
    inst(m.buf);
    gl.bindVertexArray(null);
  };
  words.forEach((w) => (w.tex = null));
  meshes.forEach(load);
  loadRope(fine);
  loadRope(coarse);
  const quad = gl.createVertexArray();
  gl.bindVertexArray(quad);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const none = gl.createVertexArray();
  gl.bindVertexArray(null);

  const SM = 2048, shTex = gl.createTexture(), shFb = gl.createFramebuffer();
  gl.bindTexture(gl.TEXTURE_2D, shTex);
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SM, SM);
  for (const [k, v] of [[gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  gl.bindFramebuffer(gl.FRAMEBUFFER, shFb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, shTex, 0);
  gl.drawBuffers([gl.NONE]);

  let bw = 0, bh = 0, ms: WebGLFramebuffer | null, rb: WebGLRenderbuffer | null, db: WebGLRenderbuffer | null, tx: WebGLTexture | null, tf: WebGLFramebuffer | null;
  const targets = (w: number, h: number) => {
    if (w === bw && h === bh) return;
    if (tx) {
      gl.deleteFramebuffer(ms);
      gl.deleteFramebuffer(tf);
      gl.deleteRenderbuffer(rb);
      gl.deleteRenderbuffer(db);
      gl.deleteTexture(tx);
    }
    bw = w;
    bh = h;
    const n = Math.min(4, gl.getParameter(gl.MAX_SAMPLES));
    rb = gl.createRenderbuffer();
    gl.bindRenderbuffer(gl.RENDERBUFFER, rb);
    gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.RGBA8, w, h);
    db = gl.createRenderbuffer();
    gl.bindRenderbuffer(gl.RENDERBUFFER, db);
    gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.DEPTH_COMPONENT24, w, h);
    ms = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, ms);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, rb);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, db);
    tx = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tx);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, w, h);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    tf = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, tf);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tx, 0);
  };
  const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
  const upload = (w: Word) => {
    w.tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, w.tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8, gl.RG, gl.UNSIGNED_BYTE, w.cv);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4);
  };

  const draw = (F: Frame) => {
    const w = cv.width, h = cv.height, asp = w / h;
    targets(w, h);
    let fy = F.fov;
    if (asp < 1.6) fy = 2 * Math.atan(Math.max(Math.tan(F.fov / 2), (Math.tan(F.fov / 2) * 1.78 * F.portrait) / asp));
    const view = look(F.eye, F.to, F.roll);
    const osz = F.orth * (asp < 1.6 ? Math.max(1, (1.78 * F.portrait) / asp) : 1);
    const vp = mul4(F.orth ? ortho(osz * asp, osz, -400, 400) : persp(fy, asp, 0.08, 600), view);
    const sv = mul4(ortho(F.reach * 2, F.reach * 2, -F.reach * 3, F.reach * 3), look(add(F.focus, F.sun, 1), F.focus));
    const all = [...meshes, fine, coarse].filter((m) => m.bag.n);
    for (const m of all) {
      gl.bindBuffer(gl.ARRAY_BUFFER, m.buf!);
      gl.bufferData(gl.ARRAY_BUFFER, m.bag.a.subarray(0, m.bag.n * STRIDE), gl.STREAM_DRAW);
    }
    const run = (a: { p: WebGLProgram; u: Record<string, WebGLUniformLocation> }, b: typeof a, m4: Float32Array, line: number[], casters: boolean, skipLine = false) => {
      let cur: typeof a | null = null;
      for (const m of all) {
        if (casters && !m.cast) continue;
        const q = m === fine || m === coarse ? b : a;
        if (q !== cur) {
          cur = q;
          gl.useProgram(q.p);
          gl.uniformMatrix4fv(q.u.uVP, false, m4);
          gl.uniform4f(q.u.uLine, line[0], line[1], line[2], line[3]);
          if (q.u.uWave) gl.uniform4fv(q.u.uWave, F.wave);
          if (q.u.uSun) {
            gl.uniform3fv(q.u.uSun, F.sun);
            gl.uniform3fv(q.u.uEye, F.eye);
            gl.uniform3fv(q.u.uShade, F.shade);
            gl.uniform3fv(q.u.uGround, F.ground);
            gl.uniform3fv(q.u.uInk, F.ink);
            gl.uniformMatrix4fv(q.u.uSM, false, sv);
            gl.uniform1f(q.u.uShOn, F.shadow ? 0.012 + F.reach * 0.0035 : 0);
            gl.uniform1i(q.u.uShadow, 0);
          }
        }
        if (skipLine && !m.cast) continue;
        gl.bindVertexArray(m.vao!);
        gl.drawElementsInstanced(gl.TRIANGLES, m.count, gl.UNSIGNED_INT, 0, m.bag.n);
      }
    };
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    gl.disable(gl.BLEND);
    gl.enable(gl.CULL_FACE);
    if (F.shadow) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, shFb);
      gl.viewport(0, 0, SM, SM);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.cullFace(gl.BACK);
      gl.enable(gl.POLYGON_OFFSET_FILL);
      gl.polygonOffset(1.5, 2);
      run(P.depth, P.cordDepth, sv, [0, 1, 1, 1], true);
      gl.disable(gl.POLYGON_OFFSET_FILL);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, ms!);
    gl.viewport(0, 0, w, h);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
    gl.useProgram(P.back.p);
    const bu = P.back.u, B = F.back;
    gl.uniform1i(bu.uMode, B.mode);
    gl.uniform3fv(bu.uA, B.a);
    gl.uniform3fv(bu.uB, B.b);
    gl.uniform3fv(bu.uCc, B.c);
    gl.uniform4fv(bu.uP, B.p);
    gl.uniform2f(bu.uRes, w, h);
    gl.uniform2fv(bu.uAt, B.at);
    gl.bindVertexArray(none);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, shTex);
    gl.cullFace(gl.BACK);
    run(P.solid, P.cord, vp, [0, w, h, F.far], false);
    if (F.line > 0) {
      gl.cullFace(gl.FRONT);
      run(P.solid, P.cord, vp, [(F.line * Math.min(w, h * 1.4)) / 1080, w, h, F.far], false, true);
      gl.cullFace(gl.BACK);
    }
    gl.disable(gl.CULL_FACE);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const tu = P.type.u;
    const types = (list: TypeCall[]) => {
      gl.useProgram(P.type.p);
      gl.uniform1i(tu.uX, 0);
      gl.bindVertexArray(quad);
      for (const t of list) {
        if (!t.word.tex) upload(t.word);
        gl.bindTexture(gl.TEXTURE_2D, t.word.tex);
        gl.uniformMatrix4fv(tu.uVP, false, t.flat ? ortho(F.W, F.H, -1, 1) : vp);
        gl.uniform4f(tu.uR0, t.m[0], t.m[1], t.m[2], t.m[3]);
        gl.uniform4f(tu.uR1, t.m[4], t.m[5], t.m[6], t.m[7]);
        gl.uniform4f(tu.uR2, t.m[8], t.m[9], t.m[10], t.m[11]);
        gl.uniform4f(tu.uBox, -t.word.w / 2, -t.word.h / 2, t.word.w, t.word.h);
        gl.uniform4f(tu.uC, t.c[0], t.c[1], t.c[2], t.a);
        t.k ? gl.uniform4f(tu.uK, t.k[0], t.k[1], t.k[2], 1) : gl.uniform4f(tu.uK, 0, 0, 0, 0);
        gl.uniform4fv(tu.uClip, t.clip);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    };
    gl.depthMask(false);
    types(F.types.filter((t) => !t.over));
    gl.disable(gl.BLEND);
    gl.depthMask(true);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, ms!);
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, tf!);
    gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, w, h);
    gl.disable(gl.DEPTH_TEST);
    gl.useProgram(P.post.p);
    const pu = P.post.u;
    gl.bindTexture(gl.TEXTURE_2D, tx!);
    gl.uniform1i(pu.uX, 0);
    gl.uniform2f(pu.uRes, w, h);
    gl.uniform4f(pu.uHole, F.hole, F.holeSize, 0, F.holeAt);
    gl.uniform4fv(pu.uKal, F.kal);
    gl.uniform4f(pu.uZoom, F.zoom, F.shift[0], F.shift[1], F.spin);
    gl.uniform4f(pu.uTone, F.tone, Math.max(3, (F.dots * Math.min(w, h)) / 1080), 0, 0);
    gl.uniform4f(pu.uCut, F.cut[0], F.cut[1], F.cut[2], 0);
    gl.uniform3fv(pu.uInk, F.ink);
    gl.uniform3fv(pu.uPaper, F.paper);
    gl.uniform1f(pu.uFade, clamp(F.fade));
    gl.bindVertexArray(none);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.BLEND);
    if (F.bars.length) {
      gl.enable(gl.SCISSOR_TEST);
      for (const b of F.bars) {
        const s = w / F.W;
        gl.scissor(Math.round((b.x + F.W / 2) * s), Math.round((b.y + F.H / 2) * s), Math.max(0, Math.round(b.w * s)), Math.max(0, Math.round(b.h * s)));
        gl.clearColor(b.c[0], b.c[1], b.c[2], 1);
        gl.clear(gl.COLOR_BUFFER_BIT);
      }
      gl.disable(gl.SCISSOR_TEST);
    }
    types(F.types.filter((t) => t.over));
    gl.bindVertexArray(null);
    for (const m of all) m.bag.n = 0;
  };
  return { draw, gl };
}
