import { T, I, M, Pool, Led, textTex, box, cap, cyl, disc, frame, geo, hose, lathe, lathes, mk, plane, rb, shape, sph, tor, tube } from "./kit.js";
import { mat } from "./gfx.js";
import { D, S16, clamp, deg, hit, idx, kick, mix, out, rnd, smooth } from "./song.js";
const PI = Math.PI;

const SHOE = [
  [rb(0.44, 0.14, 0.82, 0.06), I.WHITE, [0, 0.07, 0.14]],
  [rb(0.38, 0.26, 0.44, 0.1), I.RED, [0, 0.24, -0.02]],
  [sph(0.2), I.WHITE, [0, 0.15, 0.4], [0, 0, 0], [0.98, 0.86, 1.05]],
  [box(0.3, 0.035, 0.05), I.WHITE, [0, 0.33, 0.2], [0.6, 0, 0]],
  [box(0.3, 0.035, 0.05), I.WHITE, [0, 0.28, 0.27], [0.6, 0, 0]],
  [cyl(0.15, 0.17, 0.12, 20), I.WHITE, [0, 0.4, -0.04]],
];
const GLOVE = [
  [sph(0.21), I.WHITE, [0, 0.12, 0], [0, 0, 0], [1, 1, 0.82]],
  [cap(0.062, 0.12), I.WHITE, [-0.12, 0.27, 0.03], [0.2, 0, 0.2]],
  [cap(0.066, 0.14), I.WHITE, [0, 0.3, 0.03], [0.2, 0, 0]],
  [cap(0.062, 0.12), I.WHITE, [0.12, 0.27, 0.03], [0.2, 0, -0.2]],
  [cap(0.066, 0.1), I.WHITE, [-0.2, 0.1, 0.08], [0.3, 0, 0.9]],
  [tor(0.13, 0.05), I.WHITE, [0, -0.05, 0], [PI / 2, 0, 0]],
];
let shoeG, gloveG;
export class Limbs {
  constructor(par, o) {
    this.o = o;
    this.par = par;
    shoeG ??= geo(SHOE);
    gloveG ??= geo(GLOVE);
    const one = (g) => {
      const m = new T.Mesh(g, mat());
      m.frustumCulled = false;
      m.rotation.order = "YXZ";
      return m;
    };
    this.leg = [0, 1].map(() => ({ h: hose(I.BLACK, 0.085), e: one(shoeG) }));
    this.arm = [0, 1].map(() => ({ h: hose(I.BLACK, 0.075), e: one(gloveG) }));
    for (const l of [...this.leg, ...this.arm]) par.add(l.h, l.e);
  }
  legs(show, hip, f, spread = this.o.hip, k = 1) {
    this.leg.forEach((l, i) => {
      const s = i ? 1 : -1;
      l.h.visible = l.e.visible = show;
      if (!show) return;
      const q = f[i], x = s * (spread + q[0]), y = q[1], z = q[2], hx = s * this.o.hip, a = q[3] || 0, w = (q[4] || 0) * s;
      l.e.position.set(x, y, z);
      l.e.rotation.set(a, s * 0.22 + w, 0);
      l.e.scale.setScalar(k);
      const ay = y + 0.36 * k * Math.cos(a), az = z - 0.36 * k * Math.sin(-a) * 0.6;
      const len = Math.hypot(x - hx, ay - hip, az), slack = Math.max(0, this.o.leg - len);
      l.h.set([hx, hip, 0], [(hx + x) / 2 + s * (0.12 + slack * 0.35), (hip + ay) / 2 + 0.05, az / 2 + 0.16 + slack * 0.95], [x, ay, az]);
    });
  }
  arms(show, y, h, k = 1) {
    this.arm.forEach((l, i) => {
      const s = i ? 1 : -1;
      l.h.visible = l.e.visible = show;
      if (!show) return;
      const q = h[i], sx = s * this.o.sh, x = s * (this.o.sh + q[0]), hy = y + q[1], z = q[2] + (this.o.sz || 0);
      l.e.position.set(x, hy, z);
      l.e.rotation.set(q[3] || 0, q[5] || 0, (q[4] || 0) * -s);
      l.e.scale.set(k * -s, k, k);
      const len = Math.hypot(x - sx, hy - y, z - (this.o.sz || 0)), slack = Math.max(0, (this.o.armL || 1.25) - len);
      l.h.set([sx, y, this.o.sz || 0], [(sx + x) / 2 + s * (0.16 + slack * 0.6), (hy + y) / 2 - 0.12 - slack * 0.75, (z + (this.o.sz || 0)) / 2 + 0.05], [x, hy - 0.05, z]);
    });
  }
}
const HK = [
  [[0, 0, 0.05], [0.02, 0.62, 1.02, -0.75]],
  [[0.02, 0.42, -0.25, 0.7], [-0.42, 0, 0.28, 0, -0.35]],
  [[0.02, 0.62, 1.02, -0.75], [0, 0, 0.05]],
  [[-0.42, 0, 0.28, 0, -0.35], [0.02, 0.42, -0.25, 0.7]],
  [[0, 0, 0], [0.62, 0.1, 0.5, -0.65, 0.5]],
  [[0.05, 0.5, 0, 0.5], [0, 0, 0]],
  [[0.62, 0.1, 0.5, -0.65, 0.5], [0, 0, 0]],
  [[0.12, 0.42, 0.1, 0.35], [0.12, 0.42, 0.1, 0.35]],
];
const lerpA = (a, b, t) => [0, 1, 2, 3, 4].map((i) => mix(a[i] || 0, b[i] || 0, t));
export function hakken(p, o = 0) {
  const s = p / 2 + o, k = Math.floor(s), f = out((s - k) / 0.55, 2.4), A = HK[((k % 8) + 8) % 8], B = HK[(((k + 1) % 8) + 8) % 8];
  const pr = HK[(((k - 1) % 8) + 8) % 8];
  const feet = [0, 1].map((i) => lerpA(pr[i], A[i], f));
  const on = 1 - (p / 4 - Math.floor(p / 4)), sw = Math.sin((p / 8) * PI * 2);
  return { feet, bob: -0.17 * Math.pow(on, 2) + 0.07, yaw: 0.24 * sw, lean: 0.09 * sw, hands: [0, 1].map((i) => { const q = Math.sin((p / 8) * PI * 2 + i * PI); return [0.3 + 0.1 * q, 0.35 + 0.42 * q, 0.62 - 0.25 * q, -0.6, 0.15]; }), B };
}

