# 使う 文字だけの フォントを 作る：python3 tools/font.py <node_modules の場所>（元は npm の @fontsource、どれも SIL OFL）
import glob,os,sys
from fontTools import subset
from fontTools.ttLib import TTFont
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');P=(sys.argv[1] if len(sys.argv)>1 else '/home/user/work/node_modules')+'/@fontsource/'
txt=set(chr(c) for c in range(32,127))
for f in [f for f in glob.glob(D+'/*.js') if 'three' not in f]+[D+'/index.html']:txt|=set(open(f,encoding='utf8').read())
txt|=set(chr(c) for c in range(0x3041,0x30ff))|set('、。！？「」…・ー／×＋★→　')
for out,n in (('Pop','mochiy-pop-one/files/mochiy-pop-one-japanese-400-normal.woff2'),('PopL','mochiy-pop-one/files/mochiy-pop-one-latin-400-normal.woff2'),('BodyL','zen-maru-gothic/files/zen-maru-gothic-latin-700-normal.woff2'),('Body','zen-maru-gothic/files/zen-maru-gothic-japanese-700-normal.woff2')):
    q=TTFont(P+n);cm=q.getBestCmap();o=subset.Options();o.layout_features=['palt','kern'];o.flavor='woff2';s=subset.Subsetter(o);s.populate(text=''.join(txt));s.subset(q);q.flavor='woff2';q.save(f'{D}/{out}.woff2');print(out,os.path.getsize(f'{D}/{out}.woff2'),'ない:',''.join(sorted(c for c in txt if ord(c)>127 and ord(c) not in cm)) if out[-1]!='L' else '')
