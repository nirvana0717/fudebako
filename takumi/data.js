// 数字の もと：そうび・わざ・ステージ・めあて・きろく（セーブ）
'use strict';
const VER='0.2-1';
/* ---------- そうび ---------- r: 0 なみ 1 よし 2 すごい 3 でんせつ */
const RAR=[{n:'なみ',c:'#6d6458',b:'#ddd2b8'},{n:'よし',c:'#2a6496',b:'#c9dbe6'},{n:'すごい',c:'#c73420',b:'#f2cfc0'},{n:'でんせつ',c:'#b07c12',b:'#f6e0a0'}];
// ぶきの 種るい：w ふでの 太さ、ink 一ふでの 長さ、mul 強さ、crit 会心
const TY={
 ken:{n:'けん',w:31,ink:470,mul:1,crit:8,ogi:'いっせん',t:'ばらんすが よく、つかいやすい'},
 dai:{n:'大けん',w:46,ink:390,mul:1.4,crit:5,ogi:'大地わり',t:'太くて 重い 一げき'},
 futa:{n:'ふたご けん',w:29,ink:660,mul:.82,crit:18,cd:.1,ogi:'みだれぎり',t:'長く 走れて、会心が 出やすい'},
 yari:{n:'やり',w:27,ink:560,mul:1.08,crit:8,tip:130,ogi:'ながれぼし',t:'止まった先へ 光が つきぬける'},
 kama:{n:'かま',w:56,ink:370,mul:1.15,crit:6,drain:1,ogi:'つむじ風',t:'はばが 広く、たおすと 少し 回ふく'},
 fude:{n:'ふで',w:40,ink:540,mul:.95,crit:8,wave:1,ogi:'にじの えまき',t:'なぞった あとから 色の なみが 出る'}};
