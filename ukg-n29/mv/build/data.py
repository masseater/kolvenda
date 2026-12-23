import json, sys, numpy as np
from pathlib import Path
SRC, POST, OUT = map(Path, sys.argv[1:4])
sys.path.insert(0, str(SRC))
import score as s
r = lambda x: round(float(x), 4)
hits = {}
G = dict(kick=('kick',), gk=('gk',), snare=('snare', 'snap'), oh=('oh',), ch=('ch',), gsn=('gsn',), rim=('rim0', 'rim1', 'rim2'), crash=('crash',), ride=('ride',), cg=('cgl', 'cgh'))
ev = s.drum_events()
for k, names in G.items():
    hits[k] = sorted([r(e[1]), round(10 ** (e[2] / 20), 2)] for e in ev if e[0] in names)
sub, mid, org = s.bass_events()
bass = sorted([r(s.T(b, st)), r(s.D(b, st, d)), m, k, v] for b, st, m, d, k, v in sub)
stab = sorted([r(s.T(b, st)), r(d * s.B), v] for b, st, n, d, v in s.stab_events())
bell = sorted([r(s.T(b, st)), m, v] for b, st, m, d, v in s.bell_events())
ep = sorted({(r(s.T(b, st)), v) for b, st, n, d, v in s.ep_events() if len(n) > 1 or b >= 56})
chop = sorted([r(s.T(b, st)), r(s.D(b, st, d)), w, m, b] for b, st, w, m, d, v in s.chop_events())
lead = []
for bar, key, ns in sorted(s.LEAD):
    lead.append([bar, [[w, r(s.T(bar + int(st // 16), st % 16)), r(d * s.B), m] for w, st, d, m in ns]])
def env(name, rate=50, sr=48000):
    x = np.load(POST / f'{name}.npy').astype(np.float64)
    x = x if x.ndim == 1 else x.mean(axis=int(x.shape[1] <= 2))
    n = sr // rate
    x = x[:len(x) // n * n].reshape(-1, n)
    e = np.sqrt((x ** 2).mean(1))
    e = e / np.percentile(e, 99.7)
    return ''.join(chr(48 + int(min(1, v) * 63)) for v in e)
d = dict(bpm=s.BPM, B=s.B, len=float(sys.argv[4]), hits=hits, bass=bass, stab=stab, bell=bell, ep=[list(e) for e in ep], chop=chop, lead=lead, env={k: env(k) for k in ('sub', 'warp', 'lead', 'chop')})
OUT.write_text(json.dumps(d, separators=(',', ':')))
print(OUT.stat().st_size, {k: len(v) for k, v in hits.items()}, len(bass), len(stab), len(bell), len(chop))
