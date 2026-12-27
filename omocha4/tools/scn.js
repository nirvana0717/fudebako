// 画面を ひととおり：まち・なかま・1人・ガチャ・えらぶ・ずかん。はみ出しも しらべる
const H = require('./h.js'), { Bot, POL } = require('./camp.js'), eco = require('../eco.js');
const s = eco.fresh();
for (let i = 0; i < 3; i++) { eco.reward(s, 0, false, 0, 40, .5); Bot.grow(s, POL.ふつう); }
s.coin = 1200; s.neji = 300; s.sel = 41;
(async () => {
  const h = await H({ h: 812, dpr: 1.5 });
  const { ev, wait, shot, p } = h;
  let ng = 0;
  const fit = async n => {
    const r = await p.evaluate(() => { const o = []; for (const e of document.querySelectorAll('#ui button,#ui .card2,#ui .card2 *,#ui .sheet,#ui .sheet *,#ui .cell *,#ui .gz *')) { if (e.closest('svg')) continue; const r = e.getBoundingClientRect(); if (!r.width) continue; if (r.left < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1 || r.top < -1) o.push('外 ' + e.className + '#' + e.id); else if (e.matches('button,p,h2,h3,h4,span,b,td') && e.scrollWidth > e.clientWidth + 2 && e.clientWidth && getComputedStyle(e).display !== 'inline' && !e.matches('.cell,.pm,.node')) o.push('幅 ' + e.className + '#' + e.id + ' ' + e.textContent.slice(0, 16)); } return o.slice(0, 5); });
    if (r.length) ng++; console.log(r.length ? 'だめ' : 'ok ', n, r.join(' / ')); await shot(n);
  };
  await h.ready();
  await ev(`S=JSON.parse(${JSON.stringify(JSON.stringify(s))});Object.assign(S.flag,{sk:1,wk:1,pw:1,open:1});go('home');1`);
  await wait(900); await fit('s0');
  await ev("go('toys')"); await wait(500); await fit('s1');
  await ev('helpBox()'); await wait(500); await fit('s2');
  await ev("$('#hx').click();UI2.rmk='kendama';UI2.rt=0;go('room')"); await wait(1200); await fit('s3');
  await ev('UI2.rt=1;UI2.roomUI();1'); await wait(300); await fit('s4');
  await ev("go('gacha')"); await wait(700); await fit('s5');
  await ev("$('#sl').click()"); await wait(500); await fit('s6');
  await ev("$$('.dim .cell')[2].click()"); await wait(200); await fit('s7');
  await ev("$('#sy').click()"); await wait(4200); await shot('s8');
  await ev("$('#sk')?$('#sk').click():0"); await wait(500);
  await ev("UI2.gachaUI();wire();$('#g10').click()"); await wait(300);
  await ev("$('#sk').click()"); await wait(500); await fit('s9');
  await ev("go('gbook')"); await wait(400); await fit('sa');
  await ev("go('items')"); await wait(400); await fit('sb');
  console.log('だめ', ng); await h.end();
})().catch(e => { console.log(e); process.exit(1); });