const FOOD = {
  box: () => mk([
    [frame([-0.66, 0, 1.32, 0.46, 0.05], null, 0.86, 0.02), I.RED, [0, 0, -0.43]],
    [rb(1.36, 0.05, 0.94, 0.02), I.BLACK, [0, 0.47, 0]],
    [rb(0.6, 0.2, 0.78, 0.08), I.WHITE, [-0.32, 0.53, 0]],
    [sph(0.1), I.RED, [-0.32, 0.65, 0.05]],
    [rb(0.03, 0.2, 0.78, 0.01), I.GREEN, [0.01, 0.56, 0], [0, 0, 0.08]],
    [rb(0.2, 0.17, 0.32, 0.05), I.YEL, [0.18, 0.55, 0.2], [0, 0.2, 0]],
    [rb(0.2, 0.17, 0.32, 0.05), I.YEL, [0.42, 0.55, 0.22], [0, -0.15, 0]],
    [tor(0.045, 0.014), I.ORANGE, [0.18, 0.55, 0.37], [0, 0.2, 0]],
    [tor(0.045, 0.014), I.ORANGE, [0.4, 0.55, 0.39], [0, -0.15, 0]],
    [new T.IcosahedronGeometry(0.16, 1), I.BROWN, [0.2, 0.6, -0.12], [0.4, 0.2, 0], [1.1, 0.9, 1]],
    [new T.IcosahedronGeometry(0.17, 1), I.BROWN, [0.47, 0.6, -0.2], [0.1, 0.7, 0.3], [1, 0.95, 1.1]],
  ]),
};
export class Bento {
  constructor() {
    this.g = new T.Group();
    this.b = new T.Group();
    this.g.add(this.b);
    this.box = FOOD.box();
    this.b.add(this.box);
    this.eyes = [-1, 1].map((s) => {
      const w = mk([[sph(0.13, 20, 12), I.WHITE, [0, 0, 0], [0, 0, 0], [1, 1, 0.28]]], { flat: true, nocast: true }), p = mk([[sph(0.062, 16, 10), I.BLACK, [0, 0, 0], [0, 0, 0], [1, 1, 0.35]]], { flat: true, nocast: true }), b = mk([[cap(0.022, 0.16), I.BLACK, [0, 0, 0], [0, 0, PI / 2]]], { flat: true, nocast: true });
      this.b.add(w, p, b);
      return { w, p, b, s };
    });
    this.mouth = mk([[sph(0.1, 20, 12), I.BLACK, [0, 0, 0], [0, 0, 0], [1, 1, 0.2]]], { flat: true, nocast: true });
    this.tongue = mk([[sph(0.06, 16, 10), I.RED, [0, 0, 0], [0, 0, 0], [1.1, 0.7, 0.3]]], { flat: true, nocast: true });
    this.swe = [0, 1, 2].map(() => mk([[lathe([[0, -0.05], [0.03, -0.04], [0.048, -0.01], [0.046, 0.02], [0.026, 0.07], [0, 0.13]], 18), I.SKY]], { flat: true, nocast: true }));
    this.b.add(this.mouth, this.tongue, ...this.swe);
    this.limbs = new Limbs(this.g, { hip: 0.32, leg: 0.75, sh: 0.66, armL: 0.6, sz: 0.2 });
    this.limbs.leg.forEach((l) => l.h.material.uniforms.uR.value.set(0.05, 0.05));
    this.limbs.arm.forEach((l) => l.h.material.uniforms.uR.value.set(0.045, 0.045));
  }
  pose(o = {}) {
    const { x = 0, y = 0, z = 0, ry = 0, rz = 0, rx = 0, s = 1, sq = 0, eye = 1, look = [0, 0], mouth = 0.3, brow = 0, sweat = 0, char = 0, legs = null, hands = null, p = 0, glow = 0 } = o;
    this.g.visible = true;
    this.g.position.set(x, y, z);
    this.g.rotation.set(rx, ry, rz);
    this.g.scale.setScalar(s);
    const lift = legs ? 0.62 + (o.bob || 0) : 0;
    this.b.position.y = lift;
    this.b.scale.set(1 + sq * 0.5, 1 - sq, 1 + sq * 0.5);
    const lit = char > 0.5;
    for (const e of this.eyes) {
      const bl = rnd(Math.floor(p / 5) + 3) < 0.09 && !o.pin && eye > 0.5 && eye < 1.12 ? 0.12 : 1;
      e.w.position.set(e.s * 0.2, 0.27, 0.465);
      e.w.scale.set(1, Math.max(0.08, eye * bl), 1);
      e.p.position.set(e.s * 0.2 + look[0] * 0.055, 0.27 + look[1] * 0.055 * eye, 0.492);
      e.p.scale.set(o.pin ? 0.55 : 1, (o.pin ? 0.55 : 1) * Math.min(1, Math.max(0.1, eye * bl * 1.4)), 1);
      e.b.position.set(e.s * 0.2, 0.27 + 0.13 * eye + 0.075 + Math.abs(brow) * 0.02, 0.5);
      e.b.rotation.z = e.s * -brow * 0.5;
      e.b.visible = !lit;
    }
    this.mouth.position.set(0, 0.1, 0.462);
    this.mouth.scale.set(mix(0.75, 1.15, mouth), Math.max(0.14, mouth * 0.95), 1);
    this.tongue.visible = mouth > 0.5 && !lit;
    this.tongue.position.set(0, 0.1 - mouth * 0.05, 0.478);
    this.swe.forEach((w, i) => {
      w.visible = sweat > i * 0.3;
      const c = (p / 14 + i * 0.37) % 1;
      w.position.set([-0.47, 0.43, 0.52][i], 0.42 - c * 0.36, 0.5);
      w.scale.setScalar(0.9 * Math.min(1, c * 5) * (1 - smooth(c, 0.8, 1)));
    });
    this.box.material.uniforms.uChar.value = char;
    this.box.material.uniforms.uGlow.value = glow;
    this.limbs.legs(!!legs, lift + 0.03, legs || [[], []], 0.32, 0.62);
    this.limbs.arms(!!hands, lift + 0.26, hands || [[], []], 0.52);
  }
}

