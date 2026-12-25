/* ===== セーブ ===== */
function defS(){return{v:2,qv:2,day:1,time:7*60,hp:60,hpMax:60,mz:100,inv:{},w:null,tank:0,q:0,qShown:-1,qSeen:-1,gnew:{},built:{},brk:{},seen:{},eaten:{},chop:{},bpick:{},ftako:0,drops:[],rain:0,pos:null,flags:Object.assign({benchTut:1,hmTut:1,fireTut:1,upTut:1,plTut:1,obsTip:0,gvx:0,gtut:{w:1,a:1,x:1,k:1}},...Object.keys(TIPS).filter(k=>!['fish','gun','reload','burst','dodge'].includes(k)).map(k=>({['tip_'+k]:1}))),dex:0,mk:{},sw:{},fog:'',map:'machi',m:{},comp:{},boss:{},arm:null,acc:null}}
let S=null;const KEY0='mura2b-save';let SLOT=[1,2,3].includes(+localStorage.getItem('mura2_slot'))?+localStorage.getItem('mura2_slot'):1,KEY=SLOT===1?KEY0:KEY0+'-s'+SLOT;
function setSlot(n){SLOT=n;KEY=n===1?KEY0:KEY0+'-s'+n;try{localStorage.setItem('mura2_slot',n)}catch(e){}}
// 0.2-1の きろく：あとから ふえた クエストの ぶん、番号を ずらす
function qMig(d){const r=QI('じぶんの ロボ'),g=QI('ガンの 部品'),sh=q=>q<=r?q:q<=g-2?q+2:q+3,a=sh(d.q);d.qShown=d.qShown===d.q&&a!==r&&a!==g?a:a-1;d.qSeen=d.qShown;d.q=a;delete d.rdq;d.qv=2;if(a>r)(d.flags=d.flags||{}).newRb=1}
function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.v){d.flags=d.flags||{};if(d.qSeen==null)d.qSeen=d.q;if(!d.qv)qMig(d);return Object.assign(defS(),d)}}catch(e){}return null}
function save(){if(!S)return;S.pos=[P.x,P.y];syncMap();try{localStorage.setItem(save.k||KEY,JSON.stringify(S))}catch(e){}} // save.k＝いま あそんでいる きろく（タイトルで ほかの きろくを えらんでも 上書きしない）
// マップで 使う 道具（1こだけ・すてられない・材料の 段階で 強くなる）
// 石を わった 結果：もっていない 形が 出やすい
function breakOut(){const sh=['ha','ita','gear'],miss=sh.filter(x=>!cntA(x));if(miss.length&&Math.random()<.6)return miss[Math.floor(Math.random()*miss.length)];const v=Math.random();return v<.4?'ha':v<.75?'ita':'gear'}
const TOOLS=['nipper','cutter','shovel','hammer','tank','magnet'];const GEAR=id=>!!(IT[id]&&'waxk'.includes(IT[id][2]));const gearDone=id=>GEAR(id)&&(cnt(id)>0||!!(S.made&&S.made[id]));const ONE=id=>TOOLS.includes(id)||id==='lockerbox'||id==='boat'||GEAR(id);
const TIERS=[['ふつう','#9a9aa8'],['どう','#3a2a4a'],['はがね','#6a7a8a'],['金','#e0b030']];
const toolT=id=>S.tools&&S.tools[id]!=null?S.tools[id]:-1;
const UPG=['cutter','shovel','hammer','tank'],UPM=['dou','hagane','gold'];const upM=t=>t===1&&cntA('hagane')<2&&cntA('hotiron')>=2?'hotiron':UPM[t];const hitsNeed=id=>[3,2,1,1][Math.max(0,toolT(id))];
const okeCap=()=>[3,4,6,10][Math.max(0,toolT('tank'))];
const toolEff=id=>({nipper:'コードや あみを 切れる',cutter:`鉄の 柱を ${hitsNeed(id)}回で 切る${toolT(id)>=3?'（鉄こつ 2ばい）':''}`,shovel:`柱の 根もとを ${hitsNeed(id)}回で ほる${toolT(id)>=3?'（鉄パイプも とれる）':''}`,hammer:`大きな がれきを ${hitsNeed(id)}回で こわす${toolT(id)>=3?'（ガラクタ 2ばい）':''}`,tank:`水を ${okeCap()}回ぶん はこぶ`,magnet:'空の 荷物を キャッチできる'})[id];
const cnt=id=>TOOLS.includes(id)?(toolT(id)>=0?1:0):(S.inv[id]||0);
function fixTools(){S.tools=S.tools||{};for(const id of TOOLS){if(S.inv[id]){if(S.tools[id]==null)S.tools[id]=0;delete S.inv[id]}if(S.box&&S.box[id]){if(S.tools[id]==null)S.tools[id]=0;delete S.box[id]}}if(S.w==='cutter')S.w=null}
/* ===== ずかんに のった！ ===== */
const ZKN={z:'アイテム',f:'食べ物',m:'ロボット'};
function markSeen(id){if(S.seen[id])return;S.seen[id]=1;if(IT[id])zkNew(IT[id][2]==='f'?'f':'z',id)}
// 生で 食べると おなかを こわすかも
const RAW=['fnikuman','fpizza','fudon','fsteak','framen','fhamburg','fonigiri','fcurry','fcake','fpasta','ftako','fyaki','fgyoza'];
// そうびの とくべつな こうか
const WARM=['suit2','suit4'];const accE=k=>S&&S.acc&&IT[S.acc]&&IT[S.acc][3]&&IT[S.acc][3][k]||0;
// 火の鳥の かざり：つけている 間だけ おなかの さいだいが ふえる（はずすと もどす）
function accHp(){if(!S)return;const b=accE('hpmax'),o=S.accHp||0;if(b===o)return;S.hpMax+=b-o;S.accHp=b;if(S.hp>S.hpMax)S.hp=S.hpMax}
function zCount(cat){const o=ztab;ztab=cat;const L=zList();ztab=o;return[L.filter(e=>e.got).length,L.length]}
// ===== 画面を 止めて 出す もの は、1つずつ じゅんばんに =====
// 説明(tut) ＞ 地図の 場面 ＞ ずかんの おしらせ ＞ 会話 ＞ クエストの おしらせ
const ON=k=>{const e=$(k);return !!(e&&e.classList.contains('on'))};
// クエストの 会話・おしらせが 始まる まで／おわる まで は 動けない
function qFlow(){if(!S||mode!=='play')return false;const q=QUESTS[S.q];return !!(checkQuest.busy||S.qShown!==S.q&&q||q&&S.qShown===S.q&&q.chk())}
function scrOn(ex){return (ex!=='tut'&&(ON('tut')||TIPQ.length>0))||(ex!=='chz'&&ON('chz'))||ON('adv')||ON('intro')||(ex!=='zkpop'&&ON('zkpop'))||(ex!=='dlg'&&talking())||(ex!=='qb'&&ON('qb'))}
function zkNew(cat,id){S.znew=S.znew||{};S.znew[cat+':'+id]=1;zkPop.q.push([cat,id]);if(!zkPop.on){zkPop.on=1;setTimeout(zkPop,60)}
 if(typeof FX!=='undefined'&&P)FX.push({k:'book',x:P.x,y:P.y-20,t:1.2});
 const[g,n]=zCount(cat);if(n&&g>=n){S.zcomp=S.zcomp||{};if(!S.zcomp[cat]){S.zcomp[cat]=1;setTimeout(()=>{sfx('fanfare');questBanner('clear',`${ZKN[cat]}ずかん`,'コンプリート！')},1800)}}}
function zkPop(){if((MINI.on||scrOn('zkpop')||talking()||qFlow()||ON('tut')||$('qb').classList.contains('on')||$('fish').classList.contains('on')||$('pan').classList.contains('on')&&!['メニュー','ヒーター','工作台'].includes($('ptitle').textContent))&&zkPop.q.length){zkPop.on=1;setTimeout(zkPop,120);return}if(zkPop.q.length&&$('mono').classList.contains('on')){clearTimeout(mono.tm);if(mono.cur!==undefined)mono.q.unshift(mono.cur);$('mono').classList.remove('on');mono.tm=setTimeout(mono,300)}const it=zkPop.q.shift();if(!it){zkPop.on=0;return}zkPop.on=1;const[cat,id]=it,d=$('zkpop');
 const img=cat==='m'?mobIcon(id):iconURL(id),name=cat==='m'?MONS[id][0]:nm(id);const[g,n]=zCount(cat);
 d.innerHTML=`<img class="zi" src="${img}" alt=""><div><span class="zh"><img class="px" src="${pxURL('book')}" alt=""> ${ZKN[cat]}ずかんに のった！</span><b>${name}</b><small>${g} / ${n}　タップで 見る</small></div><i class="s1"></i><i class="s2"></i><i class="s3"></i>`;
 {const r=cv.getBoundingClientRect(),s=PS/(cv.width/r.width),py=(P.y-12+OY)*s,dh=d.offsetHeight||80;d.style.top=(py<r.height*.5?Math.min(r.height-dh/2-8,py+60+dh/2):Math.max(dh/2+8,py-70-dh/2))+'px'}d.classList.remove('on','big');void d.offsetWidth;d.classList.add('on');sfx('piro');zkPop.cur={cat,id,img,name,g,n};tip('zukan');zkPop.t0=performance.now();zkPop.st=0}
// タップ1回め：くわしく 見る　2回め：とじて 動けるように なる
function zkTap(){const d=$('zkpop');if(!d.classList.contains('on'))return false;if(performance.now()-zkPop.t0<500)return true;const c=zkPop.cur;
 if(!zkPop.st){zkPop.st=1;const desc=c.cat==='m'?MONS[c.id][1]:(ZD[c.id]||IT[c.id][1]),st=c.cat==='m'?'':stat(c.id);
  d.innerHTML=`<span class="zh"><img class="px" src="${pxURL('book')}" alt=""> ${ZKN[c.cat]}ずかん　${c.g} / ${c.n}</span><img class="zi" src="${c.img}" alt=""><b>${c.name}</b><p>${desc}</p>${st?`<em>${st}</em>`:''}<small>タップで とじる</small>`;
  d.style.top='';d.classList.add('big');zkPop.t0=performance.now()-200;sfx('tap');return true}
 d.classList.remove('on','big');setTimeout(zkPop,250);return true}
zkPop.q=[];
function give(id,n,quiet){const g0=!!(S&&IT[id]&&'waxk'.includes(IT[id][2])&&!cnt(id));if(S&&IT[id]){if(IT[id][2]==='f')tip('food');if(FUR[id])tip('fur');if(id==='magnet')tip('fish')}if(id==='lockerbox'){S.built.box=S.day;markSeen('lockerbox');setTimeout(()=>{sfx('quest');say([['たくみ','ロッカーが、大きな ロッカーに なった！ これで たくさん しまえるぞ。']],()=>checkQuest())},600);return true}if(TOOLS.includes(id)){S.tools=S.tools||{};const first=S.tools[id]==null;if(first)S.tools[id]=0;if(!S.seen[id])markSeen(id);if(!quiet)toast(first?`${nm(id)}を 手に入れた！`:`${nm(id)}は もう もっている`);return first}
n=n||1;const cap=capOf(id),room=cap-(S.inv[id]||0);if(room<n){if(S.flags.azuke){boxPut(id,n-room);toast(`${S.flags.azuke}が ${nm(id)}を ロッカーに はこんでくれた！`)}else toastC(id,`${nm(id)}は もう もてないよ`);markSeen(id);if(room<=0)return false;n=room}S.inv[id]=(S.inv[id]||0)+n;const first=!S.seen[id];markSeen(id);if(!quiet)toastC(id,`${nm(id)} を 手に入れた！${n>1?' ×'+n:''}`);if(g0)gearGot(id);return first}
const cntB=id=>(S.box&&S.box[id]||0),cntA=id=>cnt(id)+(TOOLS.includes(id)?0:cntB(id));
function takeA(id,n){n=n||1;const a=Math.min(cnt(id),n);if(a)take(id,a);let r=n-a;for(const k of['box']){if(r<=0)break;const B=S[k];if(!B||!B[id])continue;const u=Math.min(B[id],r);B[id]-=u;r-=u;if(B[id]<=0)delete B[id]}}
// 物置の 入る 数（箱が ない あいだは ゆかに 直おき：5しゅるい・10こまで）
function boxRoom(id){if(S.built.box)return 9999;const B=S.box||{};if(!B[id]&&Object.keys(B).filter(k=>B[k]>0).length>=5)return 0;return Math.max(0,10-(B[id]||0))}
function boxPut(id,n){S.box=S.box||{};const u=Math.min(n,boxRoom(id));if(u>0)S.box[id]=(S.box[id]||0)+u;return u}
function giveC(id,n){n=n||1;if(TOOLS.includes(id))return give(id,n,1);const room=capOf(id)-cnt(id),a=Math.max(0,Math.min(room,n));if(a)give(id,a,1);else markSeen(id);if(n>a){const u=boxPut(id,n-a);toast(u?`もちものが いっぱい。${nm(id)}は ロッカーに 入れた`:`もちものも ロッカーも いっぱい……`)}}
// ずかんの 番号
let ZNO=null;function zNo(id){if(!ZNO){ZNO={};let a=0,b=0;for(const k of Object.keys(IT)){if(IT[k][2]==='f')ZNO[k]=1000+(++b);else ZNO[k]=++a}}return ZNO[id]||9999}
const zLabel=id=>{const n=zNo(id);return n>=1000?'食'+(n-1000):'No.'+n};
function take(id,n){if(TOOLS.includes(id))return;S.inv[id]=(S.inv[id]||0)-(n||1);if(S.inv[id]<=0)delete S.inv[id]}

/* ===== 時間 ===== */
const isNight=()=>S.time>=18*60||S.time<5*60;
function clockText(){const h=Math.floor(S.time/60);return h<5?'夜中':h<10?'朝':h<15?'昼':h<18?'夕方':'夜'}

/* ===== おちている物 ===== */
function freeTile(fn,tries){for(let i=0;i<(tries||300);i++){const x=1+Math.floor(Math.random()*(MW-2)),y=1+Math.floor(Math.random()*(MH-2));const c=MAP[y][x];if('.fgh='.includes(c)&&!LOTS.some(L=>inLot(L,x,y))&&(!fn||fn(x,y)))return[x,y]}return null}
function nearTree(x,y){for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])if(MAP[y+dy]&&MAP[y+dy][x+dx]==='T')return true;return false}

/* ===== 生き物 ===== */
const C6=n=>Array.from({length:n},()=>['coin',1]);
// 強さは ぼうけんの 順番（ゴミすて場 → 地下鉄 → ドーム・港 → れいとう タワー → 大通り → 中央タワー）
const MDEF={otodoke:{hp:10,spd:46,drop:[['fnikuman',.35],['sheet',.25],['coin',.35]],flee:1},hikarimushi:{hp:1,spd:22,drop:[['hikarimushi',.5]],flee:1,night:1},owl:{hp:35,spd:44,drop:[['coin',1],['coin',.6]],flee:1,night:1},hato:{hp:8,spd:40,drop:[['fnikuman',.35],['coin',.35]],flee:1},
 pyon:{hp:8,spd:42,drop:[['fnikuman',.6],['coin',.35]],flee:1},slime:{hp:60,spd:28,atk:11,poison:1,drop:[['coin',.8],['fpizza',.4]],aggr:1},
 batdrone:{hp:75,spd:50,atk:14,cd:.8,hitrun:1,drop:[['propera',.28],['coin',.6],['coin',.3]],aggr:1},tate:{hp:95,spd:30,atk:16,armor:2,drop:[['soukou',.4],['sheet',.28],['junk',.4],['coin',.6],['rarechip',.08]],aggr:1},
 snake:{hp:110,spd:36,atk:17,cd:.8,pch:.35,drop:[['sheet',.22],['fpizza',.3],['coin',.7],['coin',.3]],aggr:1},karasu:{hp:8,spd:44,drop:[['fnikuman',.35],['coin',.45]],flea:0,flee:1},
 hasami:{hp:110,spd:34,atk:17,armor:3,drop:[['glass',.4],['sheet',.22],['coin',.6],['coin',.3]],aggr:1},
 inu:{hp:140,spd:48,atk:22,cd:.9,pack:1,drop:[['warmsheet',.45],['sheet',.3],['fnikuman',.3],['coin',.5]],aggr:1},skate:{hp:150,spd:58,atk:24,cd:.8,drop:[['drill',.5],['sheet',.3],['fpizza',.4],['coin',.6],['rarechip',.08]],aggr:1},
 loader:{hp:170,spd:40,atk:26,drop:[['fpizza',.4],['sheet',.3],['gear',.3],['coin',.8],['coin',.5],['rarechip',.1]],aggr:1},
 firedrone:{hp:165,spd:58,atk:27,cd:.9,hitrun:1,fire:1,drop:[['jetnozzle',.45],['coin',.8],['junk',.4]],aggr:1},welder:{hp:190,spd:38,atk:28,fire:1,drop:[['heattile',.5],['coin',.6],['junk',.5],['rarechip',.1]],aggr:1},
 baku:{hp:500,spd:30,atk:33,drop:[['p_motor',1],['fpizza',1],['fpizza',1],['koke',1],['koke',1],...C6(5)],boss:1,map:'dump'},
 metrobot:{hp:1150,spd:30,atk:35,drop:[['p_wheel',1],['soukou',1],['rarechip',1],...C6(6)],boss:1,map:'metro'},
 gabu:{hp:1200,spd:30,atk:38,drop:[['p_tsuta',1],['rarechip',1],['fpizza',1],['fpizza',1],...C6(6)],boss:1,map:'dome'},
 crane:{hp:2000,spd:30,atk:41,drop:[['p_claw',1],['rarechip',1],['glass',1],['glass',1],...C6(6)],boss:1,map:'minato'},
 lion:{hp:2100,spd:30,atk:30,drop:[['p_fang',1],['rarechip',1],['fpizza',1],['fpizza',1],['sheet',1],['sheet',1],...C6(7)],boss:1,map:'reitou'},
 bull:{hp:2600,spd:30,atk:44,drop:[['p_engine',1],['rarechip',1],['fpizza',1],['fpizza',1],['sheet',1],['sheet',1],...C6(7)],boss:1,map:'odori'},
 mother:{hp:4000,spd:30,atk:52,drop:[['p_heart',1],...C6(8)],boss:1,map:'tower'}};
let MOBS=[];
function spawnMob(k,z,far){const D=MAPS[CUR];for(let i=0;i<20;i++){const t=zoneFree(D,z);if(!t)return;if(far&&Math.hypot(t[0]*TS-P.x,t[1]*TS-P.y)<far)continue;MOBS.push({k,z,x:t[0]*TS+8,y:t[1]*TS+12,vx:0,vy:0,t:Math.random()*2,f:1,hp:MDEF[k].hp,hurt:0,cd:0});return}}
// どうぶつは ゾーンごとに すむ（数は 前の 半分）
function initMobs(){MOBS=[];for(const z of MAPS[CUR].zones)if(z.mobs)for(const[k,n]of Object.entries(z.mobs))for(let i=0;i<n;i++)spawnMob(k,z);
 {const hz=MAPS[CUR].zones.filter(z=>z.mobs&&Object.keys(z.mobs).some(k=>!['otodoke','hato','pyon'].includes(k)));if(hz.length&&S.q>=QI('さびた 柱')&&Math.random()<.3){const z=hz[Math.floor(Math.random()*hz.length)],ks=Object.keys(z.mobs).filter(k=>!['otodoke','hato','pyon'].includes(k)&&MDEF[k]&&!MDEF[k].flee&&!MDEF[k].night),k=ks[Math.floor(Math.random()*ks.length)],n0=MOBS.length;if(k)for(let i=0;i<3;i++)spawnMob(k,z,100);for(let i=n0;i<MOBS.length;i++)MOBS[i].herd=1}}
 if(BPOS[CUR]&&(!S.boss[CUR]||dreamOn(CUR))){const[k,x,y,st]=BPOS[CUR],dr=!!S.boss[CUR],hp=Math.round(MDEF[k].hp*(dr?1.6:1));MOBS.push({k,x:x*TS,y:y*TS,vx:0,vy:0,t:1,f:1,hp,hpM:hp,dream:dr,hurt:0,cd:0,st,sl:1,n:0,bul:[],home:[x*TS,y*TS]})}}

/* ===== プレイヤー ===== */
const P={x:15.5*TS,y:27.5*TS,dir:'d',mv:0,atk:0,inv:0,cd:0,kb:null,stunT:0};
function knock(dx,dy,pow,stun){if(gtOn())return;if(pow>=200&&typeof compHere==='function')for(const c of compHere())if(c.party){c.worry=1.6;FX.push({k:'say',c,t:1.6,v:'だいじょうぶ！？'})}const l=Math.hypot(dx,dy)||1;P.kb={vx:dx/l*pow,vy:dy/l*pow,t:.32};P.stunT=Math.max(P.stunT,stun||0);SHAKE=Math.max(SHAKE,.18)}
const SHOTS=[],SPARK=[],FX=[];

/* ===== クエスト ===== */
function nearestBush(){const M=MAPS.machi.M;let b=null,bd=1e9;for(let y=0;y<M.length;y++)for(let x=0;x<M[0].length;x++)if(M[y][x]==='B'&&!(S.m.machi.bpick||{})[x+','+y]){const d=Math.hypot(x*TS-P.x,y*TS-P.y);if(d<bd){bd=d;b=[x,y]}}return b}
const nearestDrop=id=>{let b=null,bd=1e9;for(const d of S.drops)if(d.id===id){const dd=Math.hypot(d.x-P.x,d.y-P.y);if(dd<bd){bd=dd;b=d}}return b?[b.x/TS,b.y/TS]:null};
const nearestMob=k=>{let b=null,bd=1e9;for(const m of MOBS)if(m.k===k){const dd=Math.hypot(m.x-P.x,m.y-P.y);if(dd<bd){bd=dd;b=m}}return b?[b.x/TS,b.y/TS]:null};
const nearestTree=()=>{let b=null,bd=1e9;for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(MAP[y][x]==='T'&&!S.chop[x+','+y]&&treeCut(CUR,x,y)){const dd=Math.hypot(x*TS-P.x,y*TS-P.y);if(dd<bd){bd=dd;b=[x+.5,y+.5]}}return b};
const IEG=(o)=>{const K=ieKit()[o];return CUR==='ie'?[K.x+(o==='b'?1:.5),K.y+1.5]:[HOUSE.x+1.5,HOUSE.y+3.2,'machi']};const BENG=()=>S.built.ie?IEG('b'):[BENCH.x+1,BENCH.y+1.5,'shelter'],FIREG=()=>IEG('k');// クエストは 名前で さがす（あいだに クエストを 足しても こわれない）
const QI=t=>{const i=QUESTS.findIndex(q=>q.t===t);if(i<0)console.warn('QI?',t);return i};
const Q_HOUSE=QI('電車を 家に しよう'),Q_LV4=QI('レーザー ガン');
function checkQuest(){
 if(!S)return;
 if(S.fastQ){S.fastQ=0;S.q=0;while(QUESTS[S.q]&&QUESTS[S.q].chk())S.q++;S.qShown=-1}
 if(checkQuest.busy)return;
 // 新しい クエスト：たくみが 考える → 「あたらしい クエスト」
 if(S.qShown!==S.q){monoHide();if(mono.q)mono.q.length=0;if(ON('tut')||talking()||$('zkpop').classList.contains('on')||$('chz').classList.contains('on')||$('pan').classList.contains('on')){clearTimeout(checkQuest.w);checkQuest.w=setTimeout(checkQuest,300);return}if(QUESTS[S.q]&&QUESTS[S.q].scene&&!S.flags['sc'+S.q]){S.flags['sc'+S.q]=1;checkQuest.busy=1;QUESTS[S.q].scene(()=>{checkQuest.busy=0;checkQuest()});return}S.qShown=S.q;const q=QUESTS[S.q];if(q&&q.on)q.on();checkQuest.busy=1;updHUD();save();const qDone=q&&!q.noDone&&!q.ready&&q.chk();
  const kill=qDone&&typeof q.d==='string'&&q.d.includes('たおそう');setTimeout(()=>say((kill?[]:(typeof q.talk==='function'?q.talk():q.talk)).map(t=>Array.isArray(t)?t:['たくみ',t,1]).concat(kill?[['たくみ','「'+q.t+'」は もう たおしたぞ！']]:qDone?[['たくみ','……あっ！ それなら もう できてるぞ！']]:[]),()=>{const go=()=>{
   const gq=qGrp(S.qShown);if(qDone){checkQuest.busy=0;updHUD();checkQuest()}else if(gq&&!gq.first){sfx('pick');toast('つぎは「'+q.t+'」');checkQuest.busy=0;updHUD();checkQuest()}else{questBanner('new','あたらしい クエスト',qName(S.qShown));sfx('qnew');setTimeout(()=>{checkQuest.busy=0;updHUD();checkQuest()},1900)}};if(TIPQ.length){tipRun.ok=1;tipRun.after=go;tipRun()}else go()}),300);return}
 // たっせい → ファンファーレ → 次へ
 const q=QUESTS[S.q];if(q&&!q.chk()&&q.ready&&S.rdq!==S.q&&q.ready()&&S.qShown===S.q&&!talking()&&!$('pan').classList.contains('on')&&!$('zkpop').classList.contains('on')){S.rdq=S.q;checkQuest.busy=1;if(!q.rdNew)sfx('pick');say(q.rd.map(t=>['たくみ',t]),()=>{if(q.rdNew){if(qGrp(S.q)){sfx('pick');toast0('つぎは「'+q.rdNew+'」');setTimeout(()=>checkQuest.busy=0,400)}else{questBanner('new','あたらしい クエスト',q.rdNew);sfx('qnew');setTimeout(()=>checkQuest.busy=0,1700)}}else checkQuest.busy=0;updHUD()});updHUD()}
 if(q&&q.chk()){monoHide();if(mono.q)mono.q.length=0;if(ON('tut')||talking()||$('zkpop').classList.contains('on')||$('chz').classList.contains('on')||$('pan').classList.contains('on')){clearTimeout(checkQuest.w);checkQuest.w=setTimeout(checkQuest,300);return}if(q.silent){S.q++;updHUD();save();checkQuest();return}if(TIPQ.length&&!checkQuest.tp){checkQuest.tp=1;checkQuest.busy=1;tipRun.ok=1;tipRun.after=()=>{checkQuest.busy=0;checkQuest()};tipRun();return}checkQuest.tp=0;const gc=qGrp(S.q);S.q++;if(S.q>Q_HOUSE&&S.dex<DEX[2])S.dex=DEX[2];if(S.q>=Q_LV4&&S.dex<DEX[3])S.dex=DEX[3];checkQuest.busy=1;if(gc&&!gc.last){tip('sub');sfx('pick');toast0('できた！「'+q.t+'」');updHUD();save();setTimeout(()=>{checkQuest.busy=0;checkQuest()},700)}else{sfx('qclear');P.poseEnd=performance.now()+1600;questBanner('clear','クエスト クリア！',qName(S.q-1));updHUD();save();setTimeout(()=>{checkQuest.busy=0;checkQuest()},1950)}}
}

/* ===== 会話・おしらせ ===== */
let lines=[],li=-1;
const talking=()=>li>=0;
function questBanner(k,h,t){monoHide();const b=$('qb');b.className=k;b.querySelector('.h').textContent=h;b.querySelector('.t').textContent=`「${t}」`;
 b.querySelectorAll('.st').forEach(e=>e.remove());if(k==='clear')for(let i=0;i<6;i++){const s=document.createElement('span');s.className='st';s.textContent='★';s.style.left=(5+i*17)+'%';s.style.top=(i%2?-18:'auto');s.style.bottom=(i%2?'auto':'-18px');s.style.animationDelay=(i*.15)+'s';b.appendChild(s)}
 void b.offsetWidth;b.classList.add('on');clearTimeout(questBanner.tm);questBanner.tm=setTimeout(()=>b.classList.remove('on'),k==='clear'?1900:1600)}
// 仲間が そばに いない 時は、かけよってきて 話して また もどっていく
let VIS=null;
function say(arr,cb){arr=arr.map(l=>l[0]&&l[0][0]==='@'?[CN(l[0].slice(1)),...l.slice(1)]:l);if(!talking()&&(ON('tut')||ON('zkpop')||ON('chz'))){setTimeout(()=>say(arr,cb),250);return}if(VIS&&VIS.ph==='come'){const pc=VIS.cb;VIS.cb=()=>{if(pc)pc();say(arr,cb)};return}const cl=arr.find(l=>S&&S.comp&&Object.values(S.comp).some(c=>c&&c.name===l[0])),c=cl&&Object.values(S.comp).find(c=>c&&c.name===cl[0]);
 if(c&&mode==='play'&&!VIS&&CUR!=='ie'){const real=compHere().includes(c);const near=real&&Math.hypot(c.x-P.x,c.y-P.y)<56;
  if(!near){const side=P.x>MW*TS/2?-1:1,sx=real?c.x:P.x+side*150,sy=real?c.y:P.y+4;VIS={c:real?c:{name:c.name,k:c.k,dir:'d',mv:1},real,x:sx,y:sy,sx,sy,ph:'come',arr,cb,t:0};if(!real){VIS.c.x=sx;VIS.c.y=sy}return}}
 say0(arr,cb)}
