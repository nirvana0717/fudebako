// よふかし！おもちゃ隊 ものがたり（5れつの 戦い）：数字の もと（おもちゃ・あくむ・ステージ）。ここは 画面なし（node）でも 動く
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
// 兵隊：つれて いく 5人の やくわりで、出てくる 兵隊の 種類が きまる
const SOL={u:{n:'たて兵',hp:120,df:5,dmg:6,cd:1,rg:.95,sp:2.7,c:'#3f8cff'},b:{n:'けん兵',hp:66,df:2,dmg:13,cd:.75,rg:1.05,sp:2.8,c:'#e8483f'},s:{n:'てっぽう兵',hp:30,df:0,dmg:11,cd:1.05,rg:5.4,sp:2.4,c:'#2fae55'},c:{n:'たいほう兵',hp:34,df:0,dmg:42,cd:3.6,rg:7.5,sp:2,ar:1.15,c:'#ff9440'},h:{n:'ラッパ兵',hp:40,df:0,dmg:0,cd:1.1,rg:2.4,sp:2.3,hl:7,c:'#ff7ab8'}};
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
 {k:'kendama',n:'けんだま先生',f:'むかしの けんだま',r:1,cost:75,ty:0,ro:'s',hp:95,df:2,dmg:23,cd:1.1,rg:4.6,ln:0,sup:30,sk:'one',d:'玉が まっすぐ のびて もどる。ならんだ てき ぜんぶに 当たる。',sn:'世界 一周',sd:'いちばん 近くまで 来た てきの まわりを、大きな 玉が ぐるぐる 回る。',tr:{3:['ふたつ玉','玉が 2つに なる。']}},
 {k:'hikouki',n:'かみひこうき隊',f:'3まいの 紙',r:1,cost:90,ty:1,ro:'s',hp:70,df:1,dmg:9,cd:.95,rg:5.2,ln:4,sup:42,sk:'atk',d:'遠くの てきも おいかける。空の てきも とくい。',sn:'100れん フライト',sd:'ひこうきの むれが、てき ぜんぶへ 飛んで いく。',tr:{3:['ぞう えん','ひこうきが 2つ ふえる。']}},
 {k:'bikkuri',n:'ビックル',f:'びっくりばこ',r:1,cost:70,ty:0,ro:'u',hp:390,df:19,dmg:18,cd:1.4,rg:1.6,ln:0,sup:28,sk:'one',d:'がんじょうな 箱で うけとめる。グローブで てきを おしもどす。',sn:'メガトン びっくり',sd:'いちばん 近くまで 来た てきの まわりに、大きな グローブを 落とす。',tr:{3:['ふいうち','なぐった てきを しびれさせる。']}},
 {k:'shabon',n:'シャボンちゃん',f:'シャボン玉の ボトル',r:1,cost:80,ty:1,ro:'h',hp:110,df:2,dmg:10,cd:2.2,rg:4,ln:1,hl:28,hc:2,sup:44,sk:'hl',d:'近くで いちばん けがを した 子を なおす。あわで てきを 止める。',sn:'いやしの あわあわ',sd:'みんなの HPを まとめて 4わり なおし、てきを 少しの 間 止める。',tr:{3:['大きな あわ','1回に 2人 なおす。あわも 大きく なる。']}},
 {k:'roketto',n:'ロケットきょうだい',f:'2本の ロケット',r:1,cost:95,ty:2,ro:'s',hp:80,df:2,dmg:25,cd:1.9,rg:5.4,ln:1,sup:42,sk:'atk',d:'遠くの むれに ロケットを うちこみ、まとめて ドカン。',sn:'きょうだい 大花火',sd:'たくさんの ロケットが、てき ぜんぶへ ふりそそぐ。',tr:{3:['そろって 発しゃ','2人 いっしょに とび出す。']}},
 {k:'koma',n:'こまじいさん',f:'お正月の こま',r:2,cost:105,ty:0,ro:'u',hp:500,df:24,dmg:15,cd:1.3,rg:2.4,ln:0,sup:40,sk:'gd',d:'なぐって きた てきに、やりかえす。前へ こまも 回す。',sn:'けんかごまの 守り',sd:'8びょうの 間、みんなの 受ける ダメージが へって、ぶつかった てきを はじきとばす。',tr:{3:['ふたごま','こまを 2つ 回す。']}},
 {k:'robo',n:'ガンテツ',f:'ブリキの ロボット',r:2,cost:115,ty:2,ro:'u',hp:600,df:30,dmg:6,cd:2.8,rg:3.4,ln:0,sup:40,sk:'gd',d:'ブリキの 体は とても かたい。目の ビームで まっすぐ てらす。',sn:'てっぺき バリア',sd:'8びょうの 間、みんなの 受ける ダメージが 半分より 少なくなる。',tr:{3:['フル パワー','ビームが 太く なる。']}},
 {k:'kikansha',n:'ゴーゴ',f:'おもちゃの きかんしゃ',r:2,cost:120,ty:2,ro:'s',hp:130,df:4,dmg:48,cd:3.1,rg:7,ln:0,sup:44,sk:'atk',d:'おくまで まっすぐ 走りぬけて、ぜんぶ はねとばす。',sn:'3れん とっきゅう',sd:'きかんしゃの むれが 戦場を 3回 走りぬける。',tr:{3:['ぞう けつ','後ろの 車りょうが ふえて、強くなる。']}},
 {k:'usagi',n:'ラビ',f:'手品の ウサギ',r:2,cost:110,ty:2,ro:'h',hp:115,df:2,dmg:20,cd:1.6,rg:5,ln:1,hl:22,hc:2.4,far:1,sup:46,sk:'rv',d:'どこに いる 子でも なおせる。まほうで てきを キャンディーに かえる ことも。',sn:'ふっかつ マジック',sd:'さいごに たおれた 3人が、その場で 立ち上がる。',tr:{3:['大せいこう','キャンディーに なりやすくなる。']}},
 {k:'planet',n:'ステラ',f:'プラネタリウム',r:3,cost:145,ty:2,ro:'h',hp:190,df:5,dmg:20,cd:1.3,rg:9,ln:4,hl:12,hc:2.2,far:1,sup:46,sk:'atk',d:'星の 光で、みんな いっぺんに なおす。流れ星は とても 遠くまで とどく。',sn:'ギャラクシー シャワー',sd:'流れ星が てき ぜんぶに ふりそそぐ。',tr:{}},
 {k:'dragon',n:'ドラゴ',f:'つみきの ドラゴン',r:3,cost:160,ty:0,ro:'s',hp:230,df:8,dmg:62,cd:2.2,rg:6.5,ln:0,sup:46,sk:'atk',d:'ほのおが まっすぐ 走り、行列を まるごと やきつくす。',sn:'天から ごうか',sd:'戦場 ぜんぶを ほのおが 走る。',tr:{}},
 {k:'king',n:'キング・テディ',f:'高い たなの 王さま',r:3,cost:145,ty:1,ro:'u',hp:700,df:28,dmg:32,cd:1.7,rg:1.4,ln:1,ar:1,sup:44,sk:'atk',d:'王さまの ジャンプで じしん。まわりの てきが しびれる。',sn:'百ばい キング',sd:'大きな じしんで てき ぜんぶを しびれさせる。',tr:{}}
];
// やくわりごとの 数字（たて＝かたい、遠く・特大＝打たれ弱い）
const NR={tsumiki:{ro:'b',hp:300,df:9,dmg:15,cd:.55,rg:3.2},kaiju:{ro:'b',hp:350,df:11,dmg:4.4,cd:.2,rg:2.1},koma:{ro:'b',hp:330,df:11,dmg:27,cd:1.2,rg:2.8},
 taiko:{ro:'u',hp:640,df:20,dmg:17},bikkuri:{ro:'u',hp:600,df:19,dmg:24},robo:{ro:'u',hp:650,df:24,dmg:6},king:{ro:'u',hp:640,df:22,dmg:28},
 ahiru:{ro:'s',hp:100,df:1,dmg:4.6,cd:.3,rg:5.2},kendama:{ro:'s',hp:90,df:1,dmg:27,cd:1.1,rg:7},hikouki:{ro:'s',hp:80,df:1,dmg:11,cd:.95,rg:7.4},
 roketto:{ro:'c',hp:75,df:1,dmg:150,cd:4.4,rg:10},kikansha:{ro:'c',hp:85,df:1,dmg:175,cd:4.8,rg:12},dragon:{ro:'c',hp:90,df:1,dmg:170,cd:5,rg:11},
 orugoru:{ro:'h',hp:130,df:2,rg:2.2,hl:15},hajime:{ro:'h',hp:140,df:2,hl:17},shabon:{ro:'h',hp:110,df:1,hl:30},usagi:{ro:'h',hp:105,df:1,rg:5,hl:25},planet:{ro:'h',hp:120,df:2,hl:11,dmg:16}};
