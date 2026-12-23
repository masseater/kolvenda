import { hex, mix3, lerp, clamp } from "./core.js";
const ramp = (s) => {
  const p = s.map(([k, c]) => [k, hex(c)]), out = [];
  for (let k = -12; k <= 15; k++) {
    let i = 0;
    while (i < p.length - 2 && k > p[i + 1][0]) i++;
    out.push(mix3(p[i][1], p[i + 1][1], clamp((k - p[i][0]) / (p[i + 1][0] - p[i][0]))));
  }
  return out;
};
const P = {
  day: { ink: ramp([[-12, "#1d5c80"], [-8, "#2f7ea3"], [-5, "#58a5c4"], [-4, "#86c1d6"], [-3, "#9db08a"], [0, "#b9bf83"], [2, "#cfc886"], [3, "#f0d385"], [6, "#f6dd9b"], [9, "#fae7b6"], [15, "#fff6de"]]), lit: "#fffaf0", shade: "#8d90b4", wat: "#8fcbe2", lens: "#ffffff", skyA: "#fff4d2", skyB: "#6fb6dc", body: "#fffdf0", mag: "#b0127a", lamp: "#ffd27a", acc: "#b0127a", hull: "#ffffff", sail: "#c81e7c" },
  gold: { ink: ramp([[-12, "#1c5673"], [-8, "#2d7d95"], [-5, "#58a7b3"], [-4, "#86c3c0"], [-3, "#b9ae7c"], [0, "#d0b673"], [2, "#e2bf74"], [3, "#f6c66c"], [6, "#f9d48a"], [9, "#fce3ab"], [15, "#fff3d4"]]), lit: "#fff7e6", shade: "#93809f", wat: "#7fc0cc", lens: "#fffbe8", skyA: "#fff3c4", skyB: "#f3bd86", body: "#fffdf0", mag: "#b0127a", lamp: "#ffd27a", acc: "#c01f6e", hull: "#ffffff", sail: "#c81e5c" },
  sunset: { ink: ramp([[-12, "#2f2b60"], [-8, "#56417f"], [-5, "#8d5590"], [-4, "#b56a90"], [-3, "#c77a72"], [0, "#dc9068"], [2, "#e8a264"], [3, "#f4b765"], [6, "#f8c97b"], [9, "#fbd998"], [15, "#ffebc0"]]), lit: "#fff1dc", shade: "#74508f", wat: "#e37f78", lens: "#fff0c9", skyA: "#ffe59a", skyB: "#a83a72", body: "#fff8d6", mag: "#6b1f8c", lamp: "#ffe08a", acc: "#6b2a86", hull: "#fff6e6", sail: "#5b2580" },
  dusk: { ink: ramp([[-12, "#141a3c"], [-8, "#252d5c"], [-5, "#3b437c"], [-4, "#545a94"], [-3, "#5f6494"], [0, "#73739b"], [3, "#9186a4"], [6, "#a897ae"], [9, "#bfabb8"], [15, "#d8c6c8"]]), lit: "#f3ecf6", shade: "#5a5a9a", wat: "#424c90", lens: "#f7d9d2", skyA: "#f0a99a", skyB: "#232a62", body: "#fbf6df", mag: "#e23c96", lamp: "#ffcf6e", acc: "#e0508c", hull: "#ffffff", sail: "#e0508c" },
  night: { ink: ramp([[-12, "#08101f"], [-8, "#0f1c36"], [-5, "#183052"], [-4, "#224168"], [-3, "#2c4d72"], [0, "#3c6286"], [3, "#557b99"], [6, "#6d90a8"], [9, "#87a5b6"], [15, "#adc2cb"]]), lit: "#eef4fb", shade: "#4d5f96", wat: "#14264b", lens: "#dbe8ee", skyA: "#dfeae6", skyB: "#0b1431", body: "#fdfbea", mag: "#f0439b", lamp: "#ffc65c", acc: "#ff5a9e", hull: "#ffffff", sail: "#ff5a9e" },
  still: { ink: ramp([[-12, "#05080f"], [-8, "#090f1d"], [-5, "#101a2d"], [-4, "#17243a"], [-3, "#1f2e45"], [0, "#2c3f57"], [3, "#40566c"], [6, "#566c7f"], [9, "#6f8391"], [15, "#93a3aa"]]), lit: "#f1f3ef", shade: "#56608a", wat: "#0b1427", lens: "#eef0e6", skyA: "#f0f0e0", skyB: "#070c1b", body: "#fffef2", mag: "#f0439b", lamp: "#ffc65c", acc: "#ff5a9e", hull: "#ffffff", sail: "#ff5a9e" },
  flood: { ink: ramp([[-12, "#062028"], [-8, "#0b3440"], [-5, "#12505a"], [-4, "#1b6a70"], [-3, "#2a6f74"], [0, "#3f8182"], [3, "#649690"], [6, "#7faa9f"], [9, "#9cbdb0"], [15, "#c3d6c8"]]), lit: "#f0f8f2", shade: "#3f6d93", wat: "#0d4654", lens: "#d9f2e4", skyA: "#e2efd6", skyB: "#0a2638", body: "#fdfbea", mag: "#ff6a8f", lamp: "#ffcf66", acc: "#ff7a6b", hull: "#ffffff", sail: "#ff7a6b" },
  predawn: { ink: ramp([[-12, "#12304a"], [-8, "#1d4c68"], [-5, "#33708a"], [-4, "#4b8a9e"], [-3, "#6b8f98"], [0, "#8aa49f"], [3, "#b8b5a2"], [6, "#cdc3aa"], [9, "#dfd2b8"], [15, "#f3e8d2"]]), lit: "#fff4ec", shade: "#6578a6", wat: "#2b6785", lens: "#ffe3cf", skyA: "#ffc49a", skyB: "#1d466c", body: "#fff3d8", mag: "#e0357e", lamp: "#ffd27a", acc: "#e8506a", hull: "#ffffff", sail: "#e8506a" },
  dawn: { ink: ramp([[-12, "#0f6a86"], [-8, "#1f93a6"], [-5, "#52bdbd"], [-4, "#8fd6c6"], [-3, "#d6c98c"], [0, "#ecd084"], [2, "#f6cf7c"], [3, "#ffc873"], [6, "#ffd68c"], [9, "#ffe6ad"], [15, "#fff6da"]]), lit: "#fffaf0", shade: "#a98bb4", wat: "#4fc0c6", lens: "#fff6cf", skyA: "#fff2a8", skyB: "#ff8f7c", body: "#fffef2", mag: "#d3145a", lamp: "#ffe08a", acc: "#e0305a", hull: "#ffffff", sail: "#e0305a" },
};
const KEY = ["lit", "shade", "wat", "lens", "skyA", "skyB", "body", "mag", "lamp", "acc", "hull", "sail"];
for (const k in P) for (const c of KEY) P[k][c] = hex(P[k][c]);
const TL = [[0, "day"], [39.99, "day"], [40, "gold"], [47.7, "gold"], [48, "sunset"], [58, "sunset"], [65, "dusk"], [72, "night"], [100, "night"], [105, "still"], [111, "still"], [116, "night"], [126, "night"], [130, "flood"], [156, "flood"], [165, "predawn"], [171.4, "predawn"], [173, "dawn"], [188, "dawn"], [202, "day"], [216, "day"]];
export const palette = (b) => {
  let i = 0;
  while (i < TL.length - 2 && b >= TL[i + 1][0]) i++;
  const t = clamp((b - TL[i][0]) / (TL[i + 1][0] - TL[i][0])), A = P[TL[i][1]], B = P[TL[i + 1][1]], o = { ink: [] };
  for (const c of KEY) o[c] = mix3(A[c], B[c], t);
  for (let k = 0; k < 28; k++) o.ink.push(...mix3(A.ink[k], B.ink[k], t));
  return o;
};
export { P as PALETTES, lerp };
