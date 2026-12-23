import json, subprocess, glob, os
from pathlib import Path
B = Path(__file__).resolve().parent
S = B.parent / "site"
txt = set(map(chr, range(0x20, 0x7f))) | set(map(chr, range(0x3041, 0x3097))) | set(map(chr, range(0x30a1, 0x30fd))) | set("「」（）、。…・ー〜　×")
txt |= {c for c in (S / "data.json").read_text() if ord(c) > 0x7f}
for f in glob.glob(str(S / "js/*.js")) + [str(S / "index.html")]:
    txt |= {c for c in open(f).read() if ord(c) > 0x7f}
for c in list(json.loads((S / "data.json").read_text())["lines"]):
    txt |= {g[0] for g in c["g"]}
text = "".join(sorted(txt))
for f in ["zant", "zkk", "dot"]:
    subprocess.run([os.environ.get("PYFT", "pyftsubset"), str(B / f"fonts-src/{f}.woff2"), f"--text={text}", "--flavor=woff2", "--layout-features=palt,vert,kern", f"--output-file={S}/fonts/{f}.woff2"], check=True)
    print(f, os.path.getsize(S / f"fonts/{f}.woff2"))
print(len(txt))
