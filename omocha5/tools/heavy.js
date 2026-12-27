// 重さ：敵が 0の 時と、いちばん 混んだ 時（敵150・兵隊 いっぱい・吹き出し）。やわらかい GL なので 実機とは ちがう。くらべる ため
// node tools/heavy.js
const H = require('./h.js');
(async () => {
  const h = await H({ h: 812, dpr: 3 });
  const { p, ev, wait } = h;
  await h.ready();
  const c = await h.cx.newCDPSession(p);
  await c.send('Performance.enable');
  await ev("window.__stop=1;Object.assign(S.flag,{sk:1,wk:1,pw:1,open:1});S.flag.dp=1;for(const t of TOYS)eco.join(S,t.k);S.form={ken:2,tate:2,yumi:2,rappa:2,mahou:2};for(const k of TPS)for(const t of TOYS)if(t.tp===k&&t.sg===2)S.load[k][1]=t.k;V.icons();start(0);$$('.dim').forEach(e=>e.remove());paused=false;1");
  await wait(500);
  const met = async () => Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map(m => [m.name, m.value]));
  const run = async (n, k, s) => {
    await ev(`sim.E.length=0;sim.q.length=0;sim.next=1e9;sim.sT=1e9;sim.sI=1e9;sim.B.back=1e9;sim.bat=-1e9;sim.H.length=0;for(let i=0;i<${s};i++){const h=sim.recruit(sim.K[i%sim.K.length],FX0+.8+(i%9)*.9);h.y=15+(i/9|0)*1.1}for(const u of sim.K)u.q.length=0;for(const g of sim.G){g.dep=1;sim.deploy(g)};for(let i=0;i<${k};i++){const e=sim.spawn(['waru','nezu','toge','kata'][i%4],FX0+1+(i%12)*.9,{y:4+(i/12|0)*.8});e.sp=.0001;e.hp=e.max=1e9}1`);
    const keep = 'sim.life=10;sim.left=99;sim.fort.hp=sim.fort.max;for(const h of sim.H)h.hp=h.max;for(const t of sim.T)t.hp=t.max;';
    const r = await ev(`(()=>{const g=V.R.getContext(),px=new Uint8Array(4),R=V.R,o=R.render.bind(R);let gl=0,calls=0,tri=0;R.render=(a,b)=>{const t=performance.now();o(a,b);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px);gl+=performance.now()-t;calls+=R.info.render.calls;tri+=R.info.render.triangles};const N=5;for(let i=0;i<4;i++)tick_(.016);gl=calls=tri=0;const t=performance.now();for(let i=0;i<N;i++){${keep}tick_(.016)}const js=performance.now()-t-gl;R.render=o;return{GL:+(gl/N).toFixed(1),JS:+(js/N).toFixed(2),calls:calls/N,tri:Math.round(tri/N),foe:sim.E.length,sol:sim.H.length,sb:V.sb.length}})()`);
    await ev('window.__nogl=1;1');
    const a = await met();
    await ev(`new Promise(f=>{let n=0;const s=()=>{${keep}tick_(.016);if(++n<60)requestAnimationFrame(s);else f(1)};s()})`);
    const b = await met();
    await ev('window.__nogl=0;1');
    const d = k => +((b[k] - a[k]) * 1000 / 60).toFixed(2);
    Object.assign(r, { style: d('RecalcStyleDuration'), layout: d('LayoutDuration'), script: d('ScriptDuration'), task: d('TaskDuration') });
    console.log(n, JSON.stringify(r));
  };
  await run('敵0 兵隊0', 0, 0);
  await run('敵150 兵隊45（進化 前）', 150, 45);
  await ev('for(const u of sim.K)sim.evolve(u,u.load[1].k);for(let i=0;i<60;i++)tick_(.016);V.slowmo=0;1');
  await run('敵0 兵隊45（みんな 2だん目）', 0, 45);
  await run('敵150 兵隊45（みんな 2だん目）', 150, 45);
  if (await ev('typeof V.zoom==="function"')) { await ev('V.zoom(2.6,V.W*.3,V.H*.32);V.zm.s=9;tick_(.016);1'); await run('近づいた時（2.6ばい）', 150, 45); await ev('V.zoom(1,0,0);1'); }
  await h.end();
})().catch(e => { console.log(e); process.exit(1); });
