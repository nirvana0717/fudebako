# 使う 文字だけの フォントを 作る：python3 tools/font.py（元は npm の @fontsource、どれも SIL OFL）
import glob,os,sys
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.merge import Merger
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');P='/home/user/work/node_modules/@fontsource/'
txt=set(chr(c) for c in range(32,127))
for f in glob.glob(D+'/*.js')+[D+'/index.html']:txt|=set(open(f,encoding='utf8').read())
txt|=set(chr(c) for c in range(0x3041,0x30ff))|set('、。！？「」…・ー／')
big=txt
for out,n,ch in(('Sumi','yuji-boku/files/yuji-boku-japanese',txt),('Body','yusei-magic/files/yusei-magic-japanese',txt),('Num','potta-one/files/potta-one-latin',set(chr(c) for c in range(33,127)))):
    q=TTFont(P+n+'-400-normal.woff2');q.flavor=None;cm=q.getBestCmap()
    o=subset.Options();o.layout_features=['vert','vrt2'];o.flavor='woff2';s=subset.Subsetter(o);s.populate(text=''.join(c for c in ch if out=='Num' or ord(c)>127));s.subset(q)
    q.flavor=None;q.save(f'/tmp/{out}.ttf');q.flavor='woff2';q.save(f'{D}/{out}.woff2');print(out,os.path.getsize(f'{D}/{out}.woff2'),'ない:',''.join(sorted(c for c in ch if ord(c)>127 and ord(c) not in cm)))
