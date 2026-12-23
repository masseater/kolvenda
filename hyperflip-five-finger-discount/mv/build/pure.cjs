const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const N = 4, bad = [], [lo, hi] = (process.argv[2] || "0-200").split("-").map((x) => x * 16);
  await Promise.all([...Array(N).keys()].map(async (n) => {
    const p = await b.newPage();
    p.on("pageerror", (e) => { console.log("ERR", (e.stack || e.message).slice(0, 900)); process.exit(1); });
    await p.goto("http://127.0.0.1:8124/build/test.html");
    await p.evaluate(() => Promise.all(["dela", "potta", "dot16", "reggae", "mur", "rampart", "ean"].map((x) => document.fonts.load(`40px ${x}`, "あA"))));
    await p.addScriptTag({ type: "module", content: `import{init,draw,marks}from"/site/js/show.js";const v=document.getElementById("v");init(v);const t=document.createElement("canvas");t.width=160;t.height=90;const c=t.getContext("2d",{willReadFrequently:true});window.marks=marks;window.px=(p)=>{draw(p,320,180);c.drawImage(v,0,0,160,90);return c.getImageData(0,0,160,90).data}` });
    await p.waitForFunction("window.px", null, { timeout: 60000 });
    const r = await p.evaluate(([n, N, lo, hi]) => {
      const m = window.marks.filter((x) => x >= lo && x < hi), q = Math.ceil(m.length / N), my = m.slice(n * q, (n + 1) * q), a = my.map((x) => window.px(x)), o = [];
      const idx = my.map((_, i) => i).sort((x, y) => ((x * 7919) % 1009) - ((y * 7919) % 1009));
      const all = m.length;
      idx.forEach((i, j) => {
        window.px(m[(j * 97 + 13) % all]);
        const d = window.px(my[i]);
        let s = 0;
        for (let k = 0; k < d.length; k += 4) if (Math.abs(d[k] - a[i][k]) + Math.abs(d[k + 1] - a[i][k + 1]) + Math.abs(d[k + 2] - a[i][k + 2]) > 60) s++;
        if (s > 20) o.push([my[i], s]);
      });
      return [my.length, o];
    }, [n, N, lo, hi]);
    console.log("page", n, "positions", r[0], "differ", r[1].length);
    bad.push(...r[1]);
  }));
  bad.sort((x, y) => x[0] - y[0]).forEach(([p, s]) => console.log(`${Math.floor(p / 16)}:${(p % 16).toFixed(2)} ${s}`));
  await b.close();
})();
