const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const S = path.join(__dirname, "../site");
(async () => {
  const srv = http.createServer((q, r) => { const n = q.url.split("?")[0]; const f = ["../site", "../src"].map((d) => path.join(__dirname, d, n)).find((x) => fs.existsSync(x)) || ""; if (!fs.existsSync(f)) return r.writeHead(404).end(); const e = path.extname(f); r.writeHead(200, { "content-type": { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".woff2": "font/woff2" }[e] || "application/octet-stream" }); fs.createReadStream(f).pipe(r); });
  await new Promise((r) => srv.listen(0, r));
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const p = await b.newPage({ viewport: { width: 640, height: 360 } });
  p.on("pageerror", (e) => console.log("ERR", e.message.slice(0, 800)));
  await p.goto(`http://127.0.0.1:${srv.address().port}/dev.html`);
  await p.waitForFunction(() => window.ready);
  console.log(await p.evaluate(async (src) => JSON.stringify(await (0, eval)(`(async()=>{${src}})()`)), process.argv[2]));
  if (process.argv[3]) await p.screenshot({ path: process.argv[3] });
  await b.close(); srv.close();
})();
