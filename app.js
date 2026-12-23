const $=i=>document.getElementById(i),shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const rng=(a,b)=>Array.from({length:b-a},(_,i)=>a+i),today=()=>Math.floor(Date.now()/864e5),esc=t=>String(t).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
// grade 1 extras and grade 2 are appended to the grade 1 tables, never inserted, so v3 ids (s3, w2, r7 …) and saved stars keep their meaning
const G1R=R.length;R.push(...R1X);
const G2S=S.length;S.push(...S2);const G2W=W.length;W.push(...W2);const G2R=R.length;R.push(...R2);
const G2RX=R.length;R.push(...R2X);
const LI=[...L1,...L2,...L1X,...L2X],G2L=L1.length,G1LX=L1.length+L2.length,G2LX=G1LX+L1X.length,LGR=LI.map((_,i)=>i<G2L||(i>=G1LX&&i<G2LX)?1:2);
WR2.push(...WR2X);
// kinds 0-4 keep their numbers so saved stars still fit; KO is the order shown
const K=['Letters','Syllables','der die das','Read','Speak','Listen','Spell','Mini stories','Rhyme'],KO=[0,5,1,6,2,3,7,8,4],SO=[8,9,10,0,1,2,3,4,5,6,7,11,12,13,14,15,16,17,18,19,20,21,22,23,24],KEY='german-first-steps';
const CAN=['I can name every letter and say its sound.','I can read a new short sentence out loud.','I can write down easy words that I hear.','I can say my name, my age and where I come from.','I can ask for help, for the toilet and to hear it again.','I can count to 20.','I can talk about my family, my day and what I like for one minute.','I can follow a five-minute children’s cartoon roughly.'];
const CAN2=['I can say what I did yesterday: Ich habe … gespielt, ich bin … gegangen.','I can read a story of about 100 words and answer questions about it.','I can understand a one-minute recording with no text.','I can talk for one minute about my day.','I can write 5 to 8 sentences about my weekend.','I use plurals and den / einen right most of the time.','I can follow my teacher’s instructions in German.','I can tell the time and say the date.'];
const yt=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q),MK='https://miniklexikon.zum.de/wiki/Hauptseite';
// real-life steps per pack, getting harder: [kind, task, link text, link]. YouTube links are searches: they need internet.
const M=[
[['Sing','Hum along to “Alle meine Entchen”. Only listen for l, m and a.','Alle meine Entchen',yt('Alle meine Entchen Kinderlied mit Text')],['Watch','Two minutes of the mouse. There are no words, so just enjoy it.','Die Maus',yt('Die Maus Spots Sendung mit der Maus')],['Read','Find L, O, A and M on three packets in your kitchen.'],['Sport','Learn two words: der Ball (ball), das Tor (goal). Say them when you see a match.']],
[['Sing','“Bruder Jakob”. Join in on the ding, dang, dong.','Bruder Jakob',yt('Bruder Jakob Kinderlied mit Text')],['Watch','One Peppa Wutz episode, about 5 minutes. Count every “und”.','Peppa Wutz',yt('Peppa Pig Deutsch Offizieller Kanal')],['Read','Read all of Pack 2’s sentences out loud to someone.'],['Speak','Point at five things at home: Das ist …']],
[['Sing','“Backe, backe Kuchen”. Clap every b.','Backe, backe Kuchen',yt('Backe backe Kuchen Kinderlied mit Text')],['Watch','The same Peppa episode twice. Write down five words you know.','Peppa Wutz',yt('Peppa Pig Deutsch Offizieller Kanal')],['Sport','Three minutes of football with German commentary. Catch Ball and Tor.','Football in German',yt('Bundesliga Highlights deutscher Kommentar')],['Speak','Ask someone: Wo ist der Ball? They answer by pointing.']],
[['Sing','“Summ, summ, summ”, the bee song. Hear Biene with a long ee.','Summ, summ, summ',yt('Summ summ summ Bienchen summ herum mit Text')],['Watch','One Sendung mit dem Elefanten clip. Say in English what happened.','Der Elefant',yt('Die Sendung mit dem Elefanten')],['AI','KI is German for AI; say it kah-ee. Find one gadget at home that uses KI.'],['Speak','Say three things you have: Ich habe ein …']],
[['Sing','“Kommt ein Vogel geflogen”. Hear Vogel start with f.','Kommt ein Vogel geflogen',yt('Kommt ein Vogel geflogen mit Text')],['Watch','The first five minutes of Checker Tobi, German subtitles on. Pick an animal topic.','Checker Tobi',yt('Checker Tobi Tier Check ganze Folge')],['Read','Look up Löwe or Bär. Read only the first two sentences.','MiniKlexikon',MK],['Speak','Say three things you like: Ich mag …']],
[['Sing','“Hänschen klein”, all of verse one from memory.','Hänschen klein',yt('Hänschen klein Kinderlied mit Text')],['Watch','A whole Checker Tobi, in two halves. Tell someone three facts.','Checker Tobi',yt('Checker Tobi ganze Folge')],['Sport','Look up Fußball. Read one paragraph and underline what you know.','MiniKlexikon',MK],['AI','Watch a Maus film about robots. Catch Roboter, lernen and Computer.','Die Maus: Roboter',yt('Sendung mit der Maus Roboter Sachgeschichte')]]];
const TRY={s:['Greet the first person you see today in German.','Introduce yourself in the mirror, three lines.','Count the stairs next time you climb some.','Name the colour of ten things around you.','Show a family photo: Das ist mein …','Label five things on your desk with sticky notes.','Give someone three commands in German.','Say today and tomorrow in German every morning this week.','Spell your first name aloud as far as A to J goes.','Spell KIOSK, then OSLO.','Now spell your full name aloud.','Search “Tiere Lied” and sing along to one animal song.','Name everything on your plate at dinner.','Order your next drink in German.','Search “Kopf, Schulter, Knie und Fuß” and dance to it.','Say what you are wearing as you get dressed.','Read phone numbers aloud, two digits at a time.','Say today’s weather in one sentence.','Walk through your home and name each room.','Answer “Wie geht’s?” honestly tonight.','Act out six verbs and let someone guess.','Say an adjective, get the opposite back. Swap roles.','Ask one real question in German today.','Listen to any clip and count und, aber and nicht.','Tell your day in five sentences, out loud.'],
w:['Point at ten things: Das ist ein … / eine …','Say what you and two others are right now.','List three things you have and one your friend has.','Say what everyone in your house is doing.','Describe three objects without naming them: Er ist …','Interview someone with five questions.','Play the silly game: Das ist kein Hund, das ist …','Count things in pairs: zwei Bücher, zwei …','Look out of the window: Ich sehe einen …','Show your things: Das ist mein … / meine …','Hide a toy and give clues with auf, unter and in.','Say three things you can do and one you must do.'],
r:['Tell it back with your own lost thing.','Describe your first day at school in four sentences.','Write a shopping list in German.','Draw the story in four boxes. Tell it from the pictures.','Write your own day with three clock times.','Read it aloud with a sneezing voice.','Watch a goal and shout one German sentence about it.','Explain in one sentence why Robo is wrong.','Tell it from the bunny’s side.','Pick your own five words for tomorrow.']};
const doIt=id=>/^p/.test(id)?`Then try a step for Pack ${+id[1]+1}, listed under its rounds.`:TRY[id[0]]&&TRY[id[0]][+id.slice(1)];
// D: s stars, h mistakes, c ticks, o options, x best quick test, r spaced repetition {id:[box,dueDay]}, g green cards {step:date}, e exam results
// two players, each with their own progress. Player 1 keeps v3's storage key, so v3 progress carries over.
// D: s stars, h mistakes, c ticks, o options (n = name), x quick test, r spaced repetition {id:[box,dueDay]}, g green cards, e exams, b game bests, st streak
let PL=localStorage.getItem('gfs-player')||'1';const pkey=p=>p==='1'?KEY:KEY+':'+p;
const fresh=()=>({s:{},h:{},c:{},o:{},r:{},g:{},e:{},b:{},st:{}});
let D=fresh();const load=o=>{if(o&&o.s)D={...fresh(),...o}};
const loadPl=p=>{PL=p;D=fresh();try{load(JSON.parse(localStorage.getItem(pkey(p))))}catch(e){}};loadPl(PL);
const save=()=>{try{localStorage.setItem(pkey(PL),JSON.stringify(D))}catch(e){}};
const pdata=p=>p===PL?D:(()=>{try{return JSON.parse(localStorage.getItem(pkey(p)))||fresh()}catch(e){return fresh()}})();
const pname=p=>((pdata(p).o||{}).n)||(p==='1'?'Player 1':'Player 2');
const stars=n=>'★'.repeat(n||0)+'☆'.repeat(3-(n||0));
const packs=(i,ks)=>ks.map(k=>'p'+i+k);
const s2=i=>'s'+(G2S+i),w2=i=>'w'+(G2W+i),r2=i=>'r'+(G2R+i),l2=i=>'l'+(G2L+i);
// the path. g = what you can do afterwards, h = write by hand (also a writing-pad round hN), gr = grade, m = real-world tasks (grade 2)
const STEP=[
{gr:1,t:'Step 0: hello and the alphabet',g:'Greet someone, say your name, and say every letter’s German name.',h:'Write your name in big letters. Say each letter in German.',ids:['s0','s8','s9','s10','s1']},
{gr:1,t:'Step 1: your first words',g:'Read words like Oma and Salat, and your first two mini stories.',h:'Write L O A M I S T, big and small, then Oma, Mama, Salat.',ids:[...packs(0,KO),'s2']},
{gr:1,t:'Step 2: this is a …',g:'Name things around you, and say who you are.',h:'Write Ente, Nase, Opa. Then: Das ist Opa.',ids:[...packs(1,KO),'s3','s4','w0','w1','l3','dA1']},
{gr:1,t:'Step 3: I have, I play',g:'Say what you have and what you do, and ask where something is.',h:'Write Hund, Eis, Brot. Then: Der Hund will das Brot.',ids:[...packs(2,KO),'s11','s12','w2','w3','l0','dV1','r'+G1R]},
{gr:1,t:'Step 4: at school',g:'Understand your teacher, ask for help, and ask questions.',h:'Write Buch, Schule, Biene. Then: Ich habe ein Buch.',ids:[...packs(3,KO),'s5','s6','s22','w4','w5','l1','l5','dD1','r'+(G1R+1)]},
{gr:1,t:'Step 5: no, not me',g:'Say no, talk about more than one thing, and read ä, ö and ü.',h:'Write Tür, Löwe, Bär. Then: Die Tür ist grün.',ids:[...packs(4,KO),'s7','s13','s14','w6','w7','l2','dN1','r'+(G1R+2),'r'+(G1R+3)]},
{gr:1,t:'Step 6: the last letters',g:'Read any German word out loud, even one you do not know.',h:'Write Taxi, Fuß, Schnecke. Then a sentence of your own.',ids:[...packs(5,KO),'s15','s16','s23','w8','w9','l4','r'+(G1R+4)]},
{gr:1,t:'Step 7: talk about your life',g:'Tell your day, your feelings and the weather in full sentences.',h:'Write three sentences about today.',ids:['s17','s18','s19','s20','s21','s24','w10','w11','r'+(G1R+5)]},
{gr:1,t:'Step 8: real stories',g:'Read a whole story and answer questions about it in German.',h:'Write your own four-line story.',ids:rng(0,G1R).map(i=>'r'+i)},
{gr:2,t:'Step 9: in the classroom',g:'Follow your teacher, name school things, use plurals and do sums in German.',h:'Write five school things with der, die, das and their plurals.',ids:[s2(0),s2(1),s2(2),w2(0),r2(0),l2(0),'k0','m0','y0','dP2']},
{gr:2,t:'Step 10: what I did',g:'Tell what you did yesterday and at the weekend.',h:'Write three things you did yesterday.',ids:[w2(4),w2(5),w2(6),r2(3),l2(4),'k1','m1','dH2']},
{gr:2,t:'Step 11: football',g:'Talk about a match, players and goals, and say who has what.',h:'Write the score of a match and who scored.',ids:[s2(5),w2(1),r2(1),r2(5),l2(5),'k2','m2','y1']},
{gr:2,t:'Step 12: computers, robots and AI',g:'Say what you can, want and must do, and what a computer or an AI can do.',h:'Write three things a robot can do.',ids:[s2(6),w2(2),r2(2),r2(6),l2(6),'k3','m3','y2','dV2']},
{gr:2,t:'Step 13: my day and the clock',g:'Tell the time, the months and your day, with the verb in second place.',h:'Write your day with three clock times.',ids:[s2(3),s2(4),w2(3),w2(9),r2(8),l2(7),'k4','m4','y3','dN2']},
{gr:2,t:'Step 14: nature and how things grow',g:'Explain how a plant grows and compare animals.',h:'Write how a plant grows in four sentences.',ids:[s2(7),w2(8),r2(4),r2(12),r2(7),l2(2),'k5','m5','y4','y5','dA2']},
{gr:2,t:'Step 15: feeling ill, finding the way',g:'Say what hurts, say where things are, and use his and her.',h:'Write a get-well card.',ids:[s2(9),s2(8),w2(7),w2(11),r2(9),r2(15),r2(13),l2(1),'k6','m6','y6','dD2']},
{gr:2,t:'Step 16: stories and trips',g:'Read longer stories, tell others what to do and tell a whole trip.',h:'Write the story of a trip.',ids:[w2(10),r2(10),r2(11),r2(14),l2(3),'k7','m7','y7','dQ2']}];
// every step ends with a writing round (grade 1: the pad task; grade 2: mN above) and a step check that earns a green card
const r2x=i=>'r'+(G2RX+i),l1x=i=>'l'+(G1LX+i),l2x=i=>'l'+(G2LX+i);
[[2,[l1x(0)]],[3,[l1x(1)]],[6,[l1x(2)]],[7,[l1x(3)]],[9,['m8']],[10,[r2x(2),l2x(3),'m9']],[11,[r2x(1),l2x(0),'m10']],[12,[r2x(0),l2x(1),'m11']],[13,['m12']],[14,[r2x(3),l2x(2),'m13']],[15,[r2x(4),'m14']],[16,[r2x(5),'m15']]].forEach(([i,a])=>STEP[i].ids.push(...a));
[[3,['dT1']],[5,['dT1']],[7,['dS1']],[8,['dS1']],[10,['dS2']],[16,['dS2']],[2,['dF1']],[4,['dM1']],[6,['dM1']],[9,['dM2']],[12,['dF2']],[13,['dM2']]].forEach(([i,a])=>STEP[i].ids.push(...a));
[[0,[0,11]],[1,[1]],[2,[3]],[3,[2,9]],[4,[4]],[5,[5]],[6,[6,10]],[7,[7,8]],[9,[14,17]],[10,[12]],[11,[13]],[12,[18]],[13,[19]],[15,[15,16]]].forEach(([i,a])=>STEP[i].ids.push(...a.map(k=>'t'+k)));
STEP.forEach((s,i)=>{if(s.gr===1)s.ids.push('h'+i);s.ids.push('c'+i);if(s.gr===2)s.m=M2[i-9]});
const order=STEP.flatMap(s=>s.ids);
const DR={A1:'der die das: grade 1',A2:'der die das: grade 2',V1:'Verb forms: grade 1',V2:'Verb forms: grade 2',P2:'Plurals',H2:'hat or ist?',Q2:'Past words: gespielt',D1:'Dictation: grade 1',D2:'Dictation: grade 2',N1:'Numbers to 20',N2:'Numbers to 100',T1:'Trace and write: grade 1',S1:'Dictation: sentences grade 1',S2:'Dictation: sentences grade 2',M1:'Mathe: grade 1',M2:'Mathe: grade 2',F1:'Kunst: colours and shapes',F2:'Kunst: tap the shape'};
const SUBJ=[['Mathe','🔢',['dN1','dM1','dN2','dM2']],['Kunst','🎨',['dF1','dF2']],['Deutsch','📖',['dT1','dS1','dS2','dA1','dD1','dA2','dD2','dP2']],['Sport','⚽',['gP','gD','r'+(G2R+1),'r'+(G2R+5),'r'+(G2R+7),'r'+(G2RX+1),'t13']],['Musik','🎵',Y2.map((_,i)=>'y'+i)],['Sachunterricht','🌱',['r'+(G2R+4),'r'+(G2R+12),'l'+(G1LX+1),'l'+(G1LX+3)]]];
const GM={gP:'⚽ Penalty shootout',gR:'🤖 Robot directions',gF:'👂 Frau Wolf says',gM:'🃏 Memory pairs',gS:'⏱️ Speed round',gD:'⚔️ Penalty duel: 2 players'};
const label=id=>GM[id]?GM[id]:id==='hard'?'Tricky words':id==='exam'?'Quick test':id==='warm'?'Warm-up':id[0]==='x'?'Grade '+id[1]+' exam':id[0]==='c'?'👑 Boss: step check':id[0]==='d'?'🔁 '+DR[id.slice(1)]:id[0]==='l'?'👂 '+LI[+id.slice(1)][0]:id[0]==='t'?'💬 '+TALK[+id.slice(1)][0]:id[0]==='k'?'🎙️ Speak':/^[mh]\d/.test(id)?'✍️ Write':id[0]==='y'?'🎵 '+((Y2[+id.slice(1)]||[['Rhyme']])[0][0]).replace(/[,.!?]+$/,''):id[0]==='s'?S[+id.slice(1)][0]:id[0]==='w'?W[+id.slice(1)][0]:id[0]==='r'?R[+id.slice(1)][0]:'Pack '+(+id[1]+1)+', '+K[id[2]];

