import subprocess, sys
from pathlib import Path
B = Path(__file__).resolve().parent
S = B.parent / "site"
txt = set(map(chr, range(0x20, 0x7f))) | set(map(chr, range(0x3041, 0x30ff))) | set("ÜüÖ¥、。！？「」…・〜→←×％−")
for f in list((S / "js").glob("*.js")) + [S / "index.html"]:
    if f.name != "three.js" and f.exists():
        txt |= {c for c in f.read_text() if ord(c) > 0x2000}
R = Path(sys.argv[1])
for name, pat in dict(dela="DelaGothicOne", potta="PottaOne", dot16="DotGothic16", reggae="ReggaeOne", mur="Murecho_900", rampart="RampartOne", ean="LibreBarcodeEAN13Text").items():
    src = next(R.glob(f"**/{pat}*.ttf"))
    o = S / "fonts" / f"{name}.woff2"
    subprocess.run([sys.argv[2], src, "--text=" + "".join(sorted(txt)), "--flavor=woff2", "--layout-features=vert,kern", f"--output-file={o}"], check=True)
    print(name, o.stat().st_size)
