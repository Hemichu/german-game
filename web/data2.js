// Grade 2 content + drill tables. Loaded after data.js (grade 1). Grade 1 arrays are only appended to,
// so grade 1 round ids (s0.., w0.., r0..) and saved stars stay valid.
// Nouns: "article|singular|plural|emoji|English|grade". Plural "-" = no plural in use.
const NOUNS=`der|Hund|Hunde|🐶|dog|1
die|Katze|Katzen|🐱|cat|1
das|Haus|Häuser|🏠|house|1
das|Buch|Bücher|📖|book|1
der|Ball|Bälle|⚽|ball|1
die|Maus|Mäuse|🐭|mouse|1
der|Apfel|Äpfel|🍎|apple|1
die|Banane|Bananen|🍌|banana|1
das|Ei|Eier|🥚|egg|1
der|Baum|Bäume|🌳|tree|1
die|Blume|Blumen|🌷|flower|1
das|Auto|Autos|🚗|car|1
der|Stern|Sterne|⭐|star|1
die|Schule|Schulen|🏫|school|1
das|Bett|Betten|🛏️|bed|1
der|Stuhl|Stühle|🪑|chair|1
der|Tisch|Tische|🪵|table|1
die|Tür|Türen|🚪|door|1
das|Fenster|Fenster|🪟|window|1
die|Lampe|Lampen|💡|lamp|1
die|Tasse|Tassen|☕|cup|1
der|Fisch|Fische|🐟|fish|1
der|Vogel|Vögel|🐦|bird|1
die|Ente|Enten|🦆|duck|1
der|Hase|Hasen|🐰|rabbit|1
das|Schaf|Schafe|🐑|sheep|1
die|Kuh|Kühe|🐮|cow|1
das|Pferd|Pferde|🐴|horse|1
der|Löwe|Löwen|🦁|lion|1
der|Elefant|Elefanten|🐘|elephant|1
der|Bär|Bären|🐻|bear|1
die|Biene|Bienen|🐝|bee|1
die|Spinne|Spinnen|🕷️|spider|1
die|Schnecke|Schnecken|🐌|snail|1
der|Igel|Igel|🦔|hedgehog|1
die|Eule|Eulen|🦉|owl|1
die|Giraffe|Giraffen|🦒|giraffe|1
das|Zebra|Zebras|🦓|zebra|1
der|Pinguin|Pinguine|🐧|penguin|1
der|Wal|Wale|🐋|whale|1
die|Nase|Nasen|👃|nose|1
das|Auge|Augen|👁️|eye|1
das|Ohr|Ohren|👂|ear|1
der|Mund|Münder|👄|mouth|1
die|Hand|Hände|✋|hand|1
der|Fuß|Füße|🦶|foot|1
der|Kopf|Köpfe|🙂|head|1
das|Bein|Beine|🦵|leg|1
der|Arm|Arme|💪|arm|1
die|Hose|Hosen|👖|trousers|1
die|Jacke|Jacken|🧥|jacket|1
der|Schuh|Schuhe|👟|shoe|1
die|Mütze|Mützen|🧢|cap, hat|1
das|Kleid|Kleider|👗|dress|1
der|Kuchen|Kuchen|🍰|cake|1
das|Brot|Brote|🍞|bread|1
der|Käse|-|🧀|cheese|1
die|Milch|-|🥛|milk|1
das|Eis|-|🍦|ice cream|1
die|Tomate|Tomaten|🍅|tomato|1
die|Birne|Birnen|🍐|pear|1
der|Salat|Salate|🥗|salad|1
die|Wolke|Wolken|☁️|cloud|1
die|Sonne|Sonnen|☀️|sun|1
der|Mond|Monde|🌙|moon|1
das|Kind|Kinder|🧒|child|1
die|Mutter|Mütter|👩|mother|1
der|Vater|Väter|👨|father|1
der|Bruder|Brüder|👦|brother|1
die|Schwester|Schwestern|👧|sister|1
der|Junge|Jungen|👦|boy|1
das|Mädchen|Mädchen|👧|girl|1
der|Freund|Freunde|🧑‍🤝‍🧑|friend (boy)|1
die|Freundin|Freundinnen|👭|friend (girl)|1
die|Uhr|Uhren|⏰|clock|1
der|Ring|Ringe|💍|ring|1
das|Geschenk|Geschenke|🎁|present|1
die|Rakete|Raketen|🚀|rocket|1
der|Rucksack|Rucksäcke|🎒|backpack|1
der|Schlüssel|Schlüssel|🔑|key|1
die|Straße|Straßen|🛣️|street|1
die|Brücke|Brücken|🌉|bridge|1
das|Tor|Tore|🥅|goal|1
der|Stift|Stifte|✏️|pencil|2
das|Heft|Hefte|📓|exercise book|2
die|Schere|Scheren|✂️|scissors|2
der|Kleber|Kleber|🧴|glue|2
das|Lineal|Lineale|📏|ruler|2
die|Tafel|Tafeln|🟩|board|2
der|Lehrer|Lehrer|👨‍🏫|teacher (man)|2
die|Lehrerin|Lehrerinnen|👩‍🏫|teacher (woman)|2
die|Klasse|Klassen|🧑‍🎓|class|2
die|Pause|Pausen|🔔|break|2
die|Zahl|Zahlen|🔢|number|2
die|Aufgabe|Aufgaben|📝|task|2
das|Wort|Wörter|🔤|word|2
der|Satz|Sätze|💬|sentence|2
die|Seite|Seiten|📄|page|2
der|Computer|Computer|💻|computer|2
der|Roboter|Roboter|🤖|robot|2
das|Handy|Handys|📱|mobile phone|2
das|Spiel|Spiele|🎲|game|2
der|Spieler|Spieler|🏃|player|2
die|Mannschaft|Mannschaften|👕|team|2
der|Trainer|Trainer|🧢|coach|2
das|Stadion|Stadien|🏟️|stadium|2
der|Sport|-|🏅|sport|2
die|Zeit|Zeiten|⏳|time|2
der|Tag|Tage|📅|day|2
die|Woche|Wochen|🗓️|week|2
das|Jahr|Jahre|🎂|year|2
der|Monat|Monate|🗓️|month|2
der|Morgen|Morgen|🌅|morning|2
der|Abend|Abende|🌆|evening|2
die|Nacht|Nächte|🌃|night|2
der|Winter|Winter|❄️|winter|2
der|Sommer|Sommer|🌞|summer|2
der|Frühling|Frühlinge|🌱|spring|2
der|Herbst|Herbste|🍂|autumn|2
der|Regen|-|🌧️|rain|2
der|Schnee|-|🌨️|snow|2
der|Wind|Winde|🌬️|wind|2
der|Garten|Gärten|🏡|garden|2
die|Wiese|Wiesen|🌾|meadow|2
der|Wald|Wälder|🌲|forest|2
der|Berg|Berge|⛰️|mountain|2
das|Meer|Meere|🌊|sea|2
der|Fluss|Flüsse|🏞️|river|2
die|Stadt|Städte|🏙️|town, city|2
das|Dorf|Dörfer|🏘️|village|2
der|Bus|Busse|🚌|bus|2
der|Zug|Züge|🚆|train|2
das|Flugzeug|Flugzeuge|✈️|plane|2
das|Fahrrad|Fahrräder|🚲|bike|2
das|Zimmer|Zimmer|🚪|room|2
die|Küche|Küchen|🍳|kitchen|2
das|Bad|Bäder|🛁|bathroom|2
der|Teller|Teller|🍽️|plate|2
die|Gabel|Gabeln|🍴|fork|2
der|Löffel|Löffel|🥄|spoon|2
das|Messer|Messer|🔪|knife|2
die|Flasche|Flaschen|🍾|bottle|2
das|Glas|Gläser|🥛|glass|2
die|Suppe|Suppen|🍲|soup|2
die|Nudel|Nudeln|🍝|noodle|2
die|Kartoffel|Kartoffeln|🥔|potato|2
die|Möhre|Möhren|🥕|carrot|2
die|Erdbeere|Erdbeeren|🍓|strawberry|2
die|Pflanze|Pflanzen|🪴|plant|2
die|Wurzel|Wurzeln|🌱|root|2
das|Blatt|Blätter|🍃|leaf|2
die|Blüte|Blüten|🌸|blossom|2
die|Raupe|Raupen|🐛|caterpillar|2
der|Schmetterling|Schmetterlinge|🦋|butterfly|2
die|Ameise|Ameisen|🐜|ant|2
die|Ziege|Ziegen|🐐|goat|2
der|Esel|Esel|🫏|donkey|2
der|Wolf|Wölfe|🐺|wolf|2
der|Fuchs|Füchse|🦊|fox|2
der|Hai|Haie|🦈|shark|2
das|Tier|Tiere|🐾|animal|2
der|Arzt|Ärzte|🧑‍⚕️|doctor (man)|2
die|Ärztin|Ärztinnen|👩‍⚕️|doctor (woman)|2
der|Zahn|Zähne|🦷|tooth|2
der|Bauch|Bäuche|🤰|tummy|2
das|Lied|Lieder|🎵|song|2
die|Trommel|Trommeln|🥁|drum|2
die|Gitarre|Gitarren|🎸|guitar|2
das|Bild|Bilder|🖼️|picture|2
die|Farbe|Farben|🎨|colour, paint|2
der|Geburtstag|Geburtstage|🎉|birthday|2
die|Party|Partys|🥳|party|2
die|Torte|Torten|🎂|layer cake|2
die|Kerze|Kerzen|🕯️|candle|2
der|Euro|Euros|💶|euro|2
der|Laden|Läden|🏪|shop|2
der|Markt|Märkte|🧺|market|2
die|Frage|Fragen|❓|question|2
die|Antwort|Antworten|💡|answer|2`.split('\n').map(l=>l.split('|')).map(a=>({a:a[0],s:a[1],p:a[2],e:a[3],en:a[4],g:+a[5]}));

// Verbs: "infinitive|English|ich,du,er/sie/es,wir,ihr,sie|Perfekt (er ...)|grade"
const VERBS=`sein|be|bin,bist,ist,sind,seid,sind|ist gewesen|1
haben|have|habe,hast,hat,haben,habt,haben|hat gehabt|1
heißen|be called|heiße,heißt,heißt,heißen,heißt,heißen|hat geheißen|1
spielen|play|spiele,spielst,spielt,spielen,spielt,spielen|hat gespielt|1
malen|paint|male,malst,malt,malen,malt,malen|hat gemalt|1
lernen|learn|lerne,lernst,lernt,lernen,lernt,lernen|hat gelernt|1
machen|do, make|mache,machst,macht,machen,macht,machen|hat gemacht|1
wohnen|live (somewhere)|wohne,wohnst,wohnt,wohnen,wohnt,wohnen|hat gewohnt|1
kommen|come|komme,kommst,kommt,kommen,kommt,kommen|ist gekommen|1
gehen|go, walk|gehe,gehst,geht,gehen,geht,gehen|ist gegangen|1
trinken|drink|trinke,trinkst,trinkt,trinken,trinkt,trinken|hat getrunken|1
singen|sing|singe,singst,singt,singen,singt,singen|hat gesungen|1
tanzen|dance|tanze,tanzt,tanzt,tanzen,tanzt,tanzen|hat getanzt|1
hören|hear|höre,hörst,hört,hören,hört,hören|hat gehört|1
sagen|say|sage,sagst,sagt,sagen,sagt,sagen|hat gesagt|1
lachen|laugh|lache,lachst,lacht,lachen,lacht,lachen|hat gelacht|1
essen|eat|esse,isst,isst,essen,esst,essen|hat gegessen|1
sehen|see|sehe,siehst,sieht,sehen,seht,sehen|hat gesehen|1
lesen|read|lese,liest,liest,lesen,lest,lesen|hat gelesen|1
schlafen|sleep|schlafe,schläfst,schläft,schlafen,schlaft,schlafen|hat geschlafen|1
mögen|like|mag,magst,mag,mögen,mögt,mögen|hat gemocht|1
können|can|kann,kannst,kann,können,könnt,können|hat gekonnt|2
wollen|want|will,willst,will,wollen,wollt,wollen|hat gewollt|2
müssen|must, have to|muss,musst,muss,müssen,müsst,müssen|hat gemusst|2
dürfen|be allowed to|darf,darfst,darf,dürfen,dürft,dürfen|hat gedurft|2
fahren|go (by vehicle), drive|fahre,fährst,fährt,fahren,fahrt,fahren|ist gefahren|2
laufen|run|laufe,läufst,läuft,laufen,lauft,laufen|ist gelaufen|2
schreiben|write|schreibe,schreibst,schreibt,schreiben,schreibt,schreiben|hat geschrieben|2
rechnen|do sums|rechne,rechnest,rechnet,rechnen,rechnet,rechnen|hat gerechnet|2
finden|find|finde,findest,findet,finden,findet,finden|hat gefunden|2
helfen|help|helfe,hilfst,hilft,helfen,helft,helfen|hat geholfen|2
geben|give|gebe,gibst,gibt,geben,gebt,geben|hat gegeben|2
nehmen|take|nehme,nimmst,nimmt,nehmen,nehmt,nehmen|hat genommen|2
sprechen|speak|spreche,sprichst,spricht,sprechen,sprecht,sprechen|hat gesprochen|2
schwimmen|swim|schwimme,schwimmst,schwimmt,schwimmen,schwimmt,schwimmen|ist geschwommen|2
kaufen|buy|kaufe,kaufst,kauft,kaufen,kauft,kaufen|hat gekauft|2
bauen|build|baue,baust,baut,bauen,baut,bauen|hat gebaut|2
fragen|ask|frage,fragst,fragt,fragen,fragt,fragen|hat gefragt|2
antworten|answer|antworte,antwortest,antwortet,antworten,antwortet,antworten|hat geantwortet|2
aufstehen|get up|stehe auf,stehst auf,steht auf,stehen auf,steht auf,stehen auf|ist aufgestanden|2
einkaufen|go shopping|kaufe ein,kaufst ein,kauft ein,kaufen ein,kauft ein,kaufen ein|hat eingekauft|2
anrufen|phone|rufe an,rufst an,ruft an,rufen an,ruft an,rufen an|hat angerufen|2
fernsehen|watch TV|sehe fern,siehst fern,sieht fern,sehen fern,seht fern,sehen fern|hat ferngesehen|2`.split('\n').map(l=>l.split('|')).map(a=>({i:a[0],en:a[1],f:a[2].split(','),pf:a[3],g:+a[4]}));
const PRON=['ich','du','er','wir','ihr','sie (they)'];

