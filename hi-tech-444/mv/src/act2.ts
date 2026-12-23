import { type V, type M, trs, mul, at, clamp, lerp, smooth, out, inn, io, mod, rnd, span, TAU } from "./math.ts";
import { D, idx, age, hit, live, speech, moraOf } from "./data.ts";
import { type Frame, type C3 } from "./gl.ts";
import * as C from "./cast.ts";
import { type Ctx, ground, cam, orbit, cut, kick, march, armUp, jump, land, sign, grow } from "./stage.ts";
import { holes } from "./act1.ts";

const { INK, IVORY, RED, BLUE, YELLOW, PINK, GREEN, GREY, WHITE, BRASS } = C;
const CW = 37, CH = 12, maps = new Map<string, Uint8Array>();
function bitmap(s: string, px: number): Uint8Array {
  const key = `${px}|${s}`, old = maps.get(key);
  if (old) return old;
  const K = 8, cv = document.createElement("canvas"), c = cv.getContext("2d", { willReadFrequently: true })!;
  cv.width = CW * K;
  cv.height = CH * K;
  c.fillStyle = "#000";
  c.fillRect(0, 0, cv.width, cv.height);
  c.fillStyle = "#fff";
  c.font = `${px * K}px dela`;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(s, cv.width / 2, cv.height / 2 + px * K * 0.03);
  const d = c.getImageData(0, 0, cv.width, cv.height).data, o = new Uint8Array(CW * CH);
  for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
    let n = 0;
    for (let v = 0; v < K; v++) for (let u = 0; u < K; u++) n += d[((y * K + v) * cv.width + x * K + u) * 4];
    o[y * CW + x] = n / (K * K) > 118 ? 1 : 0;
  }
  maps.set(key, o);
  return o;
}
type Img = (i: number, j: number, p: number) => number;
const text = (s: string, px = 14, on = 1): Img => (i, j) => bitmap(s, px)[j * CW + i] * on;
const eye: Img = (i, j, p) => {
  const n = idx(D.elise, p), e = n >= 0 ? D.elise[n] : null, gx = e ? clamp((e[2] - 74) * 0.5, -6, 6) : 0;
  const w = land(age(D.tom, p) - 0.0, 1.4), X = i - 18, Y = (j - 5.5) * 1.05, lid = 5.4 * (1 - w);
  const edge = lid * (1 - (X / 17) ** 2);
  if (Math.abs(Y) > edge) return Math.abs(Y) < edge + 1.1 && Math.abs(X) < 18 ? 1 : 0;
  const r = Math.hypot(X - gx, Y);
  return r < 2 ? 0 : r < 4.6 ? 2 : 1;
};
const bits: Img = (i, j, p) => {
  const n = Math.floor(p / 4) + i;
  return rnd(n * 3 + j * 57.3) > 0.52 ? (rnd(n + j * 9.1) > 0.86 ? 2 : 1) : 0;
};
const phone: Img = (i, j, p) => {
  const X = (i - 18) / 1.0 + Math.sin(p * 3.1) * 0.7 * land(mod(p, 16) - 0, 7), Y = 5.5 - j, arc = 3.6 - 0.018 * X * X;
  const cup = Math.hypot((Math.abs(X) - 11.5) * 0.8, Y + 1.8) < 3.2;
  return cup ? 2 : Math.abs(X) < 13 && Math.abs(Y - arc + 0.4) < 1.35 ? 2 : 0;
};
const boxes: Img = (i, j, p) => {
  const d = Math.max(Math.abs(i - 18) * 0.62, Math.abs(j - 5.5) * 1.6), n = idx(D.tom, p) + idx(D.wood, p);
  return mod(Math.floor(d * 0.5 - n * 0.25 + 100), 2) ? 1 : 0;
};
const rings: Img = (i, j, p) => {
  const q = p - 1536, d = Math.hypot(i - 18, (j - 5.5) * 1.1), ph = q * 0.05 + q * q * 0.001;
  const v = mod(d * 0.115 - ph, 1);
  return v < 0.42 ? 1 : v < 0.52 ? 2 : 0;
};
const four: Img = (i, j) => bitmap("444", 14)[j * CW + i] * 2;
const moshi: Img = (i, j, p) => {
  const m = moraOf(p, 1);
  return m ? bitmap("もし"[m[4] % 2] + "もし"[m[4] % 2] + "もし"[m[4] % 2], 12)[j * CW + i] : 0;
};
const REEL: [number, Img, number][] = [[84, text("444"), 0], [86, eye, 1], [88, bits, 2], [90, text("お待ち", 12.4), 0], [92, phone, 1], [94, boxes, 2], [95.72, moshi, 3], [96, rings, 4], [99.3, four, 3]];
function cell(i: number, j: number, p: number): [number, number, number] {
  const d = Math.abs(i - 18) * 0.07 + j * 0.05, q = p - d, b = q / 16;
  let k = 0;
  while (k < REEL.length - 1 && b >= REEL[k + 1][0]) k++;
  const a = q - REEL[k][0] * 16, now = REEL[k][1](i, j, q), was = k ? REEL[k - 1][1](i, j, REEL[k][0] * 16 - 0.01) : 0;
  return [now, was, clamp(a / 2.2)];
}