const NDS={tsumiki:'つみきを どんどん なげる。前でも 後ろでも 戦える。だれよりも のびる。',ahiru:'遠くまで とどく 水でっぽう。まとめて ぬらして おそくする。',taiko:'大きな 体で うけとめて、太この 音で まわりを こうげき。',kaiju:'前へ 出て ほのおを はき続ける。もえた てきは しばらく あつい。',roketto:'とても 遠くから、大きな ロケットで むれを まとめて ドカン。うつのは おそい。',kikansha:'おくまで まっすぐ 走りぬけて、ぜんぶ はねとばす。出るまでが おそい。',dragon:'ほのおが まっすぐ 走り、むれを まるごと やきつくす。はくのは おそい。',koma:'なぐって きた てきに、やりかえす。前へ こまも 回す。',king:'王さまの ジャンプで じしん。まわりの てきが しびれる。'};
const NT={planet:['ふたご星','流れ星が 2つ ふえる。'],dragon:['ふたすじの ほのお','ほのおが 2本に なる。'],king:['大じしん','じしんが もっと 広がる。']};
for(const t of TOYS){Object.assign(t,NR[t.k]);if(NDS[t.k])t.d=NDS[t.k];t.tc=t.main?null:NT[t.k]||t.tr[3];t.tr={}}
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
 moya:{n:'モヤモヤ',ty:1,hp:22,sp:.8,b:3,w:1,iv:1.1,r:.3,at:13,ac:1.2,d:'どこにでも いる ふつうの あくむ。'},
 chibi:{n:'チビモヤ',ty:1,hp:9,sp:1.05,b:1,w:.42,iv:.3,r:.2,at:8,ac:.9,d:'すごい数で おしよせる。まとめて やっつけよう。'},
 kabuto:{n:'カブリン',ty:0,hp:44,sp:.62,b:5,w:2.1,iv:1.5,r:.33,ar:4,at:19,ac:1.4,d:'かたい つみきを かぶっている。弱い こうげきは へる。'},
 hayate:{n:'ハヤテ',ty:2,hp:16,sp:1.7,b:3,w:1,iv:.7,r:.24,at:11,ac:.8,d:'とても 足が 早い。後ろに いる「うつ子」「なおす子」を ねらう。'},
 fuwa:{n:'フワリ',ty:1,hp:24,sp:.72,b:4,w:1.4,iv:1.1,r:.28,fly:1,at:0,ac:9,d:'空を とんで、うける子の 上を こえて いく。うつ子で 落とそう。'},
 pon:{n:'ポンポン',ty:1,hp:46,sp:.68,b:4,w:2.6,iv:1.6,r:.36,split:4,at:16,ac:1.3,d:'たおすと チビモヤに 分かれる。'},
 iyashi:{n:'ナデナデ',ty:1,hp:42,sp:.66,b:5,w:2.4,iv:1.8,r:.3,heal:1,at:9,ac:1.4,d:'なかまの きずを なおす。先に ねらおう。'},
 nemuri:{n:'ネムラセ',ty:2,hp:54,sp:.6,b:6,w:2.7,iv:1.8,r:.34,far:3.4,sleep:1,at:15,ac:2.8,d:'後ろの 子に 玉を なげて ねむらせる。ねたら タップで おこそう。'},
 iwa:{n:'ドッシリ',ty:0,hp:230,sp:.44,b:14,w:8.5,iv:3,r:.46,dm:3,ar:2,at:44,ac:2.1,d:'大きくて とても タフ。うける子も あぶない。'},
 okori:{n:'オコリンボ',ty:0,hp:56,sp:.62,b:5,w:2.7,iv:1.4,r:.32,rage:1,at:19,ac:1.2,d:'HPが へると まっ赤に おこって、早く 強く なる。'},
 yurari:{n:'ユラリ',ty:2,hp:38,sp:.7,b:4,w:2,iv:1.2,r:.3,warp:1,at:14,ac:1.2,d:'ふっと 消えて、少し 先に あらわれる。'},
 gaba:{n:'ガバット',ty:1,hp:42,sp:.72,b:5,w:2.7,iv:1.4,r:.32,revive:1,at:16,ac:1.2,d:'1回 たおしても ガバッと おきあがる。'},
 kin:{n:'キンピカ',ty:2,hp:60,sp:1,b:12,w:0,iv:1,r:.28,coin:25,at:6,ac:1.2,d:'たおすと コインを たくさん 落とす。にがしても 平気。'},
 gaon:{n:'かいじゅう ガオーン',ty:2,hp:1150,sp:.34,b:50,w:0,iv:1,r:.7,dm:5,boss:1,spawn:'chibi',rage:1,at:38,ac:1.9,slam:52,ult:['fire'],d:'あくむの みかたを する かいじゅう。3つの 列を ほのおで やく。'},
 boss1:{n:'モヤモヤ大王',ty:1,hp:1500,sp:.3,b:60,w:0,iv:1,r:.95,dm:10,boss:1,spawn:'chibi',at:46,ac:2.2,slam:58,ult:['all'],d:'じゅうたんの 広場の ぬし。力を ためて、全体 こうげきを して くる。'},
 boss2:{n:'カチカチ大しょう',ty:0,hp:1550,sp:.29,b:60,w:0,iv:1,r:.95,dm:10,boss:1,ar:4,spawn:'moya',at:50,ac:2.3,slam:60,ult:['all','fire'],d:'つくえの 上の ぬし。とても かたい。'},
 boss3:{n:'ブックワーム王',ty:0,hp:1550,sp:.33,b:70,w:0,iv:1,r:.95,dm:10,boss:1,spawn:'hayate',rage:1,at:46,ac:2.1,slam:60,ult:['back','all'],d:'本だなの 谷の ぬし。後ろの 子を ねらう。'},
 boss4:{n:'つららの 女王',ty:2,hp:1500,sp:.3,b:70,w:0,iv:1,r:.95,dm:10,boss:1,spawn:'yurari',at:46,ac:2.2,slam:58,ult:['sleep','all'],d:'まどべの ぬし。みんなを ねむらせる。'},
 boss5:{n:'かげの ドラゴン',ty:2,hp:1650,sp:.31,b:80,w:0,iv:1,r:.95,dm:10,boss:1,spawn:'fuwa',ar:5,at:50,ac:2.2,slam:62,ult:['fire','all'],d:'おしいれの おくの ぬし。黒い ほのおを はく。'},
 boss6:{n:'わすれんぼう',ty:1,hp:1500,sp:.28,b:80,w:0,iv:1,r:.95,dm:10,boss:1,spawn:'chibi',revive:1,at:48,ac:2.2,slam:60,ult:['sleep','all'],d:'いちばん はじめの あくむ。'},
 awawa:{n:'アワワ',ty:1,hp:40,sp:.75,b:4,w:2.3,iv:1.1,r:.3,sh:4,at:13,ac:1.2,d:'あわの よろいが 4回まで こうげきを ふせぐ。数を 当てよう。'},
 kani:{n:'カニカニ',ty:0,hp:68,sp:.6,b:5,w:3.2,iv:1.5,r:.33,firm:1,ar:2,at:23,ac:1.2,d:'ふんばる 力が 強い。おしもどしや 足止めが きかない。'},
 mogu:{n:'モグリン',ty:0,hp:50,sp:.7,b:4,w:2.6,iv:1.3,r:.31,dig:1,at:17,ac:1.2,d:'ときどき 地面に もぐる。もぐっている 間は ねらえない。'},
 ouen:{n:'フレフレ',ty:2,hp:56,sp:.64,b:6,w:3,iv:1.9,r:.31,cheer:1,at:10,ac:1.4,d:'まわりの あくむを おうえんして 早くする。先に ねらおう。'},
 nagare:{n:'ビュンボシ',ty:2,hp:30,sp:1.25,b:4,w:2,iv:.9,r:.26,fly:1,at:0,ac:9,d:'空を ものすごい 早さで とんでくる。'},
 donyo:{n:'ドンヨリ',ty:1,hp:190,sp:.42,b:14,w:8.5,iv:3,r:.48,dm:3,fly:1,at:0,ac:9,d:'空とぶ 大きな 雲。とても タフ。'},
 boss7:{n:'タコぼうず',ty:1,hp:1700,sp:.3,b:80,w:0,iv:1,r:.95,dm:10,boss:1,spawn:'awawa',sh:14,at:46,ac:1.7,slam:60,ult:['fire','back','all'],d:'おふろの 海の ぬし。長い 足で 3つの 列を たたく。'},
 boss8:{n:'ボーンどけい',ty:0,hp:1650,sp:.3,b:80,w:0,iv:1,r:.95,dm:10,boss:1,spawn:'mogu',cheer:1,at:50,ac:2.2,slam:62,ult:['sleep','all'],d:'やねうら べやの ぬし。かねの 音で ねむらせる。'},
 boss9:{n:'夜の 王さま',ty:2,hp:1550,sp:.27,b:90,w:0,iv:1,r:1,dm:10,boss:1,spawn:'nagare',revive:1,rage:1,at:52,ac:2.2,slam:62,ult:['all','sleep','back'],d:'ずっと ねむれない 大きな 夜。'}
};
const FK=Object.keys(FOES);
const ZAKO={moya:1,chibi:1,hayate:1,kabuto:1}; // 弱くて 大ぜい 来る あくむ
const ULT={all:['大あばれ','赤い 輪から にげよう！'],fire:['まっすぐ こうげき','赤い 所から にげよう！'],back:['後ろ こうげき','後ろの 子が ねらわれて いる！'],sleep:['ねむりの 大わざ','ねた 子は タップで おこそう！']};
/* 5つの 列（左から 1〜5）。奥 y=-1 から 手前へ。y=0〜5 が てきの 来る 所、y=6〜8 の 3だんが おく マス。
   しかけ（もじ＋列＋奥からの だん…）：-15 とじた 列 / }12 1の列の 2だん目で 右の 列へ / {52 左の 列へ / O22 2の列は 2だん目の あなから 出る / >2123 早い 流れ / ~2345 あわ（おそい） / =2234 トンネル（ねらえない）
   おく マス（もじ＋列＋だん 0〜2）：*20 金の 星 / x31 おけない / X15 列ごと おけない */
