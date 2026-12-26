# 使う文字だけの フォントを作る： python3 fontbuild.py <node_modules/@fontsource> <demo5d>
import sys,glob,io
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.merge import Merger
SRC,OUT=sys.argv[1:3]
txt=set(chr(c) for c in range(32,127))
for f in glob.glob(OUT+'/g*.js')+[OUT+'/shell.js']: txt|=set(open(f,encoding='utf8').read())
txt|=set(chr(c) for c in range(0x3041,0x3097))|set(chr(c) for c in range(0x30a1,0x30fd))|set('、。！？「」…ー〜')
F={'Pop':'mochiy-pop-one:400','Edo':'potta-one:400','Antq':'zen-antique:400','Maru':'zen-maru-gothic:900','Cave':'darumadrop-one:400'}
for fam,s in F.items():
    n,w=s.split(':');B=f'{SRC}/{n}/files/{n}-'
    for k in('japanese','latin'):
        q=TTFont(B+f'{k}-{w}-normal.woff2');q.flavor=None
        for t in('GSUB','GPOS','GDEF','vhea','vmtx','VORG','BASE'):
            if t in q: del q[t]
        o=subset.Options();o.drop_tables+=['DSIG'];z=subset.Subsetter(o);z.populate(text=''.join(c for c in txt if (ord(c)<127)==(k=='latin')));z.subset(q);q.save(f'/tmp/_{k}.ttf')
    f=Merger().merge(['/tmp/_japanese.ttf','/tmp/_latin.ttf']);cm=f.getBestCmap();miss=[c for c in txt if ord(c) not in cm and ord(c)>32]
    f.save(f'/tmp/{fam}.ttf');f.flavor='woff2';b=io.BytesIO();f.save(b);open(f'{OUT}/{fam}.woff2','wb').write(b.getvalue())
    print(fam,len(b.getvalue()),'missing',''.join(miss)[:60])
