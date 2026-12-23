export const PATHS = 24;
export const VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 P;
layout(location=1) in vec3 N;
layout(location=2) in vec4 C;
layout(location=3) in vec2 U;
layout(location=4) in vec4 A;
layout(location=5) in vec4 B;
layout(location=6) in vec4 T;
uniform mat4 uVP;
uniform vec3 uEye;
uniform vec2 uBend;
uniform vec3 uSeg[${PATHS * 5}];
uniform vec4 uTrk[${PATHS}];
uniform float uSwing;
out vec3 vW, vN, vL, vR;
flat out vec4 vC, vT;
out vec2 vU, vE;
out float vB;
flat out float vS;
float ss(float a, float b, float x) { float t = clamp((x - a) / (b - a), 0., 1.); return t * t * (3. - 2. * t); }
float path(int i, float d) {
  float x = uTrk[i].x;
  for (int j = 0; j < 5; j++) {
    vec3 s = uSeg[i * 5 + j];
    x += s.z * ss(s.x, s.y, d);
  }
  return x;
}
void main() {
  vec3 q = P * B.xyz;
  float open = 0.;
  int k = int(floor(C.w + .01));
  if (k < 4 && U.x > 0.5) {
    if (U.x < 1.5) q.x += U.y * uSwing;
    else if (U.x < 2.5) q.z += U.y * B.w;
    else if (U.x < 3.5) { float m = fract((A.z + q.z) / 19.) - .5; q.y += U.y * m * m; }
  }
  int id = int(A.w + .5);
  float d = A.z + q.z;
  float px = path(id, d);
  vW = vec3(A.x + q.x + px, A.y + q.y, d);
  vL = q;
  vN = N * sign(B.xyz + 1e-9);
  vC = C;
  vT = T;
  vU = U;
  vS = B.w;
  vE = vec2(d - uTrk[id].y, uTrk[id].z - d);
  vB = path(1, d);
  float r = d - uEye.z;
  vec3 w = vec3(vW.x + uBend.x * r * r, vW.y + uBend.y * r * r, -r);
  vR = w - vec3(uEye.xy, 0.);
  gl_Position = uVP * vec4(vR, 1.);
}`;
export const FS = `#version 300 es
precision highp float;
in vec3 vW, vN, vL, vR;
flat in vec4 vC, vT;
in vec2 vU, vE;
in float vB;
flat in float vS;
uniform vec3 uEye, uZen, uHor, uAmbS, uAmbG, uSunC, uSunD, uKey;
uniform float uSkyK, uSunR, uFog, uWin, uTime, uHead, uCab, uPulse;
uniform vec4 uTa, uTb;
uniform vec4 uSta[6];
uniform vec4 uTun;
uniform vec4 uLow[3];
uniform vec4 uGnd;
uniform vec2 uBr;
uniform float uIn;
uniform sampler2D uAtlas, uDyn, uHer, uMist;
out vec4 o;
float ss(float a, float b, float x) { float t = clamp((x - a) / (b - a), 0., 1.); return t * t * (3. - 2. * t); }
float h2(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec3 sky(vec3 r) {
  vec3 c = mix(uHor, uZen, 1. - exp(-max(r.y, 0.) * uSkyK));
  float s = dot(r, uSunD);
  c += uSunC * .10 * exp((s - 1.) * 26.) * step(.001, uSunR);
  return mix(c, uSunC, ss(uSunR - 1.2e-4, uSunR + 1.2e-4, s) * step(.001, uSunR));
}
float tun(float d) { return max(step(uTun.x, d) * step(d, uTun.y), step(uTun.z, d) * step(d, uTun.w)); }
float staLit(vec3 p) {
  float s = 0.;
  for (int i = 0; i < 6; i++) s = max(s, uSta[i].z * step(uSta[i].x, p.z) * step(p.z, uSta[i].y) * step(abs(p.x - uSta[i].w), 9.));
  return s;
}
float band(float x, float w, float e) { return ss(w + e, w - e, abs(x)); }
float fan(vec2 p) {
  float s = (p.y - uGnd.x) * .17;
  return step(uGnd.x - 30., p.y) * ss(-clamp(9. + s, 9., 33.) - 1., -clamp(9. + s, 9., 33.), p.x) * ss(clamp(10. + s, 10., 60.) + 1., clamp(10. + s, 10., 60.), p.x);
}
float open(vec2 p) {
  float a = abs(p.x - .5);
  float yard = step(.01, fan(p));
  float branch = step(0., p.x) * step(uGnd.y, p.y) * step(p.y, uGnd.z) * step(a, 74.);
  float side = step(0., p.x) * step(uBr.x, p.y) * step(p.y, uBr.y) * step(a, 22.);
  return step(9.4, a) * (1. - yard) * (1. - branch) * (1. - side);
}
void lane(float x, float z, float wd, float e, float id, inout vec3 c, vec3 l) {
  float road = band(x, wd, e);
  if (road <= 0.) return;
  c = mix(c, c * .42, road);
  c = mix(c, c * 1.9, (band(abs(x) - wd + .3, .12, e)) * ss(.5, .1, e));
  c = mix(c, vec3(.55) * l, band(x, .08, e) * step(.5, fract(z / 7.)) * ss(.4, .1, e));
  for (int k = 0; k < 2; k++) {
    float s = k == 0 ? 1. : -1., p = z + s * uTime * (9. + 3. * fract(id * .37)), q = floor(p / 15.), f = (fract(p / 15.) - .5) * 15., r = h2(vec2(q, id + s * 3.));
    if (r < .38) continue;
    float cx = x - s * wd * .48;
    float body = band(cx, .92, e) * band(f, 2.1, e);
    vec3 bc = r < .55 ? vec3(.62, .03, .012) : r < .7 ? vec3(.02, .05, .26) : r < .88 ? vec3(.75, .70, .58) : vec3(.05, .055, .08);
    c = mix(c, bc * l, body);
    c = mix(c, vec3(.03, .035, .06), band(cx, .74, e) * (band(f - .75, .42, e) + band(f + 1.1, .35, e)) * ss(.6, .2, e));
    float hd = -s * f, two = band(abs(cx) - .6, .26, e);
    float cone = ss(2., 3.2, hd) * exp(-max(hd - 2., 0.) * .28) * exp(-cx * cx * .5);
    c += uWin * (vec3(1., .88, .62) * (two * band(hd - 2.05, .3, e) * 3.2 + cone * .5) + vec3(1., .03, .01) * two * band(hd + 2.05, .24, e) * 2.4);
  }
}
float beam(float x, float w) { return exp(-x * x / (w * w)); }
vec3 train(vec3 p, vec3 n, vec4 t, float x0) {
  float dx = p.x - x0, a = abs(dx) - 1.38;
  if (a < -.02 || t.z <= 0.) return vec3(0.);
  float in1 = ss(t.x - 3., t.x + 1., p.z) * ss(t.y + 1., t.y - 2., p.z);
  float m = abs(fract((p.z - t.w) / 19. + .5) - .5) * 19.;
  float win = mix(.45 + .55 * ss(9.3, 8.4, m) * (1. - .7 * ss(.5, .1, abs(abs(m - 6.) - .8))), .8, ss(0., 5., a));
  vec3 to = normalize(vec3(-sign(dx) * (a + .4), 2.3 - p.y, 0.));
  float nl = max(dot(n, to), 0.) * .85 + .15;
  return vec3(1., .86, .62) * t.z * in1 * win * nl * 1.25 / (.9 + a * a * .30) * ss(5.2, 2.6, p.y);
}
vec3 light(vec3 p, vec3 n) {
  float tn = tun(p.z + n.z * .6);
  vec3 l = mix(uAmbG, uAmbS, n.y * .5 + .5) * (1. - tn * .93);
  float k = max(dot(n, uSunD), 0.);
  l += uKey * ss(.05, .35, k) * (1. - tn);
  l += train(p, n, uTa, 0.) + train(p, n, uTb, vB);
  float a = p.z - uTa.y;
  if (a > 0. && uHead > 0.) l += vec3(1., .93, .78) * uHead * 2.6 * exp(-a * .010) * beam(p.x, 3.4 + a * .2) * ss(9., 1., p.y) * (.12 + .88 * max(max(-n.z, n.y * .35), 0.)) * ss(0., 5., a);
  for (int i = 0; i < 6; i++) {
    vec4 s = uSta[i];
    float e = ss(s.x - 6., s.x + 2., p.z) * ss(s.y + 6., s.y - 2., p.z);
    if (e <= 0.) continue;
    float lat = ss(9., 4., abs(p.x - s.w));
    float lamp = .55 + .45 * cos((p.z - s.x) * 6.2832 / 6.3333);
    l += vec3(.80, .93, 1.) * s.z * e * (.18 + .82 * lat) * (.28 + .72 * max(n.y, 0.) * lamp + .25 * (1. - abs(n.y))) * step(p.y, 4.15) * .92;
  }
  if (tn > 0.) {
    float m = abs(fract(p.z / 19.) - .5) * 19.;
    l += vec3(1., .80, .50) * 1.5 * exp(-m * m * .06) * ss(8., 2., abs(abs(p.x - 1.8) - 5.));
  }
  return l;
}
void main() {
  if (vE.x < 0. || vE.y < 0.) discard;
  int k = int(floor(vC.w + .01));
  float sub = fract(vC.w + .01);
  vec3 n = normalize(vN), alb = vC.rgb, c;
  float dist = length(vR), alpha = 1.;
  vec3 r = vR / dist;
  if (sub > .4 && k != 1) alb = k == 3 ? (vT.r > vT.b ? vec3(.012, .035, .20) : vec3(.42, .02, .008)) : vT.rgb;
  float fogk = 1.;
  vec3 dW = fwidth(vW), dL = fwidth(vL);
  if (k == 20) { o = vec4(sky(r), 1.); return; }
  vec3 L = vec3(0.);
  if (k != 1 && k != 5 && k < 9) L = light(vW, k == 7 ? vec3(0., 1., 0.) : n);
  if (k == 1) { c = alb * vT.w * (sub > .4 ? mix(.05, 1.12, staLit(vW)) : 1.); fogk = .45; }
  else if (k == 2) {
    vec3 l = L;
    float side = step(.5, abs(n.x));
    vec2 uv = vec2(side > .5 ? vL.z : vL.x, vL.y) / vec2(2.7, 3.2);
    vec2 id = floor(uv), f = fract(uv);
    float wd = (side > .5 ? dL.z : dL.x) / 2.7 + dL.y / 3.2;
    float rr = h2(id + vS * 91.7 + n.xy * 7.), big = h2(vec2(vS * 31., id.y));
    float lit = step(rr, .20 + .30 * step(.8, big)) * (1. - step(.5, n.y));
    float box = ss(0., .04 + wd, f.x - .16) * ss(0., .04 + wd, .84 - f.x) * ss(0., .04 + wd, f.y - .26) * ss(0., .04 + wd, .82 - f.y);
    vec3 wc = mix(vec3(1., .70, .36), vec3(.70, .86, 1.), step(.76, h2(id * 1.7 + vS)));
    float far = ss(.7, 1.8, wd);
    float w = mix(box * lit, .11, far) * step(.2, vL.y);
    alb = vT.rgb;
    c = alb * l * (1. - .45 * box * (1. - far) * (1. - step(.5, n.y)));
    if (n.y > .5) {
      vec2 sz = abs(vL.xz / (vU + 1e-6)), ed = sz * .5 - abs(vL.xz);
      float e = dL.x + dL.z, rim = min(ed.x, ed.y);
      c += alb * uAmbS * 1.6 * uWin;
      c *= 1. + .8 * ss(.45 + e, .45 - e, rim) * ss(2.5, .6, e);
      vec2 g = vL.xz / 3.4, gi = floor(g), gf = abs(fract(g) - .5) * 3.4;
      float u = h2(gi + vS * 57.), un = step(.74, u) * step(1.9, rim) * ss(2., .6, e);
      float bx = band(gf.x, .5 + u * .55, e) * band(gf.y, .75, e) * un;
      c = mix(c, c * (u > .87 ? 1.9 : .5), bx);
      c += vec3(1., .72, .40) * uWin * bx * step(.965, u) * 1.4;
    }
    float street = exp(-vL.y * .30) * (1. - step(.5, n.y));
    c += alb * vec3(1., .58, .26) * uWin * street * 2.6 * (.55 + .45 * cos((side > .5 ? vW.z : vW.x) * 6.2832 / 19.));
    c += wc * w * uWin * (.55 + .6 * h2(id + 3.1)) * (1. + uPulse * .8);
  }
  else if (k == 3) {
    float on = vT.w, up = n.y * .5 + .5;
    vec3 outl = L * (on > .5 ? .16 : mix(.7, .34, uGnd.w));
    c = alb * (vec3(1., .92, .78) * on * (.62 + .34 * up + .10 * abs(n.x)) * (1. - .22 * ss(1.1, .1, vL.y - 1.05)) + outl);
    fogk = .8;
  }
  else if (k == 4 || k == 6) {
    vec2 uv = k == 4 ? vU : mix(vT.xy, vT.zw, vU);
    vec4 t = texture(uAtlas, uv);
    if (t.a < .4) discard;
    float s = k == 6 ? 1. : 1.;
    c = t.rgb / max(t.a, .01) * (L + (sub > .4 ? vec3(1., .92, .78) * .8 : vec3(0.)));
  }
  else if (k == 5) {
    vec4 t = texture(uAtlas, mix(vT.xy, vT.zw, vU));
    if (t.a < .3) discard;
    c = t.rgb * vS;
    fogk = .5;
  }
  else if (k == 7) {
    float lowr = 0.;
    for (int i = 0; i < 3; i++) lowr = max(lowr, step(uLow[i].x + abs(vW.x - 1.7) * uLow[i].z, vW.z) * step(vW.z, uLow[i].y - abs(vW.x - 1.7) * uLow[i].z));
    if (sub < .3 && lowr > .5) discard;
    float near = ss(26., 5., dist);
    float g = h2(floor(vW.xz * vec2(9., 9.)));
    float g2 = h2(floor(vW.xz * vec2(.35, .16)));
    float bal = ss(9.5, 8.5, abs(vW.x - .5));
    float yd = fan(vW.xz);
    alb = mix(alb * (.96 + .08 * g2), vec3(.105, .115, .16) * (1. + .7 * yd * uGnd.w), max(max(bal, yd), band(vW.x - vB, 2.7, .4)) * step(sub, .3)) * (1. + (g - .5) * .9 * near);
    vec3 l = L;
    c = alb * l;
    if (open(vW.xz) > .5) {
      float a = vW.x - .5, m = abs(a), e = min(dW.x + dW.z, 3.) * .6;
      float z = vW.z - floor(vW.z / 114.) * 114. - 57.;
      float zl = (fract(vW.z / 19.) - .5) * 19., xl = (fract(vW.x / 19.) - .5) * 19.;
      vec3 lamp = vec3(1., .60, .26) * uWin;
      for (int i = 0; i < 5; i++) {
        float x0 = i == 0 ? 11.6 : i == 1 ? 35.5 : i == 2 ? 95. : 230., w = i < 2 ? 2.1 : i == 4 ? 2.8 : 4.;
        float x = i == 4 ? z : sign(a) * (m - x0);
        lane(x, i == 4 ? vW.x : vW.z, w, e, i == 4 ? floor(vW.z / 114.) + 40. : float(i) + 11. * step(0., a), c, l);
        float along = i == 4 ? xl : zl, over = abs(x) - w - .4, q = over * over + along * along;
        c += lamp * (exp(-q * .085) * .30 + band(sqrt(q), .22, e) * 2.);
      }
    }
    if (sub > .3 && uLow[0].w > .5 && vW.z > uLow[0].x - 200. && vW.z < uLow[0].y + 200.) {
      float az = atan(r.z, r.x) * 90.;
      float ci = floor(az), cf = fract(az);
      float on = step(.62, h2(vec2(ci, 3.))) * exp(-(-r.y) * 9.) * ss(0., .02, -r.y);
      float rip = .55 + .45 * sin(vW.x * 3. + uTime * 5. + ci * 9.);
      vec3 lc = mix(vec3(1., .62, .28), vec3(.55, .78, 1.), step(.7, h2(vec2(ci, 8.))));
      c = mix(uHor * .55, uZen * .7, ss(0., .5, -r.y)) + lc * on * rip * .75 * ss(.5, .15, abs(cf - .5));
    }
  }
  else if (k == 8) c = vT.rgb * (L + mix(.34, .10, step(.001, uSunR)) * ss(-.2, 1., vL.y / 3.));
  else if (k == 9) {
    if (uCab > .5) discard;
    vec3 rf = reflect(r, normalize(vec3(n.x, .12, n.z)));
    float fr = pow(1. - max(dot(-r, n), 0.), 3.);
    c = vec3(.006, .008, .016) + sky(rf) * (.035 + .5 * fr + .10 * step(.0, sin(vL.x * 2.2 + vL.y * 2.6 - 1.2)) * step(vL.y, 2.95));
  }
  else if (k == 10) {
    vec2 uv = vec2(vU.x, (1. - vU.y) * .5 + (vT.r > vT.b ? 0. : .5));
    c = texture(uDyn, uv).rgb * 2.2;
    fogk = .5;
  }
  else if (k == 11) {
    vec4 t = texture(uHer, vU);
    alpha = t.a;
    if (alpha < .02) discard;
    c = t.rgb / alpha * (vec3(1., .93, .82) * .86 * vT.w + train(vW, vec3(-1., 0., 0.), uTa, 0.) * .10 + uAmbS * .4);
  }
  else if (k == 12) {
    vec4 t = texture(uMist, vU);
    alpha = t.a * vT.w;
    c = t.rgb / max(t.a, .01) * (.42 * uTb.z + uAmbS * .9 + .05 + uGnd.w * .35);
  }
  else if (k == 13) {
    float g = ss(.0, .5, vU.y) * ss(1., .5, vU.y);
    alpha = vT.w * g;
    c = vC.rgb;
  }
  else c = alb * L;
  float f = 1. - exp(-pow(dist * uFog, 1.35));
  vec3 fc = sky(normalize(vec3(r.x, max(r.y, .015), r.z)));
  fc = mix(fc, vec3(.004, .005, .012), tun(vW.z + n.z * .6));
  if (k < 11) c = mix(c, fc, f * fogk * (1. - uIn * .0));
  o = vec4(c, alpha);
}`;
export const QVS = `#version 300 es
out vec2 v;
void main() { v = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(v * 2. - 1., 0., 1.); }`;
export const COPY = `#version 300 es
precision highp float;
in vec2 v; uniform sampler2D a; uniform float w; out vec4 o;
void main() { o = vec4(min(texture(a, v).rgb, vec3(12.)) * w, 1.); }`;
export const BLUR = `#version 300 es
precision highp float;
in vec2 v; uniform sampler2D a; uniform vec2 s; uniform float w; out vec4 o;
void main() {
  vec3 c = vec3(0.);
  float k[5] = float[5](.2270, .1946, .1216, .0541, .0162);
  for (int i = -4; i <= 4; i++) {
    vec3 t = texture(a, v + s * float(i)).rgb;
    if (w > 0.) t = max(t - w, 0.);
    c += t * k[abs(i)];
  }
  o = vec4(c, 1.);
}`;
export const POST = `#version 300 es
precision highp float;
in vec2 v; uniform sampler2D a, b, c2; uniform float g, f; uniform vec3 fc; uniform vec2 px; out vec4 o;
float h(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
void main() {
  vec3 c = texture(a, v).rgb + texture(b, v).rgb * .55 + texture(c2, v).rgb * .4;
  c *= g;
  c = mix(c, 1. - exp(-(c - .6) / .5) * .4 - .0, step(.6, c));
  c = mix(c, fc, f);
  c = mix(c * 12.92, 1.055 * pow(max(c, vec3(0.)), vec3(1. / 2.4)) - .055, step(.0031308, c));
  o = vec4(c + (h(gl_FragCoord.xy) - .5) / 255., 1.);
}`;
