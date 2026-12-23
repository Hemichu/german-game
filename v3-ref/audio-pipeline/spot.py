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
rep={}

for s,vs in {'der Bär':['dɛɾ bˈɛɜ','dɛɾ bˈɛːɜ','dɛɾ bˈɛɾ','dˌeːɾ bˈɛːɾ'],'der Käse':['dɛɾ kˈɛːzə','dɛɾ kˈɛzə','dɛɾ kˈɛɛzə'],'rot':['rˈoːt','ʁˈoːt','rˈoːtt']}.items():
    best=None
    for t in vs:
        for l in(1.2,1.4,1.6,1.8):
            for ns in(.3,.6):
                a=syn(f'[[ {t} ]].',l,ns);h=hear(a);x=difflib.SequenceMatcher(None,n(s),n(h)).ratio()
                if best is None or x>best[0]:best=(x,a,h,t)
        if best[0]>.95:break
    print(s,best[0],best[2],best[3]);put(f'b/{S.index(s)}.wav',best[1])
i=S.index('E');best=None
for t in('ˈeː','ˈɛː','ˈeːə','ʔˈeː','hˈeː'):
    for q in range(14):
        put('/tmp/y.wav',syn(f'[[ {t} ]].',1.9,.5));y=f('/tmp/y.wav')
        if y and t!='hˈeː' and 300<y[0]<400 and (best is None or y[1]>best[0]):best=(y[1],y,t,syn);import shutil;shutil.copy('/tmp/y.wav',f'b/{i}.wav')
print(best[:3])