export class Magne {
  constructor() {
    this.g = new T.Group();
    this.r = new T.Group();
    this.g.add(this.r);
    const hole = [-1.62, 0.24, 2.34, 1.42, 0.12];
    this.body = mk([
      [frame([-1.8, 0, 3.6, 1.9, 0.2], hole, 1.86, 0.05), I.SHELL, [0, 0, -0.93]],
      [rb(3.1, 1.6, 0.1, 0.04), I.SHELL2, [0, 0.95, -0.98]],
      [rb(0.86, 1.62, 0.04, 0.02), I.SHELL2, [1.27, 0.95, 0.985]],
      [box(0.7, 0.05, 0.01), I.CHD, [-0.2, 1.93, -0.3], [PI / 2, 0, 0]],
      ...[-0.6, -0.3, 0, 0.3, 0.6].map((z) => [rb(0.012, 0.05, 0.16, 0.005), I.CHD, [1.86, 1.35, z * 0.9 - 0.1]]),
      ...[-0.6, -0.3, 0, 0.3, 0.6].map((z) => [rb(0.012, 0.05, 0.16, 0.005), I.CHD, [-1.86, 1.35, z * 0.9 - 0.1]]),
    ]);
    this.cav = mk([[box(2.36, 1.44, 1.78), I.CAV, [-0.45, 0.95, 0]]], { side: T.BackSide, nocast: true });
    this.btns = mk([
      [rb(0.7, 0.36, 0.1, 0.05), I.RED, [1.27, 0.94, 1.02]],
      ...[0, 1, 2, 3, 4, 5].map((i) => [rb(0.2, 0.14, 0.07, 0.03), I.WHITE, [1.03 + (i % 3) * 0.24, 0.62 - Math.floor(i / 3) * 0.19, 1.01]]),
      [cyl(0.105, 0.115, 0.1, 24), I.CHM, [1.27, 0.24, 1.03], [PI / 2, 0, 0]],
      [box(0.03, 0.09, 0.02), I.RED, [1.27, 0.28, 1.09]],
    ]);
    this.lab = mk([[plane(1, 1), I.WHITE]], { kind: 1, flat: true, nocast: true, mark: true });
    this.lab.position.set(1.27, 0.94, 1.075);
    this.led = new Led(0.76, 0.36, 40, 19);
    this.led.m.position.set(1.27, 1.48, 1.012);
    this.ledf = mk([[rb(0.84, 0.44, 0.03, 0.03), I.DARK, [1.27, 1.48, 0.99]]]);
    this.door = new T.Group();
    this.door.position.set(-1.72, 0, 0.99);
    this.door.add(
      mk([
        [frame([0, 0.13, 2.54, 1.64, 0.16], [0.25, 0.37, 2.0, 1.16, 0.1], 0.1, 0.025), I.DARK],
        [rb(0.07, 1.1, 0.09, 0.03), I.CHM, [2.4, 0.95, 0.19]],
        [rb(0.07, 0.07, 0.1, 0.02), I.CHM, [2.4, 1.42, 0.13]],
        [rb(0.07, 0.07, 0.1, 0.02), I.CHM, [2.4, 0.48, 0.13]],
      ]),
    );
    this.glass = mk([[plane(2.02, 1.18), I.DARK, [1.25, 0.95, 0.03]]], { kind: 3, grid: [62, 36], flat: true, side: T.DoubleSide, nocast: true });
    this.shine = mk([[shape([[0.42, 0.62], [0.62, 0.62], [1.02, 1.4], [0.82, 1.4]], 0), I.WHITE, [0, 0, 0.06]], [shape([[0.72, 0.62], [0.78, 0.62], [1.18, 1.4], [1.12, 1.4]], 0), I.WHITE, [0, 0, 0.06]]], { flat: true, nocast: true, side: T.DoubleSide });
    this.door.add(this.glass, this.shine);
    this.plate = mk([
      [lathe([[0, 0], [0.86, 0], [0.98, 0.07], [0.98, 0.1], [0.84, 0.035], [0, 0.035]], 48), I.CREAM],
      [tor(0.6, 0.012), I.BREAD, [0, 0.036, 0], [PI / 2, 0, 0]],
      ...[0, 1, 2, 3].map((i) => [box(0.24, 0.012, 0.03), I.BREAD, [Math.cos((i * PI) / 2) * 0.74, 0.038, Math.sin((i * PI) / 2) * 0.74], [0, (-i * PI) / 2, 0]]),
    ]);
    this.plate.position.set(-0.45, 0.28, 0);
    this.feet = mk([-1.35, 1.35].flatMap((x) => [-0.6, 0.6].map((z) => [cyl(0.13, 0.11, 0.12, 16), I.CHD, [x, -0.07, z]])));
    this.r.add(this.body, this.cav, this.btns, this.lab, this.ledf, this.led.m, this.door, this.plate, this.feet);
    this.wig = wig();
    this.wig.position.set(0, 1.93, 0);
    this.r.add(this.wig);
    this.limbs = new Limbs(this.g, { hip: 0.72, leg: 1.35, sh: 1.85, armL: 1.5, sz: 0.25 });
    this.stick = mk([[cyl(0.035, 0.018, 1.15, 10), I.RED, [0, 0.62, 0]], [cyl(0.037, 0.036, 0.16, 10), I.GOLD, [0, 0.16, 0]]]);
    this.g.add(this.stick);
  }
  label(s) {
    const { t, a } = textTex(s, "dela", 120), w = Math.min(0.6, 0.25 * a);
    this.lab.material.uniforms.uTex.value = t;
    this.lab.scale.set(w, w / a, 1);
  }
  pose(o = {}) {
    const { x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0, s = 1, sq = 0, st = 0, open = 0, on = 1, led = " ", scroll = null, legs = null, hands = null, bob = 0, spin = 0, wig = 0, btn = 0, stick = false, glow = null } = o;
    this.g.visible = true;
    this.g.position.set(x, y, z);
    this.g.rotation.set(rx, ry, rz);
    this.g.scale.setScalar(s);
    const lift = legs ? 1.02 + bob : 0.13;
    this.r.position.set(0, lift, 0);
    this.r.rotation.set(o.brx || 0, o.bry || 0, o.brz || 0);
    this.r.scale.set((1 + sq * 0.45) * (1 - st * 0.16), (1 - sq) * (1 + st), (1 + sq * 0.45) * (1 - st * 0.12));
    this.door.rotation.y = -open;
    this.cav.material.uniforms.uSwap.value.set(I.CAV, on ? I.CAV : I.DARK, -1, 0);
    this.cav.material.uniforms.uGlow.value = glow ?? (on ? 0.72 : 0.2);
    this.plate.rotation.y = spin;
    this.btns.position.z = -btn * 0.05;
    this.lab.position.z = 1.075 - btn * 0.05;
    this.feet.visible = !legs;
    this.wig.visible = wig > 0;
    if (wig) {
      this.wig.scale.set(1, wig, 1);
      this.wig.position.y = 1.93 + (o.wy || 0);
      this.wig.rotation.set(o.wr || 0, 0, o.wz || 0);
    }
    if (scroll == null) this.led.set(led);
    else this.led.scroll(led, scroll);
    this.limbs.legs(!!legs, lift + 0.05, legs || [[], []]);
    this.limbs.arms(!!hands, lift + 1.0 * (1 - sq) * (1 + st), hands || [[], []], 1.05);
    this.stick.visible = !!(stick && hands);
    if (this.stick.visible) {
      const e = this.limbs.arm[1].e;
      this.stick.position.copy(e.position);
      this.stick.position.y += 0.12;
      this.stick.position.z += 0.12;
      this.stick.rotation.set(o.sr?.[0] ?? 0.5, 0, o.sr?.[1] ?? -0.4);
    }
  }
}
function wig() {
  const L = [[sph(1, 30, 16), I.GOLD, [0, 0.06, -0.05], [0, 0, 0], [1.72, 0.86, 0.92]]];
  for (const s of [-1, 1]) L.push([sph(1, 20, 12), I.GOLD, [s * 1.72, -0.12, -0.02], [0, 0, 0], [0.5, 0.62, 0.72]]);
  for (let i = 0; i < 120; i++) {
    const a = rnd(i) * PI * 2, el = 0.12 + rnd(i + 40) * 1.25, w = (rnd(i + 130) - 0.5) * 1.1, r = 1 + rnd(i + 77) * 0.12;
    const pt = (a, e, k) => [Math.cos(a) * Math.cos(e) * 1.74 * k, 0.06 + Math.sin(e) * 0.88 * k, -0.05 + Math.sin(a) * Math.cos(e) * 0.95 * k];
    const lift = 0.14 + rnd(i + 11) * 0.34;
    L.push([tube([pt(a, el + 0.5, r), pt(a + w * 0.3, el + 0.2, r + lift * 0.7), pt(a + w * 0.55, el - 0.12, r + lift), pt(a + w * 0.5, el - 0.45, r + lift * 0.55), pt(a + w * 0.8, el - 0.72, r + lift * 1.15)], 0.058, 22), I.GOLD]);
  }
  for (const s of [-1, 1]) for (let i = 0; i < 12; i++) {
    const z = (rnd(i + 21) - 0.45) * 1.3, d = 0.4 + rnd(i + 31) * 0.75, x = 1.82 + rnd(i + 5) * 0.3;
    L.push([tube([[s * 1.5, 0.35, z], [s * (x + 0.2), 0.1, z], [s * (x + 0.05), -d * 0.5, z + 0.1], [s * (x + 0.28), -d * 0.8, z + 0.05], [s * (x + 0.5), -d * 0.62, z]], 0.058, 22), I.GOLD]);
  }
  for (let i = 0; i < 7; i++) L.push([tube([[-1.35 + i * 0.45, 0.5, 0.72], [-1.2 + i * 0.45, 0.3, 1.02], [-1.38 + i * 0.46, 0.02, 1.1], [-1.2 + i * 0.46, -0.16 - 0.1 * (i % 2), 1.16]], 0.058, 18), I.GOLD]);
  return mk(L);
}

