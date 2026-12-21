// Render initial content at build time for static previews.
const fs=require('node:fs'),vm=require('node:vm')
const extra=process.argv[2]==='extra', js=fs.readFileSync(extra?0:'app.js','utf8')
const result=[]
for(let page=extra?29:-1;page<(extra?Number(process.argv[3]):29);page++){
 const elements={},nav={}
 const byId=id=>elements[id]??={innerHTML:'',value:''}
 const document={body:{dataset:{page}},getElementById:byId,querySelector:s=>s==='nav'?nav:null}
 vm.runInNewContext(js,{katex:require("./katex.min.js"),document,window:{}},{timeout:3000})
 let html=byId('main').innerHTML
 for(const [id,el] of Object.entries(elements)){
  if(id!=='main'&&el.innerHTML)html=html.replace(new RegExp('(<[^>]+id="'+id+'"[^>]*>)'),m=>m+el.innerHTML)
 }
 if(!html.includes(page<0?'class="card"':'class="result"'))throw Error('Empty page '+page)
 result.push([nav.innerHTML||'',html])
}
const pair=require('./katex.min.js').renderToString('(b,c)',{output:'mathml'})
fs.writeFileSync('pair.mathml',pair)
process.stdout.write(JSON.stringify(result))