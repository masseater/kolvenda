const { spawn } = require('child_process');
const [, , file, fpsS = '30', verbose] = process.argv;
const fps = +fpsS, w = 160, h = 90, n = w * h, BAR = 240 / 155;
const lin = Float32Array.from({ length: 256 }, (_, i) => { const x = i / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; });
const ff = spawn('ffmpeg', ['-loglevel', 'error', '-i', file, '-vf', `scale=${w}:${h}:flags=area`, '-pix_fmt', 'rgb24', '-f', 'rawvideo', '-']);
let buf = Buffer.alloc(0), f = 0;
let P = [new Float32Array(n), new Float32Array(n)];
const tr = [0, 1].map(() => ({ acc: 0, done: false, list: [] }));
const F = +(process.env.F ?? 0.25);
const top = (a, k) => { a.sort((x, y) => y - x); return a[Math.round(n * F) - 1] ?? 0; };
ff.stdout.on('data', (d) => {
  buf = buf.length ? Buffer.concat([buf, d]) : d;
  let o = 0;
  while (buf.length - o >= n * 3) {
    const Q = [new Float32Array(n), new Float32Array(n)];
    for (let i = 0; i < n; i++) {
      const R = lin[buf[o + i * 3]], G = lin[buf[o + i * 3 + 1]], B = lin[buf[o + i * 3 + 2]];
      Q[0][i] = 0.2126 * R + 0.7152 * G + 0.0722 * B;
      Q[1][i] = R / (R + G + B + 1e-6) >= 0.8 ? Math.max(0, R - G - B) : 0;
    }
    if (f) for (const c of [0, 1]) {
      const up = [], dn = [];
      for (let i = 0; i < n; i++) { const e = Q[c][i] - P[c][i]; if (Math.min(Q[c][i], P[c][i]) >= 0.8) continue; e > 0 ? up.push(e) : dn.push(-e); }
      const a = top(up, n / 4), b = top(dn, n / 4);
      const v = a > b ? a : -b;
      const s = tr[c];
      if (Math.sign(v) !== Math.sign(s.acc) && v !== 0) { s.acc = 0; s.done = false; }
      s.acc += v;
      if (!s.done && Math.abs(s.acc) >= (c ? 20 / 320 : 0.1)) { s.done = true; const l = s.list.at(-1); if (l && l[1] === Math.sign(v)) l[0] = f / fps; else s.list.push([f / fps, Math.sign(v)]); }
    }
    P = Q; f++; o += n * 3;
  }
  buf = buf.subarray(o);
});
ff.on('close', () => {
  tr.forEach((s, c) => {
    let mx = 0; const over = [];
    s.list.forEach(([t], i) => { let k = 0; for (let j = i; j >= 0 && s.list[j][0] > t - 1; j--) k++; const fl = k / 2; mx = Math.max(mx, fl); if (fl > 3) { const l = over.at(-1); if (l && t - l[1] < 1) { l[1] = t; l[2] = Math.max(l[2], fl); } else over.push([t, t, fl]); } });
    console.log(c ? 'red' : 'lum', 'transitions', s.list.length, 'max flashes/s', mx);
    console.log('  >3:', over.map((x) => `${(x[0] / BAR).toFixed(1)}-${(x[1] / BAR).toFixed(1)}(${x[2]})`).join(' '));
  });
});
