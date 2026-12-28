// 武器・防具・道具・ガチャの 物と、強さの 計算
'use strict';
// ききめの 名前。%つき
const EF={a:'こうげき',h:'元気',s:'こうげきの 速さ',c:'大当たり',m:'コイン',rc:'戦いの あと 回ふく',gs:'「まもり」が 長く つづく',gc:'「まもり」が 早く もどる',gr:'「合体わざ」が 早く たまる',cu:'「ナイス」で はねかえす',bo:'ボスに 強い',wk:'にがてを つくと もっと 強い',li:'1回だけ たおれずに ふんばる',st:'てきに 気づかれにくい',sp:'歩くのが 速い',ex:'けいけん',wz:'わざが 出やすい'};
// ---------- 武器：at こうげき、co お店の ねだん（なし＝宝箱など）、g クリアした 国の数、q ふしぎな 力
const WP={
w0:{n:'たいこの ばち',at:0,tx:'だれかが 大じに つかって いた ばち。'},
w1:{n:'わりばしの ぼう',at:3,co:60,g:0,tx:'パキッと わった ばかり。'},
w2:{n:'フォークの やり',at:6,q:{c:.05},tx:'3つの 先で チクチク チクッ。'},
w3:{n:'おたまの ハンマー',at:8,co:260,g:0,tx:'スープも すくえる べんりな 武器。'},
w4:{n:'はブラシの けん',at:12,co:340,g:1,tx:'みがいた あとは ミントの かおり。'},
w5:{n:'シャワーの ムチ',at:15,q:{wk:.15},tx:'ぐるんと 回すと 水が とびちる。'},
w6:{n:'くしの けん',at:18,co:600,g:1,q:{s:.04},tx:'ギザギザで からまない。'},
w7:{n:'スコップの 大けん',at:22,co:700,g:2,tx:'すな山も てきも ひとすくい。'},
w8:{n:'つるの ムチ',at:26,q:{s:.08},tx:'朝顔の つるは どこまでも のびる。'},
w9:{n:'ひまわりの ハンマー',at:30,co:950,g:2,tx:'たたくと たねが とびちる。'},
w10:{n:'えんぴつの やり',at:35,co:1050,g:3,tx:'先が 丸く なったら けずってね。'},
w11:{n:'じょうぎの 大けん',at:40,q:{c:.08},tx:'まちがいなく まっすぐ きれる。'},
w12:{n:'ハサミの 二刀',at:45,co:1400,g:3,tx:'チョキチョキ 2本で 1つ。'},
w13:{n:'ろうそくの つえ',at:50,co:1500,g:4,tx:'くらい 所も こわくない。'},
w14:{n:'ながれ星の けん',at:57,q:{bo:.1},tx:'ねがいごとを 3回 言うと 光る。'},
w15:{n:'金の ばち',at:72,q:{gr:.2,s:.05},tx:'みんなの 足音が きこえて くる ばち。'}
};
// ---------- 防具：df まもり
const AR={
a0:{n:'ボール紙の たて',df:0,tx:'マジックで 星を かいた。'},
a1:{n:'びんの ふた',df:2,co:50,g:0,tx:'くるくる 回すと すこし 楽しい。'},
a2:{n:'コースターの たて',df:4,tx:'コップの あとが もように 見える。'},
a3:{n:'なべの ふた',df:6,co:240,g:0,tx:'アツアツにも まけない。'},
a4:{n:'せっけんの たて',df:8,co:320,g:1,tx:'つるんと すべって よける。'},
a5:{n:'おふろの ふた',df:11,q:{h:.05},tx:'ポカポカが にげない。'},
a6:{n:'スポンジの たて',df:13,co:580,g:1,tx:'ふかふかで いたく ない。'},
a7:{n:'はっぱの たて',df:16,co:680,g:2,tx:'朝の しずくが きれい。'},
a8:{n:'れんがの たて',df:19,q:{gs:.1},tx:'ずっしり。うでが つかれる。'},
a9:{n:'カメの こうら',df:22,co:900,g:2,tx:'カメに かりた。あとで かえす。'},
a10:{n:'ノートの たて',df:25,co:1000,g:3,tx:'なまえを 書く 所が ある。'},
a11:{n:'図かんの たて',df:28,q:{ex:.08},tx:'ぶあつくて ためになる。'},
a12:{n:'アルバムの たて',df:32,co:1350,g:3,tx:'思い出は とても じょうぶ。'},
a13:{n:'時計の 文字ばん',df:36,co:1450,g:4,tx:'おやつの 時間が すぐ わかる。'},
a14:{n:'ぎんの おぼん',df:40,q:{cu:.4},tx:'こうげきも 光も はねかえす。'},
a15:{n:'お月さまの たて',df:52,q:{li:.3},tx:'やさしい 光が みんなを つつむ。'}
};
// ---------- 道具：b 戦いで つかえる、f 歩いて いる 時に つかえる、co ねだん、g 国の数
const DG={
ame:{n:'いちごアメ',b:1,f:1,co:30,g:0,tx:'元気が 45% 回ふく'},
melon:{n:'メロンアメ',b:1,f:1,co:90,g:1,tx:'元気が ぜんぶ 回ふく'},
ramune:{n:'ラムネ',b:1,co:60,g:0,tx:'「合体わざ」が すぐ つかえる'},
kosho:{n:'こしょう',b:1,co:70,g:0,tx:'てきが くしゃみで 止まる'},
hanabi:{n:'パチパチ花火',b:1,co:80,g:1,tx:'てき ぜんぶに ダメージ'},
hachi:{n:'はちみつ',b:1,co:100,g:2,tx:'12びょう こうげきが 強く なる'},
tape:{n:'ガムテープ',b:1,co:100,g:1,tx:'つぎの 大わざを 1回 ふせぐ'},
kemuri:{n:'けむり玉',f:1,co:50,g:0,tx:'少しの 間 てきに 見つからない'},
fue:{n:'かえりの ふえ',f:1,co:40,g:0,tx:'町へ すぐに 帰る'},
clover:{n:'四つばの クローバー',f:1,co:150,g:2,tx:'つぎの 戦いで コインと けいけんが 2ばい'},
cookie:{n:'けいけんクッキー',f:1,tx:'食べると けいけんが たまる。宝箱に だけ ある'},
medal:{n:'きらきらメダル',tx:'仲間 ひとりが しんか できる。「みんな」で つかう'},
k_cap:{n:'水兵の ぼうし',key:1,tx:'だれかの 大じな ぼうし'},
k_ari:{n:'角ざとう',key:1,tx:'小さな だれかが よろこぶ'},
k_kagi:{n:'日記の かぎ',key:1,tx:'本だなの どこかに 合う'},
k_neji:{n:'オルゴールの ねじ',key:1,tx:'回すと、なつかしい 曲が 鳴る'}
};
// ---------- うる。買う 時の 半分より 高く しない（買って 売って ふえない ように）。お店に ない 物は 強さから
const OMOK=['w0','a0','w15','a15','medal'],sellV=k=>{const o=WP[k]||AR[k]||DG[k];if(!o||o.key||OMOK.includes(k))return 0;return Math.floor((o.co?o.co/2:WP[k]?o.at*15:AR[k]?o.df*19:75)/5)*5};
const BIT=['ame','melon','ramune','kosho','hanabi','hachi','tape'],DMAX=2;
// ---------- ガチャ。sl 0 ぼうし 1 せなか 2 もちもの、r 1〜3、g クリアした 国の数で ふえる
const IT={
kami:{n:'紙の ぼうし',sl:0,r:1,a:.05},donguri:{n:'どんぐり ぼうし',sl:0,r:1,h:.07},baketsu:{n:'バケツの ぼうし',sl:0,r:1,g:1,gs:.15},cook:{n:'コックの ぼうし',sl:0,r:2,a:.1},
kaeru:{n:'カエルの ぼうし',sl:0,r:2,sp:.18,st:.25},hachimaki:{n:'ねじり はちまき',sl:0,r:2,g:1,bo:.15},ohkan:{n:'王さまの かんむり',sl:0,r:3,a:.12,h:.1},majo:{n:'まじょの ぼうし',sl:0,r:3,g:2,wz:.4,a:.05},
furo:{n:'ふろしき マント',sl:1,r:1,h:.07},ryukku:{n:'リュック',sl:1,r:1,m:.2},taoru:{n:'タオルの マント',sl:1,r:1,g:1,rc:.1},tento:{n:'てんとう虫の はね',sl:1,r:2,s:.12},
zenmai:{n:'大きな ゼンマイ',sl:1,r:2,g:2,gr:.3},niji:{n:'にじいろ マント',sl:1,r:3,a:.09,h:.13},tsubasa:{n:'天使の はね',sl:1,r:3,g:1,li:.35},hane:{n:'ちょうの はね',sl:1,r:3,g:3,s:.12,wk:.2},
suzu:{n:'コインの すず',sl:2,r:1,m:.25},ban:{n:'ばんそうこう',sl:2,r:1,rc:.12},bidama:{n:'ビー玉',sl:2,r:1,g:2,a:.04,c:.05},megane:{n:'虫めがね',sl:2,r:2,c:.12},
tokei:{n:'目ざまし時計',sl:2,r:2,g:1,gc:.22},ehon:{n:'小さな 絵本',sl:2,r:2,g:3,ex:.2},hoshi:{n:'ながれ星の かけら',sl:2,r:3,c:.12,s:.08},kagami:{n:'まほうの かがみ',sl:2,r:3,g:2,cu:.8}
};
const SLN=['ぶき','ぼうぐ','ぼうし','せなか','もちもの'],RN=['','ノーマル','レア','スーパーレア'],RCOL=['','#6aa7e8','#f0a020','#e8508a'],GP=100,PMAX=5;
const nClr=()=>KUNI.filter(k=>fl['c_'+k]).length;
const itOpen=k=>(IT[k].g||0)<=nClr();
const itEff=(k,p=(S.it[k]||1)-1)=>{const i=IT[k],o={};for(const q in EF)if(i[q])o[q]=i[q]*(1+.25*p);return o};
const effTx=o=>Object.keys(o).map(q=>EF[q]+' +'+Math.round(o[q]*100)+'%').join('、');
// 今の そうびの 合計
const gearOf=eq=>{const o={at:0,df:0};for(const q in EF)o[q]=0;const ad=e=>{for(const q in e)o[q]+=e[q]};const w=WP[eq[0]],a=AR[eq[1]];if(w){o.at=w.at;ad(w.q||{})}if(a){o.df=a.df;ad(a.q||{})}for(const k of eq.slice(2))if(k&&IT[k])ad(itEff(k));return o};
const gear=()=>gearOf(S.eq);
// ---------- 強さ：画面にも この 数字を 出す
const LVM=40,LVX=n=>Math.round(20*Math.pow(1.26,n-1)); // n から n+1
const powBase=(lv,at)=>10+2.2*(lv-1)+at,defBase=(lv,df)=>10+1.6*(lv-1)+df;
const pow=(g=gear())=>powBase(S.lv,g.at)*(1+g.a),dfn=(g=gear())=>defBase(S.lv,g.df);
const hpBase=(L,lv)=>(70+L.reduce((a,f)=>a+(f.hp||14),0))*(1+.12*(lv-1));
const maxHp=(g=gear())=>Math.round(hpBase(S.fr.map(FD),S.lv)*(1+g.h));
// いちばん いい 物を えらぶ（おまかせ）
const score=e=>{const W={a:3,h:2,s:3,c:2,m:.5,rc:1.2,gs:.8,gc:.8,gr:.8,cu:.5,bo:1.2,wk:.8,li:1.2,st:.2,sp:.2,ex:.6,wz:.8};let n=0;for(const q in e)n+=(W[q]||0)*e[q];return n};
const omakase=()=>{const b=(L,f)=>L.reduce((a,k)=>a&&f(a)>=f(k)?a:k,null),e=[b(S.wp,k=>WP[k].at),b(S.ar,k=>AR[k].df)];for(let s=0;s<3;s++)e.push(b(Object.keys(S.it).filter(k=>IT[k].sl===s),k=>score(itEff(k))));return e};
