const $=i=>document.getElementById(i),shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// kinds 0-4 keep their numbers so saved stars still fit; KO is the order shown
const K=['Letters','Syllables','der die das','Read','Speak','Listen','Spell','Mini stories','Rhyme'],KO=[0,5,1,6,2,3,7,8,4],SO=[8,9,10,0,1,2,3,4,5,6,7,11,12,13,14,15,16,17,18,19,20,21,22,23,24],KEY='german-first-steps';
const CAN=['I can name every letter and say its sound.','I can read a new short sentence out loud.','I can write down easy words that I hear.','I can say my name, my age and where I come from.','I can ask for help, for the toilet and to hear it again.','I can count to 20.','I can talk about my family, my day and what I like for one minute.','I can follow a five-minute children’s cartoon roughly.'];
const yt=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q),MK='https://miniklexikon.zum.de/wiki/Hauptseite';
// real-life steps per pack, getting harder: [kind, task, link text, link]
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
let D={s:{},h:{},c:{},o:{}};const load=o=>{if(o&&o.s)D={s:o.s,h:o.h||{},c:o.c||{},o:o.o||{},x:o.x}};
try{load(JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};
const stars=n=>'★'.repeat(n||0)+'☆'.repeat(3-(n||0));
const packs=(i,ks)=>ks.map(k=>'p'+i+k);
// the path: one step after another. g = what you can do afterwards, h = write by hand
const STEP=[
{t:'Step 0: hello and the alphabet',g:'Greet someone, say your name, and say every letter’s German name.',h:'Write your name in big letters. Say each letter in German.',ids:['s0','s8','s9','s10','s1']},
{t:'Step 1: your first words',g:'Read words like Oma and Salat, and your first two mini stories.',h:'Write L O A M I S T, big and small, then Oma, Mama, Salat.',ids:[...packs(0,KO),'s2']},
{t:'Step 2: this is a …',g:'Name things around you, and say who you are.',h:'Write Ente, Nase, Opa. Then: Das ist Opa.',ids:[...packs(1,KO),'s3','s4','w0','w1']},
{t:'Step 3: I have, I play',g:'Say what you have and what you do, and ask where something is.',h:'Write Hund, Eis, Brot. Then: Der Hund will das Brot.',ids:[...packs(2,KO),'s11','s12','w2','w3']},
{t:'Step 4: at school',g:'Understand your teacher, ask for help, and ask questions.',h:'Write Buch, Schule, Biene. Then: Ich habe ein Buch.',ids:[...packs(3,KO),'s5','s6','s22','w4','w5']},
{t:'Step 5: no, not me',g:'Say no, talk about more than one thing, and read ä, ö and ü.',h:'Write Tür, Löwe, Bär. Then: Die Tür ist grün.',ids:[...packs(4,KO),'s7','s13','s14','w6','w7']},
{t:'Step 6: the last letters',g:'Read any German word out loud, even one you do not know.',h:'Write Taxi, Fuß, Schnecke. Then a sentence of your own.',ids:[...packs(5,KO),'s15','s16','s23','w8','w9']},
{t:'Step 7: talk about your life',g:'Tell your day, your feelings and the weather in full sentences.',h:'Write three sentences about today.',ids:['s17','s18','s19','s20','s21','s24','w10','w11']},
{t:'Step 8: real stories',g:'Read a whole story and answer questions about it in German.',h:'Write your own four-line story.',ids:R.map((_,i)=>'r'+i)}];
const order=STEP.flatMap(s=>s.ids);
const label=id=>id==='hard'?'Tricky words':id==='exam'?'Final test':id[0]==='s'?S[+id.slice(1)][0]:id[0]==='w'?W[+id.slice(1)][0]:id[0]==='r'?R[+id.slice(1)][0]:'Pack '+(+id[1]+1)+', '+K[id[2]];

// audio: MP3 clips stored as base64 text, played through blob URLs
const urls={};let player=null;
const stop=()=>{if(player){player.pause();player=null}};
const say=(t,slow)=>{const b=AU[t];if(!b)return;try{stop();if(!urls[t]){const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);urls[t]=URL.createObjectURL(new Blob([u],{type:'audio/mpeg'}))}
 player=new Audio(urls[t]);player.preservesPitch=true;player.playbackRate=slow?.7:1;const p=player.play();if(p)p.catch(()=>{})}catch(e){}};