const KETTLE = [
  [lathe([[0, 0], [0.55, 0], [0.63, 0.03]]), I.CHM], [lathes([[0.63, 0.03], [0.69, 0.16], [0.66, 0.36], [0.55, 0.56], [0.4, 0.71], [0.3, 0.78]]), I.CHM, [0, 0, 0], [0, 0, 0], 1, true],
  [lathe([[0, 0.84], [0.1, 0.84], [0.3, 0.78], [0.3, 0.74]]), I.CHM],
  [sph(0.075), I.BLACK, [0, 0.9, 0]],
  [tube([[0.52, 0.28, 0], [0.78, 0.4, 0], [0.86, 0.68, 0], [1.02, 0.84, 0]], 0.09, 18), I.CHM],
  [lathe([[0.1, 0], [0.16, 0.1]], 20), I.RED, [1.0, 0.8, 0], [0, 0, -0.75]],
  [tube([[-0.42, 0.62, 0], [-0.44, 1.12, 0], [0, 1.32, 0], [0.44, 1.12, 0], [0.42, 0.62, 0]], 0.05, 24), I.BLACK],
];
const LOAF = [
  [cap(0.2, 1.55), I.BREAD, [0, 1.0, 0], [0, 0, 0], [1, 1, 0.85]],
  ...[0.45, 0.8, 1.15, 1.5].map((y) => [cap(0.045, 0.2), I.CREAM, [0, y, 0.155], [0, 0, 0.95], [1, 1, 0.5]]),
  [cyl(0.17, 0.26, 0.12, 20), I.RED, [0, 0.06, 0]],
];
const KNIFE = [
  [shape([[-0.5, 0.09], [-0.5, -0.09], ...Array.from({ length: 13 }, (_, i) => [-0.44 + i * 0.075, i % 2 ? -0.1 : -0.065]), [0.56, 0.0], [0.5, 0.09]], 0.03), I.CHL, [0, 0, -0.015]],
  [rb(0.34, 0.14, 0.1, 0.045), I.RED, [-0.66, 0, 0]],
  [sph(0.02, 8, 6), I.CREAM, [-0.58, 0, 0.05]],
  [sph(0.02, 8, 6), I.CREAM, [-0.74, 0, 0.05]],
];
const POT = [
  [lathe([[0, 0], [0.6, 0], [0.68, 0.06], [0.7, 0.62], [0.75, 0.66], [0.7, 0.68], [0.64, 0.64], [0.62, 0.1], [0, 0.08]]), I.TEAL],
  [tor(0.13, 0.04, PI * 2, 18), I.BLACK, [0.8, 0.5, 0], [PI / 2, 0, 0]],
  [tor(0.13, 0.04, PI * 2, 18), I.BLACK, [-0.8, 0.5, 0], [PI / 2, 0, 0]],
];
const LID = [[lathe([[0, 0.17], [0.25, 0.15], [0.55, 0.07], [0.72, 0], [0.7, -0.03], [0, -0.02]]), I.CHM], [cyl(0.05, 0.05, 0.1, 14), I.BLACK, [0, 0.2, 0]], [sph(0.085), I.BLACK, [0, 0.27, 0]]];
const LADLE = [[cyl(0.03, 0.03, 1.2, 10), I.CHM, [0, 0.6, 0]], [sph(0.17, 20, 10), I.CHM, [0, 0, 0.1], [0, 0, 0], [1, 0.8, 1]]];
const RICEB = [[rb(1.25, 0.72, 1.15, 0.24, 4), I.SHELL, [0, 0.38, 0]], [rb(0.5, 0.26, 0.05, 0.05), I.PINK, [0, 0.34, 0.575]], [cyl(0.07, 0.07, 0.05, 16), I.RED, [0, 0.34, 0.61], [PI / 2, 0, 0]], [cyl(0.46, 0.46, 0.06, 30), I.CHD, [0, 0.73, 0]], [sph(0.42, 24, 12), I.WHITE, [0, 0.66, 0], [0, 0, 0], [1, 0.45, 1]]];
const RICEL = [[rb(1.25, 0.3, 1.15, 0.14, 4), I.SHELL, [0, 0.13, 0.575]], [cyl(0.12, 0.12, 0.04, 18), I.CHD, [0, 0.29, 0.4]], [rb(0.3, 0.07, 0.12, 0.03), I.PINK, [0, 0.1, 1.17]]];
const TOASTERB = [[rb(1.35, 0.86, 0.78, 0.2, 4), I.RED, [0, 0.5, 0]], [box(1.0, 0.03, 0.14), I.BLACK, [0, 0.93, 0.15]], [box(1.0, 0.03, 0.14), I.BLACK, [0, 0.93, -0.15]], [rb(1.2, 0.1, 0.7, 0.04), I.BLACK, [0, 0.07, 0]], [rb(0.08, 0.4, 0.05, 0.02), I.BLACK, [0.69, 0.55, 0]], [cyl(0.09, 0.09, 0.06, 18), I.CREAM, [0.3, 0.35, 0.4], [PI / 2, 0, 0]], [rb(0.5, 0.05, 0.03, 0.01), I.CREAM, [-0.25, 0.35, 0.39]], [rb(0.5, 0.05, 0.03, 0.01), I.CREAM, [-0.25, 0.47, 0.39]]];
const TOAST = [[frame([-0.4, 0, 0.8, 0.78, 0.18], null, 0.09, 0.015), I.BROWN, [0, 0, -0.045]], [frame([-0.33, 0.07, 0.66, 0.64, 0.14], null, 0.15, 0), I.CREAM, [0, 0, -0.075]]];
const BLEND = [[lathe([[0, 0], [0.5, 0], [0.52, 0.08], [0.4, 0.45], [0.34, 0.5], [0, 0.5]]), I.ORANGE], [cyl(0.08, 0.08, 0.06, 18), I.CREAM, [0, 0.22, 0.48], [PI / 2 - 0.3, 0, 0]]];
const JARB = [[lathe([[0, 0.02], [0.32, 0.02], [0.48, 1.0]]), I.CHL]];
const LIQ = [[cyl(0.45, 0.31, 1, 30), I.RED, [0, 0.5, 0]]];
const JAR = [[shape([[-0.12, 0.14], [-0.06, 0.14], [-0.1, 0.9], [-0.19, 0.9]], 0), I.WHITE, [0, 0, 0.345], [0.16, 0, 0]], [cyl(0.5, 0.5, 0.12, 30), I.BLACK, [0, 1.05, 0]], [cyl(0.2, 0.24, 0.1, 20), I.BLACK, [0, 1.15, 0]], [tube([[0.42, 0.85, 0], [0.78, 0.85, 0], [0.78, 0.3, 0], [0.36, 0.22, 0]], 0.055, 20), I.SKY]];
const FISH = [[sph(0.3, 24, 14), I.WHITE, [0, 0, 0], [0, 0, 0], [1.3, 0.75, 0.42]], [sph(0.2, 20, 12), I.BROWN, [0.02, -0.02, 0], [0, 0, 0], [1.42, 0.76, 0.68]], [shape([[-0.32, 0], [-0.66, 0.24], [-0.58, 0], [-0.66, -0.24]], 0.07), I.WHITE, [0, 0, -0.035]], [cyl(0.085, 0.1, 0.16, 16), I.RED, [0.44, 0, 0], [0, 0, -PI / 2]], [sph(0.045, 12, 8), I.BLACK, [0.22, 0.07, 0.115]]];
const GLASSW = [[lathe([[0, 0], [0.19, 0], [0.25, 0.66]], 28), I.CHL]];
const GLASSF = [[tor(0.25, 0.014, PI * 2, 30), I.WHITE, [0, 0.66, 0], [PI / 2, 0, 0]], [shape([[-0.13, 0.08], [-0.09, 0.08], [-0.12, 0.58], [-0.17, 0.58]], 0), I.WHITE, [0, 0, 0.195], [0.09, 0, 0]]];
const WATER = [[cyl(0.205, 0.18, 1, 24), I.SKY, [0, 0.5, 0]]];
const SHAK = [[lathe([[0, 0], [0.2, 0], [0.22, 0.04], [0.17, 0.44], [0, 0.44]], 24), I.WHITE], [lathe([[0.212, 0.1], [0.216, 0.1], [0.195, 0.28], [0.19, 0.28]], 24), I.RED], [cyl(0.2, 0.2, 0.09, 24), I.CHM, [0, 0.48, 0]], [lathe([[0.18, 0.52], [0.15, 0.6], [0.08, 0.65], [0, 0.66]], 24), I.CHL], ...[0, 1, 2, 3, 4].map((i) => [sph(0.018, 8, 6), I.BLACK, [Math.cos(i * 1.257) * 0.085, 0.635, Math.sin(i * 1.257) * 0.085]]), [sph(0.018, 8, 6), I.BLACK, [0, 0.66, 0]]];
const NOTE = [[sph(0.2, 18, 12), I.BLACK, [0, 0, 0], [0, 0, 0.45], [1.25, 0.9, 0.55]], [box(0.05, 0.95, 0.05), I.BLACK, [0.2, 0.5, 0]]];
const FLAG = [[shape([[0, 0], [0.34, -0.36], [0.27, -0.62], [0.24, -0.36], [0, -0.2]], 0.04), I.BLACK, [0.2, 0.97, -0.02]]];
const XN = [[box(0.44, 0.09, 0.09), I.BLACK, [0, 0, 0], [0, 0, 0.785]], [box(0.44, 0.09, 0.09), I.BLACK, [0, 0, 0], [0, 0, -0.785]], [box(0.05, 0.95, 0.05), I.BLACK, [0.2, 0.55, 0]]];