const NL=5,LX=1,RY=6,RN=3;
const mkMap=s=>{const F=Array.from({length:RY},()=>Array(NL).fill('#')),D=Array.from({length:RN},()=>Array(NL).fill('o')),hole=[0,0,0,0,0],off=[];
 for(const q of s.split(' ').filter(Boolean)){const c=q[0],N=[...q.slice(1)].map(Number);if(c==='-')off.push(...N.map(v=>v-1));else if(c==='X')N.forEach(l=>D.forEach(r=>r[l-1]='x'));else if(c==='O')hole[N[0]-1]=N[1];else if(c==='*'||c==='x')D[N[1]][N[0]-1]=c;else for(const y of N.slice(1))F[y][N[0]-1]=c}
 const p=[];for(let i=0;i<NL;i++){if(off.includes(i)){p.push(null);continue}let l=i;const y0=hole[i]?hole[i]:-1,P=[[LX+l,y0]];for(let y=Math.max(0,y0);y<RY;y++){const c=F[y][l];if(c==='}'||c==='{'){P.push([LX+l,y]);l+=c==='}'?1:-1;P.push([LX+l,y])}}P.push([LX+l,9]);p.push(P)}
 return{p,F,D,hole,sp:s,m:Array.from({length:10},(_,y)=>'.'+(y<RY?F[y]:y<RY+RN?D[y-RY]:'.....'.split('')).join('')+'.')}};