function visTick(dt){if(!VIS)return;const v=VIS,c=v.c;v.t+=dt;
 if(v.ph==='come'){const tx=P.x+(c.x<P.x?-14:14),ty=P.y+2,dx=tx-c.x,dy=ty-c.y,d=Math.hypot(dx,dy);c.mv=1;c.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u');
  if(d<3||v.t>3){v.ph='talk';c.mv=0;c.dir=P.x>c.x?'r':'l';FX.push({k:'num',x:c.x,y:c.y-24,t:.6,v:'！'});say0(v.arr,()=>{v.ph='go';v.t=0;const cb=v.cb;v.cb=null;if(cb)cb()})}else{const sp=Math.min(d,120*dt);c.x+=dx/d*sp;c.y+=dy/d*sp}}
 else if(v.ph==='go'){if(v.real){VIS=null;c.wt=0;return}if(talking())return;const dx=v.sx-c.x,dy=v.sy-c.y,d=Math.hypot(dx,dy);c.mv=1;c.dir=dx>0?'r':'l';if(d<4||v.t>3){VIS=null;return}const sp=Math.min(d,110*dt);c.x+=dx/d*sp;c.y+=dy/d*sp}}
function say0(arr,cb){if(li>=0&&lines.length&&say.cb){const pc=say.cb;say.cb=()=>{pc();say0(arr,cb)};return}monoHide();clearInterval(next.tm);next.typing=0;lines=arr;li=-1;say.cb=cb;next()}
// 文字が 出る とちゅうで 行が うごかない ように、のこりは 見えない 字で 先に ならべておく
function dtxSet(t,k){const e=$('dtx');e.textContent=t.slice(0,k);if(k<t.length){const s=document.createElement('span');s.style.visibility='hidden';s.textContent=t.slice(k);e.appendChild(s)}}
function next(){if(next.typing){clearInterval(next.tm);next.typing=0;$('dlg').classList.remove('typing');$('dtx').textContent=lines[li][1];return}
 li++;if(li>=lines.length){li=-1;$('dlg').classList.remove('on');$('game').classList.remove('talking');const c=say.cb;say.cb=null;if(c)c();return}
 $('game').classList.add('talking');
 $('dwho').textContent=lines[li][0];$('dlg').classList.toggle('me',lines[li][0]==='たくみ'||!!spPos(lines[li][0]));$('dlg').classList.toggle('think',!!lines[li][2]);$('dtx').textContent='';$('dlg').classList.remove('on');void $('dlg').offsetWidth;$('dlg').classList.add('on');posDlg();
 const txt=lines[li][1];$('gbox').classList.toggle('keep',/ゲージ/.test(txt));$('dlg').classList.toggle('center',!lines[li][0]&&/ゲージ/.test(txt));let k=0;clearInterval(next.tm);next.typing=1;$('dlg').classList.add('typing');next.tm=setInterval(()=>{k++;dtxSet(txt,k);if(k%2&&AC)voice(AC.currentTime,700+Math.random()*120,.05,'pluck',.04);if(k>=txt.length){clearInterval(next.tm);next.typing=0;$('dlg').classList.remove('typing')}},[75,45,22][CFG.tsp])}
$('dlg').addEventListener('pointerdown',e=>{e.stopPropagation();next()});
let toastQ=[];
function monoText(t){let m;
 if(m=t.match(/^(.+?) を 手に入れた！(?: ×(\d+))?$/))return`お、${m[1]}だ！${m[2]?' ×'+m[2]:''}`;
 if(m=t.match(/^(.+?)を ひろった$/))return`お、${m[1]}だ！`;
 if(m=t.match(/^(.+?)は もう もてないよ$/))return`うーん、${m[1]}は もう もてないや…`;
 if(t==='もう もてない！')return'うーん、もう もてないや…';
 return t}
// 数の 表示（いま 5こ／あと 15こ もてる）
function cntHtml(id){if(TOOLS.includes(id))return'';return`<small class="mc">いま ${cnt(id)}こ</small>`}
function toastC(id,t){if(mode==='play'&&S&&!TOOLS.includes(id)){ilog(id,t);return}toast(t)}
// 手に入れた 物の きろく（左下に たまって、じゅんに 消える）
function ilog(id,t){tip('item');if(talking()||$('zkpop').classList.contains('on')||$('chz').classList.contains('on')||$('qb').classList.contains('on')||$('pan').classList.contains('on')||$('game').classList.contains('busy')){setTimeout(()=>ilog(id,t),300);return}const L=$('ilog'),e=document.createElement('div'),m=t.match(/×(\d+)/),full=/もてない/.test(t),c=cnt(id),cap=capOf(id);
 const old=[...L.children].find(o=>o.dataset.id===id&&!o.classList.contains('out')&&!o.classList.contains('full'));if(old&&!full){const n=(+old.dataset.n)+(m?+m[1]:1);old.dataset.n=n;old.querySelector('span').textContent='＋'+n;old.querySelector('small').textContent='いま '+c;clearTimeout(old.tm);old.tm=setTimeout(()=>ilOut(old),3500);hudPos(1);return}
 e.dataset.id=id;e.dataset.n=m?m[1]:1;e.className='il'+(full?' full':'');e.innerHTML=`<img src="${iconURL(id)}" alt=""><b>${nm(id)}</b>${full?'<span>もう もてない</span>':`<span>＋${m?m[1]:1}</span><small>いま ${c}</small>`}`;
 L.appendChild(e);while(L.children.length>4)L.firstChild.remove();e.tm=setTimeout(()=>ilOut(e),3500);hudPos(1)}
function ilOut(e){e.classList.add('out');setTimeout(()=>e.remove(),500)}
// 画面の 上での たくみの ばしょ（CSSの px）
function pRect(){const r=cv.getBoundingClientRect(),s=PS/(cv.width/r.width);return{l:(P.x+OX-9)*s,r:(P.x+OX+9)*s,t:(P.y-24+OY)*s,b:(P.y+4+OY)*s,s}}
const hitR=(a,b,m=0)=>a.l<b.r+m&&a.r>b.l-m&&a.t<b.b+m&&a.b>b.t-m;
const boxR=e=>({l:e.offsetLeft,t:e.offsetTop,r:e.offsetLeft+e.offsetWidth,b:e.offsetTop+e.offsetHeight});
// 拾った物の 表示：上の わくの すぐ下。たくみや ふきだしに かかる 時は、左下に うつる
function hudPos(now){const L=$('ilog');if(!P||!L.children.length){L.low=0;return}hudPos.n=(hudPos.n||0)+1;if(!now&&hudPos.n%5)return;const gb=$('gbox'),on=gb.classList.contains('on'),base=on?gb:$('mm'),top=on?gb.offsetTop+gb.offsetHeight+6:$('mm').offsetTop,h=L.offsetHeight,w=L.offsetWidth,ch=$('ctl').offsetTop||$('game').offsetHeight-200,bt=ch-h-8;
 const p=pRect(),A=[p];if($('mono').classList.contains('on'))A.push(boxR($('mono')));const bad=t=>A.some(a=>hitR(a,{l:8,r:8+w,t,b:t+h},4)),qb=$('qbar').classList.contains('on');
 if(L.low?(bad(bt)||qb)&&!bad(top):bad(top)&&!bad(bt)&&!qb)L.low=!L.low;L.style.top=(L.low?bt:top)+'px'}
function toast(t){if(mode==='play'&&S&&P){mono.q.push(monoText(t));if(mono.q.length>3)mono.q.shift();if(!mono.on)mono();return}toast0(t)}
function mono(){if(scrOn()||zkPop.q.length||qFlow()){mono.on=1;$('mono').classList.remove('on');clearTimeout(mono.tm);mono.tm=setTimeout(mono,300);return}const t=mono.q.shift(),d=$('mono');if(t===undefined){mono.on=0;d.classList.remove('on');return}mono.on=1;mono.cur=t;if(t&&t.h)d.innerHTML=t.h;else d.textContent=t;d.classList.remove('on');void d.offsetWidth;d.classList.add('on');posMono();clearTimeout(mono.tm);mono.tm=setTimeout(()=>{d.classList.remove('on');setTimeout(mono,180)},Math.max(2200,Math.min(3200,(t.h?t.h.replace(/<[^>]*>/g,'').length:t.length)*110)))}
mono.q=[];
function posMono(){const d=$('mono');if(!d||!d.classList.contains('on')||!P)return;const r=cv.getBoundingClientRect(),gr=$('game').getBoundingClientRect(),k=cv.width/r.width,s=PS/k;const px=(P.x+OX)*s,head=(P.y-26+OY)*s;const w=d.offsetWidth,h=d.offsetHeight;let top=head-h-8;const low=$('dlg').classList.contains('on')&&$('dlg').classList.contains('me'),lf=Math.max(6,Math.min(gr.width-6-w,px-w/2)),me={l:lf,r:lf+w,t:top,b:top+h};const cov=['gbox','mm','clk','boss'].some(i=>{const e=$(i);return(i==='mm'||i==='clk'||e.classList.contains('on'))&&e.offsetWidth&&hitR(me,boxR(e),3)});const dn=top<8||low||cov;if(dn)top=(P.y+6+OY)*s+10;d.classList.toggle('dn',dn);d.style.left=Math.max(6,Math.min(gr.width-6-w,px-w/2))+'px';d.style.top=top+'px';d.style.setProperty('--tx',Math.max(14,Math.min(w-14,px-Math.max(6,Math.min(gr.width-6-w,px-w/2))))+'px')}
function toast0(t){const d=document.createElement('div');d.className='toast';d.textContent=t;$('toasts').appendChild(d);setTimeout(()=>d.remove(),2400);while($('toasts').children.length>3)$('toasts').firstChild.remove()}

/* ===== パネル ===== */
function panel(title,html,onClick){if(!['メニュー','ヒーター','工作台'].includes(title))$('zkpop').classList.remove('on');$('pan').classList.remove('menu');$('ptitle').textContent=title;$('pbody').innerHTML=html;$('pquit').classList.toggle('hide',/data-a="(close|ok)"/.test(html));if(!$('pan').classList.contains('on'))panel.t0=performance.now();$('pan').classList.add('on');panel.fn=onClick;$('game').classList.add('busy')}
function flushNew(){if(openMenu.pend&&S&&S.znew)for(const k of openMenu.pend)delete S.znew[k];openMenu.pend=[]}
function closePanel(){flushNew();swipeFn=null;$('pan').classList.remove('on','menu');$('game').classList.remove('busy');panel.fn=null;updHUD();setTimeout(checkQuest,200)}
$('pquit').onclick=$('pclose').onclick=()=>{if(performance.now()-(panel.t0||0)<500)return;sfx('tap');closePanel()};
$('pbody').addEventListener('click',e=>{if(performance.now()-(panel.t0||0)<500)return;const b=e.target.closest('[data-a]');if(b&&panel.fn){panel.fn(b.dataset.a,b)}});
const busy=()=>MINI.on||$('pan').classList.contains('on')||$('bigmap').classList.contains('on');
const icon=(id,n)=>`<span class="ic"><img src="${iconURL(id)}" alt="">${n!=null?`<b>${n}</b>`:''}</span>`;

// 作業台
let slots=[];
function openBench(){slots=[];rsel=null;cusSel=null;mpg=0;{const t=QUESTS[S.q]&&QUESTS[S.q].t;wbt=t==='じぶんの ロボ'||t==='ロボを かいぞうしよう'?'robo':t==='ガンの 部品'?'gun':'make'}renderBench.msg='';renderBench();if(!S.flags.benchTut)setTimeout(benchTut,80);else if(!S.flags.upTut&&upAff())setTimeout(upTut,120)}
function benchGuess(){
 if(slots.length<2)return slots.length?'<div class="guess">もう 1つ えらんでね</div>':'<div class="guess">ざいりょうを 2つか 3つ えらんでね</div>';
 const lack=[...new Set(slots)].filter(id=>cnt(id)<slots.filter(s=>s===id).length);
 const r=RECIPES.find(r=>r.in.join(',')===slots.slice().sort().join(','));
 let t,c='';
 if(!r){t=px('ques')+' うまく いかなそう……<br><small>あわせても ゴミに なるかも</small>';c='bad'}
 else if(r.out==='BREAK'){t=px('burst')+' 分かい できそう！<br><small>何が 出るかは おたのしみ</small>';c='ok'}
 else if(r.lv>dexLv()){t=`${px('sweat')} むずかしそう……<br><small>器用さ ランク${r.lv}に なったら 作れそう</small>`;c='hard'}
 else if(S.seen[r.out])t=`<span class="gi">${icon(r.out)}</span> ${nm(r.out)}が できそう！`,c='ok';
 else{t=px('spark')+' 何かが できそう……？<br><small>作ってみないと わからない</small>';c='ok'}
 if(lack.length){t=`${px('cross')} ${lack.map(nm).join('と ')}が 足りない！`;c='bad'}
 return`<div class="guess ${c}"><span class="lb">よそう</span><span class="gt">${t}</span></div>`}
let rsel=null;
const QREQ={};{const H=Q_HOUSE+1,Q=t=>QI(t);Object.assign(QREQ,{f_glass:H,f_kazari:H,f_lamp:H,f_tv:H,f_mushi:H,f_window:H,f_blind:H,f_heart:H,f_hikari:H,f_fridge:H,f_stove:H,f_robo:H,f_plant:H,f_poster:H,sandal:H,f_bed:H,f_tsukue:H,f_isu:H,f_tana:H,f_carpet:H,nipper:Q('開かない ドア'),pipespear:Q('まもる ための ぶき'),magnet:Q('空の 荷物'),shovel:Q('ゴミ山の 声'),shocker:Q('ビリビリ ガン'),cable:Q('ビリビリ ガン'),suit1:Q('ぼうご スーツ'),hammer:Q('がれきの かべ'),laserblade:Q('レーザー ガン'),headlight:Q('くらやみの かいだん'),cutter:Q('さびた 柱'),tank:Q('さびた 柱')+1,jetshoes:Q('ジェット シューズ'),nejigun:Q('西か 東か'),cleandrink:Q('西か 東か'),lockerbox:9999,spike:Q('西か 東か'),barrier:Q('西か 東か'),suit2:Q('ぽかぽか スーツ'),suit3:Q('こおった なみだ'),lionsword:Q('ライオン キャノン'),boat:Q('ホバー ボート')})}
const qOk=o=>S.q>=(QREQ[o]||0);
function recOpen(r){if(!qOk(r.out))return false;return r.out==='lockerbox'&&S.built.box||TOOLS.includes(r.out)&&toolT(r.out)>=0||r.lv<=dexLv()&&r.in.every(i=>S.seen[i]||cntA(i)>0)}
function recOut(r){return r.out==='BREAK'?'ha':r.out}
function recName(r){return r.out==='BREAK'?'ガラクタを 分かい':nm(r.out)}
function renderBench(){
 if(wbt==='up'){renderUp();return}if(wbt==='gun'){renderGun();return}if(wbt==='robo'){renderRobo();return}
 const lv=dexLv(),nx=DEX[lv]||null;
 const own=r=>TOOLS.includes(r.out)&&toolT(r.out)>=0||r.out==='lockerbox'&&!!S.built.box||gearDone(r.out);
 const can=r=>!own(r)&&[...new Set(r.in)].every(x=>cntA(x)>=r.in.filter(y=>y===x).length);
 if(!S.made){S.made={};for(const r of RECIPES)if(r.out==='BREAK'?S.seen.ha:S.seen[r.out])S.made[r.out]=1}
 const grp=r=>!recOpen(r)?3:!S.made[r.out]&&!own(r)?0:can(r)?1:2;
 const L=RECIPES.map((r,i)=>({r,i,g:grp(r)})).sort((a,b)=>a.g-b.g||a.r.lv-b.r.lv||a.i-b.i);
 const e=rsel!=null?RECIPES[rsel]:null;let h=wbTabs()+`<div class="bhd"><span>器用さ ランク ${lv}</span>${nx?`<span class="bar"><i style="width:${(S.dex-DEX[lv-1])/(nx-DEX[lv-1])*100}%"></i></span>`:''}<span>レシピ ${L.filter(x=>recOpen(x.r)).length}/${L.length}</span></div>`;
 let pop='';
 if(e&&recOpen(e)){const ok=can(e),n=tapsOf(e);
  pop=`<div class="rpop" data-a="rx"><div class="rpc" data-a="nop"><img class="ri" src="${iconURL(recOut(e))}" alt=""><b class="rn">${recName(e)}</b><span class="rhv">いま もっている 数：<b>${e.out==='BREAK'?`ギザギザ鉄 ${cntA('ha')}・鉄の 板 ${cntA('ita')}・はぐるま ${cntA('gear')}`:cntA(e.out)+'こ'}</b>${cntB(e.out)&&e.out!=='BREAK'?`<small>（ロッカー ${cntB(e.out)}）</small>`:''}</span>
   <div class="rin">${[...new Set(e.in)].map(x=>{const need=e.in.filter(y=>y===x).length,hv=cntA(x);return`<span class="${hv<need?'miss':''}"><img src="${iconURL(x)}" alt="">${nm(x)}<b><small>いま</small> ${hv}${cntB(x)?`<small>（ロッカー ${cntB(x)}）</small>`:''}　<small>いる</small> ${need}</b></span>`}).join('')}</div>
   ${renderBench.msg?`<p class="qok">${renderBench.msg}</p>`:own(e)?`<p class="qok">${GEAR(e.out)?'もう 作った そうびだよ。そうびは 1回だけ 作れるよ。':'もう もっている どうぐだよ。'}</p>`:ok?'':'<p class="miss">ざいりょうが 足りない</p>'}
   <div class="rcb">${ONE(e.out)?'':`<button data-a="go" ${ok?'':'disabled'}><b>ていねいに 作る</b><small>トン！×${n}　いい物が できるかも</small></button>`}${(()=>{const mx=ok?canN(e):0;return`<div class="qrow"><span>${ONE(e.out)?(GEAR(e.out)?'作る<small>そうびは 1回だけ 作れる</small>':'作る<small>1こだけ もてる どうぐ</small>'):'てきとうに 作る<small>すぐ できる（ふつう）</small>'}</span><button data-a="quick1" class="q" ${mx>=1?'':'disabled'}>作る</button></div>`})()}</div>
   <button class="rbk" data-a="rx">もどる</button></div></div>`}
 else if(e){const need=e.lv>lv?`器用さ ランク${e.lv}で かいほう`:'まだ 見つけていない ざいりょうが ある';
  pop=`<div class="rpop" data-a="rx"><div class="rpc" data-a="nop"><img class="ri sil" src="${iconURL(recOut(e))}" alt=""><b class="rn">？？？</b><p>ヒント：${need}</p><button class="rbk" data-a="rx">もどる</button></div></div>`}
 h+=`<div class="zd rcd"><img class="bxim" src="${pxURL('book')}" alt=""><div class="gr"><b>作り方の 本</b><small>作りたい 物を タップしてね</small></div></div>`;
 renderBench.msg='';
 h+=mgrid(L,({r,i,g})=>{const op=recOpen(r),ok=op&&can(r);return`<button data-a="r${i}" class="${op?'':'no'} ${rsel===i?'on':''} ${op&&!ok?'ng':''} ${op&&(ok||own(r))?'hn':''}">${g===0?'<b class="nw">NEW</b>':''}<img src="${iconURL(recOut(r))}" alt="" class="${op?'':'sil'}"><small>${op?recName(r):'？？？'}</small>${op&&r.out!=='BREAK'&&cntA(r.out)&&!own(r)?`<small class="k hv">もっている ${cntA(r.out)}</small>`:''}${op?(own(r)?`<b class="n own">${GEAR(r.out)?'作った':'ある'}</b>`:ok?'<b class="n ok">作れる</b>':''):`<small class="k">${r.lv>dexLv()?'ランク'+r.lv:'ざいりょう？'}</small>`}</button>`},'','ivg rcg',0,0,[4,4]);
 h=`<div class="mbody">${h}</div><button class="big w quit" data-a="close">とじる</button>${pop}`;
 panel('工作台',h,(a)=>{
  if(a==='close'){sfx('tap');closePanel();return}
  if(a==='rx'){rsel=null;sfx('tap');renderBench();return}
  if(a.startsWith('Wt_')){wbt=a.slice(3);rsel=null;mpg=0;renderBench.msg='';sfx('tap');renderBench();return}
  if(a==='p-'){mpg--;sfx('tap');renderBench();return}if(a==='p+'){mpg++;sfx('tap');renderBench();return}
  if(a[0]==='r'){const v=+a.slice(1);rsel=rsel===v?null:v;sfx('tap');renderBench();return}
  if(a==='go'&&e){slots=e.in.slice();craft();return}
  if(a.startsWith('quick')&&e){const v=a.slice(5);quickCraft(e,v==='A'?canN(e):+v||1);return}
 });
 $('pan').classList.add('menu');swipeFn=d=>{const nav=$('pbody').querySelector('.pnav');const pages=nav?+nav.querySelector('span').textContent.split('/')[1]:1;if(d>0&&mpg<pages-1)mpg++;else if(d<0&&mpg>0)mpg--;else return;sfx('tap');renderBench();return 1};
}
function craft(){
 const key=slots.slice().sort().join(',');
 if(!slots.every((id,i)=>cntA(id)>=slots.filter(s=>s===id).length)){toast('ざいりょうが 足りない');return}
 const r=RECIPES.find(r=>r.in.join(',')===key);
 if(!r){sfx('ng');return}
 if(r.lv>dexLv()){sfx('ng');say([['たくみ',`うーん……まだ ぼくには むずかしい。器用さ ランク${r.lv}に なったら 作れそうだ。`],['','（いろいろな 物を 作ると 器用さが 上がるよ）']]);return}
 if(window.__craftAuto){finishCraft(r,window.__craftAuto);return}
 startHammer(r);
}
// トンカン ミニゲーム：うごく 印が まんなかに 来た ときに タップ！
let HM=null;
const TAP3=['shocker','suit1','laserblade','spike'],TAP1=['BREAK','cable'];
const tapsOf=r=>TAP1.includes(r.out)?1:TAP3.includes(r.out)?3:2;
function startHammer(r){const N=tapsOf(r);
 const lv=dexLv(),gap=lv-r.lv,spd=Math.max(.7,Math.min(2,1+r.lv*.25-gap*.15));
 HM={r,hits:[],pos:0,dir:1,spd,on:true,lock:0,N};
 const nmo=r.out==='BREAK'?'ガラクタを 分かいしよう！':`${S.seen[r.out]?nm(r.out):'？？？'}を 作るぞ！`;
 panel('工作台',`<p class="pp">${nmo}</p><p class="pp">むずかしさ <b class="stars">${'★'.repeat(r.lv)}${'☆'.repeat(Math.max(0,4-r.lv))}</b></p>
 <p class="pp">うごく 印が まんなかに 来たら「トン！」を タップ！（${N}回）</p>
 <div class="hm"><div class="hmg"></div><div class="hmz"></div><div class="hmm" id="hmm"></div></div>
 <div class="hmr" id="hmr">${'<span>？</span>'.repeat(N)}</div><p class="hml" id="hml">&nbsp;</p>
 <button class="big htap" id="htap">トン！</button>`,()=>{});
 if(!S.flags.hmTut){S.flags.hmTut=1;setTimeout(()=>tutorial([{el:()=>document.querySelector('#pbody .hm'),t:'工作の しかた！<br>うごく 印が、まんなかの 光った ところに 来たら……'},{el:()=>$('htap'),fx:'tap',fpos:()=>ctrOf($('htap')),t:'この「トン！」ボタンを タップ！<br>まんなかに 近いほど、いい 物が できるよ。'}]),120)}
 $('htap').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();hamTap()});
 let last=performance.now();
 const loop=now=>{if(!HM||!HM.on||!$('hmm'))return;const dt=Math.min(.05,(now-last)/1000);last=now;
  HM.pos+=HM.dir*HM.spd*dt*1.4;if(HM.pos>1){HM.pos=1;HM.dir=-1}if(HM.pos<0){HM.pos=0;HM.dir=1}
  $('hmm').style.left=(HM.pos*100)+'%';requestAnimationFrame(loop)};
 requestAnimationFrame(loop);
}
function hamTap(){
 if(!HM||!HM.on||HM.lock>performance.now())return;HM.lock=performance.now()+180;
 const d=Math.abs(HM.pos-.5),g=d<.07?2:d<.19?1:0;HM.hits.push(g);
 sfx(g?'hit':'tap');if(g===2)sfx('chop');
 $('hml').textContent=['おしい！','いいね！','ピッタリ！！'][g];$('hml').className='hml g'+g;
 $('hmr').innerHTML=[...Array(HM.N).keys()].map(i=>`<span class="${HM.hits[i]==null?'':'g'+HM.hits[i]}">${HM.hits[i]==null?'？':['×','○','◎'][HM.hits[i]]}</span>`).join('');
 $('htap').style.transform='scale(.92)';setTimeout(()=>{if($('htap'))$('htap').style.transform=''},90);
 HM.spd*=1.12;
 if(HM.hits.length>=HM.N){HM.on=false;const sc=Math.round(HM.hits.reduce((a,b)=>a+b,0)*3/HM.N),r=HM.r;setTimeout(()=>finishCraft(r,sc),550)}
}
const canN=r=>gearDone(r.out)?0:GEAR(r.out)?(r.in.every(x=>cntA(x)>=r.in.filter(y=>y===x).length)?1:0):r.out==='lockerbox'?(S.built.box?0:1):TOOLS.includes(r.out)?(toolT(r.out)>=0?0:1):Math.min(...[...new Set(r.in)].map(x=>Math.floor(cntA(x)/r.in.filter(y=>y===x).length)));
function quickCraft(r,n){n=n||1;
 if(!r.in.every(id=>cntA(id)>=r.in.filter(s=>s===id).length)){toast('ざいりょうが 足りない');return}
 if(r.lv>dexLv()){sfx('ng');toast(`まだ むずかしい……器用さ ランク${r.lv}に なったら 作れそうだ`);return}
 const lv0=dexLv(),got={};let k=0;
 for(;k<n&&canN(r)>0;k++){r.in.forEach(id=>takeA(id));(S.made=S.made||{})[r.out]=1;let out=r.out;
  if(out==='BREAK'){const v=Math.random();out=!S.seen.ha?'ha':breakOut()}
  const first=!S.seen[out];giveC(out,1);got[out]=(got[out]||0)+1;S.dex+=first?1:.5;
}
 sfx('craft');tire(1.5*(k||1));FX.push({k:'num',x:P.x,y:P.y-26,t:.9,v:k>1?`ポン×${k}！`:'ポン！'});
 const txt=Object.entries(got).map(([id,c])=>nm(id)+(c>1?` ${c}こ`:'')).join('・');
 {const gs=Object.keys(got).filter(GEAR);renderBench.msg=`ポン！ ${txt}が できた`+(gs.length?`<br><small>下の「${SLN[IT[gs[0]][2]]}」の マスで ${VB[IT[gs[0]][2]][0]}よ</small>`:'');if(gs.some(id=>gearTut.pend===id))setTimeout(()=>{if($('pan').classList.contains('on')&&$('ptitle').textContent==='工作台')closePanel()},1100)}monoNow(Object.keys(got).some(GEAR)?`${txt}が できた！`:`${txt}が できた（ふつうの できばえ）`);if(dexLv()>lv0){sfx('quest');setTimeout(()=>toast(`器用さ ランクが ${dexLv()}に 上がった！`),900)}
 checkQuest();save();if($('pan').classList.contains('on')&&$('ptitle').textContent==='工作台')renderBench()}
