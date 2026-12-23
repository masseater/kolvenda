import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
SG = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '..', '..')
sys.path.insert(0, os.path.join(SG, 'src'))
import voice, score as SC
o = {}
for bar, s, c, mode, p, st, *_ in SC.say_events():
    x = voice.clip(c)
    y = {'dub': lambda: voice.akai(x, st, .046, p), 'chop': lambda: x if p >= 0 else voice.akai(x, .9, .03, p), 'mc': lambda: voice.akai(x, .62, .03, p), 'akai': lambda: voice.akai(x, st, .075, p)[:int(15.2 * SC.B * 44100)]}.get(mode, lambda: x)()
    o[f'{c}|{mode}|{p}|{st}'] = round(len(y) / 44100 / SC.B, 1)
json.dump(o, open(os.path.join(HERE, 'say.json'), 'w'), indent=0)
