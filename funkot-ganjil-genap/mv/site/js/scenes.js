import { T, U, P, cam, put, light, mat, mul, aspect } from "./gl.js";
import { B, D, lines, clamp, mix, ease, out, inn, back, span, hash, secOf, idx, since, pulse, between, level } from "./score.js";
import { hero, traffic, kind, HUE } from "./models.js";
const V = (x, y, z) => new T.Vector3(x, y, z), TAU = 6.28318;
const col = (u, c) => (Array.isArray(c) ? u.value.setRGB(...c) : u.value.set(c));
const lerpC = (a, b, k) => "#" + new T.Color(a).lerp(new T.Color(b), k).getHexString(T.LinearSRGBColorSpace);
let shake = 0;
const look = (e, a, fov, o = {}) => {
  const A = aspect() * (o.asp || 1), k = A < 1.6 ? (1.6 / A) ** (o.port === undefined ? 0.66 : o.port) : 1;
  cam.fov = (2 * Math.atan(Math.tan((fov * Math.PI) / 360) * k) * 180) / Math.PI;
  cam.position.set(...e);
  cam.up.set(0, 1, 0);
  if (o.up) cam.up.set(...o.up);
  if (shake) cam.position.y += shake * 0.06;
  cam.lookAt(V(...a));
  if (o.roll) cam.rotateZ(o.roll);
};
const env = (o) => {
  col(U.uSky.value[0] && { value: U.uSky.value[0] }, o.top);
  col({ value: U.uSky.value[1] }, o.mid);
  col({ value: U.uSky.value[2] }, o.bot);
  col(U.uFog, o.fog || o.bot);
  U.uFogR.value.set(...(o.fogR || [90, 330]));
  col(U.uKey, o.key || [1.04, 1.02, 0.97]);
  col(U.uShade, o.shade || [0.7, 0.64, 0.84]);
  const sd = V(...(o.sun || [0.45, 0.75, 0.55])).normalize();
  U.uSun.value.copy(sd);
  const sp = o.disc || [0, 0.1, -1];
  U.uSunD.value.set(sp[0], sp[1], sp[2], o.sunR || 0);
  col(U.uSunC, o.sunC || "#ff7a00");
  U.uRay.value.set(o.ray || 0, o.rayN || 14, o.rayA || 0, o.rayR === undefined ? 1.6 : o.rayR);
  col(U.uRayC, o.rayC || "#ffe100");
  U.uStar.value = o.star || 0;
  U.uShC.value.set(...(o.sh || [0.2, 0.08, 0.36, 0.36]));
  U.uWet.value = o.wet || 0;
  P.uBloom.value = o.bloom || 0;
  U.uRoad.value = o.road === undefined ? 1 : o.road;
  U.uRoadW.value = o.w || 9;
  U.uLanes.value = o.lanes || 2;
  col(U.uRoadC, o.roadC || "#5a5172");
  col(U.uSideC, o.sideC || "#bfe83a");
  col(U.uLineC, o.lineC || "#fdf8ea");
  U.uScroll.value.set(o.sx || 0, o.sz || 0);
  U.uFloorA.value = 1;
};
const DAY = { top: "#19b4ec", mid: "#8fe3f4", bot: "#fdf6dc" };
const NIGHT = { top: "#0c0a30", mid: "#1b1458", bot: "#4a1d78", key: [0.3, 0.29, 0.5], shade: [0.15, 0.13, 0.33], sh: [0, 0, 0, 0], wet: 0.62, bloom: 0.5, star: 0.9, roadC: "#3a3560", sideC: "#2c2a55", fogR: [60, 240], sun: [0.3, 0.9, 0.4] };
const sat = (n, t, d) => Math.exp(-Math.max(0, t - n) / d) * (t >= n ? 1 : 0);
const dance = (t, i, z) => {
  const b = Math.floor(bar(t) * 4 + (i % 2));
  return b % 2;
};
let BAR = 0;
const bar = () => BAR;
const hop = (b, k = 1) => Math.abs(Math.sin(b * 4 * Math.PI)) * k;

const street = (cx, o = {}) => {
  const step = o.step || 7.4, n0 = Math.floor((cx - (o.back || 60)) / step), n1 = Math.ceil((cx + (o.ahead || 130)) / step), W = (o.w || 9) / 2;
  for (let i = n0; i <= n1; i++)
    for (const s of o.sides || [-1, 1]) {
      const h = hash(i * 2 + (s > 0 ? 0.37 : 0) + (o.seed || 0)), x = i * step, k = o.rise ? o.rise(i, s, x) : 1, l = o.l ? o.l * (0.55 + 0.5 * hash(i * 3.1 + s)) : 0;
      if (k <= 0.01) continue;
      const S = [1, k, 1], z = s * (W + 6.4);
      const kk = o.kick ? 1 + o.kick * (0.02 + 0.05 * hash(i + s)) : 1;
      S[1] *= kk;
      if (o.low && s === (o.near || 1)) continue;
      const open = o.clear === s || o.clear === 2;
      if (open && h >= 0.7 && h < 0.86) continue;
      if (h < 0.7) put("ruko" + (Math.floor(h * 971) % 6), mat(x, 0, z, 0, S), { l });
      else if (h < 0.86) put("palm", mat(x, 0, z - s * 3.4, h * 6, [1, k, 1]), { s: 0.5, l: l * 0.4 }), put("banana", mat(x + 2.6, 0, z - s * 2, h * 3, [1, k, 1]), { l: l * 0.4 });
      else put("tower" + (i & 1 ? 1 : 4), mat(x, 0, z + s * 1, 0, S), { l });
      const h2 = hash(i * 5.3 + s * 2.1);
      if (h2 > 0.25) put("tower" + (Math.floor(h2 * 577) % 6), mat(x + 3, 0, s * (W + 15 + h2 * 7), 0, [1.1, k * (0.7 + h2 * 0.9), 1.1]), { l });
      if (o.flags && i % 2 === 0 && !open) {
        const fx = x + 3.6, fz = s * (W + 1.1);
        put("stick", mat(fx, 0, fz, 0, [1, 4.4 * k, 1]));
        if (k > 0.6) put("flag", mat(fx, 1.3, fz, 0), { c: [[1, 0.12, 0.5], [0.77, 0.95, 0], [1, 0.88, 0], [0, 0.7, 0.95]][((i >> 1) + (s > 0 ? 1 : 0)) & 3], s: 1, l: l * 0.8 });
      }
    }
};
const festoon = (x0, x1, y, z0, z1, n, o = {}) => {
  let px, py, pz;
  for (let i = 0; i <= n; i++) {
    const k = i / n, x = mix(x0, x1, k), z = mix(z0, z1, k), Y = y - Math.sin(k * Math.PI) * (o.sag || 0.9);
    const c = [[1, 0.35, 0.65], [1, 0.95, 0.4], [0.5, 0.9, 1], [0.8, 1, 0.3]][i & 3], on = o.on ? o.on(i) : 1;
    put("bulb", mat(x, Y, z, o.ry || 0, o.s || 1.4), { l: on, c });
    if (i) {
      const dx = x - px, dy = Y - py, dz = z - pz, L = Math.hypot(dx, dy, dz);
      put("stick", new T.Matrix4().compose(V(px, py, pz), new T.Quaternion().setFromUnitVectors(V(0, 1, 0), V(dx / L, dy / L, dz / L)), V(0.4, L, 0.4)));
    }
    px = x;
    py = Y;
    pz = z;
  }
};
const crowd = (list, t, o = {}) => {
  list.forEach(([x, z, ry = 0, s = 1], i) => {
    const h = hash(i * 1.7 + (o.seed || 0)), b = BAR * 4 + (i & 1), p = Math.floor(b) & 1, j = Math.abs(Math.sin((BAR * 4 + h * 0.25) * Math.PI)) * 0.34 * (o.j === undefined ? 1 : o.j);
    put(`man${Math.floor(h * 997) % 10}${p}`, o.lay ? mat(x + (p - 0.5) * 0.2, 0.3 + j, z, 0, s * (0.92 + h * 0.2), -1.35) : mat(x, j, z, ry + (o.face || 0), s * (0.92 + h * 0.2)), { l: o.l || 0, f: o.f || 0 });
  });
};
const words = (t, line, o = {}) => {
  const d = 10, hh = d * Math.tan((cam.fov * Math.PI) / 360), hw = hh * cam.aspect, narrow = cam.aspect < 1, st = line.who;
  const items = line.words.map((w) => ({ ...w, len: 0.5 + w.w.length * 0.86 }));
  let H = (o.h || 0.27) * hh * (narrow ? 0.62 : 1);
  const gap = 0.16;
  let rows = [items];
  const width = (r) => r.reduce((a, w) => a + (w.len / 1.76) * H + gap, -gap);
  if (width(items) > hw * 1.84) {
    const c = Math.ceil(items.length / 2);
    rows = [items.slice(0, c), items.slice(c)];
    const m = Math.max(...rows.map(width));
    if (m > hw * 1.84) H *= (hw * 1.84) / m;
  }
  const end = line.b, Y0 = (o.y === undefined ? 0.9 : o.y) * hh;
  rows.forEach((r, j) => {
    let x = -width(r) / 2;
    for (const w of r) {
      const W = (w.len / 1.76) * H, s = H / 1.76, a = t - w.at[0] + 0.03;
      if (a > 0) {
        const k = back(a / 0.17), away = inn((t - end + 0.13) / 0.13), beat = w.at.reduce((m, q) => Math.max(m, sat(q, t, 0.12)), 0);
        const y = Y0 - j * (H * 1.13) + away * hh * 0.8, rz = Math.sin(t * 3 + x * 3) * 0.018 + (hash(w.len + x) - 0.5) * 0.05;
        const M = mul(cam.matrixWorld, mat(x + W / 2, y + (beat * H * 0.06), -d, 0, [s * (1 + beat * 0.07), s * Math.max(0.02, k) * (1 + beat * 0.07), s], 0.06, rz));
        put(`w:${st}:${w.w}`, M, { l: -(o.l || 1), s: 0.45 + beat, f: beat * 0.12, top: 1 });
        if (!j) for (const q of [-0.42, 0.42]) put("rope", mul(cam.matrixWorld, mat(x + W / 2 + W * q, hh * 1.3 + away * hh, -d - 0.01, 0, [1, hh * 1.3 - y + 0.05 + away * hh, 1])), { top: 1 });
      }
      x += W + gap;
    }
  });
};
const sing = (t, o = {}) => {
  cam.updateMatrixWorld();
  cam.aspect = aspect() * (o.asp || 1);
  for (const l of lines) if (t >= l.a - 0.05 && t < l.b && (!o.who || o.who === l.who)) words(t, l, o);
};
const late = [];
const banner = (...q) => late.push(() => place(...q));
const place = (name, x, y, s, a, o = {}) => {
  const d = 10, hh = d * Math.tan((cam.fov * Math.PI) / 360), hw = hh * aspect();
  cam.updateMatrixWorld();
  put(name, mul(cam.matrixWorld, mat(x * hw * (aspect() < 1 ? 0.5 : 1), y * hh + (aspect() < 1 ? 0.18 * hh : 0), -d, 0, s * hh * back(a / 0.12), 0, o.rz || 0)), { l: -1, top: 1, s: 0.3, f: o.f || 0 });
};
const counts = (t, cb) => {
  const V8 = { "Satu tiga lima tujuh": [1, 3, 5, 7], "Dua empat enam lapan": [2, 4, 6, 8], "Satu dua tiga empat": [1, 2, 3, 4], "Lima enam tujuh lapan": [5, 6, 7, 8] };
  for (const y of D.yells) {
    const v = V8[y.text];
    if (!v || t < y.t[0] - 0.02 || t > y.t[7] + 0.4) continue;
    v.forEach((n, i) => cb(n, t - y.t[i * 2], y.t[i * 2 + 1] - y.t[i * 2], y.crowd, i, y));
  }
};
const yell = (t, text) => {
  for (const y of D.yells) if (y.text === text && t >= y.t[0] && t < y.t.at(-1) + 0.6) return [t - y.t[0], t - y.t.at(-1), y];
  return null;
};
const blink = (t, s) => (((t * 0.37 + s) % 1) < 0.035 ? 0.05 : 0.86);
const cut = (b, list) => {
  let i = 0;
  while (i < list.length - 1 && b >= list[i + 1]) i++;
  const e = list[i + 1] === undefined ? list[i] + 4 : list[i + 1];
  return [i, (b - list[i]) / (e - list[i]), b - list[i]];
};
const poleng = (list, l = 0) => list.forEach(([x, y, z, w, h, d]) => put("kerb", mat(x, y, z, 0, [w, h, d]), { l }));
const beatHop = (t) => pulse("Kick", t, 0.11);

