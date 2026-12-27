// 指で 通す：はじめる → 負ける → ガチャ → わりふり → 育てる → もう一度 → 勝つ。はみ出しも 見る。node tools/walk.js [組 a|b]
const H = require('./h.js');
(async () => {
  const h = await H({ h: 812, dpr: 1 }); const { p, ev, wait, shot } = h, PART = process.argv[2] || 'a';
  let ng = 0; const ok = (n, v) => { if (!v) ng++; console.log(v ? 'ok ' : 'だめ', n); };
  const tap = async (s, i = 0) => {
    await wait(500);
    const r = await p.evaluate(([s, i]) => { const e = $$(s)[i]; if (!e) return null; const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, q = document.elementFromPoint(x, y); return [x, y, q === e || e.contains(q) || !!q && q.contains(e)]; }, [s, i]);
    if (!r) return ok('ある ' + s, 0);
    if (!r[2]) ok('おせる ' + s, 0);
    await p.touchscreen.tap(r[0], r[1]); await wait(150);
  };
  const fit = async n => {
    await wait(500);
    const r = await p.evaluate(() => { const o = []; for (const e of document.querySelectorAll('#ui *')) { if (e.closest('svg') || e.closest('.fly')) continue; const r = e.getBoundingClientRect(); if (!r.width || !r.height) continue; const id = e.className + '#' + e.id + ' ' + e.textContent.slice(0, 12); if (r.left < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1 || r.top < -1) { if (!e.matches('.full,.ban,.ban *,.say')) o.push('外 ' + id + [r.left | 0, r.top | 0, r.right | 0, r.bottom | 0]); } else if (e.matches('button,p,h2,h3,.b,.fs,.fn,.chip,.sheet,.card2,.card2 span') && !e.matches('.node,.hb,.osb,.cell,.fr,.ld,.fb button') && (e.scrollWidth > e.clientWidth + 2 || e.matches('.sheet,.card2') && e.scrollHeight > e.clientHeight + 3) && e.clientWidth && getComputedStyle(e).display !== 'inline') o.push('幅 ' + id); }
      const nv = $('nav'); if (nv) { const t = nv.getBoundingClientRect().top; for (const e of document.querySelectorAll('.fm *,#al *,.bkc')) { const r = e.getBoundingClientRect(); if (r.height && r.bottom > t + 1) { o.push('下 ' + e.className); break; } } const s = $('.bkd'), a = $('.bkc'); if (s && a && a.getBoundingClientRect().bottom > s.getBoundingClientRect().top) o.push('重なり ずかん'); }
      return o.slice(0, 5); });
    ok('はみ出し なし ' + n + (r.length ? ' ' + r.join(' / ') : ''), !r.length); await shot('w' + n);
  };
  const lose = async () => { await ev('sim.life=0;sim.why="hako";sim.over="lose";1'); await wait(2300); }, win = async () => { await ev('sim.E.length=0;sim.over="win";1'); await wait(4300); };
  await h.ready(); await wait(300);
  if (PART === 'a') {
    await tap('#tp button'); await fit('01遊び方'); await tap('#ok'); await wait(400); ok('戦いが 始まる', await ev("mode==='battle'&&sim.K.length===3&&sim.G.length===2")); await wait(1800); await fit('02戦い');
    await ev('window.__stop=1;window.__nogl=1;{let i=0;while(!sim.G.some(g=>sim.can(g)==="go")&&i++<500){if(sim.offer)sim.choose(0);tick_(1/30)}}window.__nogl=0;tick_(.02);1'); ok('出げきの 手引き', await ev("!!$('.tip')")); await shot('w03');
    await tap('.ult'); ok('隊長が 出た', await ev('sim.T.length===1')); await ev('window.__nogl=1;{let i=0;while(!sim.offer&&!sim.over&&i++<1500)tick_(1/30)}window.__nogl=0;tick_(.02);1'); await wait(400); ok('3つから えらぶ', await ev("!!sim.offer&&$$('.ofr').length===3")); await fit('04えらぶ');
    await tap('.ofr', 1); await wait(400); ok('えらべた', await ev('!sim.offer&&sim.pn===1')); await tap('#ps'); await fit('05ひとやすみ'); await tap('#p1'); await ev('window.__stop=0');
    await wait(300); await lose(); await fit('06負け'); ok('コインと ネジ', await ev('S.coin>0&&S.neji>0&&S.ticket===1'));
    await tap('#r0'); await wait(600); await fit('07チケット'); await tap('#tk'); await wait(300); await tap('#sk'); await fit('08けっか'); ok('たいほうと ラッパ', await ev('!!S.toys.taiho&&!!S.toys.rappa'));
    await tap('#os'); await fit('09わりふり'); ok('5つの やくわり', await ev('synN(eco.kinds(S))===5&&eco.used(S)===10'));
    const n0 = await ev('S.form.tate'); await tap('[data-m="tate"]'); ok('へらせた', await ev('(S.form.tate||0)') === n0 - 1); await tap('[data-p="ken"]'); ok('ふやせた', await ev('eco.used(S)===10')); await tap('[data-r="ken"]'); ok('後ろへ', await ev('S.row.ken===1&&rowOf("ken")===1'));
    await tap('[data-l="tsumiki"]'); await wait(300); ok('隊長 1人で 11くみ', await ev('S.lead.length===1&&eco.fcap(S)===11')); await tap('[data-l="taiko"]'); await wait(300); ok('隊長 入れかえ', await ev('S.lead.includes("taiko")'));
    await tap('[data-l="taiko"]'); await p.waitForTimeout(0); await tap('#osb'); await fit('10おまかせ'); await tap('#hb'); await fit('11見方'); await tap('#hx');
    await tap('.fi', 3); await wait(700); await fit('12くわしく'); await tap('#bk'); await tap('nav button', 0); await fit('13まち'); await tap('#gr'); await fit('14レベル'); ok('育った', await ev('S.lv>1')); await tap('#gk'); await tap('#go'); await wait(500); ok('2回目', await ev("mode==='battle'&&sim.K.length>=5")); await fit('15戦い2');
    const k = await ev('JSON.stringify([S.lv,S.form,S.row,S.lead])'); await p.reload(); await h.ready(); ok('読みなおし', k === await ev('JSON.stringify([S.lv,S.form,S.row,S.lead])'));
  } else {
    await ev("S.flag.open=1;S.flag.dp=S.flag.sk=1;for(const t of TOYS)if(!t.main||t.k!=='hajime')eco.join(S,t.k);S.nb=1;S.pulls=10;S.coin=9999;S.neji=9000;S.kake=99;S.lv=11;S.sel=45;S.toys.ken.c=6;S.toys.buriki.c=9;S.toys.tate.c=2;V.icons();{const b=eco.best(S);S.lead=b.lead;S.form=b.form}save();go('home');1");
    await wait(1500); await fit('20まち'); await tap('nav button', 1); await fit('21わりふり'); for (const [i, k] of ['buriki', 'dora', 'kuru', 'roke', 'kiba'].entries()) { await ev(`UI2.rmk='${k}';go('room');1`); await wait(700); await fit('22' + k); }
    await ev("UI2.rmk='orugoru';go('room');1"); await wait(700); await fit('23隊長'); await ev("UI2.rmk='taiko';go('room');1"); await tap('#eq'); await fit('24隊長2');
    await tap('nav button', 2); await wait(400); await fit('25ガチャ'); await tap('#sl'); await tap('.slg .cell', 1); await fit('26えらぶ'); await tap('#sy'); await wait(4600); await shot('w27出た'); await tap('#sk'); await fit('28出た'); await tap('#ok'); await tap('#g10'); await wait(300); await tap('#sk'); await fit('2910れん');
    await tap('#ok'); await tap('nav button', 3); await fit('30ずかん'); await tap('#al .cell', 9); await fit('31ずかん2'); await tap('#b1'); await fit('32てき'); await ev("for(const k of FK)S.seen['f_'+k]=12345;UI2.book();wire();1"); await tap('#al .cell', 5); await fit('33てき2');
    await tap('nav button', 0); await tap('#go'); await wait(500); await fit('34戦い'); await win(); await ev("$('#ok')?($('#ok').click(),1):0"); await wait(900); await fit('35勝ち'); await tap('#r1'); await wait(500); ok('2が ひらく', await ev('openSt()===1&&cur===1')); await fit('36まち2');
    await ev("S.lv=12;S.toys.tsumiki.rk=1;S.lead=['tsumiki'];save();UI2.rmk='tsumiki';go('room');1"); await wait(500); await tap('#rk'); await wait(4200); await fit('37変身');
  }
  console.log('だめ', ng); await h.end();
})().catch(e => { console.log(e); process.exit(1); });
