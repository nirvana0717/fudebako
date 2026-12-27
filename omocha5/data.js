// おもちゃの兵隊：数字の もと（おもちゃ・あくむ・ステージ）。ここは 画面なし（node）でも 動く
'use strict';
const RAR=[{n:'どうぐ',s:'',c:'#7fb6d9'},{n:'レア',s:'R',c:'#3f8cff'},{n:'スーパーレア',s:'SR',c:'#ffb52e'},{n:'ウルトラレア',s:'UR',c:'#ff5fa8'},{n:'でんせつ',s:'LR',c:'#ff7a2a'}];
// タイプ：0 かちかち → 1 ふわふわ → 2 ぴかぴか → 0 かちかち（じゃんけんの ように 回る）。TY_AT の ステージから 働く
const TYPE=[{n:'かちかち',c:'#c8793a',d:'#7a3f12'},{n:'ふわふわ',c:'#ff8fc0',d:'#b23a72'},{n:'ぴかぴか',c:'#ffd02e',d:'#a86a06'}];
const TGOOD=1.5,TBAD=.75,TGUARD=.75,TWEAK=1.25,TY_AT=99; // こうげきが 効く・効きにくい、受ける ダメージが へる・ふえる
const beats=(a,b)=>(a+1)%3===b; // a は b に 強い
const tyMul=(a,b)=>beats(a,b)?TGOOD:beats(b,a)?TBAD:1;
// やくわり
const ROLE={u:{n:'たて',t:'前に 立って、てきを ひきつける。HPと 防御力が 高い'},b:{n:'バランス',t:'前でも 戦える。HPも こうげきも ほどほど'},s:{n:'遠く',t:'遠くから どんどん うつ。打たれると すぐ たおれる'},c:{n:'特大',t:'とても 遠くから 特大の 一発。おそくて、打たれ弱い'},h:{n:'なおす',t:'みんなの HPを なおす。打たれ弱い'}};
const RO=['u','b','s','c','h'];
// ひっさつの 種類
const SK={atk:{n:'全体 こうげき',c:'#ff6a3a'},one:{n:'大きな 一発',c:'#ff9a2a'},gd:{n:'みんなの 守り',c:'#3f8cff'},hl:{n:'全体 回ふく',c:'#2fae55'},rv:{n:'ふっかつ',c:'#b45ae0'}};
// r=はじめの レア度（1レア 2スーパー 3ウルトラ）。だれでも 3まで 育つ。main=お話の なかま
// ty タイプ / ro やくわり / hp 体力 / df 防御力（受ける ダメージから 引く） / dmg こうげき / cd 間かく / rg 前へ とどく マス / ln 横へ とどく 列（0＝自分の列だけ） / ar まわりに 当たる / hl なおす 力 / hc なおす 間かく / far どこの 子でも なおす / sup ひっさつが たまる 秒 / sk ひっさつの 種類 / tr レア度が 上がると おぼえる とくぎ
const TOYS=[
 {k:'tsumiki',n:'ツミキ',f:'つみきの へいたい',main:1,r:1,cost:50,ty:0,ro:'s',hp:140,df:3,dmg:15,cd:.55,rg:4.2,ln:1,sup:36,sk:'atk',d:'つみきを どんどん なげる。まわりの てきにも 当たる。だれよりも のびる。',sn:'つみき なだれ',sd:'つみきが ふりそそぎ、てき ぜんぶに 当たる。',tr:{}},
 {k:'ahiru',n:'ガア船長',f:'おふろの アヒル',main:1,r:1,cost:60,ty:1,ro:'s',hp:150,df:4,dmg:5,cd:.3,rg:2.9,ln:1,sup:38,sk:'atk',d:'水でっぽうで 前の てきを まとめて ぬらし、おそくする。',sn:'おふろの 大つなみ',sd:'大なみが てき ぜんぶを 後ろへ おしもどす。',tr:{}},
 {k:'taiko',n:'ドン',f:'太この クマ',main:1,r:1,cost:70,ty:1,ro:'u',hp:450,df:20,dmg:17,cd:1.05,rg:1.5,ln:1,ar:1,sup:40,sk:'gd',d:'大きな 体で うけとめて、太この 音で まわりを こうげき。',sn:'まもりの たいこ',sd:'8びょうの 間、みんなの 受ける ダメージが 半分より 少なくなる。',tr:{}},
 {k:'orugoru',n:'メロディ',f:'オルゴールの ひめ',main:1,r:1,cost:70,ty:0,ro:'h',hp:145,df:3,dmg:4,cd:.5,rg:2.2,ln:1,ar:1,hl:16,hc:1.5,sup:44,sk:'hl',d:'歌で 近くの 子 みんなの HPを 少しずつ なおす。近くの てきは おそくなる。',sn:'いやしの オルゴール',sd:'みんなの HPを まとめて 半分 なおす。',tr:{}},
 {k:'kaiju',n:'ガオーン',f:'おもちゃの かいじゅう',main:1,r:1,cost:80,ty:2,ro:'u',hp:400,df:16,dmg:3.6,cd:.2,rg:2.1,ln:1,sup:38,sk:'atk',d:'前に 立って ほのおを はき続ける。もえた てきは しばらく あつい。',sn:'大ばく えん',sd:'大きな ほのおが つぎつぎに 上がり、てき ぜんぶを もやす。',tr:{}},
 {k:'hajime',n:'ミミ',f:'はじめての ぬいぐるみ',main:1,sp:1,r:2,cost:90,ty:2,ro:'h',hp:200,df:6,dmg:15,cd:1.3,rg:2.6,ln:1,ar:1,hl:20,hc:1.8,sup:46,sk:'rv',d:'やさしい 光で 近くの 子 みんなを なおす。近くの てきは おそくなる。',sn:'だいじょうぶだよ',sd:'たおれた 子が 3人まで もどって くる。みんなの HPも 少し なおる。',tr:{}},
 // ---- おもちゃの 兵隊：r レア度、hd 1くみの 人数、bk たおれてから もどる びょう、sz 大きさ、c ぼうしの 色
 {k:'tate',n:'たて兵',f:'大きな たての 兵隊',r:1,ro:'u',hp:210,df:5,dmg:9,cd:1,rg:.95,sp:2.7,hd:4,bk:6,sz:1,c:'#2f7fe8',d:'大きな たてで てきを 止めて、後ろの 兵隊を 守る。',tc:['おしかえし','たてで てきを ぐっと おしもどす。']},
 {k:'ken',n:'けん兵',f:'まっすぐな 兵隊',r:1,ro:'b',hp:96,df:2,dmg:21,cd:.75,rg:1.05,sp:2.9,hd:4,bk:5,sz:1,c:'#e8382f',d:'前へ 出て 切りつける。たよりに なる ふつうの 兵隊。',tc:['2れん切り','となりの てきも いっしょに 切る。']},
 {k:'teppo',n:'てっぽう兵',f:'コルクの てっぽうの 兵隊',r:1,ro:'s',hp:36,df:0,dmg:17,cd:1,rg:5.4,sp:2.4,hd:4,bk:6,sz:1,c:'#22a552',d:'後ろから どんどん うつ。打たれ弱いので、前に たてが いると 安心。',tc:['2れん発','もう 1ぴきにも うつ。']},
 {k:'taiho',n:'たいほう兵',f:'車りんつき たいほうの 兵隊',r:1,ro:'c',hp:44,df:0,dmg:72,cd:3.6,rg:7.5,sp:2,ar:1.15,hd:3,bk:8,sz:1,c:'#ff8a1f',d:'遠くの むれへ ドカン。まとめて たおすけど、うつのは おそい。',tc:['大きな 玉','ばくはつが 広く なる。']},
 {k:'rappa',n:'ラッパ兵',f:'元気の ラッパの 兵隊',r:1,ro:'h',hp:56,df:1,dmg:0,cd:1.1,rg:2.6,sp:2.4,hl:11,hd:2,bk:7,sz:1,c:'#ff6fae',d:'ラッパの 音で、まわりの 兵隊の HPを なおす。',tc:['元気の 歌','音が もっと 遠くまで とどく。']},
 {k:'kiba',n:'きば兵',f:'木馬に のった 兵隊',r:2,ro:'b',hp:190,df:3,dmg:40,cd:1.05,rg:1.35,sp:4.7,hd:3,bk:8,sz:1.05,c:'#8a4fe0',d:'木馬で とつげき！ さいしょの 一げきが とても 強い。',tc:['大とつげき','とつげきが 広く 当たり、大きく おしもどす。']},
 {k:'dora',n:'たいこ兵',f:'おうえんの 兵隊',r:2,ro:'h',hp:90,df:1,dmg:0,cd:1,rg:3.1,sp:2.5,bf:1.4,hd:2,bk:8,sz:1,c:'#ffc21f',d:'たいこの リズムで、まわりの 兵隊の こうげきを 早くする。強い 兵隊の そばに。',tc:['はげしい リズム','もっと 早くなる。']},
 {k:'yuki',n:'ゆきだま兵',f:'冬の 国の 兵隊',r:2,ro:'s',hp:58,df:0,dmg:30,cd:1.5,rg:6,sp:2.4,ar:1,sl:.45,hd:3,bk:7,sz:1,c:'#35c4e8',d:'ゆきだまを なげて、まとめて おそくする。早い てきに 強い。',tc:['大ゆきだま','もっと おそく、もっと 広く。']},
 {k:'buriki',n:'ブリキロボ兵',f:'大きな ブリキの 兵隊',r:3,ro:'u',hp:1150,df:14,dmg:95,cd:1.6,rg:1.6,sp:2.1,ar:1.7,hd:1,bk:14,sz:1.75,c:'#93a4b8',d:'1くみに 1人の 大きな 兵隊。じめんを たたいて まわりを まとめて こうげき。',tc:['大じしん','たたかれた てきが しびれる。']},
 {k:'roke',n:'ロケット兵',f:'大花火の 兵隊',r:3,ro:'c',hp:120,df:1,dmg:560,cd:5.6,rg:11,sp:2,ar:2.3,hd:1,bk:12,sz:1.3,c:'#ff3f7f',d:'とても 遠くから、大きな ロケットを ドーン！ むれが まとめて きえる。',tc:['2だん ロケット','もう 1発 つづけて うつ。']},
 {k:'kuru',n:'くるみわり兵',f:'金の くるみわり人形',r:3,ro:'b',hp:560,df:9,dmg:150,cd:1.15,rg:1.4,sp:2.9,hd:1,bk:11,sz:1.4,c:'#ffd23a',d:'かたい 歯で ガブリ。大きな てきには 2ばいの ダメージ。',tc:['ガブガブ','かまれた てきが 少しの 間 止まる。']}
];
// やくわりごとの 数字（たて＝かたい、遠く・特大＝打たれ弱い）
const NR={tsumiki:{ro:'b',hp:300,df:9,dmg:15,cd:.55,rg:3.2},kaiju:{ro:'b',hp:350,df:11,dmg:4.4,cd:.2,rg:2.1},koma:{ro:'b',hp:330,df:11,dmg:27,cd:1.2,rg:2.8},
 taiko:{ro:'u',hp:640,df:20,dmg:17},bikkuri:{ro:'u',hp:600,df:19,dmg:24},robo:{ro:'u',hp:650,df:24,dmg:6},king:{ro:'u',hp:640,df:22,dmg:28},
 ahiru:{ro:'s',hp:100,df:1,dmg:4.6,cd:.3,rg:5.2},kendama:{ro:'s',hp:90,df:1,dmg:27,cd:1.1,rg:7},hikouki:{ro:'s',hp:80,df:1,dmg:11,cd:.95,rg:7.4},
 roketto:{ro:'c',hp:75,df:1,dmg:150,cd:4.4,rg:10},kikansha:{ro:'c',hp:85,df:1,dmg:175,cd:4.8,rg:12},dragon:{ro:'c',hp:90,df:1,dmg:170,cd:5,rg:11},
 orugoru:{ro:'h',hp:130,df:2,rg:2.2,hl:15},hajime:{ro:'h',hp:140,df:2,hl:17},shabon:{ro:'h',hp:110,df:1,hl:30},usagi:{ro:'h',hp:105,df:1,rg:5,hl:25},planet:{ro:'h',hp:120,df:2,hl:11,dmg:16}};
