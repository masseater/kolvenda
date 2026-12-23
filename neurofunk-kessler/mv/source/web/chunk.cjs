const fs = require('fs');
const [, , src, out, max, lag] = process.argv;
const b = fs.readFileSync(src);
const boxes = (p, e) => {
  const r = [];
  while (p < e) {
    let n = b.readUInt32BE(p);
    if (n === 1) n = Number(b.readBigUInt64BE(p + 8));
    r.push({ t: b.toString('latin1', p + 4, p + 8), p, e: p + n });
    p += n;
  }
  return r;
};
const child = (x, t) => boxes(x.p + 8, x.e).filter((c) => c.t === t);
const top = boxes(0, b.length);
const moov = top.find((x) => x.t === 'moov');
const scale = {};
for (const k of child(moov, 'trak')) {
  const h = child(k, 'tkhd')[0].p;
  const id = b.readUInt32BE(h + (b[h + 8] ? 28 : 20));
  const m = child(child(k, 'mdia')[0], 'mdhd')[0].p;
  scale[id] = b.readUInt32BE(m + (b[m + 8] ? 28 : 20));
}
const init = b.subarray(0, moov.e);
const frags = [];
for (let i = 0; i < top.length; i++) {
  if (top[i].t !== 'moof') continue;
  const f = { p: top[i].p, e: top[i + 1].e };
  for (const t of child(top[i], 'traf')) {
    const id = b.readUInt32BE(child(t, 'tfhd')[0].p + 12);
    const d = child(t, 'tfdt')[0].p;
    if (b[d + 8] !== 1) throw Error('tfdt v0');
    const v = Number(b.readBigUInt64BE(d + 12));
    if (id === 1) f.t = v / scale[1];
    else b.writeBigUInt64BE(BigInt(Math.round(v + scale[id] * lag)), d + 12);
  }
  frags.push(f);
}
const groups = [];
let g = null;
for (const f of frags) {
  if (!g || g.n + f.e - f.p > +max) groups.push((g = { t: f.t + +lag, n: init.length, f: [] }));
  g.f.push(f);
  g.n += f.e - f.p;
}
groups.forEach((x, i) => fs.writeFileSync(`${out}/${String(i).padStart(2, '0')}.mp4`, Buffer.concat([init, ...x.f.map((f) => b.subarray(f.p, f.e))])));
console.log(scale, frags.length, groups.length, Math.max(...groups.map((x) => x.n)));
fs.writeFileSync(`${out}/../index.json`, JSON.stringify(groups.map((x) => +x.t.toFixed(4))));
