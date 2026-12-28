// まるい 道の マップの 絵：node tools/bigmap.js [高さ] → /tmp/s/bm_N.png（たたかい）bmh_N.png（まち画面）
const start=require('./h.js');const H=+process.argv[2]||874,J=(process.argv[3]||'2,3,4').split(',').map(Number);
(async()=>{const h=await start({w:402,h:H,dpr:2});await h.ready();for(const i of J){await h.ev(`S.flag.tut=S.flag.mv=S.flag.pl=1;for(let j=0;j<Math.max(8,${i});j++)S.st[j]=3;for(const k of['kendama','hikouki','bikkuri','shabon'])eco.give(S,k);S.party=['kendama','hikouki','bikkuri','shabon'];cur=${i};go('home')`);await h.wait(700);await h.shot('bmh_'+i);
 await h.ev(`start(${i})`);await h.wait(1500);await h.shot('bm_'+i+'a');await h.ev(`window.__stop=1;for(let n=0;n<30*38;n++){sim.step(1/30);sim.ev.length=0;if(n%12===0&&!sim.over){const t=sim.T[0];if(sim.bat>=sim.upCost(t)&&t.up<1)sim.upgrade(t);for(let q=0;q<4;q++)if(sim.T.length<9&&sim.bat>=sim.cost(q)){sim.place(q,bestPad(q));break}}}sim.ev.length=0;window.__stop=0`);await h.wait(900);await h.shot('bm_'+i+'b')}
 await h.end()})();
