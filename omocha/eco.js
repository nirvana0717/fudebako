// お金・ガチャ・レベルと きろく。node でも 動く
'use strict';
if(typeof module!=='undefined'&&typeof TOYS==='undefined')Object.assign(globalThis,require('./data.js'));
const eco=(()=>{
  let rand=Math.random;const PULL=100,TEN=900,PITY=60;
  const fresh=()=>({v:1,coin:0,neji:0,toys:{tsumiki:{lv:1,star:0},ahiru:{lv:1,star:0}},party:['tsumiki','ahiru'],st:{},pity:0,pulls:0,ticket:0,seen:{},kills:0,flag:{},mute:0});
  const byR=[0,1,2,3].map(r=>TOYS.filter(t=>t.r===r&&!t.sp));
  const roll=(s,min=0)=>{s.pity++;let r;if(s.pity>=PITY)r=3;else{let x=rand()*100;r=x<2?3:x<12?2:x<40?1:0}if(r<min)r=min;if(r===3)s.pity=0;return r};
  // おもちゃを 1つ もらう。かぶったら ★、★が いっぱいなら ネジ
  const give=(s,k)=>{const t=s.toys[k],r=TOY[k].r;if(!t){s.toys[k]={lv:1,star:0};if(s.party.length<PARTY)s.party.push(k);return{k,r,isNew:true}}if(t.star<MAXSTAR){t.star++;return{k,r,star:t.star}}const n=[15,40,120,400][r];s.neji+=n;return{k,r,neji:n}};
  const pull=(s,n,first)=>{const out=[];for(let i=0;i<n;i++){s.pulls++;const lastOne=n>=10&&i===n-1;let r=roll(s,lastOne?(first?2:1):0);if(lastOne&&!first&&out.some(o=>o.r>=1)===false&&r<1)r=1;const L=byR[r];
      // はじめの 10回は 新しい おもちゃが 出やすい
      let k=L[rand()*L.length|0].k;if(first){const nw=L.filter(t=>!s.toys[t.k]);if(nw.length)k=nw[rand()*nw.length|0].k}out.push(give(s,k))}
    for(let i=out.length-1;i>0;i--){const j=rand()*(i+1)|0;[out[i],out[j]]=[out[j],out[i]]}return out};
  const canPull=(s,n)=>s.coin>=(n>=10?TEN:PULL);
  const buy=(s,n)=>{if(!canPull(s,n))return null;s.coin-=n>=10?TEN:PULL;return pull(s,n)};
  const ticket=s=>{if(!s.ticket)return null;s.ticket--;return pull(s,10,true)};
  // ステージの ごほうび
  const reward=(s,i,win,stars,got,prog)=>{const o=s.st[i]||0,first=win&&!o;let coin=got,neji=0;const parts=[];
    if(win){const b=50+i*5;coin+=b;neji+=14+i*4;if(first){coin+=110+i*8;neji+=20+i*3}const up=Math.max(0,stars-o);if(up){coin+=up*40}parts.push(first,up)}else{coin+=Math.round((20+i*4)*prog);neji+=Math.round((8+i*3)*prog)}
    coin=Math.round(coin);if(win)s.st[i]=Math.max(o,stars);s.coin+=coin;s.neji+=neji;let tk=0;if(first&&i===0){s.ticket++;tk=1}return{coin,neji,first,up:parts[1]||0,ticket:tk}};
  // おわらない 夜：なみの 数だけ コイン
  const endReward=(s,wave,got)=>{const coin=Math.round(got+wave*14+Math.max(0,wave-10)*8),neji=Math.round(wave*7);s.coin+=coin;s.neji+=neji;const rec=wave>(s.end||0);if(rec)s.end=wave;return{coin,neji,rec}};
  const lvUp=(s,k)=>{const t=s.toys[k];if(!t||t.lv>=MAXLV)return false;const c=lvCost(t.lv);if(s.neji<c)return false;s.neji-=c;t.lv++;return true};
  // 自動テスト用：ガチャを 回して、つれていく 5体を きめて、レベルを 上げる。mode n=ノーマルだけ使う
  const team=(s,mode)=>s.party.map(k=>({k,lv:s.toys[k].lv,star:s.toys[k].star}));
  const auto=(s,mode)=>{while(s.ticket)ticket(s);while(canPull(s,10))buy(s,10);const ks=Object.keys(s.toys).filter(k=>mode==='n'?TOY[k].r===0:true).sort((a,b)=>TOY[b].r-TOY[a].r||s.toys[b].star-s.toys[a].star);
    let p=ks.slice(0,PARTY);if(!p.some(k=>TOY[k].cost<=75)){const c=ks.find(k=>TOY[k].cost<=75);p[PARTY-1]=c}s.party=p;for(;;){const k=p.slice().sort((a,b)=>s.toys[a].lv-s.toys[b].lv)[0];if(!lvUp(s,k))break}};
  return{fresh,pull,buy,ticket,canPull,reward,endReward,lvUp,team,auto,give,PULL,TEN,PITY,setRand:r=>rand=r}})();
if(typeof module!=='undefined')module.exports=eco;
