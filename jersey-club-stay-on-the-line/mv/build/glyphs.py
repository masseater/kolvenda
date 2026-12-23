import json
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
f = TTFont('/home/claude/mv/npm/node_modules/@fontsource/overpass/files/overpass-latin-900-normal.woff')
gs, cm, k = f.getGlyphSet(), f.getBestCmap(), 1 / f['head'].unitsPerEm
out = {}
for ch in "abcdefghijklmnopqrstuvwxyz0123456789'-SL":
    pen = DecomposingRecordingPen(gs); gs[cm[ord(ch)]].draw(pen)
    c = [[op[0].upper(), *[round(v * k, 4) for p in a for v in p]] for op, a in pen.value]
    out[ch] = [round(gs[cm[ord(ch)]].width * k, 4), c]
json.dump(out, open('/home/claude/mv/site/glyphs.json', 'w'), separators=(',', ':'))
print({o[0] for g in out.values() for o in g[1]}, max(len(o) for g in out.values() for o in g[1]), f['OS/2'].sxHeight * k, f['OS/2'].sCapHeight * k)
