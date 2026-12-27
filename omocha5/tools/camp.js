// 自動の 対戦：node tools/camp.js [何人] [遊び方,…] [つよさ いくつまで]
const eco = require('../eco.js'), { Sim } = require('../sim.js');
const Bot = {
  pick(S, P) {
    if (P.pk === 'rand') return S.r() * 3 | 0;
    const w = { gold: 7, all: 5, one: 4.6, add: 4.4, bat: S.pn < 3 ? 5.5 : 1, gd: 3.4, back: 3.6, lead: 3, hl: 2.6 };
    let b = 0, bv = -1;
    S.offer.forEach((q, i) => { let v = w[q.id] + S.r() * .8; if (P.star && (q.id === 'one' || q.id === 'add') && q.k === P.star) v += 3; if (v > bv) { bv = v; b = i; } });
    return b;
  },
  sim(s, i, seed) { const st = eco.stage(s, i); return new Sim(st, eco.leads(s), { form: eco.forms(s).map(([m, n]) => [m, n, (s.row || {})[m.k]]), army: eco.armyMul(s), seed, wseed: 1, gp: Bot.gp }); },
  play(S, P) {
    let n = 0;
    while (!S.over && S.t < 400) {
      if (S.offer) { S.choose(Bot.pick(S, P)); S.ev.length = 0; }
      S.step(1 / 20); S.ev.length = 0; S.hl.length = 0;
      if (++n % (P.re || 14) === 0) for (const g of S.G) { const c = S.can(g); if (c === 'go') { S.fire(g); break; } if (c !== 'ok') continue; if (g.kind === 'gd' && !S.E.some(e => e.chg > 0) && S.E.length < 25) continue; if ((g.kind === 'hl') && S.H.filter(t => t.hp < t.max * .6).length < 5) continue; if (g.kind === 'rv' && S.H.length > S.num() * .6) continue; if (g.kind === 'atk' && S.live().length < 12) continue; S.fire(g); break; }
    }
    return S;
  },
  // 編成。f＝やくわりの 文字ごとの くみ数、only＝その しゅるいだけ
  form(s, P) {
    const own = Object.keys(s.toys).filter(k => !TOY[k].main), V = k => eco.val(s, k), b = eco.best(s);
    s.lead = P.lead === 0 ? [] : b.lead; s.form = {};
    const cap = eco.fcap(s);
    if (P.only) { const L = P.only.split('+').filter(k => s.toys[k]), M = L.length ? L : ['ken']; for (const k of [...M, 'ken', 'teppo']) while (eco.add(s, k, 1)); return; }
    if (P.ro) { for (const r of P.ro) { const L = own.filter(k => TOY[k].ro === r).sort((x, y) => V(y) - V(x)), k = L.find(k => (s.form[k] || 0) < KMAX) || 'ken'; eco.add(s, k, 1); } while (eco.used(s) < cap) { const r = P.ro[eco.used(s) % P.ro.length], L = own.filter(k => TOY[k].ro === r); const k = L.sort((x, y) => V(y) - V(x)).find(k => (s.form[k] || 0) < KMAX) || ['ken', 'teppo', 'tate'].find(k => (s.form[k] || 0) < KMAX); s.form[k] = (s.form[k] || 0) + 1; } return; }
    s.form = eco.best(s).form; if (P.lead === 0) while (eco.used(s) < cap) { const k = eco.kinds(s).sort((a, b) => s.form[a] - s.form[b])[0]; s.form[k]++; }
  },
  grow(s, P) {
    while (s.ticket) eco.ticket(s);
    while (eco.canPull(s, 10)) eco.buy(s, 10);
    while (eco.canSel(s)) { const L = TOYS.filter(t => !t.main && t.r === 3).map(t => t.k).sort((a, b) => ((s.toys[b] || { c: -1 }).c) - ((s.toys[a] || { c: -1 }).c)); eco.choose(s, L.find(k => !s.toys[k] || s.toys[k].c < CMAX[3]) || 'kuru'); }
    Bot.form(s, P); const T = eco.team(s);
    if (P.solo) P.star = eco.kinds(s).sort((a, b) => eco.val(s, b) - eco.val(s, a))[0];
    for (;;) { let a = 0; for (const k of T) if (eco.rankUp(s, k)) a = 1; if (eco.growAll(s)) a = 1; if (!a) break; }
  },
  climb(s, i, P, seed, lim = 30) {
    let n = 0, L = [], t = 0, w = 0;
    while (n < lim && !w) { n++; const S = Bot.play(Bot.sim(s, i, seed * 1000 + i * 100 + n), P); w = S.over === 'win'; L.push(w ? 100 + '(' + Math.round(S.t) + 's)' : Math.round(S.prog * 100) + (S.why === 'asa' ? '朝' : '箱')); t += S.t; eco.reward(s, i, w, S.stars, S.coins, S.prog); Bot.grow(s, P); }
    return { n, L, t: t / n, ok: w };
  }
};
const POL = { ふつう: {}, 下手: { pk: 'rand', re: 60 }, ひとりだけ: { solo: 1 }, 隊長なし: { lead: 0 }, たてだけ: { ro: 'u' }, 前だけ: { ro: 'bbub' }, 遠くだけ: { ro: 'scs' }, けんだけ: { only: 'ken' }, てっぽうだけ: { only: 'teppo' }, たいほうだけ: { only: 'taiho' }, たてなし: { ro: 'bbbssccbsh' }, なおすなし: { ro: 'uubbsscubs' }, うつ多め: { ro: 'uussssccch' } };
if (process.env.GP) Bot.gp = +process.env.GP;
module.exports = { Bot, POL };
if (require.main === module) {
  const N = +process.argv[2] || 8, P = (process.argv[3] || 'ふつう').split(','), M = +process.argv[4] || 1;
  for (const p of P) {
    const R = Array.from({ length: M }, () => []); let ex;
    for (let q = 0; q < N; q++) { let z = q * 7919 + 13; eco.setRand(() => { z = (z * 1664525 + 1013904223) >>> 0; return z / 4294967296; }); const s = eco.fresh(), o = Object.assign({}, POL[p]); Bot.form(s, o); const e = []; for (let i = 0; i < M; i++) { const r = Bot.climb(s, i, o, q + 1); R[i].push(r); e.push(r.L.join('>')); if (!r.ok) break; } if (!q) ex = e.join(' ｜ ') + '  ' + eco.team(s).map(k => TOY[k].n + (s.form[k] ? '×' + s.form[k] : '') + ' ' + (s.toys[k].c !== undefined ? '+' + s.toys[k].c : '★' + s.toys[k].rk)).join('、') + ' Lv' + s.lv + ' 兵' + s.army; }
    console.log(p, R.map((r, i) => r.length ? `${i + 1}: ${(r.reduce((a, q) => a + q.n, 0) / r.length).toFixed(1)}回（${Math.min(...r.map(q => q.n))}〜${Math.max(...r.map(q => q.n))}）${r.filter(q => q.ok).length}/${r.length} ${(r.reduce((a, q) => a + q.t, 0) / r.length).toFixed(0)}s` : '').join('  '), '\n  例', ex);
  }
}