// ---- grade 1 extra stories (only grade 1 words and grammar) ----
const R1X=[
['Tim und der Ball','⚽🐶',[['Tim hat einen Ball.','Tim has a ball.'],['Der Ball ist rot.','The ball is red.'],['Tim spielt im Garten.','Tim plays in the garden.'],['Da kommt der Hund.','Here comes the dog.'],['Der Hund nimmt den Ball!','The dog takes the ball!'],['Tim lacht: Du bist ein Fußballhund!','Tim laughs: You are a football dog!']],[['Welche Farbe hat der Ball?','Rot','Blau','Grün'],['Wo spielt Tim?','Im Garten','In der Schule','Im Bett'],['Wer nimmt den Ball?','Der Hund','Oma','Mia']]],
['Mia malt','🎨👧',[['Mia malt ein Bild.','Mia paints a picture.'],['Sie malt die Sonne. Die Sonne ist gelb.','She paints the sun. The sun is yellow.'],['Sie malt einen Baum. Der Baum ist grün.','She paints a tree. The tree is green.'],['Sie malt Oma. Oma hat eine Brille.','She paints Grandma. Grandma has glasses.'],['Oma sagt: Das Bild ist toll!','Grandma says: The picture is great!']],[['Was malt Mia zuerst?','Die Sonne','Einen Hund','Ein Auto'],['Welche Farbe hat der Baum?','Grün','Gelb','Rot'],['Was sagt Oma?','Das Bild ist toll!','Das Bild ist rot!','Ich bin müde.']]],
['Wo ist Bo?','🦡❓',[['Mia sucht Bo.','Mia is looking for Bo.'],['Ist Bo in der Küche? Nein.','Is Bo in the kitchen? No.'],['Ist Bo im Bad? Nein.','Is Bo in the bathroom? No.'],['Ist Bo im Bett? Ja!','Is Bo in bed? Yes!'],['Bo schläft. Bo ist müde.','Bo is sleeping. Bo is tired.'],['Gute Nacht, Bo!','Good night, Bo!']],[['Wen sucht Mia?','Bo','Tim','Oma'],['Wo ist Bo?','Im Bett','In der Küche','Im Bad'],['Warum schläft Bo?','Er ist müde.','Er ist hungrig.','Er ist krank.']]],
['Ali hat Hunger','🍎🍌',[['Ali kommt nach Hause.','Ali comes home.'],['Er hat Hunger.','He is hungry.'],['Mama, was gibt es?','Mum, what is there to eat?'],['Es gibt Suppe und Brot.','There is soup and bread.'],['Ali mag keine Suppe.','Ali does not like soup.'],['Aber er isst eine Banane und einen Apfel.','But he eats a banana and an apple.']],[['Wer hat Hunger?','Ali','Mama','Lena'],['Was mag Ali nicht?','Suppe','Bananen','Äpfel'],['Was isst Ali?','Eine Banane und einen Apfel','Suppe und Brot','Eis']]],
['Lena zählt','🔢⭐',[['Es ist Nacht.','It is night.'],['Lena sieht die Sterne.','Lena sees the stars.'],['Sie zählt: eins, zwei, drei …','She counts: one, two, three …'],['Zehn Sterne! Elf! Zwölf!','Ten stars! Eleven! Twelve!'],['Papa sagt: Es sind tausend Sterne.','Dad says: There are a thousand stars.'],['Lena lacht: Dann zähle ich morgen weiter.','Lena laughs: Then I will go on counting tomorrow.']],[['Was sieht Lena?','Sterne','Wolken','Vögel'],['Wann ist es?','In der Nacht','Am Morgen','Am Mittag'],['Wie viele Sterne sind es, sagt Papa?','Tausend','Zwölf','Zehn']]],
['Oma und der Roboter','👵🤖',[['Oma hat einen Roboter.','Grandma has a robot.'],['Der Roboter heißt Robo.','The robot is called Robo.'],['Robo kann sprechen.','Robo can speak.'],['Robo, wie spät ist es?','Robo, what time is it?'],['Es ist drei Uhr.','It is three o’clock.'],['Robo, was ist ein Hund? Ein Hund ist ein Tier.','Robo, what is a dog? A dog is an animal.'],['Oma sagt: Danke, Robo!','Grandma says: Thank you, Robo!']],[['Wie heißt der Roboter?','Robo','Bo','Tim'],['Was kann Robo?','Sprechen','Schwimmen','Malen'],['Wie spät ist es?','Drei Uhr','Zwei Uhr','Zehn Uhr']]]];

// ---- grade 2 word sets [title, [[German, emoji + English]]] ----
const S2=[
['In der Klasse',[['der Stift','✏️ pencil'],['das Heft','📓 exercise book'],['die Schere','✂️ scissors'],['das Lineal','📏 ruler'],['die Tafel','🟩 board'],['der Kleber','🧴 glue'],['die Lehrerin','👩‍🏫 teacher (woman)'],['der Lehrer','👨‍🏫 teacher (man)'],['die Pause','🔔 break'],['die Aufgabe','📝 task']]],
['Frau Wolf sagt',[['Setzt euch, bitte!','👂 Sit down, please!'],['Packt die Hefte aus!','👂 Take out your exercise books!'],['Schlagt Seite zehn auf!','👂 Open page ten!'],['Hört gut zu!','👂 Listen carefully!'],['Meldet euch!','👂 Put your hands up!'],['Arbeitet zu zweit!','👂 Work in pairs!'],['Lies den Satz vor!','👂 Read the sentence out loud!'],['Schreib das Wort an die Tafel!','👂 Write the word on the board!'],['Seid bitte leise!','👂 Please be quiet!'],['Räumt bitte auf!','👂 Please tidy up!']]],
['Mathe-Wörter',[['plus','➕ plus'],['minus','➖ minus'],['gleich','🟰 equals'],['mal','✖️ times'],['die Zahl','🔢 number'],['rechnen','🧮 do sums'],['mehr','⬆️ more'],['weniger','⬇️ less'],['die Hälfte','🌓 half'],['das Doppelte','✌️ double']]],
['Uhr und Zeit',[['Es ist acht Uhr.','🕗 It is eight o’clock.'],['Es ist halb neun.','🕣 It is half past eight.'],['Es ist Viertel nach zwei.','🕑 It is quarter past two.'],['Es ist Viertel vor drei.','🕝 It is quarter to three.'],['am Morgen','🌅 in the morning'],['am Mittag','🌞 at midday'],['am Abend','🌆 in the evening'],['in der Nacht','🌃 at night'],['heute','📅 today'],['gestern','⏪ yesterday'],['morgen','⏩ tomorrow']]],
['Monate',[['Januar','❄️ January'],['Februar','⛄ February'],['März','🌱 March'],['April','🌦️ April'],['Mai','🌷 May'],['Juni','🍓 June'],['Juli','🏖️ July'],['August','🌞 August'],['September','🍎 September'],['Oktober','🎃 October'],['November','🍂 November'],['Dezember','🎄 December']]],
['Fußball',[['das Tor','🥅 goal'],['der Torwart','🧤 goalkeeper'],['die Mannschaft','👕 team'],['der Trainer','🧢 coach'],['das Stadion','🏟️ stadium'],['schießen','🦶 to shoot'],['gewinnen','🏆 to win'],['verlieren','😞 to lose'],['der Elfmeter','⚽ penalty'],['Tor!','🎉 Goal!']]],
['Computer und KI',[['der Computer','💻 computer'],['der Bildschirm','🖥️ screen'],['die Tastatur','⌨️ keyboard'],['die Maus','🖱️ mouse (computer)'],['das Handy','📱 mobile phone'],['der Roboter','🤖 robot'],['die KI','🧠 AI (artificial intelligence)'],['das Programm','📜 program'],['lernen','📚 to learn'],['antworten','💬 to answer']]],
['Natur',[['die Pflanze','🪴 plant'],['die Wurzel','🌱 root'],['das Blatt','🍃 leaf'],['die Blüte','🌸 blossom'],['der Samen','🌰 seed'],['die Raupe','🐛 caterpillar'],['der Schmetterling','🦋 butterfly'],['der Wald','🌲 forest'],['die Wiese','🌾 meadow'],['der Fluss','🏞️ river']]],
['Unterwegs',[['der Bus','🚌 bus'],['der Zug','🚆 train'],['das Flugzeug','✈️ plane'],['das Fahrrad','🚲 bike'],['der Flughafen','🛫 airport'],['der Koffer','🧳 suitcase'],['links','⬅️ left'],['rechts','➡️ right'],['geradeaus','⬆️ straight on'],['die Fahrkarte','🎫 ticket']]],
['Beim Arzt',[['Ich bin krank.','🤒 I am ill.'],['Mein Bauch tut weh.','🤢 My tummy hurts.'],['Ich habe Fieber.','🌡️ I have a temperature.'],['Ich habe Husten.','😷 I have a cough.'],['Mein Kopf tut weh.','🤕 My head hurts.'],['Gute Besserung!','💐 Get well soon!'],['die Ärztin','👩‍⚕️ doctor (woman)'],['der Zahn','🦷 tooth']]]];