export function modem(F: Frame, p: number, x: Ctx) {
  const b = p / 16, r = x.raw / 16, k = kick(p);
  const [s, t] = cut(r, [[84, 0], [86, 1], [88, 2], [90, 3], [92, 4], [94, 5], [95.7, 0], [96, 6], [99.375, 7]] as [number, number][]);
  ground(F, GREEN);
  F.ground = GREEN;
  const pal: C3[] = [INK, IVORY, b >= 90 && b < 92 ? YELLOW : RED], fly = (x.raw - 1590) / 10;
  for (let j = 0; j < CH; j++) for (let i = 0; i < CW; i++) {
    const X = (i - 18) * 0.62, y = (CH - 1 - j) * 0.83, z = -(CH - 1 - j) * 0.3, hop = 0.05 * k * ((i + j) & 1);
    const [v, w, f] = cell(i, j, p), a = f < 1 ? Math.PI * (1 - io(f)) : 0, col = f < 0.5 ? pal[w] : pal[v];
    C.bust(F, trs(X, y - 1.0 + hop, z - 0.3), C.SUIT);
    if (s === 7) {
      const u = clamp(fly), n = j * CW + i, h = u * (2.2 + 4.5 * rnd(n, 1)) * 1.3 - 2.0 * u * u;
      F.put(C.mPanel, trs(X + (rnd(n, 2) - 0.5) * 5 * u, y + 0.02 + h, z + 0.2 + 3.6 * u * rnd(n, 3), u * (rnd(n, 4) - 0.5) * 9, u * (rnd(n, 5) - 0.5) * 7, u * 3 * (rnd(n, 6) - 0.5), 0.6, 0.56, 0.045), pal[v]);
    } else F.put(C.mPanel, trs(X, y + 0.02 + hop + 0.12 * Math.sin(Math.PI * f), z + 0.2, a, 0, 0, 0.6, 0.56, 0.045), f < 1 ? col : pal[v], { line: 0.8 });
  }
  F.put(C.mPanel, trs(0, -0.95, 0.35, 0, 0, 0, 23.4, 1.3, 0.3), YELLOW);
  F.reach = 14;
  F.line = 2.6;
  F.sun = [-0.42, 0.8, 0.62];
  F.shadow = true;
  F.portrait = s === 2 || s === 5 || s === 7 ? 0.94 : s === 3 ? 1.32 : 1.14;
  const mid: V = [0, 4.45, -1.8];
  if (s === 0) cam(F, [lerp(-0.6, 0.6, t / 2), 5.6, 18.6 - t * 0.4], mid, 0.62);
  if (s === 1) cam(F, [0, 5.2, 18.0 - t * 0.8], mid, 0.6);
  if (s === 2) cam(F, [-8.4 + t * 1.4, 3.4, 4.6], [-1.5 + t, 4.2, -2], 0.72, 0.05);
  if (s === 3) cam(F, [lerp(5.5, 3.8, t / 2), 7.2, 16.6], mid, 0.62, -0.05);
  if (s === 4) cam(F, [0, 6.4 - t * 0.4, 18.0], mid, 0.6, Math.sin(p * 3.1) * 0.012 * land(mod(p, 16), 7));
  if (s === 5) cam(F, [lerp(-3, 3, t / 1.7), 2.2, 7.6], [lerp(-1.6, 1.6, t / 1.7), 4.5, -2.4], 0.8);
  if (s === 6) cam(F, [0, lerp(6.0, 4.8, t / 3.4), lerp(18.4, 12.0, inn(t / 3.4, 2))], [0, 4.45, -1.9], 0.62, lerp(0, 0.14, inn(t / 3.4, 2)));
  if (s === 7) cam(F, orbit(0.1 + t * 1.1, 2.0, 13.5, [0, 4.4, -1.4]), [0, 5.2, -1.4], 0.72, 0.1);
}