// audio: one MP3 file per string, fetched as a blob (plays from the offline cache on every browser); the device voice is only a fallback
const urls={};let player=null;
const stop=()=>{if(player){player.pause();player.onended=null;player=null}if(window.speechSynthesis)speechSynthesis.cancel()};
const say=(t,slow,done)=>{stop();const go=u=>{player=new Audio(u);player.preservesPitch=true;player.playbackRate=slow?.7:1;if(done)player.onended=done;const p=player.play();if(p)p.catch(()=>{})};
 if(AU[t]){if(urls[t])return go(urls[t]);fetch(AU[t]).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>go(urls[t]=URL.createObjectURL(b))).catch(()=>tts(t,slow,done));return}tts(t,slow,done)};
const tts=(t,slow,done)=>{if(!window.speechSynthesis){done&&done();return}const u=new SpeechSynthesisUtterance(t);u.lang='de-DE';u.rate=slow?.65:.9;if(done)u.onend=done;speechSynthesis.speak(u)};
const sayList=(a,slow)=>{let i=0;const nx=()=>{if(i<a.length)say(a[i++],slow,()=>setTimeout(nx,450))};nx()};
const auto=t=>{if(D.o.au!==0)say(t)};
const ear=t=>AU[t]?`<div><span class="ears"><button data-say="${t}">Hear it</button><button data-say="${t}" data-slow="1">Slowly</button></span></div>`:'';
const pr=t=>PR[t]?`<span class="pr">${PR[t].split(' ').map(w=>w.includes('-')?`<span style="white-space:nowrap">${w}</span>`:w).join(' ')}</span>`:'';
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('span[data-say]')){e.preventDefault();e.target.click()}});
let LIST=[];document.addEventListener('click',e=>{const ra=e.target.closest('[data-ra]');if(ra){if(ra.dataset.ra==='x'){raOff();stop()}else readAlong(ra.dataset.ra);return}const b=e.target.closest('[data-say]');if(b){if(RA)raOff();say(b.dataset.say,b.dataset.slow)}const l=e.target.closest('[data-list]');if(l)sayList(LIST,l.dataset.slow)});

// ---- portfolio: recordings and writing stay on this device (IndexedDB) ----
let dbp=null;const DB=()=>dbp||(dbp=new Promise((ok,no)=>{const r=indexedDB.open('german-first-steps',1);r.onupgradeneeded=()=>r.result.createObjectStore('port',{keyPath:'k'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}));
const put=o=>DB().then(db=>new Promise((ok,no)=>{const t=db.transaction('port','readwrite');t.objectStore('port').put(o);t.oncomplete=ok;t.onerror=()=>no(t.error)}));
const all=()=>DB().then(db=>new Promise((ok,no)=>{const r=db.transaction('port').objectStore('port').getAll();r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}));
// recorder: record, play me, play the model, record again. Every take is kept with its date.
let mr=null;
const recW=(id,model)=>`<div class="rec" data-id="${esc(id)}" data-m="${esc(model)}"><button class="rb">🎙️ Record me</button><button class="pb" hidden>▶ Me</button>${AU[model]?`<button data-say="${model}">▶ Model</button>`:''}</div>`;
document.addEventListener('click',async e=>{const b=e.target.closest('.rb,.pb');if(!b)return;const w=b.closest('.rec');
 if(b.classList.contains('pb')){stop();player=new Audio(w._url);player.play().catch(()=>{});return}
 if(mr&&mr.state==='recording'){mr.stop();return}
 if(!navigator.mediaDevices||!window.MediaRecorder){b.textContent='No microphone here';return}
 try{const st=await navigator.mediaDevices.getUserMedia({audio:true}),ch=[];mr=new MediaRecorder(st);mr.ondataavailable=x=>x.data.size&&ch.push(x.data);
  mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());const blob=new Blob(ch,{type:mr.mimeType||'audio/webm'});w._url=URL.createObjectURL(blob);w.querySelector('.pb').hidden=false;b.textContent='🎙️ Record again';b.classList.remove('on');
   put({k:w.dataset.id+'|'+Date.now(),pl:PL,id:w.dataset.id,t:w.dataset.m,d:new Date().toISOString(),kind:'rec',blob}).catch(()=>{})};
  stop();mr.start();b.textContent='⏹ Stop';b.classList.add('on')}catch(err){b.textContent='Microphone not allowed: allow it in the browser settings'}});
// writing pad: finger or pen on lined paper, optional faint letters to trace
const padW=g=>`<canvas class="pad" width="900" height="560" data-g="${esc(g||'')}" aria-label="Writing pad: write with your finger"></canvas><div class="nav"><button class="pclr">Clear</button></div>`;
function initPads(){document.querySelectorAll('canvas.pad').forEach(c=>{if(c._blank)return;const x=c.getContext('2d'),ink=getComputedStyle(document.body).color;
 const blank=()=>{x.clearRect(0,0,c.width,c.height);x.lineWidth=2;x.strokeStyle='rgba(128,128,170,.45)';[140,280,420].forEach(y=>{x.beginPath();x.moveTo(0,y);x.lineTo(c.width,y);x.stroke()});if(c.dataset.g){x.fillStyle='rgba(128,128,170,.28)';x.font=Math.min(230,Math.floor(1500/c.dataset.g.length))+'px Andika,sans-serif';x.fillText(c.dataset.g,24,420)}};
 blank();c._blank=blank;let on=false;const pt=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
 c.onpointerdown=e=>{on=true;c.setPointerCapture(e.pointerId);x.beginPath();x.moveTo(...pt(e));x.strokeStyle=ink;x.lineWidth=9;x.lineCap=x.lineJoin='round'};
 c.onpointermove=e=>{if(on){x.lineTo(...pt(e));x.stroke()}};c.onpointerup=c.onpointercancel=()=>on=false;
 const cl=c.nextElementSibling.querySelector('.pclr');if(cl)cl.onclick=blank})}
// German letters for typing on any keyboard
let lastIn=null;document.addEventListener('focusin',e=>{if(e.target.matches('input[type=text],textarea'))lastIn=e.target});
const kbd='<div class="kb">'+['ä','ö','ü','ß','Ä','Ö','Ü'].map(c=>`<button data-k="${c}" aria-label="type ${c}">${c}</button>`).join('')+'</div>';
document.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b||!lastIn||lastIn.disabled)return;const i=lastIn,p=i.selectionStart??i.value.length;i.value=i.value.slice(0,p)+b.dataset.k+i.value.slice(i.selectionEnd??p);i.focus();i.selectionStart=i.selectionEnd=p+1});

// ---- spaced repetition: right first time moves a card up a box (seen again later), wrong sends it back to box 0 ----
const GAP=[0,1,2,4,7,14,30,60];
const srs=(id,ok)=>{const r=D.r[id]||[0,0],b=ok?Math.min(r[0]+1,GAP.length-1):0;D.r[id]=[b,today()+(ok?GAP[b]:1)]};

