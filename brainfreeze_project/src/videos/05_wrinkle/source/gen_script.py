import json
W=json.load(open('source/words.json'))
def find(txt,after):
    for i,w in enumerate(W):
        if w['w'].lower().strip(',.?%')==txt.lower() and w['s']>=after-0.01: return i
    raise SystemExit('missing '+txt)
M=[('hook',0.0),('grip',3.81),('decades',7.89),('sponge',9.15),('swelling','swelling',9.5),('scientists',15.88),('nerve',19.57),('never',22.04),('soak',24.13),('meant',25.89),('active',29.09),('five',32.61),('vessels','nervous',33.0),('shrink',41.39),('collapse',43.13),('why',47.28),('tire',49.37),('smooth',51.70),('treads',54.35),('push',55.49),('fingertips',58.96),('rocks',65.23),('fish',68.36),('dry',69.77),('smooths',73.59),('bath',75.98),('remember',79.23),('brain',79.95),('tires',81.69)]
idx={}
for m in M:
    j=min(range(len(W)),key=lambda i:abs(W[i]['s']-m[1])) if len(m)==2 else find(m[1],m[2])
    idx[j]=m[0]
out=[]
for i,w in enumerate(W):
    if i in idx: out.append('['+idx[i]+']')
    out.append(w['w'])
open('source/script.txt','w').write(' '.join(out)+'\n'); print(len(idx),'shots')