const MAPS=[
 '-15 X15','','','','',
 '-3','x22 x42','}12 {52','x31','x12 x52',
 '}22 {42','x12 x32 x52','}11 {21 }43 {53','x21 x41','}13 {53',
 '}12 {42','{21 }41','x10 x50','}21 {31 }43 {53','}12 {52 x31',
 'O12 O31 O53','}12 }22 x42','O22 O42 x30','-24 O13 O53','O12 O52 x21 x41',
 '}11 {21 }41 {51','}11 {21 }32 {42 }43','x20 x40 }11 {51','O13 O33 O53','{22 }42 x31',
 '>2123 >4123 ~1345 ~5345','~2234 ~3234 ~4234 >11234 >51234','>1123 >3123 >5123 ~2345 ~4345','>2012 }23 >4012 {43 ~3234','>11234 >51234 ~2345 ~3345 ~4345',
 '=2123 =4123','=1234 =3123 =5234','}12 =2234 {52 =4234','=1123 =2234 =3123 =4234 =5123','=2234 =4234 O12 O52',
 '*20 *40','*30 x21 x41 }12 {52','*11 *51 =3123 >2123 >4123','*20 *32 *40 O13 O53 ~3234','*20 *31 *40 =1123 =5123'].map(mkMap);
const WORLDS=[
 {n:'じゅうたんの 広場',k:'w0'},{n:'つくえの 上',k:'w1'},{n:'本だなの 谷',k:'w2'},{n:'まどべの 月あかり',k:'w3'},{n:'おしいれの おく',k:'w4'},{n:'ゆめの 中',k:'w5'},{n:'おふろの 海',k:'w6'},{n:'やねうら べや',k:'w7'},{n:'星空の てっぺん',k:'w8'}
];
// なみ：「あくむ+数/列」。列を 書かないと 5つの 列に ちらばる
const MC={m:'moya',c:'chibi',p:'pon',f:'fuwa',k:'kabuto',i:'iwa',h:'hayate',n:'nemuri',g:'kin',B:'boss1'};
const wave=s=>{let del=0;return s.split(' ').map(q=>{const[,c,n,,l]=/^([a-zA-Z])(\d*)(\/(\d+))?$/.exec(q),k=MC[c],N=+n||1,f=FOES[k];const g={k,n:N,iv:f.iv,del,ln:l?[...l].map(v=>v-1):null};del+=f.boss?1:Math.min(4,1+N*f.iv*.35);return g})};
const mkRng=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
// w が 数字の ステージ：t の はじめの 子ほど 多く、q（さいごの なみの 重さ）まで だんだん ふえる。いつも 同じ ならび
const mkWaves=st=>{const r=mkRng(st.i*977+4231),W=[],T=st.t;for(let i=0;i<9;i++)r();const lanes=st.map.p.map((p,i)=>p?i:-1).filter(i=>i>=0),mid=lanes.includes(2)?2:lanes[lanes.length>>1];
 for(let w=0;w<st.w;w++){const last=w===st.w-1,g=[];let bud=st.q*(.4+.6*w/(st.w-1))*(last?(st.boss?.7:1.12):1),del=0;const av=T.slice(0,Math.max(2,Math.min(T.length,Math.ceil((w+1.5)*T.length/(st.w-2)))));
  const k0=w<T.length&&w>0?av[Math.min(w,av.length-1)]:av[r()*Math.min(2,av.length)|0],ks=[k0];while(ks.length<Math.min(av.length,w<1?1:last?4:2+(w>2)+(r()<.35)))ks.push(...av.filter(k=>!ks.includes(k)).map(k=>[r()*(k===T[0]||k===T[1]?.6:1),k]).sort((a,b)=>a[0]-b[0]).slice(0,1).map(q=>q[1]));
  ks.forEach((k,j)=>{const f=FOES[k],share=bud*(ks.length<2?1:j?.5/(ks.length-1):.5),n=Math.max(f.w>8?1:2,Math.round(share/f.w)),z=r();let ln=null;if(w>0&&f.w<8&&z<.24&&n<9&&!f.fly)ln=[lanes[r()*lanes.length|0]];else if(w>0&&z<.5){const a=r()*lanes.length|0;ln=[lanes[a],lanes[(a+1+(r()*(lanes.length-1)|0))%lanes.length]]}else ln=lanes.length===NL?null:lanes;
   g.push({k,n,iv:Math.min(f.iv,7.5/n),del,ln});del+=Math.min(4,1+n*Math.min(f.iv,7.5/n)*.4)});
  if(st.boss&&last)g.push({k:st.boss,n:1,iv:1,del:2,ln:[mid]});if(w===(st.i%3)+2&&!(st.boss&&last))g.push({k:'kin',n:1+(st.i>6),iv:1.6,del:3.5,ln:null});W.push(g)}
 return W};