function finishCraft(r,score){
 HM=null;
 if(!r.in.every(id=>cntA(id)>=r.in.filter(s=>s===id).length)){closePanel();toast('ざいりょうが 足りない');return}
 const lv0=dexLv(),need=Math.max(0,2-(lv0-r.lv)),fstB=r.out==='BREAK'&&!S.seen.ha,ok=fstB||score>=need,great=score>=5;
 r.in.forEach(id=>takeA(id));(S.made=S.made||{})[r.out]=1;
 let out=r.out,title,msg='',exp;
 const first=!S.seen[out==='BREAK'?'ha':out];
 if(!ok){
  const keep=r.in.slice();{const C=keep.map((k,i)=>i).filter(i=>!/^p_/.test(keep[i])),i=C.length?C[Math.floor(Math.random()*C.length)]:-1;if(i>=0)keep.splice(i,1)} // ボスの 部品は 1つしか ないので、なくさない
  keep.forEach(id=>giveC(id,1));
  exp=1;title='しっぱい……';msg='こわれちゃった。でも ざいりょうは ほとんど のこったよ。しっぱいも けいけん！';sfx('ng');out=null;
 }else{
  if(out==='BREAK'&&fstB){out='ha';title='に 分かい できた！'}else if(out==='BREAK'){const v=Math.random()-lv0*.02-(great?.05:0);out=v<.02+lv0*.01?'rarechip':breakOut();title=out==='rarechip'?'なんと、レアチップが 出てきた！':`${nm(out)}に なった！`}
  else title=`${nm(out)}が できた！`;
  giveC(out,1);sfx(out==='rarechip'||great?'quest':'craft');
  exp=(first?3:1)*(great?2:1);
  if(great){const gear='waxk'.includes(IT[out][2]);S.good=S.good||{};
   if(gear&&!S.good[out]){S.good[out]=1;title=`いい ${IT[out][0]}★が できた！`;msg=`できばえ さいこう！ ${IT[out][2]==='w'?'こうげき ＋2':IT[out][2]==='a'?'まもり ＋1':'ぴかぴか'}の とくべつな 物！ けいけんも 2ばい！`}
   else if(!gear&&r.out!=='BREAK'&&!ONE(out)){giveC(out,1);msg='できばえ さいこう！ おまけで もう1こ できた！ けいけんも 2ばい！'}
   else msg='できばえ さいこう！ けいけんが 2ばい！'}
  if(GEAR(out))msg+=` 下の「${SLN[IT[out][2]]}」の マスで ${VB[IT[out][2]][0]}よ。`;
  if(out==='tank'&&S.tank===0)msg+=' ポンプで 水を くもう。';
  if(out==='nejigun')msg+=' もつと、自動で うつよ！';
 }
 const pct=()=>{const l=dexLv(),a=DEX[l-1],b=DEX[l];return b?(S.dex-a)/(b-a)*100:100};
 const p0=pct();S.dex+=exp;const up=dexLv()>lv0,p1=up?100:pct();
 panel('工作台',`<div class="cres ${ok?(great?'great':''):'fail'}">${out?`<div class="cbig"><img src="${iconURL(out)}" alt=""></div>`:'<div class="cbig fail">'+px('burst','big')+'</div>'}
  <p class="ct">${title}</p>${msg?`<p class="pp">${msg}</p>`:''}
  <p class="cx">器用さ EXP <b>＋${exp}</b></p><div class="dex"><span>ランク ${lv0}</span><span class="bar wide"><i id="cxb" style="width:${p0}%"></i></span></div>
  <p class="cup" id="cup">${up?`器用さ ランクが ${dexLv()}に 上がった！`:'&nbsp;'}</p>
  ${canN(r)>0&&r.lv<=dexLv()?`<button class="big b" data-a="again">続けて 作る<small style="display:block;font-size:13px">（のこり ${canN(r)}回 作れる）</small></button>`:''}
  <div style="display:flex;gap:8px;margin-top:8px"><button class="big" style="flex:1" data-a="back">工作台に もどる</button><button class="big" style="flex:1" data-a="ok">おわる</button></div></div>`,a=>{
   if(a==='again'){if(canN(r)>0){slots=r.in.slice();craft()}return}
   if(a==='back'){slots=[];renderBench();checkQuest();save();return}
   if(a==='ok'){slots=[];closePanel();checkQuest();save()}});
 setTimeout(()=>{const b=$('cxb');if(b)b.style.width=p1+'%'},120);
 if(up){setTimeout(()=>{sfx('quest');const c=$('cup');if(c)c.classList.add('on')},900)}
 save();
}


// たてもの
function openLot(L){
 const B=BUILD[L.id],ok=Object.entries(B.need).every(([k,n])=>cnt(k)>=n);
 panel(B.n+'を なおす',`<p class="pp">${B.d}</p><div class="need">${Object.entries(B.need).map(([k,n])=>`<div class="${cnt(k)>=n?'ok':''}">${icon(k)}<span>${nm(k)}</span><b>${cnt(k)} / ${n}</b></div>`).join('')}</div><button class="big" data-a="b" ${ok?'':'disabled'}>${ok?'なおす！':'ざいりょうが 足りない'}</button>`,a=>{
  if(a!=='b')return;Object.entries(B.need).forEach(([k,n])=>take(k,n));S.built[L.id]=S.day;sfx('build');closePanel();
  applyCave();applyIe();FX.push({k:'burst',x:(L.x+L.w/2)*TS,y:(L.y+.5)*TS,t:.3});
  if(S.dex<DEX[2]){S.dex=DEX[2];setTimeout(()=>{sfx('quest');toast('電車を なおして うでが 上がった！ 器用さ ランク3！')},2200)}
  FX.push({k:'dust',x:(L.x+L.w/2)*TS,y:(L.y+L.h/2)*TS,t:1});
  say([['たくみ','トンカン トンカン……。'],['たくみ',B.n+'が できた！ まどに 明かりが ついたぞ。']]);checkQuest();save()});
}
// たき火
const BURN=[0,.25,.12,.05,0],GOODC=[0,0,.1,.2,.33],JYO={fnikuman:'jyoniku',fpizza:'jyooyaki'};
function burnRate(){return BURN[Math.min(dexLv(),4)]||0}
function openFire(keep){if(!keep)mpg=0;
 if(!S.flags.fireTut){setTimeout(()=>{const b=document.querySelector('#pbody .frow');if(!b||!$('pan').classList.contains('on'))return;S.flags.fireTut=1;tutorial([{t:'もっている れいとうの 食べ物が ここに ならぶよ。',el:()=>document.querySelector('#pbody .frow')},{t:'「あたためる！」を おすと、ほかほかの 食べ物に なる！ あたためると おなかが たくさん もどるよ。',el:()=>document.querySelector('#pbody .frow button')||document.querySelector('#pbody .frow')}])},450)}
 const br=burnRate(),bt=br>=.2?'こげやすい':br>=.1?'ちょっと こげやすい':br>0?'たまに こげる':'こげない！';
 const raws=[...new Set(COOK.map(c=>c[0]))],outs=[...new Set(COOK.map(c=>c[1]))];const gc=GOODC[Math.min(dexLv(),4)]||0;
 const have=raws.filter(a=>cntA(a)>0),done=outs.filter(b=>cntA(b)>0);
 const chip=id=>`<span class="fc">${icon(id)}<small>${nm(id)}</small><b>${cntA(id)}こ</b>${cntB(id)?`<small class="bx">ロッカー ${cntB(id)}</small>`:''}</span>`;
 const cook=COOK.filter(([a])=>cntA(a)>0);
 const zz=isNight()&&!S.built.ie,FP=innerHeight>=900?(zz?4:5):zz?(innerHeight<730?2:3):4,FPG=Math.max(1,Math.ceil(cook.length/FP));if(mpg>=FPG)mpg=FPG-1;
 const kit=CUR==='ie';let h=cook.length?`<p class="fhd">れいとうの 物を ${kit?'キッチン':'ヒーター'}で あたためよう！</p><div class="fls">${cook.length>1||cook.some(([a])=>cntA(a)>1)?`<button class="fallb" data-a="Ball">${px('fire')} ぜんぶ まとめて あたためる（${cook.reduce((s,[a])=>s+cntA(a),0)}こ）</button>`:''}${cook.slice(mpg*FP,mpg*FP+FP).map(([a,b])=>`<div class="frw"><button class="frow" data-a="c${a}"><span class="fi">${icon(a)}<small>${nm(a).replace(' ','<br>')}</small><b>×${cntA(a)}</b></span><span class="far">${px('fire')}<i>→</i></span><span class="fi">${icon(b)}<small>${nm(b).replace(' ','<br>')}</small>${cntA(b)?`<b class="g">いま ${cntA(b)}</b>`:''}</span><span class="fgo">あたためる！</span></button>${cntA(a)>1?`<button class="fall1" data-a="A${a}">ぜんぶ<br>${cntA(a)}こ</button>`:''}</div>`).join('')}</div>${FPG>1?`<div class="pnav"><button data-a="p-" ${mpg?'':'disabled'}>＜</button><span>${mpg+1} / ${FPG}</span><button data-a="p+" ${mpg<FPG-1?'':'disabled'}>＞</button></div>`:''}`
  :`<div class="fnone">${px('fire','big')}<p>あたためる 物を もっていない……</p><small>ロボットや ドローンの 荷物を もってこよう</small></div>`;
 if(zz)h+=`<button class="big b" data-a="sleep">ここで ねる（夜が あける）</button><p class="pp">ねている 間も おなかは へるよ。ねる 前に 食べておこう。</p>`;
 panel(CUR==='ie'?'キッチン':'ヒーター',h,a=>{
  const cook1=(id,q)=>{const out=COOK.find(c=>c[0]===id)[1];if(!cntA(id))return null;takeA(id);
   if(Math.random()<(GOODC[Math.min(dexLv(),4)]||0)){const o2=0;giveC(out,2);S.cooked=(S.cooked||0)+1;S.goodc=(S.goodc||0)+1;if(!q){sfx('piro');FX.push({k:'num',x:P.x,y:P.y-24,t:1.1,v:'じょうず！'});FX.push({k:'burst',x:P.x,y:P.y-20,t:.22});toast(o2?`じょうずに できた！ ${nm(o2)}だ！`:`じょうずに できた！ ${nm(out)}が 2こ！`)}return o2?[o2,1]:[out,2]}
   giveC(out,1);S.cooked=(S.cooked||0)+1;if(!q){sfx('cook');toast(`${nm(out)}が できた！`)}return[out,1]};
  if(a==='p-'){mpg--;sfx('tap');openFire(1);return}if(a==='p+'){mpg++;sfx('tap');openFire(1);return}
  if(a[0]==='c'){if(cook1(a.slice(1)))openFire(1);save();return}
  if(a==='Ball'||a[0]==='A'){const ids=a==='Ball'?COOK.filter(([x])=>cntA(x)>0).map(c=>c[0]):[a.slice(1)],got={};for(const id of ids){let n=cntA(id);while(n-->0){const r=cook1(id,1);if(!r)break;got[r[0]]=(got[r[0]]||0)+r[1]}}
   if(!Object.keys(got).length)return;sfx('cook');FX.push({k:'burst',x:P.x,y:P.y-20,t:.3});const ls=Object.entries(got).filter(([k])=>k!=='gomi').map(([k,v])=>nm(k)+'×'+v);
   say([['たくみ','まとめて あたためたぞ！'],['',ls.join('、')]]);closePanel();checkQuest();save();return}

  if(a==='sleep'){closePanel();sleep(false)}
 });
}
/* ===== ねる・朝 ===== */
function sleep(inHouse,forced){if(sleep.on)return;sleep.on=1;setTimeout(()=>sleep.on=0,1500);
 $('fade').classList.add('on');sfx('sleep');
 setTimeout(()=>{
  if(S.time>=5*60)S.day++;S.time=6*60;S.flags.nt=(S.flags.nt||0)+1;S.flags.dfc=0;morning();S.hp=S.hpMax;S.mz=100;S.flags.slept1=1;
  $('fade').classList.remove('on');
  say([['たくみ','ふわぁ……よく ねた！ 元気 いっぱいだ！'],...(S.rain?[['たくみ','きょうは 雨だ。やねに 当たる 音が 聞こえる。']]:[])],()=>checkQuest());save();checkQuest()
 },900);
}
function morning(){
 S.rain=Math.random()<.25?1:0;
 // もてなかった 落とし物：キキが 仲間に なる 前は なくなる。仲間に なったら サルたちが 物置へ
 {syncMap();let got={},lost=0;for(const id in S.m||{}){const st=S.m[id];if(!st.drops)continue;st.drops=st.drops.filter(d=>{if(!d.lt)return true;lost++;return false})}S.drops=mapState(CUR).drops;
  const gk=Object.keys(got);if(gk.length)setTimeout(()=>toast('ウルルの 仲間の ロボットたちが、おちていた 物を ロッカーに はこんでくれた！（'+gk.map(k=>nm(k)+'×'+got[k]).join('、')+'）'),600)}
 // ひろばで まっている カイは 荷物を キャッチして 荷物ボックスに 入れてくれる
 {const fb=S.comp.kai;if(fb&&!fb.party){const pool=[['fonigiri',50],['fcurry',30],['framen',10],['fcake',10]],n=1+Math.floor(Math.random()*2)+((fb.love||0)>=10?1:0),got={};S.ikesu=S.ikesu||{};for(let i=0;i<n;i++){let v=Math.random()*100,f='fonigiri';for(const[k,w]of pool){v-=w;if(v<=0){f=k;break}}if(Object.values(S.ikesu).reduce((a,b)=>a+b,0)<30){S.ikesu[f]=(S.ikesu[f]||0)+1;got[f]=(got[f]||0)+1}}const gk=Object.keys(got);setTimeout(()=>toast(gk.length?`${fb.name}が 荷物を キャッチして 荷物ボックスに 入れてくれた！（${gk.map(k=>nm(k)+'×'+got[k]).join('、')}）`:`${fb.name}の 荷物ボックスが いっぱい！ 荷物を 出してあげよう。`),1800)}}
 S.ftako=0;
 compGifts();
 syncMap();
 for(const id in S.m){const st=S.m[id];st.bpick={};if(id===S.map)S.bpick=st.bpick;for(const k in st.chop){const[a,b]=k.split(',').map(Number),ct=treeCut(id,a,b),dd=S.day-st.chop[k];if(ct==='magic'?dd>=1:ct!=='once'&&dd>=3)delete st.chop[k]}if(st.rk&&rockRegen(id))for(const k in st.rk)if(T0()+1e6-st.rk[k]>=4320)delete st.rk[k]}applyRk();if(S.mrk)for(const k in S.mrk)if(S.day-S.mrk[k]>=1)delete S.mrk[k];applyMagic();
 linkMap(CUR);spawnDrops();
}
function faint(){
 if(DF.on){dfEnd(0);return}
 if(faint.on)return;faint.on=1;const fCur=CUR;$('fade').classList.add('on');sfx('lose');
 setTimeout(()=>{if(CUR!=='machi')goMap('machi',null,1);S.day++;S.time=6*60;morning();S.hp=30;S.mz=60;S.poison=0;P.kb=null;P.stunT=0;
  if(S.built.ie){P.x=(HOUSE.x+1.5)*TS;P.y=(HOUSE.y+3.7)*TS}else{P.x=(FIRE.x+.5)*TS;P.y=(FIRE.y+1.6)*TS}
  $('fade').classList.remove('on');faint.on=0;const bf=T-FIGHT_T<8&&BREC[fCur]&&!(S.boss&&S.boss[fCur])&&MOBS.some(m=>MDEF[m.k]&&MDEF[m.k].boss&&m.hp>0&&Math.hypot(m.x-P.x,m.y-P.y)<220);if(bf){S.flags.bfn=(S.flags.bfn||0)+1}const cp=S.comp&&(partyL()[0]||{}).name,tipL=bf&&S.flags.bfn%3===0?[[cp||'たくみ',cp?'たくみ、ボスに 何回も やられてるね……。たたかいの コツを おしえてあげる！':'……なんども やられた。たたかいかたを かんがえよう。'],[cp||'たくみ','1. まずは 近くの ロボットを たおして「けいけん」を ためよう。レベルが 上がるよ。'],[cp||'たくみ','2. 食べ物を たくさん もっていこう。たたかいの とちゅうでも「どうぐ」から 食べられる。'],[cp||'たくみ','3. ボスの 頭に 赤い「！」が 出たら、はなれて よける。止まった 時だけ 近づいて こうげき！'],[cp||'たくみ',`4. めやすは レベル ${BREC[fCur]+1}。いまは レベル ${(S.str||0)+1}。あせらず いこう！`]]:[];
  say((T-FIGHT_T<8?[['たくみ','……う、うーん。たおれて しまったみたいだ。 気が ついたら ひろばに もどっていた。'],['たくみ',(()=>{const nd=bf?BREC[fCur]-(S.str||0):0;return !bf?`あいてが つよすぎた……。もっと ロボットを たおして レベルを 上げよう。（いまの レベル ${(S.str||0)+1}）`:nd>0?`あいてが つよすぎた……。レベルが あと ${nd}つ ほしい！（いまの レベル ${(S.str||0)+1} → めやす レベル ${BREC[fCur]+1}）`:`あいてが つよすぎた……。レベルは たりているから、そうびや 食べ物を 見なおそう。（いまの レベル ${(S.str||0)+1}）`})()],['たくみ','食べ物を もっていって、とちゅうで 食べるのも だいじだ。']]:[['たくみ','……う、うーん。たおれて しまったみたいだ。 気が ついたら ひろばに もどっていた。'],['たくみ','おなかと のどに 気をつけなくちゃ。']]).concat(tipL));save()},1400);
}

/* ===== ボタン ひとつで：こうげき・はなす・しらべる ===== */
// たくみの まわりで いちばん 近くて、むいている 方の「しらべられる 物」を さがす
function rectHit(k,x,y,w,h,extra){return Object.assign({k,rx:x,ry:y,rw:w,rh:h,x:x+w/2,y:y+h/2},extra||{})}
/* つり場：決まった 場所でだけ つれる */
const FISHA={machi:[[27,18],[27,23]],odori:[[33,3],[42,3]],minato:[[27,9],[13,17],[34,10]],dump:[[13,24],[17,15]],dome:[[14,16]]};
function fishPts(){fishPts.c=fishPts.c||{};const id=CUR;if(fishPts.c[id])return fishPts.c[id];let an=FISHA[id];if(!an)return fishPts.c[id]=[];const D=MAPS[id],M=D.M;
  const isW=c=>c==='L'||c==='W',cand=[];for(let y=1;y<D.H-1;y++)for(let x=1;x<D.W-1;x++){if(!isW(M[y][x]))continue;const ld=[[0,1],[0,-1],[1,0],[-1,0]].find(([a,b])=>{const t=M[y+b]&&M[y+b][x+a];return t&&!isW(t)&&!block(x+a,y+b)});if(ld)cand.push({x,y,c:M[y][x],lx:x+ld[0],ly:y+ld[1]})}
 const out=[];for(const a of an){let best=null,bd=1e9;for(const c of cand){const d=Math.hypot(c.x-a[0],c.y-a[1]);if(d<bd&&!out.some(o=>Math.hypot(o.x-c.x,o.y-c.y)<6)){bd=d;best=c}}if(best)out.push(best)}return fishPts.c[id]=out}