// el: 火 hi・かみなり kami・こおり koori・風 kaze・花 hana・やみ yami・光 hikari
const EL={hi:{c:'#e8582c',n:'火',t:'まわりも もえる'},kami:{c:'#e8b820',n:'かみなり',t:'近くの てきへ とびうつる'},koori:{c:'#4aa8d8',n:'こおり',t:'てきが おそくなる'},kaze:{c:'#4aa884',n:'風',t:'切った先へ 風が とぶ'},hana:{c:'#e27a9c',n:'花',t:'ときどき 体力が もどる'},yami:{c:'#7a52b0',n:'かげ',t:'弱った てきを 一げき'},hikari:{c:'#f0b428',n:'光',t:'会心が とても 強い'}};
const I=(id,n,r,sl,o,d)=>({id,n,r,sl,d,...o});
const ITEMS=[
 // ぶき
 I('w_ki','木の けん',0,'w',{at:10,wp:{ty:'ken',sh:'ki',bl:'#e2b878',ac:'#a5532f'}},'じいちゃんが けずって くれた けん。'),
 I('w_take','竹ぼうき やり',0,'w',{at:11,wp:{ty:'yari',sh:'sao',bl:'#a8b860',ac:'#6a8a3a'}},'そうじにも 使える。'),
 I('w_men','めんぼう',0,'w',{at:13,wp:{ty:'dai',sh:'bo',bl:'#e8cfa0',ac:'#a5532f'}},'パン屋の おばさんの おさがり。'),
 I('w_kama','草かり がま',0,'w',{at:11,wp:{ty:'kama',bl:'#dfe8ee',ac:'#a5532f'}},'畑で きたえた 切れあじ。'),
 I('w_hasa','工作 ばさみ',0,'w',{at:12,wp:{ty:'futa',bl:'#dfe8ee',ac:'#3a8ab8'}},'二つに 分ければ 二刀流。'),
 I('w_tetu','てつの けん',1,'w',{at:22,wp:{ty:'ken',bl:'#dfe8ee',ac:'#3a6ea5'}},'まっすぐで 正直な けん。'),
 I('w_kaze','かざきり',1,'w',{at:21,el:'kaze',wp:{ty:'ken',sh:'hi',bl:'#d4ecd8',ac:'#4aa884'}},'ふると 風の 音が する。'),
 I('w_iwa','いわくだき',1,'w',{at:25,wp:{ty:'dai',bl:'#b9b2a4',ac:'#7a6a55'}},'岩だって まっぷたつ。'),
 I('w_tuba','ふたご つばめ',1,'w',{at:22,wp:{ty:'futa',bl:'#cfe0f0',ac:'#28405f'}},'二本 そろって 空を とぶ。'),
 I('w_gin','銀の やり',1,'w',{at:23,wp:{ty:'yari',bl:'#f4f6f8',ac:'#3a6ea5'}},'はなれた てきにも とどく。'),
 I('w_raku','らくがき ふで',1,'w',{at:21,wp:{ty:'fude',bl:'#e2b878',ac:'#3a8ab8',tip:'#2f86c4'}},'かべに かいて おこられた。'),
 I('w_higu','ひぐれの けん',2,'w',{at:40,el:'hi',wp:{ty:'ken',sh:'hi',bl:'#ffd9a0',ac:'#d8432c'}},'夕日の 色が とじこめて ある。'),
 I('w_yuki','つらら ふたご',2,'w',{at:39,el:'koori',wp:{ty:'futa',bl:'#c4ecfa',ac:'#2f86c4'}},'さわると ひんやり。とけない。'),
 I('w_kami','かみなり丸',2,'w',{at:42,el:'kami',wp:{ty:'dai',bl:'#ffe98a',ac:'#c78a10'}},'ゴロゴロと うなる 大けん。'),
 I('w_kiba','くじらの きば',2,'w',{at:46,wp:{ty:'dai',sh:'kiba',bl:'#fbf6e6',ac:'#2a5fa8'}},'海の 力が ねむって いる。'),
 I('w_mika','みかづき がま',2,'w',{at:41,el:'yami',wp:{ty:'kama',bl:'#f6dc7a',ac:'#5b3f86'}},'月の 夜に よく 光る。'),
 I('w_haya','はやぶさの やり',2,'w',{at:41,el:'kaze',wp:{ty:'yari',bl:'#d4ecd8',ac:'#e0a63a'}},'つくより 先に 風が とどく。'),
 I('w_hana','花ふぶきの ふで',2,'w',{at:40,el:'hana',wp:{ty:'fude',bl:'#c9463a',ac:'#e2b93b',tip:'#e27a9c'}},'ひとふでごとに 花が ひらく。'),
 I('w_ake','あけぼの',3,'w',{at:68,el:'hikari',wp:{ty:'ken',sh:'hi',bl:'#fff6d0',ac:'#f0a020'}},'朝を つれて くると いわれる けん。'),
 I('w_hosi','ほしくだき',3,'w',{at:76,el:'kami',wp:{ty:'dai',bl:'#cfc4f6',ac:'#f0c030'}},'空から おちた ほしで できて いる。'),
 I('w_rai','風と かみなり',3,'w',{at:70,el:'kami',wp:{ty:'futa',bl:'#ffe98a',ac:'#4aa884'}},'けんかばかりの ふたごの けん。'),
 I('w_ryu','りゅうの ひげ',3,'w',{at:71,el:'hi',wp:{ty:'yari',bl:'#ffb890',ac:'#c73420'}},'りゅうが くれた 一本の ひげ。'),
 I('w_niji','にじの 大ふで',3,'w',{at:69,el:'hana',wp:{ty:'fude',bl:'#f4efe0',ac:'#f0c030',tip:'#e0452f'}},'世界に 色を ぬった 人の ふで。'),
 // あたま
 I('h_hachi','はちまき',0,'h',{df:4,hp:10,hat:{sh:'hachi',co:'#d8432c'}},'ぎゅっと しめて 気合いを 入れる。'),
 I('h_mugi','むぎわら ぼうし',0,'h',{df:3,hp:18,hat:{sh:'mugi',co:'#e8c860',ac:'#d8432c'}},'夏の においが する。'),
 I('h_nabe','おなべの かぶと',0,'h',{df:6,hp:4,hat:{sh:'nabe',co:'#a8b0b6'}},'ごはんの 前に 返しなさい。'),
 I('h_gog','ぼうけん ゴーグル',1,'h',{df:9,hp:20,ef:{crit:5},hat:{sh:'gog',co:'#8fd0e6',ac:'#d9a441'}},'よく 見えて、会心が 出やすい。'),
 I('h_neko','ねこみみ フード',1,'h',{df:8,hp:26,ef:{coin:12},hat:{sh:'neko',co:'#f0e2c4',ac:'#e27a9c'}},'コインの 音が よく 聞こえる。'),
 I('h_kabu','てつの かぶと',1,'h',{df:14,hp:14,hat:{sh:'kabuto',co:'#a3b2be',ac:'#d8432c'}},'はねかざりが じまん。'),
 I('h_mahou','まほうの ぼうし',1,'h',{df:7,hp:20,ef:{gauge:15},hat:{sh:'mahou',co:'#4b3f86',ac:'#f0c84a'}},'おうぎが 早く たまる。'),
 I('h_mushi','カブトムシの かぶと',2,'h',{df:24,hp:34,ef:{at:6},hat:{sh:'mushi',co:'#6a3f28'}},'森の 王さまの あかし。'),
 I('h_men','きつねの おめん',2,'h',{df:18,hp:40,ef:{crit:8},hat:{sh:'men',co:'#fbf3e2',ac:'#d8432c'}},'かぶると 足音が 消える。'),
 I('h_kai','海ぞくの ぼうし',2,'h',{df:20,hp:38,ef:{coin:22},hat:{sh:'kaizoku',co:'#28405f',ac:'#e6bd52'}},'おたからの においが わかる。'),
 I('h_hosi','ほしの かんむり',3,'h',{df:34,hp:70,ef:{exp:18,gauge:15},hat:{sh:'hoshi',co:'#f4cb4e',ac:'#e0452f'}},'ねがいごとが 三つ かなう・・かも。'),
 I('h_ryu','りゅうの つの',3,'h',{df:40,hp:60,ef:{at:12},hat:{sh:'ryu',co:'#3f7a63',ac:'#e6bd52'}},'つけると 声が 少し 大きくなる。'),
 // ふく
 I('c_nuno','いつもの ふく',0,'c',{df:4,hp:14,cl:{st:'nuno',co:'#2f7f8c',ac:'#f0d79a'}},'ひざに つぎあてが ある。'),
 I('c_gi','けいこぎ',0,'c',{df:5,hp:12,cl:{st:'gi',co:'#f2ead6'}},'せなかに 大きく「たくみ」。'),
 I('c_ame','あまガッパ',0,'c',{df:3,hp:24,cl:{st:'kappa',co:'#ecc64c',ac:'#c98f1c'}},'水たまりも こわくない。'),
 I('c_kawa','かわの よろい',1,'c',{df:13,hp:24,cl:{st:'plate',co:'#a8703f',ac:'#e2b878'}},'軽くて じょうぶ。'),
 I('c_umi','しましまの ふく',1,'c',{df:9,hp:36,ef:{ink:8},cl:{st:'shima',co:'#f4efe0',ac:'#3a6ea5'}},'一ふでが 少し 長くなる。'),
 I('c_hap','おまつり はっぴ',1,'c',{df:8,hp:28,ef:{gauge:12},cl:{st:'happi',co:'#b8372c',ac:'#f5dfae'}},'たいこの 音で 元気が 出る。'),
 I('c_mori','森の マント',1,'c',{df:10,hp:30,ef:{heal:1},cl:{st:'nuno',co:'#6a8a4a',ac:'#e8d9a0',cape:'#3f6a3a'}},'れんぞくで たおすと 回ふく。'),
 I('c_gin','銀の よろい',2,'c',{df:28,hp:48,cl:{st:'plate',co:'#c4d0d8',ac:'#d8a53a',cape:'#2a5fa8'}},'ぴかぴかで 顔が うつる。'),
 I('c_hono','ほのおの コート',2,'c',{df:20,hp:54,ef:{at:8},cl:{st:'hono',co:'#a8321e',ac:'#f5b13a',cape:'#7c2418'}},'むねの おくが 熱くなる。'),
 I('c_usa','雪うさぎの コート',2,'c',{df:22,hp:70,ef:{ink:12},cl:{st:'fuwa',co:'#eef2f6',ac:'#ffffff'}},'ふわふわ。ころんでも いたくない。'),
 I('c_yoa','夜あけの マント',3,'c',{df:36,hp:100,ef:{gauge:20,crit:6},cl:{st:'star',co:'#2a2a5c',ac:'#ffe9a8',cape:'#e8703a'}},'うらがわに 朝やけが ある。'),
 I('c_ryu','りゅうの よろい',3,'c',{df:46,hp:90,ef:{at:10},cl:{st:'uroko',co:'#2f6b55',ac:'#e0b64a',cape:'#a8321e'}},'うろこが 風を はねかえす。'),
 // おまもり
 I('o_don','ぴかぴか どんぐり',0,'o',{hp:20,ic:'don'},'森で 一番の どんぐり。'),
 I('o_suzu','小さな すず',0,'o',{ef:{crit:4},ic:'suzu'},'ちりんと 鳴ると 目が さめる。'),
 I('o_bi','ビー玉',0,'o',{ef:{coin:8},ic:'bi'},'のぞくと 世界が さかさま。'),
 I('o_yotu','四つ葉',1,'o',{ef:{coin:12,exp:6},ic:'yotu'},'こはるが 見つけて くれた。'),
 I('o_hati','はちみつ びん',1,'o',{hp:24,ef:{heal:1},ic:'hati'},'つかれた 時に ひとなめ。'),
 I('o_kaza','かざぐるま',1,'o',{ef:{ink:12},ic:'kaza'},'くるくる 回ると 走りたくなる。'),
 I('o_te','赤い てぶくろ',1,'o',{ef:{at:7},ic:'te'},'にぎる手に 力が 入る。'),
 I('o_nek','まねきねこ',2,'o',{ef:{coin:30},ic:'nek'},'右手が ずっと 動いて いる。'),
 I('o_hota','ほたるの びん',2,'o',{ef:{gauge:25},ic:'hota'},'くらい道でも だいじょうぶ。'),
 I('o_kami','かみなり石',2,'o',{ef:{crit:10,at:5},ic:'kami'},'さわると かみの毛が 立つ。'),
 I('o_nik','古い 日記',2,'o',{ef:{exp:20},ic:'nik'},'だれかの 旅が 書いて ある。'),
 I('o_suna','時の すなどけい',3,'o',{hp:50,ef:{mik:1,crit:8},ic:'suna'},'「見切り」の 時間が 長くなる。'),
 I('o_naga','ながれぼし',3,'o',{ef:{at:18,exp:15},ic:'naga'},'手のひらで まだ 光って いる。')];