const word=w=>w[1].replace(/-/g,''),full=w=>w[0]+' '+word(w),syl=w=>w[1].split('-').map((x,i)=>`<span class="${i%2?'s1':''}">${x}</span>`).join('');
const plain=l=>l[2].replace(/[\[\]]/g,''),art=(a,t)=>`<b class="${a}">${a}</b> ${t}`;
const pick=(a,not,n)=>shuf(a.filter(x=>x!==not)).slice(0,n);
// each maker returns one question: {id, h: prompt, ask, o: options, a: right answer, x: shown after, v: audio key, sk: skill r/l/w/g/s} or b: pieces in order, ty: text to type
const qL=(p,l)=>({id:'L'+plain(l),h:`<div class="pic">${l[4]}</div><div class="big">${l[2].replace(/\[.*\]/,'<span class="s1">__</span>')}</div><p>${l[5]}</p>`,ask:'Which letters are missing?',o:shuf([l,...pick(P[p].l,l,2)]).map(x=>x[0]),a:l[0],c:'c3',x:art(l[3],plain(l)),v:l[3]+' '+plain(l),sk:'g'});
const piece=(own,bank,n)=>shuf([...own,...shuf([...new Set(bank)].filter(x=>!own.includes(x))).slice(0,n)]);
const qB=(p,w)=>{const own=w[1].split('-');return{id:'B'+word(w),h:`<div class="pic">${w[2]}</div><p>${w[3]}</p>`,ask:'Tap the syllables in order.',b:own,t:piece(own,P[p].w.flatMap(x=>x[1].split('-')),own.length>2?1:2),j:'',x:art(w[0],syl(w)),v:full(w),sk:'w'}};
const qC=(p,w)=>{const own=[...word(w)];return{id:'C'+word(w),h:`<div class="pic">${w[2]}</div><p>${w[3]}</p>${ear(full(w))}`,ask:'Listen and spell it.',b:own,t:piece(own,P.slice(0,p+1).flatMap(q=>q.w.flatMap(x=>[...word(x).toLowerCase()])),2),j:'',x:art(w[0],word(w)),v:full(w),snd:1,sk:'w'}};
const qA=w=>({id:'A'+word(w),h:`<div class="pic">${w[2]}</div><div class="big">${word(w)}</div><p>${w[3]}</p>`,ask:'der, die or das?',o:['der','die','das'],a:w[0],c:'c3 art',x:art(w[0],word(w)),v:full(w),sk:'g'});
const qH=(set,w)=>({id:'H'+word(w),h:`<div class="big">What do you hear?</div>${ear(full(w))}`,ask:'Listen, then choose.',o:shuf([w,...pick(set,w,2)]).map(x=>x[2]+' '+x[3]),a:w[2]+' '+w[3],x:art(w[0],word(w)),v:full(w),snd:1,sk:'l'});
const qS=(s,blind)=>({id:(blind?'E':'S')+s[0],h:blind?`<div class="big">What did you hear?</div>${ear(s[0])}`:`<div class="big">${s[0]}</div>${ear(s[0])}`,ask:'What does it mean?',o:shuf(s.slice(1)),a:s[1],x:`<b>${s[0]}</b><br>${s[1]}`,v:s[0],snd:blind,sk:blind?'l':'r'});
const qW=(set,x,m)=>({id:'W'+x[0],h:m===2?`<div class="big">What do you hear?</div>${ear(x[0])}`:`<div class="big">${x[m?1:0]}</div>${m?'':ear(x[0])}`,ask:set.abc?(m===1?'Which letter has this name?':m?'Which letter is it?':'What is this letter called?'):m===1?'How do you say it in German?':'What does it mean?',o:shuf([x,...pick(set,x,2)]).map(y=>y[m===1||(set.abc&&m===2)?0:1]),a:x[m===1||(set.abc&&m===2)?0:1],x:`<b>${x[0]}</b> = ${x[1]}`,v:x[0],snd:m===2,sk:m===2?'l':'r'});
const qK=t=>({id:'K'+t[1],h:`<div class="big">${t[0]}</div>`,ask:'Say it out loud in German, then check.',k:1,x:t[1],v:t[1],sk:'s'});
const filled=g=>g[0].replace('__',g[1]).replace(/\s*\(.*?\)\s*$/,'').replace(/^[^A-Za-zÄÖÜ]+/,'');
const qG=g=>({id:'G'+g[0],h:`<div class="big">${g[0].replace('__','<span class="s1">____</span>')}</div><p>${g[g.length-1]}</p>`,ask:'Which word fits?',o:shuf(g.slice(1,-1)),a:g[1],x:`<b>${filled(g)}</b>`,v:filled(g),sk:'g'});
const qO=o=>{const own=o[0].replace(/[.!?]$/,'').split(' ');return{id:'O'+o[0],h:`<p style="font-size:21px">${o[1]}</p>`,ask:'Tap the words in order.',b:own,t:shuf(own),j:' ',x:`<b>${o[0]}</b>`,v:o[0],sk:'w'}};
const lines=(a,v)=>`<div class="story">${a.map(l=>`<button data-say="${l[0]}">${l[0]}${pr(l[0])}${l[1]?`<em>${l[1]}</em>`:''}</button>`).join('')}</div>`;
// read-along story: every sentence with a picture strip; "Read to me" plays the sentences in turn and lights up each word as it is spoken.
// ponytail: word times are estimated from word length (the voice gives no word times), so the light can run a little ahead or behind.
const PIC=(()=>{const m={};NOUNS.forEach(n=>{m[n.s]=n.e;if(n.p!=='-')m[n.p]=n.e});return{...m,...NAMES}})();
const scene=s=>[...new Set(toks(s).map(t=>PIC[t[1]]).filter(Boolean))].join(' ');
const raV=r=>`<div class="pic">${r[1]}</div><h3>${r[0]}</h3><p class="ears"><button class="go" data-ra="">▶ Read to me</button><button data-ra="1">🐢 Slowly</button><button data-ra="x">■ Stop</button></p><div class="story">${r[2].map(l=>`<div class="ra" data-s="${esc(l[0])}">${scene(l[0])?`<div class="sc" aria-hidden="true">${scene(l[0])}</div>`:''}<p>${l[2]?`<b>${l[2]}</b> `:''}${toks(l[0]).map(t=>`<span class="w"${AU[t[1]]?` role="button" tabindex="0" data-say="${esc(t[1])}"`:''}>${esc(t[0])}</span>`).join(' ')} <button class="sb" data-say="${esc(l[0])}" aria-label="Hear the sentence">🔊</button></p>${pr(l[0])}${l[1]?`<em>${l[1]}</em>`:''}</div>`).join('')}</div>`;
let RA=0;const raOff=()=>{RA++;document.querySelectorAll('#stage .ra.on,#stage .w.hl').forEach(x=>x.classList.remove('on','hl'))};
function readAlong(slow){raOff();const my=RA,rows=[...document.querySelectorAll('#stage .ra')];let i=0;
 const run=()=>{if(my!==RA)return;rows.forEach(r=>r.classList.remove('on'));if(i>=rows.length)return raOff();const r=rows[i],ws=[...r.querySelectorAll('.w')],cum=[];let t=0;ws.forEach(w=>cum.push(t+=w.textContent.length+2));
  r.classList.add('on');r.scrollIntoView({block:'center',behavior:'smooth'});say(r.dataset.s,slow,()=>{i++;setTimeout(run,window.FAST?0:400)});
  const tick=()=>{if(my!==RA||!r.classList.contains('on'))return;if(player&&player.duration){const f=player.currentTime/player.duration*t;ws.forEach((w,k)=>w.classList.toggle('hl',f>(cum[k-1]||0)&&f<=cum[k]))}requestAnimationFrame(tick)};tick()};run()}
const qT=(id,h,q,v)=>({id:'T'+id+q[0],h,ask:q[0]+(PR[q[0]]?pr(q[0]):''),o:shuf(q.slice(1)),a:q[1],x:q[1],v:AU[q[0]]?'':v,sk:'r'});
// listening with no text: play the piece, then answer. lst = the lines to play
const lisH=(t,e)=>`<div class="pic">${e}</div><h3>${t}</h3><p>No text here. Listen, as often as you like.</p><span class="ears"><button class="go" data-list="1">▶ Play</button><button data-list="1" data-slow="1">Slowly</button></span>`;
const qLi=(id,x,q)=>({id:'I'+id+q[0],h:lisH(x[0],x[1]),ask:q[0]+(PR[q[0]]?pr(q[0]):''),o:shuf(q.slice(1)),a:q[1],x:q[1],v:'',lst:x[2],sk:'l'});
// drills made from the noun and verb tables
const NN=g=>NOUNS.filter(n=>n.g<=g),NV=g=>VERBS.filter(v=>v.g<=g);
const qAn=n=>({id:'A'+n.s,h:`<div class="pic">${n.e}</div><div class="big">${n.s}</div><p>${n.en}</p>`,ask:'der, die or das?',o:['der','die','das'],a:n.a,c:'c3 art',x:art(n.a,n.s),v:n.a+' '+n.s,sk:'g'});
const uml=s=>s.replace(/^(.*)(Au|au|A|a|O|o|U|u)/,(m,p,v)=>p+{a:'ä',o:'ö',u:'ü',au:'äu',A:'Ä',O:'Ö',U:'Ü',Au:'Äu'}[v]);
const ALT={Wort:['Worte'],Mutter:['Muttern'],Tor:['Toren'],Stadion:['Stadions']}; // other real plurals: never offered as "wrong"
const qPl=n=>{const s=n.s,c=[s+'e',s+'en',s+'n',s+'er',s+'s',uml(s)+'e',uml(s)+'er',s].filter((x,i,a)=>x!==n.p&&a.indexOf(x)===i&&!(ALT[s]||[]).includes(x));
 return{id:'P'+s,h:`<div class="pic">${n.e}</div><div class="big">${art(n.a,s)}</div><p>${n.en}: more than one?</p>`,ask:'die …',o:shuf([n.p,...shuf(c).slice(0,2)]),a:n.p,x:`${art(n.a,s)} → <b class="die">die</b> ${n.p}`,v:'die '+n.p,sk:'g'}};
