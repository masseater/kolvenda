import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import opentype from "opentype.js";
import { decompress } from "wawoff2";

const plan = JSON.parse(readFileSync(process.argv[2], "utf8"));
const r = (x, d = 4) => +x.toFixed(d);
const PATCH = ["Tok", "Haul", "Push", "Yaw", "Tooth", "Scream", "Kloenk", "Flat"];
const beat = plan.bar / 4;
const by = new Map();
for (const [t, dur, midi, patch] of plan.kicks) {
  const q = Math.floor(t / beat + 0.02);
  if (!by.has(q)) by.set(q, []);
  by.get(q).push([t, dur, midi, patch]);
}
const kicks = [];
for (const [q, list] of [...by].sort((a, b) => a[0] - b[0])) list.forEach(([t, , midi, patch], k) => kicks.push([r(t), q, k, list.length, midi, PATCH.indexOf(patch)]));
const voice = (v) => plan.tones.filter((x) => x[0] === v).map(([, t, d, m]) => [r(t), r(d), m]);
const lane = (v) => plan.drums.filter((x) => x[0] === v).map((x) => r(x[1]));
const levels = (wav) => {
  const b = execFileSync("ffmpeg", ["-v", "error", "-i", wav, "-ac", "1", "-ar", "8000", "-f", "s16le", "-"], { maxBuffer: 1 << 28 }), n = b.length >> 1, N = 460, h = Math.floor(n / N);
  const v = Array.from({ length: N }, (_, i) => {
    let s = 0;
    for (let k = i * h; k < (i + 1) * h; k++) s += b.readInt16LE(k * 2) ** 2;
    return Math.sqrt(s / h);
  }), m = Math.max(...v);
  return v.map((x) => r(x / m, 2));
};
const data = {
  kicks, singing: voice("singing"), lead: voice("lead"), screech: voice("screech"),
  rms: levels(process.argv[3]), clap: lane("clap"), crash: lane("crash"), china: lane("china"),
};
writeFileSync(new URL("../src/data.json", import.meta.url), JSON.stringify(data));

const load = async (p) => opentype.parse(new Uint8Array(await decompress(readFileSync(p))).buffer);
const dir = new URL("../node_modules/@fontsource/", import.meta.url).pathname;
const latin = await load(dir + "barlow-condensed/files/barlow-condensed-latin-700-normal.woff2");
const jpFiles = readdirSync(dir + "biz-udpgothic/files").filter((f) => f.endsWith("-700-normal.woff2"));
const jp = [];
for (const f of jpFiles) jp.push(await load(dir + "biz-udpgothic/files/" + f));
const glyph = (ch) => {
  for (const f of ch.charCodeAt(0) < 0x250 ? [latin] : jp) {
    const i = f.charToGlyphIndex(ch);
    if (i > 0) return [f.glyphs.get(i), f];
  }
  throw new Error("glyph " + ch);
};
const TEXT = "ABCDEFGHIJKLMNOPQRSTUVWXYZÉ12345678.,! abcdefghijklmnopqrstuvwxyz注意安全メガネ着用のこぎり始動が歌うコーヒー休憩停止ありがとうございました非常口";
const out = {};
for (const ch of new Set(TEXT)) {
  if (ch === " ") {
    out[ch] = { w: 0.22, c: [] };
    continue;
  }
  const [g, f] = glyph(ch), s = 1 / f.unitsPerEm;
  out[ch] = { w: r(g.advanceWidth * s), c: g.getPath(0, 0, 1000).commands.map((c) => [c.type, ...["x1", "y1", "x2", "y2", "x", "y"].filter((k) => c[k] !== undefined).map((k) => r((k[0] === "y" ? -c[k] : c[k]) / 1000))]) };
}
writeFileSync(new URL("../src/glyphs.json", import.meta.url), JSON.stringify(out));
console.log(kicks.length, "kicks", Object.keys(out).length, "glyphs");