export const FOODS = [
  [[rb(0.62, 0.52, 0.34, 0.16, 4), I.WHITE], [rb(0.3, 0.24, 0.37, 0.02), I.BLACK, [0, -0.16, 0]]],
  [[tube([[-0.45, -0.05, 0], [-0.25, 0.12, 0], [0.05, 0.14, 0], [0.32, 0, 0]], 0.15, 18), I.BREAD], [shape([[0.3, 0], [0.62, 0.2], [0.55, 0], [0.62, -0.18]], 0.06), I.RED, [0, 0, -0.03]]],
  [[cyl(0.09, 0.12, 0.34, 14), I.GREEN, [0, -0.18, 0]], [sph(0.2, 14, 10), I.GREEN, [0, 0.1, 0]], [sph(0.15, 12, 8), I.GREEN, [0.18, 0.06, 0]], [sph(0.15, 12, 8), I.GREEN, [-0.18, 0.06, 0]], [sph(0.14, 12, 8), I.GREEN, [0, 0.06, 0.18]]],
  [[rb(0.5, 0.36, 0.36, 0.08), I.YEL], [tor(0.09, 0.022), I.ORANGE, [0, 0, 0.185]]],
  [[new T.IcosahedronGeometry(0.28, 1), I.BROWN]],
  [[sph(0.17), I.RED]],
  [[cap(0.14, 0.3), I.PINK, [0, 0, 0], [0, 0, PI / 2]], [box(0.02, 0.2, 0.2), I.RED, [0.1, 0.05, 0]], [box(0.02, 0.2, 0.2), I.RED, [-0.08, 0.05, 0]]],
];

