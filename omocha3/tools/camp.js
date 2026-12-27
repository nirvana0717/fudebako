// 新しい きろくから、育てながら 1〜5を 通しで 遊ぶ 自動の 対戦。
// node tools/camp.js [回数]            … 今の 強さで、上手・ふつう・下手の 挑戦回数を 数える
// node tools/camp.js fit 目安,目安,…   … ふつうの 挑戦回数が 目安に なる 強さ（h）を さがす
const eco=require('../eco.js');const {Sim}=require('../sim.js');
const B={上手:{bt:3,bg:2,iv:.4,pow:4,sk:.9,th:20,dodge:1,md:'x'},ふつう:{bt:2,bg:2,iv:.9,pow:3,sk:.6,dodge:.6,md:'all'},下手:{bt:1,bg:4,iv:2.4,pow:5,sk:.35,dodge:.15,md:'t',miss:.25},先に強く:{iv:.8,pow:0,sk:.6,dodge:.6,md:'all'},よぶだけ:{iv:.8,pow:99,sk:.6,dodge:.6,md:'all'}};
const fight=(s,i,b,seed)=>{const S=new Sim(eco.stage(s,i),eco.team(s),{seed,mains:eco.mains(s,i)}),r=mkRng(seed*77+5);let nx=0;const dg=new Map();while(!S.over&&S.t<500){S.step(1/30);S.ev.length=0;S.hl.length=0;if(S.t<nx)continue;nx=S.t+b.iv;const pc=S.pcost(),ch=S.E.find(e=>e.chg>0);
  if(ch){if(!dg.has(ch.un))dg.set(ch.un,r()<b.dodge);if(dg.get(ch.un)&&!S.back)S.turn(true)}else if(b.back!==undefined){const w=S.t<b.back;if(S.back!==w)S.turn(w)}else if(S.back)S.turn(false);
  // でんちパワーアップ：bt＝何だんかい 上げるか、bg＝1だんかいごとに その前に よぶ 人数（0＝まっ先に ぜんぶ）
  const wb=S.bw<(b.bt||0)&&(S.team.length?S.calls>=(b.bg||0)*(S.bw+1):S.pw>=S.bw);
  if(b.miss&&r()<b.miss){if(S.team.length)S.call(r()*S.team.length|0)}else if(wb){if(S.bat>=S.bcost())S.charge()}else if(pc&&S.calls>=(S.team.length?b.pow*(S.pw+1):0)){if(S.bat>=pc)S.power()}else if(S.team.length){const tank=S.T.filter(t=>t.def.ro==='u').length,L=S.team.map((_,j)=>j).sort((x,y)=>S.count(x)-S.count(y)||S.cost(x)-S.cost(y));if(tank<2)L.sort((x,y)=>(TOY[S.team[y].k].ro==='u')-(TOY[S.team[x].k].ro==='u'));if(S.bat>=S.cost(L[0]))S.call(L[0])||L[1]!==undefined&&S.call(L[1])}
  for(const g of S.G)if(S.can(g)==='ok'&&(S.E.length>(b.th||5)||S.E.some(e=>e.f.boss))&&r()<b.sk){S.fire(g);break}}return S};
const st8=s=>{const T=Object.entries(s.toys);return`Lv${(T.reduce((a,[,t])=>a+t.lv,0)/T.length).toFixed(1)} ${T.length}人 ツミキ${s.toys.tsumiki.lv}/${s.toys.tsumiki.rk}`};
// ステージ i を クリアするまで。n=挑戦した 回数、log=1回ごとの 進み
const climb=(s,i,b,seed,max=25)=>{const log=[];let t=0;for(let n=1;n<=max;n++){eco.setRand(mkRng(seed*991+n*17+i*333));const S=fight(s,i,b,seed*100+n+i*37),w=S.over==='win';log.push(Math.round(S.prog*100));t+=S.t;const g=eco.reward(s,i,w,w?S.stars:0,S.coins,S.prog);log.g=g;eco.auto(s,b.md,Math.min(4,w?i+1:i));if(w)return{n,log,t,s}}return{n:max+1,log,t,s}};
const cp=s=>JSON.parse(JSON.stringify(s));
module.exports={B,fight,climb};
const {Worker,isMainThread,parentPort}=require('worker_threads');
const set=(i,D,o={})=>{if(D){STAGES[i].h=D;STAGES[i].a=D*AR}Object.assign(STAGES[i],o)};const AR=.685;
if(!isMainThread)parentPort.on('message',m=>{m.D&&set(m.i,m.D,m.o);const r=climb(m.s,m.i,Object.assign({},B[m.b],m.bo),m.seed,m.max);r.g=r.log.g;parentPort.postMessage({id:m.id,r})});
if(require.main===module&&isMainThread){const A=process.argv.slice(2),W=Array.from({length:4},()=>new Worker(__filename)),wait=new Map();let id=0;W.forEach(w=>w.on('message',({id,r})=>{wait.get(id)(r);wait.delete(id)}));
 const job=m=>new Promise(f=>{m.id=id++;wait.set(m.id,f);W[m.id%4].postMessage(m)}),avg=R=>R.reduce((a,r)=>a+r.n,0)/R.length;
 const all=(SV,i,b,D,max=16,o)=>Promise.all(SV.map((s,j)=>job({s,i,b,seed:j+1+(b==='ふつう'?0:200),max,D,o})));
 (async()=>{if(A[0]==='fit'){const T=A[1].split(',').map(Number),K=+(A[2]||16);let SV=Array.from({length:K},()=>eco.fresh()),SP=SV.map(cp),from=+(A[3]||0);
   for(let i=0;i<5;i++){let D=STAGES[i].h,R;if(i>=from){let lo=D/4,hi=D*4;for(let q=0;q<7;q++){D=Math.sqrt(lo*hi);R=await all(SV,i,'ふつう',D);avg(R)>T[i]?hi=D:lo=D}}
    R=await all(SV,i,'ふつう',D,30);const U=await all(SP,i,'上手',D,30);console.log(STAGES[i].id,'h',D.toFixed(2),'ふつう',avg(R).toFixed(1),R.map(r=>r.n).sort((a,b)=>a-b).join(' '),'｜上手',avg(U).toFixed(1),U.map(r=>r.n).sort((a,b)=>a-b).join(' '),'｜1回',(R.reduce((a,r)=>a+r.t,0)/R.reduce((a,r)=>a+r.n,0)|0)+'s',st8(R[0].s),R.slice(0,3).map(r=>r.log.join('>')).join('  '));SV=R.map(r=>r.s);SP=U.map(r=>r.s)}}
  else{const N=+A[0]||12;for(const n of(A[1]||'上手,ふつう,下手').split(',')){let SV=Array.from({length:N},()=>eco.fresh()),o=[],ex=[];for(let i=0;i<5;i++){const R=await all(SV,i,n,0,60);SV=R.map(r=>r.s);const L=R.map(r=>r.n).sort((a,b)=>a-b);o.push(`${i+1}: 平均${avg(R).toFixed(1)}（${L[0]}〜${L[N-1]}）初回勝ち${L.filter(v=>v===1).length} ${R.reduce((a,r)=>a+r.t,0)/R.reduce((a,r)=>a+r.n,0)|0}s ${st8(R[0].s)}`);ex.push(R[0].log.join('>'))}console.log(n,'\n  ',o.join('\n   '),'\n   例',ex.join(' ｜ '),' ガチャ',SV.slice(0,4).map(s=>s.pulls).join(' '))}}
  process.exit(0)})()}
