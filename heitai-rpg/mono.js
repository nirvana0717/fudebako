// 武器・防具・道具・ガチャの 物と、強さの 計算
'use strict';
// ききめの 名前。%つき
const EF={a:'こうげき',h:'元気',s:'こうげきの 速さ',c:'大当たり',m:'コイン',rc:'戦いの あと 回ふく',gs:'「まもり」が 長く つづく',gc:'「まもり」が 早く もどる',gr:'「合体わざ」が 早く たまる',cu:'「ナイス」で はねかえす',bo:'ボスに 強い',wk:'にがてを つくと もっと 強い',li:'1回だけ たおれずに ふんばる',st:'てきに 気づかれにくい',sp:'歩くのが 速い',ex:'けいけん',wz:'わざが 出やすい'};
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
m1:{n:'きらきら ビーズ',mt:1,tx:'隊を きたえる 素材。どの てきも おとす'},
m2:{n:'こんぺいとう',mt:1,tx:'隊を きたえる 素材。強い てきや 宝箱に ある'},
m3:{n:'星の しずく',mt:1,tx:'隊を きたえる めずらしい 素材。ボスや 親分、かくし部屋に ある'},
medal:{n:'きらきらメダル',tx:'仲間 ひとりが しんか できる。「みんな」で つかう'},
k_cap:{n:'水兵の ぼうし',key:1,tx:'だれかの 大じな ぼうし'},
k_ari:{n:'角ざとう',key:1,tx:'小さな だれかが よろこぶ'},
k_kagi:{n:'日記の かぎ',key:1,tx:'本だなの どこかに 合う'},
k_neji:{n:'オルゴールの ねじ',key:1,tx:'回すと、なつかしい 曲が 鳴る'}
};
// ---------- うる：道具だけ。買う 時の 半分（買って 売って ふえない ように）
const sellV=k=>{const o=DG[k];if(!o||o.key||o.mt||k==='medal')return 0;return Math.floor((o.co?o.co/2:75)/5)*5};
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
const SLN=['ぶき','ぼうぐ','ぼうし','せなか','もちもの','仲間の 服','おそろい'],RN=['','ノーマル','レア','スーパーレア','ウルトラレア'],RCOL=['','#6aa7e8','#f0a020','#e8508a','#8a4ae0'],GP=100,PMAX=5;
const nClr=()=>KUNI.filter(k=>fl['c_'+k]).length;
const itOpen=k=>!IT[k].ng&&(IT[k].g||0)<=nClr();
const itEff=(k,p=(S.it[k]||1)-1)=>{const i=IT[k],o={};for(const q in EF)if(i[q])o[q]=i[q]*(1+.25*p);return o};
const effTx=o=>Object.keys(o).map(q=>EF[q]+' +'+Math.round(o[q]*100)+'%').join('、');
// 今の そうびの 合計
const gearOf=eq=>{const o={at:0,df:0};for(const q in EF)o[q]=0;const ad=e=>{for(const q in e)o[q]+=e[q]};for(const f of BKL)if(bkOn(f)){o.at+=BK[f].at||0;o.df+=BK[f].df||0}o.at+=kuA(S.ku);o.df+=kuD(S.ku);for(const k of eq.slice(2))if(k&&IT[k])ad(itEff(k));{const t=taiEff();if(t)ad(t)}return o};
const gear=()=>gearOf(S.eq);
// ---------- 強さ：画面にも この 数字を 出す
const LVM=50,LVX=n=>Math.round(20*Math.pow(1.26,n-1)); // n から n+1
const powBase=(lv,at)=>10+2.2*(lv-1)+at,defBase=(lv,df)=>10+1.6*(lv-1)+df;
// 第2章の ゴールの あと：レベル44から 上は、1つ 上がる たびに ぐんと のびる（50で 無双）。ゴールまでの 強さは かわらない
const MUL=44,muN=()=>fl.end2?Math.max(0,S.lv-MUL)*3:0,muP=()=>Math.pow(1.22,muN()),muD=()=>Math.pow(1.09,muN());
const pow=(g=gear())=>powBase(S.lv,g.at)*(1+g.a)*muP(),dfn=(g=gear())=>defBase(S.lv,g.df)*muD();
// 今の 強さ：仲間の 力も 入れた 数。歩く 画面・ノート・戦いで 同じ 数を 出す（戦いの はじめの atk()・def() と 同じ 式）
const tuyo=(G=gear())=>{let dm=1,all=0,m=0;for(const k of['kuma',...S.fr]){const p=FD(k).p;if(p.dm)dm*=p.dm;all+=p.all||0;if(KM[k]==='m')m++}return{p:Math.round(pow(G)*(1+all)),d:Math.round(dfn(G)/Math.max(.62,dm)/(1-.03*m))}};
const hpBase=(L,lv)=>(70+L.reduce((a,f)=>a+(f.hp||14),0))*(1+.12*(lv-1));
const maxHp=(g=gear())=>Math.round(hpBase(S.fr.map(FD),S.lv)*(1+g.h));
// いちばん いい 物を えらぶ（おまかせ）
const score=e=>{const W={a:3,h:2,s:3,c:2,m:.5,rc:1.2,gs:.8,gc:.8,gr:.8,cu:.5,bo:1.2,wk:.8,li:1.2,st:.2,sp:.2,ex:.6,wz:.8};let n=0;for(const q in e)n+=(W[q]||0)*e[q];return n};
// 隊長の おまかせ：仲間が ぴったりで 着て いる 物は とらない。ぴったりの 服は、なるべく その子に のこす
const omakase=()=>{const b=(L,f)=>L.reduce((a,k)=>a&&f(a)>=f(k)?a:k,null),v=k=>score(itEff(k)),R=pitaL(),e=[null,null];for(let s=0;s<3;s++){const L=Object.keys(S.it).filter(k=>IT[k].sl===s&&!S.fr.some(f=>fkOf(f)===k&&pita(f,k)));e.push(b(L.filter(k=>!R.includes(k)),v)||b(L,v))}return e};
const eqOma=()=>{S.eq=omakase();for(const f in S.fk)if(S.eq.includes(S.fk[f]))delete S.fk[f];wear();save()};

