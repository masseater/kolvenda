import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync } from "node:fs";
import { SHOTS, lab, open, shot } from "./browser.ts";

const [name, ...rest] = process.argv.slice(2), [from, to, step, w = 480, h = 270, cols = 5] = rest.map(Number);
const list: number[] = [];
for (let b = from; b < to - 1e-6; b += step) list.push(b);
const n = Math.min(4, Math.ceil(list.length / 6)), dir = `${SHOTS}${name}`, file = (i: number) => `${dir}/${String(i).padStart(3, "0")}.png`;
rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });
await Promise.all(Array.from({ length: n }, async (_, k) => {
  const br = await open(), p = await br.newPage({ viewport: { width: w, height: h } });
  await lab(p, w, h);
  for (let i = k; i < list.length; i += n) {
    await shot(p, list[i]);
    await p.locator("canvas").screenshot({ path: file(i) });
  }
  await br.close();
}));
execFileSync("montage", [...list.flatMap((b, i) => ["-label", b.toFixed(2), file(i)]), "-tile", `${cols}x`, "-geometry", "+3+3", "-background", "#ddd", "-pointsize", "13", `${dir}.png`]);
console.log(`${dir}.png`);
