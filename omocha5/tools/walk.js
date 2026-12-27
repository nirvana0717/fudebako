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
    const r = await p.evaluate(() => { const o = []; for (const e of document.querySelectorAll('#ui *')) { if (e.closest('.wps')||e.closest('svg') || e.closest('.fly')) continue; const r = e.getBoundingClientRect(); if (!r.width || !r.height) continue; const id = e.className + '#' + e.id + ' ' + e.textContent.slice(0, 12); if (r.left < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1 || r.top < -1) { if (!e.matches('.full,.ban,.ban *,.say,.shn,.kon *')) o.push('外 ' + id + [r.left | 0, r.top | 0, r.right | 0, r.bottom | 0]); } else if (!e.matches('.gen') && e.matches('button,p,h2,h3,.b,.fs,.fn,.chip,.sheet,.card2,.card2 span') && !e.matches('.node,.hb,.osb,.cell,.sl,.ofr.gold,.fr,.ld,.fb button') && (e.scrollWidth > e.clientWidth + 2 || e.matches('.sheet,.card2') && e.scrollHeight > e.clientHeight + 3) && e.clientWidth && getComputedStyle(e).display !== 'inline') o.push('幅 ' + id); }
      const nv = $('nav'); if (nv) { const t = nv.getBoundingClientRect().top; for (const e of document.querySelectorAll('.fm *,#al *,.bkc')) { const r = e.getBoundingClientRect(); if (r.height && r.bottom > t + 1) { o.push('下 ' + e.className); break; } } const s = $('.bkd'), a = $('.bkc'); if (s && a && a.getBoundingClientRect().bottom > s.getBoundingClientRect().top) o.push('重なり ずかん'); }
      return o.slice(0, 5); });
    ok('はみ出し なし ' + n + (r.length ? ' ' + r.join(' / ') : ''), !r.length); await shot('w' + n);
  };
  const lose = async () => { await ev('sim.life=0;sim.why="hako";sim.over="lose";1'); await wait(2300); }, win = async () => { await ev('sim.E.length=0;sim.over="win";1'); await wait(4300); };
  await h.ready(); await wait(300);
  const run = n => ev(`window.__stop=1;window.__nogl=1;{let i=0;while(!(${n})&&!sim.over&&i++<4000){tick_(1/30)}}window.__nogl=0;tick_(.02);1`);
  if (PART === 'a') {
    await tap('#tp button'); await fit('01遊び方'); await tap('#ok'); await wait(400); ok('戦いが 始まる', await ev("mode==='battle'&&sim.K.length===3&&sim.G.length===2")); await wait(1800); await fit('02戦い');
    await run('sim.offer'); await wait(500); ok('さいしょの 3まいに 進化', await ev("sim.offer.some(q=>q.id==='evo')&&$$('.ofr').length===3")); await fit('03えらぶ'); const to = await ev("sim.offer.find(q=>q.id==='evo').to"); await tap('.ofr.evo'); await wait(300); ok('進化した ' + to, await ev(`sim.K.some(u=>u.k==='${to}')&&sim.H.filter(h=>h.k==='${to}').length>3`)); await ev('window.__stop=0'); await wait(900); await fit('03b進化'); await ev('window.__stop=1');
    await run("sim.t>3.2&&sim.E.length&&!sim.offer"); ok('発電機の 手引き', await ev("!!$('.tip')")); for (let i = 0; i < 6; i++) await tap('#gen'); ok('発電機が まわった', await ev('S.flag.gn===1&&sim.ct>=6&&sim.pw>0')); await run('sim.T.length>0'); ok('隊長が じどうで 出た', await ev('sim.T.length>=1')); await tap('#ps'); await fit('05ひとやすみ'); await tap('#p1'); await ev('window.__stop=0');
    await wait(300); await lose(); await fit('06負け'); ok('コインと ネジ', await ev('S.coin>0&&S.neji>0&&S.ticket===1'));
    await tap('#r0'); await wait(600); await fit('07チケット'); await tap('#tk'); await wait(300); await tap('#sk'); await fit('08けっか'); ok('たいほう兵を 当てて、もって いく', await ev("!!S.toys.taiho&&S.load.yumi[1]==='taiho'&&S.fresh[0]==='taiho'"));
    await tap('#os'); await fit('09組み方'); ok('10くみ', await ev('eco.used(S)===10'));
    const n0 = await ev('S.form.tate'); await tap('[data-m="tate"]'); ok('へらせた', await ev('S.form.tate') === n0 - 1); await tap('[data-p="ken"]'); ok('ふやせた', await ev('eco.used(S)===10')); await tap('[data-r="ken"]'); ok('後ろへ', await ev('S.row.ken===1')); await tap('[data-r="ken"]'); ok('前へ', await ev('S.row.ken===undefined'));
    await tap('[data-f="yumi"]'); ok('お気に入り', await ev("S.fav==='yumi'")); await fit('10お気に入り'); await tap('[data-s="yumi"]', 1); await fit('11進化先'); await tap('.lbg .cell.no'); await tap('#lx'); await wait(2300);
    await tap('[data-l="tsumiki"]'); await wait(500); ok('隊長 1人で 11くみ', await ev('S.lead.length===1&&eco.fcap(S)===11')); await tap('[data-l="tsumiki"]'); await wait(200); await tap('[data-d="taiko"]'); await wait(600); ok('隊長の くわしく', await ev("mode==='room'&&UI2.rmk==='taiko'")); await tap('#bk'); await tap('#osb'); await fit('12おまかせ'); await tap('#hb'); await fit('13見方'); await tap('#hx');
    await tap('.fi', 0); await wait(700); await fit('14くわしく'); await tap('.evl .cell'); await wait(700); await fit('15進化先の 画面'); await tap('#bk'); await tap('nav button', 0); await fit('16まち'); await tap('#gr'); await fit('17レベル'); ok('育った', await ev('S.lv>1')); await tap('#gk'); await tap('#go'); await wait(500); ok('2回目：ゆみは てっぽうで 出発', await ev("mode==='battle'&&sim.KM.yumi.sg===1&&sim.KM.yumi.k===S.load.yumi[0]")); await run('sim.offer'); await wait(500); ok('当てた レアが さいしょに 出る', await ev("sim.offer.some(q=>q.to==='taiho')&&!S.fresh.length")); await fit('18さいしょの カード'); await tap('.ofr.evo'); await ev('window.__stop=0'); await wait(400); await win(); await fit('19仲間'); ok('ラッパ兵が 来た', await ev('!!S.toys.rappa&&!!S.toys.dora&&S.form.rappa===2&&eco.used(S)===10')); await tap('#ok'); await wait(700); await fit('20勝ち'); await tap('#r1'); await wait(600); ok('2つ目の お城', await ev('cur===1')); await fit('21まち2');
    const k = await ev('JSON.stringify([S.lv,S.form,S.row,S.lead,S.load,S.fav,S.toys])'); await p.reload(); await h.ready(); ok('読みなおし', k === await ev('JSON.stringify([S.lv,S.form,S.row,S.lead,S.load,S.fav,S.toys])'));
  } else {
    await ev("S.flag.open=1;S.flag.dp=S.flag.sk=S.flag.ev=S.flag.zm=1;eco.join(S,'rappa');eco.join(S,'mahou');for(const t of TOYS)S.toys[t.k]=S.toys[t.k]||eco.mkToy(t.k);S.nb=1;S.pulls=10;S.coin=9999;S.neji=9000;S.kake=99;S.lv=11;S.sel=100;S.toys.kishi.c=6;S.toys.buriki.c=4;S.toys.oodate.c=2;for(const i of [0,1,2,3])S.st[i]=2;V.icons();eco.useBest(S,4);save();cur=4;go('home');1");
    await wait(1500); await fit('30まち'); await tap('.node', 0); await fit('31まち1'); await tap('.node', 4); await tap('nav button', 1); await fit('32組み方'); await tap('[data-s="ken"]'); await tap('.lbg .cell', 3); await fit('33進化先'); await tap('#lx'); for (const k of ['ninja', 'taiho', 'yuusha', 'toride', 'tenshi', 'daimahou', 'oodate', 'mahou', 'rappa']) { await ev(`UI2.rmk='${k}';go('room');1`); await wait(700); await fit('34' + k); }
    await ev("UI2.rmk='orugoru';go('room');1"); await wait(700); await fit('35隊長');
    await tap('nav button', 2); await wait(400); await fit('36ガチャ'); await tap('#sl'); await tap('.slg .cell', 1); await fit('37えらぶ'); await tap('#sy'); await wait(4600); await shot('w38出た'); await tap('#sk'); await fit('39出た'); await tap('#ok'); await tap('#g10'); await wait(300); await tap('#sk'); await fit('4010れん');
    await tap('#ok'); await tap('nav button', 3); await fit('41ずかん'); await tap('#al .cell', 14); await fit('42ずかん2'); await ev('delete S.toys.daimahou;eco.fix(S);UI2.bk="daimahou";UI2.book();wire();1'); await fit('43まだ'); await tap('#b1'); await ev("for(const k of FK)S.seen['f_'+k]=12345;UI2.book();wire();1"); await tap('#al .cell', 5); await fit('44てき');
    await tap('nav button', 0); await tap('#go'); await wait(500); await fit('45戦い'); for (let i = 0; i < 5; i++) { await run('sim.offer'); if (await ev('!!sim.over')) break; await wait(450); if (i < 2 || await ev("sim.offer.some(q=>q.id==='gold')")) await fit('46カード' + i); await tap((await ev("!!$('.ofr.evo')")) ? '.ofr.evo' : '.ofr'); await wait(300); } await tap('#ps'); await fit('47ひとやすみ'); await tap('#p1'); await ev('window.__stop=0;1'); await win(); await wait(500); await fit('48勝ち');
  }
  console.log('だめ', ng); await h.end();
})().catch(e => { console.log(e); process.exit(1); });
