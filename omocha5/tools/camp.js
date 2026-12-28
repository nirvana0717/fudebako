// 自動の 対戦：node tools/camp.js [何人] [遊び方,…] [お城 いくつまで]
const d0 = require("../data.js"), eco = require('../eco.js'), { Sim } = require('../sim.js');
const Bot = {
  // えらび方：evo＝進化の おもさ、only＝この 進化先だけ 使う、noevo＝進化しない、star＝この 兵隊を 強くする
  pick(S, P) {
    if (P.pk === 'rand') return S.r() * S.offer.length | 0;
    const w = { evo: 6.2, gold: 6.4, all: 5, one: 4.6, add: 4.4, bat: S.pn < 3 ? 5.5 : 1, gd: 3.4, back: 3.6, lead: 3, hl: 2.6 };
    let b = 0, bv = -99;
    S.offer.forEach((q, i) => { let v = w[q.id] + S.r() * .8; if (q.id === 'evo') { const u = S.KM[q.k]; v += (u.tot / S.num() - .25) * 3 + (TOY[q.to].sg === 2 ? .8 : 0); if (P.noevo) v = -9; if (P.nojp && q.jp) v -= 9; if (P.skip && P.skip.includes(q.to)) v = -9; } else if (P.evofirst && S.offer.some(q => q.id === 'evo')) v -= 5; if (P.star && q.k === P.star) v += 3; if (v > bv) { bv = v; b = i; } });
    return b;
  },
  sim(s, i, seed) { const st = eco.stage(s, i); return new Sim(st, eco.leads(s), { form: eco.forms(s), army: eco.armyMul(s), fresh: s.fresh, seed, wseed: 1, gp: Bot.gp, bgx: Bot.bgx, auto: Bot.auto }); },
  play(S, P) {
    let n = 0; const st = Bot.stat;
    while (!S.over && S.t < 400) {
      if (S.offer) { if (st) { const e = S.offer.filter(q => q.id === 'evo').length; st.of++; st.ev[e] = (st.ev[e] || 0) + 1; if (!e && S.evos().length) st.bad++; } if (S.offer.big) { if (st) st.big = (st.big || 0) + 1; S.takeAll(); } else S.choose(Bot.pick(S, P)); S.ev.length = 0; }
      S.step(1 / 20); S.ev.length = 0; S.hl.length = 0;
      if (P.tap) S.pw = Math.max(S.pw, P.tap); if (!S.auto && ++n % (P.re || 14) === 0) for (const g of S.G) { const c = S.can(g); if (c === 'go') { S.fire(g); break; } if (c !== 'ok') continue; if (g.kind === 'gd' && !S.E.some(e => e.chg > 0) && S.E.length < 25) continue; if ((g.kind === 'hl') && S.H.filter(t => t.hp < t.max * .6).length < 5) continue; if (g.kind === 'rv' && S.H.length > S.num() * .6) continue; if (g.kind === 'atk' && S.live().length < 12) continue; S.fire(g); break; }
    }
    if (st) { st.n++; st.pn += S.pn; { const L = S.K.flatMap(u => u.load.filter(Boolean)), a = L.every(m => S.shown[m.k]), b = st.by = st.by || {}, c = b[S.pn] = b[S.pn] || [0, 0]; c[a ? 0 : 1]++; } for (const u of S.K) for (const m of u.load) if (m) { st.tot++; if (S.shown[m.k]) st.sh++; else st.miss.push(m.k + (S.ph ? '' : '(門)') + S.pn); } }
    return S;
  },
  form(s, i, P) {
    const b = eco.best(s, P.blind ? undefined : i); s.lead = P.lead === 0 ? [] : b.lead; s.form = b.form; s.load = b.load; s.row = {};
    const cap = eco.fcap(s);
    if (P.ro) { s.form = {}; for (const k of P.ro) if (s.toys[k]) eco.add(s, k, 1); let z = 0; while (eco.used(s) < cap && z++ < 99) { const k = P.ro[z % P.ro.length]; if (s.toys[k]) eco.add(s, k, 1); else eco.add(s, 'ken', 1); if (z > 40) eco.add(s, ['ken', 'yumi', 'tate'][z % 3], 1); } }
    while (eco.used(s) < cap) { const k = eco.kinds(s).filter(k => s.form[k] < KMAX).sort((a, b) => s.form[a] - s.form[b])[0]; s.form[k]++; }
    if (P.free) for (const k of eco.met(s)) s.load[k] = [FREE[k], null];
    if (P.use) for (const k of P.use) if (s.toys[k]) eco.setLoad(s, k);
    s.fav = P.fav === 0 ? null : P.fav || 'yumi';
  },
  grow(s, i, P) {
    const f0 = s.pulls; while (s.ticket) eco.ticket(s);
    while (eco.canPull(s, 10)) eco.buy(s, 10);
    while (eco.canSel(s)) { const L = TOYS.filter(t => t.r === 3 && t.sg && eco.inPool(s, t)).map(t => t.k).sort((a, b) => ((s.toys[a] || { c: -1 }).c) - ((s.toys[b] || { c: -1 }).c)); eco.choose(s, L[0]); }
    Bot.form(s, i, P); const T = eco.team(s);
    for (;;) { let a = 0; for (const k of T) if (eco.rankUp(s, k)) a = 1; if (eco.growAll(s)) a = 1; if (!a) break; }
    return s.pulls - f0;
  },
  climb(s, i, P, seed, lim = 30) {
    let n = 0, L = [], t = 0, w = 0;
    while (n < lim && !w) { n++; const S = Bot.play(Bot.sim(s, i, seed * 1000 + i * 100 + n), P); s.fresh = (s.fresh || []).filter(k => !S.shown[k]); w = S.over === 'win'; L.push(w ? 100 + '(' + Math.round(S.t) + 's)' : Math.round(S.prog * 100) + (S.why === 'asa' ? '朝' : '箱')); t += S.t; eco.reward(s, i, w, S.stars, S.coins, S.prog); Bot.grow(s, w ? Math.min(i + 1, d0.STAGES.length - 1) : i, P); }
    return { n, L, t: t / n, ok: w, lv: s.lv };
  },
  one(q, P, M, lim) { let z = q * 7919 + 13; eco.setRand(() => { z = (z * 1664525 + 1013904223) >>> 0; return z / 4294967296; }); const s = eco.fresh(), o = Object.assign({}, P), R = []; Bot.form(s, 0, o); for (let i = 0; i < M; i++) { const r = Bot.climb(s, i, o, q + 1, lim); R.push(r); if (!r.ok) break; } return { s, R }; }
};
const POL = { ふつう: {}, 下手: { pk: 'rand', re: 60 }, 進化しない: { noevo: 1 }, ただの進化だけ: { free: 1 }, 相手を見ない: { blind: 1 }, 隊長なし: { lead: 0 }, お気に入りなし: { fav: 0 }, けん多め: { ro: ['ken', 'ken', 'ken', 'tate'] }, ゆみ多め: { ro: ['yumi', 'yumi', 'yumi', 'mahou', 'tate'] }, たて多め: { ro: ['tate', 'tate', 'tate', 'ken'] }, たてなし: { ro: ['ken', 'yumi', 'mahou', 'rappa'] }, なおすなし: { ro: ['tate', 'ken', 'yumi', 'mahou'] } };
if (process.env.GP) Bot.gp = +process.env.GP;
module.exports = { Bot, POL };
if (require.main === module) {
  const N = +process.argv[2] || 8, P = (process.argv[3] || 'ふつう').split(','), M = +process.argv[4] || 5;
  for (const p of P) {
    Bot.stat = { n: 0, of: 0, ev: {}, pn: 0, tot: 0, sh: 0, bad: 0, miss: [] };
    const A = Array.from({ length: N }, (_, q) => Bot.one(q, POL[p], M)), nb = A.reduce((a, q) => a + q.s.nb, 0), av = (L, f) => L.reduce((a, q) => a + f(q), 0) / (L.length || 1);
    console.log(p, Array.from({ length: M }, (_, i) => { const r = A.map(a => a.R[i]).filter(Boolean); return r.length ? `${i + 1}: ${av(r, q => q.n).toFixed(1)}回（${Math.min(...r.map(q => q.n))}〜${Math.max(...r.map(q => q.n))}）${r.filter(q => q.ok).length}/${r.length} ${av(r, q => q.t).toFixed(0)}s` : ''; }).join('  '));
    const B = Bot.stat, s = A[0].s; console.log('  例', A[0].R.map(r => r.L.join('>')).join(' ｜ '), eco.team(s).map(k => TOY[k].n + (s.toys[k].c !== undefined ? '+' + s.toys[k].c : '★' + s.toys[k].rk)).join('、'), 'Lv' + s.lv, '兵' + s.army);
    console.log(`  1回に えらぶ ${(B.pn / B.n).toFixed(1)}  進化の札の数 ${JSON.stringify(B.ev)}  約束ちがい ${B.bad}  もって いった 進化先が 出た ${B.sh}/${B.tot}  ガチャ 1回の戦いに ${(A.reduce((a, q) => a + q.s.pulls, 0) / nb).toFixed(1)}  レア${av(A, a => Object.values(a.s.toys).filter(t => t.rk === 2 && t.c !== undefined).length).toFixed(1)} UR${av(A, a => Object.values(a.s.toys).filter(t => t.rk === 3 && t.c !== undefined).length).toFixed(1)}  Lv${av(A, a => a.s.lv).toFixed(0)}`);
    const C = {}; for (const m of B.miss) C[m] = (C[m] || 0) + 1; console.log('  えらんだ 回数ごと：ぜんぶ 出た／出きらない', Object.entries(B.by).map(([k, v]) => k + '回 ' + v.join('／')).join('  ')); console.log('  出なかった', Object.entries(C).sort((a, b) => b[1] - a[1]).slice(0, 8).map(q => q.join('×')).join(' '));
  }
}
