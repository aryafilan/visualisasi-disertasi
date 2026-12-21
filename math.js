// Typeset mathematical runs only in text nodes of our own templates.
// Formula delimiters $...$ take precedence over short labels and numbers.
const texCache=new Map()
function tex(source){
 if(!texCache.has(source)){
  if(texCache.size>1400)texCache.clear()
  texCache.set(source,katex.renderToString(source,{output:'mathml',throwOnError:true,trust:false,strict:'error'}))
 }
 return texCache.get(source)
}
const mathAtom=String.raw`(?:R[₁₂₃₄ₖ]|P[₁₂₃₄₅₆]|[au]a[₁₂₃₄]|a[₁₂₃₄][wv]?|wa₂|u[abcdef]+v|uw|wv|u[ace]|[ace][bdf]|[bdf]v|ac|ce|bd|df|bc|[AIkQabcdefjuvwxqλ]|⅓|[0-9]+(?:\.[0-9]+)?(?:[x%]|[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)?)`
const expr=new RegExp(String.raw`\$([^$]+)\$|(?<![\p{L}\p{N}])(?:min\([^)]*\)|\([0-9. +]+\) / [0-9.]+|1/\(2Q²?\)|\(b, c\)|[\[(][0-9.]+, [0-9.]+[\])]|[+]?${mathAtom})(?: *(?:[×→=≥≤≈+/>]|–) *${mathAtom})*(?![\p{L}\p{N}])`,'gu')
function toLatex(s){
 return s.replace(/([₀-₉ₖ])/gu,d=>'_'+('0123456789k'['₀₁₂₃₄₅₆₇₈₉ₖ'.indexOf(d)]))
 .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/gu,a=>'^{' + [...a].map(c=>'0123456789-'['⁰¹²³⁴⁵⁶⁷⁸⁹⁻'.indexOf(c)]).join('')+'}')
 .replaceAll('⅓','\\frac{1}{3}').replaceAll('λ','\\lambda ').replaceAll('×','\\times ').replaceAll('→','\\to ').replaceAll('≈','\\approx ').replaceAll('≥','\\ge ').replaceAll('≤','\\le ').replaceAll('–','\\text{–}').replaceAll('%','\\%')
 .replace(/min\(([^)]+)\)/g,'\\min\\{$1\\}')
 .replace(/1\/\(2Q(\^\{2\})?\)/g,'\\frac{1}{2Q$1}')
 .replace(/\(([0-9. +]+)\) \/ ([0-9.]+)/g,'\\frac{$1}{$2}')
 .replace(/(R_\d|[jq]|[0-9.]+) *\/ *(R_\d|b|[0-9.]+)/g,'\\frac{$1}{$2}')
}
function mathText(text){return String(text).replace(expr,(s,explicit)=>tex(explicit||toLatex(s)))}
function typeset(html){
 return html.split(/(<[^>]+>)/g).map((s,i)=>i%2?s:mathText(s)).join('')
}
