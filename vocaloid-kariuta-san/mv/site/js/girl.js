const P = (s) => new Path2D(s);
const TAU = Math.PI * 2;

export const PAL = {
  gray: { line: "#111", skin: "#dedede", skinS: "#b9b9b9", hair: "#151515", hi: "#4d4d4d", inner: "#00b84a", cloth: "#fff", clothS: "#cfcfcf", iris: "#111", iris2: "#8d8d8d", white: "#fff", lip: "#111", tongue: "#8f8f8f", blush: null, phone: "#efefef", phoneS: "#a9a9a9", mark: "#ff2d55" },
  color: { line: "#1c1430", skin: "#ffe4d2", skinS: "#ffb9a0", hair: "#20183a", hi: "#5a62d8", inner: "#00d062", cloth: "#fff", clothS: "#bcd8ff", iris: "#053d2b", iris2: "#19e080", white: "#fff", lip: "#7a1230", tongue: "#ff6f7f", blush: "#ff8f8f", phone: "#ffd83d", phoneS: "#ff9d2e", mark: "#ff2d55" },
  line: { line: "#111", skin: "#fff", skinS: "#fff", hair: "#fff", hi: "#fff", inner: "#fff", cloth: "#fff", clothS: "#fff", iris: "#111", iris2: "#fff", white: "#fff", lip: "#111", tongue: "#fff", blush: null, phone: "#fff", phoneS: "#fff", mark: "#111" },
  night: { line: "#0a0a0a", skin: "#dedede", skinS: "#8f8f8f", hair: "#0a0a0a", hi: "#3a3a3a", inner: "#00b84a", cloth: "#f4f4f4", clothS: "#9a9a9a", iris: "#0a0a0a", iris2: "#00b84a", white: "#fff", lip: "#0a0a0a", tongue: "#8f8f8f", blush: null, phone: "#efefef", phoneS: "#9a9a9a", mark: "#ff2d55" },
};

const FACE = P("M-90 -34C-94 14-84 56-50 86C-32 102-14 112 0 112C14 112 32 102 50 86C84 56 94 14 90 -34C88 -92 48 -118 0 -118C-48 -118-88 -92-90 -34Z");
const JAWS = P("M-90 -34C-94 14-84 56-50 86C-32 102-14 112 0 112C14 112 32 102 50 86C84 56 94 14 90 -34L90 20C76 40 70 6 58 0L-58 0C-72 6-78 42-90 24Z");
const LASH = P("M-27 2C-26 -20-10 -31 6 -30C20 -29 29 -18 31 -8L40 -12L33 3C30 -8 20 -17 6 -18C-8 -19-19 -12-21 2Z");
const EYE = P("M-24 2C-22 -18-8 -26 6 -25C20 -24 28 -13 29 0C30 16 20 27 3 27C-14 27-25 18-24 2Z");
const BACK = P("M-104 -30C-112 -110-56 -146 0 -146C56 -146 112 -110 104 -30C106 20 116 70 128 122C112 132 96 128 84 118C86 138 74 148 60 148L-64 148C-78 148-90 138-88 118C-100 130-118 134-134 124C-118 72-106 20-104 -30Z");
const INNER = P("M-92 70C-92 104-98 118-112 126C-100 128-92 122-88 112C-88 134-78 146-62 146L60 146C74 146 84 134 84 112C90 122 98 126 108 122C98 112 92 96 90 70L58 96L-58 96Z");
const BANG = P("M-103 -22C-112 -104-58 -144 0 -144C58 -144 112 -104 103 -22C104 -2 100 12 95 24C92 4 88 -8 80 -18C80 -4 76 4 68 8C64 -2 60 -14 54 -22C52 -8 46 2 34 8C28 -4 22 -16 14 -24C12 -8 4 4 -10 8C-14 -6-20 -18-26 -24C-30 -8-40 2-54 6C-56 -6-60 -16-66 -22C-68 -8-76 4-88 10C-92 -2-98 -8-103 -22Z");
const RING = P("M-88 -66C-74 -92-46 -104-20 -106L-24 -92L-34 -100L-40 -84L-52 -92L-56 -76L-68 -82L-72 -66L-80 -72ZM2 -108C40 -106 70 -92 86 -66L78 -72L72 -64L64 -80L56 -74L48 -90L38 -82L30 -98L18 -90L12 -102Z");
const LOCK = P("M-14 -40C10 -30 22 0 20 40C18 84 6 118 -8 150C-14 120-30 80-30 40C-30 6-26 -20-14 -40Z");
const TORSO = P("M-34 104L34 104C36 128 48 138 78 146C132 160 170 188 184 236L206 420L206 1500L-206 1500L-206 420L-184 236C-170 188-132 160-78 146C-48 138-36 128-34 104Z");
const SHIRT = P("M-60 136C-40 168 40 168 60 136C76 144 96 148 112 154C160 172 182 204 192 250L222 460L230 1500L-230 1500L-222 460L-192 250C-182 204-160 172-112 154C-96 148-76 144-60 136Z");
const SHIRTS = P("M-230 1500L-222 460L-192 250C-186 226-176 206-164 192C-172 280-150 380-120 460L-120 1500ZM60 150C40 182-40 182-60 150C-64 156-64 160-62 164C-40 194 40 194 62 164C64 160 64 156 60 150Z");
const SEAM = [P("M-164 190C-150 230-142 330-140 460L-140 1500"), P("M164 190C150 230 142 330 140 460L140 1500"), P("M-78 156C-46 196 46 196 78 156")];

