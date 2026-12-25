#!/bin/bash
# お試しページ（本人だけが 見られる claude.ai の ページ）用を 作る： bash mura2/src/mktest.sh 出力先.html
# きろくの 名前（mura2-save）は 変えない。同じ ページに 出し直しても きろくは のこる
set -e
D="$(cd "$(dirname "$0")" && pwd)"; bash "$D/build.sh" claude "$1"
MD="$D" python3 - "$1" <<'P'
import sys
p=sys.argv[1];s=open(p).read()
def r(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
r('<title>ぼうけん！村づくり2！</title>','<title>【お試し】ぼうけん！村づくり2！</title>')
r("$('vno').textContent='バージョン '+VER","$('vno').textContent='お試し バージョン '+VER")
r('</style>\n</head>','#bUpd{display:none!important}\n</style>\n</head>')
# お試しだけ：フルコンプの きろく（さいごの ボスの 直前）を、空いている きろくに 1回だけ 入れる。本番用（build.sh）には 入らない
import json,os
d=json.dumps(open(os.path.join(os.environ['MD'],'..','test','full_save.json')).read(),ensure_ascii=False).replace('</','<\\/')
seed='''<script>/* お試し用 フルコンプ */(()=>{try{const L=localStorage,M='mura2b-full-1',K='mura2b-save',N=n=>n===1?K:K+'-s'+n;if(L.getItem(M))return;const n=[2,3,1].find(n=>!L.getItem(N(n)));if(!n){window.__fullNo=1;return}L.setItem(N(n),'''+d+''');L.setItem(M,String(n));if(n===1&&!L.getItem('mura2_slot'))L.setItem('mura2_slot','1')}catch(e){}})();</script>\n'''
i=s.index('<script');s=s[:i]+seed+s[i:]
r("</body>","<script>if(window.__fullNo){const e=document.createElement('p');e.className='sm';e.style.cssText='margin:4px 0;font-size:13px;text-align:center';e.textContent='フルコンプの データは、きろくに 空きが ないので 入れていません';const s=document.getElementById('slots');s&&s.after(e)}</script>\n</body>")
open(p,'w').write(s)
P
