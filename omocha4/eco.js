// お金・ガチャ・レベルと きろく。node でも 動く
'use strict';
if(typeof module!=='undefined'&&typeof TOYS==='undefined')Object.assign(globalThis,require('./data.js'));
// ガチャの 道具。neji レベルアップ、kake レア度アップ、c/e/g おやつ（なかよしど）
const ITEM={neji:{n:'ネジぶくろ',v:'neji',a:40,r:0,d:'レベルアップに 使う'},cookie:{n:'クッキー',v:'cookie',a:1,r:0,d:'おやつ。なかよしに なる'},neji2:{n:'大きな ネジぶくろ',v:'neji',a:130,r:1,d:'レベルアップに たっぷり 使える'},cake:{n:'いちごの ケーキ',v:'cake',a:1,r:1,d:'おやつ。ぐっと なかよしに なる'},kake:{n:'かがやきの かけら',v:'kake',a:2,r:1,d:'レア度を 上げる 道具'},kake2:{n:'大きな かけら',v:'kake',a:8,r:2,d:'レア度を 上げる 道具'},candy:{n:'星の キャンディ',v:'candy',a:1,r:2,d:'とくべつな おやつ'}};
const SNACK={cookie:15,cake:50,candy:200};
const eco=(()=>{
  let rand=Math.random;const PULL=50,TEN=450;
  const mkToy=(k,lv=1)=>maxRk(k)>3?{lv,rk:TOY[k].r,b:1,bp:0,mr:4}:{lv,rk:TOY[k].r,b:1,bp:0,...(TOY[k].main?{}:{c:0})};
  const fresh=()=>({v:1,coin:0,neji:0,kake:0,cookie:0,cake:0,candy:0,toys:{tsumiki:mkToy('tsumiki'),taiko:mkToy('taiko'),ahiru:mkToy('ahiru')},party:['tsumiki','taiko','ahiru'],army:0,sel:0,nb:0,pick:'tsumiki',fav:'tsumiki',st:{},pity:0,pulls:0,ticket:0,seen:{},read:{},kills:0,flag:{},bell:{},got:{},mute:0});
  const byR=[0,1,2,3].map(r=>TOYS.filter(t=>t.r===r&&!t.main));
  // 出る わりあい（%）。上から じゅんに
  const TAB=[['r3',3],['r2',17],['r1',52],['candy',2],['neji2',14],['cake',12]];
  const roll=s=>{s.sel=(s.sel||0)+1;let x=rand()*100;for(const[k,p]of TAB)if((x-=p)<0)return k;return'cake'};
  const avg=s=>{const L=s.party.map(k=>s.toys[k].lv);return L.reduce((a,b)=>a+b,0)/L.length||1};
  const join=(s,k)=>{if(s.toys[k])return;s.toys[k]=mkToy(k,Math.max(1,Math.min(LVCAP[TOY[k].r],Math.round(avg(s))-1)));if(s.party.length<PARTY)s.party.push(k)};
  // 同じ 子が 出たら、その子の きょうかが 1つ 上がる。さい高まで いったら、兵隊が 強くなる
  const plus=(s,k)=>{const t=s.toys[k],r=TOY[k].r;if((t.c||0)<CMAX[r]){t.c=(t.c||0)+1;return{k,r,c:t.c,tec:t.c===CTEC[r],mx:t.c===CMAX[r]}}s.army=(s.army||0)+r;return{k,r,army:r}};
  const give=(s,k)=>{if(ITEM[k]){const I=ITEM[k];s[I.v]=(s[I.v]||0)+I.a;return{k,r:I.r,item:1,a:I.a}}const r=TOY[k].r;if(!s.toys[k]){s.toys[k]=mkToy(k);if(s.party.length<PARTY)s.party.push(k);return{k,r,isNew:true}}return plus(s,k)};
  // 40回 引くごとに、ほしい子を 1人 えらべる
  const canSel=s=>(s.sel||0)>=SELN,choose=(s,k)=>{if(!canSel(s)||!TOY[k]||TOY[k].main)return null;s.sel-=SELN;s.got[k]=1;return[give(s,k)]};
  const armyMul=s=>1+.13*Math.log2(1+(s.army||0)/5); // だんだん ゆるやかに
  // さいしょの チケット：特大・なおす・たての 子が かならず 1人ずつ
  const one=(s,c,first)=>{if(c[0]==='!'){if(!s.toys[c.slice(1)])return give(s,c.slice(1));c='r1'}if(c[0]!=='r')return give(s,c);const L=byR[+c[1]];let k=L[rand()*L.length|0].k;if(first){const nw=L.filter(t=>!s.toys[t.k]);if(nw.length)k=nw[rand()*nw.length|0].k}return give(s,k)};
  const pull=(s,n,first)=>{let cs=[];if(first)cs=['!roketto','!shabon','!bikkuri','r2','r1','r1','neji2','neji2','cake','cake'],s.sel=(s.sel||0)+10,s.pulls+=10;else{for(let i=0;i<n;i++){s.pulls++;cs.push(roll(s))}if(n>=10&&!cs.some(c=>c==='r1'||c==='r2'||c==='r3'))cs[n-1]='r1'}
    const out=cs.map(c=>one(s,c,first));for(let i=out.length-1;i>0;i--){const j=rand()*(i+1)|0;[out[i],out[j]]=[out[j],out[i]]}s.got=s.got||{};for(const o of out)s.got[o.k]=1;return out};
  // ガチャ ずかん：もう 出たか。1.6より 前に 出た 物は、持っている 子・さいしょの チケットの 中身・数から わかる 分だけ
  const drew=(s,k)=>!!(s.got&&s.got[k]||s.toys[k]||s.pulls>=10&&['neji2','cake'].includes(k)||k==='candy'&&s.candy>0);
  const rate=k=>ITEM[k]?TAB.find(([i])=>i===k)[1]:TAB.find(([i])=>i==='r'+TOY[k].r)[1]/byR[TOY[k].r].length;
  const POOL=[[3,byR[3].map(t=>t.k)],[2,byR[2].map(t=>t.k)],[1,byR[1].map(t=>t.k)],[0,['candy','neji2','cake']]];
  const canPull=(s,n)=>s.coin>=(n>=10?TEN:PULL);
  const buy=(s,n)=>{if(!canPull(s,n))return null;s.coin-=n>=10?TEN:PULL;return pull(s,n)};
  const ticket=s=>{if(!s.ticket)return null;s.ticket--;return pull(s,10,true)};
  // なかよしど。上がったら レベルを 返す
  const bond=(s,k,v)=>{const t=s.toys[k];if(!t||t.b>=MAXBOND)return 0;t.bp+=v;let up=0;while(t.b<MAXBOND&&t.bp>=BONDN[t.b]){t.bp-=BONDN[t.b];t.b++;up=t.b}if(t.b>=MAXBOND)t.bp=0;return up};
  const snack=(s,k,i)=>{const t=s.toys[k];if(!t||t.b>=MAXBOND||!(s[i]>0))return null;s[i]--;return{up:bond(s,k,SNACK[i])}};
  const lineup=()=>[];
  const fix=s=>{if(s.toys.tsumiki)s.toys.tsumiki.mr=4;s.party=s.party.filter(k=>TOY[k]&&s.toys[k]);if(!s.party.length)s.party=['tsumiki'];return s};
  // おすすめの 組：ステージの タイプと、うける・うつ・なおすの つりあいで えらぶ
  const val=(s,k)=>powOf(mem(s,k))*(TOY[k].main?1:[0,1.12,1.05,1.1][TOY[k].r]);
  // たて1・なおす1・遠く／特大・バランスの つりあい
  const best=s=>{const L=Object.keys(s.toys).sort((a,b)=>val(s,b)-val(s,a)),o=[];for(const r of['u','h','s','c','b'])if(o.length<PARTY){const k=L.find(k=>!o.includes(k)&&TOY[k].ro===r);if(k)o.push(k)}for(const k of L)if(o.length<PARTY&&!o.includes(k))o.push(k);return o};
  // ステージの ごほうび：負けても、進んだ 分だけ もらえる。さいしょの 戦いの あとに ガチャの チケット
  const PAY=i=>[[700,300,6],[800,560,8],[900,900,10],[1000,1350,12],[1100,2000,14]][i]||[1100,2000,14];
  const gopen=s=>!!(s.nb||s.ticket||s.pulls);
  const reward=(s,i,win,stars,got,prog)=>{const o=s.st[i]||0,first=win&&!o,[C,N,K]=PAY(i),q=win?1.1:.45+.55*prog;let coin=got+C*q,neji=N*q,kake=Math.round(K*q);if(first){coin+=C*.8;neji+=N*.8;kake+=10}
    s.bp=s.bp||{};s.tr=s.tr||{};const was=s.bp[i]||0,best=win?1:Math.max(was,prog);s.bp[i]=best;if(!o)s.tr[i]=(s.tr[i]||0)+1;s.nb=(s.nb||0)+1;
    coin=Math.round(coin);neji=Math.round(neji);if(win)s.st[i]=Math.max(o,stars);let tk=0;if(!s.pulls&&!s.ticket){s.ticket++;tk=1}s.coin+=coin;s.neji+=neji;s.kake+=kake;const bu=[];for(const k of s.party){const u=bond(s,k,(win?6:4)*(k===s.fav?2:1));if(u)bu.push([k,u])}let jn=null;if(JOINS[s.nb]&&!s.toys[JOINS[s.nb]]){jn=JOINS[s.nb];join(s,jn)}return{coin,neji,kake,first,ticket:tk,join:jn,bond:bu,was,prog:win?1:prog,try:s.tr[i]||0}};
  // おわらない 夜：なみの 数だけ コイン
  const endReward=(s,wave,got,i=9)=>{const coin=Math.round(got+wave*14+Math.max(0,wave-10)*8),neji=Math.round(wave*7);s.coin+=coin;s.neji+=neji;const rec=wave>(s.end||0);if(rec)s.end=wave;const bu=[];for(const k of s.party){const u=bond(s,k,Math.round(wave*.6)*(k===s.fav?2:1));if(u)bu.push([k,u])}return{coin,neji,rec,bond:bu}};
  // はじめての 挑戦は 強め。何回も 負けると、少しずつ 楽に なる（aid＝その 回数）。クリアした あとの くり返しは 少し 楽
  const AIDN=i=>8,FIRST=1.1,aid=(s,i)=>s.st[i]?0:Math.min(10,Math.max(0,((s.tr||{})[i]||0)-AIDN(i)));
  const stage=(s,i)=>{const q=STAGES[i],n=aid(s,i),m=i===0&&!s.nb?FIRST:Math.pow(.95,n);return Object.assign({},q,{h:q.h*m,a:q.a*m,aid:n})};
  const cap=t=>t.c!==undefined?CAPN:(t.mr?LVCAP4:LVCAP)[t.rk];
  const lvUp=(s,k)=>{const t=s.toys[k];if(!t||t.lv>=cap(t))return false;const c=lvCost(t.lv);if(s.neji<c)return false;s.neji-=c;t.lv++;return true};
  const canRank=(s,k)=>{const t=s.toys[k];return!!t&&TOY[k].main&&t.rk<(t.mr||3)&&t.lv>=cap(t)&&s.kake>=RKC[t.rk]};
  const rankUp=(s,k)=>{if(!canRank(s,k))return false;const t=s.toys[k];s.kake-=RKC[t.rk];t.rk++;return true};
  const mem=(s,k)=>({k,lv:s.toys[k].lv,rk:s.toys[k].rk,c:s.toys[k].c||0,b:s.toys[k].b,fav:k===s.fav});
  // ステータス画面の 数字。戦いが 始まった 時の 本当の 値（o で レベルや レア度を かえて くらべられる）
  const stats=(s,k,o)=>{const m=Object.assign(mem(s,k),o),d=formOf(k,m.rk);return{hp:hpOf(m),atk:d.dmg*powOf(m),df:dfOf(m),hl:hlOf(m),spd:1/d.cd,sup:d.sup,rg:d.rg,cap:d.main?(s.toys[k].mr?LVCAP4:LVCAP)[m.rk]:CAPN}};
  const team=s=>s.party.map(k=>mem(s,k));
  const mains=()=>[];
  // まとめて 育てる：K の 子を、レベルの ひくい 順に 上げられる だけ
  const growAll=(s,K)=>{let n=0;for(;;){const L=K.filter(k=>s.toys[k]&&s.toys[k].lv<cap(s.toys[k])).sort((a,b)=>s.toys[a].lv-s.toys[b].lv);if(!L.length||!lvUp(s,L[0]))return n;n++}};
  return{val,best,stats,lineup,fix,mains,gopen,PAY,aid,stage,fresh,mkToy,pull,buy,ticket,canPull,reward,endReward,lvUp,growAll,canRank,rankUp,cap,bond,snack,join,team,give,drew,rate,canSel,choose,armyMul,plus,POOL,PULL,TEN,TAB,setRand:r=>rand=r}})();
if(typeof module!=='undefined')module.exports=Object.assign(eco,{ITEM,SNACK});