const M = {
  a: (o) => `M${-19 - 5 * o} -7C-8 -13 8 -13 ${19 + 5 * o} -7C${18 + 3 * o} ${9 + 10 * o} 8 ${14 + 14 * o} 0 ${14 + 14 * o}C-8 ${14 + 14 * o} ${-18 - 3 * o} ${9 + 10 * o} ${-19 - 5 * o} -7Z`,
  i: (o) => `M${-24 - 4 * o} -3C-10 -8 10 -8 ${24 + 4 * o} -3C20 ${8 + 5 * o} 10 ${10 + 6 * o} 0 ${10 + 6 * o}C-10 ${10 + 6 * o}-20 ${8 + 5 * o} ${-24 - 4 * o} -3Z`,
  u: (o) => `M-8 0C-8 -8 8 -8 8 0C${10} ${8 + 5 * o} 6 ${11 + 6 * o} 0 ${11 + 6 * o}C-6 ${11 + 6 * o}-10 ${8 + 5 * o}-8 0Z`,
  e: (o) => `M${-20 - 3 * o} -4C-8 -9 8 -9 ${20 + 3 * o} -4C20 ${8 + 10 * o} 10 ${15 + 12 * o} 0 ${15 + 12 * o}C-10 ${15 + 12 * o}-20 ${8 + 10 * o} ${-20 - 3 * o} -4Z`,
  o: (o) => `M-12 -2C-12 -13 12 -13 12 -2C${13 + 2 * o} ${8 + 7 * o} 9 ${14 + 10 * o} 0 ${14 + 10 * o}C-9 ${14 + 10 * o} ${-13 - 2 * o} ${8 + 7 * o}-12 -2Z`,
};

function placeholder(c, w, h, line, fill, lw) {
  c.fillStyle = fill;
  c.fillRect(-w / 2, -h / 2, w, h);
  c.lineWidth = lw;
  c.strokeStyle = line;
  c.strokeRect(-w / 2, -h / 2, w, h);
  c.beginPath();
  c.moveTo(-w / 2, -h / 2);
  c.lineTo(w / 2, h / 2);
  c.moveTo(w / 2, -h / 2);
  c.lineTo(-w / 2, h / 2);
  c.stroke();
}
export { placeholder };

