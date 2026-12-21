const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict')
const files=fs.readdirSync('.').filter(p=>/^\d\d-.*\.html$/.test(p)).sort()
assert.equal(files.length,64)
const katex=require('./katex.min.js')
for(let page=29;page<64;page++){
 const elements={},nav={},window={}
 const byId=id=>elements[id]??={innerHTML:'',value:''}
 const document={body:{dataset:{page}},getElementById:byId,querySelector:s=>s==='nav'?nav:null}
 const js=fs.readFileSync(files[page],'utf8').split('<script>').at(-1).split('</script>')[0]
 vm.runInNewContext(js.replace('const full=(1<<W.length)-1','$&;window.inspect={dp,W,P,K,full}'),{window,document,katex},{timeout:5000})
 assert.ok(byId('answer').innerHTML.includes('class="result"'),files[page])
 for(const id of ['answer','method','explain','visual','control']){
  const h=byId(id).innerHTML
  assert.doesNotMatch(h,/katex-error|NaN|undefined|\$/,files[page]+' '+id)
 }
 if(page===60){
  for(let j=0;j<4;j++){
   window.change('j',j)
   window.change('done',1)
   const summary=byId('answer').innerHTML.replace(/<annotation.*?<\/annotation>/g,'').replace(/<[^>]*>/g,'')
   console.log(summary)
   assert.ok(summary.startsWith('RM'+(j+1)+'0 selisih'))
   assert.ok(summary.includes([800,76,800,200][j]+' perbandingan'))
  }
 }
 if(page===46){
  const {dp,W,P,K,full}=window.inspect
  const score=P.map(p=>p.es.reduce((v,e)=>v*W[e],1))
  let checks=0
  for(let mask=0;mask<=full;mask++)for(let k=1;k<K.length;k++){
   const rows=K[k].filter(h=>h.every(i=>P[i].es.every(e=>mask>>e&1)))
   const val=h=>Math.min(...h.map(i=>score[i]))
   const best=Math.max(0,...rows.map(val))
   assert.ok(Math.abs(dp(W,k,mask).value-best)<1e-10)
   const opt=rows.filter(h=>Math.abs(val(h)-best)<1e-10)
   const t=dp(W,k,mask,P.length,best)
   assert.equal(t.value,opt.length)
   const keys=new Set(opt.map(h=>h.join()))
   for(let i=1;i<=t.value;i++)assert.ok(keys.delete(t.rank(i).h.join()))
   checks++
  }
  console.log(checks+' kombinasi himpunan sisi dan ukuran keluarga lulus.')
 }
}
console.log('35 halaman tambahan lulus.')
