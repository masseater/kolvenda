import { BASE, open } from "./browser.ts";

type Row = [number, number, number, number];
const from = (+process.argv[2] || 0) * 1.2, to = (+process.argv[3] || 195.4) * 1.2, n = 4, len = (to - from) / n;
const all = (await Promise.all(Array.from({ length: n }, async (_, k) => {
  const br = await open(), p = await br.newPage();
  p.on("pageerror", (e) => console.log("ERR", e.stack?.slice(0, 300)));
  await p.goto(`${BASE}flash.html`);
  await p.waitForFunction(() => "ready" in window, null, { timeout: 60000 });
  const r = await p.evaluate(([a, b]) => (window as unknown as { run: (a: number, b: number) => Promise<Row[]> }).run(a, b), [Math.max(0, from + k * len - 1), from + (k + 1) * len]);
  await br.close();
  return r;
}))).flat();
const bars = new Map<number, [number, number]>();
for (const [t, r, , c] of all) {
  const b = Math.floor(t / 1.2), o = bars.get(b) || [0, 0];
  bars.set(b, [Math.max(o[0], r), Math.max(o[1], c)]);
}
const over = [...bars].filter(([, v]) => v[1] > 6).sort((a, b) => a[0] - b[0]);
console.log("frames", all.length, "bars whose region brightness flashes over 3 times a second:", over.map(([b, v]) => `${b}:${v[1]}`).join(" ") || "none");
process.exitCode = over.length ? 1 : 0;