// t=出てくる あくむ（はじめほど 多い）、w=なみ、q=さいごの なみの 重さ、h=体力の ばいりつ、a=こうげきの ばいりつ
const STAGES=[
 {n:'はじめての 夜',w:['m2/3','m3/234','m4/24','m5/342','m7/324'],h:1.6,a:1,bat:60,gap:13},
 {n:'チビたちの 行列',w:['m4/12','m4/45','c9/23','m5/34 c6/2','m5/12 c6/3','m6/234 c12/345'],h:1.5,a:1,bat:70,gap:13},
 {n:'早足の かげ',w:['m5/135','h4/24','c10 m4','h7','m6 c8 g1','m8 h8 c10'],h:1.5,a:1.1,bat:90,gap:14},
 {n:'かたい あたま',w:['m6/234','k3/234 m4','m7 c12','k4/2341 m6 g1','k5 c14 m6','k6 m9 c16'],h:3,a:1.5,bat:170,gap:14},
 {n:'大王の おでまし',w:['m7 c6','h9 m5','k5 c14','m9 h8 g1','k6 m8 c16','B/3 m6 c12'],h:3,a:1.6,bat:190,gap:15},
 {n:'ふたつの 道',t:['moya','hayate','fuwa','chibi'],w:6,q:26,bat:200},
 {n:'ふわふわ 注意',t:['chibi','fuwa','moya'],w:6,q:28,bat:200},
 {n:'われる あくむ',t:['pon','kabuto','chibi','moya'],w:6,q:30,bat:200},
 {n:'なおす やつ',t:['kabuto','iyashi','iwa','chibi'],w:7,q:32,bat:210},
 {n:'大しょうの 行進',t:['kabuto','moya','iwa','pon'],w:7,q:33,boss:'boss2',bat:210},
 {n:'おこった 本',t:['okori','hayate','kabuto','chibi'],w:7,q:33,bat:210},
 {n:'ねむりの まほう',t:['nemuri','hayate','moya','kabuto'],w:7,q:33,bat:210},
 {n:'うしろの 正面',t:['okori','fuwa','chibi','pon'],w:7,q:34,bat:210},
 {n:'オレさま 登場',t:['hayate','nemuri','chibi','kabuto'],w:7,q:34,boss:'gaon',bat:220},
 {n:'本の 虫の 王さま',t:['okori','kabuto','chibi','iwa','nemuri'],w:7,q:35,boss:'boss3',bat:220},
 {n:'こおった 道',t:['yurari','moya','chibi','fuwa'],w:7,q:35,bat:220},
 {n:'月の うらがわ',t:['yurari','hayate','kabuto','chibi'],w:7,q:36,bat:220},
 {n:'もう 一度 しょうぶ',t:['gaba','fuwa','chibi','moya'],w:7,q:36,boss:'gaon',bat:220},
 {n:'北風の むれ',t:['hayate','gaba','iyashi','iwa','chibi'],w:7,q:37,bat:220},
 {n:'つららの 女王',t:['yurari','nemuri','gaba','kabuto'],w:7,q:37,boss:'boss4',bat:230},
 {n:'あなだらけ',t:['okori','gaba','chibi','moya'],w:7,q:37,bat:230},
 {n:'暗やみの 行列',t:['nemuri','chibi','pon','yurari'],w:7,q:38,bat:230},
 {n:'大きな 足音',t:['iwa','kabuto','okori','iyashi'],w:7,q:40,bat:230},
 {n:'三つの あくむ',t:['yurari','gaba','nemuri','fuwa'],w:8,q:36,bat:230},
 {n:'かげの ドラゴン',t:['hayate','gaba','yurari','iwa'],w:8,q:38,boss:'boss5',bat:240},
 {n:'雲の 上',t:['fuwa','chibi','pon','gaba','yurari'],w:8,q:40,bat:240},
 {n:'さかさまの 夜',t:['okori','kabuto','gaba','nemuri'],w:8,q:41,bat:240},
 {n:'ぜんぶ 来る',t:['hayate','iwa','fuwa','okori','iyashi','chibi'],w:8,q:42,bat:240},
 {n:'朝の 手前',t:['yurari','nemuri','gaba','iwa','kabuto'],w:8,q:42,bat:240},
 {n:'わすれんぼう',t:['gaba','chibi','iyashi','yurari','iwa'],w:8,q:42,boss:'boss6',bat:250},
 {n:'水の 流れ',t:['awawa','hayate','chibi','moya'],w:8,q:42,bat:250},
 {n:'あわ あわ',t:['kani','awawa','pon','chibi'],w:8,q:43,bat:250},
 {n:'おふろ 大ぼうけん',t:['kani','okori','fuwa','iyashi'],w:8,q:43,bat:250},
 {n:'せんめんきの 波',t:['yurari','awawa','kani','gaba'],w:8,q:43,bat:250},
 {n:'おゆの そこから',t:['awawa','kani','hayate','iwa'],w:8,q:44,boss:'boss7',bat:250},
 {n:'ダンボールの 道',t:['mogu','kabuto','chibi','moya'],w:8,q:44,bat:250},
 {n:'ほこりの おうえん隊',t:['ouen','hayate','mogu','okori'],w:8,q:44,bat:250},
 {n:'右から 左から',t:['mogu','gaba','ouen','nemuri'],w:8,q:44,bat:250},
 {n:'出口は どこだ',t:['yurari','kani','ouen','mogu'],w:8,q:45,bat:250},
 {n:'とまった 時計',t:['mogu','iwa','ouen','gaba'],w:8,q:45,boss:'boss8',bat:260},
 {n:'星に 手が とどく',t:['nagare','hayate','fuwa','okori'],w:8,q:45,bat:260},
 {n:'黒い 雲',t:['awawa','donyo','chibi','nagare'],w:8,q:46,bat:260},
 {n:'天の川 わたり',t:['kani','mogu','nagare','ouen','donyo'],w:9,q:46,bat:260},
 {n:'夜あけ前',t:['gaba','iwa','nagare','okori','donyo','ouen'],w:9,q:47,bat:260},
 {n:'ねむれない 夜',t:['nagare','yurari','awawa','iwa','donyo','ouen'],w:9,q:46,boss:'boss9',bat:270}
];
// 体力・こうげきの ばいりつ（tools/calib.js で 合わせた 値）
const HA=[[7,1.1],[6.18,1.48],[7.08,1.49],[8.9,3.86],[7.36,1.76],[8.61,5.19],[13.3,6.21],[8.07,4.37],[11.9,2.93],[8.66,2.45],[5.85,6.46],[4.99,2.96],[5.26,6.9],[4.47,3.75],[7.44,4.8],[12.8,8.64],[8.19,7.96],[19.6,3.12],[11,7.91],[20.7,4.21],[20,8.21],[22.9,3.82],[12.3,8.91],[32.2,4.49],[18.9,4.89],[33.7,15.2],[45.8,4.93],[18.3,14.5],[19.4,4.82],[47.6,7.09],[29.6,16.3],[26.4,12.9],[30.5,10.3],[39.9,10.3],[31.8,7.51],[28.1,13.3],[25.5,11.7],[22.9,10.9],[26.7,11.3],[10.7,11.7],[28.6,19.4],[55.1,22.5],[37.8,23.8],[35.9,25.8],[56.3,15.5]];
// 広い 戦場の なみ：「あくむ*数@おくれ/出口」。弱い あくむが 大ぜい、強い のは 少しだけ
const MW=(...L)=>L.map(w=>w.split(' ').map(q=>{const[,k,n,d,x]=/^([a-z0-9]+?)\*(\d+)(?:@([\d.]+))?(?:\/(\d+))?$/.exec(q);return{k,n:+n,iv:Math.min(FOES[k].iv,9/n),del:+(d||0),ln:x?[...x].map(v=>v-1):null}}));
// h 体力、a こうげき、z 弱い あくむに かける（体力・こうげき・でんち）、G なみごとに 何ばい 強く なるか、bh ぬしの 体力。強さは tools/camp.js で 合わせた
const NW=()=>MW('chibi*26 moya*10@3','moya*30 chibi*44@2','hayate*18 moya*34@2 chibi*44@5','kabuto*26 chibi*60@2 moya*34@6 kin*1@6','iwa*2@2/26 hayate*34@1 moya*50@4 chibi*70@7','boss1*1/4 moya*60@2 kabuto*36@6 chibi*110@8 hayate*36@12');
const NH=[[22.3,20.1],[91.5,64],[132,88],[182,117],[235,147]]; // つよさごとの てきの HP・こうげき
const MST=NH.map(([h,a],i)=>({n:'つよさ '+(i+1),h,a,G:1.24,gap:15,z:{h:.19,a:.3,b:.2},W:NW()}));
MST.forEach((m,i)=>{const s=STAGES[i];delete s.w;HA[i]=0;Object.assign(s,m);if(m.W.flat().some(g=>FOES[g.k].boss))s.boss='boss1'});
STAGES.forEach((s,i)=>{s.i=i;s.world=i/5|0;s.map=MAPS[i];s.id=(s.world+1)+'-'+(i%5+1);if(HA[i]){s.h=HA[i][0];s.a=HA[i][1]}else if(!s.h){s.h=5+i*.9;s.a=2+i*.3}if(!s.gap)s.gap=15;
 if(Array.isArray(s.w)){s.W=s.w.map(wave);s.boss=s.w.some(q=>q.includes('B'))?'boss1':'';s.w=s.W.length}else if(!s.W)s.W=mkWaves(s);
 s.t=[...new Set(s.W.flat().map(g=>g.k))].filter(k=>k!=='kin'&&!FOES[k].boss);
 // どの タイプが 多いか（体力で 数える）
 const c=[0,0,0];for(const g of s.W.flat())if(g.k!=='kin')c[FOES[g.k].ty]+=g.n*FOES[g.k].hp*(FOES[g.k].boss?.2:s.z&&ZAKO[g.k]?s.z.h:1);const T=c.reduce((a,b)=>a+b);s.ty=c.map((v,j)=>[v/T,j]).filter(([v])=>v>=.31).sort((a,b)=>b[0]-a[0]).map(q=>q[1])});