const qVb=(v,p)=>{const f=v.f[p];return{id:'V'+v.i+p,h:`<div class="big">${PRON[p]} …</div><p><b>${v.i}</b> = ${v.en}</p>`,ask:'Which form fits?',o:shuf([f,...shuf([...new Set(v.f)].filter(x=>x!==f)).slice(0,2)]),a:f,x:`<b>${vSay(p,f)}</b>`,v:vSay(p,f),sk:'g'}};
const qPf=v=>{const[a,...p]=v.pf.split(' ');return{id:'H'+v.i,h:`<div class="big">Er ___ ${p.join(' ')}.</div><p>${v.i} = ${v.en}</p>`,ask:'hat or ist?',o:['hat','ist'],a,x:`<b>${perfSay(v)}</b>`,v:perfSay(v),sk:'g'}};
const qPp=v=>{const[a,...p]=v.pf.split(' '),pp=p.join(' ');return{id:'Q'+v.i,h:`<div class="big">Er ${a} ___ .</div><p>(${v.i} = ${v.en})</p>`,ask:'Which past word?',o:shuf([...new Set([pp,v.i,v.f[2]])]),a:pp,x:`<b>${perfSay(v)}</b>`,v:perfSay(v),sk:'g'}};
const qDi=(n,g)=>({id:'D'+g+n.s,h:`<div class="big">Write what you hear.</div>${ear(n.a+' '+n.s)}<p>${g>1?'Write der, die or das too. Nouns start with a capital letter.':'Write only the word, without der, die or das.'}</p>`,ask:'Type it:',ty:g>1?n.a+' '+n.s:n.s,ci:g<2,x:art(n.a,n.s)+` <span>${n.e}</span>`,v:n.a+' '+n.s,snd:1,sk:'w'});
const qNm=(n,max)=>{const c=[n+1,n-1,n+10,n-10,n>9&&n%10?(n%10)*10+(n/10|0):n+2].filter((x,i,a)=>x>=0&&x<=max&&x!==n&&a.indexOf(x)===i);return{id:'N'+n,h:`<div class="big">What number do you hear?</div>${ear(numWord(n))}`,ask:'Choose the number.',o:shuf([n,...shuf(c).slice(0,2)]).map(String),a:String(n),x:`${n} = <b>${numWord(n)}</b>`,v:numWord(n),snd:1,sk:'l'}};
// school subjects: Mathe (sums, counting, word problems) and Kunst (colours, shapes) as drills, so they get spaced repetition like the rest
const near=a=>shuf([a+1,a-1,a+2,a-2,a+10,a-10].filter((x,i,l)=>x>=0&&x!==a&&l.indexOf(x)===i)).slice(0,2);
const qMa=(t,a,pic)=>({id:'M'+t+(pic?a:''),h:`${pic||''}<div class="big" style="font-size:22px">${t}</div>${pr(t)}${ear(t)}`,ask:'Choose the answer.',o:shuf([a,...near(a)]).map(String),a:String(a),x:`<b>${a}</b> = ${numWord(a)}`,v:t,snd:1,sk:'r'});
const shp=(f,col)=>`<svg viewBox="0 0 60 60" width="64" height="64" role="img" aria-label="${f}" fill="${col}" stroke="#222" stroke-width="2">${{Kreis:'<circle cx="30" cy="30" r="24"/>',Dreieck:'<polygon points="30,5 56,53 4,53"/>',Quadrat:'<rect x="7" y="7" width="46" height="46"/>',Rechteck:'<rect x="2" y="16" width="56" height="28"/>',Stern:'<polygon points="30,3 37,22 57,22 41,35 47,55 30,43 13,55 19,35 3,22 23,22"/>',Herz:'<path d="M30 54C-8 28 12 0 30 16C48 0 68 28 30 54Z"/>'}[f]}</svg>`;
const hex=c=>FARB.find(x=>x[0]===c)[1],fn=f=>f[0]+' '+f[1];
const KU={F1:()=>[...FARB.map(c=>({id:'FC'+c[0],h:`<div style="width:110px;height:110px;margin:auto;border-radius:20px;border:3px solid #222;background:${c[1]}"></div>`,ask:'Welche Farbe ist das?',o:shuf([c[0],...shuf(FARB.filter(x=>x!==c).map(x=>x[0])).slice(0,2)]),a:c[0],x:`<b>${c[0]}</b>`,v:c[0],sk:'r'})),
  ...FORM.map(f=>({id:'FF'+f[1],h:shp(f[1],hex(FARB2[f[1].length%5])),ask:'Welche Form ist das?',o:shuf([fn(f),...shuf(FORM.filter(x=>x!==f).map(fn)).slice(0,2)]),a:fn(f),x:`<b>${fn(f)}</b>`,v:fn(f),sk:'r'}))],
 F2:()=>FORM.flatMap(f=>FARB2.map(c=>{const me=shp(f[1],hex(c)),other=shuf(FORM.flatMap(g=>FARB2.map(d=>[g,d])).filter(([g,d])=>g!==f||d!==c)).filter(([g,d])=>g===f||d===c).slice(0,3).map(([g,d])=>shp(g[1],hex(d)));
  return{id:'FT'+f[1]+c,h:`<div class="big">🎨 Frau Wolf sagt …</div>${ear(formSay(f,c))}`,ask:'Tap the right shape.',o:shuf([me,...other]),a:me,c:'pics',x:`<b>${formSay(f,c)}</b>`,v:formSay(f,c),snd:1,sk:'l'}}))};
// writing: trace a word on the pad (self-check), and sentence dictation typed from the story audio
const qTr=n=>({id:'TR'+n.s,h:`<div class="big">${n.e} ${n.s}</div>${ear(n.a+' '+n.s)}${padW(n.s)}`,ask:'Trace the grey letters, then write the word once more by yourself.',k:1,pad:1,kq:'Did you write it neatly?',x:n.s,v:n.a+' '+n.s,sk:'w'});
const qDs=(t,g)=>({id:'DS'+t,h:`<div class="big">Write the sentence you hear.</div>${ear(t)}<p>${g>1?'Nouns start with a capital letter.':'Small or capital letters are both fine.'} You can leave out . , ! ?</p>`,ask:'Type it:',ty:t,ci:g<2,x:`<b>${t}</b>`,v:t,snd:1,sk:'w'});
const sents=(rs,max)=>[...new Set(rs.flatMap(r=>r[2].map(l=>l[0])))].filter(t=>AU[t]&&t.split(' ').length<=max);
const DQ={T1:()=>NN(1).filter(n=>n.s.length<=6).map(qTr),S1:()=>sents([...R.slice(0,G2R)],5).map(t=>qDs(t,1)),S2:()=>sents(R.slice(G2R),7).map(t=>qDs(t,2)),M1:()=>[...MA1.map(m=>qMa(...m)),...uniq(NN(1)).filter(n=>n.g===1&&n.p!=='-').flatMap(n=>rng(2,10).map(k=>qMa(cntSay(n),k,`<div style="font-size:34px;line-height:1.3">${n.e.repeat(k)}</div>`)))],M2:()=>MA2.map(m=>qMa(...m)),...KU,A1:()=>NN(1).map(qAn),A2:()=>NOUNS.filter(n=>n.g===2).map(qAn),V1:()=>NV(1).flatMap(v=>v.f.map((_,p)=>qVb(v,p))),V2:()=>VERBS.filter(v=>v.g===2).flatMap(v=>v.f.map((_,p)=>qVb(v,p))),P2:()=>NOUNS.filter(n=>n.p!=='-').map(qPl),H2:()=>VERBS.map(qPf),Q2:()=>VERBS.map(qPp),D1:()=>NN(1).map(n=>qDi(n,1)),D2:()=>NOUNS.filter(n=>n.g===2).map(n=>qDi(n,2)),N1:()=>rng(0,21).map(n=>qNm(n,20)),N2:()=>rng(0,101).map(n=>qNm(n,100))};
S.forEach(s=>{if(s[2])s[1].abc=1});
const every=()=>[...P.flatMap((p,i)=>[...p.l.map(l=>qL(i,l)),...p.w.flatMap(w=>[qB(i,w),qC(i,w),qA(w),qH(p.w,w)]),...p.s.flatMap(s=>[qS(s),qS(s,1)]),...T[i].map(qK)]),...S.flatMap(s=>s[1].map((x,i)=>qW(s[1],x,i%3))),...W.flatMap(w=>[...w[3].map(qG),...w[4].map(qO)])];
let ALLQ=null;const allQ=()=>ALLQ||(ALLQ=[...new Map([...every(),...Object.values(DQ).flatMap(f=>f())].filter(q=>!q.k).map(q=>[q.id,q])).values()]);
// drills: mistakes and due cards first, then new ones, then the rest
const drill=qs=>{const t=today(),w=q=>D.h[q.id]?0:D.r[q.id]&&D.r[q.id][1]<=t?1:D.r[q.id]?3:2;return shuf(qs).sort((a,b)=>w(a)-w(b)).slice(0,15)};

// build one round: {cards, q}. Free of screen work, so the step check and exams can reuse any round's questions.
function build(id){const g={cards:[],q:[]},n=+id.slice(1),c=id[0];
 if(id==='hard')g.q=shuf(allQ().filter(q=>D.h[q.id])).slice(0,12);
 else if(id==='warm'){const t=today();g.q=allQ().filter(q=>D.r[q.id]&&D.r[q.id][1]<=t).sort((a,b)=>D.r[a.id][1]-D.r[b.id][1]).slice(0,15);if(g.q.length<15)g.q.push(...shuf(allQ().filter(q=>D.h[q.id]&&!g.q.includes(q))).slice(0,15-g.q.length));g.q=shuf(g.q)}
 else if(id==='exam'){const p=()=>shuf(P.flatMap((p,i)=>p.w.map(w=>[i,w])));g.q=shuf([...shuf(P.flatMap((p,i)=>p.l.map(l=>qL(i,l)))).slice(0,4),...p().slice(0,4).map(x=>qC(...x)),...p().slice(0,4).map(x=>qA(x[1])),...p().slice(0,4).map(x=>qH(P[x[0]].w,x[1])),...shuf(P.flatMap(p=>p.s)).slice(0,5).map((s,i)=>qS(s,i%2)),...shuf(W.slice(0,G2W).flatMap(w=>w[3])).slice(0,4).map(qG)])}
 else if(c==='x')return exam(+id[1]);
 else if(c==='c')return check(n);
 else if(c==='d')g.q=drill(DQ[id.slice(1)]());
 else if(id==='gF'){const ps=uniq(NN(curGr()));g.q=shuf(ps).slice(0,10).map(n=>({id:'F'+n.s,h:`<div class="big">👂 Frau Wolf sagt …</div>${ear(tapSay(n))}`,ask:'Tap the right picture.',o:shuf([n,...pick(ps,n,3)]).map(x=>x.e),a:n.e,c:'pics',x:`<b>${tapSay(n)}</b>`,v:tapSay(n),snd:1,sk:'l'}))}
 else if(c==='t'){const t=TALK[n],who=w=>(PIC[w]||'🙂')+' '+(w==='Wolf'?'Frau Wolf':w)+':',pool=TALK.filter(x=>x[2]<=t[2]&&x!==t).flatMap(x=>x[3].filter(l=>l[0]==='Du').map(l=>l[1]));
  g.cards=[{h:raV([t[0],t[1],t[3].map(l=>[l[1],l[2],who(l[0])])]),v:'',en:1}];
  g.q=[...t[3].map((l,i)=>[t[3][i-1],l]).filter(([p,l])=>p&&l[0]==='Du'&&p[0]!=='Du').map(([p,l])=>({id:'U'+l[1],h:`<p><b>${who(p[0])}</b> ${p[1]}</p>${pr(p[1])}${ear(p[1])}`,ask:'What do you say?',o:shuf([l[1],...shuf(pool.filter(x=>x!==l[1])).slice(0,2)]),a:l[1],x:l[1]+`<br><span style="font-size:17px">${l[2]}</span>`,v:p[1],snd:1,sk:'l'})),
   ...shuf(t[3].filter(l=>l[0]==='Du')).slice(0,3).map(l=>qK([l[2],l[1]]))]}
 else if(c==='l'){const x=LI[n];g.lst=x[2];g.q=x[3].map(q=>qLi(id,x,q))}
 else if(c==='k'){const k=K2[n];g.cards=k.map(t=>({h:`<div class="big">${t[1]}</div>${pr(t[1])}<p style="font-size:20px">${t[0]}</p><p>Listen, record yourself, compare, record again.</p>${ear(t[1])}${recW('K'+t[1],t[1])}`,v:t[1]}));g.q=shuf(k).map(qK)}
 else if(c==='y'){const y=Y2[n],v=y[0].join(' ');g.cards=[{h:`<div class="big" style="font-size:25px">${y[0].join('<br>')}</div>${pr(v)}<p style="margin-top:12px">${y[1]}</p>${ear(v)}<p style="margin-top:12px">Clap the beat. Say it with the voice, then alone, then faster.</p>${recW('Y2'+n,v)}`,v}];g.q=[{id:'Y2'+n,h:`<div class="big" style="font-size:25px">${y[0].join('<br>')}</div>${ear(v)}`,ask:`What rhymes with ${y[2][0]}?`,o:shuf(y[2].slice(1)),a:y[2][1],x:`${y[2][0]} / ${y[2][1]}`,v:'',sk:'r'}]}
 else if(c==='s'){const s=S[n][1];g.cards=s.map(x=>({h:`<div class="big">${x[0]}</div>${s.abc?'':pr(x[0])}<p style="font-size:21px">${x[1]}</p>${ear(x[0])}`,v:x[0]}));const r=Math.random()*3|0;g.q=shuf(s).slice(0,10).map((x,i)=>qW(s,x,(i+r)%3))}
 else if(c==='w'){const w=W[n];g.cards=[{h:`<div class="ex"><h3>${w[0]}</h3><div>${w[1]}</div></div>${lines(w[2])}`,v:''}];g.q=[...shuf(w[3]).map(qG),...w[4].map(qO)]}
 else if(c==='r'){const r=R[n];g.cards=[{h:`${raV(r)}${r[4]?`<p style="font-size:14px">${r[4]}</p>`:''}`,v:'',en:1}];g.q=r[3].map(q=>qT(r[0],`<h3>${r[1]} ${r[0]}</h3>${lines(r[2].map(l=>[l[0]]))}`,q,''))}
 else if(c==='p'){const p=+id[1],k=+id[2],d=P[p];
  if(k===0){g.cards=d.l.map(l=>{const v=l[3]+' '+plain(l);return{h:`<div class="let">${l[0]}</div><p>${l[1]}</p><div class="pic">${l[4]}</div><div class="big"><span class="${l[3]}">${l[3]}</span> ${l[2].replace('[','<span class="s1">').replace(']','</span>')}</div>${pr(v)}<p>${l[5]}</p>${ear(v)}`,v}});g.q=shuf(d.l).map(l=>qL(p,l))}
  if(k===1)g.q=shuf(d.w.filter(w=>w[1].includes('-'))).slice(0,9).map(w=>qB(p,w));
  if(k===2)g.q=shuf(d.w).slice(0,10).map(qA);
  if(k===3)g.q=d.s.map(s=>qS(s));
  if(k===4){g.cards=T[p].map(t=>({h:`<div class="big">${t[1]}</div>${pr(t[1])}<p style="font-size:20px">${t[0]}</p><p>Listen, record yourself, compare, record again.</p>${ear(t[1])}${recW('K'+t[1],t[1])}`,v:t[1]}));g.q=shuf(T[p]).map(qK)}
  if(k===5){g.cards=d.w.map(w=>({h:`<div class="pic">${w[2]}</div><div class="big">${art(w[0],syl(w))}</div>${pr(full(w))}<p>${w[3]}</p>${ear(full(w))}`,v:full(w)}));g.q=[...shuf(d.w).slice(0,7).map(w=>qH(d.w,w)),...shuf(d.s).slice(0,3).map(s=>qS(s,1))]}
  if(k===6)g.q=shuf(d.w).slice(0,7).map(w=>qC(p,w));
  if(k===7)g.q=d.t.flatMap(t=>t[2].map(q=>({...qT(t[0],`<div class="story"><button data-say="${t[0]}">${t[0]}${pr(t[0])}</button></div>`,q,t[0]),x:q[1]+`<br><span style="font-size:17px">${t[1]}</span>`})));
  if(k===8){const y=Y[p],v=y[0].join(' ');g.cards=[{h:`<div class="big" style="font-size:27px">${y[0].join('<br>')}</div>${pr(v)}<p style="margin-top:12px">${y[1]}</p>${ear(v)}<p style="margin-top:12px">Clap the beat. Say it with the voice, then alone, then faster.</p>`,v}];g.q=[{id:'Y'+p,h:`<div class="big" style="font-size:27px">${y[0].join('<br>')}</div>${ear(v)}`,ask:`What rhymes with ${y[2][0]}?`,o:shuf(y[2].slice(1)),a:y[2][1],x:`${y[2][0]} / ${y[2][1]}`,v:'',sk:'r'}]}}
 return g}
