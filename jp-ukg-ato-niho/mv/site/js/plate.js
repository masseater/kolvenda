export const css = (i) => `rgb(${Math.round(i[1] * 255)},${Math.round(i[2] * 255)},${Math.round(i[0] * 255)})`;
export class Plate {
  constructor(w, h) {
    this.w = w;
    this.h = h;
    this.C = Object.assign(document.createElement("canvas"), { width: w, height: h });
    this.K = Object.assign(document.createElement("canvas"), { width: w, height: h });
    this.c = this.C.getContext("2d", { willReadFrequently: false });
    this.k = this.K.getContext("2d", { willReadFrequently: false });
    this.used = false;
  }
  resize(w, h) {
    if (this.w === w && this.h === h) return;
    this.w = this.C.width = this.K.width = w;
    this.h = this.C.height = this.K.height = h;
  }
  clear() {
    for (const x of [this.c, this.k]) {
      x.setTransform(1, 0, 0, 1, 0, 0);
      x.globalAlpha = 1;
      x.globalCompositeOperation = "source-over";
      x.clearRect(0, 0, this.w, this.h);
    }
    this.used = false;
  }
  each(f) {
    f(this.c);
    f(this.k);
    return this;
  }
  save() {
    return this.each((x) => x.save());
  }
  restore() {
    return this.each((x) => x.restore());
  }
  tr(x, y, s = 1, sy = s, r = 0) {
    return this.each((q) => {
      q.translate(x, y);
      if (r) q.rotate(r);
      q.scale(s, sy);
    });
  }
  clip(path) {
    return this.each((x) => {
      x.beginPath();
      path(x);
      x.clip();
    });
  }
  op(ink, a, f) {
    this.used = true;
    const { c, k } = this;
    c.globalAlpha = a;
    c.fillStyle = c.strokeStyle = css(ink);
    f(c);
    c.globalAlpha = 1;
    k.globalCompositeOperation = "destination-out";
    k.globalAlpha = a;
    k.fillStyle = k.strokeStyle = "#000";
    f(k);
    if (ink[3] > 0) {
      k.globalCompositeOperation = "lighter";
      k.globalAlpha = a * ink[3];
      f(k);
    }
    k.globalCompositeOperation = "source-over";
    k.globalAlpha = 1;
    return this;
  }
  fill(ink, path, a = 1, rule = "nonzero") {
    return this.op(ink, a, (x) => {
      x.beginPath();
      path(x);
      x.fill(rule);
    });
  }
  line(ink, w, path, a = 1, cap = "round") {
    return this.op(ink, a, (x) => {
      x.beginPath();
      path(x);
      x.lineWidth = w;
      x.lineCap = cap;
      x.lineJoin = "round";
      x.stroke();
    });
  }
  key(w, path, a = 1) {
    this.used = true;
    const k = this.k;
    k.globalAlpha = a;
    k.strokeStyle = "#000";
    k.lineWidth = w;
    k.lineCap = k.lineJoin = "round";
    k.beginPath();
    path(k);
    k.stroke();
    k.globalAlpha = 1;
    return this;
  }
  taper(pts, w, a = 1, ink) {
    const f = (x) => {
      const L = [], R = [], n = 22, P = sample(pts, n);
      for (let i = 0; i <= n; i++) {
        const p = P[i], q = P[Math.min(n, i + 1)], o = P[Math.max(0, i - 1)], dx = q[0] - o[0], dy = q[1] - o[1], l = Math.hypot(dx, dy) || 1, t = i / n, h = (w / 2) * Math.pow(Math.sin(Math.PI * Math.min(1, 0.08 + t * 0.9)), 0.7);
        L.push([p[0] - (dy / l) * h, p[1] + (dx / l) * h]);
        R.unshift([p[0] + (dy / l) * h, p[1] - (dx / l) * h]);
      }
      x.beginPath();
      [...L, ...R].forEach((p, i) => (i ? x.lineTo(...p) : x.moveTo(...p)));
      x.closePath();
      x.fill();
    };
    if (ink) return this.op(ink, a, f);
    this.used = true;
    this.k.globalAlpha = a;
    this.k.fillStyle = "#000";
    f(this.k);
    this.k.globalAlpha = 1;
    return this;
  }
  text(ink, s, x, y, a = 1) {
    return this.op(ink, a, (q) => q.fillText(s, x, y));
  }
  font(f, align = "center", base = "middle") {
    return this.each((x) => {
      x.font = f;
      x.textAlign = align;
      x.textBaseline = base;
    });
  }
}
export function sample(p, n) {
  const o = [];
  if (p.length === 2) for (let i = 0; i <= n; i++) o.push([p[0][0] + ((p[1][0] - p[0][0]) * i) / n, p[0][1] + ((p[1][1] - p[0][1]) * i) / n]);
  else {
    const m = p.length - 1, g = (i) => p[Math.max(0, Math.min(m, i))];
    for (let i = 0; i <= n; i++) {
      const u = (i / n) * m, k = Math.min(m - 1, Math.floor(u)), t = u - k, a = g(k - 1), b = g(k), c = g(k + 1), d = g(k + 2);
      o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t)));
    }
  }
  return o;
}
export const curve = (x, p, close) => {
  const q = close ? [...p, p[0]] : p, s = sample(q, q.length * 10);
  s.forEach((v, i) => (i ? x.lineTo(...v) : x.moveTo(...v)));
  if (close) x.closePath();
};
export const poly = (x, p) => {
  p.forEach((v, i) => (i ? x.lineTo(...v) : x.moveTo(...v)));
  x.closePath();
};
export const rrect = (x, a, b, w, h, r) => x.roundRect(a, b, w, h, r);
export const F = { min: "zant", go: "zkk", dot: "dot" };