const IT={};ITEMS.forEach(i=>IT[i.id]=i);
const SLOT={w:'ぶき',h:'あたま',c:'ふく',o:'おまもり'};
const LVMAX=[10,15,20,30],KMAX=5;
const upCost=(it,l)=>Math.round((22+it.r*26)*Math.pow(l,1.35)/5)*5;
const EFN={at:['こうげき','%'],crit:['会心','%'],coin:['コイン','%'],exp:['けいけん','%'],gauge:['おうぎ','%'],ink:['ふでの 長さ','%'],heal:['れんぞくで 回ふく',''],mik:['見切りの 時間','長い']};
/* ---------- わざ（レベルで おぼえる） ---------- */
const SKILL=[
 {id:'maru',lv:2,n:'くるり ぎり',d:'走り終わりに、まわりを くるりと 切る。'},
 {id:'shib',lv:4,n:'色しぶき',d:'たおした てきから 色が はじけて、近くの てきにも 当たる。'},
 {id:'haya',lv:7,n:'はやての 足',d:'一ふでが 長くなり、すぐに また 走れる。'},
 {id:'mane',lv:10,n:'すみまるの まね',d:'すみまるが あとから 同じ道を 走って 切る。'},
 {id:'genk',lv:13,n:'元気の 風',d:'10れんぞくごとに 体力が 少し もどる。'},
 {id:'mik',lv:16,n:'見切りの なみ',d:'見切ると、まわりへ しょうげきが 走る。'},
 {id:'inaz',lv:20,n:'いなずま',d:'10れんぞくごとに かみなりが 4つ おちる。'},
 {id:'shi2',lv:24,n:'大しぶき',d:'色しぶきが 広く、強くなる。'},
 {id:'man2',lv:28,n:'すみまる ふたたび',d:'すみまるが 二回 まねを する。'},
 {id:'funb',lv:33,n:'ふんばり',d:'一回だけ、体力 1で ふみとどまる。'},
 {id:'hira',lv:38,n:'ひらめき',d:'おうぎが 早く たまる。'}];