function eye(c, p, o, side) {
  const { look = [0, 0], blink = 0, eye: kind = "open" } = o;
  c.lineJoin = c.lineCap = "round";
  if (kind === "gt") {
    c.strokeStyle = p.line;
    c.lineWidth = 9;
    c.beginPath();
    c.moveTo(-20, -17);
    c.lineTo(18, 2);
    c.lineTo(-20, 21);
    c.stroke();
    return;
  }
  if (kind === "smile" || blink > 0.75) {
    c.strokeStyle = p.line;
    c.lineWidth = 9;
    c.beginPath();
    if (kind === "smile") {
      c.moveTo(-24, 10);
      c.quadraticCurveTo(3, -20, 30, 8);
    } else {
      c.moveTo(-24, 4);
      c.quadraticCurveTo(4, 20, 30, 2);
      c.moveTo(29, 3);
      c.lineTo(38, 9);
    }
    c.stroke();
    return;
  }
  const h = 1 - blink * 0.8;
  c.save();
  c.scale(1, h);
  c.fillStyle = p.white;
  c.fill(EYE);
  c.save();
  c.clip(EYE);
  const wide = kind === "wide" ? 0.72 : 1;
  c.translate(3 + look[0] * 9 * side, 2 + look[1] * 6);
  c.scale(wide, wide);
  c.fillStyle = p.iris;
  c.beginPath();
  c.ellipse(0, 0, 18, 24, 0, 0, TAU);
  c.fill();
  c.fillStyle = p.iris2;
  c.beginPath();
  c.ellipse(0, 11, 13, 11, 0, 0, TAU);
  c.fill();
  c.fillStyle = p.iris;
  c.beginPath();
  c.ellipse(0, 1, 8, 11, 0, 0, TAU);
  c.fill();
  c.restore();
  c.save();
  c.translate(3 + look[0] * 6 * side, look[1] * 4);
  c.scale(side, 1);
  c.fillStyle = "#fff";
  c.beginPath();
  c.ellipse(-7, -10, 6.5, 8, 0.3, 0, TAU);
  c.ellipse(8, 13, 3.4, 4, 0, 0, TAU);
  c.fill();
  c.restore();
  c.fillStyle = p.line;
  c.fill(LASH);
  c.strokeStyle = p.line;
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(24, 21);
  c.quadraticCurveTo(14, 29, 0, 29);
  c.stroke();
  c.restore();
}