export function sorry(F: Frame, p: number) {
  const b = p / 16, [s, t] = cut(b, [[100, 0], [103.5, 1]] as [number, number][]);
  ground(F, GREY);
  F.sun = [-0.62, 0.62, 0.48];
  const n = idx(D.chip, p), note = n >= 0 ? D.chip[n] : null, na = note ? p - note[0] : 99, who = note ? note[2] % 10 : 0;
  const bow = Math.sin(Math.PI * smooth(span(b, 101.3, 103.1)) ** 0.9) * 0.62, sp = speech(p);
  const mood: C.Mood = { open: 0.1 + 0.08 * (sp ? sp.open : 0), gaze: [s ? 0.3 : 0.42, -0.3], lids: (i) => (i === who && na < 3 ? 0.2 : 0.62 - 0.45 * smooth(bow * 2.4)), label: "444", accent: RED, legs: true, lift: 0 };
  if (s === 0) {
    C.operator(F, trs(-1.25, 0, -0.3, bow, 0.62, 0, 1.75), mood);
    C.person(F, trs(2.35, 0, 1.0, 0, -0.95), { nod: -0.42 + 0.5 * bow, tilt: 0.08 * land(na, 3), blink: rnd(Math.floor(p / 7)) > 0.8 ? 1 : 0 }, { a: RED });
    cam(F, [0.55, 1.6, 9.0 - t * 0.35], [0.1, 1.72, 0], 0.55);
    F.portrait = 0.74;
  } else {
    const N = 11;
    for (let i = 0; i < N; i++) {
      const z = 1.3 - i * 1.15, hop = note && note[2] % N === i ? jump(na, 3, 0.18) : 0, u = smooth((b - 104.2 - i * 0.12) / 0.4) * (1 - smooth((b - 106.5) / 0.3));
      const o: C.Pose = { sq: 0.02, lean: 0.12 * u, nod: 0.3 * u, tilt: 0.1 * Math.sin(p * 0.12 + i), turn: 0 };
      i < 4 ? C.person(F, trs(-1.7 + i * 0.95, hop, z, 0, 0.3), o, { a: RED }) : C.extra(F, trs(-1.7 + i * 0.95, hop, z, 0.05 * u, 0.3), { a: RED }, 0.15);
    }
    cam(F, [-2.6 + t * 0.2, 1.7, 4.9], [0.6, 0.95, -1.2], 0.6);
  }
  F.reach = 7;
}

