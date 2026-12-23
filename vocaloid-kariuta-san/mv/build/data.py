import sys, json, re, base64, numpy as np, soundfile as sf
sys.path.insert(0, "/home/claude/song")
from score import *
from arr import E, D
from lyrics import LY
hira = lambda s: "".join(chr(ord(c) - 0x60) if "ァ" <= c <= "ヶ" else c for c in s)
V = {}
for v, r in dict(a="あかさたなはまやらわがざだばぱゃぁ", i="いきしちにひみりぎじぢびぴぃ", u="うくすつぬふむゆるぐずづぶぷゅぅ", e="えけせてねへめれげぜでべぺぇ", o="おこそとのほもよろをごぞどぼぽょぉ", n="ん", x="っ").items():
    for c in r:
        V[c] = v
sp = lambda s: re.findall(r"[ぁ-んー][ゃゅょぁぃぇぉ]?", s)
by = {}
for s, l in lead():
    by.setdefault(s, []).append(l)
LINES = []
for s, ls in by.items():
    for k, l in enumerate(ls):
        t = LY[s][k] or LY["chorus1"][k]
        i = 0
        gl = []
        ph = 0
        for tok in t.split():
            if tok == "|":
                ph += 1
                continue
            d, _, y = tok.partition(":")
            y = y or hira(d)
            m = sp(y)
            a = i
            for q in m:
                assert l[i]["kana"] == q, (s, k, tok, q, l[i]["kana"], t)
                i += 1
            n0, n1 = l[a], l[i - 1]
            if len(d) > 1 and d not in ("ファ", "ちゃ", "ちょ", "じょ", "じゃ"):
                for j, c in enumerate(d):
                    b = a + j * len(m) // len(d)
                    e = a + max((j + 1) * len(m) // len(d), j * len(m) // len(d) + 1) - 1
                    gl.append([c, l[b]["pos"], l[e]["pos"] + l[e]["len"] - l[b]["pos"], ph])
            else:
                gl.append([d, n0["pos"], n1["pos"] + n1["len"] - n0["pos"], ph])
        assert i == len(l), (s, k, i, len(l))
        LINES.append(dict(s=s, k=k, g=gl, n=[[n["pos"], n["len"], n["p"][-1], V[n["kana"][-1]], n["kana"]] for n in l]))
dr = {}
for d in D:
    dr.setdefault(d["i"], []).append([d["pos"], round(d["v"], 2)])
S0, T0 = START, None
rf = [[n["pos"], n["len"], n["p"][-1], n["kana"]] for x in riff() for n in (x[1] if isinstance(x, tuple) else x)]
def env(p, rate, lo=None, hi=None):
    x, _ = sf.read(p, always_2d=True)
    x = x.mean(1)
    if lo:
        import scipy.signal as sg
        x = sg.sosfilt(sg.butter(2, [lo, hi], "band", fs=SR, output="sos"), x)
    n = SR // rate
    x = np.abs(x[: len(x) // n * n]).reshape(-1, n)
    return x
b64 = lambda a: base64.b64encode(np.clip(a * 255, 0, 255).astype(np.uint8).tobytes()).decode()
M = "/home/claude/final/mix.wav"
out = dict(step=STEP, bars=BARS, sec={k: [START[k], LEN[k]] for k in START}, lines=LINES, drums={k: sorted(v) for k, v in dr.items() if k in ("kick", "snare", "crash", "click", "click_hi", "tom_hi", "tom_mid", "tom_low", "impact")}, riff=sorted(rf))
out["melody"] = [[round(e["pos"]), e["len"], round(e["p"])] for e in E["piano_b"]]
def nz(a):
    return a / a.max()
out["env"] = dict(rate=60, low=b64(nz(np.sqrt((env(M, 60, 30, 140) ** 2).mean(1)))), mid=b64(nz(np.sqrt((env(M, 60, 400, 2500) ** 2).mean(1)))), high=b64(nz(np.sqrt((env(M, 60, 5000, 14000) ** 2).mean(1)))))
v = sum(env(f"/home/claude/stems/{n}.wav", 120).max(1) for n in ("v_lead", "v_demo", "v_breath"))
v = v[: int(BARS * 16 * STEP * 120) + 1]
out["wave"] = dict(rate=120, v=b64(np.clip(v / np.percentile(v, 99.8), 0, 1) ** 0.7))
tk = []
for f, who in (("v_dir", "d"), ("v_talk", "k")):
    x = env(f"/home/claude/stems/{f}.wav", 100).max(1) > 0.01
    i = 0
    while i < len(x):
        if x[i]:
            j = i
            g = 0
            while j < len(x) and g < 45:
                g = 0 if x[j] else g + 1
                j += 1
            tk.append([who, i / 100, (j - g) / 100])
            i = j
        i += 1
print(sorted(tk, key=lambda q: q[1]))
json.dump(out, open("/home/claude/mv/site/data.json", "w"), ensure_ascii=False, separators=(",", ":"))
print({k: len(v) for k, v in out["drums"].items()}, len(out["riff"]), out["riff"][:14], len(LINES))
