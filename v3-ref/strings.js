eval(require('fs').readFileSync('/home/claude/data.js','utf8').replace(/^const /gm,'var '));
const o=new Set(),a=x=>o.add(x);
P.forEach((p,i)=>{p.l.forEach(l=>a(l[3]+' '+l[2].replace(/[\[\]]/g,'')));p.w.forEach(w=>a(w[0]+' '+w[1].replace(/-/g,'')));p.s.forEach(s=>a(s[0]));p.t.forEach(t=>a(t[0]));T[i].forEach(t=>a(t[1]))});
S.forEach(s=>s[1].forEach(x=>a(x[0])));
W.forEach(w=>{w[2].forEach(x=>a(x[0]));w[3].forEach(g=>a(g[0].replace('__',g[1]).replace(/^[^A-Za-zÄÖÜ]+/,'')));w[4].forEach(x=>a(x[0]))});
R.forEach(r=>{r[2].forEach(l=>a(l[0]));r[3].forEach(q=>a(q[0]))});
Y.forEach(y=>a(y[0].join(' ')));
console.log(JSON.stringify([...o]));
