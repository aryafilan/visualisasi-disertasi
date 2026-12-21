(function application(){
"use strict";
const id=+document.body.dataset.page,pages=[["lintasan", "Kekuatan lintasan", "Bagaimana menghitung kekuatan satu lintasan?", "Pilih lintasan, lalu geser bobot sisi pertamanya."], ["terkuat", "Lintasan terkuat", "Kapan lintasan yang lebih panjang justru lebih kuat?", "Geser bobot ua₁ melewati ⅓ dan perhatikan lintasan yang mengambil alih."], ["bebas", "Lintasan bebas sisi", "Bolehkah dua lintasan melewati titik yang sama?", "Pilih dua lintasan. Bandingkan sisi yang digunakan masing-masing."], ["keluarga", "Kekuatan keluarga", "Mengapa lintasan terlemah menentukan nilai keluarga?", "Geser bobot ua₁ sampai kekuatan kedua lintasan sama."], ["lambda", "Kapasitas jaringan", "Berapa lintasan bebas sisi yang dapat digunakan sekaligus?", "Tambah satu lintasan setiap kali. Perhatikan sisi yang keluar dari u."], ["nilai", "Konektivitas multijalur", "Bagaimana memilih keluarga terbaik berukuran k?", "Ubah k dan bandingkan kekuatan minimum setiap keluarga."], ["pasangan", "Pasangan (b, c)", "Dari mana nilai b dan c diperoleh?", "Pilih keluarga yang memakai ua₁. Ubah x dan amati kapan nilai keluarga berhenti naik."], ["respons", "Fungsi respons", "Bagaimana satu bobot mengubah konektivitas?", "Geser x. Garis tipis menunjukkan kandidat dan garis tebal menunjukkan nilai terbesar."], ["ruas", "Titik patah", "Di mana kurva berganti dari tetap menjadi naik?", "Klik suatu ruas untuk melihat nilai di ujung kanannya."], ["target", "Bobot minimum", "Berapa bobot terkecil agar Rₖ mencapai target?", "Ubah target q. Bandingkan dengan kemampuan jaringan saat x = 1."], ["rantai", "Rantai siklus", "Mengapa banyak ruas bisa berlipat dua?", "Tambah satu segitiga dan amati banyak pilihan cabang."], ["optimal", "Keluarga optimal", "Kapan dua keluarga sama-sama optimal?", "Pilih 2/9, lalu turunkan sedikit. Periksa semua keluarga yang seri."], ["kritis", "Sisi kritis", "Sisi mana yang segera mengubah hasil?", "Pilih arah perubahan dan besaran yang diamati. Klik nama sisi untuk memeriksa akibatnya."], ["interval", "Interval kestabilan", "Kapan keluarga pilihan tetap optimal?", "Pilih keluarga. Pita hijau menunjukkan semua bobot yang membuatnya optimal."], ["tabel", "Wakil lintasan", "Bisakah satu lintasan mewakili beberapa keluarga?", "Pilih sisi. Klik satu pasangan untuk melihat lintasan dan pendamping terbaiknya."], ["reduksi", "Reduksi pasangan", "Pasangan mana yang dapat dihapus tanpa mengubah nilai?", "Bandingkan kurva asal dengan kurva hasil reduksi."], ["hapus", "Kehilangan informasi", "Apa akibat membuang satu pasangan penting?", "Pilih pasangan yang dihapus. Cari bagian kurva yang berubah."], ["pembaruan", "Pembaruan sisi kedua", "Mengapa lintasan yang belum optimal perlu disimpan?", "Bobot ua₁ tetap 0.1. Naikkan ua₄ dari 0.2 sampai 1 dan amati P₆."], ["indeks", "Indeks multijalur", "Apa arti setiap suku pada indeks?", "Geser bobot ua₁ dan bandingkan sumbangan setiap nilai Rₖ."], ["turun", "Penurunan indeks", "Mengapa indeks bisa turun saat bobot naik?", "Bandingkan x = ⅓ dengan x = 1. Perhatikan pertumbuhan penyebut R₁."], ["maksimum", "Maksimum indeks", "Bobot mana yang memberi indeks terbesar?", "Pilih sisi, lalu uji bobot di dalam dan di luar daerah maksimum."], ["pilihan", "Pemilihan sisi", "Sisi mana yang dapat menaikkan indeks?", "Klik nama sisi untuk melihat kenaikan terbaik dari keadaan awal."], ["awal", "Jaringan komunikasi", "Apakah dua jalur memenuhi syarat layanan?", "Bandingkan pasangan terbaik dengan pasangan yang wajib memuat lintasan terkuat."], ["investasi", "Prioritas perbaikan", "Sisi mana yang dapat membawa R₂ ke 0.44?", "Pilih sisi untuk melihat hasil ketika bobotnya dinaikkan sampai 1."], ["ambang", "Ambang layanan", "Kapan dua lintasan mencapai kekuatan 0.44?", "Naikkan ef dari 0.5. Bedakan awal kenaikan dengan saat target tercapai."], ["layanan", "Indeks dan layanan", "Bobot ef mana yang terbaik setelah target terpenuhi?", "Geser bobot pada daerah yang memenuhi syarat layanan."], ["gangguan", "Gangguan jaringan", "Seberapa jauh bobot bd boleh turun?", "Setelah ef menjadi 0.8, turunkan bd dari 0.9 sampai 0.5."], ["pulih", "Pemulihan layanan", "Mana yang lebih baik diperkuat, bv atau cd?", "Setelah bd turun ke 0.5, bandingkan dua perbaikan dengan bobot akhir sama."], ["verifikasi", "Pemeriksaan numerik", "Apakah rumus dan definisi memberi nilai yang sama?", "Uji setiap sisi, ukuran keluarga, dan 40 bobot untuk empat keadaan jaringan."]],groups=["Dasar","RM1 · Respons","RM2 · Stabilitas","RM3 · Representasi","RM4 · Indeks","Studi kasus","Pemeriksaan"]
const eq=(x,y)=>Math.abs(x-y)<1e-10, mul=a=>a.reduce((x,y)=>x*y,1), uniq=a=>a.filter(t=>t>=0&&t<=1).sort((x,y)=>x-y).filter((t,i,b)=>!i||!eq(t,b[i-1]))
function graphData(real){
 const nodes=real?{u:[36,175],a:[193,43],b:[447,43],c:[193,175],d:[447,175],e:[193,307],f:[447,307],v:[604,175]}:{u:[38,145],a1:[180,35],w:[320,145],a2:[460,35],v:[602,145],a3:[320,230],a4:[320,330]}
 const edges=(real?'e-f-.5 u-a-.8 u-c-.9 u-e-.7 a-b-.9 c-d-.5 b-v-.5 d-v-.8 f-v-.8 a-c-.9 c-e-.9 b-d-.9 d-f-.6':'u-a1-x a1-w-.9 u-w-.3 w-v-1 w-a2-.8 a2-v-.5 u-a3-.5 a3-v-.4 u-a4-.2 a4-v-.3').split(' ').map(s=>s.split('-'))
 const W=edges.map(([a,b,v])=>v=='x'?1/3:+v), P=[], K=[[]]
 function dfs(t,vs,es){
  if(t=='v'){P.push({vs,es});return}
  edges.forEach(([a,b],i)=>{let n=t==a?b:t==b?a:null;if(n&&!vs.includes(n))dfs(n,[...vs,n],[...es,i])})
 }
 dfs('u',['u'],[])
 function extend(g,used,start){
  for(let i=start;i<P.length;i++){
   if(P[i].es.some(e=>used.includes(e)))continue
   let h=[...g,i];(K[h.length]??=[]).push(h);extend(h,[...used,...P[i].es],i+1)
  }
 }
 extend([],[],0)
 function solve(w,k){
  const s=P.map(p=>mul(p.es.map(i=>w[i])))
  const rows=K[k].map(g=>({g,y:Math.min(...g.map(i=>s[i]))})).sort((a,b)=>eq(a.y,b.y)?0:b.y-a.y)
  const r=rows[0].y,opt=rows.filter(t=>eq(t.y,r)).map(t=>t.g)
  return {s,rows,r,opt}
 }
 function model(w,e,k){
  let A=0,list=[],map=new Map()
  const s=P.map(p=>mul(p.es.filter(t=>t!=e).map(i=>w[i])))
  for(let g of K[k]){
   let i=g.find(t=>P[t].es.includes(e)),c=Math.min(1,...g.filter(t=>t!=i).map(t=>s[t]))
   if(i===undefined){A=Math.max(A,c);continue}
   let o={i,g,b:s[i],c};list.push(o)
   if(!map.has(i)||map.get(i).c<c)map.set(i,o)
  }
  const pairs=[...map.values()],keep=[]
  for(let o of pairs.map(p=>({...p,c:Math.min(p.b,p.c)})).sort((a,b)=>b.b-a.b||b.c-a.c))
   if(o.c>A+1e-10&&!keep.some(t=>t.c>=o.c-1e-10))keep.push(o)
  const at=(x,z=keep)=>Math.max(A,...z.map(o=>Math.min(x*o.b,o.c)))
  const cuts=uniq([0,1,...keep.flatMap((o,i)=>[(i?keep[i-1].c:A)/o.b,o.c/o.b])])
  const threshold=q=>q<=A+1e-10?0:Math.min(Infinity,...keep.filter(o=>o.c>=q-1e-10).map(o=>q/o.b))
  return {A,list,pairs,keep,at,cuts,threshold}
 }
 function index(w,e,lo=0){
  let ms=K.slice(1).map((_,i)=>model(w,e,i+1)),cuts=uniq([lo,...ms.flatMap(m=>m.cuts)]).filter(v=>v>=lo)
  let at=x=>ms.reduce((a,m)=>a+m.at(x||1e-12),0)/ms[0].at(x||1e-12)
  let best=Math.max(...cuts.map(at)),span=intervals(cuts,t=>eq(at(t),best))
  return {ms,cuts,at,best,span}
 }
 return {nodes,edges,W,P,K,solve,model,index}
}
function intervals(cuts,test){
 let a=[]
 function add(l,h){if(a.length&&eq(a.at(-1)[1],l))a.at(-1)[1]=h;else a.push([l,h])}
 cuts.forEach((l,i)=>{let h=cuts[i+1];if(l>0&&test(l))add(l,l);if(h&&test((l+h)/2))add(l,h)})
 return a
}
function verify(){
 let {W,solve,model}=graphData(true)
 return [[.5,.9,.5],[.8,.9,.5],[.8,.5,.5],[.8,.5,.7]].map(([ef,bd,bv],i)=>{
  let w=W.slice();w[0]=ef;w[11]=bd;w[6]=bv
  let bad=0,n=0,ref=true,expected=[[.52488,.36,.28],[.52488,.5184,.36],[.5184,.3645,.36],[.5184,.504,.36]][i]
  for(let k=1;k<=3;k++){
   ref=ref&&eq(solve(w,k).r,expected[k-1])
   for(let e=0;e<13;e++){
    let m=model(w,e,k)
    for(let j=1;j<=40;j++){
     let x=j/40,v=w.slice();v[e]=x
     let y=solve(v,k).r;n++
     if(!eq(y,m.at(x))||!eq(y,m.at(x,m.pairs)))bad++
    }
   }
  }
  return {n,bad,ref}
 })
}

const $=id=>document.getElementById(id),num=x=>Number(x.toFixed(5)).toString(),sub=x=>String(x).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]),pad=i=>String(i+1).padStart(2,'0'),url=i=>pages[i]?`${pad(i)}-${pages[i][0]}.html`:'index.html',group=i=>[6,11,14,18,22,28,29].findIndex(v=>i<v)
const colors=['#00776d','#4866cb','#b9531d','#923e94'],ink='#183b4c',red='#bc461c',teal=colors[0]
const svg=(body,w=640,h=365,alt='Graf dari u ke v')=>`<svg role="img" aria-label="${alt}" viewBox="0 0 ${w} ${h}">${body}</svg>`
const line=(a,b,c,d,color,width=2)=>`<path d="M${a} ${b}L${c} ${d}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const label=(x,y,t,c=ink,size=17,align='middle')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="600" text-anchor="${align}">${t}</text>`
const btn=(t,code,on=false)=>`<button class="${on?'on':''}" onclick="${code}">${t}</button>`
const legend=a=>`<div class="legend">${a.map(([t,c])=>`<b style="--c:${c}">${t}</b>`).join('')}</div>`
const main=$('main')
if(id<0){
 let filter=-1
 const art=svg(Array.from({length:6},(_,j)=>{
 const y=52+j*56,x=210+Math.sin(j*2)*68,c=['#4dc6ac','#89a9ff','#638496','#45677d','#f2a15a','#507e90'][j]
 return line(35,192,x,y,c,3)+line(x,y,395,192,c,3)+dot(x,y,13,c)+dot(x,y,5,ink)
 }).join('')+dot(35,192,18,'white')+dot(395,192,18,'white')+label(35,198,'u')+label(395,198,'v'),450,385,'Enam lintasan')
 main.innerHTML=`<div class="hero"><div class="tag">Visualisasi disertasi &nbsp; / &nbsp; Graf fuzzy</div><h1>Konektivitas multijalur<br>max-product</h1><p>Ikuti perjalanan dari kekuatan satu lintasan hingga keputusan memperbaiki jaringan. Setiap halaman membahas satu pertanyaan.</p><a class="btn" href="${url(0)}">Mulai dari dasar &nbsp; →</a>${art}</div><div class="row"><h2>Daftar visualisasi</h2><input type="search" id="find" placeholder="Cari topik atau nomor…" aria-label="Cari visualisasi"></div><div class="tools" style="margin-top:14px" id="filters"></div><div id="gallery"></div>`
 function draw(){
 $('filters').innerHTML=['Semua',...groups.map(g=>g.split(' ·')[0])].map((t,i)=>btn(t,`filterBy(${i-1})`,filter==i-1)).join('')
 let q=$('find').value.toLowerCase().trim(),n=0
 $('gallery').innerHTML=groups.map((g,j)=>{
 if(filter!=-1&&filter!=j)return ''
 let cards=pages.map(([slug,t,p],i)=>{
 if(group(i)!=j||!(pad(i)+' '+g+' '+t+' '+p+' '+slug).toLowerCase().includes(q))return ''
 n++
 return `<a class="card" href="${url(i)}"><div class="row tag"><span>${pad(i)} &nbsp; / &nbsp; ${g.split(' ·')[0]}</span>↗</div><h3>${t}</h3><p>${p}</p></a>`
 }).join('')
 return cards?`<h2 class="section">${g}</h2><div class="grid">${cards}</div>`:''
 }).join('')||'<p class="section">Tidak ada hasil. Coba kata “bobot” atau pilih Semua.</p>'
 $('count').textContent=n+' halaman'
 }
 window.filterBy=i=>{filter=i;draw()};$('find').oninput=draw;draw();return
}
const [slug,title,question,hint]=pages[id],real=id>=22,{nodes,edges,W,P,K,solve,model,index}=graphData(real)
const E=i=>sub(edges[i][0]+edges[i][1]),name=i=>real?P[i].vs.join(''):'P'+sub(i+1),F=g=>g.map(name).join(' + '),R=k=>'R'+sub(k)
if(id==17)W[0]=.1
if(id==26||id==27)W[0]=.8
if(id==27)W[11]=.5
const initial={x:id==0?.7:id==11?2/9:id==17?.2:id==24?.5:id==25?.8:id==26?.9:id==27?.7:1/3,k:id==1?1:2,e:id==17?8:id==26?11:id==27?6:0,a:0,b:1,j:0,q:.25,r:3,dir:0,kind:0,done:false}
let state={...initial}
main.innerHTML=`<section class="intro"><div class="row"><a class="tag" href="index.html">← Daftar &nbsp; / &nbsp; ${groups[group(id)]} &nbsp; / &nbsp; ${pad(id)}</a><div class="tools">${btn('↺ Atur ulang','resetAll()')}${btn('Layar penuh','full()')}</div></div><h1>${question}</h1><p>${hint}</p></section><div class="layout"><article><div class="row"><h3>${title}</h3><span id="opts" class="tools"></span></div><div id="visual"></div><div id="control"></div></article><aside><div id="answer" aria-live="polite"></div><div id="explain"></div></aside></div><details><summary>Lihat cara menghitung</summary><div id="method"></div></details>`
$('foot').innerHTML=`<a class="btn" href="${url(id-1)}">← ${pages[id-1]?.[1]||'Daftar'}</a><a class="btn primary" href="${url(id+1)}">${pages[id+1]?.[1]||'Kembali ke daftar'} →</a>`
if(document.body.dataset.solo){$('foot').remove();document.querySelectorAll('a').forEach(a=>a.removeAttribute('href'));$('save').remove()}
window.savePage=()=>{
 const doc=document.documentElement.cloneNode(true)
 doc.querySelector('body').dataset.solo='1'
 doc.querySelector('main').innerHTML=''
 doc.querySelector('footer').innerHTML=''
 doc.querySelector('script').remove()
 const script=document.createElement('script');script.textContent='('+application.toString()+')()'
 doc.querySelector('body').appendChild(script)
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['<!doctype html>'+doc.outerHTML],{type:'text/html'}));a.download=url(id);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
window.full=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()
window.resetAll=()=>{state={...initial};render()}
window.change=(key,value,drag=false)=>{
 state[key]=value
 if(key=='e'){state.x=W[value];state.j=0}
 if(key=='k')state.j=0
 if(key=='a'&&id==0)state.x=W[P[value].es[0]]
 render(drag)
}
const select=(key,items,caption)=>`<label><small>${caption} </small><select aria-label="${caption}" onchange="change('${key}',+this.value)">${items.map(([v,t])=>`<option value="${v}" ${state[key]==v?'selected':''}>${t}</option>`).join('')}</select></label>`
function graph(w,g,focus=-1,marks=null){
 let body='',labs=''
 edges.forEach(([a,b],i)=>{
 let [x,y]=nodes[a],[u,v]=nodes[b],which=g.map((p,j)=>P[p].es.includes(i)?j:-1).filter(t=>t>=0)
 let c=marks?marks.includes(i)?teal:'#bfced4':which.length>1?red:colors[which[0]]||'#c5d2d9'
 let X=(x+u)/2,Y=(y+v)/2
 if(i==focus)body+=line(x,y,u,v,'#ffd79c',14)
 body+=line(x,y,u,v,c,c.startsWith('#c')||c=='#bfced4'?3:6)
 const txt=num(w[i]),width=Math.max(42,txt.length*11+12)
 labs+=`<rect x="${X-width/2}" y="${Y-15}" width="${width}" height="30" rx="8" fill="${focus==i?'#fff0d5':'white'}" stroke="${focus==i?red:'#d2dee2'}"/>`+label(X,Y+6,txt,focus==i?red:ink,18)
 })
 for(let [a,[x,y]] of Object.entries(nodes))labs+=dot(x,y,20,ink)+label(x,y+6,sub(a),'white',19)
 return svg(body+labs)+legend(marks?[['Sisi kritis',teal]]:g.map((p,i)=>[name(p),colors[i]]).concat(g.length>1&&P[g[0]].es.some(e=>P[g[1]].es.includes(e))?[['Sisi bersama',red]]:[]))
}
function chart(lines,cuts,x,band=[],floor=0){
 const points=uniq([...cuts,0,1]),top=Math.max(.01,...lines.flatMap(([f])=>points.map(t=>f(t)))),X=t=>77+550*t,Y=t=>275-231*(t-floor)/(top-floor||1)
 let b=''
 for(let [l,h] of band)b+=`<rect x="${X(l)}" y="30" width="${Math.max(3,X(h)-X(l))}" height="245" fill="#cef1e2"/>`
 for(let i=0;i<=4;i++){
 let t=floor+(top-floor)*i/4
 b+=line(77,Y(t),627,Y(t),'#e1e9ea',1)+label(68,Y(t)+5,Number(t.toFixed(3)),ink,15,'end')+label(X(i/4),301,i/4)
 }
 for(let [fn,c,,width] of lines)b+=`<polyline points="${points.map(t=>X(t)+','+Y(fn(t))).join(' ')}" stroke="${c}" fill="none" stroke-width="${width||4}" stroke-linejoin="round"/>`
 const y=lines.at(-1)[0](x)
 b+=line(X(x),30,X(x),275,red,1)+dot(X(x),Y(y),7,red)+label(Math.min(595,Math.max(104,X(x))),20,'x = '+num(x),red,16)+label(352,332,'Bobot sisi, x',ink,16)
 return svg(b,670,350,'Kurva terhadap bobot sisi')+legend(lines.filter(a=>a[2]).map(a=>[a[2],a[1]]))
}

