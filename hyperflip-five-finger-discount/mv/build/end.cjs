const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--autoplay-policy=no-user-gesture-required"] });
  await Promise.all([["d", 1280, 720], ["p", 390, 844]].map(async ([n, width, height]) => {
    const p = await b.newPage({ viewport: { width, height } });
    p.on("pageerror", (e) => console.log("ERR", e.stack.slice(0, 500)));
    await p.goto("http://127.0.0.1:8124/site/index.html");
    await p.waitForFunction(async () => (await import("/site/js/main.js")).ctl.frames > 2, null, { timeout: 60000 });
    await p.click("#go");
    await p.waitForFunction(async () => (await import("/site/js/main.js")).pl.playing, null, { timeout: 60000 });
    await p.evaluate(async () => (await import("/site/js/main.js")).pl.seek(144.6));
    await p.waitForSelector("#front.end", { timeout: 30000 });
    await p.waitForTimeout(1200);
    await p.screenshot({ path: `${process.argv[2]}-${n}.png` });
  }));
  await b.close();
})();
