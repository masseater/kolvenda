import { heavy } from "./font.js";
export const COLS = 40, ROWS = 25, PW = 80, PH = 75;
export const K = 0, R = 1, G = 2, Y = 3, B = 4, M = 5, C = 6, W = 7, CLEAR = 8;
export class Page {
  constructor() {
    this.cells = new Uint8Array(COLS * ROWS * 4);
    this.sx = new Uint8Array(PW * PH);
    this.clear();
  }
  clear(bg = K) {
    this.sx.fill(bg);
    for (let i = 0; i < COLS * ROWS; i++) {
      this.cells[i * 4] = 32;
      this.cells[i * 4 + 1] = W | (bg << 4);
      this.cells[i * 4 + 2] = 0;
    }
    return this;
  }
  px(x, y, c) {
    x = Math.round(x);
    y = Math.round(y);
    if (x >= 0 && x < PW && y >= 0 && y < PH) this.sx[y * PW + x] = c;
  }
  rect(x, y, w, h, c) {
    const x0 = Math.max(0, Math.round(x)), x1 = Math.min(PW, Math.round(x + w)), y0 = Math.max(0, Math.round(y)), y1 = Math.min(PH, Math.round(y + h));
    for (let j = y0; j < y1; j++) for (let i = x0; i < x1; i++) this.sx[j * PW + i] = c;
  }
  fill(f, x0 = 0, y0 = 0, x1 = PW, y1 = PH) {
    for (let y = y0; y < y1; y++)
      for (let x = x0; x < x1; x++) {
        const c = f(x, y, this.sx[y * PW + x]);
        if (c >= 0) this.sx[y * PW + x] = c;
      }
  }
  big(s, x, y, scale, c, gap = 1) {
    x = Math.round(x);
    y = Math.round(y);
    for (const ch of s) {
      const g = heavy(ch, scale);
      for (let j = 0; j < g.h; j++)
        for (let i = 0; i < g.w; i++)
          if (g.bits[j * g.w + i]) {
            const X = x + i, Y2 = y + j;
            if (X >= 0 && X < PW && Y2 >= 0 && Y2 < PH) this.sx[Y2 * PW + X] = typeof c === "function" ? c(X, Y2) : c;
          }
      x += g.w + gap;
    }
    return x - gap;
  }
  bigW(s, scale, gap = 1) {
    return s.length * (6 * scale + gap) - gap;
  }
  flush(r0 = 0, r1 = ROWS, sep = 0) {
    const n = new Uint8Array(9);
    for (let r = r0; r < r1; r++)
      for (let c = 0; c < COLS; c++) {
        n.fill(0);
        const v = [];
        for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) v.push(this.sx[(r * 3 + j) * PW + c * 2 + i]);
        for (const q of v) n[q]++;
        let a = 0, b = -1;
        for (let q = 1; q < 9; q++) if (n[q] > n[a]) a = q;
        for (let q = 0; q < 9; q++) if (q !== a && n[q] && (b < 0 || n[q] > n[b])) b = q;
        let fg = b < 0 ? W : b, bg = a;
        if (fg === K || fg === CLEAR) [fg, bg] = [bg, fg];
        let bits = 0;
        v.forEach((q, i) => {
          if (q === fg || (q !== bg && fg !== K && q !== K && q !== CLEAR)) bits |= 1 << i;
        });
        const o = (r * COLS + c) * 4;
        this.cells[o] = 128 + bits;
        this.cells[o + 1] = fg | (bg << 4);
        this.cells[o + 2] = sep ? 4 : 0;
      }
    return this;
  }
  text(row, col, s, fg = W, bg = K, o = {}) {
    for (let i = 0; i < s.length; i++) {
      const c = col + i;
      if (c < 0 || c >= COLS || row < 0 || row >= ROWS) continue;
      const code = s[i] === "£" ? 163 : s.charCodeAt(i), fl = (o.flash ? 8 : 0) | (code === 163 ? 16 : 0);
      const put = (r, dh) => {
        if (r >= ROWS) return;
        const k = (r * COLS + c) * 4;
        this.cells[k] = code;
        this.cells[k + 1] = fg | (bg << 4);
        this.cells[k + 2] = dh | fl;
      };
      if (o.dh) {
        put(row, 1);
        put(row + 1, 2);
      } else put(row, 0);
    }
    return this;
  }
  center(row, s, fg, bg, o) {
    return this.text(row, Math.floor((COLS - s.length) / 2), s, fg, bg, o);
  }
  band(row, bg, n = 1) {
    for (let r = row; r < row + n; r++)
      for (let c = 0; c < COLS; c++) {
        const k = (r * COLS + c) * 4;
        this.cells[k] = 32;
        this.cells[k + 1] = W | (bg << 4);
        this.cells[k + 2] = 0;
      }
    return this;
  }
}