/* ---------- ステージ ---------- */
const RN=6,SN=5,NST=RN*SN;
const STN=[['風の ない 朝','黒い 羽','止まった 風車','草の 海','おかの 上の かげ'],['まよいの 小道','ゼンマイの 音','ふくろうの 家','三時の 広場','大どけいの 下'],['すなの 足あと','ひきしおの 道','くじらの むね','ふね おき場','黒い しお'],['下り坂の 上','ちょうちん 通り','うらがえしの 店','祭りの あと','九つの 火'],['雪の 入り口','足あとの 先','こおった 湖','ほしの 見える 小屋','黒い 剣士'],['長い 橋','ねむらない ろうか','かがみの 間','月の 階だん','王の 間']];
const POOL=[['sumi','tori','nezu','sumi','baku','kasa'],['zen','sumi','tori','cho','baku','nezu','yoroi'],['kani','tobi','sumi','baku','cho','yoroi','kani'],['kasa','cho','nezu','tori','baku','yoroi','rousoku'],['yuki','rousoku','tobi','baku','yoroi','sumi','yuki'],['rousoku','yoroi','tori','baku','kasa','zen','cho','nezu']];
// 四つ目の ステージの 大物
const KING=[['nezu','ネズミ たいしょう'],['zen','大ゼンマイ'],['kani','ヨコアルキ王'],['kasa','カサの おやかた'],['yuki','ユキダルマ しょうぐん'],['yoroi','カラヨロイ たいちょう']];
const KAN=['一','二','三','四','五','六'];
const isUra=n=>n>=NST;
// てきの 強さの のび
const DIF=n=>{const m=n<NST?n:NST+(n-NST)*.9;return{hp:n<3?[.85,1.1,1.6][n]:1+m*.42,at:1+m*.4,xp:.62+m*.2,co:(1+m*.085)*.42}};
const REC=n=>Math.max(1,Math.round(1+n*(n<NST?1.02:.95)));
function mkStage(n){const u=n%NST,r=u/SN|0,i=u%SN,R=rng(n*97+13),boss=i===4,W=[],num=boss?3:4+(i>0)+(i>2?1:0)+(r>2?1:0);
  const pool=POOL[r].slice(0,r?undefined:2+i+(i>1?1:0)),pk=()=>pool[R()*pool.length|0];
  for(let w=0;w<num;w++){const gs=[],cnt=2+(w>0)+(w>2)+(r>0||i>2?1:0)+(r>2?1:0);for(let q=0;q<cnt;q++){const k=q===0&&w===0&&i<POOL[r].length?POOL[r][Math.min(i,pool.length-1)]:pk();const heavy=k==='yoroi'||k==='rousoku'||k==='yuki';gs.push({k,c:Math.round((heavy?3:6)+R()*3+r*.35+(k==='sumi'||k==='tobi'?2:0)),f:['line','ring','arc','two','mob','vee'][R()*6|0]})}
    if(w===num-1&&!boss){if(i===1)gs.push({k:'oosumi',c:1+(r>2),f:'mob'});if(i===2)gs.push({k:r?'goro':'oosumi',c:1,f:'mob'});if(i===3){gs.length=1;gs.unshift({k:'sumi',c:8+r,f:'ring'});gs.push({k:KING[r][0],c:1,f:'mob',king:1})}}
    if(w===1&&(i===0||R()<.3)&&!boss)gs.push({k:'neko',c:1,f:'mob'});W.push(gs)}
  // 大行進（むれが 横切る）と ごほうび（コインネコの むれ）
  if(i===1||i===3)W.splice(2,0,[{k:r===2||r===4?'tobi':r===3?'nezu':'sumi',c:34+r*3,f:'march'}]);if(i===2)W.splice(num-2,0,[{k:'neko',c:4+(r>2),f:'ring',bonus:1}]);
  return{n,r,i,boss,waves:W,ura:isUra(n),name:STN[r][i]}}