function render(drag=false){

 const {e,k,a,b,j,q,r,kind,dir}=state
 let x=state.x,w=W.with(e,x),m=model(W,e,k),d=solve(w,k),g=d.opt[0],opts='',vis='',ctrl='',more='',method='',out=''
 const result=(name,value,desc)=>out=`<div class="result"><small>${name}</small><strong>${value}</strong><p>${desc}</p></div>`
 const bars=items=>items.map(([t,v,c],i)=>`<div class="row"><span>${t}</span><b>${num(v)}</b></div><div class="bar"><i style="width:${100*v}%;background:${c||colors[i%4]}"></i></div>`).join('')
 const list=rows=>`<div class="list">${rows.map(([t,v,code,on])=>`<${code?'button':'div'} class="line ${on?'active':''}" ${code?`onclick="${code}"`:''}><span>${t}</span><b>${v}</b></${code?'button':'div'}>`).join('')}</div>`
 const choice=(key,v,t)=>btn(t,`change('${key}',${v})`,eq(state[key],v))
 const slider=(key,t,lo,hi,step,stops=[])=>`<div class="ctrl"><div class="row"><b>${t}</b><output id="val">${num(state[key])}</output></div><input id="slide" data-key="${key}" aria-label="${t}" type="range" min="${lo}" max="${hi}" step="${step}" value="${state[key]}" oninput="change('${key}',+this.value,true)"><div class="tools">${stops.map(v=>choice(key,v,eq(v,2/9)?'2/9':eq(v,1/3)?'⅓':num(v))).join('')}</div></div>`
 const weight=(stops=[.1,1/3,.5,1],lo=.001,hi=1)=>slider('x','Bobot '+E(e),lo,hi,'any',stops)
 const edgeSelect=()=>select('e',W.map((_,i)=>[i,E(i)]),'Sisi')
 const ks=()=>select('k',K.slice(1).map((_,i)=>[i+1,i+1]),'k')
 const pathSelect=key=>select(key,P.map((_,i)=>[i,name(i)]),key=='a'?'Lintasan':'Pasangan')
 const ranges=arr=>arr.map(([l,h])=>eq(l,h)?`{${num(h)}}`:`${l?'[':'('}${num(l)}, ${num(h)}]`).join(' ∪ ')||'Tidak ada'
 const desc=g=>g.map(i=>`${name(i)} = ${P[i].vs.map(sub).join(' → ')}`).join('<br>')
 const families=d=>list(d.rows.map(o=>[F(o.g),num(o.y),null,eq(o.y,d.r)]))
 const optimum=()=>result(R(k)+' · '+d.opt.length+' keluarga optimal',num(d.r),d.opt.map(F).join('<br>'))
 const response='A adalah nilai terbaik tanpa sisi terpilih, atau 0 jika tidak ada. Untuk keluarga yang memakai sisi itu, b adalah hasil kali bobot lain pada lintasan yang memuatnya. Nilai c adalah kekuatan terendah dari lintasan pendamping (1 jika k = 1). Ambil nilai terbesar antara A dan semua min(bx, c).'
 method='Untuk setiap keluarga berukuran k yang lintasannya bebas sisi, ambil kekuatan terkecil. Nilai terbesar di antara semua minimum tersebut adalah Rₖ. Semua keluarga yang mencapainya optimal.'
 if(id==0){
 let p=P[a],i=p.es[0],z=W.with(i,x),f=p.es.map(t=>z[t])
 opts=pathSelect('a');vis=graph(z,[a],i);ctrl=slider('x','Bobot '+E(i),.001,1,'any',[.2,.5,1])
 result('Kekuatan '+name(a),num(mul(f)),desc([a]))
 more='<h3>Kalikan sepanjang lintasan</h3>'+list(p.es.map((t,j)=>[E(t)+' · '+f.slice(0,j+1).map(num).join(' × '),num(mul(f.slice(0,j+1)))]))
 method='Mulai dengan 1. Setiap kali melewati satu sisi, kalikan hasil sebelumnya dengan bobot sisi tersebut. Setiap bobot paling besar 1 sehingga hasil kali tidak pernah bertambah saat lintasan diperpanjang.'
 }
 if([1,5,11,17].includes(id)){
 opts=id==5?ks():''
 vis=graph(w,g,e);ctrl=weight(id==17?[.2,2/3,1]:id==11?[.21,2/9,.23,1/3,.6]:undefined)
 optimum();more=`<h3>${d.rows.length} ${k==1?'lintasan':'keluarga'} · terbaik di atas</h3>`+families(d)
 if(id==17)more='<p>Hanya P₆ memuat ua₄. Kekuatannya menjadi 0.3 × '+num(x)+' = '+num(.3*x)+'.</p>'+more
 if(d.opt.length>1)more='<p>Graf menyorot satu pilihan. Semua yang seri ditandai hijau.</p>'+more
 method+='<br><br>'+desc(P.map((_,i)=>i))
 }
 if(id==2){
 opts=pathSelect('a')+pathSelect('b')
 let same=P[a].es.filter(t=>P[b].es.includes(t))
 vis=graph(w,[a,b]);result('Pemeriksaan pasangan',a==b?'Lintasan sama':same.length?'Berbagi sisi':'Bebas sisi',same.length?'Sisi bersama · '+same.map(E).join(', '):'Kedua lintasan dapat dipakai bersama.')
 more=desc([a,b]);ctrl=btn('Coba P₁ dan P₄',"change('a',0);change('b',3)")
 method='Bandingkan himpunan sisi kedua lintasan. Irisan kosong berarti bebas sisi. P₁ dan P₄ sama-sama melewati w, tetapi tidak memakai satu sisi pun secara bersama.'
 }
 if(id==3||id==6||id==13){
 const rows=id==3?K[2]:id==6?m.list.map(o=>o.g):K[k]
 let h=rows[j],p=m.list.find(o=>F(o.g)==F(h)),y=Math.min(...h.map(i=>d.s[i]))
 opts=(id==13?ks():'')+select('j',rows.map((u,i)=>[i,F(u)]),'Keluarga')
 ctrl=weight([.1,2/15,2/9,.6,1]);vis=graph(w,h,0)
 if(id==3){
 result('Minimum keluarga',num(y),'Penentu · '+h.filter(i=>eq(d.s[i],y)).map(name).join(', '))
 more=bars(h.map(i=>[name(i),d.s[i]]))+desc(h)
 }else if(id==6){
 result('Nilai keluarga',num(y),`min(${num(p.b)} × ${num(x)}, ${num(p.c)})`)
 more=`<p><b>b = ${num(p.b)}</b> · Kalikan bobot pada ${name(p.i)} selain ua₁.</p><br><p><b>c = ${num(p.c)}</b> · Kekuatan lintasan pendamping.</p><br><p>${p.c>p.b?'Belum mencapai batas c hingga x = 1.':'Mulai mendatar pada x = '+num(p.c/p.b)+'.'}</p>`
 method=response
 }else{
 const f=t=>p?Math.min(p.b*t,p.c):y,cuts=uniq([...m.cuts,...(p?[p.c/p.b,m.A/p.b,...m.keep.flatMap(o=>[o.c/p.b,p.c/o.b])]:[])]),span=intervals(cuts,t=>eq(f(t),m.at(t)))
 vis=chart([[m.at,ink,R(k),6],[f,colors[1],'Keluarga pilihan',3]],cuts,x,span)
 result('Interval optimal',ranges(span),eq(y,d.r)?'Optimal pada bobot ini.':'Tidak optimal pada bobot ini.')
 more=bars([[F(h),y,colors[1]],[R(k),d.r,ink]])+desc(h)
 method+=' Bandingkan nilai keluarga dengan Rₖ pada setiap ruas. Tanda kurung biasa mengecualikan nol. Kurung siku mencakup ujung interval.'
 }
 }
 if(id==4){
 opts=ks();vis=graph(w,g)
 result('Maksimum · λ = '+(K.length-1),k+' lintasan',F(g))
 more=desc(g)+'<br><br><p>Hanya empat sisi keluar dari u. Setiap lintasan membutuhkan sisi keluar yang berbeda. Empat lintasan bebas sisi membuktikan batas ini tercapai.</p>'
 ctrl=btn('Tampilkan empat lintasan',"change('k',4)")
 method='Beri setiap sisi kapasitas satu. Setiap lintasan bebas sisi mengalirkan satu unit. Empat lintasan dan pemisah berukuran empat memberi batas bawah dan batas atas yang sama.'
 }
 if([7,8,9].includes(id)){
 opts=ks();method=response
 const stops=m.cuts.filter(t=>t>0),lines=[[m.at,teal,R(k),5]]
 if(id==7)lines.unshift(...m.list.map((p,i)=>[t=>Math.min(t*p.b,p.c),'#a4b2cf',i?'':'Keluarga',2]),[()=>m.A,red,'A',2])
 if(id==9){
 const t=m.threshold(q);x=t===Infinity?1:t
 lines.unshift([()=>q,red,'Target',2])
 result('Bobot minimum',t===Infinity?'Tidak tercapai':t==0?'Semua x > 0':num(t),`Nilai tanpa sisi ua₁ adalah ${num(m.A)}. Nilai saat x = 1 adalah ${num(m.at(1))}.`)
 ctrl=slider('q','Target q',.001,1,.001,[.06,.2,.25,.4]);more='<p>Jika q lebih besar dari A, pilih nilai q/b terkecil dari pasangan dengan c ≥ q dan q/b ≤ 1.</p>'
 }else{
 optimum();ctrl=weight(stops);more=list(stops.map((t,i)=>{let l=m.cuts[i];return [`${num(l)} – ${num(t)}`,eq(m.at(l),m.at(t))?'Tetap '+num(m.at(t)):'Naik · '+num(m.at(t)/t)+'x',`change('x',${t})`,x>l&&x<=t]}))
 }
 vis=chart(lines,uniq([...m.cuts,...m.list.map(p=>p.c/p.b)]),x)
 }
 if(id==10){
 let primes=[2,3,5,7,11,13,17].slice(0,r-1),Q=mul(primes),ds=[2*Q,...primes],step=590/r,art=''
 ds.forEach((v,i)=>{let l=40+step*i,h=l+step,u=(l+h)/2
 art+=line(l,225,h,225,teal,5)+line(l,225,u,87,colors[1],4)+line(u,87,h,225,colors[1],4)+dot(l,225,10,ink)+dot(h,225,10,ink)+dot(u,87,9,ink)+label(u,65,'1/'+v,colors[1],r>=6?13:18)+label(u,258,i?'1':'x',teal,22)})
 vis=svg(art,670,310,'Rantai segitiga')+legend([['Kekuatan cabang atas',colors[1]],['Cabang bawah',teal]])
 ctrl=slider('r','Banyak siklus',1,8,1)
 result('Banyak ruas pada konstruksi ini',2**r+' ruas',`${2**(r-1)} pasangan berbeda, masing-masing memberi satu ruas naik dan satu ruas tetap.`)
 more=`<p>Lintasan yang memakai x bebas memilih cabang atas atau bawah pada ${r-1} siklus berikutnya. Lintasan kedua mengambil cabang sisanya.</p><br><b>2 × 2${'⁰¹²³⁴⁵⁶⁷'[r-1]} = ${2**r}</b>`
 method=`Setiap cabang atas terdiri dari dua sisi dengan bobot yang tertera dan 1. Hasil kali ${r-1} bilangan prima pertama adalah Q = ${Q}. Pada siklus pertama, cabang atas berkekuatan 1/(2Q). Pilihan cabang memberi b berbeda karena faktorisasi prima tunggal. Semua bc = 1/(2Q²), sehingga setiap pasangan aktif sebelum x = 1.`
 }


 if(id==12){
 opts=ks()
 const start=solve(W,k),rho=dir?1.0001:.9999
 let rows=W.map((v,i)=>{
 let after=solve(W.with(i,v*rho),k)
 return {i,ok:!dir||v<1,after,hit:kind?JSON.stringify(start.opt)!=JSON.stringify(after.opt):!eq(start.r,after.r)}
 })
 vis=graph(W,[],e,rows.filter(t=>t.ok&&t.hit).map(t=>t.i))
 ctrl=`<div class="tools">${choice('dir',0,'Turun')+choice('dir',1,'Naik')+choice('kind',0,'Nilai')+choice('kind',1,'Keluarga')}</div>`
 const t=rows[e],show=u=>kind?u.opt.map(F).join(' / '):u.r.toFixed(7)
 result('Sisi '+E(e),!t.ok?'Sudah 1':t.hit?'Kritis':'Tidak kritis',t.ok?show(start)+' → '+show(t.after):'Bobot tidak dapat dinaikkan lagi.')
 more=list(rows.map(o=>[E(o.i),!o.ok?'Batas atas':o.hit?'Kritis':'Tetap',`change('e',${o.i})`,o.i==e]))
 method+=' Pada contoh ini, uji perubahan relatif 0.01% dari bobot awal. Bandingkan semua keluarga optimal sebelum dan sesudah perubahan. Sisi berbobot 1 dikecualikan dari pengujian kenaikan.'
 }
 if([14,15,16].includes(id)){
 opts=edgeSelect()+ks();ctrl=weight();method=response
 const detail=p=>`(${num(p.b)}, ${num(p.c)})`
 const pairs=id==14?m.pairs:m.keep
 if(id==14){
 const p=pairs[j];vis=graph(w,p?.g||[],e)
 result('Nilai terbaik tanpa '+E(e),'A = '+num(m.A),`${m.list.length} keluarga yang memakai sisi ini menghasilkan ${pairs.length} wakil.`)
 more=list(pairs.map((p,i)=>[name(p.i)+' · '+detail(p),num(Math.min(p.b*x,p.c)),`change('j',${i})`,i==j]))+`<p>${p?'Wakil · '+F(p.g):'Tidak ada keluarga yang memuat sisi ini.'}</p><br><b>${R(k)} = ${num(d.r)}</b>`
 }else{
 const subset=id==15?pairs:pairs.filter((_,t)=>t!=j),f=t=>m.at(t,subset)
 vis=chart([[m.at,ink,'Semula',7],[f,teal,id==15?'Reduksi':'Sesudah dihapus',3]],uniq([...m.cuts,...pairs.flatMap(o=>[m.A/o.b,o.c/o.b,...pairs.map(p=>p.c/o.b)])]),x)
 result(id==15?'Jumlah pasangan':'Selisih nilai',id==15?`${m.pairs.length} → ${pairs.length}`:num(d.r-f(x)),`Semula ${num(d.r)} · Sekarang ${num(f(x))}`)
 more=`<h3>A = ${num(m.A)}</h3>`+list((id==15?m.pairs:pairs).map((p,i)=>[detail(p),id==15?pairs.some(t=>t.i==p.i)?'Simpan':'Hapus':i==j?'Dihapus':'Hapus',id==15?null:`change('j',${i})`,id==16&&i==j]))+`<p>${id==15?'Batasi c hingga min(b,c). Singkirkan pasangan yang tidak melampaui A atau didominasi pasangan lain. Reduksi menjaga nilai, tetapi bisa menghilangkan informasi keluarga yang seri.':pairs.length?'Pilih pasangan untuk membandingkan.':'Tidak ada pasangan aktif untuk dihapus.'}</p>`
 }
 }
 if([18,19,20,21,25].includes(id)){
 const lo=id==25?m.threshold(.44):0
 const I=index(W,e,lo),rs=I.ms.map(t=>t.at(x)),z=I.at(x)
 method='Indeks I adalah jumlah semua Rₖ dari k = 1 sampai λ dibagi R₁. Pada setiap ruas bersama, perbandingan dua fungsi linear ini monoton atau tetap. Periksa seluruh batas ruas dan gabungkan interval yang mencapai maksimum.'
 if(id==18){
 vis=graph(w,solve(w,1).opt[0],e)
 result('Indeks I',num(z),`(${rs.map(num).join(' + ')}) / ${num(rs[0])}`)
 more=bars(rs.map((v,i)=>[R(i+1)+' / R₁',v/rs[0]]))
 }else{
 let pts=uniq([...I.cuts,...I.ms.flatMap(m=>m.cuts),...Array.from({length:301},(_,i)=>i/300)])
 vis=chart([[I.at,teal,'Indeks I']],pts,x,id==25?[[lo,1]]:I.span,1)
 if(id==19){
 result('Indeks pada x = '+num(x),num(z),`Saat x = ⅓, indeksnya ${num(I.at(1/3))}.`)
 more=list(rs.map((v,i)=>[R(i+1),num(I.ms[i].at(1/3))+' → '+num(v)]))+'<p>Saat x naik dari ⅓ ke 1, R₁ tumbuh lebih cepat secara relatif daripada jumlah seluruh Rₖ.</p>'
 }else if(id==21){
 result('Indeks pada '+E(e)+' = '+num(x),num(z),'Pilih sisi untuk melihat kenaikan terbaik yang mungkin.')
 more=list(W.map((v,i)=>{let u=index(W,i,v);return [E(i),'+'+num(u.best-u.at(v)),`change('e',${i});change('x',${u.span[0][1]})`,e==i]}))
 }else{
 if(id==20)opts=edgeSelect()
 result('Indeks maksimum',num(I.best),'Bobot optimal · '+ranges(I.span))
 more=`<p>Saat ini I = ${num(z)}${id==25?' dan R₂ = '+num(rs[1])+'. Pita hijau memenuhi target 0.44.':'. Warna hijau menandai bobot optimal.'}</p><br><div class="tools">${I.span.map(([l,h])=>choice('x',(l+h)/2,'Uji '+num((l+h)/2))).join('')}</div>`
 }
 }
 ctrl=id==25?weight([lo,.8,1],lo):id==21?(W[e]==1?'<p>Bobot sudah maksimum.</p>':weight([W[e],1],W[e])):id==19?weight([1/3,.5,.8,1],1/3):weight()
 }
 if(id==22){
 let u=solve(W,1).opt[0][0],z=solve(W,2),o=j?z.rows.find(t=>t.g.includes(u)):z.rows[0]
 vis=graph(W,o.g);ctrl=`<div class="tools">${choice('j',0,'Pasangan terbaik')+choice('j',1,'Wajib memakai '+name(u))}</div>`
 result('Kekuatan pasangan',num(o.y),'Target 0.44 belum terpenuhi.')
 more=bars(o.g.map(i=>[name(i),z.s[i]]))+'<p>Lintasan terkuat '+name(u)+' memakai beberapa sisi yang dibutuhkan lintasan lain. Jika lintasan ini dipilih, pendamping terbaik hanya mencapai 0.28.</p>'
 }
 if(id==23){
 let rows=W.map((v,i)=>[i,model(W,i,2).at(1)]).sort((a,b)=>b[1]-a[1])
 vis=graph(W.with(e,1),solve(W.with(e,1),2).opt[0],e)
 result('R₂ saat '+E(e)+' = 1',num(m.at(1)),m.at(1)>=.44?'Target tercapai.':'Di bawah 0.44.')
 more=list(rows.map(([i,v])=>[E(i),num(v),`change('e',${i})`,e==i]))
 method+=' Nilai R₂ tidak menurun ketika satu sisi diperkuat. Karena itu, uji setiap sisi pada batas atas 1.'
 }
 if([24,26].includes(id)){
 const h=m.threshold(.44),cut=id==24?5/9:7/9
 vis=chart([[()=>.44,red,'Target'],[m.at,teal,'R₂']],m.cuts,x,[[h,1]])
 ctrl=id==24?weight([.5,cut,h,.8,1],.5):weight([.5,h,cut,.9],.5,.9)
 result('R₂ · '+(d.r>=.44-1e-10?'Terpenuhi':'Belum terpenuhi'),num(d.r),d.opt.map(F).join('<br>'))
 more=`<h3>Bobot minimum ${E(e)}</h3><b>0.44 / ${num(.44/h)} ≈ ${num(h)}</b><br><br><p>${id==24?'R₂ baru naik setelah x melewati 5/9. Nilai 0.679 masih sedikit di bawah ambang. Gunakan 0.680 jika hanya tersedia tiga desimal.':'Keluarga berubah saat bd melewati 7/9. Syarat layanan masih terpenuhi sampai batas minimum di atas.'}</p>`
 method=response
 }
 if(id==27){
 const side=j?5:6,z=solve(W.with(side,x),2)
 vis=graph(W.with(side,x),z.opt[0],side)
 ctrl=`<div class="tools">${choice('j',0,'Perbaiki bv')+choice('j',1,'Perbaiki cd')}</div>`+slider('x','Bobot akhir',.5,1,'any',[.5,.7,1])
 result('R₂ · '+E(side),num(z.r),z.r>=.44-1e-10?'Target tercapai.':'Target belum tercapai.')
 more=bars([6,5].map(i=>[E(i),model(W,i,2).at(x)]))+'<p>Setiap percobaan berangkat dari ef = 0.8 dan bd = 0.5. Sisi lainnya di antara bv dan cd tetap berbobot 0.5.</p>'
 }
 if(id==28){
 vis=graph(W,solve(W,2).opt[0]);ctrl=btn('Jalankan pemeriksaan',"change('done',true)",true)
 if(state.done){
 const rows=verify(),bad=rows.reduce((a,o)=>a+o.bad,0)
 result('6.240 perbandingan',bad+' selisih',rows.every(o=>o.ref)?'Seluruh 12 nilai acuan cocok.':'Periksa nilai acuan.')
 more=list(rows.map((o,i)=>[['Awal','Penguatan ef','Gangguan bd','Pemulihan bv'][i],(o.n-o.bad)+' / '+o.n]))
 }else result('Rencana pemeriksaan','6.240 uji','4 keadaan × 13 sisi × 3 nilai k × 40 bobot.')
 method='Hitung langsung semua keluarga. Bandingkan dengan rumus satu pasangan per lintasan dan versi tereduksi, untuk x = j/40 dengan j = 1, …, 40. Toleransi absolut 10⁻¹⁰. Pemeriksaan numerik ini tidak membuktikan teorema.'
 }
 if(!drag){$('opts').innerHTML=opts;$('control').innerHTML=ctrl}
 else{$('val').textContent=num(state[$('slide').dataset.key]);$('control').querySelectorAll('.ctrl button').forEach(t=>t.classList.remove('on'))}
 $('visual').innerHTML=vis;$('answer').innerHTML=out;$('explain').innerHTML=more
 $('method').innerHTML=`<p>${method}</p><small>Rₖ menyatakan Rₖ<sup>Π</sup>(u,v). Bobot berada pada (0, 1]. Angka tampilan umumnya dibulatkan hingga lima desimal. Ujung grafik pada x = 0 menunjukkan limit kanan.</small>`

}
render()

})();