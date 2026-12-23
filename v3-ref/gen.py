import re
s=open('src.html').read()
svg=re.search(r'<svg viewBox="0 0 300 330".*?</svg>',s,re.S)[0]
road=re.search(r'<ol class="road">.*?</ol>',s,re.S)[0]
cheat=re.search(r'<div class="ch">.*?</div>\n</div>',s,re.S)[0]
base=s[:s.index('</style></head>')]
base=base.replace('content="A German learning game','content="A deep German grade 1 course as an offline game').replace('Also a phonics course','Has spoken audio, pronunciation help, sentence workshop, picture stories, rhymes and a final test. Also a phonics course')
L=lambda t,u,d:f'<li><a href="{u}">{t}</a> {d}</li>'
yt=lambda q:'https://www.youtube.com/results?search_query='+q.replace(' ','+')
G=[('Grade 1 (start to A1)',[
 L('Peppa Wutz',yt('Peppa Pig Deutsch Offizieller Kanal'),'Five-minute episodes about everyday life. Official German YouTube channel; also on Netflix in some countries.'),
 L('Die Sendung mit der Maus','https://www.die-maus.de','Short films and cartoons. Watch the wordless mouse clips first, then the “how is it made” films.'),
 L('Die Sendung mit dem Elefanten',yt('Die Sendung mit dem Elefanten'),'The slower, simpler sister show for small children.'),
 L('Songs: Alle meine Entchen, Bruder Jakob, Backe backe Kuchen, Hänschen klein',yt('Kinderlieder Alle meine Entchen mit Text'),'Old songs nearly every German child knows. Pick a version with the words on screen.'),
 '<li><b>Sport and AI:</b> read “Das Fußballspiel” and “Der kluge Roboter” in Stories. Real websites are still too hard here.</li>']),
('Grade 2 (about A1)',[
 L('Checker Tobi',yt('CHECKER WELT Checker Tobi'),'One question per show, lots to see. YouTube channel: CHECKER WELT.'),
 L('MiniKlexikon','https://miniklexikon.zum.de/wiki/Hauptseite','A children’s encyclopedia in very simple German. Look up Fußball, then your favourite animal.'),
 L('Nicos Weg A1','https://learngerman.dw.com/de/nicos-weg/c-36519687','Free video course from Deutsche Welle. Better for teens and adults.')]),
('Grades 3 and 4 (about A2)',[
 L('logo!','https://www.zdf.de/kinder/logo','Daily news for children, sport included.'),
 L('Löwenzahn',yt('Löwenzahn ZDFtivi'),'Nature and technology, told as a story.'),
 L('Klexikon','https://klexikon.zum.de','The full children’s encyclopedia: sports, robots, countries.'),
 L('Ohrka','https://www.ohrka.de','Free audio stories. Good for ears only.'),
 L('KI erklärt, SRF Kids News',yt('SRF Kids News Künstliche Intelligenz erklärt'),'AI in one short video. KI is the German word for AI.')]),
('Grades 5 and 6 (about B1)',[
 L('Wissen macht Ah!',yt('Wissen macht Ah'),'Fast, funny science questions.'),
 L('HanisauLand','https://www.hanisauland.de','Politics and history for children, with comics.'),
 L('KI in the bpb children’s lexicon','https://www.bpb.de/kurz-knapp/lexika/das-junge-politik-lexikon/577327/kuenstliche-intelligenz-ki/','What AI is and is not, in clear German.'),
 L('Sportschau','https://www.sportschau.de','Match reports. Pick a game you already watched.')]),
('High school (B2 to C1)',[
 L('Langsam gesprochene Nachrichten',yt('Langsam gesprochene Nachrichten DW'),'Real news, read slowly, with the text. B2 to C1.'),
 L('MrWissen2go',yt('MrWissen2go Geschichte'),'History and politics the way school teaches it.'),
 L('tagesschau','https://www.tagesschau.de','The main daily news.')])]