/* ---------- めあて ---------- p: ほしのかけら */
const GOAL=[
 ...[[50,1],[300,1],[1000,2],[3000,3],[7000,4],[15000,5]].map(([v,p])=>({id:'k'+v,t:`てきを ${v}体 たおす`,v,p,f:()=>S.kills})),
 ...[[20,1],[50,1],[100,2],[200,3],[400,4]].map(([v,p])=>({id:'c'+v,t:`${v}れんぞくを 決める`,v,p,f:()=>S.combo})),
 ...[[5,1],[12,2],[20,2],[30,3],[40,4],[50,5]].map(([v,p])=>({id:'l'+v,t:`レベル ${v}に なる`,v,p,f:()=>S.lv})),
 ...[[10,1],[100,2],[400,3]].map(([v,p])=>({id:'m'+v,t:`見切りを ${v}回 決める`,v,p,f:()=>S.mik})),
 ...[[10,1],[25,2],[40,3],[ITEMS.length,6]].map(([v,p])=>({id:'i'+v,t:`そうびを ${v}しゅ 集める`,v,p,f:()=>Object.keys(S.items).length})),
 ...[[15,2],[45,3],[90,5]].map(([v,p])=>({id:'s'+v,t:`ステージの ほしを ${v}こ 集める`,v,p,f:starSum})),
 ...[[5,2],[15,3],[30,4]].map(([v,p])=>({id:'e'+v,t:`むげんの 道で ${v}の 間へ 行く`,v,p,f:()=>S.endless})),
 {id:'u5',t:'そうびを レベル10に きたえる',v:10,p:2,f:()=>Math.max(0,...Object.values(S.items).map(i=>i.l))}];
