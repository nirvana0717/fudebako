import json,sys,re
names={}
src=open('/home/user/fudebako/mura2/src/p_items.js').read()
for m in re.finditer(r"(\w+):\['([^']+)'",src[src.index('const IT={'):]): names.setdefault(m[1],m[2])
D=[json.load(open(f)) for f in sys.argv[1:]]
for f,d in zip(sys.argv[1:],D): print(f,'sec',d['sec'],'day',d['day'],'str',d['str'],'faint',d['faint'],'eat',d['eat'],'chars',d['rd'],'lines',d['cv'],'sub',d['sub'],'fight',round(d['ft']),'boss',d['LGV'].get('boss'),'short',d['LGV']['short'],'robo',d['robo'],'train',round(d['LGV'].get('train',0)),'wait',round(d['LGV'].get('wait',0)))
ks=set()
for d in D: ks|=set(d['got'])|set(d['left'])
rows=[]
for k in ks:
    r=[]
    for d in D:
        g=sum(d['got'].get(k,{}).values());l=d['left'].get(k,0);u=d['use'].get(k,{})
        r.append((g,l,' '.join(f'{a}{b}' for a,b in sorted(u.items(),key=lambda x:-x[1])),' '.join(f'{a}{b}' for a,b in sorted(d['got'].get(k,{}).items(),key=lambda x:-x[1]))))
    rows.append((k,r))
rows.sort(key=lambda x:-sum(a[1] for a in x[1]))
for k,r in rows: print(f"{names.get(k,k)}[{k}]", ' ｜ '.join(f'得{a} 残{b} 〔使 {c}〕〔{e}〕' for a,b,c,e in r))
