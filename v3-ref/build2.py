import base64,json,sys
D=sys.argv[1]
s=open('tpl.html').read();S=json.load(open('strings.json'))
b=lambda p:base64.b64encode(open(p,'rb').read()).decode()
for w in('400','700'):s=s.replace(f'@@F{w}@@',b(f'f/package/files/andika-latin-{w}-normal.woff2'))
au='{\n'+',\n'.join(json.dumps(t,ensure_ascii=False)+':"'+b(f'{D}/{i}.mp3')+'"' for i,t in enumerate(S))+'\n}'
for k,v in(('DATA',open('data.js').read()),('PRON',open('pron.json').read()),('APP',open('app.js').read()),('AUDIO',au)):s=s.replace(f'@@{k}@@',v)
open('German first steps.html','w').write(s);print(len(s)/1e6,'MB')
