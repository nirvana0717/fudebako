# 入り口の 字（Mochiy Pop One, SIL OFL）を 使う字だけに する： python3 fontbuild.py <node_modules/@fontsource> <demo20>
# ゲームの 字（ほかの woff2）は 前の 4回の デモで 作った 物を そのまま 使っている。
# あわせて テスト用に ぜんぶの 字を /tmp/f/*.ttf に 出す。
import sys,glob,io,os
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.merge import Merger
SRC,OUT=sys.argv[1:3];os.makedirs('/tmp/f',exist_ok=True)
txt=set(chr(c) for c in range(32,127))|set(open(OUT+'/list.js',encoding='utf8').read())|set(open(OUT+'/shell.js',encoding='utf8').read())
B=f'{SRC}/mochiy-pop-one/files/mochiy-pop-one-'
for k in('japanese','latin'):
    q=TTFont(B+f'{k}-400-normal.woff2');q.flavor=None
    for t in('GSUB','GPOS','GDEF','vhea','vmtx','VORG','BASE'):
        if t in q: del q[t]
    o=subset.Options();o.drop_tables+=['DSIG'];z=subset.Subsetter(o);z.populate(text=''.join(c for c in txt if (ord(c)<127)==(k=='latin')));z.subset(q);q.save(f'/tmp/_{k}.ttf')
f=Merger().merge(['/tmp/_japanese.ttf','/tmp/_latin.ttf']);cm=f.getBestCmap();print('missing',''.join(c for c in sorted(txt) if ord(c) not in cm and ord(c)>32))
f.flavor='woff2';f.save(OUT+'/fonts/Pop.woff2')
for p in glob.glob(OUT+'/fonts/*.woff2'):
    q=TTFont(p);q.flavor=None;q.save('/tmp/f/'+os.path.basename(p)[:-6]+'.ttf')
