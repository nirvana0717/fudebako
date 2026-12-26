// お金・ガチャ・レベルと きろく。node でも 動く
'use strict';
if(typeof module!=='undefined'&&typeof TOYS==='undefined')Object.assign(globalThis,require('./data.js'));
// ガチャの 道具。neji レベルアップ、kake レア度アップ、c/e/g おやつ（なかよしど）
const ITEM={neji:{n:'ネジぶくろ',v:'neji',a:40,r:0,d:'レベルアップに 使う'},cookie:{n:'クッキー',v:'cookie',a:1,r:0,d:'おやつ。なかよしに なる'},neji2:{n:'大きな ネジぶくろ',v:'neji',a:130,r:1,d:'レベルアップに たっぷり 使える'},cake:{n:'いちごの ケーキ',v:'cake',a:1,r:1,d:'おやつ。ぐっと なかよしに なる'},kake:{n:'かがやきの かけら',v:'kake',a:2,r:1,d:'レア度を 上げる 道具'},kake2:{n:'大きな かけら',v:'kake',a:8,r:2,d:'レア度を 上げる 道具'},candy:{n:'星の キャンディ',v:'candy',a:1,r:2,d:'とくべつな おやつ'}};
const SNACK={cookie:15,cake:50,candy:200};
const eco=(()=>{
  let rand=Math.random;const PULL=100,TEN=900,PITY=60;
  const mkToy=(k,lv=1)=>({lv,rk:TOY[k].r,b:1,bp:0});
  const fresh=()=>({v:1,coin:0,neji:0,kake:0,cookie:0,cake:0,candy:0,toys:{tsumiki:mkToy('tsumiki')},party:['tsumiki'],fav:'tsumiki',st:{},pity:0,pulls:0,ticket:0,seen:{},read:{},kills:0,flag:{},mute:0});
  const byR=[0,1,2,3].map(r=>TOYS.filter(t=>t.r===r&&!t.main));
  // 出る わりあい（%）。上から じゅんに
  const TAB=[['r3',2],['r2',7],['r1',20],['kake2',2],['candy',1],['neji2',10],['cake',6],['kake',12],['neji',24],['cookie',16]];
  const roll=s=>{s.pity++;if(s.pity>=PITY){s.pity=0;return'r3'}let x=rand()*100;for(const[k,p]of TAB){if((x-=p)<0){if(k==='r3')s.pity=0;return k}}return'cookie'};
  const DUP=[0,2,6,25];
  const avg=s=>{const L=s.party.map(k=>s.toys[k].lv);return L.reduce((a,b)=>a+b,0)/L.length||1};
  const join=(s,k)=>{if(s.toys[k])return;s.toys[k]=mkToy(k,Math.max(1,Math.min(LVCAP[TOY[k].r],Math.round(avg(s))-1)));if(s.party.length<PARTY)s.party.push(k);else{const i=s.party.findIndex(q=>!TOY[q].main);if(i>=0&&k!=='hajime')s.party[i]=k}};
  const give=(s,k)=>{if(ITEM[k]){const I=ITEM[k];s[I.v]=(s[I.v]||0)+I.a;return{k,r:I.r,item:1,a:I.a}}const r=TOY[k].r;if(!s.toys[k]){s.toys[k]=mkToy(k);if(s.party.length<PARTY)s.party.push(k);return{k,r,isNew:true}}s.kake+=DUP[r];return{k,r,dup:DUP[r]}};
  const one=(s,c,first)=>{if(c[0]!=='r')return give(s,c);const L=byR[+c[1]];let k=L[rand()*L.length|0].k;if(first){const nw=L.filter(t=>!s.toys[t.k]);if(nw.length)k=nw[rand()*nw.length|0].k}return give(s,k)};
  const pull=(s,n,first)=>{let cs=[];if(first)cs=['r2','r1','r1','kake2','cake','neji2','neji','neji','cookie','cookie'],s.pulls+=10;else{for(let i=0;i<n;i++){s.pulls++;cs.push(roll(s))}if(n>=10&&!cs.some(c=>c==='r1'||c==='r2'||c==='r3'))cs[n-1]='r1'}
    const out=cs.map(c=>one(s,c,first));for(let i=out.length-1;i>0;i--){const j=rand()*(i+1)|0;[out[i],out[j]]=[out[j],out[i]]}return out};
  const canPull=(s,n)=>s.coin>=(n>=10?TEN:PULL);
  const buy=(s,n)=>{if(!canPull(s,n))return null;s.coin-=n>=10?TEN:PULL;return pull(s,n)};
  const ticket=s=>{if(!s.ticket)return null;s.ticket--;return pull(s,10,true)};
  // なかよしど。上がったら レベルを 返す
  const bond=(s,k,v)=>{const t=s.toys[k];if(!t||t.b>=MAXBOND)return 0;t.bp+=v;let up=0;while(t.b<MAXBOND&&t.bp>=BONDN[t.b]){t.bp-=BONDN[t.b];t.b++;up=t.b}if(t.b>=MAXBOND)t.bp=0;return up};
  const snack=(s,k,i)=>{const t=s.toys[k];if(!t||t.b>=MAXBOND||!(s[i]>0))return null;s[i]--;return{up:bond(s,k,SNACK[i])}};
  // ステージの ごほうび
  const reward=(s,i,win,stars,got,prog)=>{s.ls=win?null:{i,n:s.ls&&s.ls.i===i?s.ls.n+1:1};const o=s.st[i]||0,first=win&&!o;let coin=got,neji=0,up=0;
    if(win){const b=50+i*5;coin+=b;neji+=14+i*4;if(first){coin+=110+i*8;neji+=20+i*3}up=Math.max(0,stars-o);if(up)coin+=up*40}else{coin+=Math.round((20+i*4)*prog);neji+=Math.round((8+i*3)*prog)}
    coin=Math.round(coin);if(win)s.st[i]=Math.max(o,stars);s.coin+=coin;s.neji+=neji;let tk=0;if(first&&i===GACHA_AT){s.ticket++;tk=1}const bu=[];for(const k of s.party){const u=bond(s,k,(win?6:3)*(k===s.fav?2:1));if(u)bu.push([k,u])}let jn=null;if(first&&JOINS[i]){jn=JOINS[i];join(s,jn)}return{coin,neji,first,up,ticket:tk,join:jn,bond:bu}};
  // おわらない 夜：なみの 数だけ コイン
  const endReward=(s,wave,got)=>{const coin=Math.round(got+wave*14+Math.max(0,wave-10)*8),neji=Math.round(wave*7);s.coin+=coin;s.neji+=neji;const rec=wave>(s.end||0);if(rec)s.end=wave;const bu=[];for(const k of s.party){const u=bond(s,k,Math.round(wave*.6)*(k===s.fav?2:1));if(u)bu.push([k,u])}return{coin,neji,rec,bond:bu}};
  // みんなの おうえん：同じ ステージで 2回 負けたら、少しずつ 楽になる（勝つと 元に もどる）
  const aid=(s,i)=>s.ls&&s.ls.i===i?Math.min(8,Math.max(0,s.ls.n-1)):0;
  const stage=(s,i)=>{const n=aid(s,i),q=STAGES[i];return n?Object.assign({},q,{h:q.h*(1-.075*n),bat:(q.bat||140+i*6)+30*n,aid:n}):q};
  const cap=t=>LVCAP[t.rk];
  const lvUp=(s,k)=>{const t=s.toys[k];if(!t||t.lv>=cap(t))return false;const c=lvCost(t.lv);if(s.neji<c)return false;s.neji-=c;t.lv++;return true};
  const canRank=(s,k)=>{const t=s.toys[k];return!!t&&t.rk<3&&t.lv>=cap(t)&&s.kake>=RKC[t.rk]};
  const rankUp=(s,k)=>{if(!canRank(s,k))return false;const t=s.toys[k];s.kake-=RKC[t.rk];t.rk++;return true};
  const team=s=>s.party.map(k=>({k,lv:s.toys[k].lv,rk:s.toys[k].rk,b:s.toys[k].b,fav:k===s.fav}));
  // 自動テスト用：mode m=お話の なかまを ゆうせん、all=つよい順
  const auto=(s,mode)=>{while(s.ticket)ticket(s);if(s.st[GACHA_AT])while(canPull(s,10))buy(s,10);const val=k=>{const t=s.toys[k];return(mode==='m'&&TOY[k].main?100:0)+t.rk*10+t.lv*.1+(TOY[k].main?3:0)};const ks=Object.keys(s.toys).sort((a,b)=>val(b)-val(a));s.party=ks.slice(0,PARTY);if(!s.party.some(k=>TOY[k].cost<=90)){const c=ks.find(k=>TOY[k].cost<=90);if(c)s.party[PARTY-1]=c}
    for(;;){let a=0;for(const k of s.party)if(rankUp(s,k))a=1;const L=s.party.filter(k=>s.toys[k].lv<cap(s.toys[k])).sort((a,b)=>s.toys[a].lv-s.toys[b].lv);if(L.length&&lvUp(s,L[0]))a=1;if(!a)break}for(const i in SNACK)while(s[i]>0&&snack(s,s.fav,i));};
  return{aid,stage,fresh,mkToy,pull,buy,ticket,canPull,reward,endReward,lvUp,canRank,rankUp,cap,bond,snack,join,team,auto,give,PULL,TEN,PITY,TAB,setRand:r=>rand=r}})();
if(typeof module!=='undefined')module.exports=Object.assign(eco,{ITEM,SNACK});
