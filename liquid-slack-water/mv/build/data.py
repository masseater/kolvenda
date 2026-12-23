import json, base64, numpy as np, soundfile as sf
O = "/home/claude/liquid/out/"
p = json.load(open(O + "plan.json"))
B = 240 / 174
hit = {}
for h in p["hits"]:
    if h["lane"] in "KSCOB": hit.setdefault(h["lane"], []).append([round(h["t"], 3), round(h["vel"], 2)])
def env(name, rate=50, pk=99.5):
    x, sr = sf.read(O + f"stems/{name}.wav", always_2d=True)
    x = np.sqrt((x ** 2).mean(1)); n = sr // rate
    e = np.sqrt((x[: len(x) // n * n].reshape(-1, n) ** 2).mean(1))
    e = np.clip(e / np.percentile(e, pk), 0, 1)
    return base64.b64encode((e * 255).astype(np.uint8).tobytes()).decode()
m, sr = sf.read("/mnt/project-files/liquid-slack-water/slack-water.wav", always_2d=True)
def full(rate=20):
    n = sr // rate; x = np.abs(m).max(1); e = x[: len(x) // n * n].reshape(-1, n).max(1)
    return base64.b64encode((np.clip(e, 0, 1) * 255).astype(np.uint8).tobytes()).decode()
rh = [[round(n["t"], 3), n["midi"], round(n["vel"], 2)] for n in p["notes"] if n["voice"] == "rhodes" and (n["t"] < 32 * B or 100 * B < n["t"] < 128 * B or n["t"] > 192 * B)]
out = dict(bar=B, bars=p["bars"], dur=len(m) / sr, hits=hit, rate=50,
           env={k: env(k) for k in ["sub", "vocal", "hats", "rhodes", "strings", "break"]},
           wave=full(), solo=[[round(n["t"], 3), n["midi"]] for n in p["notes"] if n["voice"] == "solo"], rhodes=rh,
           chords=[[c["bar"], c["bass"]] for c in p["chords"]])
json.dump(out, open("/home/claude/smv/site/data.json", "w"), separators=(",", ":"))
import os; print(os.path.getsize("/home/claude/smv/site/data.json"), out["dur"], len(rh), len(out["solo"]), {k: len(v) for k, v in hit.items()})