export function makeProps(scene) {
  const P = {};
  const add = (k, l, n, o) => {
    P[k] = new Pool(l, n, o);
    scene.add(P[k].m);
  };
  add("kettle", KETTLE, 8);
  add("loaf", LOAF, 20);
  add("knife", KNIFE, 20);
  add("pot", POT, 6);
  add("lid", LID, 8);
  add("ladle", LADLE, 6);
  add("riceb", RICEB, 6);
  add("ricel", RICEL, 6);
  add("toaster", TOASTERB, 3);
  add("toast", TOAST, 12);
  add("blend", BLEND, 3);
  add("jar", JAR, 3);
  add("jarb", JARB, 3, { side: T.BackSide, glow: 0.8 });
  add("liq", LIQ, 3);
  add("glv", GLOVE, 6);
  add("slv", [[cyl(0.1, 0.1, 1, 14), I.BLACK, [0, -0.5, 0]]], 6);
  add("fish", FISH, 12);
  add("glass", GLASSW, 8, { side: T.BackSide, glow: 0.6 });
  add("glassf", GLASSF, 8, { flat: true });
  add("water", WATER, 8);
  add("shak", SHAK, 4);
  add("note", NOTE, 90);
  add("flag", FLAG, 90);
  add("xn", XN, 60);
  add("puff", [[sph(1, 18, 12), I.WHITE]], 420, { nocast: true, glow: 0.55, blob: true });
  add("bit", [[box(1, 1, 1), I.BREAD]], 260);
  add("drop", [[sph(1, 10, 8), I.BROWN]], 90);
  add("bar", [[box(1, 1, 1), I.BLACK]], 120, { flat: true });
  add("soft", [[box(1, 1, 1), I.YEL]], 60, { flat: true, nocast: true });
  FOODS.forEach((f, i) => add("food" + i, f, 40));
  return P;
}

