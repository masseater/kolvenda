import { TAU, clamp, hash, lerp, out } from "./core.js";
import { ink, mix } from "./ink.js";
import { at, box, circ, clip, lg, line, path, poly, rect, rg, ring, rr, seglin, text, P2 } from "./draw.js";
const BODY = "M46 0H900C960 0 984 22 990 84L1000 300V424C1000 438 992 446 978 446H20C8 446 0 438 0 426V46C0 18 18 0 46 0Z";
export const head = (c, x, y, s, who, f = "K", rot = 0) =>
  at(c, x, y, s, () => {
    c.fillStyle = f.length === 1 ? ink(f) : f;
    if (who === 0) path(c, "M-34 -20C-34 -72 34 -72 34 -20C36 4 40 18 44 30C24 44 18 34 18 34L18 40C62 46 76 70 80 110H-80C-76 70 -62 46 -18 40V34C-18 34 -24 44 -44 30C-40 18 -36 4 -34 -20Z", f);
    else path(c, "M-32 -20L-36 -74C-20 -86 20 -86 36 -74L32 -20C32 8 22 22 18 28V40C62 46 80 68 84 110H-84C-80 68 -62 46 -18 40V28C-22 22 -32 8 -32 -20Z", f);
  }, rot);
const wheel = (c, x, y, r, a) => {
  circ(c, x, y, r, "K");
  circ(c, x, y, r * 0.62, lg(c, x - r, y - r, x + r, y + r, [0.2, "C"], [0.8, "N"]));
  circ(c, x, y, r * 0.44, "R");
  for (let k = 0; k < 5; k++) circ(c, x + Math.cos(a + (k / 5) * TAU) * r * 0.52, y + Math.sin(a + (k / 5) * TAU) * r * 0.52, r * 0.055, "K");
  circ(c, x, y, r * 0.14, "Y");
};
const glass = (c, x, y, w, h, on, r = 12) => {
  rr(c, x, y, w, h, r, "K");
  rr(c, x + 4, y + 4, w - 8, h - 8, r - 3, lg(c, 0, y, 0, y + h, [0, mix("Y", "O", 0.5 * on + (1 - on))], [0.35, on > 0.5 ? "Y" : mix("N", "Y", on)], [1, on > 0.5 ? mix("Y", "C", 0.6) : mix("N", "Y", on)]));
};
export function busSide(c, x, y, s, { roll = 0, bob = 0, lit = null, ad = "", heads = [[4, 1], [5, 0]], beam = 1, blind = "N29", flip = false, extra = null } = {}) {
  c.save();
  c.translate(x, y);
  c.scale(flip ? -s : s, s);
  if (beam > 0) poly(c, [985, 398, 1700, 330, 1700, 560, 985, 420], lg(c, 985, 0, 1700, 0, [0, "Y", 0.9 * beam], [1, "Y", 0]));
  circ(c, 490, 510, 560, ink("K", 0.75), 20);
  rect(c, 60, 420, 880, 58, "K");
  c.save();
  c.translate(0, bob);
  path(c, BODY, "R");
  path(c, BODY, lg(c, 0, 0, 0, 446, [0, "O", 0.95], [0.1, "O", 0], [0.62, "K", 0], [1, "K", 0.88]));
  path(c, BODY, lg(c, 0, 0, 1000, 0, [0, "K", 0.7], [0.12, "K", 0], [0.93, "O", 0], [1, "O", 0.7]));
  rect(c, 0, 194, 996, 9, "C");
  rect(c, 0, 248, 998, 9, "C");
  rect(c, 0, 203, 997, 45, "K");
  if (ad) {
    const f = (z) => text(c, ad, 0, 0, z, "Y", { a: "center", sp: 6, wd: 75 });
    c.save();
    c.translate(flip ? 480 : 480, 240);
    c.scale(flip ? -1 : 1, 1);
    f(42);
    c.restore();
  }
  for (let i = 0; i < 6; i++) {
    const w = 142, wx = 34 + i * 156, on = lit ? clamp(lit(0, i)) : 1;
    glass(c, wx, 54, w, 118, on);
    for (const [k, who] of heads) if (k === i) box(c, wx + 4, 58, w - 8, 110, () => head(c, wx + w / 2 + (who ? 8 : -6), 118, 0.72, who));
  }
  for (let i = 0; i < 5; i++) glass(c, 34 + i * 156, 276, 142, 104, lit ? clamp(lit(1, i)) : 1);
  c.save();
  c.translate(816, 276);
  path(c, "M12 0H150L160 104H12C4 104 0 100 0 92V12C0 4 4 0 12 0Z", "K");
  path(c, "M14 5H146L154 99H14C8 99 5 96 5 90V14C5 8 8 5 14 5Z", lg(c, 0, 0, 160, 104, [0, "N"], [1, "S"]));
  c.restore();
  if (blind) {
    rr(c, 700, 208, 96, 36, 4, "Y");
    c.save();
    c.translate(748, 238);
    c.scale(flip ? -1 : 1, 1);
    text(c, blind, 0, 0, 34, "K", { a: "center" });
    c.restore();
  }
  circ(c, 984, 404, 16, beam > 0 ? "C" : "S");
  rect(c, 2, 384, 10, 34, "O");
  if (extra) extra(c);
  c.restore();
  for (const wx of [212, 780]) {
    c.beginPath();
    c.arc(wx, 446 + bob * 0.4, 78, Math.PI, 0);
    c.fillStyle = ink("K");
    c.fill();
    wheel(c, wx, 452, 62, roll);
  }
  c.restore();
}
const FB = "M70 0H430C474 0 494 24 494 68L500 780C500 800 488 812 468 812H32C12 812 0 800 0 780L6 68C6 24 26 0 70 0Z";
export function blindBox(c, x, y, w, h, words, pos, { col = "Y", size = 0.78, pad = 0 } = {}) {
  rr(c, x, y, w, h, h * 0.08, "K");
  box(c, x + pad, y + pad, w - pad * 2, h - pad * 2, () => {
    const i = Math.floor(pos), f = pos - i, H = h - pad * 2;
    for (const k of [i, i + 1]) {
      const s = words[((k % words.length) + words.length) % words.length], yy = y + pad + (k - i - f) * H;
      rect(c, x, yy - 1, w, H + 2, "K");
      if (k !== i || f > 0.001) seglin(c, x, yy, x + w, yy, h * 0.012, "N");
      c.font = `700 ${H * size}px Cabin`;
      const m = c.measureText(s).width, sx = Math.min(1, (w * 0.9) / m);
      c.save();
      c.translate(x + w / 2, yy + H * (0.5 + size * 0.36));
      c.scale(sx, 1);
      text(c, s, 0, 0, H * size, col, { a: "center" });
      c.restore();
    }
    rect(c, x, y, w, h * 0.16, lg(c, 0, y, 0, y + h * 0.16, [0, "K", 1], [1, "K", 0]));
    rect(c, x, y + h * 0.84, w, h * 0.17, lg(c, 0, y + h * 0.84, 0, y + h, [0, "K", 0], [1, "K", 1]));
  });
}
export function busFront(c, x, y, s, { words = ["N29"], pos = 0, beam = 1, bob = 0, heads = true, lit = 1, rear = false } = {}) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  c.translate(-250, -870);
  if (!rear && beam > 0)
    for (const [hx, d] of [[78, -1], [422, 1]]) poly(c, [hx - 30, 706, hx + 30, 706, hx + d * 420 + 420, 1500, hx + d * 420 - 420, 1500], lg(c, 0, 706, 0, 1500, [0, "Y", 0.85 * beam], [1, "Y", 0]));
  circ(c, 250, 868, 330, ink("K", 0.8), 24);
  rr(c, 22, 760, 92, 112, 16, "K");
  rr(c, 386, 760, 92, 112, 16, "K");
  c.translate(0, bob);
  path(c, FB, "R");
  path(c, FB, lg(c, 0, 0, 0, 812, [0, "O", 0.95], [0.07, "O", 0], [0.6, "K", 0], [1, "K", 0.85]));
  path(c, FB, lg(c, 0, 0, 500, 0, [0, "K", 0.75], [0.16, "K", 0], [0.84, "K", 0], [1, "K", 0.75]));
  for (const wx of [38, 256]) {
    const L = wx === 38, d = L ? "M38 96C38 74 52 62 72 62H244V276H38Z" : "M462 96C462 74 448 62 428 62H256V276H462Z";
    path(c, d, "K");
    clip(c, d, () => {
      rect(c, wx + 6, 68, 194, 202, lg(c, 0, 62, 0, 276, [0, mix("Y", "O", 0.5)], [0.4, lit ? "Y" : "N"], [1, lit ? mix("Y", "C", 0.5) : "N"]));
      if (heads && !L) head(c, 334, 214, 1.05, 1);
      if (heads && (L || rear)) head(c, 168, 214, 1.05, 0);
    });
  }
  rect(c, 6, 296, 488, 9, "C");
  if (!rear) blindBox(c, 96, 322, 308, 116, words, pos, { pad: 6 });
  else rr(c, 150, 330, 200, 84, 8, "K"), text(c, "N29", 250, 398, 78, "Y", { a: "center" });
  rect(c, 4, 456, 492, 9, "C");
  if (!rear) {
    path(c, "M40 488H460V654H40Z", "K");
    path(c, "M47 495H246V647H47Z", lg(c, 40, 488, 250, 650, [0, "S"], [0.5, "N"], [1, "K"]));
    path(c, "M254 495H453V647H254Z", lg(c, 250, 488, 460, 650, [0, "S"], [0.5, "N"], [1, "K"]));
    head(c, 352, 612, 0.72, 1, "K");
    seglin(c, 150, 650, 210, 520, 6, "K");
    seglin(c, 350, 650, 410, 520, 6, "K");
    for (let k = 0; k < 6; k++) rect(c, 168, 688 + k * 12, 164, 5, "K");
    for (const hx of [78, 422]) {
      circ(c, hx, 718, 46, "K");
      circ(c, hx, 718, 38, rg(c, hx - 8, 708, 2, 44, [0, "C"], [0.5, beam > 0 ? "C" : "S"], [1, beam > 0 ? "Y" : "N"]));
    }
    rr(c, -34, 470, 26, 74, 8, "K");
    rr(c, 508, 470, 26, 74, 8, "K");
  } else {
    glass(c, 60, 490, 240, 150, lit);
    for (const hx of [52, 448]) rr(c, hx - 18, 670, 36, 84, 10, "K"), circ(c, hx, 692, 13, "O"), circ(c, hx, 730, 13, "Y");
  }
  rect(c, 0, 776, 500, 18, "C");
  c.restore();
}
export function lamp(c, x, y, h, on = 1, dir = 1, cone = 1, col = "K") {
  const hx = x + dir * h * 0.2, hy = y - h * 0.97;
  if (cone && on > 0.02) {
    poly(c, [hx - h * 0.05, hy + h * 0.02, hx + h * 0.05, hy + h * 0.02, hx + h * 0.3 * cone, y, hx - h * 0.3 * cone, y], lg(c, 0, hy, 0, y, [0, "Y", on], [0.45, "Y", 0.45 * on], [1, "Y", 0.12 * on]));
    circ(c, hx, y, h * 0.3 * cone, rg(c, hx, y, 0, h * 0.3 * cone, [0, "Y", 0.75 * on], [1, "Y", 0]), h * 0.04);
  }
  poly(c, [x - h * 0.013, y, x + h * 0.013, y, x + h * 0.007, y - h * 0.9, x - h * 0.007, y - h * 0.9], col);
  c.beginPath();
  c.moveTo(x, y - h * 0.89);
  c.quadraticCurveTo(x, y - h, hx, hy);
  c.lineWidth = h * 0.013;
  c.strokeStyle = ink(col);
  c.stroke();
  c.beginPath();
  c.ellipse(hx, hy + h * 0.018, h * 0.062, h * 0.034, 0, Math.PI, 0);
  c.fillStyle = ink(col);
  c.fill();
  c.beginPath();
  c.ellipse(hx, hy + h * 0.018, h * 0.05, h * 0.02 * (0.4 + on), 0, 0, Math.PI);
  c.fillStyle = on > 0.3 ? ink("C") : ink("S");
  c.fill();
}
export function moon(c, x, y, r, ph = 1, a = "C", b = "S") {
  circ(c, x, y, r * 1.9, rg(c, x, y, r * 0.8, r * 1.9, [0, a, 0.42], [1, a, 0]));
  circ(c, x, y, r, lg(c, x - r, y - r, x + r, y + r, [0.2, a], [1, b]));
  if (ph < 1) {
    c.save();
    c.beginPath();
    c.arc(x, y, r + 1, 0, TAU);
    c.clip();
    circ(c, x + r * 2 * ph, y - r * 0.1 * ph, r * 1.02, "N");
    c.restore();
  }
}
export function rain(c, t, n, { ang = 0.16, len = 60, w = 2.2, a = 0.5, k = "S", sp = 1500, seed = 0, x0 = 0, x1 = 1920, y1 = 1080 } = {}) {
  c.beginPath();
  for (let i = 0; i < n; i++) {
    const v = 0.7 + hash(i + seed) * 0.6, H = y1 + len * 2, y = ((hash(i * 3 + seed) * H + t * sp * v) % H) - len, x = x0 + hash(i * 7 + seed) * (x1 - x0 + 300) - y * ang, L = len * v;
    c.moveTo(x, y);
    c.lineTo(x - L * ang, y + L);
  }
  c.lineWidth = w;
  c.lineCap = "round";
  c.strokeStyle = ink(k, a);
  c.stroke();
}
const roof = [
  (c, w, h, f) => rect(c, 0, -h, w, h, f),
  (c, w, h, f) => (rect(c, 0, -h, w, h, f), rect(c, w * 0.1, -h - 34, w * 0.14, 34, f), rect(c, w * 0.7, -h - 34, w * 0.14, 34, f), [0.12, 0.18, 0.72, 0.78].forEach((q) => rect(c, w * q, -h - 48, w * 0.035, 16, f))),
  (c, w, h, f) => poly(c, [0, 0, 0, -h * 0.86, w / 2, -h, w, -h * 0.86, w, 0], f),
  (c, w, h, f) => {
    rect(c, 0, -h * 0.55, w, h * 0.55, f);
    rect(c, w * 0.22, -h * 0.72, w * 0.56, h * 0.2, f);
    c.beginPath();
    c.ellipse(w / 2, -h * 0.7, w * 0.27, h * 0.22, 0, Math.PI, 0);
    c.fill();
    rect(c, w * 0.485, -h * 1.04, w * 0.03, h * 0.2, f);
  },
  (c, w, h, f) => (rect(c, 0, -h, w, h, f), rect(c, w * 0.48, -h - 90, w * 0.04, 90, f)),
];
export function city(c, scroll, y, { seed = 0, s = 1, f = "N", sh = "K", lit = 0.4, tw = 0, win = "Y", hmin = 160, hmax = 460, wmin = 110, wmax = 230, x1 = 1920, dome = true } = {}) {
  const cell = (wmax + wmin) / 2 * s, i0 = Math.floor(scroll / cell) - 1, n = Math.ceil(x1 / cell) + 3;
  for (let i = i0; i < i0 + n; i++) {
    const r = (k) => hash(i * 13.7 + seed * 91 + k), w = lerp(wmin, wmax, r(1)), h = lerp(hmin, hmax, r(2) ** 1.6), kind = dome && r(3) > 0.93 ? 3 : [0, 1, 1, 0, 2, 4][Math.floor(r(4) * 6)];
    at(c, i * cell - scroll, y, s, () => {
      const g = lg(c, 0, -h, w, 0, [0, f], [0.55, f], [1, sh]);
      c.fillStyle = g;
      roof[kind](c, w, h, g);
      const top = kind === 3 ? h * 0.5 : kind === 2 ? h * 0.82 : h - 22, cw = 34, ch = 44, nx = Math.floor((w - 24) / cw), ny = Math.floor(top / ch);
      for (let a = 0; a < nx; a++)
        for (let b = 0; b < ny; b++) {
          const q = hash(i * 31 + a * 7 + b * 3 + seed);
          if (q < lit) rect(c, (w - nx * cw) / 2 + a * cw + 7, -top + b * ch + 8, 19, 26, tw > q / lit ? "C" : win);
          else if (sh !== f) rect(c, (w - nx * cw) / 2 + a * cw + 7, -top + b * ch + 8, 19, 26, ink("K", 0.45));
        }
    });
  }
}
export function street(c, d, { cx = 960, cy = 470, f = 900, W = 5.2, H = 2.6, night = "N", lit = 0.45, lampOn = 1, flash = 0, lampGap = 8, road = "K", bh = 11, seed = 0, depth = 90, dash = "C", bend = 0 } = {}) {
  const P = (x, y, z) => {
    const b = bend * z * z * 0.0022;
    return [cx + ((x + b) * f) / z, cy - ((y - H) * f) / z];
  };
  const quad = (x0, y0, z0, x1, y1, z1, col) => {
    const a = P(x0, y0, z0), b = P(x0, y1, z0), e = P(x1, y1, z1), g = P(x1, y0, z1);
    poly(c, [...a, ...b, ...e, ...g], col);
  };
  const N = 0.7;
  const a = P(-W, 0, N), b = P(W, 0, N), e = P(W, 0, depth), g = P(-W, 0, depth);
  if (bend) for (let k = 0; k < 24; k++) {
    const z0 = N * (depth / N) ** (k / 24), z1 = N * (depth / N) ** ((k + 1) / 24);
    poly(c, [...P(-W, 0, z0), ...P(W, 0, z0), ...P(W, 0, z1), ...P(-W, 0, z1)], mix("N", road, clamp(1.15 - k / 24)));
  }
  else poly(c, [...a, ...b, ...e, ...g], lg(c, 0, cy, 0, 1080, [0, "N"], [0.35, road]));
  for (let k = Math.ceil(depth / 4); k >= 0; k--) {
    const z = k * 4 - (d % 4) + 1.2;
    if (z > N) quad(-0.09, 0, z, 0.09, 0, z, dash), poly(c, [...P(-0.09, 0, z), ...P(0.09, 0, z), ...P(0.09, 0, z + 1.8), ...P(-0.09, 0, z + 1.8)], dash);
  }
  const L = 9, kd = Math.floor(d / L), items = [];
  for (let k = Math.ceil(depth / L); k >= 0; k--) items.push([k * L - (d % L) + 0.1, 0, kd + k]);
  const kl = Math.floor(d / lampGap);
  for (let k = Math.ceil(depth / lampGap); k >= 0; k--) items.push([k * lampGap - (d % lampGap) + 0.2, 1, kl + k]);
  items.sort((p, q) => q[0] - p[0]);
  for (const [z, kind, id] of items) {
    const fog = clamp(z / depth);
    if (kind === 0)
      for (const s of [-1, 1]) {
        const z0 = Math.max(N, z), z1 = z + L - 0.5, h = lerp(bh * 0.55, bh, hash(id * 5 + s + seed)), x = s * (W + 2.2);
        if (z1 <= N) continue;
        const wall = mix(night, "K", (s < 0 ? 0.25 : 0.7) * (1 - fog));
        quad(x, 0, z0, x, h, z1, wall);
        poly(c, [...P(x, 0, z0), ...P(x, h, z0), ...P(x, h, z1), ...P(x, 0, z1)], wall);
        if (z > N) poly(c, [...P(x, 0, z), ...P(x, h, z), ...P(x + s * 9, h, z), ...P(x + s * 9, 0, z)], mix(night, "K", 0.55 - fog * 0.3));
        const rows = Math.floor(h / 2.1), cols = 4;
        for (let r = 0; r < rows; r++)
          for (let q = 0; q < cols; q++) {
            const za = z + 0.7 + q * 2, zb = za + 1.05, y0 = 1.1 + r * 2.1, hh = hash(id * 17 + r * 5 + q * 3 + s * 2 + seed);
            if (za < N || z > depth * 0.8) continue;
            poly(c, [...P(x, y0, za), ...P(x, y0 + 1.3, za), ...P(x, y0 + 1.3, zb), ...P(x, y0, zb)], hh < lit ? (hh < lit * flash ? "C" : "Y") : ink("K", 0.5));
          }
      }
    else if (z > N * 1.2)
      for (const s of [-1, 1]) {
        const x = s * (W + 0.5), [px, py] = P(x, 0, z), [, ty] = P(x, 7, z), h = py - ty;
        if (h < 6) continue;
        lamp(c, px, py, h, lampOn * clamp((z - 1) / 7), -s, 1, "K");
      }
  }
}
