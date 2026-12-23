const { chromium } = require("playwright");
const fs = require("fs");
(async () => {
  const [, , out, spec, w = 640, cols = 5] = process.argv;
  const ps = spec.split(",").flatMap((x) => {
    const m = x.match(/^([\d.]+)-([\d.]+)\/([\d.]+)$/);
    const at = (s) => { const [b, t = "0"] = s.split(":"); return +b * 16 + +t; };
    if (!m) return [at(x)];
    const r = [];
    for (let p = m[1] * 16; p < m[2] * 16 - 1e-6; p += +m[3]) r.push(p);
    return r;
  });
  const h = Math.round((w * 9) / 16), b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const N = Math.min(4, Math.ceil(ps.length / 4)), img = new Array(ps.length);
  await Promise.all([...Array(N).keys()].map(async (n) => {
    const p = await b.newPage();
    p.on("pageerror", (e) => { console.log("ERR", (e.stack || e.message).slice(0, 900)); process.exit(1); });
    p.on("console", (m) => /GPU stall/.test(m.text()) || console.log(m.type(), m.text().slice(0, 900)));
    await p.goto("http://127.0.0.1:8124/build/test.html");
    await p.evaluate(() => Promise.all(["dela", "potta", "dot16", "reggae", "mur", "rampart", "ean"].map((x) => document.fonts.load(`40px ${x}`, "あA"))));
    await p.addScriptTag({ type: "module", content: `import{init,draw}from"/site/js/show.js";const v=document.getElementById("v");init(v);window.snap=(p,w,h)=>{draw(p,w,h);return v.toDataURL("image/jpeg",.86)}` });
    await p.waitForFunction("window.snap", null, { timeout: 60000 });
    for (let i = n; i < ps.length; i += N) img[i] = await p.evaluate(([a, w, h]) => window.snap(a, w, h), [ps[i], +w, h]);
    await p.close();
  }));
  const p = await b.newPage({ viewport: { width: w * Math.min(cols, ps.length), height: 100 } });
  await p.setContent(`<style>body{margin:0;display:grid;grid-template-columns:repeat(${Math.min(cols, ps.length)},${w}px);background:#000}div{position:relative;height:${h}px}i{position:absolute;left:0;top:0;background:#000;color:#fff;font:${ps.length === 1 ? 0 : 13}px monospace}</style>` + img.map((x, i) => `<div><img src="${x}"><i>${Math.floor(ps[i] / 16)}:${+(ps[i] % 16).toFixed(2)}</i></div>`).join(""));
  await p.screenshot({ path: out, fullPage: true });
  await b.close();
})();
