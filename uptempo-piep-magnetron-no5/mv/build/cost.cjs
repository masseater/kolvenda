const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const root = path.join(__dirname, "../site");
const srv = http.createServer((q, r) => { const f = path.join(root, q.url.split(/[?#]/)[0].replace(/\/$/, "/index.html")); if (!fs.existsSync(f)) return r.writeHead(404).end(); r.writeHead(200, { "content-type": { ".html": "text/html", ".js": "text/javascript" }[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r); }).listen(0, async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }), p = await b.newPage({ viewport: { width: 64, height: 36 } });
  await p.goto(`http://127.0.0.1:${srv.address().port}/#bench`);
  await p.waitForFunction(() => window.MV);
  console.log(await p.evaluate(() => {
    MV.st.ss = 1;
    MV.size(64, 36, 1);
    const gl = MV.g.R.getContext(), px = new Uint8Array(4), out = [], t0 = performance.now();
    for (let bar = 0; bar < 202 && performance.now() - t0 < 50000; bar++) for (let k = 0; k < 3; k++) {
      const p = bar * 16 + k * 0.23 + 3.1;
      const a = performance.now();
      MV.render(p);
      out.push([performance.now() - a, bar, k]);
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    }
    const w = out.filter((x) => x[2] > 0).sort((a, b) => a[0] - b[0]), f = (x) => x[0].toFixed(2) + "ms@bar" + x[1];
    return `n=${w.length} median ${f(w[w.length >> 1])} p95 ${f(w[(w.length * 0.95) | 0])} max ${f(w[w.length - 1])}`;
  }));
  await b.close();
  srv.close();
});
