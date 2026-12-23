import json,re
V={'aɪ':'igh','aʊ':'ow','ɔø':'oy','ɔʏ':'oy','ɑː':'ah','ɑ':'ah','aː':'ah','a':'a','eː':'ay','e':'ay','ɛː':'eh','ɛ':'e','ə':'uh','iː':'ee','i':'ee','ɪ':'i','oː':'oh','o':'oh','ɔ':'o','uː':'oo','u':'oo','ʊ':'u','yː':'ü','y':'ü','ʏ':'ü','øː':'ö','ø':'ö','œ':'ö','ɜ':'er','ɐ':'er'}
C={'tʃ':'ch','ts':'ts','ʃ':'sh','ç':'kh','x':'kh','ŋ':'ng','ɡ':'g','ɾ':'r','r':'r','j':'y'}
KEY=sorted(list(V)+list(C),key=len,reverse=True)
ON={('b','r'),('b','l'),('d','r'),('f','r'),('f','l'),('g','r'),('g','l'),('k','r'),('k','l'),('p','r'),('p','l'),('t','r'),('sh','t'),('sh','p'),('sh','l'),('sh','n'),('sh','v'),('sh','r'),('k','v'),('ts','v'),('sh','m')}
OV={'Fußball':'FOOS-bal','Clown':'klown','Quiz':'kvis','Baby':'BAY-bee','T-Shirt':'TEE-shert','Emil':'AY-meel','Mimi':'MEE-mee','orange':'oh-RAWNZH','Pullover':'pu-LOH-ver','Kaffee':'KA-fay','Party':'PAR-tee','Jonas':'YOH-nas','Ali':'AH-lee','geht’s':'gayts','es':'es','A':'ah','Pony':'PO-nee','Jana':'YAH-nah','Lena':'LAY-nah','Hatschi':'ha-TSHEE','Kakao':'ka-KOW'}
def resp(w,i):
    if w in OV:return OV[w]
    i=i.replace('ˌ','').replace('ll','l');t=[];p=0;stress=False
    while p<len(i):
        if i[p]=='ˈ':stress=True;p+=1;continue
        for k in KEY:
            if i.startswith(k,p):
                v=k in V;t.append([V[k] if v else C[k],v,stress and v]);p+=len(k);stress=stress and not v;break
        else:
            if i[p]=='ː':p+=1;continue
            t.append([i[p],False,False]);p+=1
    n=[a for a,x in enumerate(t) if x[1]]
    if not n:return ''.join(x[0] for x in t)
    cuts=[]
    for a,b in zip(n,n[1:]):
        m=b-a-1;c=b
        if m==1:c=b if t[a+1][0]=='ng' else b-1
        elif m>1:c=b-2 if (t[b-2][0],t[b-1][0]) in ON else b-1
        cuts.append(c)
    out=[]
    for a,b in zip([0]+cuts,cuts+[len(t)]):
        seg=t[a:b];s=''
        for q,x in enumerate(seg):
            y=x[0]
            if y=='igh' and q==0:y='eye'
            if y=='s' and q==len(seg)-1 and q and seg[q-1][1] and seg[q-1][0] in('ow','igh','ee','oh','ah','oo'):y='ss'
            if y=='u' and q==len(seg)-1:y='uu'
            s+=y
        out.append(s.upper().replace('Ü','Ü') if any(x[2] for x in seg) and len(n)>1 else s)
    return '-'.join(out)
if __name__=='__main__':
    I=json.load(open('ipa.json'));print(' '.join(f'{w}={resp(w,i)}' for w,i in I.items() if not(w[0].isupper() and w.lower() in I)))
    print({w:I[w] for w in OV if w in I})
