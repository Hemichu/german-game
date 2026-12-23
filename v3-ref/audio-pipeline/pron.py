import json,re
from fix import FIX; import resp
resp.OV={'der':'dair','er':'air','ein':'ine','eins':'ine-ss','Hatschi':'ha-TCHEE','Toilette':'twa-LE-tuh','Deutsch':'doytch','Tschüss':'chüss','Tschüs':'chüss','Handschuhe':'HANT-shoo-uh','Handschuh':'HANT-shoo','Hausaufgabe':'HOWSS-owf-gah-buh','Hausaufgaben':'HOWSS-owf-gah-buhn','einundzwanzig':'INE-unt-tsvan-tsikh','sechsundsechzig':'ZEKS-unt-zekh-tsikh','Geburtstag':'guh-BOORTS-tahk','Max':'maks','orange':'oh-RAHNZH','Clown':'klown','geht’s':'gayts','Party':'PAR-tee','T-Shirt':'TEE-shert','isst':'isst','ist':'ist','es':'ess','S':'ess','habe':'HAH-buh','lies':'leess'}
I=json.load(open('ipa.json'));S=json.load(open('strings.json'))
def one(w):
    k=w if w in resp.OV else w.lower() if w.lower() in resp.OV and len(w)>1 else w
    r=resp.resp(k,FIX.get(w,I[w]))
    for a,b in (('ighss','ice'),('ayr','air'),('ehr','air')):r=re.sub(a,b,r);r=re.sub(a.upper(),b.upper(),r)
    r=re.sub(r'igh([np])$',r'i\1e',r)
    return r
P={s:re.sub(r"[A-Za-zÄÖÜäöüß’'-]+",lambda m:one(m[0]),s) for s in S if len(s)>1}
json.dump(P,open('pron.json','w'),ensure_ascii=False)
import random;random.seed(2)
for s in random.sample(list(P),45):print(s,'=',P[s])
