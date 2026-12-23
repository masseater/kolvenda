import base64
import json
import os
import sys

sys.path.insert(0, os.path.expanduser('~/bc/src'))
import numpy as np
import soundfile as sf
from scipy import signal as sg

import amen
import drums
import mix
import parts
import song
from core import SR, STEP
from voice import GRID, SYL

ST = os.path.expanduser('~/bc/st/')
RATE = 50
r3 = lambda v: round(float(v), 3)


def take(E, seed):
    rng = np.random.default_rng(seed)
    last, out = None, []
    for h in amen.hits(E):
        if last is None or last[0] != h['src']:
            i = amen.pick(h, rng)
            last = h['src'], i
            rng.normal(0, .8)
            rng.uniform(-.14, .14)
        flag = (1 if h['crush'] else 0) | (2 if h['throw'] else 0) | (4 if h['c'] == '<' else 0)
        out.append([r3(h['t']), r3(h['dur']), h['c'].replace('<', 'S'), last[1], r3(h['semi'] - h_base(h)), h['k'], h['rep'], flag])
    return out


def h_base(h):
    for s, (a, b) in song.SEC.items():
        if a <= h['bar'] < b:
            return drums.BASE.get(s, 3.0)
    return 0


hits = sorted(take(drums.intro(), 3) + take(drums.flat(), 7))
words = []


def say(p, bar, cut=None, tone=0):
    for (n, *_), (s, d) in zip(SYL[p], GRID):
        if cut is None or s < cut:
            words.append([bar * 16 + s, r3(min(d, (cut or 99) - s)), n, tone])


say(1, 4), say(2, 8), say(3, 12), say(4, 16, 40)
for k in range(3):
    say(3, 100 + 4 * k, 31)
say(4, 112)
for p, b in ((1, 136), (2, 140), (3, 144), (4, 148)):
    say(p, b, None, 1)
say(4, 154, 34)
s, d = 116 * 16 + 8.0, 4.0
while s < 120 * 16 - .2:
    words.append([r3(s), r3(d), 'to', 2])
    s += d
    d = max(d * .87, .115)
for s, d in [(24 + j * 2, 2) for j in range(4)] + [(32 + j, 1) for j in range(8)] + [(40 + j * .5, .5) for j in range(8)] + [(44 + j * .25, .25) for j in range(9)]:
    words.append([17 * 16 + s, d, 'you', 2])
chops = [[s, d, ''.join(c for c in n if not c.isdigit()), m] for s, n, m, d in parts.chop_score()]
mel = dict(
    theme=[list(x) for b, t in ((36, 0), (120, 3), (136, 3)) for x in song.place(song.THEME, b, t, song.HOLE if b == 36 else ())],
    half=[list(x) for x in song.place(song.B_MEL, 52) + song.place(song.B_MEL, 60)],
    lead=[list(x) for n, b in ((song.B_MEL, 68), (song.B_MEL2, 76), (song.B_MEL3, 92)) for x in song.place(n, b)],
    rise=[list(x) for x in song.RISE])
edit = []
for dst, sb, ss, ln, rep, p0, p1 in mix.EDIT:
    if isinstance(ln, str):
        ln = mix.note_len(ln)
        rep = int(rep / ln)
    edit.append([dst, sb * 16 + ss, round(ln, 5), rep, p0, p1])
gab = [b * 16 + q for b in range(120, 136) for q in ((0, 6, 10, 13) if b % 4 == 3 else (0, 6, 10))] + [b * 16 + q * 4 for b in range(136, 144) for q in range(4)]


def env(x):
    x = np.abs(x).max(1) if x.ndim == 2 else np.abs(x)
    h = SR // RATE
    x = x[:len(x) // h * h].reshape(-1, h)
    e = np.sqrt((x ** 2).mean(1))
    e = np.clip(e / np.percentile(e[e > 1e-5], 99), 0, 1)
    return base64.b64encode((e * 255).astype(np.uint8).tobytes()).decode()


m, _ = sf.read(os.path.expanduser('~/bc/dist/rsvp-0.wav'))
bands = dict(all=m, low=sg.sosfilt(sg.butter(4, 120, 'low', fs=SR, output='sos'), m, 0), high=sg.sosfilt(sg.butter(4, 5000, 'high', fs=SR, output='sos'), m, 0))
E = {k: env(v) for k, v in bands.items()}
for k in ('reese', 'violins', 'singer', 'voice', 'piano'):
    E[k] = env(np.load(ST + f'm_{k}.npy'))
out = dict(step=STEP, bars=song.TOTAL, hits=hits, words=sorted(words), chops=chops, mel=mel, edit=edit, gab=gab, rate=RATE, env=E)
p = os.path.expanduser('~/mv/site/data.json')
json.dump(out, open(p, 'w'), separators=(',', ':'))
print(len(hits), len(words), len(chops), os.path.getsize(p))
import collections
print(sorted(collections.Counter((h[2], h[3]) for h in hits).items()))
