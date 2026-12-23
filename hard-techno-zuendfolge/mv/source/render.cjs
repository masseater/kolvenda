const http = require('http');
const fs = require('fs');
const { spawn } = require('child_process');
const { chromium } = require('playwright');
const [, , mode, ...a] = process.argv;
const scale = +(process.env.S ?? 1);
(async () => {
  let sink = null;
  const srv = http.createServer((q, r) => {
    if (q.method === 'POST') {
      (async () => {
        for await (const d of q) await sink(d);
        r.end('ok');
      })();
      return;
    }
    const path = q.url.split('?')[0];
    const f = __dirname + path;
    if (!fs.existsSync(f)) return r.writeHead(404).end();
    r.writeHead(200, { 'content-type': f.endsWith('.js') ? 'text/javascript' : f.endsWith('.json') ? 'application/json' : 'text/html' });
    fs.createReadStream(f).pipe(r);
  });
  await new Promise((k) => srv.listen(0, '127.0.0.1', k));
  const base = `http://127.0.0.1:${srv.address().port}`;
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-proxy-server', '--js-flags=--expose-gc'] });
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('console', (m) => ['error', 'warning'].includes(m.type()) && !/GPU stall|ReadPixels/.test(m.text()) && console.log(m.text().slice(0, 900)));
  p.on('pageerror', (e) => console.log('ERR', e.message));
  await p.goto(`${base}/page.html?s=${scale}`);
  await p.evaluate(() => window.go);
  const ff = (out, args) => {
    const f = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${1920 * scale}x${1080 * scale}`, ...args, out], { stdio: ['pipe', 'inherit', 'inherit'] });
    return { put: (d) => new Promise((k) => (f.stdin.write(d) ? k() : f.stdin.once('drain', k))), end: () => new Promise((k) => (f.on('close', k), f.stdin.end())) };
  };
  if (mode === 'stills') {
    const [dir, ...bars] = a;
    fs.mkdirSync(dir, { recursive: true });
    let n = 0;
    for (const x of bars) {
      const o = ff(`${dir}/${String(n++).padStart(3, '0')}.png`, ['-i', '-', '-vf', process.env.FULL ? 'vflip' : 'vflip,scale=960:-1', '-frames:v', '1']);
      sink = o.put;
      const t0 = Date.now();
      await p.evaluate(([t, u]) => window.frame(t, 0, u), [(+x * 60 * 4) / 155, base + '/f']);
      if (process.env.V) console.log(x, Date.now() - t0);
      await o.end();
    }
  } else {
    const [dir, f0, f1, fps, len] = [a[0], +a[1], +a[2], +a[3], +a[4]];
    fs.mkdirSync(dir, { recursive: true });
    const name = (i) => `${dir}/${String(i).padStart(4, '0')}`;
    let done = 0;
    for (let g = 0; f0 + g * len < f1 && done < +(process.env.K ?? Infinity); g++) {
      if (fs.existsSync(name(g) + '.mp4')) continue;
      try {
        fs.mkdirSync(name(g) + '.lock');
        fs.writeFileSync(name(g) + '.lock/' + (process.env.W ?? 0), '');
      } catch {
        continue;
      }
      const [s0, s1] = [f0 + g * len, Math.min(f1, f0 + (g + 1) * len)];
      const o = ff(name(g) + '.part.mp4', ['-r', String(fps), '-i', '-', '-vf', 'vflip,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '9', '-threads', '1', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709']);
      sink = o.put;
      const t0 = Date.now();
      try {
        for (let i = s0; i < s1; i++) {
          await p.evaluate(([t, n, u]) => window.frame(t, n, u), [i / fps, i, base + '/f']);
          if (i % 10 === 9) {
            await p.evaluate(() => window.gc());
            global.gc();
          }
        }
      } catch (e) {
        console.log(new Date().toISOString(), g, e.message);
        await o.end();
        fs.rmSync(name(g) + '.part.mp4', { force: true });
        fs.rmSync(name(g) + '.lock', { recursive: true, force: true });
        process.exit(1);
      }
      await o.end();
      fs.renameSync(name(g) + '.part.mp4', name(g) + '.mp4');
      fs.rmSync(name(g) + '.lock', { recursive: true, force: true });
      fs.appendFileSync(dir + '/log', `${g} ${s1 - s0}f ${((Date.now() - t0) / (s1 - s0)).toFixed(0)}ms/f\n`);
      done++;
    }
  }
  await b.close();
  srv.close();
})();
