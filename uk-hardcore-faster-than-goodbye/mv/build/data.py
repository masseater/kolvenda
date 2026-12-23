import json, re, subprocess, mido
H = "/home/claude/hc/"
page = open(H + "page/index.html").read()
src = page[page.index("const BAR"):] if "const BAR" in page else ""
s = page.index("const CHO") if "const CHO" in page else page.index("const LY")
open("/tmp/ly.mjs", "w").write(re.search(r"(const (?:run|CHO)[\s\S]*?const LY=\[[\s\S]*?\];)", page).group(1) + "\nconsole.log(JSON.stringify(LY))")
LY = json.loads(subprocess.check_output(["node", "/tmp/ly.mjs"]))
SPLIT = {w.replace("-", ""): w for w in "Street-lights Dy-ing On-ly Un-tied Yes-ter-day A-way Run-ning Fast-er Good-bye Morn-ing Cor-ner Cor-ners Stand-ing Plat-form Ech-o Ev-ery-where Foot-steps Fall-ing Sud-den-ly Heart-beats".lower().split()}
score = json.load(open(H + "score.json"))
lead = score["lead"]
def syllables(text):
    o = []
    for w in text.split():
        m = re.match(r"^(\W*)([\w']+)(\W*)$", w)
        core = m.group(2)
        cut = SPLIT.get(core.lower(), core).split("-")
        p = 0
        for i, c in enumerate(cut):
            o.append([core[p:p + len(c)] + (m.group(3) if i == len(cut) - 1 else ""), i == 0])
            p += len(c)
    return o
VOW = {"i": "i", "I": "i", "E": "e", "EI": "e", "{": "a", "AI": "a", "aU": "a", "A": "a", "V": "a", "@": "u", "r=": "u", "u": "o", "U": "o", "O": "o", "@U": "o"}
ev = iter(lead)
buf = []
sung = []
for st, ln, k, ph, v in lead:
    on, vo, co = ph.split("|")
    if on == "-":
        sung[-1][1] = st + ln - sung[-1][0]
        continue
    sung.append([st, ln, k, VOW[vo], 1 if on[:1] in "mbpfv" else 0, v])
i = 0
lines = []
for bar, en, ja in LY:
    syl = syllables(en)
    o = []
    for text, head in syl:
        st, ln, k, vo, lab, v = sung[i]
        o.append([st, ln, k, text, int(head)])
        i += 1
    if bar == 56:
        for r in range(1, 4):
            pass
    assert abs(o[0][0] / 16 - bar) < 0.6, (bar, en, o[0])
    lines.append(dict(bar=bar, en=en, ja=ja, s=o))
    if bar == 56:
        for r in range(3):
            q = []
            for text, head in syl:
                st, ln, k, vo, lab, v = sung[i]
                q.append([st, ln, k, text, int(head)])
                i += 1
            lines.append(dict(bar=q[0][0] // 16, en=en, ja=ja, s=q))
print(i, len(sung))
assert i == len(sung)
def midi(name):
    m = mido.MidiFile(H + f"out/midi/{name}.mid")
    o = []
    for tr in m.tracks:
        t = 0
        on = {}
        for x in tr:
            t += x.time
            p = t / m.ticks_per_beat * 4
            if x.type == "note_on" and x.velocity:
                on[x.note] = (p, x.velocity)
            elif x.type in ("note_off", "note_on") and x.note in on:
                a, v = on.pop(x.note)
                o.append([round(a, 2), round(p - a, 2), x.note, v])
    return sorted(o)
d = midi("drums")
drums = {n: [a for a, l, k, v in d if k in ks] for n, ks in dict(kick=[36], clap=[39], snare=[38], crash=[49], hat=[42, 46]).items()}
pick = lambda n: [[a, l, k] for a, l, k, v in midi(n)]
level = json.load(open(H + "out/player-data.json"))["level"]
json.dump(dict(bpm=172, lines=lines, mouth=[[a, l, vo, lab] for a, l, k, vo, lab, v in sung], chops=[[a, l, {"f|{|s": "FAST", "t|r=|": "ER", "r|V|n": "RUN", "r|V|": "RUN", "n|I|N": "NING", "|A|n": "ON", "m|AI|": "MY", "w|EI|": "WAY"}[ph]] for a, l, k, ph, *_ in score["chops"]], drums=drums, lead=pick("lead"), hoover=pick("hoover"), piano=pick("piano"), stabs=pick("stabs"), level=level), open("src/data.json", "w"), ensure_ascii=False, separators=(",", ":"))
for l in lines:
    print(l["bar"], [x[3] for x in l["s"]])
