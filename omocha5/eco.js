// お金・ガチャ・レベル・編成と きろく。node でも 動く
'use strict';
if(typeof module!=='undefined'&&typeof TOYS==='undefined')Object.assign(globalThis,require('./data.js'));
// ガチャの 道具
const ITEM={neji2:{n:'大きな ネジぶくろ',v:'neji',a:130,r:1,d:'レベルアップに たっぷり 使える'}};
const SNACK={};
const eco=(()=>{
  let rand=Math.random;const PULL=50,TEN=450;
  const mkToy=k=>TOY[k].main?{rk:TOY[k].r,...(maxRk(k)>3?{mr:4}:{})}:{rk:TOY[k].r,c:0};
  // toys＝隊長と 兵隊の そだち、lead＝つれて いく 隊長、form＝兵隊の くみ数
  const fresh=()=>({v:1,lv:1,coin:0,neji:0,kake:0,toys:Object.fromEntries(['tsumiki','taiko','ahiru','tate','ken','teppo'].map(k=>[k,mkToy(k)])),lead:['tsumiki','taiko'],form:{tate:3,ken:4,teppo:3},row:{},army:0,sel:0,nb:0,st:{},pulls:0,ticket:0,seen:{},read:{ktate:1,kken:1,kteppo:1},kills:0,flag:{},bell:{},got:{},mute:0});
  const byR=[0,1,2,3].map(r=>TOYS.filter(t=>t.r===r&&!t.main));
  const TAB=[['r3',1],['r2',7],['r1',62],['neji2',30]]; // 出る わりあい（%）
  const roll=s=>{s.sel=(s.sel||0)+1;let x=rand()*100;for(const[k,p]of TAB)if((x-=p)<0)return k;return'neji2'};
  // ---- 編成
  const kinds=s=>Object.keys(s.form).filter(k=>s.form[k]>0),used=s=>kinds(s).reduce((a,k)=>a+s.form[k],0),cap=s=>formCap(s.lead.length);
  const team=s=>[...s.lead,...kinds(s)]; // いま 使っている 子 ぜんぶ
  const add=(s,k,d)=>{const n=(s.form[k]||0)+d;if(n<0||n>KMAX||d>0&&used(s)+d>cap(s))return false;if(n)s.form[k]=n;else delete s.form[k];return true};
  const trim=s=>{while(used(s)>cap(s)){const k=kinds(s).sort((a,b)=>s.form[b]-s.form[a])[0];add(s,k,-1)}};
  const setLead=(s,k)=>{if(s.lead.includes(k)){s.lead=s.lead.filter(q=>q!==k);return true}if(s.lead.length>=LEADN)return false;s.lead.push(k);trim(s);return true};
  const join=(s,k)=>{if(s.toys[k])return;s.toys[k]=mkToy(k)};
  // ---- ガチャ：同じ 兵隊が 出たら きょうかが 1つ 上がる。さい高まで いったら、兵隊 みんなが 少し 強くなる
  const plus=(s,k)=>{const t=s.toys[k],r=TOY[k].r;if((t.c||0)<CMAX[r]){t.c=(t.c||0)+1;return{k,r,c:t.c,tec:t.c===CTEC[r],mx:t.c===CMAX[r]}}s.army=(s.army||0)+r;return{k,r,army:r}};
  const give=(s,k)=>{if(ITEM[k]){const I=ITEM[k];s[I.v]=(s[I.v]||0)+I.a;return{k,r:I.r,item:1,a:I.a}}const r=TOY[k].r;if(!s.toys[k]){s.toys[k]=mkToy(k);return{k,r,isNew:true}}return plus(s,k)};
  const canSel=s=>(s.sel||0)>=SELN,choose=(s,k)=>{if(!canSel(s)||!TOY[k]||TOY[k].main)return null;s.sel-=SELN;s.got[k]=1;return[give(s,k)]};
  const armyMul=s=>1+.13*Math.log2(1+(s.army||0)/5);
  const one=(s,c)=>{if(c[0]==='!')return give(s,c.slice(1));if(c[0]!=='r')return give(s,c);const L=byR[+c[1]];return give(s,L[rand()*L.length|0].k)};
  // さいしょの チケット：たいほう兵・ラッパ兵と、スーパーレアが 1しゅるい かならず 出る
  const pull=(s,n,first)=>{let cs=[];if(first)cs=['!taiho','!rappa','r2','r1','r1','r1','r1','r1','neji2','neji2'],s.sel=(s.sel||0)+10,s.pulls+=10;else{for(let i=0;i<n;i++){s.pulls++;cs.push(roll(s))}if(n>=10&&!cs.some(c=>c==='r2'||c==='r3'))cs[n-1]='r2'}
    const out=cs.map(c=>one(s,c));for(let i=out.length-1;i>0;i--){const j=rand()*(i+1)|0;[out[i],out[j]]=[out[j],out[i]]}for(const k of new Set(out.map(o=>o.k))){const I=out.map((o,i)=>o.k===k?i:-1).filter(i=>i>=0),L=I.map(i=>out[i]).sort((a,b)=>(a.isNew?-1:a.c||(a.army?99:0))-(b.isNew?-1:b.c||(b.army?99:0)));I.forEach((i,j)=>out[i]=L[j])}for(const o of out)s.got[o.k]=1;return out};
  const drew=(s,k)=>!!(s.got&&s.got[k]||s.toys[k]);
  const rate=k=>ITEM[k]?TAB.find(([i])=>i===k)[1]:TAB.find(([i])=>i==='r'+TOY[k].r)[1]/byR[TOY[k].r].length;
  const POOL=[[3,byR[3].map(t=>t.k)],[2,byR[2].map(t=>t.k)],[1,byR[1].map(t=>t.k)],[0,['neji2']]];
  const canPull=(s,n)=>s.coin>=(n>=10?TEN:PULL),buy=(s,n)=>{if(!canPull(s,n))return null;s.coin-=n>=10?TEN:PULL;return pull(s,n)},ticket=s=>{if(!s.ticket)return null;s.ticket--;return pull(s,10,true)};
  const fix=s=>{if(s.toys.tsumiki)s.toys.tsumiki.mr=4;s.lead=(s.lead||[]).filter(k=>TOY[k]&&TOY[k].main&&s.toys[k]).slice(0,LEADN);for(const k of Object.keys(s.form))if(!TOY[k]||!s.toys[k]||!(s.form[k]>0))delete s.form[k];trim(s);if(!used(s))s.form={ken:4};s.row=s.row||{};s.lv=s.lv||1;for(const k in s.toys){const t=s.toys[k],r=TOY[k]&&TOY[k].r;if(TOY[k]&&!TOY[k].main&&t.c>CMAX[r]){s.army=(s.army||0)+(t.c-CMAX[r])*r;t.c=CMAX[r]}}return s};
  // ---- おすすめの 編成：やくわりの つりあい。ウルトラレアは もっていれば 入れる
  const mem=(s,k)=>({k,lv:lvOf(s,k),rk:s.toys[k].rk,c:s.toys[k].c||0,b:1});
  const val=(s,k)=>powOf(mem(s,k))*(TOY[k].main?1:[0,1,1.12,1.3][TOY[k].r]);
  const best=s=>{const own=Object.keys(s.toys),M=own.filter(k=>TOY[k].main).sort((a,b)=>val(s,b)-val(s,a)),S=own.filter(k=>!TOY[k].main),top=(L)=>L.filter(k=>S.includes(k)).sort((a,b)=>val(s,b)-val(s,a));
    let lead=M.slice(0,LEADN);for(const p of PAIRS)if(M.includes(p[0])&&M.includes(p[1])&&val(s,p[0])+val(s,p[1])>.8*lead.reduce((a,k)=>a+val(s,k),0)&&!PAIRS.some(q=>lead.includes(q[0])&&lead.includes(q[1])))lead=[p[0],p[1]];
    const f={},n=formCap(lead.length);let u=0;const put=(L,m)=>{const T=top(L);for(let i=0;i<m&&T.length&&u<n;i++){const k=T[Math.min(i>>1,T.length-1)];if((f[k]||0)<KMAX){f[k]=(f[k]||0)+1;u++}}};
    put(['tate','buriki'],3);put(['teppo','yuki'],2);put(['taiho','roke'],2);put(['ken','kiba','kuru'],1);put(['rappa'],1);put(['dora'],1);while(u<n){const k=top(['ken','kiba','kuru','teppo']).find(k=>(f[k]||0)<KMAX);f[k]=(f[k]||0)+1;u++}return{lead,form:f}};
  // ---- ごほうび：負けても、進んだ 分だけ もらえる
  const PAY=i=>[[700,300,6],[800,560,8],[900,900,10],[1000,1350,12],[1100,2000,14]][i]||[1100,2000,14];
  const gopen=s=>!!(s.nb||s.ticket||s.pulls);
  const reward=(s,i,win,stars,got,prog)=>{const o=s.st[i]||0,first=win&&!o,[C,N,K]=PAY(i),q=win?1.1:.45+.55*prog;let coin=got+C*q,neji=N*q,kake=Math.round(K*q);if(first){coin+=C*.8;neji+=N*.8;kake+=10}
    s.bp=s.bp||{};s.tr=s.tr||{};const was=s.bp[i]||0;s.bp[i]=win?1:Math.max(was,prog);if(!o)s.tr[i]=(s.tr[i]||0)+1;s.nb=(s.nb||0)+1;
    coin=Math.round(coin);neji=Math.round(neji);if(win)s.st[i]=Math.max(o,stars);let tk=0;if(!s.pulls&&!s.ticket){s.ticket++;tk=1}s.coin+=coin;s.neji+=neji;s.kake+=kake;let jn=null;if(JOINS[s.nb]&&!s.toys[JOINS[s.nb]]){jn=JOINS[s.nb];join(s,jn)}return{coin,neji,kake,first,ticket:tk,join:jn,bond:[],was,prog:win?1:prog,try:s.tr[i]||0}};
  // はじめての 挑戦は 強め。何回も 負けると、少しずつ 楽に なる
  const AIDN=8,FIRST=1.1,aid=(s,i)=>s.st[i]?0:Math.min(10,Math.max(0,((s.tr||{})[i]||0)-AIDN));
  const stage=(s,i)=>{const q=STAGES[i],n=aid(s,i),m=i===0&&!s.nb?FIRST:Math.pow(.95,n);return Object.assign({},q,{h:q.h*m,a:q.a*m,aid:n})};
  // レベルは 隊 ぜんぶで 1つ。新しく 来た 兵隊も すぐに 同じ レベルで 戦える。隊長は すがたごとに さい高レベルが ある
  const lcap=t=>t.c!==undefined?CAPN:(t.mr?LVCAP4:LVCAP)[t.rk],lvOf=(s,k)=>Math.min(s.lv,lcap(s.toys[k]));
  const lvUp=s=>{const c=lvCost(s.lv);if(s.lv>=CAPN||s.neji<c)return false;s.neji-=c;s.lv++;return true};
  const canRank=(s,k)=>{const t=s.toys[k];return!!t&&!!TOY[k].main&&t.rk<(t.mr||3)&&s.lv>=lcap(t)&&s.kake>=RKC[t.rk]};
  const rankUp=(s,k)=>{if(!canRank(s,k))return false;const t=s.toys[k];s.kake-=RKC[t.rk];t.rk++;return true};
  // ステータス画面の 数字（o で レベルなどを かえて くらべられる）
  const stats=(s,k,o)=>{const m=Object.assign(mem(s,k),o),d=formOf(k,m.rk),a=d.main?1:armyMul(s);return{hp:hpOf(m)*a,atk:d.dmg*powOf(m)*a,df:dfOf(m)*a,hl:hlOf(m)*a,spd:1/d.cd,sup:d.sup||0,rg:d.rg,hd:d.hd||1,bk:d.bk||0,cap:lcap(s.toys[k])}};
  // 戦いへ わたす 物
  const leads=s=>s.lead.map(k=>mem(s,k)),forms=s=>kinds(s).map(k=>[mem(s,k),s.form[k],s.row[k]]);
  const growAll=s=>{let n=0;while(lvUp(s))n++;return n};
  return{val,best,stats,fix,gopen,PAY,aid,stage,fresh,mkToy,pull,buy,ticket,canPull,reward,lvUp,growAll,canRank,rankUp,cap:lcap,lvOf,join,team,leads,forms,kinds,used,fcap:cap,add,trim,setLead,give,drew,rate,canSel,choose,armyMul,plus,mem,POOL,PULL,TEN,TAB,setRand:r=>rand=r}})();
if(typeof module!=='undefined')module.exports=Object.assign(eco,{ITEM,SNACK});
