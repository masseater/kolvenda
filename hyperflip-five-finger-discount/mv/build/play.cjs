const { chromium } = require("playwright");
(async () => {
  const [, , out, w = 1280, h = 720] = process.argv;
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const p = await b.newPage({ viewport: { width: +w, height: +h } });
  p.on("pageerror", (e) => console.log("ERR", (e.stack || e.message).slice(0, 600)));
  p.on("console", (m) => /GPU stall/.test(m.text()) || console.log(m.type(), m.text()));
  p.on("requestfailed", (r) => console.log("FAIL", r.url()));
  await p.goto("http://127.0.0.1:8124/site/index.html");
  await p.waitForFunction(() => document.getElementById("go").textContent === "再生" && document.getElementById("stage").style.width, null, { timeout: 30000 });
  await p.waitForTimeout(2500);
  await p.screenshot({ path: `${out}-0.png` });
  await p.click("#go");
  await p.waitForTimeout(3000);
  const st = () => p.evaluate(async () => { const m = await import("/site/js/main.js"), d = m.pl.debug(), c = document.getElementById("v"); return { dur: d.dur, trim: d.trim, lat: d.lat, raw: +d.raw.toFixed(3), shown: +d.shown.toFixed(3), playing: m.pl.playing, w: c.width, frames: m.ctl.frames }; });
  console.log(await st());
  await p.mouse.move(400, 300);
  await p.waitForTimeout(700);
  await p.screenshot({ path: `${out}-1.png` });
  const bx = await p.locator("#seek").boundingBox();
  await p.mouse.click(bx.x + bx.width * 0.5, bx.y + bx.height / 2);
  await p.waitForTimeout(700);
  console.log(await st());
  await p.keyboard.press("k");
  await p.waitForTimeout(500);
  await p.screenshot({ path: `${out}-2.png` });
  console.log("paused", await st());
  await p.evaluate(async () => (await import("/site/js/main.js")).pl.seek(142.5));
  await p.keyboard.press("k");
  await p.waitForTimeout(4500);
  await p.screenshot({ path: `${out}-3.png` });
  console.log("end", await st(), await p.locator("#go").textContent());
  await p.click("#go");
  await p.waitForTimeout(900);
  console.log("again", await st());
  const sync = await p.evaluate(async () => {
    const m = await import("/site/js/main.js"), { wave, D } = await import("/site/js/core.js"), { buf, trim } = m.pl.debug();
    const x = buf.getChannelData(0), y = buf.getChannelData(1), sr = buf.sampleRate, e = [];
    const step = sr / 240;
    for (let i = 0; i < Math.floor((buf.length - trim * sr) / step); i++) { let s = 0; const a = Math.floor(trim * sr + i * step); for (let k = 0; k < step; k += 2) s += x[a + k] ** 2 + y[a + k] ** 2; e.push(Math.sqrt(s / step)); }
    const kicks = D.kick.map((k) => k[0] * 15 / D.bpm * 240);
    const res = [];
    for (let o = -24; o <= 24; o++) { let s = 0; for (const k of kicks) { const i = Math.round(k) + o; s += Math.max(0, (e[i + 1] || 0) - (e[i - 1] || 0)); } res.push([o / 240 * 1000, s]); }
    res.sort((a, b) => b[1] - a[1]);
    return res.slice(0, 3).map(([o]) => +o.toFixed(1));
  });
  console.log("kick onset offset ms", sync);
  await b.close();
})();
