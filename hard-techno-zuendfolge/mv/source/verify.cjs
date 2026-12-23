const { spawnSync, spawn } = require('child_process');
const [, , file, master] = process.argv;
const BAR = 240 / 155;
spawnSync('npx', ['esbuild', 'src/mv.js', '--bundle', '--platform=node', '--format=cjs', '--outfile=/tmp/shots.cjs', '--log-level=error'], { cwd: __dirname });
const { SHOTS } = require('/tmp/shots.cjs');
const pcm = (f) => { const b = spawnSync('ffmpeg', ['-loglevel', 'error', '-i', f, '-map', '0:a', '-ac', '1', '-ar', '48000', '-f', 'f32le', '-'], { maxBuffer: 1 << 30 }).stdout; return new Float32Array(b.buffer, b.byteOffset, b.length >> 2); };
const A = pcm(file), M = pcm(master);
for (const at of [20, 100, 170, 280]) {
  let best = [0, -1]; const n = 24000, o = at * 48000;
  for (let l = -3000; l <= 3000; l++) { let s = 0; for (let i = 0; i < n; i += 3) s += A[o + i + l] * M[o + i]; if (s > best[1]) best = [l, s]; }
  console.log(`audio offset at ${at}s: ${best[0]} samples`);
}
console.log('audio length', (A.length / 48000).toFixed(3), (M.length / 48000).toFixed(3));
const w = 160, h = 90, n = w * h;
const ff = spawn('ffmpeg', ['-loglevel', 'error', '-i', file, '-vf', `scale=${w}:${h}:flags=area`, '-pix_fmt', 'gray', '-f', 'rawvideo', '-']);
let buf = Buffer.alloc(0), P = null; const diff = [], mean = [];
ff.stdout.on('data', (d) => { buf = buf.length ? Buffer.concat([buf, d]) : d; let o = 0; while (buf.length - o >= n) { const Q = buf.subarray(o, o + n); let s = 0, m = 0; for (let i = 0; i < n; i++) { m += Q[i]; if (P) s += Math.abs(Q[i] - P[i]); } diff.push(s / n); mean.push(m / n); P = Buffer.from(Q); o += n; } buf = buf.subarray(o); });
ff.on('close', () => {
  console.log('frames', diff.length);
  const off = {};
  for (const s of SHOTS.slice(1)) { if (s.b0 >= 188) continue; const f = Math.ceil(s.b0 * BAR * 60 - 1e-6 - 0.0011); let b = f; for (let k = f - 5; k <= f + 5; k++) if (diff[k] > diff[b]) b = k; off[b - f] = (off[b - f] ?? 0) + 1; if (b !== f) console.log('cut', s.b0, 'off by', b - f, 'diff', diff[b].toFixed(1), diff[f].toFixed(1)); }
  console.log('cut frame offsets', JSON.stringify(off));
  let run = 0; const dark = []; mean.forEach((m, i) => { if (m < 1.5) run++; else { if (run > 6) dark.push(`${((i - run) / 60 / BAR).toFixed(2)}+${run}f`); run = 0; } });
  console.log('black runs', dark.join(' '));
  let fr = 0; const froz = []; diff.forEach((d, i) => { if (d === 0 && i / 60 < 291) fr++; else { if (fr > 8) froz.push(`${((i - fr) / 60 / BAR).toFixed(2)}+${fr}f`); fr = 0; } });
  console.log('frozen runs', froz.join(' '));
});
