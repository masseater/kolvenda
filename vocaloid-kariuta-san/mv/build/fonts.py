import json, subprocess, glob, os
from pathlib import Path
B = Path(__file__).resolve().parent
S = B.parent / "site"
txt = set("0123456789:.,/%+-_×()（）「」、。？！…・〜→←↑↓○●□■ー ")
d = json.load(open(S / "data.json"))
for l in d["lines"]:
    txt |= set("".join(g[0] for g in l["g"]))
for f in glob.glob(str(S / "js/*.js")) + [str(S / "index.html")]:
    if os.path.exists(f):
        txt |= {c for c in open(f).read() if ord(c) > 0x2e80 or 0x3000 <= ord(c)}
txt |= set(map(chr, range(0x20, 0x7f))) | set(map(chr, range(0x3041, 0x3097))) | set(map(chr, range(0x30a1, 0x30fb)))
open("/tmp/t.txt", "w").write("".join(sorted(txt)))
R = str(B / "fonts-src") + "/"
for out, pat in dict(kaku="*ZenKakuGothicNew_900*", kakub="*ZenKakuGothicNew_700*", magic="*YuseiMagic*", lub="*WDXL*").items():
    src = glob.glob(R + "**/" + pat + ".ttf", recursive=True)[0]
    subprocess.run(["pyftsubset", src, "--text-file=/tmp/t.txt", "--flavor=woff2", "--layout-features=palt,vert,kern", f"--output-file={S}/fonts/{out}.woff2"], check=True)
    print(out, os.path.getsize(S / f"fonts/{out}.woff2"))
print(len(txt))
