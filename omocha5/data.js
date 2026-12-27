// おもちゃの兵隊：数字の もと（おもちゃ・あくむ・ステージ）。ここは 画面なし（node）でも 動く
'use strict';
const RAR=[{n:'さいしょ',s:'',c:'#7fb6d9'},{n:'ノーマル',s:'N',c:'#3f8cff'},{n:'レア',s:'R',c:'#ffb52e'},{n:'ウルトラレア',s:'UR',c:'#ff5fa8'},{n:'でんせつ',s:'LR',c:'#ff7a2a'}];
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
 // ---- おもちゃの 兵隊：5しゅるい（sg 0）と、戦いの 中で かわる 進化先（sg 1・2、tp もとの 兵隊）。
 // r レア度（0 さいしょから）、hd 1くみの 人数、sz 大きさ、c ぼうしの 色、gd とくいな 相手（こうげき GOODX ばい、受ける ダメージ GOODG ばい）
 {k:'ken',n:'けん兵',f:'まっすぐな 兵隊',tp:'ken',sg:0,r:0,ro:'b',hp:96,df:2,dmg:21,cd:.75,rg:1.05,sp:2.9,hd:4,sz:1,c:'#e8382f',d:'前へ 出て 切りつける。たよりに なる ふつうの 兵隊。'},
 {k:'tate',n:'たて兵',f:'大きな たての 兵隊',tp:'tate',sg:0,r:0,ro:'u',hp:210,df:5,dmg:9,cd:1,rg:.95,sp:2.7,hd:4,sz:1,c:'#2f7fe8',d:'大きな たてで てきを 止めて、後ろの 兵隊を 守る。'},
 {k:'yumi',n:'ゆみ兵',f:'羽の ぼうしの 兵隊',tp:'yumi',sg:0,r:0,ro:'s',hp:38,df:0,dmg:17,cd:1,rg:5.2,sp:2.4,hd:4,sz:1,c:'#22a552',d:'後ろから どんどん うつ。打たれ弱いので、前に たてが いると 安心。'},
 {k:'rappa',n:'ラッパ兵',f:'元気の ラッパの 兵隊',tp:'rappa',sg:0,r:0,ro:'h',hp:56,df:1,dmg:0,cd:1.1,rg:2.6,sp:2.4,hl:10,hd:2,sz:1,c:'#ff6fae',d:'ラッパの 音で、まわりの 兵隊の HPを なおす。'},
 {k:'mahou',n:'まほう兵',f:'星の つえの 兵隊',tp:'mahou',sg:0,r:0,ro:'s',hp:42,df:0,dmg:21,cd:1.5,rg:5.2,sp:2.3,ar:.85,hd:3,sz:1,c:'#7a5af0',d:'星の 玉が はじけて、まわりにも 当たる。'},
 {k:'kishi',n:'きし兵',f:'ぎんの よろいの きし',tp:'ken',sg:1,r:1,ro:'b',hp:150,df:4,dmg:34,cd:.75,rg:1.15,sp:2.9,sz:1.06,c:'#d8433a',gd:['kata','waru','kuki','kage'],d:'よろいを 着て、2ひき いっしょに 切る。',tc:['つきぬけ 切り','かたい てきも そのまま 切る。']},
 {k:'kiba',n:'きば兵',f:'木馬に のった 兵隊',tp:'ken',sg:1,r:1,ro:'b',hp:124,df:3,dmg:33,cd:1,rg:1.35,sp:4.3,sz:1.03,c:'#8a4fe0',gd:['pachi','nezu','ahi','ame'],d:'木馬で とつげき！ 走って からの 一げきが とても 強い。',tc:['大とつげき','とつげきが 広く 当たり、大きく おしもどす。']},
 {k:'kuru',n:'くるみわり兵',f:'金の くるみわり人形',tp:'ken',sg:2,r:2,ro:'b',hp:290,df:7,dmg:84,cd:1,rg:1.3,sp:2.9,sz:1.18,c:'#ffd23a',gd:['daru','kata','kani','kuki'],d:'かたい 歯で ガブリ。大きな てきに とても 強い。',tc:['ガブガブ','かまれた てきが 少しの 間 止まる。']},
 {k:'yuusha',n:'ゆうしゃ兵',f:'光の けんの ゆうしゃ',tp:'ken',sg:2,r:3,ro:'b',hp:310,df:7,dmg:76,cd:.85,rg:1.3,sp:3.2,sz:1.2,c:'#2f6fe8',gd:['boss1','daru','kage','boss2','boss3','boss4','boss5','boss6','boss7'],d:'ふるうたびに 光の は が とんで、むれを つらぬく。',tc:['光の 大ぎり','光の は が 3本に ふえる。']},
 {k:'oodate',n:'大だて兵',f:'かべみたいな 兵隊',tp:'tate',sg:1,r:1,ro:'u',hp:345,df:8,dmg:15,cd:1,rg:1.05,sp:2.7,sz:1.1,c:'#2563d8',gd:['toge','waru','ahi','chiro'],d:'大きな たてで、まとめて おしもどす。早い てきも 止める。',tc:['大きな かべ','もっと 遠くへ おしもどす。']},
 {k:'toride',n:'とりで兵',f:'歩く 小さな とりで',tp:'tate',sg:2,r:2,ro:'u',hp:680,df:13,dmg:40,cd:1.15,rg:2.2,sp:2.5,sz:1.2,c:'#4a7a9c',gd:['pachi','toge','kani','ufo'],d:'歩く とりで。うけとめながら、小さな たいほうで うつ。',tc:['2つの たいほう','玉が 2つに なる。']},
 {k:'buriki',n:'ブリキロボ兵',f:'大きな ブリキの 兵隊',tp:'tate',sg:2,r:3,ro:'u',hp:760,df:13,dmg:58,cd:1.35,rg:1.5,sp:2.5,ar:1.6,sz:1.3,c:'#93a4b8',gd:['nezu','waru','gumi','kogu','chiro'],d:'じめんを たたいて、まわりを まとめて こうげき。むれに 強い。',tc:['大じしん','たたかれた てきが しびれる。']},
 {k:'teppo',n:'てっぽう兵',f:'コルクの てっぽうの 兵隊',tp:'yumi',sg:1,r:1,ro:'s',hp:54,df:1,dmg:28,cd:.95,rg:5.5,sp:2.4,sz:1.04,c:'#17a08a',gd:['nezu','toge','ufo','awa'],d:'コルクの てっぽうで、ねらって ポン。早い てきにも 当たる。',tc:['2れん発','もう 1ぴきにも うつ。']},
 {k:'ninja',n:'にんじゃ兵',f:'かげから とぶ 兵隊',tp:'yumi',sg:1,r:1,ro:'s',hp:70,df:1,dmg:18.5,cd:.85,rg:5.4,sp:3.6,sz:1.02,c:'#3a3f5c',gd:['pachi','waru','ame','awa'],d:'しゅりけんが まっすぐ とんで つきぬける。遠くの てきを ねらう。',tc:['かげの しゅりけん','しゅりけんが 2まいに なる。']},
 {k:'taiho',n:'たいほう兵',f:'車りんつき たいほうの 兵隊',tp:'yumi',sg:2,r:2,ro:'c',hp:86,df:1,dmg:108,cd:2.7,rg:7,sp:2.2,ar:1.1,sz:1.1,c:'#ff8a1f',gd:['mon','shiro','tou'],d:'ドカンと まとめて たおす。門と お城に とても 強い。',tc:['大きな 玉','ばくはつが 広く なる。']},
 {k:'roke',n:'ロケット兵',f:'大花火の 兵隊',tp:'yumi',sg:2,r:3,ro:'c',hp:100,df:1,dmg:122,cd:3.4,rg:9.5,sp:2.2,ar:1.75,sz:1.14,c:'#ff3f7f',gd:['kata','daru','gumi','kogu','kani'],d:'とても 遠くから、大きな ロケットを ドーン！ むれが まとめて きえる。',tc:['2だん ロケット','もう 1発 つづけて うつ。']},
 {k:'dora',n:'たいこ兵',f:'おうえんの 兵隊',tp:'rappa',sg:1,r:1,ro:'h',hp:92,df:2,dmg:0,cd:1.1,rg:2.9,sp:2.5,hl:13,bf:1.25,sz:1.04,c:'#ffc21f',d:'なおしながら、たいこの リズムで みんなの こうげきを 早くする。',tc:['はげしい リズム','こうげきが もっと 早くなる。']},
 {k:'tenshi',n:'天使兵',f:'白い 羽の 兵隊',tp:'rappa',sg:2,r:2,ro:'h',hp:135,df:4,dmg:0,cd:1.05,rg:3.5,sp:2.7,hl:24,bf:1.2,sz:1.1,c:'#fff0a8',d:'大きく なおして、たおれた 兵隊を その場で 起こす。',tc:['天使の 歌','起こす 人数が ふえる。']},
 {k:'yuki',n:'ゆきだま兵',f:'冬の 国の 兵隊',tp:'mahou',sg:1,r:1,ro:'s',hp:66,df:1,dmg:31,cd:1.4,rg:5.7,sp:2.4,ar:1,sl:.45,sz:1.04,c:'#35c4e8',gd:['toge','kata','gumi','kogu','ahi'],d:'ゆきだまを なげて、まとめて おそくする。早い てきに 強い。',tc:['大ゆきだま','もっと おそく、もっと 広く。']},
 {k:'daimahou',n:'大まほう兵',f:'星空の まほう使い',tp:'mahou',sg:2,r:3,ro:'s',hp:130,df:2,dmg:100,cd:1.6,rg:7.4,sp:2.4,ar:1.15,sz:1.14,c:'#4a35c8',gd:['daru','pachi','kage','ame'],d:'星と かみなりを 落とす。遠くの てきにも とどく。',tc:['星ふる夜','かみなりが もっと 落ちる。']},
 // 新しい 国に 行くと、ガチャに 入る 進化先（wl いくつ目の 国から）
 {k:'kaizoku',n:'かいぞく兵',f:'海の けんの 兵隊',tp:'ken',sg:1,r:1,wl:1,ro:'b',hp:138,df:3,dmg:27,cd:.6,rg:1.2,sp:3.1,sz:1.05,c:'#1f8fb8',gd:['ahi','kani','awa'],d:'すばやく 2回 切る。たおすと コインを 見つける ことが ある。',tc:['かいぞくの つめ','3回 切る。']},
 {k:'awahei',n:'しゃぼん兵',f:'しゃぼん玉の 兵隊',tp:'mahou',sg:2,r:2,wl:1,ro:'s',hp:112,df:2,dmg:74,cd:1.5,rg:6.6,sp:2.4,ar:1.35,sz:1.1,c:'#6fd8ff',gd:['awa','toge','ahi'],d:'大きな しゃぼん玉で つつんで、てきの 動きを 止める。',tc:['にじいろ しゃぼん','もっと 長く 止める。']},
 {k:'nabe',n:'おなべ兵',f:'ピカピカ おなべの 兵隊',tp:'tate',sg:1,r:1,wl:2,ro:'u',hp:315,df:10,dmg:22,cd:1.1,rg:1.05,sp:2.8,sz:1.08,c:'#e0762a',gd:['kuki','ame','pachi'],d:'おなべの ふたで うけて、ゴーンと はねかえす。',tc:['大きな 音','まわりの てきが 少し 止まる。']},
 {k:'shiki',n:'しきしゃ兵',f:'大がっそうの しきしゃ',tp:'rappa',sg:2,r:3,wl:2,ro:'h',hp:165,df:4,dmg:0,cd:1,rg:4.2,sp:2.7,hl:27,bf:1.45,sz:1.14,c:'#2b2f4a',d:'みんなを なおして、こうげきを とても 早くする。音ぷで てきも おしもどす。',tc:['アンコール','もっと 早く、もっと 広く。']},
 {k:'uchu',n:'うちゅう兵',f:'光せんじゅうの 兵隊',tp:'yumi',sg:2,r:2,wl:3,ro:'s',hp:104,df:2,dmg:62,cd:1.15,rg:7,sp:2.5,sz:1.1,c:'#5f7bff',gd:['ufo','chiro','kage'],d:'光の 線が まっすぐ のびて、ならんだ てきを つらぬく。',tc:['ふとい 光','線が 太く なる。']}
];
// やくわりごとの 数字（たて＝かたい、遠く・特大＝打たれ弱い）
const NR={tsumiki:{ro:'b',hp:300,df:9,dmg:15,cd:.55,rg:3.2},kaiju:{ro:'b',hp:350,df:11,dmg:4.4,cd:.2,rg:2.1},koma:{ro:'b',hp:330,df:11,dmg:27,cd:1.2,rg:2.8},
 taiko:{ro:'u',hp:640,df:20,dmg:17},bikkuri:{ro:'u',hp:600,df:19,dmg:24},robo:{ro:'u',hp:650,df:24,dmg:6},king:{ro:'u',hp:640,df:22,dmg:28},
 ahiru:{ro:'s',hp:100,df:1,dmg:4.6,cd:.3,rg:5.2},kendama:{ro:'s',hp:90,df:1,dmg:27,cd:1.1,rg:7},hikouki:{ro:'s',hp:80,df:1,dmg:11,cd:.95,rg:7.4},
 roketto:{ro:'c',hp:75,df:1,dmg:150,cd:4.4,rg:10},kikansha:{ro:'c',hp:85,df:1,dmg:175,cd:4.8,rg:12},dragon:{ro:'c',hp:90,df:1,dmg:170,cd:5,rg:11},
 orugoru:{ro:'h',hp:130,df:2,rg:2.2,hl:15},hajime:{ro:'h',hp:140,df:2,hl:17},shabon:{ro:'h',hp:110,df:1,hl:30},usagi:{ro:'h',hp:105,df:1,rg:5,hl:25},planet:{ro:'h',hp:120,df:2,hl:11,dmg:16}};
