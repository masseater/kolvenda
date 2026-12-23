const { chromium } = require("playwright");
(async () => {
  const [, , out, ...list] = process.argv;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1500, height: 900 } });
  p.on("pageerror", (e) => console.log("ERR", e.message));
  await p.goto("http://127.0.0.1:8130/data.json");
  await p.setContent('<body style="margin:0;background:#555"><canvas id="c"></canvas>');
  const r = await p.evaluate(async (list) => {
    const { P } = await import("http://127.0.0.1:8130/js/pages.js");
    const { Page } = await import("http://127.0.0.1:8130/js/tt.js");
    const { atlas, GW, GH } = await import("http://127.0.0.1:8130/js/font.js");
    const A = atlas(), cols = 5, c = document.getElementById("c"), W = 300, H = 225;
    c.width = cols * W; c.height = Math.ceil(list.length / cols) * H;
    const x = c.getContext("2d"), q = document.createElement("canvas"); q.width = 480; q.height = 500; const g = q.getContext("2d");
    const RGB = (k) => k === 8 ? [90, 90, 90] : [k & 1 ? 255 : 0, k & 2 ? 255 : 0, k & 4 ? 255 : 0], times = [];
    list.forEach((s, n) => {
      const [name, pos, ...a] = s.split(":"), pg = new Page(), t0 = performance.now();
      P[name](pg, +pos, ...a.map((v) => v[0] === "{" ? JSON.parse(v.replaceAll("=", ":")) : +v));
      times.push(name + " " + (performance.now() - t0).toFixed(1));
      const im = g.createImageData(480, 500);
      for (let r = 0; r < 25; r++) for (let k = 0; k < 40; k++) {
        const o = (r * 40 + k) * 4, ch = pg.cells[o], fg = RGB(pg.cells[o + 1] & 15), bg = RGB(pg.cells[o + 1] >> 4), f = pg.cells[o + 2];
        for (let j = 0; j < 20; j++) for (let i = 0; i < 12; i++) {
          let on;
          if (ch >= 128 && !(f & 16)) on = ((ch - 128) >> (Math.floor((j * 3) / 20) * 2 + (i >= 6 ? 1 : 0))) & 1;
          else { const jj = f & 1 ? j >> 1 : f & 2 ? 10 + (j >> 1) : j; on = A.data[((ch >> 4) * GH + jj) * A.w + (ch % 16) * GW + i]; }
          const z = ((r * 20 + j) * 480 + k * 12 + i) * 4, v = on ? fg : bg;
          im.data[z] = v[0]; im.data[z + 1] = v[1]; im.data[z + 2] = v[2]; im.data[z + 3] = 255;
        }
      }
      g.putImageData(im, 0, 0);
      x.drawImage(q, (n % cols) * W, Math.floor(n / cols) * H, W - 6, H - 6);
    });
    return times;
  }, list);
  console.log(r.join(", "));
  await (await p.$("#c")).screenshot({ path: out });
  await b.close();
})();
