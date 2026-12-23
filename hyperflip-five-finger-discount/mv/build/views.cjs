const { chromium, devices } = require("playwright");
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--autoplay-policy=no-user-gesture-required"] });
  const V = [["phone", { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }], ["land", { viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }], ["wide", { viewport: { width: 1800, height: 700 } }], ["calm", { viewport: { width: 960, height: 640 }, reducedMotion: "reduce" }]];
  await Promise.all(V.filter(([n]) => !process.argv[3] || process.argv[3].split(",").includes(n)).map(async ([n, o]) => {
    const c = await b.newContext(o), p = await c.newPage();
    p.on("pageerror", (e) => console.log(n, "ERR", (e.stack || e.message).slice(0, 600)));
    p.on("console", (m) => /GPU stall/.test(m.text()) || console.log(n, m.type(), m.text().slice(0, 300)));
    await p.goto("http://127.0.0.1:8124/site/index.html");
    await p.waitForFunction(async () => (await import("/site/js/main.js")).ctl.frames > 2, null, { timeout: 60000 });
    await p.screenshot({ path: `${process.argv[2]}-${n}-0.png` });
    o.hasTouch ? await p.tap("#go") : await p.click("#go");
    await p.waitForFunction(async () => (await import("/site/js/main.js")).pl.playing, null, { timeout: 60000 });
    await p.evaluate(async () => { const m = await import("/site/js/main.js"); m.pl.seek(38.2); });
    await p.waitForTimeout(1500);
    o.hasTouch ? await p.tap("#v") : await p.click("#v");
    await p.waitForTimeout(500);
    if (o.hasTouch) await p.evaluate(() => document.getElementById("pp").click());
    await p.waitForTimeout(700);
    await p.screenshot({ path: `${process.argv[2]}-${n}-1.png` });
    console.log(n, await p.evaluate(async () => { const m = await import("/site/js/main.js"); return [m.pl.playing, m.pl.time().toFixed(2), document.getElementById("v").width, document.documentElement.scrollWidth, innerWidth]; }));
    await c.close();
  }));
  await b.close();
})();
