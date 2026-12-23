const c = document.createElement("canvas"), x = c.getContext("2d");
let key = "";
export function lettering(eng, kind, W, H) {
  const k = kind + W + "x" + H;
  if (k === key) return;
  key = k;
  const s = Math.min(1, 1600 / Math.max(W, H)), w = (c.width = Math.round(W * s)), h = (c.height = Math.round(H * s)), tall = h > w;
  x.fillStyle = "#000";
  x.fillRect(0, 0, w, h);
  x.fillStyle = "#fff";
  x.textBaseline = "alphabetic";
  const fit = (t, width, max) => {
    x.font = "800 100px grenze";
    const z = Math.min(max, (100 * width) / x.measureText(t).width);
    x.font = `800 ${z}px grenze`;
    return z;
  };
  if (kind === "end") {
    x.textAlign = "center";
    fit("Kerosene Choir", w * (tall ? 0.6 : 0.24), h);
    x.fillText("Kerosene Choir", w / 2, h * (tall ? 0.72 : 0.8));
  } else if (tall) {
    x.textAlign = "left";
    const z = fit("Kerosene", w * 0.9, h * 0.24);
    x.fillText("Kerosene", w * 0.05, h * 0.1 + z * 0.72);
    if (kind !== "title1") {
      x.textAlign = "right";
      x.fillText("Choir", w * 0.95, h * 0.1 + z * 1.5);
    }
  } else {
    x.textAlign = "left";
    const z = fit("Kerosene", w * 0.66, h * 0.46);
    x.fillText("Kerosene", w * 0.045, h * 0.05 + z * 0.72);
    if (kind !== "title1") {
      x.textAlign = "right";
      x.fillText("Choir", w * 0.955, h * 0.05 + z * 1.36);
    }
  }
  eng.text(c);
}