const NDS={tsumiki:'つみきを どんどん なげる。前でも 後ろでも 戦える。だれよりも のびる。',ahiru:'遠くまで とどく 水でっぽう。まとめて ぬらして おそくする。',taiko:'大きな 体で うけとめて、太この 音で まわりを こうげき。',kaiju:'前へ 出て ほのおを はき続ける。もえた てきは しばらく あつい。',roketto:'とても 遠くから、大きな ロケットで むれを まとめて ドカン。うつのは おそい。',kikansha:'おくまで まっすぐ 走りぬけて、ぜんぶ はねとばす。出るまでが おそい。',dragon:'ほのおが まっすぐ 走り、むれを まるごと やきつくす。はくのは おそい。',koma:'なぐって きた てきに、やりかえす。前へ こまも 回す。',king:'王さまの ジャンプで じしん。まわりの てきが しびれる。'};
const NT={planet:['ふたご星','流れ星が 2つ ふえる。'],dragon:['ふたすじの ほのお','ほのおが 2本に なる。'],king:['大じしん','じしんが もっと 広がる。']};
for(const t of TOYS){if(t.main){Object.assign(t,NR[t.k]);if(NDS[t.k])t.d=NDS[t.k];t.tc=null}t.ty=t.ty||0;t.tr={}}
// お話の なかまの 変身：レア度が 上がると すがたと 戦い方が 変わる。書いて ない 数字は もとの まま（HP・こうげき・防御力は rkMul でも のびる）
const FORMS={
 tsumiki:{1:{n:'つみきの へいたい'},
  2:{n:'つみきロボ',hp:320,df:10,rg:3.6,d:'つみきを 2つずつ なげ、ロケットパンチで おしもどす。',sn:'ロケットパンチ らんしゃ',sd:'戦場 ぜんぶへ、大きな パンチを つぎつぎに 飛ばす。'},
  3:{n:'つみきの おしろ',hp:400,df:14,rg:4.4,cd:.6,d:'前にも 立てる じょうぶな おしろ。たいほうで まわりごと ドカン。小さな へいたいも 出げき。',sn:'おしろ いっせい しゃげき',sd:'たいほうの 玉が ふりそそぎ、小さな へいたいが いっせいに 進む。'},
  4:{n:'ツミキング',hp:460,df:17,rg:5,cd:.55,d:'ロボと おしろが 1つに！ みんなの 中で いちばん 強い。',sn:'みんなの つみき',sd:'部屋じゅうの つみきが 集まって、大きな おしろが 落ちて くる。'}},
 ahiru:{1:{n:'おふろの 船長'},2:{n:'かいぞく船',hp:115,df:2,rg:5.6,d:'水の たいほうが 遠くまで。ときどき 水の 玉で ドカン。',sn:'かいぞくの 大つなみ'},3:{n:'クジラ船長',hp:130,df:3,rg:6,d:'クジラの しおふきで、まとめて ずぶぬれに して おしもどす。',sn:'クジラの 大ジャンプ',sd:'大なみが 2回 来て、てき ぜんぶを おしもどす。'}},
 taiko:{1:{n:'太この クマ'},2:{n:'まつり だいこ',rg:1.8,d:'大きな 太こが 広く ひびく。ときどき しびれさせる。',sn:'まつりばやしの 守り',sd:'9びょうの 間、みんなの 受ける ダメージが へって、てきが しびれる。'},3:{n:'かみなり ドン',rg:2,d:'かみなりが 次々と つたわる。近くの なかまも 早くなる。',sn:'かみなり雲の 守り',sd:'10びょうの 間 みんなを 守り、てき ぜんぶに かみなりを 落とす。'}},
 orugoru:{1:{n:'オルゴールの ひめ'},2:{n:'白鳥の ひめ',rg:2.5,hl:16,d:'もっと 広く おそくして、白い 羽も 飛ばす。なおす 力も 上がる。',sn:'白鳥の 子もり歌',sd:'みんなの HPを まとめて 6わり なおし、てきを おそくする。'},3:{n:'月の 女王',rg:2.8,hl:16,far:1,d:'月の 光は どこの 子にも とどいて、みんなを なおす。5回に 1回 大ダメージ。',sn:'月の いやし',sd:'みんなの HPを 7わり なおし、てきの 時間を 3びょう 止める。'}},
 kaiju:{1:{n:'おもちゃの かいじゅう'},2:{n:'ヒーロー ガオーン',rg:2.3,d:'もえる ダメージが 2ばい。ほのおの パンチも 飛び出す。',sn:'ヒーロー ばくえん'},3:{n:'フェニックス ガオーン',rg:2.7,d:'ほのおの つばさで 広く やきつくす。ぬしに 強い。',sn:'ほのおの はばたき',sd:'大きな 火の 鳥が 部屋を 横切って、てき ぜんぶを やきつくす。'}},
 hajime:{2:{n:'はじめての ぬいぐるみ'},3:{n:'お星さま ウサギ',far:1,d:'星の 光が どこの 子にも とどく。なみごとに ねむりを 1つ 回ふく。',sn:'だいじょうぶの 星',sd:'たおれた 子が 3人まで もどって くる。みんなの HPも なおり、星が ふる。'}}
};
const maxRk=k=>k==='tsumiki'?4:3;
const formOf=(k,rk)=>FORMS[k]&&FORMS[k][rk]?Object.assign({},TOY[k],{fn:FORMS[k][rk].n},(({n,...o})=>o)(FORMS[k][rk])):TOY[k];
// ステージの 主役：[主役, 2人目]。えらんだ メインが 主役と 同じ時は 2人目が 出る。0・1は ツミキ 1人
const LEAD='T TA AT TA TA|TA AT DT DA TD|DT TA MD DM MT|TA MA TD DM MT|GT GD DG AM GT|TM AD DG MT TM|HA GA TH AT AG|MT DG GM TA MD|AT HA GH DM TH'.split('|').flatMap(w=>w.split(' ')).map(q=>[...q].map(c=>({T:'tsumiki',A:'ahiru',D:'taiko',M:'orugoru',G:'kaiju',H:'hajime'}[c])));
const AWAY={32:'ahiru'}; // お話で いない 子（はじめての 時だけ）
const AURA=1.5,AURAX=1.2,AURAU=.05; // メインの となりの サブは こうげきが 強くなる
const HIX=1.4,PAIRX=1.2; // 金の 星の マス、なかよしコンビの こうげき
const COPY=.3; // 同じ サブを もう 1人 おく たびに ふえる でんち
const INC=8; // 1びょうに たまる でんち
const GDT=8,GDM=.42; // みんなの 守り：びょう・受ける ダメージの ばいりつ
const HOME_T=22,LOCK_T=14,REV_N=3; // たおれた メインが もどる・サブの カードが 休む びょう、ふっかつする 人数
const TOY={};TOYS.forEach((t,i)=>{t.i=i;TOY[t.k]=t});
// ty タイプ / hp / sp はやさ / b もらえる でんち / w 出す時の 重さ / iv 出る 間かく / at こうげき / ac こうげきの 間かく / ult ぬしの 大わざ
const FOES={
 nezu:{n:'ぜんまいネズミ',ty:0,hp:9,sp:1.1,b:1,w:.42,r:.2,at:8,ac:.9,d:'ジジジと 走る、いたずらネズミ。すごい 数で くる。'},
 waru:{n:'わるい兵',ty:0,hp:22,sp:.85,b:3,w:1,r:.28,at:13,ac:1.2,d:'むらさきの 服の、いじわるな 兵隊。'},
 toge:{n:'トゲごま',ty:0,hp:16,sp:1.7,b:3,w:1,r:.25,at:11,ac:.8,fast:1,d:'くるくる 回って すごく 早い。後ろの 兵隊を ねらう。'},
 kata:{n:'つみきガード',ty:0,hp:44,sp:.65,b:5,w:2.1,r:.33,ar:4,at:19,ac:1.4,d:'かたい つみきで できて いる。弱い こうげきは へる。'},
 pachi:{n:'パチンコこぞう',ty:0,hp:34,sp:.75,b:4,w:2.2,r:.28,far:4.6,at:17,ac:2.2,d:'遠くから 玉を とばす。前の 兵隊を こえて くる。'},
 daru:{n:'でかダルマ',ty:0,hp:230,sp:.48,b:14,w:8.5,r:.55,dm:3,ar:2,at:44,ac:1.9,big:1,d:'たおしても おきあがり そうな、大きな わるもの。とても タフ。'},
 kin:{n:'金の ブタ',ty:0,hp:60,sp:1,b:12,w:0,r:.3,coin:25,at:6,ac:1.2,d:'たおすと コインを たくさん 落とす。'},
 boss1:{n:'ギザギザ大しょう',ty:0,hp:1500,sp:.36,b:60,w:0,r:.95,dm:10,boss:1,spawn:'nezu',at:46,ac:2.1,slam:58,ult:['all'],d:'お城の 主。力を ためて、まわり ぜんぶに こうげき。'},
 mon:{n:'お城の 門',ty:0,hp:1,sp:0,b:0,w:0,r:.7,fix:1,wd:6,at:0,ac:9,d:'ここを こわすと、お城の 庭に 入れる。'},
 shiro:{n:'わるい お城',ty:0,hp:1,sp:0,b:0,w:0,r:1.6,fix:1,wd:3.4,at:0,ac:9,d:'落とせば 勝ち！'}
};
for(const k in FOES)FOES[k].iv=FOES[k].w>8?2.4:.6;
const FK=Object.keys(FOES).filter(k=>!FOES[k].fix);
const ZAKO={nezu:1,waru:1,toge:1,kata:1}; // 弱くて 大ぜい 来る てき
const ULT={all:['大あばれ','']};
const mkRng=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
const WORLDS=[{n:'おもちゃの 草原',k:'w0'}];
// 攻めこむ 戦場：門を こわす → 箱を はこぶ → お城を 落とせば 勝ち。朝（TIME びょう）に なるか、おもちゃばこの HPが 0で 負け
const GATE=2.6,CASTLE=2.6,TIME=120,TBON=60,DY=32.4,MT=3.6; // 前半は 門、後半は お城が 画面の 一番 上。門を やぶると、おもちゃばこを DY だけ 先へ はこぶ（MT びょう）。その時 TBON びょう ふえる
// てきの なみ：「てき*数@おくれ」。強いのは 少しだけ
const MW=(...L)=>L.map(w=>w.split(' ').map(q=>{const[,k,n,d]=/^([a-z0-9]+?)\*(\d+)(?:@([\d.]+))?$/.exec(q);return{k,n:+n,iv:Math.min(FOES[k].iv,6/n),del:+(d||0)}}));
const NW=()=>MW('nezu*26 waru*12@2','waru*22 nezu*28@2','toge*12 waru*20@2 nezu*24@4','kata*12 nezu*32@1 pachi*3@4','waru*26 toge*12@3 nezu*28@4 kin*1@4','daru*1@2 kata*14 nezu*32@3','pachi*6@2 waru*28 toge*12@4','kata*20 nezu*40@2 daru*1@5','waru*34 toge*16@2 pachi*6@4 nezu*30@5','daru*3@1 kata*18@2 nezu*40@3','waru*36 toge*20@2 kata*16@4 pachi*8@5','daru*3 nezu*60@1 waru*30@4','daru*4 kata*26@1 toge*24@3 pachi*8@5','waru*50 nezu*60@2 daru*4@4');
const GUARD=()=>MW('kata*12 pachi*5@1 waru*14@2')[0]; // 門が こわれた 時に お城から 出て くる
const LOOK0=()=>MW('nezu*12 waru*6')[0]; // さいしょから 門の 前に いる 見はり
// h てきの HP、a こうげき、G なみごとに 何ばい 強く なるか、z 弱い てきに かける、mon・shiro 門と お城の HP（h に かける）
const NH=[[32,20],[140,70],[330,148],[640,250],[1200,410]];
const STAGES=NH.map(([h,a],i)=>({i,world:0,n:'つよさ '+(i+1),id:'1-'+(i+1),h,a,G:1.28,gap:13,z:{h:.19,a:.3,b:.2},W:NW(),guard:GUARD(),look:LOOK0(),boss:'boss1',mon:2200,shiro:5000,t:['nezu','waru','toge','kata','pachi','daru']}));
// 編成：隊長は LEADN人まで（0人でも よい）、兵隊は FORMN くみ。隊長の 席が あくと、1つに つき 1くみ 多く つれて いける
const LEADN=2,FORMN=10,KMAX=6; // KMAX＝1しゅるいの さい高の くみ数
const formCap=n=>FORMN+(LEADN-n);
// 隊長の 号令：戦場に いる 間、兵隊が 強くなる。atk こうげき、hp、far うつ兵隊、near 前の 兵隊、hl なおす力、bk もどる 早さ
const AURAS={tsumiki:{n:'みんな いくよ！',t:'兵隊 みんなの こうげき ＋20%',atk:1.2},taiko:{n:'どっしり！',t:'兵隊 みんなの HP ＋25%',hp:1.25},ahiru:{n:'ねらえー！',t:'うつ 兵隊の こうげき ＋35%',far:1.35},orugoru:{n:'いやしの 歌',t:'なおす力 ＋60%。みんなの HPが 少しずつ もどる',hl:1.6,rg:.012},kaiju:{n:'おせおせー！',t:'前で 戦う 兵隊の こうげき ＋35%',near:1.35},hajime:{n:'だいじょうぶ',t:'まとめて 出げきが 3わり 早くなる',bk:.7}};
const SYN=[1,1,1.08,1.18,1.3,1.45],synN=L=>new Set(L.map(k=>TOY[k].ro)).size; // やくわりが いくつ そろうと、兵隊の HPと こうげきが 何ばいか
const PAIRUP=1.5; // なかよしコンビの 2人だと、号令の ききめが 1.5ばい
// きょうか：ガチャで 同じ 子が 出ると 1つ 上がる。レアは 早く 止まり、ウルトラレアは おそいが 一番 のびる
const CMAX=[0,6,6,5],CTEC=[0,3,2,1],CB=[1,1,1.2,1.5],CS=[1,1.1,1.15,1.24],SELN=100; // さい高・技を おぼえる 数・はじめの 強さ・1つごとの のび・えらべる までの 回数
const cMul=(k,c)=>CB[TOY[k].r]*Math.pow(CS[TOY[k].r],c||0);
const CAPN=40; // ガチャの 子の さい高レベル
const LVCAP=[0,12,25,50],LVCAP4=[0,12,25,40,60]; // レア度ごとの さい高レベル
const RKC=[0,15,50,100]; // レア度を 上げるのに いる かけら
const RKM={t:[1,1,1.7,2.9,5],m:[1,1,1.7,2.7],s:[1,1,1.45,2.4],1:[1,1,1.5,2.3],2:[1,1,1.25,2.1],3:[1,1,1,1.75]};
const rkMul=(k,rk)=>(RKM[k==='tsumiki'?'t':TOY[k].main?(TOY[k].sp?'s':'m'):TOY[k].r])[rk];
const lvMul=lv=>1+.09*(lv-1);
const lvCost=lv=>40+lv*50;
// 育つと HP・こうげき・防御力・なおす力が いっしょに のびる。戦い（sim.js）と ステータス画面（eco.stats）が 同じ 物を 使う
const powOf=m=>lvMul(m.lv)*(TOY[m.k].main?rkMul(m.k,m.rk||TOY[m.k].r):cMul(m.k,m.c))*(1+.02*((m.b||1)-1))*(m.fav?1.1:1);
const hpOf=m=>formOf(m.k,m.rk||TOY[m.k].r).hp*powOf(m),dfOf=m=>formOf(m.k,m.rk||TOY[m.k].r).df*powOf(m),hlOf=m=>(formOf(m.k,m.rk||TOY[m.k].r).hl||0)*powOf(m);
const BONDN=[0,20,30,45,65,90,120,160,210,270];const MAXBOND=10; // なかよしど
// たたかいの 中の パワーアップ（4だんかい）：こうげき・HP・防御力
const UPC=[0,1.2,1.9,2.8,4],UPM=[1,1.5,2.2,3.2,4.6],UPH=[1,1.4,1.9,2.6,3.6],UPD=[1,1.25,1.55,1.9,2.4],MAXUP=4;
// なかよしコンビ：となりに おくと 2人とも 強くなる
const PAIRS=[['tsumiki','ahiru','はじめての なかま'],['taiko','orugoru','さいごの 一音'],['tsumiki','kaiju','ヒーローと あくやく'],['ahiru','kaiju','ほらふき 2人組'],['taiko','hajime','ふかふか'],['orugoru','hajime','やさしい 歌']];
const pairOf=k=>PAIRS.filter(p=>p[0]===k||p[1]===k).map(p=>[p[0]===k?p[1]:p[0],p[2]]);
// お話で なかまに なる：ステージ i を はじめて クリアした あと
const JOINS={2:'orugoru',4:'kaiju',7:'hajime'}; // 何回目の 戦いの あとに なかまに なるか
const GACHA_AT=0; // この ステージで さいしょの 戦いが おわると ガチャが 開く（勝っても 負けても）
if(typeof module!=='undefined')module.exports={RO,CMAX,CTEC,CB,CS,SELN,cMul,CAPN,LEADN,FORMN,KMAX,formCap,AURAS,SYN,synN,PAIRUP,GATE,CASTLE,TIME,TBON,DY,MT,MW,ZAKO,RAR,TYPE,TGOOD,TBAD,TGUARD,TWEAK,TY_AT,beats,tyMul,ROLE,SK,TOYS,TOY,FORMS,maxRk,formOf,PAIRX,GDT,GDM,REV_N,FOES,FK,ULT,WORLDS,STAGES,mkRng,LVCAP,LVCAP4,RKC,rkMul,lvMul,lvCost,powOf,hpOf,dfOf,hlOf,BONDN,MAXBOND,PAIRS,pairOf,JOINS,GACHA_AT};
