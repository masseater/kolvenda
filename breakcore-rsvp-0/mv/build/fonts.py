import os
import re
import subprocess

root = os.path.expanduser('~/mv/')
text = ''.join(open(root + 'site/' + f, encoding='utf8').read() for f in ('index.html', 'js/tex.js', 'js/main.js') if os.path.exists(root + 'site/' + f))
chars = ''.join(sorted(set(re.findall(r'[\u3000-\u9fff\uff00-\uffef]', text)))) + ''.join(map(chr, range(32, 127)))
subprocess.run(['/usr/local/bin/python3', '-m', 'fontTools.subset', '/mnt/project-files/vocaloid-kariuta-san/mv/build/fonts-src/ZenKakuGothicNew_700Bold.ttf', '--text=' + chars, '--flavor=woff2', '--output-file=' + root + 'site/fonts/kaku.woff2'], check=True)
print(len(chars), os.path.getsize(root + 'site/fonts/kaku.woff2'))
