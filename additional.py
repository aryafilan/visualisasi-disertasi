"""Reuse the original interactive shell without altering the first 29 exports."""
import json, subprocess
from pathlib import Path

def extend(pages,previews,read):
    sections=[0]*6+[1]*5+[2]*4+[3]*5+[4]*8+[5]*3+[6,4,2,3]
    extra=[s.split('|') for s in read('additional.txt').splitlines()]
    assert len(extra)==len(sections)
    pages=pages+[p+[g] for p,g in zip(extra,sections)]
    shell=read('ui.js')
    # Only this separate bundle uses the additional renderers.
    start=shell.index(' if(id==0){')
    end=shell.index(' if(!drag){',start)
    shell=shell[:start]+read('additional.js')+'\n'+shell[end:]
    shell=shell.replace('real=id>=22','real=id>=57&&id<=59').replace('group=i=>[6,11,14,18,22,28,29].findIndex(v=>i<v)','group=i=>pages[i][4]')
    shell=shell.replace('let state={...initial}',read('defaults.js')+'\nlet state={...initial}')
    shell=shell.replace('state[key]=value',"""state[key]=value
 if(key==='r')state.j=0
 if(id===60&&key==='j')state.done=false
 if(id===61&&key==='e')state.x=W[value]""")
    shell=shell.replace("'index.html',true","(id>=58?'index.html#akhir':'index.html#lanjutan'),true")
    shell=shell.replace('Bobot berada pada (0, 1].','Bobot sisi berada pada (0, 1].')
    groups=['Dasar','RM1 · Respons','RM2 · Stabilitas','RM3 · Representasi','RM4 · Indeks','Studi kasus','Pemeriksaan']
    bundle='(function application(){\n"use strict";\nconst id=+document.body.dataset.page,pages='+json.dumps(pages,ensure_ascii=False)+',groups='+json.dumps(groups,ensure_ascii=False)+'\n'+read('math.js').replace('R[₁₂₃₄ₖ]', 'R[₁₂₃₄₅ₖ]').replace('|uw|','|uv|uw|')+'\n'+read('engine.js')+shell+'\n})();'
    # Node renders the initial diagram for each self-contained file.
    output=subprocess.check_output(['node','preview.cjs','extra',str(len(pages))],input=bundle.encode('utf8'))
    return pages,bundle,previews+json.loads(output)
