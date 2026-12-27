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
  // さいしょの チケット：「うける子」の ビックルが かならず 1人。もう いたら ほかの レア
  const one=(s,c,first)=>{if(c[0]==='!'){if(!s.toys[c.slice(1)])return give(s,c.slice(1));c='r1'}if(c[0]!=='r')return give(s,c);const L=byR[+c[1]];let k=L[rand()*L.length|0].k;if(first){const nw=L.filter(t=>!s.toys[t.k]);if(nw.length)k=nw[rand()*nw.length|0].k}return give(s,k)};
  const pull=(s,n,first)=>{let cs=[];if(first)cs=['r2','!bikkuri','r1','kake2','cake','neji2','neji','neji','cookie','cookie'],s.pulls+=10;else{for(let i=0;i<n;i++){s.pulls++;cs.push(roll(s))}if(n>=10&&!cs.some(c=>c==='r1'||c==='r2'||c==='r3'))cs[n-1]='r1'}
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
  const fix=s=>{if(s.toys.tsumiki)s.toys.tsumiki.mr=4;if(!s.pick||!s.toys[s.pick]||!TOY[s.pick].main){const M=Object.keys(s.toys).filter(k=>TOY[k].main);s.pick=TOY[s.fav]&&TOY[s.fav].main&&s.toys[s.fav]?s.fav:M.sort((a,b)=>s.toys[b].lv-s.toys[a].lv)[0]||'tsumiki'}
    s.party=s.party.filter(k=>TOY[k]&&!TOY[k].main&&s.toys[k]);const R=Object.keys(s.toys).filter(k=>!TOY[k].main&&!s.party.includes(k)).sort((a,b)=>s.toys[b].rk*100+s.toys[b].lv-s.toys[a].rk*100-s.toys[a].lv);while(s.party.length<PARTY&&R.length)s.party.push(R.shift());return s};
  // 前の 戦い方（1.x）から 来た 人へ：1.0の 人は メインの レベルも そろえる。「うける子」「なおす子」の サブが いなければ なかまに なる
  const gift=(s,old)=>{let n=0;const T=Object.values(s.toys).map(t=>t.lv).sort((a,b)=>b-a).slice(0,5),av=T.reduce((a,b)=>a+b,0)/T.length;if(old)for(const k in s.toys){const t=s.toys[k],u=Math.min(cap(t),Math.round(av*.85));if(TOY[k].main&&t.lv<u){t.lv=u;n++}}
    const add=[],lv=k=>Math.max(1,Math.min(LVCAP[TOY[k].r],Math.round(av)));if(s.st[2]!==undefined&&!s.ticket){const own=Object.keys(s.toys).filter(k=>!TOY[k].main);for(const[r,k]of[['u','bikkuri'],['h','shabon']])if(!own.some(q=>TOY[q].ro===r)){s.toys[k]=mkToy(k,lv(k));add.push(k)}}
    const j=Math.min(6000,Math.round(12*Math.pow(1.16,Object.keys(s.st).length)/10)*10);s.neji+=j;return{n,add,neji:j}};
  // おすすめの 組：ステージの タイプと、うける・うつ・なおすの つりあいで えらぶ
  const val=(s,k,i)=>{const t=s.toys[k],T=i===undefined||i<TY_AT?[]:STAGES[i].ty;return powOf(mem(s,k))*[0,1,1.25,1.6][TOY[k].r]*(T.some(q=>beats(TOY[k].ty,q))?1.3:1)*(T.some(q=>beats(q,TOY[k].ty))?.8:1)*(k===s.fav?1.1:1)};
  const best=(s,i,end)=>{const L=Object.keys(s.toys).filter(k=>!TOY[k].main).sort((a,b)=>val(s,b,i)-val(s,a,i)),o=[],M=lineup(s,i===undefined?44:i,end).map(k=>TOY[k].ro),want={u:M.includes('u')?1:2,s:2,h:1};for(const r of['u','h','s','u','s'])if(o.filter(k=>TOY[k].ro===r).length<want[r]){const k=L.find(k=>!o.includes(k)&&TOY[k].ro===r);if(k)o.push(k)}for(const k of L)if(o.length<PARTY&&!o.includes(k))o.push(k);if(o.length===PARTY&&!o.some(k=>TOY[k].cost<=95)){const c=L.find(k=>TOY[k].cost<=95);if(c){const z=o.map((k,j)=>[val(s,k,i),j]).filter(([,j])=>TOY[o[j]].ro===TOY[c].ro).sort((a,b)=>a[0]-b[0])[0];o[z?z[1]:PARTY-1]=c}}return o};
  // ステージの ごほうび：負けても、進んだ 分だけ もらえる。さいしょの 戦いの あとに ガチャの チケット
  const PAY=i=>i<5?[[240,130,0],[300,400,0],[350,850,5],[400,1400,8],[450,2100,12]][i]:[450+(i-4)*12,2000+(i-4)*150,6];
  const gopen=s=>!!(s.st[0]||s.ticket||s.pulls);
  const reward=(s,i,win,stars,got,prog)=>{const o=s.st[i]||0,first=win&&!o,[C,N,K]=PAY(i),q=win?1.15:.3+.7*prog;let coin=got+C*q,neji=N*q;let kake=Math.round(K*q);if(first){coin+=C*.8;neji+=N*.8;kake+=i===1?15:i>1?10:0}const up=win?Math.max(0,stars-o):0;coin+=up*30;
    s.bp=s.bp||{};s.tr=s.tr||{};const was=s.bp[i]||0,best=win?1:Math.max(was,prog);s.bp[i]=best;if(!o)s.tr[i]=(s.tr[i]||0)+1;
    coin=Math.round(coin);neji=Math.round(neji);if(win)s.st[i]=Math.max(o,stars);let tk=0;if(!s.pulls&&!s.ticket){s.ticket++;tk=1}s.coin+=coin;s.neji+=neji;s.kake+=kake;const bu=[];for(const k of[...lineup(s,i),...s.party]){const u=bond(s,k,(win?6:4)*(k===s.fav?2:1));if(u)bu.push([k,u])}let jn=null;if(first&&JOINS[i]){jn=JOINS[i];join(s,jn)}return{coin,neji,kake,first,up,ticket:tk,join:jn,bond:bu,was,prog:win?1:prog,try:s.tr[i]||0}};
  // おわらない 夜：なみの 数だけ コイン
  const endReward=(s,wave,got,i=9)=>{const coin=Math.round(got+wave*14+Math.max(0,wave-10)*8),neji=Math.round(wave*7);s.coin+=coin;s.neji+=neji;const rec=wave>(s.end||0);if(rec)s.end=wave;const bu=[];for(const k of[...lineup(s,i,1),...s.party]){const u=bond(s,k,Math.round(wave*.6)*(k===s.fav?2:1));if(u)bu.push([k,u])}return{coin,neji,rec,bond:bu}};
  // はじめての 挑戦は 強め。何回も 負けると、少しずつ 楽に なる（aid＝その 回数）。クリアした あとの くり返しは 少し 楽
  const AIDN=i=>Math.min(7,3+i),FIRST=1.35,aid=(s,i)=>s.st[i]?0:Math.min(10,Math.max(0,((s.tr||{})[i]||0)-AIDN(i)));
  const stage=(s,i)=>{const q=STAGES[i],n=aid(s,i),m=s.st[i]?.9:i&&!((s.tr||{})[i])?FIRST:Math.pow(.94,n);return Object.assign({},q,{h:q.h*m,a:q.a*m,aid:n})};
  const cap=t=>(t.mr?LVCAP4:LVCAP)[t.rk];
  const lvUp=(s,k)=>{const t=s.toys[k];if(!t||t.lv>=cap(t))return false;const c=lvCost(t.lv);if(s.neji<c)return false;s.neji-=c;t.lv++;return true};
  const canRank=(s,k)=>{const t=s.toys[k];return!!t&&t.rk<(t.mr||3)&&t.lv>=cap(t)&&s.kake>=RKC[t.rk]};
  const rankUp=(s,k)=>{if(!canRank(s,k))return false;const t=s.toys[k];s.kake-=RKC[t.rk];t.rk++;return true};
  const mem=(s,k)=>({k,lv:s.toys[k].lv,rk:s.toys[k].rk,b:s.toys[k].b,fav:k===s.fav});
  // ステータス画面の 数字。戦いが 始まった 時の 本当の 値（o で レベルや レア度を かえて くらべられる）
  const stats=(s,k,o)=>{const m=Object.assign(mem(s,k),o),d=formOf(k,m.rk);return{hp:hpOf(m),atk:d.dmg*powOf(m),df:dfOf(m),hl:hlOf(m),spd:1/d.cd,sup:d.sup,bat:d.main?Math.round(d.cost*UPC[1]/5)*5:Math.round(d.cost*(m.fav?.8:1)/5)*5,cap:(s.toys[k].mr?LVCAP4:LVCAP)[m.rk]}};
  const team=s=>s.party.map(k=>mem(s,k));
  const mains=(s,i,end)=>lineup(s,i,end).map(k=>mem(s,k));
  // まとめて 育てる：K の 子を、レベルの ひくい 順に 上げられる だけ
  const growAll=(s,K)=>{let n=0;for(;;){const L=K.filter(k=>s.toys[k]&&s.toys[k].lv<cap(s.toys[k])).sort((a,b)=>s.toys[a].lv-s.toys[b].lv);if(!L.length||!lvUp(s,L[0]))return n;n++}};
  // 自動テスト用：m=メインに かける、t=ツミキだけ、s=サブだけ、all=まんべんなく
  const auto=(s,mode,i)=>{while(s.ticket)ticket(s);if(gopen(s)){while(canPull(s,10))buy(s,10);if(mode==='x')while(canPull(s,1))buy(s,1)}const K=Object.keys(s.toys),mn=K.filter(k=>TOY[k].main);s.party=best(s,i);
    s.pick=mode==='t'?'tsumiki':mn.sort((a,b)=>val(s,b,i)-val(s,a,i)).find(k=>i===undefined||k!==LEAD[i][0])||mn[0];const w=k=>{const m=TOY[k].main;return mode==='t'?k==='tsumiki'?1:.35:mode==='m'?m?1:.5:mode==='s'?m?.01:1:m?k===s.pick?1:.6:1};
    for(;;){let a=0;const T=[...new Set([...s.party,...mn])];for(const k of T)if(w(k)>.1&&rankUp(s,k))a=1;const L=T.filter(k=>s.toys[k].lv<cap(s.toys[k])).sort((a,b)=>s.toys[a].lv/w(a)-s.toys[b].lv/w(b));if(L.length&&lvUp(s,L[0]))a=1;if(!a)break}for(const q in SNACK)while(s[q]>0&&snack(s,s.fav,q));};
  return{val,best,stats,lineup,fix,gift,mains,gopen,PAY,aid,stage,fresh,mkToy,pull,buy,ticket,canPull,reward,endReward,lvUp,growAll,canRank,rankUp,cap,bond,snack,join,team,auto,give,drew,rate,POOL,PULL,TEN,PITY,TAB,setRand:r=>rand=r}})();
if(typeof module!=='undefined')module.exports=Object.assign(eco,{ITEM,SNACK});