/* ---------- きろく ---------- */
const KEY='takumi-save1';
const newSave=()=>({v:1,lv:1,exp:0,coin:0,star:0,items:{w_ki:{l:1,k:0},c_nuno:{l:1,k:0},h_hachi:{l:1,k:0}},eq:{w:'w_ki',h:'h_hachi',c:'c_nuno',o:null},st:{},max:0,kills:0,combo:0,mik:0,pity:0,pity2:0,pulls:0,goal:{},dex:{},ev:{},tut:{},snd:1,endless:0,time:0,free:0,ura:0});
let S=newSave(),hadSave=false;
const load=()=>{try{const j=JSON.parse(localStorage.getItem(KEY)||'null');if(j&&j.v){S={...newSave(),...j};for(const k in S.items)if(!IT[k])delete S.items[k];for(const s in S.eq)if(S.eq[s]&&!S.items[S.eq[s]])S.eq[s]=null;if(!S.eq.w)S.eq.w='w_ki';hadSave=true}}catch(e){}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));hadSave=true}catch(e){}};
function starSum(){return Object.values(S.st).reduce((a,b)=>a+[1,2,4].filter(k=>b&k).length,0)}
/* ---------- 強さの 計算 ---------- */
const need=l=>Math.round(26*Math.pow(l,1.32));
const LVCAP=60;
const itMul=(it,s)=>(1+.09*((s?s.l:1)-1))*(1+.12*(s?s.k:0));
const itStat=(it,s=S.items[it.id])=>{const m=itMul(it,s);return{at:Math.round((it.at||0)*m),df:Math.round((it.df||0)*m),hp:Math.round((it.hp||0)*m)}};
const has=id=>S.lv>=SKILL.find(s=>s.id===id).lv;
function calc(eq=S.eq,lv=S.lv){const o={hp:90+lv*11,at:9+lv*3,df:3+lv*1.6,ef:{at:0,crit:0,coin:0,exp:0,gauge:0,ink:0,heal:0,mik:0}};
  for(const s in eq){const it=eq[s]&&IT[eq[s]];if(!it)continue;const q=itStat(it);o.hp+=q.hp;o.at+=q.at;o.df+=q.df;const k=S.items[it.id]?S.items[it.id].k:0;for(const e in it.ef||{})o.ef[e]+=it.ef[e]*(e==='heal'||e==='mik'?1:1+.1*k)}
  const w=IT[eq.w],T=TY[w.wp.ty];o.ty=T;o.tk=w.wp.ty;o.el=w.el;o.at=Math.round(o.at*(1+o.ef.at/100));o.crit=T.crit+o.ef.crit;o.w=T.w;o.ink=T.ink*(1+o.ef.ink/100)*(lv>=7?1.18:1);o.hp=Math.round(o.hp);o.df=Math.round(o.df);o.pow=Math.round(o.at*T.mul*(1+o.crit/100)*2+o.df*1.6+o.hp*.35);return o}
