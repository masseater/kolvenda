import sys; sys.path.insert(0, '/root/jc/src'); sys.argv = ['x']
import json, base64, numpy as np
import score as SC, vox as VX, piano as PN
from score import S, SR, at
STEP = S / SR
r3 = lambda x: round(float(x), 3)
K = {s: i for i, s in enumerate(SC.KICK5)}
T3 = [0, 4, 8, round(32 / 3, 3), round(40 / 3, 3)]
kick = []
for s, v, g in SC.kick():
    b, q = int(s // 16), round(s % 16, 3)
    w = K.get(q, -1) if not 36 <= b < 40 else (T3.index(min(T3, key=lambda t: abs(t - q))))
    if w < 0:
        w = int(q) % 5
    kick.append([r3(s), r3(v), w, int(g == 'full')])
hold = []
for i, t in enumerate(SC.P1 + SC.P2):
    ns = [n for n in SC._n if t - .001 <= n[0] < t + .045]
    hold.append([r3(at(4) + i * 4 / 3), max(n[2] for n in ns), i % 2])
sw = [[r3(at(32) + i * 4 / 3), i % 2] for i in range(84)]
chop = {}
for s, src, u, g, v, lk in SC.chops():
    if (40 <= s / 16 < 52 or 56 <= s / 16 < 88) and src == 'P1':
        u = PN.SUB.get(u, u)
    a = PN.UN[src][0][u]
    ns = [n for n in SC._n if a - .001 <= n[0] < a + .045]
    chop[r3(s)] = [r3(s), r3(v), max(n[2] for n in ns) + lk]
run = []
a, b, c = 149.99, 152.96, 157.96
for n in SC._n:
    if a <= n[0] < c:
        t = 32 * (n[0] - a) / (b - a) if n[0] < b else 32 + (n[0] - b) / STEP
        if t < 52:
            run.append([r3(at(52) + t), n[2]])
words, lyric = [], []
CAP = {k: [w[0] for w in VX.AL[f][i:j + 1]] for k, (f, i, j) in VX.PHRASE.items()}
for e in SC.vox():
    n = e['w']
    if n in VX.WORD and e['fx'] != 'phone':
        words.append([r3(e['t']), r3(e['d']), n, int(e['fx'] == 'chop')])
    else:
        f, i, j = VX.PHRASE.get(n) or (*VX.WORD[n], VX.WORD[n][1])
        t0 = VX.AL[f][i][1] - .03
        for w in VX.AL[f][i:j + 1]:
            s = e['t'] + (w[1] - t0) / STEP
            if s < e['t'] + e['d']:
                lyric.append([r3(s), r3((w[2] - w[1]) / STEP), w[0].split('(')[0], n, int(e['t'])])
sing = [[r3(at(b, q)), r3((ns[i + 1][0] if i + 1 < len(ns) else s + d) - q), p + k, w, b] for b, ws, k in SC.sing() for w, s, ns, d in ws for i, (q, p) in enumerate(ns)]
RATE = 40
def env(names, ref=99):
    x = sum(np.asarray(np.load(f'/root/jc/post/{n}.npy', mmap_mode='r'), np.float32).mean(1) for n in names)
    h = SR / RATE
    e = np.array([np.sqrt((x[int(i * h):int((i + 1) * h)] ** 2).mean() + 1e-12) for i in range(int(len(x) / h))])
    return base64.b64encode((np.clip(e / np.percentile(e[e > e.max() * .02], ref), 0, 1) ** .7 * 255).astype(np.uint8).tobytes()).decode()
m = np.load('/root/jc/master.npy').mean(1)
wv = np.array([np.sqrt((q ** 2).mean()) for q in np.array_split(m, 600)])
D = dict(step=STEP, bars=96, dur=len(m) / SR, sec=SC.SEC, kick=kick, clap=[[r3(s), r3(v)] for s, v, g in SC.clap()], oh=[[r3(s), r3(v)] for s, v, g in SC.hats() if g == 'oh'], squeak=[[r3(s), r3(v), k] for s, v, k in SC.squeak()],
         hey=[[r3(s), r3(v)] for s, v in SC.hey()], hold=hold, sw=sw, chop=[chop[k] for k in sorted(chop)], run=run, words=sorted(words), lyric=sorted(lyric), sing=sing, stab=sorted({r3(s) for s, d, m_, v in SC.stab()}), dial=[[r3(s), d] for s, d in SC.DIGITS],
         rate=RATE, env=dict(phone=env(['voxphone']), vox=env(['vox', 'voxchop']), sing=env(['sing']), pad=env(['pad', 'ep']), all=env(list(__import__('mix').LV))), wave=[r3(v) for v in wv / wv.max()])
json.dump(D, open('/home/claude/mv/site/data.json', 'w'), separators=(',', ':'), ensure_ascii=False)
print({k: len(v) if hasattr(v, '__len__') else v for k, v in D.items()})
print(D['lyric'][:14]); print(D['hold'][:14]); print(D['sing'][:9]); print(D['run'][:5], len(D['run']), D['run'][-1])
