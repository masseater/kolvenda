import fs from "node:fs";
import { MeshoptSimplifier } from "meshoptimizer";
import { V, smin, smax, uni, ell, sph, cone, box, torus, mesh, loft } from "./sdf.mjs";
await MeshoptSimplifier.ready;
export const BONES = ["hips", "spine", "chest", "neck", "head", "armL", "foreL", "handL", "armR", "foreR", "handR", "thighL", "shinL", "footL", "toeL", "thighR", "shinR", "footR", "toeR", "x0", "x1", "x2", "x3", "x4", "x5", "laceL", "laceR"];
const B = Object.fromEntries(BONES.map((b, i) => [b, i]));
const D = V.norm([0.6, -0.8, 0]), H = [D[1], -D[0], 0], HS = 1.12;
const mir = (p) => [-p[0], p[1], p[2]];
function joints(kind) {
  const t = kind === "jo" ? 1.045 : 1, sh = [0.13, 1.215, -0.012], up = 0.232, fo = 0.215;
  const el = V.add(sh, V.mul(D, up)), wr = V.add(el, V.mul(D, fo));
  const j = { hips: [0, 0.86, 0], spine: [0, 0.95, 0.004], chest: [0, 1.08, 0], neck: [0, 1.265, -0.014], head: [0, 1.325, -0.004], armL: sh, foreL: el, handL: wr, thighL: [0.078, 0.835, 0], shinL: [0.082, 0.455, 0.004], footL: [0.086, 0.082, -0.018], toeL: [0.092, 0.03, 0.095], laceL: [0.088, 0.105, 0.07] };
  for (const k of ["arm", "fore", "hand", "thigh", "shin", "foot", "toe", "lace"]) j[k + "R"] = mir(j[k + "L"]);
  if (kind === "jo") Object.assign(j, { x0: [0, 1.535, -0.125], x1: [0, 1.45, -0.2], x2: [0, 1.31, -0.225], x3: [0.08, 0.9, -0.04], x4: [-0.08, 0.9, -0.04], x5: [0, 1.1, -0.1] });
  else Object.assign(j, { x0: [0, 1.42, -0.11], x1: [0.115, 1.43, 0], x2: [-0.115, 1.43, 0], x3: [0, 1.27, 0], x4: [0, 0.9, 0], x5: [0, 1.1, 0] });
  return j;
}
const J = joints("mina"), L = (k) => J[k + "L"];
const legSeg = { thigh: ["thigh", "shin"], shin: ["shin", "foot"], foot: ["foot", "toe"], arm: ["arm", "fore"], fore: ["fore", "hand"] };
const segs = (j) => {
  const e = { hips: [j.hips, j.spine], spine: [j.spine, j.chest], chest: [j.chest, j.neck], neck: [j.neck, j.head], head: [j.head, [0, 1.55, 0]] };
  for (const s of "LR") {
    for (const [k, [a, b]] of Object.entries(legSeg)) e[k + s] = [j[a + s], j[b + s]];
    const m = s === "L" ? 1 : -1;
    e["hand" + s] = [j["hand" + s], V.add(j["hand" + s], [D[0] * 0.09 * m, D[1] * 0.09, 0])];
    e["toe" + s] = [j["toe" + s], V.add(j["toe" + s], [0, 0, 0.06])];
  }
  return e;
};
const RAD = { hips: 0.11, spine: 0.11, chest: 0.12, neck: 0.045, head: 0.1, arm: 0.05, fore: 0.045, hand: 0.03, thigh: 0.075, shin: 0.045, foot: 0.045, toe: 0.04 };
const dseg = (p, [a, b]) => cone(p, a, b, 0, 0);
function byBones(j, names, s = 0.022) {
  const e = segs(j), ls = names.flatMap((n) => (e[n] ? [n] : [n + "L", n + "R"]));
  return (p) => {
    const ds = ls.map((n) => [B[n], dseg(p, e[n]) - RAD[n.replace(/[LR]$/, "")] * 0.9, n]).filter(([, , n]) => !/[LR]$/.test(n) || (n.endsWith("L") ? p[0] > -0.02 : p[0] < 0.02));
    const m = Math.min(...ds.map((d) => d[1]));
    return ds.map(([b, d]) => [b, Math.exp(-(d - m) / s)]);
  };
}
function chain(names, j, at, r) {
  return (p, u) => {
    const x = at(p, u), o = [];
    for (let i = 0; i < names.length; i++) { const a = i === 0 ? 1 : smooth(r[i - 1][0], r[i - 1][1], x), b = i === names.length - 1 ? 0 : smooth(r[i][0], r[i][1], x); o.push([B[names[i]], a * (1 - b)]); }
    return o;
  };
}
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const one = (b) => () => [[B[b], 1]];
function pack() {
  const o = { pos: [], nor: [], slot: [], id: [], bi: [], bw: [], tri: [] };
  o.add = (m, slot, id, wf, err = 0.0012, ratio = 0.35) => {
    let { pos, nor, tri, us } = m;
    if (err) {
      const f = new Float32Array(pos.flat()), at = new Float32Array(nor.flat());
      const [ix] = MeshoptSimplifier.simplifyWithAttributes(new Uint32Array(tri), f, 3, at, 3, [0.012, 0.012, 0.012], null, Math.floor((tri.length * ratio) / 3) * 3, err * 3, ["ErrorAbsolute"]);
      const map = new Map(), np = [], nn = [], nu = [], nt = [];
      for (const i of ix) { if (!map.has(i)) { map.set(i, np.length); np.push(pos[i]); nn.push(nor[i]); us && nu.push(us[i]); } nt.push(map.get(i)); }
      pos = np; nor = nn; tri = nt; if (us) us = nu;
    }
    const base = o.pos.length;
    pos.forEach((p, i) => {
      const w = wf(p, us ? us[i] : 0).filter((x) => x[1] > 0.004).sort((a, b) => b[1] - a[1]).slice(0, 4), s = w.reduce((a, b) => a + b[1], 0);
      while (w.length < 4) w.push([0, 0]);
      o.pos.push(p); o.nor.push(nor[i]); o.slot.push(typeof slot === "function" ? slot(p) : slot); o.id.push(id);
      o.bi.push(w.map((x) => x[0])); o.bw.push(w.map((x) => Math.round((x[1] / s) * 255)));
    });
    for (const t of tri) o.tri.push(t + base);
  };
  return o;
}
const S = { skin: 0, face: 1, hair: 2, top: 3, trim: 4, tape: 5, legs: 6, sock: 7, shoe: 8, sole: 9, lace: 10, gear: 11, inner: 12, bag: 13, bagTrim: 14, metal: 15 };
const both = (fn) => (p) => { const q = [Math.abs(p[0]), p[1], p[2]]; return fn(q, p[0] >= 0 ? 1 : -1); };
const hc = [0, 1.3, 0];
const inHead = (fn) => (p) => fn([hc[0] + (p[0] - hc[0]) / HS, hc[1] + (p[1] - hc[1]) / HS, hc[2] + (p[2] - hc[2]) / HS]) * HS;
const outHead = (p) => [hc[0] + (p[0] - hc[0]) * HS, hc[1] + (p[1] - hc[1]) * HS, hc[2] + (p[2] - hc[2]) * HS];
const headF = inHead(both((p) => {
  let d = ell(p, [0, 1.468, -0.008], [0.096, 0.106, 0.106]);
  d = smin(d, ell(p, [0, 1.408, 0.022], [0.07, 0.07, 0.07]), 0.06);
  d = smin(d, sph(p, [0, 1.356, 0.052], 0.019), 0.055);
  d = smin(d, sph(p, [0.036, 1.4, 0.05], 0.036), 0.03);
  d = smin(d, sph(p, [0, 1.399, 0.0965], 0.0045), 0.016);
  d = smin(d, ell(p, [0.094, 1.425, -0.005], [0.012, 0.027, 0.018]), 0.008);
  return d;
}));
const neckF = (p) => uni(0.03, cone(p, [0, 1.2, -0.02], [0, 1.37, 0.0], 0.05, 0.043), cone(p, [0, 1.21, -0.02], [0.09, 1.215, -0.012], 0.03, 0.03), cone(p, [0, 1.21, -0.02], [-0.09, 1.215, -0.012], 0.03, 0.03));
const handF = both((p) => {
  const w = J.handL, at = (a, n, z) => V.add(w, V.add(V.mul(D, a), V.add(V.mul(H, n), [0, 0, z])));
  let d = uni(0.02, cone(p, at(-0.02, 0, 0), at(0.02, 0, 0), 0.021, 0.024), cone(p, at(0.03, 0, 0.018), at(0.066, 0.002, 0.02), 0.017, 0.015), cone(p, at(0.03, 0, -0.016), at(0.062, 0.002, -0.02), 0.016, 0.014), cone(p, at(0.035, 0, 0), at(0.066, 0, 0), 0.017, 0.015));
  for (let i = 0; i < 4; i++) {
    const z = 0.027 - i * 0.0178, l = [0.03, 0.034, 0.032, 0.026][i], a = at(0.07, 0.002, z), b = V.add(a, V.add(V.mul(D, l * 0.75), V.mul(H, l * 0.62))), c = V.add(b, V.add(V.mul(D, -l * 0.25), V.mul(H, l * 0.78)));
    d = smin(d, Math.min(cone(p, a, b, 0.0098, 0.0092), cone(p, b, c, 0.0092, 0.0082)), 0.005);
  }
  const t0 = at(0.022, 0.008, 0.026), t1 = at(0.05, 0.018, 0.042), t2 = at(0.073, 0.03, 0.036);
  return smin(d, Math.min(cone(p, t0, t1, 0.012, 0.0102), cone(p, t1, t2, 0.0102, 0.0085)), 0.01);
});
const shoeSole = both((p) => {
  const x = p[0] - 0.09, z = p[2], tz = Math.min(1, Math.max(0, (z + 0.075) / 0.235)), w = 0.036 + 0.012 * Math.sin(Math.min(1, tz * 1.25) * 2.6) - 0.004;
  const lift = 0.022 * Math.pow(Math.max(0, (z - 0.09) / 0.08), 2), y = p[1] - 0.017 - lift;
  const zz = Math.max(Math.abs(z - 0.043) - 0.118 + w, 0), r = Math.hypot(x - 0.006 * tz, zz) - w;
  return smax(r, Math.abs(y) - 0.0175, 0.012);
});
const shoeUp = both((p) => {
  const a = [0.09, 0.052, -0.035], b = [0.094, 0.04, 0.105];
  let d = uni(0.05, cone(p, a, b, 0.042, 0.037), cone(p, [0.087, 0.105, -0.022], [0.089, 0.06, 0.04], 0.04, 0.036));
  d = smin(d, cone(p, [0.087, 0.112, -0.018], [0.087, 0.112, -0.018], 0.043, 0.043), 0.02);
  d = smax(d, p[1] - 0.128 - 0.25 * Math.max(0, p[2] - 0.0) , 0.012);
  return smax(d, 0.026 - p[1], 0.006);
});
const tongue = both((p) => box([p[0], p[1] + (p[2] - 0.03) * 0.75, p[2]], [0.088, 0.128, 0.03], [0.021, 0.012, 0.045], 0.01));
const legSkin = both((p) => {
  const h = J.thighL, k = J.shinL, a = J.footL;
  let d = smin(cone(p, h, k, 0.077, 0.047), cone(p, k, a, 0.045, 0.028), 0.03);
  d = smin(d, ell(p, [k[0] + 0.002, 0.345, -0.016], [0.04, 0.095, 0.045]), 0.03);
  d = smin(d, ell(p, [k[0], k[1] + 0.005, 0.018], [0.033, 0.042, 0.035]), 0.02);
  return d;
});
const sockF = both((p) => smax(cone(p, [J.shinL[0], 0.26, -0.008], J.footL, 0.041, 0.0345) - 0.002 * Math.sin(p[1] * 0), p[1] - 0.19, 0.008));
const fold = (p, c, r, f, amp) => { const d = V.len(V.sub(p, c)); return amp * Math.max(0, 1 - d / r) * Math.sin((p[0] * f[0] + p[1] * f[1] + p[2] * f[2])); };
const jacket = both((p, sx) => {
  const a = J.armL, e = J.foreL, w = V.add(J.handL, V.mul(D, -0.012));
  const g = V.dot(V.sub(p, a), D), ang = Math.atan2(p[0], p[2]) * sx;
  let t = uni(0.07, ell(p, [0, 1.135, -0.004], [0.158, 0.13, 0.118]), ell(p, [0, 1.0, 0], [0.152, 0.13, 0.117]), ell(p, [0, 0.905, 0.0], [0.152, 0.075, 0.12]));
  t += 0.006 * Math.sin(ang * 5 + p[1] * 34) * smooth(1.06, 0.93, p[1]) + 0.004 * Math.sin(ang * 3 - p[1] * 22) * smooth(0.95, 1.1, p[1]);
  let s = uni(0.03, cone(p, a, e, 0.062, 0.058), cone(p, e, w, 0.06, 0.05));
  s += 0.0055 * Math.sin((g - 0.23) * 95 + Math.atan2(p[2], V.dot(p, H)) * 1.2) * Math.exp(-Math.pow((g - 0.235) / 0.075, 2)) + 0.005 * Math.sin(g * 70) * Math.exp(-Math.pow((g - 0.41) / 0.05, 2)) + 0.003 * Math.sin(g * 48 + p[2] * 40);
  return smin(t, s, 0.045);
});
const hemF = (p) => { const b = ell(p, [0, 0.858, 0], [0.139, 0.06, 0.108]); return smax(b, Math.abs(p[1] - 0.852) - 0.02, 0.012); };
const cuffF = both((p) => smax(cone(p, V.add(J.handL, V.mul(D, -0.04)), V.add(J.handL, V.mul(D, 0.0)), 0.04, 0.034), Math.abs(V.dot(V.sub(p, J.handL), D) + 0.016) - 0.017, 0.008));
const collarF = (p) => { const y = p[1] - 1.272, t = Math.max(0, p[2]) * 0.28, r = Math.hypot(p[0], (p[2] + 0.012) * 0.98); return smax(Math.abs(r - 0.069 - y * 0.12) - 0.0095, Math.abs(y + t) - 0.036, 0.012); };
const zipF = (p) => box(p, [0, 1.05, 0.118], [0.0065, 0.17, 0.02], 0.004);
const shortsF = both((p) => {
  const k = V.mix(J.thighL, J.shinL, 0.48);
  let d = uni(0.05, ell(p, [0, 0.84, 0], [0.135, 0.07, 0.108]), cone(p, [0.075, 0.83, 0], V.add(k, [0.008, 0, 0]), 0.088, 0.09));
  d += 0.004 * Math.sin(p[2] * 60 + p[1] * 40) * smooth(0.8, 0.68, p[1]);
  return smax(d, 0.665 - p[1] + p[2] * 0.1, 0.008);
});
const phonesF = both((p) => Math.min(torus([p[0], p[1] - (p[2] > 0 ? 0 : 0) - p[2] * -0.42, p[2]], [0, 1.262, -0.018], 0.085, 0.0095, 1, 1.02) + (p[2] > 0.05 ? (p[2] - 0.05) * 1.6 : 0), 1));
const cupF = both((p) => { const c = [0.079, 1.232, 0.062], n = V.norm([0.5, 0.15, 0.85]), q = V.sub(p, c), a = V.dot(q, n), r = V.len(V.sub(q, V.mul(n, a))); return smax(r - 0.036, Math.abs(a) - 0.015, 0.012); });
const SK = { c: [0, 1.468, -0.008], r: [0.104, 0.113, 0.114] };
const onSkull = (az, el, k = 1) => [SK.c[0] + SK.r[0] * k * Math.cos(el) * Math.sin(az), SK.c[1] + SK.r[1] * k * Math.sin(el), SK.c[2] + SK.r[2] * k * Math.cos(el) * Math.cos(az)];
const rad = Math.PI / 180;
function lock({ az, el0 = 72, el1 = 8, y, w = 0.026, t = 0.011, out = 0.01, curl = 0, sweep = 0, k = 1.03, seg = 12, tipz = 0, wind = 0 }) {
  const path = (u) => {
    const m = 0.58, a0 = (az + sweep * u) * rad;
    if (u <= m) return outHead(onSkull(a0, (el0 + (el1 - el0) * Math.pow(u / m, 0.9)) * rad, k + 0.03 * Math.sin((u / m) * 2.6)));
    const v = (u - m) / (1 - m), a1 = (az + sweep * u) * rad, p = onSkull(a1, el1 * rad, k + 0.03 * Math.sin(2.6)), o = out * Math.sin(v * 1.9) - curl * v * v;
    return outHead([p[0] + Math.sin(a1) * o, p[1] + (y - p[1]) * (v * 0.75 + v * v * 0.25), p[2] + Math.cos(a1) * o + tipz * v * v]);
  };
  return loft(path, (u) => w * HS * (0.45 + 0.55 * Math.sin(Math.min(1, u * 1.7) * 1.57)) * Math.pow(Math.max(0, 1 - Math.pow(u, 3.2)), 0.8), (u) => t * HS * (0.6 + 0.4 * Math.sin(u * 3)) * Math.pow(Math.max(0, 1 - Math.pow(u, 4)), 0.7), (u) => { const a = (az + sweep * u) * rad; return [Math.cos(a), 0.0, -Math.sin(a)]; }, seg, 8, 0.85);
}
const capF = (cut) => inHead((p) => smax(ell(p, SK.c, SK.r), cut(p), 0.012));
const bobW = (p, u) => { const d = smooth(1.5, 1.36, p[1]), l = smooth(0.03, 0.1, p[0]), r = smooth(0.03, 0.1, -p[0]), f = smooth(0.06, 0.02, p[2]); return [[B.head, 1 - d * f], [B.x1, d * f * l], [B.x2, d * f * r], [B.x0, d * f * Math.max(0, 1 - l - r)]]; };
function shoes(o) {
  const w = byBones(J, ["foot", "toe"], 0.012);
  o.add(mesh(shoeSole, [-0.15, -0.01, -0.09], [0.15, 0.08, 0.18], 0.0052), S.sole, 9, w, 0.0008, 0.3);
  o.add(mesh(shoeUp, [-0.15, 0.015, -0.09], [0.15, 0.17, 0.17], 0.0052), S.shoe, 8, w, 0.0008, 0.3);
  o.add(mesh(tongue, [-0.13, 0.06, -0.03], [0.13, 0.19, 0.09], 0.0052), S.sock, 20, w, 0.0008, 0.3);
  for (const s of [1, -1]) {
    const f = s > 0 ? "footL" : "footR", lc = s > 0 ? "laceL" : "laceR";
    for (let i = 0; i < 4; i++) {
      const z = 0.028 + i * 0.02, y = 0.118 - i * 0.0135, e = i % 2 ? 1 : -1;
      o.add(loft((u) => [s * (0.0885 + (u - 0.5) * 0.05), y + 0.012 * Math.sin(u * 3.14) , z + e * (u - 0.5) * 0.018], () => 0.0064, () => 0.005, () => [0, 0, 1], 5, 6), S.lace, 8, one(f), 0);
    }
    const c = J[lc], loops = [[0.045, 0.028, 0.012], [-0.045, 0.026, 0.01]];
    for (const [dx, dy, dz] of loops) o.add(loft((u) => { const a = u * Math.PI * 2; return [c[0] + s * dx * (1 - Math.cos(a)) * 0.55, c[1] + 0.014 + dy * Math.sin(a) * 0.9 - 0.02 * (1 - Math.cos(a)), c[2] + dz * Math.sin(a) + 0.008]; }, () => 0.0062, () => 0.005, () => [0, 0, 1], 12, 6), S.lace, 8, one(lc), 0);
    for (const dx of [0.075, -0.07]) o.add(loft((u) => [c[0] + s * dx * u, c[1] + 0.012 + 0.035 * Math.sin(u * 3.0) - 0.075 * u * u, c[2] + 0.01 + 0.055 * u], () => 0.0062, () => 0.005, () => [0, 0, 1], 8, 6), S.lace, 8, one(lc), 0);
  }
}
function headParts(o) {
  o.add(mesh(headF, [-0.14, 1.3, -0.15], [0.14, 1.64, 0.15], 0.0068), S.face, 1, one("head"), 0.0006, 0.4);
  o.add(mesh(neckF, [-0.13, 1.14, -0.08], [0.13, 1.42, 0.06], 0.008), S.skin, 2, byBones(J, ["neck", "head", "chest"], 0.02));
  o.add(mesh(handF, [-0.52, 0.66, -0.07], [0.52, 0.95, 0.08], 0.0052), S.skin, 3, byBones(J, ["fore", "hand"], 0.012), 0.0007, 0.35);
}
function mina() {
  const o = pack();
  headParts(o);
  o.add(mesh(legSkin, [-0.17, 0.05, -0.1], [0.17, 0.92, 0.1], 0.0085), S.skin, 4, byBones(J, ["thigh", "shin", "foot"], 0.018), 0.001, 0.4);
  o.add(mesh(sockF, [-0.14, 0.04, -0.08], [0.14, 0.21, 0.06], 0.0065), S.sock, 5, byBones(J, ["shin", "foot"], 0.012));
  o.add(mesh(shortsF, [-0.2, 0.64, -0.13], [0.2, 0.93, 0.13], 0.0085), S.legs, 6, byBones(J, ["hips", "thigh"], 0.03), 0.001, 0.4);
  o.add(mesh(jacket, [-0.5, 0.82, -0.15], [0.5, 1.33, 0.15], 0.0088), S.top, 7, byBones(J, ["hips", "spine", "chest", "arm", "fore"], 0.024), 0.001, 0.5);
  o.add(mesh(hemF, [-0.17, 0.82, -0.13], [0.17, 0.89, 0.13], 0.007), S.trim, 10, one("hips"));
  o.add(mesh(cuffF, [-0.48, 0.78, -0.06], [0.48, 0.95, 0.06], 0.0065), S.trim, 11, byBones(J, ["fore"], 0.01));
  o.add(mesh(collarF, [-0.1, 1.2, -0.1], [0.1, 1.33, 0.1], 0.0065), S.trim, 12, one("chest"));
  o.add(mesh(phonesF, [-0.12, 1.18, -0.13], [0.12, 1.33, 0.09], 0.0055), S.gear, 13, one("x3"));
  o.add(mesh(cupF, [-0.14, 1.17, 0.0], [0.14, 1.29, 0.12], 0.0055), S.gear, 14, one("x3"));
  shoes(o);
  const hz = (p) => Math.max(p[2] - 0.03 - (p[1] - 1.5) * 1.4, 1.41 - p[1] - Math.max(0, p[2]) * 0);
  o.add(mesh(capF((p) => Math.min(Math.max(p[2] - 0.055 - (p[1] - 1.49) * 1.1, -1), 9)), [-0.14, 1.33, -0.16], [0.14, 1.65, 0.14], 0.008), S.hair, 30, bobW, 0.0008, 0.4);
  let id = 31;
  const add = (q) => o.add(lock(q), S.hair, id++, bobW, 0);
  for (const [az, y, w, sw] of [[-46, 1.428, 0.021, -5], [-30, 1.44, 0.024, -9], [-13, 1.447, 0.025, -9], [4, 1.442, 0.025, -9], [19, 1.451, 0.022, 8], [34, 1.44, 0.024, 9], [49, 1.424, 0.021, 5]]) add({ az, el0: 78, el1: 26, y, w, t: 0.012, sweep: sw, out: 0.014, k: 1.05, curl: 0.004 });
  for (const s of [1, -1]) for (const [az, y, w, out, cu] of [[73, 1.345, 0.019, 0.016, 0.022], [87, 1.336, 0.027, 0.022, 0.03], [102, 1.33, 0.03, 0.026, 0.03], [122, 1.324, 0.03, 0.028, 0.03], [143, 1.318, 0.031, 0.028, 0.03], [163, 1.316, 0.031, 0.03, 0.03]]) add({ az: az * s, el1: -2, y: y + (s > 0 ? 0.004 : 0), w, out, curl: cu, t: 0.014, sweep: s * -4, k: 1.045 });
  add({ az: 180, el1: -2, y: 1.314, w: 0.031, out: 0.03, curl: 0.03, t: 0.014, k: 1.045 });
  add({ az: 20, el0: 95, el1: 60, y: 1.6, w: 0.007, t: 0.004, out: 0.03, k: 1.12, seg: 10 });
  return o;
}
const coatTop = both((p, sx) => {
  const a = J.armL, e = J.foreL, w = V.add(J.handL, V.mul(D, -0.004)), g = V.dot(V.sub(p, a), D), ang = Math.atan2(p[0], p[2]) * sx;
  let t = uni(0.07, ell(p, [0, 1.14, -0.006], [0.156, 0.12, 0.114]), ell(p, [0, 1.0, 0], [0.142, 0.13, 0.112]), ell(p, [0, 0.9, 0], [0.147, 0.07, 0.115]));
  t += 0.003 * Math.sin(ang * 4 + p[1] * 26);
  let s = uni(0.03, cone(p, a, e, 0.057, 0.052), cone(p, e, w, 0.053, 0.05));
  s += 0.0045 * Math.sin((g - 0.23) * 90 + Math.atan2(p[2], V.dot(p, H)) * 1.2) * Math.exp(-Math.pow((g - 0.235) / 0.07, 2)) + 0.002 * Math.sin(g * 45);
  const v = smax(Math.abs(p[0]) - 0.012 - Math.max(0, p[1] - 0.95) * 0.21, 0.02 - p[2], 0.01);
  return smax(smin(t, s, 0.04), -v, 0.008);
});
const coatSkirt = both((p, sx) => {
  const u = Math.min(1, Math.max(0, (0.93 - p[1]) / 0.5)), rx = 0.15 + 0.072 * u, rz = 0.118 + 0.062 * u, a = Math.atan2(p[0] / rx, p[2] / rz);
  const wav = 1 + 0.035 * u * Math.sin(a * 6) , r = Math.hypot(p[0] / rx, p[2] / rz);
  const shell = Math.abs((r - wav) * 0.5 * (rx + rz)) - 0.0065;
  const slit = Math.abs(p[0]) - (0.014 + 0.05 * u), front = smax(slit, 0.01 - p[2], 0.01);
  return smax(smax(shell, Math.max(p[1] - 0.94, 0.43 - p[1]), 0.006), -front, 0.008);
});
const lapel = both((p) => { const y = p[1], c = 0.03 + (1.24 - y) * -0.1; const t = Math.min(1, Math.max(0, (1.235 - y) / 0.25)); return box([p[0] - 0.052 + t * 0.03, y - 1.11, p[2] - 0.107 + Math.pow(Math.max(0, y - 1.11), 2) * 2.6], [0, 0, 0], [0.026 * (1 - t * 0.7) + 0.004, 0.125, 0.008], 0.006); });
const jumper = (p) => uni(0.05, ell(p, [0, 1.12, 0], [0.12, 0.13, 0.103]), ell(p, [0, 0.94, 0], [0.12, 0.12, 0.1]));
const rollneck = (p) => { const r = Math.hypot(p[0], p[2] + 0.012); return smax(Math.abs(r - 0.056) - 0.012, Math.abs(p[1] - 1.275) - 0.036, 0.016); };
const trousers = both((p) => {
  let d = uni(0.05, ell(p, [0, 0.85, 0], [0.13, 0.08, 0.105]), cone(p, J.thighL, J.shinL, 0.086, 0.062), cone(p, J.shinL, V.add(J.footL, [0, 0.03, 0.004]), 0.06, 0.05));
  d += 0.0045 * Math.sin(p[1] * 75 + p[2] * 25) * Math.exp(-Math.pow((p[1] - 0.45) / 0.08, 2)) + 0.004 * Math.sin(p[1] * 95) * smooth(0.24, 0.14, p[1]);
  return smax(d, 0.12 - p[1], 0.008);
});
const pack0 = (p) => smin(box(p, [0, 1.09, -0.185], [0.125, 0.165, 0.07], 0.05), box(p, [0, 1.03, -0.255], [0.095, 0.085, 0.03], 0.024), 0.012);
const flap = (p) => smax(box(p, [0, 1.17, -0.19], [0.132, 0.1, 0.082], 0.055), 1.155 - p[1] + (p[2] + 0.18) * 0.35, 0.01);
const strap = both((p) => { const t = Math.min(1, Math.max(0, (1.24 - p[1]) / 0.27)); return smax(smax(Math.abs(coatTop(p) - 0.004) - 0.0095, Math.abs(p[0] - 0.1 - 0.018 * Math.sin(t * 3)) - 0.016, 0.006), 0.985 - p[1], 0.006); });
const belt = (p) => { const b = ell(p, [0, 0.93, 0], [0.163, 0.09, 0.13]); return smax(smax(b, Math.abs(p[1] - 0.93) - 0.021, 0.008), -smax(Math.abs(p[0]) - 0.02, -p[2], 0.004), 0.004); };
function jo() {
  const o = pack(), jj = joints("jo");
  headParts(o);
  o.add(mesh(trousers, [-0.19, 0.1, -0.13], [0.19, 0.94, 0.13], 0.009), S.legs, 6, byBones(J, ["hips", "thigh", "shin", "foot"], 0.022), 0.001, 0.4);
  o.add(mesh(sockF, [-0.14, 0.04, -0.08], [0.14, 0.21, 0.06], 0.0065), S.sock, 5, byBones(J, ["shin", "foot"], 0.012));
  shoes(o);
  o.add(mesh(jumper, [-0.15, 0.8, -0.13], [0.15, 1.27, 0.13], 0.012), S.inner, 15, byBones(J, ["hips", "spine", "chest"], 0.03), 0.002, 0.3);
  o.add(mesh(rollneck, [-0.09, 1.21, -0.1], [0.09, 1.34, 0.08], 0.0065), S.inner, 16, byBones(J, ["chest", "neck"], 0.02));
  o.add(mesh(coatTop, [-0.5, 0.86, -0.14], [0.5, 1.33, 0.14], 0.0085), S.top, 7, byBones(J, ["hips", "spine", "chest", "arm", "fore"], 0.024), 0.001, 0.5);
  const sk = (p) => { const d = smooth(0.93, 0.68, p[1]), l = smooth(-0.07, 0.07, p[0]); return [[B.hips, 1 - d], [B.x3, d * l], [B.x4, d * (1 - l)]]; };
  o.add(mesh(coatSkirt, [-0.24, 0.41, -0.2], [0.24, 0.96, 0.2], 0.0075), S.top, 7, sk, 0.001, 0.5);
  o.add(mesh(belt, [-0.18, 0.9, -0.15], [0.18, 0.97, 0.15], 0.0065), S.trim, 28, one("hips"));
  o.add(mesh(lapel, [-0.12, 0.96, 0.03], [0.12, 1.27, 0.14], 0.006), S.trim, 17, one("chest"));
  o.add(mesh(pack0, [-0.16, 0.9, -0.31], [0.16, 1.28, -0.09], 0.009), S.bag, 18, one("x5"), 0.001, 0.4);
  o.add(mesh(flap, [-0.17, 1.1, -0.31], [0.17, 1.3, -0.08], 0.0085), S.bagTrim, 19, one("x5"), 0.001, 0.4);
  o.add(mesh(strap, [-0.17, 0.95, -0.14], [0.17, 1.31, 0.15], 0.0065), S.bagTrim, 27, byBones(J, ["hips", "spine", "chest"], 0.024));
  o.add(mesh(capF((p) => p[2] - 0.05 - (p[1] - 1.5) * 1.3), [-0.14, 1.33, -0.16], [0.14, 1.65, 0.14], 0.008), S.hair, 30, one("head"), 0.0008, 0.4);
  let id = 31;
  const hw = (p) => { const d = smooth(1.45, 1.36, p[1]), l = p[0] > 0 ? 1 : 0; return [[B.head, 1]]; };
  const add = (q) => o.add(lock(q), S.hair, id++, hw, 0);
  for (const [az, y, w, sw] of [[-50, 1.4, 0.02, -8], [-35, 1.43, 0.023, -14], [-19, 1.452, 0.022, -15], [6, 1.456, 0.018, 12], [16, 1.45, 0.022, 14], [33, 1.43, 0.023, 13], [50, 1.4, 0.02, 7]]) add({ az, el0: 80, el1: 30, y, w, t: 0.011, sweep: sw, out: 0.016, k: 1.05 });
  for (const s of [1, -1]) add({ az: 66 * s, el1: 5, y: 1.33 + (s > 0 ? 0.012 : 0), w: 0.014, out: 0.014, t: 0.009, k: 1.05 });
  const c = [0, 1.5, -0.118], base = outHead(c);
  o.add(loft((u) => { const p = outHead([0, 1.5 + (u - 0.5) * 0.012, -0.11 - u * 0.03]); return p; }, () => 0.027, () => 0.027, () => [1, 0, 0], 3, 10, 1), S.bagTrim, 60, one("head"), 0);
  const pw = chain(["x0", "x1", "x2"], jj, (p, u) => u, [[0.22, 0.42], [0.55, 0.78]]);
  for (const [dx, dz, l, w] of [[0, 0, 0.35, 0.036], [0.03, 0.012, 0.31, 0.026], [-0.03, 0.012, 0.32, 0.026], [0.016, -0.022, 0.33, 0.024], [-0.018, -0.022, 0.3, 0.024], [0.0, 0.02, 0.27, 0.026]])
    o.add(loft((u) => [base[0] + dx * Math.sin(u * 2.6) * 1.1, base[1] + 0.03 * Math.sin(u * 2.2) - l * Math.pow(u, 1.5), base[2] - 0.008 - 0.085 * Math.sin(Math.min(1, u * 1.5) * 1.57) + 0.03 * u * u + dz * Math.sin(u * 3)], (u) => w * (0.5 + 0.5 * Math.sin(Math.min(1, u * 2) * 1.57)) * Math.pow(Math.max(0, 1 - Math.pow(u, 2.6)), 0.8), (u) => w * 0.7 * (0.5 + 0.5 * Math.sin(Math.min(1, u * 2) * 1.57)) * Math.pow(Math.max(0, 1 - Math.pow(u, 2.6)), 0.8), () => [1, 0, 0], 14, 8, 0.9), S.hair, id++, pw, 0);
  return o;
}
const meta = { bones: BONES, HS, figs: {} };
const chunks = [];
let off = 0;
for (const [name, fn, kind] of [["mina", mina, "mina"], ["jo", jo, "jo"]]) {
  const o = fn(), n = o.pos.length;
  const P = new Int16Array(n * 4), N = new Int8Array(n * 4), A = new Uint8Array(n * 4), W = new Uint8Array(n * 4), I = new Uint16Array(o.tri.length + (o.tri.length % 2));
  if (n > 65535) throw new Error("too many " + n);
  for (let i = 0; i < n; i++) {
    for (let d = 0; d < 3; d++) { P[i * 4 + d] = Math.round(o.pos[i][d] * 16000); N[i * 4 + d] = Math.round(o.nor[i][d] * 127); }
    P[i * 4 + 3] = o.slot[i]; N[i * 4 + 3] = o.id[i];
    for (let d = 0; d < 4; d++) { A[i * 4 + d] = o.bi[i][d]; W[i * 4 + d] = o.bw[i][d]; }
  }
  I.set(o.tri);
  const f = { n, t: o.tri.length, at: {}, joints: joints(kind) };
  for (const [k, a] of Object.entries({ P, N, A, W, I })) { f.at[k] = off; const b = Buffer.from(a.buffer, a.byteOffset, a.byteLength); chunks.push(b); off += b.length; }
  meta.figs[name] = f;
  console.log(name, n, "verts", o.tri.length / 3, "tris");
}
fs.writeFileSync("site/figures.json", JSON.stringify({ b: Buffer.concat(chunks).toString("base64") }));
fs.writeFileSync("src/figures.json", JSON.stringify(meta));
console.log(off, "bytes");
