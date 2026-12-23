import * as T from "three";
import { Ink, G, FINAL, col, townMat } from "./ink.js";
import { Figure } from "./figure.js";
import * as TW from "./town.js";
import { Build, M, rng, inst } from "./build.js";
import { letters, plain } from "./type.js";
import { apply } from "./palette.js";
const V3 = (a) => new T.Vector3(a[0], a[1], a[2]);
const copy = (g) => { const q = new T.Group(); for (const m of g.children) { const n = new T.Mesh(m.geometry, m.material); n.userData = { ...m.userData }; n.frustumCulled = m.frustumCulled; n.position.copy(m.position); n.rotation.copy(m.rotation); q.add(n); } return q; };
export class Stage {
  constructor(canvas) {
    this.ink = new Ink(canvas); this.S = new T.Scene(); this.cam = new T.PerspectiveCamera(40, 16 / 9, 0.05, 1500); this.hud = new T.Group(); this.S.add(this.hud); this.types = new Map(); this.sets = {}; this.live = [];
    this.figs = { m: new Figure("mina"), j: new Figure("jo") }; this.S.add(this.figs.m.obj, this.figs.j.obj); this.ghosts = [];
    this.balls = []; this.asp = 16 / 9;
  }
  set(k) {
    if (this.sets[k]) return this.sets[k];
    let g;
    if (k === "bridge") { g = TW.bridge(); g.birds = TW.gulls(9); g.birds.forEach((b) => g.add(b)); }
    else if (k === "station") g = this.dressStation(TW.station());
    else if (k === "sea") { g = new T.Group(); const s = TW.seafront(); g.tiles = Array.from({ length: 5 }, () => { const q = copy(s); g.add(q); return q; }); const w = TW.seaworld(); g.world = w; g.wheel = w.wheel; g.add(w); g.birds = TW.gulls(14); g.birds.forEach((b) => g.add(b)); }
    else if (k === "void") g = new T.Group();
    else { TW.signs.length = 0; const s = TW.chunk(k, { brick: 11, pastel: 5, shops: 23 }[k]); for (const q of TW.signs) { const m = letters(plain(q.t), { size: 0.62, depth: 0.03, front: q.c, side: q.c, track: 0.05, keep: 0 }); m.position.set(q.x * q.sd - q.sd * 0.02, q.y + 0.04, q.z); m.rotation.y = (-q.sd * Math.PI) / 2; m.userData.side = q.sd; m.userData.sign = 1; s.add(m); } if (k !== "shops") { const m = letters(plain("SLOW"), { size: 2.0, depth: 0, front: "#f6f1e2", flat: true, keep: 0 }); m.scale.set(0.42, 1.25, 1); m.position.set(1.62, 0.012, 34); m.rotation.order = "YXZ"; m.rotation.set(-Math.PI / 2, Math.PI, 0); s.add(m); } g = new T.Group(); g.tiles = [s, copy(s), copy(s)]; g.tiles.forEach((q) => g.add(q)); g.len = TW.CH; }
    this.sets[k] = g; this.S.add(g); return g;
  }
  dressStation(g) {
    const c = new T.Group(), b = new Build(); b.still(); const f = (z0, z1, s) => { b.tube([[0, 0, z0], [0, 0, z1]], 0.44, "#1c1b22", 0, 28); };
    f(-0.1, 0.1); for (const s of [-1, 1]) { b.tube([[0, 0, s * 0.1], [0, 0, s * 0.108]], 0.385, "#fffdf0", M.glow, 28); for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6, r0 = i % 3 ? 0.32 : 0.28; b.tube([[Math.sin(a) * r0, Math.cos(a) * r0, s * 0.112], [Math.sin(a) * 0.36, Math.cos(a) * 0.36, s * 0.112]], i % 3 ? 0.009 : 0.016, "#1c1b22", M.glow, 4); } } c.add(b.mesh()); c.position.set(0.1, 3.05, 5.5);
    c.hands = [[0.2, 0.018], [0.31, 0.012], [0.33, 0.006]].flatMap(([l, w], i) => [-1, 1].map((s) => { const q = new Build(); q.still(); q.box(-w, -0.05, s * 0.118 - 0.003, w, l, s * 0.118 + 0.003, i === 2 ? "#e0202c" : "#1c1b22", M.glow); const m = q.mesh(false); m.k = i; m.s = s; c.add(m); return m; })); g.add(c); g.clock = c;
    const sg = (t, x, y, z, ry, size, front) => { const m = letters(plain(t), { size, depth: 0.01, front, side: front, track: 0.03 }); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m; };
    for (const z of [-34, 38]) { sg("SALTWICK", -1.02, 1.42, z + 1.35, Math.PI / 2, 0.42, "#fffdf0"); sg("SALTWICK", -1.24, 1.42, z + 1.35, -Math.PI / 2, 0.42, "#fffdf0"); }
    { const q = new Build(); q.still(); q.box(-3.4, 2.7, -7.06, -1.2, 3.45, -6.94, "#17161c"); q.box(-3.3, 3.45, -7.02, -3.24, 4.1, -6.98, "#1c1b22"); q.box(-1.36, 3.45, -7.02, -1.3, 4.1, -6.98, "#1c1b22"); g.add(q.mesh()); for (const s of [1, -1]) { const a = sg("05:12", -2.3, 3.1, s > 0 ? -6.93 : -7.07, s > 0 ? 0 : Math.PI, 0.3, "#ffb21a"); const e = sg("DEPARTED", -2.3, 2.79, s > 0 ? -6.93 : -7.07, s > 0 ? 0 : Math.PI, 0.26, "#ffb21a"); } }
    return g;
  }
  ghost(i) { while (this.ghosts.length <= i) { const f = new Figure("jo"); this.S.add(f.obj); this.ghosts.push(f); } return this.ghosts[i]; }
  ball(i) { if (!this.ballG) { const b = new Build(); b.still(); b.ball(0, 0, 0, 1, "#ffdc00", 17, 16); this.ballG = b.geo(); } while (this.balls.length <= i) { const m = inst(this.ballG); this.S.add(m); this.balls.push(m); } return this.balls[i]; }
  type(key, make) { let m = this.types.get(key); if (!m) { m = make(); this.types.set(key, m); this.S.add(m); } this.live.push(m); m.visible = true; return m; }
  view(s, S, target) {
    const { cam } = this;
    for (const k in this.sets) this.sets[k].visible = false;
    for (const m of this.types.values()) m.visible = false;
    for (const f of this.ghosts) f.obj.visible = false;
    for (const b of this.balls) b.visible = false;
    apply(s.pal, S.t); G.uStep.value = S.st; G.uBeat.value = S.beat;
    const g = this.set(s.set || "brick"); g.visible = true;
    const c = s.cam; cam.fov = c.fov || 40; cam.aspect = this.asp; cam.up.set(Math.sin(c.roll || 0), Math.cos(c.roll || 0), 0); if (c.up) cam.up.set(...c.up); cam.position.set(...c.p); cam.lookAt(V3(c.t)); if (c.roll && !c.up) { cam.up.set(0, 1, 0); cam.lookAt(V3(c.t)); cam.rotateZ(c.roll); } cam.near = c.near || 0.05; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    if (g.tiles) { const L = g.len || TW.PL, n = g.tiles.length, k0 = Math.floor((s.cz ?? cam.position.z) / L) - (n >> 1) + (n > 3 ? 1 : 0); g.tiles.forEach((q, i) => { q.position.z = (k0 + i) * L; }); if (g.world) { g.world.position.z = Math.floor(cam.position.z / L) * L * 0; } }
    if (s.wz !== undefined && g.world) g.world.position.z = s.wz;
    g.traverse((m) => { if (m.userData.side) m.visible = s.hide !== 2 && !(m.userData.sign && s.signs === false) && m.userData.side !== s.hide; if (m.userData.car) m.visible = s.cars !== false; });
    if (g.open) { const q = s.bridge || {}; g.open(q.open ?? 0.9); g.bars(q.bars ?? 0); g.ship.position.set(q.ship ?? -500, -4.3 + 0.1 * Math.sin(S.t * 1.3), 0); g.lights.forEach((l) => (l.visible = q.lights ?? true)); }
    if (g.clock) { const q = 5 * 3600 + 600 + (s.clock ?? S.t), h = (q / 43200) * 6.28319, m = ((q % 3600) / 3600) * 6.28319, sc = (Math.floor(q % 60) / 60) * 6.28319; for (const n of g.clock.hands) n.rotation.z = -n.s * [h, m, sc][n.k]; }
    if (g.fence) g.fence.visible = s.fence !== false;
    if (g.wheel) g.wheel.rotation.z = S.t * 0.12 * (s.wheel || 1);
    if (g.birds) g.birds.forEach((b, i) => { b.visible = s.birds !== null; if (!b.visible) return; const [a, e, f, h] = b.r, o = s.birds || { x: 9, y: 5, z: (s.m ? s.m.z : 0) + 14, r: 9 }, an = S.t * (0.25 + 0.2 * a) + e * 6.283; b.position.set(o.x + Math.cos(an) * o.r * (0.5 + f), o.y + h * 5 + Math.sin(S.t + a * 9) * 0.6, o.z + Math.sin(an) * o.r * (0.6 + a)); b.rotation.set(0, -an, 0.3); b.scale.setScalar(1.5); for (const w of b.w) w.rotation.z = w.s * (0.15 + 0.55 * Math.sin(S.t * (5 + 3 * a) + e * 9)) * (Math.sin(S.t * 0.8 + e * 20) > -0.2 ? 1 : 0.15); });
    G.uHop.value.set(...(s.hop || [0, 0, 0, 0]));
    const fw = V3(c.t).sub(cam.position).setY(0).normalize(), rt = new T.Vector3(-fw.z, 0, fw.x), kd = G.uKey.value, side = s.fs ?? (kd.dot(rt) >= 0 ? 1 : -1);
    for (const k of ["m", "j"]) { const f = this.figs[k], q = s[k]; f.obj.visible = !!q; if (q) this.pose(f, q, s, fw, rt, side); }
    (s.ghosts || []).forEach((q, i) => { const f = this.ghost(i); f.obj.visible = true; this.pose(f, q, s, fw, rt, side); });
    (s.balls || []).forEach((q, i) => { const m = this.ball(i); m.visible = true; m.position.set(q.x, q.y, q.z); m.rotation.set(q.rx || 0, q.ry || 0, q.rz || 0); const sq = q.sq || 0; m.scale.set(q.r * (1 + sq * 0.5), q.r * (1 - sq), q.r * (1 + sq * 0.5)); });
    this.live = []; this.hud.position.copy(cam.position); this.hud.quaternion.copy(cam.quaternion); this.hud.updateMatrixWorld();
    for (const q of s.type || []) { const m = this.type(q.key, q.make); if (q.hud) { const [x, y, D, r = 0, ry = 0, z = 1] = q.hud, k = Math.tan((cam.fov * Math.PI) / 360) * D; if (m.parent !== this.hud) this.hud.add(m); m.position.set(x * k * (q.fit === 0 ? 1 : this.asp / 1.7778), y * k, -D); m.rotation.set(0, ry, r); m.scale.setScalar(k * z * (q.fit === 0 ? 1 : Math.min(1, this.asp / 1.7778))); } else { if (q.leaf !== undefined) { const L = g.leaf[q.leaf]; if (m.parent !== L) L.add(m); } m.position.set(...q.p); m.rotation.order = "YXZ"; m.rotation.set(...(q.r || [0, 0, 0])); Array.isArray(q.s) ? m.scale.set(...q.s) : m.scale.setScalar(q.s || 1); } }
    (s.extra || []).forEach((q) => { let m = this.types.get(q.key); if (!m) { m = q.make(); this.types.set(q.key, m); this.S.add(m); } m.visible = true; q.set && q.set(m); });
    const foc = s.focus ? V3(s.focus) : s.m ? new T.Vector3(s.m.x || 0, 1, s.m.z) : V3(c.t);
    if (s.pal.lamp) { const k = Math.round(foc.z / 15); let best = null, bd = 1e9; for (let i = k - 1; i <= k + 1; i++) { if (i * 15 > s.pal.cut) continue; const lx = (Math.abs(i) % 2 ? -1 : 1) * 3.7, d = Math.abs(i * 15 - foc.z); if (d < bd) { bd = d; best = [lx, 5.6, i * 15]; } } if (best) G.uKey.value.set(best[0] - foc.x, best[1] - 0.8, best[2] - foc.z).normalize(); }
    this.ink.view(this.S, cam, target, { focus: foc, span: s.span || 15, line: s.line, weight: s.weight });
  }
  pose(f, q, s, fw, rt, side) {
    f.apply({ ...q.P, x: q.x || 0, y: q.y || 0, z: q.z || 0, yaw: q.yaw || 0, pitch: q.pitch || 0, roll: q.roll || 0 }); f.face.set(q.face || {});
    const L = f.u.uFigL.value; if (s.pal.lamp || q.fl === 0) L.w = 0; else { L.set(0, 0, 0, 1); const d = rt.clone().multiplyScalar(side * 0.75).addScaledVector(fw, -(q.fl ?? 0.62)); L.set(d.x, 0.62, d.z, 1); const l = Math.hypot(L.x, L.y, L.z); L.x /= l; L.y /= l; L.z /= l; }
    f.tint(q.tint); f.u.uFlat.value = q.flat || 0; f.hull.visible = q.hull !== 0; f.u.uHull.value = q.hull ?? 1;
  }
}
