
const n=id+1,fmt=num,math=s=>'$'+s+'$',range=(v,l,h)=>Math.max(l,Math.min(h,v))
const scale=(t,stops,lo=.001,hi=1)=>slider('x',t,lo,hi,'any',stops)
const chips=(key,values)=>`<div class="tools">${values.map((t,i)=>choice(key,i,t)).join('')}</div>`
const table=(rows,caption='')=>`<div class="matrix"><h3>${caption}</h3>${list(rows)}</div>`
const tag=(v,t)=>[t,num(v)],all=q=>q.map(F).join('<br>'),peak=z=>Math.max(0,...z)
const pairs=K[2],pickPairs=()=>select('a',pairs.map((h,i)=>[i,F(h)]),'Keluarga')
const bounds=(t,l,h,v)=>`<p>${t}</p>`+list([tag(l,'Batas bawah'),['Hasil langsung',num(v),null,true],tag(h,'Batas atas')])
const plot=(lines,cuts,x,band=[],floor=0)=>chart(lines,uniq([...cuts,...Array.from({length:151},(_,i)=>i/150)]),x,band,floor)
const snap=(z,y)=>z.map((v,i)=>[R(i+1),num(v)+' → '+num(y[i])])
const raw=(w,k)=>solve(w,k).r
function local(w,k){
 const z=solve(w,k),y=z.r
 const alpha=peak(z.rows.filter(o=>!eq(o.y,y)).map(o=>o.y/y))
 const beta=peak(z.opt.flatMap(h=>h.filter(i=>!eq(z.s[i],y)).map(i=>y/z.s[i])))
 const sets=z.opt.map(h=>{const weak=h.filter(i=>eq(z.s[i],y)),minus=weak.flatMap(i=>P[i].es);return [minus,weak.length===1?minus:[]]})
 const critical=(e,up)=>up?sets.some(t=>t[1].includes(e)):sets.every(t=>t[0].includes(e))
 return {alpha,beta,theta:Math.max(alpha,beta),sets,critical,z}
}
function span(h,w,e,k){
 const M=model(w,e,k),p=M.list.find(o=>o.g===h)
 const y=Math.min(...h.map(i=>solve(w,k).s[i]))
 const cuts=uniq([...M.cuts,...(p?[p.c/p.b,M.A/p.b,...M.keep.flatMap(o=>[o.c/p.b,p.c/o.b])]:[])])
 return intervals(cuts,t=>eq(p?Math.min(p.b*t,p.c):y,M.at(t)))
}
function chain(ratios,mask){
 const L=ratios.length,dx=560/L
 let body=''
 for(let i=0;i<L;i++){
 const a=40+dx*i,b=a+dx,c=(a+b)/2,flag=!!(mask&(1<<i)),up=colors[+flag],down=colors[1-flag]
 body+=line(a,164,c,66,up,5)+line(c,66,b,164,up,5)+line(a,164,c,262,down,5)+line(c,262,b,164,down,5)+dot(c,66,9,ink)+dot(c,262,9,ink)+dot(a,164,12,ink)+dot(b,164,12,ink)+label(c,34,num(ratios[i][0]),up,19)+label(c,300,num(ratios[i][1]),down,19)
 }
 return svg(body,640,326,'Kekuatan setiap cabang')+legend([['Lintasan pertama',blue],['Lintasan kedua',colors[1]]])
}
function dp(w,k,t,limit=P.length,threshold=null){
 const scores=solve(w,1).s,masks=P.map(p=>p.es.reduce((z,e)=>z|1<<e,0)),memo=new Map()
 function rec(i,j,mask){
  if(!j)return 1
  if(i<j)return 0
  const key=[i,j,mask].join()
  if(memo.has(key))return memo.get(key)
  const p=i-1,s=masks[p],v=scores[p],skip=rec(p,j,mask)
  const use=(s&mask)===s&&(threshold===null||v>=threshold-1e-10)?rec(p,j-1,mask^s):0
  let ans=threshold===null?Math.max(skip,Math.min(v,use)):skip+use
  memo.set(key,ans);return ans
 }
 const value=rec(limit,k,t)
 function rank(target){
 let h=[],trace=[],j=k,mask=t
 for(let i=limit;i>0&&j;i--){
 const skip=rec(i-1,j,mask)
 if(target<=skip){trace.push([name(i-1)+' · lewati',target+' ≤ '+skip]);continue}
 trace.push([name(i-1)+' · ambil',target+' − '+skip+' = '+(target-skip)])
 target-=skip;h.unshift(i-1);mask^=masks[i-1];j--
 }
 return {h,trace}
 }
 return {value,rec,rank,masks,scores}
}
const full=(1<<W.length)-1
if(n===30){
 const [u,v]=[[.8,.6],[1,1],[.5,.5]][j],lo=u*v,hi=Math.min(u,v)
 vis=svg(line(132,164,508,164,x>hi?red:blue,9)+dot(132,164,32,ink)+dot(508,164,32,ink)+label(132,171,'u','white',24)+label(508,171,'v','white',24)+label(132,98,math('\\sigma(u)='+u))+label(508,98,math('\\sigma(v)='+v))+label(320,130,math('\\mu(uv)='+num(x))),640,300)
 ctrl=scale('Bobot sisi',[lo,hi,1]);opts=chips('j',['0.8 dan 0.6','1 dan 1','0.5 dan 0.5'])
 result('Syarat minimum',x<=hi?'Terpenuhi':'Terlampaui',math('\\mu(uv)\\leq\\min\\{\\sigma(u),\\sigma(v)\\}'))
 more=bars([['Minimum',hi],['Hasil kali',lo],['Bobot sisi',x]])+'<p>Syarat hasil kali '+(x<=lo?'terpenuhi.':'tidak terpenuhi.')+' Dalam model PAS, kedua derajat titik sama dengan 1.</p>'
 method='Derajat keanggotaan titik menentukan batas bobot sisi. Penggabungan bobot sepanjang lintasan merupakan langkah terpisah.'
}
if(n===31){
 const min=P.map(p=>Math.min(...p.es.map(i=>w[i]))),top=peak(min)
 const best=min.map((v,i)=>eq(v,top)?i:-1).filter(i=>i>=0)
 vis=graph(w,[j?d.s.indexOf(peak(d.s)):best[0]],0)
 opts=chips('j',['Minimum','Produk']);ctrl=weight([.3,.32,1/3,.5])
 result('Lintasan terkuat',j?F(solve(w,1).opt.flat()):F(best),'Graf menyorot satu lintasan terbaik menurut aturan yang dipilih.')
 more=list([['Lintasan','Minimum · Produk'],...min.map((v,i)=>[name(i),num(v)+' · '+num(d.s[i]),null,j?eq(d.s[i],peak(d.s)):eq(v,top)])])
 method='Bandingkan $s_{\\min}(P)=\\min_{e\\in P}\\mu(e)$ dengan $s_\\Pi(P)=\\prod_{e\\in P}\\mu(e)$. Pada bobot 0.32, lintasan terkuatnya berbeda.'
}
if(n===32||n===33){
 const cost=v=>-Math.log2(v)
 ctrl=weight();let h=n===32?[a]:pairs[a];vis=graph(w,h,0);opts=n===32?pathSelect('a'):pickPairs()
 let y=Math.min(...h.map(i=>d.s[i]))
 result(n===32?'Panjang lintasan':'Panjang maksimum',num(cost(y)),math('2^{-'+num(cost(y))+'}\\approx '+num(y)))
 more=n===32?list(P[a].es.map(i=>[E(i)+' · '+num(w[i]),num(cost(w[i]))]))+'<p>Jumlah panjang sisi sama dengan negatif logaritma dari hasil kali bobot.</p>':list(d.rows.map(t=>[F(t.g),num(cost(t.y)),null,t.g===h]))
 method='Dengan basis dua, $-\\log_2 s_\\Pi(P)=\\sum_{e\\in P}-\\log_2\\mu(e)$. Karena urutan terbalik, maksimisasi minimum kekuatan menjadi minimisasi maksimum panjang.'
}
if(n===34){
 const bridge=j==1,tree=j==2
 let body=tree?line(40,164,320,164,blue,6)+line(320,164,600,164,blue,6):''
 for(let t=0;t<2&&!tree;t++){
 let l=40+t*280,h=l+280
 if(bridge&&t){body+=line(l,164,h,164,red,7);continue}
 for(let y of [70,258])body+=line(l,164,l+140,y,blue,5)+line(l+140,y,h,164,blue,5)+dot(l+140,y,10,ink)
 }
 if(!tree&&!bridge)body+=line(320,164,320,38,red,5)+dot(320,38,10,ink)
 for(let [x,t] of [[40,'u'],[320,'w'],[600,'v']])body+=dot(x,164,19,ink)+label(x,170,t,'white')
 vis=svg(body,640,320,'Rantai blok');ctrl=chips('j',['Cabang luar','Jembatan internal','Pohon'])
 result('Kapasitas',math('\\lambda='+(j?1:2)),j?'Semua lintasan harus melalui jembatan pada rantai.':'Jembatan di luar rantai tidak perlu dilalui.')
 more='<p>'+(j?'Tidak ada pasangan bebas sisi. Untuk bobot positif, indeks selalu 1.':'Pilih cabang atas pada kedua siklus, lalu cabang bawah untuk lintasan kedua. Keduanya boleh bertemu di w.')+'</p>'
 method='Pada kaktus terhubung, blok yang dilalui dari u ke v berupa siklus atau jembatan. Titik potong dapat dipakai bersama.'
}
if(n===35){
 const I=index(W,0)
 vis=table([['Bobot masukan',num(x)],['RM1 · Nilai',num(d.r)],['RM2 · Optimal',d.opt.map(F).join('<br>')],['RM3 · Wakil aktif',m.keep.length],['RM4 · Indeks',num(I.at(x))]],'Satu graf, satu perubahan')
 ctrl=weight([.1,2/9,5/9,.8,1]);result('Tujuan contoh','Maksimum '+math('I'),ranges(I.span))
 more=bars(I.ms.map((t,i)=>[R(i+1),t.at(x)]))
 method='RM1 menghitung nilai dan RM2 melacak struktur optimal. RM3 menyimpan informasi untuk perhitungan ulang. RM4 menggunakan semua nilai konektivitas untuk memilih bobot.'
}
if(n===36){
 const h=[0,3,4,5].slice(0,j)
 vis=graph(W,h);ctrl=chips('j',['0','1','2','3','4'])
 result('Aliran saat ini',j+' / 4',j<4?'Langkah berikutnya melalui '+name([0,3,4,5][j])+'.':'Empat sisi keluar dari u sudah terpakai.')
 more=desc(h)+'<p>Setiap sisi berkapasitas satu. Bobot graf tidak dipakai untuk menghitung kapasitas.</p>'
 method='Urutan augmentasi ini tidak memerlukan pembatalan aliran. Pada graf lain, jalur dalam jaringan residual dapat memakai arah balik. Nilai aliran menentukan kapasitas, bukan kekuatan keluarga.'
}
if(n===37){
 opts=edgeSelect()+ks();ctrl=chips('j',['Utuh','Tanpa '+E(e)])
 const valid=solve(W,k).rows.filter(o=>o.g.every(i=>!P[i].es.includes(e)))
 vis=graph(W,j?valid[0]?.g||[]:solve(W,k).opt[0],e)

 result(j?'Tanpa sisi pilihan':'Jaringan utuh',num(j?m.A:raw(W,k)),j&&!valid.length?'Tidak ada keluarga layak.':'Garis bersorot menandai sisi yang diuji.')
 more=bars([['Utuh',raw(W,k)],['A',m.A]])+'<p>'+valid.length+' keluarga tetap tersedia. Sisi yang dihapus masih ditandai sebagai acuan pada gambar.</p>'
 method='$A=R_{k,G-e}^{\\Pi}(u,v)$. Buang setiap lintasan yang memakai sisi terpilih dan optimalkan kembali.'
}
if(n===38){
 const p=m.list[a],z=m.list[b],fun=o=>t=>Math.min(o.b*t,o.c)
 opts=['a','b'].map((key,t)=>select(key,m.list.map((p,i)=>[i,F(p.g)]),t?'Oranye':'Biru')).join('')
 vis=chart([[fun(p),blue,F(p.g)],[fun(z),colors[1],F(z.g)]],[p.c/p.b,z.c/z.b],x)
 ctrl=weight();let dom=(s,t)=>s.b>=t.b&&s.c>=t.c
 result('Urutan koordinat',dom(p,z)&&dom(z,p)?'Sama':dom(p,z)?'Biru mendominasi':dom(z,p)?'Oranye mendominasi':'Tak sebanding','Kedua koordinat harus dibandingkan.')
 more=list([p,z].map(o=>['('+num(o.b)+', '+num(o.c)+')',num(fun(o)(x))]))
 method='Jika $b_1\\ge b_2$ dan $c_1\\ge c_2$, maka $\\min(b_1x,c_1)\\ge\\min(b_2x,c_2)$ untuk setiap x.'
}
if(n===39){
 const y=m.at(.1),z=m.at(x)
 opts=ks();ctrl=scale('Bobot akhir',[.1,.2,.6,1],.1)
 vis=chart([[t=>Math.min(1,y+Math.max(0,t-.1),Math.max(.1,t)*y/.1),colors[1],'Batas atas'],[m.at,blue,R(k)]],uniq([...m.cuts,.1,...Array.from({length:101},(_,i)=>i/100)]),x)
 result('Kenaikan',num(z-y),'Kenaikan bobot · '+num(x-.1))
 more=bounds('Nilai akhir',y,Math.min(1,y+x-.1,y*x/.1),z)
 method='Untuk $0\\lt x\\le y\\le1$, $0\\le R_k(y)-R_k(x)\\le y-x$ dan $R_k(y)\\le(y/x)R_k(x)$. Garis batas dipakai mulai 0.1.'
}
if(n===40||n===57){
 let u=Math.min(.9*x,.12),v=Math.min(.36*x,.3),best=Math.max(u,v),I=1+best/Math.max(.9*x,.3)
 if(n===40){
 vis=chain([[.9*x,.3],[1,.4]],j?2:0);opts=chips('j',['Sejajar','Bersilang'])
 result('Konektivitas dua lintasan',num(best),'Hasil kali kedua kekuatan sama, yaitu '+num(.108*x)+'.')
 more=list([['Sejajar',num(.9*x)+' · '+num(.12)],['Bersilang',num(.36*x)+' · '+num(.3)]])+bars([['Minimum sejajar',u],['Minimum bersilang',v]])
 method='Angka pada cabang adalah hasil kali bobot sisi cabang. $C=0.108$ dan $R_2=\\max\\{\\min(0.9x,0.12),\\min(0.36x,0.3)\\}$.'
 }else{
 const f=t=>1+Math.max(Math.min(.9*t,.12),Math.min(.36*t,.3))/Math.max(.9*t,.3)
 vis=plot([[f,blue,'Indeks']],[2/15,1/3,5/6],x,[[2/15,5/6]],1)
 result('Indeks',num(I),'Maksimum 1.4 pada $[2/15,5/6]$.')
 more=bars([['R₁',Math.max(.9*x,.3)],['R₂',best]])+'<p>Di antara ⅓ dan 5/6, kedua nilai naik dengan rasio tetap 0.4.</p>'
 method='Di siklus lain $p=0.4$, $q=1$, dan pada siklus pertama $c/b=1/3$. Ujung intervalnya $pc/(qb)$ dan $qc/(pb)$.'
 }
 ctrl=weight([.05,2/15,1/3,5/6,1])
}

