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
