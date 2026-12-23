const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 128, height: 72 } });
  p.on('pageerror', (e) => console.log('ERR', e.message.slice(0, 300)));
  await p.goto('http://127.0.0.1:8123/m.html');
  await p.waitForFunction('window.ready', null, { timeout: 40000 });
  console.log(JSON.stringify(await p.evaluate(() => {
    const out = {}, R = st.R, real = R.render.bind(R);
    const secs = { row: 5, photo: 21.3, sheet: 28.3, orbit: 30.6, float: 54, facade: 64.8, tunnel1: 70.3, tunnel4: 78.4, zeros: 86.1, chair: 102.5, fires: 124, erase: 138, end: 154, reflect: 159 };
    for (const k in secs) {
      frame(secs[k] * 16);
      R.info.reset();
      sc.render(secs[k] * 16);
      out[k] = [R.info.render.calls, Math.round(R.info.render.triangles / 1000) + 'k'];
    }
    R.render = () => {};
    for (const k in secs) {
      const t = performance.now();
      for (let i = 0; i < 40; i++) sc.render(secs[k] * 16 + i * 0.21);
      out[k].push(+((performance.now() - t) / 40).toFixed(2) + 'ms');
    }
    out.mem = [R.info.memory.geometries, R.info.memory.textures, Math.round(performance.memory.usedJSHeapSize / 1e6) + 'MB'];
    return out;
  }), null, 0).replace(/\],/g, '],\n'));
  await b.close();
})().catch((e) => console.log(e.message.slice(0, 400)));
