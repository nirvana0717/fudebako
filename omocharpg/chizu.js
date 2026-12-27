// 地図・人・宝箱・てき・ガチャの 中身。1ますは 2×2（道は いつも 2ます＝4の はばより 広く）
'use strict';
// # さとうの かべ  T ブロッコリー  . 草マット  : ギンガムの 道  , 木の つくえ  ~ ハチミツの 川  = ウエハースの 橋  M マグカップ  K クッキーの 岩  H 家  C お城  W カップの 池  P おかの 花（通れる）
const MAPS={
machi:{name:'おもちゃばこの 町',song:'home',sky:'#f4c98a',rows:[
'#############',
'#HH.CCCCC.HH#',
'#HH.CCCCC.HH#',
'#...:::::...#',
'#.P..:::..P.#',
'#....WWW....#',
'#:::.WWW.:::#',
'#H.:.....:.H#',
'#H.:::::::.H#',
'#..P.:::.P..#',
'#....:::....#',
'#.P..:::..P.#',
'######:######'],
 start:[6,10],exits:[{c:[[6,12]],to:'daidokoro',at:[8,24],dir:PI}]},
daidokoro:{name:'台所の 国',song:'w2',sky:'#e8b877',rows:[
'###############',
'####,,,,,,,####',
'###,,,,,,,,,###',
'###,,,:::,,,###',
'###M,,:::,,M###',
'#####,:::,#####',
'#..T..:::..T..#',
'#.....:::.....#',
'#.P...:::::::.#',
'#T..T.....:::T#',
'~~~~~~~~~~==~~~',
'~~~~~~~~~~==~~~',
'#...::::::::.T#',
'#.P.:::T..P...#',
'#...:::..T....#',
'#T..:::.....K.#',
'#...:::::::...#',
'#K....T::::.P.#',
'###....:::..###',
'#....P.:::..T.#',
'#..:::::::....#',
'#..:::..P....K#',
'#T.:::::::..T.#',
'#...P.::::....#',
'#....T.:::.T..#',
'########:######'],
 start:[8,24],exits:[{c:[[8,25]],to:'machi',at:[6,11],dir:PI}]}
};
for(const k in MAPS){const m=MAPS[k];m.k=k;m.H=m.rows.length;m.W=m.rows[0].length}
const cellAt=(m,x,z)=>{const c=Math.floor(x/2),r=Math.floor(z/2);return r<0||c<0||r>=m.H||c>=m.W?'#':m.rows[r][c]};
const SOLID='#~MKHCW'; // T は 丸で あたる
const ctr=(c,r)=>[c*2+1,r*2+1];

// ---------- なかま。ro：n 近く、f 遠く、h 回ふく
const FR={
 ken:{n:'けん兵',ro:'n',atk:9,iv:1.0,sp:4.6,say:['おなか すいた〜','どこまでも ついて いくよ！','きょうも いい 天気！']},
 tate:{n:'たて兵',ro:'n',atk:6,iv:1.1,sp:4.0,hp:22,say:['うしろは まかせろ！','ころばない ように ね','たて、おもい〜']},
 yumi:{n:'ゆみ兵',ro:'f',atk:8,iv:1.35,sp:4,rg:5.2,say:['いい ながめ〜','あっちに なにか ある？','まってよ〜']},
 rappa:{n:'ラッパ兵',ro:'h',atk:3,iv:2.6,sp:4,rg:9,heal:5,say:['パッパラパ〜♪','ドンドコ ドン♪','うたって いこう！']},
 dora:{n:'たいこ兵',ro:'n',atk:7,iv:1.1,sp:4.2,say:['トントコ トン♪','あしなみ そろえて！','パンケーキ 食べたい…']},
 nabe:{n:'おなべ兵',ro:'n',atk:16,iv:1.5,sp:3.8,hp:26,t:'nabe',say:['ごはんは まだかな','おなべ、にあう？','いい においが する！']},
 mahou:{n:'まほう兵',ro:'f',atk:15,iv:1.7,sp:3.8,rg:5.6,t:'mahou',say:['キラキラ〜！','ちちんぷいぷい！','ほしが 見える かな']},
 ahiru:{n:'アヒル',ro:'f',atk:15,iv:1.5,sp:4,rg:5.2,hp:15,t:'mizu',big:1,say:['グワッ♪','およぎたいなあ','ぼうし、にあう？']}
};
const START=['ken','tate','rappa','yumi','dora'];