// step check: 3 reading, 3 listening, 3 writing, 3 grammar questions from this step's rounds, plus one recording. Pass = 80% of the 12.
function check(i){const pool=STEP[i].ids.filter(x=>!/^[chm]/.test(x)).flatMap(x=>{const b=build(x);return b.q.map(q=>({...q,lst:q.lst||b.lst}))}),by=k=>shuf(pool.filter(q=>q.sk===k));
 const q=[...by('r').slice(0,3),...by('l').slice(0,3),...by('w').slice(0,3),...by('g').slice(0,3)];
 if(q.length<12)q.push(...shuf(pool.filter(x=>x.sk!=='s'&&!q.includes(x))).slice(0,12-q.length));
 const sp=by('s')[0]||qK(['Say one German sentence you learned in this step.','']);
 return{cards:[{h:`<div class="let">👑</div><h3>Boss: ${STEP[i].t}</h3><p>Reading, listening, writing and grammar: 12 questions, plus one thing to say. Beat the boss with 80% right first time and win this step’s green card (Grüne Karte) 🟩. Then Bo travels on from ${CITY[i]}.</p>`,v:''}],q:[...shuf(q),{...sp,rec:1}]}}
// grade exam: four parts, each passed at 80%. Reading and listening use texts that never appear in lessons.
function exam(gr){const ex=EXAM.filter(e=>e[0]===gr),RT=ex.find(e=>e[1]==='R'),LT=ex.find(e=>e[1]==='L'),tag=(a,p)=>a.map(q=>({...q,part:p}));
 const rd=tag(RT[4].map(q=>qT('X'+RT[2],`<h3>${RT[2]}</h3>${lines(RT[3].map(l=>[l]))}`,q,'')),'R');
 const ls=tag([...LT[4].map(q=>qLi('X',[LT[2],'👂',LT[3]],q)),...shuf(rng(0,gr>1?101:21)).slice(0,3).map(n=>qNm(n,gr>1?100:20))],'L');
 const wr=tag([...shuf(NOUNS.filter(n=>n.g===gr)).slice(0,5).map(n=>qDi(n,gr)),...shuf((gr>1?W.slice(G2W):W.slice(0,G2W)).flatMap(w=>w[4])).slice(0,2).map(qO)],'W');
 const gm=tag([...shuf(NOUNS.filter(n=>n.g===gr)).slice(0,3).map(qAn),...shuf(VERBS.filter(v=>v.g<=gr)).slice(0,3).map(v=>qVb(v,Math.random()*6|0)),...(gr>1?[...shuf(NOUNS.filter(n=>n.g===2&&n.p!=='-')).slice(0,2).map(qPl),...shuf(W.slice(G2W).flatMap(w=>w[3])).slice(0,2).map(qG)]:shuf(W.slice(0,G2W).flatMap(w=>w[3])).slice(0,2).map(qG))],'G');
 const sp=shuf(gr>1?K2.flat():T.flat()).slice(0,3).map(t=>({...qK(t),rt:1,part:'S'}));
 return{cards:[{h:`<div class="let">📝</div><h3>Grade ${gr} exam</h3><p>Four parts: Reading, Listening, Writing and grammar, Speaking. Each part needs 80%, so strong reading cannot hide weak speaking. About 20 minutes.</p><p>Speaking is marked by a parent or, better, a German speaker, with the guide shown. The app does not pretend to measure pronunciation.</p><p><b>This is practice, not an official certificate.</b></p>`,v:''}],q:[...rd,...ls,...shuf([...wr,...gm]),...sp]}}

let G=null;
function play(id){
 if(/^[mh]\d/.test(id))return writeTask(id);
 if(id==='today'){TP={list:todayPlan(),i:0};return play(TP.list[0])}
 if(GAME[id])return GAME[id]();
 G={id,...build(id),i:0,miss:0,done:0,bad:new Set(),rate:[]};G.seen=[...G.q];
 G.n=G.q.length;if(!G.n)return home();LIST=G.lst||[];$('home').hidden=true;$('game').hidden=false;scrollTo(0,0);G.cards.length?card():ask()}
const bar=()=>$('bar').style.width=100*(G.cards.length?(G.i+G.done)/(G.cards.length+G.n):G.done/G.n)+'%';
function card(){const c=G.cards[G.i];bar();if(c.en)$('stage').classList.add('noen');
 $('stage').innerHTML=`<div class="card">${c.h}</div>${c.en?'<p><button id="en1">Show English</button></p>':''}<div class="nav">${G.i?'<button id="cb">Back</button>':''}<button class="go" id="cn">${G.i<G.cards.length-1?'Next':'Start'}</button></div>`;
 if(c.en)$('en1').onclick=()=>{$('en1').textContent=$('stage').classList.toggle('noen')?'Show English':'Hide English'};
 if(G.i)$('cb').onclick=()=>{G.i--;card()};$('cn').onclick=()=>{G.i++;G.i<G.cards.length?card():ask()};if(c.v)auto(c.v)}
