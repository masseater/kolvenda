const { chromium } = require("playwright"), fs = require("fs"), serve = require("./serve.cjs");
(async () => {
  const [, , mod, out, W = 960, H = 540, cols = 2, only] = process.argv, port = 8200 + Math.floor(Math.random() * 700);
  const s = await serve(port), b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const p = await b.newPage({ viewport: { width: 800, height: 600 } });
  p.on("pageerror", (e) => console.log("ERR", e.message.slice(0, 9000)));
  p.on("console", (m) => !/GPU stall/.test(m.text()) && console.log(m.text().slice(0, 9000)));
  await p.goto(`http://127.0.0.1:${port}/build/lab.html`);
  await p.waitForFunction(() => document.title === "ok", null, { timeout: 60000 });
  const names = await p.evaluate(async (m) => { window.lab = await (await import(m)).default(w); return Object.keys(lab); }, `/build/${mod}`);
  const r = [];
  for (const n of only ? only.split(",").map((q) => (names.length ? q : "b" + q)) : names) {
    const q = await p.evaluate(([n, W, H]) => (window.ASP = W / H, shot(typeof lab[n] === "function" ? lab[n]()   : lab[n], W, H)), [n, +W, +H]).catch((e) => ({ err: e.message.slice(0, 600) }));
    console.log(n, q.err || `${q.ms}ms err${q.e}`);
    if (q.url) r.push([n, q.url]);
  }
  if (r.length === 1) fs.writeFileSync(out, Buffer.from(r[0][1].split(",")[1], "base64"));
  else {
    const g = await b.newPage({ viewport: { width: Math.min(1900, +cols * W + 4 * cols), height: 100 } });
    await g.setContent(`<body style="margin:0;display:grid;gap:4px;background:#777;grid-template-columns:repeat(${cols},1fr)">` + r.map(([n, u]) => `<div style="position:relative"><img style="width:100%;display:block" src="${u}"><b style="position:absolute;left:0;top:0;background:#000;color:#fff;font:12px monospace">${n}</b></div>`).join(""));
    await g.waitForTimeout(200);
    await g.screenshot({ path: out, fullPage: true, type: "jpeg", quality: 90 });
  }
  await b.close();
  s.close();
})();