// ---- grade 2 sentence workshops [title, explanation, examples, gap-fills, build-the-sentence] ----
const W2=[
['Plurals: -e, -en, -er, -s','German plurals have patterns. Many <b class="die">die</b> words ending in -e add <b>-n</b>: Katze → Katzen. Many short <b class="der">der</b> words add <b>-e</b>, often with an umlaut: Ball → Bälle. Short <b class="das">das</b> words often add <b>-er</b> + umlaut: Haus → Häuser. Words from English add <b>-s</b>: Auto → Autos. In the plural every noun takes <b class="die">die</b>.',[['der Hund – die Hunde','dog – dogs'],['die Blume – die Blumen','flower – flowers'],['das Buch – die Bücher','book – books'],['das Handy – die Handys','phone – phones']],[['Ich habe zwei __. (der Hund)','Hunde','Hunds','Hunden','I have two dogs.'],['Auf dem Tisch liegen drei __. (das Buch)','Bücher','Buchs','Buchen','There are three books on the table.'],['Im Garten sind viele __. (die Blume)','Blumen','Blumes','Blumer','There are many flowers in the garden.'],['Wir haben zwei __. (das Auto)','Autos','Autoe','Auten','We have two cars.'],['Die __ spielen. (das Kind)','Kinder','Kinds','Kinde','The children are playing.']],[['Die Kinder lesen Bücher.','The children read books.'],['Ich sehe drei Vögel.','I see three birds.']]],
['den, einen, keinen: who gets it','The thing you have, see or want takes the accusative. Only <b class="der">der</b> words change: der → <b>den</b>, ein → <b>einen</b>, kein → <b>keinen</b>. <b class="die">die</b> and <b class="das">das</b> stay the same.',[['Ich sehe den Hund.','I see the dog.'],['Ich habe einen Bruder.','I have a brother.'],['Ich habe keinen Hunger.','I am not hungry.'],['Ich mag die Katze.','I like the cat.']],[['Ich habe __ Ball. (der Ball)','einen','ein','eine','I have a ball.'],['Siehst du __ Baum? (der Baum)','den','der','die','Do you see the tree?'],['Ich kaufe __ Banane. (die Banane)','eine','einen','ein','I am buying a banana.'],['Wir haben __ Hund. (der Hund)','keinen','kein','keine','We do not have a dog.'],['Mia liest __ Buch. (das Buch)','das','den','die','Mia is reading the book.']],[['Tim sucht den Schlüssel.','Tim is looking for the key.'],['Ich brauche einen Stift.','I need a pencil.']]],
['können, wollen, müssen, dürfen','These helper verbs push the main verb to the <b>end</b> of the sentence, in its plain form: Ich <b>kann</b> gut <b>schwimmen</b>. With ich and er/sie/es they look the same: ich kann, sie kann.',[['Ich kann schwimmen.','I can swim.'],['Tim will Fußball spielen.','Tim wants to play football.'],['Wir müssen jetzt gehen.','We have to go now.'],['Darf ich auf die Toilette gehen?','May I go to the toilet?']],[['Ich __ gut rechnen.','kann','kannst','können','I can do sums well.'],['Du __ jetzt schlafen.','musst','muss','müssen','You have to sleep now.'],['Wir __ ins Kino gehen.','wollen','will','willst','We want to go to the cinema.'],['__ ich mitspielen?','Darf','Dürfen','Darfst','May I join in?'],['Lena __ nicht kommen.','kann','können','kannst','Lena cannot come.']],[['Ich will ein Eis essen.','I want to eat an ice cream.'],['Kannst du mir helfen?','Can you help me?']]],
['Verbs that split: aufstehen','Some verbs have a front part that jumps to the <b>end</b>: auf|stehen → Ich <b>stehe</b> um sieben Uhr <b>auf</b>. Same with ein|kaufen, an|rufen, fern|sehen.',[['Ich stehe um sieben Uhr auf.','I get up at seven.'],['Mama kauft im Laden ein.','Mum is shopping in the shop.'],['Oma ruft heute an.','Grandma is phoning today.'],['Wir sehen am Abend fern.','We watch TV in the evening.']],[['Ich stehe früh __.','auf','an','ein','I get up early.'],['Papa ruft Oma __.','an','auf','ein','Dad phones Grandma.'],['Wir kaufen am Samstag __.','ein','an','fern','We go shopping on Saturday.'],['Tim sieht zu viel __.','fern','auf','an','Tim watches too much TV.'],['Wann __ du auf?','stehst','steht','stehe','When do you get up?']],[['Ich stehe um sieben Uhr auf.','I get up at seven.'],['Wir kaufen heute ein.','We are shopping today.']]],
['What I did: habe gespielt','To tell what you did, Germans mostly use <b>haben</b> + a past word at the end: Ich <b>habe</b> Fußball <b>gespielt</b>. The past word often starts with <b>ge-</b> and ends in <b>-t</b>: spielen → gespielt, machen → gemacht.',[['Ich habe Fußball gespielt.','I played football.'],['Wir haben Kuchen gegessen.','We ate cake.'],['Mia hat ein Bild gemalt.','Mia painted a picture.'],['Hast du das Buch gelesen?','Did you read the book?']],[['Ich habe ein Lied __.','gesungen','singen','singt','I sang a song.'],['Tim hat viel __.','gelacht','lachen','lacht','Tim laughed a lot.'],['Wir __ Pizza gegessen.','haben','hat','habe','We ate pizza.'],['__ du Hausaufgaben gemacht?','Hast','Hat','Habe','Did you do homework?'],['Oma hat einen Kuchen __.','gebacken','backen','backt','Grandma baked a cake.']],[['Ich habe ein Buch gelesen.','I read a book.'],['Wir haben im Garten gespielt.','We played in the garden.']]],
['Where I went: bin gegangen','Verbs of <b>moving from place to place</b> use <b>sein</b>, not haben: Ich <b>bin</b> nach Hause <b>gegangen</b>. Also: gekommen, gefahren, gelaufen, geschwommen.',[['Ich bin nach Hause gegangen.','I went home.'],['Wir sind nach Berlin gefahren.','We went to Berlin.'],['Lena ist schnell gelaufen.','Lena ran fast.'],['Bist du im Meer geschwommen?','Did you swim in the sea?']],[['Ich __ in die Schule gegangen.','bin','habe','ist','I went to school.'],['Wir __ mit dem Zug gefahren.','sind','haben','seid','We went by train.'],['Tim __ ein Eis gegessen.','hat','ist','sind','Tim ate an ice cream.'],['Oma __ zu uns gekommen.','ist','hat','bin','Grandma came to us.'],['Ali __ Fußball gespielt.','hat','ist','sind','Ali played football.']],[['Wir sind in den Park gegangen.','We went to the park.'],['Ich bin mit dem Bus gefahren.','I went by bus.']]],
['was and had: war, hatte','For <b>sein</b> and <b>haben</b> Germans tell the past with <b>war</b> and <b>hatte</b>: Ich <b>war</b> krank. Ich <b>hatte</b> Fieber. Wir <b>waren</b> im Zoo.',[['Gestern war ich krank.','Yesterday I was ill.'],['Ich hatte Fieber.','I had a temperature.'],['Wir waren im Zoo.','We were at the zoo.'],['Hattest du Hunger?','Were you hungry?']],[['Gestern __ ich im Zoo.','war','bin','hatte','Yesterday I was at the zoo.'],['Wir __ viel Spaß.','hatten','waren','haben','We had lots of fun.'],['__ du krank?','Warst','War','Hattest','Were you ill?'],['Das Wetter __ schön.','war','hatte','waren','The weather was nice.'],['Mia __ einen Hund.','hatte','war','hattest','Mia had a dog.']],[['Ich war gestern im Kino.','I was at the cinema yesterday.'],['Wir hatten keine Zeit.','We had no time.']]],
['in the house: im, in der, auf dem','Where something <b>is</b>: <b class="der">der</b> and <b class="das">das</b> → in <b>dem</b> = <b>im</b>, auf <b>dem</b>. <b class="die">die</b> → in <b>der</b>, auf <b>der</b>.',[['Der Hund ist im Garten.','The dog is in the garden.'],['Das Buch liegt auf dem Tisch.','The book is on the table.'],['Mama ist in der Küche.','Mum is in the kitchen.'],['Die Katze sitzt auf der Mauer.','The cat is sitting on the wall.']],[['Tim ist __ Zimmer. (das Zimmer)','im','in der','in die','Tim is in the room.'],['Die Milch ist __ Küche. (die Küche)','in der','im','in den','The milk is in the kitchen.'],['Der Ball liegt __ Bett. (das Bett)','unter dem','unter der','unter die','The ball is under the bed.'],['Oma sitzt __ Stuhl. (der Stuhl)','auf dem','auf der','auf die','Grandma is sitting on the chair.'],['Wir spielen __ Wiese. (die Wiese)','auf der','auf dem','im','We play on the meadow.']],[['Die Katze schläft im Bett.','The cat sleeps in the bed.'],['Das Heft liegt auf dem Tisch.','The exercise book is on the table.']]],
['bigger, the biggest: groß, größer','To compare, add <b>-er</b>: klein → klein<b>er</b>. Short words often get an umlaut: groß → gr<b>ö</b>ßer, alt → <b>ä</b>lter. Use <b>als</b> for “than”: Tim ist größer <b>als</b> Mia.',[['Der Elefant ist größer als die Maus.','The elephant is bigger than the mouse.'],['Oma ist älter als Mama.','Grandma is older than Mum.'],['Ein Auto ist schneller als ein Fahrrad.','A car is faster than a bike.'],['Ich mag Eis lieber als Suppe.','I like ice cream more than soup.']],[['Der Bär ist __ als der Hase.','größer','groß','großer','The bear is bigger than the rabbit.'],['Tim ist zwei Jahre __ als Lena.','älter','alter','alt','Tim is two years older than Lena.'],['Ein Zug ist schneller __ ein Bus.','als','wie','oder','A train is faster than a bus.'],['Die Maus ist __ als die Katze.','kleiner','klein','kleine','The mouse is smaller than the cat.'],['Im Sommer ist es __ als im Winter.','wärmer','warm','warmer','In summer it is warmer than in winter.']],[['Mein Bruder ist größer als ich.','My brother is taller than me.'],['Heute ist es kälter als gestern.','Today it is colder than yesterday.']]],
['Today I play: the verb is second','The verb is always the <b>second</b> part of the sentence. If you start with a time word, the person moves behind the verb: <b>Heute spiele ich</b> Fußball. <b>Am Montag habe ich</b> Sport.',[['Ich spiele heute Fußball.','I am playing football today.'],['Heute spiele ich Fußball.','Today I am playing football.'],['Am Montag haben wir Sport.','On Monday we have PE.'],['Morgen fahren wir zu Oma.','Tomorrow we are going to Grandma’s.']],[['Heute __ ich Mathe.','habe','ich habe','haben','Today I have maths.'],['Am Abend __ wir fern.','sehen','wir sehen','sieht','In the evening we watch TV.'],['Morgen __ Oma.','kommt','Oma kommt','kommen','Tomorrow Grandma is coming.'],['Im Sommer __ wir im Meer.','schwimmen','wir schwimmen','schwimmt','In summer we swim in the sea.'],['Jetzt __ ich müde.','bin','ich bin','ist','Now I am tired.']],[['Heute spiele ich mit Ali.','Today I am playing with Ali.'],['Am Sonntag besuchen wir Oma.','On Sunday we visit Grandma.']]],
['Come! Sit! Telling others','To tell one friend what to do, use the verb without -en at the front: <b>Komm!</b> <b>Spiel mit!</b> For a group, use the ihr-form: <b>Kommt!</b> <b>Setzt euch!</b> Teachers talk like this all day.',[['Komm her!','Come here!'],['Hilf mir, bitte!','Help me, please!'],['Kommt, wir spielen!','Come on, let’s play! (to a group)'],['Seid leise!','Be quiet! (to a group)']],[['Tim, __ mit!','spiel','spielt','spielen','Tim, play with us!'],['Kinder, __ euch!','setzt','setz','setzen','Children, sit down!'],['Mia, __ mir, bitte!','hilf','helft','helfen','Mia, help me, please!'],['Kinder, __ gut zu!','hört','hör','hören','Children, listen carefully!'],['Ali, __ den Satz!','lies','lest','lesen','Ali, read the sentence!']],[['Komm, wir gehen nach Hause.','Come on, we are going home.'],['Macht bitte das Fenster zu!','Please close the window! (to a group)']]],
['his, her: sein, ihr','<b>sein</b> = his, <b>ihr</b> = her. They work like mein: <b>sein</b> Hund, <b>seine</b> Katze; <b>ihr</b> Ball, <b>ihre</b> Tasche. <b class="die">die</b> words take -e.',[['Tim sucht seinen Ball.','Tim is looking for his ball.'],['Mia liebt ihre Katze.','Mia loves her cat.'],['Das ist sein Fahrrad.','That is his bike.'],['Lena und ihre Oma backen.','Lena and her grandma are baking.']],[['Ali spielt mit __ Bruder. (his)','seinem','ihrem','sein','Ali plays with his brother.'],['Lena zeigt __ Bild. (her)','ihr','sein','ihre','Lena shows her picture.'],['Tim isst __ Apfel. (his)','seinen','seine','ihren','Tim eats his apple.'],['Mia ruft __ Mama an. (her)','ihre','seine','ihr','Mia phones her mum.'],['Das ist Opa und __ Hund. (his)','sein','seine','ihr','This is Grandpa and his dog.']],[['Mia sucht ihre Jacke.','Mia is looking for her jacket.'],['Tim malt sein Haus.','Tim is painting his house.']]]];

