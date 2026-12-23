// Draw web/icon-192.png and icon-512.png: Bo from the v3 page on the yellow background.
import { chromium } from 'playwright'; import fs from 'fs';
const R = '/app', svg = fs.readFileSync(`${R}/v3-ref/tpl.html`, 'utf8').match(/<svg viewBox="0 0 300 330"[\s\S]*?<\/svg>/)[0].replace('viewBox="0 0 300 330"', 'viewBox="20 20 220 220"').replace('<g id="sweets"></g>', '');
const b = await chromium.launch();
for (const n of [192, 512]) { const g = await b.newPage({ viewport: { width: n, height: n } });
  await g.setContent(`<body style="margin:0;background:#ffd02e"><div style="width:${n}px;height:${n}px;display:grid;place-items:center"><div style="width:${Math.round(n * .8)}px">${svg}</div></div></body>`);
  await g.screenshot({ path: `${R}/web/icon-${n}.png` }); await g.close(); }
await b.close(); console.log('icons ok');