const tent = (t, o = {}) => {
  const on = o.on;
  for (const x of [-3.7, 3.7]) for (const z of [0, -3.4]) put("stick", mat(x, 0, z, 0, [1.6, 4.3, 1.6]));
  put("tent", mat(0, 2.75, 0.06, 0, [1.22, 0.92, 1]), { l: o.top || 0, s: 0.25, p: 0.2 });
  for (let i = 0; i < 4; i++) {
    const x = -2.76 + i * 1.84, l = on[i];
    put("sheet", mat(x, 0.72, 0, 0, [1.78, 1.9, 1]), { l, s: 0.05, p: 0.1 });
    if (o.art[i]) for (const [n, r, dy = 0, s = 1] of o.art[i]) if (r > 0) put(n, mat(x, 0.86 + dy, 0.05, 0, s), { l, r: Math.min(1, r), s: 0.05, p: 0.1 });
    light(x, 1.5, 1.6, [1, 0.86, 0.62], l * 1.3);
  }
  for (const s of [-1, 1]) put("tentside", mat(s * 3.72, 0.1, -1.7, Math.PI / 2, [3.4, 2.6, 1]), { l: 0.5 * Math.max(on[0], on[3]) });
  put("tentside", mat(0, 4.32, -1.7, 0, [7.8, 3.6, 1], -1.42), { l: 0.35 * on[1] });
  poleng([[0, 0, 0.55, 7.6, 0.16, 0.3]]);
};
const nightStreet = (l) => {
  for (let i = -5; i <= 5; i++) {
    if (Math.abs(i) < 1) continue;
    const h = hash(i * 3.3);
    put((h > 0.5 ? "tower" : "ruko") + (Math.floor(h * 97) % 6), mat(i * 7.6, 0, -11 - h * 5, 0), { l: l * (0.35 + 0.4 * hash(i)) });
    put("tower" + (Math.floor(h * 337) % 6), mat(i * 8.6 + 3, 0, -26 - h * 7, 0, [1.2, 1 + h * 0.7, 1.2]), { l: l * 0.3 });
  }
  for (const [x, z] of [[-6.2, -1.5], [7.6, -2.5], [-12, 1]]) put("palm", mat(x, 0, z, x), { s: 0.4, l: 0.1 * l });
};
const TUBES = () => D.chime.map((n) => n.t);
const flick = (t, a) => (t < a ? 0 : t < a + 0.05 ? 1.1 : t < a + 0.11 ? 0.25 : t < a + 0.16 ? 0.9 : 1);

const S = [];
S[B.INTRO] = (t, b) => {
  env({ ...NIGHT, wet: 0.45, bloom: 0.35, star: 0.6, sz: -6.4, w: 9 });
  const c = TUBES(), on = [0, 1, 2, 3].map((i) => flick(t, c[i])), g = level("announcer", t);
  tent(t, { on, top: ease((b - 4.9) / 0.5) * 0.9, art: [[["s_speaker", (t - 1.45) / 0.35, 0, 1 + g * 0.05]], [["s_22", (t - 2.38) / 0.5]], [["catfish", (t - 3.24) / 0.4, 0.42, 0.36]], [["s_no", (t - 4.36) / 0.45]]] });
  nightStreet(on[3]);
  const gan = yell(t, "Ganjil"), gen = yell(t, "Genap");
  const sx = mix(-30, 42, span(b, 4.7, 7.05));
  if (b > 4.7) hero("he", mat(-1.6, 0, 6.2, 0), { l: gan && t > gan[2].t[0] ? 1 : 0.1, open: gan ? 1 : 0.12, sq: gan ? sat(gan[2].t[0], t, 0.1) + sat(gan[2].t[1], t, 0.12) : 0, look: [0, 0], head: gan ? 1 : 0, beam: gan ? 0.7 : 0 });
  if (b < 7.5) hero("she", mat(sx, 0, 9.6, 0), { l: 1, spin: sx * 2.6, open: blink(t, 0), look: [Math.abs(sx + 1.6) < 12 ? -0.8 : 0, 0], beam: 0.8 });
  else hero("she", mat(-1.6, 0, 9.6, 0), { l: 1, look: [0.2, 0], open: gen && t > gen[2].t[1] ? 0.95 : 0.8, sq: gen ? sat(gen[2].t[0], t, 0.1) + sat(gen[2].t[1], t, 0.12) : 0, beam: 0.8 });
  if (b < 1.1) look([0, 1.9, mix(9.4, 8.6, b)], [0, 2.1, 0], 34);
  else if (t < 2.35) look([mix(-2.5, -2.2, (t - 1.47) / 0.9), 1.7, 3.9 - g * 0.1], [-2.5, 1.72, 0], 34);
  else if (t < 3.86) look([mix(-0.9, 0.3, ease((t - 2.35) / 1.4)), 1.7, 4.3], [mix(-0.9, 0.5, ease((t - 2.35) / 1.4)), 1.72, 0], 34);
  else if (b < 4.75) look([2.6, 1.7, mix(3.7, 3.3, (t - 3.86) / 2.4)], [2.76, 1.7, 0], 34);
  else if (b < 7) look([mix(9, 6.5, ease((b - 4.75) / 2.25)), 2.2, 19], [0.6, 1.7, 3], 32, { port: 0.5 });
  else if (b < 7.5) look([4.6, 1.0, 7.2], [0.6, 0.82, 6.2], 34);
  else look([4.6, 1.0, 10.8], [0.2, 0.78, 9.6], 34);
};

S[B.BEAT] = (t, b, r) => {
  const v = 22, x = (t - secOf(B.BEAT)) * v, k = beatHop(t), [i, p] = cut(r, [0, 2, 4, 6]);
  env({ ...DAY, ray: 0.85, rayC: "#ffe84a", rayA: Math.floor(b * 4) * 0.055, rayN: 18, disc: i === 0 ? [-1, 0.16, 0] : [1, 0.12, 0], sunR: 0.2, sunC: "#ff6a00", sideC: "#c3ea36", sun: i === 0 ? [0.6, 0.7, 0.4] : [0.3, 0.75, 0.6] });
  const X0 = secOf(B.BEAT + 2) - secOf(B.BEAT), tx = X0 * v - 16;
  const kicks = D.Kick;
  street(i === 0 ? tx : x, {
    flags: 1, kick: k * 2.2, back: i === 0 ? 90 : 50, ahead: i === 0 ? 10 : 150, low: i === 1 || i === 2,
    rise: (n, s, bx) => {
      if (i === 0) return back((r * 4 - ((n * 7 + (s > 0 ? 3 : 0)) % 8 + 8) % 8) / 0.7);
      const at = (bx - (i === 1 ? 34 : 62) - (s > 0 ? 3.7 : 0)) / v + secOf(B.BEAT), q = idx("Kick", at), on = q >= 0 ? kicks[q].t : 0;
      return back((t - on) / 0.22) * (t > on ? 1 : 0);
    },
  });
  const ayo = yell(t, "Ayo"), up = hop(b, 0.1) + (ayo ? Math.max(sat(ayo[2].t[0], t, 0.13), sat(ayo[2].t[1], t, 0.13)) * 0.5 : 0);
  const sx = i === 0 ? mix(tx - 70, tx + 12, inn(r / 2) * 0.4 + 0.6 * (r / 2)) : x;
  hero("she", mat(sx, 0, i === 0 ? 0 : 1.6, 0), { spin: sx * 2.6, up, sq: k, open: blink(t, 0.3), look: [Math.sin(t * 1.3) * 0.4, 0] });
  if (i === 0) {
    const L = [["ga", 6, 0, 5.3], ["ge", 5, 1, 1.75]];
    const s = 1.72;
    for (const [n, c, row, y] of L) {
      let z = row ? 4.05 * s : 4.51 * s;
      for (let j = 0; j < c; j++) {
        const w = (n === "ga" && j === 4 ? 0.92 : 1.62) * s, on = secOf(B.BEAT + row * 0.5 + j / 16), a = t - on, drop = 1 - out(a / 0.14), kk = sat(on + 0.14, t, 0.1);
        z -= w / 2;
        const fly = inn((r - 1.72) / 0.28);
        if (a > 0) put(n + j, mat(tx, y + drop * (row ? -9 : 9) + 0.12 * k + fly * (row ? 14 : 8), z, Math.PI / 2, [s, s * (1 - kk * 0.16), s], 0, Math.sin(t * 2.1 + j) * 0.03), { f: kk * 0.5 });
        z -= w / 2;
      }
    }
    look([tx + 21 - r * 1.5, 1.4 + r * 0.1, 0.4], [tx, 4.7, 0], 34, { port: 0.95 });
  } else if (i === 1) look([x + 1.5, 1.5, 11.5], [x + 1.2 + p, 2.7, 0], 38, { port: 0.5 });
  else if (i === 2) look([x + 13 - p * 3, 8.5 - p * 2.5, 9], [x - 3, 2.4, 0], 40, { port: 0.5 });
  else look([x - 8.5 + p * 2, 2.3, 1.2 + Math.sin(t) * 0.4], [x + 20, 3.4, 0.4], 46, { port: 0.5 });
};

