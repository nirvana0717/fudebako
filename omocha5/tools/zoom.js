// 指の 操作と 速さの 確かめ：node tools/zoom.js
// 2本指で 広げる・動かす・2回 たたく・ページ自体は 大きく ならない・×1〜×3で 計算の 結果が 同じ
const H = require('./h.js');
(async () => {
  const h = await H({ h: 812, dpr: 1 }), { p, ev, wait, shot } = h; await h.ready();
  const c = await h.cx.newCDPSession(p), ok = (n, v) => console.log(v ? 'ok ' : 'だめ', n);
  const T = (type, L) => c.send('Input.dispatchTouchEvent', { type, touchPoints: L.map(([x, y, id]) => ({ x, y, id })) });
  await ev("Object.assign(S.flag,{sk:1,dp:1,pw:1,open:1,zm:1});for(const k of FK)S.seen['f_'+k]=1;start(0);1"); await wait(1200);
  await ev('sim.bat=-1e9;1');
  const zm = () => ev('[V.zm.z,V.zm.x,V.zm.y]');
  const world = (x, y) => ev(`V.ground(${x},${y},0)`);
  const w0 = await world(200, 430);
  await T('touchStart', [[180, 430, 1], [220, 430, 2]]); for (let i = 1; i <= 8; i++) { await T('touchMove', [[180 - i * 6, 430, 1], [220 + i * 6, 430, 2]]); await wait(30); } await T('touchEnd', []);
  let z = await zm(); ok('広げると 大きく なる ' + z[0].toFixed(2), z[0] > 2.8); const w1 = await world(200, 430); ok('指の 間の 場所が 動かない ' + Math.hypot(w1[0] - w0[0], w1[1] - w0[1]).toFixed(2), Math.hypot(w1[0] - w0[0], w1[1] - w0[1]) < .25);
  {let i=0;while(i++<25&&!(await ev("!!Bg.d2&&getComputedStyle($('#zb')).display==='flex'")))await wait(400);console.log('待った',i)} ok('細かい 絵に かき直した', await ev('!!Bg.d2')); await shot('z_a'); {const r=await ev("[$$('#zb').length,$('#zb').className,getComputedStyle($('#zb')).display,V.zm.z]");ok('もどす ボタン '+r,r[2]==='flex')}
  await T('touchStart', [[200, 430, 1]]); for (let i = 1; i <= 6; i++) { await T('touchMove', [[200 - i * 12, 430 - i * 8, 1]]); await wait(20); } await T('touchEnd', []);
  const z2 = await zm(); ok('1本で 動かせる', Math.hypot(z2[1] - z[1], z2[2] - z[2]) > 15);
  for (let k = 0; k < 6; k++) { await T('touchStart', [[60, 300, 1]]); await T('touchMove', [[340, 560, 1]]); await T('touchEnd', []); } const z3 = await zm(), b = await ev('V.box'); ok('外へは 出ない', z3[1] >= b[0] * (1 - 1 / z3[0]) - .1 && z3[2] >= b[1] * (1 - 1 / z3[0]) - .1);
  const tap = async (x, y) => { await T('touchStart', [[x, y, 1]]); await wait(20); await T('touchEnd', []); };
  await wait(400); await tap(200, 420); await wait(90); await tap(202, 421); await wait(900); z = await zm(); ok('2回 たたくと もどる ' + z[0].toFixed(2), z[0] === 1);
  await wait(900); await tap(200, 420); await wait(60); await tap(202, 421); await wait(2600); z = await zm(); ok('もう一度で 近づく ' + z[0].toFixed(2), z[0] > 2.4);
  await p.touchscreen.tap(355, 622); await wait(900); ok('ボタンで もどる', (await zm())[0] === 1);
  ok('ページは 大きく ならない', await ev('!visualViewport||Math.abs(visualViewport.scale-1)<.001'));
  // 必殺技・はやさの ボタンは、2本指の とちゅうでも きく
  await ev('sim.G[0].dep=1;1'); await p.touchscreen.tap(50, 770); await wait(200); ok('隊長の ボタン', await ev('sim.T.length>0'));
  const s0 = await ev('speed'); await p.touchscreen.tap(400 - 75, 26); ok('はやさ ボタン', await ev('speed') !== s0); ok('はやさを おぼえた', await ev("JSON.parse(localStorage.getItem(KEY)).flag.sp===speed"));
  // 計算：同じ たねで ×1・×2・×3、60コマ・30コマ
  const R = []; for (const [sp, dt] of [[1, 1 / 60], [2, 1 / 60], [3, 1 / 60], [1, 1 / 30], [3, 1 / 30], [3, 1 / 41]]) R.push(await ev(`(()=>{window.__nogl=1;window.__stop=1;const st=eco.stage(S,0);start(0);sim=new Sim(st,eco.leads(S),{form:eco.forms(S).map(([m,n])=>[m,n]),seed:77,wseed:1});speed=${sp};acc=0;let n=0,out=null;const st0=sim.step.bind(sim);let k=0;sim.step=d=>{st0(d);if(++k===3000)out=[sim.kills,sim.fort.hp.toFixed(3),sim.pn,sim.H.length,sim.E.length].join()};while(!out&&!sim.over&&n++<9e3){if(sim.offer){sim.choose(1);$$('.ofb').forEach(e=>e.remove())}tick_(${dt});}return out||'over'+k})()`));
  console.log(R.join(' | ')); ok('どの 速さでも 同じ 結果（35びょう後）', new Set(R).size === 1);
  await h.end();
})().catch(e => { console.log(e); process.exit(1); });
