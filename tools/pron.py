"""web/pron.json: an English-style sounds-like line for every spoken string. Keeps v3's lines, makes new ones
with v3's own converter (v3-ref/audio-pipeline/resp.py + fix.py) from espeak IPA."""
import json, os, re, sys, unicodedata
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
sys.path.insert(0, os.path.join(ROOT, 'v3-ref', 'audio-pipeline'))
from fix import FIX; import resp
from piper.phonemize_espeak import EspeakPhonemizer
resp.OV.update({'der':'dair','er':'air','ein':'ine','eins':'ine-ss','Deutsch':'doytch','Tschüss':'chüss','isst':'isst','ist':'ist','es':'ess','habe':'HAH-buh','lies':'leess','Messi':'MES-ee','Lionel':'LEE-oh-nel','Leo':'LAY-oh','Handy':'HEN-dee','Computer':'kom-PYOO-ter','KI':'kah-EE','Party':'PAR-tee','Partys':'PAR-tees','Handys':'HEN-dees','Comicheft':'KOM-ik-heft','T-Shirts':'TEE-sherts','Supermarkt':'ZOO-per-markt','Stadion':'SHTAH-dee-on','Stadien':'SHTAH-dee-en'})
E = EspeakPhonemizer()
ipa = lambda w: unicodedata.normalize('NFC', ''.join(''.join(s) for s in E.phonemize('de', w)))
def one(w):
    k = w if w in resp.OV else w.lower() if w.lower() in resp.OV and len(w) > 1 else w
    r = resp.resp(k, FIX.get(w) or ipa(w))
    for a, b in (('ighss', 'ice'), ('ayr', 'air'), ('ehr', 'air')): r = re.sub(a, b, r); r = re.sub(a.upper(), b.upper(), r)
    return re.sub(r'igh([np])$', r'i\1e', r)
S = json.load(open(os.path.join(ROOT, 'web', 'strings.json')))
P = json.load(open(os.path.join(ROOT, 'v3-ref', 'pron.json')))
bad = 0
for s in S:
    if s in P or len(s) < 2: continue
    try: P[s] = re.sub(r"[A-Za-zÄÖÜäöüß’'-]+", lambda m: one(m[0]), s)
    except Exception as e: bad += 1; print('skip', s, e)
json.dump(P, open(os.path.join(ROOT, 'web', 'pron.json'), 'w'), ensure_ascii=False)
print(len(P), 'lines,', bad, 'skipped')
for s in ['der Stift', 'Ich habe Fußball gespielt.', 'Die Raupe wird ein Schmetterling.', 'dreiundzwanzig', 'du schläfst', 'Er ist geschwommen.']: print(s, '->', P.get(s))
