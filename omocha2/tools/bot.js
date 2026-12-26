// 自動で あそぶ：node tools/bot.js [all|m] [回数] [dumb]。お金・ガチャ・レベルも 本物と 同じ 数字で 進める。m=お話の なかまを ゆうせん
const {Sim}=require('../sim.js');const eco=require('../eco.js');
const pads=(S,rg,smart)=>S.pads.map(([x,y,hi],i)=>{let v=0;for(const p of S.paths)for(let k=0;k<p.pts.length;k+=2){const[a,b]=p.pts[k];if(Math.hypot(a-x,b-y)<=rg){const z=(S.st.map.m[Math.floor(b)]||'')[Math.floor(a)];v+=(1+.5*k/p.pts.length)*(smart?z==='='?.05:z==='>'?.5:z==='~'?2:1:1)}}if(smart&&hi)v*=1.5;return[v,i]});
function play(st,team,seed,o={}){const smart=!o.dumb;const S=new Sim(st,team,{seed,...o});let n=0;const rr=()=>S.r();
  while(!S.over&&n<30*900){S.step(1/30);S.ev.length=0;n++;if(n%(o.dumb?40:12))continue;
    for(const t of S.T){if(t.sleep>0&&rr()<.4)S.wake(t);if(t.sup>=1&&S.E.length>(S.wave>=S.waves.length?4:Math.min(9,3+S.st.i)))S.fire(t)}
    const miss=team.map((m,i)=>i).filter(i=>!S.has(i)).sort((a,b)=>S.cost(a)-S.cost(b))[0];const low=S.T.filter(t=>t.up<MAXUP).sort((a,b)=>S.upCost(a)-S.upCost(b))[0];
    const place=i=>{const rg=Math.min(TOY[team[i].k].rg,4);const L=pads(S,rg,smart).filter(([v,i])=>!S.T.some(t=>t.pad===i)).sort((a,b)=>b[0]-a[0]);S.place(i,L[Math.min(L.length-1,rr()*(o.dumb?6:2)|0)][1])};
    if(miss!==undefined&&(!low||S.cost(miss)<=S.upCost(low)*1.6)){if(S.bat>=S.cost(miss))place(miss)}else if(low&&S.bat>=S.upCost(low))S.upgrade(low);
  }
  return S}
function mkR(s){return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
// 1回 とおして 遊ぶ。cb(st,team) で 途中の チームを 見られる
function run(g,mode,o={}){const s=eco.fresh(),r=mkR(g*77+5);eco.setRand(r);const rows=[];let time=0;for(const st of STAGES.slice(0,o.to||99)){let ok=false,tr=0,lose=0;while(!ok&&tr<12){tr++;eco.auto(s,mode);const team=eco.team(s);if(tr===1&&o.cb)o.cb(st,team,s);if(o.fast){eco.reward(s,st.i,true,3,20+st.i,1);ok=true;break}const S=play(eco.stage(s,st.i),team,g*1000+st.i*10+tr,o);time+=S.t;ok=S.over==='win';if(!ok)lose++;eco.reward(s,st.i,ok,ok?S.stars:0,S.coins,S.wave/S.waves.length);rows[st.i]={lose,t:S.t,life:S.life,lv:team.reduce((a,m)=>a+m.lv,0)/team.length,rk:team.map(m=>m.rk).join(''),tm:team.map(m=>m.k.slice(0,3)).join(','),kill:S.kills}}if(!ok)rows[st.i].stuck=1}return{s,rows,time}}
module.exports={play,run};
if(require.main===module){const mode=process.argv[2]||'all',N=+process.argv[3]||4,A=[];for(let g=0;g<N;g++)A.push(run(g,mode,{dumb:process.argv[4]==='dumb',to:+process.env.TO||99}));
  A[0].rows.forEach((_,i)=>{const q=A.map(a=>a.rows[i]),m=f=>q.reduce((a,b)=>a+f(b),0)/N;console.log([STAGES[i].id,'まけ'+m(r=>r.lose).toFixed(1),(m(r=>r.t)|0)+'秒','のこり'+m(r=>r.life).toFixed(1),'Lv'+m(r=>r.lv).toFixed(0),q[0].rk,q[0].tm,(m(r=>r.kill)|0)+'ひき',q.some(r=>r.stuck)?'つまり':''].join(' '))});
  console.log('ガチャ',A.reduce((a,b)=>a+b.s.pulls,0)/N,'分',A.reduce((a,b)=>a+b.time,0)/N/60|0,Object.entries(A[0].s.toys).map(([k,t])=>k+t.lv+'/'+t.rk+'♥'+t.b).join(' '),'かけら',A[0].s.kake,'ネジ',A[0].s.neji)}
