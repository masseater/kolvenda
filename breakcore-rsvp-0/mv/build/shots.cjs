const { chromium } = require('playwright');
(async () => {
  const [, , out, cols, ...names] = process.argv, W = 640, H = 360, N = 3;
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const t0 = Date.now(), im = [];
  let list = names;
  const open = async () => {
    const p = await b.newPage({ viewport: { width: W, height: H } });
    p.on('pageerror', (e) => (console.log('ERR', e.message.slice(0, 600)), process.exit(1)));
    p.on('console', (m) => /error|warn/.test(m.type()) && !/GPU stall|swiftshader/i.test(m.text()) && console.log(m.text().slice(0, 700)));
    await p.goto('http://127.0.0.1:8123/t.html');
    await p.waitForFunction('window.ready', null, { timeout: 30000 });
    return p;
  };
  const first = await open();
  if (!list.length) list = await first.evaluate('names');
  const pages = [first, ...(await Promise.all([...Array(Math.min(N, list.length) - 1)].map(open)))];
  console.log('ready', Date.now() - t0);
  let i = 0;
  await Promise.all(pages.map(async (p) => {
    while (i < list.length) {
      const k = i++, [s, t = '0.14', v = '0.3'] = list[k].split(':');
      const tr = await p.evaluate(([s, t, v]) => shot(s, +t, +v), [s, t, v]);
      im[k] = [list[k] + ' ' + Math.round(tr / 1000) + 'k', (await p.screenshot({ type: 'jpeg', quality: 88 })).toString('base64')];
    }
  }));
  console.log(list.length, 'shots', Date.now() - t0, 'ms');
  const C = +cols, z = await b.newPage({ viewport: { width: C * 400 + C * 4, height: 100 } });
  await z.setContent('<body style="margin:0;display:grid;gap:4px;background:#333;grid-template-columns:repeat(' + C + ',1fr)">' + im.map(([n, d]) => `<div style="position:relative"><img style="width:100%;display:block" src="data:image/jpeg;base64,${d}"><b style="position:absolute;left:0;top:0;background:#000;color:#fff;font:12px monospace">${n}</b></div>`).join(''));
  await z.waitForTimeout(200);
  await z.screenshot({ path: out, fullPage: true });
  await b.close();
})().catch((e) => (console.log(e.message.slice(0, 500)), process.exit(1)));
