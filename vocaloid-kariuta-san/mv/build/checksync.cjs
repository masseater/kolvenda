const { execFileSync } = require("child_process"), fs = require("fs"), path = require("path");
const [, , movie, dir, ...fr] = process.argv;
const ps = fr.map((f) => (+f + 0.5) / 60 / 0.09375);
execFileSync("node", [path.join(__dirname, "one.cjs"), dir + "/live-", ...ps.map(String)]);
fr.forEach((f, i) => {
  const e = (k) => {
    const o = execFileSync("ffmpeg", ["-v", "error", "-ss", String(Math.max(0, (k - 0.5) / 60)), "-i", movie, "-i", `${dir}/live-${ps[i]}.png`, "-filter_complex", "[0:v]scale=960:540:in_color_matrix=bt709,format=gbrp[a];[1:v]format=gbrp[b];[a][b]psnr=stats_file=-", "-frames:v", "1", "-f", "null", "-"]).toString();
    return +o.match(/psnr_avg:([\d.]+|inf)/)[1] || 99;
  };
  console.log(f, "p=" + ps[i].toFixed(2), [-2, -1, 0, 1, 2].map((d) => `${d}:${e(+f + d).toFixed(1)}`).join(" "));
});
