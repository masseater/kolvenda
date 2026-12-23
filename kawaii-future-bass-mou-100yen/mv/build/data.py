import sys, json, base64
sys.path.insert(0, '/home/claude/kfb/src')
import numpy as np, soundfile as sf
import score as SC, arr as A
from score import T, S16, SEC, LENB, BARS
SITE = '/home/claude/mv100/site/'
SHOW = {
 'もういっかい、もう': 'も う い っか い も う', 'いっかいだけねえ': 'い っか い だ け ね え', 'とどきそうなのにねええ': 'と ど き そ う な の に ね え _',
 'あとちょっとちょっとで': 'あ と ちょ っと ちょ っと で', 'とれるきがする': 'と れ る 気 が す る', 'もうひゃくえんだけ': 'も う 100 _ 円 _ だ け',
 'やっととれたきみ': 'や っと と れ た き み', 'をつれてかえろ': 'を つ れ て か え ろ', 'がらすのむこうじゃないよ': 'ガ ラ ス の む こ う じゃ な い よ',
 'もうひゃくえんわ': 'も う 100 _ 円 _ は', 'いらないからね': 'い ら な い か ら ね', 'あしたもあそぼね': 'あ し た も あ そ ぼ ね',
 'ぎゅっとしていいかなねええ': 'ぎゅ っと し て い い か な ね え _', 'もうひゃくえんじゃ': 'も う 100 _ 円 _ じゃ', 'たりないくらい': 'た り な い く ら い', 'きみがすきだよお': 'き み が す き だ よ _',
 'がらすごしにめがあった': 'ガ ラ ス ご し に め が あ った', 'ぴんくのみみのきみ': 'ピ ン ク の み み の き み', 'ぽけっとにわひゃくえん': 'ポ ケ ット に は 100 _ 円 _', 'まだかえれない': 'ま だ か え れ な い',
 'ああむわちょっとよわくて': 'ア ー ム は ちょ っと よ わ く て', 'すぐにはなしちゃう': 'す ぐ に は な し ちゃ う', 'ぼくとおんなじだね': 'ぼ く と お ん な じ だ ね', 'でもつぎわ': 'で も つ ぎ は',
 'ひとつずれてまたおちて': 'ひ と つ ず れ て ま た お ち て', 'さいふわもうかるい': 'さ い ふ は も う か る い', 'だけどきみがわらうから': 'だ け ど き み が わ ら う か ら', 'あといっかいだけ': 'あ と い っか い だ け',
 'とれなくてもいいよ': 'と れ な く て も い い よ', 'だれかのおうちで': 'だ れ か の お う ち で', 'きみがわらってるなら': 'き み が わ ら って る な ら', 'それでいいよ': 'そ れ で い い よ',
}
r2 = lambda v: round(float(v), 3)
lines = []
for q in SC.VOCAL:
    w = SHOW[q['text']].split()
    n = q['notes']
    assert len(w) == len(n), (q['text'], len(w), len(n))
    p0 = q['t0'] / S16
    g = []
    for i, x in enumerate(w):
        if x != '_':
            g.append([x, r2(p0 + n[i][0] / S16)])
    lines.append(dict(b=q['bar'], g=g, n=[[r2(p0 + p / S16), r2(d / S16), m] for p, d, m in n]))
lines.sort(key=lambda l: l['b'])
dr = {}
for k, t, v, b, s in A.DR:
    dr.setdefault(k, []).append([r2(t / S16), r2(v)])
for k in dr:
    dr[k].sort()
sp = [[q['text'], r2(q['t0'] / S16), r2((q['notes'][-1][0] + q['notes'][-1][1]) / S16), [[r2((q['t0'] + p) / S16), r2(d / S16), m] for p, d, m in q['notes']]] for q in SC.SPEAK]
ch = [[q['text'], r2(q['t0'] / S16), [[r2((q['t0'] + p) / S16), r2(d / S16), m] for p, d, m in q['notes']]] for q in SC.CHOP]
st = [[r2(e['t'] / S16), r2(e['d'] / S16), e['style'], max(e['n'])] for e in A.CE if e['style'] != 'b']
fx = [[f['name'], r2(f['t'] / S16)] for f in A.FX]
ld = [[r2(q[0] / S16), r2(q[1] / S16), q[2]] for q in SC.LEAD + SC.LEAD_D2B]
y = np.load('/home/claude/kfb/master.npy').astype(float)
R = 60
h = SC.SR // R
m = len(y) // h
def env(x):
    e = np.sqrt((x[:m * h] ** 2).mean(1).reshape(m, h).mean(1))
    e = e / np.percentile(e, 99)
    return base64.b64encode((np.clip(e, 0, 1) * 255).astype(np.uint8).tobytes()).decode()
v = np.load('/home/claude/kfb/post/vocal.npy').astype(float) + np.load('/home/claude/kfb/post/call.npy').astype(float)
d = dict(step=S16, bars=BARS, total=SC.TOTAL, sec={k: [SEC[k], LENB[k]] for k in SEC}, lines=lines, drums=dr, calls=sp, chops=ch, stabs=st, fx=fx, lead=sorted(ld), rate=R, env=dict(mix=env(y), vox=env(v)))
json.dump(d, open(SITE + 'data.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(lines), {k: len(v) for k, v in dr.items()}, len(st), len(fx))
