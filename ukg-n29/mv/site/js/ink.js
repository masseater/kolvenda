export const INK = { K: [20, 17, 15], N: [21, 62, 76], S: [134, 169, 166], R: [209, 31, 28], O: [240, 137, 106], Y: [255, 201, 74], C: [245, 236, 215] };
const KEYS = "KNSROYC".split("");
export const rgb = (a, al = 1) => `rgba(${a[0] | 0},${a[1] | 0},${a[2] | 0},${al})`;
export const ink = (k, al = 1) => rgb(INK[k], al);
export const mix = (a, b, u, al = 1) => rgb(INK[a].map((v, i) => v + (INK[b][i] - v) * u), al);
export const PAL = {
  night: INK,
  ruby: { ...INK, N: [122, 14, 20], S: [232, 96, 78] },
  paper: { K: INK.C, N: [168, 194, 188], S: [21, 62, 76], R: INK.R, O: [150, 20, 24], Y: INK.K, C: INK.K },
  red: { K: [92, 8, 14], N: INK.R, S: INK.O, R: INK.C, O: INK.Y, Y: INK.Y, C: INK.C },
  gold: { K: [20, 17, 15], N: [168, 96, 22], S: [255, 226, 150], R: INK.R, O: INK.O, Y: [255, 201, 74], C: INK.C },
  dusk: { K: [26, 24, 40], N: [70, 74, 116], S: [214, 160, 160], R: INK.R, O: [248, 158, 122], Y: [255, 214, 110], C: [252, 238, 214] },
  dawn: { K: [58, 44, 66], N: [128, 124, 158], S: [247, 190, 160], R: [220, 44, 34], O: [255, 160, 122], Y: [255, 220, 120], C: [255, 246, 226] },
};
const VS = `#version 300 es
in vec2 p;out vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const FS = `#version 300 es
precision highp float;precision highp sampler3D;in vec2 uv;out vec4 o;
uniform sampler2D src,nz;uniform sampler3D lut;uniform vec3 ink[7],show[7];uniform vec2 res,off;uniform float cell,paper;
float press(float t,float n){return smoothstep(-.05,.05,clamp((t-.045)/.91,0.,1.)-(n*.94+.03));}
void main(){
vec2 px=uv*res;vec3 c=texture(src,vec2(uv.x,1.-uv.y)).rgb;
ivec3 k3=ivec3(texelFetch(lut,ivec3(min(c*64.,63.)),0).rgb*255.+.5);
vec3 a=ink[k3.x],d=ink[k3.y]-a,q=c-a;float u,v=0.;
if(k3.z<7){vec3 e=ink[k3.z]-a;float dd=dot(d,d),de=dot(d,e),ee=dot(e,e),dq=dot(d,q),eq=dot(e,q),D=dd*ee-de*de;u=max(0.,(dq*ee-eq*de)/D);v=max(0.,(eq*dd-dq*de)/D);float s=max(1.,u+v);u/=s;v/=s;}
else u=clamp(dot(q,d)/dot(d,d),0.,1.);
vec2 g=floor(px/cell)+off;
float n=texelFetch(nz,ivec2(mod(g,256.)),0).r;
vec2 r=px/cell/26.,f=fract(r);f=f*f*(3.-2.*f);ivec2 b=ivec2(floor(r));
float m=mix(mix(texelFetch(nz,b,0).r,texelFetch(nz,b+ivec2(1,0),0).r,f.x),mix(texelFetch(nz,b+ivec2(0,1),0).r,texelFetch(nz,b+ivec2(1,1),0).r,f.x),f.y);
vec3 k=mix(show[k3.x],show[k3.y],press(u+v,n));
if(k3.z<7)k=mix(k,show[k3.z],press(v,n));
float lum=dot(k,vec3(.3,.6,.1));
k*=1.-paper*(.05*n+.016*m)*(.4+lum);
k+=paper*.014*(m-.4)*(1.-lum);
o=vec4(k,1.);}`;
const PEN = 0.02;
function inkTable() {
  const P = KEYS.map((k) => INK[k].map((v) => v / 255)), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const sq = P.map((p) => dot(p, p)), sets = [];
  for (let i = 0; i < 7; i++)
    for (let j = i + 1; j < 7; j++) {
      const d = sub(P[j], P[i]), dd = dot(d, d);
      sets.push({ i, j, k: 7, d, dd });
      for (let k = j + 1; k < 7; k++) {
        const e = sub(P[k], P[i]), de = dot(d, e), ee = dot(e, e);
        sets.push({ i, j, k, d, e, dd, de, ee, D: dd * ee - de * de });
      }
    }
  const out = new Uint8Array(64 ** 3 * 4);
  for (let z = 0, o = 0; z < 64; z++)
    for (let y = 0; y < 64; y++)
      for (let x = 0; x < 64; x++, o += 4) {
        const r = (x + 0.5) / 64, g = (y + 0.5) / 64, b = (z + 0.5) / 64;
        let best = 9, hit = sets[0];
        for (const s of sets) {
          const p = P[s.i], q0 = r - p[0], q1 = g - p[1], q2 = b - p[2], d = s.d, dq = d[0] * q0 + d[1] * q1 + d[2] * q2;
          let u, v = 0, e0, e1, e2;
          if (s.k < 7) {
            const e = s.e, eq = e[0] * q0 + e[1] * q1 + e[2] * q2;
            u = (dq * s.ee - eq * s.de) / s.D;
            v = (eq * s.dd - dq * s.de) / s.D;
            if (u < 0 || v < 0 || u + v > 1) continue;
            e0 = d[0] * u + e[0] * v;
            e1 = d[1] * u + e[1] * v;
            e2 = d[2] * u + e[2] * v;
          } else {
            u = Math.min(1, Math.max(0, dq / s.dd));
            e0 = d[0] * u;
            e1 = d[1] * u;
            e2 = d[2] * u;
          }
          const c0 = p[0] + e0, c1 = p[1] + e1, c2 = p[2] + e2;
          const spread = (1 - u - v) * sq[s.i] + u * sq[s.j] + (v ? v * sq[s.k] : 0) - c0 * c0 - c1 * c1 - c2 * c2;
          const score = (q0 - e0) ** 2 + (q1 - e1) ** 2 + (q2 - e2) ** 2 + PEN * spread;
          if (score < best) {
            best = score;
            hit = s;
          }
        }
        out[o] = hit.i;
        out[o + 1] = hit.j;
        out[o + 2] = hit.k;
      }
  return out;
}
export function noise256() {
  const n = 256, a = new Float32Array(n * n);
  let s = 134;
  for (let i = 0; i < a.length; i++) a[i] = ((s = (s * 48271) % 2147483647) / 2147483647);
  let v = a;
  for (let it = 0; it < 3; it++) {
    const b = new Float32Array(n * n);
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        let q = 0, w = 0;
        for (let j = -2; j <= 2; j++)
          for (let i = -2; i <= 2; i++) {
            const g = Math.exp(-(i * i + j * j) / 2.6);
            q += g * v[((y + j) & 255) * n + ((x + i) & 255)];
            w += g;
          }
        b[y * n + x] = v[y * n + x] - q / w;
      }
    const o = Array.from(b.keys()).sort((i, j) => b[i] - b[j]), r = new Float32Array(n * n);
    o.forEach((i, k) => (r[i] = k / (n * n)));
    v = r;
  }
  return Uint8Array.from(v, (x) => x * 255.99);
}
export function makeGL(cv) {
  const gl = cv.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true, powerPreference: "high-performance" });
  if (!gl) return null;
  const pr = gl.createProgram();
  for (const [k, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
    const h = gl.createShader(k);
    gl.shaderSource(h, s);
    gl.compileShader(h);
    if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h));
    gl.attachShader(pr, h);
  }
  gl.linkProgram(pr);
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(gl.getAttribLocation(pr, "p"), 2, gl.FLOAT, false, 0, 0);
  const u = (n) => gl.getUniformLocation(pr, n);
  const tex = (unit, f) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, f], [gl.TEXTURE_MAG_FILTER, f]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
  };
  tex(1, gl.NEAREST);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 256, 256, 0, gl.RED, gl.UNSIGNED_BYTE, noise256());
  gl.activeTexture(gl.TEXTURE2);
  gl.bindTexture(gl.TEXTURE_3D, gl.createTexture());
  for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_3D, k, gl.NEAREST);
  gl.texImage3D(gl.TEXTURE_3D, 0, gl.RGBA8, 64, 64, 64, 0, gl.RGBA, gl.UNSIGNED_BYTE, inkTable());
  tex(0, gl.LINEAR);
  gl.uniform1i(u("src"), 0);
  gl.uniform1i(u("nz"), 1);
  gl.uniform1i(u("lut"), 2);
  const flat = (p) => new Float32Array(KEYS.flatMap((k) => p[k].map((v) => v / 255)));
  gl.uniform3fv(u("ink"), flat(INK));
  const L = Object.fromEntries(["show", "res", "off", "cell", "paper"].map((k) => [k, u(k)]));
  return (src, pal, frame) => {
    if (cv.width !== src.width || cv.height !== src.height) {
      cv.width = src.width;
      cv.height = src.height;
    }
    gl.viewport(0, 0, cv.width, cv.height);
    gl.activeTexture(gl.TEXTURE0);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src);
    gl.uniform3fv(L.show, flat(pal));
    gl.uniform2f(L.res, cv.width, cv.height);
    gl.uniform2f(L.off, (frame * 97) % 256, (frame * 61) % 256);
    gl.uniform1f(L.cell, Math.max(1, cv.height / 640));
    gl.uniform1f(L.paper, 1);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}
export const blend = (a, b, u) => Object.fromEntries(KEYS.map((k) => [k, a[k].map((v, i) => v + (b[k][i] - v) * u)]));
