#!/usr/bin/env python3
# 2の 曲を 作る。 python3 tunes.py で p_synth.js の TUNES を 書きかえる
# ふしは「コードの 根音から 数えた 音階の 番号」で 書く（1=根音、3・5=コードの 音、8=1オクターブ 上、0や -2=下）
import re,os
N={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11};SH=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B']
def pc(s): return (N[s[0]]+(1 if s[1:2]=='#' else -1 if s[1:2]=='b' else 0))%12
SC={'maj':[0,2,4,5,7,9,11],'min':[0,2,3,5,7,8,10],'dor':[0,2,3,5,7,9,10],'mix':[0,2,4,5,7,9,10]}
def tune(n,bpm,key,mode,ch,bars,mid=76,**o):
    root=pc(key);scale=[(root+i)%12 for i in SC[mode]];chs=ch.split();out=[];last=mid
    assert len(bars)%len(chs)==0,(n,len(bars),len(chs))
    for i,b in enumerate(bars):
        c=chs[i%len(chs)];m=c.endswith('m');r=pc(c[:-1] if m else c);s=sorted(set(scale))
        third=(r+(3 if m else 4))%12;fifth=(r+7)%12
        # コードの 音に 音階を あわせる（短調の Vの 導音など）
        for t in (r,third,fifth):
            if t not in s:
                near=[x for x in s if min((x-t)%12,(t-x)%12)==1 and x not in (r,third,fifth)]
                if near:s.remove(near[0])
                s.append(t)
        s=sorted(s);k=s.index(r);L=len(s)
        # 根音から 3つめ・5つめが コードの 音に なるように する
        def deg(d):
            d=d-1;o,q=divmod(d,L);p=s[(k+q)%L];up=(p-r)%12;return r+up+12*o
        toks=b.split();assert len(toks)==8,(n,i,b);f=next((int(x.split('/')[0]) for x in toks if x not in '-.'),1)
        ds=[deg(int(y)) for x in toks if x not in '-.' for y in x.split('/')];av=sum(ds)/len(ds)
        ok=[12*z for z in range(3,9) if 12*z+max(ds)<=88 and 12*z+min(ds)>=57]
        base=min(ok,key=lambda z:abs(z+deg(f)-last)*.5+abs(z+av-mid))
        line=[]
        for x in toks:
            if x in '-.':line.append(x);continue
            ns=[base+deg(int(y)) for y in x.split('/')]
            last=ns[-1];assert 55<=min(ns) and max(ns)<=93,(n,i,b,ns)
            line.append('/'.join(SH[z%12]+str(z//12-1) for z in ns))
        out.append(' '.join(line))
    d=dict(lead='flute',hi=-12,hins='pluck',bass='R . R . O . R .',dr='k . h . k+s . h .',drone=0);d.update(o)
    j=" {n:'%s',bpm:%d,lead:'%s',hi:%d,hins:'%s',bass:'%s',dr:'%s',drone:%d,"%(n,bpm,d['lead'],d['hi'],d['hins'],d['bass'],d['dr'],d['drone'])
    for k in('dr2',):
        if k in d:j+="dr2:'%s',"%d[k]
    for k in('arp','fire'):
        if d.get(k):j+=k+':1,'
    return j+"\n  ch:'%s',\n  mel:[%s]},"%(ch,','.join("'%s'"%x for x in out))
T=[]
A=lambda *a,**k:T.append(tune(*a,**k))
R=lambda s:[x.strip() for x in s.split('|')]
four='k . h . k+s . h h';fill='k k s h k+s s s+h s'
A('タイトル「みらいの まち」',132,'A','min','F G Am Am F G C E F G Am C F G Am Am',R('5 - 5 3 5 - 8 -|5 - 3 - 2 - 1 -|5 - 5 3 5 - 8 7|8 - - - 5 - 3 -|5 - 5 3 5 - 8 -|5 - 8 - 7 - 5 -|3 - 5 - 8 - 7 5|3 - - - 5 - . .|3 5 8 - 8 7 5 -|3 5 7 - 8 - 5 -|1 3 5 - 8 - 7 5|3 - 5 - 3 2 1 -|5 - 5 3 5 - 8 -|5 - 8 - 9 - 10 -|8 - - 7 5 - 3 -|1 - - - - - . .'),dr=four,bass='R R O R R R O R',arp=1)
A('こわれた町「そらは まだ 青い」',96,'C','maj','C G Am Em F C Dm G',R('3 - 5 - 8 - 5 -|3 - - 2 1 - - -|5 - 3 - 1 - 3 -|5 - - - 3 - - -|3 - 5 - 8 - 7 5|5 - - 3 2 - 1 -|3 - 5 - 7 - 5 3|5 - - - 3 - 2 -'),bass='R . . O . . F .',dr='k . h . c . h .',arp=1)
A('大通り「がれきの リズム」',152,'D','dor','Dm Dm G G F F C C Dm Dm G F C C Dm Dm',R('1 . 1 3 . 3 4 5|. 5 4 3 1 - . .|1 . 1 3 . 3 4 5|. 6 5 3 1 - . .|5 . 5 6 . 5 3 1|. 3 5 - 3 - . .|5 . 5 6 . 5 3 1|. 2 3 - 2 - . .|8 - 7 5 7 - 5 3|5 4 3 1 3 - . .|8 - 7 5 7 - 5 3|3 - 5 - 8 - 5 -|1 2 3 5 - 3 5 -|8 - 5 - 3 - 2 -|1 . 1 3 . 3 4 5|8 - - - 1 - . .'),lead='reed',bass='R . R R . O . R',dr='k h s h k k s h',hins='pluck')
A('夜「ヒーターのそば」',60,'F','maj','F Am Bb C Dm Am Bb C F Am Dm Bb Gm C F F',R('5 - - 3 5 - 8 -|5 - - - 3 - - -|5 - - 3 1 - 3 -|5 - - - 3 - 2 -|3 - - 1 3 - 5 -|8 - - 7 5 - - -|3 - 5 - 8 - 7 -|5 - - - - - . .|5 - - 3 5 - 8 -|5 - 3 - 1 - - -|5 - - 3 5 - 7 -|8 - - 5 3 - - -|1 - 3 - 5 - 4 3|5 - - - 2 - - -|3 - 2 - 1 - - -|1 - - - - - . .'),bass='R . . . . . . .',dr='. . . . . . c .',hins='pluck',drone=1,arp=1,fire=1)
A('たたかい「スクラップ バトル」',156,'A','min','Am Am F G Am Am F E Dm Am F E',R('1 1 . 1 . 3 . 1|5 - 4 3 1 - . .|1 1 . 1 . 3 . 1|3 - 5 - 3 - 2 -|1 1 . 1 . 3 . 5|8 - 7 5 3 - . .|3 - 1 - 3 - 5 -|5 - 3 - 1 - . .|5 - 3 1 5 - 8 -|5 - 3 1 5 - 8 -|3 5 8 - 7 - 5 -|3 - 5 - 8 - 7 5'),lead='reed',hins='string',bass='R R O R R R O R',dr='k . h . s . h . k k h . s . h h',dr2='k h s h k h s s k h s h s s s s')
A('港の ボス「はがねの ツメ」',148,'E','min','Em Em C D Em Em C B Am Em C B',R('1 - . 1 5 - . 5|4 3 1 - 3 - . .|3 - . 3 5 - . 5|5 3 1 - 5 - . .|1 - . 1 5 - . 8|7 5 4 - 3 - 1 -|5 3 1 3 5 - 8 -|5 - - - 3 - . .|8 - 7 - 5 - 3 -|5 - 4 - 3 - 1 -|3 - 5 - 8 - 5 -|3 - 1 - 5 - . .'),lead='reed',bass='R . . R . . O .',dr='k . . k s . . h',dr2='k k s h k k s s')
A('地下鉄の ボス「まよなかの しゃりん」',166,'C','min','Cm Cm Ab Bb Cm Cm Ab G Fm Cm Ab G',R('1 3 1 3 5 3 1 3|1 3 1 3 6 - 5 -|3 5 3 5 8 5 3 5|3 5 3 5 8 - 5 -|1 3 1 3 5 3 1 3|5 - 8 - 7 - 5 -|3 - 5 - 3 - 1 -|3 - - - 5 - . .|5 - - 3 1 - 3 -|5 - - 3 1 - 3 -|5 3 1 3 5 3 8 -|5 3 1 3 5 - . .'),lead='string',hins='reed',bass='R R R R O O R R',dr='k h h h s h h h',dr2='k h k h s s s s',drone=1)
A('こおりの ボス「しろい きば」',126,'B','min','Bm Bm G A Bm Bm Em F# G A Em F#',R('5 - - - 3 - 1 -|5 - - 6 5 - - -|5 - - - 3 - 1 -|3 - - 4 5 - - -|8 - - 7 5 - 3 -|5 - 4 - 3 - 1 -|3 - 5 - 8 - 5 -|5 - - - 3 - . .|3 - - 5 8 - 7 -|3 - - 5 8 - 7 -|5 - 4 - 3 - 1 -|3 - - - 5 - . .'),lead='reed',hins='string',bass='R . R . O . R R',dr='k . . h s . . h',dr2='k . k . s . s s',drone=1,arp=1)
A('さいごの ボス「マザー」',176,'D','min','Dm Dm Bb C Dm Dm Bb A Gm Dm Bb A Dm Dm Bb C Gm A Dm Dm',R('1 - 5 - 4 - 5 -|1 - 5 - 6 - 5 4|3 - 8 - 7 - 8 -|3 - 8 - 7 - 5 -|1 - 5 - 4 - 5 8|7 - 5 - 3 - 1 -|1 3 5 - 8 - 5 -|3 - - - 5 - . .|8 - 7 5 8 - 7 5|8 - 7 5 3 - 5 -|8 - 7 5 8 - 10 -|8 - 5 - 3 - 5 -|1 - 5 - 4 - 5 -|1 - 5 - 8 - 7 5|3 - 8 - 7 - 8 -|5 - 8 - 9 - 10 -|8 - 7 - 5 - 3 -|5 - 3 - 8 - 5 -|8 - - 7 5 - 3 -|1 - - - - - . .'),lead='reed',hins='string',bass='R O R O R O R O',dr='k h s h k k s h',dr2='k s k s k s s s')
A('エンディング「みんなの 町」',88,'G','maj','G D Em C G D C D G D Em C Am D G G',R('3 - 3 2 3 - 5 -|3 - - 2 1 - - -|3 - 3 2 3 - 5 -|5 - - - 3 - - -|5 - 5 3 5 - 8 -|5 - - 3 5 - - -|3 - 5 - 8 - 7 -|8 - - - 5 - . .|8 - 8 7 5 - 3 -|5 - - 4 3 - 1 -|5 - 5 4 3 - 1 -|3 - 5 - 8 - - -|5 - 3 - 5 - 7 -|8 - - 7 5 - 3 -|3 - 2 - 1 - - -|1 - - - - - . .'),hins='string',bass='R . . F O . F .',dr='k . . . s . . . k . k . s . h .',arp=1)
A('ドーム「みどりの 温室」',116,'F','mix','F Eb F Eb Bb F Eb C',R('1 3 5 . 6 5 . 3|5 - . 3 5 - . .|1 3 5 . 6 5 . 3|8 - . 5 3 - . .|3 - 5 3 1 - 3 -|5 - 6 5 3 - 1 -|3 - 5 - 8 - 5 -|5 - 3 - 1 - . .'),bass='R . O . . R O .',dr='k . c h . c s h')
A('ゴミすて場「オイルの ゆらゆら」',80,'D','min','Dm A Dm Gm Bb F Gm A',R('1 - . 3 2 - . 1|3 - . 5 1 - . .|1 - . 3 5 - . 3|3 - . 1 5 - . .|5 - . 3 1 - 3 -|3 - . 2 1 - . .|3 - 1 - 3 - 5 -|3 - - - 1 - . .'),lead='reed',bass='R . . O . . F .',dr='k . . h c . h .',drone=1)
A('港「しずんだ 港」',104,'D','maj','D Bm G A D Bm Em A',R('5 - - 3 5 - 8 -|7 - 5 - 3 - - -|5 - - 3 5 - 8 -|5 - 3 - 2 - 1 -|3 - 5 - 8 - 10 -|8 - 7 - 5 - 3 -|5 - 3 - 1 - 3 -|5 - - - 3 - . .'),bass='R . F . O . F .',dr='k . h . c . h h',arp=1)
A('地下鉄「くらやみの ホーム」',72,'G','min','Gm Gm Eb D Gm Cm Eb D',R('5 - - - 1 - - -|3 - 2 - 1 - . .|3 - - - 5 - - -|3 - - 2 1 - . .|5 - - - 8 - 7 -|5 - - 3 1 - - -|3 - 5 - 3 - 1 -|5 - - - - - . .'),hins='reed',bass='R . . . . . R .',dr='k . . . . c . .',drone=1)
A('こおりの タワー「つめたい 光」',100,'E','maj','C#m A E B C#m A F#m B',R('8 - 5 - 3 - 5 -|8 - - 7 5 - - -|8 - 5 - 3 - 5 -|3 - - 2 1 - - -|3 - 5 - 8 - 10 -|8 - - 7 5 - 3 -|5 - 3 - 5 - 7 -|5 - - - 3 - . .'),hins='string',bass='R . . . F . O .',dr='k . h . . . h .',arp=1)
A('中央タワー「あかい けいほう」',138,'E','min','Em F Em F Am Em F B',R('5 5 . 5 3 - 1 -|5 5 . 5 3 - 1 -|5 5 . 5 8 - 7 -|5 - - - 3 - . .|8 - 7 - 5 - 3 -|5 - 3 - 1 - 3 -|3 - 5 - 8 - 5 -|5 - - - 3 - . .'),lead='reed',hins='string',bass='R R R O R R R O',dr='k h k h s h k h')
A('たくみの 家「おうちで ひとやすみ」',84,'C','maj','F G Em Am F G C C',R('5 - 3 - 5 - 8 -|5 - - 3 2 - - -|5 - 3 - 5 - 7 -|5 - - 3 1 - - -|3 - 5 - 8 - 7 5|5 - 8 - 5 - 3 -|3 - 2 - 3 - 5 -|1 - - - - - . .'),bass='R . . . O . F .',dr='c . . h c . h .',arp=1)
A('シェルター「目ざめの へや」',76,'E','min','Em C G D Em C Am Bm',R('1 - - 5 4 - 3 -|5 - - - 3 - - -|3 - - 5 3 - 2 -|1 - - - - - . .|5 - - 8 7 - 5 -|5 - - 3 1 - - -|3 - 5 - 4 - 3 -|5 - - - - - . .'),bass='R . . . . . O .',dr='k . . . c . . .',drone=1,arp=1)
A('大通りの ボス「ブルドガン」',164,'G','min','Gm Gm F F Eb Eb D D Gm F Eb D',R('1 . 1 . 3 4 5 -|. 5 4 3 1 - . .|1 . 1 . 3 4 5 -|. 5 4 3 1 - . .|3 . 3 . 5 6 8 -|. 8 7 5 3 - . .|5 - 3 - 1 - 3 -|5 - - - 1 - . .|8 - 5 3 5 - 8 -|8 - 5 3 5 - 8 -|10 - 8 5 8 - 5 -|5 - 3 - 1 - . .'),lead='reed',hins='string',bass='R . R . R . O R',dr='k . k h s . k h',dr2='k k s k k k s s')
A('ドームの ボス「ガブリーナ」',142,'F#','min','F#m F#m D E F#m F#m D C# Bm F#m D C#',R('1 2 3 - 1 2 3 -|5 - 4 - 3 - . .|1 2 3 - 1 2 3 -|5 - 3 - 2 - . .|5 6 5 - 3 4 3 -|1 2 3 - 5 - . .|8 - 7 - 5 - 3 -|3 - - - 1 - . .|3 4 5 - 3 4 5 -|3 4 5 - 8 - 5 -|3 - 5 - 8 - 7 -|5 - - - 3 - . .'),lead='reed',bass='R . O R . O R .',dr='k . h k . h s h',dr2='k k s k k s s s',drone=1)
A('ゴミすて場の ボス「ゴミバクーン」',128,'C','min','Cm Cm Bb Bb Cm Cm Ab G Fm Cm Ab G',R('1 - 1 - 5 - 3 -|1 . . 1 3 - . .|1 - 1 - 5 - 3 -|1 . . 1 3 - . .|1 - 3 - 5 - 6 -|5 . . 3 1 - . .|3 - 1 - 3 - 5 -|3 . . 3 1 - . .|5 - 5 - 8 - 7 -|5 . . 5 3 - . .|3 - 5 - 8 - 5 -|3 . . 5 1 - . .'),lead='pluck',hins='reed',bass='R . . R O . R .',dr='k . c h s . c c',dr2='k k c k s s c s')
assert len(T)==21
p=os.path.join(os.path.dirname(os.path.abspath(__file__)),'p_synth.js');s=open(p).read()
i=s.index('const TUNES=[');j=s.index('\n];',i);open(p,'w').write(s[:i]+'const TUNES=[\n'+'\n'.join(T)+s[j:]);print('ok',len(T))
