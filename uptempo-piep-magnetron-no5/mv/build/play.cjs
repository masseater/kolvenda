const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const root = path.join(__dirname, "../site"), out = process.argv[2], T = { ".html": "text/html", ".js": "text/javascript", ".mp3": "audio/mpeg", ".woff2": "font/woff2" };
const srv = http.createServer((q, r) => { const f = path.join(root, q.url.split(/[?#]/)[0].replace(/\/$/, "/index.html")); if (!fs.existsSync(f)) return r.writeHead(404).end(); const n = fs.statSync(f).size; r.writeHead(200, { "content-type": T[path.extname(f)] || "application/octet-stream", "content-length": n }); fs.createReadStream(f).pipe(r); }).listen(0, async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  for (const [n, w, h, touch] of [["pc", 1000, 562, false], ["sp", 375, 812, true]].filter((x) => x[0] === process.argv[3])) {
    const cx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: touch, isMobile: touch }), p = await cx.newPage(), say = (...a) => console.log(n, ...a);
    p.on("pageerror", (e) => say("ERR", e.message));
    p.on("console", (m) => !/GPU stall|swiftshader/i.test(m.text()) && say(m.type(), m.text().slice(0, 300)));
    await p.goto(`http://127.0.0.1:${srv.address().port}/`);
    await p.waitForFunction(() => window.MV?.ui, null, { timeout: 60000 });
    const shot = (k) => p.screenshot({ path: `${out}/${n}-${k}.png` }), S = () => p.evaluate(() => { const d = MV.ui.pl.debug(); return { dur: d.dur, trim: +d.trim.toFixed(4), lat: +d.lat.toFixed(4), raw: +d.raw.toFixed(3), shown: +d.shown.toFixed(3), playing: MV.ui.pl.playing, ss: MV.st.ss, q: MV.st.q, go: !document.getElementById("go").hidden }; });
    await p.waitForTimeout(2500);
    await shot("0start");
    if (touch) await p.tap("#go"); else await p.click("#go");
    await p.waitForFunction(() => MV.ui.pl.playing, null, { timeout: 60000 });
    await p.waitForTimeout(3000);
    say("play", JSON.stringify(await S()));
    if (touch) await p.touchscreen.tap(180, 300); else await p.mouse.move(400, 300);
    await p.waitForTimeout(700);
    await shot("1bar");
    const wake = async () => { if (touch) { if (!(await p.evaluate(() => document.getElementById("bar").classList.contains("on")))) await p.touchscreen.tap(180, 300); } else { await p.mouse.move(300 + Math.random() * 200, 200); } await p.waitForTimeout(350); };
    await wake();
    const box = await p.locator("#line").boundingBox();
    if (touch) await p.touchscreen.tap(box.x + box.width * 0.5, box.y + 20); else await p.mouse.click(box.x + box.width * 0.5, box.y + 20);
    await p.waitForTimeout(800);
    say("seek", JSON.stringify(await S()));
    await wake();
    await p.click("#pp", { timeout: 4000 });
    await p.waitForTimeout(500);
    await shot("2pause");
    say("pause", JSON.stringify(await S()));
    if (await p.locator("#mu").isVisible()) {
      await p.click("#mu");
      say("mute", await p.textContent("#mu"));
      await p.click("#mu");
    }
    await p.keyboard.press("ArrowRight");
    say("key", JSON.stringify(await S()));
    await p.evaluate(() => MV.ui.jump(229.5));
    await p.click("#pp");
    await p.waitForTimeout(4200);
    await shot("3end");
    say("end", JSON.stringify(await S()));
    if (touch) await p.tap("#go"); else await p.click("#go");
    await p.waitForTimeout(1500);
    say("again", JSON.stringify(await S()));
    await cx.close();
  }
  await b.close();
  srv.close();
});
process.on("unhandledRejection", (e) => { console.log("FAIL", e.message.slice(0, 300)); process.exit(1); });
