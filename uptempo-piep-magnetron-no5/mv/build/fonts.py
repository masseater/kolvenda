import glob, os, re, subprocess
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = ''.join(open(f, encoding='utf8').read() for f in glob.glob(R + '/src/*.js') + glob.glob(R + '/src/*.json') + glob.glob(R + '/site/index.html'))
t = ''.join(sorted(set(s) | set(map(chr, range(32, 127))) | set('ピチン！ジャーあいたけて開')))
for n, f, p in (('dela', 'DelaGothicOne', 'dela-gothic-one'), ('dotg', 'DotGothic16', 'dotgothic16')):
    subprocess.run(['pyftsubset', f'{R}/node_modules/@expo-google-fonts/{p}/400Regular/{f}_400Regular.ttf', '--text=' + t, '--flavor=woff2', f'--output-file={R}/site/fonts/{n}.woff2'], check=True)
    print(n, os.path.getsize(f'{R}/site/fonts/{n}.woff2'))
