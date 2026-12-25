#!/bin/bash
# お試しページ（本人だけが 見られる claude.ai の ページ）用を 作る： bash mura2/src/mktest.sh 出力先.html
# きろくの 名前（mura2-save）は 変えない。同じ ページに 出し直しても きろくは のこる
set -e
D="$(cd "$(dirname "$0")" && pwd)"; bash "$D/build.sh" claude "$1"
python3 - "$1" <<'P'
import sys
p=sys.argv[1];s=open(p).read()
def r(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
r('<title>ぼうけん！村づくり2！</title>','<title>【お試し】ぼうけん！村づくり2！</title>')
r("$('vno').textContent='バージョン '+VER","$('vno').textContent='お試し バージョン '+VER")
r('</style>\n</head>','#bUpd{display:none!important}\n</style>\n</head>')
open(p,'w').write(s)
P