if(n===41){
 const h=[1,4],y=Math.min(d.s[1],d.s[4]),weak=h.filter(i=>eq(d.s[i],y)),marks=j&&weak.length>1?[]:weak.flatMap(i=>P[i].es)
 vis=graph(w,[],-1,marks).replace('Sisi kritis','Sisi penentu')
 ctrl=weight([.4,5/9,.8]);opts=chips('j',['Penurunan','Kenaikan'])
 result('Keluarga '+F(h),j?'$W^+$':'$W^-$',marks.length?marks.map(E).join(', '):'Himpunan kosong')
 more=bars(h.map(i=>[name(i),d.s[i]]))+'<p>'+(weak.length===2?'Dua lintasan seri. Menguatkan satu sisi saja tidak dapat menaikkan minimum.':'Satu lintasan menentukan minimum.')+'</p>'
 method='Gabungkan semua sisi lintasan terlemah untuk $W^-$. Untuk $W^+$, ambil sisi lintasan terlemah tunggal, atau himpunan kosong jika ada lebih dari satu.'
}
if(n===42){
 const l=local(W,k),rho=x/W[e],inside=rho>l.theta&&rho*l.theta<1,up=rho>1
 opts=edgeSelect()+ks();ctrl=weight(uniq([W[e],W[e]*l.theta,W[e]/l.theta,1]).filter(t=>t>.001))
 vis=graph(w,g,e);result('Faktor pengali',math('\\rho='+num(rho)),inside?'Dalam batas jaminan lokal.':'Di luar jaminan. Nilai tetap dihitung langsung.')
 more=list([['$\\alpha$',num(l.alpha)],['$\\beta$',num(l.beta)],['$\\theta$',num(l.theta)],['Prediksi',inside?num(l.z.r*(l.critical(e,up)?rho:1)):'—'],['Hitung langsung',num(d.r)]])+'<p>'+all(d.opt)+'</p>'
 method='Ambil $\\alpha$ terbesar dari rasio nilai keluarga yang kalah terhadap nilai terbaik. Ambil $\\beta$ terbesar dari rasio nilai terbaik terhadap kekuatan anggota optimal yang lebih kuat. Dengan $\\theta=\\max(\\alpha,\\beta)$, jaminan berlaku saat $\\theta\\lt \\rho$ dan $\\rho\\theta\\lt 1$.'
}
if(n===43){
 let cuts=uniq([0,1,...K[2].flatMap(h=>span(h,W,0,2).flat()),...m.cuts]),active=K[2].filter(h=>span(h,W,0,2).length)
 const sets=t=>solve(setWeight(0,t),2).opt.map(F).sort().join('<br>')
 const events=cuts.slice(1,-1),t=events[j],l=sets(t-.00001),mid=sets(t),h=sets(t+.00001)
 vis=chart([[m.at,blue,'R₂']],cuts,t)
 ctrl=`<div class="tools">${events.map((v,i)=>choice('j',i,num(v))).join('')}</div>`
 result('Titik yang dipilih',l===mid&&h===mid?'Tanpa pergantian':'Ada pergantian',m.cuts.some(s=>eq(s,t))?'Kemiringan juga berubah.':'Kemiringan tetap.')
 more=list([['Di kiri',l],['Tepat di titik',mid],['Di kanan',h]])+`<p>${active.length} keluarga aktif dengan pasangan berbeda. Dua pergantian aktual, batas atas tiga.</p>`
 method='Kumpulkan ujung interval optimal dan titik patah. Pada contoh ini pergantian terjadi di 2/9 dan 5/9, sedangkan titik patah ada di 5/9 dan 5/6.'
}
if(n===44){
 const primes=[2,3,5,7,11].slice(0,r-1),Q=mul(primes),C=1/(2*Q*Q)
 let B=[1];for(let p of primes)B=B.concat(B.map(v=>v/p))
 B.sort((u,v)=>v-u)
 const stops=B.slice(1).map((v,i)=>C/(B[i]*v)),idx=Math.min(j,Math.max(0,stops.length-1)),t=stops[idx]||.5
 const scaleLog=y=>60+520*(Math.log(y/C)+1)/(Math.log(1/C)+2)
 vis=svg(line(40,151,600,151,ink,2)+stops.map((v,i)=>line(scaleLog(v),127,scaleLog(v),176,blue,3)+dot(scaleLog(v),151,idx===i?8:4,idx===i?red:blue)).join('')+label(320,225,'Skala logaritmik'),640,300,'Pergantian keluarga')
 opts=select('r',[1,2,3,4,5,6].map(v=>[v,v]),'Siklus')
 ctrl=stops.length?select('j',stops.map((_,i)=>[i,i+1]),'Titik pergantian'):'Satu keluarga'
 result('Jumlah pergantian',stops.length+' titik',math('2^{'+(r-1)+'}-1='+stops.length))
 more=stops.length?list([['$b_i$',num(B[idx])],['$b_{i+1}$',num(B[idx+1])],['$z_i$',math(t.toExponential(5).split('e').map((p,i)=>i?'10^{'+Number(p)+'}':p).join('\\times '))]])+'<p>Pada batas ini dua pembagian berurutan sama kuat.</p>':'<p>Tidak ada pergantian.</p>'
 method='Konstruksi halaman 11 memberi $C=1/(2Q^2)$. Urutkan hasil kali b secara menurun. Batasnya $z_i=C/(b_i b_{i+1})$. Semua batas pada konstruksi ini berada di dalam interval satuan.'
}
if(n===45||n===46){
 let w1=W.slice(),w2=W.slice()
 if(n===45)w2[1]=.5
 else{w2[9]=.2;w1[8]=w2[8]=x}
 const l=model(w1,0,2),h=model(w2,0,2),t=n===45?x:.1
 vis=chart([[l.at,blue,'Graf pertama',7],[h.at,colors[1],'Graf kedua',3]],uniq([...l.cuts,...h.cuts]),t)
 ctrl=scale(n===45?'Bobot ua₁':'Bobot ua₄',n===45?[.1,5/9,1]:[.2,2/3,1],n===45?.1:.2)
 result('Selisih pada ua₁ = '+num(t),num(l.at(t)-h.at(t)),n===45?'Bobot a₁w adalah 0.9 dan 0.5.':'Bobot a₄v adalah 0.3 dan 0.2. Sumbu mendatar tetap menunjukkan ua₁.')
 more=bars([['Graf pertama',l.at(t)],['Graf kedua',h.at(t)]])+'<p>'+(n===45?'Pada 0.1 kedua graf memilih keluarga yang sama. Saat bobot mencapai 1, hasilnya 0.3 dan 0.2.':'Semula kedua kurva bertumpuk. Pada ua₄ = 1 lintasan P₆ mengubah kurva pertama.')+'</p>'
 method=n===45?'Kedua graf semula mempunyai keluarga P₃ + P₅ dengan kekuatan 0.3 dan 0.2. Bobot yang berbeda berada di luar keluarga tersebut.':'Seluruh kurva dan keluarga optimal untuk satu sisi belum cukup meramalkan akibat perubahan sisi kedua. Pada grafik ini, garis tebal dan tipis berimpit ketika nilainya sama.'
}
if(n===47){
 const t=j?full^(1<<(j-1)):full,i=a+1,D=dp(W,k,t,i),mask=D.masks[a],ok=(t&mask)===mask
 const skip=D.rec(a,k,t),rest=ok?D.rec(a,k-1,t^mask):0,take=ok?Math.min(D.scores[a],rest):0
 opts=select('a',P.map((_,i)=>[i,name(i)]),'Tahap')+ks()
 ctrl=select('j',[[0,'Semua sisi'],...W.map((_,i)=>[i+1,'Tanpa '+E(i)])],'Tersedia')
 vis=table(Array.from({length:i+1},(_,l)=>['Tahap '+l,Array.from({length:k+1},(_,v)=>num(D.rec(l,v,t))).join('  ·  '),null,l===i]),'Kolom dari ukuran 0 sampai '+k)
 result('Nilai sel',num(D.value),ok?'Bandingkan dua cabang.':'Lintasan ini memakai sisi yang tidak tersedia.')
 more=list([['Tanpa '+name(a),num(skip)],['Kekuatan '+name(a),num(D.scores[a])],['Pendamping',ok?num(rest):'—'],['Dengan '+name(a),ok?num(take):'—']])+desc([a])
 method='Untuk $E(P_i)\\subseteq T$, ambil $F_j^i(T)=\\max\\{F_j^{i-1}(T),\\min(w_i,F_{j-1}^{i-1}(T\\setminus E(P_i)))\\}$. Jika tidak, gunakan cabang tanpa lintasan itu. Nilai awal untuk ukuran nol selalu satu.'
}
if(n===48){
 let good=d.s.map(t=>t>=d.r-1e-10),pts=P.map((_,i)=>[320+190*Math.cos(Math.PI*i/3),167+130*Math.sin(Math.PI*i/3)])
 vis=svg(d.opt.map(([a,b])=>line(...pts[a],...pts[b],blue,4)).join('')+pts.map(([x,y],i)=>dot(x,y,23,good[i]?ink:'#c5cfde')+label(x,y+6,name(i),good[i]?'white':ink)).join(''),640,334,'Graf kompatibilitas')+legend([['Lolos ambang',ink],['Pasangan optimal',blue]])
 ctrl=weight([.1,2/9,5/9,1]);result('Ambang R₂ = '+num(d.r),d.opt.length+' pasangan',all(d.opt))
 more=list(d.s.map((v,i)=>[name(i),num(v),null,good[i]]))
 method='Tiap titik mewakili satu lintasan. Pertahankan lintasan dengan kekuatan setidaknya R₂. Hubungkan dua yang bebas sisi. Setiap sisi graf hasil mewakili satu pasangan optimal.'
}
if(n===49){
 const D=dp(w,2,full,P.length,d.r),u=D.rank(j+1)
 vis=graph(w,u.h);ctrl=chips('j',['1','2','3','4'])
 result('Urutan ke-'+(j+1),F(u.h),'Total '+D.value+' keluarga optimal pada 5/9.')
 more=list(u.trace)+'<p>Kolom kanan melacak nomor urut yang tersisa.</p>'
 method='Hitung banyak keluarga dengan kekuatan minimal R₂. Pada tiap tahap, dahulukan kelompok tanpa lintasan terakhir. Bila nomor urut lebih besar, kurangi dengan ukuran kelompok itu dan ambil lintasan tersebut.'
}

