const { chromium } = require("playwright");
(async () => {
  const [, , out, vw, vh, cols, ...ps] = process.argv, W = +vw, H = +vh, C = +cols;
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const list = ps.flatMap((s) => {
    const m = s.match(/^([\d.]+)-([\d.]+)\/([\d.]+)$/);
    if (!m) return [+s];
    const r = [];
    for (let x = +m[1]; x < +m[2]; x += +m[3]) r.push(x);
    return r;
  });
  const res = {}, N = 3;
  await Promise.all([...Array(N)].map(async (_, k) => {
    const p = await b.newPage({ viewport: { width: W, height: H } });
    p.on("pageerror", (e) => console.log("ERR", e.message.slice(0, 600)));
    p.on("console", (m) => { if (/error|warning/.test(m.type()) && !/GPU stall|swiftshader/i.test(m.text())) console.log(m.text().slice(0, 400)); });
    await p.goto("http://127.0.0.1:8130/still.html");
    await p.evaluate(async () => {
      const { world } = await import("/js/world.js"), cut = await import("/js/cut.js");
      const cv = document.createElement("canvas");
      cv.width = innerWidth; cv.height = innerHeight;
      const w = world(cv);
      w.size(innerWidth, innerHeight);
      cut.attach(w);
      window.__shot = (bar) => { const t0 = performance.now(), F = bar < 0 ? (() => { const f = cut.after(2134, -bar); f.t = 1; return f; })() : cut.frame(bar * 16); const t1 = performance.now(); w.render(F); return [cv.toDataURL("image/png"), t1 - t0, w.gl.getError()]; };
    });
    for (let i = k; i < list.length; i += N) {
      try {
        const [u, ms, er] = await p.evaluate((q) => __shot(q), list[i]);
        res[i] = u;
        if (ms > 9 || er) console.log(list[i], "cpu", ms.toFixed(1), "gl", er);
      } catch (e) { console.log("ERR at", list[i], e.message.slice(0, 500)); }
    }
  }));
  const z = +(process.env.Z || 0.5), pg = await b.newPage({ viewport: { width: C * Math.round(W * z) + C * 4, height: 100 } });
  await pg.setContent('<body style="margin:0;display:grid;gap:4px;background:#888;grid-template-columns:repeat(' + C + ',1fr)">' + list.map((q, i) => '<div style="position:relative"><img style="width:100%;display:block" src="' + res[i] + '"><b style="position:absolute;left:0;top:0;background:#000;color:#fff;font:12px monospace">' + q + "</b></div>").join(""));
  await pg.waitForTimeout(300);
  await pg.screenshot({ path: out, fullPage: true });
  await b.close();
})();