const yen = (n: number) => {
  const o = Math.floor(n / 1e8), m = Math.floor((n % 1e8) / 1e4), k = Math.floor(n % 1e4);
  return o ? `${o}億${String(m).padStart(4, "0")}万${String(k).padStart(4, "0")}` : m ? `${m}万${String(k).padStart(4, "0")}` : `${k}`;
};
export function piano(F: Frame, p: number, x: Ctx) {
  const b = p / 16;
  if (b >= 116) {
    const [s, t] = cut(b, [[116, 0], [117.2, 1]] as [number, number][]), sp = speech(p), op = sp ? sp.open : 0;
    ground(F, RED);
    const root = trs(0, 0, 0, 0, 0, 0, 2), blink = b > 118.45 ? smooth((b - 118.45) / 0.2) : 0;
    const gz: [number, number] = s ? [0, 0] : [lerp(-0.7, 0, smooth(t / 0.5)), 0];
    const face = mul(C.operator(F, root, { open: 0.03 + 0.03 * op, gaze: x.gaze || gz, lids: (i) => 1 * (1 - blink * (b > 118.45 + i * 0.03 ? 1 : 0)), label: "444", accent: INK, iris: RED }).up, C.FACE);
    const k = 4, a = ((58 + 30 * k) * Math.PI) / 180, c = at(face, C.EYE_R * Math.cos(a), 0.05, -C.EYE_R * Math.sin(a)), n = at(face, 0, 0.5, 0).map((v, i) => v - face[i * 4 + 3]) as V;
    if (s) {
      const m = trs(c[0] + n[0] * 0.09, c[1] + n[1] * 0.09 - 0.05, c[2] + n[2] * 0.09, -0.455, 0, 0, 0.052);
      C.person(F, m, { nod: -0.3 }, { a: RED, suit: IVORY });
      F.portrait = 1;
    }
    const d = s ? lerp(0.95, 0.5, smooth(t / 1.6)) : lerp(3.9, 3.3, t / 1.2), to: V = s ? c : at(mul(root, C.FACE), 0, 0, 0);
    cam(F, [to[0] + n[0] * d, to[1] + n[1] * d, to[2] + n[2] * d], to, 0.6, s ? -0.06 : 0);
    F.reach = 3;
    return;
  }
  const t = b - 107, S = 2.0, z = 0.55 * t + 0.95 * Math.max(0, t - 1.2) ** 1.32 * 0.55, base = Math.floor(z), f = z - base;
  ground(F, PINK, { none: true });
  const last = idx(D.piano, p), M8 = 9;
  for (let l = -4; l <= 4; l++) {
    const e = S ** (l - f), lv = l + base, odd = mod(lv, 2), R = 1.62 * e;
    F.put(C.mDisc, trs(0, -0.12 * e - (l + 4) * 0.0008, 0, 0, 0, 0, R * 1.24, e * 1.1, R * 1.24), odd ? PINK : IVORY, { line: 0.6 });
    const spin = (odd ? 1 : -1) * p * 0.006 + lv * 0.7, mics: V[] = [];
    for (let i = 0; i < M8; i++) {
      const a = (i / M8) * TAU + spin;
      let na = 99;
      for (let q = last, c = 0; q >= 0 && c < 8; q--, c++) if ((D.piano[q][2] + lv * 4) % M8 === i) { na = p - D.piano[q][0]; break; }
      const m = trs(Math.sin(a) * R, jump(na, 4, 0.35) * e, Math.cos(a) * R, 0, a, 0, 0.66 * e), kit = { a: odd ? RED : BLUE };
      if (e > 0.32) mics.push(C.person(F, m, { sq: 0.02 + 0.08 * land(na - 4, 1), nod: -0.12, tilt: 0.2 * land(na, 4), hl: na < 4 ? armUp(p, 1 - na / 4) : undefined }, kit).mic);
      else C.extra(F, m, kit, 0.15, e > 0.15);
    }
    mics.forEach((c, i) => {
      const d = mics[(i + 1) % M8];
      F.cord(c, [d[0], d[1] - 0.25 * e, d[2]], [0, -0.55 * e, 0], INK, { r: 0.045 * e, w: 0.015 * e, turns: 20, fine: false });
    });
  }
  const n = b < 108 ? 444 : Math.round(444 * 1001001 ** smooth(span(b, 108.6, 113.3)));
  if (b > 107.6) {
    const str = `${yen(Math.min(n, 444444444))}人`, w = F.measure(str), sz = Math.min(F.H * 0.16, (F.W * 0.92) / w) * grow((b - 107.6) * 16, 3);
    if (b < 113.45) F.label(str, 0, F.H * 0.335, sz, IVORY, { k: INK, stroke: 22 });
  }
  if (b > 113.45) {
    const cs = [..."お待ちくださいませ"], on = D.morae.filter((m) => m[0] >= 113.4 * 16 && m[0] <= p && m[3] === "omase").slice(0, 9).length;
    const rows = x.tall ? [cs.slice(0, 3), cs.slice(3, 7), cs.slice(7)] : [cs], sz = x.tall ? F.W * 0.22 : F.W * 0.102;
    let q = 0;
    rows.forEach((r, j) => r.forEach((ch, i) => {
      if (q++ < on) F.label(ch, (i - (r.length - 1) / 2) * sz * 1.02, F.H * 0.32 - j * sz * 1.1, sz, IVORY, { k: INK, stroke: 22, rot: Math.sin(q * 2.1) * 0.08 });
    }));
  }
  cam(F, [0, 5.4, 4.5], [0, 0.2, 0.15], 0.74, t * 0.05);
  F.far = 6;
  F.reach = 9;
  F.sun = [-0.5, 0.75, 0.45];
  F.portrait = 0.62;
}

