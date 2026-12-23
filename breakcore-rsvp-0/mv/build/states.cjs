const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const go = async (f, o, fn) => { const c = await b.newContext(o), p = await c.newPage(); p.on('pageerror', (e) => console.log('ERR', e.message.slice(0, 300))); p.on('console', (m) => /error|warn/.test(m.type()) && !/GPU stall|swiftshader/i.test(m.text()) && console.log(f, m.text().slice(0, 300))); await fn(p); await p.screenshot({ path: '/root/mv/an/' + f }); };
  const u = 'http://127.0.0.1:8123/';
  await Promise.all([
    go('h1.png', { viewport: { width: 960, height: 540 } }, async (p) => { await p.goto(u + 'm.html'); await p.waitForFunction('window.ready'); await p.evaluate(async () => { sc.opt.rsvp = 1; (await import('./js/props.js')).world.setRsvp(1); frame(165.9 * 16); }); }),
    go('h2.png', { viewport: { width: 960, height: 540 } }, async (p) => { await p.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a); }; }); await p.goto(u + 'index.html'); await p.waitForTimeout(3000); }),
    go('h3.png', { viewport: { width: 960, height: 540 }, reducedMotion: 'reduce' }, async (p) => { await p.route('**/*.mp3', (r) => r.abort()); await p.goto(u + 'index.html'); await p.waitForTimeout(9000); }),
    go('h4.png', { viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true }, async (p) => { await p.goto(u + 'index.html'); await p.waitForFunction("!document.getElementById('go').disabled", null, { timeout: 40000 }); }),
  ]);
  await b.close();
})().catch((e) => console.log(e.message.slice(0, 300)));
