const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const root = path.join(__dirname, "../site"), step = +(process.argv[2] || 0.5);
const srv = http.createServer((q, r) => { const f = path.join(root, q.url.split(/[?#]/)[0].replace(/\/$/, "/index.html")); if (!fs.existsSync(f)) return r.writeHead(404).end(); r.writeHead(200, { "content-type": { ".html": "text/html", ".js": "text/javascript" }[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r); }).listen(0, async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }), L = Array.from({ length: Math.floor(202 / step) }, (_, i) => +((i + 0.37) * step).toFixed(3));
  const run = async (list) => {
    const p = await b.newPage({ viewport: { width: 256, height: 144 } }), err = [];
    p.on("pageerror", (e) => err.push(e.message));
    await p.goto(`http://127.0.0.1:${srv.address().port}/#bench`);
    await p.waitForFunction(() => window.MV);
    const r = await p.evaluate((list) => {
      MV.st.ss = 1;
      MV.size(256, 144, 1);
      const gl = MV.g.R.getContext(), a = new Uint8Array(256 * 144 * 4), out = {};
      for (const x of list) {
        MV.render(x * 16);
        gl.readPixels(0, 0, 256, 144, gl.RGBA, gl.UNSIGNED_BYTE, a);
        let h = 5381, s = 0;
        for (let i = 0; i < a.length; i++) h = ((h * 33) ^ a[i]) >>> 0;
        for (let i = 0; i < a.length; i += 4) s += 0.2126 * a[i] + 0.7152 * a[i + 1] + 0.0722 * a[i + 2];
        out[x] = [h, Math.round(s / (256 * 144)), MV.g.calls, MV.g.tris];
      }
      return out;
    }, list);
    await p.close();
    if (err.length) console.log("ERR", err[0]);
    return r;
  };
  const shuf = [...L].sort((x, y) => ((x * 7919) % 101) - ((y * 7919) % 101)), [A, B] = await Promise.all([run(L), run(shuf)]);
  const bad = L.filter((x) => A[x][0] !== B[x][0]);
  console.log(L.length, "frames, order-dependent:", bad.length, bad.slice(0, 60).join(" "));
  const top = [...L].sort((x, y) => A[y][2] - A[x][2]).slice(0, 5);
  console.log("calls", top.map((x) => `${x}:${A[x][2]}`).join(" "), "tris", Math.max(...L.map((x) => A[x][3])));
  await b.close();
  srv.close();
});
