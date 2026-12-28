// 自動で あそぶ：node tools/bot.js [all|m] [回数] [dumb]。お金・ガチャ・レベルも 本物と 同じ 数字で 進める。m=お話の なかまを ゆうせん
const {Sim}=require('../sim.js');const eco=require('../eco.js');
const pads=(S,rg,smart)=>S.pads.map(([x,y,hi],i)=>{let v=0;for(const p of S.paths)for(let k=0;k<p.pts.length;k+=2){const[a,b]=p.pts[k];if(Math.hypot(a-x,b-y)<=rg){const z=S.st.map.o?'#':(S.st.map.m[Math.floor(b)]||'')[Math.floor(a)];v+=(1+.5*k/p.pts.length)*(smart?z==='='?.05:z==='>'?.5:z==='~'?2:1:1)}}if(smart&&hi)v*=1.5;return[v,i]});
// o.mains=さいしょから いる 子。o.style: ''=ふつう、spam=いちばん 強い サブだけ ならべて メインに さわらない
function play(st,team,seed,o={}){const smart=!o.dumb,sp=(o.style==='spam'||o.style==='nomain')&&team.length>0,one=o.style==='spam';const S=new Sim(st,team,{...o,seed});let n=0;const rr=()=>S.r();const w=k=>TOY[k].cost;
  const free=()=>S.pads.length-S.T.length;
  while(!S.over&&n<30*900){S.step(1/30);S.ev.length=0;n++;if(n%(o.dumb?36:12))continue;
    for(const t of S.T){if(t.sleep>0&&rr()<.4)S.wake(t);if(t.sup>=1&&!(sp&&t.m)&&S.E.length>(S.wave>=S.waves.length?4:Math.min(9,3+st.i)))S.fire(t)}
    const L=[];if(free())team.forEach((m,i)=>{if(one&&i)return;L.push([1/S.cost(i)*w(m.k)*(S.count(i)?1:1.35),S.cost(i),0,i])});
    for(const t of S.T)if(t.up<MAXUP&&!(sp&&t.m)){const c=S.upCost(t);L.push([(UPM[t.up+1]-UPM[t.up])*w(t.k)/c*(t.m?1.15:1),c,1,t])}
    if(!L.length)continue;L.sort((a,b)=>b[0]-a[0]);let c;if(smart)c=L[0];else{const A=L.filter(q=>S.bat>=q[1]);c=A[rr()*Math.min(A.length,5)|0]}
    if(!c||S.bat<c[1])continue;if(c[2]){S.upgrade(c[3]);continue}
    const i=c[3],rg=Math.min(TOY[team[i].k].rg,4),M=S.T.filter(t=>t.m);const Q=pads(S,rg,smart).filter(([v,p])=>!S.T.some(t=>t.pad===p)).map(([v,p])=>[v*(smart&&M.some(m=>Math.hypot(m.x-S.pads[p][0],m.y-S.pads[p][1])<AURA)?1.25:1),p]).sort((a,b)=>b[0]-a[0]);S.place(i,Q[Math.min(Q.length-1,rr()*(o.dumb?6:2)|0)][1]);
  }
  return S}
function mkR(s){return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
// 1回 とおして 遊ぶ。cb(st,team,s,mains) で 途中の チームを 見られる
function run(g,mode,o={}){const s=eco.fresh(),r=mkR(g*77+5);eco.setRand(r);const rows=[];let time=0;for(const st of STAGES.slice(0,o.to||99)){let ok=false,tr=0,lose=0;while(!ok&&tr<12){tr++;eco.auto(s,mode);const team=eco.team(s),mains=eco.mains(s,st.i);if(tr===1&&o.cb)o.cb(st,team,s,mains);if(o.fast){eco.reward(s,st.i,true,3,20+st.i,1);ok=true;break}const S=play(eco.stage(s,st.i),team,g*1000+st.i*10+tr,{...o,mains});time+=S.t;ok=S.over==='win';if(!ok)lose++;eco.reward(s,st.i,ok,ok?S.stars:0,S.coins,S.wave/S.waves.length);const D=Object.values(S.log).reduce((a,b)=>a+b,0)||1,md=mains.reduce((a,m)=>a+(S.log[m.k]||0),0)/D;rows[st.i]={lose,t:S.t,life:S.life,lv:team.reduce((a,m)=>a+m.lv,0)/(team.length||1),ml:mains.map(m=>m.k.slice(0,2)+m.lv+'/'+m.rk).join('+'),md,n:S.T.length,p:S.pads.length,ups:S.T.reduce((a,t)=>a+t.up,0),bat:S.bat|0,rk:team.map(m=>m.rk).join(''),tm:team.map(m=>m.k.slice(0,3)).join(','),kill:S.kills}}if(!ok)rows[st.i].stuck=1}return{s,rows,time}}
module.exports={play,run};
if(require.main===module){const mode=process.argv[2]||'all',N=+process.argv[3]||4,A=[];for(let g=0;g<N;g++)A.push(run(g,mode,{dumb:process.argv[4]==='dumb',style:process.env.STYLE,to:+process.env.TO||99}));
  A[0].rows.forEach((_,i)=>{const q=A.map(a=>a.rows[i]),m=f=>q.reduce((a,b)=>a+f(b),0)/N;console.log([STAGES[i].id,'まけ'+m(r=>r.lose).toFixed(1),(m(r=>r.t)|0)+'秒','のこり'+m(r=>r.life).toFixed(1),'Lv'+m(r=>r.lv).toFixed(0),q[0].rk,q[0].tm,q[0].ml,'メイン'+(m(r=>r.md)*100|0)+'%',m(r=>r.n).toFixed(0)+'/'+q[0].p+'台',(m(r=>r.kill)|0)+'ひき',q.some(r=>r.stuck)?'つまり':''].join(' '))});
  console.log('ガチャ',A.reduce((a,b)=>a+b.s.pulls,0)/N,'分',A.reduce((a,b)=>a+b.time,0)/N/60|0,Object.entries(A[0].s.toys).map(([k,t])=>k+t.lv+'/'+t.rk+'♥'+t.b).join(' '),'かけら',A[0].s.kake,'ネジ',A[0].s.neji)}