// ---------- きたえる：隊の みんなが まとめて 強く なる。3回くらい 戦うと 1回 きたえられる ねだん
const kuMx=()=>fl.end2?50:5+5*nClr(),kuA=u=>Math.round(u*1),kuD=u=>Math.round(u*.75);
// いる 物：[コイン, ビーズ, こんぺいとう, しずく]
const KUC=[[40,3,0,0],[45,3,0,0],[50,4,0,0],[60,4,1,0],[70,4,1,0],[110,5,1,0],[120,5,1,0],[130,5,1,0],[145,6,2,0],[160,6,2,0],[200,7,2,0],[215,7,2,0],[230,7,2,0],[245,8,2,1],[260,8,2,1],[320,8,3,0],[335,8,3,0],[350,8,3,1],[365,8,4,1],[380,9,4,1],[430,9,4,1],[445,9,4,1],[460,9,5,1],[480,10,5,1],[500,10,5,1]];
const kuC=u=>KUC[u]||[600+60*(u-25),12+(u-25>>2),6+(u-25>>3),2];
const kuOk=()=>{const u=S.ku|0,c=kuC(u);return u<kuMx()&&S.co>=c[0]&&(S.du.m1|0)>=c[1]&&(S.du.m2|0)>=c[2]&&(S.du.m3|0)>=c[3]};
function kitae(){if(!kuOk())return 0;const c=kuC(S.ku|0);S.co-=c[0];S.du.m1=(S.du.m1|0)-c[1];S.du.m2=(S.du.m2|0)-c[2];S.du.m3=(S.du.m3|0)-c[3];S.ku=(S.ku|0)+1;wear();save();return 1}
// ---------- 着せかえ：1人に 1つ。その子の とくいな ことが のびる。ぴったりの 組み合わせは 1.5ばい
const PITA={ken:['hiro'],rappa:['tsubasa'],tate:['ban'],yumi:['megane'],dora:['hachimaki'],nabe:['cook'],ahiru:['kaeru'],awahei:['taoru','epu'],kaizoku:['furo'],jishaku:['bidama'],mahou:['majo'],kiba:['suzu','hana'],buriki:['baketsu'],kaiju:['mafu'],heli:['tento'],koma:['kami'],kuru:['ohkan'],robo:['zenmai'],crayon:['niji'],dice:['kagami','gurasa'],kikansha:['ryukku'],uchu:['hoshi'],snow:['tokei','ribon'],usagi:['hane','neku'],dragon:['ehon'],hajime:['wakka']};
const pita=(f,k)=>(PITA[f]||[]).includes(k),fkU=(f,k)=>[0,.16,.28,.45,.45][IT[k].r]*(1+.2*((S.it[k]||1)-1))*(pita(f,k)?1.5:1);
const fkOf=f=>S.fk&&S.fk[f]&&S.it[S.fk[f]]?S.fk[f]:null;
// 着た 時の 力（もとの 力を うつして のばす）
const FKC={};
function kiseD(f,d){const k=fkOf(f);if(!k)return d;const u=fkU(f,k),id=d.m+(d.s2?'2':'')+k+(S.it[k]|0);if(FKC[id])return FKC[id];const w={...d.w},p={...d.p},o={...d,w,p};if(d.atk)o.atk=d.atk*(1+u*(d.ro==='h'?.3:.4));if(d.heal)o.heal=d.heal*(1+u);if(w.r)w.r*=1+u*.35;if(w.m)w.m=w.k==='buff'?1+(w.m-1)*(1+u):w.m*(1+u*.5);if(w.s)w.s*=1+u*.6;for(const q in p)if(q==='dm'||q==='slow')p[q]=1-(1-p[q])*(1+u);else if(q!=='duck'&&q!=='sneak')p[q]*=1+u;if(pita(f,k)&&HEN[f]){o.hx=HEN[f].hx;o.n=henNa(f,d);w.n=HEN[f].n;w.tx=d.w.tx+'。'+HXT[o.hx]}return FKC[id]=o}
// ことば：なにが のびるか
const tokuT=d=>d.heal?'回ふく':d.p.dm?'みんなを まもる 力':d.p.gr?'合体わざの たまる 早さ':d.p.co?'コインを ふやす 力':d.p.slow?'てきを おそくする 力':d.p.cr?'大当たり':d.w.k==='buff'?'おうえんの 強さ':d.w.k==='stun'?'てきを 止める 時間':d.w.k==='area'?'「'+d.w.n+'」の 広さ':'「'+d.w.n+'」の 強さ';
const kiseT=(f,k)=>tokuT(FD0(f))+' +'+Math.round(100*fkU(f,k))+'％';
// だれが 着て いるか（1つの 物は 1人だけ）
const whoFk=k=>S.eq.includes(k)?'kuma':Object.keys(S.fk||{}).find(f=>S.fk[f]===k)||null;
function kiseru1(f,k){if(k){const w=whoFk(k);if(w==='kuma')S.eq[S.eq.indexOf(k)]=null;else if(w)delete S.fk[w];if(S.fk[f]===k)delete S.fk[f];else S.fk[f]=k}else delete S.fk[f];wear();save()}
// その子の ぴったりの 服（もって いる 物で、のびる 方）
const pitaB=f=>(PITA[f]||[]).filter(k=>S.it[k]).sort((a,b)=>fkU(f,b)-fkU(f,a))[0]||null,pitaL=()=>S.fr.map(pitaB).filter(Boolean);
// おまかせ：もって いる ぴったりを ぜんぶ（隊長が 着て いても 仲間に まわす）。隊長の あいた わくは のこりから よい 物。あとは めずらしい じゅんに
function fukuOma(){const F=S.fr.slice(),L=Object.keys(S.it).filter(k=>!isTai(k)).sort((a,b)=>IT[b].r-IT[a].r||S.it[b]-S.it[a]),ut=k=>L.splice(L.indexOf(k),1),ai=[];S.fk={};for(const f of F){const k=pitaB(f);if(!k)continue;const i=S.eq.indexOf(k);if(i>1){S.eq[i]=null;ai.push(i)}S.fk[f]=k;ut(k)}for(const k of S.eq)if(L.includes(k))ut(k);
 for(const i of ai){const k=L.filter(k=>IT[k].sl===i-2).sort((a,b)=>score(itEff(b))-score(itEff(a)))[0];if(k){S.eq[i]=k;ut(k)}}
 for(const f of[...F].sort((a,b)=>dpsOf(FD0(b))-dpsOf(FD0(a)))){if(S.fk[f]||!L.length)continue;S.fk[f]=L.shift()}wear();save()}
// 外す：1人ぶん（隊長は 3つの わく）／みんな。武器と たては そのまま
const kiteN=()=>S.eq.slice(2).filter(Boolean).length+S.fr.filter(fkOf).length+(S.tai?1:0);
function nugu(f){let n=0;if(!f||f==='kuma')for(let i=2;i<S.eq.length;i++)if(S.eq[i]){S.eq[i]=null;n++}if(!f){n+=S.fr.filter(fkOf).length+(S.tai?1:0);S.fk={};S.tai=null}else if(f!=='kuma'&&fkOf(f)){delete S.fk[f];n++}wear();if(W3.fol)mkFol();save();return n}
