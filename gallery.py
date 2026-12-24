"""Build the self-contained topic gallery. The SVGs illustrate concepts, not measured data."""
from html import escape
from pathlib import Path

groups = ['Dasar','RM1','RM2','RM3','RM4','Studi kasus','Verifikasi']
palette = [('1858c3','dcecff'),('335ac0','e0ebff'),('aa4b16','ffead7'),('7141ba','eee5ff'),('a93163','ffe2ef'),('086888','d9f1fc'),('1a498e','dfeaff')]

def illustration(i):
    if i>=29:
        i=[2,1,7,18,10,6,4,12,15,8,10,3,13,7,10,16,7,18,2,4,18,20,19,24,18,22,10,20,26,22,23,28,19,12,8][i-29]
    def path(d, color='currentColor', width=2.4, extra=''):
        return f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{width}" {extra}/>'
    def dot(x,y,r=3.3,c='currentColor'):
        return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" stroke="white" stroke-width="1.2"/>'
    def graph(points, routes, special=(), faded=''):
        s=''
        def route(ids):
            return 'M'+' L'.join('%s %s'%points[int(t)] for t in ids)
        for ids in faded.split():
            s+=path(route(ids),'currentColor',1.6,'opacity=".29"')
        for j,ids in enumerate(routes.split()):
            s+=path(route(ids),['currentColor','#ef8740','#825bd4','#6679bf'][j%4],2.5)
        return s+''.join(dot(x,y,4.2,'#f68040') if j in special else dot(x,y) for j,(x,y) in enumerate(points))
    def curve(points,high,second='',band=''):
        x,y=high
        return (f'<rect x="{x-8}" y="9" width="16" height="37" rx="2" fill="currentColor" opacity=".13"/>' if band else '')+path('M9 8V46H73','currentColor',1.3,'opacity=".42"')+ (path(second,'#ee8642',2,'stroke-dasharray="3 3"') if second else '')+path(points)+dot(x,y,4.1,'#ef813e')
    diamond=[(9,28),(28,10),(49,14),(70,28),(47,45),(29,31)]
    web=[(8,28),(27,9),(52,9),(72,28),(52,46),(27,46),(27,28),(52,28)]
    faint='0123 0543 0673 165 274'
    if i<6:
        s=graph(diamond,['0123','0543','0123 0543','01543 0523','0123 043 053','0123 0543'][i],[(1,),(5,),(0,3),(4,),(),(2,4)][i],'0123 0543 15 52 53 04' if i!=0 else '0543')
    elif i==10:
        s=graph([(7,38),(18,13),(29,38),(40,13),(51,38),(62,13),(73,38)],'0123456 0246')
    elif i in [11,12,14,17,21]:
        s=graph(diamond,{11:'0153 043',12:'0123 12',14:'0523 043',17:'0543 04',21:'0123 153'}[i],{11:(5,),12:(1,2),14:(2,),17:(4,),21:(1,)}[i],'0123 0543 15 52 53 04')
        if i in [12,17]:s+=path('M31 41h10M36 36v10','#ec7739',2.5)
    elif i in [18,19]:
        heights=[34,27,21,13] if i==18 else [33,21,14,7]
        s=''.join(f'<rect x="{12+15*j}" y="{47-h}" width="10" height="{h}" rx="2" fill="currentColor" opacity="{1-j*.14}"/>' for j,h in enumerate(heights))
        if i==19:s+=path('M16 7L63 31M62 21L63 31L53 32','#e27b31',2.8)
    elif i in [22,23,26,27]:
        s=graph(web,{22:'0123 0673',23:'06543 54',26:'01273 27',27:'0123 06543'}[i],{22:(),23:(5,4),26:(2,7),27:(3,)}[i],faint)
        if i==26:s+=path('M47 14l10 10M57 14L47 24','#c13643',3)
        if i==27:s+=path('M33 26l5 5L48 19','#1c59c4',3)
    elif i==28:
        s=path('M14 15H35 M14 27H29 M14 39H35','currentColor',3)+dot(53,28,17)+path('M44 28l6 6 12-13','white',3.5)
    else:
        data={
        6:('M10 44L45 15H71',(45,15),'M45 45V15H10',''),
        7:('M10 39H26L46 23H56L71 10',(46,23),'M10 25H71',''),
        8:('M10 37H34L60 12H71',(34,37),'M34 10V45',''),
        9:('M10 41L56 12H71',(37,24),'M10 24H71M37 24V45',''),
        13:('M10 40L29 25H53L71 12',(41,25),'','band'),
        15:('M10 41L28 24H49L69 10',(28,24),'M10 41L48 28H68',''),
        16:('M10 42L32 16H70',(32,16),'M10 42L58 29H70',''),
        20:('M10 41L32 12H48Q53 33 71 38',(40,12),'','band'),
        24:('M10 40H29L60 12H71',(46,25),'M10 25H72M46 25V46',''),
        25:('M10 38L34 30L53 12L69 31',(53,12),'M10 30H72','band')}
        s=curve(*data[i])
    return '<svg viewBox="0 0 80 56" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+s+'</svg>'

