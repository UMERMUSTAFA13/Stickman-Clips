import json
W=json.load(open('source/words.json'))
def norm(x): return x.lower().strip(',.?%"“”')
def find(txt,after):
    for i,w in enumerate(W):
        if norm(w['w'])==txt.lower() and w['s']>=after-0.01: return i
    raise SystemExit('missing '+txt)
M=[('hook',0.0),('notbrain','doesn\'t',0.5),('alarm',2.98),('roof','roof',4.0),('freak','freak',5.5),('bite',7.70),('gulp','gulp',8.5),('pain',12.15),('stab','stabbing',13.0),('inside',15.98),('zero',18.89),('cannot',21.83),('instead',24.10),('drama',24.96),('cold',27.72),('shrink',30.86),('later',34.89),('burst',35.95),('trig',39.44),('called','called',40.0),('weird',44.83),('connects',46.11),('forehead',47.23),('fires',49.83),('confused',51.75),('projects','projects',53.0),('doctors',57.46),('referred',58.55),('fastest',59.77),('press',61.36),('tongue','tongue',61.4),('heats',64.62),('turns','turns',65.5)]
idx={}
for m in M:
    j=min(range(len(W)),key=lambda i:abs(W[i]['s']-m[1])) if len(m)==2 else find(m[1],m[2])
    idx[j]=m[0]
out=[]
for i,w in enumerate(W):
    if i in idx: out.append('['+idx[i]+']')
    out.append(w['w'])
open('source/script.txt','w').write(' '.join(out)+'\n'); print(len(idx),'shots')