const strict=()=>/^(exam|[xc]\d)/.test(G.id);
function ask(){bar();const q=G.q[0];if(!q)return end();let bad=false,pos=0,tries=0;const exam=strict(),isArt=/art/.test(q.c);if(q.lst)LIST=q.lst;
 $('stage').innerHTML=`<div class="card">${q.h}${q.b?'<div class="slot big" id="slot"></div>':''}</div><p><b>${q.ask}</b></p>`+(q.b?`<div class="tiles">${q.t.map(t=>`<button>${t}</button>`).join('')}</div>`:q.ty?`<p><input type="text" id="ty" lang="de" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Type your answer"></p>${kbd}<p><button class="go" id="tyok">Check</button></p>`:q.k?'':`<div class="opts ${q.c||''}">${q.o.map(o=>`<button class="${isArt?'b'+o:''}">${o}</button>`).join('')}</div>`)+'<div id="fb" aria-live="polite"></div>';
 if(q.snd)say(q.v);if(q.pad)initPads();
 const bs=[...$('stage').querySelectorAll('.opts button,.tiles button')];
 const wrong=b=>{if(!bad){bad=true;G.miss++;G.bad.add(q.id);D.h[q.id]=1;srs(q.id,0);save()}if(b){b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake')}};
 const right=()=>{bs.forEach(b=>b.disabled=true);G.q.shift();const again=bad&&!exam&&(q.re||0)<2;
  if(again)G.q.push({...q,re:(q.re||0)+1,o:isArt?q.o:q.o&&shuf(q.o),t:q.t&&shuf(q.t)});else{G.done++;if(!bad&&!q.re){delete D.h[q.id];srs(q.id,1)}}save();
  $('fb').innerHTML=`<p style="font-size:20px">${again?'Got it. You’ll see this one again.':bad?'Got it.':['Super!','Toll!','Prima!','Genau!'][Math.random()*4|0]}<br>${q.x}${pr(q.v)}</p>${ear(q.v)}<p style="margin-top:10px"><button class="go" id="nx">Next</button></p>`;bar();$('nx').onclick=ask;$('nx').focus({preventScroll:true});$('nx').scrollIntoView({block:'nearest'});if(q.v)auto(q.v)};
 if(q.ty){const inp=$('ty'),nm=t=>t.trim().replace(/[.,!?;:]/g,'').replace(/\s+/g,' '),go=()=>{const v=nm(inp.value);if(!v)return;const ok=q.ci?v.toLowerCase()===nm(q.ty).toLowerCase():v===nm(q.ty);
   if(ok){inp.disabled=true;$('tyok').disabled=true;right();return}tries++;wrong(null);
   if(tries<2){$('fb').innerHTML=`<p>Not quite${v.toLowerCase()===q.ty.toLowerCase()?': check the capital letters':''}. Listen again and try once more.</p>`;say(q.v);inp.select()}else{inp.disabled=true;$('tyok').disabled=true;right();$('fb').insertAdjacentHTML('afterbegin',`<p>You wrote: <s>${esc(v)}</s></p>`)}};
  $('tyok').onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go()};if(!matchMedia('(pointer:coarse)').matches)inp.focus()}
 if(q.rt){$('fb').innerHTML=`${recW('X'+q.id,q.v)}<div class="card" style="margin-top:10px"><p><b>For the marker:</b> a model answer is “${q.x}”. Listen to the recording, then choose.</p>${RUBRIC.map((r,i)=>`<p><button class="rt" data-r="${3-i}">${r[0]}</button> ${r[1]}</p>`).join('')}</div>`;
  $('fb').querySelectorAll('.rt').forEach(b=>b.onclick=()=>{G.rate.push(+b.dataset.r);G.q.shift();G.done++;ask()});return}
 if(q.k){$('fb').innerHTML='<button class="go" id="sh">Show me</button>';$('sh').onclick=()=>{$('fb').innerHTML=`<div class="card big">${q.x}${pr(q.v)}</div>${ear(q.v)}${q.v?recW(q.id,q.v):''}<p style="margin-top:12px">${q.kq||'Did you say it?'}</p><div class="nav"><button id="kn">Not yet</button><button class="go" id="ky">Yes</button></div>`;if(q.v)say(q.v);
  const go=ok=>{G.q.shift();if(ok||q.re>1||q.rec){G.done++;if(!q.re)delete D.h[q.id]}else{G.miss++;D.h[q.id]=1;G.q.push({...q,re:(q.re||0)+1})}save();ask()};$('kn').onclick=()=>go(0);$('ky').onclick=()=>go(1)}}
 bs.forEach((b,i)=>b.onclick=()=>{
  if(q.b){if(b.textContent===q.b[pos]){$('slot').insertAdjacentHTML('beforeend',`<span class="${pos%2&&q.id[0]==='B'?'s1':''}">${q.b[pos]}</span>${q.j}`);b.style.visibility='hidden';if(++pos===q.b.length)right()}else wrong(b)}
  else if(q.o[i]===q.a){if(isArt)bs.forEach(x=>x!==b&&x.classList.add('dim'));else b.classList.add('ok');right()}
  else{b.classList.add(isArt?'dim':'no');wrong(b);b.disabled=true}})}
const PART={R:'Reading',L:'Listening',W:'Writing',G:'Grammar',S:'Speaking'},FIX={R:'Read two stories again and answer the questions without English.',L:'Play the 👂 listening rounds and the Numbers drill, eyes closed.',W:'Do the Dictation drill and write one sentence a day on the pad.',G:'Do the der die das, Verb forms and Plurals drills every day for a week.',S:'Do the 🎙️ Speak rounds: record, compare with the model, record again.'};
function end(){const id=G.id,c=id[0],ex=id==='exam',free=['hard','warm'].includes(id);let html='';
 if(c==='x'){const parts={};G.seen.forEach(q=>{if(q.part==='S')return;const p=parts[q.part]||(parts[q.part]=[0,0]);p[1]++;if(!G.bad.has(q.id))p[0]++});parts.S=[G.rate.reduce((a,b)=>a+b,0),G.rate.length*3];
  const res=Object.fromEntries(Object.entries(parts).map(([k,v])=>[k,Math.round(100*v[0]/Math.max(1,v[1]))])),pass=Object.values(res).every(v=>v>=80);D.e[id[1]]={d:new Date().toISOString().slice(0,10),res,pass};if(pass)D.s[id]=3;save();
  html=`<div class="card"><div class="big">${pass?'Geschafft! Grade '+id[1]+' passed.':'Not yet: here is what to practise.'}</div><table class="rep">${Object.entries(res).map(([k,v])=>`<tr><td>${PART[k]}</td><td><b>${v}%</b></td><td>${v>=80?'✅ passed':'❌ below 80%'}</td></tr>`).join('')}</table>${Object.entries(res).filter(([,v])=>v<80).map(([k])=>`<p><b>${PART[k]}:</b> ${FIX[k]}</p>`).join('')}<p>Then take the exam again: it picks new questions. Practice, not an official certificate.</p></div>`}
 else if(c==='c'){const t=G.seen.filter(q=>!q.rec),ok=t.filter(q=>!G.bad.has(q.id)).length,need=Math.ceil(t.length*.8),pass=ok>=need,i=+id.slice(1);
  if(pass){D.g[i]=new Date().toISOString().slice(0,10);D.s[id]=3}save();
  html=`<div class="card"><div class="let">${pass?'🟩':ok+' / '+t.length}</div><div class="big">${pass?'Grüne Karte! Green card for '+STEP[i].t.split(':')[0]:'Almost.'}</div><p>${pass?`${ok} of ${t.length} right first time.`:`You need ${need} of ${t.length}. Play this step’s rounds again, then retry: the questions change.`}</p></div>`}
 else{const n=G.miss===0?3:G.miss<3?2:1,ok=G.n-G.miss;if(ex)D.x=Math.max(D.x||0,ok);else if(!free)D.s[id]=Math.max(D.s[id]||0,n);save();
  html=`<div class="card">${free?'':ex?`<div class="let">${ok} / ${G.n}</div>`:`<div class="let" style="color:var(--red)">${stars(n)}</div>`}<div class="big">${ex?(ok>=21?'Geschafft!':'Fast!'):n===3?'Perfekt!':'Gut gemacht!'}</div><p>${ex?(ok>=21?'That is a grade 1 pass. Now try the four-part grade 1 exam.':'You need 21. Practise your tricky words, then try again.'):n===3?'No mistakes.':'Play it again for three stars, or move on.'}</p></div>${!free&&!ex&&doIt(id)?`<div class="card"><h3>Now in real life</h3><p>${doIt(id)}</p></div>`:''}`}
 finish(html,id)}
// end screen for every round, game and writing task: today's plan goes on, streak counts the day
let TP=null;const bump=()=>{const t=today(),s=D.st;if(s.last===t)return;s.n=s.last===t-1?(s.n||0)+1:1;s.last=t;save()};
function finish(html,id){bump();const free=['hard','warm'].includes(id),tn=TP&&TP.list[TP.i+1],nx=order.find(o=>!D.s[o]);
 if(TP&&!tn){html+=`<div class="card"><div class="big">🎉 Today’s 15 minutes: done!</div><p>🔥 ${D.st.n} day${D.st.n>1?'s':''} in a row. Bo is proud of you.</p></div>`;TP=null}
 $('bar').style.width='100%';$('stage').innerHTML=html+`<div class="opts">${tn?`<button class="go" id="en">Today ${TP.i+2} of ${TP.list.length}: ${label(tn)}</button>`:nx?`<button class="go" id="en">Next: ${label(nx)}</button>`:''}${free?'':'<button id="ea">Play again</button>'}<button id="eh">Home</button></div>`;
 if($('en'))$('en').onclick=()=>{if(tn){TP.i++;play(tn)}else play(nx)};if($('ea'))$('ea').onclick=()=>play(id);$('eh').onclick=home}
const curGr=()=>(STEP.find(s=>s.ids.some(o=>!D.s[o]))||{gr:2}).gr;
const uniq=ns=>ns.filter(n=>ns.filter(m=>m.e===n.e).length===1); // nouns whose picture is not shared, so the picture alone is a fair answer
// today's 15 minutes: review, the next new round, a drill, a listening piece, speaking, and a game. Changes every day.
function todayPlan(){const t=today(),gr=curGr(),nx=order.filter(o=>!D.s[o]),due=allQ().some(q=>D.r[q.id]&&D.r[q.id][1]<=t);
 const dr=(gr>1?['A2','V2','P2','H2','Q2','D2','N2','M2','F2','S2']:['A1','V1','D1','N1','M1','F1','T1','S1']),ls=LI.map((_,i)=>'l'+i).filter((x,i)=>LGR[i]===gr),sp=gr>1?K2.map((_,i)=>'k'+i):P.map((_,i)=>'p'+i+'4');
 const pickNew=a=>a.find(x=>!D.s[x])||a[t%a.length];
 return[...new Set([due?'warm':null,nx[0],nx[1],'d'+dr[t%dr.length],pickNew(ls),pickNew(TALK.map((_,i)=>'t'+i).filter((x,i)=>TALK[i][2]===gr)),pickNew(sp),Object.keys(GM)[t%5]].filter(Boolean))]}
// ---- mini-games (custom screens). They use .opts buttons and end in finish(), like every round ----
const mcQs=(g=curGr())=>(g>1?['A2','V2','P2','H2','Q2','N2']:['A1','V1','N1']).flatMap(k=>DQ[k]());
const gameOn=id=>{G={id,cards:[],q:[],i:0,done:0,n:1,miss:0,bad:new Set(),rate:[]};$('home').hidden=true;$('game').hidden=false;scrollTo(0,0);$('bar').style.width='0'};
const opts=q=>`<p><b>${q.ask}</b></p><div class="opts ${q.c||''}">${q.o.map(o=>`<button class="${/art/.test(q.c)?'b'+o:''}">${o}</button>`).join('')}</div>`;
const mark=(q,ok)=>{srs(q.id,ok);if(ok)delete D.h[q.id];else D.h[q.id]=1;save()};
const best=(k,v,low)=>{const o=D.b[k];if(o==null||(low?v<o:v>o)){D.b[k]=v;save();return true}return false};
const bests=k=>['1','2'].map(p=>`${esc(pname(p))}: <b>${pdata(p).b&&pdata(p).b[k]!=null?pdata(p).b[k]:'–'}</b>`).join(' · ');
// duel on one device: players take turns, each gets questions from their own grade, 5 shots each then sudden death; answers do not touch either player's review cards
const grOf=p=>(STEP.find(s=>s.ids.some(o=>!pdata(p).s[o]))||{gr:2}).gr,duelW=()=>{try{return JSON.parse(localStorage.getItem('gfs-duel'))||{}}catch(e){return{}}};
const GAME={
gD(){gameOn('gD');const Q={1:shuf(mcQs(grOf('1'))),2:shuf(mcQs(grOf('2')))},sc={1:0,2:0},nm=p=>esc(pname(p));let t=0;
 const show=()=>{if(t>=10&&t%2===0&&(sc[1]!==sc[2]||t>=16)){const w=sc[1]===sc[2]?0:sc[1]>sc[2]?'1':'2',dw=duelW();if(w)dw[w]=(dw[w]||0)+1;try{localStorage.setItem('gfs-duel',JSON.stringify(dw))}catch(e){}
   return finish(`<div class="card"><div class="let">${sc[1]} : ${sc[2]}</div><div class="big">${w?'🏆 '+nm(w)+' gewinnt!':'Unentschieden!'}</div><p>Duel wins: ${nm('1')} <b>${dw[1]||0}</b> · ${nm('2')} <b>${dw[2]||0}</b></p></div>`,'gD')}
  const p=t%2?'2':'1',q=Q[p][(t>>1)%Q[p].length];$('bar').style.width=Math.min(100,t*10)+'%';
  $('stage').innerHTML=`<div class="card"><div class="pen">🥅</div><p><b>${nm('1')} ${sc[1]} : ${sc[2]} ${nm('2')}</b>${t>=10?' · sudden death!':` · shot ${(t>>1)+1} of 5`}</p><div class="big">${p==='1'?'🧒':'🧑'} ${nm(p)} shoots!</div>${q.h}</div>${opts(q)}<div id="fb" aria-live="polite"></div>`;if(q.snd)say(q.v);
  $('stage').querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{const ok=b.textContent===q.a;if(ok)sc[p]++;$('stage').querySelectorAll('.opts button').forEach(x=>x.disabled=true);t++;
   $('fb').innerHTML=`<div class="big">${ok?'⚽💥 TOR!':'🧤 Gehalten!'}</div><p>${q.x}</p>${pr(q.v)}<p><button class="go" id="nx">Next: ${t%2?nm('2'):nm('1')}</button></p>`;say(ok?'Tor!':q.v);$('nx').onclick=show})};show()},
gP(){gameOn('gP');const qs=shuf(mcQs()).slice(0,5),cpu=qs.map(()=>Math.random()<.55);let i=0,me=0,them=0;
 const show=()=>{$('bar').style.width=i*20+'%';if(i>=5){const w=me>them;best('gP',me);return finish(`<div class="card"><div class="let">${me} : ${them}</div><div class="big">${w?'Gewonnen! 🏆':me===them?'Unentschieden!':'Verloren. Noch einmal!'}</div><p>Most goals: ${bests('gP')}</p></div>`,'gP')}
  const q=qs[i];$('stage').innerHTML=`<div class="card"><div class="pen">🥅</div><p>Shot ${i+1} of 5 · <b>You ${me} : ${them} Robo-Kickers</b></p>${q.h}</div>${opts(q)}<div id="fb" aria-live="polite"></div>`;if(q.snd)say(q.v);
  $('stage').querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{const ok=b.textContent===q.a;mark(q,ok);if(ok)me++;if(cpu[i])them++;$('stage').querySelectorAll('.opts button').forEach(x=>x.disabled=true);
   $('fb').innerHTML=`<div class="big">${ok?'⚽💥 TOR!':'🧤 Gehalten! Saved.'}</div><p>${q.x}</p>${pr(q.v)}<p>Robo-Kickers shoot … ${cpu[i]?'goal for them.':'missed!'}</p><p><button class="go" id="nx">Next shot</button></p>`;say(ok?'Tor!':q.v);$('nx').onclick=()=>{i++;show()}})};show()},
