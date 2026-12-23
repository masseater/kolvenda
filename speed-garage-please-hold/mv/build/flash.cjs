const { chromium } = require("playwright");
(async () => {
  const N = 4, FPS = 30, W = 128, H = 72, A = +(process.argv[2] || 0), Z = +(process.argv[3] || 239), out = [];
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  await Promise.all([...Array(N)].map(async (_, k) => {
    const p = await b.newPage({ viewport: { width: W, height: H } });
    p.on("pageerror", (e) => console.log("ERR", e.message.slice(0, 300)));
    await p.goto("http://127.0.0.1:8130/still.html");
    const a = A + ((Z - A) * k) / N, z = A + ((Z - A) * (k + 1)) / N;
    out[k] = await p.evaluate(async ([a, z, FPS, W, H]) => {
      const { world } = await import("/js/world.js"), cut = await import("/js/cut.js"), { ST } = await import("/js/song.js");
      const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
      const w = world(cv); w.size(W, H); cut.attach(w);
      const lin = Float32Array.from({ length: 256 }, (_, i) => ((i /= 255) <= 0.04045 ? i / 12.92 : ((i + 0.055) / 1.055) ** 2.4)), px = new Uint8Array(W * H * 4), gx = 16, gy = 9, fr = [], cpu = [], errs = [];
      for (let f = Math.ceil(a * FPS); f < z * FPS; f++) {
        const p = f / FPS / ST, t0 = performance.now();
        let F;
        try { F = cut.frame(p); } catch (e) { errs.push([p / 16, e.message]); continue; }
        cpu.push([p / 16, performance.now() - t0]);
        w.render(F);
        w.gl.readPixels(0, 0, W, H, w.gl.RGBA, w.gl.UNSIGNED_BYTE, px);
        const L = new Float32Array(gx * gy), Rd = new Float32Array(gx * gy);
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
          const i = (y * W + x) * 4, r = lin[px[i]], g = lin[px[i + 1]], bl = lin[px[i + 2]], c = ((y / 8) | 0) * gx + ((x / 8) | 0);
          L[c] += (0.2126 * r + 0.7152 * g + 0.0722 * bl) / 64;
          Rd[c] += (r / (r + g + bl + 1e-6) >= 0.8 ? Math.max(0, r - g - bl) : 0) * 320 / 64;
        }
        fr.push([f, Array.from(L, (v) => +v.toFixed(3)), Array.from(Rd, (v) => +v.toFixed(1))]);
      }
      const e = w.gl.getError(); if (e) errs.push(["gl", e]);
      return { fr, cpu, errs };
    }, [a, z, FPS, W, H]);
  }));
  await b.close();
  const fr = out.flatMap((o) => o.fr), cpu = out.flatMap((o) => o.cpu), errs = out.flatMap((o) => o.errs);
  console.log("frames", fr.length, "errs", errs.length, JSON.stringify(errs.slice(0, 5)));
  const c = cpu.map((x) => x[1]).sort((a, b) => a - b); console.log("cpu p50", c[c.length >> 1].toFixed(1), "p95", c[Math.floor(c.length * 0.95)].toFixed(1), "p99", c[Math.floor(c.length * 0.99)].toFixed(1));
  const per = {}; for (const [b, m] of cpu) (per[Math.floor(b / 4) * 4] ??= []).push(m);
  console.log(Object.entries(per).map(([k, v]) => k + ":" + (v.sort((a, b) => a - b)[v.length >> 1]).toFixed(1)).join(" "));
  const n = 144, bad = (idx, th, dark) => {
    const ev = Array.from({ length: n }, () => []);
    for (let c = 0; c < n; c++) {
      let ext = fr[0][idx][c], dir = 0;
      for (const f of fr) {
        const v = f[idx][c];
        if (dir >= 0 && v > ext || dir <= 0 && v < ext) { if (dir === 0 && Math.abs(v - ext) < th) continue; dir = v > ext ? 1 : -1; if (dir) ext = v; }
        else if (Math.abs(v - ext) >= th && Math.min(v, ext) < dark) { ev[c].push(f[0] / FPS); dir = -dir || Math.sign(v - ext); ext = v; }
      }
    }
    const res = [];
    for (let t = A; t < Z; t += 0.25) {
      let m = 0;
      for (let c = 0; c < n; c++) if (ev[c].filter((q) => q >= t && q < t + 1).length > 6) m++;
      if (m / n >= 0.25) res.push([(t / 0.11194029850746269 / 16).toFixed(1), Math.round((m / n) * 100)]);
    }
    return res;
  };
  console.log("general flash (bar, % area)", JSON.stringify(bad(1, 0.1, 0.8)));
  console.log("red flash", JSON.stringify(bad(2, 20, 1e9)));
})();