export function build(F: Frame, p: number, x: Ctx) {
  const b = p / 16;
  if (b >= 124.95) {
    F.back.a = INK;
    F.ground = INK;
    if (b >= 127.75) {
      const n = Math.floor((p - 127.8125 * 16) / 1 + 1.001);
      F.ground = IVORY;
      for (let i = 0; i < Math.min(3, Math.max(0, n)); i++) F.put(C.mFour, trs((i - 1) * 2.15, -1.2, 0, 0, 0, 0, 2.5 * (1 + 0.1 * land(p - 2045 - i, 1)), 2.5, 1), [RED, IVORY, RED][i], { k: 2, c2: IVORY });
      cam(F, [0, 0, 9 - (p - 2044) * 0.25], [0, 0, 0], 0.5);
      F.portrait = 1.05;
      return;
    }
    const sp = speech(p), u = smooth((b - 125.0) / 0.3), pt = smooth((b - 126.35) / 0.2), cl = smooth((b - 127.35) / 0.35);
    F.put(C.mDisc, trs(0, 1.0, -0.7, Math.PI / 2, 0, 0, 1.32 * u * (1 - cl), 0.5, 1.32 * u * (1 - cl)), RED, { line: 0, mode: 5 });
    if (u > 0.3 && cl < 0.98) C.person(F, trs(0, 0, 0), { turn: 0.5 * (1 - pt), nod: 0.2 * (1 - pt), hl: [lerp(0.27, 0.06, pt), lerp(-0.03, 0.46, pt), lerp(0.05, 0.52, pt)], mouth: sp ? sp.open : 0, wide: 0 }, { a: RED });
    F.ink = INK;
    F.sun = [-0.25, 0.95, 0.35];
    cam(F, [0, 1.15, lerp(6.4, 3.6, io(span(b, 125.4, 127.4)))], [0, lerp(1.0, 1.28, span(b, 125.4, 127.4)), 0], 0.52);
    F.reach = 3;
    return;
  }
  const t = b - 119, u = t / 6, bi = idx(D.bells.map((v) => [v] as [number]), p), ba = bi >= 0 ? p - D.bells[bi] : 99, ring = ba < 7 ? 1 : 0, k = kick(p), rl = hit(D.roll, p, 0.8);
  ground(F, YELLOW);
  const sh = ring * Math.sin(p * 13) * (1 - ba / 9);
  C.operator(F, trs(sh * 0.05, 0, 0, 0, sh * 0.05, sh * 0.05, 2 + 0.3 * u), { open: 0.03 + 0.1 * rl + 0.24 * inn(u, 3), spin: inn(u, 2) * p * 0.12 * (b < 121 ? 0 : 1), gaze: x.gaze || [Math.sin(p * 0.35) * 0.6, 0.1], lids: b < 120.9 ? 0.04 : 1, label: "444", lift: ring * (0.35 + 0.18 * Math.abs(Math.sin(p * 6))), rattle: ring * Math.sin(p * 14) * 2.2 });
  for (let c = 0; c < 5; c++) {
    const m = 13 + c * 6;
    for (let i = 0; i < m; i++) {
      const a = (i / m) * TAU + c * 0.3 + (c & 1 ? 1 : -1) * (0.015 * p + 0.0006 * (p - 1904) ** 2 * 0.1), R = (lerp(13, 2.9, out(span(t, 0, 4.6), 1.6)) + c * 1.05) * (1 + 0.05 * k), y = jump(mod(p + i * 0.7, 4), 4, 0.24);
      C.extra(F, trs(Math.sin(a) * R, y, Math.cos(a) * R, 0, a + Math.PI), { a: RED }, 0.4 + 2.1 * ((i + (p >> 2)) & 1), c < 3);
    }
  }
  D.bells.forEach((bb, i) => {
    const a = p - bb, n = i < 2 ? 5 : 3;
    if (a < 0 || a > 7.5) return;
    for (let j = 0; j < n; j++) {
      const q = a - j * 0.7;
      if (q > 0) sign(F, j ? "リ" : "ジ", trs((j - (n - 1) / 2) * 1.2 + sh * 0.1, 4.95 + 0.25 * Math.sin(j * 1.7 + i) + 0.08 * Math.sin(p * 11 + j), 0.6, 0, 0, Math.sin(j * 2.3 + i) * 0.16, 1.35 * grow(q, 1.2)), WHITE, { depth: 0.13 });
    }
  });
  const o = 0.4 + p * 0.012 + inn(u, 3) * 1.6;
  cam(F, orbit(Math.sin(o) * 0.5, lerp(4.4, 2.6, u), lerp(11.8, 8.4, inn(u, 2)), [0, 1.9, 0]), [0, lerp(2.5, 2.75, u), 0], 0.68, 0.06 * Math.sin(p * 0.3) * u);
  F.reach = 10;
  F.portrait = 0.72;
}