const auto=t=>{if(D.o.au!==0)say(t)};
const ear=t=>AU[t]?`<div><span class="ears"><button data-say="${t}">Hear it</button><button data-say="${t}" data-slow="1">Slowly</button></span></div>`:'';
const pr=t=>PR[t]?`<span class="pr">${PR[t].split(' ').map(w=>w.includes('-')?`<span style="white-space:nowrap">${w}</span>`:w).join(' ')}</span>`:'';
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b)say(b.dataset.say,b.dataset.slow)});

const word=w=>w[1].replace(/-/g,''),full=w=>w[0]+' '+word(w),syl=w=>w[1].split('-').map((x,i)=>`<span class="${i%2?'s1':''}">${x}</span>`).join('');
const plain=l=>l[2].replace(/[\[\]]/g,''),art=(a,t)=>`<b class="${a}">${a}</b> ${t}`;
const pick=(a,not,n)=>shuf(a.filter(x=>x!==not)).slice(0,n);
// each maker returns one question: {id, h: prompt, ask, o: options, a: right answer, x: shown after, v: audio key} or b: pieces in order
const qL=(p,l)=>({id:'L'+plain(l),h:`<div class="pic">${l[4]}</div><div class="big">${l[2].replace(/\[.*\]/,'<span class="s1">__</span>')}</div><p>${l[5]}</p>`,ask:'Which letters are missing?',o:shuf([l,...pick(P[p].l,l,2)]).map(x=>x[0]),a:l[0],c:'c3',x:art(l[3],plain(l)),v:l[3]+' '+plain(l)});
const piece=(own,bank,n)=>shuf([...own,...shuf([...new Set(bank)].filter(x=>!own.includes(x))).slice(0,n)]);
const qB=(p,w)=>{const own=w[1].split('-');return{id:'B'+word(w),h:`<div class="pic">${w[2]}</div><p>${w[3]}</p>`,ask:'Tap the syllables in order.',b:own,t:piece(own,P[p].w.flatMap(x=>x[1].split('-')),own.length>2?1:2),j:'',x:art(w[0],syl(w)),v:full(w)}};
const qC=(p,w)=>{const own=[...word(w)];return{id:'C'+word(w),h:`<div class="pic">${w[2]}</div><p>${w[3]}</p>${ear(full(w))}`,ask:'Listen and spell it.',b:own,t:piece(own,P.slice(0,p+1).flatMap(q=>q.w.flatMap(x=>[...word(x).toLowerCase()])),2),j:'',x:art(w[0],word(w)),v:full(w),snd:1}};
const qA=w=>({id:'A'+word(w),h:`<div class="pic">${w[2]}</div><div class="big">${word(w)}</div><p>${w[3]}</p>`,ask:'der, die or das?',o:['der','die','das'],a:w[0],c:'c3 art',x:art(w[0],word(w)),v:full(w)});
const qH=(set,w)=>({id:'H'+word(w),h:`<div class="big">What do you hear?</div>${ear(full(w))}`,ask:'Listen, then choose.',o:shuf([w,...pick(set,w,2)]).map(x=>x[2]+' '+x[3]),a:w[2]+' '+w[3],x:art(w[0],word(w)),v:full(w),snd:1});
const qS=(s,blind)=>({id:(blind?'E':'S')+s[0],h:blind?`<div class="big">What did you hear?</div>${ear(s[0])}`:`<div class="big">${s[0]}</div>${ear(s[0])}`,ask:'What does it mean?',o:shuf(s.slice(1)),a:s[1],x:`<b>${s[0]}</b><br>${s[1]}`,v:s[0],snd:blind});
const qW=(set,x,m)=>({id:'W'+x[0],h:m===2?`<div class="big">What do you hear?</div>${ear(x[0])}`:`<div class="big">${x[m?1:0]}</div>${m?'':ear(x[0])}`,ask:set.abc?(m===1?'Which letter has this name?':m?'Which letter is it?':'What is this letter called?'):m===1?'How do you say it in German?':'What does it mean?',o:shuf([x,...pick(set,x,2)]).map(y=>y[m===1||(set.abc&&m===2)?0:1]),a:x[m===1||(set.abc&&m===2)?0:1],x:`<b>${x[0]}</b> = ${x[1]}`,v:x[0],snd:m===2});
const qK=t=>({id:'K'+t[1],h:`<div class="big">${t[0]}</div>`,ask:'Say it out loud in German, then check.',k:1,x:t[1],v:t[1]});
const filled=g=>g[0].replace('__',g[1]).replace(/^[^A-Za-zÄÖÜ]+/,'');
const qG=g=>({id:'G'+g[0],h:`<div class="big">${g[0].replace('__','<span class="s1">____</span>')}</div><p>${g[g.length-1]}</p>`,ask:'Which word fits?',o:shuf(g.slice(1,-1)),a:g[1],x:`<b>${filled(g)}</b>`,v:filled(g)});
const qO=o=>{const own=o[0].replace(/[.!?]$/,'').split(' ');return{id:'O'+o[0],h:`<p style="font-size:21px">${o[1]}</p>`,ask:'Tap the words in order.',b:own,t:shuf(own),j:' ',x:`<b>${o[0]}</b>`,v:o[0]}};
const lines=(a,v)=>`<div class="story">${a.map(l=>`<button data-say="${l[0]}">${l[0]}${pr(l[0])}${l[1]?`<em>${l[1]}</em>`:''}</button>`).join('')}</div>`;
const qT=(id,h,q,v)=>({id:'T'+id+q[0],h,ask:q[0]+(PR[q[0]]?pr(q[0]):''),o:shuf(q.slice(1)),a:q[1],x:q[1],v:AU[q[0]]?'':v});
S.forEach(s=>{if(s[2])s[1].abc=1});
const every=()=>[...P.flatMap((p,i)=>[...p.l.map(l=>qL(i,l)),...p.w.flatMap(w=>[qB(i,w),qC(i,w),qA(w),qH(p.w,w)]),...p.s.flatMap(s=>[qS(s),qS(s,1)]),...T[i].map(qK)]),...S.flatMap(s=>s[1].map((x,i)=>qW(s[1],x,i%3))),...W.flatMap(w=>[...w[3].map(qG),...w[4].map(qO)])];