const RING = Array.from({ length: 58 }, (_, i) => [((i % 20) - 9.5) * 1.35 + hash(i) * 0.7, 6.2 + Math.floor(i / 20) * 1.5 + hash(i * 3) * 0.6]);
S[B.CHANT] = (t, b, r) => {
  const n = Math.floor(r), odd = n % 2 === 0, wide = n === 6, last = n === 7, k = beatHop(t), side = wide || last ? 0 : odd ? -1 : 1, f = r - n;
  const A = odd ? ["#0a55e8", "#22b9f0", "#c9f5ff"] : ["#d3006c", "#ff4aa5", "#ffe0ef"], Z = wide || last ? ["#ff7a00", "#ffc21a", "#fff6cf"] : A;
  env({ top: Z[0], mid: Z[1], bot: Z[2], ray: 0.8, rayC: wide || last ? "#ffe100" : odd ? "#7be3f2" : "#ff9acb", rayN: 20, rayA: Math.floor(b * 4) * 0.157, disc: [side * 0.35, 0.16, -1], rayR: 0.4, road: 4, sideC: Z[1], lineC: Z[2], sx: 0, sz: 4, sun: [0.3 - side * 0.3, 0.8, 0.7] });
  for (let m = 1; m <= 8; m++) {
    const i = m % 2 ? (m - 1) / 2 : m / 2 - 1, s = m % 2 ? -1 : 1, x = s < 0 ? -17.4 + i * 4.5 : 3.9 + i * 4.5;
    let a = 0, kk = 0;
    counts(t, (q, d, g) => { if (q === m && d >= 0) (a = Math.max(a, d < g + 0.2 ? 1 : 0)), (kk = Math.max(kk, Math.exp(-d / 0.12), d > g ? Math.exp(-(d - g) / 0.14) : 0)); });
    put("n" + m, mat(x, 0.5 + kk * 1.5 + 0.12 * k, -1.5, -s * 0.12, [2.7 * (1 + kk * 0.1), 2.7 * (1 + kk * 0.16), 2.7], 0, Math.sin(t * 9 + m) * 0.05 * a), { f: kk * 0.22, c: a || wide || last ? null : [0.82, 0.8, 0.9] });
    poleng([[x, 0, -1.7, 4, 0.6, 1.6]]);
  }
  crowd(RING.map(([x, z]) => [x * 1.45, z - 3.4]), t, { j: 1.5 });
  const cx = side * 10.6, w = ease(f / 0.16), px = wide || last ? 0 : mix(-cx, cx, w), z = wide ? 33 - f * 2 : last ? 27 : 17.5 - f * 1.4;
  if (last) {
    const g = yell(t, "Ganjil"), up = g ? sat(g[2].t[0], t, 0.12) + sat(g[2].t[1], t, 0.12) : 0;
    hero("he", mat(0, 0.2 + up * 1.1, 7.2 + 0, -1.35), { up: hop(b, 0.12), sq: k, open: 1, look: [0, 0.1], spin: t * 20 });
  }
  look([px * 0.92, 2.4, z], [px, 3.5, 0], 38, { port: wide ? 1.05 : 0.88 });
};

const solo = (who, t, awake, rect, view) => {
  const he = who === "he", v = 26, a = secOf(he ? 24 : 28), x = awake ? 0 : 0, sx = (t - a) * v, k = beatHop(t);
  const Z = he ? ["#0b3fd0", "#17a9ec", "#c6f4ff", "#7be3f2"] : ["#c4005f", "#ff4aa5", "#ffe3f0", "#ffb3d6"];
  if (awake) env({ top: Z[0], mid: Z[1], bot: Z[2], ray: 0.7, rayC: Z[3], rayN: 22, rayA: Math.floor(BAR * 4) * 0.07, disc: [0, 0.2, -1], sunR: 0.16, sunC: he ? "#ffe100" : "#ffe100", sideC: he ? "#7fd8f5" : "#ff9acb", sx, w: 8, sun: [-0.3, 0.8, 0.6], fogR: [60, 190] });
  else env({ top: "#2c2748", mid: "#3a3458", bot: "#554c74", key: [0.5, 0.48, 0.66], shade: [0.3, 0.28, 0.46], sideC: "#4a4468", sx: 0, w: 8, sh: [0.05, 0, 0.1, 0.3], sun: [-0.3, 0.8, 0.6], fogR: [60, 190] });
  hero(who, mat(0, 0, 1.2, 0), { spin: awake ? sx * 2.7 : 0, up: awake ? hop(BAR, 0.08) : 0, sq: awake ? k : 0.4 + 0.25 * Math.sin(t * 2), open: awake ? blink(t, 0.4) : 0.06, look: [0, 0] });
  if (awake) {
    for (const n of D[he ? "odd" : "even"]) {
      const d = n.t - t;
      if (d < -0.6 || d > 1.5) continue;
      const X = 2.35 + d * v, h = 1.0 + (n[2] - 63) * 0.16, hit = d <= 0 ? Math.exp(d / 0.13) : 0, y = h + hit * 0.7;
      put("pole", mat(X, 0, 4.6, 0, [1.5, h, 1.5]));
      put("n" + (he ? [1, 3, 5, 7] : [2, 4, 6, 8])[Math.floor(((n[0] % 16) / 16) * 4)], mat(X, y, 4.6, 0, 0.52 * (1 + hit * 0.9)), { f: hit * 0.4 });
    }
  }
  const i0 = Math.floor((awake ? sx : 0) / 8);
  for (let i = i0 - 5; i < i0 + 8; i++) {
    const h = hash(i * 1.9 + (he ? 0 : 50)), X = i * 8 - (awake ? sx : 0);
    put((h > 0.62 ? "tower" : "ruko") + (he ? [1, 3, 5][Math.floor(h * 91) % 3] : [0, 2, 4][Math.floor(h * 91) % 3]), mat(X, 0, -11, 0), {});
    if (h > 0.4) put("palm", mat(X + 4, 0, -6, h), { s: 0.6 });
  }
  look([1.1, 2.0, 15.5], [1.1, 3.5, 0], 34, { asp: rect[2] / rect[3], port: 0.62 });
};
S[B.SPLIT] = (t, b, r) => {
  const wide = aspect() > 1, A = wide ? [0, 0, 0.5, 1] : [0, 0.5, 1, 0.5], C = wide ? [0.5, 0, 0.5, 1] : [0, 0, 1, 0.5], he = r < 4, both = r >= 7;
  const s = clamp(he ? 0.5 + 0.16 * (1 - ease((r - 3.7) / 0.3)) * ease(r / 0.25) : 0.5 - 0.16 * ease((r - 4) / 0.2) * (1 - ease((r - 7) / 0.3)), 0.2, 0.8);
  if (wide) (A[2] = s), (C[0] = s), (C[2] = 1 - s);
  else (A[1] = 1 - s), (A[3] = s), (C[3] = 1 - s);
  return [[A, () => solo("he", t, he || (both && r > 7), A)], [C, () => solo("she", t, !he, C)]];
};

S[B.LOCK] = (t, b, r) => {
  const k = beatHop(t);
  if (r < 8) {
    env({ ...DAY, road: 2, w: 9.6, lanes: 2, sideC: "#ffd84a", roadC: "#564d70", sun: [0.35, 0.8, 0.45], fogR: [200, 700] });
    const v = 92, [i, p] = cut(r, [0, 2, 4, 6]), flat = i === 0 || i === 2;
    for (const [nm, he] of [["odd", 1], ["even", 0]])
      for (const n of D[nm]) {
        const d = t - n.t;
        if (Math.abs(d) > 0.85) continue;
        const lane = ((n[0] >> 1) & 1 ? 1 : -1) * 1.7, s = d * v, hit = Math.exp(-Math.abs(d) / 0.05);
        hero(he ? "he" : "she", he ? mat(s, 0, lane, 0, 1.28) : mat(lane, 0, s, -Math.PI / 2, 1.28), { spin: s * 2.7, up: hit * 0.25, open: 0.9, f: hit * 0.16 });
      }
    for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      const c = [];
      for (let e = 0; e < 9; e++) c.push([sx * (7 + (e % 3) * 1.4), sz * (7.2 + Math.floor(e / 3) * 1.5), 0]);
      crowd(c.map(([x, z]) => (flat ? [sx * 6.2 + x * 1.3 - sx * 2.6, z * 1.5 - sz * 3, 0, 1.5] : [x, z, i === 1 ? 0.78 : 0, 1])), t, { seed: sx * 3 + sz, lay: flat });
      for (let e = 0; e < 4; e++) for (let j = 0; j < 3; j++) {
        if (e + j < 1) continue;
        const h = hash(e * 4 + j * 9 + sx * 2 + sz * 5);
        put((h > 0.5 && e + j > 1 ? "tower" : "ruko") + (Math.floor(h * 877) % 6), mat(sx * (15 + e * 9), 0, sz * (14 + j * 9), 0, [1, 1 + k * 0.06 * h, 1]));
      }
      if (i !== 1 || sx + sz < 2) put("palm", mat(sx * 12, 0, sz * 8, h4(sx, sz)), { s: 0.6 });
    }
    if (i === 0) look([mix(4, 0, ease(p)), 40, mix(24, 12, ease(p))], [0, 0, 1], 38, { port: 0.8 });
    else if (i === 1) look([15, 5.4, 15], [0, 1.2, 0], 44, { port: 0.45 });
    else if (i === 2) look([0, 47 - p * 6, 0.1], [0, 0, 0], 38, { up: [Math.sin(p * 0.5 + 0.3), 0, -Math.cos(p * 0.5 + 0.3)], port: 0.8 });
    else look([0.4, 1.6, 21 - p * 4], [0, 2.4, 0], 40, { port: 0.45 });
    return;
  }
  const NR = 18, NC = 32, c = 2, a0 = secOf(B.LOCK + 8), q = r - 8;
  env({ ...DAY, top: "#fdf6dc", mid: "#fdf6dc", bot: "#fdf6dc", road: 0, sideC: "#f6eed6", sun: [0.4, 0.75, 0.5], fogR: [300, 900], sh: [0.2, 0.08, 0.36, 0.3] });
  const PH = [[0.05, 0.52, 1], [0.77, 0.94, 0], [0.09, 0.06, 0.12]], PV = [[1, 0.12, 0.55], [1, 0.46, 0], [1, 0.97, 0.9]];
  const run = 0.5, H = Array.from({ length: NR }, () => []), W = Array.from({ length: NC }, () => []), heads = [];
  between("odd", a0, t).forEach((n, i) => { const p = Math.floor(i / 16), row = p < 3 ? ((i % 16) * 7 + 1) % 16 : i % 16; H[row + 1].push([n.t, Math.min(2, p)]); H[(i * 5) % NR === 0 ? 0 : (i % 2) * (NR - 1)].push([n.t, Math.min(2, p)]); if (t - n.t < run + 0.25) heads.push([1, row + 1, n.t]); });
  between("even", a0, t).forEach((n, i) => { const p = Math.floor(i / 22), cc = ((i % 22) * 13) % 32, c2 = (cc + 11) % 32; for (const z of [cc, c2]) { W[z].push([n.t, Math.min(2, p)]); if (t - n.t < run + 0.25) heads.push([0, z, n.t]); } });
  const wave = 1 - ease((q - 7.4) / 0.4);
  for (let i = 0; i < NR; i++) for (let j = 0; j < NC; j++) {
    let h = null, w = null, ha = 9, wa = 9;
    for (const [at, p] of H[i]) { const e = t - at - (j / NC) * run; if (e > 0) (h = p), (ha = e); }
    for (const [at, p] of W[j]) { const e = t - at - (i / NR) * run; if (e > 0) (w = p), (wa = e); }
    if (h === null && w === null) continue;
    const top = w === null || (h !== null && (i + j) % 2 === 0), f = top ? Math.exp(-ha / 0.12) : Math.exp(-wa / 0.12);
    const y = 0.25 + f * 1.1 + (0.5 + 0.5 * Math.sin(i * 0.5 + j * 0.4 - t * 9)) * 0.5 * wave * k;
    put("cell", mat((j - NC / 2 + 0.5) * c, y, (i - NR / 2 + 0.5) * c, 0, [c * (top ? 1.04 : 0.98), 1, c * (top ? 0.98 : 1.04)]), { c: top ? PH[h] : PV[w], f: f * 0.3 });
  }
  for (const [he, z, at] of heads) {
    const up = he ? 2.1 : 0.4, e = (t - at) / run, s = he ? (e - 0.5) * NC * c : (e - 0.5) * NR * c, o = (z - (he ? NR : NC) / 2 + 0.5) * c;
    hero(he ? "he" : "she", he ? mat(s, up, o, 0, 0.9) : mat(o, up, s, -Math.PI / 2, 0.9), { spin: s * 3, open: 0.9 });
  }
  const [i, p] = cut(q, [0, 2, 4, 6]);
  if (i === 0) look([mix(-14, -4, p), 26, 25], [mix(-10, 0, p), 0, 0], 40, { port: 0.6 });
  else if (i === 1) look([26, 9, 20], [2, 0, -2], 42, { port: 0.4 });
  else if (i === 2) look([0, 54, 0.1], [0, 0, 0], 40, { up: [Math.sin(p * 0.4), 0, -Math.cos(p * 0.4)], port: 0.75 });
  else look([0, mix(48, 13, inn(p)), 0.1], [mix(0, 1, inn(p)), 0, mix(0, 1, inn(p))], 40, { up: [Math.sin(0.4 + p * 1.2), 0, -Math.cos(0.4 + p * 1.2)], port: 0.75 });
};
const h4 = (a, b) => a * 1.3 + b * 2.1;