// ---------- てき。wk：にがてな 子
const EN={
 nezu:{n:'ぜんまいネズミ',src:'nezu',s:1.55,hp:105,atk:2.7,iv:1.3,sp:3.6,ex:4,co:5,wk:'ken'},
 satou:{n:'ぷんぷん ざとう',src:'satou',s:1.35,hp:155,atk:3.4,iv:1.6,sp:2.6,ex:6,co:7,wk:'mizu',big:{k:'don',t:1.7,e:6.5,d:16,n:'とびはねる'}},
 kuki:{n:'ガリガリ クッキー',src:'kuki',s:1.7,hp:300,atk:5.4,iv:1.8,sp:2.4,ex:10,co:12,wk:'nabe',big:{k:'don',t:1.7,e:7,d:25,n:'たおれこむ'}},
 waru:{n:'わるい兵',src:'waru',s:1.3,hp:240,atk:5.5,iv:1.3,sp:3.4,ex:10,co:13,wk:'mahou'},
 pot:{n:'ぷんぷんポット',src:'pot',s:1.45,hp:5400,atk:10,iv:1.9,sp:0,ex:120,co:200,wk:'mizu',boss:1,big:{k:'yuge',t:1.9,e:7.6,d:43,n:'ゆげを ためて いる'}}
};
// ---------- 台所の 人と 宝箱と てきの 場所（ますの 番号）
const EV={
machi:[
 {k:'npc',id:'tsumiki',m:'tsumiki',at:[7.6,9.3],n:'ツミキ',ry:-.5,talk:()=>!fl.start?null:fl.boss?['ポットが お茶を いれて くれるんだって！','みんなで いただきまーす！']:nLost()<3?['台所に まいごが あと '+(3-nLost())+'人 いるはず。','てきに さわると 戦いだよ。にげても だいじょうぶ！']:fl.pot1?['ポットは アツアツの ゆげを ためて から はきだすよ。','ためたら「ふせげ」だ！']:['まいごは みんな 見つかったね！','のこるは 台所の おくの ポットだ…！']},
 {k:'npc',id:'neko',m:'mokkin',at:[2.6,9.7],n:'もっきんネコ',ry:.4,talk:()=>['ポロロン♪','「ふせげ」が 大わざに ぴったり 合うと、てきは びっくりして 止まるニャ。']},
 {k:'npc',id:'kaiju',m:'kaiju',at:[3.3,3.6],n:'ガオすけ',ry:.3,talk:()=>['ガオー！ …って 言う 練習を してるの。','うしろから そーっと さわると、先に こうげき できるよ。']},
 {k:'npc',id:'usagi',m:'usagi',at:[9.6,3.6],n:'ぼうしウサギ',ry:-.3,talk:()=>['てきには にがてな 子が いるんだって。','黄色い 数字が 出たら、それが 大当たり！']},
 {k:'npc',id:'oru',m:'orugoru',at:[4.4,4.4],n:'オルゴール',ry:.5,talk:()=>fl.boss?['まあ、なんて いい かおり！','おどりたく なっちゃう♪']:['ポットさん、前は やさしかったのよ。','どうして おこって しまったのかしら…。']},
 {k:'npc',id:'dice',m:'dice',at:[9.7,9.8],n:'サイコロ',ry:-.4,talk:()=>['まけても、ひろった 物も レベルも なくならないよ。','だから 何回でも いこう！']},
 {k:'npc',id:'kuma2',m:'hajime',at:[1.6,7.3],n:'ねむりクマ',ry:.7,talk:()=>['ふわふわの ベッドだよ。','ぐっすり ねむって 元気に なってね。'],act:'neru',ic:'zzz'},
 {k:'npc',id:'crayon',m:'crayon',at:[11.0,7.4],n:'アメ屋の クレヨン',ry:-.7,talk:()=>['いらっしゃい！ あまーい アメだよ。'],act:'mise'},
 {k:'npc',id:'gacha',m:'gachaki',at:[8.9,6.2],n:'ガチャ',ry:-.3,act:'gacha',r:.8},
 {k:'npc',id:'potN',m:'potN',at:[4.0,6.5],n:'ポット',ry:.5,s:.72,r:.9,when:()=>fl.boss,talk:()=>['さっきは ごめんなさいね。','あたたかい お茶、いかが？ 元気に なるわよ。'],act:'neru'}],
daidokoro:[
 {k:'npc',id:'kanban',m:'kanban',at:[6.2,23.6],n:'立てふだ',r:.4,talk:()=>['「台所の 国」','むらさきの おもちゃに さわると 戦いに なります。さけて 通っても いいよ。']},
 {k:'npc',id:'kanban2',m:'kanban',at:[9.3,12.4],n:'立てふだ',r:.4,talk:()=>['「この先 ウエハースの 橋」','てきが 強く なります。レベル 5くらいが おすすめ。']},
 {k:'npc',id:'kanban3',m:'kanban',at:[5.4,6.6],n:'立てふだ',r:.4,talk:()=>['「ぷんぷんポットの 台」','アヒルが いると 心強いかも。レベル 8くらいが おすすめ。']},
 {k:'npc',id:'nabe',m:'nabe',at:[1.7,18.9],n:'おなべ兵',ry:.5,when:()=>!has('nabe'),lost:1,talk:()=>['ぐすん… ブロッコリーの 森で まよっちゃった…。','あっ、クマの 隊長！ むかえに 来て くれたの？'],act:'join',j:'nabe',bye:'ぼくの おなべ、クッキーも わっちゃうよ！'},
 {k:'npc',id:'mahou',m:'mahou',at:[12.2,13.6],n:'まほう兵',ry:-.4,when:()=>!has('mahou'),lost:1,talk:()=>fl.gmahou?['たすかったあ〜！ ネズミに かこまれて いたの。','おれいに、キラキラの まほうを 見せて あげる！']:['た、たすけて〜！','まわりの ネズミを おいはらって〜！'],act:()=>fl.gmahou?'join':null,j:'mahou',bye:'遠くから キラキラ こうげき するね！'},
 {k:'npc',id:'ahiru',m:'ahiruN',at:[2.0,8.7],n:'アヒル',ry:.4,when:()=>!has('ahiru'),lost:1,talk:()=>fl.boushi?['あっ、ぼくの ぼうし！ 見つけて くれたの？','ありがとう！ これで どこへでも 行けるよ！']:['グスン… だいじな ぼうしを なくしちゃった…。','川の むこうの どこかに ころがって いったの…。'],act:()=>fl.boushi?'join':null,j:'ahiru',bye:'アツアツの ゆげは、ぼくが 水で さますよ！'},
 {k:'cupD',at:[1.3,8.05]},
 {k:'box',id:'b1',at:[2.4,22.6],g:{co:60}},{k:'box',id:'b2',at:[13.4,20.4],g:{ame:2}},{k:'box',id:'b3',at:[1.6,13.4],g:{it:'suzu'}},
 {k:'box',id:'b4',at:[12.6,16.3],g:{co:120}},{k:'box',id:'b5',at:[12.6,6.9],g:{fl:'boushi',n:'水兵の ぼうし'},gold:1},{k:'box',id:'b6',at:[4.2,2.6],g:{ame:2}},{k:'box',id:'b7',at:[10.7,2.6],g:{co:150}},
 {k:'en',id:'e1',at:[5.0,20.6],g:['nezu','nezu'],lv:1},{k:'en',id:'e2',at:[9.6,19.2],g:['nezu','nezu','nezu'],lv:1},{k:'en',id:'e3',at:[10.5,22.6],g:['satou','satou'],lv:2},
 {k:'en',id:'e4',at:[4.6,17.0],g:['satou','nezu','nezu'],lv:2},{k:'en',id:'e5',at:[8.6,16.4],g:['satou','satou','satou'],lv:3},{k:'en',id:'e6',at:[3.0,13.8],g:['kuki','nezu','nezu'],lv:3},
 {k:'en',id:'g1',at:[11.1,14.1],g:['nezu','nezu','nezu','nezu'],lv:3,stay:1,once:'gmahou',when:()=>!fl.gmahou},
 {k:'en',id:'e7',at:[7.4,12.6],g:['kuki','satou'],lv:3},
 {k:'en',id:'e8',at:[11.4,8.6],g:['waru','waru','nezu'],lv:5},{k:'en',id:'e9',at:[4.4,7.4],g:['waru','satou','satou'],lv:6},{k:'en',id:'e10',at:[11.5,7.3],g:['kuki','kuki'],lv:6},{k:'en',id:'e11',at:[7.5,5.6],g:['waru','kuki','waru'],lv:7},
 {k:'en',id:'boss',at:[7.5,2.5],g:['pot'],lv:7,stay:1,once:'boss',when:()=>!fl.boss,big:1}]
};
const nLost=()=>['nabe','mahou','ahiru'].filter(k=>S.fr.includes(k)).length,has=k=>S.fr.includes(k);

