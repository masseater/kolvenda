import fs from "node:fs";
import opentype from "opentype.js";
import * as T from "../ref/package/build/three.module.js";
const font = opentype.parse(fs.readFileSync("build/fonts-src/DelaGothicOne-Regular.ttf").buffer);
const d = JSON.parse(fs.readFileSync("src/data.json"));
const set = new Set("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',.:?!-&" + d.lines.map((l) => l.en).join("") + fs.readFileSync("build/extra-glyphs.txt", "utf8").trim());
set.delete(" ");
const out = {}, U = font.unitsPerEm;
for (const c of set) {
  const g = font.charToGlyph(c), p = g.getPath(0, 0, 1000), sp = new T.ShapePath();
  for (const k of p.commands) { if (k.type === "M") sp.moveTo(k.x, -k.y); else if (k.type === "L") sp.lineTo(k.x, -k.y); else if (k.type === "Q") sp.quadraticCurveTo(k.x1, -k.y1, k.x, -k.y); else if (k.type === "C") sp.bezierCurveTo(k.x1, -k.y1, k.x2, -k.y2, k.x, -k.y); }
  const shapes = sp.toShapes(), pts = [], tri = [], rings = [];
  for (const s of shapes) {
    const { shape, holes } = s.extractPoints(5), clean = (r) => { r = r.filter((q, i) => { const n = r[(i + 1) % r.length]; return Math.hypot(q.x - n.x, q.y - n.y) > 1; }); return r; };
    let o = clean(shape); if (T.ShapeUtils.isClockWise(o)) o.reverse();
    const hs = holes.map(clean).map((h) => (T.ShapeUtils.isClockWise(h) ? h : h.reverse()));
    const base = pts.length / 2;
    for (const f of T.ShapeUtils.triangulateShape(o, hs)) tri.push(...f.map((i) => i + base));
    for (const r of [o, ...hs]) { rings.push([pts.length / 2, r.length]); for (const q of r) pts.push(Math.round(q.x), Math.round(q.y)); }
  }
  out[c] = { a: Math.round((g.advanceWidth / U) * 1000), p: pts, t: tri, r: rings };
}
fs.writeFileSync("src/glyphs.json", JSON.stringify(out));
console.log(Object.keys(out).length, fs.statSync("src/glyphs.json").size, Object.values(out).reduce((a, g) => a + g.p.length / 2, 0));