const signal = (x, y, z, ry, on, s = 1, l = 1) => {
  const M = mat(x, y, z, ry, s);
  put("lightbox", M);
  for (let i = 0; i < 3; i++) {
    const p = mul(M, mat(0, 1.92 - i * 0.755, 0.215));
    if (on === i) {
      put("lt" + i, p, { l });
      put("glow", mul(M, mat(0, 1.92 - i * 0.755, 0.4, 0, 3.4)), { l: 0.5 * l, c: [[1, 0.2, 0.15], [1, 0.8, 0.2], [0.4, 1, 0.3]][i] });
    }
  }
};
const clock = (x, y, z, ry, v, s = 1) => {
  const M = mat(x, y, z, ry, s);
  put("timer", M);
  const d = String(Math.max(0, v)).padStart(2, "0");
  [0, 1].forEach((i) => put("t" + d[i], mul(M, mat((i - 0.5) * 0.82, 0.12, 0.17, 0, 1.5)), { l: 1 }));
};
S[B.CUT] = (t, b, r) => {
  const left = Math.ceil(secOf(B.CHORUS) - t - 0.01), roll = span(r, 2, 4), sn = pulse("Snare", t, 0.06), ayo = yell(t, "Ayo"), go = ayo ? 1 : 0;
  env({ top: lerpC("#ff7a00", "#ff2f7a", roll), mid: "#ffb21a", bot: "#fff0b8", ray: 0.6, rayC: "#ffe100", rayN: 16, rayA: 0.1, disc: [0.2, 0.13, -1], sunR: 0.17, sunC: "#ee1c25", road: 2, w: 9.6, sideC: "#ff9d2e", roadC: "#5b4568", sun: [0.25, 0.55, -0.7], sh: [0.25, 0.02, 0.3, 0.45], key: [1.08, 0.98, 0.86], fogR: [90, 400] });
  const j = (r > 2 ? roll * 0.06 : 0) * Math.sin(t * 90), hopA = ayo ? sat(ayo[2].t[0], t, 0.12) + sat(ayo[2].t[1], t, 0.12) : 0;
  hero("he", mat(-10.4, 0, 1.95, 0), { open: 0.7 + 0.25 * go, look: [0.5, 0], up: Math.abs(j) + hopA * 0.5, sq: sn * roll });
  hero("she", mat(-1.95, 0, 10.4, Math.PI / 2), { open: 0.7 + 0.25 * go, look: [-0.5, 0], up: Math.abs(j) + hopA * 0.5, sq: sn * roll });
  for (let i = 1; i < 5; i++) {
    traffic(kind(hash(i)), i, mat(-10.6 - i * 5.4, 0, 1.95, 0)), traffic(kind(hash(i + 9)), i + 2, mat(-1.95, 0, 10.6 + i * 5.4, Math.PI / 2));
    traffic(kind(hash(i + 20)), i + 1, mat(5 + i * 5.6, 0, -1.95, Math.PI)), traffic(kind(hash(i + 30)), i + 3, mat(1.95, 0, -5 - i * 5.6, -Math.PI / 2));
  }
  for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    for (let i = 0; i < 4; i++) for (let q = 0; q < 3; q++) if (i + q > 0) {
      const h = hash(i * 4 + q * 9 + sx * 2 + sz * 5);
      put((h > 0.5 && i + q > 1 ? "tower" : "ruko") + (Math.floor(h * 877) % 6), mat(sx * (15 + i * 9), 0, sz * (14 + q * 9), 0));
    }
    put("palm", mat(sx * 11, 0, sz * 11, 1), { s: 0.1 });
  }
  put("stick", mat(6.4, 0, -6.4, 0, [3, 6.4, 3]));
  const lamp = go ? 2 : r > 2.95 && b < B.CHORUS - 0.5 && r > 3.2 ? 1 : 0;
  signal(6.4, 4.2, -6.2, -0.78, lamp, 1.5);
  clock(6.4, 7.8, -6.2, -0.78, left, 1.7);
  const [i, p] = cut(r, [0, 1, 2, 3]);
  if (i === 0) look([mix(0, -4, ease(p)), mix(48, 15, ease(p)), mix(1, 22, ease(p))], [-2, 0, 3 * p], 38, { port: 0.6 });
  else if (i === 1) look([-0.8 + p * 0.5, 1.5, 4.4], [6.4, 6.1, -6.2], 40, { port: 0.45 });
  else if (i === 2) look([-4.4 + p * 0.3, 1.05, 3.4], [-10.4, 0.95, 1.7], 32, { port: 0.3 });
  else if (r < 3.5) look([-1.0, 1.05, 4.9], [-2.1, 0.92, 10.4], 32, { port: 0.3 });
  else look([4.4, 2.0, -3.4], [-4.6, 1.5, 4.6], 42, { port: 0.5 });
};

const cruise = (who, t, r, o) => {
  const he = who === "he", dir = he ? -1 : 1, v = 25, x = (t - secOf(he ? 60 : 52)) * v, k = beatHop(t), ln = Math.floor(r / 2), p = (r % 2) / 2, l = o.l;
  const ry = he ? Math.PI : 0, X = x * dir, z = dir * 2.2;
  street(X, { flags: 1, kick: k * 1.6, back: 90, ahead: 90, low: ln === 1, near: dir, clear: dir, l, seed: he ? 70 : 0 });
  const nt = lines.find((q) => t >= q.a && t < q.b), g = nt ? nt.words.reduce((m, w) => w.at.reduce((n, a) => Math.max(n, sat(a, t, 0.12)), m), 0) : 0;
  hero(who, mat(X, 0, z, ry), { l: l * 1.05, spin: x * 2.7, up: hop(BAR, 0.09) + g * 0.1, sq: k, open: ln === 2 ? 1 : blink(t, 0.1), look: ln === 2 ? [-0.8, 0.05] : [Math.sin(t) * 0.2, 0.1], beam: l * 0.8 });
  if (ln === 2) {
    const meet = lines.find((q) => q.a === nt.a).words[2].at[1], d = (t - meet) * v * 2.1;
    if (Math.abs(d) < 90) hero(he ? "she" : "he", mat(X - dir * d, 0, -z, ry + Math.PI), { l: l * 1.05, spin: -d, open: 1, look: [-0.8, 0], beam: l * 0.8 });
  }
  if (!he && ln === 3) for (let i = 0; i < 9; i++) {
    const lx = Math.floor(X / 17) * 17 + (i - 1) * 17;
    put("stick", mat(lx, 0, 5.2, 0, [2, 7, 2])), put("stick", mat(lx, 7, 5.2, 0, [2, 5, 2], -Math.PI / 2));
    signal(lx, 4.6, 1.6, Math.PI / 2, 0, 1.1, 0.8);
  }
  if (he && ln === 1) for (let i = -2; i < 9; i++) {
    const at = -(Math.floor(x / 9) * 9 + i * 9), q = Math.floor(x / 9) + i;
    put(q & 1 ? "s_23" : "s_22", mat(at, 1.4 + hash(q) * 1.3, 5.4, Math.PI, 1.7, 0, (hash(q * 3) - 0.5) * 0.2), { l, s: 0.6 });
  }
  if (he && ln === 3) for (let i = 0; i < 18; i++) {
    const h = hash(i * 2.3);
    if (i < 6) { traffic(kind(h), i, mat(X + 6.2 + i * 5.6 + Math.sin(t + i) * 0.4, 0, z, ry), { l, spin: x * 2 }); continue; }
    const sp = 18, xx = X + ((((i * 5.8 + h * 1.5 + t * (sp + v)) % 69.6) + 69.6) % 69.6) - 42;
    traffic(kind(h), i, mat(xx, 0, -z, 0), { l, spin: xx });
  }
  const c = [
    [[X + dir * (9 - p), 1.7, z + dir * 4.4], [X - dir * 1.5, 2.2, z], 36],
    [[X + dir * (0.8 + p), 1.6, z + dir * 11], [X + dir * (0.8 + p), 2.6, 0], 36],
    [[X - dir * (7.6 - p), 2.9, z + dir * 3.2], [X + dir * 12, 1.7, aspect() < 1 ? z * 0.7 : 0], 42],
    [[X + dir * 7.4, 1.05, z + dir * mix(1.9, 0.6, p)], [X, 1.9, z], 40],
  ][ln];
  look(...c, { port: 0.42 });
};
S[B.CHORUS] = (t, b, r) => {
  if (r < 8) {
    const q = r / 8;
    env({ top: "#ff2f7a", mid: "#ff8a12", bot: "#ffe56a", ray: 0.7, rayC: "#ffd21a", rayN: 18, rayA: Math.floor(b * 4) * 0.045, disc: Math.floor(r / 2) === 2 ? [1, 0.12, 0] : Math.floor(r / 2) === 1 ? [0.1, 0.17, -1] : [-1, 0.14, -0.16], sunR: 0.23, sunC: "#ee1c25", sideC: "#ff9a2a", roadC: "#6a4a78", key: [1.1, 0.95, 0.84], shade: [0.78, 0.52, 0.76], sh: [0.35, 0.02, 0.35, 0.4], sun: Math.floor(r / 2) === 2 ? [-0.5, 0.5, 0.5] : [0.5, 0.55, 0.62], fog: "#ffc04a", fogR: [70, 260] });
    cruise("she", t, r, { l: 0 });
    sing(t, {});
  } else {
    env({ ...NIGHT, top: "#120d4a", mid: "#3a1a8a", bot: "#e0308a", fog: "#7a2690", star: 0.5, fogR: [60, 230], roadC: "#443c74", sideC: "#38306e", key: [0.4, 0.36, 0.6], shade: [0.22, 0.17, 0.42] });
    cruise("he", t, r - 8, { l: 1 });
    sing(t, { l: 0.95 });
  }
};