const foeNear=()=>MOBS.some(m=>{const D=MDEF[m.k];return D&&(D.aggr||D.boss||D.atk)&&!m.sl&&Math.hypot(m.x-P.x,m.y-P.y)<120});
function findTarget(){
 if(!S||DF.on)return null;
 const[fx,fy]=P.ax!=null?[P.ax,P.ay]:DIRV[P.dir];
 // 前に 動物が いたら こうげきが 先
 const C=[],V=CUR==='machi';
 if(V)for(const L of LOTS){
  C.push(rectHit('lot',L.x*TS,L.y*TS,L.w*TS,L.h*TS,{L,n:S.built[L.id]?BUILD[L.id].n:'こわれた 電車'}))}
 if(V&&S.comp.kai)C.push(rectHit('ikesu',IKESU.x*TS,IKESU.y*TS-4,IKESU.w*TS,TS+4,{n:S.comp.kai.name+'の 荷物ボックス'}));
 if(V){C.push(rectHit('pil',PIL.x*TS,PIL.y*TS-10,2*TS,2*TS+10,{n:'コアの 柱'}));C.push(rectHit('fm',FMP.x*TS-2,FMP.y*TS-10,TS+4,TS+10,{n:'フード マシン'}))}
 if(picoOn()&&CUR==='shelter')C.push(rectHit('ev',PICOP.x*TS,PICOP.y*TS-4,TS,TS+4,{npc:1,n:'小さな ロボット',f:wakePico}));
 if(CUR==='shelter'&&!S.flags.door)C.push(rectHit('ev',7*TS,11*TS+4,2*TS,TS,{n:'開かない ドア',f:()=>{if(cnt('nipper'))openDoor();else say([['たくみ','ドアに 太い コードが からまっている。ニッパーで 切れそうだ。']])}}));
 for(const[m,k,p,f,n]of[['dump','roro',RORO,meetRoro,'？？？'],['dome','hana',HANAP,meetHana,S.flags.hanaMet?'ハナ':'？？？'],['minato','kai',KAIP,meetKai,S.flags.kaiMet?'カイ':'？？？'],['reitou','gad',GADP,meetGad,'こおった ロボット']])if(CUR===m&&!S.comp[k]&&evOn(k))C.push(rectHit('ev',p.x*TS-2,p.y*TS-6,TS+4,TS+6,{npc:1,n,f}));
 if(CUR==='metro'&&!S.comp.mio){if(!S.flags.shut)C.push(rectHit('ev',27*TS,11*TS,4*TS,TS,{npc:1,n:'シャッター',f:shutter}));else C.push(rectHit('ev',MIOP.x*TS,MIOP.y*TS-6,TS,TS+6,{npc:1,n:'ミオ',f:meetMio2}))}
 if(CUR==='metro')FUSEP.forEach(([x,y],i)=>{if(fuseOn(i))C.push(rectHit('ev',x*TS,y*TS,TS,TS,{n:'ヒューズ',f:()=>takeFuse(i)}))});
 if(CUR==='tower'&&!S.flags.ojii)C.push(rectHit('ev',OJIP.x*TS-4,OJIP.y*TS-8,TS+8,TS+8,{n:'ガラスの カプセル',f:meetOji}));
 if(SWS[CUR])SWS[CUR].forEach(([x,y],i)=>C.push(rectHit('ev',x*TS,y*TS-8,TS,TS+8,{n:SWN[CUR],f:()=>hitSw(i)})));
 if(CUR==='ie')for(const f of S.fur||[]){const d=FUR[f.id];C.push(rectHit('fur',f.x*TS,f.y*TS-(d.up||0),d.w*TS,d.h*TS+(d.up||0),{f,n:nm(f.id)}))}
if(CUR==='ie'&&S.built.ie){const K=ieKit();C.push(rectHit('fire',K.k.x*TS,K.k.y*TS,TS,TS,{n:'キッチン'}))}
 for(const q of MAPS[CUR].spr)C.push(rectHit('tile',q.x*TS,q.y*TS,2*TS,2*TS,{c:'Q',tx:q.x,ty:q.y,n:'ポンプ'}));
 for(const q of MAPS[CUR].ben)C.push(rectHit('tile',q.x*TS,q.y*TS,2*TS,TS,{c:'K',tx:q.x,ty:q.y,n:'工作台'}));
 for(const c of compHere())C.push(rectHit('npc',c.x-6,c.y-16,12,16,{c,npc:1,n:c.name}));
 if(CUR==='metro'||CUR==='shelter'){const[NL,nk]=NCH();NL.forEach(([x,y],i)=>C.push(rectHit('niche',x*TS,y*TS,TS,TS+4,{n:S[nk]&&S[nk][i]?'ランプ':'かべの くぼみ',ni:i})))}
 if(himiOn())C.push(rectHit('himi',HIMI.x*TS,HIMI.y*TS,TS,TS,{n:'光る 地面'}));
 if(CUR==='machi'&&bellOn())C.push(rectHit('bell',BELL.x*TS,BELL.y*TS-10,TS,TS+10,{npc:1,n:'ぼうえい ベル'}));
 if(CUR==='machi')C.push(rectHit('kao',KAO.x*TS,KAO.y*TS-10,TS,TS+10,{npc:1,n:'ゲーム マシン'}));
 if(hideOn())C.push(rectHit('kid',S.hide.x*TS-4,S.hide.y*TS-4,24,22,{npc:1,n:'ちびっ子'}));
 for(const v of VILLS)C.push(rectHit('vill',v.x-8,v.y-26,16,28,{npc:1,n:VDEF[v.i].n,vi:v.i}));
 if(SRCH[CUR])for(const[a,b]of SRCH[CUR].L)C.push(rectHit('srch',a*TS,b*TS,TS,TS,{tx:a,ty:b,n:SRCH[CUR].n}));
 if(CUR==='dome')for(const[a,b]of KURIT)C.push(rectHit('tile',a*TS-4,b*TS-20,TS+8,TS+20,{c:'U',tx:a,ty:b,n:'たこやきの じはんき'}));
 if(V)C.push(rectHit('shop',SHOPP.x*TS,SHOPP.y*TS,2*TS,2*TS,{npc:1,n:coreOn('dump')?'ウルルの お店':'しまった お店'}));
 const ptx=Math.floor(P.x/TS),pty=Math.floor((P.y-4)/TS);
 for(let ty=pty-2;ty<=pty+2;ty++)for(let tx=ptx-2;tx<=ptx+2;tx++){const c=MAP[ty]&&MAP[ty][tx];if(!c)continue;
  if(c==='T'&&S.chop[tx+','+ty]&&V&&cnt('shovel')&&treeCut(CUR,tx,ty)==='once')C.push(rectHit('chop',tx*TS+2,ty*TS,TS-4,TS,{c,tx,ty,n:'柱の 根もと',cut:3}));
  if(c==='T'&&!S.chop[tx+','+ty]&&cnt('cutter')&&treeCut(CUR,tx,ty))C.push(rectHit('chop',tx*TS+2,ty*TS-6,TS-4,TS+6,{c,tx,ty,n:treeCut(CUR,tx,ty)==='magic'?'ふしぎな 柱':'柱',cut:1}));
  if(c==='O'&&cnt('hammer'))C.push(rectHit('chop',tx*TS,ty*TS,TS,TS,{c,tx,ty,n:isMagic(MAGIC_R,CUR,tx,ty)?'ふしぎな がれき':'大きな がれき',cut:2}));
  if(c==='N')C.push(rectHit('tile',tx*TS,ty*TS-8,TS,TS+8,{c,tx,ty,n:'オレンジの 木'}));
  if(c==='X')C.push(rectHit('tile',tx*TS,ty*TS,TS,TS,{c,tx,ty,n:'とじた 門'}));
  if(c==='B'&&!S.bpick[tx+','+ty])C.push(rectHit('tile',tx*TS,ty*TS,TS,TS,{c,tx,ty,n:CUR==='dump'&&TSURUB.some(([a,b])=>a===tx&&b===ty)?'コードの 山':'ガラクタの 山'}));
  if((c==='L'||c==='W')&&rodOk()&&fishPts().some(f=>f.x===tx&&f.y===ty))C.push(rectHit('tile',tx*TS,ty*TS,TS,TS,{c,tx,ty,n:'キャッチ場',fish:1}));else if(c==='L'||c==='W')C.push(rectHit('tile',tx*TS,ty*TS,TS,TS,{c,tx,ty,n:c==='W'?'水路':CUR==='dump'?'オイルの ぬま':CUR==='dome'?'池':'水',water:1}))}
 let best=null,bs=1e9;const px=P.x,py=P.y-4;const far=h=>h.npc?26:h.fish?14:h.water?10:20;
 for(const h of C){const nx=Math.max(h.rx,Math.min(px,h.rx+h.rw)),ny=Math.max(h.ry,Math.min(py,h.ry+h.rh)),dx=nx-px,dy=ny-py,d=Math.hypot(dx,dy);
  if(d>far(h))continue;const dot=d<1?1:(dx*fx+dy*fy)/d;if(dot<-.1||h.water&&dot<.7)continue;const sc=d-dot*8+(h.k==='npc'?40:0)+(h.water?30:0);if(sc<bs){bs=sc;best=h}}
 return best;
}
function actBtn(){if(PLACE){doPlace();return}
 if(checkQuest.busy&&!talking())return;
 if(mode!=='play'||!S||sceneStop())return;
 if(talking()){next();return}
 if(busy()||fishing.on)return;
 if(burstTap()){startBurst();return}
 const h=findTarget();if(h)doHit(h);
}
let abKey='';
function updAB(){
 const bo=!talking()&&burstTap(),h=talking()||bo?null:findTarget();updAB.t=h;const k=bo?'burst':h?(h.npc?'talk':h.cut?'cut':'look'):'none',key=k+(h?h.n:'');
 if(key===abKey)return;abKey=key;const ab=$('ab');ab.className=k;
 ab.innerHTML=k==='burst'?`<img src="${pxURL('spark')}" alt="">バースト`:k==='none'?`<img src="${pxURL('search')}" alt="">しらべる`:k==='cut'?`<img src="${iconURL(['','cutter','hammer','shovel'][h.cut])}" alt="">${['','きる','こわす','ほる'][h.cut]}`:k==='talk'?`<img src="${pxURL('talk')}" alt="">はなす`:`<img src="${pxURL('search')}" alt="">しらべる`;
 $('abn').innerHTML=h?`<img src="${k==='cut'?iconURL(['','cutter','hammer','shovel'][h.cut]):pxURL(k==='talk'?'talk':'search')}" alt="">${h.n}`:'';$('abn').style.display=h?'':'none';
}
function doHit(hit){
 const tx=hit.tx,ty=hit.ty;
 {const dx=hit.x-P.x,dy=hit.y-P.y;if(Math.hypot(dx,dy)>4){P.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u')}}
 if(hit.k==='chop'&&hit.cut===3){digStump(tx,ty);return}
 if(hit.k==='chop'){P.ax=null;{const dx=hit.tx*TS+8-P.x,dy=hit.ty*TS+8-(P.y-6);P.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u')}attack(false,hit);return}
 if(hit.k==='ev'){sfx('tap');hit.f();return}
 if(hit.k==='pil'){sfx('tap');lookPil();return}
 if(hit.k==='fm'){sfx('tap');openFM();return}
 if(hit.k==='npc'){sfx('tap');talkComp(hit.c);return}
 if(hit.k==='niche'){sfx('tap');const[NL,nk]=NCH();S[nk]=S[nk]||{};const NS=S[nk];const i=hit.ni;if(NS[i]){monoNow('ランプが あたりを てらしている。');return}if(cntA('f_lamp')>0){takeA('f_lamp',1);NS[i]=1;sfx('build');FX.push({k:'burst',x:NL[i][0]*TS+8,y:NL[i][1]*TS+8,t:.3});const n=NL.filter((_,k)=>NS[k]).length;say([['たくみ',n>=NL.length?'ぜんぶの くぼみに ランプを おいた！ すっかり 明るく なったぞ！':`ランプを おいた！ 少し 明るく なった。（${n} / ${NL.length}）`]]);save();return}say([['たくみ','かべに 小さな くぼみが ある……。'],['たくみ','ここに「ライト スタンド」が おけそうだ！ たくさん おくほど、明るく なりそう！']]);return}
 if(hit.k==='himi'){sfx('tap');digHimi();return}
 if(hit.k==='srch'){sfx('tap');srchDo(hit.tx,hit.ty);return}
 if(hit.k==='bell'){sfx('tap');openBell();return}
 if(hit.k==='kao'){sfx('tap');talkKao();return}
 if(hit.k==='kid'){sfx('tap');hideFound();return}
 if(hit.k==='vill'){sfx('tap');talkVill(hit.vi);return}
 if(hit.k==='box'){sfx('tap');openBox('box');return}
 if(hit.k==='ikesu'){sfx('tap');btab='out';mpg=0;bsel=null;openBox('ikesu');return}
 if(hit.k==='shop'){sfx('tap');if(!coreOn('dump')){say([['たくみ','お店みたいだ。まん中に、うごかない ロボットが すわっている。電気が ないと だめ みたいだ。']]);return}if(!S.flags.shop){meetShop();return}if(S.flags.shop&&sqTalk('saru'))return;stab='b';ssel=null;mpg=0;openShop();return}
 if(hit.fish){if(foeNear()){monoNow('近くに ロボットが いる！ いまは それどころじゃない！');return}fishing(hit.c);return}
 sfx('tap');
 if(hit.k==='drop'){pickDrop(hit.d);return}
 if(hit.k==='mob'){say([['たくみ',{otodoke:'おとどけロボだ。食べ物を はこんでいるぞ……。',hato:'ハトロボだ。すばしっこい！',loader:'あばれローダーだ！ とっしん してくるぞ！'}[hit.m.k]]]);return}
 if(hit.k==='me'){say([['たくみ',`おなか ${Math.ceil(S.hp)}/${S.hpMax}、のど ${Math.ceil(S.mz)}/100。`+(S.hp<20?'おなかが ペコペコだ……。':S.mz<25?'のどが からから……。':'まだ だいじょうぶ！')]]);return}
 if(hit.k==='lot'){if(S.built.ie){applyIe();goMap('ie',[MAPS.ie.W/2,MAPS.ie.H-1.6]);return}if(!S.flags.seeT){S.flags.seeT=1;say([['たくみ','電車だ……。せんろの 上で 止まったまま、さびている。'],['@pico','まどは われて いませんね。中も ひろい です！']],()=>{checkQuest();save()});return}if(S.q<Q_HOUSE){say([['たくみ','せんろの 上で 止まっている 電車だ。']]);return}openLot(hit.L);return}
 if(hit.k==='fire'){openFire();return}
 if(hit.k==='tile'&&hit.c==='X'){say([['たくみ',{odori:hit.tx<32?'赤信号の かべだ。信号の スイッチを 3つ 入れると、下がるらしい。':'大きな ゲートだ。いまは しまっている。',reitou:'ぶあつい 門だ。でんげんスイッチを 3つ 入れると 開くらしい。',tower:'この 先に 光の はしが かかるみたいだ。いまは 消えている。'}[CUR]||'門が しまっている。今は まだ 先へ 行けない……。']]);return}
 if(hit.k==='fur'){furTap(hit.f);return}
 const c=hit.c,key=hit.tx+','+hit.ty;
 if(c==='Q'){
  S.mz=100;S.flags.drank=1;sfx('water');tip('water');FX.push({k:'water',x:hit.x,y:hit.y,t:1});
  const m0=!S.flags.fnt;S.flags.fnt=1;let m=m0?'こわれた ふん水だ。でも、すきまから きれいな 水が 出ている。ごくごく……ぷはーっ！':'ごくごく……ぷはーっ！ おいしい 水だ。';
  if(cnt('tank')){S.tank=okeCap();m+=' タンクにも 水を くんだ。'}
  say([['たくみ',m]]);checkQuest();save();return}
 if(c==='K'){openBench();return}
 if(c==='B'){
  if(S.bpick[key]){say([['たくみ','もう 何も ない。また あした 見てみよう。']]);return}
  if(CUR==='dump'&&TSURUB.some(([a,b])=>a===tx&&b===ty)){S.bpick[key]=1;const n=2+(Math.random()<.5?1:0);give('code',n,1);give('nuno',1,1);sfx('pick');toastC('code',`コード×${n} と ぬのきれ を 手に入れた！`);checkQuest();save();return}
  S.bpick[key]=1;const nd=BUILD.ie.need,early=!S.built.ie,tbl=early?(cntA('nuno')<nd.nuno?['nuno']:cntA('code')<nd.code?['code']:cntA('junk')<nd.junk?['junk']:['nuno','code']):['nuno','nuno','code','code','jelly'],got={};for(let i=0;i<2;i++){const id=tbl[Math.floor(Math.random()*tbl.length)];got[id]=(got[id]||0)+1}
  Object.entries(got).forEach(([id,n])=>give(id,n,1));sfx('pick');Object.entries(got).forEach(([id,n])=>toastC(id,nm(id)+(n>1?'×'+n:'')+' を 手に入れた！'));checkQuest();save();return}
 if(c==='N'){S.banD=S.banD||{};const bk=CUR+':'+key;if(S.banD[bk]===S.day){say([['たくみ','もう オレンジは ない。また あした 見てみよう。']]);return}S.banD[bk]=S.day;const n=1+(Math.random()<.5?1:0);give('orange',n,1);sfx('pick');toast(`オレンジ${n>1?'×'+n:''} を とった！`);checkQuest();save();return}
 if(c==='U'){S.kuriD=S.kuriD||{};if(S.kuriD[key]===S.day){say([['たくみ','もう 売り切れだ。また あした 見てみよう。']]);return}S.kuriD[key]=S.day;const n=2+Math.floor(Math.random()*3);give('ftako',n);sfx('pick');say([['たくみ','ガコン！ 古い じはんきから、れいとう たこやきが 出てきた！']]);save();return}
 if(c==='T'&&S.chop[key]&&treeCut(CUR,tx,ty)==='magic'){say([['たくみ','ふしぎな 柱の 根もとだ。しばらく したら また もとに もどっていそう！']]);return}
 if(c==='T'&&S.chop[key]){say([['たくみ',CUR==='machi'?(cnt('shovel')?'柱の 根もとだ。スコップが あるから、タップすれば ほり出せるぞ！':'柱の 根もとだ。スコップが あれば ほり出せそう。'):'柱の 根もとだ。まわりに 草が はえている。']]);return}
 if(c==='T'&&!treeCut(CUR,tx,ty)){say([['たくみ','この ビルは こわせないや。黄色い しるしの 柱なら 切れそうだ。']]);return}
 if(c==='T'){say([['たくみ',cnt('cutter')?'カッターが あるから、近づいて タップすれば 切れるぞ！':'さびた 鉄の 柱だ。カッターが あれば 鉄こつに できそう。']]);return}
 if((c==='L'||c==='W')&&rodOk()&&!hit.water){fishing(c);return}
 const SAY={C:'高い かべだ。むかしは りっぱな ビルだったんだろうな。',F:'大きな 水の 音が する！ ザーザー いってる。',L:rodOk()?'ひろい 水べだ。荷物なら、ドローンの かげが うつる「キャッチ場」を さがそう。':'ひろい 水べだ。上を ドローンが とんでいる！ じしゃくが あれば 荷物を キャッチできそう。',W:rodOk()?'水路だ。荷物なら「キャッチ場」を さがそう。':'水路だ。上を ドローンが とんでいる！ じしゃくが あれば……',M:'ふしぎな 大きな 柱が ならんでいる……。むかしの 人が 立てたのかな？',
  b:'鉄の はしだ。',s:'かいだんだ。上に 行けるぞ。',p:'平らな 石の ゆかだ。',r:'電車の せんろだ。ずっと むこうまで つづいている。',h:'高い 所の 草原だ。風が 気持ちいい！',g:'高い 所に さく 花だ。',f:'きれいな お花だ。',R:'大きな がれきだ。かたくて こわせそうに ない。','=':'ひびの 入った 道だ。',
  '.':'コンクリートの すきまから、草が はえている。'};
 say([['たくみ',c==='L'&&CUR==='dump'?'むらさき色の オイルだ……。ぶくぶく あわが 出ている。':c==='L'&&CUR==='dome'?S.boss.dome?'きらきら すきとおった 池だ。':'にごった 池だ。何かが うごいている……。':SAY[c]||SAY['.']]]);
}
// しらべると 見つかる 場所（光る 岩・こおった 池・よう岩の 岩）。つぎの 日に もどる
function srchDo(x,y){const d=SRCH[CUR];if(!d)return;S.srchD=S.srchD||{};const key=CUR+':'+x+','+y;if(S.srchD[key]===S.day){say([['たくみ','もう 何も ない。また あした 見てみよう。']]);return}S.srchD[key]=S.day;const n=1+(Math.random()<.4?1:0);give(d.id,n,1);sfx('pick');FX.push({k:'burst',x:x*TS+8,y:y*TS+8,t:.25});say([['たくみ',d.msg+(n>1?'（×'+n+'）':'')]]);checkQuest();save()}
function needOk(){return true}
function evOn(k){return k==='roro'?S.q>=QI('ゴミ山の 声'):k==='gad'?S.q>=QI('こおった なみだ'):true}
function pickDrop(d){if(!S.flags.azuke&&cnt(d.id)>=capOf(d.id)){if(!pickDrop.w||T-pickDrop.w>3){pickDrop.w=T;toastC(d.id,`${nm(d.id)}は もう もてないよ`)}return}S.drops.splice(S.drops.indexOf(d),1);give(d.id,1,1);sfx('pick');toastC(d.id,nm(d.id)+'を ひろった');checkQuest()}

/* ===== かりの けいけん（力） ===== */
const HEXP={hikarimushi:1,owl:4,otodoke:1,hato:1,pyon:1,karasu:1,slime:6,batdrone:8,tate:10,snake:11,hasami:11,inu:15,skate:16,loader:18,firedrone:18,welder:19,baku:25,metrobot:30,gabu:36,crane:36,lion:45,bull:52,mother:60};
const LVMAX=30,hNext=()=>8+14*Math.min(S.str||0,17),lv=()=>Math.min(LVMAX,(S.str||0)+1);
function huntExp(m){const e=(HEXP[m.k]||1)*(m.dream?2:1)*(m.herd?2:1);S.hx=(S.hx||0)+e;FX.push({k:'num',x:m.x,y:m.y-26,t:1,v:'けいけん+'+e,good:1});
 let up=0;while((S.str||0)<LVMAX-1&&S.hx>=hNext()){S.hx-=hNext();S.str=(S.str||0)+1;S.hpMax+=2;up++}if((S.str||0)>=LVMAX-1)S.hx=0;if(up)S.hp=S.hpMax;
 if(up)setTimeout(function lvF(){if($('zkpop').classList.contains('on')||$('qb').classList.contains('on')||talking()||$('tut')&&$('tut').classList.contains('on')||$('pan').classList.contains('on')){setTimeout(lvF,300);return}P.glowT=T+1.6;sfx('quest');FX.push({k:'num',x:P.x,y:P.y-40,t:1.4,v:lv()>=LVMAX?'レベル MAX！':'レベル UP！',good:1});toast(lv()>=LVMAX?`レベル MAX！ Lv${LVMAX}！ さいこうの 強さに なった！`:`レベル アップ！ Lv${lv()}　おなかの さいだいが ${2*up} ふえて、おなかが いっぱいに なった！`)},500)}
// ぬしの めやすの 力
const BREC={dump:3,metro:6,dome:9,minato:9,reitou:12,odori:15,tower:18};const bWarn={};
function bossWarnTick(){if(!S||talking()||busy()||qFlow())return;const r=BREC[CUR];if(!r||S.boss&&S.boss[CUR]||bWarn[CUR]>T-120)return;if((S.str||0)>=r){if(bWarn['f'+CUR])return;const fd=HEATF.reduce((a,k)=>a+cntA(k),0);if(fd>=3)return;const m=MOBS.find(m=>MDEF[m.k]&&MDEF[m.k].boss&&!bossLocked(m)&&!m.sl&&Math.hypot(m.x-P.x,m.y-P.y)<220);if(!m)return;bWarn['f'+CUR]=1;say([['たくみ','ボスは とても 強い……。あたためた 食べ物を、いくつか もってくると いいかも。']]);return}
 const m=MOBS.find(m=>MDEF[m.k]&&MDEF[m.k].boss&&!bossLocked(m)&&!m.sl&&Math.hypot(m.x-P.x,m.y-P.y)<190);if(!m)return;bWarn[CUR]=T;
 say([['たくみ',`……すごい 力だ。いまの ぼくじゃ、かてない 気が する。`],['たくみ',`もっと ロボットを たおして レベルを 上げよう。（めやす：レベル ${r+1}。いまは レベル ${1+(S.str||0)}）`]])}
/* ===== こうげき・なげる ===== */
const DIRV={r:[1,0],l:[-1,0],u:[0,-1],d:[0,1]};
function attack(auto,tg){
 if(P.atk>0||talking()||busy()||LOCK||AUTO||MOBS.some(m=>m.scare))return;P.atk=.3;sfx('swing');
 const[dx,dy]=DIRV[P.dir],reach=S.w==='pipespear'?20:16,hx=P.x+dx*reach,hy=P.y-6+dy*reach;
 const atk=watk(S.w);let hitAny=false;
 for(const m of MOBS){if(Math.hypot(m.x-hx,m.y-(m.st?12:6)-hy)<(m.st?26:15)){hurtMob(m,atk+Math.floor(Math.random()*2),dx,dy);hitAny=true}}
 if(hitAny||auto)return;
 const tx=tg?tg.tx:Math.floor(hx/TS),ty=tg?tg.ty:Math.floor((P.y+dy*reach)/TS),key=tx+','+ty;
 if(MAP[ty]&&MAP[ty][tx]==='O'){
  if(!cnt('hammer')){toast('ハンマーが ないと 大きな がれきは こわせない');return}
  brkHits[key]=(brkHits[key]||0)+1;tire(.7);P.swing={k:'hammer',t0:T};setTimeout(()=>{FX.push({k:'dust',x:tx*TS+8,y:ty*TS+8,t:.4});SHAKE=Math.max(SHAKE,.12);sfx('hit')},140);
  if(brkHits[key]>=hitsNeed('hammer')){delete brkHits[key];if(isMagic(MAGIC_R,CUR,tx,ty)){MAP[ty][tx]='.';S.mrk=S.mrk||{};S.mrk[key]=S.day}else if(CUR==='machi'){MAP[ty][tx]='v';S.brk[key]=1;S.flags.rockN=(S.flags.rockN||0)+1}else{MAP[ty][tx]='v';S.flags.rockN=(S.flags.rockN||0)+1;const st=mapState(CUR);st.rk=st.rk||{};st.rk[key]=T0()+1e6;if(CUR==='minato')MAP[ty][tx]='p'}mmCache[CUR]=null;buildMM();give('junk',toolT('hammer')>=3?2:1,1);if(Math.random()<.35)give(Math.random()<.5?'ha':'ita',1,1);toast('大きな がれきが くだけた！ ガラクタを 手に入れた');sfx('chop');checkQuest();save()}
  return}
 if(MAP[ty]&&MAP[ty][tx]==='T'&&!S.chop[key]){
  if(!treeCut(CUR,tx,ty))return;
  if(!cnt('cutter')&&!cnt('lionsword')){toast('カッターが ないと 柱は 切れない');return}
  chopHits[key]=(chopHits[key]||0)+1;tire(.6);P.swing={k:'cutter',t0:T};setTimeout(()=>{FX.push({k:'leaf',x:tx*TS+8,y:ty*TS,t:.6});sfx('chop')},110);
  if(chopHits[key]>=hitsNeed('cutter')){delete chopHits[key];S.chop[key]=T0()+1e6;S.flags.chopN=(S.flags.chopN||0)+1;give('tekkotsu',toolT('cutter')>=3?4:2);if(Math.random()<.3)S.drops.push({id:'pipe',x:tx*TS+8+(Math.random()*16-8),y:ty*TS+22,lt:1});checkQuest();save()}
 }
}
const chopHits={},brkHits={};
// 村の 切りかぶを くわで ほり出す（あとは 平らな 地面に なる）
function digStump(tx,ty){
 if(P.atk>0)return;P.atk=.3;const key=tx+','+ty;
 chopHits[key]=(chopHits[key]||0)+1;FX.push({k:'dust',x:tx*TS+8,y:ty*TS+12,t:.4});sfx('chop');
 if(chopHits[key]>=hitsNeed('shovel')){delete chopHits[key];delete S.chop[key];S.dug=S.dug||{};S.dug[key]=1;if(toolT('shovel')>=3)give('pipe',2);MAP[ty][tx]='.';mmCache.machi=null;buildMM();
  give('pipe',1,1);toastC('pipe','柱の 根もとを ほり出した！ 鉄パイプを 手に入れた');sfx('build');save()}
}
function poisonP(){if(S.dimm>T0()){FX.push({k:'num',x:P.x,y:P.y-34,t:.8,v:'どく きかない！',good:3});return}if(!(S.poison>0))toast(cnt('cleandrink')?'うっ……どくだ！ クリーン ドリンクを のもう！':'うっ……どくだ！ おなかが へっていく…');S.poison=6}
const T0=()=>S.day*1440+S.time;
function hurtB(n){S.hp=Math.max(0,S.hp-n);S.hurtT=T;return n}
function chanceFx(m,h){if(m.cfT>T)return;m.cfT=T+.7;FX.push({k:'num',x:m.x,y:m.y-h,t:.9,v:'チャンス！'})}
let hitSt=0;function hitS(){if(T-hitSt<.07)return;hitSt=T;if(AC&&S.snd!==0)drum(AC.currentTime,'t')}
function hurtMob(m,dmg,dx,dy){
 const byComp=m.byComp;m.byComp=0;{const MD=MDEF[m.k];if(MD&&MD.boss&&!m.dream){const need=BREC[MD.map]||0,lack=need-(S.str||0);if(lack<0)dmg=Math.round(dmg*(1+.15*Math.min(5,-lack)));if(lack>0){dmg=Math.max(1,Math.round(dmg*Math.max(.2,1-lack*.2)));if(!(hurtMob.wt>T)){hurtMob.wt=T+20;monoNow(`レベルが たりなくて あまり きかない……！（めやす：レベル ${need+1}）`)}}}const A=MDEF[m.k]&&MDEF[m.k].armor;if(A){dmg=Math.max(1,dmg-A);if(!S.flags.qk_kani){S.flags.qk_kani=1;monoNow('体が かたい！ 強い ぶきや レベルが ひつようだ。')}}}
 const soft=hurtMob.soft;HITSTOP=soft?0:m.st?.07:.045;SHAKE=Math.max(SHAKE,soft?.03:m.st?.22:.12);if(!soft)FX.push({k:'burst',x:m.x,y:m.y-(m.st?14:7),t:.22});
 if(m.k==='tate'&&m.shd){dmg=Math.max(1,Math.round(dmg*.25));if(!m.nt||T-m.nt>.5){m.nt=T;FX.push({k:'num',x:m.x,y:m.y-28,t:.6,v:'カンッ！'});if(!S.flags.qk_tate){S.flags.qk_tate=1;monoNow('たてロボは、たてを 下げた 時が チャンスだ！')}}}
 if(m.k==='metrobot'&&!['tired','dive'].includes(m.st)&&!m.sl){dmg=Math.max(1,Math.round(dmg*.6));if(!m.nt||T-m.nt>1.4){m.nt=T;FX.push({k:'num',x:m.x,y:m.y-40,t:.8,v:'かすった'})}}
 if(m.k==='crane'&&m.st!=='stuck'&&!m.sl&&!bossLocked(m)){dmg=Math.max(1,Math.round(dmg*.3));if(!m.nt||T-m.nt>1.2){m.nt=T;FX.push({k:'num',x:m.x,y:m.y-44,t:.8,v:'かたい！'})}}
 if(['stuck','tired'].includes(m.st)){dmg=Math.round(dmg*(soft?1.8:2));chanceFx(m,48)}dmg=bariCheck(m,dmg);if(!dmg&&m.st==='bari')return;
 if(m.k==='baku'&&m.st==='air'){if(!m.nt||T-m.nt>.8){m.nt=T;FX.push({k:'num',x:m.x,y:m.y-30,t:.8,v:'とどかない！'});sfx('ng')}return}
 if(m.k==='gabu'&&(m.st==='dive'||m.st==='rise')){if(!m.nt||T-m.nt>.8){m.nt=T;FX.push({k:'num',x:m.x,y:m.y-14,t:.8,v:'きかない！'});sfx('ng')}return}
 if(m.st&&bossLocked(m))return;
 if(m.st){if(m.st==='stun'){dmg=Math.round(dmg*(soft?1.8:2));chanceFx(m,40)}m.sl=0;m.hp-=dmg;m.hurt=soft?.06:.25;if(!soft)sfx('hit');else hitS();FX.push({k:'num',x:m.x,y:m.y-30,t:.8,v:dmg});if(m.hp<=0)bossDown(m);return}
 m.hp-=dmg;m.hurt=soft?.06:.3;const vx=m.vx,vy=m.vy;move(m,dx*6,0);move(m,0,dy*6);m.vx=vx;m.vy=vy;if(!soft)sfx('hit');else hitS();FX.push({k:'num',x:m.x,y:m.y-18,t:.8,v:dmg});
 if(MDEF[m.k].aggr)m.angry=1;else{m.vx=(m.x-P.x)*2;m.vy=(m.y-P.y)*2}
 if(m.hp<=0){MOBS.splice(MOBS.indexOf(m),1);FX.push({k:'poof',x:m.x,y:m.y-6,t:.5});
  S.kill=S.kill||{};S.kill[m.k]=(S.kill[m.k]||0)+1;
  for(const[id,p]of MDEF[m.k].drop)if(Math.random()<(p<.7&&qWant().includes(id)?.7:p))S.drops.push({id,x:m.x+(Math.random()*10-5),y:m.y+(Math.random()*6-3),lt:1});
  if(!byComp)huntExp(m);
  S.mk[m.k]=(S.mk[m.k]||0)+1;if(S.mk[m.k]===1)zkNew('m',m.k);
  sfx('win')}
}
// 近づくと 自動で こうげき（なげる ぶきなら 自動で なげる）
function autoFight(dt){
 if(S.w&&GDEF[S.w]){gunFight(dt);return}
 if(P.atk>0||!MOBS.length)return; // すで
 let tg=null,bd=1e9;for(const m of MOBS){const d=Math.hypot(m.x-P.x,m.y-(m.st?10:4)-(P.y-6));const r=m.st?36:21;if(d<r&&d<bd){bd=d;tg=m}}
 if(!tg)return;FIGHT_T=T;const dx=tg.x-P.x,dy=tg.y-(tg.st?10:4)-(P.y-6);
 P.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u');P.ax=null;P.atk=.34;sfx('swing');const l=Math.hypot(dx,dy)||1;
 hurtMob(tg,watk(S.w)+Math.floor(Math.random()*2),Math.round(dx/l),Math.round(dy/l))}
function throwStone(){
 if(talking()||busy())return;
 const st=cnt('gear')?'gear':cnt('junk')?'junk':null;if(!st){toast('なげる ガラクタが ない');return}
  // むいている 方向に なげる。前に いる 相手にだけ 少し ねらいを よせる（よこや うしろは はずれる）
 let[fx,fy]=P.ax!=null?[P.ax,P.ay]:DIRV[P.dir];
 let tg=null,bd=100;for(const m of MOBS){const dx=m.x-P.x,dy=m.y-P.y,d=Math.hypot(dx,dy)||1;if(d<bd&&(dx*fx+dy*fy)/d>.82){bd=d;tg=m}}
 take(st);let vx=fx,vy=fy;if(tg){const d=Math.hypot(tg.x-P.x,tg.y-P.y)||1;vx=fx*.45+(tg.x-P.x)/d*.55;vy=fy*.45+(tg.y-P.y)/d*.55;const l=Math.hypot(vx,vy)||1;vx/=l;vy/=l}
 SHOTS.push({x:P.x,y:P.y-8,vx:vx*170,vy:vy*170,t:.7,id:st,dmg:st==='gear'?5:3});sfx('swing');updHUD();
}

/* ===== うごき ===== */
let T=0,HITSTOP=0,SHAKE=0;
let AUTO=null,LOCK=0;
const sceneStop=()=>$('qb').classList.contains('on')||$('chz').classList.contains('on')||$('zkpop').classList.contains('on');
function update(dt){tipCheck();if($('tut')&&$('tut').classList.contains('on'))return;if(P.lx!==P.x||P.ly!==P.y){if(Math.hypot(P.x-(P.lx||0),P.y-(P.ly||0))>.3)P.mvT=T;P.lx=P.x;P.ly=P.y}if(S&&(update.rg=(update.rg||0)+dt)>3){update.rg=0;regen()}if(S&&(update.ck=(update.ck||0)+dt)>.5){update.ck=0;updClock()}if(S&&(update.qk=(update.qk||0)+dt)>.5){update.qk=0;mapTick();sqTick();tipTick();if(checkQuest.busy&&!talking()&&!$('pan').classList.contains('on')&&!$('adv').classList.contains('on')&&!LOCK){update.bz=(update.bz||0)+.5;if(update.bz>3){update.bz=0;checkQuest.busy=0}}else update.bz=0;const q=QUESTS[S.q];if(q&&!checkQuest.busy&&(q.ready&&S.rdq!==S.q&&q.ready()||S.qShown===S.q&&q.chk()))checkQuest()}
 T+=dt;if(SHAKE>0)SHAKE-=dt;if(HITSTOP>0){HITSTOP-=dt;return}
 accHp();if(sceneStop())return;
 if(P.spinT>0){P.spinT-=dt;P.dir='dlur'[Math.floor(T*14)%4];P.mv=0;if(Math.random()<dt*20)FX.push({k:'burst',x:P.x+(Math.random()-.5)*28,y:P.y-8-Math.random()*22,t:.22})}else if(AUTO){const w=AUTO.w[0];if(!w){const cb=AUTO.cb;AUTO=null;P.mv=0;cb&&cb();return}const dx=w[0]*TS-P.x,dy=w[1]*TS-P.y,d=Math.hypot(dx,dy);if(d<2){AUTO.w.shift();return}const sp=Math.min(d,70*dt);P.x+=dx/d*sp;P.y+=dy/d*sp;P.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u');P.mv=1;P.wt=(P.wt||0)+dt;return}
 if(!talking()&&!busy()&&!faint.on&&!qFlow()&&!$('intro').classList.contains('on')&&!$('adv').classList.contains('on')){
  // 時間と ゲージ（さいしょは 少し 大変）
  const t0=S.time;S.time+=dt*(isNight()?8:5);if(S.time>=24*60){S.time-=24*60}
  if(t0<6*60&&S.time>=6*60){S.day++;morning();toast('朝に なった')}
  const cold=CUR==='reitou'&&!WARM.includes(S.arm),hot=CUR==='tower'&&S.ft!=='heatboots';S.hp-=dt/6*(cold?3:1);if(partyHas('hana')&&S.hp<S.hpMax*.5&&T-(update.hana||-99)>12){update.hana=T;const h=Math.min(5,Math.ceil(S.hpMax*.05));S.hp+=h;FX.push({k:'num',x:P.x,y:P.y-30,t:1,v:'おなか+'+h,good:1})}S.mz-=dt/(S.tank>0||cnt('tank')?4:3.2)*(S.acc==='pendant'?.8:1)*(hot?1.8:1);if(cold&&!talking()&&T-(update.cold||-99)>25){update.cold=T;FX.push({k:'num',x:P.x,y:P.y-34,t:1.2,v:'さむい……！',bad:1});if(WARM.some(k=>cnt(k)>0)&&!busy())monoNow('さむい……！ 下の「ふく」の マスで、あたたかい スーツに きがえよう')}if(hot&&!talking()&&T-(update.hot||-99)>30){update.hot=T;FX.push({k:'num',x:P.x,y:P.y-34,t:1.2,v:'あつい……！',bad:1});if(cnt('heatboots')>0&&!busy())monoNow('あつい……！ 下の「くつ」の マスで、たいねつ ブーツに はきかえよう')}
  if(S.mz<=0){S.mz=0;S.hp-=dt/1.6}
  if(S.poison>0){S.poison-=dt;S.hp-=dt*1.2;if(Math.random()<dt*3)FX.push({k:'num',x:P.x+(Math.random()*10-5),y:P.y-20,t:.6,v:'・',good:3});if(S.poison<=0)toast('ふう、どくが ぬけた')}
  bossWarnTick();
  if(S.hp<=0){S.hp=0;faint()}
 }
 let mx=(K.ArrowRight||K.d?1:0)-(K.ArrowLeft||K.a?1:0),my=(K.ArrowDown||K.s?1:0)-(K.ArrowUp||K.w?1:0);
 if(joy&&!talking()&&!busy()){const l=Math.hypot(joy.dx,joy.dy);if(l>10){mx=joy.dx/l;my=joy.dy/l}}
 if(talking()||busy()||LOCK||VIS&&VIS.ph==='come'||$('qb').classList.contains('on')||qFlow()||ON('tut')||ON('zkpop')||ON('chz')||zkPop.q.length&&!$('fish').classList.contains('on')){mx=my=0;P.ax=null}
 if(P.stunT>0){P.stunT-=dt;mx=my=0}
 if(P.kb){const f=Math.max(0,P.kb.t/.32);const bx=P.x,by=P.y;move(P,P.kb.vx*f*dt,0);move(P,0,P.kb.vy*f*dt);if(Math.hypot(P.x-bx,P.y-by)<Math.hypot(P.kb.vx,P.kb.vy)*f*dt*.3&&P.kb.t<.28){FX.push({k:'dust',x:P.x,y:P.y-4,t:.4});P.kb=null}else{P.kb.t-=dt;if(P.kb.t<=0)P.kb=null}}
 const l=Math.hypot(mx,my);
 if(l>0){mx/=l;my/=l;const ut=MAP[Math.floor((P.y-2)/TS)]&&MAP[Math.floor((P.y-2)/TS)][Math.floor(P.x/TS)],mud=ut==='u'&&S.ft!=='spike';if(mud&&!P.mudT){P.mudT=1;if(!S.flags.mudTalk){S.flags.mudTalk=1;toast('うわっ、オイルで 足が とられる…')}}if(!mud)P.mudT=0;if(mud&&Math.random()<dt*6)FX.push({k:'dust',x:P.x,y:P.y,t:.3});const sp=(URA.on&&URA.spd||1)*(S.sick>T0()?.5:1)*(S.hp<15&&!gtOn()?48:66)*(gtOn()?1.2:1)*(mud?.75:1)*(S.ft&&IT[S.ft]&&IT[S.ft][3]&&IT[S.ft][3].spd||1)*(accE('spd')||1)*dt,x0=P.x,y0=P.y;move(P,mx*sp,my*sp);if(Math.hypot(P.x-x0,P.y-y0)<sp*.4)slipCorner(mx,my,sp);P.mv+=dt;P.ax=mx;P.ay=my;if(!(P.aimT>T))P.dir=Math.abs(mx)>Math.abs(my)?(mx>0?'r':'l'):(my>0?'d':'u')}else P.mv=0;
 if(P.atk>0)P.atk-=dt;updAB();if(P.inv>0)P.inv-=dt;
 townTick(dt);dfTick(dt);if(!talking()&&!busy()){autoFight(dt);gunCommon(dt)}if(!talking())roTick(dt);
 // ひろう
 for(let i=S.drops.length-1;i>=0;i--){const d=S.drops[i];const dd=Math.hypot(d.x-P.x,d.y-P.y);if(dd<10)pickDrop(d);else if(dd<44&&partyHas('roro')&&!talking()){const sp=Math.min(dd,90*dt);d.x+=(P.x-d.x)/dd*sp;d.y+=(P.y-d.y)/dd*sp}}
 for(const k of SPARK){k.y-=18*dt;k.x+=k.vx*dt;k.t-=dt*.7}while(SPARK.length&&SPARK[0].t<=0)SPARK.shift();
 for(const f of FX)f.t-=dt;for(let i=FX.length-1;i>=0;i--)if(FX[i].t<=0)FX.splice(i,1);
 // 石
 for(const s of SHOTS){
  if(s.gun){shotTick(s,dt);continue}
  if(s.boom){s.out-=dt;s.t-=dt;if(s.out<=0){const dx=P.x-s.x,dy=P.y-8-s.y,l=Math.hypot(dx,dy)||1;s.vx=dx/l*190;s.vy=dy/l*190;if(l<8)s.t=0}
   s.x+=s.vx*dt;s.y+=s.vy*dt;s.hit=s.hit||[];for(const m of MOBS)if(!s.hit.includes(m)&&Math.hypot(m.x-s.x,m.y-(m.st?12:6)-s.y)<(m.st?20:11)){s.hit.push(m);hurtMob(m,s.dmg,Math.sign(s.vx),Math.sign(s.vy));s.out=Math.min(s.out,0)}continue}
  s.x+=s.vx*dt;s.y+=s.vy*dt;s.t-=dt;for(const m of MOBS)if(Math.hypot(m.x-s.x,m.y-(m.st?12:6)-s.y)<(m.st?20:10)&&s.t>0){if(s.comp)m.byComp=1;hurtMob(m,s.dmg,Math.sign(s.vx),Math.sign(s.vy));s.t=0}
  if(s.t<=0&&!s.dropped&&!s.nodrop){s.dropped=1;if(Math.random()<.6&&!block(Math.floor(s.x/TS),Math.floor((s.y+8)/TS)))S.drops.push({id:s.id,x:s.x,y:s.y+8,lt:1})}}
 for(let i=SHOTS.length-1;i>=0;i--)if(SHOTS[i].t<=0)SHOTS.splice(i,1);
 // 生き物
 let danger=false;
 for(const m of MOBS){
  if(talking()||ON('tut')){m.vx=m.vy=0;continue}
  const D=MDEF[m.k],d=Math.hypot(P.x-m.x,P.y-m.y);m.hurt=Math.max(0,m.hurt-dt);m.cd=Math.max(0,m.cd-dt);if(statTick(m,dt)&&!m.st){m.vx=m.vy=0;continue}if(m.hp<=0)continue;
  if(m.st&&bossLocked(m)){m.vx=m.vy=0;continue}
  if(m.st&&!m.sl&&d<22&&m.cd<=0&&P.inv<=0&&!['stun','tired','stuck','dive','fly','air','rest'].includes(m.st)&&!(m.dive||m.hide)){m.cd=1.1;const dm=hurtP(Math.round(D.atk*.6)+(m.dream?3:0));FX.push({k:'num',x:P.x,y:P.y-22,t:.8,v:dm,bad:1});knock(P.x-m.x,P.y-m.y,180,.25)}
  if(m.st){if(D.boss){m.mh=m.mh||m.hpM||D.hp;if(m.hp<m.mh/2&&!m.rage&&!m.sl){m.rage=1;SHAKE=Math.max(SHAKE,.45);sfx('hit');FX.push({k:'num',x:m.x,y:m.y-44,t:1.6,v:'本気に なった！',bad:1});if(!S.flags.qk_rage){S.flags.qk_rage=1;monoNow('ボスが 本気に なった！ うごきが はやく なったぞ！')}}}const dB=(m.rage?1.35:1)*(m.slw>T?.55:1)*dt;if(D.boss)bossGun(m,d,dB);if(m.k==='baku')gamaAI(m,dB,d);else if(m.k==='gabu')waniAI(m,dB,d);else if(m.k==='crane')kaniAI(m,dB,d);else if(m.k==='metrobot')batAI(m,dB,d);else if(m.k==='mother')tokaAI(m,dB,d);else bossAI(m,dB,d);if(D.boss&&!m.sl){const bb=$('boss').querySelector('b'),nmB=(m.dream?'ゲームの ':'')+MONS[m.k][0];bb.innerHTML=nmB+(m.rage?' <em class="rg">本気</em>':'')}continue}
  if(D.aggr){mobGun(m,d,dt);shieldTick(m,d,dt)}if(m.df&&dfAI(m,D,d,dt))continue;
  if(m.herd&&!m.hs&&d<110){for(const o of MOBS)if(o.herd&&o.k===m.k)o.hs=1;FX.push({k:'num',x:m.x,y:m.y-28,t:1.4,v:'むれだ！',bad:1});if(!S.flags.qk_herd){S.flags.qk_herd=1;monoNow('ロボットの むれだ！ たおすと けいけんが 2ばい もらえるぞ！')}}
  if(m.run>0){m.run-=dt;const k=D.spd*1.7/(d||1);m.vx=(m.x-P.x)*k;m.vy=(m.y-P.y)*k;unstick(m);move(m,m.vx*dt,m.vy*dt);continue}
  if(D.flee&&d<54){const k=D.spd*1.6/(d||1);m.vx=(m.x-P.x)*k;m.vy=(m.y-P.y)*k;m.t=.6}
  else if(D.aggr&&(m.angry||d<70)&&d<180){danger=true;if(D.pack&&!m.howl){m.howl=1;FX.push({k:'num',x:m.x,y:m.y-24,t:1,v:'ワオーン！ ピピピ！',bad:1});for(const o of MOBS)if(o!==m&&o.k===m.k&&Math.hypot(o.x-m.x,o.y-m.y)<200){o.angry=1;o.howl=1}if(!S.flags.qk_wolf){S.flags.qk_wolf=1;setTimeout(()=>monoNow('番犬ロボが なかまを よんだ！ むれで くるぞ！'),300)}}const k=D.spd*1.5/(d||1);m.vx=(P.x-m.x)*k;m.vy=(P.y-m.y)*k;m.t=.4;
   if(d<17&&m.cd<=0&&P.inv<=0){m.cd=D.cd||1.2;P.inv=1;if(m.scare)S.hp=Math.max(S.hp,D.atk+12);const dm=hurtP(D.atk);FX.push({k:'num',x:P.x,y:P.y-22,t:.8,v:dm,bad:1});if(m.k==='loader')knock(P.x-m.x,P.y-m.y,260,.35);else knock(P.x-m.x,P.y-m.y,90,0);if(D.poison||D.pch&&Math.random()<D.pch){if(D.pch&&!S.flags.qk_hebi){S.flags.qk_hebi=1;monoNow('コードヘビに かまれた！ ビリビリと どくが 回ってきた……！')}poisonP()}
   if(D.fire&&Math.random()<.3){const ex=hurtB(5);FX.push({k:'num',x:P.x+8,y:P.y-34,t:.8,v:'あちっ！'+ex,bad:1});if(!S.flags.qk_fire){S.flags.qk_fire=1;monoNow('あちちっ！ '+(m.k==='firedrone'?'ほのおドローン':'ようせつロボ')+'の ほのおで やけどした！')}}
   if(D.hitrun){m.run=.7;if(!S.flags.qk_bat){S.flags.qk_bat=1;monoNow('コウモリドローンは ぶつかったら すぐに にげる！ もどってきた ところを ねらおう。')}}if(navigator.vibrate)try{navigator.vibrate(60)}catch(e){}}}
  m.t-=dt;if(m.t<=0){m.t=1+Math.random()*2;const a=Math.random()*6.28,s=Math.random()<.35?0:D.spd*.6;m.vx=Math.cos(a)*s;m.vy=Math.sin(a)*s}
  if(m.z&&!m.angry){const z=m.z,tx=m.x/TS,ty=m.y/TS;if(tx<z.x-1||tx>z.x+z.w+1||ty<z.y-1||ty>z.y+z.h+1){const cx=(z.x+z.w/2)*TS,cy=(z.y+z.h/2)*TS,d=Math.hypot(cx-m.x,cy-m.y)||1;m.vx=(cx-m.x)/d*MDEF[m.k].spd*.7;m.vy=(cy-m.y)/d*MDEF[m.k].spd*.7;m.t=.5}}
  unstick(m);move(m,m.vx*dt,m.vy*dt);if(m.vx)m.f=m.vx>0?1:-1;
  {const dd=Math.hypot(m.x-P.x,m.y-P.y),R=13;if(dd<R){const ux=dd?(m.x-P.x)/dd:1,uy=dd?(m.y-P.y)/dd:0;move(m,ux*(R-dd),0);move(m,0,uy*(R-dd))}}
 }
 // ゾーンごとに 動物が もどってくる（とおくに だけ）
 for(const z of MAPS[CUR].zones)if(z.mobs)for(const[k,n]of Object.entries(z.mobs)){const c=MOBS.filter(m=>m.k===k&&m.z===z).length;if(c<n&&Math.random()<dt*(k==='loader'?.018:.025))spawnMob(k,z,140)}
 {const NM={machi:{hikarimushi:3},odori:{hikarimushi:2,owl:2},dome:{owl:1,hikarimushi:3},dump:{hikarimushi:3},minato:{owl:1}}[CUR];if(NM&&isNight()&&S.flags.slept1){for(const[k,n]of Object.entries(NM)){if(MOBS.filter(m=>m.k===k).length<n&&Math.random()<dt*.15){const zs=MAPS[CUR].zones.slice().sort(()=>Math.random()-.5);for(const z of zs){const n0=MOBS.length;spawnMob(k,z,90);if(MOBS.length>n0)break}}}}
  if(!isNight()){for(let i=MOBS.length-1;i>=0;i--)if(MDEF[MOBS[i].k]&&MDEF[MOBS[i].k].night){FX.push({k:'poof',x:MOBS[i].x,y:MOBS[i].y-6,t:.4});MOBS.splice(i,1)}}}
 zoneGuard();checkExit();zoneBanner();updComp(dt);villTick(dt);if(!MOBS.some(m=>MDEF[m.k]&&MDEF[m.k].boss&&!m.sl&&Math.hypot(m.x-P.x,m.y-P.y)<230)&&!DF.on)$('boss').classList.remove('on');
 // 曲
 if(mode==='play'&&!faint.on&&!$('intro').classList.contains('on')){const want=bossNear()?bossTune():danger?4:mapTune();if(playing!==want&&S.snd!==0){play(want)}}
 hudT+=dt;if(hudT>.25){hudT=0;updHUD();reveal()}
 saveT+=dt;if(saveT>15){saveT=0;save()}
}
let hudT=0,saveT=0;
function freeAt(o,x,y){const r=5;return!block(Math.floor((x-r)/TS),Math.floor((y-3)/TS))&&!block(Math.floor((x+r)/TS),Math.floor((y-3)/TS))&&!block(Math.floor((x-r)/TS),Math.floor(y/TS))&&!block(Math.floor((x+r)/TS),Math.floor(y/TS))}
// かべに うまったら 近くの あいている 所へ 出す
function unstick(o){if(freeAt(o,o.x,o.y))return;if(o===P&&P.ok&&P.ok[0]===CUR&&Math.hypot(P.ok[1]-o.x,P.ok[2]-o.y)<40&&freeAt(o,P.ok[1],P.ok[2])){o.x=P.ok[1];o.y=P.ok[2];return}for(let rr=2;rr<=48;rr+=2)for(let a=0;a<16;a++){const x=o.x+Math.cos(a*.3927)*rr,y=o.y+Math.sin(a*.3927)*rr;if(freeAt(o,x,y)){o.x=x;o.y=y;return}}}
// かどに 引っかかった 時は、よこへ すべって 通りぬける
function slipCorner(mx,my,sp){const ax=Math.abs(mx)>=Math.abs(my),f=Math.sign(ax?mx:my)*3;for(let k=1;k<=10;k++)for(const s of[1,-1]){if(!freeAt(P,P.x+(ax?f:s*k),P.y+(ax?s*k:f)))continue;const d=s*Math.min(k,sp),nx=P.x+(ax?0:d),ny=P.y+(ax?d:0);if(freeAt(P,nx,ny)){P.x=nx;P.y=ny;return}}}
function move(o,dx,dy){
 // 1回で 大きく うごく 時は 小分けに（うすい かべを すりぬけない）
 const big=Math.max(Math.abs(dx),Math.abs(dy));if(big>6){const n=Math.ceil(big/6);for(let i=0;i<n;i++)move(o,dx/n,dy/n);return}
 if(o===P&&freeAt(o,o.x,o.y))P.ok=[CUR,o.x,o.y];
 if(!freeAt(o,o.x,o.y)){unstick(o);return}
 const r=5;
 const ok=(x,y)=>!block(Math.floor((x-r)/TS),Math.floor((y-3)/TS))&&!block(Math.floor((x+r)/TS),Math.floor((y-3)/TS))&&!block(Math.floor((x-r)/TS),Math.floor(y/TS))&&!block(Math.floor((x+r)/TS),Math.floor(y/TS))&&(o!==P||!S.chop||true);
 if(ok(o.x+dx,o.y))o.x+=dx;else if(o.vx)o.vx*=-1;
 if(ok(o.x,o.y+dy))o.y+=dy;else if(o.vy)o.vy*=-1;
}

/* ===== HUD ===== */
const qD0=q=>q.ready&&q.ready()&&q.rdd?q.rdd:typeof q.d==='function'?q.d():q.d;
// 大きな クエスト（中に 小さな やることが ある）
const lnm=i=>LN(i)?MAPS[LN(i)].n+'を すくおう':'つぎの 場所';const QGRP=[[0,QI('電車の 家の 夜'),'100年後の 町'],[QI('空の 荷物'),QI('100年前の ごちそう'),'はじめての 朝ごはん'],[QI('でんげんを 切ろう'),QI('がれきの かべ'),'ゴミの おくを めざせ'],[QI('目を さました お店'),QI('ロボを かいぞうしよう'),'明かりが ついた 町'],[QI('くらやみの かいだん'),QI('さびた 柱'),'地下鉄 たんけん'],[QI('みち1-1'),QI('みち1-4'),()=>lnm(1)],[QI('みち2-1'),QI('みち2-4'),()=>lnm(2)],[QI('ぽかぽか スーツ'),QI('タワーの でんげん'),'れいとう タワー'],[QI('ライオン キャノン'),QI('大通りの うでだめし'),'おじいちゃんの 声'],[QI('ホバー ボート'),QI('川の むこう'),'さいごの タワーへ']];
function qGrp(i){for(const[a,b,n]of QGRP)if(i>=a&&i<=b)return{name:typeof n==='function'?n():n,i:i-a+1,n:b-a+1,first:i===a,last:i===b};return null}
const qName=i=>{const g=qGrp(i);return g?g.name:QUESTS[i]?QUESTS[i].t:''};
const qD=q=>{const i=QUESTS.indexOf(q),g=qGrp(i),d=qD0(q);return g?`${g.i}/${g.n}　${d}`:d};
function updHUD(){
 if(!S)return;updClock();
 $('bhp').style.width=(S.hp/S.hpMax*100)+'%';$('bmz').style.width=S.mz+'%';
 $('bMenu').innerHTML='メニュー'+(qUnseen()?'<b class="mx">！</b>':'');eqbRefresh();obsCheck();$('bhp').parentNode.classList.toggle('low',S.hp<15);$('bmz').parentNode.classList.toggle('low',S.mz<20);
 $('day').textContent=`${S.day}日目 ${clockText()}${S.rain?' 雨':''}`;
 const q=QUESTS[S.q];{const hh=q&&qGrp(S.q)?'「'+qName(S.q)+'」':'クエスト',tx=q?(S.qShown!==S.q||(checkQuest.busy&&talking())?'……':qD(q)):'',E=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[c]);$('qt').innerHTML=q?`<b class="qh">${E(hh)}</b><span class="qd">${E(tx)}</span>`:''}
 $('money').textContent=`コイン ${cnt('coin')}`;$('money').style.display='none';
 $('oke').textContent=cnt('tank')?`タンクの 水 ${S.tank}/${okeCap()}`:'';$('oke').style.display='none';

 abKey='';
 $('tbn').innerHTML=`<img src="${iconURL('fnikuman')}" alt="">どうぐ`;
}

/* ===== ミニマップ ===== */
// つぎの 目的地（ちがう マップなら、そこへ 行く 出口を さす）
function chizuPos(){const m=MAPS[CUR];if(!m.chizu)return null;if(!m.chizuP){let[x,y]=m.chizu;outer:for(let r=0;r<6;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++)if(!block(x+dx,y+dy)){x+=dx;y+=dy;break outer}m.chizuP=[x*TS+8,y*TS+10]}return m.chizuP}
function getChizu(id){id=id||CUR;S.maps=S.maps||{};if(S.maps[id])return;S.maps[id]=1;mmCache[id]=null;save();chizuScene(id)}
function whenFree(fn){whenFree.n=(whenFree.n||0)+1;const ok=()=>!($('tut')&&$('tut').classList.contains('on'))&&!talking()&&!busy()&&!LOCK&&!qFlow()&&!$('pan').classList.contains('on')&&!$('chz').classList.contains('on')&&!$('qb').classList.contains('on')&&!$('zkpop').classList.contains('on');if(ok()){whenFree.n--;fn()}else setTimeout(()=>{whenFree.n--;whenFree(fn)},400)}
function mapNow(id,lines,cb){if(S.maps&&S.maps[id]){cb&&cb();return}const b0=checkQuest.busy;checkQuest.busy=1;say(lines,()=>{checkQuest.busy=b0;S.mapQ=(S.mapQ||[]).filter(x=>x.id!==id);getChizu(id);cb&&cb();checkQuest()})}
function mapEvent(id,lines){S.mapQ=S.mapQ||[];if(!S.mapQ.some(e=>e.id===id))S.mapQ.push({id,lines});save()}
function mapTick(){if(S&&!mapTick.on&&CUR==='tower'&&!hasMap('tower')&&S.flags.ojiMet){S.mapQ=S.mapQ||[];if(!S.mapQ.some(e=>e.id==='tower'))S.mapQ.push({id:'tower',lines:[['たくみ','カプセルの 横に、中央タワーの 地図が はってある！']]})}if(mapTick.on){if(!talking()){mapTick.idle=(mapTick.idle||0)+1;if(mapTick.idle>4){mapTick.on=0;mapTick.idle=0}}else mapTick.idle=0;return}if(!S||!S.mapQ||!S.mapQ.length||whenFree.n>0)return;if(S.maps&&S.maps[S.mapQ[0].id]){S.mapQ.shift();return}const ok=!($('tut')&&$('tut').classList.contains('on'))&&!talking()&&!busy()&&!LOCK&&!checkQuest.busy&&!$('pan').classList.contains('on')&&!$('chz').classList.contains('on')&&!$('qb').classList.contains('on')&&!$('zkpop').classList.contains('on')&&!($('end')&&$('end').classList.contains('on'));if(!ok)return;const e=S.mapQ[0];mapTick.on=1;S.mapQ=S.mapQ.filter(x=>x.id!==e.id);say(e.lines,()=>{getChizu(e.id);mapTick.on=0})}
const relicOn=()=>false;
// 地図を 手に入れた：まきものが ひらいて、地図が じわじわ うかびあがる
function chizuScene(id){const D=MAPS[id],o=$('chz'),c=$('chzc'),k=Math.max(2,Math.floor(Math.min(260/D.W,300/D.H)));c.width=D.W*k;c.height=D.H*k;const g=c.getContext('2d');
 g.fillStyle='#e8d0a0';g.fillRect(0,0,c.width,c.height);$('chzt').innerHTML='ジャジャーン！<br>'+D.n+'の 地図を 手に入れた！';o.className='on';o.t0=performance.now();o.done=0;sfx('piro');
 const cells=[];for(let y=0;y<D.H;y++)for(let x=0;x<D.W;x++)cells.push([x,y,Math.hypot(x-D.W/2,y-D.H/2)+Math.random()*4]);cells.sort((a,b)=>a[2]-b[2]);let i=0;
 setTimeout(()=>{o.classList.add('open');const step=()=>{if(!o.classList.contains('on'))return;const n=Math.ceil(cells.length/70);for(let j=0;j<n&&i<cells.length;j++,i++){const[x,y]=cells[i];g.fillStyle=mapColor(D.M[y][x],y);g.fillRect(x*k,y*k,k,k)}
  if(i<cells.length)requestAnimationFrame(step);else{g.strokeStyle='#5a3418';g.lineWidth=2;g.strokeRect(1,1,c.width-2,c.height-2);o.classList.add('done');o.done=1;sfx('fanfare');P.dir='d';P.poseEnd=performance.now()+1800}};requestAnimationFrame(step)},700)}
function chzTap(){const o=$('chz');if(!o.classList.contains('on'))return false;if(!o.done||performance.now()-o.t0<2200)return true;o.className='';P.poseEnd=performance.now()+1400;setTimeout(()=>tip('map'),30);say([['たくみ',['やったー！ 地図だ！ これで もう まよわないぞ！','地図が 2まいに なった！ ぼうけんかみたいだ！','ここの 地図も 手に 入った！ 助かるなあ。','よし、道が わかったぞ。どんどん 行こう！','また 地図だ！ どこに 行くか、作戦を 立てよう。','ひろい……！ でも、地図が あれば だいじょうぶ！','これで 地図が ぜんぶ そろった！'][Math.max(0,Math.min(6,Object.keys(S.maps||{}).length-2))]],...(WARPS.filter(warpOk).length>=3&&!S.flags.warpTip?(S.flags.warpTip=1,[['','大きな 地図から、行ったことの ある 場所へ ワープ できるように なったよ！']]):[])],()=>{checkQuest();save()});return true}
function dirHint(){const q=QUESTS[S.q],g=q&&q.go&&q.go();if(!g)return'';const m=g[2]||CUR;if(m!==CUR){const hop=nextHop(CUR,m);return hop&&MAPS[hop]?`（まずは「${MAPS[hop].n}」へ）`:''}const dx=g[0]*TS-P.x,dy=g[1]*TS-P.y;if(Math.hypot(dx,dy)<3*TS)return'（すぐ そば！）';const a=Math.atan2(dy,dx)*180/Math.PI,dirs=['東','南東','南','南西','西','北西','北','北東'];return`（ここから ${dirs[Math.round(((a+360)%360)/45)%8]}の ほう）`}
function goal(){const q=QUESTS[S.q];const g=q&&q.go&&q.go();if(!g)return null;const m=g[2]||CUR;if(m===CUR)return g;const hop=nextHop(CUR,m);const e=MAPS[CUR].exits.find(e=>e.to===hop)||MAPS[CUR].exits.find(e=>e.to==='machi')||MAPS[CUR].exits[0];return e?e.pin:null}
function nextHop(a,b){const prev={[a]:null},q=[a];while(q.length){const c=q.shift();if(c===b)break;for(const e of MAPS[c].exits)if(!(e.to in prev)){prev[e.to]=c;q.push(e.to)}}if(!(b in prev))return null;let c=b;while(prev[c]&&prev[c]!==a)c=prev[c];return c}
const mmc=$('mm'),mmx=mmc.getContext('2d');
let mmBase=null;const mmCache={};
function mapColor(c,y){const D={'~':'#285a78',j:'#d8b890',J:'#2e3850',n:'#dce8f2',i:'#8cd4f4',a:'#4e4a68',k:'#d82a88',u:'#3e3850',q:'#5a6888',N:'#ff9a2a',U:'#e84a4a',E:'#ffffff',Z:'#2a3042',d:'#5c6274',H:'#5c6274',O:'#b8866a',v:CUR==='dome'?'#d8dce4':'#a8acb4',X:'#c8783a',G:'#5ab04a',f:'#6ab85a',r:'#8a5a3a',T:CUR==='dome'?'#1a6a30':CUR==='dump'?'#6a5a48':CUR==='minato'?'#c8602a':CUR==='reitou'?'#4a6a9a':'#454a5e',W:'#3a98c8',F:'#3a98c8',L:CUR==='dump'?'#6a4a98':'#2a6a94',C:'#6a7288',s:'#8a92a8','=':CUR==='dome'?'#c8ccd4':'#5c6272',b:'#ffd83a',p:'#a8aeb8',R:'#7a8090',M:'#8a92a8',Q:'#7ad0ff',K:'#c8d0dc',Y:'#454a5e',B:'#a85a9a'};return D[c]||(CUR==='dome'?'#4eb84a':CUR==='dump'?'#6e6656':'#8e96a2')}
const hasMap=id=>id==='machi'||id==='shelter'||id==='ie'||!!(S.maps&&S.maps[id]);
const fogAt=(x,y)=>hasMap(CUR);
function reveal(){let f=S.fog.split('');const cx=Math.floor(P.x/TS),cy=Math.floor(P.y/TS);let ch=false;for(let y=cy-6;y<=cy+6;y++)for(let x=cx-7;x<=cx+7;x++){if(x<0||y<0||x>=MW||y>=MH)continue;if(Math.hypot(x-cx,(y-cy)*1.15)<=6.5&&f[y*MW+x]!=='1'){f[y*MW+x]='1';ch=true}}if(ch)S.fog=f.join('')}
function buildMM(){if(mmCache[CUR]){mmBase=mmCache[CUR];return}mmBase=mmCache[CUR]=document.createElement('canvas');mmBase.width=MW;mmBase.height=MH;const g=mmBase.getContext('2d');for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){g.fillStyle=MAP[y][x]==='T'&&treeCut(CUR,x,y)?'#e8a040':MAP[y][x]==='O'?'#e0a050':mapColor(MAP[y][x],y);g.fillRect(x,y,1,1)}}
function drawMap(g,W2,H2,big){
 g.imageSmoothingEnabled=false;g.clearRect(0,0,W2,H2);
 const s=Math.min(W2/MW,H2/MH),ox=(W2-MW*s)/2,oy=(H2-MH*s)/2;
 if(!hasMap(CUR)){g.fillStyle='#3a2a1e';g.fillRect(0,0,W2,H2);g.textAlign='center';g.fillStyle='#f4dcb0';g.font=(big?'bold 22px':'bold 12px')+' "Yusei Magic", sans-serif';g.fillText('？',W2/2,H2/2-(big?40:12));g.font=(big?'17px':'11px')+' "Yusei Magic", sans-serif';if(big){g.fillText(MAPS[CUR].n+'の 地図を',W2/2,H2/2);g.fillText('まだ もっていない',W2/2,H2/2+24);g.font='14px "Yusei Magic", sans-serif';g.fillStyle='#ffd83a';g.fillText('どこかに おちている かも…？',W2/2,H2/2+56)}else{g.fillText('地図',W2/2,H2/2+4);g.fillText('なし',W2/2,H2/2+18)}return}
 g.drawImage(mmBase,ox,oy,MW*s,MH*s);
 g.fillStyle='#3a2a1e';for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(!fogAt(x,y))g.fillRect(Math.floor(ox+x*s),Math.floor(oy+y*s),Math.ceil(s),Math.ceil(s));
 for(const f of fishPts()){g.fillStyle='#fff';g.fillRect(Math.floor(ox+f.x*s)-1,Math.floor(oy+f.y*s)-1,Math.ceil(s)+2,Math.ceil(s)+2);g.fillStyle='#2a8ae8';g.fillRect(Math.floor(ox+f.x*s),Math.floor(oy+f.y*s),Math.ceil(s),Math.ceil(s))}
 // たてもの
 const mk=(tx,ty,col,r)=>{g.fillStyle='#140c18';g.fillRect(ox+tx*s-r-1,oy+ty*s-r-1,r*2+2,r*2+2);g.fillStyle=col;g.fillRect(ox+tx*s-r,oy+ty*s-r,r*2,r*2)};
 const V=CUR==='machi';
 if(V){mk(HOUSE.x+2.5,HOUSE.y+1.5,'#d8b050',s*1.2);mk(PIL.x+1,PIL.y+1,'#5affd8',s*1);mk(SHOPP.x+1,SHOPP.y+1,'#ff4ad8',s*.8);mk(FMP.x+.5,FMP.y+.5,'#3a9ad8',s*.6)}
 // 目的地
 for(const c of compHere()){g.fillStyle='#ff8aa8';g.fillRect(ox+c.x/TS*s-1.5,oy+c.y/TS*s-1.5,3,3)}
 const go=goal();
  if(go){const blink=Math.floor(T*3)%2;const gx=ox+go[0]*s,gy=oy+go[1]*s;g.fillStyle=blink?'#ff3a3a':'#ffd83a';g.strokeStyle='#140c18';g.lineWidth=big?3:1.5;
  const R=big?10:4;g.beginPath();g.moveTo(gx,gy);g.lineTo(gx-R*.7,gy-R*1.6);g.arc(gx,gy-R*1.6,R*.7,Math.PI,0);g.closePath();g.fill();g.stroke()}
 sqMarks(g,ox,oy,s,big);
 // 今いる 所
 const px=ox+P.x/TS*s,py=oy+P.y/TS*s;g.fillStyle='#fff';g.strokeStyle='#ec2a2a';g.lineWidth=big?3:2;g.beginPath();g.arc(px,py,big?7:3,0,7);g.fill();g.stroke();
 if(big){g.font='bold 15px "Yusei Magic", sans-serif';g.textAlign='center';g.fillStyle='#140c18';
  const PL=[],hit=(r)=>PL.some(q=>r.x<q.x+q.w&&q.x<r.x+r.w&&r.y<q.y+q.h&&q.y<r.y+r.h);
  const put=(t,x,y,st,must)=>{if(!must&&PL.some(q=>q.t===t))return;const w=g.measureText(t).width+6,h=17;x=Math.max(w/2+2,Math.min(W2-w/2-2,x));for(const dy of[0,-14,14,-28,28]){const r={x:x-w/2,y:y+dy-h+4,w,h,t};if(!hit(r)){PL.push(r);if(st)g.strokeText(t,x,y+dy);g.fillText(t,x,y+dy);return}}if(must){g.strokeText(t,x,y);g.fillText(t,x,y)}};
  PL.push({x:W2/2-90,y:0,w:180,h:30,t:''});const lab=(t,x,y,must)=>{g.strokeStyle='#fff';g.lineWidth=4;put(t,x,y,1,must)};
  lab('いまの 場所',px,py-12,1);if(go&&fogAt(Math.floor(go[0]),Math.floor(go[1])))lab('つぎの 目的地',ox+go[0]*s,oy+go[1]*s-28,1);
  const lb=(t,x,y)=>{if(fogAt(Math.floor(x),Math.floor(y)))lab(t,ox+x*s,oy+y*s+16)};if(V&&S.built.ie)lb('家',HOUSE.x+1.5,HOUSE.y+1.5);for(const[t,x,y]of MAPS[CUR].labels)lb(t,x,y);
  g.font='13px "Yusei Magic", sans-serif';g.fillStyle='#5a3418';for(const z of MAPS[CUR].zones){const x=z.x+z.w/2,y=z.y+z.h/2;if(fogAt(Math.floor(x),Math.floor(y))){g.strokeStyle='#fff8e8';g.lineWidth=3;put(z.n,ox+x*s,oy+y*s,1)}}
  g.font='bold 16px "Yusei Magic", sans-serif';g.fillStyle='#fff';g.fillText(MAPS[CUR].n,W2/2,22)}
}
mmc.addEventListener('pointerdown',e=>{e.stopPropagation();if(talking())return;sfx('tap');$('bigmap').classList.add('on');$('game').classList.add('busy');const q=QUESTS[S.q];$('bmq').textContent=(q?'つぎ：'+qD(q)+dirHint():'')+(sqMapTxt()?'　／　'+sqMapTxt():'');fillWarp()});
const WARPS=['machi','dump','metro','dome','minato','reitou','odori','tower'];
function warpOk(id){return MAPS[id]&&hasMap(id)&&!(XLOCK[id]&&S.q<QI(XLOCK[id]))&&(id==='machi'||S.maps&&S.maps[id])}
function warpAt(id){if(id==='machi')return[FIRE.x+.5,FIRE.y+2];for(const k in MAPS)for(const e of MAPS[k].exits)if(e.to===id&&e.at)return e.at;return[MAPS[id].W/2,MAPS[id].H/2]}
function fillWarp(){const w=$('bmw');w.innerHTML='';const L=WARPS.filter(warpOk);if(L.length<3)return;w.innerHTML='<div class="wl">ワープ（行きたい 場所を タップ）</div>';for(const id of L){const b=document.createElement('button');b.textContent=MAPS[id].n;if(id===CUR)b.className='here';b.onpointerdown=e=>{e.stopPropagation();e.preventDefault();doWarp(id)};w.appendChild(b)}}
function doWarp(id){if(id===CUR){sfx('ng');return}if(DF.on){sfx('ng');toast('いまは ひろばを まもろう！');return}if(bossNear()){sfx('ng');toast('ボスと たたかっている 時は ワープ できない！');return}$('bigmap').classList.remove('on');$('game').classList.remove('busy');sfx('piro');$('fade').classList.add('on');setTimeout(()=>{goMap(id,warpAt(id));$('fade').classList.remove('on');toast(MAPS[id].n+'に ワープした！')},450)}
$('bigmap').addEventListener('pointerdown',e=>{e.stopPropagation();$('bigmap').classList.remove('on');$('game').classList.remove('busy')});

/* ===== メニュー ===== */
let icat='all',mtab='inv';
let ztab='z',zsel=null;
const mobURL={};function mobIcon(k){if(!mobURL[k]){const s={otodoke:RAB[0],hato:BIRD[0],loader:BOAR[0],bull:BULL[0],gabu:WANI[0],baku:GAMA[0],pyon:KAERU[0],slime:DOKU[0],snake:HEBI[0],karasu:OUMU[0]}[k]||(SPR2[k]&&SPR2[k].s[0])||(BOSS2[k]&&BOSS2[k].s[0])||RAB[0],c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.imageSmoothingEnabled=false;const sc=Math.floor(56/Math.max(s.width,s.height));g.drawImage(s,(64-s.width*sc)/2,(64-s.height*sc)/2,s.width*sc,s.height*sc);mobURL[k]=c.toDataURL()}return mobURL[k]}
function zList(){
 if(ztab==='m')return Object.keys(MONS).map(k=>({k,got:!!S.mk[k],n:MONS[k][0],img:mobIcon(k),d:MONS[k][1],h:MONS[k][2]}));
 const zc=k=>{const t=IT[k][2];return t==='f'?'f':FUR[k]?'zh':'wakx'.includes(t)?'ze':'zs'};
 const ids=Object.keys(IT).filter(k=>!['lockerbox','dummy1'].includes(k)&&(ztab==='f'?IT[k][2]==='f':ztab==='z'?IT[k][2]!=='f':zc(k)===ztab));
 return ids.map(k=>({k,got:(ztab==='f'?!!(S.seen[k]||S.eaten[k]):!!S.seen[k])||cnt(k)>0,n:nm(k),img:iconURL(k),d:(ZD[k]||IT[k][1])+(RAW.includes(k)?'。こおった ままでは 食べられない。キッチンで あたためよう':''),h:IT[k][1]}));
}
const foodHp=id=>Math.round((IT[id][3].hp||0)*(S&&cnt('glassdish')&&isHot(id)?1.3:1));
function stat(id){const t=IT[id][3]||{};return[t.atk?`こうげき ${t.atk}`:'',t.hp?`おなか ＋${foodHp(id)}`:'',t.mz?`のど ＋${t.mz}`:''].filter(Boolean).join('　')}
let isel=null,esel=null,mpg=0;
function fitGrid(n,mn){n=Math.max(n,mn||0);const L=[[4,2,2],[6,3,2],[9,3,3],[12,4,3],[16,4,4],[20,5,4]];if(innerWidth<380){L.pop();if(n>16)return{c:4,r:4,per:16}}for(const[k,c,r]of L)if(n<=k)return{c,r,per:k};return{c:5,r:4,per:20}}
const PADS=['leaf','leaf2','fall','junk','sprout','paw'];
let eqs='w',qv='',sqg='saru';
function eqEff(id,sh){const t=IT[id],e=t[3]||{};const r=[];
 if(t[2]==='w'){r.push('こうげき '+watk(id));if(GDEF[id])r.push(sh?GDEF[id].ty:'とくちょう：'+GDEF[id].ty)}
 if(t[2]==='a'){r.push('まもり '+adef(id));if(WARM.includes(id))r.push(sh?'さむくない':'れいとう タワーでも さむくない')}
 if(t[2]==='x'){if(e.def)r.push('まもり +'+e.def);if(id==='pendant')r.push(sh?'おなか へりにくい':'おなかが へりにくい');if(e.spd)r.push(sh?('はやさ ×'+e.spd):'足が 少し はやくなる（×'+e.spd+'）');if(e.hpmax)r.push(sh?('おなか さいだい +'+e.hpmax):'つけている 間、おなかの さいだいが '+e.hpmax+' ふえる')}
 if(t[2]==='k'){const s=e.spd||1;r.push(sh?('はやさ ×'+s):(s>=1.4?'足が とても はやくなる':s>=1.25?'足が はやくなる':'足が 少し はやくなる')+'（×'+s+'）');if(id==='spike')r.push(sh?'オイルOK':'オイルの ぬかるみでも おそくならない');if(id==='heatboots')r.push(sh?'あつくない':'中央タワーでも あつくない')}
 return r.join(sh?'・':' ／ ')}
function mgrid(items,cell,padTxt,cls,mn,mx,fx){let g=fitGrid(items.length,mn);if(mx&&g.per>mx)g={c:5,r:3,per:15};if(fx)g={c:fx[0],r:fx[1],per:fx[0]*fx[1]};const pages=Math.max(1,Math.ceil(items.length/g.per));if(mpg>=pages)mpg=pages-1;
 const sl=items.slice(mpg*g.per,mpg*g.per+g.per);let h=sl.map(cell).join('');
 for(let i=sl.length;i<g.per;i++)h+=`<div class="pad"><span>${px(PADS[(i*7+mpg)%PADS.length])}</span>${padTxt?`<small>${padTxt}</small>`:''}</div>`;
 const nav=pages>1?`<div class="pnav"><button data-a="p-" ${mpg?'':'disabled'}>＜</button><span>${mpg+1} / ${pages}</span><button data-a="p+" ${mpg<pages-1?'':'disabled'}>＞</button></div>`:'';
 return`<div class="mg ${cls||''} c${g.c}" style="grid-template-columns:repeat(${g.c},1fr);grid-template-rows:repeat(${g.r},1fr);min-height:${g.r*(cls&&/ dn/.test(cls)?60:cls&&/eqg/.test(cls)?84:g.c<4?96:60)+(g.r-1)*6}px">${h}</div>${nav}`}
function gbar(v,max,col){return`<span class="mbar"><i style="width:${Math.max(0,Math.min(100,v/max*100))}%;background:${col}"></i></span>`}
function useBtn(id){const t=IT[id];if(FUR[id])return CUR==='ie'?`<button data-a="F${id}">家に おく</button>`:'<button disabled>家の 中で おける</button>';if(t[2]==='f')return RAW.includes(id)?'<button disabled>あたためてから 食べよう</button>':`<button data-a="e${id}">食べる</button>`;return''}
const JOURNEY=[['dump','ゴミ場','j_dump'],['metro','地下鉄','j_metro'],['dome','ドーム','orange'],['minato','港','j_port'],['reitou','れいとう','j_ice'],['odori','大通り','gear'],['tower','中央','j_tower']];
let invZ=0,eqSel=null;
function menuOpen(){monoHide();if(qUnseen()){mtab='q';qv=''}mpg=0;eqSel=null;openMenu.eqp=openMenu.eqpg=null;zsel=null;openMenu.gnw={};openMenu()}
function openMenu(){accHp();
 flushNew();openMenu.gnw=openMenu.gnw||{};
 const zcOf=k=>{const t=IT[k]&&IT[k][2];return !t?'':t==='f'?'f':FUR[k]?'zh':'wakx'.includes(t)?'ze':'zs'};
 const zn0=Object.keys(S.znew||{}),isGearKey=x=>{const[c,id]=x.split(':');return c==='z'&&zcOf(id)==='ze'};
 const invNew=zn0.some(x=>!isGearKey(x)),eqNew=Object.keys(S.gnew||{}).some(id=>S.gnew[id]&&IT[id]&&cnt(id)>0)||zn0.some(isGearKey);
 const tabs=`<div class="tabs">${[['q','クエスト'],['inv','もちもの'],['eq','そうび'],['set','せってい']].map(([k,n])=>`<button data-a="t${k}" class="${mtab===k?'on':''} ${mtab!==k&&(k==='inv'&&invNew||k==='eq'&&eqNew||k==='q'&&qUnseen())?'dot':''}">${n}</button>`).join('')}</div>`;
 let h='';
 if(mtab==='inv'){
  if(!['zs','f','zh','m'].concat(invZ?['ze']:[]).includes(ztab))ztab='zs';
  const zv=!!invZ||ztab==='m';
  const L0=zList(),got=L0.filter(e=>e.got).length,zp=t=>['zs','ze','zh'].includes(t)?'z':t;
  const tdot=t=>zn0.some(x=>{const[c,id]=x.split(':');return c==='z'?zcOf(id)===t:c===t});
  const nn=k=>IT[k]&&ztab!=='m'?cnt(k):0;
  let L=zv?L0:L0.filter(x=>nn(x.k)>0&&!TOOLS.includes(x.k)).concat(zv?[]:L0.filter(x=>TOOLS.includes(x.k)&&cnt(x.k)>0));
  const okeOn=ztab==='f'&&toolT('tank')>=0;
  if(okeOn)L=[{k:'@tank',got:1,n:'水を のむ',img:iconURL('tank')}].concat(L);
  h+=`<div class="tabs z">${[['zs','そざい'],['f','食べ物'],...(invZ?[['ze','そうび']]:[]),['zh','家具'],['m','ロボット']].map(([k,n])=>`<button data-a="z${k}" class="${ztab===k?'on':''} ${tdot(k)&&ztab!==k?'dot':''}">${n}</button>`).join('')}</div>`;
  const own=L.filter(x=>x.k!=='@tank').length,FS=['fudon','fsteak','framen','fhamburg','fonigiri','fcurry','fcake'],fishN=ztab==='f'?`　荷物 <b>${FS.filter(k=>L0.some(x=>x.k===k&&x.got)).length} / ${FS.length}</b>`:'';
  h+=`<div class="ivt"><span class="ivc">${zv?`ずかん <b>${got} / ${L0.length}</b> ${fishN||gbar(got,L0.length||1,'#ffc83a')}`:own?`もっている 物 <b>${own}</b> しゅるい`:'<span class="z0">まだ 何も もっていないよ</span>'}</span>${ztab==='m'?'':`<button class="ivz${invZ?' on':''}" data-a="Mivz">${invZ?px('bag')+' もっている 物だけ':px('book')+' ずかんで 見る'}</button>`}</div>`;
  const e=zsel==='@tank'&&okeOn?{k:'@tank'}:L0.find(x=>x.k===zsel);
  const pad={f:'まだ 見ぬ 味'}[ztab]||'';
  const fe2=id=>{const t=IT[id]&&IT[id][3]||{};return[t.hp?'おなか+'+foodHp(id):'',t.mz?'のど+'+t.mz:''].filter(Boolean).join(' ')};
  const zn=S.znew||{};
  const cell=x=>{if(x.k==='@tank')return`<button data-a="d@tank" class="${zsel==='@tank'?'on':''} ${S.tank>0?'':'zero'} hn"><img src="${x.img}" alt=""><small>水を のむ</small><b class="n">${S.tank}</b><small class="ef">のど+45</small></button>`;
   const zk=zp(ztab)+':'+x.k,nw=zn[zk];if(nw)openMenu.pend.push(zk);const c=nn(x.k),eq=S.w===x.k||S.arm===x.k||S.acc===x.k||S.ft===x.k,fd=x.got&&ztab==='f'&&c&&!RAW.includes(x.k)?fe2(x.k):'';
   return`<button data-a="d${x.k}" class="${x.got?'':'no'} ${x.got&&IT[x.k]&&ztab!=='m'&&!c&&!TOOLS.includes(x.k)?'zero':''} ${zsel===x.k?'on':''} ${eq?'eq':''} ${c&&!TOOLS.includes(x.k)?'hn':''}"><img src="${x.img}" alt=""><small>${x.got?x.n.replace(/^きょだい/,'きょだい<wbr>'):'？？？'}</small>${c&&!TOOLS.includes(x.k)?`<b class="n">${c}</b>`:''}${fd?`<small class="ef">${fd}</small>`:''}${nw?'<b class="nw">NEW</b>':''}</button>`};
  h+=mgrid(L,cell,zv?pad:'','ivg zk'+ztab,0,0,[4,4]); // ずかんも もちものも、1画面 16しゅるい（4×4）
  const ug=URA.on&&e&&IT[e.k]&&ztab!=='m'?`<div class="ug"><button data-a="u1">ゲット ×1</button><button data-a="u9">ゲット ×10</button></div>`:'';
  let dt;
  if(e&&e.k==='@tank')dt=`<img src="${iconURL('tank')}" alt=""><div class="gr"><b>タンクの 水　のこり ${S.tank}</b><small>${S.tank>0?'のむと のどが 45 もどる':'水が ない。ポンプで くもう'}</small></div>${S.tank>0?'<button data-a="drink">のむ</button>':'<button disabled>のむ</button>'}`;
  else if(e)dt=e.got?`<img src="${e.img}" alt=""><div class="gr"><b>${e.n}${nn(e.k)&&!TOOLS.includes(e.k)?'　×'+nn(e.k):''}</b><small>${(IT[e.k]&&ztab!=='m'?stat(e.k):'')||e.d}</small>${IT[e.k]&&ztab!=='m'&&!nn(e.k)?'<small class="z0">いまは もっていない</small>':''}</div>${nn(e.k)?(GEAR(e.k)?`<button data-a="Mgo_${e.k}">そうび<br>で 見る</button>`:useBtn(e.k)):''}`+ug:`<img class="sil" src="${e.img}" alt=""><div class="gr"><b>？？？</b><small>ヒント：${e.h}</small></div>`+ug;
  else dt=`<div class="gr"><b>${zv?'ずかん':'もちもの'}</b><small>マスを タップすると、せつめいが 見られるよ${ztab==='f'?'。<br>食べ物は ここで 食べられる':''}</small></div>`;
  h+=`<div class="zd bt">${dt}</div>`;
 }else if(mtab==='eq'){
  for(const x of zn0)if(isGearKey(x))openMenu.pend.push(x);
  if(!SLK[eqs])eqs='w';const t=eqs,cur=eqCur(t),ids=gearOf(t),G0={w:S.w,a:S.arm,x:S.acc,k:S.ft};
  const nwT=tt=>Object.keys(S.gnew||{}).some(id=>S.gnew[id]&&IT[id]&&IT[id][2]===tt&&cnt(id)>0);
  const frames={};for(const tt of['w','a','x','k'])frames[tt]=nwT(tt)&&tt!==t;
  for(const id of ids)if(S.gnew&&S.gnew[id]){openMenu.gnw[id]=1;delete S.gnew[id]}
  const frame=tt=>{const id=G0[tt];return`<button class="ef ef${tt} ${eqs===tt?'on':''}" data-a="Meqs_${tt}">${frames[tt]?'<b class="nw">NEW</b>':''}<span class="lb">${SLN[tt]}</span>${id?`<img src="${iconURL(id)}" alt="">`:`<span class="em">${tt==='w'?px('fist'):'－'}</span>`}<small>${id?nmB(id):(tt==='w'?'すで':'なし')}</small></button>`};
  // マスの 数（はずす＋そうび）：8まで 4x2 ／ 9〜12 4x3 ／ 13〜16 4x4 ／ 17から ＜＞（ひくい 画面は 1ページ 12）
  const cn=ids.length+1,dn=cn>8,eqr=!dn?2:cn<=12||cn>16&&innerHeight<900?3:4;
  if(openMenu.eqpg!==t){openMenu.eqpg=t;mpg=dn?Math.floor((ids.indexOf(eqSel||cur)+1)/(4*eqr)):0} // いまの そうびが ある ページから
  h+=`<div class="doll ${dn&&innerHeight<900?'dn':''}">${frame('w')}${frame('a')}<div class="hero"><img src="${heroURL()}" alt=""></div>${frame('x')}${frame('k')}</div>`;
  // えらんだ しゅんかんに そうび。数字は、かえる 前 → 今
  const s1=eqStats(G0),pv=openMenu.eqp,s0=pv||s1,ch=!!pv;
  const box=(lb,a,b,num)=>{let v;const wd=num?'':' wd';if(!ch||a===b)v=`<b class="${wd}">${b}</b>`;else{const up=num?b>a:SPW.indexOf(b)>SPW.indexOf(a);v=`<b class="${up?'up':'dn'}${wd}">${b}<small>${up?'▲':'▼'}${num?Math.abs(b-a):''}</small></b>`}return`<div><span>${lb}</span>${v}</div>`};
  // せつめい：たくみの ふきだし（いま そうびしている 物）
  const p=eqSel&&ids.includes(eqSel)?eqSel:cur;
  h+=`<div class="esay"><b>${p?nm(p):t==='w'?'すで':SLN[t]+'　なし'}</b><small>${p?eqEff(p):!ids.length?`まだ ${SLN[t]}を もっていない。工作台で 作ろう`:t==='w'?'こうげき '+watk(null):'下の マスを タップすると '+VB[t][0]+'よ'}</small></div>`;
  h+=`<div class="est">${box('こうげき',s0.atk,s1.atk,1)}${box('まもり',s0.def,s1.def,1)}${box('はやさ',spdWord(s0.spd),spdWord(s1.spd),0)}<div class="sp"><span>とくべつ</span><b class="${ch&&s1.sp!==s0.sp?'chg':''}">${s1.sp||'ー'}</b></div></div>`;
  h+=mgrid(['-'].concat(ids),id=>{const isCur=id==='-'?!cur:cur===id,last=isCur?'<b class="now">いま</b>':`<small class="k">${id==='-'?eqDiff(t,null):eqDiff(t,id)+' '+eqTag(id)}</small>`;
   if(id==='-')return`<button data-a="Mes_-" class="${isCur?'eq':''}">${t==='w'?px('fist','fist'):'<span class="ic em">－</span>'}<small>${t==='w'?'すで':'はずす'}</small>${last}</button>`;
   return`<button data-a="Mes_${id}" class="${eqSel===id&&!isCur?'on':''} ${isCur?'eq':''}">${openMenu.gnw[id]?'<b class="nw">NEW</b>':''}<img src="${iconURL(id)}" alt=""><small>${nmB(id)}</small>${last}</button>`},'','eqg'+(dn?' dn':''),0,0,[4,eqr]);
 }else if(mtab==='q'){
  if(qv==='z'){h+=sqZukan()}
  else if(qv==='s'){h+=`<div class="qhd">${px('talk')} たのまれごと</div>`+sqMenu()+`<button class="sqzb" data-a="Msqz_1">${px('book')} たのまれごと ずかん を 見る</button><div class="qfill"></div><button class="big w qbk" data-a="Mqv_">もどる</button>`}
  else if(qv==='r'){let step=JOURNEY.findIndex(j=>!S.boss[j[0]]);if(step<0)step=JOURNEY.length;
   h+=`<div class="road"><span class="lb">ぼうけんの みち</span><div class="rd">${JOURNEY.map((j,i)=>`<div class="nd ${S.boss[j[0]]?'ok':i===step?'now':'lk'}"><i>${i<=step?px(j[2]):'？'}</i><small>${i<=step?j[1]:'？？？'}</small>${S.boss[j[0]]?'<b>✓</b>':''}</div>`).join('<span class="ln"></span>')}</div></div>`;
   const done=QUESTS.slice(0,S.q).map((x,i)=>[i,x]).reverse();
   h+=`<div class="qdone"><span class="lb">クリアした クエスト　${S.q}こ</span>${done.slice(0,10).map(([i,x])=>`<div>✓ ${x.t}</div>`).join('')||'<div class="em">まだ ないよ。<br>クエストを クリアすると ここに ならぶよ！</div>'}${done.length>10?`<div class="more">ほか ${done.length-10}こ</div>`:''}</div><div class="qfill"></div><button class="big w qbk" data-a="Mqv_">もどる</button>`}
  else{if(S.qShown===S.q)S.qSeen=S.q;const q=QUESTS[S.q],g=q&&qGrp(S.q),shown=q&&S.qShown===S.q;
   h+=`<div class="qbig"><span class="lb">いまの クエスト</span><b class="qtt">${q?qName(S.q):'おしまい'}</b>${q&&g&&shown?`<span class="qst">${g.i} / ${g.n}　いま：${q.t}</span>`:''}<p class="qtx">${q?(shown?qD0(q):'……'):'つぎの ぼうけんを まってね'}</p>${shown&&dirHint()?`<small class="qdir">${dirHint()}</small>`:''}</div>`;
   if(q)h+=`<button class="big qmap" data-a="Mmap">${px('map')} 地図で 行き先を 見る</button>`;
   const sqA=SUBQ.filter(x=>S.sq&&S.sq[x.id]===1).length;
   h+=`<div class="qbtns"><button data-a="Mqv_s">${px('talk')}<span>たのまれごと<small>${sqA?'うけている '+sqA+'こ':'たのまれごと'}</small></span></button><button data-a="Mqv_r">${px('crown')}<span>ぼうけんの みち<small>クリア ${S.q}こ</small></span></button></div>`;
  }
 }else{
  const kills=Object.values(S.mk||{}).reduce((a,b)=>a+b,0),made=Object.keys(S.seen||{}).length;
  h+=`<div class="setg"><button class="big w" data-a="snd">おと：${S.snd===0?'オフ':'オン'}</button><button class="big w" data-a="gv">おなか・のどの ゲージ：${S.gv===0?'へった 時だけ':'いつも 出す'}</button><button class="big w" data-a="Mzoom">画面の 大きさ：${ZMN[CFG.zm||0]}</button><button class="big w" data-a="save">セーブする</button><button class="big w" data-a="quit">セーブして おわる</button></div>
  <div class="rec2"><span class="lb">たくみの きろく</span><div><span>${px('search')} 見つけた 物</span><b>${made}</b></div><div><span>${px('crown')} たおした ボス</span><b>${Object.keys(S.boss||{}).length}</b></div><div><span>${px('map')} もっている 地図</span><b>${Object.keys(S.maps||{}).length}</b></div></div>
  <p class="pp sm">バージョン ${VER}</p>`}
 h=`<div class="mbody mt-${mtab}">${h}</div><button class="big w quit" data-a="close">とじる</button>`;
 panel('メニュー',tabs+h,a=>{
  if(a==='title'){save();closePanel();toTitle();return}
  if(a==='p-'){mpg--;sfx('tap');openMenu();return}if(a==='p+'){mpg++;sfx('tap');openMenu();return}
  if(a[0]==='t'){mtab=a.slice(1);mpg=0;qv='';eqSel=null;openMenu.eqp=openMenu.eqpg=null;zsel=null;sfx('tap');openMenu();return}
  if(a[0]==='z'){ztab=a.slice(1);zsel=null;mpg=0;sfx('tap');openMenu();return}
  if(a==='drink'){drinkOke();openMenu();return}
  if(a[0]==='d'){zsel=zsel===a.slice(1)&&!URA.on?null:a.slice(1);sfx('tap');openMenu();return}if((a==='u1'||a==='u9')&&URA.on&&zsel&&IT[zsel]){const n=a==='u1'?1:10;if(TOOLS.includes(zsel)){if(!cnt(zsel))give(zsel,1,1)}else for(let i=0;i<n;i++)give(zsel,1,1);S.seen[zsel]=1;sfx('pick');toast0(nm(zsel)+' を ゲット！');updHUD();save();openMenu();return}
  if(a==='Mivz'){invZ=invZ?0:1;mpg=0;zsel=null;sfx('tap');openMenu();return}
  if(a==='Mmap'){sfx('tap');closePanel();setTimeout(()=>{if(!talking()&&!busy())mmc.dispatchEvent(new PointerEvent('pointerdown'))},60);return}
  if(a.startsWith('Mgo_')){const v=a.slice(4);mtab='eq';eqs=IT[v][2];eqSel=v;openMenu.eqp=openMenu.eqpg=null;mpg=0;sfx('tap');openMenu();return}
  if(a.startsWith('Mqv_')){qv=a.slice(4);mpg=0;sfx('tap');openMenu();return}
  if(a[0]==='F'){closePanel();startPlace(a.slice(1));return}
  if(a[0]==='e'){eatItem(a.slice(1));openMenu();return}
  if(a==='quit'){save();closePanel();toTitle();toast('セーブしたよ。また あそんでね！');return}if(a==='close'){closePanel();return}if(a.startsWith('Msqz_')){qv=a.slice(5)==='1'?'z':'s';mpg=0;sfx('tap');openMenu();return}
  if(a.startsWith('Msqg_')){sqg=a.slice(5);mpg=0;sfx('tap');openMenu();return}
  if(a.startsWith('Meqs_')){eqs=a.slice(5);eqSel=null;openMenu.eqp=null;mpg=0;sfx('tap');openMenu();return}
  if(a.startsWith('Mes_')){const v=a.slice(4)==='-'?null:a.slice(4),was=eqCur(eqs);eqSel=null;if(v===was){sfx('tap');openMenu();return}
   const s0=eqStats({w:S.w,a:S.arm,x:S.acc,k:S.ft});if(!eqSet(eqs,v))return;openMenu.eqp=s0;sfx('craft');openMenu();save();return}
  if(a==='Mzoom'){CFG.zm=((CFG.zm||0)+1)%3;try{localStorage.setItem('mura2_cfg',JSON.stringify(CFG))}catch(e){}resize();sfx('tap');openMenu();return}if(a==='gv'){S.gv=S.gv===0?1:0;save();sfx('tap');openMenu();return}
  if(a==='drink'){drinkOke();openMenu();return}
  if(a==='snd'){S.snd=S.snd===0?1:0;if(S.snd===0)play(-1);if(S.snd&&!CFG.vol){CFG.vol=2;try{localStorage.setItem('mura2_cfg',JSON.stringify(CFG))}catch(e){}}if(MG)MG.gain.value=S.snd===0?0:VOLS[CFG.vol];openMenu();return}
  if(a==='save'){save();toast('セーブしました');return}
 });
 $('pan').classList.add('menu');swipeFn=null;
}
const MTABS=['inv','eq','q','set'];
let swipeFn=null;
function menuSwipe(d){return;if(swipeFn){if(swipeFn(d)){const b=$('pbody').querySelector('.mbody');if(b){b.classList.remove('sl','sr');void b.offsetWidth;b.classList.add(d>0?'sl':'sr')}}return}const nav=$('pbody').querySelector('.pnav');const pages=nav?+nav.querySelector('span').textContent.split('/')[1]:1;
 if(d>0&&mpg<pages-1)mpg++;else if(d<0&&mpg>0)mpg--;
 else{const i=MTABS.indexOf(mtab)+d;if(i<0||i>=MTABS.length)return;mtab=MTABS[i];mpg=d<0?99:0}
 sfx('tap');openMenu();const b=$('pbody').querySelector('.mbody');if(b){b.classList.remove('sl','sr');void b.offsetWidth;b.classList.add(d>0?'sl':'sr')}}
{let sw=null;const pb=$('pbody');
 pb.addEventListener('pointerdown',e=>{if($('pan').classList.contains('menu'))sw={x:e.clientX,y:e.clientY,t:performance.now()}});
 pb.addEventListener('pointerup',e=>{if(!sw)return;const dx=e.clientX-sw.x,dy=e.clientY-sw.y,dt=performance.now()-sw.t;sw=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5&&dt<700){menuSwipe(dx<0?1:-1);pb.dataset.sw=performance.now()}});
 pb.addEventListener('pointercancel',()=>sw=null);
 pb.addEventListener('click',e=>{if(pb.dataset.sw&&performance.now()-pb.dataset.sw<300){e.stopImmediatePropagation();e.preventDefault()}},true);}
$('bMenu').addEventListener('pointerdown',e=>{e.stopPropagation();if(talking())return;audio();sfx('tap');$('qbar').classList.remove('on');menuOpen()});
$('eqb').addEventListener('pointerdown',e=>{e.stopPropagation();const s=e.target.closest('[data-s]');if(!s)return;audio();eqPick(s.dataset.s)});

/* ===== どうぐボタン：食べ物・飲み物を すぐ 使う ===== */
function monoNow(t){if(mono.lockT>Date.now()){mono.q.push(t);return}mono.q.length=0;mono.q.push(t);clearTimeout(mono.tm);mono.on=0;mono()}
function monoHide(){const d=$('mono');if(d&&d.classList.contains('on')){d.classList.remove('on');clearTimeout(mono.tm);mono.on=1;mono.tm=setTimeout(mono,300)}}
function isFull(id){const t=IT[id][3]||{};return(!t.hp||S.hp>=S.hpMax-.5)&&(!t.mz||S.mz>=99.5)}
function eatItem(id,ok){if(T-FIGHT_T<3&&eatItem.t>T-3&&!ok){monoNow('たたかいの 中は、すぐに つぎを 食べられない！');return}eatItem.t=T;if(RAW.includes(id)){monoNow(nm(id)+'は こおった ままじゃ 食べられない。キッチンで あたためよう！');return}const raw=false;const t=IT[id][3]||{};take(id);if(t.cure){const was=S.poison>0;S.poison=0;S.dimm=T0()+60;FX.push({k:'num',x:P.x,y:P.y-40,t:1.1,v:'どく なし！',good:2});sfx('piro');if(!S.eaten[id]){S.eaten[id]=1;if(!S.seen[id]){S.seen[id]=1;zkNew('f',id)}}monoNow(was?'シュワッ……！ どくが きえた！ しばらく どくに ならないぞ':'シュワッ……！ しばらく どくに ならないぞ');checkQuest();save();return}const h0=S.hp,m0=S.mz;const zb=(cnt('glassdish')&&isHot(id)?1.3:1)*(raw?.5:1);S.hp=Math.min(S.hpMax,S.hp+Math.round((t.hp||0)*zb));S.mz=Math.min(100,S.mz+(t.mz||0));
 const dh=Math.round(S.hp-h0),dm=Math.round(S.mz-m0);
 if(dh>0)FX.push({k:'num',x:P.x-(dm>0?8:0),y:P.y-30,t:1,v:'おなか+'+dh,good:1});if(dh>0&&zb>1&&!raw){const ex=Math.round((t.hp||0)*zb)-(t.hp||0);if(ex>0)setTimeout(()=>monoNow(`ガラスの おさらで おいしい！（おさらの ぶん おなか+${ex}）`),0)}if(dm>0)FX.push({k:'num',x:P.x+10,y:P.y-22,t:1,v:'のど+'+dm,good:2});
 const eff=[dh>0?`おなかが ${dh}`:'',dm>0?`のどが ${dm}`:''].filter(Boolean).join('、');
 if(!S.eaten[id]){S.eaten[id]=1;S.hpMax+=2;if(!S.seen[id]){S.seen[id]=1;zkNew('f',id)}setTimeout(()=>toast(`はじめて 食べた！ おなかの さいだいが 2 ふえた`),1200)}
 if(raw&&Math.random()<.5){S.sick=T0()+150;S.mz=Math.max(0,S.mz-8);sfx('ouch');FX.push({k:'num',x:P.x,y:P.y-44,t:1.4,v:'おなかを こわした…'});setTimeout(()=>monoNow('うう……おなかが いたい……。しばらく 早く 歩けないや。'),300)}else
 monoNow(`${nm(id)}、${raw?'つめたいけど なんとか 食べられた。':'おいしい！'}${eff?' '+eff+' もどった':' もう いっぱいだ'}`);
 if(Math.random()<.06+(t.hp||0)*.002){S.hpMax+=1;setTimeout(()=>{sfx('quest');toast('体力が ついた！ おなかの さいだい ＋1')},700)}sfx('eat');checkQuest();save()}
function drinkOke(){if(S.tank<=0)return;S.tank--;const m0=S.mz;S.mz=Math.min(100,S.mz+45);const dm=Math.round(S.mz-m0);sfx('water');if(dm>0)FX.push({k:'num',x:P.x,y:P.y-26,t:1,v:'のど+'+dm,good:2});monoNow(S.tank>0?`ごくごく！ のどが ${dm} もどった（タンクの 水 のこり ${S.tank}）`:`ごくごく！ のどが ${dm} もどった。……タンクの 水が なくなった！ ポンプで くもう。`);save()}
function quickUse(){
 if(mode!=='play'||!S||talking()||busy())return;
 const q=$('qbar');if(q.classList.contains('on')&&!qRefresh.m){q.classList.remove('on');return}
 const foods=Object.keys(S.inv).filter(k=>cnt(k)>0&&IT[k]&&IT[k][2]==='f'&&!RAW.includes(k)).sort((a,b)=>(IT[b][3].hp||0)-(IT[a][3].hp||0));
 let h='';if(S.tank>0)h+=`<button data-q="tank">${icon('tank',S.tank)}<small>水を のむ</small></button>`;
 h+=foods.map(id=>`<button data-q="${id}">${icon(id,cnt(id))}<small>${nm(id)}</small></button>`).join('')+(CUR==='ie'?Object.keys(FUR).filter(k=>cnt(k)>0).map(id=>`<button data-q="P${id}">${icon(id,cnt(id))}<small>${nm(id)}</small><small class="ef">おく</small></button>`).join(''):'');
 if(!h){toast(CUR==='ie'?'食べ物も 家具も ない':'すぐに 食べられる 物が ない（れいとうの 物は キッチンで あたためよう）');return}
 qRefresh.m=null;q.classList.add('on');qRefresh.p=0;qRefresh();eqbRefresh();sfx('tap');
}
function qUse(id){if(id==='tank'){if(S.tank<=0||S.mz>=99.5){monoNow(S.tank<=0?'タンクの 水が もう ない…':'もう のどは かわいてないや');return false}drinkOke()}else{if(!cnt(id))return false;if(IT[id][3]&&IT[id][3].cure){eatItem(id);return true}if(isFull(id)){monoNow('もう おなか いっぱい！');return false}if(RAW.includes(id)){eatItem(id);return false}eatItem(id)}updHUD();return true}
function qRefresh(){const q=$('qbar');if(!q.classList.contains('on'))return;if(qRefresh.m){eqRender();return}const foods=Object.keys(S.inv).filter(k=>cnt(k)>0&&IT[k]&&IT[k][2]==='f'&&!RAW.includes(k)).sort((a,b)=>(IT[b][3].hp||0)-(IT[a][3].hp||0));
 let h='';if(S.tank>0)h+=`\u0001<button data-q="tank">${icon('tank',S.tank)}<small>水を のむ</small></button>`;const fz=CUR==='ie'?Object.keys(FUR).filter(k=>cnt(k)>0):[];if(!fz.length)qRefresh.t='f';const qt=qRefresh.t||'f';if(qt==='h')h='';if(fz.length)h=`\u0002<span class="qt"><button data-qt="f" class="${qt==='f'?'on':''}">食べ物</button><button data-qt="h" class="${qt==='h'?'on':''}">家具</button></span>`+h;if(qt==='f')h+=foods.map(id=>`\u0001<button data-q="${id}">${icon(id,cnt(id))}<small>${nm(id)}</small><small class="ef">${[IT[id][3].hp?'おなか+'+foodHp(id):'',IT[id][3].mz?'のど+'+IT[id][3].mz:''].filter(Boolean).join(' ')}</small></button>`).join('');if(qt==='h')h+=fz.map(id=>`\u0001<button data-q="P${id}">${icon(id,cnt(id))}<small>${nm(id)}</small><small class="ef">おく</small></button>`).join('');
 if(!h){q.classList.remove('on');return}
 const tb=h.startsWith('\u0002')?h.slice(1,h.indexOf('\u0001')>0?h.indexOf('\u0001'):h.length):'';if(tb)h=h.slice(1+tb.length);if(!h&&!tb){q.classList.remove('on');return}
 const cells=h.split('\u0001').filter(Boolean),PER=15,pg=Math.max(1,Math.ceil(cells.length/PER));qRefresh.p=Math.min(qRefresh.p||0,pg-1);const nav=pg>1?`<span class="qn"><button data-qp="-1" ${qRefresh.p?'':'disabled'}>＜</button><b>${qRefresh.p+1} / ${pg}</b><button data-qp="1" ${qRefresh.p<pg-1?'':'disabled'}>＞</button></span>`:'';
 q.innerHTML=`<p>おなか ${Math.ceil(S.hp)}/${S.hpMax}　のど ${Math.ceil(S.mz)}/100</p>${tb}${nav}<div>${cells.slice(qRefresh.p*PER,qRefresh.p*PER+PER).join('')}</div>`}
{let hold=null;const stop=()=>{if(hold){clearInterval(hold.iv);clearTimeout(hold.tm);hold=null}};
 $('qbar').addEventListener('pointerdown',e=>{e.stopPropagation();const qtb=e.target.closest('[data-qt]');if(qtb){qRefresh.t=qtb.dataset.qt;qRefresh.p=0;sfx('tap');qRefresh();return}const np=e.target.closest('[data-qp]');if(np){if(!np.disabled){qRefresh.p=(qRefresh.p||0)+(+np.dataset.qp);sfx('tap');qRefresh()}return}const eb=e.target.closest('[data-e]');if(eb&&qRefresh.m){eqUse(qRefresh.m,eb.dataset.e);return}const b=e.target.closest('[data-q]');if(!b)return;const id=b.dataset.q;stop();if(id[0]==='P'){$('qbar').classList.remove('on');startPlace(id.slice(1));return}if(!qUse(id)){return}qRefresh()});
 for(const ev of['pointerup','pointercancel','pointerleave'])$('qbar').addEventListener(ev,stop);}

// ぼうけんの はじまり
function advScene(cb0){let fired=0;const cb=()=>{if(fired)return;fired=1;URA.skip=null;cb0&&cb0()};URA.skip=()=>{const o=$('adv');o.onpointerdown=null;o.classList.remove('on','isl','ti','tp');$('game').classList.remove('busy');save();cb()};const o=$('adv');o.innerHTML='<div class="sun"></div><div class="ad1"></div><div class="ad2">ぼうけんの はじまり！</div><div class="ad3">タップで つづける</div>';o.classList.add('on');$('game').classList.add('busy');
 const L=['100年 ねむって いた ぼく。','目を さますと、町は まっくら だった。','でも、7つの コアを とりもどせば……','町は もう一度、かがやける はずだ！'];let i=0;const t1=o.querySelector('.ad1');
 const step=()=>{if(fired)return;if(i<L.length){t1.innerHTML+=`<p>${L[i++]}</p>`;sfx('tap');setTimeout(step,1500)}else{o.classList.add('ti');sfx('adv');P.dir='d';P.poseEnd=performance.now()+1600;setTimeout(()=>{o.classList.add('tp');o.onpointerdown=()=>{o.onpointerdown=null;o.classList.remove('ti','tp');islandMap(()=>{o.classList.remove('on','isl');$('game').classList.remove('busy');save();cb()})}},1500)}};
 setTimeout(step,700)}

// 島の 地図（行った ところ だけ 名前が 出る）
function islandMap(cb){const o=$('adv');o.classList.add('isl');o.innerHTML='<div class="it">この 世界の 地図</div><canvas id="islc" width="200" height="260"></canvas><div class="ad3">タップで ぼうけんへ！</div>';
 const c=$('islc'),g=c.getContext('2d');g.imageSmoothingEnabled=false;
 const seen=id=>S.m&&S.m[id]&&S.m[id].seen;
 const R=[['machi',100,130,44,26,'#e8a040'],['dump',36,130,28,24,'#6a4a88'],['metro',100,188,46,20,'#5c6272'],['dome',36,66,34,26,'#2a8a4a'],['minato',164,150,28,30,'#3a88b0'],['reitou',166,86,24,24,'#8cc8e8'],['odori',100,74,34,22,'#7a7288'],['tower',104,34,28,16,'#c84a6a']];
 let k=0;const draw=()=>{g.fillStyle='#1a3a5a';g.fillRect(0,0,200,260);for(let i=0;i<120;i++){g.fillStyle='#2a5a80';g.fillRect((i*37)%200,(i*53+Math.floor(k*6))%260,6,1)}
  g.fillStyle='#4a5068';g.fillRect(8,10,184,206);g.fillStyle='#6a7288';g.fillRect(11,13,178,200);g.fillStyle='#5a6278';for(let i=0;i<9;i++){g.fillRect(11,20+i*23,178,2);g.fillRect(20+i*21,13,2,200)}for(let i=0;i<46;i++){const x=14+(i*47)%168,y=16+(i*61)%186,w=6+(i*7)%9;g.fillStyle=['#3a4058','#4a4260','#3a5058'][i%3];g.fillRect(x,y,w,w);g.fillStyle=(i+Math.floor(k*2))%9?'#8a92a8':'#ffd86a';g.fillRect(x+2,y+2,2,2)}
  g.font='13px sans-serif';g.textAlign='center';g.textBaseline='middle';
  for(const[id,x,y,rx,ry,col]of R){const sn=seen(id);g.fillStyle=sn?col:'#3a4a3a';g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();
   const nm2=sn?(MAPS[id]?MAPS[id].n:''):'？？？';g.fillStyle='#000a';g.fillText(nm2,x+1,y+1);g.fillStyle=sn?'#fff':'#ffe35a';g.fillText(nm2,x,y);
   if(!sn&&Math.floor(k*3)%2){g.fillStyle='#ffe35a';g.fillRect(x+rx-8,y-ry+2,3,3)}}
  const[px,py]=[100,130];g.fillStyle='#e83a2a';g.fillRect(px-3,py+12+Math.round(Math.sin(k*6)*2),6,6)};
 const loop=()=>{if(!o.classList.contains('isl'))return;k+=.03;draw();requestAnimationFrame(loop)};loop();sfx('piro');
 setTimeout(()=>{o.classList.add('tp');o.onpointerdown=()=>{o.onpointerdown=null;o.classList.remove('tp');cb()}},1500)}

// はじめての 作業台：つかいかた レクチャー
function tutorial(steps,cb){let o=$('tut');if(!o){o=document.createElement('div');o.id='tut';o.innerHTML='<div class="hl"></div><div class="fg"><i></i></div><div class="tb"><div class="tt"></div><small>タップで つぎへ</small></div>';$('game').appendChild(o)}
 let i=-1;const hl=o.querySelector('.hl'),tb=o.querySelector('.tb'),gr=$('game').getBoundingClientRect();
 const show=()=>{i++;if(i>=steps.length){o.classList.remove('on');o.onpointerdown=null;cb&&cb();return}const st=steps[i],el=st.el&&st.el();if(st.need&&!el){show();return}
  o.querySelector('.tt').innerHTML=st.t;o.querySelector('.tb small').textContent=st.must?'ひかっている ところを タップ':'タップで つぎへ';sfx('tap');{const fg=o.querySelector('.fg');if(fg){fg.className='fg '+(st.fx||'');let fp=st.fx&&st.fpos?st.fpos():null;if(fp&&(fp[0]<gr.left+10||fp[0]>gr.right-10||fp[1]<gr.top+10||fp[1]>gr.bottom-10))fp=null;if(st.fx&&st.fpos&&!fp)fg.className='fg';if(fp){fg.style.left=(fp[0]-gr.left)+'px';fg.style.top=(fp[1]-gr.top)+'px'}else{fg.style.left='50%';fg.style.top='72%'}}}
  if(el){const r=el.getBoundingClientRect();hl.style.display='block';hl.style.left=(r.left-gr.left-6)+'px';hl.style.top=(r.top-gr.top-6)+'px';hl.style.width=(r.width+12)+'px';hl.style.height=(r.height+12)+'px';
   const below=r.top-gr.top<gr.height*.5;tb.style.top=below?(r.bottom-gr.top+18)+'px':'auto';tb.style.bottom=below?'auto':(gr.bottom-r.top+18)+'px'}
  else{hl.style.display='none';tb.style.top='50%';tb.style.bottom='auto'}
  tb.classList.toggle('mid',!el);if(st.fx&&!el){const fg=o.querySelector('.fg'),fy=(parseFloat(fg.style.top)/100&&fg.style.top.endsWith('%'))?parseFloat(fg.style.top)/100:(parseFloat(fg.style.top)||0)/gr.height;tb.classList.remove('mid');if(fy<.55){tb.style.top=(gr.height*Math.max(fy+.12,.6))+'px'}else{tb.style.top=(gr.height*.14)+'px'}}tb.style.animation='none';void tb.offsetWidth;tb.style.animation=''};
 o.classList.add('on');o.t0=performance.now();o.onpointerdown=e=>{e.stopPropagation();e.preventDefault();if(performance.now()-o.t0<500)return;const st=steps[i];if(st&&st.must){const el=st.el&&st.el();if(el){const r=el.getBoundingClientRect(),m=12;if(e.clientX<r.left-m||e.clientX>r.right+m||e.clientY<r.top-m||e.clientY>r.bottom+m)return}}o.t0=performance.now();if(st&&st.act)st.act();show()};show()}
const ctrOf=e=>{if(!e)return null;const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
function benchTut(){if(!$('pan').classList.contains('on')||S.flags.benchTut)return;const q=s=>document.querySelector('#pbody '+s);if(!q('.rcd'))return;S.flags.benchTut=1;const ok1=()=>[...document.querySelectorAll('#pbody .rcg>*')].find(e=>/作れる/.test(e.textContent));
 tutorial([
  {t:'ここが 工作台！<br>部品を あわせて、どうぐや ぶきを 作れるよ。'},
  {need:1,el:()=>q('.rcd'),t:'これは「作り方の 本」。<br>下の 中から、作りたい 物を タップしてね。'},
  {need:1,el:ok1,fx:'tap',fpos:()=>ctrOf(ok1()),t:'「作れる」の しるしが ついた 物は、いま 作れるよ！<br>タップすると、いる ざいりょうが 見られる。'},
  {need:1,el:()=>{const a=[...document.querySelectorAll('#pbody .rcg>*')];return a.find(e=>/？？？/.test(e.textContent))},t:'「？？？」は、まだ 知らない 作り方。<br>ざいりょうを 手に 入れたり、クエストを すすめると わかるよ。'},
  {need:1,el:()=>q('.bhd'),t:'作れば 作るほど「器用さ ランク」が 上がるよ。<br>ランクが 上がると、むずかしい 物も 作れる！'},
  {need:1,el:()=>q('.pnav')||q('.bhd'),t:'ページは 下の ＜ ＞ で きりかえ。<br>さあ、作ってみよう！'}
 ])}

// 時間で もとに もどる（ねなくても OK）：木 12時間・岩 12時間・しげみ 8時間・落ちている物 5時間ごと
function regen(){const now=T0();let ch=0;
 for(const id in S.m){const st=S.m[id];
  for(const k in st.chop){const v=st.chop[k]-1e6;if(v<0)continue;const[a,b]=k.split(',').map(Number),ct=treeCut(id,a,b);if(ct==='once')continue;if(now-v>=(ct==='magic'?240:720)){delete st.chop[k];ch=1}}
  if(st.rk&&rockRegen(id))for(const k in st.rk){const v=st.rk[k]-1e6;if(v>=0&&now-v>=720){delete st.rk[k];ch=1}}}
 if(ch){applyRk();mmCache[CUR]=null;buildMM();unstick(P)}
 const st=mapState(CUR);if(!st.dropT||now<st.dropT)st.dropT=st.dropQ=now;const ok=st.seen||CUR==='machi';if(now-st.dropT>=600){st.dropT=st.dropQ=now;if(ok)spawnDropsFor(CUR,1)}else if(now-(st.dropQ||0)>=150){st.dropQ=now;if(ok)spawnDropsFor(CUR,2)}}

// 右上の 時計（太陽・月が 空を 動く）
function updClock(){const c=$('clkc');if(!c)return;const g=c.getContext('2d'),h=S.time/60,cave=MAPS[CUR]&&MAPS[CUR].cave;
 const lbl=h>=4.5&&h<9?'朝':h<15?'昼':h<18?'夕方':'夜';const t=$('clkt');if(t.textContent!==lbl)t.textContent=lbl;
 const key=Math.floor(S.time/10);if(updClock.k===key)return;updClock.k=key;g.clearRect(0,0,20,12);
 const day=h>=5&&h<18;g.fillStyle=day?(h>=15?'#f08a40':'#7ec8f0'):'#1a2050';g.fillRect(0,0,20,12);g.fillStyle=day?'#4a9a3a':'#24402a';g.fillRect(0,10,20,2);
 const k=day?(h-5)/13:((h>=18?h-18:h+6)/11),x=Math.round(1+k*16),y=Math.round(9-Math.sin(k*Math.PI)*7);
 if(day){g.fillStyle='#ffe35a';g.fillRect(x,y-1,3,3);g.fillStyle='#fff6b0';g.fillRect(x+1,y,1,1)}else{g.fillStyle='#f4f0d0';g.fillRect(x,y-1,3,3);g.fillStyle='#1a2050';g.fillRect(x+2,y-1,1,2);g.fillStyle='#fff';g.fillRect(3,2,1,1);g.fillRect(13,3,1,1);g.fillRect(8,1,1,1)}}

/* ===== 家具 ===== */
const FUR={f_robo:{w:1,h:1,up:8},f_plant:{w:1,h:1,up:12},f_poster:{w:1,h:1,up:12},f_bed:{w:1,h:2,up:4},f_tsukue:{w:2,h:1,up:6},f_isu:{w:1,h:1,up:8},f_tana:{w:2,h:1,up:16},f_carpet:{w:2,h:2,walk:1},f_glass:{w:1,h:1,up:8},f_kazari:{w:1,h:1,up:8},f_lamp:{w:1,h:1,up:10},f_tv:{w:1,h:1,up:12},f_mushi:{w:1,h:1,up:8},f_window:{w:1,h:1,up:8},f_blind:{w:1,h:1,up:12},f_heart:{w:1,h:1,up:10},f_hikari:{w:1,h:1,up:10},f_fridge:{w:1,h:1,up:10},f_stove:{w:2,h:1,up:14}};
function furAt(tx,ty,solid){for(const f of S&&S.fur||[]){const d=FUR[f.id];if(solid&&d.walk)continue;if(tx>=f.x&&tx<f.x+d.w&&ty>=f.y&&ty<f.y+d.h)return f}return null}
let PLACE=null;
function placeSpot(at){const d=FUR[PLACE.id],v={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]}[P.dir]||[0,1];let tx=Math.floor(P.x/TS)+v[0],ty=Math.floor((P.y-4)/TS)+v[1];if(v[0]<0)tx-=d.w-1;if(v[1]<0)ty-=d.h-1;if(at){tx=at[0]-Math.floor((d.w-1)/2);ty=at[1]-(d.h-1)}
 let ok=true;const ptx=Math.floor(P.x/TS),pty=Math.floor((P.y-4)/TS);
 for(let y=ty;y<ty+d.h;y++)for(let x=tx;x<tx+d.w;x++){if(!IEM.M[y]||IEM.M[y][x]!=='j'||y>=IEM.H-2&&x>=IEM.W/2-2&&x<=IEM.W/2+1)ok=false;const o=furAt(x,y);if(o&&o!==PLACE.from&&(!!FUR[o.id].walk===!!d.walk))ok=false;if(!d.walk&&x===ptx&&y===pty)ok=false}
 return{tx,ty,ok}}
function startPlace(id,from){PLACE={id,from};$('plb').classList.add('on');sfx('tap');if(!S.flags.plTut){S.flags.plTut=1;joy=null;setTimeout(()=>tutorial([{t:'家具を もったよ！ もったまま 歩いて はこべるよ。',fx:'tap'},{fx:'tap',t:'おきたい 場所まで はこんだら、画面の どこかを タップ！<br>たくみの 前に おけるよ。<br>（赤い 時は おけない 場所）'},{el:()=>$('plb').querySelector('[data-a=no]'),t:'やっぱり やめる ときは「やめる」だよ。'}]),0)}else toast('おきたい 場所まで はこんで タップしてね')}
function endPlace(){PLACE=null;$('plb').classList.remove('on')}
function doPlace(at){if(!PLACE)return;const sp=placeSpot(at);if(!sp.ok){sfx('ng');toast('そこには おけない');return}
 const id=PLACE.id;if(PLACE.from){PLACE.from.x=sp.tx;PLACE.from.y=sp.ty}else{take(id,1);S.fur=S.fur||[];S.fur.push({id,x:sp.tx,y:sp.ty})}
 sfx('craft');FX.push({k:'dust',x:sp.tx*TS+8,y:sp.ty*TS+8,t:.4});endPlace();unstick(P);
 if(!S.flags.furQ){S.flags.furQ=1;setTimeout(()=>{sfx('qclear');P.poseEnd=performance.now()+1600;questBanner('clear','たのまれごと クリア！','家具を おこう')},300)}
 save();updHUD()}
function furTap(f){if(PLACE)return;const d=FUR[f.id],bed=f.id==='f_bed',night=isNight()||S.time>=15*60;
 panel(nm(f.id),`<div style="text-align:center;margin:8px 0"><img src="${iconURL(f.id)}" alt="" style="width:64px;height:64px;image-rendering:pixelated"></div>${bed?(true?'<button class="big b" data-a="z">ねる（朝に なる）</button>':'<p class="pp" style="text-align:center">まだ 明るいから ねむくない……<br>むりして ねると、おきた時に おなかと のどが へっているよ。</p><button class="big" data-a="Z">むりして ねる</button>'):''}<button class="big" data-a="m" style="margin-top:10px">うごかす</button><button class="big" data-a="s" style="margin-top:10px">しまう（もちものへ）</button>`,a=>{
  closePanel();if(a==='z')sleep(true);if(a==='Z')sleep(true,1);if(a==='m')startPlace(f.id,f);if(a==='s'){const c0=cnt(f.id);give(f.id,1,1);if(cnt(f.id)<=c0)return;S.fur.splice(S.fur.indexOf(f),1);sfx('pick');save()}})}
function ieFix(){if(!S.built.ie)return;const K=ieKit(),kt=(x,y)=>y===K.k.y&&(x===K.k.x||x===K.b.x||x===K.b.x+1);
 const hits=f=>{const d=FUR[f.id];for(let y=f.y;y<f.y+d.h;y++)for(let x=f.x;x<f.x+d.w;x++)if(kt(x,y))return true;return false};
 for(const f of S.fur||[]){if(!FUR[f.id]||!hits(f))continue;const d=FUR[f.id];let ok=0;
  for(let y=3;y<IEM.H-2&&!ok;y++)for(let x=1;x+d.w<IEM.W&&!ok;x++){let fr=1;for(let yy=y;yy<y+d.h&&fr;yy++)for(let xx=x;xx<x+d.w;xx++){const o=furAt(xx,yy);if(kt(xx,yy)||IEM.M[yy][xx]!=='j'||(o&&o!==f)){fr=0;break}}if(fr){f.x=x;f.y=y;ok=1}}}}
function ieEnter(){S.fur=S.fur||[];ieFix();if(!S.flags.ieBed){S.flags.ieBed=1;if(!S.fur.some(f=>f.id==='f_bed'))S.fur.push({id:'f_bed',x:1,y:2})}if(S.flags.ieIn)return;S.flags.ieIn=1;setTimeout(()=>say([['たくみ','キッチンも ついた！ 工作台も、カプセルの へやから はこんで きたぞ。'],['@pico','ひろくて いいですね。すきな 家具も おけそう です！']],()=>{checkQuest()}),700)}

const rodOk=()=>cnt('magnet');

const kills=k=>(S.kill||{})[k]||0;const zv=n=>!!(S.flags.zv&&S.flags.zv[n]);const meals=()=>HEATF.reduce((a,k)=>a+(IT[k]?cntA(k):0),0);

/* ===== 操作の 説明（すこしずつ、時間を あけて 出す） ===== */
// 1と 同じ あそび方の 説明は 出さない（2で はじめての ことだけ）
const TIPS={gun:[{t:'ガンは、ちかくの 相手を 自動で うつよ。<br>うごきながらでも うてる！ 止まらずに うごこう。'}],reload:[{t:'たまが なくなると「リロード」。<br>足もとの ゲージが もどるまで、にげながら まとう。'}],dodge:[{t:'てきも たまを うってくる！<br>よく 見て、横に うごくと よけられるよ。'}],burst:[{t:'ピンクの ゲージが いっぱい！<br>画面を タップすると「バースト」。少しの 間、うち ほうだいに なるよ！'}],gattai:[{t:'ロボと いっしょの 時に バーストすると「合体」！<br>うける ダメージが 半分に なって、ふむだけで こうげき できるよ。'}],boss:0,map:0,move:0,look:0,water:0,item:0,quest:0,sub:0,zukan:0,food:0,mob:0,clock:0,gauge:0,fur:0,
 fish:[{t:'じしゃく キャッチャーを 作った！<br>ドローンの かげが うつる 所が「キャッチ場」。'},{t:'「キャッチ場」の 前で、水の 方を むいて タップすると、空の 荷物を キャッチできるよ。'}]};
const TIPQ=[];let tipLast=-99;
const TIPNOW={gun:1,reload:1,dodge:1,burst:1,gattai:1,move:1,look:1,mob:1,water:1,fish:1,boss:1,zukan:1,item:1,map:1,sub:1};
const TIPWHEN={boss:()=>MOBS.some(m=>MDEF[m.k]&&MDEF[m.k].boss&&!m.sl&&Math.hypot(m.x-P.x,m.y-P.y)<170),look:()=>!!nearBush(),mob:()=>MOBS.some(m=>!(MDEF[m.k]&&MDEF[m.k].boss)&&Math.hypot(m.x-P.x,m.y-P.y)<110)};
function tip(id){if(id==='zukan'&&S&&!S.flags.tip_item)return;if(id==='quest')return;if(!S||!TIPS[id]||S.flags['tip_'+id]||TIPQ.some(q=>q.id===id))return;if(TIPWHEN[id]&&!TIPWHEN[id]())return;TIPQ.push({id,t:T});setTimeout(tipRun,40)}
// 説明は その場で すぐ 出す：動きも ひとりごとも 止めて、おわるまで うごけない
function tipRun(){if(mode!=='play'||!S)return;if(MINI.on){clearTimeout(tipRun.w);tipRun.w=setTimeout(tipRun,300);return}if(!TIPQ.length){if(tipRun.after&&!ON('tut')){const f=tipRun.after;tipRun.after=null;tipRun.ok=0;f()}else tipRun.ok=0;return}const tut=$('tut');if(tut&&tut.classList.contains('on'))return;if(TIPQ[0]&&TIPQ[0].id==='boss'&&!MOBS.some(m=>MDEF[m.k]&&MDEF[m.k].boss&&!m.sl&&m.hp>0)){TIPQ.shift();return tipRun()}
 if(talking()||VIS||ON('qb')||!(tipRun.ok&&tipRun.after)&&TIPQ[0].id!=='map'&&(checkQuest.busy||S.qShown!==S.q||QUESTS[S.q]&&!QUESTS[S.q].noTipWait&&QUESTS[S.q].chk())||['chz','adv','intro'].some(k=>$(k)&&$(k).classList.contains('on'))){clearTimeout(tipRun.w);tipRun.w=setTimeout(tipRun,200);return}
 // ほかの おしらせとは かさねない：ずかんの おしらせは いったん しまって、説明の あとに 出しなおす
 {const z=$('zkpop');if(z.classList.contains('on')&&zkPop.cur){const c=zkPop.cur;z.classList.remove('on','big');zkPop.q.unshift([c.cat,c.id])}$('qb').classList.remove('on')}
 const it=TIPQ.shift();if(S.flags['tip_'+it.id]){tipRun();return}S.flags['tip_'+it.id]=1;if(it.id==='item'){S.flags.tip_zukan=1;S.flags.tip_quest=1}
 tipLast=T;monoHide();if(mono.q)mono.q.length=0;clearTimeout(mono.tm);joy=null;P.ax=null;P.mv=0;if(P.kb)P.kb=null;
 document.body.classList.add('tuton');tutorial(TIPS[it.id],()=>{document.body.classList.remove('tuton');tipLast=T;setTimeout(()=>{tipRun();if(!TIPQ.length&&!ON('tut')&&tipRun.after){const f=tipRun.after;tipRun.after=null;tipRun.ok=0;f()}if(!$('tut').classList.contains('on')&&zkPop.q.length&&!$('zkpop').classList.contains('on'))zkPop()},60)})}
function nearBush(){if(CUR!=='machi'||!S)return null;const M=MAPS.machi.M,px=P.x/TS,py=(P.y-4)/TS;let b=null,bd=9;for(let y=Math.floor(py-9);y<=py+9;y++)for(let x=Math.floor(px-9);x<=px+9;x++){if(!M[y]||M[y][x]!=='B'||S.bpick&&S.bpick[x+','+y])continue;const d=Math.hypot(x+.5-px,y+.5-py);if(d<bd){bd=d;b={x:x*TS+8,y:y*TS+8}}}return b}
function tipTick(){tipRun()}
// きっかけを 毎フレーム 見て、その 瞬間に 説明を 出す
function tipCheck(){if(!S||mode!=='play')return;if(TIPQ.length&&!talking())tipRun();if(zkPop.q.length&&!ON('zkpop')&&!scrOn('zkpop')&&!(tipCheck.zt>T))(tipCheck.zt=T+.5,zkPop());const F=S.flags;
 if(!F.tip_move&&S.qShown===0&&S.q===0&&!talking())tip('move');
 if(F.tip_move&&!F.tip_look&&nearBush())tip('look');
 if(!F.tip_gauge&&CUR==='odori'&&0)tip('gauge');
if(!F.tip_boss&&MOBS.some(m=>MDEF[m.k]&&MDEF[m.k].boss&&!m.sl&&Math.hypot(m.x-P.x,m.y-P.y)<150))tip('boss');
if(!F.tip_mob&&S.w&&MOBS.some(m=>!(MDEF[m.k]&&MDEF[m.k].boss)&&Math.hypot(m.x-P.x,m.y-P.y)<90))tip('mob')}

// 海の 魚の ずかんあつめ
const SEAF=['fonigiri','fcurry','fcake'];const seaGot=()=>SEAF.filter(k=>S.seen[k]).length;
const seaTxt=()=>'　空の 荷物 '+SEAF.map(k=>S.seen[k]?nm(k):'？').join('・');
function seaFishNew(id){if(!SEAF.includes(id))return;const n=seaGot();setTimeout(()=>{if(n>=3&&!S.flags.seaAll){S.flags.seaAll=1;sfx('quest');give('coin',3,1);toast('空の 荷物を ぜんぶ キャッチした！ ごほうびに コイン 3こ')}else if(n<3)toast(`あたらしい 荷物！ 空の 荷物 ${n} / 3`)},1500)}

/* ===== クエストの 順番を まもる（ボスの 場所・つぎの マップ） ===== */
const XLOCK={dump:'まもる ための ぶき',metro:'くらやみの かいだん',dome:'西か 東か',minato:'西か 東か',reitou:'ぽかぽか スーツ',odori:'北の 門の むこう',tower:'川の むこう'};
const notYet=()=>'まだ 行っちゃ だめだ……。まずは「'+(QUESTS[S.q]?QUESTS[S.q].t:'')+'」を しよう。';
function zoneLocked(n){return BZONE[CUR]===n&&!S.boss[CUR]&&!BOSSQ[CUR]()}
function zoneGuard(){if(!S||MAPS[CUR].inside)return;const z=curZone();
 if(z&&zoneLocked(z.n)){if(P.gx!=null){P.x=P.gx;P.y=P.gy}else{P.y+=6}P.ax=null;if(!talking()&&T-(zoneGuard.t||-9)>2.5){zoneGuard.t=T;sfx('ng');say([['たくみ',CUR==='dome'?'おくから すごい 気配が する……。さきに ドームの 人に 話を 聞こう。':CUR==='minato'?'大きな クレーンが うごいている……。さきに 港の 人に 話を 聞こう。':notYet()]])}return}
 P.gx=P.x;P.gy=P.y}
// ドームの ボスは、池の 広場に 入るまで うごかない（かべごしに 戦わない）
const bossOut=m=>m.k==='gabu'&&CUR==='dome'&&(P.x<12*TS||P.x>22.9*TS||P.y<11.5*TS||P.y>23*TS);
const bossLocked=m=>bossOut(m)||!!BOSSQ[CUR]&&!S.boss[CUR]&&!BOSSQ[CUR]();

// うごくと おなかが へる
function tire(n){if(!S)return;S.hp=Math.max(1,S.hp-n);tire.t=performance.now();tire.n=(T-(tire.lt||-9)<1.5?(tire.n||0):0)+n;tire.lt=T;const g=$('gbox');g.classList.remove('shk');void g.offsetWidth;g.classList.add('shk');if(tire.n>=1){FX.push({k:'num',x:P.x-10,y:P.y-34,t:.8,v:'おなか-'+Math.round(tire.n)});tire.n=0}}
// ゲージ：いつも 出す（せっていで 切りかえ）

/* ===== そうびの マス（下の 帯）・えらぶ まど・そうびの 説明 ===== */
const SLN={w:'ぶき',a:'ふく',x:'かざり',k:'くつ'},SLK={w:'w',a:'arm',x:'acc',k:'ft'};
const VB={w:['もつ','もった','もっている','もとう'],a:['きる','きた','きている','きよう'],x:['つける','つけた','つけている','つけよう'],k:['はく','はいた','はいている','はこう']};
const SPW=['ふつう','少し はやい','はやい','とても はやい'];
const spdWord=v=>v<1.05?SPW[0]:v<1.25?SPW[1]:v<1.4?SPW[2]:SPW[3];
const eqCur=t=>S[SLK[t]]||null;
const nmB=id=>nm(id).replace(/([皮貝]の)(?=[^ ])/,'$1<wbr>'); // マスの 中で 言葉の とちゅうで 切れないように
const gearOf=t=>Object.keys(IT).filter(k=>IT[k][2]===t&&cnt(k)>0).sort((a,b)=>zNo(a)-zNo(b));
const eqOffTxt=t=>({w:'ぶきを しまった（すで）',a:'ふくを ぬいだ',x:'かざりを はずした',k:'くつを ぬいだ'})[t];
const qUnseen=()=>!!(S&&QUESTS[S.q]&&S.qShown===S.q&&S.qSeen!==S.q&&!checkQuest.busy);
function eqVal(t,id){const e=id&&IT[id]?IT[id][3]||{}:{};return t==='w'?watk(id):t==='a'?adef(id):t==='x'?(e.def||0):(e.spd||1)}
function eqDiff(t,id){const d=eqVal(t,id)-eqVal(t,eqCur(t));if(Math.abs(d)<1e-6)return'';const up=d>0;return`<em class="${up?'up':'dn'}">${up?'▲':'▼'}${t==='k'?'':Math.abs(Math.round(d))}</em>`}
function eqTag(id){if(!id||!IT[id])return'';const e=IT[id][3]||{},r=[];if(e.thr)r.push('うつ');if(WARM.includes(id))r.push('さむさ○');if(id==='spike')r.push('オイル○');if(id==='heatboots')r.push('あつさ○');if(id==='pendant')r.push('おなか○');if(e.hpmax)r.push('おなか+'+e.hpmax);if(IT[id][2]==='x'&&e.spd)r.push('はやさ○');return r.join(' ')}
function eqStats(G){const ex=id=>id&&IT[id]?IT[id][3]||{}:{};const sp=[G.a&&WARM.includes(G.a)?'さむさ○':'',G.k==='heatboots'?'あつさ○':'',G.k==='spike'?'オイル○':'',G.w&&ex(G.w).thr?'うつ':'',G.x==='pendant'?'おなか○':'',ex(G.x).hpmax?'おなか+'+ex(G.x).hpmax:''].filter(Boolean).join(' ');
 return{atk:watk(G.w),def:adef(G.a)+(ex(G.x).def||0),spd:(ex(G.k).spd||1)*(ex(G.x).spd||1),sp}}
function eqSet(t,v){if(v&&!cnt(v))return false;S[SLK[t]]=v;if(v&&S.gnew)delete S.gnew[v];accHp();heroURL.k=null;updHUD();return true}
// 下の 帯の 4つの マス
function eqbRefresh(){const b=$('eqb');if(!b||!S)return;const cold=CUR==='reitou'&&!WARM.includes(S.arm)&&WARM.some(k=>cnt(k)>0),hot=CUR==='tower'&&S.ft!=='heatboots'&&cnt('heatboots')>0;
 const nw=t=>Object.keys(S.gnew||{}).some(id=>S.gnew[id]&&IT[id]&&IT[id][2]===t&&cnt(id)>0);
 const op=$('qbar').classList.contains('on')?qRefresh.m:null;
 const key=['w','a','x','k'].map(t=>[t,eqCur(t),nw(t)?1:0,(t==='a'&&cold||t==='k'&&hot)?1:0,op===t?1:0].join(':')).join('|');if(b.dataset.k===key)return;b.dataset.k=key;
 b.innerHTML=['w','a','x','k'].map(t=>{const id=eqCur(t);return`<button data-s="${t}" class="${id?'':'emp'} ${(t==='a'&&cold||t==='k'&&hot)?'glow':''} ${op===t?'op':''}">${id?`<img src="${iconURL(id)}" alt="">`:`<span class="em">${t==='w'?px('fist'):'－'}</span>`}<span class="lb">${SLN[t]}</span>${nw(t)?'<b class="nw">NEW</b>':''}</button>`}).join('')}
// マスを タップ → えらぶ まど（どうぐの まどと 同じ 場所。時間は 止まる）
function eqPick(t,force){if(mode!=='play'||!S)return;if(!force&&(talking()||busy()||ON('tut')||sceneStop()||PLACE))return;
 const q=$('qbar');if(!force&&q.classList.contains('on')&&qRefresh.m===t){q.classList.remove('on');sfx('tap');eqbRefresh();return}
 qRefresh.m=t;qRefresh.p=Math.floor((gearOf(t).indexOf(eqCur(t))+1)/EQPER);qRefresh.nw={};for(const id of gearOf(t))if(S.gnew&&S.gnew[id]){qRefresh.nw[id]=1;delete S.gnew[id]}
 q.classList.add('on');sfx('tap');monoHide();eqRender();eqbRefresh()}
const EQPER=16;
function eqRender(){const q=$('qbar'),t=qRefresh.m,cur=eqCur(t),ids=gearOf(t);
 const cells=[`<button data-e="-" class="${cur?'':'cur'}">${t==='w'?px('fist','fist'):'<span class="ic em">－</span>'}<small>${t==='w'?'すで':'はずす'}</small>${cur?`<small class="ef">${eqDiff(t,null)}</small>`:'<b class="now">いま</b>'}</button>`]
  .concat(ids.map(id=>`<button data-e="${id}" class="${cur===id?'cur':''}">${qRefresh.nw&&qRefresh.nw[id]?'<b class="nw">NEW</b>':''}${icon(id)}<small>${nmB(id)}</small>${cur===id?'<b class="now">いま</b>':`<small class="ef">${eqDiff(t,id)} ${eqTag(id)}</small>`}</button>`));
 const PER=EQPER,pg=Math.max(1,Math.ceil(cells.length/PER));qRefresh.p=Math.min(qRefresh.p||0,pg-1);const nav=pg>1?`<span class="qn"><button data-qp="-1" ${qRefresh.p?'':'disabled'}>＜</button><b>${qRefresh.p+1} / ${pg}</b><button data-qp="1" ${qRefresh.p<pg-1?'':'disabled'}>＞</button></span>`:'';
 const sv=t==='w'?'こうげき '+watk(cur):t==='k'?'はやさ '+spdWord(eqVal('k',cur)):t==='x'&&cur?eqEff(cur,1):'まもり '+eqVal(t,cur);
 q.innerHTML=`<p class="eqh"><b>${SLN[t]}を えらぶ</b>　いま：${cur?nm(cur):(t==='w'?'すで':'なし')}（${sv}）${ids.length?'':`<br><small>まだ ${SLN[t]}を もっていない。工作台で 作ろう</small>`}</p>${nav}<div class="eqp ${cells.length>8?'dn':''}">${cells.slice(qRefresh.p*PER,qRefresh.p*PER+PER).join('')}</div>`}
function eqUse(t,id){const v=id==='-'?null:id;if(v&&!cnt(v))return;const was=eqCur(t);$('qbar').classList.remove('on');
 if(was===v){sfx('tap');eqbRefresh();return}
 eqSet(t,v);sfx('craft');if(v)P.glowT=T+1.2;monoNow(v?`${nm(v)}を ${VB[t][1]}！ ${eqEff(v)}`:eqOffTxt(t));eqbRefresh();checkQuest();save()}
// メニューの そうび画面の たくみ（いまの そうびで）
function heroURL(){const key=[S.w,S.arm,S.acc,S.ft].join('|');if(heroURL.k===key&&heroURL.u)return heroURL.u;const s=tkFor(S.arm,S.ft).d[0],c=document.createElement('canvas');c.width=24;c.height=24;const g=c.getContext('2d');g.imageSmoothingEnabled=false;const x=14,y=22;
 g.drawImage(s,x-8,y-s.height);const top=y-s.height;
 if(S.acc&&ACCC[S.acc]){g.fillStyle='#140c18';g.fillRect(x-2,top+9,4,3);g.fillStyle=ACCC[S.acc];g.fillRect(x-1,top+9,2,2)}
 if(S.w&&ICS[S.w]){g.save();g.translate(x-6,y-7);g.rotate(Math.PI*3/4);g.drawImage(ICS[S.w],-6,-6);g.restore()}
 heroURL.k=key;heroURL.u=c.toDataURL();return heroURL.u}
// そうびを 手に入れた（自動で そうびは しない）
function gearGot(id){if(!S||!IT[id])return;const t=IT[id][2];S.gnew=S.gnew||{};S.gnew[id]=1;S.flags.gtut=S.flags.gtut||{};S.flags.eqx=S.flags.eqx||{};
 const first=!S.flags.gtut[t]&&!Object.keys(IT).some(k=>k!==id&&IT[k][2]===t&&cnt(k)>0);
 if(first){S.flags.gtut[t]=1;S.flags.eqx[id]=1;S.flags.gtp=id;gearTut.pend=id;whenFree(()=>gearTut(id));return}
 if(S.flags.eqx[id])return;S.flags.eqx[id]=1;
 whenFree(()=>{if(eqCur(t)===id||!cnt(id))return;say([['たくみ',`${nm(id)}だ！ ${eqEff(id)}。`],['たくみ',`下の「${SLN[t]}」の マスで ${VB[t][3]}！`]])})}
// はじめての しゅるいの そうび：マスを さして → まどの 中の 新しい そうびを さす
function gearTut(id){gearTut.pend=null;const t=IT[id][2];if(!cnt(id)||eqCur(t)===id){delete S.flags.gtp;return}
 const slot=()=>document.querySelector('#eqb [data-s="'+t+'"]'),cell=()=>document.querySelector('#qbar [data-e="'+id+'"]');
 say([['たくみ',`${nm(id)}だ！ ${eqEff(id)}。`]],()=>{monoHide();joy=null;P.ax=null;P.mv=0;document.body.classList.add('tuton');
  tutorial([
   {el:slot,fx:'tap',fpos:()=>ctrOf(slot()),must:1,act:()=>eqPick(t,1),t:`${t==='w'?'ぶき':SLN[t]}は、下の「${SLN[t]}」の マスで そうび するよ。<br>マスを タップしてみよう！`},
   {el:cell,fx:'tap',fpos:()=>ctrOf(cell()),must:1,act:()=>eqUse(t,id),t:`NEW の「${nm(id)}」を タップすると ${VB[t][0]}よ！<br>▲は いまより 強く なる しるし。`},
   {el:slot,t:`${nm(id)}を ${VB[t][1]}！<br>マスには いまの そうびが 出るよ。メニューの「そうび」でも かえられる。`}
  ],()=>{document.body.classList.remove('tuton');delete S.flags.gtp;if(eqCur(t)!==id&&cnt(id))eqSet(t,id);$('qbar').classList.remove('on');eqbRefresh();setTimeout(()=>{checkQuest();save()},60)})})}
// 作業台の タブ：作る ／ パワーアップ
let wbt='make';
const upAff=()=>UPG.some(id=>{const t=toolT(id);return t>=0&&t<3&&cntA(upM(t))>=2});
function wbTabs(){return`<div class="tabs wbt"><button data-a="Wt_make" class="${wbt==='make'?'on':''}">作る</button><button data-a="Wt_up" class="${wbt==='up'?'on':''} ${wbt!=='up'&&upAff()?'dot':''}">パワーアップ</button>${coreN()>=1&&Object.keys(GDEF).some(k=>cnt(k))?`<button data-a="Wt_gun" class="${wbt==='gun'?'on':''} ${wbt!=='gun'&&gmAff()?'dot':''}">ガン</button>`:''}${roCan()?`<button data-a="Wt_robo" class="${wbt==='robo'?'on':''} ${wbt!=='robo'&&roAff()?'dot':''}">ロボ</button>`:''}</div>`}
const upEff=(a,b)=>{const x=a.split(' '),y=b.split(' ');if(b.startsWith(a)&&b!==a)return `${a}<br><em>＋ ${b.slice(a.length).replace(/[（）]/g,'')}</em>`;let i=0;while(i<x.length&&i<y.length&&x[i]===y[i])i++;const m=y[i]&&y[i].match(/^(\d+回ぶん|\d+回で)$/),z=y.slice(i).join(' ').match(/（.*）/);return m?`${a} → <em>${m[1].replace('で','')}${z?`<br>${z[0]}`:''}</em>`:`${a} → <em>${b}</em>`};
function renderUp(){const nmT=k=>`<b class="tier" style="background:${TIERS[k][1]}">${TIERS[k][0]}</b>`;
 const rows=UPG.map(id=>{const t=toolT(id);if(t<0)return`<div class="upr no"><img class="sil" src="${iconURL(id)}" alt=""><div class="ui"><b>？？？</b><small>まだ もっていない どうぐ</small></div></div>`;
  if(t>=3)return`<div class="upr max"><img src="${iconURL(id)}" alt=""><div class="ui"><b>${nm(id).replace('ドカン ','')} ${nmT(t)}</b><small>${toolEff(id)}</small><small class="ok">いちばん 強い！</small></div></div>`;
  const m=upM(t),hv=cntA(m),e0=toolEff(id);S.tools[id]=t+1;const e1=toolEff(id);S.tools[id]=t;const ok=hv>=2;
  return`<div class="upr"><img src="${iconURL(id)}" alt=""><div class="ui"><b>${nm(id).replace('ドカン ','')} ${nmT(t)}<i>→</i>${nmT(t+1)}</b><small>${upEff(e0,e1)}</small><small class="${ok?'':'miss'}"><img src="${iconURL(m)}" alt="">${nm(m)} ${hv} / 2</small></div><button data-a="Wup_${id}" class="${ok?'':'off'}">${ok?'強く<br>する':'あと<br>'+(2-hv)+'こ'}</button></div>`}).join('');
 const h=`<div class="mbody">${wbTabs()}<p class="pp sm">マップで つかう どうぐを 強く しよう</p><div class="upl">${rows}</div>${renderBench.msg?`<p class="qok upm">${renderBench.msg}</p>`:''}</div><button class="big w quit" data-a="close">とじる</button>`;
 panel('工作台',h,a=>{
  if(a==='close'){sfx('tap');closePanel();return}
  if(a.startsWith('Wt_')){wbt=a.slice(3);rsel=null;mpg=0;renderBench.msg='';sfx('tap');renderBench();return}
  if(a.startsWith('Wup_')){const id=a.slice(4),t=toolT(id),m=upM(t);if(t<0||t>=3||!m)return;if(cntA(m)<2){sfx('ng');renderBench.msg=nm(m)+'が あと '+(2-cntA(m))+'こ いるよ。ウルルの お店で 買えるかも'+(t===1?'（中央タワーの ねつ鉄でも いいよ）':'');renderUp();return}
   takeA(m,2);S.tools[id]=t+1;sfx('craft');setTimeout(()=>sfx('quest'),300);renderBench.msg=`トンカン！ ${nm(id)}が「${TIERS[t+1][0]}」に なった！<br>${toolEff(id)}`;S.flags.upTut=1;renderUp();save();return}
 });$('pan').classList.add('menu')}
function upTut(){if(!$('pan').classList.contains('on')||S.flags.upTut||!upAff())return;const tab=()=>document.querySelector('#pbody .wbt button[data-a="Wt_up"]');if(!tab())return;S.flags.upTut=1;
 const btn=()=>[...document.querySelectorAll('#pbody .upr button')].find(b=>!b.classList.contains('off'));
 tutorial([{el:tab,fx:'tap',fpos:()=>ctrOf(tab()),must:1,act:()=>{wbt='up';renderBench.msg='';renderBench()},t:'「パワーアップ」で、マップで つかう どうぐを 強く できるよ！<br>タップしてみよう。'},
  {need:1,el:btn,t:'ざいりょうが 2こ そろうと「強く する」が おせるよ。<br>強く すると、柱や がれきを 少ない 回数で こわせる！'}])}
// はじめて 黒曜石が 2こ そろった しゅんかん
function obsCheck(){if(!S||S.flags.obsTip||obsCheck.on)return;if(cntA('dou')<2||!UPG.some(id=>toolT(id)===0))return;obsCheck.on=1;
 whenFree(()=>{obsCheck.on=0;if(S.flags.obsTip)return;S.flags.obsTip=1;say([['たくみ','どうが 2こ そろった！'],['たくみ','工作台の「パワーアップ」で、どうぐを 強く できるぞ。']],()=>save())})}
