import { chromium } from 'playwright'; import fs from 'fs'; import http from 'http'; import path from 'path';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.mp3': 'audio/mpeg' };
http.createServer((q, r) => { let f = decodeURIComponent(q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html'; const p = path.join('/app/web', path.normalize(f)); fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); return } r.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' }); r.end(d) }) }).listen(8765);
const b = await chromium.launch(), g = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage(); const err = []; g.on('pageerror', e => err.push(e.message));
await g.goto('http://localhost:8765/'); await g.waitForTimeout(500);
for (const x of ['x1', 'x2']) {
  const log = await g.evaluate(async x => { const w = ms => new Promise(r => setTimeout(r, ms)); play(x); const seen = []; for (let n = 0; n < 300; n++) { const q = s => document.getElementById(s); if (q('eh')) break; if (q('cn')) { q('cn').click(); continue } if (q('nx')) { q('nx').click(); continue }
    const rt = [...document.querySelectorAll('#stage .rt')]; if (rt.length) { seen.push('rate'); rt[0].click(); await w(50); continue }
    if (q('ty') && !q('ty').disabled) { q('ty').value = G.q[0].ty; q('tyok').click(); continue }
    const qq = G.q[0], L = [...document.querySelectorAll('.opts button,.tiles button')].filter(x => !x.disabled && x.style.visibility !== 'hidden'); if (!L.length) return 'dead ' + q('stage').innerText.slice(0, 100);
    const want = qq.b ? qq.b[document.querySelectorAll('#slot span').length] : qq.a; seen.push(qq.part); (L.find(x => x.textContent === want) || L[0]).click() }
    return { seen: seen.join(''), e: JSON.stringify(D.e), end: document.getElementById('stage').innerText.slice(0, 300) } }, x);
  console.log(x, log); await g.screenshot({ path: `/app/tools/pw/shots/exam-${x}.png`, fullPage: true }); await g.evaluate(() => home()) }
console.log('errors', err); await b.close(); process.exit(0);
