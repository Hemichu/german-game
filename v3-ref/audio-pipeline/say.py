import json,re,sys,unicodedata
from piper.phonemize_espeak import EspeakPhonemizer
E=EspeakPhonemizer()
def ipa(w): return unicodedata.normalize('NFC',''.join(''.join(s) for s in E.phonemize('de',w)))
if __name__=='__main__':
    S=json.load(open('strings.json'));print(len(S),sum(map(len,S)))
    W=sorted({w for s in S for w in re.findall(r"[A-Za-zÄÖÜäöüß’'-]+",s)});I={w:ipa(w) for w in W}
    json.dump(I,open('ipa.json','w'),ensure_ascii=False);print(len(W),sorted(set(''.join(I.values()))));print(' '.join(f'{w}={I[w]}' for w in W[::3]))
