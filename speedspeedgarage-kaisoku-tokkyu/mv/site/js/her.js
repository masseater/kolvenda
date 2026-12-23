import { clamp, lerp, smooth } from "./time.js";
const mk = (w, h) => Object.assign(document.createElement("canvas"), { width: w, height: h });
const K = 1.25;
export const cv = mk(980 * K, 1300 * K);
const g = cv.getContext("2d");
const HAIR = "#1b2148", HAIR2 = "#2f3a78", SKIN = "#f8dcc4", SHD = "#dda68f", COAT = "#252d55", COAT2 = "#171d3b", RED = "#d8261b", RED2 = "#a3170f", LINE = "#2a1c2c", CREAMY = "#f3e9d2";
const shape = (c, f) => {
  g.fillStyle = c;
  g.beginPath();
  f();
  g.closePath();
  g.fill();
};
const pl = (...p) => {
  g.moveTo(p[0], p[1]);
  for (let i = 2; i < p.length; i += 6) g.bezierCurveTo(p[i], p[i + 1], p[i + 2], p[i + 3], p[i + 4], p[i + 5]);
};
const stroke = (c, w, ...p) => {
  g.strokeStyle = c;
  g.lineWidth = w;
  g.lineCap = "round";
  g.beginPath();
  pl(...p);
  g.stroke();
};
const eye = (x, s, o, look, smile) => {
  const y = 452, w = 33, up = lerp(12, -25, o), dn = lerp(16, 24, o) - smile * 6;
  const lid = () => {
    g.moveTo(x - w * s, y + 6);
    g.bezierCurveTo(x - w * 0.6 * s, y + up * 1.15, x + w * 0.5 * s, y + up * 1.2, x + w * s, y + 2 - smile * 2);
  };
  g.save();
  g.beginPath();
  lid();
  g.bezierCurveTo(x + w * 0.8 * s, y + dn, x - w * 0.4 * s, y + dn + 4, x - w * s, y + 6);
  g.closePath();
  g.fillStyle = "#fffaf0";
  g.fill();
  g.clip();
  const ix = x + look[0] * 9, iy = y + 2 + look[1] * 12;
  g.fillStyle = "#2b479f";
  g.beginPath();
  g.ellipse(ix, iy, 20, 26, 0, 0, 7);
  g.fill();
  g.fillStyle = "#151a3e";
  g.beginPath();
  g.ellipse(ix, iy - 9, 20, 18, 0, 0, 7);
  g.fill();
  g.beginPath();
  g.ellipse(ix, iy + 1, 9, 12, 0, 0, 7);
  g.fill();
  g.fillStyle = "#5f86e0";
  g.beginPath();
  g.ellipse(ix, iy + 16, 11, 6, 0, 0, 7);
  g.fill();
  g.fillStyle = "#fffaf0";
  g.beginPath();
  g.ellipse(ix - 8, iy - 11, 6.5, 8, -0.3, 0, 7);
  g.ellipse(ix + 8, iy + 9, 3, 3.6, 0, 0, 7);
  g.fill();
  g.fillStyle = "rgba(60,40,70,.26)";
  g.fillRect(x - 40, y + up - 24, 80, 26);
  g.restore();
  g.strokeStyle = LINE;
  g.lineCap = "round";
  g.lineWidth = 8.5;
  g.beginPath();
  lid();
  g.stroke();
  g.lineWidth = 6;
  g.beginPath();
  g.moveTo(x + w * s, y + 2 - smile * 2);
  g.lineTo(x + (w + 9) * s, y - 5 + (1 - o) * 12);
  g.stroke();
  g.lineWidth = 2.6;
  g.beginPath();
  g.moveTo(x - w * 0.35 * s, y + dn + 1);
  g.quadraticCurveTo(x + w * 0.4 * s, y + dn + 3, x + w * 0.85 * s, y + dn * 0.55);
  g.stroke();
  g.strokeStyle = SHD;
  g.lineWidth = 3.4;
  g.beginPath();
  g.moveTo(x - w * 0.7 * s, y + up - 9);
  g.quadraticCurveTo(x, y + up - 17, x + w * 0.9 * s, y + up * 0.7 - 8);
  g.stroke();
};
const limb = (w, c, ...p) => stroke(c, w, ...p);
const hand = (x, y) => {
  const px = x + 78, py = y + 86;
  limb(150, COAT2, px + 60, py + 128, px + 120, py + 250, px + 170, py + 420, px + 190, py + 720);
  limb(112, COAT, px + 66, py + 124, px + 130, py + 250, px + 182, py + 420, px + 204, py + 720);
  limb(40, RED, px - 6, py + 104, px + 24, py + 104, px + 74, py + 84, px + 98, py + 58);
  limb(58, SHD, px + 36, py + 62, px + 30, py + 54, px + 26, py + 46, px + 22, py + 40);
  shape(SHD, () => pl(px - 26, py + 24, px - 34, py - 2, px - 10, py - 30, px + 22, py - 34, px + 58, py - 38, px + 82, py - 8, px + 78, py + 26, px + 74, py + 60, px + 44, py + 84, px + 14, py + 74, px - 8, py + 66, px - 20, py + 46, px - 26, py + 24));
  limb(33, SHD, x + 3, y + 5, x + 20, y + 24, px - 24, py - 28, px + 14, py + 4);
  limb(26, SKIN, x, y, x + 18, y + 20, px - 26, py - 32, px + 14, py);
  shape(SKIN, () => pl(px - 20, py + 16, px - 26, py - 6, px - 6, py - 28, px + 22, py - 30, px + 54, py - 34, px + 76, py - 8, px + 72, py + 22, px + 68, py + 52, px + 42, py + 74, px + 16, py + 66, px - 4, py + 60, px - 16, py + 38, px - 20, py + 16));
  for (const [a, b] of [[20, 18], [14, 36], [14, 52]]) {
    limb(24, SHD, px + a, py + b + 2, px + a - 18, py + b + 6, px + a - 30, py + b + 2, px + a - 28, py + b - 3);
    limb(18, SKIN, px + a, py + b, px + a - 18, py + b + 3, px + a - 28, py + b, px + a - 27, py + b - 4);
  }
  limb(27, SHD, px + 40, py + 24, px + 24, py + 10, px + 6, py - 4, px - 14, py - 6);
  limb(20, SKIN, px + 42, py + 24, px + 26, py + 8, px + 8, py - 6, px - 13, py - 8);
};
let key = "";
export const drawHer = (o) => {
  const k = [o.back ? 1 : 0, o.open.toFixed(2), o.look.map((v) => v.toFixed(1)), o.smile.toFixed(2), o.mouth.toFixed(1), o.nod.toFixed(2), o.hand ? o.hand.map((v) => Math.round(v)) : 0].join();
  if (k === key) return null;
  key = k;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, cv.width, cv.height);
  g.setTransform(K, 0, 0, K, 0, 0);
  g.save();
  g.translate(490, 640);
  g.rotate(-0.02 + o.nod * 0.03);
  g.translate(-490, -640 + o.nod * 9);
  shape(HAIR, () => pl(490, 262, 330, 258, 318, 420, 334, 520, 340, 566, 330, 600, 316, 622, 400, 660, 580, 664, 668, 618, 648, 594, 642, 560, 648, 516, 664, 400, 640, 262, 490, 262));
  g.restore();
  shape(COAT, () => pl(410, 660, 340, 700, 250, 716, 216, 800, 180, 920, 176, 1120, 172, 1310, 400, 1310, 600, 1310, 812, 1310, 806, 1120, 802, 920, 766, 800, 736, 716, 640, 700, 572, 660));
  shape(COAT2, () => pl(216, 800, 232, 900, 236, 1100, 250, 1310, 220, 1310, 190, 1310, 172, 1310, 172, 1120, 180, 920, 216, 800));
  if (!o.back) {
    shape(COAT2, () => pl(478, 700, 474, 900, 476, 1100, 474, 1310, 480, 1310, 484, 1310, 488, 1310, 490, 1100, 490, 900, 492, 700));
    for (const y of [842, 1004]) shape(RED, () => g.arc(520, y, 11, 0, 7));
    shape(COAT2, () => pl(420, 690, 380, 730, 360, 780, 372, 850, 410, 820, 450, 790, 478, 760, 476, 730, 470, 710, 460, 690));
    shape(COAT2, () => pl(560, 690, 600, 730, 622, 780, 610, 850, 570, 820, 520, 790, 492, 760, 494, 730, 500, 710, 520, 690));
    shape(SHD, () => pl(446, 540, 446, 580, 444, 600, 436, 620, 470, 640, 510, 640, 546, 620, 538, 600, 536, 580, 536, 540));
  }
  shape(RED, () => pl(372, 640, 380, 606, 430, 592, 490, 604, 552, 592, 604, 606, 612, 640, 620, 690, 560, 716, 490, 716, 420, 716, 364, 690, 372, 640));
  stroke(RED2, 9, 384, 660, 430, 690, 540, 694, 602, 654);
  stroke(RED2, 6, 400, 628, 440, 646, 520, 650, 566, 624);
  if (!o.back) {
    shape(RED, () => pl(548, 690, 590, 700, 612, 720, 614, 740, 622, 800, 620, 860, 612, 916, 590, 920, 570, 918, 548, 912, 552, 850, 556, 790, 548, 690));
    stroke(RED2, 6, 584, 730, 590, 790, 588, 850, 582, 904);
  }
  g.save();
  g.translate(490, 640);
  g.rotate(-0.02 + o.nod * 0.03);
  g.translate(-490, -640 + o.nod * 9);
  if (o.back) {
    shape(HAIR, () => pl(490, 262, 330, 258, 318, 420, 334, 520, 340, 566, 330, 600, 316, 622, 400, 672, 580, 676, 668, 618, 648, 594, 642, 560, 648, 516, 664, 400, 640, 262, 490, 262));
    shape(HAIR2, () => pl(380, 352, 430, 326, 540, 324, 600, 350, 606, 366, 608, 376, 608, 388, 540, 356, 440, 356, 374, 392));
    for (const x of [420, 480, 545]) stroke(HAIR2, 4, x, 420, x - 6, 480, x - 8, 560, x - 12, 620);
    g.restore();
    return cv;
  }
  shape(SKIN, () => pl(380, 400, 374, 470, 382, 504, 402, 528, 432, 556, 462, 576, 490, 578, 518, 576, 550, 556, 578, 528, 600, 504, 606, 470, 602, 400, 590, 300, 390, 300, 380, 400));
  shape(SHD, () => pl(378, 400, 390, 432, 430, 418, 460, 440, 500, 424, 540, 446, 604, 414, 604, 400, 600, 330, 590, 320, 400, 310, 380, 340, 378, 400));
  shape(SHD, () => pl(380, 400, 374, 470, 382, 504, 402, 528, 416, 542, 430, 552, 440, 558, 412, 530, 398, 490, 396, 420));
  const lk = o.look, x = lk[0] * 3;
  g.fillStyle = "rgba(226,92,74,.20)";
  for (const [bx, r] of [[420, 24], [566, 24]]) {
    g.beginPath();
    g.ellipse(bx + x, 497, r, 12, 0, 0, 7);
    g.fill();
  }
  eye(437 + x, -1, o.open, lk, o.smile);
  eye(546 + x, 1, o.open, lk, o.smile);
  stroke(HAIR, 5, 404 + x, 402 - o.open * 4, 420 + x, 392 - o.open * 5, 446 + x, 391 - o.open * 4, 462 + x, 398 - o.open * 3);
  stroke(HAIR, 5, 522 + x, 398 - o.open * 3, 538 + x, 391 - o.open * 4, 562 + x, 392 - o.open * 5, 578 + x, 402 - o.open * 4);
  stroke(SHD, 5, 497 + x, 492, 500 + x, 498, 500 + x, 501, 494 + x, 503);
  const sm = o.smile, my = 531;
  if (o.mouth > 0.15) shape("#8e2b2b", () => pl(478 + x, my, 484 + x, my - 4 - o.mouth * 3, 502 + x, my - 4 - o.mouth * 3, 508 + x, my, 506 + x, my + 6 + o.mouth * 14, 482 + x, my + 6 + o.mouth * 14, 478 + x, my));
  else stroke("#9a4a44", 4.4, 476 - sm * 7 + x, my - sm * 5, 486 + x, my + 1 + sm * 5, 502 + x, my + 1 + sm * 5, 511 + sm * 7 + x, my - sm * 5);
  shape(HAIR, () => {
    pl(490, 270, 350, 262, 330, 380, 338, 470, 342, 520, 344, 560, 334, 604, 366, 590, 388, 560, 392, 520, 396, 480, 384, 440, 396, 400);
    g.bezierCurveTo(404, 420, 408, 434, 420, 446);
    g.bezierCurveTo(418, 420, 424, 396, 436, 380);
    g.bezierCurveTo(444, 404, 456, 424, 476, 438);
    g.bezierCurveTo(472, 414, 474, 392, 484, 372);
    g.bezierCurveTo(496, 400, 516, 424, 544, 436);
    g.bezierCurveTo(536, 414, 534, 394, 538, 374);
    g.bezierCurveTo(556, 398, 574, 412, 592, 440);
    g.bezierCurveTo(600, 480, 588, 520, 596, 556);
    g.bezierCurveTo(604, 580, 622, 598, 648, 604);
    g.bezierCurveTo(636, 560, 642, 520, 646, 470);
    g.bezierCurveTo(654, 380, 630, 262, 490, 270);
  });
  shape(HAIR2, () => pl(366, 372, 380, 346, 420, 326, 470, 322, 474, 330, 472, 340, 468, 350, 430, 350, 394, 366, 372, 398));
  shape(HAIR2, () => pl(500, 322, 556, 324, 604, 346, 620, 380, 618, 390, 616, 398, 614, 404, 596, 372, 550, 350, 502, 350));
  for (const p of [[402, 300, 372, 360, 366, 420, 372, 470], [452, 284, 430, 330, 420, 370, 418, 408], [512, 280, 506, 310, 500, 340, 498, 380], [560, 288, 584, 330, 594, 380, 598, 424]]) stroke("#141939", 4, ...p);
  stroke(CREAMY, 11, 586, 392, 594, 402, 602, 414, 606, 426);
  stroke(HAIR2, 4, 356, 470, 354, 520, 358, 556, 350, 588);
  stroke(HAIR2, 4, 624, 470, 626, 520, 622, 556, 632, 590);
  g.restore();
  if (o.hand) hand(o.hand[0], o.hand[1]);
  return cv;
};
const MA = [[[18, 28], [82, 26]], [[22, 48], [78, 46]], [[52, 8], [52, 70], [44, 86], [28, 86], [22, 76], [30, 66], [50, 68], [84, 88]]];
const TA = [[[12, 30], [62, 26]], [[40, 8], [34, 40], [14, 90]], [[56, 50], [86, 47]], [[54, 72], [58, 86], [88, 86]]];
const NE = [[[28, 6], [28, 94]], [[8, 32], [44, 26], [10, 76], [40, 44], [64, 30], [82, 42], [82, 70], [72, 88], [58, 84], [60, 72], [76, 72], [94, 88]]];
const SZ = 1.42, OX = 52, OY = 566;
const dense = (pts, ox) => {
  const o = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const q = (k) => pts[clamp(k, 0, pts.length - 1)], [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)];
    for (let j = 0; j < 10; j++) {
      const t = j / 10, f = (n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t ** 3);
      o.push([OX + ox + f(0) * SZ, OY + f(1) * SZ]);
    }
  }
  const e = pts[pts.length - 1];
  o.push([OX + ox + e[0] * SZ, OY + e[1] * SZ]);
  return o;
};
const STR = [MA, TA, NE].flatMap((c, i) => c.map((s) => dense(s, i * 150)));
const TIME = [[105.38, 105.48], [105.52, 105.62], [105.66, 105.92], [106.0, 106.1], [106.13, 106.25], [106.29, 106.36], [106.4, 106.52], [106.6, 106.72], [106.77, 107.14]];
const first = [[75.12, 75.3], [75.42, 75.6]];
export const mist = mk(545, 960);
const m = mist.getContext("2d");
let mkey = "";
export const ink = (b) => {
  const T = b < 100 ? first : TIME;
  let pen = null, lift = 0;
  const n = STR.map((s, i) => {
    if (!T[i]) return 0;
    const u = clamp((b - T[i][0]) / (T[i][1] - T[i][0]));
    if (b >= T[i][0] - 0.06 && b <= T[i][1] + 0.06) pen = s[Math.round(u * (s.length - 1))];
    return u;
  });
  const a = T[0][0], z = T[T.length - 1][1];
  if (!pen && b > a && b < z) {
    const i = T.findIndex((x) => x[0] > b), p = STR[i - 1][STR[i - 1].length - 1], q = STR[i][0], u = smooth(T[i - 1][1], T[i][0], b);
    pen = [lerp(p[0], q[0], u), lerp(p[1], q[1], u) + Math.sin(u * 3.14) * 6];
  }
  lift = smooth(a - 0.34, a - 0.04, b) * (1 - smooth(z + 0.06, z + 0.42, b));
  const at = pen || (b <= a ? STR[0][0] : STR[T.length - 1][STR[T.length - 1].length - 1]);
  return { n, lift, at };
};
export const drawMist = (b) => {
  const show = b < 100 ? smooth(74.35, 74.75, b) * (1 - smooth(77, 80, b) * 0.4) : b < 116 ? smooth(104.62, 105.1, b) : 1;
  const { n } = b >= 116 ? { n: STR.map(() => 1) } : ink(b);
  const k = [show.toFixed(2), ...n.map((x) => x.toFixed(2)), b >= 116].join();
  if (k === mkey) return null;
  mkey = k;
  m.globalCompositeOperation = "source-over";
  m.clearRect(0, 0, 545, 960);
  if (show > 0) {
    m.save();
    m.translate(272, 638);
    m.scale(1, 0.62);
    const gr = m.createRadialGradient(0, 0, 40, 0, 0, 268);
    gr.addColorStop(0, `rgba(238,242,250,${0.74 * show})`);
    gr.addColorStop(0.62, `rgba(238,242,250,${0.62 * show})`);
    gr.addColorStop(1, "rgba(238,242,250,0)");
    m.fillStyle = gr;
    m.fillRect(-272, -400, 545, 800);
    m.restore();
    m.globalCompositeOperation = "destination-out";
    m.lineCap = m.lineJoin = "round";
    m.lineWidth = 17;
    STR.forEach((s, i) => {
      const e = Math.round(n[i] * (s.length - 1));
      if (e < 1) return;
      m.beginPath();
      s.slice(0, e + 1).forEach((p, j) => (j ? m.lineTo(...p) : m.moveTo(...p)));
      m.stroke();
    });
    if (b >= 116) {
      m.lineWidth = 7;
      for (const [x, y, l] of [[96, 690, 88], [268, 694, 62], [470, 692, 120]]) {
        m.beginPath();
        m.moveTo(x, y);
        m.lineTo(x + 2, y + l);
        m.stroke();
      }
    }
  }
  return mist;
};
