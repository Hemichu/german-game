"""Assemble web/: index.html from the v3 page, the audio and pronunciation maps, the offline file list and service worker.
Run: python3 tools/build.py   (after tools/strings.js, tools/tts.py and tools/pron.py)"""
import hashlib, json, os, re
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); W = os.path.join(ROOT, 'web')
S = json.load(open(f'{W}/strings.json'))
missing = [i for i in range(len(S)) if not os.path.exists(f'{W}/audio/{i}.mp3')]
assert not missing, f'{len(missing)} strings have no audio, e.g. {S[missing[0]]!r}'
open(f'{W}/au.js', 'w').write('const AU=' + json.dumps({t: f'audio/{i}.mp3' for i, t in enumerate(S)}, ensure_ascii=False) + ';\n')
open(f'{W}/pron.js', 'w').write('const PR=' + open(f'{W}/pron.json').read() + ';\n')

t = open(f'{ROOT}/v3-ref/tpl.html').read()
t = t.replace('url(data:font/woff2;base64,@@F400@@)', 'url(fonts/andika-latin-400-normal.woff2)').replace('url(data:font/woff2;base64,@@F700@@)', 'url(fonts/andika-latin-700-normal.woff2)')
t = re.sub(r'<script>\n\{\n@@DATA@@.*?</script>', '<script src="data.js"></script><script src="data2.js"></script><script src="pron.js"></script><script src="au.js"></script><script src="app.js"></script>', t, flags=re.S)
t = t.replace('<meta name="viewport" content="width=device-width,initial-scale=1">', '<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#ffd02e"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-192.png">')
t = re.sub(r'<meta name="claude:search"[^>]*>', '', t)
css = '''.road li.gh{padding:6px 0 0;min-height:0}.road li.gh h2{margin:8px 0 12px;background:var(--bg);position:relative;display:inline-block;padding-right:8px}
.gc{display:flex;flex-wrap:wrap;gap:4px;align-items:center;font-size:15px;margin:4px 0 8px}.gc b{width:100%}.gc span{width:26px;height:26px;border-radius:6px;display:grid;place-items:center;background:var(--soft);font-size:13px}.gc span.on{background:#1d7a43;color:#fff}
.rec{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:10px}.rec button{background:var(--soft)}.rec .on{background:var(--go);color:#fff}
canvas.pad{width:100%;height:auto;touch-action:none;background:var(--card);border:3px dashed var(--soft);border-radius:16px;display:block;margin-top:8px}
.kb{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}.kb button{min-width:44px;min-height:44px;padding:4px 10px;background:var(--soft);font-size:20px}
#ty,#wt{width:100%;font:inherit;font-size:22px;padding:10px 12px;border-radius:14px;border:3px solid var(--soft);background:var(--card);color:var(--ink)}
table.rep{width:100%;border-collapse:collapse;margin:10px 0}table.rep td{padding:8px;border-top:2px solid var(--soft)}
label.file{background:var(--card);border-radius:16px;padding:6px 14px;cursor:pointer}label.file input{max-width:200px}
.rt{min-width:150px;margin-right:6px;background:var(--soft);font-weight:700}
.pl{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.pl button{min-height:44px;font-size:16px}.pl .on{background:var(--ink);color:var(--bg);font-weight:700}
.pen{font-size:60px;line-height:1}.pics button{font-size:44px}.opts.pics{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.grid5{display:grid!important;grid-template-columns:repeat(5,1fr);gap:6px;max-width:380px;margin:auto}.grid5 button{aspect-ratio:1;font-size:28px;padding:0;min-height:44px}
.mem{display:grid!important;grid-template-columns:repeat(3,1fr);gap:8px}.mem button{min-height:84px;font-size:20px;line-height:1.2}.mem button:has(> b),.mem .ok{font-size:18px}.ok{background:#1d7a43!important;color:#fff!important}
.ra{background:var(--soft);border-radius:14px;padding:10px 12px;border:3px solid transparent;transition:border-color .2s}.ra.on{border-color:#c8102e;background:#fff}.ra p{margin:0;font-size:22px;line-height:1.6}
.ra .sc{font-size:34px;line-height:1.2;margin-bottom:4px}.w[data-say]{cursor:pointer;border-radius:6px}.w.hl{background:#ffd23f;box-shadow:0 0 0 3px #ffd23f}.sb{min-height:36px;padding:2px 10px;font-size:18px;vertical-align:middle}.noen .ra em{display:none}.ears button.go{background:var(--go);color:#fff}.ra em{display:block;font-size:16px;font-style:normal}'''
t = t.replace('</style></head>', css + '\n</style></head>', 1)
open(f'{W}/index.html', 'w').write(t)