media=''.join(f'<div class="card"><h3>{a}</h3><ul>{"".join(b)}</ul></div>' for a,b in G)
html=base+'''
nav.tabs{display:flex;gap:8px;overflow-x:auto;padding:4px 0 10px;margin-top:14px}.tabs button{flex:none;font-weight:700}.tabs [aria-selected=true]{background:var(--ink);color:var(--bg)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}.wide{grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))}
.grid button{text-align:left;line-height:1.25;padding:10px 12px}.st{display:block;font-size:15px;letter-spacing:2px;color:var(--red)}
.pr{display:block;color:var(--syl);font-size:17px;font-weight:400}.nopr .pr{display:none}
a{color:var(--red);font-weight:700}ul{margin:0;padding-left:20px}li{margin-bottom:9px}label{display:flex;gap:12px;align-items:center;min-height:48px}input[type=checkbox]{width:26px;height:26px;flex:none;accent-color:var(--go)}
</style></head><body><main>
<section id="home">
<style>
.hero{display:grid;grid-template-columns:1.1fr 1fr;align-items:end;gap:8px}.hero svg{width:100%;max-height:300px;display:block}.hero>div{align-self:center}
.pack h3 span{font-size:27px;letter-spacing:.04em;display:block;line-height:1.25}.pack .row{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}.pack button{background:var(--soft)}summary::after{content:"Show";margin-left:auto;color:var(--red)}[open]>summary::after{content:"Hide"}summary{font-weight:700;min-height:44px;display:flex;align-items:center;cursor:pointer}.pack label{font-size:16px;line-height:1.4;padding:6px 0;border-top:2px solid var(--soft)}
.sw{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 0}.sw button{font-size:15px;min-height:44px;padding:6px 12px}
</style>
<div class="hero"><div><h1>German first steps</h1><p>Grade 1, from the very first letter. Short rounds with Bo the badger.</p><button class="go" id="next">Play</button><p style="margin-top:10px"><b id="tot">0</b> stars</p></div>'''+svg+'''</div>
<div class="sw"><button id="tpr"></button><button id="tau"></button></div>
<nav class="tabs" role="tablist"><button data-t="path">My path</button><button data-t="words">Words</button><button data-t="letters">Letters</button><button data-t="sent">Sentences</button><button data-t="stories">Stories</button><button data-t="watch">Watch and sing</button><button data-t="goal">Am I there?</button><button data-t="help">Help</button></nav>
<div data-tab="path"><h2>Your path through grade 1</h2><p>Start at Step 0 and go down. About 15 minutes a day, one or two weeks per step. The red button is always the next round. After Step 8, take the final test under “Am I there?”.</p>
<style>#path{margin-top:14px}#path details{background:var(--card);border-radius:18px;padding:4px 14px}#path li{padding-left:66px;padding-bottom:14px}#path li>b{width:56px;height:56px}#path li::marker{content:""}#path summary{line-height:1.25;padding:8px 0}#path small{font-weight:400}#path .grid{grid-template-columns:repeat(auto-fill,minmax(105px,1fr));margin:8px 0}#path .grid button{background:var(--soft);padding:8px 10px;overflow-wrap:anywhere}#path .grid .go,#path .grid .go .st{background:var(--go);color:#fff}#path .ok>b{background:#1d7a43;color:#fff}#path::before{left:21px}</style>
<style>.road{list-style:none;margin:0;padding:0;position:relative}.road::before{content:"";position:absolute;left:25px;top:20px;bottom:40px;width:14px;border-radius:9px;background:var(--ink)}.road li{position:relative;padding:0 0 18px 76px;min-height:82px;margin:0}.road li>b{position:absolute;left:0;top:0;width:64px;height:64px;border-radius:50%;display:grid;place-items:center;background:var(--card);border:5px solid var(--ink);font-size:20px}.road li.now>b{background:var(--go);color:#fff}.road p{margin:0 0 4px}</style><ol class="road" id="path"></ol></div><div data-tab="words"><h2>First words</h2><p>Every word set in one place.</p><div class="grid" id="sets"></div><h2>Tricky words</h2><p id="hardn"></p><button id="hard" class="go">Practise my mistakes</button></div>
<div data-tab="letters"><h2>Letters to stories</h2><p>Six packs, in the letter order of the Lola books. Syllables, Spell and Read use only letters you have met. Each pack ends with four steps outside the app. They get harder as you do.</p><div class="grid wide" id="packs"></div></div>
<div data-tab="sent"><h2>Sentence workshop</h2><p>One small idea at a time: see it, fill the gap, build the sentence. </p><div class="grid wide" id="work"></div></div>
<div data-tab="stories"><h2>Stories</h2><p>Longer stories with questions in German. Tap a line to hear it. </p><div class="grid wide" id="long"></div></div>
<div data-tab="watch"><h2>Watch, sing and read</h2><p>The step an app cannot do for you: hearing lots of real German. These links need internet. What is free or available depends on your country.</p>
<div class="card"><h3>15 minutes, three times</h3><p>Watch the same short clip three times. First just enjoy it. Then listen for five words you know. Then stop after a sentence and say it out loud.</p></div><h2>The bigger list, grade by grade</h2><p>Your step-by-step tasks are inside each pack, under Letters. This is what comes later.</p><div class="grid wide">'''+media+'''</div></div>
<div data-tab="goal"><h2>Am I done with grade 1?</h2><p>Take the test when most rounds have two stars. Then tick what you can do without help.</p><button class="go" id="exam">Final test: 25 questions</button><p id="exr" style="margin-top:10px"></p><div class="card" id="can"></div>
<h2>The road to high school in German</h2>
'''+road+'''
<p>Reading and writing can match a German child, grade by grade. Speaking and listening take longer: a German six-year-old has already heard German all day for years. Close that gap with real talk and the Watch and sing list.</p><p style="font-size:15px">Levels are a rough guide. Each school sets its own entry rules.</p></div>
<div data-tab="help"><h2>How to read the pronunciation</h2>
<style>.ch{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:14px}.ch table{width:100%;border-collapse:collapse}.ch td{padding:4px 6px 4px 0;vertical-align:top;border-top:2px solid var(--soft)}.ch td:first-child{font-weight:700}</style>
<div class="card"><p>The purple line is German written with English sounds, for example <b>ba-NAH-nuh</b>. Say the CAPITALS louder. It is close, not perfect, so trust the audio first.</p><div class="ch"><table><tr><td>kh</td><td>a soft scrape, like Scottish “loch”; lighter in “ich”</td></tr><tr><td>ü</td><td>say “ee” with round lips</td></tr><tr><td>ö</td><td>say “ay” with round lips</td></tr><tr><td>uh</td><td>a weak sound, like the end of “sofa”</td></tr></table><table><tr><td>igh</td><td>as in “high”</td></tr><tr><td>ow</td><td>as in “cow”</td></tr><tr><td>u, uu</td><td>short, as in “put”</td></tr><tr><td>ay</td><td>like “day” cut off before the y. Never “ee”: B is beh, not bee</td></tr><tr><td>ah, oh</td><td>long and steady</td></tr></table></div></div>
<h2>Cheat sheet</h2>'''+cheat+'''
<p style="margin-top:28px;font-size:15px">Letter order follows Einsterns Schwester, Erstlesen (the “Lola” books, Cornelsen Verlag). All exercises, stories, rhymes and drawings here are original. Independent practice, not a Cornelsen product. Voice: Thorsten, a free (CC0) computer voice.</p><button id="reset">Reset my stars</button></div>
</section>
<section id="game" hidden>
<style>
.top{display:flex;gap:12px;align-items:center;margin-bottom:14px}.top i{flex:1;height:14px;border-radius:9px;background:var(--card);overflow:hidden}.top i b{display:block;height:100%;background:var(--go);transition:width .3s}
#stage{text-align:center;max-width:540px;margin:auto}#stage .card{padding:20px 16px;margin-bottom:14px}
.pic{font-size:84px;line-height:1.2}.big{font-size:34px;line-height:1.25;font-weight:700;overflow-wrap:anywhere}.let{font-size:80px;line-height:1.1;font-weight:700}
.opts{display:grid;gap:10px}.opts.c3{grid-template-columns:repeat(3,1fr)}.opts button,.tiles button{font-size:20px;font-weight:700;min-height:58px;line-height:1.25}
.opts .ok{background:#1d7a43;color:#fff}.opts .no{background:#5d6078;color:#fff}.opts .bder{background:var(--der);color:#fff}.opts .bdie{background:var(--die);color:#fff}.opts .bdas{background:var(--das);color:#fff}.dim{opacity:.35}
.tiles{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}.slot{min-height:54px;border-bottom:4px dashed var(--ink);margin:10px auto;max-width:360px}
#fb{min-height:60px;margin:12px 0}.shake{animation:sh .3s}@keyframes sh{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
.nav{display:flex;gap:10px}.nav button{flex:1}.story{text-align:left;display:grid;gap:8px}.story button{background:var(--soft);text-align:left;font-size:20px;line-height:1.35}.story em{display:block;font-size:16px;font-style:normal}.noen .story em{display:none}
.ears{display:inline-flex;gap:8px;margin-top:8px}.ears button{background:var(--soft)}.ex{text-align:left}.ex p{font-size:20px;margin:12px 0 0}
</style>
<div class="top"><button id="quit" aria-label="Close and go back">Close</button><i><b id="bar"></b></i></div><div id="stage"></div>
</section></main>
<script>
{
@@DATA@@
const PR=@@PRON@@;
const AU=@@AUDIO@@;
@@APP@@
}
</script></body></html>'''
open('tpl.html','w').write(html)