// ---- grade 2 stories [title, emoji, lines, questions in German] ----
const R2=[
['Die Mathestunde','➕🏫',[['Es ist Montag. Die Klasse 2b hat Mathe.','It is Monday. Class 2b has maths.'],['Frau Wolf schreibt eine Aufgabe an die Tafel: 7 plus 5.','Frau Wolf writes a task on the board: 7 plus 5.'],['Tim meldet sich. Er sagt: Elf!','Tim puts his hand up. He says: Eleven!'],['Frau Wolf sagt: Fast. Zähl noch einmal.','Frau Wolf says: Almost. Count again.'],['Tim zählt mit den Fingern. Dann ruft er: Zwölf!','Tim counts on his fingers. Then he calls: Twelve!'],['Richtig! Jetzt rechnen alle Kinder zu zweit.','Right! Now all the children do sums in pairs.'],['Mia und Ali haben zehn Aufgaben. Sie schaffen alle.','Mia and Ali have ten tasks. They manage them all.']],[['Welcher Tag ist es?','Montag','Freitag','Sonntag'],['Was ist 7 plus 5?','Zwölf','Elf','Zehn'],['Wie rechnet Tim?','Mit den Fingern','Mit dem Computer','Mit dem Lineal'],['Wie viele Aufgaben haben Mia und Ali?','Zehn','Zwölf','Sieben']]],
['Der kleine Leo','⚽🇦🇷',[['Ein kleiner Junge lebt in Argentinien.','A little boy lives in Argentina.'],['Er heißt Lionel, aber alle sagen Leo.','His name is Lionel, but everyone says Leo.'],['Leo ist kleiner als die anderen Kinder.','Leo is smaller than the other children.'],['Aber mit dem Ball ist er schnell. Sehr schnell!','But with the ball he is fast. Very fast!'],['Als er dreizehn ist, fährt er mit Papa nach Barcelona.','When he is thirteen, he goes to Barcelona with his dad.'],['Dort spielt er viele Jahre für den FC Barcelona.','There he plays for FC Barcelona for many years.'],['Er schießt hunderte Tore. Heute kennt ihn die ganze Welt: Lionel Messi.','He scores hundreds of goals. Today the whole world knows him: Lionel Messi.']],[['Wo lebt Leo als Kind?','In Argentinien','In Spanien','In Deutschland'],['Wie ist Leo?','Klein, aber schnell','Groß und langsam','Groß und schnell'],['Wohin fährt er mit dreizehn?','Nach Barcelona','Nach Berlin','Nach Paris'],['Wie heißt Leo mit vollem Namen?','Lionel Messi','Leo Tim','Lionel Ball']]],
['Wie lernt ein Computer?','💻🧠',[['Ein Computer ist eine Maschine.','A computer is a machine.'],['Er kann sehr schnell rechnen.','It can calculate very fast.'],['Eine KI ist ein besonderes Programm.','An AI is a special program.'],['Eine KI lernt aus vielen Beispielen.','An AI learns from lots of examples.'],['Sie sieht tausend Bilder von Katzen.','It sees a thousand pictures of cats.'],['Dann weiß sie: So sieht eine Katze aus.','Then it knows: This is what a cat looks like.'],['Aber eine KI kann auch Fehler machen.','But an AI can also make mistakes.'],['Darum müssen wir selbst denken!','That is why we must think for ourselves!']],[['Was kann ein Computer sehr schnell?','Rechnen','Schlafen','Essen'],['Woraus lernt eine KI?','Aus vielen Beispielen','Aus der Luft','Aus dem Kühlschrank'],['Kann eine KI Fehler machen?','Ja','Nein','Nur am Montag']]],
['Mein Wochenende','🏞️🚲',[['Am Samstag bin ich früh aufgestanden.','On Saturday I got up early.'],['Ich habe mit Papa gefrühstückt.','I had breakfast with Dad.'],['Dann sind wir mit dem Fahrrad zum See gefahren.','Then we rode our bikes to the lake.'],['Das Wasser war kalt, aber ich bin geschwommen.','The water was cold, but I swam.'],['Am Sonntag hat Oma einen Kuchen gebacken.','On Sunday Grandma baked a cake.'],['Wir haben Kuchen gegessen und Karten gespielt.','We ate cake and played cards.'],['Es war ein tolles Wochenende!','It was a great weekend!']],[['Wohin sind sie gefahren?','Zum See','Zum Zoo','In die Stadt'],['Wie war das Wasser?','Kalt','Warm','Heiß'],['Wer hat den Kuchen gebacken?','Oma','Papa','Ich'],['Was haben sie am Sonntag gespielt?','Karten','Fußball','Verstecken']]],
['Die Raupe wird ein Schmetterling','🐛🦋',[['Im Frühling liegt ein kleines Ei auf einem Blatt.','In spring a little egg lies on a leaf.'],['Aus dem Ei kommt eine Raupe.','A caterpillar comes out of the egg.'],['Die Raupe hat immer Hunger. Sie frisst und frisst.','The caterpillar is always hungry. It eats and eats.'],['Sie wird dick und rund.','It gets fat and round.'],['Dann baut sie eine Hülle um sich herum. Sie schläft.','Then it builds a case around itself. It sleeps.'],['Nach zwei Wochen öffnet sich die Hülle.','After two weeks the case opens.'],['Ein bunter Schmetterling fliegt in die Sonne.','A colourful butterfly flies into the sun.']],[['Wo liegt das Ei?','Auf einem Blatt','Im Wasser','Unter einem Stein'],['Was macht die Raupe die ganze Zeit?','Sie frisst.','Sie singt.','Sie schwimmt.'],['Wie lange schläft sie in der Hülle?','Zwei Wochen','Zwei Tage','Zwei Jahre'],['Was kommt am Ende heraus?','Ein Schmetterling','Eine Biene','Ein Vogel']]],
['Die Sportstunde','🏃⚽',[['Heute haben wir Sport in der Halle.','Today we have PE in the hall.'],['Herr Berg ist unser Sportlehrer.','Herr Berg is our PE teacher.'],['Zuerst laufen wir drei Runden.','First we run three laps.'],['Dann sagt Herr Berg: Wir spielen Fußball!','Then Herr Berg says: We are playing football!'],['Lena ist in meiner Mannschaft. Sie ist Torwart.','Lena is on my team. She is goalkeeper.'],['Ali schießt, aber Lena hält den Ball.','Ali shoots, but Lena saves the ball.'],['Am Ende steht es zwei zu eins für uns.','At the end it is two–one to us.']],[['Wo haben sie Sport?','In der Halle','Auf dem Spielplatz','Im Wald'],['Wie viele Runden laufen sie?','Drei','Zwei','Zehn'],['Wer ist Torwart?','Lena','Ali','Herr Berg'],['Wie endet das Spiel?','Zwei zu eins','Eins zu eins','Drei zu null']]],
['Der Roboter im Supermarkt','🤖🛒',[['Im Supermarkt gibt es einen neuen Roboter.','There is a new robot in the supermarket.'],['Er fährt durch die Gänge und hilft den Leuten.','It drives through the aisles and helps the people.'],['Oma fragt: Wo ist die Milch?','Grandma asks: Where is the milk?'],['Der Roboter sagt: Die Milch ist in Gang drei, links.','The robot says: The milk is in aisle three, on the left.'],['Tim fragt: Wo ist das Eis?','Tim asks: Where is the ice cream?'],['Der Roboter sagt: Das Eis ist im Gang fünf. Aber erst die Milch!','The robot says: The ice cream is in aisle five. But first the milk!'],['Oma lacht: Der Roboter ist klug!','Grandma laughs: The robot is clever!']],[['Wo ist der Roboter?','Im Supermarkt','In der Schule','Im Park'],['Wo ist die Milch?','In Gang drei','In Gang fünf','An der Kasse'],['Was will Tim?','Eis','Milch','Brot']]],
['Der Hase und der Igel','🐰🦔',[['Ein Hase lacht über einen Igel: Deine Beine sind so kurz!','A hare laughs at a hedgehog: Your legs are so short!'],['Der Igel sagt: Komm, wir laufen um die Wette.','The hedgehog says: Come on, let’s have a race.'],['Der Igel hat eine Frau. Sie sieht genauso aus wie er.','The hedgehog has a wife. She looks just like him.'],['Seine Frau wartet am Ende vom Feld.','His wife waits at the end of the field.'],['Der Hase läuft los. Er ist sehr schnell.','The hare runs off. He is very fast.'],['Am Ende ruft die Igelfrau: Ich bin schon da!','At the end the hedgehog’s wife calls: I am already here!'],['Der Hase läuft wieder und wieder. Am Ende ist er sehr müde.','The hare runs again and again. In the end he is very tired.']],[['Worüber lacht der Hase?','Über die kurzen Beine','Über die Ohren','Über die Farbe'],['Wer wartet am Ende vom Feld?','Die Frau vom Igel','Der Hase','Ein Fuchs'],['Wer ist am Ende müde?','Der Hase','Der Igel','Die Igelfrau']],'Adapted from the Grimm tale “Der Hase und der Igel” (public domain).'],
['Lenas Geburtstag','🎂🎉',[['Heute ist der zwölfte Mai. Lena hat Geburtstag.','Today is the twelfth of May. It is Lena’s birthday.'],['Sie wird acht Jahre alt.','She is turning eight.'],['Am Nachmittag kommen ihre Freunde: Mia, Tim und Ali.','In the afternoon her friends come: Mia, Tim and Ali.'],['Auf der Torte sind acht Kerzen.','There are eight candles on the cake.'],['Lena pustet. Alle Kerzen sind aus!','Lena blows. All the candles are out!'],['Ali schenkt ihr ein Buch über Roboter.','Ali gives her a book about robots.'],['Tim schenkt ihr einen Fußball. Lena freut sich sehr.','Tim gives her a football. Lena is very happy.']],[['Wann hat Lena Geburtstag?','Am zwölften Mai','Am achten Mai','Am zwölften Juni'],['Wie alt wird Lena?','Acht','Sieben','Zwölf'],['Was schenkt Ali?','Ein Buch','Einen Fußball','Eine Torte'],['Wie viele Kerzen sind auf der Torte?','Acht','Zwölf','Drei']]],
['Ali ist krank','🤒💐',[['Ali liegt im Bett. Er ist krank.','Ali is lying in bed. He is ill.'],['Er hat Fieber und Husten.','He has a temperature and a cough.'],['Mama ruft die Ärztin an.','Mum phones the doctor.'],['Die Ärztin sagt: Ali muss drei Tage im Bett bleiben.','The doctor says: Ali must stay in bed for three days.'],['Ali ist traurig. Er kann nicht in die Schule gehen.','Ali is sad. He cannot go to school.'],['Am Nachmittag ruft Tim an: Gute Besserung, Ali!','In the afternoon Tim phones: Get well soon, Ali!'],['Die Klasse hat ein Bild für Ali gemalt.','The class has painted a picture for Ali.']],[['Was hat Ali?','Fieber und Husten','Bauchweh','Einen kaputten Arm'],['Wie lange muss Ali im Bett bleiben?','Drei Tage','Eine Woche','Einen Tag'],['Was sagt Tim?','Gute Besserung!','Gute Nacht!','Guten Appetit!']]],
['Die Musikstunde','🎵🥁',[['In der Musikstunde singen wir ein Lied.','In the music lesson we sing a song.'],['Frau Wolf spielt Gitarre.','Frau Wolf plays the guitar.'],['Mia darf die Trommel spielen: bum, bum, bum.','Mia is allowed to play the drum: boom, boom, boom.'],['Tim spielt laut. Zu laut!','Tim plays loudly. Too loudly!'],['Frau Wolf sagt: Leise, Tim! Hör gut zu!','Frau Wolf says: Quietly, Tim! Listen carefully!'],['Jetzt singen alle zusammen. Das klingt schön.','Now everyone sings together. That sounds nice.']],[['Was spielt Frau Wolf?','Gitarre','Trommel','Klavier'],['Was darf Mia spielen?','Die Trommel','Die Gitarre','Die Flöte'],['Wie spielt Tim?','Zu laut','Zu leise','Sehr schön']]],
['Die Reise mit dem Flugzeug','✈️🧳',[['Heute fliegen wir zu Oma.','Today we are flying to Grandma’s.'],['Wir packen den Koffer: Hosen, T-Shirts und mein Buch.','We pack the suitcase: trousers, T-shirts and my book.'],['Am Flughafen sind viele Leute.','There are lots of people at the airport.'],['Im Flugzeug sitze ich am Fenster.','On the plane I sit by the window.'],['Die Wolken sind unter uns! Die Häuser sind ganz klein.','The clouds are below us! The houses are very small.'],['Ich spiele auf dem Handy. Ohne Internet!','I play on the phone. Without internet!'],['Nach drei Stunden landen wir. Oma wartet schon.','After three hours we land. Grandma is already waiting.']],[['Zu wem fliegen sie?','Zu Oma','Zu Tim','Zu Frau Wolf'],['Wo sitzt das Kind?','Am Fenster','Neben der Tür','Hinten'],['Wie lange dauert der Flug?','Drei Stunden','Eine Stunde','Zehn Stunden'],['Wer wartet?','Oma','Papa','Der Roboter']]],
['Was wächst im Garten?','🥕🌱',[['Oma hat einen großen Garten.','Grandma has a big garden.'],['Im Frühling legen wir Samen in die Erde.','In spring we put seeds in the soil.'],['Die Pflanzen brauchen Wasser, Licht und Zeit.','The plants need water, light and time.'],['Unter der Erde wachsen die Wurzeln.','Under the ground the roots grow.'],['Über der Erde wachsen Blätter und Blüten.','Above the ground leaves and blossoms grow.'],['Im Sommer ernten wir Möhren, Erdbeeren und Kartoffeln.','In summer we harvest carrots, strawberries and potatoes.']],[['Was brauchen Pflanzen?','Wasser, Licht und Zeit','Nur Wasser','Musik'],['Wo wachsen die Wurzeln?','Unter der Erde','Auf den Blättern','In der Luft'],['Wann ernten sie?','Im Sommer','Im Winter','Im Januar']]],
['Tim findet einen Hund','🐕❤️',[['Auf dem Weg zur Schule sieht Tim einen kleinen Hund.','On the way to school Tim sees a small dog.'],['Der Hund ist allein. Er hat Angst.','The dog is alone. It is scared.'],['Am Halsband steht ein Name: Flocke.','On the collar there is a name: Flocke.'],['Und eine Telefonnummer!','And a phone number!'],['Tim ruft mit Mamas Handy an.','Tim phones with Mum’s mobile.'],['Eine Frau kommt schnell. Sie weint vor Freude.','A woman comes quickly. She cries with joy.'],['Danke, Tim! Flocke war zwei Tage weg.','Thank you, Tim! Flocke was gone for two days.']],[['Wo sieht Tim den Hund?','Auf dem Weg zur Schule','Im Garten','Im Supermarkt'],['Wie heißt der Hund?','Flocke','Bo','Robo'],['Wie lange war Flocke weg?','Zwei Tage','Zwei Wochen','Eine Stunde']]],
['Der Wolf und die sieben Geißlein','🐺🐐',[['Eine Ziege hat sieben kleine Ziegen.','A goat has seven little goats.'],['Sie muss in den Wald gehen. Sie sagt: Macht niemandem die Tür auf!','She has to go into the forest. She says: Don’t open the door to anyone!'],['Der Wolf klopft: Macht auf, ich bin eure Mama!','The wolf knocks: Open up, I am your mum!'],['Aber seine Stimme ist tief. Die Ziegen sagen: Nein!','But his voice is deep. The goats say: No!'],['Der Wolf frisst Kreide. Jetzt ist seine Stimme hell.','The wolf eats chalk. Now his voice is high.'],['Die Ziegen sehen seine schwarze Pfote. Wieder sagen sie: Nein!','The goats see his black paw. Again they say: No!'],['Die kleinste Ziege versteckt sich in der Uhr.','The smallest goat hides in the clock.']],[['Wie viele kleine Ziegen gibt es?','Sieben','Drei','Zehn'],['Was frisst der Wolf?','Kreide','Kuchen','Gras'],['Wo versteckt sich die kleinste Ziege?','In der Uhr','Im Bett','Im Ofen']],'Adapted from the Grimm tale “Der Wolf und die sieben jungen Geißlein” (public domain); shortened.'],
['Ein Tag in der Stadt','🏙️🚌',[['Am Samstag fahren Mia und Mama mit dem Bus in die Stadt.','On Saturday Mia and Mum take the bus into town.'],['Zuerst gehen sie in den Buchladen. Mia kauft ein Comicheft.','First they go to the bookshop. Mia buys a comic.'],['Dann gehen sie geradeaus und links zum Markt.','Then they go straight on and left to the market.'],['Mama kauft Äpfel, Möhren und Käse.','Mum buys apples, carrots and cheese.'],['Mia möchte ein Eis. Es kostet zwei Euro.','Mia would like an ice cream. It costs two euros.'],['Am Abend sind sie müde, aber froh.','In the evening they are tired but happy.']],[['Wie fahren sie in die Stadt?','Mit dem Bus','Mit dem Fahrrad','Mit dem Zug'],['Was kauft Mia im Buchladen?','Ein Comicheft','Ein Heft für Mathe','Eine Karte'],['Was kostet das Eis?','Zwei Euro','Drei Euro','Ein Euro']]]];

