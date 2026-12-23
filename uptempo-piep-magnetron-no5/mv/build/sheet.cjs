const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const root = path.join(__dirname, "../site"), T = { ".html": "text/html", ".js": "text/javascript", ".mp3": "audio/mpeg", ".woff2": "font/woff2", ".json": "application/json" };
const [out, w, h, cols, ...list] = process.argv.slice(2), Wd = +w, Ht = +h;
const ps = list.flatMap((s) => { const m = s.match(/^([\d.]+)-([\d.]+):([\d.]+)$/); if (!m) return [+s]; const r = []; for (let b = +m[1]; b < +m[2]; b += +m[3]) r.push(+b.toFixed(4)); return r; });
const srv = http.createServer((q, r) => { const f = path.join(root, q.url.split(/[?#]/)[0].replace(/\/$/, "/index.html")); if (!fs.existsSync(f)) return r.writeHead(404).end(); r.writeHead(200, { "content-type": T[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r); }).listen(0, async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] }), N = Math.min(4, ps.length), res = [];
  let i = 0;
  const t0 = Date.now();
  await Promise.all(Array.from({ length: N }, async () => {
    const p = await b.newPage({ viewport: { width: Wd, height: Ht } });
    p.on("pageerror", (e) => console.log("ERR", e.message.slice(0, 600)));
    p.on("console", (m) => (m.type() === "error" || m.type() === "warning") && !/GPU stall|swiftshader/i.test(m.text()) && console.log("LOG", m.text().slice(0, 900)));
    await p.goto(`http://127.0.0.1:${srv.address().port}/#bench`);
    await p.waitForFunction(() => window.MV, null, { timeout: 60000 }).catch(() => console.log("no MV"));
    await p.evaluate(([s]) => { MV.st.ss = s; MV.size(innerWidth, innerHeight, 1); }, [+(process.env.SS || 1)]);
    while (i < ps.length) { const k = i++; const u = await p.evaluate((b) => { try { MV.render(b * 16); return document.getElementById("v").toDataURL("image/jpeg", 0.88); } catch (e) { return "E" + e.stack; } }, ps[k]); if (u[0] === "E") { console.log(ps[k], u.slice(0, 500)); continue; } res[k] = u; }
    await p.close();
  }));
  const p = await b.newPage({ viewport: { width: Math.min(2000, cols * (Wd + 4)), height: 200 } });
  const iw = Math.min(Wd, Math.floor(2000 / cols) - 4);
  await p.setContent(`<body style="margin:0;background:#666;display:flex;flex-wrap:wrap;gap:4px;font:12px sans-serif;color:#fff">` + res.map((u, k) => `<div style="position:relative"><img style="width:${iw}px;display:block" src="${u}"><b style="position:absolute;left:2px;top:2px;background:#000a;padding:1px 4px">${ps[k]}</b></div>`).join(""));
  await p.waitForTimeout(150);
  await p.screenshot({ path: out, fullPage: true });
  console.log(ps.length, "frames", Date.now() - t0, "ms");
  await b.close();
  srv.close();
});