export function head(c, p, o) {
  const { look = [0, 0], mouth = "x", open = 0, brow = 0, eye: kind = "open", swing = 0, face = "face", hx = 0, tape = 0, tear = 0, sweat = 0, phones = true, blushAmt = 1 } = o;
  const lx = look[0] + hx, ly = look[1];
  const lw = 7;
  c.lineJoin = c.lineCap = "round";
  const S = (path, fill, w = lw) => {
    if (fill) {
      c.fillStyle = fill;
      c.fill(path);
    }
    if (w) {
      c.strokeStyle = p.line;
      c.lineWidth = w;
      c.stroke(path);
    }
  };
  c.save();
  c.translate(lx * 5, 0);
  S(FACE, p.skin);
  c.save();
  c.clip(FACE);
  c.save();
  c.translate(lx * 3, -4 + ly * 2);
  c.fillStyle = p.skinS;
  c.fill(P("M-110 -130L110 -130L110 34C100 20 96 8 82 0C78 16 70 22 62 26C58 12 54 4 48 -2C44 12 38 20 28 24C22 10 16 0 10 -6C8 8 0 20-14 26C-18 8-24 -2-30 -8C-34 8-44 20-58 24C-60 10-64 0-70 -4C-76 14-84 22-98 26Z"));
  c.restore();
  c.restore();
  const fx = lx * 15, fy = ly * 9;
  if (face === "x") {
    c.save();
    c.translate(fx * 0.7, 36 + fy * 0.6);
    placeholder(c, 128, 96, p.line, "#fff", 6);
    c.restore();
  } else {
    if (p.blush && blushAmt) {
      c.fillStyle = p.blush;
      c.globalAlpha = 0.75 * blushAmt;
      for (const s of [-1, 1]) {
        c.beginPath();
        c.ellipse(fx * 0.9 + s * 58, 58 + fy, 17, 9, 0, 0, TAU);
        c.fill();
      }
      c.globalAlpha = 1;
    } else if (kind === "gt" || blushAmt > 1) {
      c.strokeStyle = p.line;
      c.lineWidth = 3.5;
      for (const s of [-1, 1]) for (let i = -1; i < 2; i++) {
        c.beginPath();
        c.moveTo(fx + s * 60 + i * 9 + 3, 54 + fy);
        c.lineTo(fx + s * 60 + i * 9 - 3, 64 + fy);
        c.stroke();
      }
    }
    for (const s of [-1, 1]) {
      c.save();
      c.translate(fx + s * 40 - lx * s * 2, 28 + fy);
      c.scale(s * (1.06 - Math.max(0, s * lx) * 0.1), 1.1);
      eye(c, p, o, s);
      c.restore();
    }
    c.strokeStyle = p.line;
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(fx * 1.3 - 2, 58 + fy);
    c.lineTo(fx * 1.3 + 2, 60 + fy);
    c.stroke();
    c.save();
    c.translate(fx * 1.05, 76 + fy);
    if (tape < 1) {
      const m = M[mouth];
      if (m && open > 0.04) {
        const q = P(m(open));
        c.save();
        c.fillStyle = p.lip;
        c.fill(q);
        c.clip(q);
        c.fillStyle = p.tongue;
        c.beginPath();
        c.ellipse(0, 18 + 13 * open, 15, 11, 0, 0, TAU);
        c.fill();
        c.fillStyle = "#fff";
        if (mouth !== "u" && mouth !== "o") c.fillRect(-20, -12, 40, 9 + 3 * open);
        c.restore();
        c.strokeStyle = p.line;
        c.lineWidth = 5;
        c.stroke(q);
      } else {
        c.strokeStyle = p.line;
        c.lineWidth = 6;
        c.beginPath();
        if (kind === "smile" || mouth === "w") {
          c.moveTo(-18, 0);
          c.quadraticCurveTo(0, 16, 18, 0);
        } else if (mouth === "f") {
          c.moveTo(-14, 6);
          c.quadraticCurveTo(0, -6, 14, 6);
        } else {
          c.moveTo(-11, 2);
          c.quadraticCurveTo(0, 6, 11, 2);
        }
        c.stroke();
      }
    }
    if (tape) {
      c.rotate(-0.07);
      c.globalAlpha = Math.min(1, tape);
      c.fillStyle = "#ffd900";
      c.strokeStyle = p.line;
      c.lineWidth = 5;
      const q = P("M-46 -16L-41 -10L-46 -4L-41 2L-46 8L-42 14L46 16L41 10L46 4L41 -2L46 -8L42 -14Z");
      c.fill(q);
      c.stroke(q);
      c.globalAlpha = 1;
    }
    c.restore();
    if (tear) {
      c.save();
      c.translate(fx + 48, 58 + fy + tear * 30);
      c.fillStyle = "#fff";
      c.strokeStyle = p.line;
      c.lineWidth = 4.5;
      const q = P("M0 -16C8 -4 12 2 12 9A12 12 0 0 1 -12 9C-12 2 -8 -4 0 -16Z");
      c.fill(q);
      c.stroke(q);
      c.restore();
    }
  }
  c.restore();
  for (const s of [-1, 1]) {
    c.save();
    c.translate(s * 99 + lx * 6, 12);
    c.rotate(-swing * 0.16 - s * 0.05);
    c.scale(s * 0.82, 0.96);
    S(LOCK, p.hair);
    c.restore();
  }
  c.save();
  c.translate(lx * 8, ly * 3);
  S(BANG, p.hair);
  c.fillStyle = p.hi;
  c.fill(RING);
  if (o.sticker !== 0) {
    c.save();
    c.translate(58, -46);
    c.rotate(0.22);
    c.fillStyle = "#ffd900";
    c.strokeStyle = p.line;
    c.lineWidth = 4;
    const q = P("M-32 -13L-28 -8L-32 -2L-28 4L-32 10L-30 14L32 13L28 8L32 2L28 -4L32 -10L30 -14Z");
    c.fill(q);
    c.stroke(q);
    c.fillStyle = "#111";
    c.font = '24px magic';
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(o.label || "仮", 0, 1);
    c.restore();
  }
  c.restore();
  if (face !== "x") {
    c.strokeStyle = p.line;
    c.lineWidth = 6;
    for (const s of [-1, 1]) {
      c.save();
      c.translate(lx * 17 + s * 42, -16 + ly * 9 - brow * 5);
      c.scale(s, 1);
      c.rotate(brow < 0 ? -brow * 0.32 : -brow * 0.14);
      c.beginPath();
      c.moveTo(-17, 3);
      c.quadraticCurveTo(2, -7, 21, 2);
      c.stroke();
      c.restore();
    }
  }
  if (sweat) {
    c.save();
    c.translate(-66 + lx * 10, -52);
    c.rotate(0.5);
    S(P("M0 -18C9 -4 13 2 13 9A13 13 0 0 1 -13 9C-13 2 -9 -4 0 -18Z"), "#fff", 5);
    c.restore();
  }
  if (phones) {
    c.save();
    c.translate(lx * 3, 0);
    c.lineCap = "butt";
    c.beginPath();
    c.ellipse(0, -12, 112, 146, 0, Math.PI * 1.04, Math.PI * 1.96);
    c.strokeStyle = p.line;
    c.lineWidth = 27;
    c.stroke();
    c.strokeStyle = p.phone;
    c.lineWidth = 14;
    c.stroke();
    c.lineCap = "round";
    for (const s of [-1, 1]) {
      c.save();
      c.translate(s * (110 - s * lx * 3), 14);
      c.scale(s, 1);
      S(P("M-18 -46C-18 -54-12 -58-4 -58L6 -58C22 -58 32 -34 32 0C32 34 22 58 6 58L-4 58C-12 58-18 54-18 46Z"), p.phone);
      c.fillStyle = p.phoneS;
      c.fill(P("M8 55C20 50 28 28 28 0C28 -28 20 -50 8 -55C14 -30 14 30 8 55Z"));
      c.fillStyle = p.line;
      c.fill(P("M-18 -46C-18 -54-14 -58-8 -58L-8 58C-14 58-18 54-18 46Z"));
      c.fillStyle = p.mark;
      c.fillRect(-2, -34, 7, 68);
      c.restore();
    }
    c.restore();
  }
}