// ---- listening-only pieces (played with no text, then questions) ----
// [title, emoji, lines (German only), questions]. Never shown as text in lessons.
const L2=[
['Wer ist das?','👂🧒',['Hallo! Ich heiße Jonas.','Ich bin sieben Jahre alt.','Ich wohne in Hamburg.','Ich habe eine Schwester. Sie heißt Pia.','Ich spiele gern Fußball.'],[['Wie heißt der Junge?','Jonas','Tim','Ali'],['Wie alt ist er?','Sieben','Acht','Sechs'],['Was spielt er gern?','Fußball','Tennis','Karten']]],
['Im Zoo','👂🦁',['Heute sind wir im Zoo.','Zuerst sehen wir die Löwen. Sie schlafen.','Dann sehen wir die Affen. Sie sind lustig.','Die Giraffen essen Blätter.','Zum Schluss essen wir ein Eis.'],[['Was machen die Löwen?','Sie schlafen.','Sie essen.','Sie laufen.'],['Wie sind die Affen?','Lustig','Müde','Traurig'],['Was essen die Giraffen?','Blätter','Eis','Fisch']]],
['Das Wetter','👂🌦️',['Guten Morgen! Hier ist das Wetter.','Heute ist es am Morgen kalt.','Am Mittag scheint die Sonne.','Am Abend kommt Regen.','Nimm einen Schirm mit!'],[['Wie ist es am Morgen?','Kalt','Heiß','Warm'],['Was kommt am Abend?','Regen','Schnee','Sonne'],['Was sollst du mitnehmen?','Einen Schirm','Eine Mütze','Ein Eis']]],
['Frau Wolf erklärt','👂🏫',['Kinder, hört gut zu.','Morgen machen wir einen Ausflug.','Wir fahren mit dem Bus in den Wald.','Bringt eine Flasche Wasser und ein Brot mit.','Wir treffen uns um acht Uhr vor der Schule.'],[['Wohin fahren sie?','In den Wald','In den Zoo','Ins Kino'],['Was sollen sie mitbringen?','Wasser und Brot','Ein Buch','Einen Ball'],['Wann treffen sie sich?','Um acht Uhr','Um zehn Uhr','Um sieben Uhr']]],
['Am Telefon','👂📱',['Hallo Oma, hier ist Mia.','Ich habe heute eine Zwei in Mathe.','Und ich habe einen neuen Freund. Er heißt Ali.','Kommst du am Sonntag zu uns?','Toll! Dann backen wir zusammen.'],[['Mit wem spricht Mia?','Mit Oma','Mit Tim','Mit Frau Wolf'],['Wie heißt der neue Freund?','Ali','Tim','Jonas'],['Was machen sie am Sonntag?','Sie backen.','Sie schwimmen.','Sie fahren weg.']]],
['Das Fußballspiel im Radio','👂⚽',['Hier ist das Radio mit dem Spiel.','Es ist die zwanzigste Minute.','Die Blauen schießen. Tor!','Es steht eins zu null für die Blauen.','Die Roten sind traurig.'],[['In welcher Minute fällt das Tor?','In der zwanzigsten','In der zehnten','In der zweiten'],['Wer schießt das Tor?','Die Blauen','Die Roten','Die Grünen'],['Wie steht es?','Eins zu null','Zwei zu null','Null zu null']]],
['Der Roboter Max','👂🤖',['Ich bin Max, ein Roboter.','Ich kann rechnen und sprechen.','Aber ich kann nicht schwimmen.','Wasser ist schlecht für mich.','Ich brauche Strom. Strom ist mein Essen.'],[['Was kann Max?','Rechnen und sprechen','Schwimmen','Kochen'],['Warum kann Max nicht schwimmen?','Wasser ist schlecht für ihn.','Er ist zu klein.','Er hat keine Zeit.'],['Was ist sein Essen?','Strom','Brot','Öl']]],
['Mein Schultag','👂🎒',['Ich stehe um sieben Uhr auf.','Um acht Uhr beginnt die Schule.','In der ersten Stunde haben wir Deutsch.','In der Pause esse ich einen Apfel.','Um zwölf Uhr gehe ich nach Hause.'],[['Wann steht das Kind auf?','Um sieben Uhr','Um acht Uhr','Um zwölf Uhr'],['Was hat es in der ersten Stunde?','Deutsch','Mathe','Sport'],['Was isst es in der Pause?','Einen Apfel','Eine Banane','Ein Brot']]]];
// grade 1 listening pieces (only grade 1 words)
const L1=[
['Wer bin ich?','👂🐶',['Ich bin ein Tier.','Ich bin klein und braun.','Ich mag Bälle.','Ich sage: Wau, wau!'],[['Was ist das Tier?','Ein Hund','Eine Katze','Ein Vogel'],['Welche Farbe hat es?','Braun','Grün','Blau'],['Was mag es?','Bälle','Bücher','Blumen']]],
['Mias Familie','👂👨‍👩‍👧',['Das ist meine Familie.','Mama, Papa und mein Bruder Tim.','Oma wohnt bei uns.','Wir haben eine Katze. Sie heißt Mimi.'],[['Wie heißt der Bruder?','Tim','Ali','Bo'],['Wer wohnt bei ihnen?','Oma','Opa','Frau Wolf'],['Wie heißt die Katze?','Mimi','Lola','Flocke']]],
['Was isst Tim?','👂🍎',['Tim hat Hunger.','Er isst einen Apfel.','Dann isst er ein Brot mit Käse.','Er trinkt Milch.'],[['Was isst Tim zuerst?','Einen Apfel','Ein Eis','Eine Banane'],['Was ist auf dem Brot?','Käse','Butter','Honig'],['Was trinkt er?','Milch','Saft','Wasser']]],
['Die Farben','👂🎨',['Der Himmel ist blau.','Das Gras ist grün.','Die Sonne ist gelb.','Mein Ball ist rot.'],[['Welche Farbe hat der Himmel?','Blau','Grün','Rot'],['Was ist grün?','Das Gras','Die Sonne','Der Ball'],['Welche Farbe hat der Ball?','Rot','Gelb','Blau']]],
['Zählen','👂🔢',['Ich habe drei Äpfel.','Lena hat fünf Bananen.','Tim hat zwei Bälle.','Oma hat zehn Blumen.'],[['Wie viele Äpfel?','Drei','Fünf','Zwei'],['Wer hat fünf Bananen?','Lena','Tim','Oma'],['Wie viele Blumen hat Oma?','Zehn','Zwei','Drei']]],
['In der Schule','👂🏫',['Guten Morgen, Kinder!','Ich bin Frau Wolf.','Nehmt bitte das Buch.','Seite drei. Wir lesen.'],[['Wer spricht?','Frau Wolf','Mama','Tim'],['Was sollen die Kinder nehmen?','Das Buch','Den Ball','Den Stift'],['Welche Seite?','Drei','Zehn','Eins']]]];

// ---- speaking tasks per grade 2 step [what to say (English), model answer] ----
const K2=[
[['Say what is in your school bag','Ich habe ein Heft, zwei Stifte und ein Lineal.'],['Ask a classmate for a pencil','Kannst du mir einen Stift geben?'],['Say you do not understand the task','Ich verstehe die Aufgabe nicht.'],['Ask if you may go to the toilet','Darf ich auf die Toilette gehen?'],['Say what 7 plus 5 is','Sieben plus fünf ist zwölf.']],
[['Say what you did yesterday','Gestern habe ich Fußball gespielt.'],['Say what you ate today','Heute habe ich Brot und einen Apfel gegessen.'],['Say where you went at the weekend','Am Wochenende bin ich zu Oma gefahren.'],['Ask a friend what they did','Was hast du gestern gemacht?'],['Say you were tired yesterday','Gestern war ich sehr müde.']],
[['Say your favourite player and why','Mein Lieblingsspieler ist Messi. Er ist sehr schnell.'],['Say which team you like','Ich mag den FC Barcelona.'],['Say what you can do with a ball','Ich kann gut schießen.'],['Say the score: two to one','Es steht zwei zu eins.'],['Say you want to be goalkeeper','Ich will Torwart sein.']],
[['Say what a computer can do','Ein Computer kann schnell rechnen.'],['Say what an AI learns from','Eine KI lernt aus vielen Beispielen.'],['Say that a robot can make mistakes','Ein Roboter kann auch Fehler machen.'],['Ask a robot what time it is','Roboter, wie spät ist es?'],['Say what you do on the phone','Ich spiele auf dem Handy.']],
[['Say what time you get up','Ich stehe um sieben Uhr auf.'],['Say when school starts','Die Schule beginnt um acht Uhr.'],['Say your birthday month','Mein Geburtstag ist im Mai.'],['Say what you do in the evening','Am Abend lese ich ein Buch.'],['Say what day it is today','Heute ist Montag.']],
[['Say what a plant needs','Eine Pflanze braucht Wasser und Licht.'],['Say what the caterpillar turns into','Die Raupe wird ein Schmetterling.'],['Compare an elephant and a mouse','Der Elefant ist größer als die Maus.'],['Say what grows in a garden','Im Garten wachsen Möhren und Erdbeeren.'],['Say what season it is','Jetzt ist Winter.']],
[['Say what hurts','Mein Kopf tut weh.'],['Say you are ill and have a temperature','Ich bin krank. Ich habe Fieber.'],['Wish someone get well soon','Gute Besserung!'],['Say where the milk is','Die Milch ist in der Küche.'],['Ask the way to the market','Wo ist der Markt, bitte?']],
[['Tell one minute about your day: start','Ich stehe um sieben Uhr auf. Dann frühstücke ich.'],['Say what you like at school','In der Schule mag ich Sport am liebsten.'],['Say what you want to do tomorrow','Morgen will ich mit Ali spielen.'],['Say who your best friend is and why','Mein bester Freund ist Tim. Er ist lustig.'],['Say what you did on the plane','Im Flugzeug habe ich ein Buch gelesen.']]];

// ---- writing tasks per grade 2 step [task, model answer, words to use] ----
const WR2=[
['Write what is in your school bag (3 sentences).','In meinem Ranzen ist ein Heft. Ich habe auch zwei Stifte. Mein Lineal ist blau.','Heft, Stift, Lineal, ich habe'],
['Write what you did yesterday (4 sentences).','Gestern bin ich früh aufgestanden. Ich habe gefrühstückt. Dann habe ich mit Tim gespielt. Am Abend habe ich ein Buch gelesen.','habe … gespielt, bin … gegangen'],
['Write about a football match (5 sentences).','Heute spielen die Blauen gegen die Roten. Lena ist Torwart. Ali schießt ein Tor. Die Blauen gewinnen zwei zu eins. Alle sind froh.','Tor, Torwart, schießen, gewinnen'],
['Write what a robot can and cannot do (5 sentences).','Mein Roboter heißt Max. Er kann rechnen. Er kann sprechen. Aber er kann nicht schwimmen. Er braucht Strom.','kann, kann nicht'],
['Write your day with times (6 sentences).','Ich stehe um sieben Uhr auf. Um halb acht frühstücke ich. Um acht Uhr beginnt die Schule. In der Pause spiele ich. Um zwölf Uhr gehe ich nach Hause. Am Abend lese ich.','um … Uhr, dann, am Abend'],
['Write how a plant grows (5 sentences).','Zuerst lege ich einen Samen in die Erde. Die Pflanze braucht Wasser. Sie braucht auch Licht. Dann wachsen die Wurzeln. Später kommen Blätter und Blüten.','zuerst, dann, später'],
['Write a get-well card to a friend (5 sentences).','Lieber Ali, du bist krank. Das ist schade. Wir vermissen dich in der Schule. Gute Besserung! Dein Tim','Lieber / Liebe, Gute Besserung'],
['Write a story about a trip (8 sentences).','Am Samstag sind wir nach Berlin gefahren. Wir sind mit dem Zug gefahren. Die Fahrt war lang. In Berlin haben wir einen Turm gesehen. Wir haben Eis gegessen. Ich habe viele Fotos gemacht. Am Abend waren wir müde. Es war ein toller Tag.','sind … gefahren, haben … gesehen, war']];

// ---- grade 2 rhymes [lines, English, rhyme question] ----
const Y2=[
[['Eins, zwei, drei, vier,','die Kinder rechnen hier.','Fünf, sechs, sieben, acht,','die Aufgabe ist gemacht!'],'One, two, three, four, the children are doing sums here. Five, six, seven, eight, the task is done!',['acht','gemacht','vier','sieben']],
[['Gestern hab ich Ball gespielt,','und aufs große Tor gezielt.','Bumm, der Ball ist drin,','weil ich so ein Torjäger bin!'],'Yesterday I played ball and aimed at the big goal. Bang, the ball is in, because I am such a goal scorer!',['drin','bin','Tor','Ball']],
[['Robo, Robo, klug und klein,','was kannst du denn alles sein?','Rechnen, sprechen, Lichter an,','schau mal, was ich alles kann!'],'Robo, Robo, clever and small, what can you be? Doing sums, talking, lights on, look at all I can do!',['an','kann','klein','sein']],
[['Ich stehe auf um sieben,','die Katze ist geblieben.','Sie schläft noch tief im Bett,','das finde ich nicht nett!'],'I get up at seven, the cat has stayed. She is still fast asleep in bed, I don’t think that is nice!',['Bett','nett','sieben','auf']],
[['Im Garten wächst ein Kraut,','die Raupe frisst ganz laut.','Sie frisst und frisst und frisst,','bis sie ein Falter ist.'],'A herb grows in the garden, the caterpillar munches loudly. It eats and eats and eats until it is a butterfly.',['frisst','ist','Kraut','Garten']],
[['Der Bär ist groß, die Maus ist klein,','der Hase möchte schneller sein.','Die Schnecke kriecht ganz still,','weil sie gar nicht rennen will.'],'The bear is big, the mouse is small, the hare would like to be faster. The snail crawls quietly, because it doesn’t want to run at all.',['still','will','klein','groß']],
[['Mein Kopf tut weh, mein Bauch tut weh,','ich trinke heißen Tee.','Gute Besserung, sagt Tim,','morgen bin ich wieder fit!'],'My head hurts, my tummy hurts, I drink hot tea. Get well soon, says Tim, tomorrow I’ll be fit again!',['weh','Tee','Tim','Bauch']],
[['Das Flugzeug fliegt so hoch,','die Wolken unter uns, schau doch!','Wir fliegen weit, wir fliegen schnell,','am Fenster ist es hell.'],'The plane flies so high, the clouds below us, look! We fly far, we fly fast, it is bright by the window.',['schnell','hell','hoch','weit']]];