// ---------- ガチャ（服と 持ち物）。a こうげき、h 元気、s 速さ、c 大当たり、m コイン、r 戦いの あとの 回ふく
const IT={
 kami:{n:'紙の ぼうし',sl:0,r:1,a:.05},donguri:{n:'どんぐり ぼうし',sl:0,r:1,h:.07},cook:{n:'コックの ぼうし',sl:0,r:2,a:.13},ohkan:{n:'王さまの かんむり',sl:0,r:3,a:.18,h:.12},
 furo:{n:'ふろしき マント',sl:1,r:1,h:.06},tento:{n:'てんとう虫の はね',sl:1,r:2,s:.14},niji:{n:'にじいろ マント',sl:1,r:3,a:.12,h:.18},
 suzu:{n:'コインの すず',sl:2,r:1,m:.25},ban:{n:'ばんそうこう',sl:2,r:1,rc:.12},megane:{n:'虫めがね',sl:2,r:2,c:.12},hoshi:{n:'ながれ星の かけら',sl:2,r:3,c:.14,s:.1}
};
const SLN=['ぼうし','せなか','もちもの'],RN=['','ノーマル','レア','スーパーレア'],RCOL=['','#6aa7e8','#f0a020','#e8508a'];
const GP=100,AP=30,PMAX=5;
const itEff=k=>{const i=IT[k],p=(S.it[k]||1)-1,o={};for(const q of['a','h','s','c','m','rc'])if(i[q])o[q]=i[q]*(1+.25*p);return o};
const effTx=k=>{const e=itEff(k),N={a:'こうげき',h:'元気',s:'速さ',c:'大当たり',m:'コイン',rc:'戦いの あと 回ふく'};return Object.keys(e).map(q=>N[q]+' +'+Math.round(e[q]*100)+'%').join('  ')};
const gear=()=>{const o={a:0,h:0,s:0,c:0,m:0,rc:0};for(const k of S.eq)if(k){const e=itEff(k);for(const q in e)o[q]+=e[q]}return o};
// ---------- 強さ
const LVX=n=>Math.round(20*Math.pow(1.42,n-1)); // n から n+1
const maxHp=()=>Math.round((70+S.fr.reduce((a,k)=>a+(FR[k].hp||14),0))*(1+.13*(S.lv-1))*(1+gear().h));
const atkMul=()=>(1+.15*(S.lv-1))*(1+gear().a);
const enMul=l=>1+.17*(l-1);
