// Prints every spoken string as JSON. v3 strings first, in v3 order, so v3 audio files keep their numbers.
const fs=require('fs'),path=require('path'),W_=path.join(__dirname,'..','web');
const src=f=>fs.readFileSync(path.join(W_,f),'utf8').replace(/^const /gm,'var ');
eval(src('data.js'));eval(src('data2.js'));
const v3=JSON.parse(fs.readFileSync(path.join(__dirname,'..','v3-ref','strings.json'),'utf8'));
const o=new Set(v3),a=x=>x&&o.add(x),gap=g=>g[0].replace('__',g[1]).replace(/\s*\(.*?\)\s*$/,'').replace(/^[^A-Za-zÄÖÜ]+/,'');
R1X.concat(R2).forEach(r=>{r[2].forEach(l=>a(l[0]));r[3].forEach(q=>a(q[0]))});
S2.forEach(s=>s[1].forEach(x=>a(x[0])));
W2.forEach(w=>{w[2].forEach(x=>a(x[0]));w[3].forEach(g=>a(gap(g)));w[4].forEach(x=>a(x[0]))});
L1.concat(L2).forEach(l=>{l[2].forEach(a);l[3].forEach(q=>a(q[0]))});
EXAM.forEach(e=>{e[3].forEach(a);e[4].forEach(q=>a(q[0]))});
K2.forEach(k=>k.forEach(t=>a(t[1])));WR2.forEach(w=>a(w[1]));Y2.forEach(y=>a(y[0].join(' ')));
NOUNS.forEach(n=>{a(n.a+' '+n.s);if(n.p!=='-')a('die '+n.p)});
VERBS.forEach(v=>{v.f.forEach((f,p)=>a(vSay(p,f)));a(perfSay(v))});
for(let n=0;n<=100;n++)a(numWord(n));
console.log(JSON.stringify([...o]));
