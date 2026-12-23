import parselmouth,json,numpy as np
S=json.load(open('strings.json'))
def f(p):
    s=parselmouth.Sound(p);i=s.to_intensity(100);t=s.xs();fm=s.to_formant_burg(maximum_formant=5000);pt=s.to_pitch()
    T=[x for x in np.arange(.03,s.duration-.03,.01) if pt.get_value_at_time(x)==pt.get_value_at_time(x) and i.get_value(x)>i.values.max()-12]
    if not T:return
    T=T[len(T)//4:]
    return [round(float(np.nanmedian([fm.get_value_at_time(k,x) for x in T]))) for k in(1,2)]+[round(T[-1]-T[0],2)]
if __name__=='__main__':
    for l in 'BCDEGPTWIAÄ':print(l,f(f'a/{S.index(l)}.wav'))
