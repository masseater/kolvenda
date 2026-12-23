import { clamp, ease, lerp, rnd, voice, swing, hit, TAU, last } from "./core.js";
import { T, F, width } from "./type.js";
import { girl as rawGirl, placeholder } from "./girl.js";
export { placeholder };
export const G = "#00b84a", INK = "#111111", WH = "#ffffff", Y = "#ffd900", R = "#ff2d55", GR = "#d9d9d9", SKY = "#4cc3ff", DK = "#0c0c0c";
const P = (s) => new Path2D(s);

const CK = new Map();
export function checker(c, size = 26) {
  if (!CK.has(size)) {
    const k = document.createElement("canvas");
    k.width = k.height = size * 2;
    const x = k.getContext("2d");
    x.fillStyle = "#fff";
    x.fillRect(0, 0, size * 2, size * 2);
    x.fillStyle = "#cfcfcf";
    x.fillRect(0, 0, size, size);
    x.fillRect(size, size, size, size);
    CK.set(size, c.createPattern(k, "repeat"));
  }
  return CK.get(size);
}
const GHOST = [P("M-104 -30C-112 -110-56 -146 0 -146C56 -146 112 -110 104 -30C106 20 116 70 128 122C112 132 96 128 84 118L60 136C76 144 96 148 112 154C160 172 182 204 192 250L222 460L230 1500L-230 1500L-222 460L-192 250C-182 204-160 172-112 154C-96 148-76 144-60 136L-88 118C-100 130-118 134-134 124C-118 72-106 20-104 -30Z"), P("M-142 14C-142 -110 -90 -172 0 -172C90 -172 142 -110 142 14")];
export function ghost(c, o) {
  c.save();
  c.translate(o.x || 0, o.y || 0);
  c.rotate(o.rot || 0);
  c.scale(o.s || 1, o.s || 1);
  c.fillStyle = checker(c, 18);
  c.fill(GHOST[0]);
  c.setLineDash([22, 15]);
  c.strokeStyle = "#8a8a8a";
  c.lineWidth = 7;
  c.stroke(GHOST[0]);
  c.stroke(GHOST[1]);
  c.restore();
}
export function icon(c, o) {
  c.save();
  c.translate(o.x, o.y);
  c.scale(o.s, o.s);
  c.fillStyle = o.fill || "#c4c4c4";
  c.strokeStyle = o.fill || "#c4c4c4";
  c.fill(GHOST[0]);
  c.lineWidth = 20;
  c.beginPath();
  c.ellipse(0, -12, 118, 152, 0, Math.PI, TAU);
  c.stroke();
  for (const s of [-1, 1]) {
    c.beginPath();
    c.ellipse(s * 122, 14, 24, 56, 0, 0, TAU);
    c.fill();
  }
  if (o.eyes) {
    c.fillStyle = "#fff";
    for (const s of [-1, 1]) {
      c.beginPath();
      c.ellipse(s * 38 + o.look[0] * 16, 22 + o.look[1] * 12, 9, Math.max(1, 15 * (1 - o.blink)), 0, 0, TAU);
      c.fill();
    }
  }
  c.restore();
}
export const blinkAt = (p) => {
  const k = Math.floor(p / 26), u = p - k * 26 - rnd(k, 3) * 18;
  return u > 0 && u < 1.8 ? Math.sin((u / 1.8) * Math.PI) : 0;
};
export function sg(c, p, S, o = {}) {
  if (S.gone && !o.keep) return ghost(c, o);
  const v = voice(p), k = hit("kick", p, 0.7);
  const lk = o.look || S.look || [0, 0];
  rawGirl(c, {
    mouth: v.m, open: v.o, blink: o.eye && o.eye !== "open" ? 0 : blinkAt(p + (o.seed || 0) * 7), swing: swing(p + (o.seed || 0)), squash: k * 0.5, tilt: Math.sin((p / 16) * TAU + (o.seed || 0)) * 0.05, ...o, look: lk,
    label: o.label ?? S.label, badge: o.badge ?? S.badge,
  });
}
export function tape(c, s, x, y, size, o = {}) {
  const { rot = 0, col = Y, ink = INK, a = 1, pad = 0.55, f = "magic", w } = o;
  if (a <= 0) return;
  const tw = (w ?? width(s, f, size)) + size * pad * 2, h = size * 1.55;
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  if (o.s) c.scale(o.s, o.s);
  c.globalAlpha *= a;
  c.beginPath();
  const n = 5;
  c.moveTo(-tw / 2, -h / 2);
  c.lineTo(tw / 2, -h / 2);
  for (let i = 1; i <= n * 2; i++) c.lineTo(tw / 2 + (i % 2 ? h * 0.09 : 0), -h / 2 + (h * i) / (n * 2));
  c.lineTo(-tw / 2, h / 2);
  for (let i = n * 2 - 1; i >= 0; i--) c.lineTo(-tw / 2 - (i % 2 ? h * 0.09 : 0), -h / 2 + (h * i) / (n * 2));
  c.closePath();
  c.fillStyle = "rgba(0,0,0,.18)";
  c.save();
  c.translate(size * 0.08, size * 0.12);
  c.fill();
  c.restore();
  c.fillStyle = col;
  c.fill();
  c.fillStyle = "rgba(255,255,255,.28)";
  c.fillRect(-tw / 2, -h / 2, tw, h * 0.13);
  T(c, s, 0, 0, size, { f, fill: ink });
  c.restore();
}
export function stamp(c, s, x, y, r, o = {}) {
  const { rot = -0.12, col = R, a = 1, box } = o;
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.globalAlpha *= a;
  c.strokeStyle = col;
  c.lineWidth = r * 0.12;
  if (box) {
    const w = width(s, "lub", r * 1.3) + r * 0.7;
    c.strokeRect(-w / 2, -r, w, r * 2);
    T(c, s, 0, 0, r * 1.3, { f: "lub", fill: col });
  } else {
    c.beginPath();
    c.arc(0, 0, r, 0, TAU);
    c.stroke();
    T(c, s, 0, 0, s.length > 1 ? (r * 1.7) / s.length : r * 1.3, { f: "lub", fill: col });
  }
  c.restore();
}
export function win(c, x, y, w, h, title, o = {}) {
  const { bar = 46, col = "#fff", head = INK, ink = "#fff", rot = 0, s = 1 } = o;
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.scale(s, s);
  c.fillStyle = "rgba(0,0,0,.28)";
  c.fillRect(-w / 2 + 14, -h / 2 + 14, w, h);
  c.fillStyle = col;
  c.fillRect(-w / 2, -h / 2, w, h);
  c.fillStyle = head;
  c.fillRect(-w / 2, -h / 2, w, bar);
  c.strokeStyle = INK;
  c.lineWidth = 5;
  c.strokeRect(-w / 2, -h / 2, w, h);
  T(c, title, -w / 2 + bar * 0.4, -h / 2 + bar / 2, bar * 0.52, { f: "bold", fill: ink, align: "left" });
  c.strokeStyle = ink;
  c.lineWidth = 4;
  c.beginPath();
  const q = bar * 0.17, ex = w / 2 - bar * 0.55, ey = -h / 2 + bar / 2;
  c.moveTo(ex - q, ey - q);
  c.lineTo(ex + q, ey + q);
  c.moveTo(ex + q, ey - q);
  c.lineTo(ex - q, ey + q);
  c.stroke();
  if (o.draw) {
    c.save();
    c.beginPath();
    c.rect(-w / 2 + 3, -h / 2 + bar, w - 6, h - bar - 3);
    c.clip();
    c.translate(0, bar / 2);
    o.draw(c, w, h - bar);
    c.restore();
  }
  c.restore();
}
const CUR = P("M0 0L0 74L18 58L30 86L44 80L32 52L56 52Z");
export function cursor(c, x, y, s = 1, down = 0, hand = false) {
  c.save();
  c.translate(x, y);
  c.scale(s * (1 - down * 0.15), s * (1 - down * 0.15));
  c.lineJoin = "round";
  c.fillStyle = "#fff";
  c.strokeStyle = INK;
  c.lineWidth = 7;
  c.stroke(CUR);
  c.fill(CUR);
  c.restore();
}
export function button(c, s, x, y, w, h, o = {}) {
  const { down = 0, col = R, ink = WH, hover = 0, size = h * 0.52 } = o;
  const d = h * 0.16;
  c.save();
  c.translate(x, y);
  c.lineJoin = "round";
  c.fillStyle = INK;
  c.strokeStyle = INK;
  c.lineWidth = 8;
  c.beginPath();
  c.rect(-w / 2, -h / 2 + d, w, h);
  c.fill();
  c.stroke();
  c.translate(0, d * down * 0.9);
  c.fillStyle = col;
  c.beginPath();
  c.rect(-w / 2, -h / 2, w, h);
  c.fill();
  c.stroke();
  if (hover) {
    c.fillStyle = "rgba(255,255,255,.25)";
    c.fillRect(-w / 2, -h / 2, w, h);
  }
  T(c, s, 0, 0, size, { fill: ink });
  c.restore();
}
export function wire(c, x, y, w, h, o = {}) {
  c.save();
  c.translate(x, y);
  placeholder(c, w, h, o.line || "#8f8f8f", o.fill || "#ededed", o.lw || 2);
  if (o.label) {
    c.font = `${o.size || 30}px ${F.raw}`;
    const tw = c.measureText(o.label).width;
    c.fillStyle = o.fill || "#ededed";
    c.fillRect(-tw / 2 - 12, -(o.size || 30) * 0.8, tw + 24, (o.size || 30) * 1.6);
    T(c, o.label, 0, 0, o.size || 30, { f: "raw", fill: "#555" });
  }
  c.restore();
}
export function bubble(c, x, y, w, h, o = {}) {
  c.save();
  c.fillStyle = o.fill || WH;
  c.strokeStyle = o.line || INK;
  c.lineWidth = 7;
  c.lineJoin = "round";
  c.beginPath();
  c.rect(x - w / 2, y - h / 2, w, h);
  c.fill();
  c.stroke();
  c.restore();
}
export function bg(c, S, col) {
  c.fillStyle = col;
  c.fillRect(0, 0, S.W, S.H);
}
export function star(c, x, y, r, n, k, rot, fill, stroke, lw = 7) {
  c.beginPath();
  for (let i = 0; i < n * 2; i++) {
    const a = rot + (i * Math.PI) / n, q = i % 2 ? r * k : r;
    c[i ? "lineTo" : "moveTo"](x + Math.cos(a) * q, y + Math.sin(a) * q);
  }
  c.closePath();
  if (fill) {
    c.fillStyle = fill;
    c.fill();
  }
  if (stroke) {
    c.lineJoin = "round";
    c.strokeStyle = stroke;
    c.lineWidth = lw;
    c.stroke();
  }
}
export const PICT = {
  縫(c, p) {
    c.save();
    c.fillStyle = "#fff";
    c.strokeStyle = INK;
    c.lineWidth = 9;
    c.lineJoin = c.lineCap = "round";
    const d = P("M-70 -210L-150 -170L-190 -40L-120 -20L-110 -60L-100 220L100 220L110 -60L120 -20L190 -40L150 -170L70 -210C40 -170-40 -170-70 -210Z");
    c.fill(d);
    c.stroke(d);
    c.strokeStyle = R;
    c.lineWidth = 8;
    c.setLineDash([26, 18]);
    c.lineDashOffset = -p * 26;
    for (const q of ["M-86 196L86 196", "M-92 -150L-84 196", "M92 -150L84 196", "M-170 -58L-126 -44", "M170 -58L126 -44"]) c.stroke(P(q));
    c.setLineDash([]);
    c.translate(86 - ((p * 60) % 172), 196);
    c.rotate(0.5);
    c.strokeStyle = INK;
    c.lineWidth = 11;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(120, 0);
    c.stroke();
    c.beginPath();
    c.ellipse(134, 0, 14, 7, 0, 0, TAU);
    c.lineWidth = 6;
    c.stroke();
    c.restore();
  },
  止(c, p) {
    wire(c, 0, 0, 380, 270, { line: INK, fill: "#fff", lw: 9 });
    const k = (i) => ease.back(clamp((p - i * 0.45) / 0.5));
    [[-190, -135, -0.8], [190, -135, 0.8], [190, 135, -0.8], [-190, 135, 0.8]].forEach(([x, y, r], i) => k(i) > 0.01 && tape(c, "", x, y, 46, { rot: r, w: 90, s: k(i), col: i % 2 ? G : R }));
  },
  押(c, p) {
    c.fillStyle = "#fff";
    c.strokeStyle = INK;
    c.lineWidth = 9;
    c.fillRect(-200, -190, 400, 390);
    c.fillStyle = R;
    c.fillRect(-200, -190, 400, 84);
    c.strokeRect(-200, -190, 400, 390);
    for (let i = 0; i < 20; i++) {
      const x = -160 + (i % 5) * 80, y = -66 + ((i / 5) | 0) * 72;
      const on = i === 7 || i === 8 || i === 13;
      c.fillStyle = on ? "#111" : "#cfcfcf";
      if (on && p > 0.5 + (i % 3) * 0.6) {
        c.setLineDash([8, 7]);
        c.lineWidth = 6;
        c.strokeRect(x - 34, y - 30, 68, 60);
        c.setLineDash([]);
        T(c, "仮", x, y, 44, { f: "magic" });
      } else {
        c.beginPath();
        c.arc(x, y, 9, 0, TAU);
        c.fill();
      }
    }
    for (const x of [-110, 110]) {
      c.fillStyle = INK;
      c.fillRect(x - 11, -230, 22, 66);
    }
  },
  住(c, p) {
    c.strokeStyle = INK;
    c.lineWidth = 9;
    c.lineJoin = "round";
    const f = (q, col) => {
      c.fillStyle = col;
      c.fill(P(q));
      c.stroke(P(q));
    };
    f("M-210 -20L0 -190L210 -20L170 -20L170 200L-170 200L-170 -20Z", "#d9a05b");
    f("M-170 -20L0 -158L170 -20L0 20Z", "#efc185");
    f("M-52 200L-52 60L52 60L52 200Z", "#5a3a1a");
    c.fillStyle = "#fff";
    T(c, "ワレモノ", 0, 40 - 6, 34, { f: "bold", fill: INK });
    c.fillStyle = INK;
    c.beginPath();
    c.arc(34, 134, 7, 0, TAU);
    c.fill();
    tape(c, "表札（仮）", 122, 108, 26, { rot: -0.08 });
  },
  契(c, p) {
    c.fillStyle = "#fff";
    c.strokeStyle = INK;
    c.lineWidth = 9;
    c.fillRect(-160, -220, 320, 440);
    c.strokeRect(-160, -220, 320, 440);
    T(c, "契約書", 0, -168, 52, { f: "lub" });
    c.lineWidth = 8;
    c.strokeStyle = "#bbb";
    for (let i = 0; i < 6; i++) {
      c.beginPath();
      c.moveTo(-120, -104 + i * 38);
      c.lineTo(i % 3 === 2 ? 30 : 120, -104 + i * 38);
      c.stroke();
    }
    const k = clamp((p - 2) / 0.6);
    if (k > 0) stamp(c, "仮", 74, 150, 54 + (1 - ease.expo(k)) * 120, { a: k });
  },
  免(c) {
    c.fillStyle = "#fff";
    c.strokeStyle = INK;
    c.lineWidth = 9;
    c.fillRect(-250, -130, 500, 260);
    c.strokeRect(-250, -130, 500, 260);
    T(c, "仮免許", 0, -52, 88, { f: "lub" });
    T(c, "練習中", 0, 52, 112, { f: "lub" });
  },
  眠(c, p) {
    c.fillStyle = "#26305e";
    c.strokeStyle = INK;
    c.lineWidth = 9;
    const m = P("M-210 -70C-120 -104 120 -104 210 -70C230 20 170 96 90 80C40 70 30 30 0 30C-30 30-40 70-90 80C-170 96-230 20-210 -70Z");
    c.fill(m);
    c.stroke(m);
    c.strokeStyle = "#fff";
    c.lineWidth = 10;
    c.lineCap = "round";
    for (const s of [-1, 1]) {
      c.beginPath();
      c.arc(s * 104, -26, 40, 0.25, Math.PI - 0.25);
      c.stroke();
    }
    for (let i = 0; i < 3; i++) T(c, "Z", 130 + i * 56, -130 - i * 50, 60 + i * 22, { rot: 0.15 * Math.sin(p * 2 + i) });
  },
  病(c, p) {
    c.save();
    c.rotate(0.7);
    c.fillStyle = "#fff";
    c.strokeStyle = INK;
    c.lineWidth = 9;
    c.lineCap = "round";
    const b = P("M-36 -220A36 36 0 0 1 36 -220L36 120A62 62 0 1 1 -36 120Z");
    c.fill(b);
    c.stroke(b);
    c.fillStyle = R;
    c.beginPath();
    c.arc(0, 168, 42, 0, TAU);
    c.fill();
    const h = 300 * ease.expo(p / 1.2);
    c.fillRect(-13, 160 - h, 26, h);
    c.restore();
  },
  面(c, p) {
    c.strokeStyle = INK;
    c.lineWidth = 9;
    c.lineJoin = "round";
    c.fillStyle = "#fff";
    const m = P("M-170 -150C-60 -190 60 -190 170 -150C190 40 110 190 0 210C-110 190-190 40-170 -150Z");
    c.fill(m);
    c.stroke(m);
    c.fillStyle = INK;
    for (const s of [-1, 1]) {
      c.save();
      c.scale(s, 1);
      c.fill(P("M34 -40C60 -86 116 -84 138 -46C108 -36 70 -30 34 -40Z"));
      c.restore();
    }
    c.fill(P("M-80 66C-40 100 40 100 80 66C60 150-60 150-80 66Z"));
    c.fillStyle = R;
    c.fillRect(-22, -4, 44, 12);
  },
  恋(c, p) {
    c.save();
    c.scale(1 + 0.1 * Math.exp(-((p * 1) % 4)), 1 + 0.1 * Math.exp(-((p * 1) % 4)));
    const h = P("M0 190C-260 20-220 -190-100 -190C-40 -190 0 -140 0 -110C0 -140 40 -190 100 -190C220 -190 260 20 0 190Z");
    c.fillStyle = "#07240f";
    c.fill(h);
    c.save();
    c.clip(h);
    c.strokeStyle = G;
    c.lineWidth = 5;
    for (let i = -6; i < 7; i++) {
      c.beginPath();
      c.moveTo(-260, i * 40 + ((p * 10) % 40));
      c.lineTo(260, i * 40 + ((p * 10) % 40));
      c.moveTo(i * 44, -220);
      c.quadraticCurveTo(i * 62, 0, i * 30, 220);
      c.stroke();
    }
    c.restore();
    c.strokeStyle = INK;
    c.lineWidth = 9;
    c.stroke(h);
    c.restore();
  },
  払(c, p) {
    c.fillStyle = "#fff";
    c.strokeStyle = INK;
    c.lineWidth = 9;
    c.lineJoin = "round";
    c.beginPath();
    const k = ease.expo(p / 3), b = -200 + 420 * k;
    c.moveTo(-140, -200);
    c.lineTo(140, -200);
    c.lineTo(140, b);
    for (let i = 1; i <= 10; i++) c.lineTo(140 - i * 28, b + (i % 2 ? 20 : 0));
    c.closePath();
    c.fill();
    c.stroke();
    c.save();
    c.clip();
    T(c, "領収書（仮）", 0, -150, 40, { f: "lub" });
    [["恋", "未払"], ["涙", "未払"], ["声", "未払"]].forEach(([a, d], i) => {
      T(c, a, -100, -76 + i * 56, 38, { f: "lub", align: "left" });
      T(c, d, 110, -76 + i * 56, 38, { f: "lub", align: "right", fill: R });
    });
    T(c, "合計　？円", 0, 126, 46, { f: "lub" });
    c.restore();
  },
};