let G=null;
function play(id){
 G={id,cards:[],q:[],i:0,miss:0,done:0};const n=+id.slice(1);
 if(id==='hard')G.q=shuf(every().filter(q=>D.h[q.id])).slice(0,12);
 else if(id==='exam'){const p=()=>shuf(P.flatMap((p,i)=>p.w.map(w=>[i,w])));G.q=shuf([...shuf(P.flatMap((p,i)=>p.l.map(l=>qL(i,l)))).slice(0,4),...p().slice(0,4).map(x=>qC(...x)),...p().slice(0,4).map(x=>qA(x[1])),...p().slice(0,4).map(x=>qH(P[x[0]].w,x[1])),...shuf(P.flatMap(p=>p.s)).slice(0,5).map((s,i)=>qS(s,i%2)),...shuf(W.flatMap(w=>w[3])).slice(0,4).map(qG)])}
 else if(id[0]==='s'){const s=S[n][1];G.cards=s.map(x=>({h:`<div class="big">${x[0]}</div>${s.abc?'':pr(x[0])}<p style="font-size:21px">${x[1]}</p>${ear(x[0])}`,v:x[0]}));const r=Math.random()*3|0;G.q=shuf(s).slice(0,10).map((x,i)=>qW(s,x,(i+r)%3))}
 else if(id[0]==='w'){const w=W[n];G.cards=[{h:`<div class="ex"><h3>${w[0]}</h3><div>${w[1]}</div></div>${lines(w[2])}`,v:''}];G.q=[...shuf(w[3]).map(qG),...w[4].map(qO)]}
 else if(id[0]==='r'){const r=R[n];G.cards=[{h:`<div class="pic">${r[1]}</div><h3>${r[0]}</h3>${lines(r[2])}`,v:'',en:1}];G.q=r[3].map(q=>qT(r[0],`<h3>${r[1]} ${r[0]}</h3>${lines(r[2].map(l=>[l[0]]))}`,q,''))}
 else{const p=+id[1],k=+id[2],d=P[p];
  if(k===0){G.cards=d.l.map(l=>{const v=l[3]+' '+plain(l);return{h:`<div class="let">${l[0]}</div><p>${l[1]}</p><div class="pic">${l[4]}</div><div class="big"><span class="${l[3]}">${l[3]}</span> ${l[2].replace('[','<span class="s1">').replace(']','</span>')}</div>${pr(v)}<p>${l[5]}</p>${ear(v)}`,v}});G.q=shuf(d.l).map(l=>qL(p,l))}
  if(k===1)G.q=shuf(d.w.filter(w=>w[1].includes('-'))).slice(0,9).map(w=>qB(p,w));
  if(k===2)G.q=shuf(d.w).slice(0,10).map(qA);
  if(k===3)G.q=d.s.map(s=>qS(s));
  if(k===4){G.cards=T[p].map(t=>({h:`<div class="big">${t[1]}</div>${pr(t[1])}<p style="font-size:20px">${t[0]}</p><p>Listen, then say it three times.</p>${ear(t[1])}`,v:t[1]}));G.q=shuf(T[p]).map(qK)}
  if(k===5){G.cards=d.w.map(w=>({h:`<div class="pic">${w[2]}</div><div class="big">${art(w[0],syl(w))}</div>${pr(full(w))}<p>${w[3]}</p>${ear(full(w))}`,v:full(w)}));G.q=[...shuf(d.w).slice(0,7).map(w=>qH(d.w,w)),...shuf(d.s).slice(0,3).map(s=>qS(s,1))]}
  if(k===6)G.q=shuf(d.w).slice(0,7).map(w=>qC(p,w));
  if(k===7)G.q=d.t.flatMap(t=>t[2].map(q=>({...qT(t[0],`<div class="story"><button data-say="${t[0]}">${t[0]}${pr(t[0])}</button></div>`,q,t[0]),x:q[1]+`<br><span style="font-size:17px">${t[1]}</span>`})));
  if(k===8){const y=Y[p],v=y[0].join(' ');G.cards=[{h:`<div class="big" style="font-size:27px">${y[0].join('<br>')}</div>${pr(v)}<p style="margin-top:12px">${y[1]}</p>${ear(v)}<p style="margin-top:12px">Clap the beat. Say it with the voice, then alone, then faster.</p>`,v}];G.q=[{id:'Y'+p,h:`<div class="big" style="font-size:27px">${y[0].join('<br>')}</div>${ear(v)}`,ask:`What rhymes with ${y[2][0]}?`,o:shuf(y[2].slice(1)),a:y[2][1],x:`${y[2][0]} / ${y[2][1]}`,v:''}]}}
 G.n=G.q.length;if(!G.n)return home();$('home').hidden=true;$('game').hidden=false;scrollTo(0,0);G.cards.length?card():ask()}
