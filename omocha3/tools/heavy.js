// 重さ：敵が 0の 時と 150の 時で、絵を かく 時間（やわらかい GL なので 実機とは ちがう。くらべる ため）・計算・画面の 部品。
// node tools/heavy.js [フォルダー]
const path = require('path');
const D = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const H = require(path.join(D, 'tools/h.js'));
(async () => {
  const h = await H({ h: 812, dpr: 3 });
  const { p, ev, wait } = h;
  await h.ready();
  const c = await h.cx.newCDPSession(p);
  await c.send('Performance.enable');
  await ev("window.__stop=1;S.flag=Object.assign(S.flag||{},{sp:1,op:1,cl:1,pw:1,tr:1,sk:1,wk:1,bt:1,i0:1,i1:1,i2:1,i3:1,i4:1,i5:1,tut:1});for(const t of TOYS){if(!S.toys[t.k])S.toys[t.k]=eco.mkToy(t.k,8);if(!t.main&&S.party.length<5&&!S.party.includes(t.k))S.party.push(t.k)}V.icons();start(4);$$('.dim').forEach(e=>e.remove());paused=false;1");
  const met = async () => Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map(m => [m.name, m.value]));
  const run = async (n, k) => {
    if (await ev('typeof FX0') !== 'undefined') await ev(`sim.E.length=0;sim.q.length=0;sim.next=1e9;for(let i=0;i<${k};i++){const e=sim.spawn(['moya','chibi','hayate','kabuto'][i%4],FX0+1+(i%12)*.9,{y:2+(i/12|0)*1.4});e.sp=.0001}1`);
    else await ev(`sim.next=1e9;1`);
    const r = await ev(`(()=>{const g=V.R.getContext(),px=new Uint8Array(4),R=V.R,o=R.render.bind(R);let gl=0,calls=0,tri=0;R.render=(a,b)=>{const t=performance.now();o(a,b);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px);gl+=performance.now()-t;calls+=R.info.render.calls;tri+=R.info.render.triangles};const N=5;for(let i=0;i<2;i++)tick_(.016);gl=calls=tri=0;const t=performance.now();for(let i=0;i<N;i++){sim.life=10;tick_(.016)}const js=performance.now()-t-gl;R.render=o;return{GL:+(gl/N).toFixed(1),JS:+(js/N).toFixed(2),calls:calls/N,tri:Math.round(tri/N),px:R.domElement.width+'x'+R.domElement.height}})()`);
    await ev('window.__nogl=1;1');
    const a = await met();
    await ev(`new Promise(f=>{let n=0;const s=()=>{sim.life=10;tick_(.016);if(++n<60)requestAnimationFrame(s);else f(1)};s()})`);
    const b = await met();
    await ev('window.__nogl=0;1');
    const d = k => +((b[k] - a[k]) * 1000 / 60).toFixed(2);
    Object.assign(r, { style: d('RecalcStyleDuration'), layout: d('LayoutDuration'), script: d('ScriptDuration'), task: d('TaskDuration') });
    console.log(n, JSON.stringify(r));
  };
  await run('foe0', 0);
  await run('foe150', 150);
  await h.end();
})().catch(e => { console.log(e); process.exit(1); });