// ---- real-world tasks per grade 2 step: [kind, task, link text, link] (links need internet) ----
const M2=[
[['Watch','Die Maus: pick one Sachgeschichte about school things. Catch Heft and Stift.','Die Maus','https://www.wdrmaus.de/'],['Speak','Play teacher: give someone five commands from “Frau Wolf sagt”.']],
[['Watch','Peppa Wutz, one episode. Afterwards say three things that happened, with “hat … gemacht”.','KiKA','https://www.kika.de/'],['Write','Write tonight in a diary: Heute habe ich …']],
[['Sport','Watch a goal on TV with German commentary and repeat one sentence.'],['Read','Klexikon: look up Fußball. Read the first three sentences.','Klexikon','https://klexikon.zum.de/']],
[['AI','Ask a voice assistant one question in German, e.g. “Wie spät ist es?”.'],['Read','MiniKlexikon: look up Roboter or Computer.','MiniKlexikon','https://miniklexikon.zum.de/']],
[['Listen','Ohrka: listen to the start of a children’s audio story.','Ohrka','https://www.ohrka.de/'],['Speak','Say every hour this evening: Es ist … Uhr.']],
[['Watch','Löwenzahn: one episode about plants or animals.','Löwenzahn (ZDFtivi)','https://www.zdf.de/kinder/loewenzahn'],['Real','Plant a bean seed and say each day what you see.']],
[['Watch','Die Sendung mit dem Elefanten, one short clip.','Elefantenseite','https://www.wdrmaus.de/elefantenseite/'],['Speak','Play doctor: one person says what hurts, the other says Gute Besserung.']],
[['Watch','Checker Tobi, first ten minutes, German subtitles on.','Checker Tobi','https://www.br.de/kinder/hoeren-und-sehen/checker-tobi/index.html'],['Speak','Tell your whole day for one minute. Record it in the app and compare with Step 9.']]];

// ---- exam-only texts, never used in lessons. [grade, kind R(ead)/L(isten), title, lines, questions] ----
const EXAM=[
[1,'R','Der neue Ball',['Ali hat einen neuen Ball.','Der Ball ist grün und gelb.','Ali und Lena spielen im Park.','Lena schießt. Tor!','Ali lacht.'],[['Welche Farben hat der Ball?','Grün und gelb','Rot und blau','Weiß'],['Wo spielen sie?','Im Park','Im Haus','In der Schule'],['Wer schießt das Tor?','Lena','Ali','Oma']]],
[1,'L','Oma kocht',['Oma kocht eine Suppe.','Tim hilft ihr.','Die Suppe ist heiß.','Tim isst zwei Teller.'],[['Was kocht Oma?','Eine Suppe','Einen Kuchen','Nudeln'],['Wer hilft?','Tim','Mia','Bo'],['Wie viele Teller isst Tim?','Zwei','Drei','Einen']]],
[2,'R','Der Ausflug zum Bauernhof',['Am Donnerstag fährt die Klasse 2b zum Bauernhof.','Der Bauer heißt Herr Klee. Er hat Kühe, Schweine und Hühner.','Die Kinder dürfen die Kühe füttern.','Mia hat Angst vor der großen Kuh. Aber die Kuh ist ganz lieb.','Zum Schluss trinken alle frische Milch.','Im Bus singen die Kinder ein Lied.'],[['Wann fährt die Klasse zum Bauernhof?','Am Donnerstag','Am Montag','Am Samstag'],['Wie heißt der Bauer?','Herr Klee','Herr Berg','Herr Wolf'],['Wovor hat Mia Angst?','Vor der großen Kuh','Vor den Hühnern','Vor dem Bus'],['Was trinken alle zum Schluss?','Milch','Wasser','Saft']]],
[2,'L','Die verlorene Mütze',['Gestern war es sehr kalt.','Ich habe meine blaue Mütze in der Schule vergessen.','Heute habe ich überall gesucht.','Im Klassenzimmer war sie nicht.','Dann hat Frau Wolf gesagt: Schau mal in der Turnhalle!','Da war sie, unter einer Bank.'],[['Welche Farbe hat die Mütze?','Blau','Rot','Grün'],['Wo war die Mütze nicht?','Im Klassenzimmer','In der Turnhalle','Unter der Bank'],['Wer hat geholfen?','Frau Wolf','Mama','Tim']]]];
// speaking rubric used for every recorded task: [level, what it sounds like]
const RUBRIC=[['3 – Strong','Whole sentences, the verb in the right place, clear sounds; small slips are fine.'],['2 – On the way','Understandable, some words or endings missing, needs a short pause to think.'],['1 – Not yet','Single words or English mixed in; listen to the model again and retry.']];

// spoken text of generated drills; shared by the app and tools/strings.js so audio keys always match
const NUM=['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf','dreizehn','vierzehn','fünfzehn','sechzehn','siebzehn','achtzehn','neunzehn'],TENS=['','','zwanzig','dreißig','vierzig','fünfzig','sechzig','siebzig','achtzig','neunzig'];
const numWord=n=>n<20?NUM[n]:n===100?'hundert':n%10?(n%10===1?'ein':NUM[n%10])+'und'+TENS[n/10|0]:TENS[n/10];
const vSay=(p,f)=>PRON[p].replace(' (they)','')+' '+f;
const perfSay=v=>'Er '+v.pf+'.';

