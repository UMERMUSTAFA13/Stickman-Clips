import json
W=json.load(open('source/words.json'))
def find(txt,after):
    for i,w in enumerate(W):
        if w['w'].lower().strip(',.?%')==txt.lower() and w['s']>=after-0.01: return i
    raise SystemExit('missing '+txt)
M=[('hook',0.0),('flies',4.75),('notimagine',7.72),('scientists',9.26),('math',14.40),('five',16.23),('twenty',17.76),('thirty',21.95),('three',23.20),('prop',26.46),('shrinks',27.47),('trick',29.0),('clock',32.95),('memories',35.49),('young',38.94),('first',39.89),('school',41.96),('bike','learning',42.0),('place',44.74),('brandnew',46.09),('overtime',48.52),('stretch',51.88),('adult',53.96),('wake',56.43),('commute',57.32),('work',58.60),('autopilot',61.38),('lookback',66.25),('nothing',69.07),('vanished',71.28),('slow',74.02),('break',75.74),('learn',77.04),('give',78.64)]
idx={}
for m in M:
    j=min(range(len(W)),key=lambda i:abs(W[i]['s']-m[1])) if len(m)==2 else find(m[1],m[2])
    idx[j]=m[0]
out=[]
for i,w in enumerate(W):
    if i in idx: out.append('['+idx[i]+']')
    out.append(w['w'])
open('source/script.txt','w').write(' '.join(out)+'\n'); print(len(idx),'shots')
