// 自動で 細かさを 下げる しくみ と、動きの 数字：node tools/auto.js
const H = require('./h.js');
(async () => {
  const h = await H({ h: 812, dpr: 2 });
  const { ev, wait, shot } = h;
  await h.ready();
  await ev("window.__stop=1;S.flag=Object.assign(S.flag||{},{sp:1,op:1,cl:1,pw:1,tr:1,sk:1,wk:1,bt:1,i0:1,i1:1,i2:1,i3:1,i4:1});for(const t of TOYS){if(!S.toys[t.k])S.toys[t.k]=eco.mkToy(t.k,8);if(!t.main&&S.party.length<5&&!S.party.includes(t.k))S.party.push(t.k)}V.icons();window.__nogl=1;go('home');start(2);$$('.dim').forEach(e=>e.remove());paused=false;meter(true);1");
  // 仮の 時計で frame を まわす：おそい → 下がって 早く なる ／ 30コマに しばられた 時 → もとに もどる
  const r = await ev(`(()=>{const out=[];const raf=window.requestAnimationFrame;window.requestAnimationFrame=()=>0;window.__stop=0;let now=1e6;
    const run=(n,f)=>{for(let i=0;i<n;i++){now+=f();frame(now)}};
    setQ(1);tryQ=null;qOff=0;run(400,()=>16.7);out.push('60コマ '+V.q);
    let c=0;const t0=V.T;run(240,()=>8.3);out.push('120コマの 画面 進んだ びょう '+(V.T-t0).toFixed(2)+'（240コマ＝1.99びょう）'+V.q);
    run(900,()=>10+26*V.q*V.q);out.push('重い 時 '+V.q);
    setQ(1);tryQ=null;qOff=0;run(900,()=>33.3);out.push('省エネ 30コマ '+V.q);
    window.__stop=1;window.requestAnimationFrame=raf;setQ(1);localStorage.removeItem('omocha-q');window.__nogl=0;return out})()`);
  console.log(r.join('\n'));
  await ev("for(let i=0;i<20;i++)tick_(1/30);1");
  await wait(200); await shot('au0');
  await ev("V.size();tick_(.016);1"); await wait(100); await shot('au1');
  await ev("$('#pb')?$('#pb').click():0;1").catch(() => {}); await wait(400); await shot('au2');
  await h.end();
})().catch(e => { console.log(e); process.exit(1); });
