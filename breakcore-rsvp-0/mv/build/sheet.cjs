const { chromium } = require('playwright');
(async () => {
  const [, , out, W, H, cols, ...ps] = process.argv, N = +(process.env.N || 3), Z = +(process.env.Z || 400);
  const list = ps.flatMap((s) => { const m = s.match(/^([\d.]+)-([\d.]+)\/([\d.]+)$/); if (!m) return [+s]; const r = []; for (let x = +m[1]; x < +m[2] - 1e-6; x += +m[3]) r.push(+x.toFixed(4)); return r; });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const t0 = Date.now(), im = [];
  const open = async () => {
    const p = await b.newPage({ viewport: { width: +W, height: +H } });
    p.on('pageerror', (e) => (console.log('ERR', e.message.slice(0, 600)), process.exit(1)));
    p.on('console', (m) => /error|warn/.test(m.type()) && !/GPU stall|swiftshader/i.test(m.text()) && console.log(m.text().slice(0, 700)));
    await p.goto('http://127.0.0.1:8123/m.html');
    await p.waitForFunction('window.ready', null, { timeout: 30000 });
    if (process.env.OPT) await p.evaluate((o) => Object.assign(sc.opt, JSON.parse(o)), process.env.OPT);
    return p;
  };
  const pages = await Promise.all([...Array(Math.min(N, list.length))].map(open));
  let i = 0;
  await Promise.all(pages.map(async (p) => {
    while (i < list.length) {
      const k = i++;
      try {
        await p.evaluate((b) => frame(b * 16), list[k]);
        im[k] = [list[k], (await p.screenshot({ type: 'jpeg', quality: 88 })).toString('base64')];
      } catch (e) { console.log('at', list[k], e.message.slice(0, 400)); im[k] = [list[k] + ' ERR', '']; }
    }
  }));
  console.log(list.length, 'frames', Date.now() - t0, 'ms');
  const C = +cols, z = await b.newPage({ viewport: { width: C * Z + C * 4, height: 100 } });
  await z.setContent('<body style="margin:0;display:grid;gap:4px;background:#333;grid-template-columns:repeat(' + C + ',1fr)">' + im.map(([n, d]) => `<div style="position:relative"><img style="width:100%;display:block" src="data:image/jpeg;base64,${d}"><b style="position:absolute;left:0;top:0;background:#000;color:#fff;font:12px monospace">${n}</b></div>`).join(''));
  await z.waitForTimeout(200);
  await z.screenshot({ path: out, fullPage: true });
  await b.close();
})().catch((e) => (console.log(e.message.slice(0, 500)), process.exit(1)));
