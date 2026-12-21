from pathlib import Path
import json, subprocess
def read(s): return Path(s).read_text(encoding='utf-8')
pages=[s.split('|') for s in read('topics.txt').splitlines()]
js='(function application(){\n"use strict";\nconst id=+document.body.dataset.page,pages='+json.dumps(pages,ensure_ascii=False)+',groups=["Dasar","RM1 · Respons","RM2 · Stabilitas","RM3 · Representasi","RM4 · Indeks","Studi kasus","Pemeriksaan"]\n'+read('math.js')+'\n'+read('engine.js')+read('ui.js')+'\n})();'
Path('app.js').write_text(js,encoding='utf-8')
katex=read('katex.min.js')
license=read('KATEX-LICENSE.txt')
previews=json.loads(subprocess.check_output(['node','preview.cjs']))
from gallery import gallery
from additional import extend
pages,extra_js,previews=extend(pages,previews,read)
Path('index.html').write_text(gallery(pages), encoding='utf-8', newline='\n')
for i,p in enumerate(pages,1):
 if i>29: js=extra_js
 file=f'{i:02}-{p[0]}.html' if i else 'index.html'
 title=p[1] if i else 'Katalog'
 tool='<small id="count"></small>' if not i else ''
 nav,main=previews[i]
 page=f'''<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title} · Visualisasi Disertasi</title><style>{read("style.css")}{read("more.css") if i>29 else ""}</style></head>
<body data-page="{i-1}"><header><nav><a href="index.html"><svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="12" fill="#205dcc"/><path d="M8 24L20 10L32 24L20 30Z" fill="none" stroke="#d2e7ff" stroke-width="2"/><circle cx="8" cy="24" r="3" fill="white"/><circle cx="20" cy="10" r="4" fill="white"/><circle cx="32" cy="24" r="3" fill="white"/><circle cx="20" cy="30" r="3" fill="white"/></svg>Visualisasi Disertasi</a>{tool}</nav></header>
<main id="main">{main}</main><noscript>Pratinjau statis. Buka di peramban dengan JavaScript aktif untuk berinteraksi.</noscript>
<script>/*{license}*/\n{katex}\n</script><script>{js}</script></body></html>'''
 if nav:
  page=page.split('<nav>',1)[0]+'<nav>'+nav+'</nav>'+page.split('</nav>',1)[1]
 Path(file).write_text(page,encoding='utf-8',newline='\n')
