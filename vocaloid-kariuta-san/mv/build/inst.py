import sys, numpy as np, soundfile as sf, subprocess
sys.path.insert(0, "/home/claude/song")
import mix, master
from mix import *
from master import *
VOX = ("v_lead", "v_dbl", "v_harm", "v_whisper", "v_gang")
real = mix.rd
def novox(n):
    x = real(n)
    if n != "v_demo":
        return x
    y = np.zeros_like(x)
    y[0] = 1
    return y
full, _ = sf.read(FIN + "/mix.wav", dtype="float64")
bus = {}
v = sum(sf.read(f"{OUT}/{n}.wav", dtype="float64")[0] for n in VOX)
old, _ = sf.read(OUT + "/demo.wav", dtype="float64")
mix.rd = novox
d, _ = mix.p_demo()
d = d[:N]
a, z = T((S["chorus1"] + 5) * 16), T((S["chorus1"] + 9) * 16)
mix.rd = real
o, _ = mix.p_demo()
o = o[:N]
g = np.sum(old[a:z] * o[a:z]) / np.sum(o[a:z] ** 2)
lost = (o - d) * g
print("demo gain", g, "check", np.abs(old[a:z] - o[a:z] * g).max(), "guide rms", np.sqrt((lost[a:z] ** 2).mean()), "rest", np.sqrt((old[a:z] ** 2).mean()))
rm = v + lost
al = sum(sf.read(f"{OUT}/{n}.wav", dtype="float64")[0] for n in TARGET)
sc = curve(SEC)[:, None]
e = np.zeros(len(full))
n = 2400
x, y = al * sc, full
def frames(q):
    k = len(q) // n * n
    return (q[:k] ** 2).sum(1).reshape(-1, n).mean(1)
m = min(len(x), len(y))
r = np.sqrt(frames(y[:m]) / (frames(x[:m]) + 1e-9))
r = np.interp(np.arange(m), np.arange(len(r)) * n + n / 2, r)
inst = full.copy()
inst[:m] -= (rm * sc)[:m] * r[:m, None]
for s in ("chorus1", "chorus2"):
    a, b = T((S[s] + 4) * 16), T((S[s] + 8) * 16)
    q = bp((rm * sc)[a:b], 300, 6000, 2)
    c = lambda w: (bp(w[a:b], 300, 6000, 2) * q).sum() / (q ** 2).sum()
    print(s, "vocal coef full %.3f inst %.3f" % (c(full), c(inst)))
    print(s, "full", loud(full[a:b]), "inst", loud(inst[a:b]), "peak", np.abs(inst[a:b]).max())
sil = np.zeros((SR // 2, 2))
seg = lambda s: inst[T((S[s] + 4) * 16) - SR // 4: T((S[s] + 8) * 16) + SR // 4]
A = np.concatenate([full, sil, np.clip(seg("chorus1"), -.95, .95), sil, np.clip(seg("chorus2"), -.95, .95), sil])
print("offsets", (len(full) + SR // 2) / SR, (len(full) + SR + len(seg("chorus1"))) / SR, "total", len(A) / SR, len(A))
sf.write("/home/claude/mv/build/mv.wav", A, SR, subtype="PCM_16")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "/home/claude/mv/build/mv.wav", "-c:a", "libmp3lame", "-b:a", "256k", "-map_metadata", "-1", "/home/claude/mv/site/audio/kariuta-san.mp3"], check=True)
