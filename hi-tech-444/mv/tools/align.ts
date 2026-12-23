import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { BASE, open } from "./browser.ts";

const wav = readFileSync(process.argv[2] || fileURLToPath(new URL("../../444-nin-machi.wav", import.meta.url)));
const br = await open(), p = await br.newPage();
await p.route("**/ref.wav", (r) => r.fulfill({ body: wav, contentType: "audio/wav" }));
await p.goto(`${BASE}lab.html`);
const rows = await p.evaluate(async () => {
  const dec = async (u: string) => new OfflineAudioContext(2, 1, 48000).decodeAudioData(await (await fetch(u)).arrayBuffer());
  const [a, b] = await Promise.all([dec("audio/444-nin-machi.mp3"), dec("ref.wav")]), x = a.getChannelData(0), y = b.getChannelData(0);
  return [26, 70, 150, 205].map((t) => {
    let best = [-1, 0];
    for (let l = -1500; l <= 1500; l++) {
      let c = 0, e = 0, g = 0;
      for (let i = 0; i < 24000; i += 5) {
        const u = x[t * 48000 + i + l], v = y[t * 48000 + i];
        c += u * v;
        e += u * u;
        g += v * v;
      }
      const r = c / Math.sqrt(e * g);
      if (r > best[0]) best = [r, l];
    }
    return { t, corr: best[0], lag: best[1] };
  });
});
for (const r of rows) console.log(`${r.t}s lag ${r.lag} samples, correlation ${r.corr.toFixed(3)}`);
process.exitCode = rows.every((r) => Math.abs(r.lag) < 48 && r.corr > 0.98) ? 0 : 1;
await br.close();