const E = (k, p, d) => hit(k, p, d);
export const puffs = (P, x, y, z, dx, dy, a, s = 1, n = 3, seed = 0, ink = -1) => {
  if (a > 0.7) return;
  n *= 2;
  for (let i = 0; i < n; i++) {
    const u = a / (0.45 + 0.25 * rnd(seed + i)), r = s * (0.1 + 0.15 * out(u * 2)) * (1 - smooth(u, 0.45, 1)) * (0.75 + 0.6 * rnd(seed + i * 3));
    if (r < 0.01) continue;
    const d = (0.15 + 0.95 * out(u)) * s * (0.55 + 0.35 * i / n + 0.25 * rnd(seed + i * 5));
    P.puff.add(M(x + dx * d + (rnd(seed + i * 7) - 0.5) * 0.4 * s * u, y + dy * d + (rnd(seed + i * 11) - 0.5) * 0.3 * s * u, z + (rnd(seed + i * 13) - 0.5) * 0.4 * s * u, 0, 0, 0, r), ink);
  }
};
export const act = {
  kettle(P, p, x, y, z, ry = 0, s = 1, src = "brs", i = 0, boil = 0) {
    const a = D[src], k = idx(a, p), e = a[k], ag = e ? (p - e[0]) * S16 : 9, v = e ? e[4] : 0, on = e && p < e[0] + e[1], h = Math.exp(-ag / 0.09) * 0.32 * v;
    const j = boil * (rnd(Math.floor(p * 2) + i * 9) - 0.5) * 0.14;
    P.kettle.add(M(x, y + h * s + Math.abs(j) * s, z, 0, ry, -0.35 * h + j + (on ? 0.12 : 0), s * (1 - h * 0.35), s * (1 + h * 0.6)));
    if (e) puffs(P, x + Math.cos(ry) * 1.1 * s, y + 0.95 * s + h * s, z - Math.sin(ry) * 1.1 * s, Math.cos(ry) * 0.7, 0.75, ag, s * (0.7 + v * 0.6), 3, e[0] * 3 + i);
  },
  loaf(P, p, x, y, z, ry, s, src, i = 0) {
    const a = D[src], k = idx(a, p), e = a[k], ag = e ? (p - e[0]) * S16 : 9, ln = e ? e[1] * S16 : 1, on = e && ag < ln + 0.05;
    const dir = k % 2 ? 1 : -1, u = clamp(ag / Math.max(0.06, Math.min(ln, 1.6))), tr = e && e[3] === 2;
    const bow = tr ? Math.sin(p * PI * 2 + i) * 0.16 : dir * (out(u, 2) - 0.5) * (e && e[1] > 3 ? 1.0 : 0.72);
    const c = Math.cos(ry), sn = Math.sin(ry), hy = 1.05 + (e ? (e[2] - 66) * 0.012 : 0), sw = on ? 0.1 * dir * out(u) : 0.04 * Math.sin(p / 8 + i);
    P.loaf.add(M(x, y, z, 0, ry, sw, s));
    const lx = bow, lz = 0.24;
    P.knife.add(M(x + (lx * c + lz * sn) * s, y + hy * s, z + (-lx * sn + lz * c) * s, 0, ry, -0.16 + sw, s));
    if (on && ag < 0.4) for (let q = 0; q < 2; q++) { const r = rnd(e[0] + i * 7 + q * 3), t = ag; P.bit.add(M(x + (c * (r - 0.5) * 0.6 + 0.4 * sn) * s + dir * t * 0.8, y + (hy + t * 1.3 - t * t * 7) * s, z + (0.4 * c + r * t * 1.6) * s, r * 6 + t * 9, r * 4, 0, 0.055 * s)); }
  },
  pot(P, p, x, y, z, s, i = 0, lad = true) {
    const a = D.timp, k = idx(a, p), e = a[k], ag = e ? (p - e[0]) * S16 : 9, tr = e && e[3] === 2 && p < e[0] + e[1], v = e ? e[4] : 0;
    const h = tr ? 0.1 + 0.1 * rnd(Math.floor(p * 2) + i) : Math.exp(-ag / 0.08) * 0.42 * v;
    P.pot.add(M(x, y, z, 0, 0, 0, s * (1 + h * 0.12), s * (1 - h * 0.18)));
    P.lid.add(M(x, y + (0.7 + h) * s, z, (rnd(k) - 0.5) * h, 0, (rnd(k + 5) - 0.5) * h * 1.6, s));
    if (lad) for (const q of [0, 1]) { const mine = tr ? Math.floor(p * 2) % 2 === q : k % 2 === q, w = mine ? Math.exp(-ag / 0.07) : 0; P.ladle.add(M(x + (q ? 0.45 : -0.45) * s, y + (1.25 - 0.2 * w + (mine ? 0 : 0.35)) * s, z + 0.5 * s, -0.9 + (mine ? 0.3 * (1 - w) : -0.35), 0, q ? -0.5 : 0.5, s * 0.9)); }
    if (!tr && v > 0.4) puffs(P, x, y + 0.75 * s, z, rnd(k) - 0.5, 0.6, ag, s * 0.8, 3, k * 5 + i);
  },
  rice(P, p, x, y, z, ry, s, i = 0) {
    const a = D.tbn, k = idx(a, p), e = a[k], ag = e ? (p - e[0]) * S16 : 9, on = e && p < e[0] + e[1] - 0.6, o = on ? back(clamp(ag / 0.09)) : 1 - clamp((p - (e ? e[0] + e[1] - 0.6 : 0)) / 0.8);
    const h = Math.exp(-ag / 0.08) * 0.14;
    P.riceb.add(M(x, y, z, 0, ry, 0, s * (1 + h * 0.4), s * (1 - h)));
    const c = Math.cos(ry), sn = Math.sin(ry);
    P.ricel.add(M(x - 0.575 * sn * s, y + 0.74 * s, z - 0.575 * c * s, -1.0 * clamp(o, 0, 1.2), ry, 0, s));
    if (e) puffs(P, x, y + 0.9 * s, z, (rnd(k + i) - 0.5) * 0.8, 1, ag, s * 1.1, 4, k * 3 + i);
  },
  toaster(P, p, x, y, z, ry, s, i = 0, src = D.clap) {
    const k = idx(src, p), ag = k < 0 ? 9 : (p - src[k]) * S16, h = Math.exp(-ag / 0.07);
    P.toaster.add(M(x, y, z, 0, ry, 0, s * (1 + h * 0.12), s * (1 - h * 0.16)));
    const c = Math.cos(ry), sn = Math.sin(ry), T0 = 0.52, u = ag / T0;
    for (const q of [-1, 1]) {
      const up = u < 1 ? 5.2 * u * (1 - u) * 1.25 : 0, z0 = q * 0.15;
      P.toast.add(M(x + z0 * sn * s, y + (0.36 + up + 0.1 * (u > 1 ? 1 : 0)) * s, z + z0 * c * s, 0, ry, up ? q * u * PI * 2 * (k % 2 ? 1 : -1) * (u < 1 ? 1 : 0) : 0, s * 0.95));
    }
  },
  blend(P, p, x, y, z, ry, s) {
    const a = D.scr, k = idx(a, p), e = a[k], on = e && p < e[0] + e[1], ag = e ? (p - e[0]) * S16 : 9, j = on ? (rnd(Math.floor(p * 4)) - 0.5) * 0.12 : 0, f = on ? mix(e[2], e[3], clamp((p - e[0]) / e[1])) : 72, st = on ? (f - 76) * 0.018 : 0;
    P.blend.add(M(x, y, z, 0, ry, j * 0.4, s));
    const jm = () => M(x + j * 0.3, y + 0.5 * s, z, 0, ry + j, j, s * (1 - st * 0.3), s * (1 + st)), lv = on ? 0.62 + (f - 76) * 0.012 + 0.05 * Math.sin(p * 2.3) : 0.42, ik = P.W?.F.pal === "fate" ? I.GOLD : I.RED;
    P.jar.add(jm());
    P.jarb.add(jm());
    P.liq.add(M(x + j * 0.3, y + 0.53 * s, z, 0, 0, j + (on ? 0.12 * Math.sin(p * 1.7) : 0), s * (0.7 + 0.3 * lv), s * lv, s * (0.7 + 0.3 * lv)), ik);
    if (on) for (let i = 0; i < 9; i++) { const u = (p * 0.35 + i / 9) % 1, q = p * 2.2 + i * 2.4, r = (0.18 + 0.16 * u) * s; P.drop.add(M(x + Math.cos(q) * r, y + (0.55 + Math.min(0.92, lv + 0.02 + 0.32 * u)) * s, z + Math.abs(Math.sin(q)) * r, 0, 0, 0, (0.03 + 0.05 * rnd(i)) * s), i % 3 ? ik : I.CREAM); }
    if (on) puffs(P, x, y + 1.75 * s, z, 0.2, 1, ag, s, 3, k * 7);
    return { on, f, ag };
  },
  fish(P, p, x, y, z, ry, s, i = 0) {
    const a = D.pic, k = idx(a, p), e = a[k], ag = e ? (p - e[0]) * S16 : 9, h = Math.exp(-ag / 0.1);
    P.fish.add(M(x, y + (h * 0.18 + Math.sin(p / 5 + i) * 0.07) * s, z, 0, ry, 0.5 * h + 0.1 * Math.sin(p / 4 + i * 2), s * (1 - h * 0.2), s * (1 + h * 0.25)));
    const c = Math.cos(ry), sn = Math.sin(ry);
    if (ag < 0.5) for (let q = 0; q < 4; q++) { const t = ag + q * 0.02, v = 1.9 + rnd(k + q) * 1.2; P.drop.add(M(x + (0.55 + v * t) * c * s, y + (0.35 * h + 1.6 * t - 5 * t * t) * s, z - (0.55 + v * t) * sn * s, 0, 0, 0, 0.055 * s * (1 - t))); }
  },
  shak(P, p, x, y, z, s, i = 0, hand = false) {
    const h = hit("hat", p, 0.07);
    const az = (i ? -1 : 1) * (2.35 + 0.35 * h), sy = y + (0.75 - 0.35 * h) * s;
    P.shak.add(M(x, sy, z, 0.35, 0, az, s));
    if (hand) {
      const d = i ? 1 : -1, hx = x + d * 0.16 * s, hy = sy - 0.05 * s;
      P.glv.add(M(hx, hy, z + 0.1 * s, 0.2, 0, d * 1.5, s * 0.95 * -d, s * 0.95, s * 0.95));
      P.slv.add(M(hx + d * 0.1 * s, hy - 0.02 * s, z + 0.05 * s, 0, 0, d * (1.45 - 0.12 * h), s * 0.85, 9, s * 0.85));
    }
    const k = idx(D.hat, p), ag = k < 0 ? 9 : (p - D.hat[k]) * S16;
    if (ag < 0.35) for (let q = 0; q < 9; q++) P.drop.add(M(x + ((rnd(k * 3 + q) - 0.5) * (0.3 + ag * 1.6) + (i ? 0.45 : -0.45)) * s, y + (0.32 - ag * (1.4 + 1.6 * rnd(q + k))) * s, z + (rnd(k + q * 5) - 0.2) * 0.4 * s, 0, 0, 0, 0.026 * s), I.WHITE);
  },
  glasses(P, p, x, y, z, s) {
    const a = D.xylo, k = idx(a, p), e = a[k], ag = e ? (p - e[0]) * S16 : 9;
    for (let i = 0; i < 7; i++) {
      const me = e && deg(e[2]) % 7 === i, h = me ? Math.exp(-ag / 0.12) : 0;
      const gm = () => M(x + (i - 3) * 0.62 * s, y + h * 0.16 * s, z, 0, 0, h * 0.14, s), lv = 0.12 + i * 0.07;
      P.glass.add(gm());
      P.glassf.add(gm());
      P.water.add(M(x + (i - 3) * 0.62 * s, y + (0.02 + h * 0.16) * s, z, 0, 0, h * 0.14, s * (0.94 + lv * 0.28), s * lv, s * (0.94 + lv * 0.28)), P.W.F.pal === "night" ? I.TEAL : -1);
    }
  },
  lids(P, p, x, y, z, s) {
    const k = idx(D.crash, p), ag = k < 0 ? 9 : (p - D.crash[k]) * S16, n = D.crash[k + 1], pre = n ? clamp(1 - (n - p) / 3) : 0, d = 0.18 + 0.9 * out(ag / 0.5) * (1 - pre) + (ag < 0.05 ? 0 : 0);
    P.lid.add(M(x - d * s * (pre > 0 ? 1 - pre * 0.85 : 1) * 0.9, y, z, 0, 0, PI / 2, s * 0.9));
    P.lid.add(M(x + d * s * (pre > 0 ? 1 - pre * 0.85 : 1) * 0.9, y, z, 0, 0, -PI / 2, s * 0.9));
    return ag;
  },
};
const back = (x, s = 1.7) => ((x -= 1), 1 + (s + 1) * x * x * x + s * x * x);

