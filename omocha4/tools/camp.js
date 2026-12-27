// 自動の 対戦：node tools/camp.js [何人] [遊び方,…] [つよさ いくつまで]
// 遊び方：育て方（even まんべんなく／solo 1人だけ／uronly ウルトラばかり）と 組（best おすすめ／sss 遠くばかり／uuu たてばかり…）と えらび方
const eco = require('../eco.js'), { Sim } = require('../sim.js');
const Bot = {
  // 強化の えらび方：好きな 順。rand は でたらめ
  pick(S, P) {
    const o = S.offer;
    if (P.pk === 'rand') return S.r() * 3 | 0;
    const w = { bat: S.pn < 3 ? 6 : 1, all: 5, one: 4.5, sol: 3.5, num: S.pn < 4 ? 4.4 : 3, gd: 3.6, hl: 3, sup: 2.5 };
    let b = 0, bv = -1;
    o.forEach((q, i) => { let v = w[q.id]; if (P.pk === 'solo' && q.id === 'one') v = 9; if (q.id === 'one' && q.k === P.star) v += 1.5; if (v > bv) { bv = v; b = i; } });
    return b;
  },
  play(st, team, army, P, seed) {
    const S = new Sim(st, team, { seed, wseed: 1, army });
    let n = 0;
    while (!S.over && S.t < 400) {
      if (S.offer) { S.choose(Bot.pick(S, P)); S.ev.length = 0; }
      S.step(1 / 20); S.ev.length = 0; S.hl.length = 0;
      if (++n % (P.re || 8) === 0) for (const g of S.G) if (S.can(g) === 'ok') { if (g.kind === 'gd' && !S.E.some(e => e.chg > 0) && S.E.length < 25) continue; if (g.kind === 'hl' && S.T.filter(t => t.hp < t.max * .6).length < 2) continue; if (g.kind === 'atk' && S.E.length < 10) continue; S.fire(g); break; }
    }
    return S;
  },
  // 組を えらぶ
  party(s, P) {
    const own = Object.keys(s.toys), V = k => eco.val(s, k);
    if (P.team === 'best') return eco.best(s);
    const want = P.team.split(''), o = [];
    for (const r of want) { const k = own.filter(k => TOY[k].ro === r && !o.includes(k)).sort((a, b) => V(b) - V(a))[0]; if (k) o.push(k); }
    for (const k of own.sort((a, b) => V(b) - V(a))) if (o.length < 5 && !o.includes(k) && (P.team !== 'best' ? want.includes(TOY[k].ro) : 1)) o.push(k);
    return o;
  },
  grow(s, P) {
    while (s.ticket) eco.ticket(s);
    if (eco.gopen(s)) while (eco.canPull(s, 10)) eco.buy(s, 10);
    while (eco.canSel(s)) { const L = TOYS.filter(t => !t.main && t.r === 3), k = L.map(t => t.k).sort((a, b) => ((s.toys[b] || { c: -1 }).c) - ((s.toys[a] || { c: -1 }).c)).find(k => !s.toys[k] || s.toys[k].c < CMAX[3]); eco.choose(s, k || 'king'); }
    s.party = Bot.party(s, P);
    const T = s.party;
    if (P.grow === 'solo') { P.star = P.star && s.toys[P.star] ? P.star : T.slice().sort((a, b) => eco.val(s, b) - eco.val(s, a))[0]; if (!T.includes(P.star)) T[T.length - 1] = P.star; for (;;) { if (eco.rankUp(s, P.star)) continue; if (!eco.lvUp(s, P.star)) break; } }
    for (;;) { let a = 0; for (const k of T) if (eco.rankUp(s, k)) a = 1; const L = T.filter(k => s.toys[k].lv < eco.cap(s.toys[k])).sort((a, b) => s.toys[a].lv - s.toys[b].lv); if (P.grow !== 'solo' && L.length && eco.lvUp(s, L[0])) a = 1; if (!a) break; }
  },
  // つよさ i を クリアするまで くり返す
  climb(s, i, P, seed, lim = 30) {
    let n = 0, L = [], t = 0;
    while (n < lim) { n++; const S = Bot.play(eco.stage(s, i), eco.team(s), eco.armyMul(s), P, seed * 1000 + i * 100 + n); L.push(S.over === 'win' ? 100 : Math.round(S.prog * 100)); t += S.t; eco.reward(s, i, S.over === 'win', S.stars, S.coins, S.prog); const w = S.over === 'win'; Bot.grow(s, P); if (w) return { n, L, t: t / n, ok: 1 }; }
    return { n, L, t: t / n, ok: 0 };
  }
};
const POL = {
  ふつう: { team: 'best', grow: 'even', pk: 'good', re: 14 }, 下手: { team: 'best', grow: 'even', pk: 'rand', re: 40 },
  ひとりだけ: { team: 'best', grow: 'solo', pk: 'solo', re: 14 }, 遠くだけ: { team: 'sssss', grow: 'even', pk: 'good', re: 14 }, たてだけ: { team: 'uuuuu', grow: 'even', pk: 'good', re: 14 }, たてなし: { team: 'bshcs', grow: 'even', pk: 'good', re: 14 }, なおすなし: { team: 'ubscs', grow: 'even', pk: 'good', re: 14 }
};
module.exports = { Bot, POL };
if (require.main === module) {
  const N = +process.argv[2] || 8, P = (process.argv[3] || 'ふつう').split(','), M = +process.argv[4] || 1;
  for (const p of P) {
    const R = Array.from({ length: M }, () => []); let ex;
    for (let q = 0; q < N; q++) { let z = q * 7919 + 13; eco.setRand(() => { z = (z * 1664525 + 1013904223) >>> 0; return z / 4294967296; }); const s = eco.fresh(), o = Object.assign({}, POL[p]); const e = []; for (let i = 0; i < M; i++) { const r = Bot.climb(s, i, o, q + 1); R[i].push(r); e.push(r.L.join('>')); if (!r.ok) break; } if (!q) ex = e.join(' ｜ ') + '  ' + s.party.map(k => TOY[k].n + s.toys[k].lv + (s.toys[k].c !== undefined ? '+' + s.toys[k].c : '★' + s.toys[k].rk)).join(' ') + ' 兵' + s.army; }
    console.log(p, R.map((r, i) => r.length ? `${i + 1}: ${(r.reduce((a, q) => a + q.n, 0) / r.length).toFixed(1)}回（${Math.min(...r.map(q => q.n))}〜${Math.max(...r.map(q => q.n))}）${r.filter(q => q.ok).length}/${r.length} ${(r.reduce((a, q) => a + q.t, 0) / r.length).toFixed(0)}s` : '').join('  '), '\n  例', ex);
  }
}
