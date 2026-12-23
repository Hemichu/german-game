from playwright.sync_api import sync_playwright
JS='''async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),out=[];const ids=[...document.querySelectorAll('#path [data-p]')].map(e=>e.dataset.p);
for(const id of [...ids,'exam','hard']){const b=document.querySelector(`[data-p="${id}"]`)||document.getElementById(id);b.click();let n=0;for(;n<900;n++){const q=s=>document.getElementById(s);if(q('eh'))break;if(q('cn')){q('cn').click();continue}if(q('nx')){q('nx').click();continue}if(q('sh')){q('sh').click();q(Math.random()<.8?'ky':'kn').click();continue}
const L=[...document.querySelectorAll('.opts button,.tiles button')].filter(x=>!x.disabled&&x.style.visibility!=='hidden');if(!L.length){out.push('dead '+id);break}L[Math.random()*L.length|0].click()}
if(n>=900)out.push('stuck '+id);if(document.body.scrollWidth>innerWidth)out.push('wide '+id);(document.getElementById('eh')||document.getElementById('quit')).click()}
return [ids.length,out,document.getElementById('tot').textContent]}'''
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':844},offline=True);g=c.new_page();er=[]
    g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/German first steps.html')
    g.screenshot(path='q0.png')
    n=0
    def shot(sel,extra=None):
        global n
        n+=1;g.click(sel);
        if extra:extra()
        g.wait_for_timeout(400);g.screenshot(path=f'q{n}.png');g.click('#quit')
    def next_():
        while g.query_selector('#cn'):g.click('#cn')
    g.click('[data-t=words]');shot('#sets [data-p=s0]');g.click('[data-t=letters]');shot('[data-tab]:not([data-tab=path]) [data-p=p05]',next_);shot('[data-tab]:not([data-tab=path]) [data-p=p26]');shot('[data-tab]:not([data-tab=path]) [data-p=p58]')
    g.click('[data-t=sent]');shot('[data-tab]:not([data-tab=path]) [data-p=w8]');g.click('[data-t=stories]');shot('[data-tab]:not([data-tab=path]) [data-p=r7]');shot('[data-tab]:not([data-tab=path]) [data-p=r6]',next_)
    for i,t in enumerate(['watch','goal','help','letters']):
        g.click(f'[data-t={t}]');(t=='letters' and g.locator('[data-tab=letters] summary').first.scroll_into_view_if_needed());(t=='letters' and g.evaluate('scrollBy(0,500)'));g.screenshot(path=f'q{8+i}.png')
        if g.evaluate('document.documentElement.scrollWidth')>390:print('overflow',t)
    print('audio',g.evaluate('''async()=>{let ok=0,d=0;const s=[...document.scripts].find(x=>x.textContent.includes('const AU=')).textContent;const m=[...s.matchAll(/^"(.+?)":"([A-Za-z0-9+/=]{200,})"/gm)];const x=new AudioContext();for(const k of m){try{const b=Uint8Array.from(atob(k[2]),c=>c.charCodeAt(0));d+=(await x.decodeAudioData(b.buffer)).duration;ok++}catch(e){}}return[m.length,ok,d]}'''))
    print(g.evaluate(JS),er[:5])