if(n===50){
 let ys=[1,x,x*x],z=1+x+x*x
 vis=chain([[1,x]],0)
 vis=svg(ys.map((v,i)=>{let y=48+i*109;return line(56,157,320,y,colors[i],5)+line(320,y,584,157,colors[i],5)+dot(320,y,13,ink)+label(235,(157+y)/2-20,num(v))+label(405,(157+y)/2-20,1)}).join('')+dot(56,157,20,ink)+dot(584,157,20,ink)+label(56,163,'u','white')+label(584,163,'v','white'),640,315)
 ctrl=scale('Faktor',[.01,.5,1],.01)
 result('Indeks',num(z),math('1\\le I\\le3'));more=bars(ys.map((v,i)=>[R(i+1),v]))+'<p>Untuk tiga jalur paralel, indeks mencapai 3 tepat ketika semua sama kuat. Batas bawah 1 hanya didekati dalam contoh ini.</p>'
 method='Ketiga kekuatan adalah $1,x,x^2$. Semua positif sehingga indeks sama dengan satu hanya untuk satu lintasan bebas sisi maksimum.'
}
if(n===51||n===52){
 const I=index(W,0),l=.1,A=I.ms[0].A,B=peak(I.ms[0].pairs.map(p=>p.b)),t=A/B
 const cuts=I.cuts
 vis=plot([[I.at,blue,'Indeks']],cuts,x,I.span,1)
 if(n===51){
 ctrl=weight([.1,2/15,t,.7,1]);result('Titik peralihan',math('t=A_1/B_1=1/3'),'Indeks saat ini · '+num(I.at(x)))
 more=bars([['Tanpa ua₁',A],['Melalui ua₁',B*x]])+'<p>'+(x<t?'Penyebut tetap. Indeks tidak turun.':eq(x,t)?'Kedua kandidat seri.':'Penyebut mengikuti bobot. Indeks tidak naik.')+'</p>'
 method='Karena $R_1(x)=\\max(A_1,B_1x)$, sebelum peralihan semua suku mempunyai penyebut tetap. Sesudahnya gunakan sifat bahwa $R_k(x)/x$ tidak naik. Pita biru adalah daerah maksimum.'
 }else{
 ctrl=scale('Bobot akhir',[l,.3,.5,1],l)
 const delta=Math.abs(I.at(x)-I.at(l)),h=1-l/x
 result('Perubahan absolut',num(delta),'Indeks · '+num(I.at(l))+' → '+num(I.at(x)))
 more=bars([['Aktual',delta/3],['Batas lokal',h*(Math.max(I.at(l),I.at(x))-1)/3],['Batas umum',h]]).replace(/<b>[^<]*<\/b>/g,'')+list([tag(h*(Math.max(I.at(l),I.at(x))-1),'Batas lokal'),tag(3*h,'Batas umum')])
 method='Untuk bobot awal $x=0.1$ dan akhir $y$, $|I(y)-I(x)|\\le(1-x/y)(\\max(I(x),I(y))-1)\\le(1-x/y)(\\lambda-1)$. Batang menggunakan skala 0 sampai 3.'
 }
}
if(n===53){
 let targets=[[.3,.2,.12],[.45,.25,.15],[.6,.32,.15]][j],I=index(W,0),low=targets.map((v,i)=>I.ms[i].threshold(v)),L=Math.max(.1,...low),ok=L<=x+1e-10,t=ok?range(1/3,L,x):x
 opts=chips('j',['Ringan','Ketat','Mustahil']);ctrl=scale('Batas atas',[.3,.6,.8,1],.1)
 vis=plot([[I.at,blue,'Indeks']],I.cuts,t,ok?[[L,x]]:[],1)
 result('Bobot terpilih',ok?num(t):'Tidak layak',ok?'Indeks terbaik · '+num(I.at(t)):'Ada target yang melampaui kemampuan jaringan atau batas atas.')
 more=list(targets.map((q,i)=>[R(i+1)+' ≥ '+num(q),isFinite(low[i])?num(low[i]):'Mustahil']))+'<p>Kolom kanan adalah ambang tiap target. Batas bawah awal 0.1.</p>'
 method='Ambil $\\ell^\\star=\\max(\\ell,\\ell_1,\\ell_2,\\ell_3)$. Jika layak, pilih titik dalam interval yang paling dekat dengan ⅓. Pada grafik x menandai bobot pilihan atau batas atas bila tidak layak.'
}
if(n===54){
 const ys=[...K.slice(1).map((_,i)=>raw(W,i+1)),x].sort((a,b)=>b-a),I=ys.reduce((s,v)=>s+v,0)/ys[0]
 vis=table(ys.map((v,i)=>[R(i+1)+(eq(v,x)?' · sisi langsung atau seri':''),num(v),null,eq(v,x)]),'Urutan setelah penyisipan')
 ctrl=scale('Bobot uv',[.06,.12,.2,.3,1]);result('Indeks baru',num(I),'Maksimum tunggal di 0.3.')
 more=bars(ys.map((v,i)=>[R(i+1),v,eq(v,x)?colors[1]:blue]))
 method='Sisi uv membentuk satu lintasan bebas dari setiap lintasan lama. Urutkan x bersama 0.30, 0.20, 0.12, dan 0.06. Indeks menjadi $(x+0.68)/\\max(x,0.30)$.'
}
if(n===55){
 const weights=[.9,.4,.5,.8,x,.5],routes=[[5],[0,1],[2,3],[0,4,3],[2,4,1]],scores=routes.map(es=>mul(es.map(i=>weights[i])))
 const all=[...scores].sort((a,b)=>b-a)
 const vals=[0,0,0]
 for(let mask=1;mask<32;mask++){
  const ids=routes.map((_,i)=>i).filter(i=>mask>>i&1), edges=ids.flatMap(i=>routes[i])
  if(new Set(edges).size===edges.length)vals[ids.length-1]=Math.max(vals[ids.length-1],Math.min(...ids.map(i=>scores[i])))
 }
 const short=[.5,.36,.4],ok=x*.8<=.4+1e-10
 let points=[[65,165],[320,40],[320,290],[575,165]],body=''
 ;[[0,1],[1,3],[0,2],[2,3],[1,2],[0,3]].forEach(([i,j],l)=>{const [u,v]=points[i],[s,t]=points[j];body+=line(u,v,s,t,l===4?colors[1]:blue,4)+label((u+s)/2+(l===4?33:0),l===4?112:(v+t)/2-13,num(weights[l]))})
 vis=svg(body+points.map(([x,y],i)=>dot(x,y,19,ink)+label(x,y+6,['u','a','b','v'][i],'white')).join(''),640,330,'Graf lengkap empat titik')
 ctrl=scale('Bobot ab',[.25,.5,.6,1])
 result('Syarat lintasan menuju v',ok?'Terpenuhi':'Tidak terpenuhi','Dari a, bandingkan 0.4 dengan '+num(.8*x)+' melalui b.')
 more=list([['Nilai','Rumus singkat · Aktual'],...vals.map((v,i)=>[R(i+1),num(short[i])+' · '+num(v),null,!eq(short[i],v)])])+'<p>Kegagalan syarat belum tentu langsung mengubah hasil. Uji bobot 1.</p>'
 method='Pada graf lengkap empat titik ini, jalur dua sisi berkekuatan 0.36 dan 0.4, sedangkan uv berbobot 0.5. Periksa juga kedua lintasan tiga sisi dengan kekuatan $0.72x$ dan $0.2x$.'
}
if(n===56){
 const ratios=[.5,1/3,.25],rows=[0,1,2,3].map(mask=>{let p=mul(ratios.filter((_,i)=>mask&(1<<i))),q=mul(ratios.filter((_,i)=>!(mask&(1<<i))));return [p,q,Math.min(p,q)]})
 vis=chain(ratios.map(v=>[1,v]),j);ctrl=chips('j',['1','2','3','4'])
 result('Minimum relatif',num(rows[j][2]),j===3?'Optimal · $I=1+1/6=7/6$':'Pilih pembagian dengan minimum terbesar.')
 more=list(rows.map(([p,q,v],i)=>[num(p)+' · '+num(q),num(v),`change('j',${i})`,i===j]))
 method='Cabang kuat dinormalisasi menjadi satu. Cabang lemah mempunyai rasio 1/2, 1/3, dan 1/4. Pertukaran nama dua lintasan tidak mengubah nilai. Karena itu empat pembagian cukup.'
}
if(n===58){
 const h=solve(W,2).opt[0],interval=span(h,W,e,2),lo=m.threshold(.44),cur=W[e]
 opts=edgeSelect();ctrl=weight(uniq([cur,lo,...interval.flat()]).filter(t=>t>.001))
 vis=chart([[()=>.44,red,'Target'],[m.at,blue,'R₂']],m.cuts,x,interval)
 result('Keluarga semula',d.opt.some(u=>u===h)?'Tetap optimal':'Berganti',d.r>=.44-1e-10?'Layanan terpenuhi.':'Target belum tercapai.')
 more=list([['Semula',F(h)],['Optimal · pita biru',ranges(interval)],['Layanan',ranges([[lo,1]])],['Bobot awal',num(cur)],['R₂ saat ini',num(d.r)]])
 method='Setelah ef = 0.8, hitung interval optimal keluarga awal dengan membandingkan nilainya terhadap kurva maksimum. Cari ambang layanan secara terpisah. Batas nol tidak termasuk.'
}
if(n===59){
 let z=W.slice();if(j>0)z[0]=.8;if(j>1)z[11]=.5;if(j>2)z[6]=.7
 const l=local(z,2),marks=W.map((_,i)=>i).filter(i=>l.critical(i,false))
 vis=graph(z,[],-1,marks);ctrl=chips('j',['Awal','Penguatan','Gangguan','Pemulihan'])
 result('Kritis terhadap penurunan',marks.length+' sisi',marks.map(E).join(', '))
 more='<p>R₂ = '+num(l.z.r)+'</p>'+all(l.z.opt)+list([0,11,6,5].map(i=>[E(i)+' = '+num(z[i]),marks.includes(i)?'Kritis':'Tetap',null,marks.includes(i)]))
 method='Periksa apakah setiap keluarga optimal memiliki lintasan terlemah yang melewati sisi itu. Turunkan bobot sedikit untuk menafsirkan kekritisan lokal.'
}
if(n===60){
 const candidates=W.map((v,i)=>{let M=model(W,i,2),t=Math.max(v,M.threshold(x));return {i,t,cost:t-v}}).sort((a,b)=>a.cost-b.cost),valid=candidates.filter(t=>isFinite(t.cost)),u=valid[0]
 const best=valid.filter(t=>eq(t.cost,u.cost)),marks=best.map(t=>t.i)
 vis=graph(W,[],-1,marks).replace('Sisi kritis','Kenaikan minimum')
 ctrl=scale('Target',[.4,.44,.5,.55],.37,.65)
 result('Kenaikan terkecil',u?num(u.cost):'Tidak tercapai',marks.map(E).join(', ')||'Satu sisi saja tidak cukup.')
 more=valid.length?list(valid.map(t=>[E(t.i)+' · '+num(W[t.i])+' → '+num(t.t),num(t.cost),null,marks.includes(t.i)])):'<p>Turunkan target untuk melihat alternatif.</p>'
 method='Setelah gangguan bd = 0.5, hitung ambang untuk tiap sisi, kemudian kurangi bobot semula. Biaya di sini hanya menyatakan besar kenaikan. Sisi yang tidak mampu mencapai target disembunyikan dari daftar.'
}

