import re, sys, pathlib, subprocess
site, npm = map(pathlib.Path, sys.argv[1:3])
txt = ''.join(p.read_text() for p in [site / 'index.html', *sorted((site / 'js').glob('*.js'))])
cs = ''.join(sorted(set(txt) | set('　｜0123456789番線'))) 
f = npm / 'node_modules/@fontsource'
for src, out in [(f / 'm-plus-1p/files/m-plus-1p-japanese-800-normal.woff2', 'mp800'), (f / 'm-plus-1p/files/m-plus-1p-japanese-900-normal.woff2', 'mp900'), (f / 'dotgothic16/files/dotgothic16-japanese-400-normal.woff2', 'dot')]:
    subprocess.run([sys.executable, '-m', 'fontTools.subset', str(src), '--text=' + cs, '--flavor=woff2', '--layout-features=*', f'--output-file={site}/fonts/{out}.woff2'], check=True)
