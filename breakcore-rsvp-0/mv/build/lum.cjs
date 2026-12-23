const { chromium } = require('playwright'), fs = require('fs');
(async () => {
  const calm = process.argv[2] === 'calm', N = +(process.argv[3] || 4), H = JSON.parse(fs.readFileSync('site/data.json')).hits;
  let L = [];
  if (calm) for (let p = 0; p < 2656; p += 4) L.push(p + 0.3);
  else {
    const rng = [[20, 24], [36, 38], [68, 70], [76, 78], [84, 87], [92, 94], [120, 124], [136, 140], [144, 150]];
    for (const [a, b] of rng) { if (a >= 136) for (let p = a * 16; p < b * 16; p += 1) L.push(p + 0.1); else for (const h of H) if (h[0] >= a * 16 && h[0] < b * 16) L.push(h[0] + Math.min(0.1, h[1] / 2)); }
  }
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), t0 = Date.now(), out = [];
  const pages = await Promise.all([...Array(N)].map(async () => {
    const p = await b.newPage({ viewport: { width: 128, height: 72 } });
    p.on('pageerror', (e) => console.log('ERR', e.message.slice(0, 300)));
    await p.goto('http://127.0.0.1:8123/m.html');
    await p.waitForFunction('window.ready', null, { timeout: 40000 });
    await p.evaluate((c) => { sc.opt.calm = c; }, calm);
    return p;
  }));
  const m = Math.ceil(L.length / N);
  const r = await Promise.all(pages.map((p, k) => p.evaluate((l) => {
    const g = st.R.getContext(), w = g.drawingBufferWidth, h = g.drawingBufferHeight, d = new Uint8Array(w * h * 4), lin = Float32Array.from({ length: 256 }, (_, i) => { const x = i / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; });
    return l.map((p) => {
      frame(p);
      g.readPixels(0, 0, w, h, g.RGBA, g.UNSIGNED_BYTE, d);
      let s = 0, r = 0;
      for (let i = 0; i < d.length; i += 4) { const R = lin[d[i]], G = lin[d[i + 1]], B = lin[d[i + 2]]; s += 0.2126 * R + 0.7152 * G + 0.0722 * B; if (R / (R + G + B + 1e-6) >= 0.8) r++; }
      return [p, +(s / (w * h)).toFixed(4), +(r / (w * h)).toFixed(3)];
    });
  }, L.slice(k * m, (k + 1) * m))));
  const q = r.flat(), T = 0.075;
  console.log(calm ? 'calm' : 'normal', q.length, 'samples', Date.now() - t0, 'ms');
  const ext = [];
  for (const [p, l] of q) {
    const e = ext.at(-1);
    if (!e) { ext.push({ p, l, d: 0 }); continue; }
    if (p - q[Math.max(0, q.findIndex((x) => x[0] === p) - 1)][0] > 20) { ext.push({ p, l, d: 0, br: 1 }); continue; }
    const s = Math.sign(l - e.l);
    if (s === e.d) { e.l = l; e.p = p; }
    else if (Math.abs(l - e.l) >= 0.1 && Math.min(l, e.l) < 0.8) ext.push({ p, l, d: s });
    else if (e.d === 0) { if (Math.abs(l - e.l) >= 0.1) ext.push({ p, l, d: s }); }
  }
  let worst = 0, at = 0;
  for (let i = 0; i < ext.length; i++) { let n = 0; for (let j = i; j < ext.length && (ext[j].p - ext[i].p) * T < 1; j++) if (ext[j].d) n++; if (n > worst) (worst = n), (at = ext[i].p / 16); }
  console.log('transitions>=10%', ext.filter((e) => e.d).length, 'max per 1s', worst, 'at bar', at.toFixed(1), 'lum', Math.min(...q.map((x) => x[1])), Math.max(...q.map((x) => x[1])));
  fs.writeFileSync(`an/lum-${calm ? 'calm' : 'normal'}.json`, JSON.stringify(q));
  await b.close();
})().catch((e) => console.log(e.message.slice(0, 400)));
