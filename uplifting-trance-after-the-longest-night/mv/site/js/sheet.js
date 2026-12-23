export const SHEET = [1, 0.4, 0.4, 0.035];

const face = async (family, url, range) => {
  const r = await fetch(url), f = new FontFace(family, await r.arrayBuffer(), range ? { unicodeRange: range } : {});
  document.fonts.add(await f.load());
};
const canvas = document.createElement("canvas");

export const paint = {
  ready: () =>
    Promise.allSettled([
      face("Pencil", "fonts/la-belle-aurore.woff2"),
      ...[["94", "至"], ["101", "八"], ["102", "冬"], ["112", "令和"], ["117", "年"]].map(([n, s]) => face("Brush", `fonts/yuji-syuku-${n}-400-normal.woff2`, [...s].map((c) => `U+${c.codePointAt(0).toString(16)}`).join(", "))),
    ]),
  sheet(world, W, H, dpr) {
    const [, sx, sz, sy] = SHEET, hx = Math.min(0.5, sx + (0.5 - sz) * 0.62 * (H / W)), hy = 0.47;
    const k = Math.min(1, 2048 / Math.max(W, H)), cw = (canvas.width = Math.round(2 * hx * W * k)), ch = (canvas.height = Math.round(2 * hy * H * k));
    const x = (u) => ((u - 0.5) / hx * 0.5 + 0.5) * cw, y = (v) => (0.5 - (v - 0.5) / hy * 0.5) * ch, c = canvas.getContext("2d");
    const left = x(0.5 - sx), base = y(0.5 + sy - sz), foot = ch - base;
    c.clearRect(0, 0, cw, ch);
    c.fillStyle = "#000";
    c.textBaseline = "alphabetic";
    let s = Math.min(foot * 0.42, W * k * 0.056);
    c.font = `${s}px Pencil, cursive`;
    s *= Math.min(1, ((2 * sx * W - 112 * dpr) * k) / c.measureText("After the Longest Night").width);
    c.font = `${s}px Pencil, cursive`;
    c.globalAlpha = 0.82;
    c.fillText("After the Longest Night", left, base + foot * 0.5 + s * 0.28);
    c.globalAlpha = 0.95;
    s = Math.min(left * 0.4, H * k * 0.021);
    c.font = `${s}px Brush, serif`;
    c.textAlign = "center";
    [..."令和八年冬至"].forEach((q, i, a) => c.fillText(q, left * 0.5, base - (a.length - 1 - i) * s * 1.22 - s * 0.1));
    c.textAlign = "start";
    world.caption(canvas);
    return { right: 0.5 - sx, low: (0.5 + sy - sz + 0.5 - hy) / 2 };
  },
};