const RINGS: [C3, C3, C3][] = [[RED, IVORY, YELLOW], [YELLOW, INK, RED], [BLUE, IVORY, YELLOW]];
export function tunnel(F: Frame, p: number, x: Ctx) {
  const r = x.raw / 16, k = kick(p);
  if (r < 129.1) {
    const u = inn(span(r, 128, 129.1), 1.6);
    ground(F, RED);
    F.shade = [0.55, 0.45, 0.5];
    C.operator(F, trs(0, 0, 0, 0, 0, 0, 2.4), { open: lerp(0.35, 1.05, out(span(r, 128, 128.35))), gaze: [0, 0.3], label: "444", tongue: 0.12, lift: 0.2 });
    for (let i = 0; i < 20; i++) {
      const a = ((i - 9.5) / 9.5) * 1.5;
      if (Math.abs(a) > 0.42) C.person(F, trs(Math.sin(a) * 4.8, jump(mod(p, 4), 4, 0.3), Math.cos(a) * 3.0, 0, a + Math.PI), { ...march(p, 0.2, i), hl: armUp(p, 1), mouth: 1, wide: 0.5 }, { a: YELLOW });
    }
    cam(F, [0, lerp(1.7, 1.5, u), lerp(9.4, 1.2, u)], [0, lerp(2.1, 1.35, u), -3], 0.66);
    F.reach = 7;
    return;
  }
  const [s] = cut(r, [[129.1, 0], [131.75, 1], [134, 2]] as [number, number][]), [A, B, E] = RINGS[s], run = p * 0.3, N = 14, R = 3.5;
  F.back.a = A;
  F.ground = A;
  const zc = Math.floor(run);
  for (let q = -1; q < 17; q++) {
    const n = q + zc, z = -(q - (run - zc)) * 1.6, tw = z * 0.09 * (s === 1 ? -1 : 1) + p * 0.012, off = R * (1 + 0.04 * k), wx = Math.sin(z * 0.16 + p * 0.05) * (z * 0.09) * 1.0, wy = Math.cos(z * 0.13 + p * 0.04) * (z * 0.05);
    for (let i = 0; i < N; i++) {
      const a = (i / N) * TAU + tw, w = (2 * Math.PI * R) / N, m = mul(trs(wx, wy, z, 0, 0, a), trs(0, -off, 0));
      F.put(C.mPanel, mul(m, trs(0, -0.12, 0, 0, 0, 0, w * 1.03, 0.24, 1.6)), (n + i) & 1 ? A : B, { line: 0.7 });
      if (mod(n * 3 + i * 5, 7) < 2) {
        const h = mul(m, trs(0, jump(mod(p + n, 4), 4, 0.25), 0, 0, mod(i + n, 2) ? 0.5 : -0.5, 0, 0.95));
        q < 5 ? C.person(F, h, { ...march(p, 0.2, i + n), hl: armUp(p, 1) }, { a: E, suit: B === INK ? IVORY : C.SUIT, skin: B === INK ? YELLOW : IVORY }) : C.extra(F, h, { a: E, suit: B === INK ? IVORY : C.SUIT, skin: B === INK ? YELLOW : IVORY }, 2.3);
      }
    }
    if (q === 16 || (s === 2 && q === 15)) {
      const near = s === 2 ? inn(span(r, 134, 136), 2) : 0, zz = lerp(-24, -5.0, near);
      if (q === 16) C.dial(F, mul(trs(wx * (1 - near), wy * (1 - near), zz, Math.PI / 2, 0, 0, 6.4 * (1 - 0.18 * near)), trs(0, 0, 0)), { gaze: x.gaze || [Math.sin(p * 0.4) * 0.5, 0], label: "444", accent: RED, spin: 0, lids: hit(D.snare, p, 1.4) > 0.72 ? 0.1 : 1 });
    }
  }
  F.sun = [-0.3, 0.6, 0.74];
  F.shadow = false;
  F.shade = [0.62, 0.58, 0.64];
  cam(F, [Math.sin(p * 0.05) * 0.5, 0.2 + Math.cos(p * 0.04) * 0.4, 1.4], [0, 0, -6], 0.95, Math.sin(p * 0.026) * 0.5);
  F.far = 7;
  F.portrait = 0.5;
}