const STAGE = Array.from({ length: 46 }, (_, i) => { const a = (i / 46) * TAU, r = 11 + (i % 3) * 1.6; return [Math.cos(a) * r, Math.sin(a) * r, 0]; });
const ondel = (m, x, z, ry, t, s, l, big = 1) => {
  const bt = BAR * 4, side = Math.sin(bt * Math.PI * 0.5), hopy = Math.abs(Math.sin(bt * Math.PI)) * 0.28, M = mat(x + side * 0.55 * (m ? 1 : -1), hopy, z, ry + side * 0.35, s, 0, side * 0.09 * (m ? 1 : -1));
  put("ondel" + m, M, { l, s: 0.5 });
  put("mask" + m, mul(M, mat(0, 1.86, 0.62, -side * 0.25, 0.86 * big, 0.05, Math.sin(bt * Math.PI * 0.5 + 0.9) * 0.14 * (m ? 1 : -1))), { l: l * 1.02 });
  return M;
};
S[B.DUTCH] = (t, b, r) => {
  const k = beatHop(t), q = Math.floor(r / 2) % 4, hv = pulse("hoover", t, 0.3), Z = [["#15104e", "#4a1a9a", "#ff2f8f"], ["#06304a", "#0a6a8a", "#22d0c0"], ["#3a0630", "#a00d5c", "#ff7a00"], ["#0a2a22", "#0d7a4a", "#c4ef00"]][q];
  env({ ...NIGHT, top: Z[0], mid: Z[1], bot: Z[2], star: 0.5, ray: 0.35 + 0.3 * hv, rayC: Z[2], rayN: 14, rayA: t * 0.25, disc: [0, 0.1, -1], rayR: 0.6, road: 4, sideC: "#241b4e", lineC: "#6c5a9e", sx: 0, wet: 0.45, bloom: 0.45, fogR: [50, 190] });
  const lm = 0.85 + 0.25 * k;
  let nm = null;
  counts(t, (n, d, g, c) => { if (d >= -0.01 && d < g * 2) nm = [n, d, g, c]; });
  const shot = r < 2 ? 0 : r < 4 ? 1 : r < 8 ? 2 : r < 10 ? 3 : r < 11 ? 4 : r < 12 ? 5 : r < 14 ? 6 : r < 15 ? 2 : 7;
  ondel(1, -2.9, 0, 0.12, t, 1.75, lm);
  ondel(0, 2.9, 0, -0.12, t, 1.75, lm);
  light(-3, 3, 3, [1, 0.3, 0.2], 2.2 * lm);
  light(3, 3, 3, [0.7, 1, 0.3], 2.2 * lm);
  crowd(shot === 3 || shot === 5 ? STAGE : STAGE.filter(([x, z]) => (shot === 1 ? z < 5 : z < 6 || Math.abs(x) > 7)), t, { l: 0.8, j: 1.4 });
  for (const s of [-1, 1]) {
    const h = Math.max(0, Math.sin(BAR * 4 * Math.PI + (s > 0 ? Math.PI : 0)));
    hero(s < 0 ? "he" : "she", mat(s * 8.4, 0, 2.6, s < 0 ? -0.9 : Math.PI + 0.9), { l: lm, up: h * 0.5, pitch: h * 0.16, sq: 1 - h, open: 1, look: [s * 0.6, 0.2], beam: 0.6 });
    for (let i = 0; i < 5; i++) {
      const u = Math.max(0, Math.sin(BAR * 4 * Math.PI + i * 1.57));
      traffic(kind(hash(i + s)), i + (s > 0 ? 2 : 0), mat(s * (13 + (i % 2) * 5), 0, -3 - i * 3.6, s < 0 ? -0.6 : Math.PI + 0.6), { l: 0.7 * lm, up: u * 0.35 });
    }
  }
  for (let i = 0; i < 26; i++) { const a = -Math.PI / 2 + (i - 12.5) * 0.2, R = 31 + (i % 3) * 5; if (Math.sin(a) < 0.55) put((i & 1 ? "tower" : "ruko") + (i % 6), mat(Math.cos(a) * R, 0, Math.sin(a) * R, -a - Math.PI / 2, [1, 1 + k * 0.06, 1]), { l: 0.5 + 0.3 * (i % 2 ? k : 1 - k) }); }
  for (const [a, c, z, y] of [[-20, 20, -8, 8.6], [-20, 20, -14, 10], [-15, 15, 4.5, 8.8]]) festoon(a, c, y, z, z, 20, { s: 2, on: (i) => ((i + Math.floor(BAR * 8)) % 3 === 0 ? 1.4 : 0.55) });
  const p2 = (r % 2) / 2, w = Math.sin(BAR * Math.PI * 2) * 0.5;
  if (nm) {
    const [n, d, g, c] = nm, kk = Math.exp(-d / 0.12) + (d > g ? Math.exp(-(d - g) / 0.12) : 0);
    const tall = aspect() < 1, sx = c === "Men" ? -1 : c === "Women" ? 1 : 0, nx = sx * (tall ? 2.9 : 6.4);
    put("n" + n, mat(nx, (sx ? (tall ? 7.6 : 4.3) : 2.6) + kk * 0.5, 0.9, 0, 1.6 * back(d / 0.1) * (1 + kk * 0.12)), { l: -1, f: kk * 0.2 });
  }
  if (shot === 0) look([w, 1.9, 16.5 - p2 * 2], [0, 3.9, 0], 40, { port: 0.75 });
  else if (shot === 1) look([Math.sin(p2 * 0.9 - 0.45) * 16, 1.2, Math.cos(p2 * 0.9 - 0.45) * 16], [0, 4.1, 0], 40, { port: 0.75 });
  else if (shot === 2) { const f = r - Math.floor(r), m = Math.floor(r) % 2 === 0 ? -1 : 1; look([m * 3.6, 3.4, 11.6 - f], [m * 2.9, 5.6, 0], 40, { port: 0.35 }); }
  else if (shot === 3) look([Math.sin(-0.9 + p2 * 0.5) * 21, 9.5, Math.cos(-0.9 + p2 * 0.5) * 21], [0, 2.4, 0], 42, { port: 0.7 });
  else if (shot === 4) look([0, 1.0, 10.5], [-8.4, 1.6, 2.6], 34, { port: 0.35 });
  else if (shot === 5) look([0, 1.7, 21], [0, 3.8, 0], 34, { port: 0.7 });
  else if (shot === 6) look([w * 2, 1.0, 15], [0, 5.0, 0], 44, { port: 0.75 });
  else look([0, mix(4, 30, inn(r - 15)), mix(14, 26, r - 15)], [0, 3.4, 0], 40, { port: 0.7 });
};

const HORNS = (t, side) => {
  let a = 1e3;
  for (const n of between(side ? "hornEven" : "hornOdd", t - 0.7, t)) if (t < n.t + Math.max(0.14, (n[1] / 16) * 1.4)) a = t - n.t;
  return a;
};
S[B.MACET] = (t, b, r) => {
  const q = r / 4, cr = 3.2 * (1 - Math.exp(-(t - secOf(B.MACET)) * 0.9)), h0 = HORNS(t, 0), h1 = HORNS(t, 1), first = r < 1;
  env({ top: "#e8341c", mid: "#ff8a12", bot: "#ffd75a", fog: "#ffc04a", disc: [-1, 0.2, 0], sunR: 0.2, sunC: "#fff3b0", road: 3, w: 36, lanes: 11, roadC: "#6a4a70", sideC: "#6a4a70", key: [1.08, 0.94, 0.8], shade: [0.72, 0.48, 0.66], sun: [0.6, 0.55, 0.35], sh: [0.3, 0.03, 0.3, 0.42], fogR: [60, 170] });
  const lw = 36 / 11;
  for (let row = 0; row < 11; row++)
    for (let c = 0; c < 15; c++) {
      const z = (row - 5) * lw, h = hash(row * 17 + c * 3.1), x = -c * 5.4 - (row % 2) * 2 - h * 0.8 + cr * (0.6 + 0.5 * hash(row)), jolt = first ? Math.sin(t * 40 + h * 9) * 0.06 * Math.exp(-r * 4) : 0;
      if (row === 3 && c === 0) { hero("he", mat(x, 0, z, 0), { open: 0.55, ang: 0.35, look: [0.7, 0], sq: h0 < 0.3 ? 1 : 0, up: h0 < 0.1 ? 0.15 : 0, f: h0 < 0.12 ? 0.2 : 0 }); continue; }
      if (row === 7 && c === 0) { hero("she", mat(x, 0, z, 0), { open: 0.55, ang: 0.35, look: [-0.7, 0], sq: h1 < 0.3 ? 1 : 0, up: h1 < 0.1 ? 0.15 : 0, f: h1 < 0.12 ? 0.2 : 0 }); continue; }
      if (h > 0.96 && c > 1 && c < 13) { traffic("bus", 0, mat(x - 2, 0, z, 0)); c++; continue; }
      const honk = (row + c * 3) % 5 === 0 && h0 < 0.25;
      traffic(kind(hash(row * 7 + c)), row * 5 + c * 3, mat(x, 0, z, 0), { up: jolt + (honk ? 0.14 : 0), roll: jolt });
    }
  const M = (x, y, z, s, n, a) => put(n, mat(x, y, z, Math.PI / 2, s * back(a / 0.07) , 0, (hash(Math.floor(t * 8)) - 0.5) * 0.14), {});
  if (h0 < 0.5) M(1.2, 2.5, -2 * lw, 1.9, "tin0", h0);
  if (h1 < 0.5) M(1.2, 2.5, 2 * lw, 1.9, "tin1", h1);
  if (h0 < 0.4) M(-22, 2.8, 4.2 * lw, 2.4, "tin0", h0), M(-37, 2.8, -4 * lw, 2.6, "tin0", h0);
  if (h1 < 0.4) M(-27, 2.8, -1.2 * lw, 2.4, "tin1", h1), M(-14, 2.8, -4.6 * lw, 2, "tin1", h1);
  const [i, p] = cut(r, [0, 1, 2.5]);
  if (i === 0) look([mix(30, 27, p), 5.6, 0], [-4, 2.4, 0], 22, { port: 0.6 });
  else if (i === 1) look([mix(19, 22, p), mix(7, 13, ease(p)), 3], [-9, 0.6, 0], 32, { port: 0.55 });
  else look([mix(12, 9, p), 30 + p * 8, 0], [-18 - p * 6, 0, 0], 38, { port: 0.55 });
};

