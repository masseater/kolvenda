const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const p = await b.newPage({ viewport: { width: 200, height: 112 } });
  await p.goto("http://127.0.0.1:8123/index.html");
  await p.waitForFunction(async () => (await import("/js/main.js")).S.load >= 1, null, { timeout: 60000 });
  await p.evaluate(() => document.getElementById("go").click());
  await p.waitForFunction(async () => (await import("/js/main.js")).pl.playing);
  const r = await p.evaluate(async () => {
    const { pl } = await import("/js/main.js"), e = [], g = [];
    let last = performance.now();
    for (let i = 0; i < 160; i++) {
      await new Promise(requestAnimationFrame);
      const n = performance.now(), t = pl.time();
      g.push(n - last);
      last = n;
      e.push(t - pl.debug().raw);
    }
    const s = (a) => [...a].sort((x, y) => x - y), q = (a, f) => +s(a)[Math.floor(a.length * f)].toFixed(4);
    return { err: [q(e, 0.05), q(e, 0.5), q(e, 0.95)], gap: [q(g, 0.5), q(g, 0.95)] };
  });
  console.log(JSON.stringify(r));
  await b.close();
})();
