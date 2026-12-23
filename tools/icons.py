"""Draw icon-192.png / icon-512.png: Bo's face from the v3 page on the yellow background (Playwright screenshot)."""
import os, re
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
svg = re.search(r'<svg viewBox="0 0 300 330".*?</svg>', open(f'{ROOT}/v3-ref/tpl.html').read(), re.S)[0]
svg = svg.replace('viewBox="0 0 300 330"', 'viewBox="20 20 220 220"').replace('<g id="sweets"></g>', '')
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME') or None)
    for n in (192, 512):
        g = b.new_page(viewport={'width': n, 'height': n})
        g.set_content(f'<body style="margin:0;background:#ffd02e"><div style="width:{n}px;height:{n}px;display:grid;place-items:center"><div style="width:{int(n*.8)}px">{svg}</div></div></body>')
        g.screenshot(path=f'{ROOT}/web/icon-{n}.png'); g.close()
    b.close()
print('icons ok')