export function stage(F: Frame, p: number, x: Ctx, look: { g: C3; dot: C3; step: C3; riser: C3; tie: C3; dial: boolean; body: C3; base: number }) {
  const r = x.raw / 16, k = kick(p), n0 = Math.floor(p / 4), q = r - look.base;
  ground(F, look.g);
  F.back.mode = 5;
  F.back.b = look.dot;
  F.back.p = [5.2, 0.24, p * 0.32, 0.07];
  F.back.at = [0, 0.1];
  const [s, t] = cut(q, [[-1, 0], [1.3, 1], [2.5, 2], [3.6, 0], [5.3, 3], [6.5, 4]] as [number, number][]);
  const m = moraOf(p, 3), sing = !!m && m[3] === "omase", mo = sing && m ? (s === 1 ? 0.72 : 0.62) + (s === 1 ? 0.12 : 0.3) * Math.sin(Math.PI * clamp((p - m[0]) / Math.max(m[1], 1.6) + 0.12)) : 0;
  const G = live(D.goblin, p), talk = sing ? mo : G ? 0.2 + 0.2 * Math.abs(Math.sin((p - G[0]) * 0.36)) : 0.1 + 0.08 * k;
  const wave = (i: number, j: number) => {
    const c = Math.floor(n0 / 4) % 3;
    if (c === 0) return (i + n0) & 1 ? 2.6 : 0.3;
    if (c === 1) return 0.3 + 2.3 * smooth(0.5 + 1.2 * Math.sin(i * 0.42 - p * 0.36));
    return (j + n0) % 3 === 0 ? 2.6 : 0.25;
  };
  const rows = 12, back = s !== 2 && s !== 4;
  for (let j = 0; j < rows; j++) {
    const y = 0.55 + j * 0.5, z = -2.6 - j * 0.86, wd = 37 * 0.66;
    if (!back && j > 5) break;
    F.put(C.mPanel, trs(0, y / 2 - 0.4, z, 0, 0, 0, wd + 0.5, y + 0.8, 0.86), j & 1 ? look.step : look.riser);
    for (let i = 0; i < 37; i++) {
      const X = (i - 18) * 0.66;
      if (s === 1 && Math.abs(X) > 6) continue;
      C.extra(F, trs(X, y + jump(mod(p, 4), 4, (i + j + n0) % 2 ? 0.1 : 0.02), z + 0.05, 0, 0, ((i + n0) & 1 ? 1 : -1) * 0.07 * k, 0.86, 0.86 * (1 - 0.08 * k), 0.86), { a: look.tie, dial: look.dial }, wave(i, j), j < 7);
    }
  }
  const boss = (mm: M, o: C.Mood = {}, a = 1) => C.operator(F, mul(mm, trs(0, 0, 0, 0, 0, (n0 & 2 ? 1 : -1) * 0.06 * k * a, 1 + 0.05 * k * a, 1 - 0.09 * k * a, 1 + 0.05 * k * a)), { open: 0.05 + 0.6 * talk, gaze: x.gaze || [Math.sin(p * 0.2) * 0.4, 0.05], label: "444", rattle: (n0 & 1 ? 1 : -1) * k, lift: 0.14 * k + 0.25 * mo, body: look.body, legs: true, lids: 1, setColor: look.body, ...o });
  F.reach = 11;
  F.portrait = 0.56;
  const kick7 = (z: number, y = 0) => {
    for (let i = 0; i < 9; i++) {
      const X = (i - 4) * 0.72, up = n0 & 1, h = Math.sin(Math.PI * clamp(mod(p, 4) / 3.4)), L: V = [0.12, 0.72 * h, 0.55 * h];
      C.person(F, trs(X, y + 0.04 * h, z), { fl: up ? L : [0.1, 0, 0], fr: up ? [-0.1, 0, 0] : [-0.12, L[1], L[2]], sq: 0.02 + 0.05 * (1 - h), hl: [0.5, 0.5, -0.08], tilt: up ? 0.12 : -0.12, mouth: sing ? mo : 0, twist: up ? 0.1 : -0.1 }, { a: look.tie, dial: look.dial, handset: look.tie });
    }
  };
  if (s === 0 || s === 3) {
    boss(trs(0, 0, 0.2, 0, 0, 0, 1.9));
    for (const e of [1, -1]) for (let i = 0; i < 4; i++) C.person(F, trs(e * (2.6 + i * 0.95), jump(mod(p, 4), 4, 0.16), 0.9 - i * 0.12, 0, -e * 0.35), { ...march(p, 0.2, i), hl: armUp(p, (i + n0) & 1 ? 1 : 0), mouth: mo }, { a: look.tie, dial: look.dial });
    if (sing && m) {
      const cs = [..."お待ちくださいませ"];
      if (x.tall) sign(F, cs[m[4]], trs(0, 7.4, 0.6, 0, 0, Math.sin(m[4] * 2) * 0.1, 3.0 * grow(p - m[0], 1.4)), IVORY, { depth: 0.26 });
      else cs.forEach((ch, i) => i <= m[4] && sign(F, ch, trs((i - 4) * 1.18, 5.1 + 0.16 * Math.sin(i * 1.9) + (i === m[4] ? 0.25 * k : 0), 0.7, 0, 0, Math.sin(i * 2.1) * 0.1, (i === m[4] ? 1.36 : 1.16) * grow(p - m[0] + (m[4] - i) * 2, 1.4)), IVORY, { depth: 0.15 }));
    }
    s === 0 ? cam(F, [lerp(-0.7, 0.7, t / 2), 2.6, 11.4 - t * 0.2], [0, 3.0, -0.8], 0.62) : cam(F, [lerp(6.4, 5.2, t), 5.2, 10.2], [0, 2.6, -1.4], 0.62, -0.05);
  }
  if (s === 1) {
    boss(trs(0, 0, 0.4, 0, -0.1 + t * 0.12, 0, 2.2), sing ? {} : { open: 0.16 + 0.22 * talk }, 0.35);
    cam(F, [1.2 - t * 0.6, 3.1, 5.9], [0, 2.1, 1], 0.66, 0.07 - t * 0.06);
  }
  if (s === 2) {
    kick7(1.4);
    cam(F, [lerp(-1.5, -0.2, t / 1.1), 0.5, 5.9], [lerp(-0.3, 0.1, t / 1.1), 1.15, 0], 0.7);
  }
  if (s === 4) {
    kick7(2.0);
    boss(trs(0, 0.0, -0.6, 0, 0, 0, 2.3));
    cam(F, [0, 1.5, 8.6 - t * 0.5], [0, 2.1, 0], 0.62);
  }
}
export const hook = (F: Frame, p: number, x: Ctx) => stage(F, p, x, { g: PINK, dot: C.hex("#E06E8E"), step: IVORY, riser: RED, tie: RED, dial: false, body: INK, base: 136 });
export const lift = (F: Frame, p: number, x: Ctx) => {
  stage(F, p, x, { g: YELLOW, dot: C.hex("#E9A800"), step: BLUE, riser: IVORY, tie: BLUE, dial: true, body: INK, base: 148 });
  for (let i = 0; i < 46; i++) {
    const v = 0.28 + 0.16 * rnd(i, 1), y = 9 - mod(p * v + rnd(i, 2) * 11, 11);
    F.put(C.mCoin, trs((rnd(i, 3) - 0.5) * 17, y, (rnd(i, 4) - 0.35) * 6, p * 0.3 * (0.5 + rnd(i, 5)), p * 0.2 + i, 0, 0.2), BRASS, { gloss: 1 });
  }
};