gR(){gameOn('gR');let r=0,score=0;const gr=curGr();
 const show=()=>{$('bar').style.width=r*20+'%';if(r>=5){best('gR',score);return finish(`<div class="card"><div class="let">🤖 ${score} / 5</div><div class="big">${score>3?'Super programmiert!':'Gut gemacht!'}</div><p>Best: ${bests('gR')}</p></div>`,'gR')}
  let x=2,y=2;const k=Math.min(4,1+(r>>1)+(gr>1?1:0)),cmd=[];
  while(cmd.length<k){const n=Math.random()*3|0,d=Math.random()*4|0,nx=x+DIRS[d][1]*(n+1),ny=y+DIRS[d][2]*(n+1);if(nx<0||nx>4||ny<0||ny>4)continue;cmd.push([n,d]);x=nx;y=ny}
  LIST=cmd.map(c=>robSay(...c));
  $('stage').innerHTML=`<div class="card"><p><b>Robo starts in the middle.</b> Listen to the commands, then tap where he ends up. (${k} command${k>1?'s':''})</p><span class="ears"><button class="go" data-list="1">▶ Play</button><button data-list="1" data-slow="1">Slowly</button></span></div><div class="opts grid5">${rng(0,25).map(c=>`<button aria-label="row ${(c/5|0)+1}, column ${c%5+1}">${c===12?'🤖':''}</button>`).join('')}</div><div id="fb" aria-live="polite"></div>`;sayList(LIST);
  $('stage').querySelectorAll('.grid5 button').forEach((b,c)=>b.onclick=()=>{const ok=c===y*5+x;if(ok)score++;$('stage').querySelectorAll('.grid5 button').forEach(z=>z.disabled=true);$('stage').querySelectorAll('.grid5 button')[y*5+x].textContent='⭐';
   $('fb').innerHTML=`<div class="big">${ok?'Richtig!':'Hier war Robo ⭐'}</div><p>${LIST.join('<br>')}</p><p><button class="go" id="nx">Next</button></p>`;$('nx').onclick=()=>{r++;show()}})};show()},
gM(){gameOn('gM');const ns=shuf(uniq(NN(curGr()))).slice(0,6),cards=shuf([...ns.map(n=>({k:n.s,t:n.e,n})),...ns.map(n=>({k:n.s,t:art(n.a,n.s),n}))]);let open=[],moves=0,got=0;
 $('stage').innerHTML=`<div class="card"><p><b>Find the pairs:</b> picture and German word. Each card speaks when you turn it.</p><p>Moves: <b id="mv">0</b></p></div><div class="opts mem">${cards.map(()=>'<button>❓</button>').join('')}</div>`;
 const bs=[...$('stage').querySelectorAll('.mem button')];
 bs.forEach((b,i)=>b.onclick=()=>{if(open.length>1||open.includes(i)||b.disabled)return;b.innerHTML=cards[i].t;say(cards[i].n.a+' '+cards[i].n.s);open.push(i);if(open.length<2)return;moves++;$('mv').textContent=moves;
  const[a,c]=open;if(cards[a].k===cards[c].k){bs[a].disabled=bs[c].disabled=true;bs[a].classList.add('ok');bs[c].classList.add('ok');open=[];got++;$('bar').style.width=got/6*100+'%';
   if(got===6){const nb=best('gM',moves,1);setTimeout(()=>finish(`<div class="card"><div class="let">🃏</div><div class="big">All pairs in ${moves} moves!${nb?' New best!':''}</div><p>Fewest moves: ${bests('gM')}</p></div>`,'gM'),window.FAST?0:700)}}
  else setTimeout(()=>{bs[a].textContent=bs[c].textContent='❓';open=[]},window.FAST?0:1100)})},
gS(){gameOn('gS');const qs=shuf(mcQs()),secs=window.FAST?4:60,t0=Date.now();let i=0,score=0,over=false;
 const done=()=>{if(over)return;over=true;clearInterval(tick);const nb=best('gS',score);finish(`<div class="card"><div class="let">⏱️ ${score}</div><div class="big">${nb?'New record!':'Time is up!'}</div><p>Best: ${bests('gS')}</p><p>Duel: now let the other player try. Switch player on the home screen.</p></div>`,'gS')};
 const tick=setInterval(()=>{const left=secs-((Date.now()-t0)/1000|0);if($('tm'))$('tm').textContent=Math.max(0,left);$('bar').style.width=Math.min(100,(Date.now()-t0)/10/secs)+'%';if(left<=0)done()},250);G.stop=()=>clearInterval(tick);
 const show=()=>{if(over)return;const q=qs[i++%qs.length];$('stage').innerHTML=`<div class="card"><p>⏱️ <b id="tm">${Math.max(0,secs-((Date.now()-t0)/1000|0))}</b> s · Score <b>${score}</b></p>${q.h}</div>${opts(q)}`;
  $('stage').querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{const ok=b.textContent===q.a;mark(q,ok);if(ok){score++;show()}else{b.classList.add('no');b.disabled=true;$('stage').querySelector('.opts').insertAdjacentHTML('afterend',`<p>${q.x}</p>`);setTimeout(show,window.FAST?0:900)}})};show()}};
// writing task: pad and/or typing, a model answer on request, then a parent marks it 1-3. Saved to My work with the date.
const WRUB=[['3 – Strong','The task is done: full sentences, verb in second place, nouns with capitals, few spelling slips.'],['2 – On the way','Mostly done; some words missing or sentences broken, several spelling slips.'],['1 – Not yet','Only a few words, or copied from the model. Try again tomorrow.']];
function writeTask(id){const n=+id.slice(1),g=id[0]==='m'?WR2[n]:[STEP[n].h,'',''];G={id,cards:[],q:[],i:0,done:0,n:1,miss:0,bad:new Set(),rate:[]};$('home').hidden=true;$('game').hidden=false;scrollTo(0,0);$('bar').style.width='0';
 $('stage').innerHTML=`<div class="card"><h3>✍️ ${g[0]}</h3>${g[2]?`<p>Use: <b>${g[2]}</b></p>`:''}<p>Write with your finger or a pen on the pad, or type below. Writing on paper is fine too: then just mark it below.</p>${padW('')}<p style="margin-top:10px">Type it (optional):</p><textarea id="wt" rows="5" lang="de" spellcheck="false"></textarea>${kbd}</div>${g[1]?`<p><button id="wm">Show a model answer</button></p><div id="wmb"></div>`:''}<div class="card" style="margin-top:12px"><h3>Mark it (parent or teacher)</h3>${WRUB.map((r,i)=>`<p><button class="rt" data-r="${3-i}">${r[0]}</button> ${r[1]}</p>`).join('')}</div>`;
 initPads();if(g[1])$('wm').onclick=()=>{$('wmb').innerHTML=`<div class="card"><p style="font-size:20px">${g[1]}</p>${pr(g[1])}${ear(g[1])}</div>`};
 $('stage').querySelectorAll('.rt').forEach(b=>b.onclick=async()=>{const r=+b.dataset.r,cv=$('stage').querySelector('canvas');D.s[id]=Math.max(D.s[id]||0,r);save();
  try{await put({k:id+'|'+Date.now(),pl:PL,id,t:g[0],d:new Date().toISOString(),kind:'write',text:$('wt').value,img:cv.toDataURL('image/png'),mark:r})}catch(e){}
  finish(`<div class="card"><div class="let" style="color:var(--red)">${stars(r)}</div><div class="big">Saved to My work.</div><p>Compare it with your writing in a month.</p></div>`,id)})}
function tab(t){D.o.t=t;document.querySelectorAll('[data-tab]').forEach(e=>e.hidden=e.dataset.tab!==t);document.querySelectorAll('[data-t]').forEach(e=>{e.setAttribute('role','tab');e.setAttribute('aria-selected',e.dataset.t===t)});if(t==='mine')mine()}

// ---- extra tabs and home parts (added here so the v3 page markup stays as it was) ----
document.querySelector('.hero p').textContent='Grades 1 and 2, from the very first letter. Short rounds with Bo the badger.';
document.querySelector('[data-tab=path] h2').textContent='Your path: grade 1, then grade 2';
document.querySelector('[data-tab=path] p').innerHTML='Start at Step 0 and go down. About 15 minutes a day. The red button is always the next round. Every step ends with a <b>step check</b>: pass it to win a <b>green card</b> 🟩. After Step 8 and Step 16, take the grade exam under “Am I there?”.';
$('next').insertAdjacentHTML('beforebegin','<div id="players" class="pl"></div><p id="where" style="margin:4px 0"></p><p><button class="go" id="todayb">▶ Today’s 15 minutes</button></p>');$('next').classList.remove('go');
$('tot').parentElement.insertAdjacentHTML('afterend','<p><button id="warm"></button></p><div id="gcards" class="gc"></div>');
$('todayb').onclick=()=>play('today');
document.querySelector('[data-t=goal]').insertAdjacentHTML('beforebegin','<button data-t="school">School</button><button data-t="talk">Talk</button><button data-t="games">Games</button><button data-t="drill">Drills</button>');
document.querySelector('[data-t=help]').insertAdjacentHTML('beforebegin','<button data-t="mine">My work</button>');
document.querySelector('[data-tab=help]').insertAdjacentHTML('beforebegin',`<div data-tab="school"><h2>Stundenplan: school subjects in German</h2><p>Like a real German school day: each subject uses its own words.</p><div id="school"></div></div><div data-tab="talk"><h2>Everyday talk</h2><p>Real little conversations: with friends, Mama and Papa, the teacher, in the shop. Read and hear it, pick what you would say, then say your part out loud.</p><div class="grid wide" id="talks"></div></div><div data-tab="games"><h2>Games</h2><p>Quick fun with the words of your grade. The two players’ best scores are kept, so you can duel.</p><div class="grid wide" id="games"></div></div><div data-tab="drill"><h2>Drills: the foundations, again and again</h2><p>Each round is 15 items. Your mistakes and the cards due for review come first, then new ones. Play as often as you like.</p><div class="grid wide" id="drills"></div><h2>Writing pad</h2><p>Free practice: trace and write.</p><div class="card">${padW('Aa Bb Cc')}</div></div><div data-tab="mine"><h2>My work</h2><p id="off"></p><div class="nav" style="justify-content:flex-start;flex-wrap:wrap"><button id="bk" class="go">Save a backup file</button><label class="file"><input type="file" id="rs" accept=".json,application/json"> Restore a backup</label></div><p style="font-size:15px">Your recordings, writing and stars stay on this device and are saved after every answer; nothing is uploaded. The backup holds both players. The phone and the computer do not sync: save a backup on one, restore it on the other.</p><h2>Recordings and writing</h2><div id="port"></div></div>`);
document.querySelector('[data-tab=stories]').insertAdjacentHTML('beforeend','<h2>Listen, no text</h2><p>Hear a short piece with no words on screen, then answer.</p><div class="grid wide" id="lis"></div>');
$('exr').insertAdjacentHTML('afterend','<h2>Grade exams: four parts</h2><p>Reading, Listening, Writing and grammar, Speaking. Each part needs 80%. Speaking is marked by a parent or a German speaker.</p><div class="nav" style="justify-content:flex-start"><button class="go" id="x1b">Grade 1 exam</button><button class="go" id="x2b">Grade 2 exam</button></div><div id="rep"></div><h2>Grade 2: can I do this?</h2><div id="can2"></div>');
$('x1b').onclick=()=>play('x1');$('x2b').onclick=()=>play('x2');

async function mine(){const el=$('port');try{const p=(await all()).sort((a,b)=>b.d.localeCompare(a.d));
 const mineP=p.filter(o=>(o.pl||'1')===PL);el.innerHTML=mineP.length?mineP.map(o=>`<div class="card" style="margin-bottom:10px"><p><b>${o.d.slice(0,10)}</b> · ${o.kind==='rec'?'🎙️ '+esc(o.t):'✍️ '+esc(o.t)+(o.mark?' · '+stars(o.mark):'')}</p>${o.kind==='rec'?`<audio controls preload="none" src="${URL.createObjectURL(o.blob)}"></audio>`:`${o.text?`<p style="white-space:pre-wrap">${esc(o.text)}</p>`:''}<img alt="handwriting" src="${o.img}" style="width:100%;max-width:450px;background:#fff;border-radius:12px">`}</div>`).join(''):'<p>Nothing yet. Record yourself in a 🎙️ Speak round or write in a ✍️ Write round.</p>'}catch(e){el.textContent='Saving recordings is not available in this browser mode.'}}
