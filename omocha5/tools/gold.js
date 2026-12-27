// 金の カードと ピンチの 確かめ：node tools/gold.js [何人]
// 1) 金の 1しゅるいごとに、同じ 育ち方で どれくらい 進むか  2) ピンチの 時に 何が 出るか
const eco = require('../eco.js'), { Bot } = require('./camp.js'), { PICK, KINC } = require('../sim.js');
const N = +process.argv[2] || 12, R = {}, base = [], cnt = { calm: {}, sos: {} }, P = [], first = [];
const grown = (q, n) => { let z = q * 7919 + 13; eco.setRand(() => { z = (z * 1664525 + 1013904223) >>> 0; return z / 4294967296; }); const s = eco.fresh(); Bot.form(s, {}); for (let i = 0; i < n; i++) { const S = Bot.play(Bot.sim(s, 0, q * 100 + i), {}); eco.reward(s, 0, false, 0, S.coins, S.prog); Bot.grow(s, {}); } return s; };
const run = (s, seed, f) => { const S = Bot.sim(s, 0, seed); S.gp = 0; const mk = S.mkOffer.bind(S); S.mkOffer = () => { const o = mk(); f && f(S, o); return o; }; return Bot.play(S, {}); };
for (let q = 1; q <= N; q++) {
  const s = grown(q, 2), ks = eco.kinds(s);
  const b = run(s, q, (S, o) => { P.push(S.pp); const c = S.pp > .4 ? cnt.sos : cnt.calm; for (const x of o) c[x.id] = (c[x.id] || 0) + 1; c.n = (c.n || 0) + 1; });
  base.push(b.prog);
  // 「1しゅるいを 大きく」を 2回目に 取った 時と、金を 取った 時
  for (const id of ['one', 'gold']) for (const k of ks) { const S = run(s, q, (S, o) => { if (S.pn === 1) { o.length = 0; o.push(S.opt(id, k)); } }); (R[k] = R[k] || { one: [], gold: [] })[id].push(S.prog - b.prog); }
  // さいしょの 戦いで、2回目に 金が 出たら 勝てるか
  const s0 = eco.fresh(); Bot.form(s0, {}); for (const k of eco.kinds(s0)) { const S = run(s0, q, (S, o) => { if (S.pn === 1 || S.pn === 3) { const g = S.K.find(u => !u.g && (S.pn > 1 || u.k === k)); if (g) { o.length = 0; o.push(S.opt('gold', g.k)); } } }); first.push([S.prog, S.over]); }
}
const av = a => a.reduce((x, y) => x + y, 0) / a.length, pc = v => (v * 100).toFixed(1);
console.log('もと', pc(av(base)));
for (const k in R) console.log(TOY[k].n, 'n' + R[k].one.length, '大きく +' + pc(av(R[k].one)), '金 +' + pc(av(R[k].gold)));
P.sort((a, b) => a - b); console.log('ピンチ度', [.1, .25, .5, .75, .9].map(q => P[P.length * q | 0].toFixed(2)).join(' '));
for (const c in cnt) console.log(c, cnt[c].n, Object.keys(PICK).map(i => i + ' ' + pc((cnt[c][i] || 0) / (cnt[c].n || 1))).join('  '));
console.log('初回に 金2つ：進み', pc(av(first.map(f => f[0]))), '勝ち', first.filter(f => f[1] === 'win').length + '/' + first.length);
