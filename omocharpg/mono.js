// 武器・防具・道具・ガチャの 物と、強さの 計算
'use strict';
// ききめの 名前。%つき
const EF={a:'こうげき',h:'元気',s:'こうげきの 速さ',c:'大当たり',m:'コイン',rc:'戦いの あと 回ふく',gs:'「まもり」が 長く つづく',gc:'「まもり」が 早く もどる',gr:'「合体わざ」が 早く たまる',cu:'「ナイス」で はねかえす',bo:'ボスに 強い',wk:'にがてを つくと もっと 強い',li:'1回だけ たおれずに ふんばる',st:'てきに 気づかれにくい',sp:'歩くのが 速い',ex:'けいけん',wz:'わざが 出やすい'};
// ---------- 武器：at こうげき、co お店の ねだん（なし＝宝箱など）、g クリアした 国の数、q ふしぎな 力
const WP={
w0:{n:'たいこの ばち',at:0,tx:'だれかが 大じに つかって いた ばち。'},
w1:{n:'わりばしの ぼう',at:3,co:60,g:0,tx:'パキッと わった ばかり。'},
w2:{n:'かみなり フォーク',at:5,q:{c:.05},fx:'kami',tx:'3つの 先から ビリビリッ。'},
w3:{n:'おたまの ハンマー',at:8,co:260,g:0,tx:'スープも すくえる べんりな 武器。'},
w4:{n:'はブラシの けん',at:12,co:340,g:1,tx:'みがいた あとは ミントの かおり。'},
w5:{n:'シャワーの ムチ',at:15,q:{wk:.15},fx:'nami',tx:'ぐるんと 回すと 水が とびちる。'},
w6:{n:'くしの けん',at:18,co:600,g:1,q:{s:.04},tx:'ギザギザで からまない。'},
w7:{n:'スコップの 大けん',at:22,co:700,g:2,tx:'すな山も てきも ひとすくい。'},
w8:{n:'つるの ムチ',at:26,q:{s:.08},tx:'朝顔の つるは どこまでも のびる。'},
w9:{n:'ひまわりの ハンマー',at:30,co:950,g:2,tx:'たたくと たねが とびちる。'},
w10:{n:'えんぴつの やり',at:35,co:1050,g:3,tx:'先が 丸く なったら けずってね。'},
w11:{n:'じょうぎの 大けん',at:40,q:{c:.08},tx:'まちがいなく まっすぐ きれる。'},
w12:{n:'ハサミの 二刀',at:45,co:1400,g:3,tx:'チョキチョキ 2本で 1つ。'},
w13:{n:'ろうそくの つえ',at:50,co:1500,g:4,tx:'くらい 所も こわくない。'},
w14:{n:'ながれ星の けん',at:57,q:{bo:.1},tx:'ねがいごとを 3回 言うと 光る。'},
w15:{n:'金の ばち',at:72,q:{gr:.2,s:.05},tx:'みんなの 足音が きこえて くる ばち。'},
w16:{n:'ほのおの フライパン',at:7,q:{wk:.1},fx:'hi',tx:'いつでも アツアツ。目玉やきも やける。'},
w17:{n:'うつしみの スプーン',at:8,q:{gr:.1},fx:'bun',tx:'のぞくと、もうひとりの 自分が 手を ふる。'},
w18:{n:'ドスンの のばしぼう',at:6,q:{bo:.08},fx:'jishin',tx:'ひとふりで 台所じゅうが ゆれる。'},
w19:{n:'カチコチ アイス',at:9,q:{c:.06},fx:'koori',tx:'夏でも とけない ふしぎな アイス。'}
};
// ---------- 防具：df まもり
const AR={
a0:{n:'ボール紙の たて',df:0,tx:'マジックで 星を かいた。'},
a1:{n:'びんの ふた',df:2,co:50,g:0,tx:'くるくる 回すと すこし 楽しい。'},
a2:{n:'くるくる コースター',df:4,fx:'mawaru',tx:'みんなの まわりを くるくる 回って くれる。'},
a3:{n:'なべの ふた',df:6,co:240,g:0,tx:'アツアツにも まけない。'},
a4:{n:'せっけんの たて',df:8,co:320,g:1,tx:'つるんと すべって よける。'},
a5:{n:'おふろの ふた',df:11,q:{h:.05},fx:'poka',tx:'ポカポカが にげない。'},
a6:{n:'スポンジの たて',df:13,co:580,g:1,tx:'ふかふかで いたく ない。'},
a7:{n:'はっぱの たて',df:16,co:680,g:2,tx:'朝の しずくが きれい。'},
a8:{n:'れんがの たて',df:19,q:{gs:.1},tx:'ずっしり。うでが つかれる。'},
a9:{n:'カメの こうら',df:22,co:900,g:2,tx:'カメに かりた。あとで かえす。'},
a10:{n:'ノートの たて',df:25,co:1000,g:3,tx:'なまえを 書く 所が ある。'},
a11:{n:'図かんの たて',df:28,q:{ex:.08},tx:'ぶあつくて ためになる。'},
a12:{n:'アルバムの たて',df:32,co:1350,g:3,tx:'思い出は とても じょうぶ。'},
a13:{n:'時計の 文字ばん',df:36,co:1450,g:4,tx:'おやつの 時間が すぐ わかる。'},
a14:{n:'ぎんの おぼん',df:40,q:{cu:.4},tx:'こうげきも 光も はねかえす。'},
a15:{n:'お月さまの たて',df:52,q:{li:.3},tx:'やさしい 光が みんなを つつむ。'},
a16:{n:'あわあわの たて',df:5,q:{h:.04},fx:'awa',tx:'あわだて器で 作った、大きな しゃぼんの かべ。'},
a17:{n:'ほかほか なべつかみ',df:6,q:{gs:.08},fx:'heart',tx:'さわると、心まで あったかく なる。'}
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
m1:{n:'きらきら ビーズ',mt:1,tx:'そうびを 強くする 素材。どの てきも おとす'},
m2:{n:'こんぺいとう',mt:1,tx:'そうびを 強くする 素材。強い てきや 宝箱に ある'},
m3:{n:'星の しずく',mt:1,tx:'そうびを 強くする めずらしい 素材。ボスや 親分、かくし部屋に ある'},
medal:{n:'きらきらメダル',tx:'仲間 ひとりが しんか できる。「みんな」で つかう'},
k_cap:{n:'水兵の ぼうし',key:1,tx:'だれかの 大じな ぼうし'},
k_ari:{n:'角ざとう',key:1,tx:'小さな だれかが よろこぶ'},
k_kagi:{n:'日記の かぎ',key:1,tx:'本だなの どこかに 合う'},
k_neji:{n:'オルゴールの ねじ',key:1,tx:'回すと、なつかしい 曲が 鳴る'}
};
// ---------- うる。買う 時の 半分より 高く しない（買って 売って ふえない ように）。お店に ない 物は 強さから
const OMOK=['w0','a0','w15','a15','medal'],sellV=k=>{const o=WP[k]||AR[k]||DG[k];if(!o||o.key||o.mt||isTk(k)||OMOK.includes(k))return 0;return Math.floor((o.co?o.co/2:WP[k]?o.at*15:AR[k]?o.df*19:75)/5)*5};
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
// 仲間だけが 着る 物（sl 3）
Object.assign(IT,{ribon:{n:'大きな リボン',sl:3,r:1},neku:{n:'ちょうネクタイ',sl:3,r:1},mafu:{n:'しましま マフラー',sl:3,r:1},epu:{n:'ひらひら エプロン',sl:3,r:2},gurasa:{n:'星の サングラス',sl:3,r:2},hana:{n:'お花の かんむり',sl:3,r:2},hiro:{n:'ヒーローの マント',sl:3,r:3},wakka:{n:'天使の わっか',sl:3,r:3}});
const SLN=['ぶき','ぼうぐ','ぼうし','せなか','もちもの','仲間の 服'],RN=['','ノーマル','レア','スーパーレア'],RCOL=['','#6aa7e8','#f0a020','#e8508a'],GP=100,PMAX=5;
const nClr=()=>KUNI.filter(k=>fl['c_'+k]).length;
const itOpen=k=>(IT[k].g||0)<=nClr();
const itEff=(k,p=(S.it[k]||1)-1)=>{const i=IT[k],o={};for(const q in EF)if(i[q])o[q]=i[q]*(1+.25*p);return o};
const effTx=o=>Object.keys(o).map(q=>EF[q]+' +'+Math.round(o[q]*100)+'%').join('、');
// 今の そうびの 合計
const gearOf=eq=>{const o={at:0,df:0};for(const q in EF)o[q]=0;const ad=e=>{for(const q in e)o[q]+=e[q]};const w=WP[eq[0]],a=AR[eq[1]];if(w){o.at=eqV(eq[0]);ad(w.q||{});o.wf=w.fx;o.wu=upL(eq[0])}if(a){o.df=eqV(eq[1]);ad(a.q||{});o.af=a.fx;o.au=upL(eq[1])}for(const k of eq.slice(2))if(k&&IT[k])ad(itEff(k));return o};
const gear=()=>gearOf(S.eq);
// ---------- 強さ：画面にも この 数字を 出す
const LVM=40,LVX=n=>Math.round(20*Math.pow(1.26,n-1)); // n から n+1
const powBase=(lv,at)=>10+2.2*(lv-1)+at,defBase=(lv,df)=>10+1.6*(lv-1)+df;
const pow=(g=gear())=>powBase(S.lv,g.at)*(1+g.a),dfn=(g=gear())=>defBase(S.lv,g.df);
// 今の 強さ：仲間の 力も 入れた 数。歩く 画面・ノート・戦いで 同じ 数を 出す（戦いの はじめの atk()・def() と 同じ 式）
const tuyo=(G=gear())=>{let dm=1,all=0,m=0;for(const k of['kuma',...S.fr]){const p=FD(k).p;if(p.dm)dm*=p.dm;all+=p.all||0;if(KM[k]==='m')m++}return{p:Math.round(pow(G)*(1+all)),d:Math.round(dfn(G)/Math.max(.62,dm)/(1-.03*m)/(G.af==='mawaru'?1-fxN('mawaru',G.au):1))}};
const hpBase=(L,lv)=>(70+L.reduce((a,f)=>a+(f.hp||14),0))*(1+.12*(lv-1));
const maxHp=(g=gear())=>Math.round(hpBase(S.fr.map(FD),S.lv)*(1+g.h));
// いちばん いい 物を えらぶ（おまかせ）
const score=e=>{const W={a:3,h:2,s:3,c:2,m:.5,rc:1.2,gs:.8,gc:.8,gr:.8,cu:.5,bo:1.2,wk:.8,li:1.2,st:.2,sp:.2,ex:.6,wz:.8};let n=0;for(const q in e)n+=(W[q]||0)*e[q];return n};
const omakase=()=>{const b=(L,f)=>L.reduce((a,k)=>a&&f(a)>=f(k)?a:k,null),e=[b(S.wp,k=>eqV(k)+(WP[k].fx?3+eqV(k)*.12:0)),b(S.ar,k=>eqV(k)+(AR[k].fx?3+eqV(k)*.12:0))];for(let s=0;s<3;s++)e.push(b(Object.keys(S.it).filter(k=>IT[k].sl===s),k=>score(itEff(k))));return e};

