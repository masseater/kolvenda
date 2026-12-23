import json, sys
sys.path.insert(0, sys.argv[1])
import comp
out = {"sec": {n: [a, b] for n, a, b in comp.SECTIONS}, "n": {}, "d": {}}
for k in ("bell", "bass", "lead", "solo", "piano", "choir", "stab", "bellmel", "counter", "harm"):
    ev = comp.P[k]
    if k == "choir":
        seen = {}
        for s, d, n, v in ev:
            seen[s] = [s, round(d, 2), 0, round(max(v, seen.get(s, [0, 0, 0, 0])[3]), 2)]
        ev = sorted(seen.values())
    if k == "piano":
        ev = [e for e in ev if e[2] >= 69 and e[3] > 0.6]
    if k == "stab":
        ev = sorted({(s, d, 0, v) for s, d, n, v in ev})
    out["n"][k] = [[round(s, 2), round(d, 2), n, round(v, 2)] for s, d, n, v in ev]
for k in ("kick", "snare", "tomh", "tomm", "toml", "tomf", "crash", "clank", "hato"):
    out["d"][k] = [[s, round(v, 2)] for s, v in comp.D[k]]
json.dump(out, open("site/data.json", "w"), separators=(",", ":"))
import json as _j, sys as _s, pathlib as _p
_f = _p.Path("site/data.json")
_d = _j.loads(_f.read_text())
_w = _j.load(open(_s.argv[1] + "/wave.json"))["rms"]
_m = max(_w)
_d["wave"] = [round(99 * x / _m) for x in _w]
_f.write_text(_j.dumps(_d, separators=(",", ":")))
