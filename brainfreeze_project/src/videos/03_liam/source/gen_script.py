import json
W=json.load(open('source/words.json'))
def find(txt,after):
    for i,w in enumerate(W):
        if w['w'].lower().strip(',.')==txt.lower() and w['s']>=after-0.01: return i
    raise SystemExit('missing '+txt)
M=[('hook',0.0,None),('lost',2.82,None),('years',4.39,None),('arrive',7.50,None),('cdg',9.22,None),('problem',16.27,None),('stolen',17.81,None),('heathrow',21.41,None),('wall',26.91,None),('nodoc',30.81,None),('noflight',33.44,None),('stateless',35.96,None),('bench',39.49,None),('sat','down',39.5),('stayed',43.31,None),('routine',44.37,None),
('news','read',48.0),('eat','ate',48.0),('journal','wrote',48.0),('hollywood',52.84,None),('cheque',54.79,None),('story','for',58.0),('movie','inspiring',58.0),('crazy',62.72,None),('papers',64.45,None),('refuse',69.86,None),('home',71.44,None),('onlyhome',75.30,None),('left',77.19,None),('back',80.69,None),('end',82.79,None)]
idx={}
for n,a,b in M:
    j=min(range(len(W)),key=lambda i:abs(W[i]['s']-a)) if b is None else find(a,b)
    idx[j]=n
out=[]
for i,w in enumerate(W):
    if i in idx: out.append('['+idx[i]+']')
    out.append(w['w'])
open('source/script.txt','w').write(' '.join(out)+'\n'); print(len(idx),'shots')
