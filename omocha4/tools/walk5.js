// 指で 通す：はじめる → 負ける → ガチャ → 育てる → えらぶ → もう一度 → 勝つ → つぎの つよさ。node tools/walk5.js
const H = require('./h.js');
(async () => {
  const h = await H({ h: 812, dpr: 1 }); const { p, ev, wait, shot } = h;
  let ng = 0; const ok = (n, v) => { if (!v) ng++; console.log(v ? 'ok ' : 'だめ', n); };
  const tap = async s => {
    await wait(650);
    const r = await p.evaluate(s => { const e = $(s); if (!e) return null; const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, q = document.elementFromPoint(x, y); return [x, y, q === e || e.contains(q) || !!q && q.contains(e)]; }, s);
    if (!r) return ok('ある ' + s, 0);
    if (!r[2]) ok('おせる ' + s, 0);
    await p.touchscreen.tap(r[0], r[1]); await wait(150);
  };
  const go = s => p.evaluate(s => { window.__nogl = 1; let n = s * 30; while (n-- > 0 && !sim.offer && !sim.over) tick_(1 / 30); window.__nogl = 0; tick_(.01); }, s);
  const fit = async n => {
    await wait(600);
    const r = await p.evaluate(() => { const o = []; for (const e of document.querySelectorAll('#ui button,#ui .card2,#ui .card2 *,#ui .sheet,#ui .sheet *,#ui .tray *')) { if (e.closest('svg')) continue; const r = e.getBoundingClientRect(); if (!r.width) continue; if (r.left < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1 || r.top < -1) o.push('外 ' + e.className + '#' + e.id + ' ' + [r.left | 0, r.top | 0, r.right | 0, r.bottom | 0]); else if (e.matches('button,p,h2,.b') && !e.matches('.node,.hb,.osb') && e.scrollWidth > e.clientWidth + 2 && e.clientWidth && getComputedStyle(e).display !== 'inline') o.push('幅 ' + e.className + '#' + e.id + ' ' + e.textContent.slice(0, 16)); } return o.slice(0, 5); });
    ok('はみ出し なし ' + n + (r.length ? ' ' + r.join(' / ') : ''), !r.length);
  };
  const lose = async () => { await ev('sim.life=0;sim.over="lose";1'); await wait(1600); }, win = async () => { await ev('sim.E.length=0;sim.over="win";1'); await wait(3200); };
  await h.ready(); await wait(400); await shot('w0');
  await tap('#tp button'); await fit('遊び方'); await shot('w1');
  await tap('#ok'); await wait(500); ok('戦いが 始まる', await ev("mode==='battle'&&sim.T.length===3")); await fit('戦い');
  await ev('window.__stop=1'); await go(60); ok('3つから えらぶ', await ev('!!sim.offer')); await ev('window.__stop=0'); await fit('3つから えらぶ'); await shot('w2');
  await tap('.ofr'); await wait(600); ok('えらべた', await ev('!sim.offer&&sim.pn===1'));
  await ev('window.__stop=1;sim.G.forEach(g=>g.v=1);1'); await ev('window.__stop=0'); await wait(300); const n0 = await ev('sim.G[0].v'); await tap('.ult'); await wait(300); ok('ひっさつ', await ev('sim.G[0].v<1') && n0 >= 1);
  await lose(); await shot('w3'); await fit('負け'); ok('コインと ネジ', await ev('S.coin>0&&S.neji>0'));
  await tap('#r0'); await wait(500); await fit('ガチャ さいしょ'); await shot('w4');
  await tap('#tk'); await wait(400); await tap('#sk'); await fit('10れんの けっか'); await shot('w5'); ok('5人に なった', await ev('S.party.length===5'));
  await tap('#tt'); await fit('ガチャの つぎ'); await shot('w6');
  await tap('nav button[data-n="toys"]'); await fit('なかま'); await shot('w7');
  const q = await ev("(()=>{const c=$$('.tm .cell').filter(e=>!e.classList.contains('no'));return c.length})()"); ok('なかまが ならぶ', q > 5);
  await tap('nav button[data-n="home"]'); await fit('ホーム'); await shot('w8');
  await tap('#gr'); await fit('まとめて 育てる'); await tap('#gk'); ok('育った', await ev('S.party.some(k=>S.toys[k].lv>1)'));
  await tap('#go'); await wait(400); ok('2回目 5人', await ev("mode==='battle'&&!paused&&sim.T.length===5&&sim.kinds.length===5"));
  await win(); await fit('なかまに なった'); await tap('#ok'); await wait(1200); await shot('w9'); await fit('勝ち'); await tap('#r1'); await fit('つぎの つよさ'); await shot('wa'); ok('2が ひらく', await ev('openSt()===1&&cur===1'));
  await ev('S.coin=3000;S.neji=900;S.sel=41;save();1'); await tap('nav button[data-n="gacha"]'); await fit('ガチャ'); const t0 = await ev('JSON.stringify(S.toys)');
  await tap('#sl'); await fit('ほしい 子'); await tap('.dim .cell'); await tap('#sy'); await wait(300); await ev("$('#sk')?1:0") && await tap('#sk'); await wait(600); ok('えらんで もらえた', t0 !== await ev('JSON.stringify(S.toys)'));
  await ev("go('gacha')"); await wait(300); await tap('#g10'); await tap('#sk'); await fit('10れん 2回目'); await shot('wb');
  await ev("go('items')"); await fit('アイテム'); await ev("go('book')"); await fit('きろく'); await ev("go('gbook')"); await fit('ガチャずかん');
  const k = await ev('localStorage.getItem(KEY).length'); ok('きろく', k > 200); await p.reload(); await h.ready(); ok('読みなおし', await ev('S.party.length===5&&openSt()===1'));
  console.log('だめ', ng); await h.end();
})().catch(e => { console.log(e); process.exit(1); });
