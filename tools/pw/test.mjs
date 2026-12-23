// Offline end-to-end test: install online, go offline, reload, play EVERY round, check audio, backup + restore. Phone and desktop.
import { chromium } from 'playwright'; import fs from 'fs'; import http from 'http'; import path from 'path';
// tiny static server for web/ (localhost counts as a secure origin, so the service worker runs)
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
http.createServer((q, r) => { let f = decodeURIComponent(q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html'; const p = path.join('/app/web', path.normalize(f));
  fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); return } r.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' }); r.end(d) }) }).listen(8765);
const URL = process.env.URL || 'http://localhost:8765/', SHOTS = '/app/tools/pw/shots'; fs.mkdirSync(SHOTS, { recursive: true });
const PLAY = async ids => { const w = ms => new Promise(r => setTimeout(r, ms)), out = []; let rounds = 0;
  window.FAST = 1;
  for (const id of ids) { play(id); rounds++; let n = 0;
    for (; n < 1500; n++) { const q = s => document.getElementById(s); await w(0);
      if (q('eh')) { if (TP && q('en')) { q('en').click(); continue } break }
      if (q('cn')) { q('cn').click(); continue }
      if (q('nx')) { q('nx').click(); continue }
      const rt = [...document.querySelectorAll('#stage .rt')]; if (rt.length) { rt[Math.random() * rt.length | 0].click(); await w(80); continue }
      if (q('sh')) { q('sh').click(); q(Math.random() < .8 ? 'ky' : 'kn').click(); continue }
      if (q('ty') && !q('ty').disabled) { q('ty').value = Math.random() < .75 ? G.q[0].ty : 'falsch'; q('tyok').click(); continue }
      const L = [...document.querySelectorAll('.opts button,.tiles button')].filter(x => !x.disabled && x.style.visibility !== 'hidden');
      if (!L.length) { out.push('dead ' + id + ': ' + q('stage').innerText.slice(0, 90).replace(/\n/g, ' ')); break }
      const qq = G.q[0]; let b = L[Math.random() * L.length | 0];
      if (qq && Math.random() < .8) { const want = qq.b ? qq.b[document.querySelectorAll('#slot span').length] : qq.a, r = L.find(x => x.textContent === want); if (r) b = r }
      b.click() }
    if (n >= 1500) out.push('stuck ' + id);
    if (document.documentElement.scrollWidth > innerWidth + 1) out.push('too wide ' + id);
    const eh = document.getElementById('eh'); eh ? eh.click() : home() }
  return { rounds, out } };
let fail = 0;
for (const [name, viewport] of [['phone', { width: 390, height: 844 }], ['desktop', { width: 1280, height: 800 }]]) {
  const b = await chromium.launch(), c = await b.newContext({ viewport, acceptDownloads: true }), g = await c.newPage(), err = [];
  g.on('pageerror', e => err.push('pageerror: ' + e.message)); g.on('dialog', d => d.accept());
  await g.goto(URL); await g.click('[data-t=mine]');
  await g.waitForFunction(() => /Ready offline/.test(document.getElementById('off').textContent), null, { timeout: 180000 });
  console.log(`[${name}] online install:`, await g.textContent('#off'));
  await c.setOffline(true); await g.reload(); await g.waitForSelector('#path li', { state: 'attached' });
  const net = await g.evaluate(async () => { try { await fetch('https://example.com', { mode: 'no-cors' }); return 'ONLINE?!' } catch (e) { return 'network off' } });
  const au = await g.evaluate(async () => { let ok = 0, bad = []; for (const [t, u] of Object.entries(AU)) { try { const r = await fetch(u); if (r.ok && (await r.blob()).size > 500) ok++; else bad.push(t) } catch (e) { bad.push(t) } } return { ok, total: Object.keys(AU).length, bad: bad.slice(0, 5) } });
  console.log(`[${name}] after reload with ${net}: audio clips playable from the offline cache ${au.ok}/${au.total}`, au.bad.length ? au.bad : '');
  if (au.ok !== au.total) fail++;
  await g.click('[data-t=path]'); await g.screenshot({ path: `${SHOTS}/${name}-home.png` });
  const ids = await g.evaluate(() => [...new Set(['today', ...Object.keys(GAME), 'gF', ...order, 'exam', 'x1', 'x2', 'warm', 'hard', ...Object.keys(DR).map(k => 'd' + k), ...LI.map((_, i) => 'l' + i), ...S.map((_, i) => 's' + i), ...W.map((_, i) => 'w' + i), ...R.map((_, i) => 'r' + i)])]);
  for (const [id, shot] of [['dP2', 'drill'], [await g.evaluate(() => 'l' + (G2L + 1)), 'listen'], ['m1', 'write'], ['c9', 'check'], ['t0', 'talk'], ['dF2', 'art'], ['dM1', 'math'], ['dT1', 'trace'], ['gD', 'duel'], [await g.evaluate(() => 'r' + (G2R + 1)), 'story']]) {
    await g.evaluate(i => play(i), id); for (let k = 0; k < 2; k++) if (await g.$('#cn')) await g.click('#cn'); await g.screenshot({ path: `${SHOTS}/${name}-${shot}.png`, fullPage: true }); await g.evaluate(() => home()) }
  // read-along: tap Read to me, a sentence and a word must light up while the audio plays
  await g.evaluate(() => play('r0')); await g.click('[data-ra=""]');
  const lit = await g.waitForFunction(() => document.querySelector('#stage .ra.on') && document.querySelector('#stage .w.hl'), null, { timeout: 8000 }).then(() => true, () => false);
  const words = await g.evaluate(() => document.querySelectorAll('#stage .w[data-say]').length + '/' + document.querySelectorAll('#stage .w').length);
  console.log(`[${name}] read-along: word lit up ${lit}, tappable words ${words}`); if (!lit) fail++;
  await g.screenshot({ path: `${SHOTS}/${name}-readalong.png`, fullPage: true }); await g.click('[data-ra=x]'); await g.evaluate(() => home());
  const r = await g.evaluate(PLAY, ids);
  const st = await g.evaluate(() => ({ stars: Object.values(D.s).reduce((a, b) => a + b, 0), cards: Object.keys(D.g).length, srs: Object.keys(D.r).length, exams: D.e }));
  console.log(`[${name}] played ${r.rounds} rounds offline. Problems: ${r.out.length ? r.out.join(' | ') : 'none'}`); if (r.out.length) fail++;
  console.log(`[${name}] state: ${st.stars} stars, ${st.cards} green cards, ${st.srs} cards in spaced repetition, exams ${JSON.stringify(st.exams)}`);
  await g.click('[data-t=school]'); await g.screenshot({ path: `${SHOTS}/${name}-school.png`, fullPage: true });
  await g.click('[data-t=goal]'); await g.screenshot({ path: `${SHOTS}/${name}-goal.png`, fullPage: true });
  // backup -> wipe -> restore
  await g.click('[data-t=mine]'); const [dl] = await Promise.all([g.waitForEvent('download'), g.click('#bk')]); const file = `${SHOTS}/backup-${name}.json`; await dl.saveAs(file);
  await g.evaluate(() => { localStorage.clear(); D = fresh(); home() });
  await g.setInputFiles('#rs', file); await g.waitForTimeout(800);
  const back = await g.evaluate(() => Object.values(D.s).reduce((a, b) => a + b, 0));
  console.log(`[${name}] backup ${Math.round(fs.statSync(file).size / 1024)} KB; stars after wipe + restore: ${back} (before ${st.stars})`); if (back !== st.stars) fail++;
  await g.reload(); const kept = await g.evaluate(() => Object.values(D.s).reduce((a, b) => a + b, 0)); console.log(`[${name}] stars after another offline reload: ${kept}`);
  // second player: own empty progress, switching back keeps player 1's stars
  const pl = await g.evaluate(() => { document.querySelector('[data-pl="2"]').click(); const two = Object.keys(D.s).length; play('gS'); home(); document.querySelector('[data-pl="1"]').click(); return { two, one: Object.values(D.s).reduce((a, b) => a + b, 0) } });
  console.log(`[${name}] player 2 starts with ${pl.two} rounds done; back to player 1: ${pl.one} stars`); if (pl.two !== 0 || pl.one !== kept) fail++;
  console.log(`[${name}] page errors: ${err.length ? err.slice(0, 5).join(' | ') : 'none'}`); if (err.length) fail++;
  await b.close() }
console.log(fail ? `FAILED (${fail})` : 'ALL PASSED'); process.exit(fail ? 1 : 0);
