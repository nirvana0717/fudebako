// 自動で あそぶ：node tools/bot.js [n|free|all] [回数]。お金・ガチャ・レベルも 本物と 同じ 数字で 進める
const {Sim}=require('../sim.js');const eco=require('../eco.js');
let o_smart=true;const pads=(S,t0,rg)=>S.pads.map(([x,y],i)=>{let v=0;for(const p of S.paths)for(let k=0;k<p.pts.length;k+=2){const[a,b]=p.pts[k];if(Math.hypot(a-x,b-y)<=rg){const z=(S.st.map.m[Math.floor(b)]||'')[Math.floor(a)];v+=(1+.5*k/p.pts.length)*(o_smart?z==='='?.05:z==='>'?.5:z==='~'?2:1:1)}}if(o_smart&&S.pads[i][2])v*=1.5;return[v,i]});
function play(st,team,seed,o={}){o_smart=!o.dumb;const S=new Sim(st,team,{seed,...o});let n=0,act=0;const rr=()=>S.r();
  while(!S.over&&n<30*900){S.step(1/30);S.ev.length=0;n++;if(n%(o.dumb?40:12))continue;
    for(const t of S.T){if(t.sleep>0&&rr()<.4)S.wake(t);if(t.sup>=1&&S.E.length>(S.wave>=S.waves.length?4:9))S.fire(t)}
    const used={};S.T.forEach(t=>used[t.k]=(used[t.k]||0)+1);
    const maxT=Math.min(S.pads.length,o.maxT||9);const low=S.T.filter(t=>t.up<2).sort((a,b)=>b.def.r-a.def.r||a.up-b.up)[0];
    if(S.T.length<Math.min(maxT,3+S.wave)){ // おく
      const c=team.map((m,i)=>({i,d:TOY[m.k],u:used[m.k]||0})).sort((a,b)=>a.u-b.u||b.d.r-a.d.r||a.d.cost-b.d.cost);const pickd=c[0];const few=S.T.length<3;if(few)c.sort((a,b)=>a.u-b.u&&S.T.length>1?a.u-b.u:a.d.cost-b.d.cost);const w=c[0];
      if(S.bat>=w.d.cost){const rg=Math.min(w.d.rg,4);const L=pads(S,0,rg).filter(([v,i])=>!S.T.some(t=>t.pad===i)).sort((a,b)=>b[0]-a[0]);if(L.length){S.place(w.i,L[Math.min(L.length-1,rr()*(o.dumb?6:2)|0)][1])}}}
    else if(low&&S.bat>=S.upCost(low))S.upgrade(low);
  }
  return S}
module.exports={play};
if(require.main===module){const mode=process.argv[2]||'all',N=+process.argv[3]||6;const rows=STAGES.map(()=>({try:0,lose:0,T:0,life:0,coins:0,lv:0,kill:0,best:0}));let pulls=0,tot=0,stuck=0;
  for(let g=0;g<N;g++){const s=eco.fresh(),r=mkR(g*77+5);eco.setRand(r);let time=0;const st0=+process.env.START||0;if(st0){for(let i=0;i<st0;i++)s.st[i]=3;eco.pull(s,190);const L=mode==='n'?17:15;for(const k in s.toys)s.toys[k].lv=L;s.neji=0}
    for(const st of STAGES){if(st.i<st0)continue;let ok=false,tr=0;while(!ok&&tr<12){tr++;eco.auto(s,mode);const team=eco.team(s,mode);const S=play(st,team,g*1000+st.i*10+tr,{dumb:process.argv[4]==='dumb'});const R=rows[st.i];R.try++;R.T+=S.t;time+=S.t;R.lv+=team.reduce((a,m)=>a+m.lv,0)/team.length;R.kill+=S.kills;R.best=Math.max(R.best,S.best);const win=S.over==='win';if(!win)R.lose++;else R.life+=S.life;const g2=eco.reward(s,st.i,win,win?S.stars:0,S.coins,S.wave/S.waves.length);R.coins+=g2.coin;ok=win}if(!ok)stuck++}
    pulls+=s.pulls;tot+=time;if(g===0)console.log(Object.entries(s.toys).map(([k,v])=>k+':'+v.lv+'★'+v.star).join(' '))}
  rows.forEach((R,i)=>i>=(+process.env.FROM||+process.env.START||0)&&console.log([STAGES[i].id,'まけ'+(R.lose/N).toFixed(1),(R.T/R.try|0)+'秒','のこり'+(R.life/N).toFixed(1),'Lv'+(R.lv/R.try).toFixed(1),'¥'+(R.coins/N|0),(R.kill/R.try|0)+'ひき',R.best+'れん'].join(' ')));console.log('ガチャ',pulls/N,'分',tot/N/60|0,'つまり',stuck)}
function mkR(s){return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
