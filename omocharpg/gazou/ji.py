# 使う 字だけの フォントを 作る。 python ji.py フォントの もと（npm の @fontsource を ひらいた 所） 出す先
import sys,glob,io,re
from fontTools.ttLib import TTFont
from fontTools.merge import Merger
from fontTools.subset import Subsetter,Options
pk,out=sys.argv[1],sys.argv[2];tx=set(open('kaku.js').read()+open('bamen.js').read())|set(map(chr,range(33,127)))
for name,pat in[('pop','/f_*mochiy*/package/files/*400-normal*.woff2'),('body','/f_*zen*/package/files/*700-normal*.woff2')]:
    got=set();fs=[]
    for f in sorted(glob.glob(pk+pat)):
        t=TTFont(f);c={chr(x) for x in t.getBestCmap()};w=(c&tx)-got
        if not w:continue
        got|=w;o=Options();o.layout_features=[];o.notdef_outline=True;s=Subsetter(o);s.populate(text=''.join(w));s.subset(t);t.flavor=None
        for k in('vhea','vmtx','VORG','GSUB','GPOS','GDEF','BASE','DSIG'):
            if k in t:del t[k]
        p='/tmp/ft_%s_%d.ttf'%(name,len(fs));t.save(p);fs.append(p)
    Merger().merge(fs).save(out+'/'+name+'.ttf');print(name,len(fs),'ない字',''.join(sorted(c for c in tx-got if ord(c)>0x2000)))
