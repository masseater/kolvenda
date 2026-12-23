const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const N = 4, FPS = 185 / 15, W = 32, H = 18, [LO, HI] = (process.argv[3] || "0-1790").split("-").map(Number), T = HI - LO, rows = new Array(T);
  const calm = process.argv[2] === "calm";
  await Promise.all([...Array(N).keys()].map(async (n) => {
    const p = await b.newPage();
    p.on("pageerror", (e) => { console.log("ERR", (e.stack || e.message).slice(0, 900)); process.exit(1); });
    await p.goto("http://127.0.0.1:8124/build/test.html");
    await p.evaluate(() => Promise.all(["dela", "potta", "dot16", "reggae", "mur", "rampart", "ean"].map((x) => document.fonts.load(`40px ${x}`, "あA"))));
    await p.addScriptTag({ type: "module", content: `import{init,draw}from"/site/js/show.js";const v=document.getElementById("v");init(v);const t=document.createElement("canvas");t.width=${W};t.height=${H};const c=t.getContext("2d",{willReadFrequently:true});window.px=(p)=>{draw(p,192,108,${calm});c.drawImage(v,0,0,${W},${H});return c.getImageData(0,0,${W},${H}).data}` });
    await p.waitForFunction("window.px", null, { timeout: 60000 });
    const r = await p.evaluate(([n, N, T, FPS, LO]) => {
      const f = (x) => ((x /= 255), x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4), o = [];
      for (let i = n; i < T; i += N) { const d = window.px(LO + i + 0.1), l = []; for (let k = 0; k < d.length; k += 4) l.push(Math.round((0.2126 * f(d[k]) + 0.7152 * f(d[k + 1]) + 0.0722 * f(d[k + 2])) * 1000)); o.push([i, l]); }
      return o;
    }, [n, N, T, FPS, LO]);
    r.forEach(([i, l]) => (rows[i] = l));
  }));
  await b.close();
  require("fs").writeFileSync(`rows${calm ? "-calm" : ""}.json`, JSON.stringify(rows));
  const C = W * H, ev = [...Array(C)].map(() => []);
  for (let c = 0; c < C; c++) {
    let ref = rows[0][c], dir = 0;
    for (let i = 1; i < T; i++) {
      const v = rows[i][c];
      if (dir > 0 && v > ref) ref = v; else if (dir < 0 && v < ref) ref = v;
      const d = v - ref;
      if (Math.abs(d) >= 100 && Math.min(v, ref) < 800) { if (Math.sign(d) !== dir) { dir = Math.sign(d); ev[c].push(i); } ref = v; }
    }
  }
  const out = [];
  for (let s = 0; s < T - FPS; s += 3) {
    let a = 0, big = 0;
    for (let c = 0; c < C; c++) { const k = ev[c].filter((i) => i >= s && i < s + FPS).length; if (k > 6) a++; if (k > 10) big++; }
    out.push([s / FPS, a / C, big / C]);
  }
  const bar = (t) => ((t / 15) * 185 + LO) / 16;
  console.log("windows over 25% area at >3/s:", out.filter((x) => x[1] > 0.25).length, "of", out.length);
  let run = null;
  for (const [t, a, g] of out) { if (a > 0.25) { run ||= [t, t, 0, 0]; run[1] = t; run[2] = Math.max(run[2], a); run[3] = Math.max(run[3], g); } else if (run) { console.log(`bar ${bar(run[0]).toFixed(1)}-${bar(run[1] + 1).toFixed(1)} area ${run[2].toFixed(2)} >5/s ${run[3].toFixed(2)}`); run = null; } }
})();
