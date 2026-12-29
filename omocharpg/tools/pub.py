# 出す ファイルを ひとつの 所に まとめる。 python tools/pub.py 出す先 フォントの所
import sys,os,shutil,re
from fontTools.ttLib import TTFont
o,pk=sys.argv[1:3];R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');h=open(R+'/index.html').read();v=re.search(r"VER='([\d.]+)'",open(R+'/main.js').read()).group(1)
L=re.findall(r'<script src="([^"]+)"',h);os.makedirs(o+'/lib',exist_ok=True);os.makedirs(o+'/ji',exist_ok=True)
for f in L:shutil.copy(R+'/'+f,o+'/'+f)
for n in('pop','body'):t=TTFont(f'{pk}/{n}.ttf');t.flavor='woff2';t.save(f'{o}/ji/{n}.woff2')
shutil.copy(R+'/lib/FONTS_OFL.txt',o+'/ji/FONTS_OFL.txt');h=re.sub(r'(<script src="[^"]+)"',r'\1?v='+v+'"',h).replace('.woff2)','.woff2?v='+v+')');open(o+'/index.html','w').write(h);open(o+'/ban.txt','w').write(v+'\n')
for d,_,fs in os.walk(o):
    for f in fs:p=os.path.join(d,f);print(os.path.relpath(p,o),os.path.getsize(p))