function backhair(c, p, o) {
  const sw = (o.swing || 0);
  c.save();
  c.transform(1, 0, -sw * 0.12, 1, -((o.look?.[0] || 0) + (o.hx || 0)) * 5, 0);
  c.lineJoin = "round";
  c.fillStyle = p.hair;
  c.strokeStyle = p.line;
  c.lineWidth = 7;
  c.stroke(BACK);
  c.fill(BACK);
  c.fillStyle = p.inner;
  c.fill(INNER);
  c.strokeStyle = p.hair;
  c.lineWidth = 6;
  for (const x of [-96, -74, -48, 48, 72, 94]) {
    c.beginPath();
    c.moveTo(x * 0.9, 84);
    c.quadraticCurveTo(x * 0.95, 116, x * 1.04, 146);
    c.stroke();
  }
  c.restore();
}

function dashed(c, paths, color, w = 4) {
  c.save();
  c.strokeStyle = color;
  c.lineWidth = w;
  c.setLineDash([15, 12]);
  c.lineCap = "butt";
  for (const q of paths) c.stroke(q);
  c.restore();
}

function sleeve(c, p, sx, sy, ex, ey, hx, hy, o = {}) {
  const { halo, open = false } = o, w0 = 33, w1 = 34, w2 = 58;
  const dir = (x0, y0, x1, y1) => {
    const n = Math.atan2(y1 - y0, x1 - x0) + Math.PI / 2;
    return [Math.cos(n), Math.sin(n)];
  };
  const [ax, ay] = dir(sx, sy, ex, ey), [bx, by] = dir(ex, ey, hx, hy);
  const side = Math.sign((ex - sx) * (hy - ey) - (ey - sy) * (hx - ex)) || 1;
  const L = (d, k) => [
    [sx + ax * w0 * d, sy + ay * w0 * d], [ex + ax * w1 * d, ey + ay * w1 * d], [ex + bx * w1 * d, ey + by * w1 * d], [hx + bx * w2 * d, hy + by * w2 * d],
  ];
  const out = L(-side), inn = L(side);
  const mid = [ex + (inn[1][0] + inn[2][0] - 2 * ex) * 0.62, ey + (inn[1][1] + inn[2][1] - 2 * ey) * 0.62];
  const q = new Path2D();
  q.moveTo(...out[0]);
  q.lineTo(...out[1]);
  q.quadraticCurveTo(ex + (out[1][0] + out[2][0] - 2 * ex) * 0.78, ey + (out[1][1] + out[2][1] - 2 * ey) * 0.78, ...out[2]);
  q.lineTo(...out[3]);
  const fx = hx - ex, fy = hy - ey, fl = Math.hypot(fx, fy) || 1;
  q.quadraticCurveTo(hx + (fx / fl) * 16, hy + (fy / fl) * 16, ...inn[3]);
  q.lineTo(...mid);
  q.lineTo(...inn[0]);
  const a = Math.atan2(fy, fx);
  c.lineJoin = c.lineCap = "round";
  const palm = [[0, 0, 26, 0]], fing = open ? [[28, -17, 62, -30], [32, -6, 72, -10], [32, 6, 71, 9], [27, 16, 60, 27], [14, 20 * side, 36, 48 * side]] : [];
  const handShape = (w, wf) => {
    c.lineWidth = w;
    c.beginPath();
    for (const [x, y, z, k] of palm) {
      c.moveTo(x, y);
      c.lineTo(z, k);
    }
    c.stroke();
    c.lineWidth = wf;
    c.beginPath();
    for (const [x, y, z, k] of fing) {
      c.moveTo(x, y);
      c.lineTo(z, k);
    }
    c.stroke();
  };
  const place = (fn) => {
    c.save();
    c.translate(hx, hy);
    c.rotate(a);
    fn();
    c.restore();
  };
  if (halo) {
    c.strokeStyle = halo;
    c.lineWidth = 34;
    c.stroke(q);
    place(() => handShape(80, 48));
  }
  place(() => {
    c.strokeStyle = p.line;
    handShape(56, 29);
    c.strokeStyle = p.skin;
    handShape(43, 16);
    if (!open) {
      c.strokeStyle = p.line;
      c.lineWidth = 4;
      c.beginPath();
      for (const y of [-10, 0, 10]) {
        c.moveTo(46, y);
        c.lineTo(30, y);
      }
      c.stroke();
    }
  });
  c.fillStyle = p.cloth;
  c.fill(q);
  c.strokeStyle = p.line;
  c.lineWidth = 7;
  c.stroke(q);
  c.save();
  c.clip(q);
  c.strokeStyle = p.clothS;
  c.lineWidth = 22;
  c.beginPath();
  c.moveTo(...mid);
  c.lineTo(...inn[3]);
  c.stroke();
  c.restore();
  c.strokeStyle = p.line;
  c.lineWidth = 7;
  c.stroke(q);
  place(() => dashed(c, [P(`M-20 ${-w2 * 0.86}Q-8 0-20 ${w2 * 0.86}`)], p.mark, 4));
}