const ROWS = [["Bell", 1], ["Tak", 1], ["Dhut", 1], ["Snare", 1], ["hornOdd", 0], ["hornEven", 0], ["Clap", 1], ["Kick", 1], ["bass", 0], ["pupu", 0], ["donk", 0]];
S[B.JAM] = (t, b, r) => {
  const n = Math.floor(b), f = (b - n) * 16, k = beatHop(t), GX = 4.9, GZ = 2.7;
  env({ ...NIGHT, top: "#0c0a30", mid: "#231769", bot: "#3b1d7a", road: 3, w: GZ * 11, lanes: 11, roadC: "#2b2650", sideC: "#2b2650", lineC: "#7f74b8", key: [0.62, 0.58, 0.86], shade: [0.36, 0.31, 0.6], wet: 0.3, bloom: 0.42, star: 0, fogR: [120, 420], sun: [0.35, 0.85, 0.35] });
  const meet = clamp(Math.floor(r / 2) + ease((r % 2) / 0.35) - 1, 0, 6), hc = 1 + meet, sc = 14 - meet;
  const HU = [[1, 0.9, 0.3], [0.8, 1, 0.3], [1, 0.55, 0.2], [1, 0.35, 0.3], [0.3, 0.7, 1], [1, 0.35, 0.65], [1, 0.9, 0.3], [1, 0.5, 0.15], [0.6, 0.5, 1], [0.4, 1, 0.9], [0.8, 1, 0.3]];
  ROWS.forEach(([nm], row) => {
    const hits = new Array(16).fill(0), on = new Array(16).fill(0);
    const a = secOf(n) - 1e-3, z = secOf(n + 1) - 2e-3;
    for (const x of between(nm, a, z)) on[Math.floor(x[0]) % 16] = 1;
    for (const x of between(nm, t - 0.9, t)) hits[Math.floor(x[0] + 0.01) % 16] = Math.max(hits[Math.floor(x[0] + 0.01) % 16], Math.exp(-(t - x.t) / 0.16));
    for (let c = 0; c < 16; c++) {
      const x = (c - 7.5) * GX, zz = (row - 5) * GZ, h = hits[c], l = 0.05 + on[c] * 0.55 + h * 0.75, up = h * 0.9, he = row === 4, she = row === 5;
      const near = he ? Math.abs(c - hc) : she ? Math.abs(c - sc) : 9;
      if (near < 0.5) continue;
      const push = he || she ? 0 : 0;
      traffic((c * 5 + row * 3) % 7 < 3 ? "van" : "sedan", he ? 2 : she ? 5 : [1, 0, 4, 3, 2, 5, 1, 4, 5, 2, 0][row], mat(x + push, 0, zz, 0), { l, up, f: h * 0.35 });
      if (h > 0.25) light(x, 1.2, zz, HU[row], h * 1.4);
    }
    if (row === 4 || row === 5) {
      const cc = row === 4 ? hc : sc, h = Math.exp(-Math.min(HORNS(t, row === 5), 9) / 0.16);
      hero(row === 4 ? "he" : "she", mat((cc - 7.5) * GX, 0, (row - 5) * GZ, 0), { l: 0.75 + h * 0.4, up: h * 0.7, open: 0.9, look: [row === 4 ? 0.7 : -0.7, 0], beam: 0.45 });
    }
  });
  const px = (Math.floor(f) - 7.5) * GX;
  put("cell", mat(px, 0.05, 0, 0, [GX * 0.94, 1, GZ * 11]), { c: [0.75, 0.62, 1], l: 0.35 });
  for (const s of r < 4 ? [-1, 1] : [-1]) for (let i = 0; i < 12; i++) {
    const h = hash(i * 3 + s * 7);
    put((h > 0.4 ? "tower" : "ruko") + (Math.floor(h * 331) % 6), mat((i - 5.5) * 8.2, 0, s * (GZ * 5.5 + 6 + h * 2), 0), { l: 0.35 + 0.35 * pulse(s > 0 ? "Snare" : "Kick", t, 0.2) });
  }
  const tin = (side, c, z) => { const a = HORNS(t, side); if (a < 0.22) put("tin" + side, mat((c - 7.5) * GX, 3.0, z, 0, 1.6 * back(a / 0.05), -0.5), { l: -1 }); };
  const [i, p] = cut(r, [0, 4, 8, 10, 12, 14]);
  if (i > 0 && i !== 4) tin(0, hc, -GZ), tin(1, sc, 0);
  counts(t, (m, d, g) => { if (d > 0 && d < g * 1.9) put("n" + m, mat((m - 4.5) * 7.4, 3.5, 1, 0, 3.4 * back(d / 0.08), -0.9), { l: -1 }); });
  if (i === 0) look([0, 66 - p * 5, 9], [0, 0, 1.2], 34, { port: 0.86 });
  else if (i === 1) look([mix(-34, -18, p), 26, 34], [mix(-8, 2, p), 0, 0], 38, { port: 0.55 });
  else if (i === 2) look([(hc - 7.5) * GX + 8.5 - p * 2, 4.4, 3.2], [(hc - 7.5) * GX - 1, 1.2, -2.7], 40, { port: 0.4 });
  else if (i === 3) look([0, 50, 34], [0, 0, 1], 36, { port: 0.8 });
  else if (i === 4) look([mix(30, 44, p), 15, mix(24, 14, p)], [0, 0, 0], 38, { port: 0.5 });
  else look([mix(30, 13, ease(p)), mix(14, 2.6, ease(p)), mix(8, -1.3, ease(p))], [0, 1.1, -1.3], 38, { port: 0.45 });
};

S[B.DUET] = (t, b, r) => {
  const left = Math.ceil(secOf(B.GAS) - t - 0.02), L = Math.exp(-since("BlinkL", t) / 0.12), R = Math.exp(-since("BlinkR", t) / 0.12), yel = r > 7.4, red = yel ? 0.25 : 1;
  env({ ...NIGHT, top: "#0a0828", mid: "#221250", bot: "#7a1450", wet: 0.7, bloom: 0.55, star: 0.9, w: 9, roadC: "#322c58", sideC: "#2a2450", fogR: [40, 190], sx: 0 });
  const [i, p] = cut(r, [0, 2, 4, 6]);
  const br = Math.sin(t * 1.9) * 0.02;
  hero("he", mat(0, 0, -1.5, 0), { l: 0.95, open: 0.72 + 0.1 * Math.sin(t * 0.7), ang: 0.1, look: [r < 1 ? 0 : 0.95, 0], up: br, beam: 0.35, glow: 1.2 });
  hero("she", mat(0, 0, 1.5, 0), { l: 0.95, open: blink(t, 0.2) * 0.9, ang: 0.05, look: [r < 1.5 ? 0 : -0.95, 0], up: -br, beam: 0.35, glow: 1.2 });
  const lamp = (x, y, z, v) => { if (v > 0.02) put("spark", mat(x, y, z, Math.PI / 2, 0.7 * (0.6 + v)), { l: v * 1.1, c: [1, 0.66, 0.1] }), put("glow", mat(x + 0.05, y, z, Math.PI / 2, 2.4), { l: v * 0.5, c: [1, 0.5, 0.05] }), put("spark", mat(-x * 0.99, y, z, Math.PI / 2, 0.7 * (0.6 + v)), { l: v * 1.1, c: [1, 0.66, 0.1] }), light(x + 0.8, 0.8, z, [1, 0.6, 0.1], v * 0.9), light(-x - 0.8, 0.8, z, [1, 0.6, 0.1], v * 0.9); };
  lamp(2.22, 0.5, -0.78, L);
  lamp(1.9, 0.46, 0.84, R);
  street(0, { l: 0.5, back: 60, ahead: 70 });
  for (let j = 1; j < 7; j++) for (const z of [-1.9, 1.9]) traffic(kind(hash(j * 3 + z)), j + (z > 0 ? 2 : 0), mat(-j * 5.6 - 0.6, 0, z, 0), { l: 0.5 });
  put("stick", mat(11, 0, -6.2, 0, [2.6, 7.8, 2.6]));
  put("stick", mat(11, 7.6, -6.2, 0, [2.6, 7.6, 2.6], Math.PI / 2));
  signal(10.9, 4.9, 0.9, -Math.PI / 2, yel ? 1 : 0, 1.15);
  clock(10.9, 5.6, -1.6, -Math.PI / 2, left, 1.35);
  light(9, 4.6, 0, yel ? [1, 0.75, 0.2] : [1, 0.12, 0.12], 4.5);
  light(4, 3, 0, yel ? [1, 0.75, 0.2] : [1, 0.12, 0.12], 1.6);
  for (let j = 0; j < 5; j++) festoon(-24 + j * 13, -24 + j * 13, 6.6, -6.4, 6.4, 12, { s: 1.7, ry: Math.PI / 2, on: (q) => 0.7 + 0.5 * ((q + j) % 2 ? L : R) });
  if (i === 0) look([mix(11.5, 10, p), 1.5, 0], [0, 1.75, 0], 32, { port: 0.8 });
  else if (i === 1) look([mix(-7.2, -6.4, p), 2.4, 0], [6, 3.4, 0], 42, { port: 0.7 });
  else if (i === 2) look([4.7, 0.95, mix(-0.9, 0.7, ease(p))], [1.4, 1.02, mix(-0.75, 0.75, ease(p))], 40, { port: 0.55 });
  else look([mix(9.4, 7.4, p), 1.25, 0], [0, 1.5, 0], 34, { port: 0.8 });
  sing(t, { l: 0.95, y: i === 1 ? 0.95 : 0.9 });
};

const dist = (t) => { const a = secOf(B.GAS), T8 = secOf(B.FINAL) - a, u = clamp((t - a) / T8), v1 = 30; return v1 * T8 * (u * u * 0.5 + 0.0) + Math.max(0, t - a - T8) * v1; };
const pair = (t, x, o = {}) => {
  const k = beatHop(t), g = o.gap || 1.45, w = o.weave ? Math.sin(BAR * Math.PI / 2) * o.weave : 0, l = o.l || 0;
  hero("he", mat(x + (o.off || 0) + (o.dx || 0) * Math.sin(BAR * Math.PI), 0, -g + w, -w * 0.05), { l, spin: x * 2.7, up: hop(BAR, 0.1), sq: k, open: o.open || 0.95, look: o.look ? [o.look, 0.05] : [0, 0], beam: l * 0.7, pitch: o.pitch });
  hero("she", mat(x - (o.off || 0) - (o.dx || 0) * Math.sin(BAR * Math.PI), 0, g + w, -w * 0.05), { l, spin: x * 2.7, up: hop(BAR + 0.125, 0.1), sq: k, open: o.open || 0.95, look: o.look ? [-o.look, 0.05] : [0, 0], beam: l * 0.7, pitch: o.pitch });
};
S[B.GAS] = (t, b, r) => {
  const q = r / 8, n = Math.min(7, Math.floor(r)), f = r - n, x = dist(t), l = 1 - ease((q - 0.45) / 0.45), y = yell(t, "Tancap gas");
  const C3 = (a, c, d) => (q < 0.5 ? lerpC(a, c, q * 2) : lerpC(c, d, q * 2 - 1)), K = (a, c) => a.map((v, i) => mix(v, c[i], inn(q) * 0.4 + q * 0.6));
  env({ top: C3("#0a0828", "#5a1a8a", "#19b4ec"), mid: C3("#221250", "#ff4a8a", "#8fe3f4"), bot: C3("#7a1450", "#ffb04a", "#fdf6dc"), key: K([0.3, 0.29, 0.5], [1.04, 1.02, 0.97]), shade: K([0.16, 0.14, 0.34], [0.7, 0.64, 0.84]), wet: 0.6 * (1 - q), bloom: 0.5 * (1 - q), star: 0.9 * (1 - q * 1.6), sh: [0.2, 0.08, 0.36, 0.36 * q], roadC: lerpC("#322c58", "#5a5172", q), sideC: lerpC("#2a2450", "#bfe83a", ease(q * 1.3 - 0.3)), w: 9, disc: [1, 0.1, 0], sunR: 0.2 * ease(q * 2 - 0.6), sunC: "#ff6a00", ray: 0.8 * ease(q * 2 - 1), rayC: "#ffe84a", rayN: 18, rayA: b * 0.6, fogR: [60, 260] });
  street(x, { l: l * 0.6, back: 40, ahead: 150, flags: 1 });
  pair(t, x, { l, look: r < 7 ? 0.5 : 0, pitch: 0.05 * (1 - f) * (r > 0.2 ? 1 : 0.4) });
  for (let i = 0; i < 8; i++) {
    const at = secOf(B.GAS + i), px = dist(at) + 9 + i * 1.2;
    if (Math.abs(px - x) < 160) put("g" + (i + 1), mat(px, 0.03, 0, -Math.PI / 2, [4.2, 1, 6]), { l: l * 0.6 });
  }
  const d = t - secOf(B.GAS + n), kk = Math.exp(-d / 0.16);
  if (!y) banner("n" + (n + 1), 0, 0.3, 0.27, d, { l: l * 0.9, f: kk * 0.25, rz: (n % 2 ? 1 : -1) * 0.06 });
  const sh = q * q * 0.06;
  const e = Math.sin(t * 63) * sh, u = Math.sin(t * 81) * sh;
  if (y) {
    const s = y[2].t.filter((a) => t >= a).length;
    if (s === 1) look([x + 6.2, 0.9 + e, -2.4], [x, 0.95, -1.5], 36, { port: 0.4 });
    else if (s === 2) look([x + 6.2, 0.9 + e, 2.4], [x, 0.9, 1.5], 36, { port: 0.4 });
    else look([x - 9, 1.6 + e, 0], [x + 30, 3 + u, 0], 58, { port: 0.5 });
  } else if (n % 2 === 0) look([x - 9.5 - q * 2, 3.6 + e - q, u], [x + 14, 1.2, 0], 40 + q * 16, { port: 0.6 });
  else look([x + 10.5 - q * 2, 1.4 + e, 4.4 * (n % 4 === 1 ? 1 : -1) + u], [x, 1.7, 0], 36 + q * 10, { port: 0.6 });
};

