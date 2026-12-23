const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const S = path.join(__dirname, "../site"), BAR = 240 / 174;
(async () => {
  const [, , out, vw, vh, cols, ...ps] = process.argv, W = +vw, H = +vh, C = +cols;
  const srv = http.createServer((q, r) => { const n = decodeURIComponent(q.url.split("?")[0]); const f = ["../site", "../src"].map((d) => path.join(__dirname, d, n)).find((x) => fs.existsSync(x)) || ""; if (!fs.existsSync(f)) return r.writeHead(404).end(); const e = path.extname(f); r.writeHead(200, { "content-type": { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".woff2": "font/woff2" }[e] || "application/octet-stream" }); fs.createReadStream(f).pipe(r); });
  await new Promise((r) => srv.listen(0, r));
  const u = `http://127.0.0.1:${srv.address().port}/dev.html`;
  const list = ps.flatMap((s) => { const m = s.match(/^([\d.]+)-([\d.]+)\/([\d.]+)$/); if (!m) return [+s]; const r = []; for (let x = +m[1]; x < +m[2] - 1e-6; x += +m[3]) r.push(+x.toFixed(3)); return r; });
  const N = Math.min(+(process.env.N || 3), list.length), res = [], b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const t0 = Date.now();
  await Promise.all([...Array(N)].map(async (_, k) => {
    const p = await b.newPage({ viewport: { width: W, height: H } });
    p.on("pageerror", (e) => console.log("ERR", e.message.slice(0, 1500)));
    p.on("console", (m) => { if (/error|warning/.test(m.type()) && !/GPU stall|ReadPixels/.test(m.text())) console.log(m.text().slice(0, 1500)); });
    await p.goto(u);
    await p.waitForFunction(() => window.ready, null, { timeout: 60000 });
    for (let i = k; i < list.length; i += N) { await p.evaluate((t) => window.shot(t), list[i] * BAR); res[i] = (await p.screenshot({ type: "jpeg", quality: 88 })).toString("base64"); }
  }));
  const tw = Math.round(W * +(process.env.Z || 0.5)), pg = await b.newPage({ viewport: { width: C * tw + (C - 1) * 4, height: 100 } });
  await pg.setContent(`<body style="margin:0;display:grid;gap:4px;background:#888;grid-template-columns:repeat(${C},${tw}px)">` + list.map((q, i) => `<div style="position:relative"><img style="width:100%;display:block" src="data:image/jpeg;base64,${res[i]}"><b style="position:absolute;left:0;top:0;background:#000;color:#fff;font:11px monospace">${q}</b></div>`).join(""));
  await pg.waitForTimeout(150);
  await pg.screenshot({ path: out, fullPage: true, type: "jpeg", quality: 85 });
  console.log(list.length, "frames", Date.now() - t0, "ms");
  await b.close();
  srv.close();
})();