// ---------- 宝箱の とくべつな 装備と、強くする
// 目に 見える 力（戦いで はたらく。強くすると 力も のびる）
const FXT={kami:['いなずま','たたくと、いなずまが まわりの てきへ とびうつる'],hi:['火を まとう','みんなが ほのおを まとい、当てた てきが もえる'],bun:['仲間が 分身','戦いの はじめに、仲間の 分身が あらわれる'],jishin:['大じしん','ときどき 地面が ゆれて、てき ぜんぶが ひっくりかえる'],tsuru:['つるつる ころばせ','たたくと、てきが つるんと すべって ころぶ'],tuta:['つるで しばる','つるが のびて、まわりの てきを ぐるぐる まきに する'],hati:['ハチの 応えん','ハチが つぎつぎに とんで いって、チクッと さす'],massu:['まっすぐ ぎり','長い じょうぎが、1れつの てきを まとめて ズバッと きる'],sumi:['すみ とばし','すみを あびた てきは、前が 見えなくて こうげきが 弱く なる'],yomu:['弱点を 見やぶる','図かんが てきの 弱点を 見つける。ねらうと 大ダメージ'],kabe:['れんがの かべ','大きな こうげきを、かべが うけとめる。少し たつと また 使える'],nami:['大なみ','大きな なみが ザバーンと おしよせて、てきを おしもどす'],nagare:['ながれ星','空から 星が ふりそそぐ。当たると 合体わざも 早く たまる'],toki:['時間 ゆっくり','時計の 力で、てき みんなの うごきが しばらく おそく なる'],hane:['はねかえす','大きな こうげきを おぼんで うけて、てきに はねかえす'],poka:['ぽかぽか','ゆげに つつまれて、元気が 少しずつ もどる'],koori:['カチコチ','てきを 氷に とじこめて、動けなく する'],mawaru:['くるくる まもり','コースターが みんなの まわりを 回って、ダメージを へらす'],awa:['大きな あわ','大きな あわが、こうげきを なん回か はじいて くれる'],heart:['ほかほか','「まもり」が うまく きまると、元気が もどる']};
// お店で 買えず、宝箱で 見つける 装備（ばちと たて、おしまいの ごほうびは べつ）
const TK0=['w0','a0'],isTk=k=>!!(WP[k]||AR[k])&&!(WP[k]||AR[k]).co&&!TK0.includes(k);
// 強さの めやす C[だんかい]：その 時の お店の 物に 追いこされない
const UPC=[0,3,6,10,16,22,29,36,43,50,57,66,76],upL=k=>S&&S.up&&S.up[k]|0,upMx=()=>fl.end?20:Math.min(12,2+2*nClr());
const upV=(k,u)=>{const o=WP[k]||AR[k],b=WP[k]?o.at:o.df,m=WP[k]?1:.76;if(!u)return b;const c=u<=12?UPC[u]:76+(u-12)*1.6;return Math.round(Math.max(b+u*(b<50?1.5:.9),c*m+(b<20?b*.5:0)))};
const isW=k=>!!WP[k],eqV=k=>upV(k,upL(k));
// いる 物：[コイン, ビーズ, こんぺいとう, しずく]
const upC=u=>[[40,2,0,0],[70,4,1,0],[120,5,2,0],[170,6,3,0],[240,8,3,1],[320,9,4,1],[420,10,5,1],[520,12,6,1],[640,13,6,2],[760,14,7,2],[900,16,8,2],[1050,18,9,3]][u]||[1200,20,10,3];
const upOk=k=>{const u=upL(k),c=upC(u);return isTk(k)&&u<upMx()&&S.co>=c[0]&&(S.du.m1|0)>=c[1]&&(S.du.m2|0)>=c[2]&&(S.du.m3|0)>=c[3]};
function kitae(k){if(!upOk(k))return 0;const c=upC(upL(k));S.co-=c[0];S.du.m1=(S.du.m1|0)-c[1];S.du.m2=(S.du.m2|0)-c[2];S.du.m3=(S.du.m3|0)-c[3];S.up[k]=upL(k)+1;wear();save();return 1}
const nmU=k=>monoDef(k).n+(upL(k)?' +'+upL(k):'');
// 力の 大きさ（だんかい u）
const fxN=(f,u)=>({kami:.8+.07*u,hi:.10+.012*u,bun:Math.min(6,2+(u/4|0)),jishin:.95+.09*u,koori:1.3+.06*u,mawaru:.08+.006*u,awa:3+(u/3|0),heart:.1+.006*u,tsuru:.62+.055*u,nami:.95+.085*u,tuta:1.5+.07*u,hati:.32+.026*u,massu:1.0+.09*u,sumi:.9+.08*u,yomu:.3+.022*u,nagare:1.05+.095*u,toki:2.4+.1*u,hane:1.5+.14*u,kabe:Math.max(8,17-.6*u),poka:.02+.0016*u}[f]);
const fxS=(f,u)=>({kami:'いなずまの 強さ '+Math.round(100*fxN(f,u)),hi:'ほのおの 強さ '+Math.round(1000*fxN(f,u)),bun:'分身 '+fxN(f,u)+'人',tsuru:'ころばせる 強さ '+Math.round(100*fxN(f,u)),tuta:'しばる 時間 '+fxN(f,u).toFixed(1)+'びょう',hati:'ハチの 強さ '+Math.round(100*fxN(f,u)),massu:'じょうぎの 強さ '+Math.round(100*fxN(f,u)),sumi:'すみの 強さ '+Math.round(100*fxN(f,u)),yomu:'弱点への ダメージ +'+Math.round(100*fxN(f,u))+'％',nagare:'ながれ星の 強さ '+Math.round(100*fxN(f,u)),toki:'おそく なる 時間 '+fxN(f,u).toFixed(1)+'びょう',hane:'はねかえす 強さ '+Math.round(100*fxN(f,u)),kabe:'また 使えるまで '+fxN(f,u).toFixed(0)+'びょう',nami:'なみの 強さ '+Math.round(100*fxN(f,u)),poka:'回ふく '+(100*fxN(f,u)).toFixed(1)+'％',jishin:'ゆれの 強さ '+Math.round(100*fxN(f,u)),koori:'こおる 時間 '+fxN(f,u).toFixed(1)+'びょう',mawaru:'ダメージ −'+Math.round(100*fxN(f,u))+'％',awa:'はじく 数 '+fxN(f,u)+'回',heart:'元気 +'+Math.round(100*fxN(f,u))+'％'}[f]);
// ---------- 着せかえ：1人に 1つ。その子の とくいな ことが のびる。ぴったりの 組み合わせは 1.5ばい
const PITA={ken:['hiro'],rappa:['tsubasa'],tate:['ban'],yumi:['megane'],dora:['hachimaki'],nabe:['cook'],ahiru:['kaeru'],awahei:['taoru','epu'],kaizoku:['furo'],jishaku:['bidama'],mahou:['majo'],kiba:['suzu','hana'],buriki:['baketsu'],kaiju:['mafu'],heli:['tento'],koma:['kami'],kuru:['ohkan'],robo:['zenmai'],crayon:['niji'],dice:['kagami','gurasa'],kikansha:['ryukku'],uchu:['hoshi'],snow:['tokei','ribon'],usagi:['hane','neku'],dragon:['ehon'],hajime:['wakka']};
const pita=(f,k)=>(PITA[f]||[]).includes(k),fkU=(f,k)=>[0,.16,.28,.45][IT[k].r]*(1+.2*((S.it[k]||1)-1))*(pita(f,k)?1.5:1);
const fkOf=f=>S.fk&&S.fk[f]&&S.it[S.fk[f]]?S.fk[f]:null;
// 着た 時の 力（もとの 力を うつして のばす）
const FKC={};
function kiseD(f,d){const k=fkOf(f);if(!k)return d;const u=fkU(f,k),id=d.m+k+(S.it[k]|0);if(FKC[id])return FKC[id];const w={...d.w},p={...d.p},o={...d,w,p};if(d.atk)o.atk=d.atk*(1+u*(d.ro==='h'?.3:.4));if(d.heal)o.heal=d.heal*(1+u);if(w.r)w.r*=1+u*.35;if(w.m)w.m=w.k==='buff'?1+(w.m-1)*(1+u):w.m*(1+u*.5);if(w.s)w.s*=1+u*.6;for(const q in p)if(q==='dm'||q==='slow')p[q]=1-(1-p[q])*(1+u);else if(q!=='duck'&&q!=='sneak')p[q]*=1+u;return FKC[id]=o}
// ことば：なにが のびるか
const tokuT=d=>d.heal?'回ふく':d.p.dm?'みんなを まもる 力':d.p.gr?'合体わざの たまる 早さ':d.p.co?'コインを ふやす 力':d.p.slow?'てきを おそくする 力':d.p.cr?'大当たり':d.w.k==='buff'?'おうえんの 強さ':d.w.k==='stun'?'てきを 止める 時間':d.w.k==='area'?'「'+d.w.n+'」の 広さ':'「'+d.w.n+'」の 強さ';
const kiseT=(f,k)=>tokuT(FD0(f))+' +'+Math.round(100*fkU(f,k))+'％';
// だれが 着て いるか（1つの 物は 1人だけ）
const whoFk=k=>S.eq.includes(k)?'kuma':Object.keys(S.fk||{}).find(f=>S.fk[f]===k)||null;
function kiseru1(f,k){if(k){const w=whoFk(k);if(w==='kuma')S.eq[S.eq.indexOf(k)]=null;else if(w)delete S.fk[w];if(S.fk[f]===k)delete S.fk[f];else S.fk[f]=k}else delete S.fk[f];wear();save()}
// おまかせ：ぴったりから、のこりは めずらしい じゅんに
function fukuOma(){const F=S.fr.slice(),L=Object.keys(S.it).filter(k=>!S.eq.includes(k)).sort((a,b)=>IT[b].r-IT[a].r||S.it[b]-S.it[a]);S.fk={};for(const f of F){const k=(PITA[f]||[]).filter(k=>L.includes(k)).sort((a,b)=>fkU(f,b)-fkU(f,a))[0];if(k){S.fk[f]=k;L.splice(L.indexOf(k),1)}}for(const f of[...F].sort((a,b)=>dpsOf(FD0(b))-dpsOf(FD0(a)))){if(S.fk[f]||!L.length)continue;S.fk[f]=L.shift()}wear();save()}
