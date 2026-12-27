// よふかし！おもちゃ隊「5れつ」お試し版：数字の もと（おもちゃ・あくむ・ステージ）。画面なし（node）でも 動く
'use strict';
const RAR=[{n:'どうぐ',c:'#7fb6d9'},{n:'レア',c:'#3f8cff'},{n:'スーパーレア',c:'#ffb52e'},{n:'ウルトラレア',c:'#ff5fa8'}];
// タイプ：0 かちかち → 1 ふわふわ → 2 ぴかぴか → 0 かちかち（じゃんけんの ように 回る）
const TYPE=[{n:'かちかち',c:'#c8793a',d:'#7a3f12'},{n:'ふわふわ',c:'#ff8fc0',d:'#b23a72'},{n:'ぴかぴか',c:'#ffd02e',d:'#a86a06'}];
const TGOOD=1.5,TBAD=.7,TGUARD=.75,TWEAK=1.25; // こうげきが 効く・効きにくい、受ける ダメージが へる・ふえる
const beats=(a,b)=>(a+1)%3===b; // a は b に 強い
const tyMul=(a,b)=>beats(a,b)?TGOOD:beats(b,a)?TBAD:1;
// やくわり
const ROLE={u:{n:'うける',t:'前で うける'},s:{n:'うつ',t:'後ろから うつ'},h:{n:'なおす',t:'HPを なおす'}};
// ひっさつの 種類
const SK={atk:{n:'全体 こうげき',c:'#ff6a3a'},one:{n:'大きな 一発',c:'#ff9a2a'},gd:{n:'みんなの 守り',c:'#3f8cff'},hl:{n:'全体 回ふく',c:'#2fae55'},rv:{n:'ふっかつ',c:'#b45ae0'}};
// ty タイプ / ro やくわり / hp 体力 / df 防御力（受ける ダメージから 引く） / dmg こうげき / cd 間かく / rg 前へ とどく マス / ln 横へ とどく 列（0＝自分の列だけ） / hl なおす 力 / sup ひっさつが たまる 秒 / sk ひっさつの 種類
const TOYS=[
 {k:'tsumiki',n:'ツミキ',f:'つみきの へいたい',main:1,r:1,cost:50,ty:0,ro:'s',hp:140,df:3,dmg:15,cd:.55,rg:4.2,ln:1,sup:36,sk:'atk',d:'つみきを どんどん なげる。となりの 列にも とどく。',sn:'つみき なだれ',sd:'つみきが ふりそそぎ、てき ぜんぶに 当たる。'},
 {k:'ahiru',n:'ガア船長',f:'おふろの アヒル',main:1,r:1,cost:60,ty:1,ro:'s',hp:150,df:4,dmg:5,cd:.3,rg:2.9,ln:1,sup:38,sk:'atk',d:'水でっぽうで 3つの 列を まとめて ぬらし、おそくする。',sn:'おふろの 大つなみ',sd:'大なみが てき ぜんぶを 後ろへ おしもどす。'},
 {k:'taiko',n:'ドン',f:'太この クマ',main:1,r:1,cost:70,ty:1,ro:'u',hp:450,df:20,dmg:17,cd:1.05,rg:1.5,ln:1,ar:1,sup:40,sk:'gd',d:'大きな 体で うけとめて、太この 音で まわりを こうげき。',sn:'まもりの たいこ',sd:'8びょうの 間、みんなの 受ける ダメージが 半分より 少なくなる。'},
 {k:'orugoru',n:'メロディ',f:'オルゴールの ひめ',main:1,r:1,cost:70,ty:0,ro:'h',hp:145,df:3,dmg:4,cd:.5,rg:2.2,ln:1,ar:1,hl:16,hc:1.5,sup:44,sk:'hl',d:'歌で となりの 子 みんなの HPを 少しずつ なおす。近くの てきは おそくなる。',sn:'いやしの オルゴール',sd:'みんなの HPを まとめて 半分 なおす。'},
 {k:'bikkuri',n:'ビックル',f:'びっくりばこ',r:1,cost:70,ty:0,ro:'u',hp:390,df:19,dmg:18,cd:1.4,rg:1.6,ln:0,sup:28,sk:'one',d:'がんじょうな 箱で うけとめる。グローブで てきを おしもどす。',sn:'メガトン びっくり',sd:'いちばん 近くまで 来た てきの まわりに、大きな グローブを 落とす。'},
 {k:'robo',n:'ガンテツ',f:'ブリキの ロボット',r:2,cost:115,ty:2,ro:'u',hp:600,df:30,dmg:6,cd:2.8,rg:3.4,ln:0,sup:40,sk:'gd',d:'ブリキの 体は とても かたい。目の ビームで 自分の 列を てらす。',sn:'てっぺき バリア',sd:'8びょうの 間、みんなの 受ける ダメージが 半分より 少なくなる。'},
 {k:'king',n:'キング・テディ',f:'高い たなの 王さま',r:3,cost:150,ty:1,ro:'u',hp:620,df:24,dmg:28,cd:1.7,rg:1.4,ln:1,ar:1,sup:44,sk:'atk',d:'王さまの ジャンプで じしん。まわりの てきが しびれる。',sn:'百ばい キング',sd:'大きな じしんで てき ぜんぶを しびれさせる。'},
 {k:'kendama',n:'けんだま先生',f:'むかしの けんだま',r:1,cost:75,ty:0,ro:'s',hp:95,df:2,dmg:23,cd:1.1,rg:4.6,ln:0,sup:30,sk:'one',d:'玉が 自分の 列を まっすぐ のびて もどる。ならんだ てき ぜんぶに 当たる。',sn:'世界 一周',sd:'いちばん 近くまで 来た てきの まわりを、大きな 玉が ぐるぐる 回る。'},
 {k:'hikouki',n:'かみひこうき隊',f:'3まいの 紙',r:1,cost:90,ty:1,ro:'s',hp:70,df:1,dmg:9,cd:.95,rg:5.2,ln:4,sup:42,sk:'atk',d:'どの 列の てきも おいかける。空の てきも とくい。',sn:'100れん フライト',sd:'ひこうきの むれが、てき ぜんぶへ 飛んで いく。'},
 {k:'roketto',n:'ロケットきょうだい',f:'2本の ロケット',r:1,cost:95,ty:2,ro:'s',hp:80,df:2,dmg:25,cd:1.9,rg:5.4,ln:1,sup:42,sk:'atk',d:'遠くの むれに ロケットを うちこみ、まとめて ドカン。',sn:'きょうだい 大花火',sd:'たくさんの ロケットが、てき ぜんぶへ ふりそそぐ。'},
 {k:'shabon',n:'シャボンちゃん',f:'シャボン玉の ボトル',r:1,cost:80,ty:1,ro:'h',hp:110,df:2,dmg:10,cd:2.2,rg:4,ln:1,hl:28,hc:2,sup:44,sk:'hl',d:'となりで いちばん けがを した 子を なおす。あわで てきを 止める。',sn:'いやしの あわあわ',sd:'みんなの HPを まとめて 4わり なおし、てきを 少しの 間 止める。'},
 {k:'usagi',n:'ラビ',f:'手品の ウサギ',r:2,cost:110,ty:2,ro:'h',hp:115,df:2,dmg:20,cd:1.6,rg:5,ln:1,hl:22,hc:2.4,far:1,sup:46,sk:'rv',d:'どこに いる 子でも なおせる。まほうの 玉で こうげきも する。',sn:'ふっかつ マジック',sd:'さいごに たおれた 3人が、強くした 分も そのままで 元の マスに もどる。'}
];
const TOY={};TOYS.forEach((t,i)=>{t.i=i;t.tr={};TOY[t.k]=t});
const FORMS={tsumiki:{1:{n:'つみきの へいたい'}},ahiru:{1:{n:'おふろの 船長'}},taiko:{1:{n:'太この クマ'}},orugoru:{1:{n:'オルゴールの ひめ'}}};
const formOf=k=>TOY[k];
const AURA=1.5,AURAX=1.2,AURAU=.05; // メインの となりの サブは こうげきが 強くなる
const COPY=.3; // 同じ サブを もう 1人 おく たびに ふえる でんち
const INC=8; // 1びょうに たまる でんち
const GDT=8,GDM=.42; // みんなの 守り：びょう・受ける ダメージの ばいりつ
const HOME_T=22,LOCK_T=14,REV_N=3; // たおれた メインが もどる・サブの カードが 休む びょう、ふっかつする 人数
// hp / sp はやさ / b もらえる でんち / r 大きさ / ty タイプ / at こうげき / ac こうげきの 間かく
const FOES={
 moya:{n:'モヤモヤ',ty:1,hp:22,sp:0.8,b:3,iv:1.1,r:.3,at:13,ac:1.2,d:'どこにでも いる ふつうの あくむ。'},
 chibi:{n:'チビモヤ',ty:1,hp:9,sp:1.05,b:1,iv:.3,r:.2,at:8,ac:.9,d:'すごい数で おしよせる。まとめて やっつけよう。'},
 pon:{n:'ポンポン',ty:1,hp:46,sp:0.68,b:4,iv:1.6,r:.36,at:16,ac:1.3,split:4,d:'たおすと チビモヤに 分かれる。'},
 fuwa:{n:'フワリ',ty:1,hp:24,sp:0.72,b:4,iv:1.1,r:.28,fly:1,at:0,ac:9,d:'空を とんで、うける子の 上を こえて いく。うつ子で 落とそう。'},
 kabuto:{n:'カブリン',ty:0,hp:44,sp:0.62,b:5,iv:1.5,r:.33,ar:4,at:19,ac:1.4,d:'かたい つみきを かぶっている。弱い こうげきは へる。'},
 iwa:{n:'ドッシリ',ty:0,hp:230,sp:0.44,b:14,iv:3,r:.46,dm:3,ar:2,at:44,ac:2.1,d:'大きくて とても タフ。うける子も あぶない。'},
 hayate:{n:'ハヤテ',ty:2,hp:16,sp:1.7,b:3,iv:.7,r:.24,at:11,ac:.8,d:'とても 足が 早い。あいた 列を かけぬける。'},
 nemuri:{n:'ネムラセ',ty:2,hp:56,sp:0.6,b:6,iv:1.8,r:.34,at:22,ac:2.3,far:3.4,d:'はなれた 所から 玉を なげて、後ろの 子を ねらう。'},
 kin:{n:'キンピカ',ty:2,hp:60,sp:1,b:12,iv:1,r:.28,coin:8,at:6,ac:1.2,d:'たおすと ネジを 落とす。にがしても 平気。'},
 boss1:{n:'モヤモヤ大王',ty:1,hp:1500,sp:.3,b:60,iv:1,r:.95,dm:10,boss:1,spawn:'chibi',at:46,ac:2.2,slam:62,d:'3つの 列を ふさぐ 大きな ぬし。力を ためて、全体 こうげきを して くる。'}
};
const FK=Object.keys(FOES);
// 5つの 列（左から 1〜5）。奥 y=-1 から まっすぐ 手前へ。y=6〜8 の 3だんが おく マス
const NL=5,LX=1,RY=6,RN=3;
const MAP={p:Array.from({length:NL},(_,i)=>[[LX+i,-1],[LX+i,9]]),m:Array.from({length:10},(_,y)=>y>=RY&&y<RY+RN?'.ooooo.':'.......')};
const WORLDS=[{n:'5れつの 戦い',k:'w0'}];
// なみ：「あくむ+数/列」。列を 書かないと 5つの 列に ちらばる
const MC={m:'moya',c:'chibi',p:'pon',f:'fuwa',k:'kabuto',i:'iwa',h:'hayate',n:'nemuri',g:'kin',B:'boss1'};
const wave=s=>{let del=0;return s.split(' ').map(q=>{const[,c,n,,l]=/^([a-zA-Z])(\d*)(\/(\d+))?$/.exec(q),k=MC[c],N=+n||1,f=FOES[k];const g={k,n:N,iv:f.iv,del,ln:l?[...l].map(v=>v-1):null};del+=f.boss?1:Math.min(4,1+N*f.iv*.35);return g})};
// h あくむの 体力・a あくむの こうげき
const STAGES=[
 {n:'5つの 列を 守ろう',h:4,a:2,bat:170,gap:14,tip:'前に「うける子」、後ろに「うつ子」',
  w:['m3/324','m6/234','m7 c5','m8 c12','m11 c16 m4']},
 {n:'たおれても もう一度',h:5.8,a:3.6,bat:190,gap:14,tip:'「なおす子」が いると、長く 守れる',
  w:['m6/234','c16 m5','p2/24 m7','c24 p3 g1','i2/24 m9 c12','c30 p5 m12 i2/24']},
 {n:'かたい あたま',h:5.5,a:3.1,bat:210,gap:15,tip:'空を とぶ あくむは、「うつ子」で 落とそう',
  w:['k4/2341','k5 f4','i1/3 k6','f8 k6 g1','i2/24 k8','f9 k9 i2/15']},
 {n:'光の かけっこ',h:2.8,a:2,bat:220,gap:15,tip:'後ろの 子が ねらわれる。なおす子を わすれずに',
  w:['h7','n2/24 h8','h12 n3/153','k5 n3 g1','h18 n4','n5 k5 h12','h24 n6 i2/24']},
 {n:'大王の 大こうげき',h:3.1,a:2.1,bat:250,gap:16,tip:'大王が 力を ためたら、「みんなの 守り」の 出番',
  w:['m9 h5','k7 c18','n4 p4 h8','f9 k6 c20 g1','i3/241 n3 h9','m16 k7 f7','B/3 h12 k6 n4']}
];
STAGES.forEach((s,i)=>{s.i=i;s.world=0;s.map=MAP;s.id='お試し '+(i+1);s.W=s.w.map(wave);s.boss=s.w.some(q=>q.includes('B'))?'boss1':'';s.t=[...new Set(s.W.flat().map(g=>g.k))].filter(k=>k!=='kin'&&k!=='boss1');
 // どの タイプが 多いか（体力で 数える）
 const c=[0,0,0];for(const g of s.W.flat())if(g.k!=='kin')c[FOES[g.k].ty]+=g.n*FOES[g.k].hp*(FOES[g.k].boss?.25:1);const T=c.reduce((a,b)=>a+b);s.ty=c.map((v,j)=>[v/T,j]).filter(([v])=>v>=.3).sort((a,b)=>b[0]-a[0]).map(q=>q[1])});