const HUES = [[1, 0.2, 0.55], [1, 0.9, 0.25], [0.2, 0.7, 1], [0.75, 1, 0.2], [1, 0.5, 0.1]];
const burst = (x, y, z, a, h, s = 1, ry = 0) => {
  if (a < 0 || a > 1.3) return;
  const R = 8.6 * s * out(a / 0.6), fade = clamp(1 - a / 1.2) ** 1.5, c = HUES[h % 5], c2 = [1, 0.97, 0.85], n = 20;
  for (let i = 0; i < n; i++) {
    const an = (i / n) * TAU, q = i & 1 ? 1 : 0.62, u = Math.cos(an) * R * q;
    put("spark", mat(x + Math.cos(ry) * u, y + Math.sin(an) * R * q - a * a * 1.6 * s, z - Math.sin(ry) * u, ry, s * (0.7 + 1.5 * fade)), { l: fade * 1.7, c: i & 1 ? c : c2 });
  }
  put("glow", mat(x, y, z, ry, 20 * s * (0.4 + out(a / 0.3))), { l: fade * 0.5, c });
};
S[B.FINAL] = (t, b, r) => {
  const x = dist(t), k = beatHop(t);
  if (r < 8) {
    const ln = Math.floor(r / 2), p = (r % 2) / 2;
    env({ ...DAY, ray: 0.9, rayC: "#ffe84a", rayN: 18, rayA: Math.floor(b * 4) * 0.055, disc: ln === 1 ? [0.1, 0.18, -1] : [ln === 2 ? 1 : -1, 0.14, 0], sunR: 0.22, sunC: "#ff5a00", sideC: "#c3ea36", sun: ln === 2 ? [-0.4, 0.75, 0.5] : [0.5, 0.75, 0.5] });
    street(x, { flags: 1, kick: k * 2.4, back: 90, ahead: 120, low: ln === 1 });
    pair(t, x, { look: 0.8, weave: ln === 2 ? 0 : 0.35, dx: 0.7, off: ln === 1 ? (aspect() < 1 ? 2.0 : 2.5) : 0 });
    const c = [], m = Math.floor(x / 1.5);
    for (let i = m - 22; i < m + 26; i++) c.push([i * 1.5, (i & 1 ? 1 : -1) * (5.7 + hash(i) * 0.9), ln === 1 ? 0 : Math.PI / 2 * (ln === 2 ? -1 : 1)]);
    crowd(ln === 1 ? c.filter((q) => q[1] < 0) : c, t, { j: 1.4, seed: 0 });
    const o0 = Math.floor(x / 26);
    for (let i = o0 - 2; i < o0 + 5; i++) ondel(i & 1, i * 26 + 9, -7.4, ln === 1 ? 0 : ln === 2 ? -1.2 : 1.2, t, 1.7, 0), ln !== 1 && ondel((i + 1) & 1, i * 26 + 22, 7.4, ln === 2 ? -1.9 : 1.9, t, 1.7, 0);
    if (ln === 0) look([x + 11.5 - p, 1.5, 0.6], [x - 1, 2.6, 0], 38, { port: 0.7 });
    else if (ln === 1) look([x + 1, 2.2, 12.5], [x + 0.8, 3.1, 0], 38, { port: 0.88 });
    else if (ln === 2) look([x - 10 + p, 3.4, 1.6], [x + 14, 3.2, 0], 44, { port: 0.6 });
    else look([x + mix(9.6, 7.6, p), 1.1, 0], [x, 2.05, 0], 40, { port: 0.7 });
    sing(t, { who: "she", y: 0.94, h: 0.215 });
    sing(t, { who: "he", y: aspect() < 1 ? 0.62 : 0.69, h: 0.215 });
    return;
  }
  const q = r - 8;
  env({ ...NIGHT, top: "#0a0a3a", mid: "#2a1a80", bot: "#ff3a8a", fog: "#5a1f86", star: 0.8, wet: 0.6, bloom: 0.5, road: 4, sideC: "#2a2258", lineC: "#5b4d92", fogR: [90, 330] });
  put("monas", mat(0, 0, 0, 0.5, [1, 1, 1]), { l: 1.05 });
  put("glow", mat(0, 34.6, 0.6, 0, 9), { l: 0.7 + 0.3 * k, c: [1, 0.7, 0.2] });
  light(0, 4, 8, [1, 0.9, 0.7], 3), light(8, 4, 0, [1, 0.9, 0.7], 3), light(-8, 4, 0, [1, 0.9, 0.7], 3);
  const an = q * 0.42, R = 17, ring = (a, r2) => mat(Math.cos(a) * r2, 0, Math.sin(a) * r2, -a - Math.PI / 2);
  hero("he", ring(an, R - 1.5), { l: 1, spin: an * 40, up: hop(BAR, 0.12), sq: k, open: 0.95, look: [-0.7, 0.1], beam: 0.7 });
  hero("she", ring(an, R + 1.5), { l: 1, spin: an * 40, up: hop(BAR + 0.12, 0.12), sq: k, open: 0.95, look: [0.7, 0.1], beam: 0.7 });
  for (let i = 1; i < 26; i++) { const a = an - i * 0.23; if (i > 25) continue; traffic(kind(hash(i * 7)), i, ring(a - 0.1, R + (i & 1 ? 1.8 : -1.8)), { l: 0.6 + 0.4 * k, spin: an * 40, up: hop(BAR + i * 0.06, 0.12) }); }
  for (let i = 0; i < 22; i++) { const a = (i / 22) * TAU, h = hash(i * 5); put((h > 0.35 ? "tower" : "ruko") + (Math.floor(h * 433) % 6), mat(Math.cos(a) * 64, 0, Math.sin(a) * 64, -a + Math.PI / 2, [1.5, 0.9 + h * 1.1, 1.5]), { l: 0.45 + 0.25 * ((i & 1) ? k : 1 - k) }); }
  const ca = an * 0.5 + 0.5 + Math.floor(q / 2) * 1.4, cr = [40, 30, 46, 34][Math.floor(q / 2)] - (q % 2) * 2, cy = [4.2, 3, 17, 3][Math.floor(q / 2)];
  const sky2 = (n, z, sd, hu, sc, y) => burst(-Math.cos(ca) * z + Math.sin(ca) * sd, y, -Math.sin(ca) * z - Math.cos(ca) * sd, t - n.t, hu, sc, Math.PI / 2 - ca);
  between("lead", t - 1.3, t).forEach((n) => { const h = hash(n[0]), sd = 9 + h * 17, y = 15 + (n[2] - 70) * 1.15; sky2(n, 10, sd, 2, 1.15, y); sky2(n, 10, -sd, 0, 1.15, y); });
  between("Clap", t - 1.1, t).forEach((n) => sky2(n, 16, (hash(n[0] * 1.7) - 0.5) * 70, 1 + (n[0] % 3), 0.62, 9 + hash(n[0]) * 9));
  crowd(Array.from({ length: 40 }, (_, i) => { const a = (i / 40) * TAU + 0.05; return [Math.cos(a) * 11.6, Math.sin(a) * 11.6, Math.PI / 2 - ca]; }), t, { l: 0.45, j: 1.4 });
  counts(t, (n, d, g) => { if (d >= 0 && d < g * 1.95) banner("n" + n, n % 2 ? 0.7 : -0.7, -0.06, 0.2, d, { rz: n % 2 ? -0.08 : 0.08, f: Math.exp(-d / 0.1) * 0.2 }); });
  look([Math.cos(ca) * cr, cy, Math.sin(ca) * cr], [0, [13, 12, 10, 14][Math.floor(q / 2)], 0], [54, 62, 46, 62][Math.floor(q / 2)], { port: 0.5 });
};

S[B.LIFT] = (t, b, r) => {
  const k = beatHop(t), up = r < 8 ? ease(r / 5) * 40 + r * 1.4 : 52, a0 = secOf(B.LIFT), s = t - a0;
  env({ ...NIGHT, top: "#0a0838", mid: "#3a1a8e", bot: "#ff5a6a", fog: "#7a2a92", star: 1, wet: 0, bloom: 0.55, road: r < 8 ? 1 : 0, sideC: "#3a2a72", fogR: [120, 460], disc: [0, 0.05, -1], sunR: 0, key: [0.42, 0.38, 0.62] });
  for (let i = -6; i <= 6; i++) for (let j = 0; j < 7; j++) {
    const h = hash(i * 13 + j * 7.7), bx = i * 13 + (j % 2) * 5, bz = 18 - j * 14;
    if (r < 8 ? bx * bx + bz * bz < 900 : bz > 0 && Math.abs(bx) < 34) continue;
    put((h > 0.45 ? "tower" : "ruko") + (Math.floor(h * 733) % 6), mat(i * 13 + (j % 2) * 5, 0, 18 - j * 14, 0, [1.3, 0.9 + h * 0.8, 1.3]), { l: 0.6 + 0.3 * ((i + j) & 1 ? k : 1 - k) });
  }
  const spot = (M, i, l) => (i & 1 ? hero("he", M, { l, open: 0.9, glow: 0 }) : hero("she", M, { l, open: 0.9, glow: 0 }));
  if (r < 8) {
    const ln = Math.floor(r / 2), p = (r % 2) / 2;
    for (let i = 0; i < 120; i++) {
      const h = hash(i * 1.31), h2 = hash(i * 2.77), h3 = hash(i * 4.1), rise = Math.max(0, r * (0.7 + h * 0.6) - h2 * 2.6), y = rise * 8.5 + Math.sin(s * 1.6 + i) * 0.7, x = (h2 - 0.5) * 120, z = 12 - h3 * 90;
      if (Math.abs(x) < 7 && Math.abs(z) < 7) continue;
      traffic(kind(h), i, mat(x, y, z, h * 6 + s * 0.3 * (h2 - 0.5), 1.25, Math.sin(s + i) * 0.12, Math.cos(s * 0.8 + i) * 0.12), { l: rise > 0 ? 0.95 + 0.25 * k : 0.4 });
    }
    const Y = up, sw = Math.sin(s * 1.5) * 0.08;
    hero("he", mat(0, Y + Math.sin(s * 2) * 0.3, -1.6, -0.35 + sw, 1, sw, 0.1), { l: 1.05, up: k * 0.1, open: 0.95, look: [0.8, 0.1], spin: 0, beam: 0.6 });
    hero("she", mat(0, Y + Math.sin(s * 2 + 1.5) * 0.3, 1.6, -0.35 - sw, 1, -sw, 0.1), { l: 1.05, up: k * 0.1, open: 0.95, look: [-0.8, 0.1], spin: 0, beam: 0.6 });
    if (ln === 0) look([10.5, Y + 0.4 - p * 1.4, 4.5], [0, Y + 1.6, 0], 40, { port: 0.6 });
    else if (ln === 1) look([9 - p * 3, Y - 0.6, 11], [0, Y + 1.9, 0], 40, { port: 0.55 });
    else if (ln === 2) look([15, Y + 9, 15], [0, Y - 1, -4], 46, { port: 0.5 });
    else look([8.6 - p, Y + 0.8, 1.6], [0, Y + 1.7, 0], 40, { port: 0.6 });
  } else {
    const q = r - 8, Y = 46, N = 88, form = ease(q / 1.6), ln = Math.floor(q / 2), p = (q % 2) / 2;
    for (let i = 0; i < N; i++) {
      const u = (i / N) * TAU + q * 0.38, R = 19.5, lx = Math.sin(u * 2) * R * 0.52, ly = Math.cos(u) * R * 0.95, off = (i & 1 ? 1 : -1) * 0.95;
      const h = hash(i * 1.31), h2 = hash(i * 2.77), h3 = hash(i * 4.1), dx = Math.cos(u * 2) * 2 * 0.52, dy = -Math.sin(u) * 0.95, rz = Math.atan2(dy, dx);
      const n = V(-Math.sin(rz), Math.cos(rz), 0).multiplyScalar(off), beat = Math.exp(-(((i / N) * 8 + 8 - ((BAR * 4) % 8)) % 8) * 1.4);
      const x = mix((h2 - 0.5) * 120, lx + n.x, form), y = mix(Y + (h - 0.5) * 40, Y + ly + n.y, form), z = mix(12 - h3 * 90, -10 + Math.cos(u) * Math.sin(u) * 4, form);
      const M = mat(x, y, z, 0, 0.82, -0.55 * form, rz * form);
      traffic(i & 1 ? "van" : "sedan", i % 6, M, { l: 0.8 + beat * 0.7 });
    }
    const cz = [47, 43, 50, 40][ln];
    const ex = Math.sin(q * 0.35 - 1.2) * 16, ez = cz - p * 3, nn = Math.hypot(ex, ez - 13), fx = -ex / nn, fz = (13 - ez) / nn, face = Math.atan2(fz, -fx), gp = 3.5;
    hero("he", mat(-fz * gp, Y - 2, 13 + fx * gp, face - 0.3, 2.4, 0, 0.08 * Math.sin(s * 3)), { l: 1.1, open: 0.95, look: [0.8, 0.1], beam: 0.4, up: k * 0.15 });
    hero("she", mat(fz * gp, Y - 2, 13 - fx * gp, face + 0.3, 2.4, 0, 0.08 * Math.sin(s * 3 + 1)), { l: 1.1, open: 0.95, look: [-0.8, 0.1], beam: 0.4, up: k * 0.15 });
    look([Math.sin(q * 0.35 - 1.2) * 16, Y + [-6, 5, -12, 0][ln] + p * 2, cz - p * 3], [0, Y + [2.5, 2, 1.5, 2.5][ln], -4], 52, { port: 0.55, roll: ln === 2 ? 0.05 : 0 });
  }
  sing(t, { l: 1, y: 0.94, h: 0.23 });
};