const bar=()=>$('bar').style.width=100*(G.cards.length?(G.i+G.done)/(G.cards.length+G.n):G.done/G.n)+'%';
function card(){const c=G.cards[G.i];bar();if(c.en)$('stage').classList.add('noen');
 $('stage').innerHTML=`<div class="card">${c.h}</div>${c.en?'<p><button id="en1">Show English</button></p>':''}<div class="nav">${G.i?'<button id="cb">Back</button>':''}<button class="go" id="cn">${G.i<G.cards.length-1?'Next':'Start the game'}</button></div>`;
 if(c.en)$('en1').onclick=()=>{$('en1').textContent=$('stage').classList.toggle('noen')?'Show English':'Hide English'};
 if(G.i)$('cb').onclick=()=>{G.i--;card()};$('cn').onclick=()=>{G.i++;G.i<G.cards.length?card():ask()};if(c.v)auto(c.v)}
function ask(){bar();const q=G.q[0];if(!q)return end();let bad=false,pos=0;const exam=G.id==='exam',isArt=/art/.test(q.c);
 $('stage').innerHTML=`<div class="card">${q.h}${q.b?'<div class="slot big" id="slot"></div>':''}</div><p><b>${q.ask}</b></p>`+(q.b?`<div class="tiles">${q.t.map(t=>`<button>${t}</button>`).join('')}</div>`:q.k?'':`<div class="opts ${q.c||''}">${q.o.map(o=>`<button class="${isArt?'b'+o:''}">${o}</button>`).join('')}</div>`)+'<div id="fb" aria-live="polite"></div>';
 if(q.snd)say(q.v);
 const bs=[...$('stage').querySelectorAll('.opts button,.tiles button')];
 const wrong=b=>{if(!bad){bad=true;G.miss++;D.h[q.id]=1;save()}b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake')};
 const right=()=>{bs.forEach(b=>b.disabled=true);G.q.shift();const again=bad&&!exam&&(q.re||0)<2;
  if(again)G.q.push({...q,re:(q.re||0)+1,o:isArt?q.o:q.o&&shuf(q.o),t:q.t&&shuf(q.t)});else{G.done++;if(!bad&&!q.re)delete D.h[q.id]}save();
  $('fb').innerHTML=`<p style="font-size:20px">${again?'Got it. You’ll see this one again.':bad?'Got it.':['Super!','Toll!','Prima!','Genau!'][Math.random()*4|0]}<br>${q.x}${pr(q.v)}</p>${ear(q.v)}<p style="margin-top:10px"><button class="go" id="nx">Next</button></p>`;bar();$('nx').onclick=ask;$('nx').focus({preventScroll:true});$('nx').scrollIntoView({block:'nearest'});if(q.v)auto(q.v)};
 if(q.k){$('fb').innerHTML='<button class="go" id="sh">Show me</button>';$('sh').onclick=()=>{$('fb').innerHTML=`<div class="card big">${q.x}${pr(q.v)}</div>${ear(q.v)}<p style="margin-top:12px">Did you say it?</p><div class="nav"><button id="kn">Not yet</button><button class="go" id="ky">Yes</button></div>`;say(q.v);
  const go=ok=>{G.q.shift();if(ok||q.re>1){G.done++;if(!q.re)delete D.h[q.id]}else{G.miss++;D.h[q.id]=1;G.q.push({...q,re:(q.re||0)+1})}save();ask()};$('kn').onclick=()=>go(0);$('ky').onclick=()=>go(1)}}
 bs.forEach((b,i)=>b.onclick=()=>{
  if(q.b){if(b.textContent===q.b[pos]){$('slot').insertAdjacentHTML('beforeend',`<span class="${pos%2&&q.id[0]==='B'?'s1':''}">${q.b[pos]}</span>${q.j}`);b.style.visibility='hidden';if(++pos===q.b.length)right()}else wrong(b)}
  else if(q.o[i]===q.a){if(isArt)bs.forEach(x=>x!==b&&x.classList.add('dim'));else b.classList.add('ok');right()}
  else{b.classList.add(isArt?'dim':'no');wrong(b);b.disabled=true}})}
function end(){const n=G.miss===0?3:G.miss<3?2:1,id=G.id,ex=id==='exam',ok=G.n-G.miss;if(ex)D.x=Math.max(D.x||0,ok);else if(id!=='hard')D.s[id]=Math.max(D.s[id]||0,n);save();
 const nx=order.find(o=>!D.s[o]);$('bar').style.width='100%';
 $('stage').innerHTML=`<div class="card">${id==='hard'?'':ex?`<div class="let">${ok} / ${G.n}</div>`:`<div class="let" style="color:var(--red)">${stars(n)}</div>`}<div class="big">${ex?(ok>=21?'Geschafft!':'Fast!'):n===3?'Perfekt!':'Gut gemacht!'}</div><p>${ex?(ok>=21?'That is a grade 1 pass. Tick the checklist too.':'You need 21. Practise your tricky words, then try again.'):n===3?'No mistakes.':'Play it again for three stars, or move on.'}</p></div>${id!=='hard'&&!ex&&doIt(id)?`<div class="card"><h3>Now in real life</h3><p>${doIt(id)}</p></div>`:''}<div class="opts">${nx?`<button class="go" id="en">Next: ${label(nx)}</button>`:''}${id==='hard'?'':'<button id="ea">Play again</button>'}<button id="eh">Home</button></div>`;
 if(nx)$('en').onclick=()=>play(nx);if($('ea'))$('ea').onclick=()=>play(id);$('eh').onclick=home}
function tab(t){D.o.t=t;document.querySelectorAll('[data-tab]').forEach(e=>e.hidden=e.dataset.tab!==t);document.querySelectorAll('[data-t]').forEach(e=>{e.setAttribute('role','tab');e.setAttribute('aria-selected',e.dataset.t===t)})}
function home(){G=null;stop();$('stage').classList.remove('noen');$('game').hidden=true;$('home').hidden=false;
 const nx0=order.find(o=>!D.s[o]);
 const b=(id,t)=>`<button data-p="${id}">${t}<span class="st" aria-label="${D.s[id]||0} of 3 stars">${stars(D.s[id])}</span></button>`;
 const now=STEP.findIndex(s=>s.ids.some(o=>!D.s[o]));
 $('path').innerHTML=STEP.map((s,i)=>{const k=s.ids.filter(o=>D.s[o]).length,all=k===s.ids.length;return `<li class="${i===now?'now':all?'ok':''}"><b>${all?'✓':i}</b><details ${i===now?'open':''}><summary><span>${s.t}<br><small>${k} of ${s.ids.length} rounds</small></span></summary><p><b>Then you can:</b> ${s.g}</p><div class="grid">${s.ids.map(o=>b(o,label(o).replace(/^Pack \d, /,'')).replace('<button','<button'+(o===nx0?' class="go"':''))).join('')}</div><label><input type="checkbox" id="canh${i}" ${D.c['h'+i]?'checked':''}><span><b>On paper.</b> ${s.h}</span></label>${i>0&&i<7?`<p>Real-life steps for this pack are under Letters.</p>`:''}</details></li>`}).join('');
 $('sets').innerHTML=SO.map(i=>b('s'+i,S[i][0])).join('');
 const cur=Math.max(0,P.findIndex((_,i)=>KO.some(k=>!D.s['p'+i+k])));
 $('packs').innerHTML=P.map((p,i)=>`<div class="card pack"><h3>Pack ${i+1}<span>${p.n}</span></h3><div class="row">${KO.map(j=>b('p'+i+j,K[j])).join('')}</div><details ${i===cur?'open':''}><summary>Out in the real world: ${M[i].filter((_,k)=>D.c['m'+i+k]).length} of 4 done</summary>${M[i].map((m,k)=>`<label><input type="checkbox" id="canm${i}${k}" ${D.c['m'+i+k]?'checked':''}><span><b>${m[0]}.</b> ${m[1]}${m[3]?` <a href="${m[3]}">${m[2]}</a>`:''}</span></label>`).join('')}</details></div>`).join('');
 $('work').innerHTML=W.map((w,i)=>b('w'+i,w[0])).join('');$('long').innerHTML=R.map((r,i)=>b('r'+i,`<span style="font-size:30px">${r[1]}</span><br>${r[0]}`)).join('');
 $('can').innerHTML=CAN.map((c,i)=>`<label><input type="checkbox" id="can${i}" ${D.c[i]?'checked':''}>${c}</label>`).join('');
 $('exr').textContent=D.x?`Best so far: ${D.x} of 25. A pass is 21.`:'A pass is 21 of 25 right first time.';
 const t=order.reduce((a,o)=>a+(D.s[o]||0),0),h=every().filter(q=>D.h[q.id]).length,nx=order.find(o=>!D.s[o]);
 $('tot').textContent=t+' of '+order.length*3;$('next').textContent=nx?(t?'Next: ':'Start: ')+label(nx):'Take the final test';$('next').onclick=()=>play(nx||'exam');
 $('hardn').textContent=h?h+' to fix. Get one right first time and it leaves the list.':'Empty for now. Anything you get wrong lands here.';$('hard').hidden=!h;
 const C=['#ff8a1f','#2f7de1','#37a862','#fff','#b04fd0'],m=Math.min(11,3+Math.floor(t/25));
 $('sweets').innerHTML=Array.from({length:m},(_,i)=>`<circle cx="${194+(i*29)%84}" cy="${158-Math.floor(i/3)*19+(i%3)*5}" r="14" fill="${C[i%5]}"/><path d="M${187+(i*29)%84} ${153-Math.floor(i/3)*19+(i%3)*5}q4-6 10-5" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`).join('');
 $('tpr').textContent='Pronunciation: '+(D.o.pr===0?'off':'on');$('tau').textContent='Play sound by itself: '+(D.o.au===0?'off':'on');document.body.classList.toggle('nopr',D.o.pr===0);tab(D.o.t||'path')}
$('home').addEventListener('click',e=>{const b=e.target.closest('[data-p]'),t=e.target.closest('[data-t]');if(b)play(b.dataset.p);if(t){tab(t.dataset.t);save()}});
$('home').addEventListener('change',e=>{if(!e.target.id.startsWith('can'))return;D.c[e.target.id.slice(3)]=e.target.checked?1:0;save();const d=e.target.closest('details');if(d&&d.closest('.pack'))d.firstElementChild.textContent=`Out in the real world: ${d.querySelectorAll(':checked').length} of 4 done`});
$('tpr').onclick=()=>{D.o.pr=D.o.pr===0?1:0;save();home()};$('tau').onclick=()=>{D.o.au=D.o.au===0?1:0;save();home()};
$('hard').onclick=()=>play('hard');$('exam').onclick=()=>play('exam');$('quit').onclick=home;
let arm=0;$('reset').onclick=()=>{if(!arm){arm=1;$('reset').textContent='Tap again to delete all stars';setTimeout(()=>{arm=0;$('reset').textContent='Reset my stars'},4000)}else{D={s:{},h:{},c:{},o:D.o};save();home();scrollTo(0,0)}};
const hot=window.claude&&window.claude.hot;
if(hot&&hot.snapshot)hot.snapshot(()=>({D,g:G&&G.id}));
const start=d=>{if(d&&d.D)load(d.D);home();if(d&&d.g&&(['hard','exam'].includes(d.g)||order.includes(d.g)))play(d.g)};
hot&&hot.ready?hot.ready(start):start(hot&&hot.data);
