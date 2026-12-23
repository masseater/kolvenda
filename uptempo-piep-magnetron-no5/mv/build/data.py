import json, os, sys
ROOT = os.path.abspath(__file__).rsplit('/mv/', 1)[0]
sys.path[:0] = [ROOT + '/source/src', ROOT + '/src']
import numpy as np
import parts as P
import score as S
from parts import *

o = {}
at = lambda b, s: round(b * 16 + s, 3)
o['kick'] = [[at(e['bar'], e['step']), e['len'], e['note'] or 0, int(e['hold'])] for e in KICKS]
mel = {at(b, s): L for b, s, L, nt, h in melody()}
for k in o['kick']:
    if k[3]:
        k[1] = mel[k[0]]
bz = [(b, s, l, m) for b, s, l, m, v in P.BEEPS] + [(b, s, l, m) for b, s, l, m in P.BUILD1] + P.fate_dev()
for off in (24, 32):
    bz += [(off + b, s, l, m) for b, s, l, m in theme(6)]
o['buzz'] = sorted([at(b, s), l, m] for b, s, l, m in bz)
clap, fill = [], []
for b in range(16, 190):
    if not (16 <= b < 24 or in_drop(b)) or b in (81, 141):
        continue
    clap += [at(b, 4), at(b, 12)]
    if b % 8 == 7 and b < 189:
        fill += [at(b, s) for s in (10, 11, 13, 14, 15)]
for a, z in ((40, 48), (102, 108), (152, 157)):
    fill += [round(t / S16, 2) for t, L, u in roll(a, z)]
o['clap'], o['roll'] = clap, sorted(fill)
hat = []
for b in range(12, 190):
    if b in (81, 141):
        continue
    if b < 24 or in_drop(b):
        hat += [at(b, s) for s in (2, 6, 10, 14)]
    elif 95 <= b < 102 or 32 <= b < 40:
        hat += [at(b, s) for s in range(0, 16, 2)]
o['hat'] = hat
o['crash'] = sorted(b * 16 for b in (8, 16, 50, 58, 66, 74, 81, 110, 112, 118, 126, 134, 141, 158, 162, 166, 170, 174, 178, 182, 186, 89, 93)) + [at(b, s) for b, s, c in S.CODA if s % 8 == 0]
o['scr'] = [[at(b, s), l, n(x), n(y)] for b, s, l, x, y in P._scr()]
grp = {'vln': 'vln', 'vla': 'vla', 'vc': 'vc', 'cb': 'vc', 'tpt': 'brs', 'hn': 'brs', 'tbn': 'tbn', 'tba': 'tbn', 'pic': 'pic', 'fl': 'wnd', 'cl': 'wnd', 'timp': 'timp', 'xylo': 'xylo'}
kind = {'spic': 0, 'stac': 0, 'sus': 1, 'trem': 2, 'roll': 2, 'pizz': 3}
G = {}
for i, b, s, l, m, v, p, f in compose():
    a = i.split('_')
    k = grp[a[0]]
    r = G.setdefault(k, {}).setdefault(at(b, s), [l, m, kind.get(a[1], 0) if len(a) > 1 else 0, v])
    r[0], r[1], r[3] = max(r[0], l), max(r[1], m), max(r[3], v)
for k, d in G.items():
    o[k] = [[p, r[0], r[1], r[2], round(r[3], 2)] for p, r in sorted(d.items())]
o['vox'] = [[at(b, s), round(len(tts(t, sp, st)) / SR / S16, 2), t, k] for b, s, t, sp, st, g, k in sorted(P.VOX)]
o['chin'] = [at(b, s) for b, s in ((57, 4), (65, 4), (81, 8), (117, 4), (141, 8), (165, 4), (181, 4), (200, 0))]
o['sec'] = [b for _, b in SEC]
y, _ = sf.read(HERE + '/master.wav')
m = np.abs(y).max(1)
w = 480
o['wave'] = [int(round(99 * float(m[int(i * len(m) / w):int((i + 1) * len(m) / w)].mean() / .5))) for i in range(w)]
json.dump(o, open(__file__.rsplit('/build/', 1)[0] + '/src/data.json', 'w'), separators=(',', ':'), ensure_ascii=False)
print({k: len(v) for k, v in o.items()})