S[B.OUTRO] = (t, b, r) => {
  const k = beatHop(t);
  if (r < 8) {
    const v = 26, x = (t - secOf(B.OUTRO)) * v, q = r / 8, sh = r < 4 ? Math.floor(r) : 4, fork = ease((r - 5.4) / 2.6);
    env({ top: "#2aa6e8", mid: "#ffb7c9", bot: "#ffe9a8", ray: 0.7, rayC: "#fff0a0", rayN: 18, rayA: Math.floor(b * 4) * 0.05, disc: [1, 0.09, 0], sunR: 0.21, sunC: "#ff5a3a", sideC: "#9adf5a", roadC: "#62567c", key: [1.06, 0.98, 0.9], shade: [0.72, 0.6, 0.84], sun: [0.55, 0.5, 0.5], sh: [0.25, 0.08, 0.36, 0.36], fogR: [70, 260] });
    street(x, { flags: 1, kick: k * 1.4, back: 60, ahead: 150, low: r >= 4 && r < 6, clear: r < 4 ? 2 : 0 });
    const of = r >= 4 && r < 6 ? (aspect() < 1 ? 2.0 : 2.5) : 0;
    hero("he", mat(x + of + fork * 14, 0, -1.5, 0), { spin: x * 2.7, up: hop(BAR, 0.1), sq: k, open: 0.95, look: [0.6, 0] });
    hero("she", mat(x - of - fork * 3, 0, 1.5, 0), { spin: x * 2.7, up: hop(BAR + 0.12, 0.1), sq: k, open: r > 6 ? mix(0.9, 0.4, (r - 6) / 2) : 0.95, look: [-0.6, 0] });
    counts(t, (n, d, g, c) => { if (d > 0 && d < g * 1.95) banner("n" + n, c === "Men" ? -0.55 : 0.55, 0.2, 0.34, d, { rz: c === "Men" ? 0.08 : -0.08, f: Math.exp(-d / 0.1) * 0.2 }); });
    if (r < 4) { const n = Math.floor(r); n % 2 === 0 ? look([x + 8.6, 1.2, -4.4], [x, 1.7, -0.8], 40, { port: 0.55 }) : look([x + 8.6, 1.2, 4.4], [x, 1.7, 0.8], 40, { port: 0.55 }); }
    else if (r < 6) look([x + 0.6, 2.2, 13], [x + 0.6, 2.9, 0], 38, { port: 0.88 });
    else look([x - 13 - (r - 6) * 2, 3 + (r - 6) * 2, 0.8], [x + 24, 2.6, 0], 40, { port: 0.55 });
    return;
  }
  const c = TUBES().slice(4), on = c.map((a) => (t < a ? 1 : t < a + 0.06 ? 0.3 : t < a + 0.1 ? 0.8 : 0)), g = level("announcer", t), tk = secOf(B.BARS - 2), n0 = 231.49;
  env({ ...NIGHT, wet: 0.45, bloom: 0.35, star: 0.7, sz: -6.4, w: 9 });
  const flip = inn((t - n0 - 0.55) / 0.35), all = on[3];
  tent(t, { on: [0, 1, 2, 3].map((i) => on[i]), top: 1.0 * on[1], art: [[["s_speaker", 1, 0, 1 + g * 0.05]], [["s_23", 1], ["s_22", flip < 1 ? 1 : 0, flip * -1.2, 1]], [["rooster", (t - n0 - 1.0) / 0.4, 0.3, 0.37]], [["catfish", 1, 0.42, 0.34]]] });
  nightStreet(1);
  const h0 = HORNS(t, 0), h1 = HORNS(t, 1), F = secOf(B.BARS);
  const go = Math.max(0, t - F - 0.2);
  hero("he", mat(-3.9, 0, 6.6, -0.5), { l: 0.9, open: mix(0.2, 1, ease((t - n0 - 1.1) / 0.3)), look: [0.35, 0], sq: h0 < 0.12 ? 1 : 0, up: h0 < 0.12 ? 0.12 : 0, beam: 0.6 * ease((t - n0 - 1.1) / 0.3) });
  hero("she", mat(4.5, 0, 6.6, Math.PI + 0.5), { l: 0.9 - 0.3 * ease((t - F - 2) / 2), open: t < n0 ? 0.8 : mix(0.8, h1 < 0.4 ? 0.8 : 0.35, ease((t - n0 - 1.6) / 0.6)) * (t > F + 1.5 ? 1 - ease((t - F - 1.6) / 0.8) * 0.85 : 1), look: [-0.35, 0], sq: h1 < 0.12 ? 1 : 0, up: h1 < 0.12 ? 0.12 : 0, beam: 0.4 * on[2] });
  if (h0 < 0.2) put("tin0", mat(-3.4, 2.5, 7.2, 0, back(h0 / 0.05) * 1.0, 0, 0.08), { l: -1 });
  if (h1 < 0.2) put("tin1", mat(4.0, 2.5, 6.8, 0, back(h1 / 0.05) * 1.0, 0, -0.08), { l: -1 });
  const w = r - 8;
  if (w < 2) look([mix(0, 0.2, w / 2), mix(3.5, 2.6, ease(w / 2)), mix(3.6, 12, ease(w / 2))], [0, mix(3.55, 2.2, ease(w / 2)), 0], 34, { port: 0.6 });
  else if (t < n0 + 1.55) look([mix(-0.95, -0.2, ease((t - n0 - 0.9) / 0.5)), 1.72, 4.7], [mix(-0.95, 0.0, ease((t - n0 - 0.9) / 0.5)), 1.75, 0], 34, { port: 0.7 });
  else if (w < 4) look([0.4, 1.3, 19.4], [0.4, 1.9, 4], 34, { port: 0.8 });
  else look([0.4, 1.5 + 0.06 * go, 19.8 + go * 0.7], [0.4, 2.0, 2], 34, { port: 0.8 });
};

export const poster = (t) => {
  BAR = (t * 180) / 240;
  late.length = 0;
  env({ ...NIGHT, wet: 0.45, bloom: 0.35, star: 0.7, sz: -6.4, w: 9 });
  tent(t, { on: [1, 1, 1, 1], top: 1, art: [[["s_speaker", 1]], [["s_22", 1]], [["rooster", 1, 0.3, 0.37]], [["catfish", 1, 0.42, 0.34]]] });
  nightStreet(1);
  hero("he", mat(-3.9, 0, 6.6, -0.5), { l: 0.9, open: blink(t, 0), look: [0.35, 0], beam: 0.5, up: Math.sin(t * 9) * 0.008 });
  hero("she", mat(4.5, 0, 6.6, Math.PI + 0.5), { l: 0.9, open: blink(t, 0.4), look: [-0.35, 0], beam: 0.5, up: Math.sin(t * 9 + 1) * 0.008 });
  look([0.4 + Math.sin(t * 0.3) * 0.5, 1.5, 19.8], [0.4, 1.7, 2], 34, { port: 0.8 });
  U.uT.value = t;
  U.uBoil.value = Math.floor(t * 9) % 13;
  P.uFlash.value = P.uWipe.value = 0;
  P.uDim.value = 1;
};
export const calm = { on: false };
const ORDER = Object.keys(S).map(Number).sort((a, b) => a - b);
const WIPES = { [B.BEAT]: 1, [B.CHANT]: 1, [B.SPLIT]: 1, [B.LOCK]: 1, [B.CHORUS]: 1, [B.DUTCH]: 1, [B.JAM]: 0, [B.DUET]: 0, [B.FINAL]: 1, [B.LIFT]: 1, [B.OUTRO]: 1 };
export const frame = (t, b) => {
  BAR = b;
  let i = ORDER.length - 1;
  while (i > 0 && b < ORDER[i]) i--;
  const at = ORDER[i], next = ORDER[i + 1];
  U.uT.value = t;
  U.uBoil.value = Math.floor(t * 9) % 13;
  shake = 0;
  P.uFlash.value = 0;
  P.uDim.value = 1 - ease((t - 238.3) / 1.2);
  P.uWipe.value = 0;
  if (next && WIPES[next]) P.uWipe.value = clamp((b - next + 0.25) / 0.25);
  P.uWipeN.value = aspect() > 1 ? 7 : 6;
  P.uFlash.value = 0.55 * Math.exp(-(t - secOf(at)) / 0.06) * (!calm.on && at > 0 && at !== B.DUET && at !== B.CUT ? 1 : 0);
  if (calm.on) U.uBoil.value = 0;
  late.length = 0;
  const views = S[at](t, b, b - at);
  for (const f of late) f();
  return { views, at };
};