const b64=b=>new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(r.result);r.readAsDataURL(b)});
$('bk').onclick=async()=>{let port=[];try{port=await Promise.all((await all()).map(async o=>({...o,blob:o.blob?await b64(o.blob):undefined})))}catch(e){}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({app:'german-first-steps',v:2,at:new Date().toISOString(),D,players:{1:pdata('1'),2:pdata('2')},port})],{type:'application/json'}));a.download='german-backup-'+new Date().toISOString().slice(0,10)+'.json';document.body.append(a);a.click();a.remove()};
$('rs').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const o=JSON.parse(await f.text()),d=o.app==='german-first-steps'?o.D:o;if(!d||!d.s)throw 0;if(o.players){for(const p of ['1','2'])if(o.players[p]&&o.players[p].s)localStorage.setItem(pkey(p),JSON.stringify(o.players[p]));loadPl(PL)}else{load(d);save()}
 for(const x of o.port||[]){if(x.blob)x.blob=await (await fetch(x.blob)).blob();await put(x)}home();tab('mine');alert('Backup restored.')}catch(err){alert('That file is not a backup from this app.')}e.target.value=''};
// offline status: are all files in the offline cache?
async function offline(){const el=$('off');if(location.protocol==='file:'||!('serviceWorker' in navigator)){el.textContent='Opened as a file: it works here, but to play in flight mode on a phone, install it from its web address.';return}
 try{const f=await (await fetch('files.json')).json(),c=await caches.open(f.cache),have=(await c.keys()).length;
  if(have>=f.files.length){let mb='';if(navigator.storage&&navigator.storage.estimate){const s=await navigator.storage.estimate();mb=` (${Math.round(s.usage/1e6)} MB on this device)`}el.innerHTML=`✅ <b>Ready offline</b>: all ${f.files.length} files are saved${mb}. Flight mode is fine.`}
  else{el.innerHTML=`⏳ Downloading for offline: ${have} of ${f.files.length} files. Keep the app open and online.`;setTimeout(offline,2000)}}catch(e){el.textContent='Checking offline files…';setTimeout(offline,3000)}}
if('serviceWorker' in navigator&&location.protocol!=='file:'){navigator.serviceWorker.register('sw.js').then(()=>offline()).catch(()=>{$('off').textContent='Offline saving is not available here.'});if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}else offline();

function home(){if(G&&G.stop)G.stop();G=null;raOff();stop();$('stage').classList.remove('noen');$('game').hidden=true;$('home').hidden=false;
 const nx0=order.find(o=>!D.s[o]);
 const b=(id,t)=>`<button data-p="${id}">${t}<span class="st" aria-label="${D.s[id]||0} of 3 stars">${stars(D.s[id])}</span></button>`;
 const now=STEP.findIndex(s=>s.ids.some(o=>!D.s[o]));
 $('path').innerHTML=STEP.map((s,i)=>{const k=s.ids.filter(o=>D.s[o]).length,all=k===s.ids.length,mk='n'+i;return `${i===0||s.gr!==STEP[i-1].gr?`<li class="gh"><h2>Grade ${s.gr}</h2></li>`:''}<li class="${i===now?'now':all?'ok':''}"><b>${D.g[i]?'🟩':all?'✓':i}</b><details ${i===now?'open':''}><summary><span>${s.t}<br><small>📍 ${CITY[i]} · ${k} of ${s.ids.length} rounds${D.g[i]?' · green card':''}</small></span></summary><p><b>Then you can:</b> ${s.g}</p><div class="grid">${s.ids.map(o=>b(o,label(o).replace(/^Pack \d, /,'')).replace('<button','<button'+(o===nx0?' class="go"':''))).join('')}</div><label><input type="checkbox" id="canh${i}" ${D.c['h'+i]?'checked':''}><span><b>On paper.</b> ${s.h}</span></label>${i>0&&i<7?`<p>Real-life steps for this pack are under Letters.</p>`:''}${s.m?`<p><b>Out in the real world</b> (links need internet):</p>${s.m.map((m,j)=>`<label><input type="checkbox" id="can${mk}${j}" ${D.c[mk+j]?'checked':''}><span><b>${m[0]}.</b> ${m[1]}${m[3]?` <a href="${m[3]}" target="_blank" rel="noopener">${m[2]}</a>`:''}</span></label>`).join('')}`:''}</details></li>`}).join('');
 const g2=t=>`<h3 style="grid-column:1/-1;margin-top:14px">${t}</h3>`;
 $('sets').innerHTML=SO.map(i=>b('s'+i,S[i][0])).join('')+g2('Grade 2')+rng(G2S,S.length).map(i=>b('s'+i,S[i][0])).join('');
 const cur=Math.max(0,P.findIndex((_,i)=>KO.some(k=>!D.s['p'+i+k])));
 $('packs').innerHTML=P.map((p,i)=>`<div class="card pack"><h3>Pack ${i+1}<span>${p.n}</span></h3><div class="row">${KO.map(j=>b('p'+i+j,K[j])).join('')}</div><details ${i===cur?'open':''}><summary>Out in the real world: ${M[i].filter((_,k)=>D.c['m'+i+k]).length} of 4 done</summary>${M[i].map((m,k)=>`<label><input type="checkbox" id="canm${i}${k}" ${D.c['m'+i+k]?'checked':''}><span><b>${m[0]}.</b> ${m[1]}${m[3]?` <a href="${m[3]}" target="_blank" rel="noopener">${m[2]}</a>`:''}</span></label>`).join('')}</details></div>`).join('');
 $('work').innerHTML=rng(0,G2W).map(i=>b('w'+i,W[i][0])).join('')+g2('Grade 2')+rng(G2W,W.length).map(i=>b('w'+i,W[i][0])).join('');
 const st=i=>b('r'+i,`<span style="font-size:30px">${R[i][1]}</span><br>${R[i][0]}`);
 $('long').innerHTML=rng(0,G2R).map(st).join('')+g2('Grade 2')+rng(G2R,R.length).map(st).join('');
 const lb=i=>b('l'+i,`<span style="font-size:30px">${LI[i][1]}</span><br>${LI[i][0]}`);$('lis').innerHTML=LI.map((_,i)=>i).filter(i=>LGR[i]===1).map(lb).join('')+g2('Grade 2')+LI.map((_,i)=>i).filter(i=>LGR[i]===2).map(lb).join('');
 const tb=i=>b('t'+i,`<span style="font-size:30px">${TALK[i][1]}</span><br>${TALK[i][0]}`);$('talks').innerHTML=TALK.map((_,i)=>i).filter(i=>TALK[i][2]===1).map(tb).join('')+g2('Grade 2')+TALK.map((_,i)=>i).filter(i=>TALK[i][2]===2).map(tb).join('');
 $('school').innerHTML=SUBJ.map(([t,e,ids])=>`<div class="card" style="margin-bottom:12px"><h3>${e} ${t}</h3><div class="grid wide">${ids.map(i=>b(i,label(i))).join('')}</div></div>`).join('');
 $('games').innerHTML=Object.keys(GM).map(k=>`<button data-p="${k}">${GM[k]}<span class="st">${k==='gD'?`Wins: ${esc(pname('1'))} ${duelW()[1]||0} · ${esc(pname('2'))} ${duelW()[2]||0}`:`${k==='gM'?'Fewest moves':'Best'}: ${bests(k).replace(/<\/?b>/g,'')}`}</span></button>`).join('');
 $('players').innerHTML=['1','2'].map(p=>`<button data-pl="${p}" class="${p===PL?'on':''}" aria-pressed="${p===PL}">${p==='1'?'🧒':'🧑'} ${esc(pname(p))}</button>`).join('')+'<button id="pln" aria-label="Change this player’s name">✏️</button>';
 const ci=Math.max(0,STEP.findIndex(s=>s.ids.some(o=>!D.s[o])));$('where').innerHTML=`📍 Bo is in <b>${CITY[ci]}</b>${D.st.n?` · 🔥 ${D.st.n} day${D.st.n>1?'s':''} in a row`:''}`;
 $('drills').innerHTML=Object.keys(DR).map(k=>b('d'+k,DR[k])).join('');
 $('can').innerHTML=CAN.map((c,i)=>`<label><input type="checkbox" id="can${i}" ${D.c[i]?'checked':''}>${c}</label>`).join('');
 $('can2').innerHTML=CAN2.map((c,i)=>`<label><input type="checkbox" id="canG${i}" ${D.c['G'+i]?'checked':''}>${c}</label>`).join('');
 $('rep').innerHTML=[1,2].filter(g=>D.e[g]).map(g=>{const e=D.e[g];return`<div class="card" style="margin-top:10px"><h3>Grade ${g} report, ${e.d}</h3><table class="rep">${Object.entries(e.res).map(([k,v])=>`<tr><td>${PART[k]}</td><td>${v}%</td><td>${v>=80?'✅ can do':'❌ weak: '+FIX[k]}</td></tr>`).join('')}</table><p><b>${e.pass?'Ready to move up.':'Practise the weak parts, then retake.'}</b> Practice, not an official certificate.</p></div>`}).join('');
 $('exr').textContent=D.x?`Quick test (grade 1): best so far ${D.x} of 25. A pass is 21.`:'Quick test (grade 1): a pass is 21 of 25 right first time.';
 const t=order.reduce((a,o)=>a+(D.s[o]||0),0),h=allQ().filter(q=>D.h[q.id]).length,nx=order.find(o=>!D.s[o]),due=allQ().filter(q=>D.r[q.id]&&D.r[q.id][1]<=today()).length;
 $('tot').textContent=t+' of '+order.length*3;$('next').textContent=nx?(t?'Next: ':'Start: ')+label(nx):'Take the grade exam';$('next').onclick=()=>play(nx||'x2');
 $('warm').textContent=due?`🔁 Warm-up: ${due} to review`:'🔁 Warm-up: nothing due yet';$('warm').disabled=!due&&!h;$('warm').onclick=()=>play('warm');
 $('gcards').innerHTML=`<b>Green cards: ${Object.keys(D.g).length} of ${STEP.length}</b> `+STEP.map((s,i)=>`<span title="${esc(s.t)}" class="${D.g[i]?'on':''}">${i}</span>`).join('');
 $('hardn').textContent=h?h+' to fix. Get one right first time and it leaves the list.':'Empty for now. Anything you get wrong lands here.';$('hard').hidden=!h;
 const C=['#ff8a1f','#2f7de1','#37a862','#fff','#b04fd0'],m=Math.min(11,3+Math.floor(t/25));
 $('sweets').innerHTML=Array.from({length:m},(_,i)=>`<circle cx="${194+(i*29)%84}" cy="${158-Math.floor(i/3)*19+(i%3)*5}" r="14" fill="${C[i%5]}"/><path d="M${187+(i*29)%84} ${153-Math.floor(i/3)*19+(i%3)*5}q4-6 10-5" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`).join('');
 $('tpr').textContent='Pronunciation: '+(D.o.pr===0?'off':'on');$('tau').textContent='Play sound by itself: '+(D.o.au===0?'off':'on');document.body.classList.toggle('nopr',D.o.pr===0);tab(D.o.t||'path');initPads()}
$('home').addEventListener('click',e=>{const pb=e.target.closest('[data-pl]');if(pb){loadPl(pb.dataset.pl);localStorage.setItem('gfs-player',PL);home();return}if(e.target.closest('#pln')){const n=prompt('Name for this player:',pname(PL));if(n&&n.trim()){D.o.n=n.trim().slice(0,20);save();home()}return}
 const b=e.target.closest('[data-p]'),t=e.target.closest('[data-t]');if(b)play(b.dataset.p);if(t){tab(t.dataset.t);save()}});
$('home').addEventListener('change',e=>{if(!e.target.id.startsWith('can'))return;D.c[e.target.id.slice(3)]=e.target.checked?1:0;save();const d=e.target.closest('details');if(d&&d.closest('.pack'))d.firstElementChild.textContent=`Out in the real world: ${d.querySelectorAll(':checked').length} of 4 done`});
$('tpr').onclick=()=>{D.o.pr=D.o.pr===0?1:0;save();home()};$('tau').onclick=()=>{D.o.au=D.o.au===0?1:0;save();home()};
$('hard').onclick=()=>play('hard');$('exam').onclick=()=>play('exam');$('quit').onclick=home;
let arm=0;$('reset').onclick=()=>{if(!arm){arm=1;$('reset').textContent='Tap again to delete all stars';setTimeout(()=>{arm=0;$('reset').textContent='Reset my stars'},4000)}else{D={...fresh(),o:D.o};save();home();scrollTo(0,0)}};
home();
