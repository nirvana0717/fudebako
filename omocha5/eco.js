// お金・ガチャ・レベル・編成と きろく。node でも 動く
'use strict';
if(typeof module!=='undefined'&&typeof TOYS==='undefined')Object.assign(globalThis,require('./data.js'));
// ガチャの 道具
const ITEM={neji2:{n:'ネジぶくろ',v:'neji',a:90,r:0,d:'レベルアップに 使える'}};
const SNACK={};
const eco=(()=>{
  let rand=Math.random;const PULL=100,TEN=900;
  const mkToy=k=>TOY[k].main?{rk:TOY[k].r,...(maxRk(k)>3?{mr:4}:{})}:{rk:TOY[k].r,c:0};
  // toys＝隊長・兵隊・進化先の そだち、lead＝つれて いく 隊長、form＝兵隊の くみ数、load＝もって いく 進化先 [1段目, 2段目]、fav＝お気に入り（1段 進化して 出発）、fresh＝当てた ばかりの レア
  // いくつ目の 国まで 来たか（0〜3）。こえるたび、レベルと きょうかの さい高が ふえる
  const wOf=s=>Math.min((OPEN-1)/5|0,s.st[14]?3:s.st[9]?2:s.st[4]?1:0),sync=s=>{const w=wOf(s);for(let r=1;r<4;r++)CMAX[r]=CMAXW[w][r];LMX.lv=LVW[w];return w};
  const START=['ken','tate','yumi'];
  const fresh=()=>({v:2,lv:1,coin:0,neji:0,kake:0,toys:Object.fromEntries(['tsumiki','taiko',...START,...START.map(k=>FREE[k])].map(k=>[k,mkToy(k)])),lead:['tsumiki','taiko'],form:{tate:3,ken:4,yumi:3},load:Object.fromEntries(START.map(k=>[k,[FREE[k],null]])),fav:null,fresh:[],row:{},army:0,sel:0,nb:0,st:{},pulls:0,ticket:0,seen:{},read:{kken:1,ktate:1,kyumi:1,kkishi:1,koodate:1,kteppo:1},kills:0,flag:{},bell:{},got:{},mute:0});
  const TAB=[['r3',1],['r2',6],['r1',53],['neji2',40]]; // 出る わりあい（%）
  // まだ 会って いない 兵隊の 進化先は 出ない
  const inPool=(s,t)=>t.main?!START.includes(t.k)&&!['tsumiki','taiko'].includes(t.k):t.sg>0&&!!s.toys[t.tp]&&(t.wl||0)<=wOf(s);
  const rOf=t=>t.main?2:t.r,byR=(s,r)=>TOYS.filter(t=>rOf(t)===r&&inPool(s,t));
  const roll=s=>{s.sel=(s.sel||0)+1;let x=rand()*100;for(const[k,p]of TAB)if((x-=p)<0)return k;return'neji2'};
  // ---- 編成
  const met=s=>TPS.filter(k=>s.toys[k]),kinds=s=>Object.keys(s.form).filter(k=>s.form[k]>0),used=s=>kinds(s).reduce((a,k)=>a+s.form[k],0),cap=s=>formCap(s.lead.length);
  const loadOf=(s,ty)=>(s.load[ty]||[]).filter(k=>k&&s.toys[k]);
  const team=s=>[...s.lead,...kinds(s),...kinds(s).flatMap(k=>loadOf(s,k))]; // いま 使っている 子 ぜんぶ
  const add=(s,k,d)=>{const n=(s.form[k]||0)+d;if(n<0||n>KMAX||d>0&&used(s)+d>cap(s))return false;if(n)s.form[k]=n;else delete s.form[k];return true};
  const trim=s=>{while(used(s)>cap(s)){const k=kinds(s).sort((a,b)=>s.form[b]-s.form[a])[0];add(s,k,-1)}};
  const setLead=(s,k)=>{if(s.lead.includes(k)){s.lead=s.lead.filter(q=>q!==k);return true}if(s.lead.length>=LEADN)return false;s.lead.push(k);trim(s);return true};
  const setLoad=(s,k)=>{const d=TOY[k];if(!s.toys[k]||!d.sg)return false;const L=s.load[d.tp]=s.load[d.tp]||[null,null];L[d.sg-1]=k;return true};
  const setFav=(s,ty)=>{s.fav=s.fav===ty?null:ty;return true};
  // 仲間に なる：兵隊は さいしょの 進化先を もって くる。編成にも 入る
  const join=(s,k)=>{if(s.toys[k])return;s.toys[k]=mkToy(k);if(TPS.includes(k)){const f=FREE[k];if(!s.toys[f])s.toys[f]=mkToy(f);if(!s.load[k])s.load[k]=[f,null];for(let i=0;i<2;i++){if(used(s)>=cap(s))add(s,kinds(s).filter(q=>q!==k).sort((a,b)=>s.form[b]-s.form[a])[0],-1);add(s,k,1)}}};
  // ---- ガチャ：同じ 進化先が 出たら きょうかが 1つ 上がる。それと べつに、かぶるたび 兵隊 みんなが 少し 強くなる
  const ARM=[0,1,4,10];
  const plus=(s,k)=>{sync(s);const t=s.toys[k],r=rOf(TOY[k]);s.army=(s.army||0)+ARM[r];if(TOY[k].main){s.kake=(s.kake||0)+15;return{k,r,kake:15,army:ARM[r]}}if((t.c||0)<CMAX[r]){t.c=(t.c||0)+1;return{k,r,c:t.c,tec:t.c===CTEC[r],mx:t.c===CMAX[r],army:ARM[r]}}s.army+=ARM[r];return{k,r,army:ARM[r]*2,full:1}};
  const give=(s,k)=>{if(ITEM[k]){const I=ITEM[k];s[I.v]=(s[I.v]||0)+I.a;return{k,r:I.r,item:1,a:I.a}}const d=TOY[k],r=rOf(d);if(s.toys[k])return plus(s,k);s.toys[k]=mkToy(k);if(d.main){if(s.lead.length<LEADN)setLead(s,k)}else if(d.sg===2){setLoad(s,k);s.fresh=[k,...(s.fresh||[]).filter(q=>q!==k&&TOY[q].tp!==d.tp)].slice(0,3)}return{k,r,isNew:true}};
  const canSel=s=>(s.sel||0)>=SELN,choose=(s,k)=>{if(!canSel(s)||!TOY[k]||!inPool(s,TOY[k]))return null;s.sel-=SELN;s.got[k]=1;return[give(s,k)]};
  const armyMul=s=>1+.09*Math.log2(1+(s.army||0)/6);
  const one=(s,c)=>{if(c[0]==='!')return give(s,c.slice(1));if(!/^r\d$/.test(c))return give(s,c);const L=byR(s,+c[1]);return give(s,L[rand()*L.length|0].k)};
  // さいしょの チケット：ゆみ兵の 2段目「たいほう兵」が かならず 出る
  const pull=(s,n,first)=>{let cs=[];if(first)cs=['!taiho','r1','r1','r1','r1','r1','neji2','neji2','neji2','neji2'],s.sel=(s.sel||0)+10,s.pulls+=10;else{for(let i=0;i<n;i++){s.pulls++;cs.push(roll(s))}if(n>=10&&!cs.some(c=>c==='r2'||c==='r3'))cs[n-1]='r2'}
    const out=cs.map(c=>one(s,c));for(let i=out.length-1;i>0;i--){const j=rand()*(i+1)|0;[out[i],out[j]]=[out[j],out[i]]}for(const k of new Set(out.map(o=>o.k))){const I=out.map((o,i)=>o.k===k?i:-1).filter(i=>i>=0),v=o=>o.isNew?-1:o.full?99:o.c||0,L=I.map(i=>out[i]).sort((a,b)=>v(a)-v(b));I.forEach((i,j)=>out[i]=L[j])}for(const o of out)s.got[o.k]=1;return out};
  const drew=(s,k)=>!!(s.got&&s.got[k]||s.toys[k]);
  const rate=(s,k)=>{if(ITEM[k])return TAB.find(([i])=>i===k)[1];const r=rOf(TOY[k]);return TAB.find(([i])=>i==='r'+r)[1]/byR(s,r).length};
  const canPull=(s,n)=>s.coin>=(n>=10?TEN:PULL),buy=(s,n)=>{if(!canPull(s,n))return null;s.coin-=n>=10?TEN:PULL;return pull(s,n)},ticket=s=>{if(!s.ticket)return null;s.ticket--;return pull(s,10,true)};
  const fix=s=>{sync(s);if(s.toys.tsumiki)s.toys.tsumiki.mr=4;s.lead=(s.lead||[]).filter(k=>TOY[k]&&TOY[k].main&&s.toys[k]).slice(0,LEADN);s.load=s.load||{};for(const k of met(s)){const f=FREE[k];if(!s.toys[f])s.toys[f]=mkToy(f);const L=s.load[k]=s.load[k]||[f,null];for(const j of[0,1]){const q=L[j];if(q&&(!TOY[q]||!s.toys[q]||TOY[q].tp!==k||TOY[q].sg!==j+1))L[j]=null}if(!L[0])L[0]=f}
    for(const k of Object.keys(s.form))if(!TPS.includes(k)||!s.toys[k]||!(s.form[k]>0))delete s.form[k];trim(s);if(!used(s))s.form={ken:4};s.row=s.row||{};s.lv=s.lv||1;s.fresh=(s.fresh||[]).filter(k=>TOY[k]&&s.toys[k]);if(s.fav&&!s.toys[s.fav])s.fav=null;return s};
  // ---- おすすめの 編成：しゅるいの つりあい。進化先は、お城の てきが とくいな 子を えらびやすい
  const mem=(s,k)=>({k,lv:lvOf(s,k),rk:s.toys[k].rk,c:s.toys[k].c||0,b:1});
  const fits=(k,i)=>{const g=TOY[k].gd;return!!(g&&STAGES[i]&&g.some(q=>STAGES[i].t.includes(q)))};
  const val=(s,k,i)=>powOf(mem(s,k))*(TOY[k].main?1:[1,1,1.12,1.3][TOY[k].r])*(i!==undefined&&fits(k,i)?1.22:1);
  const FM={3:{tate:3,ken:4,yumi:3},4:{tate:3,ken:3,yumi:3,rappa:1},5:{tate:3,ken:2,yumi:2,rappa:1,mahou:2}};
  const best=(s,i)=>{const own=Object.keys(s.toys),M=own.filter(k=>TOY[k].main).sort((a,b)=>val(s,b)-val(s,a));
    let lead=M.slice(0,LEADN);for(const p of PAIRS)if(M.includes(p[0])&&M.includes(p[1])&&val(s,p[0])+val(s,p[1])>.8*lead.reduce((a,k)=>a+val(s,k),0)&&!PAIRS.some(q=>lead.includes(q[0])&&lead.includes(q[1])))lead=[p[0],p[1]];
    const T=met(s),f=Object.assign({},FM[T.length]||{ken:10-T.length}),n=formCap(lead.length);let u=Object.values(f).reduce((a,b)=>a+b,0),z=0;while(u<n){f[['ken','yumi','tate'][z++%3]]++;u++}
    const load={};for(const k of T){const L=[1,2].map(g=>own.filter(q=>TOY[q].tp===k&&TOY[q].sg===g).sort((a,b)=>val(s,b,i)-val(s,a,i))[0]||null);const fr=(s.fresh||[]).find(q=>TOY[q].tp===k);if(fr)L[1]=fr;load[k]=L}return{lead,form:f,load}};
  const useBest=(s,i)=>{const b=best(s,i);s.lead=b.lead;s.form=b.form;s.load=b.load;s.row={}};
  // ---- ごほうび：負けても、進んだ 分だけ もらえる
  const PAY=i=>[[190,300,6],[220,520,8],[250,800,10],[280,1150,12],[310,1600,14]][i]||[310,1600+260*(i-4),14+(i-4)];
  const gopen=s=>!!(s.nb||s.ticket||s.pulls);
  const reward=(s,i,win,stars,got,prog)=>{const w0=sync(s),o=s.st[i]||0,first=win&&!o,[C,N,K]=PAY(i),q=win?1.1:.45+.55*prog;let coin=got+C*q,neji=N*q,kake=Math.round(K*q);if(first){coin+=300;neji+=N*.8;kake+=10}
    s.bp=s.bp||{};s.tr=s.tr||{};const was=s.bp[i]||0;s.bp[i]=win?1:Math.max(was,prog);if(!o)s.tr[i]=(s.tr[i]||0)+1;s.nb=(s.nb||0)+1;
    coin=Math.round(coin);neji=Math.round(neji);if(win)s.st[i]=Math.max(o,stars);let tk=0;if(!s.pulls&&!s.ticket){s.ticket++;tk=1}s.coin+=coin;s.neji+=neji;s.kake+=kake;let jn=null;if(first&&JOINS[i]&&!s.toys[JOINS[i]]){jn=JOINS[i];join(s,jn)}const w1=sync(s),op=w1>w0?{w:w1,adds:TOYS.filter(t=>t.wl===w1).map(t=>t.k)}:null;return{coin,neji,kake,first,ticket:tk,join:jn,open:op,bond:[],was,prog:win?1:prog,try:s.tr[i]||0}};
  // はじめての 挑戦は 強め。何回も 負けると、少しずつ 楽に なる
  const HB=1.04,AIDN=8,FIRST=1.15,FIRST2=1.28,aid=(s,i)=>s.st[i]?0:Math.min(10,Math.max(0,((s.tr||{})[i]||0)-AIDN));
  const stage=(s,i)=>{sync(s);const q=STAGES[i],n=aid(s,i),m=!s.st[i]&&!((s.tr||{})[i])?i<5?FIRST:FIRST2:Math.pow(.95,n);return Object.assign({},q,{h:q.h*m*HB,a:q.a*m*HB,aid:n})};
  // レベルは 隊 ぜんぶで 1つ。新しく 来た 兵隊も すぐに 同じ レベルで 戦える。隊長は すがたごとに さい高レベルが ある
  const lcap=t=>t.c!==undefined?LMX.lv:t.rk>=(t.mr||3)?Math.max(LMX.lv,(t.mr?LVCAP4:LVCAP)[t.rk]):(t.mr?LVCAP4:LVCAP)[t.rk],lvOf=(s,k)=>Math.min(s.lv,lcap(s.toys[k]));
  const lvUp=s=>{const c=lvCost(s.lv);if(s.lv>=LMX.lv||s.neji<c)return false;s.neji-=c;s.lv++;return true};
  const canRank=(s,k)=>{const t=s.toys[k];return!!t&&!!TOY[k].main&&t.rk<(t.mr||3)&&s.lv>=lcap(t)&&s.kake>=RKC[t.rk]};
  const rankUp=(s,k)=>{if(!canRank(s,k))return false;const t=s.toys[k];s.kake-=RKC[t.rk];t.rk++;return true};
  // ステータス画面の 数字（o で レベルなどを かえて くらべられる）
  const stats=(s,k,o)=>{const m=Object.assign(s.toys[k]?mem(s,k):{k,lv:s.lv,rk:TOY[k].r,c:0,b:1},o),d=formOf(k,m.rk),a=d.main?1:armyMul(s);return{hp:hpOf(m)*a,atk:d.dmg*powOf(m)*a,df:dfOf(m)*a,hl:hlOf(m)*a,spd:1/d.cd,sup:d.sup||0,rg:d.rg,hd:d.hd||1,cap:s.toys[k]?lcap(s.toys[k]):0}};
  // 戦いへ わたす 物
  const leads=s=>s.lead.map(k=>mem(s,k)),forms=s=>TPS.filter(k=>s.form[k]>0).map(k=>({ty:k,n:s.form[k],row:s.row[k],mem:mem(s,k),load:[0,1].map(j=>{const q=(s.load[k]||[])[j];return q&&s.toys[q]?mem(s,q):null}),sg:s.fav===k?1:0}));
  // ---- 総兵力：隊長、兵隊の 数、レベル、きょうか、もって いる いちばん 強い 進化先を ぜんぶ 合わせた 強さ。強く なれば かならず ふえる
  const TF=d=>d.sg===2?(d.r===3?4.7:4):d.sg===1?1.6:1,CPK=60,fv=m=>powOf(m)*TF(TOY[m.k]);
  const cpParts=s=>{const K=kinds(s),a=armyMul(s)*SYN[synN(K)]*CPK,pr=PAIRS.some(p=>s.lead.includes(p[0])&&s.lead.includes(p[1]))?1.25:1,lead={},ty={};for(const k of s.lead)lead[k]=CPK*1.6*pr*powOf(mem(s,k));
    for(const k of K){const[l1,l2]=[1,2].map(g=>TOYS.reduce((a,t)=>t.tp===k&&t.sg===g&&s.toys[t.k]?Math.max(a,fv(mem(s,t.k))):a,0)),b=fv(mem(s,k)),e1=Math.max(b,l1),e2=Math.max(e1,l2);ty[k]=a*s.form[k]*(s.fav===k&&l1?.2*b+.55*e1+.25*e2:.45*b+.3*e1+.25*e2)}return{lead,ty}};
  const sum=o=>Object.values(o).reduce((a,b)=>a+b,0),cp=s=>{const p=cpParts(s);return Math.round(sum(p.lead)+sum(p.ty))};
  // 戦いの 中：出発の 時の 総兵力から、進化・人数・カードの 分だけ ふえる。たおれても へらない
  const cpSim=(p,S)=>{const B=S.B;let t=0;for(const u of S.K){const f=fv(u.mem);if(!u.cf0){u.cf0=u.cfm=f;u.cn0=u.tot||1}u.cfm=Math.max(u.cfm,f);t+=(p.ty[u.ty]||0)*u.cfm/u.cf0*u.tot/u.cn0*Math.sqrt(u.ba*u.bh)*(u.d.hl?Math.sqrt(B.hl):1)}
    t*=Math.sqrt(B.atk*B.hp)*Math.pow(B.df,.25);for(const m of S.team)t+=(p.lead[m.k]||0)*Math.sqrt((m.ba||1)*(m.bh||1))*Math.pow(B.sup,.3);return Math.round(t*Math.pow(B.bat/B.back,.35))};
  const growAll=s=>{let n=0;while(lvUp(s))n++;return n};
  return{cp,cpParts,cpSim,wOf,sync,val,best,useBest,fits,stats,fix,gopen,PAY,aid,stage,fresh,mkToy,pull,buy,ticket,canPull,reward,lvUp,growAll,canRank,rankUp,cap:lcap,lvOf,join,team,met,loadOf,setLoad,setFav,inPool,rOf,leads,forms,kinds,used,fcap:cap,add,trim,setLead,give,drew,rate,canSel,choose,armyMul,plus,mem,PULL,TEN,TAB,ARM,setRand:r=>rand=r}})();
if(typeof module!=='undefined')module.exports=Object.assign(eco,{ITEM,SNACK});
