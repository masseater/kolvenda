import sys,re,subprocess,pathlib
src,site=sys.argv[1:3]
t=''.join(p.read_text() for p in [pathlib.Path(site)/'index.html',pathlib.Path(site)/'js/ui.js',pathlib.Path(site)/'js/score.js'])
chars=''.join(sorted({c for c in t if ord(c)>0x2000}|set('0123456789%:/!?,. ')|set(map(chr,range(65,123)))))
subprocess.run([str(pathlib.Path(sys.executable).parent/'pyftsubset'),src,'--text='+chars,'--flavor=woff2','--output-file='+site+'/fonts/potta.woff2','--layout-features=*'],check=True)
from fontTools.ttLib import TTFont
m=TTFont(site+'/fonts/potta.woff2').getBestCmap();print('missing',[c for c in chars if ord(c) not in m])
