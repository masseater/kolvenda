import sys, json, os
sys.path.insert(0, sys.argv[1])
from score import *
r = lambda v: round(float(v), 4)
dr = drum_events()
one = lambda *k: sorted({r(t) for i, t, g, p, b, s in dr if i in k})
kana = {'かいそくとっきゅう': 'か い そ く と っ きゅ う'.split(), 'とまりません': list('とまりません'), 'しゃこゆき': 'しゃ こ ゆ き'.split()}
SM = 'ゃゅょっャュョ'
def moras(s):
    o = []
    for c in s:
        if c in 'ゃゅょャュョ' and o: o[-1] += c
        else: o.append(c)
    return o
lines = []
for b, txt, mel, g in lead_events():
    m = moras(txt)
    lines.append([r(T(b)), r(T(b + 1)), txt, [r(T(b, s)) for s, d, n in mel]])
warp = [[r(T(b, s)), r(D(b, s, d)), int(m), sh] for b, s, m, d, sh, v, w in bass_events() if w in 'wo']
chop = [[r(T(b, s)), r(D(b, s, d)), kana[t][i]] for b, s, t, i, m, d, v, fx in chop_events()]
bell = [[r(T(b, s)), int(m)] for b, s, m, d, g, k in bell_events() if k == 'mel']
stab = [r(T(b, s)) for b, s, c, d, v in stab_events()]
saw = [r(T(b, s)) for b, s, c, d, v in saw_events()]
out = dict(bp=BP, sec=SEC, bars=BARS, len=r(LEN), kick=one('kick'), gk=one('gk'), snare=one('snare'), gsn=one('gsn'), oh=one('oh'), ch=one('ch'), jnt=one('jnt0', 'jnt1'), roll=one('roll'), crash=one('crash'), rim=one('rimc'), warp=warp, chop=chop, bell=bell, stab=stab, saw=saw, line=lines, ann=[[a[0], r(a[1])] for a in ANN])
json.dump(out, open(sys.argv[2], 'w'), ensure_ascii=False, separators=(',', ':'))
print({k: len(v) for k, v in out.items() if isinstance(v, list)}, os.path.getsize(sys.argv[2]))
print(out['line'][:2], [r(T(b)) for b, in zip((8,16,24,32,48,64,80,84,100,116,124))], r(T(29)), out['chop'][:4])
