const { chromium } = require("playwright"), serve = require("./serve.cjs");
(async () => {
  const s = await serve(9871), b = await chromium.launch(), p = await b.newPage();
  await p.goto("http://127.0.0.1:9871/build/lab.html").catch(() => {});
  console.log(JSON.stringify(await p.evaluate(async () => {
    const buf = await (await fetch("/after-the-longest-night.mp3")).arrayBuffer();
    const a = await new OfflineAudioContext(2, 48000, 48000).decodeAudioData(buf), x = a.getChannelData(0), sr = a.sampleRate, out = { sr, dur: a.duration };
    const B = 240 / 138;
    for (const bar of [8, 32, 96, 136]) {
      const c = Math.round(bar * B * sr), w = Math.round(0.03 * sr);
      let best = 0, at = 0;
      const e = (i) => { let q = 0; for (let k = 0; k < 96; k++) { const d = x[i + k] - x[i + k - 1]; q += d * d; } return q; };
      for (let i = c - w; i < c + w; i += 12) { const r = e(i + 96) / (e(i - 96) + 1e-5); const d = e(i + 96) - e(i); if (d > best) (best = d), (at = i); }
      out["b" + bar] = +(((at + 96) / sr - bar * B) * 1000).toFixed(2);
    }
    return out;
  })));
  await b.close(); s.close();
})();