const dmgIn=(a,df)=>Math.max(1,Math.round(a*a/(a+df*.62)));
const heroC=(eq=S.eq)=>({...CH.takumi,wp:IT[eq.w].wp,hat:eq.h?IT[eq.h].hat:null,cl:eq.c?IT[eq.c].cl:CH.takumi.cl});
/* ---------- ガチャ ---------- */
const BOX=[{id:'coin',n:'すみまるの ガチャ',cost:150,cur:'coin',rate:[60,30,8.5,1.5],pity:40},{id:'star',n:'ほしの ガチャ',cost:3,cur:'star',rate:[0,62,30,8],pity:20}];
function pull(b,sure){const B=BOX[b];let x=Math.random()*100,r=0;const rt=B.rate;while(r<3&&x>=rt[r]){x-=rt[r];r++}
  const pk=b?'pity2':'pity';S[pk]++;if(S[pk]>=B.pity)r=Math.max(r,b?3:2);if(sure)r=Math.max(r,1);if(r>=(b?3:2))S[pk]=0;S.pulls++;
  const L=ITEMS.filter(i=>i.r===r),un=L.filter(i=>!S.items[i.id]);const it=un.length&&Math.random()<.45?pick(un):pick(L);return give(it.id)}
function give(id){const it=IT[id],o=S.items[id];if(!o){S.items[id]={l:1,k:0,nw:1};return{it,nw:1}}if(o.k<KMAX){o.k++;return{it,k:o.k}}const c=[40,120,400,1500][it.r];S.coin+=c;return{it,c}}
const canPay=(b,m)=>S[BOX[b].cur]>=BOX[b].cost*m*(m===10?.9:1);
const payCost=(b,m)=>Math.round(BOX[b].cost*m*(m===10?.9:1));