if(n===61){
 ctrl=chips('j',['RM1','RM2','RM3','RM4'])+btn('Jalankan uji',"change('done',1)",true)
 let tests=[]
 if(state.done){
 for(let i=0;i<W.length;i++){
 const I=index(W,i);let count=0,bad=0
 for(let k=1;k<=4;k++){
 const M=I.ms[k-1],l=local(W,k)
 for(let y of j===1?[W[i]*.9999,W[i]*1.0001]:Array.from({length:20},(_,h)=>(h+1)/20)){
 if(y>1)continue
 const after=setWeight(i,y),z=solve(after,k)
 let pred
 if(j===0)pred=M.at(y)
 if(j===1)pred=l.z.r*(l.critical(i,y>W[i])?y/W[i]:1)
 if(j===2)pred=dp(after,k,full).value
 if(j===3){
 if(k!==1)continue
 const val=K.slice(1).reduce((s,_,k)=>s+raw(after,k+1),0)/z.r
 count++;if(!eq(I.at(y),val)||val>I.best+1e-10)bad++;continue
 }
 count++;if(!eq(pred,z.r))bad++
 }
 }
 tests.push([E(i),bad+' / '+count,null,bad>0,bad,count])
 }
 }
 vis=table(tests.length?tests:[['RM1','Selubung pasangan'],['RM2','Kekritisan lokal'],['RM3','Tabel dinamis'],['RM4','Indeks dan batas maksimum']],'Selisih / banyak uji')
 result('RM'+(j+1),tests.length?tests.reduce((s,t)=>s+t[4],0)+' selisih':'Siap diuji',tests.length?tests.reduce((s,t)=>s+t[5],0)+' perbandingan.':'Pilih RM dan jalankan pemeriksaan.')
 more='<p>Setiap hasil dibandingkan dengan enumerasi langsung pada graf contoh. Toleransi $10^{-10}$.</p>'
 method='RM1, RM3, dan RM4 memakai 20 bobot per sisi. RM2 memakai perubahan relatif 0.01% yang sah. Pengujian ini terpisah dari eksperimen berskala besar dalam PAS.'
}
if(n===62){
 opts=edgeSelect()
 const L=K.slice(1).map((_,i)=>local(W,i+1)),T=peak(L.map(l=>l.theta)),rho=x/W[e],up=rho>1
 const vals=L.map(l=>l.z.r),hit=L.map(l=>l.critical(e,up)),old=index(W,e).at(W[e]),now=index(W,e).at(x)
 const part=vals.reduce((s,v,i)=>s+(hit[i]!==hit[0]?v/vals[0]:0),0),pred=old+(hit[0]?1/rho-1:rho-1)*part
 ctrl=weight(uniq([W[e]*.99,W[e],W[e]*1.01,1]))
 vis=graph(w,[],e,[]).replace('Sisi kritis','Uji sisi '+E(e))
 vis=graph(w,solve(w,1).opt[0],e)
 result('Indeks aktual',num(now),T<rho&&rho*T<1?'Prediksi lokal · '+num(pred):'Di luar batas jaminan.')
 more=list([['$\\Theta$',num(T)],['$\\rho$',num(rho)],...vals.map((v,i)=>[R(i+1),num(v)+' → '+num(raw(w,i+1))])])
 method='Ambil $\\Theta=\\max_k\\theta_k$. Jika penyebut tetap, tambahkan $(\\rho-1)C$, dengan C jumlah rasio suku yang berubah. Jika penyebut berubah, kurangi $(1-1/\\rho)T$, dengan T jumlah rasio suku yang tetap. Gunakan hanya di dalam interval jaminan.'
}
if(n===63){
 const L=local(w,k),up=j%2,sets=L.sets.map(s=>s[up])
 const marks=W.map((_,i)=>i).filter(i=>{
 let a=sets.every(s=>s.includes(i)),b=sets.some(s=>s.includes(i))
 return (!up||w[i]<1)&&(j>=2?b&&!a:up?b:a)
 })
 opts=ks();ctrl=chips('j',['Nilai turun','Nilai naik','Keluarga · turun','Keluarga · naik'])+weight([.1,2/9,5/9,.8])
 vis=graph(w,[],-1,marks)
 result('Sisi kritis',marks.length+' sisi',marks.map(E).join(', ')||'Himpunan kosong')
 more=list(sets.map((s,i)=>[F(L.z.opt[i]),s.map(E).join(', ')||'∅']))
 method='Untuk nilai, gunakan irisan $W^-$ saat turun dan gabungan $W^+$ saat naik. Untuk perubahan himpunan keluarga optimal, ambil gabungan dikurangi irisan pada arah yang dipilih. Kenaikan hanya untuk bobot di bawah satu.'
}
if(n===64){
 const slopes=m.cuts.slice(1).map((h,i)=>{let l=m.cuts[i];return {l,h,b:(m.at(h)-m.at(l))/(h-l),c:m.at(h)}}).filter(o=>o.b>1e-9)
 const p=slopes[j]||slopes[0]
 opts=ks();ctrl=chips('j',slopes.map((_,i)=>'Ruas naik '+(i+1)))
 vis=chart([[m.at,blue,R(k)]],m.cuts,p?p.h:1,p?[[p.l,p.h]]:[])
 result('Pasangan terbaca',p?'('+num(p.b)+', '+num(p.c)+')':'Kurva tetap','Nilai awal A = '+num(m.A))
 more=list(slopes.map(o=>[num(o.l)+' – '+num(o.h),'('+num(o.b)+', '+num(o.c)+')',null,p===o]))
 method='Baca A dari limit kanan di nol. Setiap ruas naik mempunyai kemiringan b. Tinggi pada ujung kanan memberikan c setelah pemotongan. Daftar ini menentukan nilai kurva tanpa menyimpan semua keluarga.'
}
