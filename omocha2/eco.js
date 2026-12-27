// お金・ガチャ・レベルと きろく。node でも 動く
'use strict';
if(typeof module!=='undefined'&&typeof TOYS==='undefined')Object.assign(globalThis,require('./data.js'));
// ガチャの 道具。neji レベルアップ、kake レア度アップ、c/e/g おやつ（なかよしど）
const ITEM={neji:{n:'ネジぶくろ',v:'neji',a:40,r:0,d:'レベルアップに 使う'},cookie:{n:'クッキー',v:'cookie',a:1,r:0,d:'おやつ。なかよしに なる'},neji2:{n:'大きな ネジぶくろ',v:'neji',a:130,r:1,d:'レベルアップに たっぷり 使える'},cake:{n:'いちごの ケーキ',v:'cake',a:1,r:1,d:'おやつ。ぐっと なかよしに なる'},kake:{n:'かがやきの かけら',v:'kake',a:2,r:1,d:'レア度を 上げる 道具'},kake2:{n:'大きな かけら',v:'kake',a:8,r:2,d:'レア度を 上げる 道具'},candy:{n:'星の キャンディ',v:'candy',a:1,r:2,d:'とくべつな おやつ'}};
const SNACK={cookie:15,cake:50,candy:200};
const eco=(()=>{
  let rand=Math.random;const PULL=100,TEN=900,PITY=60;
  const mkToy=(k,lv=1)=>maxRk(k)>3?{lv,rk:TOY[k].r,b:1,bp:0,mr:4}:{lv,rk:TOY[k].r,b:1,bp:0};
  const fresh=()=>({v:1,coin:0,neji:0,kake:0,cookie:0,cake:0,candy:0,toys:{tsumiki:mkToy('tsumiki')},party:[],pick:'tsumiki',fav:'tsumiki',st:{},pity:0,pulls:0,ticket:0,seen:{},read:{},kills:0,flag:{},bell:{},got:{},mute:0});
  const byR=[0,1,2,3].map(r=>TOYS.filter(t=>t.r===r&&!t.main));
  // 出る わりあい（%）。上から じゅんに
  const TAB=[['r3',2],['r2',7],['r1',20],['kake2',2],['candy',1],['neji2',10],['cake',6],['kake',12],['neji',24],['cookie',16]];
  const roll=s=>{s.pity++;if(s.pity>=PITY){s.pity=0;return'r3'}let x=rand()*100;for(const[k,p]of TAB){if((x-=p)<0){if(k==='r3')s.pity=0;return k}}return'cookie'};
  const DUP=[0,2,6,25];
  const avg=s=>{const L=[s.pick,...s.party].map(k=>s.toys[k].lv);return L.reduce((a,b)=>a+b,0)/L.length||1};
  const join=(s,k)=>{if(s.toys[k])return;s.toys[k]=mkToy(k,Math.max(1,Math.min(LVCAP[TOY[k].r],Math.round(avg(s))-1)));};
  const give=(s,k)=>{if(ITEM[k]){const I=ITEM[k];s[I.v]=(s[I.v]||0)+I.a;return{k,r:I.r,item:1,a:I.a}}const r=TOY[k].r;if(!s.toys[k]){s.toys[k]=mkToy(k);if(s.party.length<PARTY)s.party.push(k);return{k,r,isNew:true}}s.kake+=DUP[r];return{k,r,dup:DUP[r]}};
  const one=(s,c,first)=>{if(c[0]!=='r')return give(s,c);const L=byR[+c[1]];let k=L[rand()*L.length|0].k;if(first){const nw=L.filter(t=>!s.toys[t.k]);if(nw.length)k=nw[rand()*nw.length|0].k}return give(s,k)};
  const pull=(s,n,first)=>{let cs=[];if(first)cs=['r2','r1','r1','kake2','cake','neji2','neji','neji','cookie','cookie'],s.pulls+=10;else{for(let i=0;i<n;i++){s.pulls++;cs.push(roll(s))}if(n>=10&&!cs.some(c=>c==='r1'||c==='r2'||c==='r3'))cs[n-1]='r1'}
    const out=cs.map(c=>one(s,c,first));for(let i=out.length-1;i>0;i--){const j=rand()*(i+1)|0;[out[i],out[j]]=[out[j],out[i]]}s.got=s.got||{};for(const o of out)s.got[o.k]=1;return out};
  // ガチャ ずかん：もう 出たか。1.6より 前に 出た 物は、持っている 子・さいしょの チケットの 中身・数から わかる 分だけ
  const drew=(s,k)=>!!(s.got&&s.got[k]||s.toys[k]||s.pulls>=10&&['neji','neji2','cookie','cake','kake2'].includes(k)||k==='candy'&&s.candy>0||k==='kake'&&s.pulls>=60);
  const rate=k=>ITEM[k]?TAB.find(([i])=>i===k)[1]:TAB.find(([i])=>i==='r'+TOY[k].r)[1]/byR[TOY[k].r].length;
  const POOL=[[3,byR[3].map(t=>t.k)],[2,byR[2].map(t=>t.k)],[1,byR[1].map(t=>t.k)],[0,['kake2','candy','neji2','cake','kake','neji','cookie']]];
  const canPull=(s,n)=>s.coin>=(n>=10?TEN:PULL);
  const buy=(s,n)=>{if(!canPull(s,n))return null;s.coin-=n>=10?TEN:PULL;return pull(s,n)};
  const ticket=s=>{if(!s.ticket)return null;s.ticket--;return pull(s,10,true)};
  // なかよしど。上がったら レベルを 返す
  const bond=(s,k,v)=>{const t=s.toys[k];if(!t||t.b>=MAXBOND)return 0;t.bp+=v;let up=0;while(t.b<MAXBOND&&t.bp>=BONDN[t.b]){t.bp-=BONDN[t.b];t.b++;up=t.b}if(t.b>=MAXBOND)t.bp=0;return up};
  const snack=(s,k,i)=>{const t=s.toys[k];if(!t||t.b>=MAXBOND||!(s[i]>0))return null;s[i]--;return{up:bond(s,k,SNACK[i])}};
  // さいしょから いる メイン：[お話の 主役, えらんだ 子]
  const lineup=(s,i,end)=>{if(i<2&&!end)return['tsumiki'];const own=k=>!!s.toys[k],L=LEAD[i].filter(own),ld=L[0]||'tsumiki',aw=s.st[i]||end?'':AWAY[i];const o=[ld],p=s.pick!==ld&&s.pick!==aw?s.pick:L.find(k=>k!==ld&&k!==aw)||TOYS.map(t=>t.k).find(k=>TOY[k].main&&k!==ld&&k!==aw&&own(k));if(p)o.push(p);return o};
  // 前の 版の きろくを 今の 形に
  const fix=s=>{if(!s.toys.tsumiki)s.toys.tsumiki=mkToy('tsumiki');s.toys.tsumiki.mr=4;if(!s.pick||!s.toys[s.pick]||!TOY[s.pick].main){const M=Object.keys(s.toys).filter(k=>TOY[k].main);s.pick=TOY[s.fav]&&TOY[s.fav].main&&s.toys[s.fav]?s.fav:M.sort((a,b)=>s.toys[b].lv-s.toys[a].lv)[0]||'tsumiki'}
    s.party=s.party.filter(k=>TOY[k]&&!TOY[k].main&&s.toys[k]);const R=Object.keys(s.toys).filter(k=>!TOY[k].main&&!s.party.includes(k)).sort((a,b)=>s.toys[b].rk*100+s.toys[b].lv-s.toys[a].rk*100-s.toys[a].lv);if(!s.party.length)s.party=R.slice(0,PARTY);return s}; // 人数を わざと へらした 組は、開き直しても そのまま
  // 1.0から 来た 人へ：メインも サブと いっしょに 戦えるように、レベルを そろえる
  const gift=s=>{const T=Object.values(s.toys).map(t=>t.lv).sort((a,b)=>b-a).slice(0,5),v=Math.round(T.reduce((a,b)=>a+b,0)/T.length*.85);let n=0;for(const k in s.toys){const t=s.toys[k],u=Math.min(cap(t),v);if(TOY[k].main&&t.lv<u){t.lv=u;n++}}const j=Math.round(12*Math.pow(1.16,Object.keys(s.st).length)/10)*10;s.neji+=Math.min(6000,j);return{n,neji:Math.min(6000,j)}};
  // ステージの ごほうび
  const reward=(s,i,win,stars,got,prog)=>{const LU=lineup(s,i);s.ls=win?null:{i,n:s.ls&&s.ls.i===i?s.ls.n+1:1};const o=s.st[i]||0,first=win&&!o;let coin=got,neji=0,up=0;
    if(win){const b=50+i*5;coin+=b;neji+=20+i*6;if(first){coin+=110+i*8;neji+=30+i*5}up=Math.max(0,stars-o);if(up)coin+=up*40}else{coin+=Math.round((20+i*4)*prog);neji+=Math.round((12+i*4.5)*prog)}
    coin=Math.round(coin);if(win)s.st[i]=Math.max(o,stars);s.coin+=coin;s.neji+=neji;let tk=0;if(first&&i===GACHA_AT){s.ticket++;tk=1}const bu=[];for(const k of[...LU,...s.party]){const u=bond(s,k,(win?6:3)*(k===s.fav?2:1));if(u)bu.push([k,u])}let jn=null;if(first&&JOINS[i]){jn=JOINS[i];join(s,jn)}return{coin,neji,first,up,ticket:tk,join:jn,bond:bu}};
  // おわらない 夜：なみの 数だけ コイン。from＝とばした なみの 数（その分の ほうびは なし）
  const endReward=(s,wave,got,i=9,from=0)=>{const w=wave-from,c=v=>v*14+Math.max(0,v-10)*8,coin=Math.round(got+c(wave)-c(from)),neji=Math.round(w*7);s.coin+=coin;s.neji+=neji;const rec=wave>(s.end||0);if(rec)s.end=wave;const bu=[];for(const k of[...lineup(s,i,1),...s.party]){const u=bond(s,k,Math.round(w*.6)*(k===s.fav?2:1));if(u)bu.push([k,u])}return{coin,neji,rec,bond:bu}};
  // みんなの おうえん：同じ ステージで 2回 負けたら、少しずつ 楽になる（勝つと 元に もどる）
  const aid=(s,i)=>s.ls&&s.ls.i===i?Math.min(9,Math.max(0,s.ls.n-1)):0;
  const stage=(s,i)=>{const n=aid(s,i),q=STAGES[i];return n?Object.assign({},q,{h:q.h*Math.pow(.86,n),bat:(q.bat||140+i*6)+30*n,aid:n}):q};
  const cap=t=>(t.mr?LVCAP4:LVCAP)[t.rk];
  // レベルを 1つ 上げる ねだん。to＝だれが いくつかの 表（なければ 今の レベル）
  const cost=(s,k,to)=>{const lv=to?to[k]:s.toys[k].lv,c=lvCost(lv);let n=0;if(to){for(const q in to)if(to[q]>lv)n++}else for(const q in s.toys)if(s.toys[q].lv>lv)n++;return n>=CATCHN?Math.ceil(c*CATCH):c};
  const lvUp=(s,k)=>{const t=s.toys[k];if(!t||t.lv>=cap(t))return false;const c=cost(s,k);if(s.neji<c)return false;s.neji-=c;t.lv++;return true};
  // まとめて 育てる：ひくい 子から じゅんに 1ずつ 上げる。half＝ネジを 半分 のこす。to＝だれが いくつに なるか（まだ 上げない）
  const growPlan=(s,ks,half)=>{const to={},L=ks.filter(k=>s.toys[k]);let left=half?Math.floor(s.neji/2):s.neji,use=0;for(const k in s.toys)to[k]=s.toys[k].lv;for(;;){let b=null;for(const k of L)if(to[k]<cap(s.toys[k])&&(b===null||to[k]<to[b]))b=k;if(b===null)break;const c=cost(s,b,to);if(c>left)break;left-=c;use+=c;to[b]++}return{to,use}};
  const grow=(s,ks,half)=>{const g=growPlan(s,ks,half);s.neji-=g.use;for(const k in g.to)s.toys[k].lv=g.to[k];return g};
  // おすすめの 組：今の 強さ × ステージに 向く 度合い（FIT）。ネジで すぐ 追いつける 子は 育てた 後の 強さで 見る。いちばんの なかよしは いつも 入れる
  const fitOf=(k,i)=>Math.pow(1.18,parseInt(FIT[k][i],36)-18);
  const best=(s,i,end)=>{const own=Object.keys(s.toys),sub=own.filter(k=>!TOY[k].main),av=(L=>L.reduce((a,b)=>a+b,0)/(L.length||1))(sub.map(k=>s.toys[k].lv).sort((a,b)=>b-a).slice(0,PARTY));
   const eff=k=>{const t=s.toys[k];let lv=t.lv,left=s.neji/2;const to={};for(const q in s.toys)to[q]=s.toys[q].lv;while(lv<Math.min(cap(t),Math.floor(av))){to[k]=lv;const c=cost(s,k,to);if(left<c)break;left-=c;lv++}return lv};
   const E={},pt=k=>{if(!E[k])E[k]={lv:eff(k)};const e=E[k];return e.v===undefined?(e.v=powOf(Object.assign(mem(s,k),{lv:e.lv}))*fitOf(k,i)):e.v};
   const R=sub.sort((a,b)=>pt(b)-pt(a)),party=R.slice(0,PARTY);const put=k=>{let j=party.length-1;if(party[j]===s.fav)j--;party[j]=k};
   if(party.length===PARTY){if(R.includes(s.fav)&&!party.includes(s.fav))put(s.fav);if(!party.some(k=>TOY[k].cost<=95)){const c=R.find(k=>TOY[k].cost<=95);if(c)put(c)}}
   const o=lineup(s,i,end),ld=o[0],aw=s.st[i]||end?'':AWAY[i],M=i<2&&!end?[]:own.filter(k=>TOY[k].main&&k!==ld&&k!==aw).sort((a,b)=>pt(b)*(b===s.fav?1.3:1)-pt(a)*(a===s.fav?1.3:1));
   return{party,pick:M[0]||s.pick,grow:[...party,...M.slice(0,1)].filter(k=>(pt(k),E[k].lv>s.toys[k].lv+2))}};
  const canRank=(s,k)=>{const t=s.toys[k];return!!t&&t.rk<(t.mr||3)&&t.lv>=cap(t)&&s.kake>=RKC[t.rk]};
  const rankUp=(s,k)=>{if(!canRank(s,k))return false;const t=s.toys[k];s.kake-=RKC[t.rk];t.rk++;return true};
  const mem=(s,k)=>({k,lv:s.toys[k].lv,rk:s.toys[k].rk,b:s.toys[k].b,fav:k===s.fav});
  // ステータス画面の 数字。戦いが 始まった 時の 本当の 値（o で レベルや レア度を かえて くらべられる）
  const stats=(s,k,o)=>{const m=Object.assign(mem(s,k),o),d=formOf(k,m.rk);return{atk:d.dmg*powOf(m),spd:1/d.cd,rg:d.rg+rgPlus(k,m.rk),sup:d.sup,bat:d.main?Math.round(d.cost*UPC[1]/5)*5:Math.round(d.cost*(m.fav?.8:1)/5)*5,cap:(s.toys[k].mr?LVCAP4:LVCAP)[m.rk]}};
  const team=s=>s.party.map(k=>mem(s,k));
  const mains=(s,i,end)=>lineup(s,i,end).map(k=>mem(s,k));
  // 自動テスト用：m=メインに かける、t=ツミキだけ、s=サブだけ、all=まんべんなく
  const auto=(s,mode)=>{while(s.ticket)ticket(s);if(s.st[GACHA_AT])while(canPull(s,10))buy(s,10);const K=Object.keys(s.toys),val=k=>s.toys[k].rk*10+s.toys[k].lv*.1;const sub=K.filter(k=>!TOY[k].main).sort((a,b)=>val(b)-val(a)),mn=K.filter(k=>TOY[k].main);s.party=sub.slice(0,PARTY);if(s.party.length===PARTY&&!s.party.some(k=>TOY[k].cost<=95)){const c=sub.find(k=>TOY[k].cost<=95);if(c)s.party[PARTY-1]=c}
    s.pick=mode==='t'?'tsumiki':mn.sort((a,b)=>val(b)-val(a))[0];const w=k=>{const m=TOY[k].main;return mode==='t'?k==='tsumiki'?1:.35:mode==='m'?m?1:.5:mode==='s'?m?.01:1:m?k===s.pick?1:.6:1};
    for(;;){let a=0;const T=[...new Set([...s.party,...mn])];for(const k of T)if(w(k)>.1&&rankUp(s,k))a=1;const L=T.filter(k=>s.toys[k].lv<cap(s.toys[k])).sort((a,b)=>s.toys[a].lv/w(a)-s.toys[b].lv/w(b));if(L.length&&lvUp(s,L[0]))a=1;if(!a)break}for(const i in SNACK)while(s[i]>0&&snack(s,s.fav,i));};
  return{cost,growPlan,grow,best,fitOf,stats,lineup,fix,gift,mains,aid,stage,fresh,mkToy,pull,buy,ticket,canPull,reward,endReward,lvUp,canRank,rankUp,cap,bond,snack,join,team,auto,give,drew,rate,POOL,PULL,TEN,PITY,TAB,setRand:r=>rand=r}})();
if(typeof module!=='undefined')module.exports=Object.assign(eco,{ITEM,SNACK});
