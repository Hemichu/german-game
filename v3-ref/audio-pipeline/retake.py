import json,re,wave,numpy as np,sherpa_onnx as so,difflib,sys,os,subprocess,parselmouth
from piper import PiperVoice,SynthesisConfig
from fix import FIX,AB
from fm import f
os.environ['SHERPA_ONNX_LOG']='0'
v=PiperVoice.load('v/vits-piper-de_DE-thorsten-high/de_DE-thorsten-high.onnx')
d='/home/claude/v/sherpa-onnx-whisper-small/small-'
r=so.OfflineRecognizer.from_whisper(d+'encoder.int8.onnx',d+'decoder.int8.onnx',d+'tokens.txt',language='de',num_threads=2)
S=json.load(open('strings.json'));n=lambda x:re.sub(r'[^a-zäöüß]','',x.lower().replace('ss','ß'))
E=dict(B='b',C='ts',D='d',E='',G='ɡ',P='p',T='t',W='v')
def syn(t,l,ns):
    a=np.concatenate([c.audio_int16_array for c in v.synthesize(t,SynthesisConfig(length_scale=l,noise_scale=ns,noise_w_scale=.5))]).astype(np.float32)
    k=np.where(abs(a)>300)[0];a=a[max(0,k[0]-1000):k[-1]+2500];a*=26000/abs(a).max();return np.concatenate([np.zeros(600),a]).astype(np.int16)
def put(p,a):
    with wave.open(p,'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(22050);w.writeframes(a.tobytes())
def hear(a):
    st=r.create_stream();st.accept_waveform(22050,np.concatenate([np.zeros(8000),a/32768,np.zeros(12000)]).astype(np.float32));r.decode_stream(st);return st.result.text
rep=json.load(open('rep.json'))
XF={'Bär':'bˈɛːɾ','Käse':'kˈɛːzə','Mädchen':'mˈɛːtçən','Emil':'ˈeːmiːl'}
FIX.update(XF)
for i,s in enumerate(S):
    if len(s)>1 and rep[s][0]>=.88:continue
    if len(s)==1:
        if s not in 'ETÄ':continue
        if s in E or s=='Ä':
            goal=(470,1700) if s=='Ä' else (340,1950);best=None
            for q in range(30):
                a=syn(f'[[ {E.get(s,"")}ˈɛː ]].',1.9,.5);put('/tmp/y.wav',a);y=f('/tmp/y.wav')
                if y:
                    c=abs(y[0]-goal[0])/goal[0]+abs(y[1]-goal[1])/goal[1]-.5*min(y[2],.35)+3*max(0,.8*goal[1]-y[1])/goal[1]
                    if best is None or c<best[0]:best=(c,a,y)
            put(f'b/{i}.wav',best[1]);rep[s]=[1,str([float(z) for z in best[2]])]
        else:
            a=syn(AB[s]+'.',1.6,.4);put(f'b/{i}.wav',a);rep[s]=[1,'letter']
        continue
    t=re.sub(r"[A-Za-zÄÖÜäöüß-]+",lambda m:f'[[ {FIX[m[0]]} ]]' if m[0] in FIX else m[0],s)
    if t[-1] not in '.!?':t+='.'
    best=None
    for q in range(12):
        a=syn(t,(1.4 if len(s)<18 else 1.22)+.06*(q%5),.35+.1*(q%5));h=hear(a);x=1 if re.search(r'\d',h) else difflib.SequenceMatcher(None,n(s),n(h)).ratio()
        if best is None or x>best[0]:best=(x,a,h)
        if x>=.9:break
    put(f'b/{i}.wav',best[1]);rep[s]=[round(best[0],2),best[2]]
    if i%10==0:json.dump(rep,open('rep.json','w'),ensure_ascii=False)
json.dump(rep,open('rep.json','w'),ensure_ascii=False);open('rep.done','w').write('1')
