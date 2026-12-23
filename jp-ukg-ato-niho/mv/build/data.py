import sys, json, base64, numpy as np
from pathlib import Path
MV = Path(__file__).resolve().parent.parent
SONG = MV.parent
sys.path.insert(0, str(SONG / "source"))
import score as SC
from score import T, D, SEC, BARS, LEN
import soundfile as sf
import scipy.signal as sg

LY = {
    "A1": ["遮:しゃ 断:だん 機:き が 降:お り て / き み は:わ 向:む こう:こお 側:がわ", "言:い い か け た こ と が / 警:けえ 報:ほお に 消:き え た", "傘:かさ の 先:さき で 描:か い た / 丸:まる が 乾:かわ い て く", "矢:や 印:じるし が ひ と つ / ま た 増:ふ え て い く"],
    "A2": ["上:のぼ り が 過:す ぎ た ら / 下:くだ り が 来:き ま す", "知:し ら な い 顔:かお た ち / 窓:まど を:お 流:なが れ る", "返:かえ し そ び れ て る / 傘:かさ が 冷:つめ た い", "五:ご 文:も 字:じ の こ と ば を:お / ま だ 持っ:もっ て い る"],
    "B1": ["き み の 口:くち が 動:うご く", "「 ま た ね 」 に 見:み え て", "う な ず い た ぼ く を:お", "電:でん 車:しゃ が 消:け し た"],
    "B2": ["き み の 影:かげ が 揺:ゆ れ る", "車:しゃ 輪:りん の す き ま", "手:て を:お 振っ:ふっ た よ う:お に", "見:み え た け れ ど"],
    "C1": ["あ と 二:に 歩:ほ / あ と 二:に 歩:ほ で", "触:ふ れ ら れ た は ず の 夜:よる", "カ:か ン:ん カ:か ン:ん 鳴:な る / 胸:むね と 同:おな", "じ 速:はや さ で", "あ と 二:に 歩:ほ / あ と 二:に 歩:ほ が", "こ ん な に 遠:とお い な ん て", "赤:あか い ラ:ら ン:ん プ:ぷ の 裏:うら で", "き み が 滲:にじ ん で く"],
    "C2": ["あ と 二:に 歩:ほ / あ と 二:に 歩:ほ で", "名:な 前:まえ も 呼:よ べ た の に", "カ:か ン:ん カ:か ン:ん 鳴:な る / 胸:むね と 同:おな", "じ 速:はや さ で", "あ と 二:に 歩:ほ / あ と 二:に 歩:ほ を:お", "踏:ふ み 出:だ せ な い く せ に", "赤:あか い ラ:ら ン:ん プ:ぷ の 裏:うら で", "き み を:お 探:さが し て る"],
    "D": ["最:さい 後:ご の 一:いち 両:りょお が", "過:す ぎ て 静:しず か に な る", "あ れ は:わ 「 ま た ね 」 じ:じゃ ゃ な く", "「 まっ て 」 だっ た"],
    "C3": ["あ と 二:に 歩:ほ / あ と 二:に 歩:ほ で", "き み に 届:とど く か ら", "カ:か ン:ん カ:か ン:ん 止:や ん だ / 胸:むね だ け が ま だ", "鳴っ:なっ て い る", "あ と 二:に 歩:ほ / あ と 一:いっ 歩:ぽ", "傘:かさ を:お 返:かえ し に 行:い く", "レ:れ ー:え ル:る を:お ま た い だ ら", "五:ご 文:も 字:じ を:お 言:ゆ う よ"],
}
V = {}
for v, r in dict(a="あかさたなはまやらわがざだばぱゃ", i="いきしちにひみりぎじぢびぴ", u="うくすつぬふむゆるぐずづぶぷゅ", e="えけせてねへめれげぜでべぺぇ", o="おこそとのほもよろをごぞどぼぽょ", n="ん", x="っ").items():
    for c in r:
        V[c] = v
r4 = lambda x: round(float(x), 4)
lines, seen = [], {}
for b, k, ns in SC.lead():
    i = seen.get(k, 0)
    seen[k] = i + 1
    notes = [(T(b + int(s // 16), s % 16), D(0, s, d), m, w) for w, s, d, m in ns]
    j, g, row = 0, [], 0
    for tok in LY[k][i].split():
        if tok == "/":
            row += 1
            continue
        if tok in "「」":
            g.append([tok, notes[min(j, len(notes) - 1)][0] if tok == "「" else g[-1][1] + .05, .1, row])
            continue
        if tok == "ゃ":
            g.append([tok, g[-1][1] + .06, .1, row])
            continue
        disp, _, y = tok.partition(":")
        y = y or disp
        a, got = j, ""
        while got != y:
            assert j < len(notes) and len(got) < len(y), (k, i, tok, got, [n[3] for n in notes])
            got += notes[j][3]
            j += 1
        for q, c in enumerate(disp):
            z = notes[a + min(j - a - 1, q * (j - a) // len(disp))]
            g.append([c, z[0], notes[j - 1][0] + notes[j - 1][1] - z[0], row])
    assert j == len(notes), (k, i, j, len(notes), [n[3] for n in notes])
    lines.append(dict(k=k, i=i, bar=b, g=[[c, r4(t), r4(d), w] for c, t, d, w in g], n=[[r4(t), r4(d), m, V[w[-1]], w] for t, d, m, w in notes]))
dr = {}
for e in SC.drum_events():
    dr.setdefault(e[0], []).append([r4(e[1]), round(min(1, 10 ** (e[2] / 20)), 2)])
y, sr = sf.read(SONG / "あと二歩.wav")
DUR = len(y) / sr
m = y.mean(1)


def env(x, lo, hi, rate=60):
    x = sg.sosfilt(sg.butter(2, [lo, hi], "band", fs=sr, output="sos"), x)
    n = sr // rate
    a = np.sqrt((x[:len(x) // n * n].reshape(-1, n) ** 2).mean(1))
    return base64.b64encode(np.clip(a / np.percentile(a, 99.8) * 255, 0, 255).astype(np.uint8).tobytes()).decode()


L = sf.read(SONG / "stems/lead.flac")[0].mean(1)
o = dict(dur=r4(DUR), step=SC.B, bars=BARS, sec=[[n, b] for n, b in SEC], lines=lines,
         drums={k: sorted(v) for k, v in dr.items() if k in ("kick", "gk", "snare", "snap", "gsn", "oh", "ch", "crash", "rim0", "rim1", "rim2")},
         chop=[[r4(T(b, s)), w, m, round(d, 2)] for b, s, w, m, d, v in SC.chop_events()],
         alarm=[[r4(T(b, s)), round(float(10 ** (g / 20)), 2)] for b, s, g, br in SC.crossing_events()],
         echo=[[r4(T(b, s)), w] for b, ns in SC.ECHO for w, s, d, m in ns],
         env=dict(rate=60, low=env(m, 30, 140), mid=env(m, 300, 3000), high=env(m, 5000, 14000), vox=env(L, 200, 4000)))
json.dump(o, open(MV / "site/data.json", "w"), ensure_ascii=False, separators=(",", ":"))
print(DUR, len(lines), {k: len(v) for k, v in o["drums"].items()}, len(o["chop"]), len(o["alarm"]))
for l in lines:
    print(l["bar"], l["k"], "".join(g[0] for g in l["g"]))
