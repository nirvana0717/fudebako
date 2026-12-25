# 使う文字だけの フォントを作る
import sys,glob,re,base64,io
from fontTools import subset
from fontTools.ttLib import TTFont
SRC=sys.argv[1]; OUT=sys.argv[2]
txt=set(chr(c) for c in range(32,127))
for f in glob.glob(SRC+'/*.js'): txt|=set(open(f,encoding='utf8').read())
txt|=set('あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽっゃゅょぁぃぅぇぉアイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンガギグゲゴザジズゼゾダヂヅデドバビブベボパピプペポッャュョァィゥェォー、。！？「」…')
F={'Sumi':'yuji-boku:400','Pop':'potta-one:400','Noir':'zen-antique:400','Race':'dela-gothic-one:400','Maru':'zen-maru-gothic:700'}
css=''
for fam,s in F.items():
    n,w=s.split(':')
    B=f'/home/user/work/node_modules/@fontsource/{n}/files/{n}-'
    f=TTFont(B+f'japanese-{w}-normal.woff2')
    if any(ord(c) not in f.getBestCmap() for c in '0189'):
        for k in('japanese','latin'):
            q=TTFont(B+f'{k}-{w}-normal.woff2');q.flavor=None
            for t in('GSUB','GPOS','GDEF','vhea','vmtx','VORG','BASE'):
                if t in q: del q[t]
            o=subset.Options();o.drop_tables+=['DSIG'];s=subset.Subsetter(o);s.populate(text=''.join(c for c in txt if (ord(c)<127)==(k=='latin')));s.subset(q);q.save(f'/tmp/_{k}.ttf')
        from fontTools.merge import Merger
        f=Merger().merge(['/tmp/_japanese.ttf','/tmp/_latin.ttf']); print('merged',fam)
    cm=f.getBestCmap(); miss=[c for c in txt if ord(c) not in cm and ord(c)>32]
    o=subset.Options(); o.flavor='woff2'; o.layout_features=['vert','vrt2']; 
    s=subset.Subsetter(o); s.populate(text=''.join(txt)); s.subset(f)
    f.flavor='woff2'; b=io.BytesIO(); f.save(b); open(f'{OUT}/{fam}.woff2','wb').write(b.getvalue())
    f.flavor=None; f.save(f'/tmp/{fam}.ttf')
    print(fam,len(b.getvalue()),'missing',''.join(miss)[:60])