def gallery(pages):
    cards=[]
    for i,(slug,title,question,hint,*_) in enumerate(pages):
        g=next(j for j,end in enumerate([6,11,14,18,22,28,29]) if i<end) if i<29 else pages[i][4]
        color,bg=palette[g]
        label=escape(title).replace("(b, c)",Path("pair.mathml").read_text(encoding="utf8"))
        cards.append(f'''<a class="card" href="{i+1:02}-{slug}.html" data-group="{g}" data-search="{escape(question)}" style="--tone:#{color};--tint:#{bg}"><span class="art">{illustration(i)}</span><span class="text"><small>{i+1:02} &nbsp;·&nbsp; {groups[g]}</small><b>{label}</b></span></a>''')
    filters=''.join(f'<button data-filter="{i-1}" aria-pressed="{str(i==0).lower()}">{s}</button>' for i,s in enumerate(['Semua']+groups))
    return '''<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Visualisasi Disertasi · Konektivitas multilintasan</title><style>
*{box-sizing:border-box}body{margin:0;color:#142c50;background:#f3f6fc;font:14px/1.35 "Segoe UI",system-ui,sans-serif}
main,nav{width:min(1430px,95%);margin:auto}nav,.bar,.tabs,label,.card,.brand{display:flex;align-items:center}
header{background:white;border-bottom:1px solid #dfe6ed}nav,.bar{justify-content:space-between;gap:12px}
nav{height:56px}.brand{gap:10px}h1{font-size:16px;font-weight:700;letter-spacing:-.35px;margin:0}
.brand span{font-size:13px;color:#546678;border-left:1px solid #dae2e9;padding-left:13px;margin-left:4px}
label{border:1px solid #dce3eb;background:#f7f9fb;border-radius:10px;padding:0 10px;gap:8px;color:#607489}
input{font:inherit;font-size:13px;background:none;border:none;width:208px;padding:8px 0;outline:none}
.bar{height:58px}.tabs{gap:4px;flex-wrap:wrap}button{border:0;background:none;color:#506176;cursor:pointer;font:600 13px "Segoe UI",system-ui;padding:7px 12px;border-radius:9px}
button:hover{background:#e3ebf2}button[aria-pressed=true]{background:#205dcc;color:white}
button:focus-visible,a:focus-visible,label:focus-within{outline:3px solid #3671e8;outline-offset:2px}
output{font-size:12px;color:#53677b;white-space:nowrap}
#grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;padding-bottom:12px}
.card{color:inherit;text-decoration:none;gap:11px;border:1px solid #dfe6ee;background:white;border-radius:14px;padding:9px;height:clamp(72px,calc((100dvh - 177px)/6),104px);box-shadow:0 2px 3px #233e5405;transition:box-shadow .16s,border-color .16s}
.card:hover{box-shadow:0 4px 15px #133b5412;border-color:var(--tone)}
.art{height:100%;flex:0 0 34%;background:linear-gradient(145deg,var(--tint),#ffffff85),var(--tint);color:var(--tone);border-radius:9px;display:grid;place-items:center}
.art svg{width:96%;max-height:100%;display:block}
.text{display:grid;gap:4px}small{color:var(--tone);font-weight:650;font-size:10.5px;letter-spacing:.6px;text-transform:uppercase}
b{font-size:14px;line-height:1.22;letter-spacing:-.15px;font-weight:650}
[hidden]{display:none!important}
.brand{margin-right:auto}.riwayat{display:grid;place-items:center;flex:none;width:36px;height:36px;color:#607489;border:1px solid #dce3eb;background:#f7f9fb;border-radius:10px}.riwayat:hover{background:#e3ebf2;color:#205dcc}@media(max-width:670px){nav{gap:8px}nav label{flex:1 1 110px;min-width:0}nav input{min-width:0}}
@media(min-width:1100px) and (max-height:680px){nav{height:46px}.bar{height:46px}#grid{gap:7px;padding-bottom:6px}.card{padding:6px;height:clamp(66px,calc((100dvh - 136px)/6),88px)}b{font-size:13px}.text{gap:2px}}
@media(max-width:1099px){#grid{grid-template-columns:repeat(4,1fr)}.card{height:82px;padding:7px;gap:8px}button{padding:7px 9px}}
@media(min-width:901px) and (max-width:1099px){.card{height:clamp(65px,calc((100dvh - 180px)/8),82px)}#grid{gap:7px}b{font-size:13px}}
@media(max-width:900px){.brand span{display:none}#grid{grid-template-columns:repeat(3,1fr)}.bar{height:auto;padding:10px 0}output{display:none}}
@media(max-width:670px){#grid{grid-template-columns:repeat(2,1fr);gap:7px}nav{height:auto;padding:10px 0;flex-wrap:wrap}label{flex:1}input{width:100%;min-width:115px}.card{height:82px;gap:6px;padding:6px;border-radius:11px}b{font-size:12px;overflow-wrap:anywhere}small{font-size:9px;letter-spacing:.1px}.tabs{gap:2px}button{padding:6px 8px;font-size:12px}.art{flex-basis:30%;height:75%}h1{font-size:14px}}
@media(max-width:360px){#grid{grid-template-columns:1fr}.art{flex-basis:65px;height:100%}.card{height:64px}}
.pager{display:flex;align-items:center;gap:6px;white-space:nowrap}.pager button{border:1px solid #c7d7ef;background:white;padding:3px 10px;color:#164da3;font-size:17px}.pager button:disabled{opacity:.38;cursor:default}.pager span{font-size:12px;color:#29426a}.bar{height:auto;min-height:57px;flex-wrap:wrap;padding:5px 0}@media(max-width:1100px){output{display:none}.bar{gap:4px}}@media(max-height:680px){.bar{min-height:45px}}@media(max-width:670px){.pager{width:100%;justify-content:center}}
</style></head><body>
<header><nav><div class="brand"><svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><rect width="30" height="30" rx="9" fill="#205dcc"/><path d="M6 17L15 7L24 17L15 23Z" stroke="white" fill="none" stroke-width="1.6"/><g fill="white"><circle cx="6" cy="17" r="2.3"/><circle cx="15" cy="7" r="2.6"/><circle cx="24" cy="17" r="2.3"/><circle cx="15" cy="23" r="2.3"/></g></svg><h1>Visualisasi Disertasi</h1><span>Konektivitas multilintasan max-product</span></div>
<label><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="M13 13l5 5"/></svg><input id="find" type="search" placeholder="Cari topik atau nomor…" aria-label="Cari visualisasi"></label><a class="riwayat" href="riwayat.html" target="_blank" rel="noopener" aria-label="Riwayat gagasan (tab baru)" title="Riwayat gagasan"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3.5 2"/></svg></a></nav></header>
<main><div class="bar"><div class="tabs" role="group" aria-label="Kelompok topik">'''+filters+'''</div><div class="pager"><output>64 visualisasi</output><button id="back" aria-label="Sebelumnya">‹</button><span id="counter"></span><button id="next" aria-label="Berikutnya">›</button></div></div><div id="grid">'''+''.join(cards)+'''</div><p id="empty" hidden>Topik tidak ditemukan. <button id="reset">Tampilkan semua</button></p></main>
<script>
const cards=[...document.querySelectorAll('.card')],tabs=[...document.querySelectorAll('[data-filter]')],field=document.querySelector('#find')
let active='-1',page=location.hash==='#lanjutan'?1:location.hash==='#akhir'?2:0
const back=document.querySelector('#back'),next=document.querySelector('#next')
back.onclick=()=>{page--;draw()}
next.onclick=()=>{page++;draw()}
function draw(){
 let n=0,q=field.value.trim().toLowerCase()
 for(let b of tabs)b.setAttribute('aria-pressed',String(b.dataset.filter===active))
 for(let a of cards){
 a.hidden=(active!=='-1'&&a.dataset.group!==active)||!(a.textContent+' '+a.dataset.search+' '+a.getAttribute('href')).toLowerCase().includes(q)
 if(!a.hidden){a.hidden=Math.floor(n/29)!==page;n++}
 }
 back.disabled=page===0
 next.disabled=(page+1)*29>=n
 document.querySelector('#counter').textContent=n?(page*29+1)+'–'+Math.min(n,(page+1)*29)+' / '+n:'0'
 document.querySelector('output').textContent=n+' visualisasi'
 document.querySelector('#empty').hidden=n>0
}
tabs.forEach(b=>b.onclick=()=>{page=0;active=b.dataset.filter;draw()})
document.querySelector('#reset').onclick=()=>{page=0;active='-1';field.value='';draw();field.focus()}
field.oninput=()=>{page=0;draw()}
draw()
</script></body></html>'''
