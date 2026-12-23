import { SHOTS, lab, open, shot } from "./browser.ts";

const [w, h, name, ...bars] = process.argv.slice(2), br = await open(), p = await br.newPage({ viewport: { width: +w, height: +h } });
await lab(p, +w, +h);
for (const b of bars) {
  await shot(p, +b);
  await p.locator("canvas").screenshot({ path: `${SHOTS}${name}-${b}.png` });
}
await br.close();