json.dump({'name': 'German first steps', 'short_name': 'German', 'start_url': './', 'scope': './', 'display': 'standalone',
           'background_color': '#ffd02e', 'theme_color': '#ffd02e', 'description': 'German grades 1 and 2, offline, with Bo the badger.',
           'icons': [{'src': 'icon-192.png', 'sizes': '192x192', 'type': 'image/png'}, {'src': 'icon-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'any maskable'}]},
          open(f'{W}/manifest.webmanifest', 'w'), indent=1)
files = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'data.js', 'data2.js', 'pron.js', 'au.js', 'app.js',
         'fonts/andika-latin-400-normal.woff2', 'fonts/andika-latin-700-normal.woff2'] + [f'audio/{i}.mp3' for i in range(len(S))]
h = hashlib.sha1()
for f in files[1:]:
    h.update(open(f'{W}/{f}', 'rb').read())
cache = 'gfs-' + h.hexdigest()[:10]
json.dump({'cache': cache, 'files': files}, open(f'{W}/files.json', 'w'))
open(f'{W}/sw.js', 'w').write(f'''// Offline cache. A new build gets a new cache name; progress lives in localStorage/IndexedDB, which this never touches.
const CACHE={json.dumps(cache)},FILES={json.dumps(files)};
self.addEventListener('install',e=>e.waitUntil((async()=>{{const c=await caches.open(CACHE);
 // copy what an older cache already has, then fetch only what is missing; a failed download resumes on the next visit
 const have=new Set((await c.keys()).map(r=>new URL(r.url).pathname));
 for(const k of await caches.keys())if(k!==CACHE&&k.startsWith('gfs-')){{const o=await caches.open(k);for(const r of await o.keys()){{const p=new URL(r.url).pathname;if(!have.has(p)&&!/(index\\.html|\\.js|\\/)$/.test(p)){{const m=await o.match(r);if(m){{await c.put(r,m);have.add(p)}}}}}}}}
 const todo=FILES.filter(f=>!have.has(new URL(f,self.registration.scope).pathname));
 for(let i=0;i<todo.length;i+=24)await Promise.all(todo.slice(i,i+24).map(async f=>{{for(let t=0;t<3;t++){{try{{const r=await fetch(f,{{cache:'reload'}});if(r.ok){{await c.put(f,r);return}}}}catch(e){{}}}}throw new Error('download failed: '+f)}}));
 await self.skipWaiting()}})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{{for(const k of await caches.keys())if(k!==CACHE&&k.startsWith('gfs-'))await caches.delete(k);await self.clients.claim()}})()));
self.addEventListener('fetch',e=>{{if(e.request.method!=='GET')return;e.respondWith((async()=>{{const c=await caches.open(CACHE);
 const hit=await c.match(e.request,{{ignoreSearch:true}})||(e.request.mode==='navigate'?await c.match('index.html'):null);
 return hit||fetch(e.request)}})())}});
''')
size = sum(os.path.getsize(f'{W}/{f}') for f in files[1:] if os.path.exists(f'{W}/{f}'))
print(f'{len(S)} strings, {len(files)} files, {size/1e6:.1f} MB, cache {cache}')