export class Fridge {
  constructor() {
    this.g = new T.Group();
    this.g.add(mk([
      [frame([-1.0, 0, 2.0, 4.1, 0.14], [-0.86, 1.62, 1.72, 2.34, 0.08], 1.5, 0.04), I.TEAL, [0, 0, -0.75]],
      [box(1.74, 0.05, 1.3), I.CHL, [0, 2.4, -0.05]], [box(1.74, 0.05, 1.3), I.CHL, [0, 3.15, -0.05]],
      [rb(1.9, 1.44, 0.1, 0.05), I.TEAL, [0, 0.8, 0.82]], [rb(0.07, 0.6, 0.1, 0.03), I.CHM, [0.78, 1.05, 0.93]],
      [rb(0.5, 0.42, 0.4, 0.05), I.WHITE, [-0.45, 3.4, 0]], [cyl(0.15, 0.15, 0.5, 18), I.GREEN, [0.15, 3.43, 0]], [rb(0.3, 0.6, 0.3, 0.05), I.ORANGE, [0.55, 3.48, 0]],
    ]));
    this.g.add(mk([[box(1.8, 2.44, 1.46), I.CREAM, [0, 2.8, 0.03]]], { side: T.BackSide, nocast: true, glow: 1 }));
    this.door = new T.Group();
    this.door.position.set(-0.98, 0, 0.8);
    this.door.add(mk([[rb(1.96, 2.5, 0.14, 0.06), I.TEAL, [0.98, 2.82, 0.06]], [rb(0.07, 0.8, 0.1, 0.03), I.CHM, [1.76, 2.3, 0.18]], [box(1.6, 2.2, 0.02), I.WHITE, [0.98, 2.82, -0.02]], [rb(0.36, 0.26, 0.02, 0.01), I.YEL, [0.6, 3.4, 0.14], [0, 0, 0.1]], [rb(0.2, 0.26, 0.02, 0.01), I.RED, [1.05, 3.35, 0.14], [0, 0, -0.12]]]));
    this.g.add(this.door);
    this.eggs = Array.from({ length: 6 }, (_, i) => {
      const e = new T.Group(), b = mk([[sph(0.185, 24, 16), I.WHITE, [0, 0.21, 0], [0, 0, 0], [1, 1.22, 1]], [sph(0.026, 10, 8), I.BLACK, [-0.075, 0.27, 0.172]], [sph(0.026, 10, 8), I.BLACK, [0.075, 0.27, 0.172]]], { nocast: true, glow: 0.75 }), m = mk([[sph(0.05, 14, 10), I.BLACK, [0, 0, 0], [0, 0, 0], [1, 1, 0.4]]], { flat: true });
      m.position.set(0, 0.16, 0.182);
      e.add(b, m);
      e.position.set(-0.54 + (i % 3) * 0.54, i < 3 ? 1.64 : 2.43, 0.4);
      e.scale.setScalar(1.22);
      this.g.add(e);
      return { e, m };
    });
  }
  pose(p, x, y, z, ry, s, open, src = D.vla) {
    this.g.visible = true;
    this.g.position.set(x, y, z);
    this.g.rotation.y = ry;
    this.g.scale.setScalar(s);
    this.door.rotation.y = -open;
    this.eggs.forEach(({ e, m }, i) => {
      const a = src, k = idx(a, p), q = a[k], ag = q ? (p - q[0]) * S16 : 9, on = q && p < q[0] + q[1] * 0.9;
      m.scale.set(1, on ? 1.5 - 0.6 * smooth(ag, 0, 0.3) : 0.25, 1);
      e.rotation.z = Math.sin(p / 8 + i) * 0.12;
      e.visible = open > 0.05;
    });
  }
}
export { kick };