export function again(F: Frame, p: number, x: Ctx) {
  const b = p / 16, k = kick(p), sp = speech(p), [s, t] = cut(b, [[144, 0], [145.7, 1]] as [number, number][]);
  ground(F, IVORY, { sh: C.hex("#B9B1A0") });
  F.tone = 1;
  F.dots = 11;
  F.paper = IVORY;
  F.ink = INK;
  if (s === 0) {
    const u = smooth((b - 143.95) / 0.4);
    C.operator(F, trs(-0.1, 0, 0, 0, 0.35, 0.12 * u, 1.9), { open: 0.08 + 0.1 * (sp ? sp.open : 0), gaze: [0.4, 0.1], lids: (i) => 0.5 + 0.2 * Math.sin(i * 3), label: "444", lift: 0, set: trs(2.35, 2.5 + 0.05 * k, 0.6, 0.0, 0.35, -1.3, 2.0) });
    cam(F, [0.5, 1.9, 7.2 - t * 0.3], [0.45, 1.55, 0], 0.56);
  } else {
    for (let i = 0; i < 5; i++) C.person(F, trs((i - 2) * 0.86, 0, 0), { sq: 0.02 + 0.1 * k, turn: ((i & 1) ? 0.7 : -0.7) * smooth((b - 145.9 - i * 0.06) / 0.2), tilt: (i & 1 ? 0.2 : -0.2) * smooth((b - 146.2) / 0.3), brow: -1, hl: i === 2 ? [0.34, 0.42, 0.22] : undefined }, { a: IVORY, handset: INK, suit: C.hex("#77706C") });
    cam(F, [0, 1.45, 4.6 - t * 0.2], [0, 1.18, 0], 0.56);
  }
  F.reach = 5;
  holes(F, lerp(0.86, 1.02, (b - 144) / 4) * (1 + 0.02 * k));
}