const NDS={tsumiki:'つみきを どんどん なげる。前でも 後ろでも 戦える。だれよりも のびる。',ahiru:'遠くまで とどく 水でっぽう。まとめて ぬらして おそくする。',taiko:'大きな 体で うけとめて、太この 音で まわりを こうげき。',kaiju:'前へ 出て ほのおを はき続ける。もえた てきは しばらく あつい。',roketto:'とても 遠くから、大きな ロケットで むれを まとめて ドカン。うつのは おそい。',kikansha:'おくまで まっすぐ 走りぬけて、ぜんぶ はねとばす。出るまでが おそい。',dragon:'ほのおが まっすぐ 走り、むれを まるごと やきつくす。はくのは おそい。',koma:'なぐって きた てきに、やりかえす。前へ こまも 回す。',king:'王さまの ジャンプで じしん。まわりの てきが しびれる。'};
const NT={planet:['ふたご星','流れ星が 2つ ふえる。'],dragon:['ふたすじの ほのお','ほのおが 2本に なる。'],king:['大じしん','じしんが もっと 広がる。']};
{const i=TOYS.findIndex(t=>t.k==='hajime');TOYS.splice(i,1)}
// 兵隊の 5しゅるい、進化先、もとの 兵隊と 同じ 人数
const TPS=['ken','tate','yumi','rappa','mahou'],FREE={ken:'kishi',tate:'oodate',yumi:'teppo',rappa:'dora',mahou:'yuki'},GOODX=1.9,GOODG=.55;
for(const t of TOYS)if(t.gd)t.gs=new Set(t.gd);
for(const t of TOYS)if(t.sg)t.hd=TOYS.find(q=>q.k===t.tp).hd;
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
 // ---- おふろの 国
 ahi:{n:'いじわるアヒル',ty:0,hp:10,sp:1.25,b:1,w:.45,r:.22,at:8,ac:.85,d:'黒い アヒル。大ぜいで スイスイ 来る。'},
 awa:{n:'あわおばけ',ty:0,hp:24,sp:.8,b:3,w:1.1,r:.28,sh:5,at:12,ac:1.2,d:'あわで つつまれて いる。何回も 当てると、あわが われる。'},
 kani:{n:'よろいガニ',ty:0,hp:92,sp:.62,b:7,w:4,r:.44,ar:7,dm:2,at:30,ac:1.6,big:1,d:'かたい よろいの カニ。小さな こうげきは きかない。'},
 // ---- おかしの 国
 kuki:{n:'わるいクッキー',ty:0,hp:13,sp:1.05,b:1,w:.5,r:.22,at:9,ac:.9,d:'さくさくの わるもの。どんどん やけて くる。'},
 gumi:{n:'グミグミ',ty:0,hp:52,sp:.72,b:4,w:2,r:.34,split:3,spl:'kogu',at:17,ac:1.3,d:'たおすと 3つに わかれる。まとめて たおそう。'},
 kogu:{n:'こグミ',ty:0,hp:11,sp:1.2,b:1,w:.3,r:.19,at:7,ac:.9,d:'グミグミから 生まれた、小さな グミ。'},
 ame:{n:'ペロペロまじょ',ty:0,hp:46,sp:.6,b:6,w:3,r:.3,far:4.2,heal:.022,at:13,ac:2.3,d:'まわりの てきを なおす。先に たおしたい。'},
 // ---- 星空の 国
 chiro:{n:'ちびロボ',ty:0,hp:15,sp:1,b:1,w:.55,r:.21,at:10,ac:.9,d:'ピコピコ 歩く ロボ。いつも れつで 来る。'},
 ufo:{n:'UFO',ty:0,hp:38,sp:.95,b:5,w:2.6,r:.32,fly:1,far:3.4,at:18,ac:1.9,d:'空から 来て、後ろの 兵隊を ねらう。'},
 kage:{n:'かげの きし',ty:0,hp:120,sp:.72,b:9,w:5,r:.36,revive:1,dm:2,at:38,ac:1.5,big:1,d:'たおしても、1回 おき上がる。'},
 boss2:{n:'はさみ大しょう',ty:0,hp:1500,sp:.36,b:60,w:0,r:.95,dm:10,boss:1,spawn:'ahi',at:46,ac:2.1,slam:58,ult:['all'],d:'大きな はさみの カニ大しょう。'},
 boss3:{n:'大ダコ大王',ty:0,hp:5200,sp:.26,b:0,w:0,r:1.15,dm:10,boss:1,spawn:'awa',at:52,ac:2,slam:56,ult:['all','nami','back'],d:'お城の 下に かくれて いた、おふろの 国の 王さま。'},
 boss4:{n:'ドーナツ大しょう',ty:0,hp:1500,sp:.36,b:60,w:0,r:.95,dm:10,boss:1,spawn:'kuki',at:46,ac:2.1,slam:58,ult:['all'],d:'くるくる 回る ドーナツの 大しょう。'},
 boss5:{n:'ケーキ大王',ty:0,hp:5600,sp:.24,b:0,w:0,r:1.2,dm:10,boss:1,spawn:'gumi',at:54,ac:2,slam:56,ult:['back','beta','all'],d:'お城が まるごと ケーキに なった、おかしの 国の 王さま。'},
 boss6:{n:'ロケット大しょう',ty:0,hp:1500,sp:.38,b:60,w:0,r:.95,dm:10,boss:1,spawn:'chiro',at:46,ac:2.1,slam:58,ult:['all'],d:'せなかに ロケットを つけた 大しょう。'},
 boss7:{n:'星の まおう',ty:0,hp:6400,sp:.24,b:0,w:0,r:1.2,dm:10,boss:1,spawn:'chiro',at:58,ac:1.9,slam:58,ult:['hou','all','warp','back'],d:'悪い おもちゃを うごかして いた、いちばん 強い わるもの。'},
 tou:{n:'まもりの とう',ty:0,hp:300,sp:0,b:6,w:0,r:.55,firm:1,big:1,at:0,ac:9,d:'この とうが ある 間、門や お城は かたい。先に こわそう。'},
 mon:{n:'お城の 門',ty:0,hp:1,sp:0,b:0,w:0,r:.7,fix:1,wd:6,at:0,ac:9,d:'ここを こわすと、お城の 庭に 入れる。'},
 shiro:{n:'わるい お城',ty:0,hp:1,sp:0,b:0,w:0,r:1.6,fix:1,wd:3.4,at:0,ac:9,d:'落とせば 勝ち！'}
};
for(const k in FOES)FOES[k].iv=FOES[k].w>8?2.4:.6;
const FK=Object.keys(FOES).filter(k=>!FOES[k].fix);
// どの 国から 出て くるか（ずかんで つかう）
const FW={ahi:1,awa:1,kani:1,boss2:1,boss3:1,tou:1,kuki:2,gumi:2,kogu:2,ame:2,boss4:2,boss5:2,chiro:3,ufo:3,kage:3,boss6:3,boss7:3};
const ZAKO={nezu:1,waru:1,toge:1,kata:1,ahi:1,awa:1,kuki:1,gumi:1,kogu:1,chiro:1}; // 弱くて 大ぜい 来る てき
const ULT={all:['大あばれ',''],back:['大ジャンプ',''],nami:['大なみ',''],beta:['ベタベタ クリーム',''],hou:['流れ星',''],warp:['ワープの あな','']};
const mkRng=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
const WORLDS=[{n:'おもちゃの 草原',k:'w0'},{n:'おふろの 国',k:'w1'},{n:'おかしの 国',k:'w2'},{n:'星空の 国',k:'w3'}];const OPEN=typeof process!=='undefined'&&process.env&&process.env.OPEN?+process.env.OPEN:10; // OPEN＝いま 遊べる お城の 数
// 攻めこむ 戦場：門を こわす → 箱を はこぶ → お城を 落とせば 勝ち。朝（TIME びょう）に なるか、おもちゃばこの HPが 0で 負け
const GATE=2.6,CASTLE=2.6,TIME=120,TBON=60,DY=32.4,MT=3.1; // 前半は 門、後半は お城が 画面の 一番 上。門を やぶると、おもちゃばこを DY だけ 先へ はこぶ（MT びょう）。その時 TBON びょう ふえる
// てきの なみ：「てき*数@おくれ」。強いのは 少しだけ
const MW=(...L)=>L.map(w=>w.split(' ').map(q=>{const[,k,n,d]=/^([a-z0-9]+?)\*(\d+)(?:@([\d.]+))?$/.exec(q);return{k,n:+n,iv:Math.min(FOES[k].iv,6/n),del:+(d||0)}}));
// お城ごとに 多い てきが ちがう：だから 合う 進化先も かわる
const NWS=[
 MW('nezu*26 waru*12@2','waru*20 nezu*30@2','waru*24 nezu*26@3','nezu*40 waru*16@2 kata*3@4','waru*30 nezu*30@3 kin*1@4','nezu*44 waru*22@3 pachi*2@5','waru*34 nezu*40@2','daru*1@2 nezu*46 waru*22@3','waru*38 nezu*44@2 kata*6@4','daru*1@1 waru*40 nezu*46@3','waru*46 nezu*56@2 pachi*3@4'),
 MW('kata*8 nezu*22@2','waru*14 kata*10@2','kata*16 nezu*24@3','kata*14 waru*18@2 pachi*2@4','kata*22 nezu*26@3 kin*1@4','kata*18 waru*24@2','daru*1@2 kata*24 nezu*24@4','kata*28 waru*22@3 pachi*3@4','kata*26 nezu*40@2 daru*1@5','kata*34 waru*28@3','kata*36 waru*30@2 daru*2@4'),
 MW('toge*10 nezu*20@2','waru*18 toge*12@2','toge*18 nezu*24@3','toge*16 waru*20@3','toge*24 nezu*28@2 kin*1@4','toge*20 waru*24@2 pachi*2@5','toge*30 nezu*30@3','daru*1@2 toge*26 waru*20@3','toge*34 nezu*36@2','toge*32 waru*30@3 kata*8@5','toge*40 nezu*40@2 daru*2@4'),
 MW('pachi*4 nezu*24@2','waru*20 pachi*5@2','pachi*7 nezu*26@2','pachi*6 waru*22@2 toge*8@4','pachi*9 nezu*30@2 kin*1@4','pachi*8 waru*28@2','pachi*11 nezu*32@2 kata*8@4','daru*1@1 pachi*10 waru*24@3','pachi*13 nezu*40@2','pachi*12 waru*34@2 toge*14@4','pachi*15 waru*36@2 daru*1@4'),
 MW('daru*1 nezu*24@2','waru*18 daru*1@2 kata*6@4','daru*2 nezu*28@2','daru*2 waru*22@2 toge*8@4','daru*3 nezu*30@2 kin*1@4','daru*2 pachi*5@2 waru*26@3','daru*4 nezu*34@2','daru*3 kata*16@2 waru*24@4','daru*4 toge*18@2 nezu*36@4','daru*5 waru*32@2','daru*6 nezu*50@2 pachi*7@4')
];
const CAS=[{n:'ネズミの お城',m:['nezu','waru']},{n:'つみきの お城',m:['kata','waru']},{n:'こまの お城',m:['toge','nezu']},{n:'パチンコの お城',m:['pachi','waru']},{n:'ダルマの お城',m:['daru','kata']}];
const GUARD=()=>MW('kata*12 pachi*5@1 waru*14@2')[0]; // 門が こわれた 時に お城から 出て くる
const LOOK0=()=>MW('nezu*12 waru*6')[0]; // さいしょから 門の 前に いる 見はり
// h てきの HP、a こうげき、G なみごとに 何ばい 強く なるか、z 弱い てきに かける、mon・shiro 門と お城の HP（h に かける）
const NH=[[27,16.5],[46,27.5],[82,44],[72,41],[100,53]];
const STAGES=NH.map(([h,a],i)=>({i,world:0,n:CAS[i].n,id:'1-'+(i+1),h,a,G:1.28,gap:13,z:{h:.19,a:.3,b:.2},W:NWS[i],guard:GUARD(),look:LOOK0(),boss:'boss1',mon:2200,shiro:5000,t:CAS[i].m}));
// ---- 6つ目から：国ごとに てき・門と お城の しかけが ちがう。5つごとに、お城の 後ろから 国の 王さま（nushi）が 出て くる
// しかけ：nami 大なみ、hou 大ほう、beta ベタベタ、naosu なおる お城、tou まもりの とう、warp ワープの あな。gm＝[門, お城]
const GIM={nami:{n:'大なみ',d:'光った 所に なみが 来て、おしもどされる'},hou:{n:'大ほう',d:'赤い わに 大きな 玉が 落ちて くる'},beta:{n:'ベタベタ',d:'ふむと 歩くのも こうげきも おそくなる'},naosu:{n:'なおる お城',d:'こうげきを やめると どんどん なおる'},tou:{n:'まもりの とう',d:'とうが ある 間、門や お城が かたい'},warp:{n:'ワープの あな',d:'とつぜん 後ろに てきが 出て くる'}};
// なみを 作る：m 多い てき [k, さいしょ, さいご]、s つぎの てき、x とくべつな なみ
const WV=(m,s,x={})=>MW(...Array.from({length:11},(_,j)=>{const u=j/10,n=q=>Math.round(q[1]+(q[2]-q[1])*u),z=j%3===1,a=m[0]+'*'+n(m)+(z?'@2':''),b=s[0]+'*'+n(s)+(z?'':'@2');return(z?b+' '+a:a+' '+b)+(x[j]?' '+x[j]:'')}));
const EXT=[
 {n:'アヒルの お城',m:['ahi','awa'],gm:[['nami'],['nami']],W:WV(['ahi',26,58],['awa',5,20],{4:'kin*1@4',6:'kani*1@4',9:'kani*2@4'})},
 {n:'あわの お城',m:['awa','ahi'],gm:[['tou'],['tou']],W:WV(['awa',11,34],['ahi',16,40],{2:'pachi*2@4',4:'kin*1@4',7:'kani*2@3',9:'pachi*4@4'})},
 {n:'カニの お城',m:['kani','ahi'],gm:[['nami'],['nami','tou']],W:WV(['kani',1,8],['ahi',20,46],{4:'kin*1@4',5:'toge*10@4',8:'toge*18@4'})},
 {n:'ふんすいの お城',m:['pachi','awa'],gm:[['nami'],['nami','tou']],W:WV(['pachi',3,10],['awa',10,28],{3:'kani*1@4',4:'kin*1@4',6:'kani*2@4',9:'kani*3@4'})},
 {n:'おふろの 大きな お城',m:['kani','awa'],nushi:'boss3',gm:[['nami','tou'],['nami','tou']],W:WV(['awa',12,30],['ahi',18,40],{2:'kani*2@4',4:'kin*1@4 kani*2@3',6:'kani*4@3',8:'kani*5@3 pachi*3@5',10:'kani*7@3'})},
 {n:'クッキーの お城',m:['kuki','gumi'],gm:[['beta'],['beta']],W:WV(['kuki',28,62],['gumi',3,11],{4:'kin*1@4',7:'daru*1@3'})},
 {n:'グミの お城',m:['gumi','kuki'],gm:[['beta'],['naosu']],W:WV(['gumi',6,20],['kuki',18,40],{4:'kin*1@4',6:'ame*1@4',9:'ame*2@4'})},
 {n:'アメの お城',m:['ame','kuki'],gm:[['naosu'],['tou']],W:WV(['ame',1,5],['kuki',24,48],{2:'gumi*4@4',4:'kin*1@4',6:'gumi*7@4',9:'gumi*10@4'})},
 {n:'ドーナツの お城',m:['daru','ame'],gm:[['beta'],['beta','naosu']],W:WV(['daru',1,5],['kuki',24,50],{1:'ame*1@4',4:'kin*1@4 ame*2@5',7:'ame*3@5',10:'ame*4@5'})},
 {n:'ケーキの お城',m:['gumi','ame'],nushi:'boss5',gm:[['beta','tou'],['beta']],W:WV(['gumi',7,20],['kuki',20,42],{2:'ame*2@4',4:'kin*1@4 daru*1@3',6:'ame*3@4 daru*1@3',8:'daru*3@3',10:'ame*5@4 daru*2@3'})},
 {n:'ロボの お城',m:['chiro','toge'],gm:[['hou'],['hou']],W:WV(['chiro',28,62],['toge',6,24],{4:'kin*1@4',6:'ufo*2@4',9:'ufo*4@4'})},
 {n:'UFOの お城',m:['ufo','chiro'],gm:[['warp'],['warp']],W:WV(['ufo',3,12],['chiro',22,46],{4:'kin*1@4',7:'kage*1@3',9:'kage*2@3'})},
 {n:'かげの お城',m:['kage','waru'],gm:[['warp'],['warp','tou']],W:WV(['kage',1,6],['waru',20,44],{2:'chiro*14@4',4:'kin*1@4',6:'chiro*24@4',9:'ufo*4@4'})},
 {n:'ロケットの お城',m:['ufo','kage'],gm:[['hou','tou'],['hou','warp']],W:WV(['ufo',4,11],['chiro',22,46],{1:'kage*1@4',4:'kin*1@4 kage*2@5',7:'kage*3@4',10:'kage*4@4'})},
 {n:'星空の お城',m:['kage','ufo'],nushi:'boss7',gm:[['hou','tou'],['warp','tou']],W:WV(['chiro',26,54],['ufo',3,9],{2:'kage*2@4',4:'kin*1@4 kage*2@3',6:'kage*3@3 pachi*4@5',8:'kage*4@3',10:'kage*5@3 daru*2@4'})}
];
const EH=[[194,101],[236,123],[242,126],[238,124],[375,195],[451,235],[455,237],[286,149],[370,192],[531,276],[595,309],[589,306],[559,291],[531,276],[687,357]];
EXT.forEach((q,j)=>{const i=j+5,w=1+(j/5|0),z=['ahi','kuki','chiro'][w-1],[h,a]=EH[j];CAS.push({n:q.n,m:q.m});STAGES.push({i,world:w,n:q.n,id:(w+1)+'-'+(j%5+1),h,a,G:1.28,gap:13,z:{h:.19,a:.3,b:.2},W:q.W,guard:MW([z+'*18 awa*6@1',z+'*18 gumi*4@1',z+'*18 ufo*2@1'][w-1])[0],look:MW(z+'*12 '+['awa*3','gumi*2','toge*4'][w-1])[0],boss:'boss'+(w*2),nushi:q.nushi,zk:z,gm:q.gm,mon:2200,shiro:5000,t:q.m})});
// 編成：隊長は LEADN人まで（0人でも よい）、兵隊は FORMN くみ。隊長の 席が あくと、1つに つき 1くみ 多く つれて いける
const LEADN=2,FORMN=10,KMAX=6; // KMAX＝1しゅるいの さい高の くみ数
const formCap=n=>FORMN+(LEADN-n);
// 隊長の 号令：戦場に いる 間、兵隊が 強くなる。atk こうげき、hp、far うつ兵隊、near 前の 兵隊、hl なおす力、bk もどる 早さ
const AURAS={tsumiki:{n:'みんな いくよ！',t:'兵隊 みんなの こうげき ＋20%',atk:1.2},taiko:{n:'どっしり！',t:'兵隊 みんなの HP ＋25%',hp:1.25},ahiru:{n:'ねらえー！',t:'うつ 兵隊の こうげき ＋35%',far:1.35},orugoru:{n:'いやしの 歌',t:'なおす力 ＋60%。みんなの HPが 少しずつ もどる',hl:1.6,rg:.012},kaiju:{n:'おせおせー！',t:'前で 戦う 兵隊の こうげき ＋35%',near:1.35},hajime:{n:'だいじょうぶ',t:'まとめて 出げきが 3わり 早くなる',bk:.7}};
const SYN=[1,1,1.08,1.18,1.3,1.45],synN=L=>new Set(L.map(k=>TOY[k].tp)).size; // 何しゅるい いっしょだと、兵隊の HPと こうげきが 何ばいか
const PAIRUP=1.5; // なかよしコンビの 2人だと、号令の ききめが 1.5ばい
// きょうか：ガチャで 同じ 子が 出ると 1つ 上がる。レアは 早く 止まり、ウルトラレアは おそいが 一番 のびる
const CMAX=[0,6,5,4],CTEC=[0,2,1,1],CB=[1,1,1,1],CS=[1,1.08,1.13,1.2],SELN=100; // さい高・技を おぼえる 数・はじめの 強さ・1つごとの のび・えらべる までの 回数
const cMul=(k,c)=>CB[TOY[k].r]*Math.pow(CS[TOY[k].r],c||0);
// 国を 1つ こえると、レベルと きょうかの さい高が ふえる（eco.sync が 書きかえる）。CMAX0＝見た目の かわる だんかい
const CMAX0=[0,6,5,4],CMAXW=[[0,6,5,4],[0,8,6,5],[0,10,7,6],[0,12,8,7]],LMX={lv:40},LVW=[40,65,90,120];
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
const PAIRS=[['tsumiki','ahiru','はじめての なかま'],['taiko','orugoru','さいごの 一音'],['tsumiki','kaiju','ヒーローと あくやく'],['ahiru','kaiju','ほらふき 2人組'],['taiko','ahiru','ドンと ザブン'],['orugoru','kaiju','歌と ほのお']];
const pairOf=k=>PAIRS.filter(p=>p[0]===k||p[1]===k).map(p=>[p[0]===k?p[1]:p[0],p[2]]);
// お話で なかまに なる：ステージ i を はじめて クリアした あと
const JOINS={0:'rappa',1:'mahou'}; // お城 i を 落とすと、この 兵隊が 仲間に 入る
const GACHA_AT=0; // この ステージで さいしょの 戦いが おわると ガチャが 開く（勝っても 負けても）
if(typeof module!=='undefined')module.exports={OPEN,FW,GIM,EXT,CMAX0,CMAXW,LMX,LVW,RO,TPS,FREE,GOODX,GOODG,CAS,CMAX,CTEC,CB,CS,SELN,cMul,LEADN,FORMN,KMAX,formCap,AURAS,SYN,synN,PAIRUP,GATE,CASTLE,TIME,TBON,DY,MT,MW,ZAKO,RAR,TYPE,TGOOD,TBAD,TGUARD,TWEAK,TY_AT,beats,tyMul,ROLE,SK,TOYS,TOY,FORMS,maxRk,formOf,PAIRX,GDT,GDM,REV_N,FOES,FK,ULT,WORLDS,STAGES,mkRng,LVCAP,LVCAP4,RKC,rkMul,lvMul,lvCost,powOf,hpOf,dfOf,hlOf,BONDN,MAXBOND,PAIRS,pairOf,JOINS,GACHA_AT};
