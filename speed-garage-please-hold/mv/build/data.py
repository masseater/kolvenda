import base64, json, os, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
SG = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '..', '..')
sys.path.insert(0, os.path.join(SG, 'src'))
import score as SC
from score import T, D, B
SR = 44100
R = 60
LEN = SC.LEN


def st(t):
    return round(t / B, 3)


def env(n):
    x = np.load(os.path.join(SG, 'post', n + '.npy'), mmap_mode='r')
    m = int(LEN * R)
    h = SR / R
    e = np.array([np.sqrt(np.mean(np.asarray(x[int(i * h):int((i + 1) * h)], float) ** 2)) for i in range(m)])
    return e


def pack(e, p=99.7):
    q = np.percentile(e, p) + 1e-9
    return base64.b64encode(np.clip(e / q * 255, 0, 255).astype(np.uint8).tobytes()).decode()


def bright(n):
    x = np.asarray(np.load(os.path.join(SG, 'post', n + '.npy'), mmap_mode='r'), float).mean(1)
    m = int(LEN * R)
    h = SR / R
    w = np.hanning(2048)
    f = np.fft.rfftfreq(2048, 1 / SR)
    o = np.zeros(m)
    for i in range(m):
        a = int(i * h) - 700
        s = x[max(a, 0):max(a, 0) + 2048]
        if len(s) < 2048 or np.abs(s).max() < 1e-4:
            continue
        p = np.abs(np.fft.rfft(s * w)) ** 2
        k = (f > 60) & (f < 6000)
        o[i] = np.log2((p[k] * f[k]).sum() / p[k].sum() / 60)
    return o


sub, warp, org = SC.bass_events()
drums = {}
for inst, t, g, p, bar, step in SC.drum_events():
    drums.setdefault({'gk': 'gk', 'wb0': 'wb', 'wb1': 'wb', 'wb2': 'wb', 'bgh': 'bg', 'bgl': 'bg'}.get(inst, inst), []).append([st(t), round(min(1, 10 ** (g / 20)), 2)])
LEN_CLIP = json.load(open(os.path.join(HERE, 'say.json')))
say = []
for bar, s, clip, mode, pitch, stretch, vel, throw, pan in SC.say_events():
    say.append([st(T(bar, s)), LEN_CLIP.get(f'{clip}|{mode}|{pitch}|{stretch}', 4), clip, mode])
out = dict(
    step=B, bars=SC.BARS, len=LEN, sec=[[n, b] for n, b in SC.SEC],
    drums={k: sorted(v) for k, v in drums.items() if k in ('kick', 'snare', 'oh', 'gsn', 'crash', 'rclap', 'wb', 'bg')},
    warp=[[st(T(b, s)), round(d, 2), n, sh] for b, s, n, d, sh, v in warp],
    org=[[st(T(b, s)), round(d, 2), n] for b, s, n, d, sh, v in org],
    stab=[[st(T(b, s)), round(d, 2), n] for b, s, n, d, v, tn in SC.stab_events()],
    arp=[[st(T(b, s)), round(d, 2), n] for b, s, n, d, v in SC.arp_events()],
    sing=[[st(T(b, s)), round(D(b, s, d) / B, 2), n] for b, s, n, d, m, v in SC.sing_events()],
    tone=[[k, st(a), round(d / B, 2), n] for k, a, d, n, v in SC.tone_events()],
    siren=[[st(T(b, s)), d, k] for b, s, k, d, v in SC.siren_events()],
    say=say,
    rate=R, env={n: pack(env(n)) for n in ('warp', 'sub', 'say', 'siren', 'stab')},
    wob=pack(bright('warp'), 100), loud=pack(sum(env(n) ** 2 for n in ('kick', 'snare', 'sub', 'warp', 'stab', 'hats', 'say', 'pad', 'organ', 'sing', 'tones', 'amen', 'fx', 'siren')) ** .5))
json.dump(out, open(os.path.join(HERE, '..', 'site', 'data.json'), 'w'), separators=(',', ':'))
print({k: (len(v) if hasattr(v, '__len__') else v) for k, v in out.items()}, os.path.getsize(os.path.join(HERE, '..', 'site', 'data.json')))