// ---- added later: appended only, so earlier ids stay valid ----
// longer grade 2 stories (about 100-130 words), same characters, continuing their lives
const R2X=[
['Robo kommt in die Schule','🤖🏫',[['Heute ist ein besonderer Tag in der Klasse 2b.','Today is a special day in class 2b.'],['Frau Wolf bringt einen kleinen Roboter mit. Er heißt Robo.','Frau Wolf brings a small robot. It is called Robo.'],['Robo hat zwei große Augen aus Licht und vier Räder.','Robo has two big eyes made of light and four wheels.'],['Frau Wolf sagt: Robo kann nur tun, was wir ihm sagen.','Frau Wolf says: Robo can only do what we tell him.'],['Ali darf zuerst. Er sagt: Robo, fahr geradeaus!','Ali goes first. He says: Robo, drive straight on!'],['Robo fährt geradeaus und stößt an den Tisch. Alle lachen.','Robo drives straight on and bumps into the table. Everyone laughs.'],['Dann ist Mia dran. Sie sagt: Robo, fahr nach links und dann nach rechts!','Then it is Mia’s turn. She says: Robo, drive to the left and then to the right!'],['Robo fährt genau um den Tisch herum.','Robo drives exactly around the table.'],['Frau Wolf erklärt: Ein Roboter denkt nicht selbst. Ein Mensch schreibt das Programm.','Frau Wolf explains: A robot does not think for itself. A person writes the program.'],['Tim ruft: Dann will ich später Programme schreiben!','Tim calls: Then I want to write programs later!']],[['Wie heißt der Roboter?','Robo','Max','Leo'],['Was passiert, als Ali spricht?','Robo stößt an den Tisch.','Robo singt ein Lied.','Robo fährt nach Hause.'],['Wer fährt Robo um den Tisch herum?','Mia','Tim','Frau Wolf'],['Wer schreibt das Programm?','Ein Mensch','Der Roboter','Niemand']]],
['Das große Finale','⚽🏆',[['Am Samstag ist das große Finale im Schulturnier.','On Saturday is the big final of the school tournament.'],['Die Klasse 2b spielt gegen die Klasse 2a.','Class 2b plays against class 2a.'],['Lena steht im Tor. Tim und Ali spielen im Sturm.','Lena is in goal. Tim and Ali play up front.'],['Nach zehn Minuten schießt die 2a ein Tor. Es steht null zu eins.','After ten minutes 2a scores a goal. It is nil–one.'],['In der Pause sagt Herr Berg: Ihr schafft das! Spielt zusammen!','At half time Herr Berg says: You can do it! Play together!'],['In der zweiten Halbzeit passt Tim den Ball zu Ali.','In the second half Tim passes the ball to Ali.'],['Ali schießt. Tor! Eins zu eins!','Ali shoots. Goal! One–one!'],['Kurz vor dem Ende gibt es einen Elfmeter für die 2a.','Just before the end there is a penalty for 2a.'],['Lena springt nach links und hält den Ball!','Lena jumps to the left and saves the ball!'],['Dann gibt es Elfmeterschießen. Die 2b gewinnt drei zu zwei.','Then there is a penalty shoot-out. 2b wins three–two.'],['Alle Kinder jubeln. Lena bekommt den Pokal.','All the children cheer. Lena gets the trophy.']],[['Gegen wen spielt die 2b?','Gegen die 2a','Gegen die 3b','Gegen die Lehrer'],['Wer schießt das Tor für die 2b?','Ali','Tim','Lena'],['Was macht Lena beim Elfmeter?','Sie hält den Ball.','Sie schießt ein Tor.','Sie fällt hin.'],['Wie endet das Elfmeterschießen?','Drei zu zwei für die 2b','Eins zu eins','Null zu eins']]],
['Ali backt mit Oma','🍪👵',[['Am Sonntag hat Ali Oma besucht.','On Sunday Ali visited Grandma.'],['Oma hat gesagt: Heute backen wir Kekse!','Grandma said: Today we are baking biscuits!'],['Zuerst haben sie Mehl, Zucker, Butter und zwei Eier in eine Schüssel getan.','First they put flour, sugar, butter and two eggs in a bowl.'],['Ali hat alles mit den Händen geknetet. Das war lustig!','Ali kneaded everything with his hands. That was fun!'],['Dann haben sie Sterne und Herzen ausgestochen.','Then they cut out stars and hearts.'],['Die Kekse waren zwölf Minuten im Ofen.','The biscuits were in the oven for twelve minutes.'],['Die ganze Küche hat gut gerochen.','The whole kitchen smelled good.'],['Ali hat einen Keks probiert. Er war noch heiß!','Ali tried a biscuit. It was still hot!'],['Am Abend hat Ali Kekse mit nach Hause genommen.','In the evening Ali took biscuits home.'],['Seine Schwester hat gesagt: Die sind die besten Kekse der Welt!','His sister said: These are the best biscuits in the world!']],[['Wen hat Ali besucht?','Oma','Tim','Frau Wolf'],['Wie viele Eier haben sie genommen?','Zwei','Drei','Zwölf'],['Wie lange waren die Kekse im Ofen?','Zwölf Minuten','Zwei Minuten','Eine Stunde'],['Was sagt Alis Schwester?','Die besten Kekse der Welt!','Die Kekse sind zu heiß.','Ich mag keine Kekse.']]],
['Der Ausflug in den Wald','🌲🦊',[['Die Klasse 2b macht einen Ausflug in den Wald.','Class 2b goes on a trip to the forest.'],['Ein Förster zeigt den Kindern den Weg. Er heißt Herr Eiche.','A forester shows the children the way. His name is Herr Eiche.'],['Herr Eiche sagt: Seid leise, dann seht ihr mehr Tiere.','Herr Eiche says: Be quiet, then you will see more animals.'],['Zuerst sehen sie ein Eichhörnchen. Es klettert schnell auf einen Baum.','First they see a squirrel. It climbs up a tree quickly.'],['Dann finden sie Spuren im Schlamm. Das war ein Fuchs!','Then they find tracks in the mud. That was a fox!'],['Mia findet eine große Feder. Sie ist braun und weiß.','Mia finds a big feather. It is brown and white.'],['Herr Eiche erklärt: Die Feder ist von einer Eule.','Herr Eiche explains: The feather is from an owl.'],['Mittags essen alle ihr Brot auf einer Wiese.','At midday everyone eats their sandwiches on a meadow.'],['Tim sammelt Blätter. Er will zu Hause ein Bild kleben.','Tim collects leaves. He wants to make a collage at home.'],['Am Nachmittag sind alle müde, aber glücklich.','In the afternoon everyone is tired but happy.']],[['Wie heißt der Förster?','Herr Eiche','Herr Berg','Herr Wolf'],['Warum sollen die Kinder leise sein?','Dann sehen sie mehr Tiere.','Dann schlafen die Bäume.','Dann gehen sie schneller.'],['Von wem ist die Feder?','Von einer Eule','Von einem Fuchs','Von einem Huhn'],['Was sammelt Tim?','Blätter','Steine','Federn']]],
['Mias neues Fahrrad','🚲🎁',[['Mia hat ein neues Fahrrad bekommen. Es ist rot und hat eine Klingel.','Mia has got a new bike. It is red and has a bell.'],['Papa sagt: Zuerst lernen wir die Regeln.','Dad says: First we learn the rules.'],['Man fährt immer rechts. Und man trägt immer einen Helm.','You always ride on the right. And you always wear a helmet.'],['An der Ampel wartet Mia. Die Ampel ist rot.','At the traffic light Mia waits. The light is red.'],['Jetzt ist die Ampel grün. Mia fährt geradeaus.','Now the light is green. Mia rides straight on.'],['An der Kreuzung zeigt sie mit dem Arm nach links.','At the crossroads she points left with her arm.'],['Dann biegt sie langsam links ab.','Then she turns left slowly.'],['Vor der Bäckerei klingelt sie: Ring, ring!','In front of the bakery she rings her bell: Ring, ring!'],['Oma kommt heraus und winkt.','Grandma comes out and waves.'],['Papa ist stolz: Du fährst schon sehr gut, Mia!','Dad is proud: You already ride very well, Mia!']],[['Welche Farbe hat das Fahrrad?','Rot','Blau','Grün'],['Was trägt man immer?','Einen Helm','Eine Mütze','Eine Brille'],['Was macht Mia an der roten Ampel?','Sie wartet.','Sie fährt schnell.','Sie klingelt.'],['Wer kommt aus der Bäckerei?','Oma','Tim','Herr Berg']]],
['Ein Brief an Oma','✉️👵',[['Liebe Oma,','Dear Grandma,'],['wie geht es dir? Mir geht es gut.','how are you? I am fine.'],['In der Schule lernen wir jetzt die Uhr. Ich kann schon halb und Viertel!','At school we are now learning the clock. I can already do half past and quarter!'],['Gestern hatten wir Sport. Ich bin drei Runden gelaufen.','Yesterday we had PE. I ran three laps.'],['Am Wochenende war ich mit Papa im Schwimmbad.','At the weekend I was at the swimming pool with Dad.'],['Ich bin vom Dreimeterbrett gesprungen! Ich hatte ein bisschen Angst.','I jumped off the three-metre board! I was a bit scared.'],['Unsere Katze Mimi hat jetzt drei Babys. Sie sind so klein und süß.','Our cat Mimi now has three babies. They are so small and sweet.'],['Wann kommst du uns besuchen? Dann zeige ich dir die Katzenbabys.','When are you coming to visit us? Then I will show you the kittens.'],['Viele Grüße und einen dicken Kuss','Best wishes and a big kiss'],['deine Mia','your Mia']],[['Was lernt Mia in der Schule?','Die Uhr','Schwimmen','Englisch'],['Wo war Mia am Wochenende?','Im Schwimmbad','Im Zoo','Bei Oma'],['Wie viele Katzenbabys gibt es?','Drei','Zwei','Vier'],['Was für ein Text ist das?','Ein Brief','Ein Gedicht','Ein Rezept']]]];
// longer grade 2 listening (about one minute) and more grade 1 listening
const L2X=[
['Der Sporttag','👂🏅',['Heute ist Sporttag an unserer Schule.','Alle Kinder tragen ein T-Shirt in ihrer Klassenfarbe.','Die Klasse 2b hat Grün.','Zuerst laufen wir fünfzig Meter.','Lena ist die Schnellste. Sie ist in neun Sekunden im Ziel.','Dann springen wir weit. Ali springt zwei Meter.','Danach werfen wir einen kleinen Ball.','Tim wirft sehr weit, aber der Ball landet im Baum.','Am Ende bekommt jedes Kind eine Urkunde.','Wir sind alle müde, aber stolz.'],[['Welche Farbe hat die Klasse 2b?','Grün','Rot','Blau'],['Wie schnell läuft Lena?','Neun Sekunden','Zehn Sekunden','Fünfzig Sekunden'],['Wie weit springt Ali?','Zwei Meter','Drei Meter','Fünfzig Meter'],['Wo landet Tims Ball?','Im Baum','Im Tor','Auf dem Dach']]],
['Im Museum','👂🤖',['Heute sind wir im Museum für Technik.','Ein Mann erklärt uns die Roboter.','Der erste Roboter ist sehr alt und sehr groß.','Er kann nur eine Sache: Er hebt schwere Kisten.','Der zweite Roboter ist klein und weiß.','Er kann laufen, winken und sogar tanzen.','Am Ende dürfen wir selbst einen Roboter programmieren.','Mein Roboter malt einen Kreis auf Papier.','Der Kreis ist nicht ganz rund, aber ich bin trotzdem froh.'],[['Wo sind die Kinder?','Im Museum','Im Zoo','Im Kino'],['Was kann der erste Roboter?','Schwere Kisten heben','Tanzen','Malen'],['Was kann der kleine Roboter auch?','Tanzen','Schwimmen','Kochen'],['Was malt der Roboter des Kindes?','Einen Kreis','Ein Haus','Einen Hund']]],
['Das Wetter für die Woche','👂🌦️',['Guten Abend! Hier ist das Wetter für die nächste Woche.','Am Montag regnet es den ganzen Tag.','Am Dienstag ist es windig, aber trocken.','Am Mittwoch und Donnerstag scheint die Sonne. Es wird warm, bis zu zwanzig Grad.','Am Freitag kommen wieder Wolken.','Und am Wochenende? Da kann es sogar Gewitter geben.','Also: Am Mittwoch und Donnerstag schnell raus zum Spielen!'],[['Wie ist das Wetter am Montag?','Es regnet.','Die Sonne scheint.','Es schneit.'],['Wann scheint die Sonne?','Am Mittwoch und Donnerstag','Am Montag','Am Wochenende'],['Wie warm wird es?','Bis zu zwanzig Grad','Bis zu zehn Grad','Bis zu dreißig Grad'],['Was kann es am Wochenende geben?','Gewitter','Schnee','Nebel']]],
['Tim erzählt','👂🧒',['Hallo, ich bin Tim. Ich erzähle euch von meinem Wochenende.','Am Samstag bin ich um acht Uhr aufgestanden.','Dann habe ich mit Papa Fußball im Park gespielt.','Ich habe zwei Tore geschossen!','Am Nachmittag waren wir bei Oma. Sie hat Pfannkuchen gemacht.','Ich habe vier Pfannkuchen gegessen. Mein Bauch war ganz voll.','Am Sonntag hat es geregnet. Ich habe gelesen und gemalt.','Am Abend habe ich meine Schultasche gepackt.'],[['Wann ist Tim aufgestanden?','Um acht Uhr','Um sieben Uhr','Um neun Uhr'],['Wie viele Tore hat Tim geschossen?','Zwei','Vier','Eins'],['Was hat Oma gemacht?','Pfannkuchen','Kekse','Suppe'],['Was hat Tim am Sonntag gemacht?','Gelesen und gemalt','Fußball gespielt','Oma besucht']]]];
const L1X=[
['Mein Zimmer','👂🛏️',['Das ist mein Zimmer.','Hier ist mein Bett.','Mein Bett ist blau.','Auf dem Tisch ist eine Lampe.'],[['Welche Farbe hat das Bett?','Blau','Rot','Gelb'],['Was ist auf dem Tisch?','Eine Lampe','Ein Ball','Eine Katze']]],
['Im Garten','👂🌷',['Oma ist im Garten.','Da sind viele Blumen.','Eine Biene sitzt auf einer Blume.','Der Hund schläft unter dem Baum.'],[['Wo ist Oma?','Im Garten','In der Küche','Im Bett'],['Wo sitzt die Biene?','Auf einer Blume','Auf dem Hund','Auf dem Baum'],['Was macht der Hund?','Er schläft.','Er isst.','Er spielt.']]],
['Opa hat Geburtstag','👂🎂',['Heute hat Opa Geburtstag.','Er ist siebzig.','Wir singen ein Lied.','Es gibt Kuchen und Kakao.'],[['Wer hat Geburtstag?','Opa','Oma','Mia'],['Wie alt ist er?','Siebzig','Sieben','Siebzehn'],['Was gibt es?','Kuchen und Kakao','Suppe und Brot','Eis und Saft']]],
['Wie ist das Wetter?','👂☀️',['Heute ist es warm.','Die Sonne scheint.','Wir gehen in den Park.','Ich esse ein Eis.'],[['Wie ist es heute?','Warm','Kalt','Nass'],['Wohin gehen sie?','In den Park','In die Schule','Ins Kino'],['Was isst das Kind?','Ein Eis','Einen Apfel','Ein Brot']]]];
// more grade 2 writing tasks
const WR2X=[
['Write five school things with their plurals.','der Stift – die Stifte, das Heft – die Hefte, die Schere – die Scheren, das Lineal – die Lineale, die Tafel – die Tafeln','der, die, das – die …'],
['Write what you ate yesterday (3 sentences).','Gestern habe ich Nudeln gegessen. Ich habe Saft getrunken. Zum Nachtisch hatte ich ein Eis.','habe … gegessen, habe … getrunken'],
['Write about your favourite player (4 sentences).','Mein Lieblingsspieler ist Messi. Er kommt aus Argentinien. Er ist klein, aber sehr schnell. Er hat viele Tore geschossen.','kommt aus, ist, hat … geschossen'],
['Write what you can, want and must do (3 sentences).','Ich kann schnell laufen. Ich will Pilot werden. Ich muss jeden Tag Zähne putzen.','kann, will, muss'],
['Write when things happen on your school day (4 sentences).','Um acht Uhr beginnt die Schule. Um halb zehn ist Pause. Um zwölf Uhr gehe ich nach Hause. Am Nachmittag spiele ich.','um … Uhr, halb'],
['Compare two animals (3 sentences).','Der Elefant ist größer als das Pferd. Das Pferd ist schneller als der Elefant. Der Elefant ist schwerer.','größer als, schneller als'],
['Write where things are in your room (4 sentences).','Mein Bett steht am Fenster. Der Ball liegt unter dem Bett. Die Lampe steht auf dem Tisch. Meine Bücher sind im Regal.','auf dem, unter dem, im'],
['Write a letter to someone you love (6 sentences).','Lieber Opa, wie geht es dir? Mir geht es gut. Gestern habe ich ein Bild gemalt. Es ist für dich. Ich vermisse dich. Viele Grüße, deine Lena','Lieber / Liebe, wie geht es dir?, viele Grüße']];
// Bo travels through Germany: one place per step
const CITY=['Hamburg','Bremen','Hannover','Berlin','Potsdam','Leipzig','Dresden','Erfurt','Kassel','Köln','Bonn','Frankfurt','Mainz','Stuttgart','Nürnberg','München','Zugspitze'];
// games: spoken commands for the robot game, built from parts so tools/strings.js and the app agree
const STEPS=['einen Schritt','zwei Schritte','drei Schritte'],DIRS=[['nach links',-1,0],['nach rechts',1,0],['nach oben',0,-1],['nach unten',0,1]];
const robSay=(n,d)=>'Geh '+STEPS[n]+' '+DIRS[d][0]+'.';
const tapSay=n=>'Tipp auf '+(n.a==='der'?'den':n.a)+' '+n.s+'!';
// read-along: story sentences split into words (punctuation stays on screen, the word alone is spoken); names get a picture in the scene strip
const toks=s=>s.split(/\s+/).filter(Boolean).map(w=>[w,w.replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu,'')]);
const NAMES={Bo:'🦡',Robo:'🤖',Lena:'👧',Tim:'👦',Ali:'👦🏽',Mia:'👧🏼',Leo:'👦🏻',Oma:'👵',Opa:'👴',Mama:'👩',Papa:'👨',Wolf:'👩‍🏫',Berg:'👨‍🏫',Messi:'⚽',Computer:'💻',Sonne:'☀️',Regen:'🌧️',Schnee:'❄️'};
// everyday talk: [title, picture, grade, lines [speaker, German, English]]. "Du" is the player: those lines are practised as replies and spoken.
Object.assign(NAMES,{Du:'🙂',Verkäuferin:'👩‍💼',Ärztin:'👩‍⚕️',Mann:'👨'});
const TALK=[
['Hallo! Wie heißt du?','👋',1,[['Mia','Hallo! Wie heißt du?','Hi! What is your name?'],['Du','Ich heiße Leo. Und du?','My name is Leo. And you?'],['Mia','Ich heiße Mia. Wie alt bist du?','My name is Mia. How old are you?'],['Du','Ich bin sieben.','I am seven.'],['Mia','Ich auch! Spielst du mit mir?','Me too! Will you play with me?'],['Du','Ja, gern!','Yes, I would love to!']]],
['Guten Morgen, Mama','🌅',1,[['Mama','Guten Morgen! Hast du gut geschlafen?','Good morning! Did you sleep well?'],['Du','Ja, danke. Ich habe Hunger.','Yes, thanks. I am hungry.'],['Mama','Möchtest du Brot oder Müsli?','Would you like bread or muesli?'],['Du','Müsli, bitte.','Muesli, please.'],['Mama','Hier, bitte.','Here you are.'],['Du','Danke, Mama!','Thank you, Mum!']]],
['Darf ich draußen spielen?','⚽',1,[['Du','Papa, darf ich draußen spielen?','Dad, may I play outside?'],['Papa','Hast du deine Hausaufgaben gemacht?','Have you done your homework?'],['Du','Ja, alles ist fertig.','Yes, everything is finished.'],['Papa','Gut. Aber zieh deine Jacke an. Es ist kalt.','Good. But put on your jacket. It is cold.'],['Du','Okay. Bis später!','Okay. See you later!'],['Papa','Bis später!','See you later!']]],
['In der Pause','🍎',1,[['Tim','Was hast du heute dabei?','What have you brought today?'],['Du','Ich habe einen Apfel und ein Brot.','I have an apple and some bread.'],['Tim','Ich habe Kekse. Möchtest du einen?','I have biscuits. Would you like one?'],['Du','Ja, gern! Danke.','Yes, please! Thanks.'],['Tim','Bitte. Spielen wir Fußball?','You are welcome. Shall we play football?'],['Du','Ja, komm!','Yes, come on!']]],
['Ich verstehe das nicht','🙋',1,[['Du','Frau Wolf, ich verstehe das nicht.','Mrs Wolf, I do not understand this.'],['Wolf','Kein Problem. Was verstehst du nicht?','No problem. What do you not understand?'],['Du','Die Aufgabe drei.','Task three.'],['Wolf','Schau, du malst die Wörter an.','Look, you colour in the words.'],['Du','Ah, jetzt verstehe ich. Danke!','Ah, now I understand. Thank you!'],['Wolf','Gern geschehen.','You are welcome.']]],
['Beim Bäcker','🥨',1,[['Verkäuferin','Guten Tag! Was möchtest du?','Hello! What would you like?'],['Du','Ich möchte zwei Brezeln, bitte.','I would like two pretzels, please.'],['Verkäuferin','Sonst noch etwas?','Anything else?'],['Du','Nein, danke. Was kostet das?','No, thanks. How much is it?'],['Verkäuferin','Zwei Euro, bitte.','Two euros, please.'],['Du','Hier, bitte. Tschüss!','Here you are. Bye!']]],
['Mein Ball ist weg','😢',1,[['Oma','Was ist los? Bist du traurig?','What is wrong? Are you sad?'],['Du','Ja. Mein Ball ist weg.','Yes. My ball is gone.'],['Oma','Oh nein! Wir suchen ihn zusammen.','Oh no! We will look for it together.'],['Du','Danke, Oma.','Thanks, Grandma.'],['Oma','Schau, da ist er, unter dem Baum!','Look, there it is, under the tree!'],['Du','Juhu! Jetzt bin ich wieder froh.','Hooray! Now I am happy again.']]],
['Kommst du zu meiner Party?','🎂',1,[['Du','Mia, am Samstag habe ich Geburtstag.','Mia, on Saturday it is my birthday.'],['Mia','Toll! Wie alt wirst du?','Great! How old will you be?'],['Du','Ich werde acht. Kommst du zu meiner Party?','I will be eight. Will you come to my party?'],['Mia','Ja, sehr gern! Wann?','Yes, I would love to! When?'],['Du','Um drei Uhr.','At three o’clock.'],['Mia','Super, ich komme!','Super, I will come!']]],
['Gute Nacht, Papa','🌙',1,[['Papa','Es ist spät. Zeit fürs Bett!','It is late. Time for bed!'],['Du','Noch fünf Minuten, bitte!','Five more minutes, please!'],['Papa','Na gut. Aber dann putzt du die Zähne.','All right. But then you brush your teeth.'],['Du','Liest du mir eine Geschichte vor?','Will you read me a story?'],['Papa','Ja, eine kleine.','Yes, a short one.'],['Du','Gute Nacht, Papa!','Good night, Dad!']]],
['Es regnet!','☔',1,[['Tim','Schau mal, es regnet!','Look, it is raining!'],['Du','Oh nein. Wir können nicht Fußball spielen.','Oh no. We cannot play football.'],['Tim','Wir können drinnen spielen.','We can play inside.'],['Du','Gute Idee! Spielen wir Memory?','Good idea! Shall we play memory?'],['Tim','Ja! Ich fange an.','Yes! I will start.'],['Du','Okay, du bist dran.','Okay, it is your turn.']]],
['Mein Bauch tut weh','🤒',1,[['Mama','Du bist so blass. Was hast du?','You are so pale. What is wrong?'],['Du','Mein Bauch tut weh.','My tummy hurts.'],['Mama','Oh je. Du bleibst heute zu Hause.','Oh dear. You stay at home today.'],['Du','Muss ich nicht in die Schule?','Do I not have to go to school?'],['Mama','Nein. Du trinkst Tee und schläfst.','No. You drink tea and sleep.'],['Du','Okay, Mama.','Okay, Mum.']]],
['Bist du neu hier?','🏫',1,[['Du','Hallo! Bist du neu hier?','Hello! Are you new here?'],['Lena','Ja, ich bin neu. Ich heiße Lena.','Yes, I am new. My name is Lena.'],['Du','Woher kommst du?','Where are you from?'],['Lena','Ich komme aus Hamburg.','I am from Hamburg.'],['Du','Willst du neben mir sitzen?','Do you want to sit next to me?'],['Lena','Oh ja, danke!','Oh yes, thank you!']]],
['Was hast du am Wochenende gemacht?','🏊',2,[['Tim','Was hast du am Wochenende gemacht?','What did you do at the weekend?'],['Du','Ich bin mit Papa ins Schwimmbad gegangen.','I went to the swimming pool with Dad.'],['Tim','Cool! Bist du auch gesprungen?','Cool! Did you jump too?'],['Du','Ja, vom Dreimeterbrett!','Yes, from the three-metre board!'],['Tim','Wow, davor habe ich Angst.','Wow, I am scared of that.'],['Du','Nächstes Mal kommst du mit. Dann springen wir zusammen.','Next time you come along. Then we jump together.']]],
['Hast du das Spiel gesehen?','⚽',2,[['Ali','Hast du das Spiel gestern gesehen?','Did you see the match yesterday?'],['Du','Ja! Barcelona hat drei zu eins gewonnen.','Yes! Barcelona won three–one.'],['Ali','Wer hat die Tore geschossen?','Who scored the goals?'],['Du','Zwei Tore waren Kopfbälle, eins war ein Elfmeter.','Two goals were headers, one was a penalty.'],['Ali','Ich wollte es sehen, aber ich musste schlafen.','I wanted to watch it, but I had to sleep.'],['Du','Morgen zeige ich dir das Video.','Tomorrow I will show you the video.']]],
['Hilfst du mir?','🍽️',2,[['Mama','Kannst du mir bitte helfen?','Can you help me, please?'],['Du','Klar. Was soll ich machen?','Sure. What should I do?'],['Mama','Deck bitte den Tisch. Wir essen gleich.','Please set the table. We are eating soon.'],['Du','Wie viele Teller brauchen wir?','How many plates do we need?'],['Mama','Vier. Oma kommt auch.','Four. Grandma is coming too.'],['Du','Super! Ich hole auch die Gläser.','Super! I will get the glasses too.']]],
['Beim Arzt','🩺',2,[['Ärztin','Hallo! Was fehlt dir denn?','Hello! What is the matter?'],['Du','Ich habe Halsschmerzen und Husten.','I have a sore throat and a cough.'],['Ärztin','Seit wann hast du das?','Since when have you had it?'],['Du','Seit gestern Abend.','Since yesterday evening.'],['Ärztin','Mach bitte den Mund auf und sag Aaa.','Please open your mouth and say aah.'],['Du','Aaa. Muss ich Medizin nehmen?','Aah. Do I have to take medicine?'],['Ärztin','Ja, einen Saft. In drei Tagen bist du wieder gesund.','Yes, a syrup. In three days you will be well again.']]],
['Wo ist die Bibliothek?','🗺️',2,[['Du','Entschuldigung, wo ist die Bibliothek?','Excuse me, where is the library?'],['Mann','Geh geradeaus und dann links.','Go straight on and then left.'],['Du','Ist es weit?','Is it far?'],['Mann','Nein, nur fünf Minuten. Sie ist neben der Post.','No, only five minutes. It is next to the post office.'],['Du','Vielen Dank!','Thank you very much!'],['Mann','Gern geschehen.','You are welcome.']]],
['Das ist mein Stift!','🤝',2,[['Mia','Du hast meinen Stift genommen!','You took my pen!'],['Du','Nein, das ist mein Stift. Schau, mein Name steht drauf.','No, that is my pen. Look, my name is on it.'],['Mia','Oh. Entschuldigung. Wo ist dann mein Stift?','Oh. Sorry. Then where is my pen?'],['Du','Vielleicht in deiner Tasche?','Maybe in your bag?'],['Mia','Ja, da ist er! Tut mir leid.','Yes, there it is! I am sorry.'],['Du','Kein Problem. Freunde?','No problem. Friends?'],['Mia','Freunde!','Friends!']]],
['Die KI hilft mir','🤖',2,[['Opa','Was machst du da am Computer?','What are you doing on the computer?'],['Du','Ich frage eine KI. Sie hilft mir bei Mathe.','I am asking an AI. It helps me with maths.'],['Opa','Weiß sie wirklich alles?','Does it really know everything?'],['Du','Nein, sie macht auch Fehler. Ich muss selbst denken.','No, it makes mistakes too. I have to think for myself.'],['Opa','Das ist klug!','That is clever!'],['Du','Willst du sie auch etwas fragen?','Do you want to ask it something too?']]],
['Am Telefon mit Oma','📞',2,[['Oma','Hallo, mein Schatz! Wie geht es dir?','Hello, darling! How are you?'],['Du','Mir geht es gut. Ich habe heute eine Eins in Deutsch bekommen!','I am fine. I got top marks in German today!'],['Oma','Wunderbar! Ich bin so stolz auf dich.','Wonderful! I am so proud of you.'],['Du','Kommst du uns bald besuchen?','Will you come and visit us soon?'],['Oma','Ja, nächsten Sonntag.','Yes, next Sunday.'],['Du','Juhu! Bis Sonntag, Oma!','Hooray! See you on Sunday, Grandma!']]]];
// school subjects. Mathe: every question is a fixed sentence, so each one has its own audio offline. [sentence, answer]
const MA1=[],MA2=[];
for(let a=1;a<10;a++)for(let b=1;a+b<=10;b++)MA1.push(['Was ist '+numWord(a)+' plus '+numWord(b)+'?',a+b]);
for(let a=2;a<=10;a++)for(let b=1;b<a;b++)MA1.push(['Was ist '+numWord(a)+' minus '+numWord(b)+'?',a-b]);
for(let b=1;b<10;b++)MA1.push(['Was ist zehn plus '+numWord(b)+'?',10+b]);
for(let a=1;a<10;a++)for(let b=1;a+b<=10;b++){MA2.push(['Was ist '+numWord(a*10)+' plus '+numWord(b*10)+'?',(a+b)*10]);MA2.push(['Was ist '+numWord((a+b)*10)+' minus '+numWord(b*10)+'?',a*10])}
for(const t of [2,5,10])for(let k=1;k<=10;k++)MA2.push(['Was ist '+numWord(k)+' mal '+numWord(t)+'?',k*t]);
MA1.push(['Tim hat drei Äpfel. Mama gibt ihm zwei Äpfel. Wie viele Äpfel hat Tim jetzt?',5],['Auf dem Baum sitzen fünf Vögel. Zwei Vögel fliegen weg. Wie viele Vögel sitzen noch auf dem Baum?',3],['Lena hat vier Stifte. Ali hat drei Stifte. Wie viele Stifte haben sie zusammen?',7],['Im Korb sind acht Eier. Papa braucht drei Eier für den Kuchen. Wie viele Eier sind noch im Korb?',5],['Bo hat sechs Bücher. Er bekommt noch zwei Bücher. Wie viele Bücher hat Bo jetzt?',8],['In der Klasse sind zehn Kinder. Vier Kinder gehen nach Hause. Wie viele Kinder sind noch da?',6]);
MA2.push(['Ein Eis kostet zwei Euro. Mia kauft drei Eis. Wie viel Euro bezahlt sie?',6],['Tim hat zwanzig Euro. Ein Ball kostet zwölf Euro. Wie viel Geld hat Tim noch?',8],['In einem Bus sitzen fünfunddreißig Kinder. Zehn Kinder steigen aus. Wie viele Kinder sitzen noch im Bus?',25],['Barcelona schießt im ersten Spiel drei Tore und im zweiten Spiel vier Tore. Wie viele Tore sind das zusammen?',7],['Eine Woche hat sieben Tage. Wie viele Tage haben zwei Wochen?',14],['Lena liest jeden Tag zehn Seiten. Wie viele Seiten liest sie in fünf Tagen?',50],['Zwei Teams spielen Fußball. Jedes Team hat elf Spieler. Wie viele Spieler sind auf dem Platz?',22],['Opa ist siebzig Jahre alt. Papa ist vierzig Jahre alt. Wie viele Jahre ist Opa älter?',30],['Ein Roboter hat vier Räder. Wie viele Räder haben fünf Roboter?',20],['Ali hat fünfzig Cent. Ein Keks kostet zwanzig Cent. Er kauft zwei Kekse. Wie viel Cent hat er noch?',10],['Die Schule beginnt um acht Uhr. Sie endet um ein Uhr. Wie viele Stunden sind das?',5],['In der Klasse sind vierundzwanzig Kinder. Die Hälfte sind Mädchen. Wie viele Mädchen sind in der Klasse?',12]);
const cntSay=n=>'Wie viele '+n.p+' siehst du?';
// Kunst: colours and shapes; grade 2 hears the adjective endings (den roten Kreis, das rote Herz)
const FARB=[['rot','#d62828'],['blau','#1d4ed8'],['gelb','#facc15'],['grün','#16a34a'],['orange','#f97316'],['lila','#8b5cf6'],['rosa','#f9a8d4'],['braun','#8b5a2b'],['schwarz','#111111'],['weiß','#ffffff'],['grau','#9ca3af']];
const FORM=[['der','Kreis'],['das','Dreieck'],['das','Quadrat'],['das','Rechteck'],['der','Stern'],['das','Herz']],FARB2=['rot','blau','gelb','grün','schwarz'];
const formSay=(f,c)=>'Tipp auf '+(f[0]==='der'?'den '+c+'en ':'das '+c+'e ')+f[1]+'!';