const PARTY=5;
const LVCAP=[0,12,18,25],LVCAP4=LVCAP;
const rkMul=()=>1;
const lvMul=lv=>1+.09*(lv-1);
const lvCost=lv=>8+lv*6;
const powOf=m=>lvMul(m.lv);
// 育つと こうげき・HP・防御力の 3つが のびる
const hpOf=m=>TOY[m.k].hp*lvMul(m.lv),dfOf=m=>TOY[m.k].df*(1+.06*(m.lv-1)),hlOf=m=>(TOY[m.k].hl||0)*lvMul(m.lv);
// たたかいの 中の パワーアップ（4だんかい）：こうげき・HP・防御力
const UPC=[0,1.2,1.9,2.8,4],UPM=[1,1.5,2.2,3.2,4.6],UPH=[1,1.4,1.9,2.6,3.6],UPD=[1,1.25,1.55,1.9,2.4],MAXUP=4;
if(typeof module!=='undefined')module.exports={INC,RAR,TYPE,TGOOD,TBAD,TGUARD,TWEAK,beats,tyMul,ROLE,SK,TOYS,TOY,FORMS,formOf,AURA,AURAX,AURAU,COPY,GDT,GDM,HOME_T,LOCK_T,REV_N,FOES,FK,NL,LX,RY,RN,MAP,WORLDS,STAGES,PARTY,LVCAP,LVCAP4,rkMul,lvMul,lvCost,powOf,hpOf,dfOf,hlOf,UPC,UPM,UPH,UPD,MAXUP};
