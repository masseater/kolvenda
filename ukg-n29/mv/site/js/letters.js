import { TAU, hash, lerp } from "./core.js";
import { mix, ink } from "./ink.js";
import { at, circ, clip, lg, line, path, poly, rect, rg, ring, rr, sampler, seglin, box } from "./draw.js";
export const TH = {
  road: { a: "C", b: "N", l: "K", hi: "Y", dk: "K" },
  cream: { a: "C", b: "O", l: "K", hi: "R", dk: "K" },
  black: { a: "K", b: "N", l: "C", hi: "Y", dk: "K" },
  red: { a: "R", b: "K", l: "C", hi: "Y", dk: "K" },
  yellow: { a: "Y", b: "R", l: "K", hi: "C", dk: "K" },
  blue: { a: "S", b: "N", l: "K", hi: "Y", dk: "K" },
};
const SP = "M560 238C545 118 440 103 320 103C185 103 106 185 106 288C106 408 215 455 325 500C440 547 534 600 534 716C534 838 440 897 318 897C200 897 100 850 78 740";
const S2 = "M108 300C108 165 205 103 318 103C445 103 534 190 534 300C534 430 425 525 300 640L150 790V897H610";
const samp = {};
const sampleOf = (d) => samp[d] || (samp[d] = sampler(d));
export const warmLetters = () => { sampleOf(SP); sampleOf(S2); sampleOf(UP); };
const UP = "M104 0V624A276 276 0 0 0 656 624V0";
const flow = (c, d, w, l, sp, dash = [70, 50]) => {
  c.setLineDash(dash);
  c.lineDashOffset = -sp;
  line(c, d, w, l);
  c.setLineDash([]);
};
const ribbon = (c, d, w, th, x0, y0, x1, y1) => {
  line(c, d, w, th.a);
  line(c, d, w, lg(c, x0, y0, x1, y1, [0, th.b, 0], [0.42, th.b, 0], [0.5, th.b, 0.92], [0.505, th.b, 0], [1, th.b, 0.85]));
};
const car = (c, d, u, th, k = 1) => {
  const [x, y, r] = sampleOf(d).at(((u % 1) + 1) % 1);
  at(c, x, y, k, () => {
    poly(c, [52, -20, 260, -88, 260, 88, 52, 20], lg(c, 52, 0, 260, 0, [0, "Y", 0.95], [1, "Y", 0]));
    rr(c, -58, -30, 116, 60, 10, "R");
    rr(c, -44, -20, 84, 40, 6, lg(c, 0, -20, 0, 20, [0, "O"], [1, "R"]));
    rr(c, 40, -22, 12, 44, 3, "Y");
  }, r);
};
const G = {
  S: [640, (c, t, th, h, i) => {
    ribbon(c, SP, 206, th, 0, 0, 0, 1000);
    flow(c, SP, 13, th.l, t * 260);
    car(c, SP, 1 - (t * 0.22 + i * 0.3) + 1, { ...th }, 1);
  }],
  T: [680, (c, t, th, h) => {
    const g = (x) => poly(c, [x - 60, 205, x + 60, 205, x + 190, 1000, x - 190, 1000], lg(c, 0, 205, 0, 1000, [0, th.hi, 0.35 + 0.65 * h], [0.9, th.hi, 0]));
    box(c, -10, 205, 700, 795, () => (g(105), g(575)));
    rect(c, 236, 190, 208, 810, th.a);
    rect(c, 236, 190, 208, 810, lg(c, 236, 0, 444, 0, [0, th.b, 0], [0.5, th.b, 0], [1, th.b, 0.9]));
    path(c, "M0 200V90A90 90 0 0 1 90 0H590A90 90 0 0 1 680 90V200Z", th.a);
    path(c, "M0 200V90A90 90 0 0 1 90 0H590A90 90 0 0 1 680 90V200Z", lg(c, 0, 0, 0, 200, [0.35, th.b, 0], [1, th.b, 0.75]));
    for (const x of [105, 575]) circ(c, x, 200, 74, lg(c, 0, 200, 0, 260, [0, "C"], [1, th.hi]), 44 + 18 * h);
  }],
  A: [800, (c, t, th, h) => {
    const p = "M290 0H510L800 1000H578L536 840H264L222 1000H0Z M400 300L320 620H480Z";
    path(c, new Path2D(p), th.a);
    c.save();
    c.clip(new Path2D(p), "evenodd");
    path(c, "M400 0H510L800 1000H400Z", lg(c, 400, 0, 800, 0, [0, th.b, 0.05], [1, th.b, 0.92]));
    const n = 9;
    for (let k = 0; k < n; k++) {
      const z = 1 - ((k / n + t * 0.35) % 1), y = 1000 / (1 + z * 5.5), y2 = 1000 / (1 + Math.max(0, z - 0.05) * 5.5), w = 0.29;
      for (const s of [-1, 1]) poly(c, [400 + s * y * w - 9 * y / 1000, y, 400 + s * y * w + 9 * y / 1000, y, 400 + s * y2 * w + 9 * y2 / 1000, y2, 400 + s * y2 * w - 9 * y2 / 1000, y2], th.l);
    }
    c.restore();
    box(c, 250, 690, 300, 92, () => {
      for (let k = 0; k < 6; k++) rect(c, 286 + k * 42, 700, 20, 76, th.l);
    });
  }],
  Y: [760, (c, t, th, h) => {
    const q = "M380 520V1000";
    c.save();
    c.beginPath();
    c.rect(-60, 0, 900, 1000);
    c.clip();
    line(c, "M380 470L716 -102", 208, th.a);
    line(c, "M380 470L716 -102", 208, lg(c, 380, 470, 656, 0, [0.1, th.b, 0.95], [0.75, th.b, 0.05]));
    line(c, "M44 -102L380 470V1000", 208, th.a);
    line(c, q, 208, lg(c, 276, 0, 484, 0, [0, th.b, 0], [0.45, th.b, 0], [1, th.b, 0.9]));
    flow(c, "M380 1000V470L656 0", 13, th.l, t * 260);
    flow(c, "M380 470L104 0", 13, th.l, t * 260);
    c.restore();
  }],
  O: [1000, (c, t, th, h) => {
    circ(c, 500, 500, 500, th.a);
    circ(c, 500, 500, 500, lg(c, 150, 150, 850, 850, [0, th.b, 0], [0.5, th.b, 0.1], [1, th.b, 0.92]));
    circ(c, 500, 500, 300, th.dk);
    circ(c, 500, 500, 288, rg(c, 420, 400, 20, 420, [0, "C"], [0.25 + 0.3 * h, "Y"], [1, "R"]));
    c.save();
    c.beginPath();
    c.arc(500, 500, 288, 0, TAU);
    c.clip();
    for (let k = -4; k <= 4; k++) seglin(c, 500 + k * 66, 200, 500 + k * 66, 800, 7, ink("K", 0.75));
    c.restore();
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * TAU + t * 0.5;
      circ(c, 500 + Math.cos(a) * 400, 500 + Math.sin(a) * 400, 15, th.l);
    }
  }],
  N: [780, (c, t, th, h, i) => {
    const tower = (x, s) => {
      rect(c, x, 0, 214, 1000, th.a);
      rect(c, x, 0, 214, 1000, lg(c, x, 0, x + 214, 0, [0, th.b, s ? 0.9 : 0], [1, th.b, s ? 0.25 : 0.5]));
    };
    tower(0, 0);
    tower(566, 1);
    poly(c, [0, 0, 214, 0, 780, 1000, 566, 1000], th.a);
    poly(c, [0, 0, 214, 0, 780, 1000, 566, 1000], lg(c, 0, 0, 780, 1000, [0, th.b, 0.95], [0.5, th.b, 0.15], [1, th.b, 0]));
    for (const [x, ok] of [[28, (y) => y > 250], [594, (y) => y < 700]])
      for (let r = 0; r < 14; r++)
        for (let q = 0; q < 3; q++) {
          const y = 34 + r * 68, on = hash(r * 7 + q * 3 + x + i + Math.floor(t * 1.2 + hash(r + q * 9) * 5)) > 0.45 - h * 0.4;
          if (ok(y)) rect(c, x + q * 58, y, 40, 42, on ? th.hi : th.l);
        }
  }],
  M: [1040, (c, t, th, h) => {
    rect(c, 0, 0, 214, 1000, th.a);
    rect(c, 826, 0, 214, 1000, th.a);
    rect(c, 0, 0, 214, 1000, lg(c, 0, 0, 214, 0, [0.2, th.b, 0], [1, th.b, 0.9]));
    rect(c, 826, 0, 214, 1000, lg(c, 826, 0, 1040, 0, [0.2, th.b, 0], [1, th.b, 0.9]));
    for (let k = 1; k < 12; k++) {
      const x = 214 + k * 51, y = 1000 - 700 * Math.abs(x - 520) / 306;
      seglin(c, x, Math.max(0, 560 - Math.abs(x - 520) * 1.5), x, 1000, 7 + 5 * h, th.a);
    }
    path(c, "M0 0H214L520 560L520 860L214 330Z", th.a);
    path(c, "M1040 0H826L520 560L520 860L826 330Z", th.a);
    path(c, "M1040 0H826L520 560L520 860L826 330Z", lg(c, 520, 700, 900, 100, [0, th.b, 0.92], [1, th.b, 0.05]));
    path(c, "M0 0H214L520 560L520 860L214 330Z", lg(c, 100, 0, 520, 700, [0, th.b, 0], [1, th.b, 0.4]));
    rect(c, 214, 925, 612, 75, th.a);
  }],
  E: [640, (c, t, th, h) => {
    rect(c, 0, 0, 214, 1000, th.a);
    rect(c, 0, 0, 214, 1000, lg(c, 0, 0, 214, 0, [0.2, th.b, 0], [1, th.b, 0.75]));
    for (const [k, y, w] of [[0, 0, 640], [1, 396, 580], [2, 792, 640]]) {
      c.beginPath();
      c.roundRect(150, y, w - 150, 208, [0, 80, 40, 0]);
      c.fillStyle = ink(th.a);
      c.fill();
      c.fillStyle = lg(c, 0, y, 0, y + 208, [0.4, th.b, 0], [1, th.b, 0.85]);
      c.fill();
      const n = 4;
      for (let q = 0; q < n; q++) {
        const x = 176 + q * ((w - 210) / n), on = Math.floor(t / 0.2239 + 0.01) % n === q;
        rr(c, x, y + 48, (w - 210) / n - 16, 96, 8, lg(c, 0, y + 48, 0, y + 144, [0, on ? "C" : th.hi], [1, th.hi]));
      }
    }
  }],
  U: [760, (c, t, th, h) => {
    const d = UP;
    line(c, d, 208, th.a);
    line(c, "M104 0V624A276 276 0 0 0 380 900", 208, lg(c, 0, 300, 0, 1000, [0, th.b, 0], [1, th.b, 0.95]));
    line(c, "M380 900A276 276 0 0 0 656 624V0", 208, lg(c, 0, 200, 0, 1000, [0, th.b, 0], [1, th.b, 0.4]));
    flow(c, d, 13, th.l, t * 420);
    car(c, d, t * 0.4, th, 1);
  }],
  P: [680, (c, t, th, h) => {
    rect(c, 0, 0, 208, 1000, th.a);
    rect(c, 0, 0, 208, 1000, lg(c, 0, 0, 208, 0, [0.3, th.b, 0], [1, th.b, 0.85]));
    c.beginPath();
    c.roundRect(150, 0, 530, 590, [0, 295, 295, 0]);
    c.fillStyle = ink(th.a);
    c.fill();
    c.fillStyle = lg(c, 200, 0, 680, 590, [0.3, th.b, 0], [1, th.b, 0.9]);
    c.fill();
    c.beginPath();
    c.roundRect(208, 178, 290, 234, [0, 117, 117, 0]);
    c.fillStyle = ink(h > 0.15 ? th.hi : th.dk);
    c.fill();
  }],
  2: [640, (c, t, th, h) => {
    ribbon(c, S2, 206, th, 0, 0, 0, 1000);
    flow(c, S2, 13, th.l, t * 260);
    car(c, S2, t * 0.2, th, 1);
  }],
  9: [700, (c, t, th, h) => {
    const d = "M596 360C610 600 480 800 210 912";
    line(c, d, 206, th.a);
    line(c, d, 206, lg(c, 0, 300, 0, 1000, [0, th.b, 0.05], [1, th.b, 0.95]));
    circ(c, 350, 350, 350, th.a);
    circ(c, 350, 350, 350, lg(c, 100, 100, 600, 600, [0.2, th.b, 0], [1, th.b, 0.6]));
    circ(c, 350, 350, 168, th.dk);
    circ(c, 350, 350, 158, rg(c, 310, 300, 10, 230, [0, "C"], [0.3 + 0.3 * h, "Y"], [1, "R"]));
  }],
};
export const widthOf = (s, gap = 46) => [...s].reduce((a, k) => a + (k === " " ? 260 : G[k][0]) + gap, -gap);
export const glyph = (c, k, t, th, h = 0, i = 0) => G[k][1](c, t, th, h, i);
export const gw = (k) => G[k][0];
export function word(c, s, x, y, w, h, t, th, e = 0, each = null, gap = 46) {
  const W = widthOf(s, gap), sx = w / W, sy = h / 1000;
  let q = 0;
  [...s].forEach((k, i) => {
    if (k === " ") return void (q += 260 + gap);
    c.save();
    c.translate(x + q * sx, y);
    c.scale(sx, sy);
    const r = each ? each(c, i, G[k][0]) : 0;
    if (r !== false) glyph(c, k, t, th, e, i);
    c.restore();
    q += G[k][0] + gap;
  });
}