const PARTY=5;
// きょうか：ガチャで 同じ 子が 出ると 1つ 上がる。レアは 早く 止まり、ウルトラレアは おそいが 一番 のびる
const CMAX=[0,5,8,10],CTEC=[0,3,4,5],CB=[1,1,1.1,1.2],CS=[1,1.1,1.11,1.14],SELN=40; // さい高・技を おぼえる 数・はじめの 強さ・1つごとの のび・えらべる までの 回数
const cMul=(k,c)=>CB[TOY[k].r]*Math.pow(CS[TOY[k].r],c||0);
const RARMY=(k,c)=>TOY[k].r===1&&!TOY[k].main?.08+.05*(c||0):0; // レアを つれて いくと 兵隊が 強くなる
const CAPN=40; // ガチャの 子の さい高レベル
const LVCAP=[0,12,25,50],LVCAP4=[0,12,25,40,60]; // レア度ごとの さい高レベル
const RKC=[0,15,50,100]; // レア度を 上げるのに いる かけら
const RKM={t:[1,1,1.7,2.9,5],m:[1,1,1.7,2.7],s:[1,1,1.45,2.4],1:[1,1,1.5,2.3],2:[1,1,1.25,2.1],3:[1,1,1,1.75]};
const rkMul=(k,rk)=>(RKM[k==='tsumiki'?'t':TOY[k].main?(TOY[k].sp?'s':'m'):TOY[k].r])[rk];
const lvMul=lv=>1+.09*(lv-1);
const lvCost=lv=>8+lv*6;
// 育つと HP・こうげき・防御力・なおす力が いっしょに のびる。戦い（sim.js）と ステータス画面（eco.stats）が 同じ 物を 使う
const powOf=m=>lvMul(m.lv)*(TOY[m.k].main?rkMul(m.k,m.rk||TOY[m.k].r):cMul(m.k,m.c))*(1+.02*((m.b||1)-1))*(m.fav?1.1:1);
const hpOf=m=>formOf(m.k,m.rk||TOY[m.k].r).hp*powOf(m),dfOf=m=>formOf(m.k,m.rk||TOY[m.k].r).df*powOf(m),hlOf=m=>(formOf(m.k,m.rk||TOY[m.k].r).hl||0)*powOf(m);
const BONDN=[0,20,30,45,65,90,120,160,210,270];const MAXBOND=10; // なかよしど
// たたかいの 中の パワーアップ（4だんかい）：こうげき・HP・防御力
const UPC=[0,1.2,1.9,2.8,4],UPM=[1,1.5,2.2,3.2,4.6],UPH=[1,1.4,1.9,2.6,3.6],UPD=[1,1.25,1.55,1.9,2.4],MAXUP=4;
// なかよしコンビ：となりに おくと 2人とも 強くなる
const PAIRS=[['tsumiki','ahiru','はじめての なかま'],['taiko','orugoru','さいごの 一音'],['tsumiki','kaiju','ヒーローと あくやく'],['ahiru','shabon','おふろ 名コンビ'],['tsumiki','dragon','おしろの 守り手'],['roketto','planet','星を めざして'],['koma','kendama','むかしあそび'],['robo','kikansha','ブリキの きずな'],['king','hajime','ふかふか'],['usagi','bikkuri','びっくり ショー'],['ahiru','kaiju','ほらふき 2人組'],['hikouki','roketto','空の 友だち'],['taiko','king','クマ どうし']];
const pairOf=k=>PAIRS.filter(p=>p[0]===k||p[1]===k).map(p=>[p[0]===k?p[1]:p[0],p[2]]);
// お話で なかまに なる：ステージ i を はじめて クリアした あと
const JOINS={2:'orugoru',4:'kaiju',7:'hajime'}; // 何回目の 戦いの あとに なかまに なるか
const GACHA_AT=0; // この ステージで さいしょの 戦いが おわると ガチャが 開く（勝っても 負けても）
if(typeof module!=='undefined')module.exports={RO,SOL,CMAX,CTEC,CB,CS,SELN,cMul,RARMY,CAPN,MW,ZAKO,MST,RAR,TYPE,TGOOD,TBAD,TGUARD,TWEAK,TY_AT,beats,tyMul,ROLE,SK,TOYS,TOY,FORMS,maxRk,formOf,LEAD,AWAY,AURA,AURAX,AURAU,HIX,PAIRX,COPY,INC,GDT,GDM,HOME_T,LOCK_T,REV_N,FOES,FK,ULT,NL,LX,RY,RN,mkMap,MAPS,WORLDS,STAGES,mkRng,mkWaves,HA,PARTY,LVCAP,LVCAP4,RKC,rkMul,lvMul,lvCost,powOf,hpOf,dfOf,hlOf,BONDN,MAXBOND,UPC,UPM,UPH,UPD,MAXUP,PAIRS,pairOf,JOINS,GACHA_AT};
