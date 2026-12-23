const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const root = path.resolve(process.argv[2]), MT = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".mp3": "audio/mpeg", ".woff2": "font/woff2" };
(async () => {
  const s = http.createServer((q, r) => { const f = path.join(root, q.url === "/" ? "index.html" : q.url); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": MT[path.extname(f)] || "" }); fs.createReadStream(f).pipe(r); }).listen(0);
  const b = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] }), p = await b.newPage({ viewport: { width: +process.argv[3], height: +process.argv[4] } });
  await p.goto(`http://localhost:${s.address().port}/`); await p.waitForTimeout(2500); await p.keyboard.press("Space");
  for (let i = 0; i < 4; i++) {
    await p.waitForTimeout(700);
    const png = (await p.screenshot()).toString("base64");
    console.log(JSON.stringify(await p.evaluate(async (png) => {
      const cv = document.querySelector("canvas"), g = cv.getContext("webgl2"), row = (img, w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"); x.drawImage(img, 0, 0, w, h); const d = x.getImageData(0, 0, w, h).data; let n = 0; while (n < h && [0, .3, .6, .9].every((u) => { const o = (n * w + ((u * w) | 0)) * 4; return d[o] + d[o + 1] + d[o + 2] === 0; })) n++; return n; };
      const im = new Image(); im.src = "data:image/png;base64," + png; await im.decode();
      return { buf: [cv.width, cv.height, g.drawingBufferWidth, g.drawingBufferHeight], vp: [...g.getParameter(g.VIEWPORT)], bandInCanvas: row(cv, cv.width, cv.height), bandInShot: row(im, im.width, im.height) };
    }, png)));
  }
  await b.close(); s.close();
})();
