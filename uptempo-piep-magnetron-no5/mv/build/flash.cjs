const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const root = path.join(__dirname, "../site"), FPS = 20, N = Math.floor(231.857 * FPS), K = 4, CX = 16, CY = 9;
const srv = http.createServer((q, r) => { const f = path.join(root, q.url.split(/[?#]/)[0].replace(/\/$/, "/index.html")); if (!fs.existsSync(f)) return r.writeHead(404).end(); r.writeHead(200, { "content-type": { ".html": "text/html", ".js": "text/javascript" }[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r); }).listen(0, async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }), L = new Float32Array(N * CX * CY);
  await Promise.all(Array.from({ length: K }, async (_, k) => {
    const p = await b.newPage({ viewport: { width: 128, height: 72 } });
    await p.goto(`http://127.0.0.1:${srv.address().port}/#bench`);
    await p.waitForFunction(() => window.MV);
    const a0 = Math.floor((N * k) / K), a1 = Math.floor((N * (k + 1)) / K);
    const r = await p.evaluate(([a0, a1, FPS, CX, CY]) => {
      MV.st.ss = 1;
      MV.size(128, 72, 1);
      const gl = MV.g.R.getContext(), a = new Uint8Array(128 * 72 * 4), lin = Array.from({ length: 256 }, (_, i) => ((i /= 255), i <= 0.04045 ? i / 12.92 : ((i + 0.055) / 1.055) ** 2.4)), out = [];
      for (let f = a0; f < a1; f++) {
        MV.render(f / FPS / MV.S16);
        gl.readPixels(0, 0, 128, 72, gl.RGBA, gl.UNSIGNED_BYTE, a);
        const c = new Array(CX * CY).fill(0);
        for (let y = 0; y < 72; y++) for (let x = 0; x < 128; x++) { const i = (y * 128 + x) * 4; c[((y / 8) | 0) * CX + ((x / 8) | 0)] += (0.2126 * lin[a[i]] + 0.7152 * lin[a[i + 1]] + 0.0722 * lin[a[i + 2]]) / 64; }
        for (const v of c) out.push(Math.round(v * 1e4));
      }
      return out;
    }, [a0, a1, FPS, CX, CY]);
    r.forEach((v, i) => (L[a0 * CX * CY + i] = v / 1e4));
  }));
  await b.close();
  srv.close();
  const T = Array.from({ length: CX * CY }, (_, c) => {
    const t = [];
    let ref = L[c], dir = 0, ext = ref;
    for (let f = 1; f < N; f++) {
      const v = L[f * CX * CY + c];
      if (dir >= 0 && v > ext) ext = v;
      if (dir <= 0 && v < ext) ext = v;
      if (dir !== 1 && v - ext >= 0.1 && ext < 0.8) { t.push(f); dir = 1; ext = v; }
      else if (dir !== -1 && ext - v >= 0.1 && v < 0.8) { t.push(f); dir = -1; ext = v; }
    }
    return t;
  });
  const res = [];
  for (let f = 0; f < N - FPS; f += 3) res.push([f, T.filter((t) => t.filter((x) => x >= f && x < f + FPS).length >= 7).length]);
  res.sort((a, b) => b[1] - a[1]);
  const seen = [];
  for (const [f, n] of res) { if (n < 8 || seen.length > 24) break; if (seen.every(([g]) => Math.abs(g - f) > FPS)) seen.push([f, n]); }
  console.log(N, "frames. cells over 3 flashes/s (of 144):", seen.map(([f, n]) => `bar ${(f / FPS / (16 * 60 / 210 / 4)).toFixed(1)}:${n}`).join("  ") || "none >= 8");
});