export function mic(c, p, x, y, r, s = 1) {
  c.save();
  c.translate(x, y);
  c.rotate(r);
  c.scale(s, s);
  c.lineJoin = "round";
  c.strokeStyle = p.line;
  c.lineWidth = 7;
  const b = P("M-13 28L13 28L9 118L-9 118Z");
  c.fillStyle = "#222";
  c.fill(b);
  c.stroke(b);
  const h = P("M-26 0A26 26 0 0 1 26 0L22 24L-22 24Z");
  c.fillStyle = "#d9d9d9";
  c.fill(h);
  c.stroke(h);
  c.lineWidth = 3;
  c.beginPath();
  for (let i = -18; i < 24; i += 12) {
    c.moveTo(i, -16);
    c.lineTo(i * 0.8, 22);
  }
  c.moveTo(-24, -2);
  c.lineTo(24, -2);
  c.moveTo(-23, 11);
  c.lineTo(23, 11);
  c.stroke();
  c.fillStyle = p.mark;
  c.fillRect(-22, 22, 44, 9);
  c.restore();
}

export function girl(c, o) {
  const p = typeof o.pal === "object" ? o.pal : PAL[o.pal || "gray"];
  const s = o.s || 1;
  c.save();
  c.translate(o.x || 0, o.y || 0);
  c.rotate(o.rot || 0);
  c.scale(s * (o.flip ? -1 : 1), s);
  const sq = o.squash || 0;
  c.scale(1 + sq * 0.12, 1 - sq * 0.12);
  const tilt = o.tilt || 0;
  const hd = () => {
    c.save();
    c.translate(o.hdx || 0, (o.hdy || 0));
    c.translate(0, 90);
    c.rotate(tilt);
    c.translate(0, -90);
    return c;
  };
  if (o.halo) {
    c.strokeStyle = o.halo;
    c.fillStyle = o.halo;
    c.lineWidth = 34;
    c.lineJoin = "round";
    if (o.body !== "head") {
      c.stroke(o.body === "chibi" ? P("M-54 120L54 120L70 300L50 372L-50 372L-70 300Z") : SHIRT);
    }
    hd();
    c.stroke(BACK);
    c.beginPath();
    c.ellipse(0, -12, 122, 156, 0, Math.PI, TAU);
    c.stroke();
    for (const q of [-1, 1]) {
      c.beginPath();
      c.ellipse(q * 122, 14, 22, 56, 0, 0, TAU);
      c.stroke();
    }
    c.restore();
  }
  hd();
  backhair(c, p, o);
  c.restore();
  if (o.body === "chibi") chibi(c, p, o);
  else if (o.body !== "head") {
    c.fillStyle = p.skin;
    c.strokeStyle = p.line;
    c.lineWidth = 7;
    c.fill(TORSO);
    c.stroke(TORSO);
    c.fillStyle = p.skinS;
    c.fill(P("M-32 106L32 106C34 118 36 126 42 132C20 150-20 146-38 128C-34 120-32 114-32 106Z"));
    c.fillStyle = p.cloth;
    c.fill(SHIRT);
    c.fillStyle = p.clothS;
    c.fill(SHIRTS);
    c.stroke(SHIRT);
    dashed(c, SEAM, p.mark);
    if (o.badge !== 0) {
      c.save();
      c.translate(66, 276);
      c.rotate(-0.14);
      c.strokeStyle = p.mark;
      c.lineWidth = 6;
      c.beginPath();
      c.arc(0, 0, 41, 0, TAU);
      c.stroke();
      c.fillStyle = p.mark;
      c.font = '54px lub';
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(o.badge || "仮", 0, 3);
      c.restore();
    }
  }
  hd();
  head(c, p, o);
  c.restore();
  if (o.mic) mic(c, p, o.mic[0], o.mic[1], o.mic[2] || 0, o.mic[3] || 1);
  for (const a of o.arms || []) sleeve(c, p, ...a.slice(0, 6), { halo: o.halo, open: !o.mic && !o.fist });
  c.restore();
}

