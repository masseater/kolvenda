import json, subprocess, glob, os
from pathlib import Path
B = Path(__file__).resolve().parent
S = B.parent / "site"
txt = set(map(chr, range(0x20, 0x7f))) | set(map(chr, range(0x3041, 0x3097))) | set(map(chr, range(0x30a1, 0x30fb))) | set("ー・、。！？…→←↑↓×〇●○円回気")
d = json.load(open(S / "data.json"))
for l in d["lines"]:
    txt |= set("".join(g[0] for g in l["g"]))
for f in glob.glob(str(S / "js/*.js")) + [str(S / "index.html")]:
    if os.path.exists(f):
        txt |= {c for c in open(f).read() if ord(c) > 0x2e80}
open("/tmp/t100.txt", "w").write("".join(sorted(txt)))
for out, src in dict(pop="mochiy-pop-one", dot="dotgothic16").items():
    f = glob.glob(str(B / f"node_modules/@expo-google-fonts/{src}/400Regular/*.ttf"))[0]
    subprocess.run(["pyftsubset", f, "--text-file=/tmp/t100.txt", "--flavor=woff2", f"--output-file={S}/fonts/{out}.woff2"], check=True)
    print(out, os.path.getsize(S / f"fonts/{out}.woff2"))
