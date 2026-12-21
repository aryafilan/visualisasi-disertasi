const fs=require('node:fs'), assert=require('node:assert/strict')
const {graphData,verify,eq}=Function(fs.readFileSync('engine.js','utf8')+';return {graphData,verify,eq}')()
const G=graphData(false),H=graphData(true)
assert.deepEqual(G.K.map(a=>a.length),[0,6,11,8,2])
const checks=verify()
assert(checks.every(o=>o.ref&&o.bad===0&&o.n===1560))
assert(eq(H.model(H.W,0,2).threshold(.44),.44/.648))
assert(eq(H.model(H.W.with(0,.8),11,2).threshold(.44),.44/.5832))
assert.deepEqual(G.solve(G.W.with(0,.1).with(8,1),2).opt,[[2,5]])
assert.equal(G.solve(G.W.with(0,2/9),2).opt.length,2)
let count=0
for(let e=0;e<G.W.length;e++){
 const I=G.index(G.W,e)
 for(let j=1;j<=100;j++){
  const x=j/100,w=G.W.with(e,x)
  const rs=I.ms.map((m,i)=>{
   let y=G.solve(w,i+1).r
   assert(eq(y,m.at(x))&&eq(y,m.at(x,m.pairs)));count++
   return y
  })
  assert(eq(I.at(x),rs.reduce((a,b)=>a+b)/rs[0]))
  assert(I.at(x)<=I.best+1e-10)
 }
}
console.log('Lulus:',count,'uji graf contoh, 6240 uji jaringan dan 12 nilai acuan.')
