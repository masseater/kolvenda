const { chromium } = require("playwright"), http = require("http"), { spawn } = require("child_process"), fs = require("fs"), { createHash } = require("crypto"), path = require("path");
const [, , outDir, a0, b0, workers = "4", len = "250"] = process.argv;
const FPS = 60, W = 1920, H = 1080, A = +a0, B = +b0, N = +len, CPU2D = process.env.CPU2D === "1", CRF = process.env.CRF || "18", GRAIN = +(process.env.GRAIN || 1);
const site = path.resolve(__dirname, "../site"), mime = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".woff2": "font/woff2", ".mp3": "audio/mpeg" };
fs.mkdirSync(outDir, { recursive: true });
const jobs = [];
for (let s = A; s < B; s += N) jobs.push([s, Math.min(B, s + N)]);
const enc = new Map();
const server = http.createServer((q, r) => {
  const u = new URL(q.url, "http://x");
  const f = path.join(site, u.pathname === "/" ? "index.html" : u.pathname);
  fs.readFile(f, (e, d) => (e ? (r.writeHead(404), r.end()) : (r.writeHead(200, { "content-type": mime[path.extname(f)] || "application/octet-stream" }), r.end(d))));
});
server.on("upgrade", (q, so) => {
  const f = enc.get(new URL(q.url, "http://x").searchParams.get("k"));
  so.setNoDelay(true);
  so.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${createHash("sha1").update(q.headers["sec-websocket-key"] + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11").digest("base64")}\r\n\r\n`);
  let buf = [], have = 0;
  const take = (n) => {
    const all = buf.length === 1 ? buf[0] : Buffer.concat(buf);
    buf = all.length > n ? [all.subarray(n)] : [];
    have = all.length - n;
    return all.subarray(0, n);
  };
  let left = -1, mask, at = 0, fin = false, op = 0;
  const pump = () => {
    for (;;) {
      if (left < 0) {
        if (have < 14) return;
        const h = Buffer.concat(buf).subarray(0, 14), l = h[1] & 127, n = l === 127 ? 8 : l === 126 ? 2 : 0;
        op = h[0] & 15;
        fin = !!(h[0] & 128);
        if (op === 8) return so.end();
        take(2 + n);
        mask = Buffer.from(take(4));
        left = n === 8 ? Number(h.readBigUInt64BE(2)) : n === 2 ? h.readUInt16BE(2) : l;
        at = 0;
      }
      if (!have && left) return;
      const d = Buffer.from(take(Math.min(have, left)));
      if (mask.readUInt32BE(0)) for (let i = 0; i < d.length; i++) d[i] ^= mask[(at + i) & 3];
      at += d.length;
      left -= d.length;
      const last = left === 0 && fin, ack = () => last && so.write(Buffer.from([0x81, 1, 65]));
      if (last) left = -1;
      else if (left === 0) left = -1;
      f.stdin.write(d) ? ack() : last ? f.stdin.once("drain", ack) : 0;
    }
  };
  so.on("data", (d) => {
    buf.push(d);
    have += d.length;
    pump();
  });
  so.on("error", () => {});
});
server.listen(0, "127.0.0.1", async () => {
  const port = server.address().port, t0 = Date.now();
  let frames = 0;
  await Promise.all([...Array(+workers)].map(async (_, w) => {
    const br = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
    const p = await br.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
    p.on("pageerror", (e) => console.log("ERR", e.message));
    await p.addInitScript(([cpu, grain]) => {
      const G2 = WebGL2RenderingContext.prototype, loc = G2.getUniformLocation, u1 = G2.uniform1f, set = new WeakSet();
      G2.getUniformLocation = function (p, n) {
        const l = loc.call(this, p, n);
        if (l && n === "grain") set.add(l);
        return l;
      };
      G2.uniform1f = function (l, v) {
        u1.call(this, l, l && set.has(l) ? v * grain : v);
      };
      const g = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (t, o) {
        const c = g.call(this, t, t === "2d" && cpu ? { ...o, willReadFrequently: true } : t === "webgl2" ? { ...o, preserveDrawingBuffer: true } : o);
        if (t === "webgl2") window.__gl = c;
        return c;
      };
    }, [CPU2D, GRAIN]);
    await p.goto(`http://127.0.0.1:${port}/`);
    await p.evaluate(async () => {
      window.m = await import("/js/main.js");
      m.ctl.hold = true;
      document.getElementById("go").hidden = true;
      window.m2 = await import("/js/core.js");
    });
    for (let j; (j = jobs.shift()); ) {
      const [s, e] = j, k = String(s).padStart(6, "0"), out = `${outDir}/${k}.mp4`;
      if (fs.existsSync(out)) continue;
      const f = spawn("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "yuv420p", "-s", `${W}x${H}`, "-r", String(FPS), "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", CRF, "-profile:v", "high", "-g", "120", "-bf", "2", "-threads", "2", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv", "-video_track_timescale", "60000", out + ".part.mp4"], { stdio: ["pipe", "inherit", "inherit"] });
      enc.set(k, f);
      const tm = await p.evaluate(async ([s, e, k, FPS]) => {
        const { S, draw } = m, gl = window.__gl;
        draw(1, true);
        const W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, px = new Uint8Array(W * H * 4), yuv = new Uint8Array((W * H * 3) / 2);
        const ws = new WebSocket(`ws://${location.host}/f?k=${k}`), acks = [];
        await new Promise((r) => (ws.onopen = r));
        ws.onmessage = () => acks.shift()();
        const pend = [];
        let td = 0, tr = 0, ts = 0, tc = 0;
        for (let i = s; i < e; i++) {
          const t = (i + 0.5) / FPS, a = performance.now();
          S.look = [Math.sin(t * 0.7) * 0.35, Math.sin(t * 1.1) * 0.2];
          draw(t / m2.ST, true);
          const b = performance.now();
          gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, px);
          const c = performance.now();
          for (let y = 0, o = 0; y < H; y++) for (let x = 0, q = (H - 1 - y) * W * 4; x < W; x++, q += 4) yuv[o++] = (11966 * px[q] + 40254 * px[q + 1] + 4064 * px[q + 2] + 1081344) >> 16;
          for (let y = 0, o = W * H, v = o + (W * H) / 4; y < H; y += 2) for (let x = 0, q = (H - 1 - y) * W * 4, z = q - W * 4; x < W; x += 2, q += 8, z += 8) {
            const r = px[q] + px[q + 4] + px[z] + px[z + 4], g = px[q + 1] + px[q + 5] + px[z + 1] + px[z + 5], u = px[q + 2] + px[q + 6] + px[z + 2] + px[z + 6];
            yuv[o++] = (-6596 * r - 22189 * g + 28784 * u + 33685504) >> 18;
            yuv[v++] = (28784 * r - 26145 * g - 2639 * u + 33685504) >> 18;
          }
          const d = performance.now();
          pend.push(new Promise((r) => acks.push(r)));
          ws.send(yuv);
          if (pend.length > 2) await pend.shift();
          tc += d - c;
          td += b - a;
          tr += c - b;
          ts += performance.now() - d;
        }
        await Promise.all(pend);
        ws.close();
        return { W, H, conv: tc / (e - s), draw: td / (e - s), read: tr / (e - s), send: ts / (e - s) };
      }, [s, e, k, FPS]);
      await new Promise((r, x) => (f.on("close", (c) => (c ? x(new Error("ffmpeg " + c)) : r())), f.stdin.end()));
      fs.renameSync(out + ".part.mp4", out);
      frames += e - s;
      console.log(k, JSON.stringify(tm, (q, v) => (typeof v === "number" ? +v.toFixed(1) : v)), `${(frames / ((Date.now() - t0) / 1000)).toFixed(1)} fps`);
    }
    await br.close();
  }));
  server.close();
});
