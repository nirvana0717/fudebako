// おわらない 夜を 自動で：何なみまで 行けるか、止まらずに おわるか、コインの もうけ。node tools/end.js <クリアした 数> [回数]
const {ST,play,care}=require('./styles.js');const eco=require('../eco.js');const {Sim}=require('../sim.js');const c=+process.argv[2]||10,N=+process.argv[3]||3;
let z=c*77+5;eco.setRand(()=>(z=(z*1664525+1013904223)>>>0)/4294967296);const s=eco.fresh();for(let i=0;i<c;i++){care(s,ST.futsu);eco.reward(s,i,true,3,20+i,1)}care(s,ST.futsu);
const o=ST.futsu,R=eco.setRand&&(()=>(z=(z*1664525+1013904223)>>>0)/4294967296);
for(let g=0;g<N;g++){const st=STAGES[Math.min(44,c-1-g)],S=new Sim(st,eco.team(s),{endless:true,seed:g*99+c,mains:eco.mains(s,st.i,1)});let n=0,mx=0,bad=0,w=0;
 while(!S.over&&n<30*3600){S.step(1/30);S.ev.length=0;n++;mx=Math.max(mx,S.E.length);if(!isFinite(S.bat)||S.E.some(e=>!isFinite(e.x)))bad++;if(n%20)continue;for(const t of S.T){S.wake(t);if(t.sup>=1&&S.E.length>4)S.fire(t)}
  const free=S.pads.map((_,i)=>i).filter(i=>!S.T.some(t=>t.pad===i));const A=[];if(free.length)s.party.forEach((_,i)=>S.bat>=S.cost(i)&&A.push(()=>S.place(i,free[R()*free.length|0])));for(const t of S.T)if(t.up<MAXUP&&S.bat>=S.upCost(t))A.push(()=>S.upgrade(t));if(A.length)A[R()*A.length|0]()}
 const r=eco.endReward(Object.assign({},s,{toys:JSON.parse(JSON.stringify(s.toys))}),S.wave,S.coins,st.i);console.log(c+'まで',st.id,S.over||'時間切れ',S.wave+'なみ',(S.t/60).toFixed(1)+'分','てき さい多'+mx,'コイン'+r.coin,'1分に'+(r.coin/(S.t/60)|0),bad?'数字が おかしい'+bad:'')}
