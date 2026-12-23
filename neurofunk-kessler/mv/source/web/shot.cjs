const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');
const [, , site, out, ...at] = process.argv;
const TYPE = { '.html': 'text/html; charset=utf-8', '.mp4': 'video/mp4', '.jpg': 'image/jpeg' };
const server = http.createServer((q, r) => {
  const f = path.join(site, q.url === '/' ? 'index.html' : q.url);
  if (!fs.existsSync(f)) return r.writeHead(404).end();
  r.writeHead(200, { 'content-type': TYPE[path.extname(f)] ?? 'application/octet-stream' });
  fs.createReadStream(f).pipe(r);
});
(async () => {
  await new Promise((k) => server.listen(0, k));
  const url = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const log = [];
  const open = async (w, h) => {
    const p = await browser.newPage({ viewport: { width: w, height: h } });
    p.on('pageerror', (e) => log.push(e.message));
    p.on('console', (m) => m.type() === 'error' && log.push(m.text()));
    await p.goto(url);
    await p.waitForTimeout(500);
    return p;
  };
  for (const [w, h] of [[1280, 720], [720, 900], [390, 780]]) await (await open(w, h)).screenshot({ path: `${out}/cover-${w}.png` });
  const p = await open(1280, 720);
  await p.click('#go');
  await p.waitForFunction(() => document.querySelector('video').currentTime > 0.5, null, { timeout: 20000 });
  for (const t of at.map(Number)) {
    await p.evaluate((x) => { const v = document.querySelector('video'); v.currentTime = x; return new Promise((k) => v.addEventListener('seeked', k, { once: true })); }, t);
    await p.waitForTimeout(700);
    await p.mouse.move(400 + Math.random() * 100, 300);
    await p.screenshot({ path: `${out}/play-${t}.png` });
    log.push(await p.evaluate(() => { const v = document.querySelector('video'); return `${v.currentTime.toFixed(2)} paused=${v.paused} dropped=${v.getVideoPlaybackQuality().droppedVideoFrames} ${v.videoWidth}x${v.videoHeight} ${v.error?.message ?? ''}`; }));
  }
  const m = await open(390, 780);
  await m.click('#go');
  await m.waitForFunction(() => document.querySelector('video').currentTime > 0.5, null, { timeout: 20000 });
  await m.screenshot({ path: `${out}/play-390.png` });
  console.log(log.join('\n'));
  await browser.close();
  server.close();
})();