function chibi(c, p, o) {
  const w = o.walk || 0, j = o.jump || 0;
  c.lineJoin = c.lineCap = "round";
  for (const s of [-1, 1]) {
    const k = Math.sin(w * TAU + (s > 0 ? Math.PI : 0));
    const fx = s * 24 + k * 34, fy = 366 - Math.max(0, Math.cos(w * TAU + (s > 0 ? Math.PI : 0))) * 26 * (w ? 1 : 0) - j * 24;
    c.strokeStyle = p.line;
    c.lineWidth = 26;
    c.beginPath();
    c.moveTo(s * 22, 270);
    c.lineTo(fx, fy);
    c.stroke();
    c.strokeStyle = p.skin;
    c.lineWidth = 13;
    c.stroke();
    c.fillStyle = p.line;
    c.beginPath();
    c.ellipse(fx + 8, fy + 6, 27, 14, k * 0.3, 0, TAU);
    c.fill();
  }
  const arm = (s) => {
    const a = o.armA ? o.armA[s < 0 ? 0 : 1] : 0.5 + 0.25 * Math.sin(w * TAU + (s > 0 ? 0 : Math.PI));
    c.save();
    c.translate(s * 46, 150);
    c.rotate(-s * a);
    c.fillStyle = p.cloth;
    c.strokeStyle = p.line;
    c.lineWidth = 7;
    const q = P("M-16 -6L16 -6L24 92L-24 92Z");
    c.stroke(q);
    c.fill(q);
    c.restore();
  };
  arm(-1);
  arm(1);
  const b = P("M-46 116C-20 128 20 128 46 116L74 290C40 304-40 304-74 290Z");
  c.fillStyle = p.cloth;
  c.strokeStyle = p.line;
  c.lineWidth = 7;
  c.fill(b);
  c.stroke(b);
  dashed(c, [P("M-68 274C-40 288 40 288 68 274")], p.mark, 4);
  c.fillStyle = p.mark;
  c.font = '50px lub';
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(o.badge || "仮", 0, 214);
}
