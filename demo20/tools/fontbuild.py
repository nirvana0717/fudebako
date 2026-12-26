# 使う字だけの フォントを 作る（全部 SIL OFL）： python3 fontbuild.py <node_modules/@fontsource> <demo20> [名前…]
# その 字を 使う ゲームの ファイルに 出てくる 字 ＋ かな ＋ 入れ物の 字。テスト用に /tmp/f/*.ttf も 出す。ない 字は missing に 出る。
import sys,glob,io,os,re
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.merge import Merger
SRC,OUT=sys.argv[1:3];os.makedirs('/tmp/f',exist_ok=True)
rd=lambda p:open(p,encoding='utf8').read()
F={'Maru7':'zen-maru-gothic:700','Sumi':'yuji-boku:400','Potta':'potta-one:400','Noir':'zen-antique:400','Race':'dela-gothic-one:400',
'Rock':'rocknroll-one:400','Comic':'reggae-one:400','Kiwi':'kiwi-maru:500','Clay':'cherry-bomb-one:400','Dot':'dotgothic16:400',
'Pop3':'mochiy-pop-one:400','Retro':'train-one:400','Deco':'kaisei-decol:700','Chalk':'yomogi:400','Klee':'klee-one:600',
'Edo':'potta-one:400','Antq':'zen-antique:400','Maru9':'zen-maru-gothic:900','Cave':'darumadrop-one:400','Pop':'mochiy-pop-one:400'}
use={}
for i,l in enumerate([l for l in rd(OUT+'/list.js').split('\n') if l.startswith(' {n:')]):
    for f in re.search(r"f:\[(.*?)\]",l).group(1).replace("'",'').split(','): use.setdefault(f,[]).append(f'{OUT}/games/{i+1:02d}.js')
use['Pop']=[OUT+'/list.js',OUT+'/shell.js']
kana=set(chr(c) for c in range(0x3041,0x3097))|set(chr(c) for c in range(0x30a1,0x30fd))|set('、。！？「」…ー〜・')
btn=set('つぎの ゲーム もういちど えらぶ さいしょへ もどる')
strs=lambda t:set(''.join(re.findall(r"'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`",t)))
for fam in sys.argv[3:] or F:
    n,w=F[fam].split(':');txt=set(chr(c) for c in range(32,127))|kana|btn
    for p in use[fam]: txt|=strs(rd(p))
    B=f'{SRC}/{n}/files/{n}-'
    J=set(TTFont(B+f'japanese-{w}-normal.woff2').getBestCmap())
    for k in('japanese','latin'):
        q=TTFont(B+f'{k}-{w}-normal.woff2');q.flavor=None
        for t in('GSUB','GPOS','GDEF','vhea','vmtx','VORG','BASE'):
            if t in q: del q[t]
        o=subset.Options();o.drop_tables+=['DSIG'];z=subset.Subsetter(o);z.populate(text=''.join(c for c in txt if (ord(c)<127 or ord(c) not in J)==(k=='latin')));z.subset(q);q.save(f'/tmp/_{fam}{k}.ttf')
    f=Merger().merge([f'/tmp/_{fam}japanese.ttf',f'/tmp/_{fam}latin.ttf']);cm=f.getBestCmap();miss=[c for c in sorted(txt) if ord(c) not in cm and ord(c)>32]
    f.save(f'/tmp/f/{fam}.ttf');f.flavor='woff2';b=io.BytesIO();f.save(b);open(f'{OUT}/fonts/{fam}.woff2','wb').write(b.getvalue())
    print(fam,len(b.getvalue()),'missing',''.join(miss))
