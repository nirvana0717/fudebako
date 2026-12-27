// 門を やぶって 箱を はこぶ 場面：重さ・長さ・つづきの なめらかさ。node tools/march.js
const H = require('./h.js');
(async () => {
  const h = await H({ h: 812, dpr: 1.5 }), { ev, wait, shot } = h; await h.ready();
  await ev("Object.assign(S.flag,{sk:1,dp:1,pw:1,open:1,zm:1});for(const k of FK)S.seen['f_'+k]=1;start(0);window.__stop=1;$$('.dim').forEach(e=>e.remove());1"); await wait(300);
  await ev("(()=>{window.__nogl=1;let i=0;while(sim.t<14&&i++<3e3){sim.bat=-9;for(const h of sim.H)h.hp=h.max;tick_(1/60)}window.__nogl=0;tick_(1/60);$$('.ban').forEach(e=>e.remove());return 1})()");
  // 1コマの 重さ（読みもどして 待つ）
  const cost = n => ev(`(()=>{const g=V.R.getContext(),px=new Uint8Array(4);let t=0,m=0;for(let i=0;i<${n};i++){const a=performance.now();tick_(1/60);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px);const d=performance.now()-a;t+=d;m=Math.max(m,d)}return[+(t/${n}).toFixed(1),+m.toFixed(1)]})()`);
  console.log('戦い中（平均・最大 ms）', (await cost(10)).join(' / '));
  await ev('sim.fort.hp=1;(()=>{let i=0;while(!sim.mv&&i++<900){sim.bat=-9;window.__nogl=1;tick_(1/60)}window.__nogl=0})();1');
  for (const sp of [1]) { let f = 0, L = []; while (await ev('sim.mv>0') && f < 40) { const c = await cost(6); L.push(c[0]); const r = await ev('[V.mu.toFixed(3),V.sb.map(q=>q.s).join(",")]'); if (f % 6 === 2) { await shot('m' + f); console.log(f, r.join(' ')); } f++; } console.log('はこぶ 間 平均 ms', (L.reduce((a, b) => a + b, 0) / L.length).toFixed(1), 'コマ', f * 6, '→ ×1 で', (f * 6 / 60).toFixed(1) + 'びょう'); }
  await wait(50); await shot('m_z'); console.log('ついた後', (await cost(10)).join(' / '), await ev('[sim.ph,sim.left|0,sim.H.length,sim.waitN(),V.sb.map(q=>q.s).join()]'));
  // つなぎ目：進んで きた 時と、ついた後で、兵隊の 画面の 場所が とばない
  await ev('start(0);window.__stop=1;1'); const j = await ev("(()=>{window.__nogl=1;sim.t=9;let i=0;while(sim.H.length<20&&i++<900){sim.bat=-9;tick_(1/60)}sim.breakFort(sim.fort,null);let a=null,b=null;while(sim.mv>0&&i++<3e3){const h=sim.H[3];tick_(1/60);const p=V.px(h.x,0,h.y);if(sim.mv>0)a=p;else b=p}window.__nogl=0;return[a,b,Math.hypot(a[0]-b[0],a[1]-b[1])]})()"); console.log('つなぎ目の ずれ px', j[2].toFixed(2));
  await h.end();
})().catch(e => { console.log(e); process.exit(1); });
